import type { LabGoal } from "./drinks-lab";

export type TimeBudgetMin = 10 | 20 | 30;
export type EveningEnergy = "low" | "normal" | "relaxed";
export type VegComponent = "none" | "raw-crunch" | "frozen-steamed" | "oven-prep";
export type CarbComponent = "white-toast" | "wholegrain-bread" | "oats-potatoes" | "wholegrain-pasta";
export type ProteinComponent = "none" | "quark-hummus" | "jar-lentils" | "fresh-poultry";
export type ThermalStep = "lukewarm-50" | "reheat-70-2min" | "cold-assembly";
export type LeftoversPlan = "counter-overnight" | "cool-fast-shallow";

export interface KitchenLabInput {
  readonly timeBudgetMin: TimeBudgetMin;
  readonly energyLevel: EveningEnergy;
  readonly vegComponent: VegComponent;
  readonly carbComponent: CarbComponent;
  readonly proteinComponent: ProteinComponent;
  readonly thermalStep: ThermalStep;
  readonly leftoversPlan: LeftoversPlan;
}

export interface KitchenEvaluation {
  readonly estimatedMinutes: number;
  readonly fitsTimeBudget: boolean;
  readonly vegPresent: boolean;
  readonly wholegrainOk: boolean;
  readonly proteinPresent: boolean;
  readonly balanceCount: number;
  readonly requiresHeating: boolean;
  readonly thermalSafe: boolean;
  readonly coolingSafe: boolean;
  readonly allOk: boolean;
  readonly summary: string;
}

export const INITIAL_KITCHEN_INPUT: KitchenLabInput = {
  timeBudgetMin: 10,
  energyLevel: "low",
  vegComponent: "none",
  carbComponent: "white-toast",
  proteinComponent: "fresh-poultry",
  thermalStep: "lukewarm-50",
  leftoversPlan: "counter-overnight",
};

const VEG_MINUTES: Record<VegComponent, number> = {
  none: 0,
  "raw-crunch": 3,
  "frozen-steamed": 10,
  "oven-prep": 7,
};

const CARB_MINUTES: Record<CarbComponent, number> = {
  "white-toast": 3,
  "wholegrain-bread": 2,
  "oats-potatoes": 8,
  "wholegrain-pasta": 13,
};

const PROTEIN_MINUTES: Record<ProteinComponent, number> = {
  none: 0,
  "quark-hummus": 2,
  "jar-lentils": 6,
  "fresh-poultry": 18,
};

/**
 * Pure didactic model for Hauptlabor 4 (15–25-Min.-Feierabendküche,
 * 5–10-Min.-Low-Energy-Abendessen & BfR/WHO Thermal + Cooling Safety).
 *
 * Evidence anchors:
 * - BfR FAQ Lebensmittelinfektionen (2024): cook/reheat >= 70 °C for >= 2 min throughout;
 *   keep hot >= 60 °C or cool within a few hours in shallow containers to < 7 °C; eat leftovers in 2–3 days.
 * - WHO Five Keys to Safer Food: do not leave cooked food at room temperature for more than 2 hours.
 */
export function evaluateKitchen(input: KitchenLabInput): KitchenEvaluation {
  const vegMin = VEG_MINUTES[input.vegComponent];
  const carbMin = CARB_MINUTES[input.carbComponent];
  const protMin = PROTEIN_MINUTES[input.proteinComponent];
  // Parallel stove/prep time + 3 min assembly/plating
  const estimatedMinutes = Math.max(vegMin, carbMin, protMin) + 3;
  const fitsTimeBudget = estimatedMinutes <= input.timeBudgetMin;

  const vegPresent = input.vegComponent !== "none";
  const wholegrainOk = input.carbComponent !== "white-toast";
  const proteinPresent = input.proteinComponent !== "none";
  const balanceCount = Number(vegPresent) + Number(wholegrainOk) + Number(proteinPresent);

  const requiresHeating =
    input.vegComponent === "frozen-steamed" ||
    input.vegComponent === "oven-prep" ||
    input.carbComponent === "oats-potatoes" ||
    input.carbComponent === "wholegrain-pasta" ||
    input.proteinComponent === "jar-lentils" ||
    input.proteinComponent === "fresh-poultry";

  const thermalSafe = requiresHeating
    ? input.thermalStep === "reheat-70-2min"
    : input.thermalStep !== "lukewarm-50";

  const coolingSafe = input.leftoversPlan === "cool-fast-shallow";

  const notes: string[] = [];
  if (!thermalSafe) {
    notes.push(
      input.proteinComponent === "fresh-poultry"
        ? "BfR-SICHERHEITSREGEL GEFLÜGEL: Rohes Geflügel muss an allen Stellen mindestens 2 Minuten auf ≥ 70 °C durchgegart werden — kalt oder lauwarm (~50 °C) birgt hohes Campylobacter-/Salmonellen-Risiko!"
        : requiresHeating
          ? "BfR-SICHERHEITSREGEL: Warme bzw. wiederaufgewärmte Speisen an allen Stellen mindestens 2 Minuten auf ≥ 70 °C erhitzen (lauwarm ~50 °C liegt mitten in der mikrobiellen Gefahrenzone unter 60 °C)."
          : "Auch bei kalter Küche nicht lauwarm (~50 °C) stehen lassen — wähle „Kalt-Zusammenstellung (direkt aus dem Kühlschrank)“ oder erhitze gezielt auf ≥ 70 °C.",
    );
  }
  if (!coolingSafe) {
    notes.push(
      "BfR-/WHO-KÜHLREGEL: Gekochte Speisen niemals über Nacht auf dem Herd lassen! Heiß halten bei ≥ 60 °C ODER rasch (WHO: max. 2 h bei Raumtemperatur) in flachen Schalen auf < 7 °C abkühlen und in 2–3 Tagen verbrauchen.",
    );
  }
  if (!fitsTimeBudget) {
    notes.push(
      `Geschätzte Dauer (~${estimatedMinutes} Min.) überschreitet das gewählte Zeitbudget (${input.timeBudgetMin} Min.) — greife bei wenig Zeit/Energie zu Rohkost, Vollkornbrot, Quark/Hummus oder Linsen aus dem Glas.`,
    );
  }
  if (!vegPresent) {
    notes.push("Es fehlt der Gemüse-Baustein (z. B. Rohkost, TK-Naturgemüse oder vorgegartes Ofengemüse).");
  }
  if (!wholegrainOk) {
    notes.push("Weißbrot/Toast sättigt kurz — tausche auf Roggen-Vollkornbrot, Hafer/Kartoffeln oder Vollkornpasta.");
  }
  if (!proteinPresent) {
    notes.push("Es fehlt ein klarer Eiweiß-Baustein (z. B. Quark/Hummus, gekochte Linsen aus dem Glas oder Geflügel).");
  }

  const allOk =
    fitsTimeBudget && vegPresent && wholegrainOk && proteinPresent && thermalSafe && coolingSafe;

  if (allOk) {
    notes.push(
      requiresHeating
        ? `Stimmiges Feierabend-Gericht (~${estimatedMinutes} Min. im ${input.timeBudgetMin}-Min.-Budget): alle drei Teller-Bausteine drin, sicher auf ≥ 70 °C (2 Min.) erhitzt und Reste nach BfR/WHO rasch gekühlt.`
        : `Starkes 5–10-Min.-Low-Energy-Abendessen (~${estimatedMinutes} Min., ganz ohne Herd): Gemüse, Vollkorn und Eiweiß komplett abgedeckt und lebensmittelsicher geplant.`,
    );
  }

  return {
    estimatedMinutes,
    fitsTimeBudget,
    vegPresent,
    wholegrainOk,
    proteinPresent,
    balanceCount,
    requiresHeating,
    thermalSafe,
    coolingSafe,
    allOk,
    summary: notes.join(" "),
  };
}

export function evaluateKitchenGoals(input: KitchenLabInput): readonly LabGoal[] {
  const ev = evaluateKitchen(input);
  return [
    {
      id: "low-energy-10min",
      label:
        "5–10-Min.-Low-Energy-Abendessen: Zeitbudget 10 Min. & Energie „erschöpft“ wählen und ein vollständiges Gericht (Gemüse + Vollkorn + Eiweiß) in ≤ 10 Min. sicher zusammenstellen",
      reached:
        input.timeBudgetMin === 10 &&
        input.energyLevel === "low" &&
        ev.allOk,
    },
    {
      id: "weeknight-20min-warm",
      label:
        "15–25-Min.-Feierabendgericht (Basisvorrat): Warmes Gericht mit TK-/Ofengemüse oder Linsen im 20-Min.-Budget vollständig (3/3 Bausteine) und sicher planen",
      reached:
        input.timeBudgetMin === 20 &&
        ev.requiresHeating &&
        ev.allOk,
    },
    {
      id: "bfr-thermal-cooling",
      label:
        "BfR-/WHO-Küchensicherheit: Warmes Gericht sicher auf ≥ 70 °C (2 Min.) durchgaren/aufwärmen UND Reste rasch in flachen Schalen auf < 7 °C (max. 2 h Raumtemperatur) kühlen",
      reached:
        ev.requiresHeating &&
        input.thermalStep === "reheat-70-2min" &&
        ev.thermalSafe &&
        ev.coolingSafe,
    },
  ];
}
