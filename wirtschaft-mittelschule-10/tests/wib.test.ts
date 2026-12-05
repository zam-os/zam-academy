import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { createAttempt, revealAttempt, skipAttempt, submitAttempt } from "../src/exercises/attempt";
import { checkExercise, numberMatches, parseNumbers } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { goalReached, LABS, renderResult } from "../src/labs";
import type { LabKind } from "../src/model/types";
import { freshProgress, parseProgress } from "../src/storage/progress";
import {
  aktienMix,
  automationShift,
  budgetDeviation,
  changePct,
  contractSum,
  courtFee1,
  exportQuote,
  fmt,
  fmtInt,
  innovationPayoff,
  klageCost,
  locationCompare,
  mahnCost,
  money,
  productivity,
  projectSchedule,
  sectorShares,
  startupPlan,
  stockCourse,
  stockTrade,
  supplyDemandRatio,
  unitLaborCost,
  weightedScore,
} from "../src/wib";

describe("rounding and German number formatting", () => {
  it("rounds commercially and formats negative numbers with real minus", () => {
    for (const [amount, rounded] of [
      [8.575, 8.58],
      [1.005, 1.01],
      [2.675, 2.68],
      [-8.575, -8.58],
      [-1.005, -1.01],
      [0.001, 0],
      [1e-7, 0],
    ])
      expect(money(amount)).toBe(rounded);

    expect(fmt(-12.5)).toBe("−12,50");
    expect(fmt(1234.5)).toBe("1.234,50");
    expect(fmtInt(-42)).toBe("−42");
  });
});

describe("WiB 10 domain calculations", () => {
  it("recomputes every worked example of LB 1 and LB 2", () => {
    expect(budgetDeviation(200, 240)).toEqual({ deviation: 40, pct: 20 });
    expect(projectSchedule(8, 16, 4, 25, 4, 10)).toEqual({
      workHours: 28,
      bufferHours: 7,
      totalHours: 35,
      weeksNeeded: 9,
      fits: true,
      spareWeeks: 1,
    });
    expect(supplyDemandRatio(1900, 2000)).toBe(95);
    expect(supplyDemandRatio(1200, 1000)).toBe(120);
    const r = startupPlan(2000, 450, 300, 20);
    expect(r).toMatchObject({ contribution: 150, breakEvenUnits: 14, revenue: 9000, totalCost: 8000, profit: 1000, profitable: true });
    expect(startupPlan(2000, 450, 300, 10).profit).toBe(-500);
    expect(startupPlan(2000, 14, 9, 500).profit).toBe(500);
    expect(startupPlan(1500, 25, 10, 120)).toMatchObject({ contribution: 15, breakEvenUnits: 100, profit: 300 });
  });

  it("recomputes every worked example of LB 3", () => {
    expect(sectorShares(400, 2600, 7000)).toEqual({ total: 10000, primary: 4, secondary: 26, tertiary: 70 });
    expect(sectorShares(800, 5200, 4000)).toEqual({ total: 10000, primary: 8, secondary: 52, tertiary: 40 });
    const a = locationCompare([40, 30, 20, 10]);
    expect(a.ranking.map((x) => [x.name, x.score])).toEqual([
      ["Standort A (Stadt)", 4.2],
      ["Standort B (Land)", 3.6],
    ]);
    expect(a.winner).toBe("Standort A (Stadt)");
    const b = locationCompare([10, 10, 50, 30]);
    expect(b.winner).toBe("Standort B (Land)");
    expect(b.ranking[0].score).toBe(4.6);
    expect(locationCompare([40, 30, 20, 10]).valid).toBe(true);
    expect(locationCompare([40, 30, 20, 0]).valid).toBe(false);
    expect(weightedScore([5, 5, 2, 3], [40, 30, 20, 10])).toBe(4.2);
    expect(exportQuote(20, 50)).toBe(40);
    expect(innovationPayoff(60000, 30000, 10000)).toEqual({ netPerYear: 20000, years: 3 });
    expect(innovationPayoff(80000, 40000, 15000)).toEqual({ netPerYear: 25000, years: 4 });
    const t = stockTrade(40, 25, 10, 1.2);
    expect(t).toEqual({ volume: 1000, total: 1010, dividends: 48, yieldPct: 4.8 });
    const course = stockCourse(2, 10, 1.5);
    expect(course).toMatchObject({ years: 8, buyPrice: 38, sellPrice: 70, priceGain: 32, dividends: 12, totalReturnPct: 115.79 });
    expect(stockCourse(1, 2, 1.5).totalReturnPct).toBe(-5.95);
    expect(aktienMix(10, 50, 40)).toMatchObject({ sum: 100, expected: 4.6, worst: -12.7 });
    expect(aktienMix(100, 0, 0)).toMatchObject({ expected: 8, worst: -35 });
    expect(aktienMix(20, 50, 30)).toMatchObject({ expected: 5.2, worst: -16.4 });
  });

  it("recomputes every worked example of LB 4 and LB 5", () => {
    expect(courtFee1(2000)).toBe(103);
    expect(klageCost(2000)).toBe(309);
    expect(mahnCost(2000)).toBe(51.5);
    expect(courtFee1(1000)).toBe(61);
    expect(mahnCost(1000)).toBe(38);
    expect(klageCost(3000)).toBe(376.5);
    expect(contractSum(3, 12.5, 10, 4.9)).toEqual({ net: 37.5, discount: 3.75, total: 38.65 });
    expect(contractSum(4, 15, 20, 5.9)).toEqual({ net: 60, discount: 12, total: 53.9 });
    expect(productivity(120, 8)).toBe(15);
    expect(productivity(180, 8)).toBe(22.5);
    expect(changePct(15, 22.5)).toBe(50);
    expect(unitLaborCost(18, 15)).toBe(1.2);
    expect(unitLaborCost(18, 22.5)).toBe(0.8);
    expect(automationShift(40, 60, 6)).toMatchObject({ removed: 20, newSkilled: 12, filledInternally: 12, vacancies: 0, reorient: 8, skilledShare: 67.39 });
  });
});

describe("interactive SVG labs", () => {
  const witness: Record<LabKind, Record<string, number | string>> = {
    startupPlan: { price: 14, quantity: 500 },
    locationCompare: { w0: 10, w1: 10, w2: 50, w3: 30 },
    stockCourse: { buy: 2, sell: 10 },
    aktienMix: { single: 10, fund: 50, day: 40 },
    automationShift: { automation: 40, retrain: 60 },
  };

  for (const kind of Object.keys(LABS) as LabKind[])
    it(`${kind}: the goal is unmet at the start, reachable via witness, and has 1 lesson`, () => {
      const start = LABS[kind].defaults;
      expect(goalReached(kind, start)).toBe(false);
      expect(goalReached(kind, { ...start, ...witness[kind] })).toBe(true);
      for (const c of LABS[kind].controls)
        if (!c.options) {
          expect(Number(start[c.id])).toBeGreaterThanOrEqual(c.min ?? -Infinity);
          expect(Number(start[c.id])).toBeLessThanOrEqual(c.max ?? Infinity);
          const steps = (Number(start[c.id]) - (c.min ?? 0)) / (c.step ?? 1);
          expect(Math.abs(steps - Math.round(steps)), `${kind}.${c.id}`).toBeLessThan(1e-9);
        }
      expect(LESSONS.filter((l) => l.lab === kind)).toHaveLength(1);
    });

  it("rejects goal shortcuts that violate lab conditions", () => {
    const d = (kind: LabKind, extra: Record<string, number | string>) => ({ ...LABS[kind].defaults, ...extra });
    expect(goalReached("startupPlan", d("startupPlan", { price: 14, quantity: 500, fixed: 2500 }))).toBe(false);
    expect(goalReached("startupPlan", d("startupPlan", { price: 15, quantity: 500 }))).toBe(false);
    expect(goalReached("startupPlan", d("startupPlan", { price: 14, quantity: 450 }))).toBe(false);
    expect(goalReached("locationCompare", d("locationCompare", { w0: 10, w1: 10, w2: 50, w3: 20 }))).toBe(false);
    expect(goalReached("stockCourse", d("stockCourse", { buy: 2, sell: 6 }))).toBe(false);
    expect(goalReached("stockCourse", d("stockCourse", { buy: 5, sell: 3 }))).toBe(false);
    expect(goalReached("aktienMix", d("aktienMix", { single: 10, fund: 50, day: 30 }))).toBe(false);
    expect(goalReached("aktienMix", d("aktienMix", { single: 30, fund: 40, day: 30 }))).toBe(false);
    expect(goalReached("automationShift", d("automationShift", { automation: 40, retrain: 60, newJobs: 8 }))).toBe(false);
    expect(goalReached("automationShift", d("automationShift", { automation: 40, retrain: 20 }))).toBe(false);
  });

  it("renders finite readouts and valid SVGs over sampled slider grids across all 5 labs", () => {
    for (const kind of Object.keys(LABS) as LabKind[]) {
      const controls = LABS[kind].controls;
      const pointsPerSlider = controls.length <= 2 ? 9 : controls.length <= 3 ? 6 : 4;
      const domainFor = (c: (typeof controls)[number]): Array<number | string> => {
        if (c.options) return c.options.map((o) => o[0]);
        const min = c.min ?? 0;
        const max = c.max ?? 100;
        const step = c.step ?? 1;
        const vals: number[] = [];
        for (let idx = 0; idx < pointsPerSlider; idx++) {
          const raw = min + ((max - min) * idx) / Math.max(1, pointsPerSlider - 1);
          const snapped = Math.min(max, Math.max(min, min + Math.round((raw - min) / step) * step));
          vals.push(Number(snapped.toFixed(4)));
        }
        return [...new Set(vals)];
      };

      const domains = controls.map(domainFor);
      let combinations: Record<string, number | string>[] = [{}];
      for (let i = 0; i < controls.length; i++) {
        const ctrl = controls[i];
        const next: Record<string, number | string>[] = [];
        for (const base of combinations)
          for (const val of domains[i]) {
            next.push({ ...base, [ctrl.id]: val });
            if (next.length >= 250 && controls.length >= 5) break;
          }
        combinations = next;
      }

      for (const values of combinations) {
        const html = renderResult(kind, values);
        expect(html, `${kind}:${JSON.stringify(values)}`).toContain("<svg");
        expect(html, `${kind}:${JSON.stringify(values)}`).not.toMatch(/\bNaN\b|\bundefined\b|\bInfinity\b/);
      }
    }
  });
});

describe("answer checking and generated exercises", () => {
  const INT_UNITS = new Set(["Stück", "Min.", "Tage", "Wochen", "Personen", "Eimer", "Werktage", "Jahre", "Gründungen", "Arbeitsplätze"]);

  it("accepts German and English decimals with units and rejects off-by-one-hundredth answers", () => {
    for (const value of ["1.234,50 €", "1,234.50", "1234.50", "1 234,50", "1.234,50 Euro"])
      expect(numberMatches(value, 1234.5)).toBe(true);
    expect(numberMatches("35.000", 35000)).toBe(true);
    expect(numberMatches("35.000", 35)).toBe(false);
    expect(numberMatches("−25,00 €", -25)).toBe(true);
    expect(numberMatches("45 Min.", 45)).toBe(true);
    expect(numberMatches("22,5 Stück/Std.", 22.5)).toBe(true);
    expect(numberMatches("28 Mio. €", 28)).toBe(true);
    expect(numberMatches("1234,51", 1234.5)).toBe(false);
    for (const invalid of ["", "1,2,3", "1.2.3", "NaN", "Infinity", "<script>", "12abc"])
      expect(parseNumbers(invalid)).toEqual([]);
  });

  it("creates valid, solvable tasks across all 19 PracticeKinds (80 seeds × 2 levels) with differing levels", () => {
    const kinds = [...new Set(LESSONS.flatMap((l) => (l.practice ? [l.practice] : [])))];
    expect(kinds).toHaveLength(19);
    for (const kind of kinds) {
      let differing = 0;
      for (let seed = 1; seed <= 80; seed++) {
        if (makeExercise(kind, createRng(seed), 1).prompt !== makeExercise(kind, createRng(seed), 2).prompt)
          differing++;
        for (const level of [1, 2] as const) {
          const task = makeExercise(kind, createRng(seed), level);
          const where = `${kind}/${level}/${seed}`;
          expect(task.fields.length, where).toBeGreaterThan(0);

          const commaValues = task.fields.map((f) =>
            INT_UNITS.has(f.unit) ? String(f.answer) : f.answer.toFixed(2).replace(".", ","),
          );
          const dotValues = task.fields.map((f) =>
            INT_UNITS.has(f.unit) ? String(f.answer) : f.answer.toFixed(2),
          );
          expect(checkExercise(task, commaValues), where).toBe(true);
          expect(checkExercise(task, dotValues), where).toBe(true);

          for (const f of task.fields) {
            expect(Number.isFinite(f.answer), where).toBe(true);
            if (INT_UNITS.has(f.unit)) expect(Number.isInteger(f.answer), where).toBe(true);
          }
          expect(
            checkExercise(task, [String(task.fields[0].answer + 1), ...commaValues.slice(1)]),
            where,
          ).toBe(false);
          expect(task.prompt, where).not.toMatch(/NaN|undefined|Infinity/);
          expect(task.hint, where).not.toMatch(/NaN|undefined|Infinity/);
          expect(task.solution, where).not.toMatch(/NaN|undefined|Infinity/);
          expect(task.prompt, where).not.toMatch(/(^|[\s(„"])-\d/);
          expect(task.prompt, where).not.toMatch(/\d\.\d{1,2}(?!\d)/);
          if (kind === "contractSum" && level === 2) {
            // Ein Gleichstand würde ein „günstigeres Angebot“ behaupten, das es nicht gibt.
            expect(task.fields[0].answer, where).not.toBe(task.fields[1].answer);
            expect(task.fields[2].answer, where).toBeGreaterThan(0);
          }
          if (kind === "stockRisk" && level === 2) {
            // Niveau 2 muss das schlechte Jahr aus den Modellwerten bilden, nicht abschreiben.
            expect(task.prompt, where).not.toContain(task.fields[0].answer.toFixed(2).replace(".", ","));
          }
        }
      }
      expect(differing, kind).toBe(80);
    }
  });

  it("never counts a shown answer, a repeated submit, or a reloaded solved task twice", () => {
    const p = freshProgress(),
      lesson = LESSONS.find((l) => l.id === "wi-boerse-aktie");
    if (!lesson) throw new Error("Anker der Rechenlektion fehlt");
    const a = createAttempt(p, lesson, 1);
    revealAttempt(p, a);
    expect(submitAttempt(p, a, a.task.fields.map((f) => String(f.answer)))).toBe(false);
    expect(p.solved[a.key] ?? 0).toBe(0);
    const recovered = parseProgress(JSON.stringify(p));
    expect(recovered.serial[a.key]).toBe(1);
    const next = createAttempt(recovered, lesson, 1);
    expect(next.task).not.toEqual(a.task);
    expect(submitAttempt(recovered, next, next.task.fields.map((f) => String(f.answer)))).toBe(true);
    expect(submitAttempt(recovered, next, next.task.fields.map((f) => String(f.answer)))).toBe(false);
    expect(recovered.solved[next.key]).toBe(1);
    skipAttempt(recovered, next);
    expect(recovered.serial[next.key]).toBe(2);
  });
});
