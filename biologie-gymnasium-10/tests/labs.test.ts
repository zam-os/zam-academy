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
  "%s renders every finite control setting and reaches every goal from an unsolved start",
  (kind, def) => {
    const start = def.init();
    expect(def.goals(start)).toHaveLength(3);
    expect(def.goals(start).every((goal) => !goal.met)).toBe(true);
    const states = def.controls(start).reduce<LabState[]>(
      (all, control) =>
        all.flatMap((state) =>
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
      expect(graphic).toContain('class="lab-scene"');
      expect(graphic).toContain(`data-lab-scene="${kind}"`);
      expect(graphic).toContain('class="lab-value-bar"');
      expect(graphic).not.toMatch(/class="[^"]*lab-antibody[^"]*"[^>]*transform=/);
      expect(graphic).not.toMatch(/NaN|undefined|Infinity/);
      expect(def.readout(state).length).toBeGreaterThan(20);
      def.goals(state).forEach((goal, index) => {
        if (goal.met) reachable.add(index);
      });
    }
    expect(reachable.size).toBe(3);
  },
);

it("keeps earlier exploration goals checked while controls change", () => {
  const def = LABS.enzyme;
  const state = def.init();
  applyControl(state, "temperatur", "37");
  applyControl(state, "ph", "7");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, false, false]);
  applyControl(state, "temperatur", "70");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, false, true]);
});

it("models enzyme optimum, diffusion factors, ATP pathways, nutrition balance and fossil uncertainty", () => {
  const enzyme = LABS.enzyme.init();
  applyControl(enzyme, "temperatur", "37");
  applyControl(enzyme, "ph", "7");
  applyControl(enzyme, "substrat", 100);
  expect(LABS.enzyme.goals(enzyme).map((goal) => goal.met)).toEqual([true, true, false]);
  expect(LABS.enzyme.readout(enzyme)).toContain("Modelloptimum");

  const gas = LABS.gasaustausch.init();
  const thick = LABS.gasaustausch.draw(gas);
  applyControl(gas, "flaeche", 85);
  applyControl(gas, "gefaelle", 80);
  applyControl(gas, "dicke", 1);
  expect(LABS.gasaustausch.draw(gas)).toContain(">68 %</text>");
  applyControl(gas, "flaeche", 100);
  applyControl(gas, "gefaelle", 100);
  expect(LABS.gasaustausch.draw(gas)).not.toBe(thick);
  expect(LABS.gasaustausch.goals(gas).every((goal) => goal.met)).toBe(true);
  expect(LABS.gasaustausch.readout(gas)).toContain("sehr günstig");

  const sprint = LABS.atp.init();
  applyControl(sprint, "sauerstoff", "gering");
  applyControl(sprint, "intensitaet", "hoch");
  expect(LABS.atp.goals(sprint)[1].met).toBe(true);
  expect(LABS.atp.readout(sprint)).toContain("anaerobe Weg relativ stark");
  const shortSprint = LABS.atp.draw(sprint);
  applyControl(sprint, "dauer", 180);
  expect(LABS.atp.draw(sprint)).not.toBe(shortSprint);
  expect(LABS.atp.goals(sprint)[2].met).toBe(true);

  const meal = LABS.ernaehrung.init();
  applyControl(meal, "kohlenhydrate", 80);
  applyControl(meal, "protein", 0);
  applyControl(meal, "fett", 0);
  expect(LABS.ernaehrung.draw(meal)).toContain('class="lab-full-slice"');
  applyControl(meal, "kohlenhydrate", 0);
  expect(LABS.ernaehrung.draw(meal)).toContain('class="lab-empty-plate"');
  expect(LABS.ernaehrung.draw(meal)).not.toContain('class="lab-full-slice"');
  applyControl(meal, "kohlenhydrate", 60);
  applyControl(meal, "protein", 30);
  applyControl(meal, "fett", 20);
  expect(LABS.ernaehrung.goals(meal).every((goal) => goal.met)).toBe(true);
  expect(LABS.ernaehrung.draw(meal)).toContain("2.270 kJ");

  const fossil = LABS.fossilien.init();
  applyControl(fossil, "befund", "becken");
  applyControl(fossil, "funde", 3);
  applyControl(fossil, "datierung", "lab");
  expect(LABS.fossilien.goals(fossil).every((goal) => goal.met)).toBe(true);
  expect(LABS.fossilien.readout(fossil)).toContain("robuste Rekonstruktion");
});
