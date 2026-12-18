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

describe("All 36 interactive SVG labs", () => {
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
      // Some goals need a sequence, such as closing and reopening a ring.
      for (const state of [...observed]) {
        for (const action of lab.actions ?? []) observed.push(applyAction(lab, state, action.id));
      }
      expect(lab.goals).toHaveLength(3);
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

it("requires ring opening between glucose anomers", () => {
  const lab = ALL_LESSONS.find((l) => l.id === "glucose")!.lab;
  const alpha = applyAction(lab, defaultLabValues(lab), "down");
  expect(applyAction(lab, alpha, "up").form).toBe(1);
  const aldehyde = applyAction(lab, alpha, "open");
  expect(reachedGoals(lab, aldehyde).map((g) => g.id)).toEqual(["chain"]);
  expect(applyAction(lab, aldehyde, "up").form).toBe(2);
});

it("reproduces the examples and distinguishes elastic and plastic responses", () => {
  const read = (id: string, v: Record<string, number>) =>
    computeReadouts(ALL_LESSONS.find((l) => l.id === id)!.lab, v);
  expect(read("bilanz", { uses: 20 })).toEqual({ single: 80, multi: 80, delta: 0 });
  expect(read("versuch", { heat: 1, acid: 0 }).rate).toBe(2);
  expect(read("netze", { links: 0, phase: 2 }).form).toBe("bleibend verformt");
  expect(read("netze", { links: 1, phase: 2 }).form).toBe("Ausgangsform");
});

it("shows partial recovery of the thermoplastic only after unloading", () => {
  const lab = ALL_LESSONS.find((l) => l.id === "netze")!.lab;
  const widths = [0, 1, 2].map((phase) => {
    const v = { links: 0, phase };
    const r = computeReadouts(lab, v);
    expect(r.form).toBe(["Ausgangsform", "gedehnt", "bleibend verformt"][phase]);
    expect(reachedGoals(lab, v).some((g) => g.id === "flow")).toBe(phase === 2);
    const svg = lab.view!.render(v, r);
    return Number(svg.match(/scale\(([\d.]+) 1\)/)![1]);
  });
  expect(widths[1]).toBeGreaterThan(widths[2]);
  expect(widths[2]).toBeGreaterThan(widths[0]);
});

it("reflects equivalent ring sites and reverses the directing effect for nitrobenzene", () => {
  const lab = ALL_LESSONS.find((l) => l.id === "lenkung")!.lab;
  for (const group of [0, 1]) {
    const favoured = group ? [3, 5] : [2, 4, 6];
    for (const site of [2, 3, 4, 5, 6]) {
      const v = withChanges(lab, defaultLabValues(lab), { group, site });
      const r = computeReadouts(lab, v);
      expect(r).toEqual(computeReadouts(lab, { group, site: 8 - site }));
      expect(r.trend).toBe(favoured.includes(site) ? "bevorzugt" : "weniger günstig");
      expect(reachedGoals(lab, v).map((g) => g.id)).toEqual(favoured.includes(site) ? [r.position] : []);
      const svg = lab.view!.render(v, r);
      expect(svg).toContain(`${group ? "NO₂" : "CH₃"} an C1, Angriff an C${site}`);
      expect(svg.includes('stroke-dasharray')).toBe(site !== 4);
    }
  }
});
