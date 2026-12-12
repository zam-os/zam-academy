import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import {
  applyAction,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
  withChanges,
} from "../src/lab/engine";
import { labView } from "../src/lab/visuals";

describe("All 39 interactive SVG labs", () => {
  for (const { id, lab } of ALL_LESSONS) {
    it(`${id} renders finite readouts and has reachable goals`, () => {
      const start = defaultLabValues(lab);
      expect(reachedGoals(lab, start), `${id}: no goal reached at start`).toEqual([]);
      const view = lab.view ?? labView(lab.kind);
      const ranges = lab.params.filter((param) => param.type === "range");
      const samples =
        ranges.length === 1
          ? Math.min(101, 1 + Math.round((ranges[0].max - ranges[0].min) / ranges[0].step))
          : ranges.length === 2
            ? 9
            : 7;
      const grid = enumerateLabGrid(lab, samples);
      const observed = [
        ...grid,
        ...(lab.actions ?? []).flatMap((action) => grid.map((v) => applyAction(lab, v, action.id))),
      ];
      for (const goal of lab.goals) {
        expect(
          observed.some((v) => goal.check(v, computeReadouts(lab, v))),
          `${id}: unreachable goal "${goal.text}"`,
        ).toBe(true);
      }
      const inspectGrid = enumerateLabGrid(lab, ranges.length <= 2 ? 5 : 3);
      for (const values of inspectGrid) {
        const readouts = computeReadouts(lab, values);
        for (const value of Object.values(readouts)) {
          if (typeof value === "number") expect(Number.isFinite(value)).toBe(true);
          else expect(value).not.toMatch(/\bNaN\b|\bundefined\b|\bInfinity\b/);
        }
        const svg = view.render(values, readouts);
        expect(svg).toContain('role="img"');
        expect(svg).toMatch(/<(circle|rect|line|path|polyline)\b/);
        expect(svg).not.toMatch(/\bNaN\b|\bundefined\b|\bInfinity\b/);
      }
    });
  }

  it("resets run state when changing experimental parameters and evaluates validity cleanly", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "erkenntnisweg-hypothesen")!;
    const start = defaultLabValues(lab);
    expect(reachedGoals(lab, start)).toEqual([]);
    const configured = withChanges(lab, start, { controls: 3, case: 1 });
    expect(reachedGoals(lab, configured)).toEqual([]);
    const started = applyAction(lab, configured, "run");
    expect(reachedGoals(lab, started).map((g) => g.id)).toContain("clean");
    expect(reachedGoals(lab, started).map((g) => g.id)).toContain("second");
    const changed = withChanges(lab, started, { controls: 1 });
    expect(changed.ran).toBe(0);
    expect(reachedGoals(lab, changed)).toEqual([]);
  });
});

import { titrationPH } from "../src/lab/curve";

it("conserves charge across both titrations, including equivalence", () => {
  expect(titrationPH(0, false)).toBeCloseTo(1, 6);
  expect(titrationPH(10, false)).toBeCloseTo(Math.log10(30), 6);
  expect(titrationPH(20, false)).toBeCloseTo(7, 6);
  expect(titrationPH(30, false)).toBeCloseTo(14 - Math.log10(50), 6);
  expect(titrationPH(12, true)).toBeCloseTo(4.8, 2);
  expect(titrationPH(24, true)).toBeCloseTo(8.75, 2);
  for (const weak of [true, false]) {
    for (let n = 1; n <= 72; n++)
      expect(titrationPH(n / 2, weak)).toBeGreaterThan(titrationPH((n - 1) / 2, weak));
  }
});
it("requires a checked prediction for every case and clears feedback on change", () => {
  for (const { lab } of ALL_LESSONS.filter((l) => l.lab.actions?.some((a) => a.id === "check"))) {
    const start = defaultLabValues(lab);
    for (let i = 0; i < 3; i++) {
      const prediction = withChanges(lab, start, { case: i, guess: i });
      expect(reachedGoals(lab, prediction)).toEqual([]);
      const done = applyAction(lab, prediction, "check");
      expect(reachedGoals(lab, done)).toEqual([lab.goals[i]]);
      const changed = withChanges(lab, done, { guess: (i + 1) % 3 });
      expect(changed.checked).toBe(0);
      expect(reachedGoals(lab, applyAction(lab, changed, "check"))).toEqual([]);
    }
  }
});

it("reproduces the buffer example and the inverse photon energy relation", () => {
  const get = (id: string) => ALL_LESSONS.find((x) => x.id === id)!.lab;
  expect(computeReadouts(get("puffer"), { dose: -2 }).ph).toBeCloseTo(4.62, 2);
  expect(computeReadouts(get("puffer"), { dose: 0 }).ph).toBe(4.8);
  expect(computeReadouts(get("spektrum"), { nm: 450 }).energy).toBeCloseTo(2.7552, 4);
  expect(computeReadouts(get("spektrum"), { nm: 650 }).energy).toBeCloseTo(1.9074, 4);
});
