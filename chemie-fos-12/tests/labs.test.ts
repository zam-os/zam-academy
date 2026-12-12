import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import {
  applyAction,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
} from "../src/lab/engine";
import { labView } from "../src/lab/visuals";

/** ASCII-Notation, die in Lerntexten nicht mehr vorkommen darf. */
const ASCII_NOTATION = /(?:pK_[SB]|K_[cSBW]|E_A)/;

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
        ...(lab.actions ?? []).flatMap((action) => grid.map((values) => applyAction(lab, values, action.id))),
      ];
      for (const goal of lab.goals) {
        expect(observed.some((values) => goal.check(values, computeReadouts(lab, values))), goal.text).toBe(true);
      }
      for (const values of enumerateLabGrid(lab, 5)) {
        const readouts = computeReadouts(lab, values);
        for (const value of Object.values(readouts)) {
          if (typeof value === "number") expect(Number.isFinite(value)).toBe(true);
          else {
            expect(value).not.toMatch(/\bNaN\b|\bundefined\b|\bInfinity\b/);
            expect(value, id).not.toMatch(ASCII_NOTATION);
          }
        }
        const svg = view.render(values, readouts);
        expect(svg).toContain('role="img"');
        expect(svg).toMatch(/<(circle|rect|line|path|polyline)\b/);
        expect(svg).not.toMatch(/\bNaN\b|\bundefined\b|\bInfinity\b/);
        expect(svg, id).not.toMatch(ASCII_NOTATION);
      }
    });
  }
});
