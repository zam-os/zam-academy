import { describe, expect, it } from "vitest";
import {
  renderChemSvg,
  renderClimateSvg,
  renderDocsSvg,
  renderFlowSvg,
  renderLaundrySvg,
  renderMentalLoadSvg,
  renderResilienceSvg,
  renderStainSvg,
} from "../src/labs";
import {
  type ChemAction,
  type ChemResidue,
  type ChemSoil,
  type ChemSurface,
  evaluateChemGoals,
  evaluateChemSafety,
  INITIAL_CHEM_INPUT,
} from "../src/models/chem-safety-lab";
import {
  dewPointC,
  evaluateClimate,
  evaluateClimateGoals,
  INITIAL_CLIMATE_INPUT,
  type VentMode,
} from "../src/models/climate-lab";
import {
  DOC_CASES,
  type DocDuration,
  type DocFiling,
  type DocLegalBasis,
  evaluateDocs,
  evaluateDocsGoals,
  INITIAL_DOCS_INPUT,
} from "../src/models/docs-lab";
import {
  evaluateFlowGoals,
  INITIAL_FLOW_INPUT,
  simulateFlow,
} from "../src/models/flow-lab";
import {
  evaluateLaundry,
  evaluateLaundryGoals,
  INITIAL_LAUNDRY_INPUT,
  LAUNDRY_ITEMS,
  PROGRAM_CAPACITY_KG,
  targetDoseMl,
  type DetergentType,
  type DryingMode,
  type LaundryLabInput,
  type WashProgram,
  type WaterHardness,
} from "../src/models/laundry-lab";
import {
  evaluateMentalLoad,
  evaluateMentalLoadGoals,
  INITIAL_MENTALLOAD_INPUT,
  type MentalLoadLabInput,
} from "../src/models/mentalload-lab";
import {
  type AuthStrategy,
  type BackupStrategy,
  evaluateResilience,
  evaluateResilienceGoals,
  INITIAL_RESILIENCE_INPUT,
  type PasswordStrategy,
  type RecoveryStrategy,
} from "../src/models/resilience-lab";
import {
  evaluateStain,
  evaluateStainGoals,
  INITIAL_STAIN_INPUT,
  STAIN_CASES,
  type StainFirstStep,
  type StainHeatCheck,
  type StainTreatment,
} from "../src/models/stain-lab";

describe("Hauptlabor 1 · Flow, WIP & Skip-Day Simulator", () => {
  it("computes exact Little's Law backlog W = T / 2 and factor 7 between T = 1 and T = 7", () => {
    const daily = simulateFlow({ ...INITIAL_FLOW_INPUT, arrivalsPerDay: 6, resetIntervalDays: 1 });
    const weekly = simulateFlow({ ...INITIAL_FLOW_INPUT, arrivalsPerDay: 6, resetIntervalDays: 7 });

    expect(daily.meanWaitDays).toBe(0.5);
    expect(daily.meanBacklog).toBe(3);
    expect(daily.peakBacklog).toBe(6);
    expect(daily.isStationaryWeekly).toBe(true);
    expect(daily.resetsPerWeek).toBe(7);

    expect(weekly.meanWaitDays).toBe(3.5);
    expect(weekly.meanBacklog).toBe(21);
    expect(weekly.peakBacklog).toBe(42);
    expect(weekly.meanBacklog / daily.meanBacklog).toBe(7);
  });

  it("models Day-3 skip accurately and aligns active 7-day time with days[] sum", () => {
    const stuck = simulateFlow({
      ...INITIAL_FLOW_INPUT,
      arrivalsPerDay: 6,
      skipDay3: true,
      dailyCapacity: 6,
    });
    expect(stuck.days.map((d) => d.endOfDay)).toEqual([0, 0, 6, 6, 6, 6, 6]);
    expect(stuck.day6EndBacklog).toBe(6);
    expect(stuck.isStationaryWeekly).toBe(false);
    expect(stuck.weeklyActiveMinutes).toBe(
      stuck.days.reduce((sum, d) => sum + d.activeMinutes, 0),
    );

    const recovered = simulateFlow({
      ...INITIAL_FLOW_INPUT,
      arrivalsPerDay: 6,
      skipDay3: true,
      dailyCapacity: 8,
    });
    expect(recovered.days.map((d) => d.endOfDay)).toEqual([0, 0, 6, 4, 2, 0, 0]);
    expect(recovered.day6EndBacklog).toBe(0);
    expect(recovered.weeklyActiveMinutes).toBe(
      recovered.days.reduce((sum, d) => sum + d.activeMinutes, 0),
    );
  });

  it("produces finite readouts and valid SVGs across the sampled parameter grid", () => {
    for (const arrivalsPerDay of [2, 6, 12]) {
      for (const resetIntervalDays of [1, 2, 4, 7]) {
        for (const skipDay3 of [false, true]) {
          for (const dailyCapacity of [4, 8, 12]) {
            const input = {
              arrivalsPerDay,
              resetIntervalDays,
              skipDay3,
              dailyCapacity,
              setupMinutes: 2,
              minutesPerItem: 1,
            };
            const res = simulateFlow(input);
            expect(Number.isFinite(res.meanWaitDays)).toBe(true);
            expect(Number.isFinite(res.meanBacklog)).toBe(true);
            expect(Number.isFinite(res.weeklyActiveMinutes)).toBe(true);
            const svg = renderFlowSvg(input);
            expect(svg).toContain("<svg");
            expect(svg).not.toContain("NaN");
          }
        }
      }
    }
  });

  it("starts with zero goals reached and proves all 3 goals reachable (including Goal 3 setup boundary)", () => {
    expect(evaluateFlowGoals(INITIAL_FLOW_INPUT).every((g) => !g.reached)).toBe(true);

    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, resetIntervalDays: 1 }).find(
        (g) => g.id === "low-backlog",
      )?.reached,
    ).toBe(true);

    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, skipDay3: true, dailyCapacity: 8 }).find(
        (g) => g.id === "skip-recovery",
      )?.reached,
    ).toBe(true);

    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, resetIntervalDays: 2, setupMinutes: 2 }).find(
        (g) => g.id === "balanced-setup",
      )?.reached,
    ).toBe(true);

    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, resetIntervalDays: 2, setupMinutes: 1.5 }).find(
        (g) => g.id === "balanced-setup",
      )?.reached,
    ).toBe(false);
  });
});

describe("Hauptlabor 2a · Climate, Dew-Point & Ventilation Simulator", () => {
  it("computes physically accurate Magnus dew point and detects Kippfenster condensation", () => {
    // At 20 °C and 50 % RH, Magnus dew point is ~9.3 °C
    expect(dewPointC(20, 50)).toBeCloseTo(9.3, 1);

    const start = evaluateClimate(INITIAL_CLIMATE_INPUT);
    expect(start.condensation).toBe(true);
    expect(start.moldRisk).toBe("high");
    expect(start.wallRhPct).toBeGreaterThanOrEqual(80);
  });

  it("enforces physical condensation boundary and strict ventilation ordering across all 630 settings", () => {
    const vents: VentMode[] = ["none", "tilt", "shock"];
    for (let roomTempC = 16; roomTempC <= 22; roomTempC++) {
      for (const outdoorTempC of [-5, 0, 5, 10, 15]) {
        for (let indoorRhPct = 40; indoorRhPct <= 80; indoorRhPct += 5) {
          for (const laundryIndoors of [false, true]) {
            const byVent = Object.fromEntries(
              vents.map((ventMode) => [
                ventMode,
                evaluateClimate({ roomTempC, outdoorTempC, indoorRhPct, laundryIndoors, ventMode }),
              ]),
            ) as Record<VentMode, ReturnType<typeof evaluateClimate>>;

            // Shock ventilation is never worse than tilt, and tilt is never worse than no ventilation
            expect(byVent.shock.wallRhPct).toBeLessThanOrEqual(byVent.tilt.wallRhPct);
            expect(byVent.tilt.wallRhPct).toBeLessThanOrEqual(byVent.none.wallRhPct);

            for (const ventMode of vents) {
              const res = byVent[ventMode];
              expect(Number.isFinite(res.dewPointC)).toBe(true);
              expect(Number.isFinite(res.wallTempC)).toBe(true);
              expect(Number.isFinite(res.wallRhPct)).toBe(true);
              if (res.wallTempC > res.dewPointC) {
                expect(res.condensation).toBe(false);
              }
              if (res.condensation) {
                expect(res.wallTempC).toBeLessThanOrEqual(res.dewPointC);
              }
            }
          }
        }
      }
    }

    // SVG smoke check across representative settings
    for (const ventMode of vents) {
      const svg = renderClimateSvg({ ...INITIAL_CLIMATE_INPUT, ventMode });
      expect(svg).toContain("<svg");
      expect(svg).not.toContain("NaN");
    }
  });

  it("starts with zero goals reached and proves all 3 climate goals reachable via witnesses", () => {
    expect(evaluateClimateGoals(INITIAL_CLIMATE_INPUT).every((g) => !g.reached)).toBe(true);

    // Witness Goal 1: stop-condensation ends safely below 70 % wall RH (green zone)
    const g1Input = {
      roomTempC: 21,
      outdoorTempC: 0,
      indoorRhPct: 55,
      laundryIndoors: true,
      ventMode: "shock" as const,
    };
    expect(evaluateClimate(g1Input).moldRisk).toBe("low");
    expect(evaluateClimate(g1Input).wallRhPct).toBeLessThan(70);
    expect(evaluateClimateGoals(g1Input).find((g) => g.id === "stop-condensation")?.reached).toBe(
      true,
    );

    // Witness Goal 2: optimal-living
    expect(
      evaluateClimateGoals({
        roomTempC: 20,
        outdoorTempC: 0,
        indoorRhPct: 65,
        laundryIndoors: false,
        ventMode: "shock",
      }).find((g) => g.id === "optimal-living")?.reached,
    ).toBe(true);

    // Witness Goal 3: tilt-trap proves >= 80 % mold risk WITHOUT condensation
    const g3Input = {
      roomTempC: 16,
      outdoorTempC: 5,
      indoorRhPct: 65,
      laundryIndoors: false,
      ventMode: "tilt" as const,
    };
    expect(evaluateClimate(g3Input).condensation).toBe(false);
    expect(evaluateClimate(g3Input).wallRhPct).toBeGreaterThanOrEqual(80);
    expect(evaluateClimateGoals(g3Input).find((g) => g.id === "tilt-trap")?.reached).toBe(true);
  });
});

describe("Hauptlabor 2b · Chemical & Residue Safety Checker", () => {
  it("enforces core safety invariants: hazardous mixes and unknown residues can never pass", () => {
    // Acid + chlorine -> critical Cl2 hazard
    const cl2 = evaluateChemSafety(INITIAL_CHEM_INPUT);
    expect(cl2.gasSafe).toBe(false);
    expect(cl2.severity).toBe("critical");
    expect(cl2.actionAppropriate).toBe(false);

    // Ammonia + chlorine (both directions) -> critical chloramine hazard
    const chloramineA = evaluateChemSafety({
      surface: "ceramic-wc",
      soil: "grease",
      previousResidue: "ammonia-cleaner",
      plannedAction: "chlorine",
    });
    expect(chloramineA.gasSafe).toBe(false);
    expect(chloramineA.severity).toBe("critical");
    expect(chloramineA.issues.join(" ")).toContain("Chloramine");

    const chloramineB = evaluateChemSafety({
      surface: "ceramic-wc",
      soil: "grease",
      previousResidue: "chlorine-bleach",
      plannedAction: "ammonia-glass",
    });
    expect(chloramineB.gasSafe).toBe(false);
    expect(chloramineB.severity).toBe("critical");
    expect(chloramineB.issues.join(" ")).toContain("Chloramine");

    // Dish soap / mild degreaser after chlorine -> generic residue stop (warn), NOT toxic chloramine gas!
    const dishSoapAfterChlorine = evaluateChemSafety({
      surface: "ceramic-wc",
      soil: "grease",
      previousResidue: "chlorine-bleach",
      plannedAction: "alkaline-degreaser",
    });
    expect(dishSoapAfterChlorine.gasSafe).toBe(false);
    expect(dishSoapAfterChlorine.severity).toBe("warn");
    expect(dishSoapAfterChlorine.actionAppropriate).toBe(false);
    expect(dishSoapAfterChlorine.issues.join(" ")).not.toMatch(/Chloramin|Giftgas/i);

    // Chlorine without residue is still discouraged by UBA (never labeled "Sicherheitskonform")
    const bareChlorine = evaluateChemSafety({
      surface: "ceramic-wc",
      soil: "mold-stain",
      previousResidue: "none",
      plannedAction: "chlorine",
    });
    expect(bareChlorine.actionAppropriate).toBe(false);
    expect(bareChlorine.headline).not.toContain("Sicherheitskonform");

    // Unknown residue with ANY active cleaner must fail
    const activeCleaners: ChemAction[] = [
      "neutral",
      "citric-acid",
      "alkaline-degreaser",
      "ammonia-glass",
      "chlorine",
    ];
    for (const plannedAction of activeCleaners) {
      const ev = evaluateChemSafety({
        surface: "ceramic-wc",
        soil: "limescale",
        previousResidue: "unknown",
        plannedAction,
      });
      expect(ev.gasSafe).toBe(false);
      expect(ev.actionAppropriate).toBe(false);
    }

    // Citric acid on marble -> material damage
    const marbleAcid = evaluateChemSafety({
      surface: "marble-stone",
      soil: "limescale",
      previousResidue: "none",
      plannedAction: "citric-acid",
    });
    expect(marbleAcid.materialSafe).toBe(false);
  });

  it("renders valid SVGs across all surface/soil/residue/action combinations", () => {
    const surfaces: ChemSurface[] = ["ceramic-wc", "marble-stone", "stainless-stove", "chrome-faucet"];
    const soils: ChemSoil[] = ["limescale", "grease", "mold-stain", "daily-dust"];
    const residues: ChemResidue[] = ["none", "acid-descaler", "chlorine-bleach", "ammonia-cleaner", "unknown"];
    const actions: ChemAction[] = [
      "stop-rinse",
      "neutral",
      "citric-acid",
      "alkaline-degreaser",
      "ammonia-glass",
      "chlorine",
    ];
    for (const surface of surfaces) {
      for (const soil of soils) {
        for (const previousResidue of residues) {
          for (const plannedAction of actions) {
            const svg = renderChemSvg({ surface, soil, previousResidue, plannedAction });
            expect(svg).toContain("<svg");
            expect(svg).not.toContain("NaN");
          }
        }
      }
    }
  });

  it("starts with zero goals reached and proves all 3 chemical safety goals reachable", () => {
    expect(evaluateChemGoals(INITIAL_CHEM_INPUT).every((g) => !g.reached)).toBe(true);

    expect(
      evaluateChemGoals({
        surface: "ceramic-wc",
        soil: "limescale",
        previousResidue: "acid-descaler",
        plannedAction: "stop-rinse",
      }).find((g) => g.id === "stop-chlorine-gas")?.reached,
    ).toBe(true);

    expect(
      evaluateChemGoals({
        surface: "ceramic-wc",
        soil: "daily-dust",
        previousResidue: "unknown",
        plannedAction: "stop-rinse",
      }).find((g) => g.id === "unknown-sponge-stop")?.reached,
    ).toBe(true);

    expect(
      evaluateChemGoals({
        surface: "marble-stone",
        soil: "limescale",
        previousResidue: "none",
        plannedAction: "neutral",
      }).find((g) => g.id === "protect-marble")?.reached,
    ).toBe(true);
  });
});

describe("Hauptlabor 3 · Care Label, Dosing & Drying Checker", () => {
  it("enforces wool-approved detergent, load limits, softener rules and strict label-only drying", () => {
    const genericOnWool = evaluateLaundry({
      itemId: "wool-sweater",
      program: "wool",
      tempC: 30,
      detergent: "delicate-generic",
      softener: false,
      hardness: "medium",
      loadKg: 1.5,
      doseMl: 35,
      drying: "flat",
    });
    expect(genericOnWool.compatible).toBe(false);
    expect(genericOnWool.issues.some((m) => m.includes("Feinwaschmittel"))).toBe(true);

    const softenerOnTowels = evaluateLaundry({
      itemId: "white-towels",
      program: "normal",
      tempC: 60,
      detergent: "universal",
      softener: true,
      hardness: "hard",
      loadKg: 6,
      doseMl: 125,
      drying: "line",
    });
    expect(softenerOnTowels.compatible).toBe(false);
    expect(softenerOnTowels.issues.some((m) => m.includes("Weichspüler"))).toBe(true);

    const sportSpec = LAUNDRY_ITEMS.find((i) => i.id === "poly-sport")!;
    const sportFlat: LaundryLabInput = {
      itemId: "poly-sport",
      program: "gentle",
      tempC: 30,
      detergent: "color",
      softener: false,
      hardness: "medium",
      loadKg: 2.5,
      doseMl: targetDoseMl(sportSpec, "medium", 2.5),
      drying: "flat",
    };
    expect(evaluateLaundry(sportFlat).dryingOk).toBe(false);
    expect(
      evaluateLaundryGoals(sportFlat).find((g) => g.id === "sport-no-softener")?.reached,
    ).toBe(false);
  });

  it("ensures every allowed (item, program) pair has a valid passing load (including color-shirts + gentle)", () => {
    for (const item of LAUNDRY_ITEMS) {
      for (const program of item.allowedPrograms) {
        const cap = Math.min(PROGRAM_CAPACITY_KG[program], item.maxLoadKg);
        const ev = evaluateLaundry({
          itemId: item.id,
          program,
          tempC: item.minRecommendedTempC,
          detergent: item.allowedDetergents[0],
          softener: false,
          hardness: "medium",
          loadKg: cap,
          doseMl: targetDoseMl(item, "medium", cap),
          drying: item.allowedDrying[0],
        });
        expect(ev.loadOk, `${item.id} + ${program} at ${cap} kg`).toBe(true);
        expect(ev.compatible, `${item.id} + ${program} compatible`).toBe(true);
        expect(ev.dryingOk, `${item.id} + ${program} drying`).toBe(true);
        expect(ev.issues).toHaveLength(0);
      }
    }
  });

  it("uses current DIN EN ISO 3758:2024-04 ironing temperatures (120 / 160 / 210 °C)", () => {
    const irons = LAUNDRY_ITEMS.map((i) => i.labelSummary.iron).join(" | ");
    expect(irons).toContain("120 °C");
    expect(irons).toContain("160 °C");
    expect(irons).toContain("210 °C");
    expect(irons).not.toContain("110 °C");
    expect(irons).not.toContain("150 °C");
    expect(irons).not.toContain("200 °C");
  });

  it("produces finite readouts and valid SVGs across sampled inputs", () => {
    const programs: WashProgram[] = ["normal", "gentle", "wool"];
    const detergents: DetergentType[] = ["universal", "color", "wool-approved", "delicate-generic"];
    const hardnesses: WaterHardness[] = ["soft", "medium", "hard"];
    const dryings: DryingMode[] = ["line", "flat", "tumble-low", "tumble-normal"];

    for (const item of LAUNDRY_ITEMS) {
      for (const program of programs) {
        for (const detergent of detergents) {
          const input: LaundryLabInput = {
            itemId: item.id,
            program,
            tempC: 30,
            detergent,
            softener: false,
            hardness: hardnesses[0],
            loadKg: 1.5,
            doseMl: 45,
            drying: dryings[0],
          };
          const ev = evaluateLaundry(input);
          expect(Number.isFinite(ev.recommendedDoseMl)).toBe(true);
          const svg = renderLaundrySvg(input);
          expect(svg).toContain("<svg");
          expect(svg).not.toContain("NaN");
        }
      }
    }
  });

  it("starts with zero goals reached and proves all 3 goals reachable via witnesses", () => {
    expect(evaluateLaundryGoals(INITIAL_LAUNDRY_INPUT).every((g) => !g.reached)).toBe(true);

    const woolSpec = LAUNDRY_ITEMS.find((i) => i.id === "wool-sweater")!;
    const woolWitness: LaundryLabInput = {
      itemId: "wool-sweater",
      program: "wool",
      tempC: 30,
      detergent: "wool-approved",
      softener: false,
      hardness: "medium",
      loadKg: 1.5,
      doseMl: targetDoseMl(woolSpec, "medium", 1.5),
      drying: "flat",
    };
    expect(evaluateLaundryGoals(woolWitness).find((g) => g.id === "save-wool")?.reached).toBe(true);

    const towelSpec = LAUNDRY_ITEMS.find((i) => i.id === "white-towels")!;
    const towelWitness: LaundryLabInput = {
      itemId: "white-towels",
      program: "normal",
      tempC: 60,
      detergent: "universal",
      softener: false,
      hardness: "hard",
      loadKg: 6,
      doseMl: targetDoseMl(towelSpec, "hard", 6),
      drying: "line",
    };
    expect(evaluateLaundryGoals(towelWitness).find((g) => g.id === "hygiene-hard")?.reached).toBe(
      true,
    );

    const sportSpec = LAUNDRY_ITEMS.find((i) => i.id === "poly-sport")!;
    const sportWitness: LaundryLabInput = {
      itemId: "poly-sport",
      program: "gentle",
      tempC: 30,
      detergent: "color",
      softener: false,
      hardness: "medium",
      loadKg: 2.5,
      doseMl: targetDoseMl(sportSpec, "medium", 2.5),
      drying: "line",
    };
    expect(
      evaluateLaundryGoals(sportWitness).find((g) => g.id === "sport-no-softener")?.reached,
    ).toBe(true);
  });
});

describe("Hauptlabor 4 · 12-Case Stain & Form-Stability Triage", () => {
  it("provides all 12 realistic cases and proves every single case has a passing solution", () => {
    expect(STAIN_CASES).toHaveLength(12);
    for (const c of STAIN_CASES) {
      const ev = evaluateStain({
        caseId: c.id,
        firstStep: c.allowedFirstSteps[0],
        treatment: c.allowedTreatments[0],
        heatCheck: c.requiresProCare ? "pro-handoff" : "check-before-dry",
      });
      expect(ev.allOk, `Case ${c.id} should pass`).toBe(true);
      expect(ev.issues).toHaveLength(0);
    }

    // Coffee contrast pair (Case 3 & Case 4) share the exact same first step
    const c3 = STAIN_CASES.find((c) => c.id === "coffee-white-tablecloth")!;
    const c4 = STAIN_CASES.find((c) => c.id === "coffee-color-tablecloth")!;
    expect(c3.allowedFirstSteps).toEqual(c4.allowedFirstSteps);
  });

  it("evaluates fiberSafe, colorSafe, and stainLogicOk independently across all care-label restrictions", () => {
    expect(evaluateStain(INITIAL_STAIN_INPUT).allOk).toBe(false);

    // Case 2 (30 °C merino wool) + 60 °C hot rinse MUST fail fiberSafe even with wool detergent
    const hotWool = evaluateStain({
      caseId: "blood-wool-scarf",
      firstStep: "hot-rinse",
      treatment: "wool-approved",
      heatCheck: "check-before-dry",
    });
    expect(hotWool.fiberSafe).toBe(false);
    expect(hotWool.stainLogicOk).toBe(false);
    expect(hotWool.allOk).toBe(false);

    // Case 5 & Case 12 (dry-clean-only, bleach forbidden) + oxygen bleach MUST fail colorSafe & fiberSafe
    for (const proId of ["redwine-dryclean-blazer", "oil-dryclean-coat"]) {
      const bleachOnPro = evaluateStain({
        caseId: proId,
        firstStep: "dry-pro",
        treatment: "oxygen-bleach",
        heatCheck: "pro-handoff",
      });
      expect(bleachOnPro.colorSafe, `${proId} colorSafe`).toBe(false);
      expect(bleachOnPro.fiberSafe, `${proId} fiberSafe`).toBe(false);
      expect(bleachOnPro.allOk).toBe(false);

      // Wet-check step 3 does not match dry professional handoff
      const wrongWetCheck = evaluateStain({
        caseId: proId,
        firstStep: "dry-pro",
        treatment: "none-pro",
        heatCheck: "check-before-dry",
      });
      expect(wrongWetCheck.stainLogicOk).toBe(false);
      expect(wrongWetCheck.allOk).toBe(false);
    }

    // Bleach on colored coffee tablecloth (contrast case) fails colorSafe
    const bleachOnColor = evaluateStain({
      caseId: "coffee-color-tablecloth",
      firstStep: "cold-rinse",
      treatment: "oxygen-bleach",
      heatCheck: "check-before-dry",
    });
    expect(bleachOnColor.colorSafe).toBe(false);
    expect(bleachOnColor.allOk).toBe(false);

    // Wet rinse on dry-clean-only blazer fails fiberSafe
    const wetBlazer = evaluateStain({
      caseId: "redwine-dryclean-blazer",
      firstStep: "cold-rinse",
      treatment: "wool-approved",
      heatCheck: "pro-handoff",
    });
    expect(wetBlazer.fiberSafe).toBe(false);
    expect(wetBlazer.allOk).toBe(false);

    // Incoherent mixed choice on butter silk blouse fails
    const mixedSilk = evaluateStain({
      caseId: "butter-silk-blouse",
      firstStep: "dry-pro",
      treatment: "wool-approved",
      heatCheck: "pro-handoff",
    });
    expect(mixedSilk.stainLogicOk).toBe(false);
    expect(mixedSilk.allOk).toBe(false);
  });

  it("explains every failing combination across all 720 combinations without duplicate warnings", () => {
    const steps: StainFirstStep[] = ["cold-rinse", "hot-rinse", "surfactant-pre", "rub-hard", "dry-pro"];
    const treats: StainTreatment[] = ["oxygen-bleach", "color-mild", "wool-approved", "none-pro"];
    const heats: StainHeatCheck[] = ["check-before-dry", "pro-handoff", "tumble-hot"];
    for (const c of STAIN_CASES) {
      for (const firstStep of steps) {
        for (const treatment of treats) {
          for (const heatCheck of heats) {
            const ev = evaluateStain({ caseId: c.id, firstStep, treatment, heatCheck });
            if (!ev.allOk) {
              expect(ev.issues.length, `${c.id} ${firstStep}/${treatment}/${heatCheck}`).toBeGreaterThan(0);
            }
            expect(new Set(ev.issues).size).toBe(ev.issues.length);
            if (!c.bleachAllowed && treatment === "oxygen-bleach") {
              expect(ev.colorSafe, `${c.id} bleach ban`).toBe(false);
            }
            if ((c.proteinFiber || c.requiresProCare) && firstStep === "hot-rinse") {
              expect(ev.fiberSafe, `${c.id} hot rinse fiber`).toBe(false);
            }
            if (c.stainClass === "Eiweiß" && firstStep === "hot-rinse") {
              const hotWarnings = ev.issues.filter((i) => i.includes("Eiweiß"));
              expect(hotWarnings.length).toBe(1);
            }
          }
        }
      }
    }
  });

  it("renders valid SVGs across sampled combinations", () => {
    const steps: StainFirstStep[] = ["cold-rinse", "hot-rinse", "surfactant-pre", "rub-hard", "dry-pro"];
    const treats: StainTreatment[] = ["oxygen-bleach", "color-mild", "wool-approved", "none-pro"];
    const heats: StainHeatCheck[] = ["check-before-dry", "pro-handoff", "tumble-hot"];
    for (const c of STAIN_CASES) {
      const svg = renderStainSvg({
        caseId: c.id,
        firstStep: steps[0],
        treatment: treats[1],
        heatCheck: heats[0],
      });
      expect(svg).toContain("<svg");
      expect(svg).not.toContain("NaN");
    }
  });

  it("starts with zero goals reached and proves all 3 stain triage goals reachable", () => {
    expect(evaluateStainGoals(INITIAL_STAIN_INPUT).every((g) => !g.reached)).toBe(true);

    expect(
      evaluateStainGoals({
        caseId: "blood-white-cotton",
        firstStep: "cold-rinse",
        treatment: "oxygen-bleach",
        heatCheck: "check-before-dry",
      }).find((g) => g.id === "save-protein-cold")?.reached,
    ).toBe(true);

    expect(
      evaluateStainGoals({
        caseId: "coffee-color-tablecloth",
        firstStep: "cold-rinse",
        treatment: "color-mild",
        heatCheck: "check-before-dry",
      }).find((g) => g.id === "respect-bleach-contrast")?.reached,
    ).toBe(true);

    expect(
      evaluateStainGoals({
        caseId: "redwine-dryclean-blazer",
        firstStep: "dry-pro",
        treatment: "none-pro",
        heatCheck: "pro-handoff",
      }).find((g) => g.id === "route-dryclean-safe")?.reached,
    ).toBe(true);
  });
});

describe("Hauptlabor 5a · German Document Retention & Filing Triage", () => {
  it("provides 10 cases and proves every case has a clean passing solution", () => {
    expect(DOC_CASES).toHaveLength(10);
    for (const c of DOC_CASES) {
      for (const pair of c.allowedPairs) {
        const ev = evaluateDocs({
          caseId: c.id,
          basis: pair.basis,
          duration: pair.duration,
          filing: c.allowedFilings[0],
        });
        expect(ev.allOk, `Doc case ${c.id} pair ${pair.basis}+${pair.duration} should pass`).toBe(
          true,
        );
        expect(ev.issues).toHaveLength(0);
      }
    }
  });

  it("validates basis+duration as strict pairs (rejects BGB+6 on Case 4, accepts both pairs on Case 3)", () => {
    // Case 4 (Werkvertrag Bauwerk § 634a BGB): BGB + 6 Jahre MUST FAIL, BGB + 5 Jahre MUST PASS
    const badCase4 = evaluateDocs({
      caseId: "dach-bauwerk",
      basis: "bgb-frist",
      duration: "6-jahre",
      filing: "garantie-objekt",
    });
    expect(badCase4.allOk).toBe(false);
    expect(badCase4.pairOk).toBe(false);
    expect(badCase4.durationOk).toBe(false);
    expect(
      evaluateDocsGoals({
        caseId: "dach-bauwerk",
        basis: "bgb-frist",
        duration: "6-jahre",
        filing: "garantie-objekt",
      }).find((g) => g.id === "owner-vs-private-contrast")?.reached,
    ).toBe(false);

    const goodCase4 = evaluateDocs({
      caseId: "dach-bauwerk",
      basis: "bgb-frist",
      duration: "5-jahre",
      filing: "garantie-objekt",
    });
    expect(goodCase4.allOk).toBe(true);
    expect(
      evaluateDocsGoals({
        caseId: "dach-bauwerk",
        basis: "bgb-frist",
        duration: "5-jahre",
        filing: "garantie-objekt",
      }).find((g) => g.id === "owner-vs-private-contrast")?.reached,
    ).toBe(true);

    // Case 3 (Notebook): accepts (bgb-frist, 2-jahre) AND (vz-empfehlung, dauerhaft), rejects crossed pairs
    expect(
      evaluateDocs({
        caseId: "kassenbon-laptop",
        basis: "bgb-frist",
        duration: "2-jahre",
        filing: "garantie-objekt",
      }).allOk,
    ).toBe(true);
    expect(
      evaluateDocs({
        caseId: "kassenbon-laptop",
        basis: "vz-empfehlung",
        duration: "dauerhaft",
        filing: "garantie-objekt",
      }).allOk,
    ).toBe(true);
    expect(
      evaluateDocs({
        caseId: "kassenbon-laptop",
        basis: "bgb-frist",
        duration: "dauerhaft",
        filing: "garantie-objekt",
      }).allOk,
    ).toBe(false);
    expect(
      evaluateDocs({
        caseId: "kassenbon-laptop",
        basis: "vz-empfehlung",
        duration: "2-jahre",
        filing: "garantie-objekt",
      }).allOk,
    ).toBe(false);
  });

  it("explains every failing combination across all 1500 settings with pairwise accuracy and valid SVGs", () => {
    const bases: DocLegalBasis[] = [
      "ustg-pflicht",
      "bgb-frist",
      "vz-empfehlung",
      "lebensdokument",
      "keine-frist",
    ];
    const durations: DocDuration[] = [
      "sofort",
      "2-jahre",
      "3-jahre",
      "5-jahre",
      "6-jahre",
      "dauerhaft",
    ];
    const filings: DocFiling[] = [
      "jahresordner",
      "garantie-objekt",
      "lebensordner",
      "vorsorgemappe",
      "papierkorb",
    ];
    for (const c of DOC_CASES) {
      for (const basis of bases) {
        for (const duration of durations) {
          for (const filing of filings) {
            const ev = evaluateDocs({ caseId: c.id, basis, duration, filing });
            const expectedPair = c.allowedPairs.some(
              (p) => p.basis === basis && p.duration === duration,
            );
            expect(ev.pairOk).toBe(expectedPair);
            expect(ev.filingOk).toBe(c.allowedFilings.includes(filing));
            expect(ev.allOk).toBe(expectedPair && c.allowedFilings.includes(filing));
            if (!ev.allOk) {
              expect(ev.issues.length).toBeGreaterThan(0);
            }
            expect(new Set(ev.issues).size).toBe(ev.issues.length);
          }
        }
      }
      const svg = renderDocsSvg({
        caseId: c.id,
        basis: c.allowedPairs[0].basis,
        duration: c.allowedPairs[0].duration,
        filing: c.allowedFilings[0],
      });
      expect(svg).toContain("<svg");
      expect(svg).toContain("STIMMIG ZUGEORDNET");
      expect(svg).not.toContain("NaN");
    }
  });

  it("starts with zero goals reached and proves all 3 retention goals reachable", () => {
    expect(evaluateDocsGoals(INITIAL_DOCS_INPUT).every((g) => !g.reached)).toBe(true);

    expect(
      evaluateDocsGoals({
        caseId: "handwerker-mieter",
        basis: "ustg-pflicht",
        duration: "2-jahre",
        filing: "jahresordner",
      }).find((g) => g.id === "ustg-private-duty")?.reached,
    ).toBe(true);

    expect(
      evaluateDocsGoals({
        caseId: "handwerker-eigentuemer",
        basis: "vz-empfehlung",
        duration: "6-jahre",
        filing: "garantie-objekt",
      }).find((g) => g.id === "owner-vs-private-contrast")?.reached,
    ).toBe(true);

    expect(
      evaluateDocsGoals({
        caseId: "vorsorgevollmacht-eltern",
        basis: "lebensdokument",
        duration: "dauerhaft",
        filing: "vorsorgemappe",
      }).find((g) => g.id === "separate-vorsorgemappe")?.reached,
    ).toBe(true);
  });
});

describe("Hauptlabor 5b · Fictional Digital Resilience & SPOF Checker", () => {
  it("evaluates all 4 threat scenarios independently across all 144 combinations (incl. TOTP vs. Passkeys) and renders valid SVGs", () => {
    const backups: BackupStrategy[] = ["none", "local-usb-attached", "cloud-sync-only", "3-2-1-offline"];
    const pws: PasswordStrategy[] = ["reuse", "weak-list", "manager-unique"];
    const auths: AuthStrategy[] = ["password-only", "sms-2fa", "totp-app", "passkeys"];
    const recs: RecoveryStrategy[] = ["none", "same-device", "separate-offline"];

    for (const backup of backups) {
      for (const passwords of pws) {
        for (const auth of auths) {
          for (const recovery of recs) {
            const ev = evaluateResilience({ backup, passwords, auth, recovery });
            expect(ev.hardwareSafe).toBe(backup !== "none");
            expect(ev.ransomwareSafe).toBe(backup === "3-2-1-offline");
            expect(ev.phishingSafe).toBe(passwords === "manager-unique" && auth === "passkeys");
            expect(ev.deviceLossSafe).toBe(recovery === "separate-offline");
            if (!ev.allSafe) expect(ev.issues.length).toBeGreaterThan(0);
            expect(new Set(ev.issues).size).toBe(ev.issues.length);
            const svg = renderResilienceSvg({ backup, passwords, auth, recovery });
            expect(svg).toContain("<svg");
            expect(svg).not.toContain("NaN");
          }
        }
      }
    }

    // Explicitly verify BSI 2FA distinction: TOTP alone is NOT real-time phishing resistant
    const totpCheck = evaluateResilience({
      backup: "3-2-1-offline",
      passwords: "manager-unique",
      auth: "totp-app",
      recovery: "separate-offline",
    });
    expect(totpCheck.phishingSafe).toBe(false);
    expect(totpCheck.singlePointsOfFailure).toBe(1);
    expect(
      evaluateResilienceGoals({
        backup: "3-2-1-offline",
        passwords: "manager-unique",
        auth: "totp-app",
        recovery: "separate-offline",
      }).find((g) => g.id === "phishing-defense")?.reached,
    ).toBe(false);
  });

  it("starts with zero goals reached and proves all 3 resilience goals reachable", () => {
    expect(evaluateResilienceGoals(INITIAL_RESILIENCE_INPUT).every((g) => !g.reached)).toBe(true);

    expect(
      evaluateResilienceGoals({
        ...INITIAL_RESILIENCE_INPUT,
        backup: "3-2-1-offline",
      }).find((g) => g.id === "stop-ransomware-sync")?.reached,
    ).toBe(true);

    expect(
      evaluateResilienceGoals({
        ...INITIAL_RESILIENCE_INPUT,
        passwords: "manager-unique",
        auth: "passkeys",
      }).find((g) => g.id === "phishing-defense")?.reached,
    ).toBe(true);

    expect(
      evaluateResilienceGoals({
        backup: "3-2-1-offline",
        passwords: "manager-unique",
        auth: "passkeys",
        recovery: "separate-offline",
      }).find((g) => g.id === "no-spof-complete")?.reached,
    ).toBe(true);
  });
});

describe("Hauptlabor 6 · 4-Phase Mental Load & Absence Resilience Diagram", () => {
  it("exposes split chains and uncovered gaps across all 4 cognitive phases AND execution without inventing any stress score", () => {
    const start = evaluateMentalLoad(INITIAL_MENTALLOAD_INPUT);
    expect(start.samCognitiveCount).toBe(16);
    expect(start.splitChainsCount).toBe(2);
    expect(start.uncoveredCount).toBe(0);

    const samAway = evaluateMentalLoad({ ...INITIAL_MENTALLOAD_INPUT, absence: "sam-away" });
    expect(samAway.uncoveredCount).toBe(4);
    const svg = renderMentalLoadSvg({ ...INITIAL_MENTALLOAD_INPUT, absence: "sam-away" });
    expect(svg).toContain("<svg");
    expect(svg).toContain("✕ Lücke");
    expect(svg).not.toContain("NaN");

    // Execution absence check: Alex executes 2 chains in initial state → 2 uncovered gaps when Alex is away!
    const alexAway = evaluateMentalLoad({ ...INITIAL_MENTALLOAD_INPUT, absence: "alex-away" });
    expect(alexAway.uncoveredCount).toBe(2);

    // Regression: "shared" execution while cognitive phases stay solely on Sam MUST stay split!
    const sharedExecTrap: MentalLoadLabInput = {
      absence: "none",
      chains: {
        laundry: {
          anticipate: "sam",
          identify: "sam",
          decide: "sam",
          monitor: "sam",
          execute: "shared",
          hasChecklist: false,
        },
        appointments: {
          anticipate: "sam",
          identify: "sam",
          decide: "sam",
          monitor: "sam",
          execute: "sam",
          hasChecklist: false,
        },
        groceries: {
          anticipate: "alex",
          identify: "alex",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: false,
        },
        bills: {
          anticipate: "alex",
          identify: "alex",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: false,
        },
      },
    };
    expect(evaluateMentalLoad(sharedExecTrap).splitChainsCount).toBe(1);
    expect(
      evaluateMentalLoadGoals(sharedExecTrap).find((g) => g.id === "close-split-chains")?.reached,
    ).toBe(false);

    // Regression: Sam executes alone while planning is "shared" & no checklist → uncovered under sam-away!
    const sharedPlanSoleExecAway: MentalLoadLabInput = {
      absence: "sam-away",
      chains: {
        laundry: {
          anticipate: "shared",
          identify: "shared",
          decide: "shared",
          monitor: "shared",
          execute: "sam",
          hasChecklist: false,
        },
        appointments: {
          anticipate: "alex",
          identify: "alex",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: true,
        },
        groceries: {
          anticipate: "alex",
          identify: "alex",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: true,
        },
        bills: {
          anticipate: "sam",
          identify: "sam",
          decide: "sam",
          monitor: "sam",
          execute: "sam",
          hasChecklist: true,
        },
      },
    };
    const execGap = evaluateMentalLoad(sharedPlanSoleExecAway);
    expect(execGap.uncoveredCount).toBe(1);
    expect(execGap.diagnoses[0].affectedPhasesInAbsence).toEqual(["Ausführen"]);
    expect(
      evaluateMentalLoadGoals(sharedPlanSoleExecAway).find((g) => g.id === "resilient-handoff")
        ?.reached,
    ).toBe(false);

    // Regression: identify or decide left solely on Sam while other phases are Alex MUST be detected as split AND uncovered!
    const hiddenIdentifyDecide: MentalLoadLabInput = {
      absence: "sam-away",
      chains: {
        laundry: {
          anticipate: "alex",
          identify: "sam",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: false,
        },
        appointments: {
          anticipate: "alex",
          identify: "alex",
          decide: "sam",
          monitor: "alex",
          execute: "alex",
          hasChecklist: false,
        },
        groceries: {
          anticipate: "alex",
          identify: "alex",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: true,
        },
        bills: {
          anticipate: "sam",
          identify: "sam",
          decide: "sam",
          monitor: "sam",
          execute: "sam",
          hasChecklist: true,
        },
      },
    };
    const hiddenEv = evaluateMentalLoad(hiddenIdentifyDecide);
    expect(hiddenEv.splitChainsCount).toBe(2);
    expect(hiddenEv.uncoveredCount).toBe(2);
    expect(hiddenEv.diagnoses[0].affectedPhasesInAbsence).toEqual(["Identifizieren"]);
    expect(hiddenEv.diagnoses[1].affectedPhasesInAbsence).toEqual(["Entscheiden"]);
  });

  it("starts with zero goals reached and proves all 3 mental-load goals reachable", () => {
    expect(evaluateMentalLoadGoals(INITIAL_MENTALLOAD_INPUT).every((g) => !g.reached)).toBe(true);

    // Goal 1: expose absence gaps
    expect(
      evaluateMentalLoadGoals({
        ...INITIAL_MENTALLOAD_INPUT,
        absence: "sam-away",
      }).find((g) => g.id === "expose-absence-gap")?.reached,
    ).toBe(true);

    // Goal 2 & 3: closed 5-slot chains + checklists under active absence stress test
    const resilient: MentalLoadLabInput = {
      absence: "sam-away",
      chains: {
        laundry: {
          anticipate: "alex",
          identify: "alex",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: true,
        },
        appointments: {
          anticipate: "sam",
          identify: "sam",
          decide: "sam",
          monitor: "sam",
          execute: "sam",
          hasChecklist: true,
        },
        groceries: {
          anticipate: "alex",
          identify: "alex",
          decide: "alex",
          monitor: "alex",
          execute: "alex",
          hasChecklist: true,
        },
        bills: {
          anticipate: "sam",
          identify: "sam",
          decide: "sam",
          monitor: "sam",
          execute: "sam",
          hasChecklist: true,
        },
      },
    };
    const ev = evaluateMentalLoad(resilient);
    expect(ev.splitChainsCount).toBe(0);
    expect(ev.uncoveredCount).toBe(0);
    expect(ev.backupCoveredCount).toBe(2);
    const svg = renderMentalLoadSvg(resilient);
    expect(svg).toContain("↻ Vertretung");
    expect(svg).toContain("✓ Stabil");

    const goals = evaluateMentalLoadGoals(resilient);
    expect(goals.find((g) => g.id === "close-split-chains")?.reached).toBe(true);
    expect(goals.find((g) => g.id === "resilient-handoff")?.reached).toBe(true);
  });
});
