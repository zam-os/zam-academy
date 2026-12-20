export interface FlowLabInput {
  readonly arrivalsPerDay: number;
  readonly resetIntervalDays: number;
  readonly skipDay3: boolean;
  readonly dailyCapacity: number;
  readonly setupMinutes: number;
  readonly minutesPerItem: number;
}

export interface FlowDayPoint {
  readonly day: number;
  readonly label: string;
  readonly skipped: boolean;
  readonly peakBeforeReset: number;
  readonly endOfDay: number;
  readonly cleared: number;
  readonly activeMinutes: number;
}

export interface FlowLabResult {
  readonly meanWaitDays: number;
  readonly meanBacklog: number;
  readonly peakBacklog: number;
  readonly resetsPerWeek: number;
  readonly isStationaryWeekly: boolean;
  readonly weeklyActiveMinutes: number;
  readonly weeklySetupMinutes: number;
  readonly day6EndBacklog: number;
  readonly days: readonly FlowDayPoint[];
  readonly batchingNote: string;
}

export interface LabGoalStatus {
  readonly id: string;
  readonly label: string;
  readonly reached: boolean;
}

export const INITIAL_FLOW_INPUT: FlowLabInput = {
  arrivalsPerDay: 6,
  resetIntervalDays: 7,
  skipDay3: false,
  dailyCapacity: 6,
  setupMinutes: 2,
  minutesPerItem: 1,
};

const DAY_LABELS = ["Tag 1", "Tag 2", "Tag 3", "Tag 4", "Tag 5", "Tag 6", "Tag 7"] as const;

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function clampNum(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function normalizeFlowInput(raw: FlowLabInput): FlowLabInput {
  return {
    arrivalsPerDay: clampInt(raw.arrivalsPerDay, 2, 12),
    resetIntervalDays: clampInt(raw.resetIntervalDays, 1, 7),
    skipDay3: Boolean(raw.skipDay3),
    dailyCapacity: clampInt(raw.dailyCapacity, 2, 14),
    setupMinutes: Math.round(clampNum(raw.setupMinutes, 1, 5) * 2) / 2,
    minutesPerItem: Math.round(clampNum(raw.minutesPerItem, 0.5, 2) * 2) / 2,
  };
}

/**
 * Computes backlog and active-time dynamics from Little's Law (W = T / 2 for
 * uniform arrivals cleared every T days -> stationary weekly mean 7/T resets)
 * or a 7-day daily-reset schedule with a skipped Day 3
 * (remaining = max(0, previous + arrivals - capacity)).
 */
export function simulateFlow(rawInput: FlowLabInput): FlowLabResult {
  const input = normalizeFlowInput(rawInput);
  const { arrivalsPerDay, resetIntervalDays, skipDay3, dailyCapacity, setupMinutes, minutesPerItem } =
    input;

  if (!skipDay3) {
    const meanWaitDays = resetIntervalDays / 2;
    const meanBacklog = arrivalsPerDay * meanWaitDays;
    const peakBacklog = arrivalsPerDay * resetIntervalDays;
    const resetsPerWeek = 7 / resetIntervalDays;
    const weeklySetupMinutes = resetsPerWeek * setupMinutes;
    const weeklyActiveMinutes = 7 * arrivalsPerDay * minutesPerItem + weeklySetupMinutes;

    const days: FlowDayPoint[] = [];
    let running = 0;
    for (let i = 0; i < 7; i++) {
      const day = i + 1;
      const before = running + arrivalsPerDay;
      const isResetDay = day % resetIntervalDays === 0;
      const cleared = isResetDay ? before : 0;
      const endOfDay = isResetDay ? 0 : before;
      const activeMinutes = isResetDay ? setupMinutes + cleared * minutesPerItem : 0;
      days.push({
        day,
        label: DAY_LABELS[i],
        skipped: false,
        peakBeforeReset: before,
        endOfDay,
        cleared,
        activeMinutes,
      });
      running = endOfDay;
    }

    const batchingNote =
      resetIntervalDays <= 2
        ? "Kurze Intervalle halten Flächen frei. Für Waschmaschine und Spülmaschine gilt der Batching-Zielkonflikt: sofort vorsortieren, aber erst bei voller Beladung starten."
        : "Bei langen Intervallen wächst der sichtbare Stau proportional zu T (Faktor " +
          String(resetIntervalDays) +
          " gegenüber täglichem Reset) und blockiert Arbeitsflächen.";

    return {
      meanWaitDays,
      meanBacklog,
      peakBacklog,
      resetsPerWeek,
      isStationaryWeekly: true,
      weeklyActiveMinutes,
      weeklySetupMinutes,
      day6EndBacklog: days[5].endOfDay,
      days,
      batchingNote,
    };
  }

  // Skip-day mode: daily reset attempted every day except Day 3.
  const days: FlowDayPoint[] = [];
  let remaining = 0;
  let totalMinutes = 0;
  let totalSetup = 0;
  let activeResetDays = 0;
  let peakBacklog = 0;
  let sumMidDay = 0;

  for (let i = 0; i < 7; i++) {
    const day = i + 1;
    const skipped = day === 3;
    const cap = skipped ? 0 : dailyCapacity;
    const before = remaining + arrivalsPerDay;
    const cleared = Math.min(before, cap);
    const endOfDay = Math.max(0, before - cap);
    const setup = !skipped && cleared > 0 ? setupMinutes : 0;
    if (setup > 0) activeResetDays += 1;
    const activeMinutes = setup + cleared * minutesPerItem;

    peakBacklog = Math.max(peakBacklog, before);
    sumMidDay += (remaining + before) / 2;
    totalMinutes += activeMinutes;
    totalSetup += setup;

    days.push({
      day,
      label: DAY_LABELS[i],
      skipped,
      peakBeforeReset: before,
      endOfDay,
      cleared,
      activeMinutes,
    });
    remaining = endOfDay;
  }

  const meanBacklog = sumMidDay / 7;
  const meanWaitDays = meanBacklog / arrivalsPerDay;
  const day6EndBacklog = days[5].endOfDay;
  const batchingNote =
    dailyCapacity <= arrivalsPerDay
      ? "Ohne Kapazitätspuffer (c ≤ λ) bleibt der Rückstau nach einem Ausfalltag dauerhaft stehen."
      : day6EndBacklog === 0
        ? "Mit kleinem Kapazitätspuffer (c > λ) baut sich der Ausfalltag-Rückstau bis Tag 6 vollständig ab."
        : "Der Puffer baut den Rückstau ab, reicht aber bis Tag 6 noch nicht ganz — erhöhe die Tageskapazität weiter.";

  return {
    meanWaitDays,
    meanBacklog,
    peakBacklog,
    resetsPerWeek: activeResetDays,
    isStationaryWeekly: false,
    weeklyActiveMinutes: totalMinutes,
    weeklySetupMinutes: totalSetup,
    day6EndBacklog,
    days,
    batchingNote,
  };
}

export function evaluateFlowGoals(rawInput: FlowLabInput): readonly LabGoalStatus[] {
  const input = normalizeFlowInput(rawInput);
  const res = simulateFlow(input);
  return [
    {
      id: "low-backlog",
      label:
        "Stau begrenzen: ohne Ausfalltag bei mindestens 6 Teilen/Tag den mittleren Bestand L auf höchstens 6 Teile senken.",
      reached: !input.skipDay3 && input.arrivalsPerDay >= 6 && res.meanBacklog <= 6,
    },
    {
      id: "skip-recovery",
      label:
        "Ausfalltag auffangen: Ausfalltag (Tag 3) bei mindestens 6 Teilen/Tag aktivieren und den Endbestand an Tag 6 wieder auf 0 bringen.",
      reached: input.skipDay3 && input.arrivalsPerDay >= 6 && res.day6EndBacklog === 0,
    },
    {
      id: "balanced-setup",
      label:
        "Rüstzeit & Spitze ausbalancieren: ohne Ausfalltag bei 6 Teilen/Tag und mindestens 2 min Rüstzeit den Spitzenbestand auf höchstens 12 Teile UND die Ø Wochenzeit auf höchstens 50 min halten.",
      reached:
        !input.skipDay3 &&
        input.arrivalsPerDay === 6 &&
        input.setupMinutes >= 2 &&
        input.minutesPerItem >= 1 &&
        res.peakBacklog <= 12 &&
        res.weeklyActiveMinutes <= 50,
    },
  ];
}
