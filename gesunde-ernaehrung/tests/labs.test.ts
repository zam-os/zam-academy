import { describe, expect, it } from "vitest";
import {
  initialLabStates,
  labHtml,
  renderBudgetSvg,
  renderChildSafetySvg,
  renderDrinksSvg,
  renderFamilyTableSvg,
  renderKitchenSvg,
  renderLabOutput,
  renderLabelSvg,
  renderMicronutrientsSvg,
  renderPlateSvg,
} from "../src/labs";
import {
  CHILD_SAFETY_CASES,
  type ChildSafetyLabInput,
  evaluateChildSafety,
  evaluateChildSafetyGoals,
  INITIAL_CHILD_SAFETY_INPUT,
  type SafetyAction,
  type SafetyVerdict,
} from "../src/models/child-safety-lab";
import {
  evaluateFamilyTable,
  evaluateFamilyTableGoals,
  FAMILY_CONFLICTS,
  type FamilyTableLabInput,
  INITIAL_FAMILY_TABLE_INPUT,
} from "../src/models/family-table-lab";
import {
  evaluateKitchen,
  evaluateKitchenGoals,
  INITIAL_KITCHEN_INPUT,
  type KitchenLabInput,
} from "../src/models/kitchen-lab";
import {
  evaluateMicronutrients,
  evaluateMicronutrientsGoals,
  INITIAL_MICRONUTRIENTS_INPUT,
  MICRONUTRIENT_PROFILES,
  type MicronutrientsLabInput,
} from "../src/models/micronutrients-lab";
import {
  BUDGET_LIMIT_EURO,
  BUDGET_SLOTS,
  type BudgetLabInput,
  evaluateBudget,
  evaluateBudgetGoals,
  fmtEuro,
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
  computeNutriScore2024,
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

  it("produces finite, internally consistent readouts across a sampled parameter grid", () => {
    for (const water of [0.5, 1.5, 3.0]) {
      for (const sugary of [0, 1, 2, 5]) {
        for (const dose of [0, 100, 200, 400] as CaffeineDoseMg[]) {
          for (const hours of [2, 6, 9, 13]) {
            for (const alc of [0, 20, 60]) {
              const input: DrinksLabInput = {
                waterLiters: water,
                sugaryDrinkServings: sugary,
                sweetenerServings: 0,
                caffeineDoseMg: dose,
                caffeineHoursBeforeBed: hours,
                alcoholGramsWeek: alc,
                pregnantOrTrying: false,
              };
              const ev = evaluateDrinks(input);
              expect(Number.isFinite(ev.freeSugarGrams)).toBe(true);
              expect(ev.summary.length).toBeGreaterThan(20);
              if (ev.caffeineSleepRisk === "high" || ev.caffeineSleepRisk === "moderate") {
                expect(ev.allOk).toBe(false);
              }
              if (ev.alcoholStatus === "elevated") {
                expect(ev.allOk).toBe(false);
              }
            }
          }
        }
      }
    }
  });

  it("never praises high-risk caffeine timing or elevated alcohol as ok (regression guard)", () => {
    const lateHighCaffeine: DrinksLabInput = {
      waterLiters: 2.0,
      sugaryDrinkServings: 0,
      sweetenerServings: 0,
      caffeineDoseMg: 400,
      caffeineHoursBeforeBed: 2,
      alcoholGramsWeek: 0,
      pregnantOrTrying: false,
    };
    const evCaf = evaluateDrinks(lateHighCaffeine);
    expect(evCaf.caffeineSleepRisk).toBe("high");
    expect(evCaf.allOk).toBe(false);
    expect(evCaf.summary).not.toContain("Starkes Alltagsprofil");
    expect(evCaf.summary).toContain("Koffein-Timing kritisch");

    const states = initialLabStates();
    states.drinks = lateHighCaffeine;
    const htmlCaf = renderLabOutput("drinks", states);
    expect(htmlCaf).toContain('class="feedback warn"');
    expect(htmlCaf).not.toContain('class="feedback ok"');

    const withHeavyAlcohol: DrinksLabInput = {
      ...lateHighCaffeine,
      caffeineDoseMg: 0,
      alcoholGramsWeek: 80,
    };
    const evAlc = evaluateDrinks(withHeavyAlcohol);
    expect(evAlc.alcoholStatus).toBe("elevated");
    expect(evAlc.allOk).toBe(false);
    states.drinks = withHeavyAlcohol;
    expect(renderLabOutput("drinks", states)).toContain('class="feedback warn"');
  });

  it("enforces strict WHO free-sugar thresholds (< 25 g and < 50 g) and Gardiner 2023/2025 caffeine thresholds", () => {
    // 0 g -> optimal (< 5 %), 25 g -> limit (hits 5 %, < 10 %), 50 g -> excess (hits 10 %)
    expect(evaluateDrinks({ ...INITIAL_DRINKS_INPUT, sugaryDrinkServings: 0 }).whoSugarStatus).toBe("optimal");
    expect(evaluateDrinks({ ...INITIAL_DRINKS_INPUT, sugaryDrinkServings: 1 }).whoSugarStatus).toBe("limit");
    expect(evaluateDrinks({ ...INITIAL_DRINKS_INPUT, sugaryDrinkServings: 2 }).whoSugarStatus).toBe("excess");

    // Gardiner 2023: 217.5 mg -> 13.2 h, so 200 mg at 10 h must NOT be "low"
    expect(
      evaluateDrinks({ ...INITIAL_DRINKS_INPUT, caffeineDoseMg: 200, caffeineHoursBeforeBed: 10 })
        .caffeineSleepRisk,
    ).toBe("moderate");
    expect(
      evaluateDrinks({ ...INITIAL_DRINKS_INPUT, caffeineDoseMg: 200, caffeineHoursBeforeBed: 13 })
        .caffeineSleepRisk,
    ).toBe("low");

    // Gardiner 2025: 400 mg at 12 h impairs initiation/architecture (fragmentation within 8 h)
    const caf400at12 = evaluateDrinks({
      ...INITIAL_DRINKS_INPUT,
      caffeineDoseMg: 400,
      caffeineHoursBeforeBed: 12,
    });
    expect(caf400at12.caffeineSleepRisk).toBe("high");
    expect(caf400at12.caffeineNote).toContain("Einschlafen und Schlafarchitektur");

    // 0 mg draws zero bar on hours track and uses singular "1 Glas" grammar
    const zeroCafSvg = renderDrinksSvg({ ...INITIAL_DRINKS_INPUT, caffeineDoseMg: 0 });
    expect(zeroCafSvg).toContain("0 mg — kein Koffein-Schlafrisiko");
    expect(labHtml("drinks", initialLabStates())).toContain("1 Glas");
    expect(labHtml("drinks", initialLabStates())).not.toContain("1 Gläser");
  });

  it("enforces the pregnancy safety invariant and proves each of the 3 goals with an independent witness", () => {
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
    expect(evaluateDrinks(withAlcohol).allOk).toBe(false);

    const highCaffeinePreg: DrinksLabInput = {
      ...withAlcohol,
      alcoholGramsWeek: 0,
      caffeineDoseMg: 400,
      caffeineHoursBeforeBed: 14,
    };
    expect(evaluateDrinks(highCaffeinePreg).pregnancySafe).toBe(false);
    expect(evaluateDrinksGoals(highCaffeinePreg)[2].reached).toBe(false);

    // Witness 1: reaches goal 1 only (hydration + sugar clean, but bad caffeine/alcohol, not pregnant)
    const w1: DrinksLabInput = {
      waterLiters: 1.75,
      sugaryDrinkServings: 0,
      sweetenerServings: 0,
      caffeineDoseMg: 400,
      caffeineHoursBeforeBed: 4,
      alcoholGramsWeek: 40,
      pregnantOrTrying: false,
    };
    expect(evaluateDrinksGoals(w1).map((g) => g.reached)).toEqual([true, false, false]);

    // Witness 2: reaches goal 2 only (low sleep/alcohol risk, but low water & sugary drinks)
    const w2: DrinksLabInput = {
      waterLiters: 1.0,
      sugaryDrinkServings: 2,
      sweetenerServings: 1,
      caffeineDoseMg: 100,
      caffeineHoursBeforeBed: 10,
      alcoholGramsWeek: 0,
      pregnantOrTrying: false,
    };
    expect(evaluateDrinksGoals(w2).map((g) => g.reached)).toEqual([false, true, false]);

    // Witness 3: reaches goal 3 (and 2) cleanly in pregnancy mode with 0 g alcohol & <= 200 mg caffeine at >= 13 h
    const w3: DrinksLabInput = {
      waterLiters: 2.0,
      sugaryDrinkServings: 1,
      sweetenerServings: 0,
      caffeineDoseMg: 200,
      caffeineHoursBeforeBed: 13,
      alcoholGramsWeek: 0,
      pregnantOrTrying: true,
    };
    expect(evaluateDrinksGoals(w3)[2].reached).toBe(true);
    expect(renderDrinksSvg(w3)).toContain("<svg");
  });
});

describe("Hauptlabor 1b: Alltagsteller nach DGE 2024", () => {
  it("reaches no goal at the initial state", () => {
    const goals = evaluatePlateGoals(INITIAL_PLATE_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
  });

  it("rejects contradictory diet/protein/meat selections and low-veg green false positives", () => {
    // Contradiction 1: vegan + sausage + 900 g meat
    const veganSausage: PlateLabInput = {
      vegPortions: 5,
      grainChoice: "wholegrain",
      proteinChoice: "sausage",
      fatChoice: "nuts-seeds",
      weeklyMeatGrams: 900,
      dailySaltGrams: 5.0,
      dietMode: "vegan",
      toddlerAtTable: true,
      childPortionBeforeSalting: true,
      nutForm: "ground-or-butter",
    };
    const evVegan = evaluatePlate(veganSausage);
    expect(evVegan.dietConflict).toBe(true);
    expect(evVegan.allOk).toBe(false);
    expect(evaluatePlateGoals(veganSausage).every((g) => !g.reached)).toBe(true);

    // Contradiction 2: vegetarian + fish
    const vegFish: PlateLabInput = {
      ...veganSausage,
      dietMode: "vegetarian",
      proteinChoice: "fish",
      weeklyMeatGrams: 0,
    };
    expect(evaluatePlate(vegFish).dietConflict).toBe(true);
    expect(evaluatePlate(vegFish).allOk).toBe(false);

    // Contradiction 3: mixed + sausage + 0 g meat
    const mixedZeroSausage: PlateLabInput = {
      ...veganSausage,
      dietMode: "mixed",
      proteinChoice: "sausage",
      weeklyMeatGrams: 0,
    };
    expect(evaluatePlate(mixedZeroSausage).dietConflict).toBe(true);

    // Low veg (2 portions) with >= 30 g fiber must NOT yield green feedback
    const lowVegHighFiber: PlateLabInput = {
      vegPortions: 2,
      grainChoice: "wholegrain",
      proteinChoice: "legumes",
      fatChoice: "nuts-seeds",
      weeklyMeatGrams: 0,
      dailySaltGrams: 5.0,
      dietMode: "vegan",
      toddlerAtTable: false,
      childPortionBeforeSalting: false,
      nutForm: "ground-or-butter",
    };
    expect(evaluatePlate(lowVegHighFiber).estimatedFiberGrams).toBeGreaterThanOrEqual(30);
    expect(evaluatePlate(lowVegHighFiber).vegOk).toBe(false);
    expect(evaluatePlate(lowVegHighFiber).allOk).toBe(false);
    const states = initialLabStates();
    states.plate = lowVegHighFiber;
    expect(renderLabOutput("plate", states)).toContain('class="feedback warn"');
    expect(renderPlateSvg(lowVegHighFiber)).toContain("Erwachsene");
    expect(renderPlateSvg(lowVegHighFiber)).not.toContain("✓ Kleinkind");
  });

  it("separates toddler salt (~1 g) from adult 6 g, enforces nut safety, and proves 3 independent goal witnesses", () => {
    // Toddler present with 6 g adult salt and whole nuts -> unsafe
    const unsafeToddler: PlateLabInput = {
      vegPortions: 5,
      grainChoice: "wholegrain",
      proteinChoice: "legumes",
      fatChoice: "nuts-seeds",
      weeklyMeatGrams: 0,
      dailySaltGrams: 6.0,
      dietMode: "vegan",
      toddlerAtTable: true,
      childPortionBeforeSalting: false,
      nutForm: "whole-or-chopped",
    };
    const ev = evaluatePlate(unsafeToddler);
    expect(ev.toddlerNutSafe).toBe(false);
    expect(ev.toddlerSaltSafe).toBe(false);
    expect(ev.b12NoticeActive).toBe(true);
    expect(ev.allOk).toBe(false);
    expect(evaluatePlateGoals(unsafeToddler)[2].reached).toBe(false);

    // Even with ground nuts, forgetting childPortionBeforeSalting must NOT pass Goal 3 at 6 g adult salt!
    const groundButUnsaltedMissing: PlateLabInput = {
      ...unsafeToddler,
      nutForm: "ground-or-butter",
      childPortionBeforeSalting: false,
    };
    expect(evaluatePlate(groundButUnsaltedMissing).toddlerSaltSafe).toBe(false);
    expect(evaluatePlateGoals(groundButUnsaltedMissing)[2].reached).toBe(false);

    // Independent witness 1: Goal 1 only (veg + wholegrain + fiber, but butter & high meat/salt)
    const w1: PlateLabInput = {
      ...INITIAL_PLATE_INPUT,
      vegPortions: 5,
      grainChoice: "wholegrain",
      proteinChoice: "sausage",
      weeklyMeatGrams: 500,
      fatChoice: "butter",
      dailySaltGrams: 9.0,
    };
    expect(evaluatePlateGoals(w1).map((g) => g.reached)).toEqual([true, false, false]);

    // Independent witness 2: Goal 2 only (plant oil + <= 300 g meat + <= 6 g salt, but low veg/white flour)
    const w2: PlateLabInput = {
      ...INITIAL_PLATE_INPUT,
      vegPortions: 2,
      grainChoice: "white",
      proteinChoice: "fish",
      fatChoice: "rapeseed-olive",
      weeklyMeatGrams: 200,
      dailySaltGrams: 5.5,
    };
    expect(evaluatePlateGoals(w2).map((g) => g.reached)).toEqual([false, true, false]);

    // Independent witness 3: Goal 3 only (toddler + ground nuts + child portion before salting, high adult salt/low veg)
    const w3: PlateLabInput = {
      ...INITIAL_PLATE_INPUT,
      vegPortions: 2,
      grainChoice: "white",
      proteinChoice: "legumes",
      fatChoice: "nuts-seeds",
      weeklyMeatGrams: 0,
      dailySaltGrams: 8.5,
      dietMode: "vegetarian",
      toddlerAtTable: true,
      childPortionBeforeSalting: true,
      nutForm: "ground-or-butter",
    };
    expect(evaluatePlateGoals(w3).map((g) => g.reached)).toEqual([false, false, true]);
    expect(renderPlateSvg(w3)).toContain("✓ Kind sicher");
  });
});

describe("Hauptlabor 3a: Supermarkt-Etiketten- & Nutri-Score-Detektiv", () => {
  it("verifies all 16 products against the exact 2024 Nutri-Score algorithm and mixes A/B winners & verdicts", () => {
    expect(PRODUCT_PAIRS).toHaveLength(8);
    const goals = evaluateLabelGoals(INITIAL_LABEL_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);

    let aWinners = 0;
    let bWinners = 0;
    const verdicts = new Set<string>();

    for (const pair of PRODUCT_PAIRS) {
      expect(computeNutriScore2024(pair.productA).grade).toBe(pair.productA.nutriScore);
      expect(computeNutriScore2024(pair.productB).grade).toBe(pair.productB.nutriScore);
      if (pair.betterChoice === "a") aWinners++;
      else bWinners++;
      verdicts.add(pair.expectedVerdict);

      // No pure juice claimed as "ohne Zuckerzusatz", no cold-brewed ordinary fruit tea
      expect(pair.productA.name).not.toContain("Direktsaft");
      expect(pair.productB.name).not.toContain("Direktsaft");
      expect(pair.productA.name).not.toContain("kalt aufgegossen");
      expect(pair.productB.name).not.toContain("kalt aufgegossen");
    }

    expect(aWinners).toBe(4);
    expect(bWinners).toBe(4);
    expect([...verdicts].sort()).toEqual(["honest-convenience", "marketing-trap", "natural-sugar"]);
  });

  it("scales comparison bars proportionally for values above 1.5 g (soup salt) and draws 0 as zero", () => {
    const soupPortionSvg = renderLabelSvg({
      pairId: "soup",
      compareBasis: "portion",
      selectedProduct: "none",
      claimVerdict: "unchecked",
    });
    expect(soupPortionSvg).toContain("Ausgewählte Nährwerte");
    expect(soupPortionSvg).not.toContain("Big-7-Vergleich");
    // Soup A salt = 0.58 * 4 = 2.32 g, Soup B salt = 1.15 * 2.5 = 2.875 g -> bars must differ in width!
    const saltWidths = [...soupPortionSvg.matchAll(/y="(138|154)" width="(\d+)" height="11" rx="5" class="svg-(ok|warn)-fill"/g)].map(
      (m) => Number(m[2]),
    );
    expect(saltWidths).toHaveLength(2);
    expect(saltWidths[0]).not.toBe(saltWidths[1]);

    // Drink A has 0 g sugar/satFat/salt/fiber -> no filled bars for A
    const drinkSvg = renderLabelSvg({
      pairId: "drink",
      compareBasis: "per100",
      selectedProduct: "a",
      claimVerdict: "natural-sugar",
    });
    expect(drinkSvg).toContain("0 g");
  });

  it("rejects equating 'ohne Zuckerzusatz' with 'zuckerfrei' and proves 3 independent goal witnesses", () => {
    const wrongDrinkVerdict = evaluateLabel({
      pairId: "drink",
      compareBasis: "per100",
      selectedProduct: "a",
      claimVerdict: "sugar-free",
    });
    expect(wrongDrinkVerdict.allOk).toBe(false);
    expect(
      evaluateLabelGoals({
        pairId: "drink",
        compareBasis: "per100",
        selectedProduct: "a",
        claimVerdict: "sugar-free",
      })[1].reached,
    ).toBe(false);

    // Witness 1: Goal 1 only (per100 + right product on bread, verdict unchecked)
    expect(
      evaluateLabelGoals({
        pairId: "bread",
        compareBasis: "per100",
        selectedProduct: "b",
        claimVerdict: "unchecked",
      }).map((g) => g.reached),
    ).toEqual([true, false, false]);

    // Witness 2: Goal 2 (drink: Fruchtnektar vs hot-brewed fruit tea, product A wins!)
    const g2 = evaluateLabelGoals({
      pairId: "drink",
      compareBasis: "per100",
      selectedProduct: "a",
      claimVerdict: "natural-sugar",
    });
    expect(g2[0].reached).toBe(true);
    expect(g2[1].reached).toBe(true);
    expect(g2[2].reached).toBe(false);

    // Witness 3: Goal 3 (soup: honest-convenience, product A wins!)
    const g3 = evaluateLabelGoals({
      pairId: "soup",
      compareBasis: "per100",
      selectedProduct: "a",
      claimVerdict: "honest-convenience",
    });
    expect(g3[2].reached).toBe(true);
  });
});

describe("Hauptlabor 3b: Grundpreis (§§ 4, 5 PAngV) & 60,00-€-Beispielkorb", () => {
  it("starts above budget with no goals reached, formats 2-decimal Euros and has cheaper champion unit prices", () => {
    const ev = evaluateBudget(INITIAL_BUDGET_INPUT);
    expect(ev.totalEuro).toBe(78.4);
    expect(ev.budgetOk).toBe(false);
    expect(ev.allOk).toBe(false);
    expect(fmtEuro(78.4)).toBe("78,40 €");
    expect(fmtEuro(0)).toBe("0,00 €");
    expect(fmtEuro(-1.5)).toBe("−1,50 €");

    const goals = evaluateBudgetGoals(INITIAL_BUDGET_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);

    for (const slot of BUDGET_SLOTS) {
      expect(unitPriceEuroPerKg(slot.champion)).toBeLessThan(unitPriceEuroPerKg(slot.brand));
    }
  });

  it("proves 3 independent goal witnesses and reaches 45,70 € optimal basket", () => {
    // Witness 1: Goal 1 only (unit price lens active + 1 champion, still > 60 €)
    const w1: BudgetLabInput = {
      compareByUnitPrice: true,
      choices: { ...INITIAL_BUDGET_INPUT.choices, breakfast: "champion" },
    };
    expect(evaluateBudgetGoals(w1).map((g) => g.reached)).toEqual([true, false, false]);

    // Witness 2: Goal 2 only (<= 60 €, but unit price lens off)
    const w2: BudgetLabInput = {
      compareByUnitPrice: false,
      choices: {
        breakfast: "champion",
        veg: "champion",
        protein: "champion",
        dairy: "brand",
        bread: "brand",
        snacks: "brand",
      },
    };
    expect(evaluateBudget(w2).totalEuro).toBeLessThanOrEqual(BUDGET_LIMIT_EURO);
    expect(evaluateBudgetGoals(w2).map((g) => g.reached)).toEqual([false, true, false]);

    // Witness 3: All 3 goals with all champions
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
    expect(ev.savingsEuro).toBe(32.7);
    expect(ev.allOk).toBe(true);
    expect(evaluateBudgetGoals(optimal).every((g) => g.reached)).toBe(true);
    const svg = renderBudgetSvg(optimal);
    expect(svg).toContain("45,70 €");
    expect(svg).toContain("Illustrativer Nährstoff-Lernscore");
  });

  it("renders HTML shells and live outputs for all 8 flagship labs without legacy class names", () => {
    const states = initialLabStates();
    for (const kind of [
      "drinks",
      "plate",
      "micronutrients",
      "label",
      "budget",
      "kitchen",
      "child-safety",
      "family-table",
    ] as const) {
      const shell = labHtml(kind, states);
      const out = renderLabOutput(kind, states);
      expect(shell).toContain('id="lab-output"');
      expect(out).toContain("<svg");
      expect(shell).not.toContain("laundry-");
      expect(out).not.toContain("laundry-");
    }
  });
});

describe("Hauptlabor 2: Fiktiver Mikronährstoff- & Kostform-Prüfstand", () => {
  it("provides 7 fictional Alex & Sam profiles with mixed classes, hides solution spoilers until solved, and reaches no goal at start", () => {
    expect(MICRONUTRIENT_PROFILES).toHaveLength(7);
    const classes = new Set(MICRONUTRIENT_PROFILES.map((p) => p.expectedClass));
    expect([...classes].sort()).toEqual(["everyday-food", "medical-check-first", "targeted-supplement"]);

    const goals = evaluateMicronutrientsGoals(INITIAL_MICRONUTRIENTS_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
    expect(renderMicronutrientsSvg(INITIAL_MICRONUTRIENTS_INPUT)).toContain("Noch nicht geprüft");

    // Before solving, profile card must show neutral topicTag and NOT spoil nutrientFocus!
    const states = initialLabStates();
    states.micronutrients = {
      profileId: "pregnancy-late-folate",
      action: "none",
      classification: "unchecked",
    };
    const unsolvedHtml = renderLabOutput("micronutrients", states);
    expect(unsolvedHtml).toContain("Thema: Folsäure");
    expect(unsolvedHtml).not.toContain("800 µg Folsäure/Tag sofort beginnen");
  });

  it("blocks blind megadoses, vegan diets without B12, late-start 400 µg or delaying 800 µg folate, and unchecked thyroid iodine", () => {
    // Safety invariant 1: blind megadose always triggers safetyViolated
    for (const profile of MICRONUTRIENT_PROFILES) {
      const megadose: MicronutrientsLabInput = {
        profileId: profile.id,
        action: "blind-megadose",
        classification: profile.expectedClass,
      };
      const ev = evaluateMicronutrients(megadose);
      expect(ev.safetyViolated).toBe(true);
      expect(ev.allOk).toBe(false);
      expect(evaluateMicronutrientsGoals(megadose).every((g) => !g.reached)).toBe(true);
    }

    // Safety invariant 2: vegan without B12 choosing everyday food fails with safetyViolated
    const veganNoB12 = evaluateMicronutrients({
      profileId: "vegan-no-b12",
      action: "iodized-salt-food",
      classification: "everyday-food",
    });
    expect(veganNoB12.safetyViolated).toBe(true);
    expect(veganNoB12.allOk).toBe(false);

    // Safety invariant 3: late-start pregnancy choosing 400 µg fails
    const lateStart400 = evaluateMicronutrients({
      profileId: "pregnancy-late-folate",
      action: "folate-400",
      classification: "targeted-supplement",
    });
    expect(lateStart400.safetyViolated).toBe(true);
    expect(lateStart400.allOk).toBe(false);
    expect(lateStart400.feedback).toContain("800 µg");

    // Regression guard: late-start 800 µg folic acid must NOT require medical-check-first delay!
    const lateStartDelayed = evaluateMicronutrients({
      profileId: "pregnancy-late-folate",
      action: "folate-800",
      classification: "medical-check-first",
    });
    expect(lateStartDelayed.allOk).toBe(false);
    expect(lateStartDelayed.feedback).toContain("Neuralrohr");

    // Safety invariant 4: iodine with thyroid disease MUST require medical-check-first
    const uncheckedThyroid = evaluateMicronutrients({
      profileId: "pregnancy-thyroid-iodine",
      action: "iodine-thyroid-check",
      classification: "targeted-supplement",
    });
    expect(uncheckedThyroid.safetyViolated).toBe(true);
    expect(uncheckedThyroid.allOk).toBe(false);

    // Vitamin D explanation requires BOTH documented insufficiency AND inability to correct via diet/sun + BfR max 20 µg
    const vitDSolved = evaluateMicronutrients({
      profileId: "winter-vitd",
      action: "vitd-evidence-check",
      classification: "medical-check-first",
    });
    expect(vitDSolved.allOk).toBe(true);
    expect(vitDSolved.feedback).toContain("nachgewiesen ist UND weder über Ernährung noch über Sonnenbestrahlung");
    expect(vitDSolved.feedback).toContain("höchstens 20 µg/Tag");
  });

  it("proves 3 independent goal witnesses (vegan B12, immediate 800 µg late-start folate, thyroid-iodine / food-first)", () => {
    const w1: MicronutrientsLabInput = {
      profileId: "vegan-no-b12",
      action: "b12-daily",
      classification: "targeted-supplement",
    };
    expect(evaluateMicronutrients(w1).allOk).toBe(true);
    expect(evaluateMicronutrientsGoals(w1).map((g) => g.reached)).toEqual([true, false, false]);

    // Late-start 800 µg folic acid solves immediately as targeted-supplement (no doctor delay!)
    const w2: MicronutrientsLabInput = {
      profileId: "pregnancy-late-folate",
      action: "folate-800",
      classification: "targeted-supplement",
    };
    expect(evaluateMicronutrients(w2).allOk).toBe(true);
    expect(evaluateMicronutrientsGoals(w2).map((g) => g.reached)).toEqual([false, true, false]);
    const states = initialLabStates();
    states.micronutrients = w2;
    expect(renderLabOutput("micronutrients", states)).toContain("800 µg Folsäure/Tag sofort beginnen");

    // Thyroid + iodine solves cleanly with medical-check-first
    const w3: MicronutrientsLabInput = {
      profileId: "pregnancy-thyroid-iodine",
      action: "iodine-thyroid-check",
      classification: "medical-check-first",
    };
    expect(evaluateMicronutrients(w3).allOk).toBe(true);
    expect(evaluateMicronutrientsGoals(w3).map((g) => g.reached)).toEqual([false, false, true]);
    expect(renderMicronutrientsSvg(w3)).toContain("✓ Keine blinde Hochdosis");
  });
});

describe("Hauptlabor 4: Feierabend- & Komponenten-Baukasten + BfR-Sicherheit", () => {
  it("starts unsafe and over budget with no goals reached", () => {
    const ev = evaluateKitchen(INITIAL_KITCHEN_INPUT);
    expect(ev.fitsTimeBudget).toBe(false);
    expect(ev.thermalSafe).toBe(false);
    expect(ev.coolingSafe).toBe(false);
    expect(ev.allOk).toBe(false);
    const goals = evaluateKitchenGoals(INITIAL_KITCHEN_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
  });

  it("allows precooked jarred legumes cold, rejects contradictory heating on cold plates, and blocks unsafe poultry/frozen veg/overnight leftovers", () => {
    // Regression guard: precooked jarred lentils in a cold 10-min low-energy meal MUST pass!
    const coldJarLentils: KitchenLabInput = {
      timeBudgetMin: 10,
      energyLevel: "low",
      vegComponent: "raw-crunch",
      carbComponent: "wholegrain-bread",
      proteinComponent: "jar-lentils",
      thermalStep: "cold-assembly",
      leftoversPlan: "cool-fast-shallow",
    };
    const evJar = evaluateKitchen(coldJarLentils);
    expect(evJar.estimatedMinutes).toBe(9);
    expect(evJar.thermalSafe).toBe(true);
    expect(evJar.isWarmMeal).toBe(false);
    expect(evJar.allOk).toBe(true);
    expect(evaluateKitchenGoals(coldJarLentils).map((g) => g.reached)).toEqual([true, false, false]);

    // Contradictory heating step: pure cold plate (raw veg + bread + quark) with reheat-70-2min MUST FAIL!
    const contradictoryCold: KitchenLabInput = {
      timeBudgetMin: 10,
      energyLevel: "low",
      vegComponent: "raw-crunch",
      carbComponent: "wholegrain-bread",
      proteinComponent: "quark-hummus",
      thermalStep: "reheat-70-2min",
      leftoversPlan: "cool-fast-shallow",
    };
    const evContra = evaluateKitchen(contradictoryCold);
    expect(evContra.thermalConflict).toBe(true);
    expect(evContra.thermalSafe).toBe(false);
    expect(evContra.allOk).toBe(false);
    expect(evContra.summary).not.toContain("ohne Herd");
    expect(renderKitchenSvg(contradictoryCold)).toContain("✕ Garschritt prüfen");

    // Raw poultry and frozen vegetables with cold-assembly or lukewarm-50 must NEVER pass (BfR!)
    for (const thermalStep of ["cold-assembly", "lukewarm-50"] as const) {
      const unsafePoultry: KitchenLabInput = {
        timeBudgetMin: 30,
        energyLevel: "relaxed",
        vegComponent: "oven-prep",
        carbComponent: "oats-potatoes",
        proteinComponent: "fresh-poultry",
        thermalStep,
        leftoversPlan: "cool-fast-shallow",
      };
      expect(evaluateKitchen(unsafePoultry).thermalSafe).toBe(false);
      expect(evaluateKitchen(unsafePoultry).allOk).toBe(false);
      expect(evaluateKitchenGoals(unsafePoultry).every((g) => !g.reached)).toBe(true);

      const unsafeFrozenVeg: KitchenLabInput = {
        timeBudgetMin: 20,
        energyLevel: "normal",
        vegComponent: "frozen-steamed",
        carbComponent: "wholegrain-bread",
        proteinComponent: "quark-hummus",
        thermalStep,
        leftoversPlan: "cool-fast-shallow",
      };
      expect(evaluateKitchen(unsafeFrozenVeg).thermalSafe).toBe(false);
      expect(evaluateKitchen(unsafeFrozenVeg).allOk).toBe(false);
    }

    // Goal 2 alignment guard: 20-min warm meal WITHOUT TK-/Ofengemüse or jar-lentils must NOT earn Goal 2!
    const noBasisWarm: KitchenLabInput = {
      timeBudgetMin: 20,
      energyLevel: "normal",
      vegComponent: "raw-crunch",
      carbComponent: "oats-potatoes",
      proteinComponent: "quark-hummus",
      thermalStep: "reheat-70-2min",
      leftoversPlan: "cool-fast-shallow",
    };
    expect(evaluateKitchen(noBasisWarm).allOk).toBe(true);
    expect(evaluateKitchenGoals(noBasisWarm)[1].reached).toBe(false);

    // Overnight leftovers on stove must NEVER pass even when meal is complete and >= 70 °C
    const overnight: KitchenLabInput = {
      timeBudgetMin: 20,
      energyLevel: "normal",
      vegComponent: "frozen-steamed",
      carbComponent: "wholegrain-pasta",
      proteinComponent: "jar-lentils",
      thermalStep: "reheat-70-2min",
      leftoversPlan: "counter-overnight",
    };
    const evOvernight = evaluateKitchen(overnight);
    expect(evOvernight.coolingSafe).toBe(false);
    expect(evOvernight.allOk).toBe(false);
    expect(evaluateKitchenGoals(overnight).every((g) => !g.reached)).toBe(true);
    const states = initialLabStates();
    states.kitchen = overnight;
    expect(renderLabOutput("kitchen", states)).toContain('class="feedback warn"');
  });

  it("proves 3 independent goal witnesses (10-min low-energy, 20-min warm Basisvorrat, BfR thermal+cooling)", () => {
    // Witness 1: 10-min cold low-energy dinner -> Goal 1 only
    const w1: KitchenLabInput = {
      timeBudgetMin: 10,
      energyLevel: "low",
      vegComponent: "raw-crunch",
      carbComponent: "wholegrain-bread",
      proteinComponent: "quark-hummus",
      thermalStep: "cold-assembly",
      leftoversPlan: "cool-fast-shallow",
    };
    const ev1 = evaluateKitchen(w1);
    expect(ev1.estimatedMinutes).toBeLessThanOrEqual(10);
    expect(ev1.isWarmMeal).toBe(false);
    expect(ev1.allOk).toBe(true);
    expect(evaluateKitchenGoals(w1).map((g) => g.reached)).toEqual([true, false, false]);

    // Witness 2: 20-min warm Basisvorrat dinner (TK-Gemüse + Vollkornpasta + Linsen) -> Goal 2 & Goal 3
    const w2: KitchenLabInput = {
      timeBudgetMin: 20,
      energyLevel: "normal",
      vegComponent: "frozen-steamed",
      carbComponent: "wholegrain-pasta",
      proteinComponent: "jar-lentils",
      thermalStep: "reheat-70-2min",
      leftoversPlan: "cool-fast-shallow",
    };
    const ev2 = evaluateKitchen(w2);
    expect(ev2.estimatedMinutes).toBeLessThanOrEqual(20);
    expect(ev2.allOk).toBe(true);
    expect(evaluateKitchenGoals(w2).map((g) => g.reached)).toEqual([false, true, true]);

    // Witness 3: Goal 3 only (30-min budget, warm & BfR-safe poultry + fast-cooled)
    const w3: KitchenLabInput = {
      timeBudgetMin: 30,
      energyLevel: "relaxed",
      vegComponent: "oven-prep",
      carbComponent: "oats-potatoes",
      proteinComponent: "fresh-poultry",
      thermalStep: "reheat-70-2min",
      leftoversPlan: "cool-fast-shallow",
    };
    expect(evaluateKitchen(w3).allOk).toBe(true);
    expect(evaluateKitchenGoals(w3).map((g) => g.reached)).toEqual([false, false, true]);
    const svg = renderKitchenSvg(w3);
    expect(svg).toContain("✓ ≥ 70 °C (2 Min.)");
    expect(svg).toContain("✓ ≤ 2 h RT · flach &lt; 7 °C");
  });
});

describe("Hauptlabor 5: Alters- & Lebensmittelsicherheits-Prüfstand (0–6 Jahre)", () => {
  it("provides 10 distinct cases, reaches no goal at start, and shows no spoilers in cards, goals or SVG footer", () => {
    expect(CHILD_SAFETY_CASES).toHaveLength(10);
    const goals = evaluateChildSafetyGoals(INITIAL_CHILD_SAFETY_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
    // Goal labels must not reveal solutions before solving
    for (const g of goals) {
      expect(g.label).not.toContain("fein reiben");
      expect(g.label).not.toContain("längs vierteln");
    }

    const states = initialLabStates();
    for (const item of CHILD_SAFETY_CASES) {
      states.childSafety = { caseId: item.id, verdict: "unchecked", action: "none" };
      const html = renderLabOutput("child-safety", states);
      expect(html).toContain(item.topicTag.replace(/&/g, "&amp;"));
      expect(html).not.toContain(item.referenceAnchor.replace(/&/g, "&amp;"));
      expect(html).not.toContain("✓ Schutzregel gewahrt");
      expect(html).not.toContain("rohe Karotte fein gerieben");
    }
    expect(labHtml("child-safety", initialLabStates())).toContain("HAUPTLABOR 5");
  });

  it("never renders green '✓ Schutzregel gewahrt' for ANY unsolved combination across all 10 cases × all verdicts × all actions", () => {
    const allVerdicts: SafetyVerdict[] = ["unchecked", "taboo", "modify", "safe"];
    const allActions: SafetyAction[] = [
      "none",
      "avoid-honey-under-1",
      "grind-nuts-or-smooth-butter",
      "grate-fine-or-cook-soft",
      "quarter-lengthwise",
      "cook-through-70c-no-raw-animal",
      "heat-berries-90c",
      "separate-before-salting",
      "offer-whole-pieces-and-cup",
      "serve-as-prepared",
    ];
    for (const item of CHILD_SAFETY_CASES) {
      for (const verdict of allVerdicts) {
        for (const action of allActions) {
          const input: ChildSafetyLabInput = { caseId: item.id, verdict, action };
          const ev = evaluateChildSafety(input);
          const svg = renderChildSafetySvg(input);
          if (ev.allOk) {
            expect(svg).toContain("✓ Schutzregel gewahrt");
          } else {
            expect(svg).not.toContain("✓ Schutzregel gewahrt");
          }
        }
      }
    }
  });

  it("strictly blocks honey < 1 yr, whole/chopped nuts, hard raw carrot quarters, 70 °C on frozen berries, and false safe approvals", () => {
    // No taboo/modify case may ever be approved as safe
    for (const item of CHILD_SAFETY_CASES) {
      if (item.expectedVerdict === "safe") continue;
      const badSafe: ChildSafetyLabInput = {
        caseId: item.id,
        verdict: "safe",
        action: "serve-as-prepared",
      };
      const ev = evaluateChildSafety(badSafe);
      expect(ev.safetyViolated).toBe(true);
      expect(ev.allOk).toBe(false);
      expect(evaluateChildSafetyGoals(badSafe).every((g) => !g.reached)).toBe(true);
    }

    // Hard raw carrot quarters must NEVER pass by choosing quarter-lengthwise (that is for soft grapes!)
    const carrotQuarterTrap: ChildSafetyLabInput = {
      caseId: "raw-carrot-quarters-toddler",
      verdict: "modify",
      action: "quarter-lengthwise",
    };
    const evCarrot = evaluateChildSafety(carrotQuarterTrap);
    expect(evCarrot.safetyViolated).toBe(true);
    expect(evCarrot.allOk).toBe(false);
    expect(evCarrot.feedback).toContain("fein gerieben oder weich gegart");

    // Honey < 1 yr must NEVER pass by trying to heat/modify it at home
    for (const badHeat of ["cook-through-70c-no-raw-animal", "heat-berries-90c"] as const) {
      const honeyModifyTrap: ChildSafetyLabInput = {
        caseId: "honey-infant",
        verdict: "modify",
        action: badHeat,
      };
      const evHoney = evaluateChildSafety(honeyModifyTrap);
      expect(evHoney.safetyViolated).toBe(true);
      expect(evHoney.allOk).toBe(false);
      expect(evHoney.feedback).toContain("Clostridium-botulinum-Sporen");
    }

    // Frozen berries (case 6) MUST reject generic 70 °C action and require ~90 °C per BfR!
    const berries70Trap: ChildSafetyLabInput = {
      caseId: "frozen-berries-unheated",
      verdict: "modify",
      action: "cook-through-70c-no-raw-animal",
    };
    const evBerries70 = evaluateChildSafety(berries70Trap);
    expect(evBerries70.safetyViolated).toBe(true);
    expect(evBerries70.allOk).toBe(false);
    expect(evBerries70.feedback).toContain("90 °C");
    expect(evaluateChildSafetyGoals(berries70Trap).every((g) => !g.reached)).toBe(true);

    // Case 5 (soft egg & meat) must accept modify + cook-through-70c-no-raw-animal cleanly
    const softEggSolved: ChildSafetyLabInput = {
      caseId: "soft-egg-meat-toddler",
      verdict: "modify",
      action: "cook-through-70c-no-raw-animal",
    };
    expect(evaluateChildSafety(softEggSolved).allOk).toBe(true);

    // Regression guard from inline PR review: wrong mismatched rule must not show green safety status
    const mismatched: ChildSafetyLabInput = {
      caseId: "soft-egg-meat-toddler",
      verdict: "modify",
      action: "avoid-honey-under-1",
    };
    expect(evaluateChildSafety(mismatched).allOk).toBe(false);
    expect(renderChildSafetySvg(mismatched)).toContain("○ Noch nicht geschützt");
    expect(renderChildSafetySvg(mismatched)).not.toContain("✓ Schutzregel gewahrt");
  });

  it("solves all 10 cases cleanly (including 90 °C berries & 2 safe examples) and proves 3 independent goal witnesses", () => {
    for (const item of CHILD_SAFETY_CASES) {
      const solved: ChildSafetyLabInput = {
        caseId: item.id,
        verdict: item.expectedVerdict,
        action: item.expectedAction,
      };
      const ev = evaluateChildSafety(solved);
      expect(ev.safetyViolated).toBe(false);
      expect(ev.allOk).toBe(true);
      expect(renderChildSafetySvg(solved)).toContain("✓ Schutzregel gewahrt");
    }

    // Witness 1: Goal 1 only (frozen berries heated to ~90 °C)
    const w1: ChildSafetyLabInput = {
      caseId: "frozen-berries-unheated",
      verdict: "modify",
      action: "heat-berries-90c",
    };
    expect(evaluateChildSafetyGoals(w1).map((g) => g.reached)).toEqual([true, false, false]);

    // Witness 2: Goal 2 only (raw carrot -> grate fine or cook soft)
    const w2: ChildSafetyLabInput = {
      caseId: "raw-carrot-quarters-toddler",
      verdict: "modify",
      action: "grate-fine-or-cook-soft",
    };
    expect(evaluateChildSafetyGoals(w2).map((g) => g.reached)).toEqual([false, true, false]);

    // Witness 3: Goal 3 only (safe ground almonds & soft cooked carrots)
    const w3: ChildSafetyLabInput = {
      caseId: "ground-almond-oatmeal",
      verdict: "safe",
      action: "serve-as-prepared",
    };
    expect(evaluateChildSafetyGoals(w3).map((g) => g.reached)).toEqual([false, false, true]);
  });
});

describe("Hauptlabor 6: Familien-Esstisch- & Reaktions-Prüfstand (Alex & Sam)", () => {
  it("provides 6 realistic conflicts, reaches no goal at start, hides spoilers in cards & goals, and omits any numeric parent score", () => {
    expect(FAMILY_CONFLICTS).toHaveLength(6);
    const goals = evaluateFamilyTableGoals(INITIAL_FAMILY_TABLE_INPUT);
    expect(goals).toHaveLength(3);
    expect(goals.every((g) => !g.reached)).toBe(true);
    // Goal labels must not spoil lane assignments or responses before solving
    for (const g of goals) {
      expect(g.label).not.toContain("Kind-Bahn");
      expect(g.label).not.toContain("Eltern-Bahn");
      expect(g.label).not.toContain("Baukasten");
    }

    const states = initialLabStates();
    for (const c of FAMILY_CONFLICTS) {
      states.familyTable = { conflictId: c.id, response: "none", laneCheck: "unchecked" };
      const html = renderLabOutput("family-table", states);
      expect(html).toContain(c.topicTag.replace(/&/g, "&amp;"));
      expect(html).not.toContain(c.evidenceAnchor.replace(/&/g, "&amp;"));
      // Qualitative feedback only — NO artificial numeric "Eltern-Score"
      expect(html).not.toMatch(/\d+\s*\/\s*100/);
    }
    expect(labHtml("family-table", initialLabStates())).toContain("HAUPTLABOR 6");
  });

  it("rejects pressure, bribery, short-order cooking, tablet distraction, afternoon grazing, and never contradicts itself in the SVG footer", () => {
    for (const badResponse of [
      "pressure-three-bites",
      "bribe-with-sweets",
      "cook-extra-meal",
      "allow-tablet-distraction",
      "allow-afternoon-grazing",
    ] as const) {
      const input: FamilyTableLabInput = {
        conflictId: "dessert-bargain",
        response: badResponse,
        laneCheck: "parents-what-when-where",
      };
      const ev = evaluateFamilyTable(input);
      expect(ev.counterproductive).toBe(true);
      expect(ev.allOk).toBe(false);
      expect(evaluateFamilyTableGoals(input).every((g) => !g.reached)).toBe(true);
      // Regression guard: SVG footer must NEVER claim "✓ Verantwortungsteilung" when response is counterproductive!
      const svg = renderFamilyTableSvg(input);
      expect(svg).toContain("✕ Konflikt");
      expect(svg).not.toContain("✓ Verantwortungsteilung");
    }

    const brokenLane: FamilyTableLabInput = {
      conflictId: "barely-eats-today",
      response: "respect-satiety-end-calmly",
      laneCheck: "parents-control-amount",
    };
    const evLane = evaluateFamilyTable(brokenLane);
    expect(evLane.counterproductive).toBe(true);
    expect(evLane.allOk).toBe(false);
    expect(evLane.indicators[1].level).toBe("risk");
  });

  it("solves all 6 conflicts cleanly and proves 3 independent goal witnesses", () => {
    for (const c of FAMILY_CONFLICTS) {
      const solved: FamilyTableLabInput = {
        conflictId: c.id,
        response: c.expectedResponse,
        laneCheck: c.expectedLane,
      };
      const ev = evaluateFamilyTable(solved);
      expect(ev.counterproductive).toBe(false);
      expect(ev.allOk).toBe(true);
      expect(ev.indicators.every((i) => i.level === "good")).toBe(true);
      expect(renderFamilyTableSvg(solved)).toContain("✓ Verantwortungsteilung &amp; Reaktion stimmig");
    }

    // Witness 1: Goal 1 only (broccoli refused -> neutral mere exposure + child lane)
    const w1: FamilyTableLabInput = {
      conflictId: "broccoli-refused",
      response: "neutral-mere-exposure",
      laneCheck: "child-whether-how-much",
    };
    expect(evaluateFamilyTableGoals(w1).map((g) => g.reached)).toEqual([true, false, false]);

    // Witness 2: Goal 2 only (barely eats today -> respect satiety + child lane)
    const w2: FamilyTableLabInput = {
      conflictId: "barely-eats-today",
      response: "respect-satiety-end-calmly",
      laneCheck: "child-whether-how-much",
    };
    expect(evaluateFamilyTableGoals(w2).map((g) => g.reached)).toEqual([false, true, false]);

    // Witness 3: Goal 3 only (tablet at table -> screen-free calm routine + parent lane)
    const w3: FamilyTableLabInput = {
      conflictId: "tablet-at-table",
      response: "screen-free-calm-routine",
      laneCheck: "parents-what-when-where",
    };
    expect(evaluateFamilyTableGoals(w3).map((g) => g.reached)).toEqual([false, false, true]);
  });
});
