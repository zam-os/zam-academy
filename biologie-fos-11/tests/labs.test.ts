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
      const readout = def.readout(state);
      expect(readout.length).toBeGreaterThan(20);
      expect(readout).not.toMatch(/\d\.\d{1,2}(?!\d)/);
      def.goals(state).forEach((goal, index) => {
        if (goal.met) reachable.add(index);
      });
    }
    expect(reachable.size).toBe(3);
  },
);

it("keeps earlier exploration goals checked while controls change", () => {
  const def = LABS.osmose;
  const state = def.init();
  applyControl(state, "aussen", "0");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, false, false]);
  applyControl(state, "aussen", "20");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, true, false]);
});

it("models osmosis, nutrition, Meselson-Stahl, blood groups, photosynthesis and absorption accurately", () => {
  const osm = LABS.osmose.init();
  expect(LABS.osmose.prompt).toContain("Saccharose");
  expect(LABS.osmose.prompt).not.toContain("Salzkonzentration");
  expect(LABS.osmose.readout(osm)).toContain("Saccharose");
  applyControl(osm, "aussen", "20");
  applyControl(osm, "zeit", 30);
  expect(LABS.osmose.goals(osm)).toSatisfy((goals: Array<{ met: boolean }>) =>
    !goals[0].met && goals[1].met && goals[2].met,
  );
  expect(LABS.osmose.readout(osm)).toContain("Plasmolyse");

  const meal = LABS.ernaehrungsbilanz.init();
  applyControl(meal, "kohlenhydrate", 80);
  applyControl(meal, "protein", 0);
  applyControl(meal, "fett", 0);
  expect(LABS.ernaehrungsbilanz.draw(meal)).toContain('class="lab-full-slice"');
  applyControl(meal, "kohlenhydrate", 0);
  expect(LABS.ernaehrungsbilanz.draw(meal)).toContain('class="lab-empty-plate"');
  applyControl(meal, "kohlenhydrate", 60);
  applyControl(meal, "protein", 30);
  applyControl(meal, "fett", 20);
  expect(LABS.ernaehrungsbilanz.goals(meal).every((goal) => goal.met)).toBe(true);
  expect(LABS.ernaehrungsbilanz.draw(meal)).toContain("2.270 kJ");

  const rep = LABS.replikation.init();
  applyControl(rep, "generation", 1);
  expect(LABS.replikation.goals(rep)[0].met).toBe(true);
  expect(LABS.replikation.draw(rep)).toContain(">100 %</text>");
  applyControl(rep, "generation", 3);
  expect(LABS.replikation.goals(rep)[2].met).toBe(true);
  expect(LABS.replikation.draw(rep)).toContain(">25 %</text>");
  expect(LABS.replikation.draw(rep)).toContain(">75 %</text>");

  const blood = LABS.blutgruppen.init();
  applyControl(blood, "empfaenger", "B");
  applyControl(blood, "spender", "A");
  expect(LABS.blutgruppen.goals(blood)[1].met).toBe(true);
  expect(LABS.blutgruppen.draw(blood)).toContain("Agglutination");
  applyControl(blood, "spender", "0");
  expect(LABS.blutgruppen.goals(blood)[0].met).toBe(true);
  expect(LABS.blutgruppen.readout(blood)).toContain("verträglich");

  const elodea = LABS.fotosynthese.init();
  applyControl(elodea, "licht", "100");
  applyControl(elodea, "co2", "0");
  expect(LABS.fotosynthese.goals(elodea)[1].met).toBe(true);
  applyControl(elodea, "co2", "100");
  applyControl(elodea, "temperatur", "28");
  expect(LABS.fotosynthese.goals(elodea)[0].met).toBe(true);

  const spec = LABS.absorption.init();
  applyControl(spec, "wellenlange", "450");
  expect(LABS.absorption.readout(spec)).toContain("Chlorophylle");
  expect(LABS.absorption.readout(spec)).toContain("Carotinoide");
  applyControl(spec, "farbstoff", "carotin");
  expect(LABS.absorption.readout(spec)).toContain("reines Carotin");
  expect(LABS.absorption.readout(spec)).not.toContain("sowohl Chlorophylle als auch Carotinoide");
  applyControl(spec, "wellenlange", "540");
  expect(LABS.absorption.readout(spec)).toContain("reines Carotin");
  applyControl(spec, "farbstoff", "rohextrakt");
  expect(LABS.absorption.goals(spec)[1].met).toBe(true);
  expect(LABS.absorption.readout(spec)).toContain("Grünlücke");

  const sap = LABS.saprobien.init();
  applyControl(sap, "abwasser", "hoch");
  applyControl(sap, "schadstoff", "2");
  applyControl(sap, "samen", 30);
  expect(LABS.saprobien.goals(sap).every((goal) => goal.met)).toBe(true);
});
