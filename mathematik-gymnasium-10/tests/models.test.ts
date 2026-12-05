import { describe, expect, it } from "vitest";
import { exponential, logarithm } from "../src/curriculum/stage-1-wachstum";
import {
  monteCarlo,
  simulation,
  stripEstimate,
  twoColors,
} from "../src/curriculum/stage-2-zufall";
import {
  cosine,
  normalized,
  radians,
  sine,
  wave,
} from "../src/curriculum/stage-3-sinus";
import { factored, mixed } from "../src/curriculum/stage-4-polynome";
import {
  coneSlant,
  coneVolume,
  polygonArea,
  sectorAngle,
  sphereArea,
  sphereVolume,
} from "../src/curriculum/stage-5-raum";

describe("Worked examples and model invariants", () => {
  it("uses equal growth steps, obtains the logarithm and solves thresholds", () => {
    expect(exponential(100, 1.1, 2)).toBeCloseTo(121);
    expect(exponential(-2, 2, 1)).toBe(-4);
    expect(logarithm(2, 6)).toBeCloseTo(2.585);
    expect(4 * logarithm(0.5, 10 / 80)).toBeCloseTo(12);
  });

  it("matches the two-stage urn calculation and seeded probability experiments", () => {
    expect(twoColors(3, 2, 0)).toBeCloseTo(0.6);
    expect(twoColors(3, 2, 1)).toBeCloseTo(0.48);
    const trials = 5000;
    expect(simulation(0, trials) + simulation(1, trials)).toBe(trials);
    expect(simulation(1, trials) / trials).toBeCloseTo(2 / 3, 1);
    expect((4 * monteCarlo(trials).hits) / trials).toBeCloseTo(Math.PI, 1);
    expect(stripEstimate(2)).toBeCloseTo(3.259);
    expect(stripEstimate(32)).toBeCloseTo(Math.PI, 2);
  });

  it("preserves angles, wave extrema, and timing under the stated conventions", () => {
    expect(radians(120) * 30).toBeCloseTo(20 * Math.PI);
    expect(normalized(390)).toBe(30);
    expect(sine(-30)).toBeCloseTo(-sine(30));
    expect(cosine(-30)).toBeCloseTo(cosine(30));
    expect(wave(-45, 2, 2, 45, 3)).toBeCloseTo(3);
    expect(wave(0, 2, 2, 45, 3)).toBeCloseTo(5);
    expect(wave(90, 2, 2, 45, 3)).toBeCloseTo(1);
    expect(10 + 8 * cosine((360 * 30) / 40)).toBeCloseTo(10);
  });

  it("models roots and symmetry, and agrees with the exact geometry examples", () => {
    expect(factored(1, -2, 1, -3, 2, 1)).toBeCloseTo(0);
    expect(factored(0.9, -2, 1, -3, 2, 1)).toBeLessThan(0);
    expect(factored(1.1, -2, 1, -3, 2, 1)).toBeLessThan(0);
    expect(mixed(2, 0, -2, 0)).toBe(-mixed(-2, 0, -2, 0));
    expect(coneSlant(6, 8)).toBe(10);
    expect(sectorAngle(6, 8)).toBeCloseTo(216);
    expect(coneVolume(6, 8)).toBeCloseTo(96 * Math.PI);
    expect(polygonArea(6, 32)).toBeLessThan(Math.PI * 36);
    expect(sphereVolume(6)).toBeCloseTo(8 * sphereVolume(3));
    expect(sphereArea(6)).toBeCloseTo(4 * sphereArea(3));
  });
});
