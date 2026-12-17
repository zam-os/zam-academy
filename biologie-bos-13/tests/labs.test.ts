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
  expect((control.max - control.min) % control.step).toBe(0);
  return Array.from(
    { length: Math.floor((control.max - control.min) / control.step) + 1 },
    (_, i) => control.min + i * control.step,
  );
}

it.each(Object.entries(LABS))(
  "%s renders every finite control setting and reaches every goal from an unsolved start",
  (kind, def) => {
    const start = def.init();
    expect(def.goals(start)).toHaveLength(3);
    expect(def.goals(start).every((goal) => !goal.met)).toBe(true);
    for (const control of def.controls(start)) expect(values(control)).toContain(start[control.key]);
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

it("models key BOS 13 biology mechanisms accurately across ABU, GH and S", () => {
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

it("weights aa by half before random mating and keeps the original slider frequency", () => {
  const state = LABS.hardy_weinberg.init();
  applyControl(state, "selektion", "an");
  // For 1 AA, 2 Aa, 1 aa the weighted contributions give 3 a out of 7 alleles.
  const text = LABS.hardy_weinberg.readout(state);
  expect(text).toContain("q ≈ 0,429");
  expect(text).toContain("AA = 32,7 %");
  expect(text).toContain("Aa = 49,0 %");
  expect(text).toContain("aa = 18,4 %");
  expect(state.qPct).toBe(50);
});

it("distinguishes viral, fungal and bacterial targets", () => {
  for (const ziel of ["wand", "ribosom"]) {
    const lab = LABS.antibiotika;
    expect(lab.readout({ typ: "virus", ziel })).toContain("weder Murein noch eigene Ribosomen");
    expect(lab.draw({ typ: "virus", ziel })).not.toContain(">ja<");
    expect(lab.draw({ typ: "pilz", ziel }).match(/>ja</g)).toHaveLength(1);
    expect(lab.draw({ typ: "bakterium", ziel }).match(/>ja</g)).toHaveLength(2);
  }
});

it("inflects the light level in the photosynthesis readout", () => {
  const lab = LABS.fotosynthese_oeko;
  expect(lab.readout(lab.init())).toContain("Bei mittlerem Licht");
  for (const licht of ["schwach", "stark"]) {
    expect(lab.readout({ ...lab.init(), licht, co2: "erhoeht" })).toContain(`Bei ${licht}em Licht`);
  }
});
