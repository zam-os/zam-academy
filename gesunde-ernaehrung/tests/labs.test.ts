import { describe, expect, it } from "vitest";
import {
  initialLabStates,
  labHtml,
  renderBudgetSvg,
  renderDrinksSvg,
  renderLabOutput,
  renderLabelSvg,
  renderPlateSvg,
} from "../src/labs";
import {
  BUDGET_LIMIT_EURO,
  BUDGET_SLOTS,
  type BudgetLabInput,
  evaluateBudget,
  evaluateBudgetGoals,
  INITIAL_BUDGET_INPUT,
  unitPriceEuroPerKg,
} from "../src/models/budget-lab";
import {
  type CaffeineDoseMg,
  type DrinksLabInput,
  evaluateDrinks,
  evaluateDrinksGoals,
  INITIAL_DRINKS_INPUT,
} from "../src/models/drinks-lab";
import {
  evaluateLabel,
  evaluateLabelGoals,
  INITIAL_LABEL_INPUT,
  PRODUCT_PAIRS,
} from "../src/models/label-lab";
import {
  evaluatePlate,
  evaluatePlateGoals,
  INITIAL_PLATE_INPUT,
  type PlateLabInput,
} from "../src/models/plate-lab";

describe("Hauptlabor 1a: Drinks, Sugar, Sweeteners, Caffeine & Alcohol", () => {
  it("reaches no goal at the initial state", () => {
    const goals = evaluateDrinksGoals(INITIAL_DRINKS_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
  });

  it("produces finite readouts on a sampled parameter grid", () => {
    for (const water of [0.5, 1.5, 3.0]) {
      for (const sugary of [0, 2, 5]) {
        for (const dose of [0, 100, 200, 400] as CaffeineDoseMg[]) {
          for (const hours of [2, 6, 9, 13]) {
            for (const alc of [0, 20, 60]) {
              const ev = evaluateDrinks({
                waterLiters: water,
                sugaryDrinkServings: sugary,
                sweetenerServings: 0,
                caffeineDoseMg: dose,
                caffeineHoursBeforeBed: hours,
                alcoholGramsWeek: alc,
                pregnantOrTrying: false,
              });
              expect(Number.isFinite(ev.freeSugarGrams)).toBe(true);
              expect(ev.summary.length).toBeGreaterThan(20);
            }
          }
        }
      }
    }
  });

  it("enforces the pregnancy safety invariant (0 g alcohol and <= 200 mg caffeine)", () => {
    const withAlcohol: DrinksLabInput = {
      waterLiters: 2.0,
      sugaryDrinkServings: 0,
      sweetenerServings: 0,
      caffeineDoseMg: 100,
      caffeineHoursBeforeBed: 10,
      alcoholGramsWeek: 10,
      pregnantOrTrying: true,
    };
    expect(evaluateDrinks(withAlcohol).pregnancySafe).toBe(false);
    expect(evaluateDrinks(withAlcohol).alcoholStatus).toBe("pregnancy-unsafe");
    expect(evaluateDrinksGoals(withAlcohol)[1].reached).toBe(false);
    expect(evaluateDrinksGoals(withAlcohol)[2].reached).toBe(false);

    const highCaffeine: DrinksLabInput = {
      ...withAlcohol,
      alcoholGramsWeek: 0,
      caffeineDoseMg: 400,
      caffeineHoursBeforeBed: 14,
    };
    expect(evaluateDrinks(highCaffeine).pregnancySafe).toBe(false);
    expect(evaluateDrinksGoals(highCaffeine)[2].reached).toBe(false);
  });

  it("distinguishes 100 mg vs 400 mg caffeine per Gardiner 2023/2025 and proves all 3 goals reachable", () => {
    expect(
      evaluateDrinks({
        ...INITIAL_DRINKS_INPUT,
        caffeineDoseMg: 100,
        caffeineHoursBeforeBed: 6,
      }).caffeineSleepRisk,
    ).toBe("moderate");
    expect(
      evaluateDrinks({
        ...INITIAL_DRINKS_INPUT,
        caffeineDoseMg: 400,
        caffeineHoursBeforeBed: 12,
      }).caffeineSleepRisk,
    ).toBe("high");

    const clean: DrinksLabInput = {
      waterLiters: 2.0,
      sugaryDrinkServings: 0,
      sweetenerServings: 0,
      caffeineDoseMg: 100,
      caffeineHoursBeforeBed: 10,
      alcoholGramsWeek: 0,
      pregnantOrTrying: true,
    };
    expect(evaluateDrinksGoals(clean).every((g) => g.reached)).toBe(true);
    expect(renderDrinksSvg(clean)).toContain("<svg");
  });
});

describe("Hauptlabor 1b: Alltagsteller nach DGE 2024", () => {
  it("reaches no goal at the initial state", () => {
    const goals = evaluatePlateGoals(INITIAL_PLATE_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
  });

  it("enforces the toddler nut safety invariant and vegan B12 reminder", () => {
    const unsafeToddler: PlateLabInput = {
      vegPortions: 5,
      grainChoice: "wholegrain",
      proteinChoice: "legumes",
      fatChoice: "nuts-seeds",
      weeklyMeatGrams: 0,
      dailySaltGrams: 5.0,
      dietMode: "vegan",
      toddlerAtTable: true,
      nutForm: "whole-or-chopped",
    };
    const ev = evaluatePlate(unsafeToddler);
    expect(ev.toddlerNutSafe).toBe(false);
    expect(ev.b12NoticeActive).toBe(true);
    expect(evaluatePlateGoals(unsafeToddler)[2].reached).toBe(false);

    const safeToddler: PlateLabInput = {
      ...unsafeToddler,
      nutForm: "ground-or-butter",
    };
    expect(evaluatePlate(safeToddler).toddlerNutSafe).toBe(true);
    expect(evaluatePlateGoals(safeToddler).every((g) => g.reached)).toBe(true);
    expect(renderPlateSvg(safeToddler)).toContain("<svg");
  });
});

describe("Hauptlabor 3a: Supermarkt-Etiketten- & Nutri-Score-Detektiv", () => {
  it("reaches no goal at initial state and defines 8 valid product pairs", () => {
    expect(PRODUCT_PAIRS).toHaveLength(8);
    const goals = evaluateLabelGoals(INITIAL_LABEL_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
  });

  it("rejects equating 'ohne Zuckerzusatz' with 'zuckerfrei' and proves all 3 goals reachable", () => {
    const wrongDrinkVerdict = evaluateLabel({
      pairId: "drink",
      compareBasis: "per100",
      selectedProduct: "b",
      claimVerdict: "sugar-free",
    });
    expect(wrongDrinkVerdict.allOk).toBe(false);
    expect(evaluateLabelGoals({ pairId: "drink", compareBasis: "per100", selectedProduct: "b", claimVerdict: "sugar-free" })[1].reached).toBe(false);

    const goal2 = evaluateLabelGoals({
      pairId: "drink",
      compareBasis: "per100",
      selectedProduct: "b",
      claimVerdict: "natural-sugar",
    });
    expect(goal2[0].reached).toBe(true);
    expect(goal2[1].reached).toBe(true);

    const goal3 = evaluateLabelGoals({
      pairId: "kid-bar",
      compareBasis: "per100",
      selectedProduct: "b",
      claimVerdict: "marketing-trap",
    });
    expect(goal3[2].reached).toBe(true);
    expect(renderLabelSvg({ pairId: "kid-bar", compareBasis: "per100", selectedProduct: "b", claimVerdict: "marketing-trap" })).toContain("<svg");
  });
});

describe("Hauptlabor 3b: Grundpreis (§§ 4, 5 PAngV) & 60-€-Wochenkorb", () => {
  it("starts above budget with no goals reached and computes exact euro totals", () => {
    const ev = evaluateBudget(INITIAL_BUDGET_INPUT);
    expect(ev.totalEuro).toBe(78.4);
    expect(ev.budgetOk).toBe(false);
    const goals = evaluateBudgetGoals(INITIAL_BUDGET_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);

    for (const slot of BUDGET_SLOTS) {
      expect(unitPriceEuroPerKg(slot.champion)).toBeLessThan(unitPriceEuroPerKg(slot.brand));
    }
  });

  it("reaches all 3 goals with Price-Nutrient Champions under 60 €", () => {
    const optimal: BudgetLabInput = {
      compareByUnitPrice: true,
      choices: {
        breakfast: "champion",
        veg: "champion",
        protein: "champion",
        dairy: "champion",
        bread: "champion",
        snacks: "champion",
      },
    };
    const ev = evaluateBudget(optimal);
    expect(ev.totalEuro).toBe(45.7);
    expect(ev.totalEuro).toBeLessThanOrEqual(BUDGET_LIMIT_EURO);
    expect(ev.savingsEuro).toBe(32.7);
    expect(ev.nutrientDensityPct).toBeGreaterThanOrEqual(85);
    expect(evaluateBudgetGoals(optimal).every((g) => g.reached)).toBe(true);
    expect(renderBudgetSvg(optimal)).toContain("<svg");
  });

  it("renders HTML shells and live outputs for all 4 flagship labs", () => {
    const states = initialLabStates();
    for (const kind of ["drinks", "plate", "label", "budget"] as const) {
      expect(labHtml(kind, states)).toContain('id="lab-output"');
      expect(renderLabOutput(kind, states)).toContain("<svg");
    }
  });
});
