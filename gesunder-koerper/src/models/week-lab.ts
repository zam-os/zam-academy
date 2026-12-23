/**
 * Hauptlabor 2b: a week of movement for Alex, Kim or Renate, built from five blocks. Limits from the WHO guidelines
 * (bull-2020): 150 to 300 moderate minutes, a vigorous minute counts about twice, strength on at least two days, from
 * 65 on strength with balance on at least three days as part of the week.
 *
 * Invariants with their own tests: endurance never fills the strength bar and strength never the endurance bar;
 * Renate's week is never complete without balance; a combined session counts for both; one block already moves a bar;
 * more than 300 minutes never cause a warning.
 */
export type BlockKey = "b1" | "b2" | "b3" | "b4" | "b5";
export type BlockKind = "moderate" | "vigorous" | "strength" | "combined";

export interface WeekBlock {
  readonly key: BlockKey;
  readonly label: string;
  /** Short name for the picture. */
  readonly short: string;
  readonly kind: BlockKind;
  /** Minutes per day it is done; 0 for strength sessions, because they do not count as endurance here. */
  readonly minutes: number;
}

export interface WeekPerson {
  readonly id: string;
  readonly label: string;
  readonly text: string;
  readonly from65: boolean;
  readonly blocks: readonly WeekBlock[];
}

export interface WeekState extends Readonly<Record<BlockKey, number>> {
  readonly personId: string;
}

export const MINUTES_LOW = 150;
export const MINUTES_HIGH = 300;
export const STRENGTH_DAYS = 2;
export const BALANCE_DAYS = 3;
export const MAX_DAYS = 5;
/** Longest bar of the picture; no person can exceed it. */
export const MINUTES_SCALE = 600;

export const WEEK_PERSONS: readonly WeekPerson[] = [
  {
    id: "alex",
    label: "Alex, Büro",
    text: "Alex, 36, arbeitet im Büro und fährt gern Rad. Für Krafttraining hat Alex noch nie etwas übrig gehabt.",
    from65: false,
    blocks: [
      { key: "b1", label: "Mit dem Rad zur Arbeit und zurück (30 min)", short: "Rad", kind: "moderate", minutes: 30 },
      { key: "b2", label: "In der Mittagspause zügig gehen (20 min)", short: "Gehen", kind: "moderate", minutes: 20 },
      { key: "b3", label: "Laufen, sehr anstrengend (20 min)", short: "Laufen", kind: "vigorous", minutes: 20 },
      { key: "b4", label: "Treppen zügig hinauf, sehr anstrengend (5 min)", short: "Treppe", kind: "vigorous", minutes: 5 },
      { key: "b5", label: "Kräftigung zu Hause für alle großen Muskeln", short: "Kraft", kind: "strength", minutes: 0 },
    ],
  },
  {
    id: "kim",
    label: "Kim, alleinerziehend",
    text: "Kim, 34, ist alleinerziehend und hat keine freien Abende. Bewegung muss in den Alltag passen.",
    from65: false,
    blocks: [
      { key: "b1", label: "Mit dem Rad zur Kita und zurück (20 min)", short: "Rad", kind: "moderate", minutes: 20 },
      { key: "b2", label: "Auf dem Spielplatz Fangen mitspielen (30 min)", short: "Fangen", kind: "moderate", minutes: 30 },
      { key: "b3", label: "Zügig zu Fuß einkaufen (15 min)", short: "Einkauf", kind: "moderate", minutes: 15 },
      { key: "b4", label: "Treppen zügig hinauf, sehr anstrengend (5 min)", short: "Treppe", kind: "vigorous", minutes: 5 },
      { key: "b5", label: "Kräftigung im Wohnzimmer, wenn das Kind schläft", short: "Kraft", kind: "strength", minutes: 0 },
    ],
  },
  {
    id: "renate",
    label: "Renate, 67",
    text: "Renate, 67, war lange nicht aktiv und hat mit der Praxis gesprochen. Ab 65 kommt Kraft mit Gleichgewicht dazu. Jede Krafteinheit liegt hier an einem eigenen Tag.",
    from65: true,
    blocks: [
      { key: "b1", label: "Zügig spazieren gehen (30 min)", short: "Gehen", kind: "moderate", minutes: 30 },
      { key: "b2", label: "Im Garten umgraben und harken (30 min)", short: "Garten", kind: "moderate", minutes: 30 },
      { key: "b3", label: "Radtour in der Ebene (40 min)", short: "Rad", kind: "moderate", minutes: 40 },
      { key: "b4", label: "Kräftigung im Sitzen mit dem Übungsband", short: "Kraft", kind: "strength", minutes: 0 },
      { key: "b5", label: "Kraft mit Gleichgewicht, an der Küchenzeile gesichert", short: "Kombi", kind: "combined", minutes: 0 },
    ],
  },
];

const EMPTY: Readonly<Record<BlockKey, number>> = { b1: 0, b2: 0, b3: 0, b4: 0, b5: 0 };

export const WEEK_INITIAL: WeekState = { personId: "alex", ...EMPTY };

/** A new person starts with an empty week. */
export function changeWeek(state: WeekState, key: "personId" | BlockKey, value: string): WeekState {
  return key === "personId" ? { personId: value, ...EMPTY } : { ...state, [key]: Number(value) };
}

/** Moderate minutes a block adds to the week. */
export const blockMinutes = (block: WeekBlock, days: number): number =>
  block.kind === "moderate" ? block.minutes * days : block.kind === "vigorous" ? 2 * block.minutes * days : 0;

export const daysText = (n: number): string => (n === 1 ? "1 Tag" : `${n} Tage`);

export function evaluateWeek(state: WeekState) {
  const person = WEEK_PERSONS.find((p) => p.id === state.personId)!;
  const minutes = person.blocks.reduce((sum, b) => sum + blockMinutes(b, state[b.key]), 0);
  const sessions = (...kinds: BlockKind[]): number =>
    person.blocks.filter((b) => kinds.includes(b.kind)).reduce((sum, b) => sum + state[b.key], 0);
  // A week has seven days, even if both kinds of session are planned on five.
  const strength = Math.min(7, sessions("strength", "combined"));
  const balance = sessions("combined");
  const empty = minutes === 0 && strength === 0;

  const minutesDone = minutes >= MINUTES_LOW;
  const strengthDone = strength >= STRENGTH_DAYS;
  const balanceDone = !person.from65 || balance >= BALANCE_DAYS;
  const complete = minutesDone && strengthDone && balanceDone;

  const missing: string[] = [];
  if (!minutesDone) missing.push(`${MINUTES_LOW - minutes} Ausdauerminuten`);
  if (!strengthDone) missing.push(STRENGTH_DAYS - strength === 1 ? "ein Krafttag" : "zwei Krafttage");
  if (!balanceDone) {
    const days = BALANCE_DAYS - balance;
    missing.push(days === 1 ? "ein Tag Kraft mit Gleichgewicht" : `${days === 2 ? "zwei" : "drei"} Tage Kraft mit Gleichgewicht`);
  }

  const notes: string[] = [];
  if (!empty && !complete) notes.push("Schon diese Woche ist besser als keine Bewegung.");
  if (minutesDone && strength === 0) notes.push("Ausdauer ersetzt keine Kräftigung, auch wenn es viele Minuten sind.");
  if (strengthDone && minutes === 0) notes.push("Kräftigung ersetzt keine Ausdauerminuten.");
  if (person.from65 && balance > 0) notes.push("Jede kombinierte Einheit zählt für Kraft und für Gleichgewicht.");
  if (person.from65 && strengthDone && balance === 0) notes.push("Die Kräftigung im Sitzen übt das Gleichgewicht nicht.");
  if (minutes > MINUTES_HIGH) notes.push("Mehr als 300 Minuten sind in Ordnung. In Studien war das Risiko dann aber nur noch wenig niedriger.");

  const list = missing.length > 1 ? `${missing.slice(0, -1).join(", ")} und ${missing.at(-1)}` : missing[0];

  return {
    person,
    minutes,
    strength,
    balance,
    minutesDone,
    strengthDone,
    balanceDone,
    empty,
    complete,
    statusLevel: (complete ? "ok" : "caution") as "ok" | "caution",
    pill: empty ? "noch leer" : complete ? "vollständig" : "auf dem Weg",
    summary: empty ? "Zieh einen Regler nach rechts. Schon ein Tag zählt." : complete ? "Diese Woche erfüllt die Empfehlung der WHO." : `Bis zur Empfehlung ${missing.length === 1 && missing[0]!.startsWith("ein ") ? "fehlt" : "fehlen"} noch ${list}.`,
    notes,
    goals: [
      {
        id: "wb-endurance",
        label: "Alex: Plane mindestens 150 Ausdauerminuten ohne Kräftigung und lies, was dann noch fehlt.",
        done: person.id === "alex" && minutesDone && strength === 0,
      },
      { id: "wb-kim", label: "Kim: Bau eine Woche, die die Empfehlung erfüllt.", done: person.id === "kim" && complete },
      {
        id: "wb-renate",
        label: "Renate: Erfülle die Empfehlung ab 65 mit nur drei Übungstagen.",
        done: person.id === "renate" && complete && sessions("strength", "combined") === BALANCE_DAYS,
      },
    ],
  };
}

export type WeekEvaluation = ReturnType<typeof evaluateWeek>;
