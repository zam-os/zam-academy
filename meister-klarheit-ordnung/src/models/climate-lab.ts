import type { LabGoalStatus } from "./flow-lab";

export type VentMode = "none" | "tilt" | "shock";

export interface ClimateLabInput {
  readonly roomTempC: number;
  readonly outdoorTempC: number;
  readonly indoorRhPct: number;
  readonly laundryIndoors: boolean;
  readonly ventMode: VentMode;
}

export interface ClimateLabResult {
  readonly effectiveRhPct: number;
  readonly dewPointC: number;
  readonly wallTempC: number;
  readonly wallRhPct: number;
  readonly condensation: boolean;
  readonly moldRisk: "low" | "medium" | "high";
  readonly summary: string;
  readonly advice: string;
}

export const INITIAL_CLIMATE_INPUT: ClimateLabInput = {
  roomTempC: 18,
  outdoorTempC: 0,
  indoorRhPct: 65,
  laundryIndoors: true,
  ventMode: "tilt",
};

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
}

/** Saturation vapor pressure in hPa using Magnus formula over water. */
export function saturationVaporPressureHpa(tempC: number): number {
  return 6.112 * Math.exp((17.62 * tempC) / (243.12 + tempC));
}

/** Exact dew point in °C from temperature and relative humidity (1–100 %). */
export function dewPointC(tempC: number, rhPct: number): number {
  const rh = clamp(rhPct, 5, 100);
  const vp = saturationVaporPressureHpa(tempC) * (rh / 100);
  const ratio = Math.log(vp / 6.112);
  return (243.12 * ratio) / (17.62 - ratio);
}

export function normalizeClimateInput(raw: ClimateLabInput): ClimateLabInput {
  return {
    roomTempC: Math.round(clamp(raw.roomTempC, 16, 22)),
    outdoorTempC: Math.round(clamp(raw.outdoorTempC, -5, 15) / 5) * 5,
    indoorRhPct: Math.round(clamp(raw.indoorRhPct, 40, 80) / 5) * 5,
    laundryIndoors: Boolean(raw.laundryIndoors),
    ventMode: raw.ventMode === "none" || raw.ventMode === "shock" ? raw.ventMode : "tilt",
  };
}

/**
 * Simplified didactic building-physics model for room humidity, dew point
 * (Magnus formula), exterior corner temperature (example DIN 4108 factor
 * f_Rsi = 0.76 minus window-reveal cooling), and surface relative humidity
 * against the UBA 70–80 % mold threshold (80 % red calculation cutoff) vs.
 * physical condensation (100 % saturation, wallTemp <= dewPoint).
 */
export function evaluateClimate(rawInput: ClimateLabInput): ClimateLabResult {
  const input = normalizeClimateInput(rawInput);
  const moistureBump = input.laundryIndoors ? 10 : 0;
  const coldOutdoor = input.outdoorTempC <= 10;

  let rhDelta = 16; // No ventilation: moisture from breathing/living accumulates indoors
  let revealCoolingC = 0;
  if (input.ventMode === "tilt") {
    rhDelta = -3;
    revealCoolingC = coldOutdoor ? 3.5 : 1.2;
  } else if (input.ventMode === "shock") {
    rhDelta = coldOutdoor ? -20 : -12;
    revealCoolingC = 0.4;
  }

  const effectiveRhPct = Math.round(clamp(input.indoorRhPct + moistureBump + rhDelta, 25, 95));
  const vp = saturationVaporPressureHpa(input.roomTempC) * (effectiveRhPct / 100);
  const dpRaw = dewPointC(input.roomTempC, effectiveRhPct);

  const fRsi = 0.76;
  const rawWallTemp = Math.min(
    input.roomTempC,
    input.outdoorTempC + fRsi * (input.roomTempC - input.outdoorTempC) - revealCoolingC,
  );
  const wallSatRaw = saturationVaporPressureHpa(rawWallTemp);
  const rawWallRh = (vp / wallSatRaw) * 100;
  const condensation = rawWallTemp <= dpRaw;

  const wallTempC = Math.round(rawWallTemp * 10) / 10;
  const dewPointRounded = Math.round(dpRaw * 10) / 10;
  const wallRhPct = condensation
    ? 100
    : Math.min(99.9, Math.round(clamp(rawWallRh, 15, 99.9) * 10) / 10);

  const moldRisk: "low" | "medium" | "high" =
    wallRhPct >= 80 ? "high" : wallRhPct >= 70 ? "medium" : "low";

  const summary = condensation
    ? "Achtung: Kondenswasser an der kalten Außenwand/Laibung (Wand ≤ Taupunkt) — akutes Schimmelrisiko!"
    : moldRisk === "high"
      ? "Hohes Schimmelrisiko: Relative Feuchte direkt an der Wandoberfläche liegt bei ≥ 80 % (UBA/DIN-Rechengrenze, auch ohne Tauwasser)."
      : moldRisk === "medium"
        ? "Übergangsbereich (70–79,9 % Wandfeuchte): Laut UBA kann Schimmel bei längerer Einwirkung bereits ab 70 % wachsen."
        : "Sicherer Bereich (< 70 % Wandfeuchte): Unterhalb der UBA-Schimmelzone (70–80 %) bei gutem Raumklima.";

  const advice =
    input.ventMode === "tilt"
      ? "Kippfenster tauschen Luft nur langsam aus, kühlen aber die Fensterlaibung stark aus (UBA) — genau dort steigt die Wandfeuchte rasch über 80 % bis zum Tauwasser."
      : input.ventMode === "none"
        ? "Ohne regelmäßiges Lüften stauen sich Feuchte (Atmung, Kochen, Duschen, Wäsche) und verbrauchte Raumluft (CO₂) an kalten Außenwänden an."
        : input.laundryIndoors
          ? "Kurzes Stoß-/Querlüften (5–10 min, Fenster weit öffnen) führt Feuchte ab, ohne Wände auszukühlen. Bei Wäsche drinnen zusätzlich Tür schließen, gut heizen und Ausgangsfeuchte im Blick behalten."
          : "Stoß-/Querlüften hält die Wandoberfläche warm und senkt gleichzeitig Raumfeuchte und CO₂-Belastung.";

  return {
    effectiveRhPct,
    dewPointC: dewPointRounded,
    wallTempC,
    wallRhPct,
    condensation,
    moldRisk,
    summary,
    advice,
  };
}

export function evaluateClimateGoals(rawInput: ClimateLabInput): readonly LabGoalStatus[] {
  const input = normalizeClimateInput(rawInput);
  const res = evaluateClimate(input);
  return [
    {
      id: "stop-condensation",
      label:
        "Wäsche-Falle im Winter entschärfen: Bei 0 °C draußen und Wäscheständer im Raum durch Stoßlüften, Heizen (≥ 20 °C) und begrenzte Ausgangsfeuchte (≤ 55 %) Kondenswasser stoppen und die Wandfeuchte sicher unter 70 % bringen.",
      reached:
        input.outdoorTempC <= 0 &&
        input.laundryIndoors &&
        input.ventMode === "shock" &&
        input.roomTempC >= 20 &&
        !res.condensation &&
        res.wallRhPct < 70,
    },
    {
      id: "optimal-living",
      label:
        "Gesundes Wohnklima einstellen: Bei 20–21 °C, Stoßlüften und ohne Wäsche im Zimmer die Raumfeuchte in den Zielbereich (40–55 %) und die Wandfeuchte sicher unter 70 % bringen.",
      reached:
        input.roomTempC >= 20 &&
        input.roomTempC <= 21 &&
        !input.laundryIndoors &&
        input.ventMode === "shock" &&
        res.effectiveRhPct >= 40 &&
        res.effectiveRhPct <= 55 &&
        res.wallRhPct < 70,
    },
    {
      id: "tilt-trap",
      label:
        "Kippfenster-Risiko ohne Tauwasser nachweisen: Ohne Wäscheständer bei 5 °C draußen zeigen, dass ein kühles Zimmer (16 °C) mit Kippfenster trotz 65 % Startfeuchte die 80-%-Wandgrenze überschreitet (Schimmelrisiko ohne sichtbare Tropfen).",
      reached:
        !input.laundryIndoors &&
        input.outdoorTempC === 5 &&
        input.roomTempC === 16 &&
        input.indoorRhPct === 65 &&
        input.ventMode === "tilt" &&
        !res.condensation &&
        res.wallRhPct >= 80,
    },
  ];
}
