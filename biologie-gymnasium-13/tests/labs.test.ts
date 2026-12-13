import { expect, it } from "vitest";
import { applyControl, type LabControl, type LabState, type LabValue } from "../src/labs/core";
import { LABS, trackedGoals } from "../src/labs";
import { resting, enzymeRate, fatYield, logistic } from "../src/labs/models";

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
      expect(def.readout(state)).not.toMatch(/NaN|undefined|Infinity/);
      def.goals(state).forEach((goal, index) => {
        if (goal.met) reachable.add(index);
      });
    }
    expect(reachable.size).toBe(3);
  },
);

it("remembers goals after moving to another setting", () => {
  const def = LABS.synapse,
    state = def.init();
  state.reiz = "ja";
  expect(trackedGoals(def, state).map((g) => g.met)).toEqual([true, false, false]);
  state.reiz = "nein";
  state.rezeptor = "blockiert";
  expect(trackedGoals(def, state).every((g) => g.met)).toBe(true);
});

it("checks membrane, threshold and timing predictions", () => {
  expect(resting(5)).toBeCloseTo(-68.55, 0);
  expect(resting(10)).toBeGreaterThan(resting(5));
  expect(LABS.impuls.readout({ zeit: 1 })).toContain("30 mV");
  expect(LABS.impuls.readout({ zeit: 1, schwach: "ja" })).toContain("−60 mV");
  expect(LABS.summation.readout({ epsp: 18, hemmung: "ja" })).toContain("−58 mV");
  expect(LABS.messung.readout({ cm: 20, ms: 4 })).toContain("50,0 m/s");
  expect(LABS.code.readout({ hz: 40, dauer: 200 })).toContain("8 Impulse");
  expect(LABS.leitung.readout({ cm: 100 })).toContain("500 und 20 ms");
});

it("checks rate limits, carbon and ATP accounting", () => {
  expect(enzymeRate(30, "konk")).toBe(50);
  expect(enzymeRate(1e8, "nicht")).toBeCloseTo(50);
  expect(enzymeRate(1e8, "konk")).toBeCloseTo(100);
  expect(LABS.licht.readout({ licht: 100, reich: "nein" })).toContain("45 %");
  expect(LABS.calvin.readout({ co2: 6 })).toContain("18 ATP und 12 NADPH");
  expect(LABS.gaerung.readout({ n: 3, alk: "ja" })).toContain("6 Ethanol und 6 CO₂");
  expect([16, 18].map(fatYield)).toEqual([106, 120]);
});

it("checks density dependence, recapture limits and cost accounting", () => {
  expect(logistic(0, 200)).toBe(10);
  expect(logistic(100, 200)).toBeCloseTo(200);
  expect(LABS.wiederfang.readout({ m: 0 })).toContain("kein endlicher");
  expect(LABS.wiederfang.readout({ m: 6 })).toContain("300 Tiere");
  expect(LABS.management.readout({ jahre: 10, hoch: "ja" })).toContain("−10.000 €");
});

it.each([
  ["nein", "frei", "kein Transmitter freigesetzt", false, false],
  ["nein", "blockiert", "kein Transmitter freigesetzt", false, false],
  ["ja", "frei", "Zielmembran depolarisiert", true, true],
  ["ja", "blockiert", "löst keine Antwort aus", true, false],
] as const)(
  "matches synaptic release and response for %s / %s",
  (reiz, rezeptor, text, release, response) => {
    const state = { reiz, rezeptor };
    const drawing = LABS.synapse.draw(state);
    expect(LABS.synapse.readout(state)).toContain(text);
    expect(drawing.includes('class="free-transmitter"')).toBe(release);
    const widths = [...drawing.matchAll(/class="lab-value-bar"[^>]*width="([0-9.]+)"/g)];
    expect(widths.map((match) => Number(match[1]) > 0)).toEqual([release, response]);
  },
);
