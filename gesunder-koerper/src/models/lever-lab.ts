/**
 * Hauptlabor 4: how weight, distance and help change the load moment of a box. M = F · d with F = kg · 9.81 in whole newtons and the
 * horizontal distance between the lower back and the centre of the load.
 *
 * Invariants with their own tests: half the distance means half the moment; the shape of the back changes nothing in
 * M and opens the evidence instead; the lab never turns mechanics into a risk of injury and never calls a lift safe.
 */
export type LeverKey = "caseId" | "kg" | "cm" | "height" | "aid" | "back";
export type HeightId = "floor" | "knee" | "hip";
export type AidId = "alone" | "split" | "two" | "cart";
export type BackId = "straight" | "round";

export interface LeverState {
  readonly caseId: LeverCase["id"];
  readonly kg: number;
  /** Horizontal distance in centimetres. */
  readonly cm: number;
  readonly height: HeightId;
  readonly aid: AidId;
  /** "" until the learner tries the switch. */
  readonly back: "" | BackId;
}

export interface LeverCase {
  readonly id: "alex" | "kim" | "toni";
  readonly label: string;
  readonly text: string;
  readonly start: { readonly kg: number; readonly cm: number; readonly height: HeightId };
}

export const GRAVITY = 9.81;
export const KG_MIN = 5;
export const KG_MAX = 30;
export const CM_MIN = 20;
export const CM_MAX = 70;
export const CM_STEP = 5;

export const LEVER_CASES: readonly LeverCase[] = [
  {
    id: "alex",
    label: "Alex, Bücherkiste",
    text: "Alex zieht um. Eine Bücherkiste mit 20 kg steht am Boden, 60 cm vor Alex.",
    start: { kg: 20, cm: 60, height: "floor" },
  },
  {
    id: "kim",
    label: "Kim, Getränkekasten",
    text: "Kim will einen Getränkekasten mit 16 kg aus dem Kofferraum holen. Er steht ganz hinten, 60 cm von Kim entfernt.",
    start: { kg: 16, cm: 60, height: "knee" },
  },
  {
    id: "toni",
    label: "Toni, Material",
    text: "Toni bringt im Dienst jeden Tag Kartons mit 12 kg vom Lager auf die Station. Der erste steht am Boden, 50 cm vor Toni.",
    start: { kg: 12, cm: 50, height: "floor" },
  },
];

export const HEIGHTS: readonly { readonly id: HeightId; readonly label: string }[] = [
  { id: "floor", label: "Vom Boden" },
  { id: "knee", label: "Von Kniehöhe" },
  { id: "hip", label: "Von Hüfthöhe" },
];

export const AIDS: readonly { readonly id: AidId; readonly label: string }[] = [
  { id: "alone", label: "Allein und auf einmal" },
  { id: "split", label: "In zwei Hälften aufteilen" },
  { id: "two", label: "Zu zweit tragen" },
  { id: "cart", label: "Mit der Sackkarre rollen" },
];

export const BACKS: readonly { readonly id: BackId; readonly label: string }[] = [
  { id: "straight", label: "Gerader Rücken" },
  { id: "round", label: "Runder Rücken" },
];

const startOf = (c: LeverCase): LeverState => ({ caseId: c.id, ...c.start, aid: "alone", back: "" });

export const LEVER_INITIAL: LeverState = startOf(LEVER_CASES[0]!);

/** A new case starts with its own box. */
export function changeLever(state: LeverState, key: LeverKey, value: string): LeverState {
  if (key === "caseId") return startOf(LEVER_CASES.find((c) => c.id === value)!);
  return { ...state, [key]: key === "kg" || key === "cm" ? Number(value) : value } as LeverState;
}

/** Load one person lifts at once, in kilograms. A cart carries the box itself. */
export const liftedKg = (kg: number, aid: AidId): number => (aid === "cart" ? 0 : aid === "alone" ? kg : kg / 2);

/** Weight force in whole newtons, as in a written calculation: so force times distance on screen gives the moment shown. */
export const loadForce = (kg: number): number => Math.round(kg * GRAVITY);

/** Load moment at the lower back in newton metres. */
export const loadMoment = (kg: number, cm: number): number => (loadForce(kg) * cm) / 100;

export const MOMENT_MAX = loadMoment(KG_MAX, CM_MAX);

export function evaluateLever(state: LeverState) {
  const scene = LEVER_CASES.find((c) => c.id === state.caseId)!;
  const { start } = scene;
  const kg = liftedKg(state.kg, state.aid);
  const force = loadForce(kg);
  const moment = loadMoment(kg, state.cm);
  const startMoment = loadMoment(start.kg, start.cm);
  const rolling = state.aid === "cart";
  const lifts = rolling ? 0 : state.aid === "split" ? 2 : 1;
  const untouched = state.kg === start.kg && state.cm === start.cm && state.aid === "alone";
  const change = Math.round(moment) - Math.round(startMoment);
  const sameBox = state.kg === start.kg;

  const notes: string[] = [];
  if (rolling) {
    notes.push("Die Karre trägt das Gewicht, du kippst und schiebst nur. Für Stufen brauchst du einen anderen Weg.");
    if (scene.id === "toni") notes.push("Damit fängt auch der Arbeitgeber an: Heben von Hand, das den Rücken gefährdet, muss er zuerst vermeiden (§ 2 LasthandhabV).");
  } else {
    if (state.cm * 2 === start.cm && sameBox && state.aid === "alone") notes.push("Halber Abstand, halbes Lastmoment.");
    if (state.aid === "split") notes.push("Zwei Gänge statt einem: Jede Hälfte zieht nur halb so stark, dafür hebst du zweimal.");
    if (state.aid === "two") notes.push("Zu zweit trägt jede Person ungefähr die Hälfte. Sprecht euch ab, damit ihr gleichzeitig anhebt.");
    if (state.height === "floor") notes.push("Vom Boden musst du dich weit bücken. Dann zieht auch dein Oberkörper nach unten. Das rechnet der Prüfstand nicht mit.");
    if (state.height === "hip") notes.push("Auf Hüfthöhe musst du dich kaum bücken. Stell schwere Dinge deshalb gleich dorthin.");
  }
  if (state.back) {
    notes.push(
      `${state.back === "round" ? "Runder" : "Gerader"} Rücken: Das Lastmoment bleibt gleich, denn in Kraft mal Abstand kommt die Form des Rückens nicht vor.`,
      "Zur Beleglage: Ein runder Rücken war in Studien kein erkennbarer Risikofaktor für Rückenschmerz, die Beweissicherheit ist aber niedrig. Schulungen zum richtigen Heben senkten Rückenschmerzen nicht erkennbar.",
    );
  }

  return {
    scene,
    kg,
    force,
    moment,
    startMoment,
    lifts,
    rolling,
    statusLevel: (change < 0 ? "ok" : "caution") as "ok" | "caution",
    pill: rolling ? "nicht gehoben" : untouched ? "Ausgangslage" : change < 0 ? "weniger Lastmoment" : change > 0 ? "mehr Lastmoment" : "gleiches Lastmoment",
    summary: rolling
      ? "Gerollt statt gehoben: Am Rücken dreht keine Last."
      : untouched
        ? `Ausgangslage: ${Math.round(startMoment)} Nm. Verändere Abstand, Gewicht oder Hilfe.`
        : change === 0
          ? `Das Lastmoment ist mit ${Math.round(moment)} Nm so groß wie am Anfang.`
          : `Das Lastmoment beträgt ${Math.round(moment)} Nm, am Anfang waren es ${Math.round(startMoment)} Nm.`,
    notes,
    goals: [
      {
        id: "lv-half",
        label: "Alex: Halbiere das Lastmoment der Bücherkiste nur über den Abstand.",
        done: scene.id === "alex" && sameBox && state.aid === "alone" && moment <= startMoment / 2,
      },
      {
        id: "lv-quarter",
        label: "Kim: Senke das Lastmoment auf höchstens ein Viertel, ohne etwas im Auto zu lassen und ohne Karre.",
        done: scene.id === "kim" && sameBox && !rolling && moment <= startMoment / 4,
      },
      {
        id: "lv-avoid",
        label: "Toni: Bring den ganzen Karton auf die Station, ohne ihn von Hand zu heben.",
        done: scene.id === "toni" && sameBox && rolling,
      },
    ],
  };
}

export type LeverEvaluation = ReturnType<typeof evaluateLever>;
