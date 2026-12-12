import { expect, it } from "vitest";
import { checkExercise, numberMatches } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { fmt, money } from "../src/format";
import { LABS } from "../src/labs";
import { clampState, goalsReached, initialState } from "../src/labs/engine";
import { euroMarket, stance, tariffState, tradeGame } from "../src/labs/models";
import {
  basketInflation,
  currentAccount,
  dailyRate,
  defaultInterest,
  euroPrice,
  rateOfChange,
  realRate,
  reducedPrice,
  tariffMarket,
} from "../src/model/calculations";
import type { PracticeKind } from "../src/model/types";

const kinds: PracticeKind[] = [
  "verzugszinsen",
  "minderung",
  "tagessatz",
  "inflation",
  "realzins",
  "leistungsbilanz",
  "wechselkurs",
  "zoll",
];

it.each(Object.values(LABS))(
  "$kind starts with no goal reached, renders finite values and has a reachable witness per goal",
  (lab) => {
    const start = initialState(lab);
    expect(goalsReached(lab, start)).toEqual([]);
    expect(lab.goals.length).toBeGreaterThanOrEqual(2);
    // Every slider at its bounds and on a coarse grid, combined with every select option.
    const grid = lab.sliders.flatMap((s) =>
      [0, 0.25, 0.5, 0.75, 1].map((f) => ({ [s.key]: s.min + Math.round(((s.max - s.min) * f) / s.step) * s.step })),
    );
    const options = lab.selects.flatMap((s) => s.options.map((o) => ({ [s.key]: o.value })));
    for (const specimen of [start, ...grid, ...options, ...Object.values(lab.witness)]) {
      const state = clampState(lab, { ...start, ...specimen });
      const { figure, readouts, note } = lab.view(state);
      expect(figure).toMatch(/<svg|<ol|class="flow"/);
      expect([figure, note, ...readouts.flat()].join(" ")).not.toMatch(/\b(?:NaN|undefined|Infinity)\b/);
    }
    for (const goal of lab.goals) {
      expect(goalsReached(lab, clampState(lab, { ...start, ...lab.witness[goal.id] }))).toContain(goal.id);
    }
  },
);

it.each(kinds)("%s generates different checked problems on both levels over 80 seeds", (kind) => {
  for (let seed = 0; seed < 80; seed++) {
    const guided = makeExercise(kind, createRng(seed), 1);
    const transfer = makeExercise(kind, createRng(seed), 2);
    expect(guided.prompt).not.toBe(transfer.prompt);
    for (const task of [guided, transfer]) {
      expect(task.fields.length).toBeGreaterThan(0);
      expect(task.prompt + task.hint + task.solution).not.toMatch(/\b(NaN|Infinity|undefined)\b|\s-\s|\d-\d/);
      for (const f of task.fields) expect(Number.isFinite(f.answer)).toBe(true);
      expect(checkExercise(task, task.fields.map((f) => fmt(f.answer)))).toBe(true);
      expect(checkExercise(task, task.fields.map((f) => f.answer.toFixed(2)))).toBe(true);
      expect(checkExercise(task, task.fields.map((f) => `${fmt(f.answer)} ${f.unit}`))).toBe(true);
      expect(checkExercise(task, task.fields.map((f) => String(f.answer + 1)))).toBe(false);
    }
  }
});

it("keeps generated values plausible", () => {
  for (let seed = 0; seed < 200; seed++) {
    const rng = (n: number) => createRng(seed + n);
    const zoll = makeExercise("zoll", rng(1), 2);
    expect(zoll.fields[0].answer).toBeGreaterThan(0);
    const minderung = makeExercise("minderung", rng(2), 2);
    expect(minderung.fields[1].answer).not.toBe(5);
    const reduced = makeExercise("minderung", rng(3), 1);
    expect(reduced.fields[1].answer).toBeGreaterThanOrEqual(0);
    const fine = makeExercise("tagessatz", rng(4), 2);
    expect(Number.isInteger(fine.fields[2].answer)).toBe(true);
  }
});

it("recomputes the worked examples of the lessons", () => {
  // Minderung: 800 € price, 800 € and 600 € values.
  expect(reducedPrice(800, 800, 600)).toBe(600);
  expect(reducedPrice(1200, 1200, 1050)).toBe(1050);
  // Tagessätze: 1 200 € and 6 000 € monthly, 60 units; 1 800 € and 50 units.
  expect(60 * dailyRate(1200)).toBe(2400);
  expect(60 * dailyRate(6000)).toBe(12000);
  expect(50 * dailyRate(1800)).toBe(3000);
  expect(dailyRate(30)).toBe(1);
  expect(dailyRate(2_000_000)).toBe(30000);
  // Inflation: weighted basket and index change.
  expect(basketInflation([[35, 2], [10, 10], [55, 1]])).toBeCloseTo(2.25, 10);
  expect(rateOfChange(120, 122.7)).toBeCloseTo(2.25, 10);
  expect(rateOfChange(115, 118.45)).toBeCloseTo(3, 10);
  // Real interest: 2 % nominal, 4 % inflation; 3 % and 2 %.
  expect(money(realRate(2, 4))).toBe(-1.92);
  expect(money(10200 / 1.04)).toBe(9807.69);
  expect(money(realRate(3, 2))).toBe(0.98);
  // Current account: 30 − 12 + 8 − 6.
  expect(currentAccount(30, -12, 8, -6)).toBe(20);
  expect(currentAccount(25, -18, 10, -9)).toBe(8);
  // Exchange rates: 100 000 € at 1,10 and 1,25; 55 000 US-$.
  expect(100000 * 1.25).toBe(125000);
  expect(euroPrice(55000, 1.1)).toBeCloseTo(50000, 8);
  expect(euroPrice(55000, 1.25)).toBe(44000);
  // Tariff lab: world price 10 €, tariff 4 € halves imports from 80 to 40.
  expect(tariffMarket(180, 6, 0, 4, 10, 0).imports).toBe(80);
  expect(tariffMarket(180, 6, 0, 4, 10, 4)).toMatchObject({ price: 14, imports: 40, revenue: 160 });
  expect(tariffMarket(180, 6, 0, 4, 10, 9)).toMatchObject({ imports: 0, revenue: 0, price: 18 });
  // Default interest: 1 000 € at 8 % for 365 days.
  expect(defaultInterest(1000, 3, 5, 365)).toBeCloseTo(80, 10);
});

it("models the trade game, the currency market and the learning rule as the lessons state", () => {
  const dilemma = tradeGame(4, 3, 2, 1);
  expect(dilemma.dilemma).toBe(true);
  expect(dilemma.nash).toEqual(["11"]);
  expect(dilemma.pareto).toContain("00");
  expect(dilemma.pareto).not.toContain("11");
  expect(tradeGame(2, 4, 2, 1).nash.sort()).toEqual(["00", "11"]);
  expect(tradeGame(6, 5, 3, 2).dilemma).toBe(true);
  expect(euroMarket(0, 0, 0).rate).toBeCloseTo(1.1, 10);
  expect(euroMarket(20, 0, 0).rate).toBeGreaterThan(1.1);
  expect(euroMarket(0, 20, 0).rate).toBeLessThan(1.1);
  expect(euroMarket(0, 0, 1).rate).toBeGreaterThan(1.1);
  expect(stance(2.4, 2.3, 1)).toBe("hold");
  expect(stance(5, 4.5, 1.5)).toBe("tighten");
  expect(stance(5, 4, -1)).toBe("conflict");
  expect(stance(0.5, 1, 0)).toBe("ease");
  expect(tariffState(10, 0).loss).toBe(0);
  expect(tariffState(10, 4).loss).toBe(80);
});

it("rounds exact half cents away from zero and reads German and English input", () => {
  for (const [input, expected] of [
    [8.575, 8.58],
    [1.005, 1.01],
    [-8.575, -8.58],
    [0.001, 0],
  ])
    expect(money(input)).toBe(expected);
  expect(numberMatches("−1,92", -1.92)).toBe(true);
  expect(numberMatches("1.234,50 €", 1234.5)).toBe(true);
  expect(numberMatches("125000 US-$", 125000)).toBe(true);
  expect(numberMatches("40 Tage", 40)).toBe(true);
  expect(numberMatches("40 Tsd. Stück", 40)).toBe(true);
});

it("marks a right in the remedies lab only when all its conditions hold", () => {
  const lab = LABS.leistungsstoerung;
  const delayStep = (deadline: number, fault: number) =>
    lab.view({ kind: 0, deadline, fault }).figure.match(/<div class="flow-step flow-(\w+)">(?:(?!<div class="flow-step).)*Verzögerungsschaden/)?.[1];
  // Without a reminder or calendar date there is no default, even with fault.
  expect(delayStep(0, 1)).toBe("no");
  expect(delayStep(1, 0)).toBe("no");
  expect(delayStep(1, 1)).toBe("ok");
});

it("lets the inner side decide between attempt and no offence in the offence lab", () => {
  const lab = LABS.straftat;
  const text = (s: Record<string, number>) => {
    const v = lab.view({ objective: 0, intent: 0, justified: 0, age: 0, ...s });
    return `${v.figure} ${v.readouts.flat().join(" ")}`;
  };
  expect(text({ intent: 1 })).toContain("versuchter Körperverletzung");
  expect(text({ intent: 1 })).not.toContain("Kein Vorsatz");
  expect(text({ intent: 0 })).not.toMatch(/[Vv]ersuch/);
  expect(text({ intent: 0 })).toContain("nicht strafbar");
  expect(text({ objective: 1, intent: 1 })).toContain("Strafbar nach § 223 StGB.");
});
