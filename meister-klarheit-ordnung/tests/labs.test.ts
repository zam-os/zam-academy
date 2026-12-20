import { describe, expect, it } from "vitest";
import { renderFlowSvg, renderLaundrySvg } from "../src/labs";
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

    // Witness Goal 1: low-backlog
    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, resetIntervalDays: 1 }).find(
        (g) => g.id === "low-backlog",
      )?.reached,
    ).toBe(true);

    // Witness Goal 2: skip-recovery
    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, skipDay3: true, dailyCapacity: 8 }).find(
        (g) => g.id === "skip-recovery",
      )?.reached,
    ).toBe(true);

    // Witness Goal 3: balanced-setup (T = 2, setup = 2 -> L_max = 12, Ø weekly = 49 <= 50)
    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, resetIntervalDays: 2, setupMinutes: 2 }).find(
        (g) => g.id === "balanced-setup",
      )?.reached,
    ).toBe(true);

    // Setup < 2 explicitly stated in goal text must not satisfy Goal 3
    expect(
      evaluateFlowGoals({ ...INITIAL_FLOW_INPUT, resetIntervalDays: 2, setupMinutes: 1.5 }).find(
        (g) => g.id === "balanced-setup",
      )?.reached,
    ).toBe(false);
  });
});

describe("Hauptlabor 3 · Care Label, Dosing & Drying Checker", () => {
  it("enforces wool-approved detergent, load limits, softener rules and strict label-only drying", () => {
    // Generic delicate detergent without wool approval must fail on wool sweater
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

    // Softener on white towels fails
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

    // Sports shirt label says line drying only -> flat drying must fail both label & Goal 3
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

    // Witness Goal 1: save-wool (1.5 kg = ~1/5 of 7 kg drum)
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

    // Witness Goal 2: hygiene-hard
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

    // Witness Goal 3: sport-no-softener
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
