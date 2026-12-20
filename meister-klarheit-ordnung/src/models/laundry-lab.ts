import type { LabGoalStatus } from "./flow-lab";

export type LaundryItemId = "wool-sweater" | "color-shirts" | "white-towels" | "poly-sport";
export type WashProgram = "normal" | "gentle" | "wool";
export type DetergentType = "universal" | "color" | "wool-approved" | "delicate-generic";
export type WaterHardness = "soft" | "medium" | "hard";
export type DryingMode = "line" | "flat" | "tumble-low" | "tumble-normal";

export interface LaundryItemSpec {
  readonly id: LaundryItemId;
  readonly name: string;
  readonly fiber: string;
  readonly soil: "normal" | "heavy";
  readonly labelSummary: {
    readonly wash: string;
    readonly bleach: string;
    readonly dry: string;
    readonly iron: string;
    readonly decisiveKey: "wash" | "bleach" | "dry";
    readonly decisiveNote: string;
  };
  readonly allowedPrograms: readonly WashProgram[];
  readonly maxTempC: 30 | 40 | 60;
  readonly minRecommendedTempC: 20 | 30 | 60;
  readonly allowedDetergents: readonly DetergentType[];
  readonly allowSoftener: boolean;
  readonly maxLoadKg: number;
  readonly minEfficientLoadKg: number;
  readonly allowedDrying: readonly DryingMode[];
}

export const LAUNDRY_ITEMS: readonly LaundryItemSpec[] = [
  {
    id: "wool-sweater",
    name: "Merino-Wollpullover (dunkelblau)",
    fiber: "100 % Wolle (Proteinfaser / Keratin)",
    soil: "normal",
    labelSummary: {
      wash: "Woll-/Kaltwäsche max. 30 °C, sehr schonend",
      bleach: "Nicht bleichen",
      dry: "Kein Trockner · liegend trocknen",
      iron: "Max. 120 °C (1 Punkt), kein Dampfstoß",
      decisiveKey: "dry",
      decisiveNote:
        "Entscheidend: Proteinfaser (Wollwaschmittel nötig, max. 30 °C, kleine Wollbeladung ca. 1/5, liegend trocknen).",
    },
    allowedPrograms: ["wool"],
    maxTempC: 30,
    minRecommendedTempC: 20,
    allowedDetergents: ["wool-approved"],
    allowSoftener: false,
    maxLoadKg: 1.5,
    minEfficientLoadKg: 1,
    allowedDrying: ["flat"],
  },
  {
    id: "color-shirts",
    name: "Bunte Baumwoll-T-Shirts (Alltag)",
    fiber: "95 % Baumwolle, 5 % Elastan",
    soil: "normal",
    labelSummary: {
      wash: "Normalwäsche max. 40 °C (Alltag 20–30 °C)",
      bleach: "Nicht bleichen",
      dry: "Leine oder Schontrocknen (1 Punkt)",
      iron: "Max. 160 °C (2 Punkte, auf links)",
      decisiveKey: "bleach",
      decisiveNote:
        "Entscheidend: Nicht bleichen — Colorwaschmittel ohne Sauerstoffbleiche und optische Aufheller wählen.",
    },
    allowedPrograms: ["normal", "gentle"],
    maxTempC: 40,
    minRecommendedTempC: 20,
    allowedDetergents: ["color", "delicate-generic"],
    allowSoftener: false,
    maxLoadKg: 7,
    minEfficientLoadKg: 5,
    allowedDrying: ["line", "tumble-low"],
  },
  {
    id: "white-towels",
    name: "Weiße Handtücher & Putztücher (Hygiene)",
    fiber: "100 % Baumwolle (Frottee)",
    soil: "heavy",
    labelSummary: {
      wash: "Normalwäsche max. 60 °C",
      bleach: "Sauerstoffbleiche erlaubt",
      dry: "Leine oder Trockner normal",
      iron: "Max. 210 °C (3 Punkte)",
      decisiveKey: "wash",
      decisiveNote:
        "Entscheidend: Hygienewäsche bei 60 °C mit bleichmittelhaltigem Vollwaschpulver, volle Trommel, ohne Weichspüler.",
    },
    allowedPrograms: ["normal"],
    maxTempC: 60,
    minRecommendedTempC: 60,
    allowedDetergents: ["universal"],
    allowSoftener: false,
    maxLoadKg: 7,
    minEfficientLoadKg: 5,
    allowedDrying: ["line", "tumble-low", "tumble-normal"],
  },
  {
    id: "poly-sport",
    name: "Polyester-Laufshirt mit Elastan",
    fiber: "88 % Polyester, 12 % Elastan",
    soil: "normal",
    labelSummary: {
      wash: "Pflegeleicht max. 30 °C",
      bleach: "Nicht bleichen",
      dry: "Kein Trockner · auf der Leine trocknen",
      iron: "Nicht heiß bügeln (max. 120 °C / 1 Punkt)",
      decisiveKey: "dry",
      decisiveNote:
        "Entscheidend: max. 30 °C Pflegeleicht, kein Weichspüler, kein Trockner — an der Leine trocknen.",
    },
    allowedPrograms: ["gentle"],
    maxTempC: 30,
    minRecommendedTempC: 20,
    allowedDetergents: ["color", "delicate-generic"],
    allowSoftener: false,
    maxLoadKg: 3.5,
    minEfficientLoadKg: 2,
    allowedDrying: ["line"],
  },
];

/**
 * Program capacities for a 7 kg machine aligned with UBA fill ratios:
 * Normal = full (7 kg), Pflegeleicht = 1/2 (3.5 kg), Wolle = ~1/5 (1.5 kg on 0.5 kg steps).
 */
export const PROGRAM_CAPACITY_KG: Readonly<Record<WashProgram, number>> = {
  normal: 7,
  gentle: 3.5,
  wool: 1.5,
};

/** Example dosing table in ml for standard 4–5 kg load (normal vs. heavy soil). */
export const DOSE_TABLE_ML: Readonly<Record<WaterHardness, { normal: number; heavy: number }>> = {
  soft: { normal: 40, heavy: 60 },
  medium: { normal: 55, heavy: 80 },
  hard: { normal: 75, heavy: 105 },
};

export interface LaundryLabInput {
  readonly itemId: LaundryItemId;
  readonly program: WashProgram;
  readonly tempC: 20 | 30 | 40 | 60;
  readonly detergent: DetergentType;
  readonly softener: boolean;
  readonly hardness: WaterHardness;
  readonly loadKg: number;
  readonly doseMl: number;
  readonly drying: DryingMode;
}

export interface LaundryEvaluation {
  readonly item: LaundryItemSpec;
  readonly programCapacityKg: number;
  readonly effectiveMaxLoadKg: number;
  readonly effectiveMinLoadKg: number;
  readonly recommendedDoseMl: number;
  readonly doseMinOkMl: number;
  readonly doseMaxOkMl: number;
  readonly compatible: boolean;
  readonly dryingOk: boolean;
  readonly loadOk: boolean;
  readonly doseStatus: "under" | "ok" | "over";
  readonly issues: readonly string[];
  readonly notes: readonly string[];
}

export const INITIAL_LAUNDRY_INPUT: LaundryLabInput = {
  itemId: "wool-sweater",
  program: "normal",
  tempC: 40,
  detergent: "delicate-generic",
  softener: true,
  hardness: "medium",
  loadKg: 5,
  doseMl: 95,
  drying: "tumble-normal",
};

export function findLaundryItem(id: LaundryItemId): LaundryItemSpec {
  return LAUNDRY_ITEMS.find((item) => item.id === id) ?? LAUNDRY_ITEMS[0];
}

/**
 * Calculates target detergent dose from the sample dosing table, adjusted for
 * load size (smaller wool/gentle loads need less; full 6–7 kg loads add +20 ml).
 */
export function targetDoseMl(
  item: LaundryItemSpec,
  hardness: WaterHardness,
  loadKg: number,
): number {
  const base = DOSE_TABLE_ML[hardness][item.soil];
  if (loadKg <= 2.5) return Math.round(base * 0.65);
  if (loadKg >= 6) return base + 20;
  return base;
}

export function evaluateLaundry(input: LaundryLabInput): LaundryEvaluation {
  const item = findLaundryItem(input.itemId);
  const programCapacityKg = PROGRAM_CAPACITY_KG[input.program];
  const effectiveMaxLoadKg = Math.min(programCapacityKg, item.maxLoadKg);
  const effectiveMinLoadKg =
    effectiveMaxLoadKg >= item.maxLoadKg
      ? item.minEfficientLoadKg
      : Math.min(item.minEfficientLoadKg, Math.max(1, Math.floor(effectiveMaxLoadKg * 0.7 * 2) / 2));
  const loadKg = Number.isFinite(input.loadKg) ? Math.max(0.5, Math.min(8, input.loadKg)) : 1;
  const doseMl = Number.isFinite(input.doseMl) ? Math.max(10, Math.min(160, input.doseMl)) : 40;

  const recommendedDoseMl = targetDoseMl(item, input.hardness, loadKg);
  const doseMinOkMl = Math.max(15, recommendedDoseMl - 10);
  const doseMaxOkMl = recommendedDoseMl + 10;
  const doseStatus: "under" | "ok" | "over" =
    doseMl < doseMinOkMl ? "under" : doseMl > doseMaxOkMl ? "over" : "ok";

  const issues: string[] = [];
  const notes: string[] = [];

  if (!item.allowedPrograms.includes(input.program)) {
    issues.push(
      `Programm passt nicht zum Etikett (${item.labelSummary.wash}): zu starke Trommelmechanik oder falscher Programmtyp.`,
    );
  }
  if (input.tempC > item.maxTempC) {
    issues.push(
      `Temperatur ${input.tempC} °C überschreitet das Etikett-Limit von ${item.maxTempC} °C (Schrumpf-, Verfilzungs- oder Elastanschaden).`,
    );
  }
  if (input.tempC < item.minRecommendedTempC) {
    issues.push(
      `Für Hygienewäsche (${item.name}) sind mindestens ${item.minRecommendedTempC} °C mit Vollwaschpulver nötig.`,
    );
  }
  if (!item.allowedDetergents.includes(input.detergent)) {
    if (item.id === "wool-sweater" && input.detergent === "delicate-generic") {
      issues.push(
        "Allgemeines Feinwaschmittel ohne ausdrückliche Wollfreigabe ist riskant: Laut Stiftung Warentest (26. Juni 2024) warnen die meisten Feinwaschmittel selbst vor Wolle und Seide.",
      );
    } else if (item.id === "white-towels") {
      issues.push(
        "Für 60-°C-Hygienewäsche braucht es bleichmittelhaltiges Vollwaschpulver statt Color- oder Feinwaschmittel.",
      );
    } else {
      issues.push(
        "Waschmittel passt nicht zur Faser oder Bleichgrenze: Vollwaschpulver bleicht Farben aus und viele Mittel schädigen Proteinfasern.",
      );
    }
  }
  if (input.softener && !item.allowSoftener) {
    issues.push(
      item.id === "white-towels"
        ? "Auf Weichspüler rät das UBA zu verzichten — er legt sich zudem auf Frottee und mindert die Saugfähigkeit."
        : "Auf Weichspüler rät das UBA zu verzichten — er verklebt Funktions- bzw. Wollfasern und ist unnötig.",
    );
  }

  let loadOk = true;
  if (loadKg > effectiveMaxLoadKg) {
    loadOk = false;
    issues.push(
      `Beladung ${loadKg.toFixed(1).replace(".", ",")} kg überschreitet die Programmkapazität (max. ${effectiveMaxLoadKg.toFixed(1).replace(".", ",")} kg).`,
    );
  } else if (loadKg < effectiveMinLoadKg) {
    loadOk = false;
    issues.push(
      `Trommel stark unterbeladen (${loadKg.toFixed(1).replace(".", ",")} kg): sammle für dieses Programm bis mindestens ${effectiveMinLoadKg.toFixed(1).replace(".", ",")} kg.`,
    );
  }

  const dryingOk = item.allowedDrying.includes(input.drying);
  if (!dryingOk) {
    issues.push(
      item.id === "wool-sweater"
        ? "Wolle darf nicht in den Trockner und leiert hängend aus — nass in Form ziehen und liegend trocknen."
        : `Trocknungsart widerspricht dem Etikett (${item.labelSummary.dry}).`,
    );
  }

  if (doseStatus === "under") {
    notes.push(
      `Unterdosiert (${doseMl} ml statt ca. ${recommendedDoseMl} ml): Risiko von Vergrauung und Kalkablagerung bei Wasserhärte „${hardnessLabel(input.hardness)}“.`,
    );
  } else if (doseStatus === "over") {
    notes.push(
      `Überdosiert (${doseMl} ml statt ca. ${recommendedDoseMl} ml): laut UBA kein besseres Waschergebnis, nur höhere Kosten und unnötige Gewässerbelastung.`,
    );
  } else {
    notes.push(
      `Dosierung passend (${doseMl} ml; Zielbereich ${doseMinOkMl}–${doseMaxOkMl} ml bei Wasserhärte „${hardnessLabel(input.hardness)}“).`,
    );
  }

  const compatible =
    item.allowedPrograms.includes(input.program) &&
    input.tempC <= item.maxTempC &&
    input.tempC >= item.minRecommendedTempC &&
    item.allowedDetergents.includes(input.detergent) &&
    !(input.softener && !item.allowSoftener) &&
    loadOk;

  return {
    item,
    programCapacityKg,
    effectiveMaxLoadKg,
    effectiveMinLoadKg,
    recommendedDoseMl,
    doseMinOkMl,
    doseMaxOkMl,
    compatible,
    dryingOk,
    loadOk,
    doseStatus,
    issues,
    notes,
  };
}

export function hardnessLabel(h: WaterHardness): string {
  return h === "soft" ? "weich" : h === "medium" ? "mittel" : "hart";
}

export function evaluateLaundryGoals(input: LaundryLabInput): readonly LabGoalStatus[] {
  const ev = evaluateLaundry(input);
  return [
    {
      id: "save-wool",
      label:
        "Wollpullover schützen: Wollprogramm (≤ 30 °C), ausdrückliches Wollwaschmittel, kleine Wollbeladung (max. 1,5 kg ≈ 1/5 Trommel), passende Dosierung, kein Weichspüler und liegend trocknen.",
      reached:
        input.itemId === "wool-sweater" &&
        input.drying === "flat" &&
        ev.compatible &&
        ev.dryingOk &&
        ev.doseStatus === "ok",
    },
    {
      id: "hygiene-hard",
      label:
        "Hygienewäsche bei hartem Wasser: weiße Handtücher bei 60 °C mit Vollwaschpulver, voller Beladung (≥ 5 kg), passender Hartwasser-Dosierung und ohne Weichspüler einstellen.",
      reached:
        input.itemId === "white-towels" &&
        input.hardness === "hard" &&
        ev.compatible &&
        ev.dryingOk &&
        ev.doseStatus === "ok",
    },
    {
      id: "sport-no-softener",
      label:
        "Laufshirt geruchsfrei & formstabil: Polyester-Laufshirt bei ≤ 30 °C Pflegeleicht, ohne Bleichmittel und Weichspüler, max. 3,5 kg, passend dosiert und an der Leine trocknen.",
      reached:
        input.itemId === "poly-sport" &&
        input.drying === "line" &&
        ev.compatible &&
        ev.dryingOk &&
        ev.doseStatus === "ok",
    },
  ];
}
