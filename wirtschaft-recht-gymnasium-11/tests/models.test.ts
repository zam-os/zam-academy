import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkExercise } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { clampState, goalsReached, initialState } from "../src/labs/engine";
import { dominantA, isNash, isPareto, lemons, portfolio } from "../src/labs/games";
import { demand, equilibrium, supply, triangle } from "../src/labs/markets";
import { apparentGrowth, averageRate, circularFlow, externality, gdp, goodType, growthPath, incomeTax, KREISLAUF, marginalRate } from "../src/labs/order";
import { goalsOf, LABS } from "../src/labs/registry";
import { exchange, ricardo, tariff } from "../src/labs/trade";

describe("interactive models", () => {
  for (const lab of Object.values(LABS)) {
    it(`${lab.kind}: starts with open goals and all have reachable witnesses`, () => {
      expect(goalsReached(lab, initialState(lab))).toEqual([]);
      expect(
        [
          ...new Set(
            LESSONS.filter((lesson) => lesson.lab === lab.kind)
              .flatMap(goalsOf)
              .map((goal) => goal.id),
          ),
        ].sort(),
      ).toEqual(lab.goals.map((goal) => goal.id).sort());
      for (const goal of lab.goals) {
        expect(lab.witness[goal.id]).toBeDefined();
        const raw = { ...initialState(lab), ...lab.witness[goal.id] };
        expect(clampState(lab, raw)).toEqual(raw);
        expect(goalsReached(lab, raw)).toContain(goal.id);
      }
    });

    it(`${lab.kind}: renders the control ranges with finite output`, () => {
      const axes = [
        ...lab.sliders.map(({ key, min, max, value }) => ({
          key,
          values: [...new Set([min, value, max])],
        })),
        ...lab.selects.map(({ key, options }) => ({ key, values: options.map(({ value }) => value) })),
      ];
      const samples = axes.reduce<Array<Record<string, number>>>(
        (states, { key, values }) =>
          states.flatMap((state) => values.map((value) => ({ ...state, [key]: value }))),
        [{}],
      );
      for (const sample of samples) {
        const view = lab.view(clampState(lab, sample));
        expect(view.figure + view.note + JSON.stringify(view.readouts)).not.toMatch(
          /NaN|Infinity|undefined/,
        );
      }
    });
  }

  it("finds the market equilibrium at 22 € and 52 units", () => {
    expect(equilibrium(0, 0)).toEqual({ p: 22, q: 52 });
    expect(demand(22, 0)).toBe(supply(22, 0));
    expect(equilibrium(1, 0)).toEqual({ p: 24, q: 58 });
    expect(equilibrium(0, 2)).toEqual({ p: 24, q: 44 });
  });

  it("internalises the external cost with a tax of 10 € and sorts goods by rivalry and excludability", () => {
    expect(externality(0)).toMatchObject({ p: 35, q: 50, damage: 500 });
    expect(externality(10)).toMatchObject({ p: 40, q: 40, revenue: 400 });
    expect(externality(14).q).toBeLessThan(40);
    expect(goodType({ rival: 1, exclude: 1 }).name).toBe("Öffentliches Gut");
    expect(goodType({ rival: 0, exclude: 1 }).name).toBe("Allmendegut");
    expect(goodType({ rival: 1, exclude: 0 }).name).toBe("Klubgut");
  });

  it("computes the model tariff with marginal rates above average rates", () => {
    expect(incomeTax(12000)).toBe(0);
    expect(incomeTax(40000)).toBeCloseTo(5700);
    expect(incomeTax(80000)).toBeCloseTo(20100);
    expect(averageRate(40000)).toBeCloseTo(14.25);
    expect(marginalRate(30000)).toBe(30);
    expect(marginalRate(59999)).toBe(30);
    expect(marginalRate(60000)).toBe(42);
    for (let y = 14000; y <= 100000; y += 2000) expect(averageRate(y)).toBeLessThan(marginalRate(y));
  });

  it("keeps the circular flow identity S = I + (G − T) + (X − M) in both economies", () => {
    for (const offen of [0, 1])
      for (const g of [40, 90, 140])
        for (const t of [40, 90, 140])
          for (const x of [0, 60, 120]) {
            const s = { offen, c: 200, i: 40, g, t, x, m: 60 };
            const f = circularFlow(s);
            expect(f.saving).toBe(s.i + (g - t) + (offen ? x - 60 : 0));
            expect(f.y).toBe(f.saving + s.c + t);
          }
  });

  it("states in every circular-flow note only what the numbers show", () => {
    let checked = 0;
    const seen = new Set<string>();
    for (const offen of [0, 1])
      for (const c of [150, 300])
        for (const i of [20, 60, 100])
          for (const g of [40, 90, 140])
            for (const t of [40, 90, 140])
              for (const x of [0, 60, 120])
                for (const m of [0, 60, 120]) {
                  const s = { offen, c, i, g, t, x, m };
                  const f = circularFlow(s);
                  const note = KREISLAUF.view(s).note ?? "";
                  const deficit = g - t;
                  if (note.includes("größer als Investitionen und Staatsdefizit")) expect(f.saving).toBeGreaterThan(i + deficit);
                  if (note.includes("kleiner als Investitionen und Staatsdefizit")) expect(f.saving).toBeLessThan(i + deficit);
                  if (note.includes("um das Defizit größer als die Investitionen")) expect(f.saving - i).toBe(deficit);
                  if (note.includes("um den Überschuss kleiner als die Investitionen")) expect(i - f.saving).toBe(-deficit);
                  if (note.includes("S = I")) expect(f.saving).toBe(i);
                  expect(note).not.toMatch(/weniger übrig/);
                  seen.add(note);
                  checked++;
                }
    expect(checked).toBe(2 * 2 * 3 ** 5);
    expect(seen.size).toBe(6);
  });

  it("lets saving above the depreciation rate grow output and below it shrink", () => {
    expect(growthPath(10)[10]).toBeCloseTo(100);
    expect(growthPath(14)[10]).toBeCloseTo(100 * 1.02 ** 10);
    expect(growthPath(6)[10]).toBeLessThan(90);
  });

  it("separates nominal and real growth", () => {
    expect(gdp(4, 1).nominalGrowth).toBeCloseTo(5.04);
    expect(gdp(4, 1).realGrowth).toBe(1);
    expect(gdp(0, 3).nominalGrowth).toBeCloseTo(3);
    expect(apparentGrowth(0)).toBeCloseTo(8 / 96);
    expect(apparentGrowth(95)).toBeCloseTo(8);
  });

  it("models comparative advantage, a tariff and exchange rates", () => {
    expect(ricardo({ brot: 4, stoff: 12 })).toMatchObject({ absolute: "eines bei beiden", gain: 1, stoffBySued: false });
    expect(ricardo({ brot: 3, stoff: 6 }).gain).toBe(0);
    expect(ricardo({ brot: 3, stoff: 3 }).absolute).toBe("je eines");
    expect(tariff(0)).toMatchObject({ price: 15, demand: 70, supply: 10, imports: 60, revenue: 0 });
    expect(tariff(8)).toMatchObject({ price: 23, imports: 28, revenue: 224 });
    expect(tariff(15).imports).toBe(0);
    expect(exchange(1.2).jeans).toBeCloseTo(50);
    expect(exchange(1.1).machine).toBeCloseTo(55000);
  });

  it("finds equilibria and dominant strategies in the three games", () => {
    expect([0, 1].flatMap((a) => [0, 1].map((b) => isNash(0, a, b)))).toEqual([false, false, false, true]);
    expect(dominantA(0)).toBe(1);
    expect(isPareto(0, 1, 1)).toBe(false);
    expect(isPareto(0, 0, 0)).toBe(true);
    expect([0, 1].flatMap((a) => [0, 1].map((b) => isNash(1, a, b)))).toEqual([true, false, false, true]);
    expect(dominantA(1)).toBeNull();
    expect([0, 1].flatMap((a) => [0, 1].map((b) => isNash(2, a, b)))).toEqual([false, true, true, false]);
    expect(dominantA(2)).toBeNull();
  });

  it("lets good cars leave a market without information, diversifies risk and keeps the triangle trade-off", () => {
    expect(lemons({ q: 60, gutachten: 0 })).toMatchObject({ goodSold: false, price: 4000 });
    expect(lemons({ q: 70, gutachten: 0 }).goodSold).toBe(true);
    expect(lemons({ q: 10, gutachten: 1 }).goodSold).toBe(true);
    expect(portfolio(50, 3).risk).toBeCloseTo(12);
    expect(portfolio(10, 1).risk).toBeLessThan(6);
    expect(portfolio(10, 1).ret).toBeCloseTo(3.4);
    const safe = triangle({ tagesgeld: 1000, festgeld: 0, aktien: 0 });
    const risky = triangle({ tagesgeld: 0, festgeld: 0, aktien: 1000 });
    expect(safe.sicherheit).toBeGreaterThan(risky.sicherheit);
    expect(risky.rendite).toBeGreaterThan(safe.rendite);
  });
});

describe("generated exercises", () => {
  it("kreislauf, zoll, ricardo and spiel: plausible values on every seed", () => {
    for (let seed = 1; seed <= 300; seed++) {
      const closed = makeExercise("kreislauf", createRng(seed), 1);
      const open = makeExercise("kreislauf", createRng(seed), 2);
      expect(closed.fields[1].answer).toBeGreaterThan(0);
      expect(open.fields[1].answer).toBeGreaterThan(0);
      const tariffTask = makeExercise("zoll", createRng(seed), 2);
      expect(tariffTask.fields[0].answer).toBeGreaterThan(0);
      const r1 = makeExercise("ricardo", createRng(seed), 1);
      expect(r1.fields[0].answer).not.toBe(r1.fields[1].answer);
      const r2 = makeExercise("ricardo", createRng(seed), 2);
      expect(r2.fields.every((f) => f.answer > 0)).toBe(true);
      const game = makeExercise("spiel", createRng(seed), 2);
      expect(game.fields[0].answer).toBeLessThan(0);
      expect(game.fields[1].answer).toBeGreaterThan(0);
    }
  });

  it("steuer and rendite: the verdicts follow the computed numbers", () => {
    for (let seed = 1; seed <= 300; seed++) {
      const tax = makeExercise("steuer", createRng(seed), 2);
      expect(tax.fields[0].answer + tax.fields[1].answer).toBeGreaterThan(0);
      expect(tax.solution).toContain("Die Aussage ist falsch");
      const bond = makeExercise("rendite", createRng(seed), 2);
      const quote = Number(bond.prompt.match(/Kurs von (\d+) %/)![1]);
      const coupon = Number(bond.prompt.match(/zahlt ([\d,]+) % Zinsen/)![1].replace(",", "."));
      if (quote > 100) expect(bond.fields[1].answer).toBeLessThan(coupon);
      if (quote < 100) expect(bond.fields[1].answer).toBeGreaterThan(coupon);
    }
  });

  for (const lesson of LESSONS) {
    const kind = lesson.practice;
    if (!kind) continue;
    it(`${kind}: 80 seeds per level accept correctly rounded answers in both formats`, () => {
      const prompts = new Set<string>();
      for (let seed = 1; seed <= 80; seed++) {
        const tasks = ([1, 2] as const).map((level) => makeExercise(kind, createRng(seed), level));
        expect(tasks[0].prompt).not.toBe(tasks[1].prompt);
        for (const task of tasks) {
          expect(task.hint).not.toBe("");
          expect(task.prompt + task.hint + task.solution).not.toMatch(
            /\d\s*-\s*\d|NaN|Infinity|undefined/,
          );
          expect(task.fields.length).toBeGreaterThanOrEqual(2);
          expect(task.fields.every((field) => Number.isFinite(field.answer))).toBe(true);
          expect(
            checkExercise(
              task,
              task.fields.map((field) => field.answer.toFixed(2)),
            ),
          ).toBe(true);
          expect(
            checkExercise(
              task,
              task.fields.map((field) => field.answer.toFixed(2).replace(".", ",")),
            ),
          ).toBe(true);
          expect(
            checkExercise(
              task,
              task.fields.map((field) => (field.answer + 1).toFixed(2)),
            ),
          ).toBe(false);
          prompts.add(task.prompt + JSON.stringify(task.table ?? null));
        }
      }
      expect(prompts.size).toBeGreaterThan(80);
    });
  }
});
