import { expect, it } from "vitest";
import { eyeFocus } from "../src/figures/body";
import { applyControl, type LabControl, type LabState, type LabValue } from "../src/labs/core";
import { LABS, trackedGoals } from "../src/labs";

function values(control: LabControl): LabValue[] {
  if (control.type === "choice") return control.options.map((option) => option.value);
  return Array.from(
    { length: (control.max - control.min) / control.step + 1 },
    (_, i) => control.min + i * control.step,
  );
}

it.each(Object.entries(LABS))(
  "%s explores every setting and reaches every goal from an unsolved start",
  (_, def) => {
    const start = def.init();
    const goals = def.goals(start);
    expect(goals.length).toBeGreaterThan(0);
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
      expect(graphic).toMatch(/^<(svg|ol|div)\b/);
      expect(graphic).not.toMatch(/NaN|undefined|Infinity/);
      expect(def.readout(state).length).toBeGreaterThan(20);
      def.goals(state).forEach((goal, index) => {
        if (goal.met) reachable.add(index);
      });
    }
    expect(reachable.size).toBe(goals.length);
  },
);

it("keeps earlier exploration goals checked after changing the eye settings", () => {
  const def = LABS.auge;
  const state = def.init();
  applyControl(state, "distance", "nah");
  applyControl(state, "lens", 2);
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, false, false]);
  applyControl(state, "distance", "fern");
  applyControl(state, "lens", 0);
  applyControl(state, "shape", "kurz");
  applyControl(state, "glass", "zerstreuung");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, true, false]);
});

it("puts the focus of the near object on the retina only with increased lens curvature", () => {
  expect(eyeFocus(true, 0, "kein", "normal")).toBeGreaterThan(0);
  expect(eyeFocus(true, 2, "kein", "normal")).toBe(0);
  expect(eyeFocus(false, 0, "kein", "kurz")).toBeLessThan(0);
  expect(eyeFocus(false, 0, "zerstreuung", "kurz")).toBe(0);
  expect(eyeFocus(false, 0, "kein", "weit")).toBeGreaterThan(0);
  expect(eyeFocus(false, 0, "sammel", "weit")).toBe(0);
});
