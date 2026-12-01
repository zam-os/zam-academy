import { expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
  atmosphereAbsorption,
  closedPressure,
  excites,
  feedbackTotal,
  flaskLosses,
  gasPressure,
  halfpipeShares,
  heatingState,
  heightEnergy,
  HYDROGEN_LINES,
  initialModelState,
  innerEnergy,
  kineticEnergy,
  MODEL_SCENARIOS,
  modelReady,
  modelValues,
  oceanEnergy,
  oceanRise,
  PARAMS,
  powerBalance,
  recordExploration,
  setModelValue,
  spectralRegion,
  speedAt,
  stairPower,
  surfaceTemperature,
  temperatureRise,
  threeResistors,
  transition,
  wallFlux,
  windowFlux,
  yearlyEnergy,
} from "../src/models";
import { renderModel, renderModelOutput } from "../src/ui/models";

/** Text a learner reads: captions and readouts, without SVG coordinates. */
function visibleText(html: string): string {
  return [
    ...html.matchAll(/<figcaption>([\s\S]*?)<\/figcaption>/g),
    ...html.matchAll(/<dd>([\s\S]*?)<\/dd>/g),
    ...html.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g),
  ]
    .map((m) => m[1])
    .join(" ");
}

it.each(LESSONS)(
  "renders finite figures with German numbers and has reachable, initially open goals ($id)",
  (lesson) => {
    const kind = lesson.model;
    const defaults = modelValues(kind, initialModelState());
    expect(recordExploration(kind, [], {})).toEqual([]);
    expect(renderModel(lesson, [], {})).toContain("0 / 2 Ziele");
    const grid = PARAMS[kind].reduce<Record<string, number>[]>(
      (combinations, p) =>
        combinations.flatMap((combo) =>
          Array.from(
            { length: Math.floor((p.max - p.min) / p.step + 0.001) + 1 },
            (_, n) => setModelValue(kind, combo, p.key, p.min + n * p.step),
          ),
        ),
      [{}],
    );
    let achieved: string[] = [];
    for (const setting of grid) {
      achieved = recordExploration(kind, achieved, setting);
      const output = renderModelOutput(kind, { ...defaults, ...setting });
      expect(output).not.toMatch(/NaN|undefined|Infinity/);
      expect(output).toContain('role="img"');
      expect(output).toContain("<figcaption>");
      const text = visibleText(output);
      expect(text, JSON.stringify(setting)).not.toMatch(/\d\.\d/);
      expect(text, JSON.stringify(setting)).not.toMatch(/(^|[\s(])-\d/);
    }
    expect(modelReady(kind, achieved)).toBe(true);
    expect(MODEL_SCENARIOS[kind]).toHaveLength(2);
  },
);

it("uses the values of the lesson examples", () => {
  expect(heightEnergy(50, 3)).toBeCloseTo(1471.5, 6);
  expect(kineticEnergy(0.5, 10)).toBe(25);
  expect(kineticEnergy(0.5, 20)).toBe(100);
  expect(speedAt(5, 0)).toBeCloseTo(9.905, 3);
  expect(speedAt(5, 6)).toBeNull();
  expect(stairPower(60, 3, 4)).toBeCloseTo(441.45, 6);
  expect(stairPower(55, 3.06, 6.5)).toBeCloseTo(254.0, 1);
  // Mixed circuit of the example: R₁ = 10 Ω before 30 Ω ∥ 15 Ω at 12 V.
  const mixed = threeResistors(1, 15);
  expect(mixed.node).toBeCloseTo(6, 9);
  expect(mixed.i[0]).toBeCloseTo(0.6, 9);
  expect(mixed.i[1] + mixed.i[2]).toBeCloseTo(mixed.i[0], 9);
  for (const mode of [0, 1, 2])
    for (const r3 of [5, 20, 60]) {
      const s = threeResistors(mode, r3);
      const sourcePower = 12 * s.total;
      const sum = s.u.reduce((acc, u, n) => acc + u * s.i[n], 0);
      expect(sum).toBeCloseTo(sourcePower, 9);
    }
  for (const mode of [0, 1])
    for (const r2 of [10, 20, 50]) {
      const b = powerBalance(mode, r2);
      expect(b.p1 + b.p2).toBeCloseTo(b.source, 9);
    }
  expect(powerBalance(0, 20).source).toBeCloseTo(1.2, 9);
  expect(powerBalance(1, 30).source).toBeCloseTo(4.8, 9);
  expect(excites(4)).toBe(true);
  expect(excites(3)).toBe(true);
  expect(excites(2)).toBe(false);
  expect(excites(1)).toBe(false);
  const red = transition(1, 1)!;
  expect(red.ev).toBeCloseTo(1.89, 6);
  expect(red.nm).toBeCloseTo(656, 0);
  expect(transition(2, 1)!.nm).toBeCloseTo(486, 0);
  expect(transition(0, 0)!.ev).toBeCloseTo(10.2, 6);
  expect(transition(0, 1)).toBeNull();
  // The same colour names as in the lessons on spectra and energy levels.
  expect(HYDROGEN_LINES.map(spectralRegion)).toEqual([
    "sichtbar, rot",
    "sichtbar, blaugrün",
    "sichtbar, blau",
    "sichtbar, violett",
  ]);
  expect(spectralRegion(transition(0, 0)!.nm)).toBe("Ultraviolett");
  expect(atmosphereAbsorption(0.5, { h2o: 1, co2: 1, o3: 1 })).toBeLessThan(
    0.05,
  );
  expect(atmosphereAbsorption(15, { h2o: 0, co2: 1, o3: 0 })).toBeGreaterThan(
    0.9,
  );
  expect(atmosphereAbsorption(11, { h2o: 1, co2: 1, o3: 1 })).toBeLessThan(
    0.2,
  );
  const tea = innerEnergy(20, 20);
  expect(innerEnergy(40, 20).total).toBeCloseTo(2 * tea.total, 9);
  expect(innerEnergy(10, 100).total).toBeLessThan(tea.total);
  expect(heatingState(0).temperature).toBe(-20);
  expect(heatingState(1).phase).toBe("schmelzen");
  expect(heatingState(5).phase).toBe("sieden");
  expect(heatingState(5).temperature).toBe(100);
  // Melting takes about eight times as long as warming the ice.
  expect(33.4 / 4.2).toBeCloseTo(8, 0);
  expect(gasPressure(20, 2, 300)).toBe(1);
  expect(gasPressure(40, 2, 300)).toBe(2);
  expect(closedPressure(50, 300)).toBe(2);
  expect(closedPressure(100, 330)).toBeCloseTo(1.1, 9);
  expect(temperatureRise(10, 0, 0.4)).toBeCloseTo(5.967, 3);
  expect(temperatureRise(5, 2, 0.4)).toBeGreaterThan(30);
  expect(flaskLosses(1, 1, 1).total).toBeLessThan(flaskLosses(0, 0, 0).total);
  expect(surfaceTemperature(0, 240)).toBeCloseTo(255.07, 1);
  expect(surfaceTemperature(0.8, 240) - 273.15).toBeCloseTo(16.7, 1);
  expect(yearlyEnergy(5, 24)).toBeCloseTo(43.8, 9);
  expect(yearlyEnergy(2, 24)).toBeCloseTo(17.52, 9);
  expect(oceanEnergy(100, 0.1)).toBeCloseTo(41.9, 9);
  expect(oceanRise(1000, 0.5)).toBeCloseTo(10, 9);
  expect(feedbackTotal(1, 0.5)).toBeCloseTo(2, 9);
  expect(feedbackTotal(1, -0.4)).toBeCloseTo(0.714, 3);
  expect(wallFlux(0)).toBeCloseTo(500, 9);
  expect(wallFlux(12)).toBeCloseTo(58.82, 2);
  expect(wallFlux(20)).toBeLessThan(windowFlux());
  expect(wallFlux(18)).toBeGreaterThan(windowFlux());
  const pipe = halfpipeShares(100, 1);
  expect(pipe.potential + pipe.kinetic + pipe.inner).toBeCloseTo(100, 9);
  for (let pos = 0; pos <= 100; pos += 5)
    for (const friction of [0, 1]) {
      const s = halfpipeShares(pos, friction);
      expect(s.potential + s.kinetic + s.inner).toBeCloseTo(100, 9);
    }
});

it("names the wavelength it computes and calls the infinite sum a limit", () => {
  // The caption reads the absorption at the wavelength it names.
  const atmosphere = visibleText(
    renderModelOutput("atmosphaere", { h2o: 1, co2: 1, o3: 1 }),
  );
  expect(atmosphere).toContain(
    `bei 11 µm absorbieren sie zusammen etwa ${Math.round(100 * atmosphereAbsorption(11, { h2o: 1, co2: 1, o3: 1 }))} %`,
  );
  // The bars show the first rounds; the last bar is the limit, not their sum.
  const feedback = visibleText(
    renderModelOutput("rueckkopplung", { dt0: 1, f: 0.5 }),
  );
  expect(feedback).toContain("Grenzwert");
  expect(feedback).not.toContain("Summe");
  expect(feedback).toContain("dem Grenzwert 2 K");
});
