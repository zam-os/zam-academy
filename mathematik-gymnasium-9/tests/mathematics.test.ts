import { describe, expect, it } from "vitest";
import {
  anglesWithCos,
  anglesWithSin,
  cosD,
  cosineAngle,
  cosineSide,
  discriminant,
  fourFieldTotals,
  heronSequence,
  hypotenuse,
  isRightTriangle,
  isSquare,
  leg,
  lineHyperbola,
  parabolaThrough,
  power,
  powerEquation,
  similarBySides,
  sineSide,
  sinD,
  solveLinearSystem,
  solveQuadratic,
  sqrtBounds,
  sqrtParts,
  tanD,
  triangleExists,
  unionProb,
  vertexFormZeros,
  vertexOf,
} from "../src/curriculum/math";

describe("Quadratwurzeln", () => {
  it("recognises squares, bounds roots and radicizes partially", () => {
    expect(isSquare(144)).toBe(true);
    expect(isSquare(50)).toBe(false);
    expect(sqrtBounds(50)).toEqual([7, 8]);
    expect(sqrtBounds(49)).toEqual([7, 8]);
    expect(sqrtParts(72)).toEqual({ outside: 6, inside: 2 });
    expect(sqrtParts(75)).toEqual({ outside: 5, inside: 3 });
    expect(sqrtParts(102)).toEqual({ outside: 1, inside: 102 });
    expect(sqrtParts(196)).toEqual({ outside: 14, inside: 1 });
  });

  it("runs the Heron iteration towards the root", () => {
    const seq = heronSequence(10, 3, 2);
    expect(seq[1]).toBeCloseTo(19 / 6, 12);
    expect(seq[2]).toBeCloseTo(Math.sqrt(10), 5);
    const thirty = heronSequence(30, 10, 3);
    expect(Math.round(thirty[2] * 100)).toBe(556);
    expect(Math.round(thirty[3] * 100)).toBe(548);
  });
});

describe("Quadratische Funktionen", () => {
  it("solves quadratic equations and finds the vertex", () => {
    expect(solveQuadratic(2, -8, 6)).toEqual([1, 3]);
    expect(solveQuadratic(1, 2, 5)).toEqual([]);
    expect(solveQuadratic(1, -4, 4)).toEqual([2]);
    expect(discriminant(2, -8, 6)).toBe(16);
    expect(vertexOf(2, -8, 6)).toEqual({ x: 2, y: -2 });
    expect(vertexFormZeros(1, -2, -4)).toEqual([0, 4]);
    expect(vertexFormZeros(-1, 1, 0)).toEqual([-1]);
    expect(vertexFormZeros(2, 0, 3)).toEqual([]);
  });

  it("solves a 3×3 system and fits a parabola through three points", () => {
    const sol = solveLinearSystem(
      [
        [1, 1, 1],
        [2, -1, 1],
        [1, 2, -1],
      ],
      [6, 3, 2],
    );
    expect(sol).not.toBeNull();
    expect(sol![0]).toBeCloseTo(1, 12);
    expect(sol![1]).toBeCloseTo(2, 12);
    expect(sol![2]).toBeCloseTo(3, 12);
    expect(solveLinearSystem([[1, 1], [2, 2]], [1, 2])).toBeNull();
    const p = parabolaThrough([
      [0, 3],
      [1, 0],
      [3, 0],
    ])!;
    expect(p.a).toBeCloseTo(1, 12);
    expect(p.b).toBeCloseTo(-4, 12);
    expect(p.c).toBeCloseTo(3, 12);
  });

  it("intersects lines with hyperbolas", () => {
    expect(lineHyperbola(1, 1, 6)).toEqual([-3, 2]);
    expect(lineHyperbola(1, 0, -1)).toEqual([]);
  });
});

describe("Stochastik, Ähnlichkeit, Potenzen", () => {
  it("fills a four-field table and applies the addition rule", () => {
    const t = fourFieldTotals({ ab: 12, aNotB: 18, notAB: 8, notANotB: 12 });
    expect(t).toEqual({ a: 30, b: 20, notA: 20, notB: 30, n: 50, union: 38 });
    expect(unionProb(0.6, 0.4, 0.24)).toBeCloseTo(0.76, 12);
  });

  it("compares triangles and solves power equations", () => {
    expect(similarBySides([3, 4, 5], [10, 6, 8])).toBe(true);
    expect(similarBySides([3, 4, 5], [6, 8, 9])).toBe(false);
    expect(powerEquation(3, -8)[0]).toBeCloseTo(-2, 12);
    expect(powerEquation(4, 16).map((x) => Math.round(x * 1e9) / 1e9)).toEqual([-2, 2]);
    expect(powerEquation(4, -16)).toEqual([]);
    expect(power(2, 10)).toBe(1024);
    expect(power(2, -2)).toBe(0.25);
  });
});

describe("Dreiecke", () => {
  it("uses Pythagoras and its converse", () => {
    expect(hypotenuse(3, 4)).toBe(5);
    expect(leg(13, 5)).toBe(12);
    expect(isRightTriangle(13, 5, 12)).toBe(true);
    expect(isRightTriangle(4, 5, 6)).toBe(false);
    expect(triangleExists(2, 3, 6)).toBe(false);
  });

  it("finds angles and sides with sine, cosine and both laws", () => {
    expect(sinD(30)).toBeCloseTo(0.5, 12);
    expect(cosD(60)).toBeCloseTo(0.5, 12);
    expect(tanD(45)).toBeCloseTo(1, 12);
    expect(anglesWithSin(0.5).map((a) => Math.round(a))).toEqual([30, 150]);
    expect(anglesWithSin(-0.5).map((a) => Math.round(a))).toEqual([210, 330]);
    expect(anglesWithCos(-0.5).map((a) => Math.round(a))).toEqual([120, 240]);
    expect(anglesWithSin(1).map((a) => Math.round(a))).toEqual([90]);
    expect(cosineSide(6, 10, 60)).toBeCloseTo(Math.sqrt(76), 12);
    expect(cosineSide(3, 4, 90)).toBeCloseTo(5, 12);
    expect(cosineAngle(Math.sqrt(76), 6, 10)).toBeCloseTo(60, 9);
    expect(sineSide(10, 30, 90)).toBeCloseTo(20, 12);
  });
});
