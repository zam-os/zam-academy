import { expect, it } from "vitest";
import { checkExercise, numberMatches } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { fmt, money } from "../src/format";
import { LABS } from "../src/labs";
import { clampState, goalsReached, initialState } from "../src/labs/engine";
import {
  breakEven,
  capitalValue,
  financingBalance,
  gdp,
  percentage,
  profit,
} from "../src/model/calculations";
import type { PracticeKind } from "../src/model/types";

const kinds: PracticeKind[] = [
  "break-even",
  "kennzahlen",
  "investition",
  "kapitalwert",
  "bip",
  "arbeitsmarkt",
  "rente",
];

it.each(Object.values(LABS))(
  "$kind renders finite values and has a reachable witness per goal",
  (lab) => {
    const start = initialState(lab);
    expect(goalsReached(lab, start)).toEqual([]);
    const boundary = lab.sliders.flatMap((s) => [{ [s.key]: s.min }, { [s.key]: s.max }]);
    for (const specimen of [start, ...boundary, ...Object.values(lab.witness)]) {
      const state = clampState(lab, { ...start, ...specimen });
      const { figure, readouts, note } = lab.view(state);
      expect(figure).toMatch(/<svg|<ol/);
      expect([figure, note, ...readouts.flat()].join(" ")).not.toMatch(/\b(?:NaN|undefined|Infinity)\b/);
    }
    for (const goal of lab.goals) {
      expect(goalsReached(lab, clampState(lab, lab.witness[goal.id]))).toContain(goal.id);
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
      expect(task.prompt + task.hint + task.solution).not.toMatch(/\b(NaN|Infinity|undefined)\b|\s-\s/);
      expect(
        checkExercise(
          task,
          task.fields.map((f) => fmt(f.answer)),
        ),
      ).toBe(true);
      expect(
        checkExercise(
          task,
          task.fields.map((f) => f.answer.toFixed(2)),
        ),
      ).toBe(true);
      expect(
        checkExercise(
          task,
          task.fields.map((f) => fmt(f.answer) + " " + f.unit),
        ),
      ).toBe(true);
      const wrong = task.fields.map((f) => String(f.answer + 1));
      expect(checkExercise(task, wrong)).toBe(false);
    }
  }
});

it("recomputes the examples in both currencies, returns and macro calculations", () => {
  expect(breakEven(35, 15, 6000)).toBe(300);
  expect(profit(500, 35, 15, 6000)).toBe(4000);
  expect(breakEven(15, 18, 6000)).toBeNull();
  expect(capitalValue(100000, 10, [0, 121000])).toBeCloseTo(0);
  expect(capitalValue(18000, 10, [11000, 11000])).toBeCloseTo(1090.91, 2);
  expect(gdp(200, 55, 65, 80, 70)).toBe(330);
  expect(percentage(600, 10000)).toBe(6);
  expect(financingBalance(360, 300, 120, 1000)).toBe(-12000);
});

it("rounds exact half cents away from zero without binary multiplication drift", () => {
  for (const [input, expected] of [
    [8.575, 8.58],
    [1.005, 1.01],
    [2.675, 2.68],
    [-8.575, -8.58],
    [-1.005, -1.01],
    [-2.675, -2.68],
    [0.001, 0],
    [1e-7, 0],
    [10_000_000, 10_000_000],
  ])
    expect(money(input)).toBe(expected);
  expect(numberMatches("−8,575", -8.58)).toBe(true);
  expect(numberMatches("−8,575", -8.57)).toBe(false);
});

it("reports the signed change from the original labour market rate", () => {
  const task = makeExercise("arbeitsmarkt", createRng(7), 2);
  expect(task.fields[1].answer).toBeLessThan(0);
  expect(task.solution).toContain(`${fmt(task.fields[1].answer)} Prozentpunkte`);
});
