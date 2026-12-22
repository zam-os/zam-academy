/**
 * Hauptlabor 4: put together an evening that gives what the day did not. Minutes, effort and the experiences of each
 * block are typical assumptions for the model, not measurements.
 * Invariants (concept, section 5.3): not every experience is needed, a quiet evening can be a full solution, and a
 * crammed evening is never one.
 */
export type Experience = "detachment" | "relaxation" | "mastery" | "control";
export type BlockId = "tea" | "episode" | "walk" | "call" | "guitar" | "cook" | "sport" | "mails";
export type MixPersonId = "alex" | "kim" | "toni";

export interface MixBlock {
  readonly id: BlockId;
  readonly nr: number;
  readonly label: string;
  readonly minutes: number;
  readonly effort: 0 | 1 | 2 | 3;
  /** Quiet blocks cost no effort and leave air to breathe. */
  readonly quiet: boolean;
  readonly gives: readonly Experience[];
}

export interface MixPerson {
  readonly id: MixPersonId;
  readonly label: string;
  /** Name with genitive, for headings. */
  readonly evening: string;
  readonly situation: string;
  readonly minutes: number;
  readonly energy: number;
  readonly need: Experience;
  readonly missing: string;
}

export type MixState = { readonly personId: MixPersonId; readonly found: readonly string[] } & Readonly<Record<BlockId, boolean>>;

/** So much unplanned time makes an evening feel self-chosen in the model. */
export const FREE_MINUTES = 15;

export const EXPERIENCES: readonly { readonly id: Experience; readonly label: string }[] = [
  { id: "detachment", label: "Abschalten" },
  { id: "relaxation", label: "Entspannung" },
  { id: "mastery", label: "Könnenserlebnis" },
  { id: "control", label: "Selbstbestimmung" },
];

export const MIX_BLOCKS: readonly MixBlock[] = [
  { id: "tea", nr: 1, label: "Tee am offenen Fenster", minutes: 15, effort: 0, quiet: true, gives: ["relaxation"] },
  { id: "episode", nr: 2, label: "Eine Folge der Lieblingsserie", minutes: 30, effort: 0, quiet: true, gives: ["detachment", "relaxation"] },
  { id: "walk", nr: 3, label: "Eine Runde um den Block", minutes: 20, effort: 1, quiet: false, gives: ["detachment", "relaxation"] },
  { id: "call", nr: 4, label: "Mit einer Freundin telefonieren", minutes: 20, effort: 1, quiet: false, gives: ["detachment"] },
  { id: "guitar", nr: 5, label: "Ein Lied auf der Gitarre üben", minutes: 30, effort: 1, quiet: false, gives: ["mastery"] },
  { id: "cook", nr: 6, label: "Ein neues Rezept kochen", minutes: 45, effort: 2, quiet: false, gives: ["detachment", "mastery"] },
  { id: "sport", nr: 7, label: "In die Kletterhalle fahren", minutes: 90, effort: 3, quiet: false, gives: ["detachment", "mastery"] },
  { id: "mails", nr: 8, label: "Schnell noch Dienstmails beantworten", minutes: 30, effort: 2, quiet: false, gives: [] },
];

export const MIX_PERSONS: readonly MixPerson[] = [
  {
    id: "alex",
    label: "Alex",
    evening: "Alex’ Abend",
    situation:
      "Alex hatte fünf Besprechungen, und das Projekt läuft im Kopf weiter. Bis zum Schlafengehen sind es zwei Stunden, und Kraft ist noch da.",
    minutes: 120,
    energy: 3,
    need: "detachment",
    missing: "Alex denkt weiter an das Projekt. Es fehlt etwas, das den Kopf ganz beschäftigt.",
  },
  {
    id: "kim",
    label: "Kim",
    evening: "Kims Abend",
    situation:
      "Den ganzen Tag haben andere bestimmt, was Kim tut. Das Kind schläft heute bei der Oma, und Kim hat noch 45 Minuten für sich.",
    minutes: 45,
    energy: 2,
    need: "control",
    missing: `Auch dieser Abend ist durchgeplant. Lass Kim mindestens ${FREE_MINUTES} Minuten ohne Programm.`,
  },
  {
    id: "toni",
    label: "Toni",
    evening: "Tonis Abend",
    situation:
      "Im Dienst klingelte es ohne Pause, Toni ist erschöpft und zugleich angespannt. Es bleiben 90 Minuten und wenig Kraft.",
    minutes: 90,
    energy: 1,
    need: "relaxation",
    missing: "Toni steht noch unter Strom. Es fehlt etwas Ruhiges für Körper und Gedanken.",
  },
];

const NO_BLOCKS = Object.fromEntries(MIX_BLOCKS.map((b) => [b.id, false])) as Record<BlockId, boolean>;

export const MIX_INITIAL: MixState = { personId: "alex", found: [], ...NO_BLOCKS };

export type MixResult = "open" | "work" | "time" | "energy" | "rest" | "need" | "good";

function judge(state: MixState) {
  const person = MIX_PERSONS.find((p) => p.id === state.personId)!;
  const blocks = MIX_BLOCKS.filter((b) => state[b.id]);
  const minutes = blocks.reduce((sum, b) => sum + b.minutes, 0);
  const effort = blocks.reduce((sum, b) => sum + b.effort, 0);
  const free = Math.max(0, person.minutes - minutes);
  const given = new Set<Experience>(blocks.flatMap((b) => b.gives));
  if (blocks.length && free >= FREE_MINUTES) given.add("control");
  const result: MixResult = !blocks.length
    ? "open"
    : state.mails
      ? "work"
      : minutes > person.minutes
        ? "time"
        : effort > person.energy
          ? "energy"
          : !blocks.some((b) => b.quiet) && free < FREE_MINUTES
            ? "rest"
            : given.has(person.need)
              ? "good"
              : "need";
  return { person, blocks, minutes, effort, free, given, result };
}

/** A new person starts with an empty evening. Fitting evenings stay noted, because two goals compare them. */
export function changeMix(state: MixState, key: "personId" | BlockId, value: string | boolean): MixState {
  if (key === "personId") return { ...state, ...NO_BLOCKS, personId: value as MixPersonId };
  const next: MixState = { ...state, [key]: value === true };
  const { result, blocks } = judge(next);
  const id = `${next.personId}:${blocks.map((b) => b.id).join("+")}`;
  return result === "good" && !next.found.includes(id) ? { ...next, found: [...next.found, id] } : next;
}

const QUIET_IDS: ReadonlySet<string> = new Set(MIX_BLOCKS.filter((b) => b.quiet).map((b) => b.id));
const isQuiet = (found: string): boolean =>
  found
    .split(":")[1]!
    .split("+")
    .every((id) => QUIET_IDS.has(id));

export function evaluateMix(state: MixState) {
  const { person, blocks, minutes, effort, free, given, result } = judge(state);
  const need = EXPERIENCES.find((e) => e.id === person.need)!;
  const names = MIX_PERSONS.filter((p) => state.found.some((f) => f.startsWith(`${p.id}:`))).map((p) => p.label);
  const left = MIX_PERSONS.filter((p) => !names.includes(p.label)).map((p) => p.label);

  const notes: string[] = [];
  if (result === "open") notes.push("Auch ein ganz freier Abend ist in Ordnung. Für dieses Labor brauchst du mindestens einen Baustein.");
  if (result === "work") notes.push("Dienstmails holen die Arbeit zurück in den Kopf. Nimm Baustein 8 heraus, dann zeigt das Labor, was der Rest taugt.");
  if (result === "time") notes.push("Nimm etwas heraus. Ein Baustein weniger ist oft der bessere Abend.");
  if (result === "energy") notes.push(`Die gewählten Bausteine sind anstrengender, als es für ${person.label} heute passt. Tausche einen gegen etwas Ruhiges.`);
  if (result === "rest") notes.push("Zeit und Kraft reichen, aber es bleibt keine Luft. Nimm einen ruhigen Baustein oder plane weniger.");
  if (result === "need") notes.push(person.missing);
  if (result === "good") {
    const missing = EXPERIENCES.filter((e) => !given.has(e.id)).map((e) => e.label);
    if (missing.length) notes.push(`Nicht dabei: ${missing.join(", ")}. Das ist völlig in Ordnung, alle vier braucht es nicht.`);
    if (blocks.every((b) => b.quiet)) notes.push("Dieser Abend ist ganz ruhig. Auch das ist eine vollwertige Lösung.");
    notes.push(left.length ? `Passende Abende gefunden für: ${names.join(", ")}. Offen: ${left.join(", ")}.` : "Alex, Kim und Toni haben jetzt je einen passenden Abend.");
  }

  const verdict = {
    open: { pill: "noch offen", level: "caution", summary: `Gesucht für ${person.label}: ${need.label}. Stell den Abend zusammen.` },
    work: { pill: "Arbeit im Feierabend", level: "hazard", summary: "Mit den Dienstmails geht der Arbeitstag einfach weiter." },
    time: { pill: "zu voll", level: "hazard", summary: `Geplant sind ${minutes} Minuten, da sind aber nur ${person.minutes}.` },
    energy: { pill: "zu anstrengend", level: "caution", summary: `So viel Kraft hat ${person.label} heute nicht mehr.` },
    rest: { pill: "keine Luft", level: "caution", summary: "Der Abend ist bis zum Rand gefüllt." },
    need: { pill: `${need.label} fehlt`, level: "caution", summary: `Zeit und Kraft passen. Es fehlt noch: ${need.label}.` },
    good: { pill: "passt", level: "ok", summary: `Das passt für ${person.label}: ${need.label} ist dabei, und Zeit und Kraft reichen.` },
  } as const satisfies Record<MixResult, { pill: string; level: "ok" | "caution" | "hazard"; summary: string }>;

  const crammed = blocks.length > 0 && free < FREE_MINUTES;
  // "time" and "rest" say so in their summary; every other verdict needs the hint as well.
  if (crammed && result !== "time" && result !== "rest") {
    notes.push(
      `${free === 0 ? "Randvoll: Keine Minute bleibt frei." : `Fast randvoll: Nur ${free} Minuten bleiben frei.`}${result === "good" ? " Weil etwas Ruhiges dabei ist, passt der Abend trotzdem." : ""}`,
    );
  }

  const evenings = (p: MixPerson): string[] => state.found.filter((f) => f.startsWith(`${p.id}:`));
  return {
    person,
    need,
    blocks,
    minutes,
    effort,
    free,
    given,
    result,
    pill: verdict[result].pill,
    statusLevel: verdict[result].level,
    summary: verdict[result].summary,
    notes,
    goals: [
      {
        id: "mx-everyone",
        label: "Finde für Alex, für Kim und für Toni je einen Abend, der passt.",
        done: left.length === 0,
      },
      {
        id: "mx-two-ways",
        label: "Finde für dieselbe Person zwei verschiedene passende Abende, einen davon nur mit ruhigen Bausteinen (1 und 2).",
        done: MIX_PERSONS.some((p) => evenings(p).some(isQuiet) && evenings(p).length > 1),
      },
      {
        id: "mx-crammed",
        label: `Plane einen Abend so voll, dass weniger als ${FREE_MINUTES} Minuten frei bleiben, und lies die Rückmeldung.`,
        done: crammed,
      },
    ],
  };
}

export type MixEvaluation = ReturnType<typeof evaluateMix>;
