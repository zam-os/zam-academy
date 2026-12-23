/**
 * Hauptlabor 3: eight weeks of one exercise for Sam, Kim or Renate, with a break in week 5. Start with 6 to 15 clean
 * repetitions and at least four sets a week (iversen-2021), add repetitions before difficulty (plotkin-2022), stop
 * before failure (grgic-2022). Two repetitions more per week and "one step easier" are cautious rules of this course,
 * no study results; the lab says so.
 *
 * Invariants with their own tests: after a holiday week the plan never starts from scratch, but one step easier; with
 * symptoms left it stays paused; after shortness of breath only a medical check leads on; ignoring pain reaches no
 * goal; several plans are right.
 */
export type StrengthKey = "personId" | "level" | "reps" | "sets" | "rule" | "comeback";
export type RuleId = "reps-first" | "harder-weekly" | "to-failure" | "ignore-pain";
export type ComebackId = "easier" | "before" | "zero" | "wait" | "doctor";
export type StrengthLevel = 1 | 2 | 3 | 4;

export interface Variant {
  readonly label: string;
  /** Short name for the picture. */
  readonly short: string;
  /** Clean repetitions the person can do today. */
  readonly can: number;
}

type Verdict = "right" | "caution" | "hazard";

export interface StrengthPerson {
  readonly id: "sam" | "kim" | "renate";
  readonly label: string;
  readonly name: string;
  readonly text: string;
  readonly breakText: string;
  /** Label of week 5 in the picture. */
  readonly breakShort: string;
  readonly variants: readonly [Variant, Variant, Variant, Variant];
  readonly comeback: Readonly<Record<ComebackId, { readonly verdict: Verdict; readonly text: string }>>;
}

export interface StrengthState {
  readonly personId: StrengthPerson["id"];
  /** "" until the learner chooses. */
  readonly level: "" | "1" | "2" | "3" | "4";
  readonly reps: number;
  readonly sets: number;
  readonly rule: "" | RuleId;
  readonly comeback: "" | ComebackId;
}

export interface PlanWeek {
  readonly week: number;
  /** "open": not decided yet; "off": the break itself; "paused": no training because of symptoms or pain. */
  readonly kind: "train" | "easier" | "off" | "paused" | "open";
  readonly level?: StrengthLevel;
  readonly reps?: number;
}

export const REPS_LOW = 6;
export const REPS_HIGH = 15;
export const REPS_MAX = 20;
export const REPS_STEP = 2;
/** Repetitions at the start of a harder variant. */
export const REPS_RESTART = 8;
export const REPS_EASIER = 12;
export const SETS_LOW = 4;
export const SETS_MAX = 8;
export const BREAK_WEEK = 5;
export const WEEKS = 8;

export const RULES: readonly { readonly id: RuleId; readonly label: string }[] = [
  { id: "harder-weekly", label: "Jede Woche eine schwerere Variante" },
  { id: "reps-first", label: "Erst mehr Wiederholungen, ab 15 die nächste Variante" },
  { id: "to-failure", label: "Jeden Satz so lange, bis nichts mehr geht" },
  { id: "ignore-pain", label: "Immer weiter steigern, auch wenn etwas wehtut" },
];

export const COMEBACKS: readonly { readonly id: ComebackId; readonly label: string }[] = [
  { id: "before", label: "Genau da weitermachen, wo Schluss war" },
  { id: "easier", label: "Eine Stufe leichter wieder anfangen" },
  { id: "doctor", label: "Vor jedem Training ärztlich abklären lassen" },
  { id: "zero", label: "Ganz von vorn anfangen" },
  { id: "wait", label: "Erst beschwerdefrei werden, dann leichter beginnen" },
];

export const STRENGTH_PERSONS: readonly StrengthPerson[] = [
  {
    id: "sam",
    label: "Sam, Band",
    name: "Sam",
    text: "Sam rudert im Sitzen mit einem Übungsband. Mit dem leichten Band schafft Sam 20 saubere Wiederholungen, mit dem mittleren 13, mit dem starken 7 und mit dem doppelten 3.",
    breakText: "In Woche 5 zieht Sam um und trainiert nicht. Krank ist Sam nicht.",
    breakShort: "Umzug",
    variants: [
      { label: "Leichtes Band", short: "leichtes Band", can: 20 },
      { label: "Mittleres Band", short: "mittleres Band", can: 13 },
      { label: "Starkes Band", short: "starkes Band", can: 7 },
      { label: "Starkes Band, doppelt genommen", short: "doppeltes Band", can: 3 },
    ],
    comeback: {
      easier: { verdict: "right", text: "Nach dem Umzug steigt Sam eine Stufe leichter ein und ist eine Woche später wieder auf dem alten Stand." },
      before: { verdict: "caution", text: "Nach einer Woche ist fast alles noch da, oft klappt das. Vorsichtiger ist es, eine Stufe leichter einzusteigen." },
      zero: { verdict: "caution", text: "Von vorn muss Sam nicht anfangen. In einer Woche Pause geht kaum Kraft verloren." },
      wait: { verdict: "caution", text: "Sam hat keine Beschwerden und muss nicht warten. Eine Stufe leichter geht es gleich weiter." },
      doctor: { verdict: "caution", text: "Ein Umzug ist keine Krankheit. Ohne Beschwerden muss Sam dafür nicht in die Praxis." },
    },
  },
  {
    id: "kim",
    label: "Kim, Liegestütz",
    name: "Kim",
    text: "Kim übt Liegestütze. An der Wand schafft Kim 20 saubere Wiederholungen, an der Küchenzeile 10, auf den Knien 4 und auf den Zehenspitzen keine.",
    breakText: "In Woche 5 liegt Kim mit einer Erkältung im Bett. Am Ende der Woche hat Kim noch Husten und Gliederschmerzen.",
    breakShort: "krank",
    variants: [
      { label: "Liegestütz an der Wand", short: "Wand", can: 20 },
      { label: "Liegestütz an der Küchenzeile", short: "Küchenzeile", can: 10 },
      { label: "Liegestütz am Boden auf den Knien", short: "Boden, Knie", can: 4 },
      { label: "Liegestütz am Boden auf den Zehenspitzen", short: "Boden, Zehen", can: 0 },
    ],
    comeback: {
      wait: { verdict: "right", text: "Kim wartet, bis Husten und Gliederschmerzen weg sind, und noch zwei bis drei Tage länger. Dann beginnt Kim eine Stufe leichter." },
      easier: { verdict: "hazard", text: "Kim hat noch Beschwerden. Dann ist auch leichtes Training zu früh, der Plan bleibt pausiert." },
      before: { verdict: "hazard", text: "Mit Husten und Gliederschmerzen trainiert Kim nicht, der Plan bleibt pausiert." },
      zero: { verdict: "hazard", text: "Auch ein Neuanfang ist Training. Mit Beschwerden bleibt der Plan pausiert." },
      doctor: { verdict: "caution", text: "Fragen darf Kim immer, nach Fieber gehört es dazu. Ohne Luftnot, Brustschmerz und Herzstolpern reicht es hier meist, gesund zu werden." },
    },
  },
  {
    id: "renate",
    label: "Renate, Aufstehen",
    name: "Renate",
    text: "Renate, 67, übt das Aufstehen und hat vorher mit der Praxis gesprochen. Vom hohen Sitz steht Renate zehnmal sauber auf, vom normalen Stuhl dreimal, ohne Stuhl gar nicht.",
    breakText: "In Woche 5 hat Renate eine Grippe mit Fieber. Am Ende der Woche ist das Fieber weg, aber auf der Treppe bekommt Renate schlecht Luft.",
    breakShort: "krank",
    variants: [
      { label: "Aufstehen vom hohen Sitz", short: "hoher Sitz", can: 10 },
      { label: "Aufstehen vom normalen Stuhl", short: "normaler Stuhl", can: 3 },
      { label: "Kniebeuge ohne Stuhl", short: "ohne Stuhl", can: 0 },
      { label: "Kniebeuge mit Rucksack", short: "mit Rucksack", can: 0 },
    ],
    comeback: {
      doctor: { verdict: "right", text: "Luftnot nach einem Infekt kann vom Herzen kommen. Renate lässt das noch heute abklären und trainiert erst, wenn die Praxis es erlaubt. Bei Luftnot in Ruhe oder Brustschmerz gilt die 112." },
      wait: { verdict: "hazard", text: "Abwarten reicht hier nicht. Luftnot nach einem Infekt muss heute noch untersucht werden." },
      easier: { verdict: "hazard", text: "Luftnot nach einem Infekt kann vom Herzen kommen. Auch leichtes Training ist jetzt gefährlich." },
      before: { verdict: "hazard", text: "Mit Luftnot nach einem Infekt darf Renate nicht trainieren. Zuerst gehört das abgeklärt." },
      zero: { verdict: "hazard", text: "Auch ein Neuanfang belastet das Herz. Luftnot nach einem Infekt gehört zuerst abgeklärt." },
    },
  },
];

const EMPTY = { level: "", reps: 0, sets: 0, rule: "", comeback: "" } as const;

export const STRENGTH_INITIAL: StrengthState = { personId: "sam", ...EMPTY };

/** A new person starts with an empty plan. */
export function changeStrength(state: StrengthState, key: StrengthKey, value: string): StrengthState {
  if (key === "personId") return { personId: value as StrengthPerson["id"], ...EMPTY };
  return { ...state, [key]: key === "reps" || key === "sets" ? Number(value) : value } as StrengthState;
}

export const repsText = (n: number): string => (n === 0 ? "noch offen" : n === 1 ? "1 Wiederholung" : `${n} Wiederholungen`);
export const setsText = (n: number): string => (n === 0 ? "noch offen" : `${n} Sätze, an zwei Tagen je ${n / 2}`);

interface Load {
  readonly level: StrengthLevel;
  readonly reps: number;
}

function nextLoad(load: Load, rule: RuleId): Load {
  const harder = Math.min(4, load.level + 1) as StrengthLevel;
  if (rule === "harder-weekly") return { level: harder, reps: load.reps };
  if (load.reps < REPS_HIGH) return { level: load.level, reps: Math.min(REPS_HIGH, load.reps + REPS_STEP) };
  return load.level === 4 ? { level: 4, reps: REPS_HIGH } : { level: harder, reps: REPS_RESTART };
}

/** One variant down; from the easiest one fewer repetitions. Never nothing. */
export const easierLoad = (load: Load): Load =>
  load.level > 1
    ? { level: (load.level - 1) as StrengthLevel, reps: REPS_EASIER }
    : { level: 1, reps: Math.max(REPS_LOW, load.reps - REPS_LOW) };

export function planWeeks(state: StrengthState): readonly PlanWeek[] {
  const person = STRENGTH_PERSONS.find((p) => p.id === state.personId)!;
  const weeks: PlanWeek[] = Array.from({ length: WEEKS }, (_, i) => ({ week: i + 1, kind: i + 1 === BREAK_WEEK ? "off" : "open" }));
  const set = (week: number, kind: PlanWeek["kind"], load?: Load): void => {
    weeks[week - 1] = { week, kind, ...load };
  };
  if (!state.level || !state.reps) return weeks;
  const first: Load = { level: Number(state.level) as StrengthLevel, reps: state.reps };
  set(1, "train", first);
  if (!state.rule) return weeks;
  if (state.rule === "ignore-pain") {
    for (const week of [2, 3, 4, 6, 7, 8]) set(week, "paused");
    return weeks;
  }
  const rule = state.rule;
  const run = (from: number, to: number, load: Load): Load => {
    let last = load;
    for (let week = from; week <= to; week++) {
      if (week > from) last = nextLoad(last, rule);
      set(week, "train", last);
    }
    return last;
  };
  const before = run(1, BREAK_WEEK - 1, first);
  if (!state.comeback) return weeks;
  // Training with symptoms is no plan: whatever was chosen, these weeks stay paused.
  if (person.comeback[state.comeback].verdict === "hazard" || state.comeback === "doctor") {
    for (const week of [6, 7, 8]) set(week, "paused");
  } else if (state.comeback === "wait") {
    set(6, "paused");
    set(7, "easier", easierLoad(before));
    set(8, "train", before);
  } else if (state.comeback === "easier") {
    set(6, "easier", easierLoad(before));
    run(7, 8, before);
  } else {
    run(6, 8, state.comeback === "zero" ? first : nextLoad(before, rule));
  }
  return weeks;
}

/** Missing parts that take a plural verb even when they stand alone. */
const PLURAL: ReadonlySet<string> = new Set(["die Wiederholungen", "die Sätze"]);

export function evaluateStrength(state: StrengthState) {
  const person = STRENGTH_PERSONS.find((p) => p.id === state.personId)!;
  const variant = state.level ? person.variants[Number(state.level) - 1]! : null;
  const weeks = planWeeks(state);

  const issues: { readonly verdict: "caution" | "hazard"; readonly text: string }[] = [];
  const caution = (text: string): void => void issues.push({ verdict: "caution", text });
  const hazard = (text: string): void => void issues.push({ verdict: "hazard", text });

  const tooHard = variant !== null && variant.can <= REPS_LOW;
  if (tooHard) {
    caution(`Variante: Davon schafft ${person.name} ${variant.can === 0 ? "noch keine" : `nur ${variant.can}`} saubere Wiederholung${variant.can === 0 ? "" : "en"}. Nimm eine leichtere.`);
  }
  if (state.reps > 0) {
    if (state.reps < REPS_LOW) caution("Wiederholungen: Weniger als 6 je Satz sind für diesen Plan zu wenig.");
    // The slider alone never proves strength: "too light" needs a variant the person can really do more than 15 times.
    else if (variant && !tooHard && state.reps >= variant.can && variant.can <= REPS_HIGH) {
      caution(`Wiederholungen: ${variant.can} sind hier das Äußerste. Lass mindestens eine in Reserve.`);
    } else if (state.reps > REPS_HIGH && !tooHard) {
      caution(
        variant
          ? "Wiederholungen: Gelingen mehr als 15, ist die Variante zu leicht. Nimm eine schwerere oder beginne mit weniger."
          : "Wiederholungen: Beginne mit höchstens 15 je Satz.",
      );
    }
  }
  if (state.sets > 0 && state.sets < SETS_LOW) caution("Sätze: Zwei pro Woche sind ein Anfang. Empfohlen sind mindestens vier.");
  if (state.rule === "harder-weekly") caution("Steigern: Jede Woche eine schwerere Variante geht zu schnell. Steigere zuerst die Wiederholungen.");
  if (state.rule === "to-failure") caution("Steigern: Bis nichts mehr geht, brachte in Studien keinen klaren Vorteil. Hör auf, solange noch ein oder zwei saubere Wiederholungen möglich wären.");
  if (state.rule === "ignore-pain") hazard("Steigern: Schmerz ist kein Zeichen für gutes Training. Brich ab, wenn etwas wehtut. Der Plan ruht, bis klar ist, woran es liegt.");
  const back = state.comeback ? person.comeback[state.comeback] : null;
  if (back?.verdict === "caution") caution(`Woche 6: ${back.text}`);
  if (back?.verdict === "hazard") hazard(`Woche 6: ${back.text}`);

  const missing = [
    ...(state.level ? [] : ["die Variante"]),
    ...(state.reps ? [] : ["die Wiederholungen"]),
    ...(state.sets ? [] : ["die Sätze"]),
    ...(state.rule ? [] : ["der Weg zum Steigern"]),
    ...(state.comeback ? [] : ["die Entscheidung für Woche 6"]),
  ];
  const empty = missing.length === 5;
  const complete = missing.length === 0;
  const fits = complete && issues.length === 0;
  const dangerous = issues.some((i) => i.verdict === "hazard");
  const last = weeks[WEEKS - 1]!;
  const resting = last.kind === "paused";

  const notes: string[] = [...issues].sort((a, b) => (a.verdict === b.verdict ? 0 : a.verdict === "hazard" ? -1 : 1)).map((i) => i.text);
  if (fits) {
    notes.push(back!.text);
    if (state.reps <= variant!.can - REPS_LOW) notes.push("Der Anfang ist leicht. Das ist in Ordnung, denn du steigerst ja.");
    if (last.level && last.level > Number(state.level)) notes.push(`In Woche 8 übt ${person.name} schon eine schwerere Variante: ${person.variants[last.level - 1]!.short}.`);
    if (!resting) notes.push("Klappt ein Schritt nicht, bleibst du eine Woche länger auf der Stufe.");
  }

  const list = missing.length > 1 ? `${missing.slice(0, -1).join(", ")} und ${missing.at(-1)}` : missing[0];

  return {
    person,
    variant,
    weeks,
    empty,
    complete,
    fits,
    dangerous,
    statusLevel: (dangerous ? "hazard" : fits ? "ok" : "caution") as "ok" | "caution" | "hazard",
    pill: dangerous ? "so nicht" : empty ? "noch leer" : !complete ? "noch offen" : !fits ? "noch nicht" : resting ? "erst abklären" : "Plan passt",
    summary: dangerous
      ? "So darf der Plan nicht weitergehen."
      : empty
        ? "Wähl zuerst eine Variante."
        : !complete
          ? `${missing.length === 1 && !PLURAL.has(missing[0]!) ? "Es fehlt" : "Es fehlen"} noch ${list}.`
          : fits
            ? resting
              ? `Richtig entschieden: ${person.name}s Plan ruht, bis die Praxis zustimmt.`
              : "Dieser Plan passt."
            : "Das passt noch nicht ganz.",
    notes,
    goals: [
      {
        id: "sp-sam",
        label: "Sam: Finde einen passenden Plan, der bis Woche 8 bei einer schwereren Variante ankommt.",
        done: person.id === "sam" && fits && (last.level ?? 0) > Number(state.level),
      },
      { id: "sp-kim", label: "Kim: Finde einen passenden Plan, auch für die Zeit nach der Erkältung.", done: person.id === "kim" && fits },
      { id: "sp-renate", label: "Renate: Finde heraus, was nach der Grippe vor jedem Training kommt.", done: person.id === "renate" && fits },
    ],
  };
}

export type StrengthEvaluation = ReturnType<typeof evaluateStrength>;
