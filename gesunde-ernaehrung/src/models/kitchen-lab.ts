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
  readonly mustHeat: boolean;
  readonly canHeat: boolean;
  readonly isWarmMeal: boolean;
  readonly hasBasisWarmComponent: boolean;
  readonly thermalConflict: boolean;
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
 * Pure didactic model for Hauptlabor 4 (Feierabendküche, 5–10-Min.-Low-Energy-Abendessen
 * & BfR/WHO Thermal + Cooling Safety).
 *
 * Evidence anchors:
 * - BfR FAQ Lebensmittelinfektionen (2024): cook/reheat >= 70 °C for >= 2 min throughout
 *   (including poultry and frozen vegetables); keep hot >= 60 °C or cool within a few hours
 *   in shallow containers to < 7 °C; eat leftovers in 2–3 days.
 * - WHO Five Keys to Safer Food: do not leave cooked food at room temperature for more than 2 hours.
 * - BZfE How-to Hülsenfrüchte: precooked jarred/canned legumes are ready-to-eat cold or heated.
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

  // Ingredients that MUST be fully heated to >= 70 °C / 2 min (raw poultry, frozen veg per BfR, dry pasta)
  const mustHeat =
    input.proteinComponent === "fresh-poultry" ||
    input.vegComponent === "frozen-steamed" ||
    input.carbComponent === "wholegrain-pasta";

  // Ingredients that can be heated (includes ready-to-eat jarred legumes, pre-roasted oven veg, potatoes/oats)
  const canHeat =
    mustHeat ||
    input.vegComponent === "oven-prep" ||
    input.carbComponent === "oats-potatoes" ||
    input.proteinComponent === "jar-lentils";

  // Contradiction: heating a pure cold plate (raw veg + bread/toast + quark/hummus)
  const thermalConflict = !canHeat && input.thermalStep === "reheat-70-2min";

  const thermalSafe =
    input.thermalStep === "lukewarm-50"
      ? false
      : mustHeat
        ? input.thermalStep === "reheat-70-2min"
        : !thermalConflict;

  const isWarmMeal = input.thermalStep === "reheat-70-2min" && canHeat && thermalSafe;
  const hasBasisWarmComponent =
    input.vegComponent === "frozen-steamed" ||
    input.vegComponent === "oven-prep" ||
    input.proteinComponent === "jar-lentils";

  const coolingSafe = input.leftoversPlan === "cool-fast-shallow";

  const notes: string[] = [];
  if (!thermalSafe) {
    if (thermalConflict) {
      notes.push(
        "Unstimmiger Garschritt: Deine Auswahl (Rohkost, Brot, Quark/Hummus) ist eine reine kalte Platte — wähle „Kalte Zusammenstellung“ oder ergänze eine koch-/wärmbare Komponente (z. B. TK-Gemüse, Linsen im Glas, Pasta).",
      );
    } else if (input.proteinComponent === "fresh-poultry") {
      notes.push(
        "BfR-SICHERHEITSREGEL GEFLÜGEL: Rohes Geflügel muss an allen Stellen mindestens 2 Minuten auf ≥ 70 °C durchgegart werden — kalt oder lauwarm (~50 °C) birgt hohes Campylobacter-/Salmonellen-Risiko!",
      );
    } else if (input.vegComponent === "frozen-steamed") {
      notes.push(
        "BfR-SICHERHEITSREGEL TK-GEMÜSE: Tiefkühlgemüse laut BfR vor dem Verzehr stets intensiv und vollständig auf ≥ 70 °C (mindestens 2 Minuten) durcherhitzen — nicht kalt oder lauwarm servieren!",
      );
    } else if (mustHeat) {
      notes.push(
        "BfR-SICHERHEITSREGEL: Diese Komponenten müssen an allen Stellen mindestens 2 Minuten auf ≥ 70 °C durchgegart werden (lauwarm ~50 °C liegt mitten in der Gefahrenzone unter 60 °C).",
      );
    } else {
      notes.push(
        "Gefahrenzone meiden: Auch verzehrfertige Zutaten (z. B. Linsen im Glas, Ofengemüse) nicht lauwarm (~50 °C) stehen lassen — wähle „Kalte Zusammenstellung“ (direkt aus dem Kühlschrank/Glas) oder erhitze vollständig auf ≥ 70 °C (2 Min.).",
      );
    }
  }
  if (!coolingSafe) {
    notes.push(
      "WHO-/BfR-KÜHLREGEL: Gekochte Speisen niemals über Nacht auf dem Herd lassen! Höchstens 2 Stunden bei Raumtemperatur stehen lassen (WHO), dann in flachen Schalen binnen weniger Stunden auf < 7 °C abkühlen und in 2–3 Tagen verbrauchen (BfR).",
    );
  }
  if (!fitsTimeBudget) {
    notes.push(
      `Geschätzte Dauer (~${estimatedMinutes} Min.) überschreitet das gewählte Zeitbudget (${input.timeBudgetMin} Min.) — greife bei wenig Zeit/Energie zu Rohkost, Vollkornbrot, Quark/Hummus oder direkt verzehrbaren Linsen aus dem Glas.`,
    );
  }
  if (!vegPresent) {
    notes.push("Es fehlt der Gemüse-Baustein (z. B. Rohkost, TK-Naturgemüse oder vorgegartes Ofengemüse).");
  }
  if (!wholegrainOk) {
    notes.push("Weißbrot/Toast sättigt kurz — tausche auf Roggen-Vollkornbrot, Hafer/Kartoffeln oder Vollkornpasta.");
  }
  if (!proteinPresent) {
    notes.push("Es fehlt ein klarer Eiweiß-Baustein (z. B. Quark/Hummus, vorgegarte Linsen aus dem Glas oder Geflügel).");
  }

  const allOk =
    fitsTimeBudget && vegPresent && wholegrainOk && proteinPresent && thermalSafe && coolingSafe;

  if (allOk) {
    notes.push(
      isWarmMeal
        ? `Stimmiges warmes Feierabend-Gericht (~${estimatedMinutes} Min. im ${input.timeBudgetMin}-Min.-Budget): alle drei Teller-Bausteine drin, sicher auf ≥ 70 °C (2 Min.) erhitzt und Reste nach WHO (max. 2 h Raumtemp.) & BfR (flach < 7 °C) geplant.`
        : `Starkes Low-Energy-Abendessen (~${estimatedMinutes} Min., kalt ohne Herd): Gemüse, Vollkorn und Eiweiß (auch mit vorgegarten Linsen/Kichererbsen aus dem Glas laut BZfE) komplett und lebensmittelsicher zusammengestellt.`,
    );
  }

  return {
    estimatedMinutes,
    fitsTimeBudget,
    vegPresent,
    wholegrainOk,
    proteinPresent,
    balanceCount,
    mustHeat,
    canHeat,
    isWarmMeal,
    hasBasisWarmComponent,
    thermalConflict,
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
        "Warmes Feierabendgericht (Basisvorrat): Im 20-Min.-Budget ein warmes Gericht (≥ 70 °C / 2 Min.) mit TK-/Ofengemüse oder Linsen aus dem Glas vollständig (3/3 Bausteine) und sicher planen",
      reached:
        input.timeBudgetMin === 20 &&
        ev.isWarmMeal &&
        ev.hasBasisWarmComponent &&
        ev.allOk,
    },
    {
      id: "bfr-thermal-cooling",
      label:
        "BfR-/WHO-Küchensicherheit: Warmes Gericht sicher auf ≥ 70 °C (2 Min.) erhitzen UND Reste nach WHO (max. 2 h Raumtemp.) & BfR (flach auf < 7 °C) planen",
      reached: ev.isWarmMeal && ev.coolingSafe,
    },
  ];
}
