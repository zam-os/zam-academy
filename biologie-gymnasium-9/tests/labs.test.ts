import { expect, it } from "vitest";
import { applyControl, type LabControl, type LabState, type LabValue } from "../src/labs/core";
import { LABS, trackedGoals } from "../src/labs";

function values(control: LabControl): LabValue[] {
  if (control.type === "choice") return control.options.map((option) => option.value);
  return Array.from(
    { length: Math.round((control.max - control.min) / control.step) + 1 },
    (_, i) => control.min + i * control.step,
  );
}

it.each(Object.entries(LABS))(
  "%s renders SVG across all control settings and reaches all goals from an unsolved start",
  (_, def) => {
    const start = def.init();
    const goals = def.goals(start);
    expect(goals).toHaveLength(3);
    expect(goals.every((goal) => !goal.met)).toBe(true);
    const controls = def.controls(start);
    const states = controls.reduce<LabState[]>(
      (acc, control) =>
        acc.flatMap((state) =>
          values(control).map((value) => {
            const next = { ...state };
            applyControl(next, control.key, value);
            return next;
          }),
        ),
      [start],
    );
    const reachable = new Set<number>();
    for (const state of states) {
      const graphic = def.draw(state);
      expect(graphic).toMatch(/^<svg\b/);
      expect(graphic).not.toMatch(/NaN|undefined|Infinity/);
      expect(def.readout(state).length).toBeGreaterThan(20);
      def.goals(state).forEach((goal, index) => {
        if (goal.met) reachable.add(index);
      });
    }
    expect(reachable.size).toBe(goals.length);
  },
);

it("keeps earlier exploration goals checked after changing controls", () => {
  const def = LABS.wachstum;
  const state = def.init();
  applyControl(state, "temp", "37");
  applyControl(state, "hours", 3);
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, false, false]);
  applyControl(state, "temp", "4");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, true, false]);
});

it("verifies complementary DNA base pairing and soil water retention order", () => {
  const dnaState = LABS.dna.init();
  applyControl(dnaState, "seq", "ATGCCA");
  applyControl(dnaState, "mode", "richtig");
  expect(LABS.dna.readout(dnaState)).toContain("TGCGGT".replace("GCGGT", "ACGGT"));

  const sand = LABS.bodenwasser.init();
  applyControl(sand, "soil", "sand");
  applyControl(sand, "pack", "locker");
  const lehm = { ...sand };
  applyControl(lehm, "soil", "lehm");
  const ton = { ...sand };
  applyControl(ton, "soil", "ton");
  expect(LABS.bodenwasser.draw(sand)).toContain("24 ml");
  expect(LABS.bodenwasser.draw(lehm)).toContain("56 ml");
  expect(LABS.bodenwasser.draw(ton)).toContain("78 ml");
});
