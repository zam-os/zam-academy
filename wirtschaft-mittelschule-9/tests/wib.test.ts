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
  accountYearCost,
  apprenticeWeek,
  automationShift,
  budgetDeviation,
  careerProfileMatch,
  changePct,
  commuteHours,
  compoundInterest,
  dayInterest,
  fmt,
  fmtInt,
  giroMonth,
  interestMargin,
  investmentMix,
  loanPlan,
  minijobLimit,
  MINIMUM_WAGE,
  money,
  paintJob,
  pensionBalance,
  personnelPlan,
  productTest,
  projectSchedule,
  purchasingPower,
  qualitySample,
  sectorShares,
  supplyDemandRatio,
  toolCompare,
  unemploymentBenefit,
  unemploymentRate,
  vacationDays,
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

describe("WiB 9 domain calculations", () => {
  it("recomputes every worked example of LB 1 to LB 3", () => {
    expect(paintJob(4, 3.5, 2.5, 4, 2, 8, 5, 34.9)).toEqual({ wallArea: 33.5, litres: 8.38, buckets: 2, cost: 69.8 });
    expect(projectSchedule(6, 14, 4, 25, 4, 9)).toEqual({
      workHours: 24,
      bufferHours: 6,
      totalHours: 30,
      weeksNeeded: 8,
      fits: true,
      spareWeeks: 1,
    });
    const test = productTest([40, 20, 20, 20]);
    expect(test.ranking.map((r) => [r.name, r.score])).toEqual([
      ["Kopfhörer C", 4],
      ["Kopfhörer A", 3.8],
      ["Kopfhörer B", 3.6],
    ]);
    expect(test.winner).toBe("Kopfhörer C");
    expect(productTest([40, 20, 20, 10]).valid).toBe(false);

    expect(sectorShares(300, 1500, 4200)).toEqual({ total: 6000, primary: 5, secondary: 25, tertiary: 70 });
    expect(automationShift(40, 60, 6)).toMatchObject({ removed: 20, newSkilled: 12, filledInternally: 12, vacancies: 0, reorient: 8 });
    expect(commuteHours(45, 5)).toBe(7.5);
    expect(MINIMUM_WAGE).toBe(13.9);
    expect(minijobLimit(MINIMUM_WAGE)).toBe(603);
    expect(Math.floor(603 / MINIMUM_WAGE)).toBe(43);
    expect(money(43 * MINIMUM_WAGE)).toBe(597.7);
    expect(unemploymentRate(1200, 28800)).toBe(4);
    expect(unemploymentRate(1800, 28200)).toBe(6);

    const ayse = careerProfileMatch(5, 2, 5, 5);
    expect(ayse[0]).toMatchObject({ name: "Elektroniker/in für Energie- und Gebäudetechnik", distance: 2, fitPct: 90 });
    expect(ayse.find((m) => m.name.startsWith("Medizinische"))).toMatchObject({ distance: 10, fitPct: 50 });
    expect(weightedScore([3, 4, 5, 3], [40, 30, 20, 10])).toBe(3.7);
    expect(weightedScore([5, 4, 3, 4], [40, 30, 20, 10])).toBe(4.2);
    expect(supplyDemandRatio(1900, 2000)).toBe(95);
    expect(supplyDemandRatio(40, 80)).toBe(50);
    expect(supplyDemandRatio(60, 30)).toBe(200);
  });

  it("recomputes every worked example of LB 4", () => {
    expect(budgetDeviation(12000, 13080)).toEqual({ deviation: 1080, pct: 9 });
    expect(personnelPlan(2880, 160, 10, 17, 0, 2800, 21)).toMatchObject({ productive: 144, need: 20, gap: 3, costPerPerson: 3388, covered: false });
    expect(personnelPlan(2880, 160, 10, 17, 3, 2800, 21)).toMatchObject({ cost: 67760, covered: true });
    expect(money((40 * (58 - 24) * 2500) / 1000)).toBe(3400);
    expect(money(3400 * 0.3)).toBe(1020);
    expect(interestMargin(10_000_000, 1.5, 8_000_000, 6)).toEqual({ paid: 150000, received: 480000, margin: 330000 });
    expect(giroMonth(120, 980, 300, 50, 25, 690)).toMatchObject({ end: 35, overdrawn: false });
    expect(giroMonth(120, 980, 300, 50, 25, 790)).toMatchObject({ end: -65, dispoInterest: 0.65, overdrawn: true });
    expect(compoundInterest(2000, 2.5, 3).balances).toEqual([2050, 2101.25, 2153.78]);
    expect(money(2000 * 0.75)).toBe(1500);
    expect(investmentMix(20, 60, 20)).toMatchObject({ sum: 100, worst: -3.2 });
    expect(loanPlan(3000, 36, 4.9)).toEqual({ payment: 89.78, total: 3232.08, interest: 232.08 });
    expect(loanPlan(3000, 36, 12.9)).toMatchObject({ payment: 100.94, interest: 633.84 });
    expect(loanPlan(3000, 12, 12.9)).toMatchObject({ payment: 267.81, interest: 213.72 });
    expect(dayInterest(500, 12, 30)).toBe(5);
    expect(unemploymentBenefit(1500, true)).toBe(1005);
    expect(unemploymentBenefit(1500, false)).toBe(900);
    expect(pensionBalance(30, 24, 1200, 3400, 25)).toMatchObject({ pensions: 28800, fromContributions: 21600, wageSum: 102000, rate: 21.18 });
    expect(pensionBalance(32, 24, 1200, 3400, 25).rate).toBe(19.85);
    expect(changePct(4000, 4080)).toBe(2);
    expect(changePct(4080, 4039.2)).toBe(-1);
    expect(changePct(120, 123.6)).toBe(3);
    expect(purchasingPower(1000, 0.5, 3, 5)).toMatchObject({ nominal: 1025.25, real: 884.39 });
  });

  it("recomputes every worked example of LB 5 and LB 6", () => {
    expect(12 * 950 + 12 * 1030 + 12 * 1110).toBe(37080);
    const lena = apprenticeWeek(16, 5, 8, 4, true);
    expect(lena).toMatchObject({ pause: 60, endHour: 14, shift: 9, weekly: 40, days: 5, allowed: true });
    const early = apprenticeWeek(16, 4, 8, 4, true);
    expect(early.allowed).toBe(false);
    expect(early.violations.join(" ")).toContain("§ 14");
    expect(apprenticeWeek(17, 4, 8, 4, true).allowed).toBe(true);
    const long = apprenticeWeek(16, 6, 8.5, 5, false);
    expect(long.checks.daily).toBe(false);
    expect(long.violations.join(" ")).toContain("8,5 Std. nur als Ausgleich");
    expect(apprenticeWeek(16, 6, 8, 5, true).checks.days).toBe(false);
    expect(vacationDays(15)).toBe(30);
    expect(vacationDays(16)).toBe(27);
    expect(vacationDays(17)).toBe(25);
    expect(accountYearCost(4.9, 0.2, 30, 12)).toBe(142.8);

    expect(toolCompare(40, 10, 40, 2, 45, 0.6, 30)).toMatchObject({
      rollerHours: 4,
      sprayHours: 3,
      rollerCost: 24,
      sprayCost: 76.2,
      hoursSaved: 1,
      extraCost: 52.2,
    });
    expect(toolCompare(80, 10, 40, 2, 45, 0.6, 30)).toMatchObject({ rollerHours: 8, sprayHours: 4, hoursSaved: 4, extraCost: 59.4 });
    expect(Math.ceil(299 / 45)).toBe(7);
    expect(qualitySample(496, 6)).toMatchObject({ defects: 8, defectPct: 40 });
    expect(qualitySample(500, 3)).toMatchObject({ defects: 1, defectPct: 5 });
  });
});

describe("interactive SVG labs", () => {
  const witness: Record<LabKind, Record<string, number | string>> = {
    productTest: { w0: 10, w1: 40, w2: 10, w3: 40 },
    automationShift: { automation: 40, retrain: 60 },
    profileMatch: { tech: 6, social: 3, care: 5, logic: 5 },
    personnelPlan: { hires: 3 },
    giroMonth: { saving: 75, card: 650 },
    investmentMix: { day: 20, fixed: 60, stock: 20 },
    loanCompare: { months: 36, rate: "49" },
    pensionBalance: { contributors: 32 },
    purchasingPower: { interest: 3 },
    apprenticeWeek: { start: 5, daily: 8, days: 4 },
    toolCompare: { area: 80 },
    qualityControl: { setpoint: 500, spread: 3 },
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
    expect(goalReached("productTest", d("productTest", { w0: 10, w1: 40, w2: 10, w3: 30 }))).toBe(false); // Summe 90 %
    expect(goalReached("automationShift", d("automationShift", { automation: 40, retrain: 60, newJobs: 8 }))).toBe(false);
    expect(goalReached("automationShift", d("automationShift", { automation: 40, retrain: 20 }))).toBe(false);
    expect(goalReached("profileMatch", d("profileMatch", { tech: 6, social: 3, care: 3, logic: 3 }))).toBe(false);
    expect(goalReached("personnelPlan", d("personnelPlan", { hires: 3, gross: 2500 }))).toBe(false);
    expect(goalReached("personnelPlan", d("personnelPlan", { hires: 2 }))).toBe(false);
    expect(goalReached("giroMonth", d("giroMonth", { saving: 75, card: 650, income: 1100 }))).toBe(false);
    expect(goalReached("giroMonth", d("giroMonth", { saving: 75 }))).toBe(false); // Konto im Minus
    expect(goalReached("investmentMix", d("investmentMix", { day: 10, fixed: 70, stock: 20 }))).toBe(false);
    expect(goalReached("investmentMix", d("investmentMix", { day: 20, fixed: 40, stock: 40 }))).toBe(false);
    expect(goalReached("loanCompare", d("loanCompare", { months: 36, rate: "49", amount: 2000 }))).toBe(false);
    expect(goalReached("loanCompare", d("loanCompare", { months: 36, rate: "129" }))).toBe(false);
    expect(goalReached("pensionBalance", d("pensionBalance", { contributors: 32, federal: 30 }))).toBe(false);
    expect(goalReached("purchasingPower", d("purchasingPower", { interest: 3, inflation: 2 }))).toBe(false);
    expect(goalReached("apprenticeWeek", d("apprenticeWeek", { start: 5, daily: 8.5, days: 4 }))).toBe(false); // 42 Std.
    expect(goalReached("apprenticeWeek", d("apprenticeWeek", { start: 5, daily: 8, days: 4, age: 17 }))).toBe(false);
    expect(goalReached("toolCompare", d("toolCompare", { area: 80, rent: 20 }))).toBe(false);
    expect(goalReached("qualityControl", d("qualityControl", { setpoint: 500 }))).toBe(false); // 35 % Ausschuss
  });

  it("renders finite readouts and valid SVGs over sampled slider grids across all 12 labs", () => {
    for (const kind of Object.keys(LABS) as LabKind[]) {
      const controls = LABS[kind].controls;
      const pointsPerSlider = controls.length <= 2 ? 9 : controls.length <= 3 ? 6 : controls.length <= 4 ? 4 : 3;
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

      if (controls.length >= 5) {
        const rng = createRng(99);
        for (let s = 0; s < 400; s++) {
          const sample: Record<string, number | string> = {};
          for (let i = 0; i < controls.length; i++) {
            const vals = domains[i];
            sample[controls[i].id] = vals[rng.int(0, vals.length - 1)];
          }
          combinations.push(sample);
        }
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
  const INT_UNITS = new Set(["Stück", "Min.", "Tage", "Wochen", "dB(A)", "Personen", "Eimer", "Werktage"]);

  it("accepts German and English decimals with units and rejects off-by-one-hundredth answers", () => {
    for (const value of ["1.234,50 €", "1,234.50", "1234.50", "1 234,50", "1.234,50 Euro"])
      expect(numberMatches(value, 1234.5)).toBe(true);
    expect(numberMatches("35.000", 35000)).toBe(true);
    expect(numberMatches("35.000", 35)).toBe(false);
    expect(numberMatches("−25,00 €", -25)).toBe(true);
    expect(numberMatches("45 Min.", 45)).toBe(true);
    expect(numberMatches("2,50 €/kg", 2.5)).toBe(true);
    expect(numberMatches("12,50 €/Std.", 12.5)).toBe(true);
    expect(numberMatches("1234,51", 1234.5)).toBe(false);
    for (const invalid of ["", "1,2,3", "1.2.3", "NaN", "Infinity", "<script>", "12abc"])
      expect(parseNumbers(invalid)).toEqual([]);
  });

  it("creates valid, solvable tasks across all 25 PracticeKinds (80 seeds × 2 levels) with differing levels", () => {
    const kinds = [...new Set(LESSONS.flatMap((l) => (l.practice ? [l.practice] : [])))];
    expect(kinds).toHaveLength(25);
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
          if (kind === "creditCost" && level === 2) expect(task.fields).toHaveLength(3);
          if (kind === "productTest" && level === 2) expect(task.fields[0].unit).toBe("%");
        }
      }
      expect(differing, kind).toBe(80);
    }
  });

  it("prints solution paths that reproduce the accepted answer", () => {
    const de = (t: string): number => Number(t.replace(/\./g, "").replace(",", ".").replace("−", "-"));
    const sumOf = (terms: string): number =>
      terms.split(" + ").reduce((acc, term) => {
        const [p, w] = term.split(" · ");
        return acc + Number(p) * de(w);
      }, 0);
    for (let seed = 1; seed <= 200; seed++) {
      for (const level of [1, 2] as const) {
        const where = `${level}/${seed}`;
        // Warentest und Berufsentscheidung: die gedruckten Faktoren ergeben die akzeptierten Punkte.
        for (const kind of ["productTest", "careerDecision"] as const) {
          const task = makeExercise(kind, createRng(seed), level);
          const sums = [...task.solution.matchAll(/((?:\d · [\d,]+ \+ ){3}\d · [\d,]+) = ([\d,]+) Punkte/g)];
          expect(sums.length, `${kind} ${where}`).toBeGreaterThan(0);
          for (const m of sums) expect(sumOf(m[1]), `${kind} ${where}`).toBeCloseTo(de(m[2]), 6);
          const scores = sums.map((m) => de(m[2]));
          for (const f of task.fields.filter((x) => x.label.startsWith("Gesamtpunkte") || x.label.startsWith("Nutzwert")))
            expect(scores, `${kind} ${where}`).toContain(f.answer);
        }
        // Kredit: Rate · Anzahl − Betrag ist genau die akzeptierte Kostenzahl.
        const credit = makeExercise("creditCost", createRng(seed), level);
        const costs = [...credit.solution.matchAll(/([\d.,]+) € · (\d+) − ([\d.]+) € = ([\d.,]+) €/g)];
        if (level === 2) {
          expect(costs, where).toHaveLength(2);
          for (const m of costs)
            expect(money(de(m[1]) * Number(m[2]) - de(m[3])), where).toBeCloseTo(de(m[4]), 2);
        }
      }
    }
  });

  it("never counts a shown answer, a repeated submit, or a reloaded solved task twice", () => {
    const p = freshProgress(),
      lesson = LESSONS.find((l) => l.id === "wi-kredite");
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
