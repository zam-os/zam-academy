import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { applyAction, computeReadouts, defaultLabValues, enumerateLabGrid, reachedGoals, withChanges } from "../src/lab/engine";
import { labView } from "../src/lab/visuals";

describe("All interactive models", () => {
  for (const { id, lab } of ALL_LESSONS) {
    it(`${id} renders finite readouts and has reachable goals`, () => {
      const start = defaultLabValues(lab);
      expect(reachedGoals(lab, start)).toEqual([]);
      const view = lab.view ?? labView(lab.kind);
      const ranges = lab.params.filter((param) => param.type === "range");
      const samples = ranges.length === 1
        ? 1 + Math.round((ranges[0].max - ranges[0].min) / ranges[0].step)
        : 21;
      const grid = enumerateLabGrid(lab, samples);
      const observed = [
        ...grid,
        ...(lab.actions ?? []).flatMap((action) => grid.map((v) => applyAction(lab, v, action.id))),
      ];
      for (const goal of lab.goals) {
        expect(observed.some((v) => goal.check(v, computeReadouts(lab, v))), goal.text).toBe(true);
      }
      for (const values of enumerateLabGrid(lab, 5)) {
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

  it("requires a checked prediction and resets the observation on case change", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "verdauungssaefte")!;
    const start = defaultLabValues(lab);
    const first = withChanges(lab, start, { "answer-0": 2 });
    expect(reachedGoals(lab, first)).toEqual([]);
    const observed = applyAction(lab, first, "observe");
    expect(reachedGoals(lab, observed).map((g) => g.id)).toEqual(["case-0"]);
    const changed = withChanges(lab, observed, { example: 1 });
    expect(changed.observed).toBe(0);
    expect(reachedGoals(lab, changed)).toEqual([]);
  });

  it("reports a bound inhibitor in the COX model only above dose 0", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "cox-hemmung")!;
    const start = defaultLabValues(lab);
    for (const drug of [1, 2]) {
      const empty = computeReadouts(lab, withChanges(lab, start, { drug, dose: 0 }));
      expect(empty.activity).toBe(100);
      expect(String(empty.binding)).toMatch(/^frei/);
      const dosed = computeReadouts(lab, withChanges(lab, start, { drug, dose: 50 }));
      expect(String(dosed.binding)).not.toMatch(/^frei/);
    }
  });
});
