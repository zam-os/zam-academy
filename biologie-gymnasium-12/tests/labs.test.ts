import { expect, it } from "vitest";
import { applyControl, type LabControl, type LabState, type LabValue } from "../src/labs/core";
import { LABS, trackedGoals } from "../src/labs";
import { bestTime, cross, distribution, driftPath, escalation, offspring, pedigreeConsistent, rate, stats } from "../src/labs/evolution";
import { crisprCut, expressionLevel, gametes, mutantProtein, pcrCopies } from "../src/labs/genetik";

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
  const def = LABS.meiose;
  const state = def.init();
  applyControl(state, "crossing", "ja");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, false, false]);
  applyControl(state, "crossing", "nein");
  applyControl(state, "fehler", "meiose1");
  expect(trackedGoals(def, state).map((goal) => goal.met)).toEqual([true, true, false]);
});

it("translates every mutation of the code lab correctly", () => {
  expect(mutantProtein("keine")).toEqual(["Met", "Phe", "Gly", "Trp", "Lys", "Stopp"]);
  expect(mutantProtein("stumm")).toEqual(mutantProtein("keine"));
  expect(mutantProtein("fehlsinn")[2]).toBe("Ser");
  expect(mutantProtein("nonsense")).toEqual(["Met", "Phe", "Gly", "Stopp"]);
  expect(mutantProtein("deletion").slice(0, 5)).toEqual(["Met", "Leu", "Ala", "Gly", "Asn"]);
  expect(mutantProtein("insertion").slice(0, 6)).toEqual(["Met", "Phe", "Arg", "Leu", "Glu", "Ile"]);
});

it("models regulation, PCR, CRISPR and meiosis outcomes", () => {
  expect(expressionLevel({ aktivator: "gebunden", repressor: "fehlt", methyl: "nein" })).toBe(100);
  expect(expressionLevel({ aktivator: "fehlt", repressor: "fehlt", methyl: "nein" })).toBe(20);
  expect(expressionLevel({ aktivator: "gebunden", repressor: "gebunden", methyl: "nein" })).toBe(35);
  expect(expressionLevel({ aktivator: "gebunden", repressor: "fehlt", methyl: "ja" })).toBe(2);
  expect(pcrCopies({ zyklen: 20, primer: "ja" })).toBe(1_048_576);
  expect(pcrCopies({ zyklen: 30, primer: "nein" })).toBe(1);
  expect(crisprCut({ leitrna: "passend", pam: "fehlt" })).toBe(0);
  expect(crisprCut({ leitrna: "passend", pam: "vorhanden" })).toBe(95);
  expect(gametes({ crossing: "nein", fehler: "meiose1" }).map((g) => g.count)).toEqual([2, 2, 0, 0]);
  expect(gametes({ crossing: "nein", fehler: "meiose2" }).map((g) => g.count).sort()).toEqual([0, 1, 1, 2]);
});

it("computes Mendelian ratios in the cross lab", () => {
  expect(cross("Aa×Aa", "dominant").classes.map(([, v]) => v)).toEqual([75, 25]);
  expect(cross("Aa×Aa", "intermediaer").classes.map(([, v]) => v)).toEqual([25, 50, 25]);
  // Four separate phenotype classes, so the bars and the ratio both show 9 : 3 : 3 : 1.
  expect(cross("AaBb×AaBb", "dominant").classes.map(([, v]) => v)).toEqual([56.25, 18.75, 18.75, 6.25]);
  expect(cross("AaBb×AaBb", "dominant").ratio).toBe("9 : 3 : 3 : 1");
  expect(cross("AaBb×aabb", "dominant").classes.map(([, v]) => v)).toEqual([25, 25, 25, 25]);
  const dihybridBars = LABS.kreuzung.draw({ kreuzung: "AaBb×AaBb", genwirkung: "dominant" });
  expect(dihybridBars.match(/class="lab-value-bar"/g)).toHaveLength(4);
  for (const text of [">56 %<", ">19 %<", ">6 %<"]) expect(dihybridBars).toContain(text);
  expect(cross("AaBb×AaBb", "dominant").grid.flat()).toHaveLength(16);
  expect(cross("AA×aa", "dominant").classes).toEqual([["dominanter Phänotyp", 100]]);
  expect(cross("AaBb×aabb", "dominant").ratio).toBe("1 : 1 : 1 : 1");
  expect(cross("AA×aa", "dominant").ratio).toBe("alle gleich");
  expect(cross("Aa×Aa", "dominant").ratio).toBe("3 : 1");
  expect(cross("Aa×Aa", "intermediaer").ratio).toBe("1 : 2 : 1");
  expect(cross("Aa×aa", "dominant").ratio).toBe("1 : 1");
});

it("keeps pedigree logic, drift, selection, Hamilton and foraging consistent with the lessons", () => {
  expect(pedigreeConsistent("f1", "ar")).toBe(true);
  expect(pedigreeConsistent("f1", "xr")).toBe(false);
  expect(pedigreeConsistent("f2", "ad")).toBe(true);
  expect(pedigreeConsistent("f2", "ar")).toBe(false);
  expect(pedigreeConsistent("f3", "xr")).toBe(true);
  expect(pedigreeConsistent("f3", "ad")).toBe(false);

  for (const size of [10, 100, 1000]) {
    for (const run of [1, 2, 3]) {
      const path = driftPath(size, run);
      expect(path).toHaveLength(51);
      expect(path.every((p) => p >= 0 && p <= 1)).toBe(true);
    }
  }
  const smallEnds = [1, 2, 3].map((run) => driftPath(10, run)[50]);
  expect(smallEnds.some((p) => p === 0 || p === 1)).toBe(true);

  const start = stats(distribution("stabilisierend", 0));
  expect(start.mean).toBeCloseTo(50, 5);
  expect(stats(distribution("stabilisierend", 20)).sd).toBeLessThan(start.sd);
  expect(stats(distribution("transformierend", 20)).mean).toBeGreaterThan(60);
  expect(stats(distribution("disruptiv", 20)).centreDip).toBe(true);
  expect(stats(distribution("stabilisierend", 20)).centreDip).toBe(false);

  expect(bestTime(2)).toBe(3);
  expect(bestTime(8)).toBe(5);
  expect(rate(10, 2)).toBeLessThan(0.8 * rate(3, 2));

  const help = LABS.hamilton.init();
  applyControl(help, "r", "0.5");
  applyControl(help, "nutzen", 3);
  applyControl(help, "kosten", 1);
  expect(LABS.hamilton.goals(help)[0].met).toBe(true);
  expect(LABS.hamilton.readout(help)).toContain("begünstigt");

  expect(escalation({ ressource: 5, groesse: "gleich" })).toBe(4);
  expect(escalation({ ressource: 5, groesse: "groesser" })).toBe(1);
  expect(offspring(1024, 1)).toBeGreaterThan(200);
  expect(offspring(1024, 1)).toBeLessThan(310);
});
