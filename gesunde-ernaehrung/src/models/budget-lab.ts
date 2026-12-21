import type { LabGoal } from "./drinks-lab";

export type BudgetSlotId = "breakfast" | "veg" | "protein" | "dairy" | "bread" | "snacks";
export type SlotOptionKey = "brand" | "champion";

export interface BudgetOptionSpec {
  readonly label: string;
  readonly packDesc: string;
  readonly priceEuro: number;
  readonly weightKg: number;
  readonly drainedWeightNote?: string;
  /** Illustrative 0–100 pedagogical score per slot (whole foods & low added sugar/salt score highest). */
  readonly nutrientScore: number;
}

export interface BudgetSlotSpec {
  readonly id: BudgetSlotId;
  readonly title: string;
  readonly brand: BudgetOptionSpec;
  readonly champion: BudgetOptionSpec;
}

export const BUDGET_LIMIT_EURO = 60.0;

/**
 * Fictional 2026 example weekly basket for the Alex & Sam household (illustrative retail prices).
 * Prices illustrate §§ 4, 5 PAngV unit-price comparisons (€/kg incl. drained weight for canned goods).
 */
export const BUDGET_SLOTS: readonly BudgetSlotSpec[] = [
  {
    id: "breakfast",
    title: "1 · Frühstücks-Basis (Woche)",
    brand: {
      label: "Marken-Knuspermüsli (2× 450 g)",
      packDesc: "0,90 kg Gesamtmenge",
      priceEuro: 9.8,
      weightKg: 0.9,
      nutrientScore: 45,
    },
    champion: {
      label: "Vollkorn-Haferflocken + Leinsamen (2× 500 g)",
      packDesc: "1,00 kg Gesamtmenge",
      priceEuro: 3.1,
      weightKg: 1.0,
      nutrientScore: 100,
    },
  },
  {
    id: "veg",
    title: "2 · Gemüse-Basis (5 Tage)",
    brand: {
      label: "Vorgeschnittene Salat-Bowls & Rahmgemüse-Packs",
      packDesc: "1,60 kg Gesamtmenge",
      priceEuro: 18.6,
      weightKg: 1.6,
      nutrientScore: 60,
    },
    champion: {
      label: "Saison-Gemüse (Möhren/Kohl) + 2× TK-Naturgemüse",
      packDesc: "3,00 kg Gesamtmenge",
      priceEuro: 9.9,
      weightKg: 3.0,
      nutrientScore: 100,
    },
  },
  {
    id: "protein",
    title: "3 · Hülsenfrüchte & Protein",
    brand: {
      label: "Fertig-Protein-Salat & kleine Marken-Gläser",
      packDesc: "0,80 kg Abtropfgewicht (§ 5 PAngV)",
      priceEuro: 14.4,
      weightKg: 0.8,
      drainedWeightNote: "Grundpreis nach Abtropfgewicht (§ 5 PAngV)",
      nutrientScore: 65,
    },
    champion: {
      label: "Rote Linsen (trocken) + Kichererbsen-Konserven + Eier",
      packDesc: "1,60 kg nutzbares Gewicht / Abtropfgewicht",
      priceEuro: 8.8,
      weightKg: 1.6,
      drainedWeightNote: "Bei Konserven zählt das Abtropfgewicht (§ 5 PAngV)",
      nutrientScore: 95,
    },
  },
  {
    id: "dairy",
    title: "4 · Milchprodukte / Calcium-Basis",
    brand: {
      label: "High-Protein-Puddings & Marken-Fruchtjoghurts",
      packDesc: "1,60 kg Gesamtmenge",
      priceEuro: 13.6,
      weightKg: 1.6,
      nutrientScore: 50,
    },
    champion: {
      label: "2× 1-kg-Eimer Naturjoghurt + TK-Beeren (500 g)",
      packDesc: "2,50 kg Gesamtmenge",
      priceEuro: 7.4,
      weightKg: 2.5,
      nutrientScore: 95,
    },
  },
  {
    id: "bread",
    title: "5 · Brot & Sättigungsbeilage",
    brand: {
      label: "Aufback-Weizenbrötchen & Express-Reisbeutel",
      packDesc: "1,40 kg Gesamtmenge",
      priceEuro: 11.2,
      weightKg: 1.4,
      nutrientScore: 40,
    },
    champion: {
      label: "Roggen-Vollkornbrot (1 kg) + Vollkorn-Nudeln + Kartoffeln",
      packDesc: "3,00 kg Gesamtmenge",
      priceEuro: 8.6,
      weightKg: 3.0,
      nutrientScore: 95,
    },
  },
  {
    id: "snacks",
    title: "6 · Snacks & gutes Küchenöl",
    brand: {
      label: "„Superfood“-Riegel & Mini-Snacktüten",
      packDesc: "0,65 kg Gesamtmenge",
      priceEuro: 10.8,
      weightKg: 0.65,
      nutrientScore: 45,
    },
    champion: {
      label: "Äpfel (1,5 kg) + Walnusskerne (200 g) + Rapsöl-Anteil",
      packDesc: "1,95 kg Gesamtmenge",
      priceEuro: 7.9,
      weightKg: 1.95,
      nutrientScore: 95,
    },
  },
];

export interface BudgetLabInput {
  readonly compareByUnitPrice: boolean;
  readonly choices: Readonly<Record<BudgetSlotId, SlotOptionKey>>;
}

export interface BudgetEvaluation {
  readonly totalEuro: number;
  readonly baselineEuro: number;
  readonly savingsEuro: number;
  readonly budgetOk: boolean;
  readonly totalWeightKg: number;
  readonly avgUnitPricePerKg: number;
  /** Illustrative 0–100 pedagogical average across the 6 basket slots (unweighted by kg/€). */
  readonly nutrientDensityPct: number;
  readonly championsPicked: number;
  readonly allOk: boolean;
  readonly summary: string;
}

export const INITIAL_BUDGET_INPUT: BudgetLabInput = {
  compareByUnitPrice: false,
  choices: {
    breakfast: "brand",
    veg: "brand",
    protein: "brand",
    dairy: "brand",
    bread: "brand",
    snacks: "brand",
  },
};

export function unitPriceEuroPerKg(opt: BudgetOptionSpec): number {
  return Math.round((opt.priceEuro / opt.weightKg) * 100) / 100;
}

export function fmtEuro(amount: number): string {
  return `${amount.toFixed(2).replace(".", ",")} €`.replace(/^-/, "−");
}

export function evaluateBudget(input: BudgetLabInput): BudgetEvaluation {
  let totalCents = 0;
  let baselineCents = 0;
  let totalWeightKg = 0;
  let nutrientSum = 0;
  let championsPicked = 0;

  for (const slot of BUDGET_SLOTS) {
    const pick = input.choices[slot.id];
    const opt = pick === "champion" ? slot.champion : slot.brand;
    totalCents += Math.round(opt.priceEuro * 100);
    baselineCents += Math.round(slot.brand.priceEuro * 100);
    totalWeightKg += opt.weightKg;
    nutrientSum += opt.nutrientScore;
    if (pick === "champion") championsPicked++;
  }

  const totalEuro = totalCents / 100;
  const baselineEuro = baselineCents / 100;
  const savingsEuro = (baselineCents - totalCents) / 100;
  const budgetOk = totalEuro <= BUDGET_LIMIT_EURO;
  const avgUnitPricePerKg = Math.round((totalEuro / totalWeightKg) * 100) / 100;
  const nutrientDensityPct = Math.round(nutrientSum / BUDGET_SLOTS.length);
  const allOk = input.compareByUnitPrice && budgetOk && nutrientDensityPct >= 85;

  let summary: string;
  if (!input.compareByUnitPrice) {
    summary =
      "Schalte die Grundpreis-Brille (§§ 4, 5 PAngV: €/kg inkl. Abtropfgewicht) ein — kleine Packungen und Fitness-Riegel wirken beim Stückpreis günstig, kosten pro Kilogramm aber oft das Drei- bis Vierfache.";
  } else if (!budgetOk) {
    summary = `Der fiktive Beispielkorb liegt mit ${fmtEuro(totalEuro)} noch über dem 60,00-€-Ziel. Tausche teure Lockpackungen anhand des Grundpreises gegen Vollkorn-, TK- und Hülsenfrüchte-Champions.`;
  } else if (nutrientDensityPct < 85) {
    summary =
      "Das 60,00-€-Budget passt bereits! Mit noch ein bis zwei weiteren Preis-Nährstoff-Champions steigt auch der illustrative Nährstoff-Lernscore auf mindestens 85 von 100 Punkten.";
  } else {
    summary =
      "Starke Haushaltsökonomie im Beispielkorb: unter 60,00 € für eine Woche, deutlich mehr echte Lebensmittelmasse (kg) und mindestens 85/100 Punkte im illustrativen Nährstoff-Lernscore.";
  }

  return {
    totalEuro,
    baselineEuro,
    savingsEuro,
    budgetOk,
    totalWeightKg: Math.round(totalWeightKg * 100) / 100,
    avgUnitPricePerKg,
    nutrientDensityPct,
    championsPicked,
    allOk,
    summary,
  };
}

export function evaluateBudgetGoals(input: BudgetLabInput): readonly LabGoal[] {
  const ev = evaluateBudget(input);
  return [
    {
      id: "unit-price-lens",
      label:
        "Grundpreis-Brille (§§ 4, 5 PAngV) nutzen: €/kg inkl. Abtropfgewicht einblenden und mindestens einen Posten umstellen",
      reached: input.compareByUnitPrice && ev.championsPicked >= 1,
    },
    {
      id: "under-60-budget",
      label:
        "60,00-€-Wochenbudget einhalten: Den fiktiven Beispielkorb für Alex & Sam auf höchstens 60,00 € senken",
      reached: ev.budgetOk,
    },
    {
      id: "high-density-per-euro",
      label:
        "Hoher Lernscore pro Euro: Grundpreis-Brille aktiv, Budget ≤ 60,00 € und illustrativer Nährstoff-Lernscore ≥ 85/100 (inkl. Hülsenfrüchte & TK-/Saisongemüse)",
      reached:
        input.compareByUnitPrice &&
        ev.budgetOk &&
        ev.nutrientDensityPct >= 85 &&
        input.choices.protein === "champion" &&
        input.choices.veg === "champion",
    },
  ];
}
