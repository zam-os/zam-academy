import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { LAB_DEFINITIONS } from "../src/lab/definitions";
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
    const { lab } = ALL_LESSONS.find((l) => l.id === "korrespondierende-paare")!;
    const start = defaultLabValues(lab);
    const first = withChanges(lab, start, { "answer-0": 2 });
    expect(reachedGoals(lab, first)).toEqual([]);
    const observed = applyAction(lab, first, "observe");
    expect(reachedGoals(lab, observed).map((g) => g.id)).toEqual(["case-0"]);
    const changed = withChanges(lab, observed, { example: 1 });
    expect(changed.observed).toBe(0);
    expect(reachedGoals(lab, changed)).toEqual([]);
  });

  it("lets a salt conduct only as melt or solution and only when it dissolves", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "ionengitter-eigenschaften")!;
    const start = defaultLabValues(lab);
    const lamp = (changes: Record<string, number>) => String(computeReadouts(lab, withChanges(lab, start, changes)).lamp);
    expect(lamp({ salt: 0, phase: 0 })).toMatch(/aus/);
    expect(lamp({ salt: 0, phase: 1 })).toMatch(/leuchtet/);
    expect(lamp({ salt: 0, phase: 2 })).toMatch(/leuchtet/);
    expect(lamp({ salt: 1, phase: 2 })).toMatch(/aus/);
  });

  it("decomposes zinc iodide only from the decomposition voltage on", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "elektrolyse-akku")!;
    const start = defaultLabValues(lab);
    const at = (voltage: number) => String(computeReadouts(lab, withChanges(lab, start, { mode: 0, voltage })).state);
    expect(at(1.2)).toMatch(/zu klein/);
    expect(at(1.3)).toMatch(/Zersetzung/);
  });

  it("neutralises hydrochloric acid at 10 mL and sulfuric acid at 20 mL", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "neutralisation")!;
    const start = defaultLabValues(lab);
    const character = (acid: number, volume: number) => String(computeReadouts(lab, withChanges(lab, start, { acid, volume })).character);
    expect(character(0, 9)).toBe("sauer");
    expect(character(0, 10)).toMatch(/neutral/);
    expect(character(0, 11)).toBe("basisch");
    expect(character(1, 10)).toBe("sauer");
    expect(character(1, 20)).toMatch(/neutral/);
  });

  it("keeps K_c = 4 constant in the ester equilibrium lab while raising yield with alcohol excess", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "massenwirkungsgesetz")!;
    const start = defaultLabValues(lab);
    const r1 = computeReadouts(lab, start);
    const r2 = computeReadouts(lab, withChanges(lab, start, { alc0: 2 }));
    expect(Number(r1.kc)).toBeCloseTo(4, 2);
    expect(Number(r2.kc)).toBeCloseTo(4, 2);
    expect(Number(r2.yield)).toBeGreaterThan(Number(r1.yield));
  });

  it("keeps pH + pOH = 14 across all solutions in the pH calculation lab", () => {
    const { lab } = ALL_LESSONS.find((l) => l.id === "ionenprodukt-ph-berechnung")!;
    const start = defaultLabValues(lab);
    for (let solution = 0; solution < 5; solution++) {
      for (let concIdx = 0; concIdx < 5; concIdx++) {
        const r = computeReadouts(lab, withChanges(lab, start, { solution, concIdx }));
        expect(Number(r.ph) + Number(r.poh)).toBeCloseTo(14, 5);
      }
    }
  });

  it("keeps no unreferenced dead lab definitions in LAB_DEFINITIONS", () => {
    const used = new Set(ALL_LESSONS.map((l) => l.lab.kind));
    for (const key of Object.keys(LAB_DEFINITIONS)) {
      expect(used.has(key), `unreferenced lab definition: ${key}`).toBe(true);
    }
  });
});
