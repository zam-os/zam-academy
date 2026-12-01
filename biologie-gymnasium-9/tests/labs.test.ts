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

it("verifies complementary DNA base pairing, percentages, karyogram counts, selection progression and soil water retention", () => {
  const dnaAt = LABS.dna.init();
  applyControl(dnaAt, "seq", "ATGCCA");
  applyControl(dnaAt, "mode", "richtig");
  expect(LABS.dna.readout(dnaAt)).toContain("ATGCCA und TACGGT");
  for (const base of ["A: 25 %", "T: 25 %", "G: 25 %", "C: 25 %"]) {
    expect(LABS.dna.draw(dnaAt)).toContain(base);
  }
  expect(LABS.dna.goals(dnaAt).map((g) => g.met)).toEqual([true, false, false]);

  const dnaAtRich = { ...dnaAt };
  applyControl(dnaAtRich, "seq", "AATTCG");
  expect(LABS.dna.readout(dnaAtRich)).toContain("AATTCG und TTAAGC");
  for (const base of ["A: 33 %", "T: 33 %", "G: 17 %", "C: 17 %"]) {
    expect(LABS.dna.draw(dnaAtRich)).toContain(base);
  }
  expect(LABS.dna.goals(dnaAtRich).map((g) => g.met)).toEqual([false, true, false]);

  const dnaGcRich = { ...dnaAt };
  applyControl(dnaGcRich, "seq", "GGCCAT");
  expect(LABS.dna.readout(dnaGcRich)).toContain("GGCCAT und CCGGTA");
  for (const base of ["A: 17 %", "T: 17 %", "G: 33 %", "C: 33 %"]) {
    expect(LABS.dna.draw(dnaGcRich)).toContain(base);
  }
  expect(LABS.dna.goals(dnaGcRich).map((g) => g.met)).toEqual([false, false, true]);

  const dnaGcWrong = { ...dnaGcRich };
  applyControl(dnaGcWrong, "mode", "falsch");
  expect(LABS.dna.readout(dnaGcWrong)).toContain("G–G");
  expect(LABS.dna.readout(dnaGcWrong)).not.toContain("A kann nicht mit A paaren");

  const karyoReg = LABS.karyogramm.init();
  expect(LABS.karyogramm.draw(karyoReg)).toContain("Paare 1–20 &amp; 22");
  expect(LABS.karyogramm.draw(karyoReg)).toContain("42 Autosomen");
  expect(LABS.karyogramm.draw(karyoReg)).toContain("2 Kopien (regulär)");
  expect(LABS.karyogramm.readout(karyoReg)).toContain("44 Autosomen und 2 Gonosomen");
  const karyoTri = { ...karyoReg };
  applyControl(karyoTri, "meiosis", "fehler");
  expect(LABS.karyogramm.draw(karyoTri)).toContain("3 Kopien (Trisomie 21)");
  expect(LABS.karyogramm.readout(karyoTri)).toContain("45 Autosomen und 2 Gonosomen");

  const selLight = LABS.selektion.init();
  expect(LABS.selektion.readout(selLight)).toContain("10 helle und 10 dunkle Käfer");
  applyControl(selLight, "bg", "hell");
  applyControl(selLight, "gen", 6);
  expect(LABS.selektion.readout(selLight)).toContain("17 helle und 3 dunkle Käfer");
  applyControl(selLight, "gen", 8);
  expect(LABS.selektion.readout(selLight)).toContain("19 helle und 1 dunkle Käfer");

  const selDark = { ...selLight };
  applyControl(selDark, "bg", "dunkel");
  applyControl(selDark, "gen", 6);
  expect(LABS.selektion.readout(selDark)).toContain("3 helle und 17 dunkle Käfer");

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
