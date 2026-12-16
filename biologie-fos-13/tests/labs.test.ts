import { expect, it } from "vitest";
import {
  applyControl,
  type LabControl,
  type LabState,
  type LabValue,
} from "../src/labs/core";
import { LABS, trackedGoals } from "../src/labs";

function values(control: LabControl): LabValue[] {
  if (control.type === "choice")
    return control.options.map((option) => option.value);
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
  const def = LABS.ruhepotenzial;
  const state = def.init();
  applyControl(state, "kLeck", "gering");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([
    true,
    false,
    false,
  ]);
  applyControl(state, "pumpe", "aus");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([
    true,
    false,
    true,
  ]);
});

it("models key FOS 13 biology mechanisms accurately across ABU, GH and S", () => {
  const syn = LABS.synapse.init();
  applyControl(syn, "epsp", 3);
  expect(LABS.synapse.readout(syn)).toContain("−40 mV");
  expect(LABS.synapse.goals(syn)[0].met).toBe(true);
  applyControl(syn, "gift", "curare");
  expect(LABS.synapse.readout(syn)).toContain("schlaffe Lähmung");

  const mus = LABS.muskelkontraktion.init();
  applyControl(mus, "ca", "hoch");
  applyControl(mus, "atp", "leer");
  expect(LABS.muskelkontraktion.goals(mus)[1].met).toBe(true);
  expect(LABS.muskelkontraktion.readout(mus)).toContain("Totenstarre");

  const hw = LABS.hardy_weinberg.init();
  applyControl(hw, "qPct", 10);
  expect(LABS.hardy_weinberg.goals(hw)[0].met).toBe(true);
  expect(LABS.hardy_weinberg.readout(hw)).toContain("Aa = 18,0 %");
  expect(LABS.hardy_weinberg.readout(hw)).toContain("aa = 1,0 %");

  const pcr = LABS.pcr_gel.init();
  applyControl(pcr, "zyklen", 20);
  expect(LABS.pcr_gel.goals(pcr)[0].met).toBe(true);
  expect(LABS.pcr_gel.readout(pcr)).toContain("1.048.576");

  const epi = LABS.epigenetik.init();
  applyControl(epi, "methyl", "niedrig");
  applyControl(epi, "acetyl", "hoch");
  expect(LABS.epigenetik.goals(epi)[0].met).toBe(true);
  expect(LABS.epigenetik.readout(epi)).toContain("Euchromatin");

  const agg = LABS.agglutination.init();
  applyControl(agg, "zelle", "A");
  applyControl(agg, "serum", "antiA");
  expect(LABS.agglutination.goals(agg)[0].met).toBe(true);
  expect(LABS.agglutination.draw(agg)).toContain("Agglutination");

  const zyk = LABS.zyklus.init();
  applyControl(zyk, "tag", 7);
  expect(LABS.zyklus.readout(zyk)).toContain("Follikelphase");
  expect(LABS.zyklus.readout(zyk)).not.toContain("Lutealphase");
  applyControl(zyk, "tag", 19);
  expect(LABS.zyklus.goals(zyk)[1].met).toBe(true);
  expect(LABS.zyklus.readout(zyk)).toContain("Lutealphase");
  applyControl(zyk, "tag", 28);
  expect(LABS.zyklus.readout(zyk)).toContain("bildet sich der Gelbkörper zurück");

  const gew = LABS.gewaesser_bsb5.init();
  applyControl(gew, "klaerung", "dreistufig");
  expect(LABS.gewaesser_bsb5.goals(gew)[2].met).toBe(false);
  expect(LABS.gewaesser_bsb5.readout(gew)).toContain("Güteklasse II)");
  applyControl(gew, "temp", 26);
  expect(LABS.gewaesser_bsb5.goals(gew)[2].met).toBe(false);
  expect(LABS.gewaesser_bsb5.readout(gew)).toContain("Güteklasse II)");
  applyControl(gew, "temp", 14);
  expect(LABS.gewaesser_bsb5.goals(gew)[2].met).toBe(true);
  expect(LABS.gewaesser_bsb5.readout(gew)).toContain("— Gewässergüteklasse I–II");
});
