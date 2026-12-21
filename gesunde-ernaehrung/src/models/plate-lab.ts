import type { LabGoal } from "./drinks-lab";

export type GrainChoice = "white" | "mixed" | "wholegrain";
export type ProteinChoice = "sausage" | "poultry" | "dairy-egg" | "legumes" | "fish";
export type FatChoice = "butter" | "rapeseed-olive" | "nuts-seeds";
export type DietMode = "mixed" | "vegetarian" | "vegan";
export type NutForm = "whole-or-chopped" | "ground-or-butter";

export interface PlateLabInput {
  readonly vegPortions: number;
  readonly grainChoice: GrainChoice;
  readonly proteinChoice: ProteinChoice;
  readonly fatChoice: FatChoice;
  readonly weeklyMeatGrams: number;
  readonly dailySaltGrams: number;
  readonly dietMode: DietMode;
  readonly toddlerAtTable: boolean;
  readonly childPortionBeforeSalting: boolean;
  readonly nutForm: NutForm;
}

export interface PlateEvaluation {
  readonly vegOk: boolean;
  readonly wholegrainOk: boolean;
  readonly estimatedFiberGrams: number;
  readonly fiberOk: boolean;
  readonly fatQualityOk: boolean;
  readonly effectiveMeatGrams: number;
  readonly meatOk: boolean;
  readonly saltStatus: "who-ok" | "dge-ok" | "high";
  readonly b12NoticeActive: boolean;
  readonly toddlerNutSafe: boolean;
  readonly toddlerSaltSafe: boolean;
  readonly dietConflict: boolean;
  readonly dietConflictNote: string;
  readonly allOk: boolean;
  readonly summary: string;
}

export const INITIAL_PLATE_INPUT: PlateLabInput = {
  vegPortions: 2,
  grainChoice: "white",
  proteinChoice: "sausage",
  fatChoice: "butter",
  weeklyMeatGrams: 600,
  dailySaltGrams: 9.0,
  dietMode: "mixed",
  toddlerAtTable: false,
  childPortionBeforeSalting: false,
  nutForm: "whole-or-chopped",
};

/**
 * Pure didactic model for Hauptlabor 1b (Alltagsteller nach DGE 2024).
 * Uses transparent example fiber contributions (no personal calorie tracking),
 * rejects contradictory diet/protein/meat inputs, and enforces Stufe-1 guardrails:
 * - toddler nut aspiration safety (BfR risk; ground/paste rule per Netzwerk Gesund ins Leben)
 * - toddler salt separation (adult 6 g/day ≠ toddler ~1 g/day / 400 mg sodium per DGE)
 * - mandatory Vitamin B12 reminder for vegan diets per DGE 2024.
 */
export function evaluatePlate(input: PlateLabInput): PlateEvaluation {
  const vegOk = input.vegPortions >= 5;
  const wholegrainOk = input.grainChoice === "wholegrain";

  let dietConflict = false;
  let dietConflictNote = "";
  if (input.dietMode === "vegan") {
    if (input.proteinChoice !== "legumes" || input.weeklyMeatGrams > 0) {
      dietConflict = true;
      dietConflictNote =
        "Widerspruch im Teller-Profil: Bei rein pflanzlicher (veganer) Kost sind tierische Eiweißquellen (Wurst, Geflügel, Fisch, Milch/Ei) und Fleisch > 0 g/Woche ausgeschlossen — wähle Hülsenfrüchte/Tofu und 0 g Fleisch.";
    }
  } else if (input.dietMode === "vegetarian") {
    if (
      input.proteinChoice === "sausage" ||
      input.proteinChoice === "poultry" ||
      input.proteinChoice === "fish" ||
      input.weeklyMeatGrams > 0
    ) {
      dietConflict = true;
      dietConflictNote =
        "Widerspruch im Teller-Profil: Bei vegetarischer Kost passen weder Wurst/Geflügel/Fisch als Haupt-Eiweißquelle noch Fleisch > 0 g/Woche — wähle Hülsenfrüchte/Tofu oder Quark/Ei und 0 g Fleisch.";
    }
  } else if (
    (input.proteinChoice === "sausage" || input.proteinChoice === "poultry") &&
    input.weeklyMeatGrams === 0
  ) {
    dietConflict = true;
    dietConflictNote =
      "Widerspruch im Teller-Profil: Wurst oder Geflügel als Haupt-Eiweißquelle passt nicht zu 0 g Fleisch/Wurst pro Woche — passe Eiweißquelle oder Wochenmenge an.";
  }

  const grainFiber =
    input.grainChoice === "wholegrain" ? 15 : input.grainChoice === "mixed" ? 9 : 4;
  const proteinFiber = input.proteinChoice === "legumes" ? 8 : 0;
  const fatFiber = input.fatChoice === "nuts-seeds" ? 3 : 0;
  const estimatedFiberGrams = Math.round(input.vegPortions * 3.5 + grainFiber + proteinFiber + fatFiber);
  const fiberOk = estimatedFiberGrams >= 30;

  const fatQualityOk = input.fatChoice === "rapeseed-olive" || input.fatChoice === "nuts-seeds";
  const effectiveMeatGrams = input.weeklyMeatGrams;
  const meatOk = !dietConflict && effectiveMeatGrams <= 300;
  const saltStatus: PlateEvaluation["saltStatus"] =
    input.dailySaltGrams < 5 ? "who-ok" : input.dailySaltGrams <= 6 ? "dge-ok" : "high";

  const b12NoticeActive = input.dietMode === "vegan";
  const toddlerNutSafe =
    !input.toddlerAtTable || input.fatChoice !== "nuts-seeds" || input.nutForm === "ground-or-butter";
  const toddlerSaltSafe = !input.toddlerAtTable || input.childPortionBeforeSalting;

  const notes: string[] = [];
  if (dietConflict) {
    notes.push(dietConflictNote);
  }
  if (!toddlerNutSafe) {
    notes.push(
      "SICHERHEITS-LEITPLANKE KLEINKIND: Erstickungs-/Aspirationsgefahr durch ganze oder gehackte Nüsse (BfR) — laut Netzwerk Gesund ins Leben nur fein gemahlen in Speisen oder als glattes Mus geben!",
    );
  }
  if (!toddlerSaltSafe) {
    notes.push(
      "KLEINKIND-SALZREGEL: Der 6-g-Wert gilt nur für Erwachsene (DGE-Referenzwert 1–3 Jahre: 400 mg Natrium ≈ 1 g Salz/Tag) — Kinderportion vor dem Salzen abnehmen!",
    );
  }
  if (b12NoticeActive) {
    notes.push(
      "DGE-Leitplanke Vegan (2024): Eine gut geplante vegane Kost für gesunde Erwachsene erfordert zwingend ein Vitamin-B12-Präparat (Vertiefung in Stufe 2 · LB 2).",
    );
  }
  if (!vegOk) {
    notes.push("DGE 2024 empfiehlt mindestens 5 Portionen Gemüse und Obst am Tag.");
  }
  if (!wholegrainOk) {
    notes.push("DGE 2024 empfiehlt konsequent Vollkorn statt überwiegend Weißmehl.");
  }
  if (!fiberOk) {
    notes.push(
      `Geschätzte Ballaststoffe (${estimatedFiberGrams} g) liegen unter dem DGE-Richtwert von mindestens 30 g/Tag (Vollkorn + Hülsenfrüchte + Gemüse heben den Wert stark).`,
    );
  }
  if (!fatQualityOk) {
    notes.push(
      "Pflanzliche Öle (z. B. Raps-, Walnuss-, Olivenöl) oder Nüsse verbessern die Fettsäurequalität deutlich (Hooper 2020 für PUFA; PREDIMED 2018).",
    );
  }
  if (!dietConflict && !meatOk) {
    notes.push(
      `Wochenmenge Fleisch/Wurst (${effectiveMeatGrams} g) liegt über der DGE-2024-Obergrenze von maximal 300 g/Woche.`,
    );
  }
  if (saltStatus === "high") {
    notes.push(
      "Erwachsenen-Salzzufuhr liegt über dem DGE-Orientierungswert (≤ 6 g/Tag; WHO < 5 g/Tag) — im Alltag in Deutschland essen Frauen im Schnitt 8,4 g und Männer 10,0 g (DEGS1).",
    );
  }

  const allOk =
    !dietConflict &&
    vegOk &&
    wholegrainOk &&
    fiberOk &&
    fatQualityOk &&
    meatOk &&
    saltStatus !== "high" &&
    toddlerNutSafe &&
    toddlerSaltSafe;

  if (allOk) {
    notes.push("Stimmiger DGE-2024-Alltagsteller mit hoher Sättigungs- und Nährstoffdichte.");
  }

  return {
    vegOk,
    wholegrainOk,
    estimatedFiberGrams,
    fiberOk,
    fatQualityOk,
    effectiveMeatGrams,
    meatOk,
    saltStatus,
    b12NoticeActive,
    toddlerNutSafe,
    toddlerSaltSafe,
    dietConflict,
    dietConflictNote,
    allOk,
    summary: notes.join(" "),
  };
}

export function evaluatePlateGoals(input: PlateLabInput): readonly LabGoal[] {
  const ev = evaluatePlate(input);
  return [
    {
      id: "fiber-and-veg",
      label:
        "Ballaststoff- & Gemüse-Kern (DGE 2024): stimmige Kostform, ≥ 5 Portionen Gemüse/Obst, Vollkorn wählen und ≥ 30 g Ballaststoffe erreichen",
      reached: !ev.dietConflict && ev.vegOk && ev.wholegrainOk && ev.fiberOk,
    },
    {
      id: "fat-meat-salt",
      label:
        "Herzschutz-Fette, Fleischgrenze & Erwachsenen-Salz: pflanzliches Öl/Nüsse, ≤ 300 g Fleisch/Wurst pro Woche (DGE) und Erwachsenen-Salz ≤ 6 g/Tag",
      reached: !ev.dietConflict && ev.fatQualityOk && ev.meatOk && ev.saltStatus !== "high",
    },
    {
      id: "toddler-nut-safe-plate",
      label:
        "Kleinkind-Leitplanke am Familientisch: „Kleinkind isst mit“ aktivieren, Kinderportion vor dem Salzen abnehmen (1–3 J.: ~1 g Salz) und Nüsse fein gemahlen/als Mus einstellen",
      reached:
        !ev.dietConflict &&
        input.toddlerAtTable &&
        input.childPortionBeforeSalting &&
        input.fatChoice === "nuts-seeds" &&
        ev.toddlerNutSafe,
    },
  ];
}
