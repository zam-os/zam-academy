/**
 * Hauptlabor 1a: the two processes of sleep for Alex over 48 hours. The model draws shapes and directions; the axes
 * carry no values, and the picture says "Modell, keine Vorhersage". Pressure rises towards a ceiling while Alex is
 * awake and falls while Alex sleeps (two-process model, borbely-2016). The clock is a day rhythm with an afternoon dip
 * and an evening peak (niosh-nachmittag, niosh-abendwach); light moves it (niosh-licht). Shifts are drawn enlarged.
 *
 * Invariants with their own tests, over all settings: a long late nap leaves less pressure at bedtime than a short
 * early one, and that one less than none; bright evening light never moves the clock forward.
 */
export type NapId = "none" | "short" | "long";
export type MorningId = "inside" | "outside";
export type EveningId = "dim" | "bright";

export interface SleepModelState {
  /** Hour Alex gets up, in steps of half an hour. */
  readonly wake: number;
  readonly nap: NapId | "unselected";
  readonly morning: MorningId | "unselected";
  readonly evening: EveningId | "unselected";
}

export type SleepModelKey = keyof SleepModelState;

export const WAKE_MIN = 5;
export const WAKE_MAX = 10;
export const BEDTIME = 23;

export const NAPS: readonly { readonly id: NapId; readonly label: string; readonly start: number; readonly hours: number }[] = [
  { id: "none", label: "Kein Nickerchen", start: 0, hours: 0 },
  { id: "short", label: "20 Minuten um 14 Uhr", start: 14, hours: 1 / 3 },
  { id: "long", label: "90 Minuten um 17 Uhr", start: 17, hours: 1.5 },
];

export const MORNINGS: readonly { readonly id: MorningId; readonly label: string }[] = [
  { id: "outside", label: "Gleich nach draußen ans Tageslicht" },
  { id: "inside", label: "Drinnen bei Zimmerlicht" },
];

export const EVENINGS: readonly { readonly id: EveningId; readonly label: string }[] = [
  { id: "bright", label: "Helles Licht bis kurz vor dem Schlafen" },
  { id: "dim", label: "Gedimmtes Licht in den letzten drei Stunden" },
];

export const SLEEP_MODEL_INITIAL: SleepModelState = {
  wake: 10,
  nap: "unselected",
  morning: "unselected",
  evening: "unselected",
};

export function changeSleepModel(state: SleepModelState, key: SleepModelKey, value: string): SleepModelState {
  return key === "wake" ? { ...state, wake: Number(value) } : ({ ...state, [key]: value } as SleepModelState);
}

/** Speeds of the curve only; they shape the picture and are never shown as numbers. */
const RISE = 18.2;
const FALL = 4.2;
const STEP = 1 / 12;

export interface CurvePoint {
  /** Hours since midnight of the first day. */
  readonly t: number;
  readonly value: number;
}

function asleep(hour: number, wake: number, nap: NapId): boolean {
  const n = NAPS.find((x) => x.id === nap)!;
  return hour < wake || hour >= BEDTIME || (n.hours > 0 && hour >= n.start && hour < n.start + n.hours);
}

/** Pressure over two equal days, after enough earlier days that the start value no longer matters. */
export function pressureCurve(wake: number, nap: NapId): readonly CurvePoint[] {
  const perDay = Math.round(24 / STEP);
  const points: CurvePoint[] = [];
  let s = 0.4;
  for (let i = 0; i <= 12 * perDay; i++) {
    if (i >= 10 * perDay) points.push({ t: (i - 10 * perDay) * STEP, value: s });
    // The middle of the step, so a boundary never depends on rounding.
    const hour = ((i % perDay) + 0.5) * STEP;
    s = asleep(hour, wake, nap) ? s * Math.exp(-STEP / FALL) : 1 - (1 - s) * Math.exp(-STEP / RISE);
  }
  return points;
}

export const pressureAtBedtime = (wake: number, nap: NapId): number =>
  pressureCurve(wake, nap)[Math.round(BEDTIME / STEP)]!.value;

/** Waking signal of the clock, without unit. `shift` in hours: positive means later. */
export function clockSignal(hour: number, shift: number): number {
  const x = hour - shift;
  return Math.cos((2 * Math.PI * (x - 17)) / 24) + 0.6 * Math.cos((4 * Math.PI * (x - 20.5)) / 24);
}

/** Shift of the clock as it is drawn. Without bright morning light it drifts a little later on its own. */
export function clockShift(morning: MorningId, evening: EveningId): number {
  if (evening === "bright") return morning === "outside" ? 0 : 2;
  return morning === "outside" ? -1 : 0.5;
}

export type PressureLevel = "enough" | "some" | "little";
export type ClockLevel = "earlier" | "even" | "slightly-later" | "later";

const ENOUGH = 0.565;
const LITTLE = 0.5;

export const pressureLevel = (value: number): PressureLevel => (value >= ENOUGH ? "enough" : value >= LITTLE ? "some" : "little");

const clockLevel = (shift: number): ClockLevel => (shift < 0 ? "earlier" : shift === 0 ? "even" : shift < 1 ? "slightly-later" : "later");

export const PRESSURE_TEXT: Record<PressureLevel, string> = { enough: "hoch genug", some: "eher niedrig", little: "niedrig" };
export const CLOCK_TEXT: Record<ClockLevel, string> = {
  earlier: "nach vorn gerückt",
  even: "etwa im Takt",
  "slightly-later": "etwas nach hinten gerückt",
  later: "nach hinten gerückt",
};

export function evaluateSleepModel(state: SleepModelState) {
  const nap = state.nap === "unselected" ? null : state.nap;
  const lights = state.morning === "unselected" || state.evening === "unselected" ? null : { morning: state.morning, evening: state.evening };
  const pressure = nap ? pressureLevel(pressureAtBedtime(state.wake, nap)) : null;
  const shift = lights ? clockShift(lights.morning, lights.evening) : null;
  const clock = shift === null ? null : clockLevel(shift);
  const pressureFits = pressure === "enough";
  const clockFits = clock === "earlier" || clock === "even";
  const complete = pressure !== null && clock !== null;
  const fits = complete && pressureFits && clockFits;

  const notes: string[] = [];
  if (nap === "long") notes.push("Das lange Nickerchen am späten Nachmittag baut Schlafdruck ab, der um 23 Uhr fehlt.");
  if (nap === "short") notes.push("Das kurze Nickerchen am frühen Nachmittag kostet nur wenig Schlafdruck.");
  if (nap === "none") notes.push("Ohne Nickerchen wächst der Schlafdruck bis zum Abend durch.");
  if (nap && state.wake > 8 && !pressureFits) notes.push("Wer spät aufsteht, ist um 23 Uhr erst kurz wach. Auch das kostet Schlafdruck.");
  if (lights) {
    notes.push(
      lights.evening === "bright"
        ? lights.morning === "outside"
          ? "Helles Abendlicht schiebt die Uhr nach hinten, Morgenlicht zieht sie nach vorn. Im Modell hebt sich das ungefähr auf."
          : "Helles Abendlicht schiebt die Uhr nach hinten, und helles Morgenlicht fehlt als Gegengewicht."
        : lights.morning === "outside"
          ? "Morgenlicht zieht die Uhr nach vorn, und gedimmtes Licht am Abend stört sie nicht."
          : "Ohne helles Morgenlicht läuft die Uhr von allein eher etwas nach hinten.",
    );
  }

  let summary: string;
  if (!nap && !lights) summary = "Wähle ein Nickerchen und das Licht am Morgen und am Abend.";
  else if (!complete) summary = nap ? "Der Schlafdruck steht. Wähle jetzt das Licht am Morgen und am Abend." : "Die Uhr steht. Wähle jetzt das Nickerchen.";
  else if (fits) summary = "Um 23 Uhr passt beides: genug Schlafdruck, und die Uhr steht auf Abend.";
  else if (!pressureFits && !clockFits) summary = "Um 23 Uhr spricht beides gegen das Einschlafen: zu wenig Schlafdruck und eine späte Uhr.";
  else summary = pressureFits ? "Schlafdruck ist genug da, aber die Uhr ist nach hinten gerückt." : "Die Uhr passt, aber es fehlt Schlafdruck.";

  return {
    pressure,
    clock,
    shift,
    complete,
    fits,
    statusLevel: (fits ? "ok" : "caution") as "ok" | "caution",
    pill: !complete ? "noch offen" : fits ? "passt um 23 Uhr" : "passt noch nicht",
    summary,
    notes,
    goals: [
      {
        id: "sm-nap",
        label: "Lass Alex spätestens um 6:30 Uhr aufstehen und zeig, dass ein langes Nickerchen am späten Nachmittag trotzdem Schlafdruck kostet.",
        done: state.wake <= 6.5 && nap === "long",
      },
      { id: "sm-late", label: "Schieb die innere Uhr deutlich nach hinten.", done: clock === "later" },
      { id: "sm-fit", label: "Finde einen Tag, nach dem um 23 Uhr beides passt.", done: fits },
    ],
  };
}

export const hourText = (hour: number): string => {
  const h = Math.floor(hour);
  return hour === h ? `${h} Uhr` : `${h}:30 Uhr`;
};
