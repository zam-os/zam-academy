import { fmt, point, shifted, sum, vertexForm } from "../exercises/format";
import type { LabValues, Stage2Kind } from "../model/types";
import {
  arrow,
  circle,
  clipped,
  close,
  handle,
  infoBox,
  type LabView,
  open,
  Plot,
  rect,
  text,
} from "./svg";

/**
 * The lab drawings of Etappe 2 (ganzrationale Funktionen) and the pure model
 * functions the lessons, their labs and their tasks share.
 */

// ─── Modellfunktionen ───────────────────────────────────────────────────────

/** The superscript digits for the exponents 1 to 4. */
const SUP = ["¹", "²", "³", "⁴"];

/** The exponent digits of a factor power, e.g. 3 → "³". */
const POW = ["", "¹", "²", "³", "⁴"];

/** The superscript of any exponent: 4 → "⁴", 12 → "¹²". */
export function superscript(exponent: number): string {
  const digits = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
  return String(exponent)
    .split("")
    .map((digit) => digits[Number(digit)])
    .join("");
}

/** A coefficient list [a₀, a₁, …] as a term: "x⁴ − 2x³ + x − 1". */
export function polyTerm(coeffs: number[], digits = 2, variable = "x"): string {
  const parts: Array<[number, string]> = [];
  for (let d = coeffs.length - 1; d >= 1; d--) {
    const c = coeffs[d] ?? 0;
    if (c !== 0) parts.push([c, d === 1 ? variable : `${variable}${superscript(d)}`]);
  }
  const c0 = coeffs[0] ?? 0;
  if (c0 !== 0) parts.push([c0, ""]);
  return sum(parts, digits);
}

/** The degree of a polynomial; −1 for the zero polynomial. */
export function polyDegree(coeffs: number[]): number {
  for (let d = coeffs.length - 1; d >= 0; d--) {
    if ((coeffs[d] ?? 0) !== 0) return d;
  }
  return -1;
}

/** The value of the polynomial at x (Horner). */
export function polyValue(coeffs: number[], x: number): number {
  let y = 0;
  for (let d = coeffs.length - 1; d >= 0; d--) y = y * x + (coeffs[d] ?? 0);
  return y;
}

/** The even part of a term: the part with even exponents. */
export function evenPart(coeffs: number[]): number[] {
  return coeffs.map((c, d) => (d % 2 === 0 ? c : 0));
}

/** The odd part of a term: the part with odd exponents. */
export function oddPart(coeffs: number[]): number[] {
  return coeffs.map((c, d) => (d % 2 === 1 ? c : 0));
}

/** A value on the grid of a slider (min, step), as the engine clamps it. */
export function snapToStep(value: number, min: number, step: number): number {
  const steps = Math.round((value - min) / step);
  return Number((min + steps * step).toFixed(6));
}

/** The factor in front of a product: "" for 1, "−" for −1, else "2 · ". */
export function factorText(a: number): string {
  if (a === 1) return "";
  if (a === -1) return "−";
  return `${fmt(a)} · `;
}

/** The factored form of a term: a·(x − r₁)²·(x − r₂). */
export function factoredTerm(a: number, factors: Array<{ r: number; mult: number }>): string {
  let out = factorText(a);
  for (const factor of factors) {
    const base = shifted(factor.r);
    const power = factor.mult <= 1 ? "" : `${POW[factor.mult]}`;
    out += `${base === "x" ? `x${power}` : `${base}${power}`}`;
  }
  return out;
}

/** "einfach", "doppelt" or "dreifach": the multiplicity of a zero. */
export function multiplicityText(mult: number): string {
  if (mult <= 1) return "einfach";
  if (mult === 2) return "doppelt";
  if (mult === 3) return "dreifach";
  return `${mult}fach`;
}

/** The zeros of a term with their multiplicities, sorted. */
export function zeroList(roots: number[]): Array<{ x: number; mult: number }> {
  const counts = new Map<number, number>();
  for (const r of roots) counts.set(r, (counts.get(r) ?? 0) + 1);
  return [...counts.entries()]
    .map(([x, mult]) => ({ x, mult }))
    .sort((p, q) => p.x - q.x);
}

/** The sign of a·∏(x − rᵢ) on the intervals between the zeros (zeros.length + 1 signs). */
export function signIntervals(zeros: Array<{ x: number; mult: number }>, a: number): number[] {
  const signs: number[] = [];
  let sign = a < 0 ? -1 : 1;
  for (let i = 0; i <= zeros.length; i++) {
    signs.push(sign);
    const zero = zeros[i];
    if (zero) sign = zero.mult % 2 === 0 ? sign : -sign;
  }
  return signs;
}

/** A piece of a solution set: an interval with open or closed ends. */
export interface Piece {
  lo: number;
  hi: number;
  loClosed: boolean;
  hiClosed: boolean;
}

/** The pieces of the solution set for one sign and one relation. */
export function solutionPieces(
  zeros: Array<{ x: number; mult: number }>,
  signs: number[],
  selected: number,
  withEquality: boolean,
): Piece[] {
  const pieces: Piece[] = [];
  for (let i = 0; i < signs.length; i++) {
    if (signs[i] !== selected) continue;
    const lo = i === 0 ? Number.NEGATIVE_INFINITY : zeros[i - 1].x;
    const hi = i === signs.length - 1 ? Number.POSITIVE_INFINITY : zeros[i].x;
    pieces.push({ lo, hi, loClosed: false, hiClosed: false });
  }
  if (withEquality) {
    for (const zero of zeros) {
      let touches = false;
      for (const piece of pieces) {
        if (piece.lo === zero.x) {
          piece.loClosed = true;
          touches = true;
        }
        if (piece.hi === zero.x) {
          piece.hiClosed = true;
          touches = true;
        }
      }
      if (!touches) {
        pieces.push({ lo: zero.x, hi: zero.x, loClosed: true, hiClosed: true });
      }
    }
  }
  return mergePieces(pieces);
}

/** Sorts the pieces and merges those that touch. */
export function mergePieces(pieces: Piece[]): Piece[] {
  const sorted = [...pieces].sort((p, q) => p.lo - q.lo || p.hi - q.hi);
  const merged: Piece[] = [];
  for (const piece of sorted) {
    const last = merged[merged.length - 1];
    if (!last) {
      merged.push({ ...piece });
      continue;
    }
    const touches = piece.lo < last.hi || (piece.lo === last.hi && (piece.loClosed || last.hiClosed));
    if (touches) {
      last.hi = piece.hi;
      last.hiClosed = piece.hiClosed;
    } else {
      merged.push({ ...piece });
    }
  }
  return merged;
}

/** One interval as the German school writes it: "(−1; 3]" or "[0; ∞)". */
export function pieceText(piece: Piece, digits = 2): string {
  const lo = piece.lo === Number.NEGATIVE_INFINITY ? "−∞" : fmt(piece.lo, digits);
  const hi = piece.hi === Number.POSITIVE_INFINITY ? "∞" : fmt(piece.hi, digits);
  const left = piece.loClosed ? `[${lo}` : `(${lo}`;
  const right = piece.hiClosed ? `${hi}]` : `${hi})`;
  return `${left}; ${right}`;
}

/** The solution set as text: "L = (−∞; −3) ∪ (−1; 1)" or "L = { }". */
export function solutionText(pieces: Piece[], digits = 2): string {
  if (pieces.length === 0) return "L = { }";
  return `L = ${pieces.map((piece) => pieceText(piece, digits)).join(" ∪ ")}`;
}

/** The real roots of x³ + A·x + B = 0 (the depressed cubic). */
export function depressedCubic(A: number, B: number): { roots: number[]; multiple: boolean } {
  if (A === 0) {
    if (B === 0) return { roots: [0], multiple: true };
    return { roots: [-Math.cbrt(B)], multiple: false };
  }
  const disc = -(4 * A ** 3 + 27 * B ** 2);
  const scale = Math.abs(4 * A ** 3) + Math.abs(27 * B ** 2);
  if (disc > 1e-12 * Math.max(1, scale)) {
    // Three real roots: the trigonometric solution of the casus irreducibilis.
    const arg = Math.min(1, Math.max(-1, ((3 * B) / (2 * A)) * Math.sqrt(-3 / A)));
    const phi = Math.acos(arg);
    const radius = 2 * Math.sqrt(-A / 3);
    const roots = [0, 1, 2].map((k) => radius * Math.cos((phi - 2 * Math.PI * k) / 3));
    return { roots: roots.sort((p, q) => p - q), multiple: false };
  }
  if (Math.abs(disc) <= 1e-12 * Math.max(1, scale)) {
    // A double and a simple root (or one triple root).
    const double = (-3 * B) / (2 * A);
    const simple = (3 * B) / A;
    const roots = double === simple ? [double] : [double, simple];
    return { roots: roots.sort((p, q) => p - q), multiple: true };
  }
  // One real root: Cardano.
  const half = B / 2;
  const rad = Math.sqrt(half * half + (A / 3) ** 3);
  return { roots: [Math.cbrt(-half + rad) + Math.cbrt(-half - rad)], multiple: false };
}

/** The zeros of a term with their multiplicities, as the lab of Etappe 2 shows them. */
export interface LabZero {
  x: number;
  mult: number;
}

/** The model of the flood lab (Etappe 2, Lektion 8). */
export interface FloodModel {
  /** The time of the highest water level. */
  tMax: number;
  /** The highest water level. */
  hMax: number;
  /** The time at which the level is back at its normal value. */
  back: number;
}

/**
 * The water level h(t) = c·t·(T − t)·(1 − t/S) of the flood lab: it starts at
 * the normal level, rises to its highest point and returns at t = S.
 */
export function floodModel(c: number, T: number, S: number): FloodModel {
  const tMax = (S + T - Math.sqrt(S * S - S * T + T * T)) / 3;
  const hMax = c * tMax * (T - tMax) * (1 - tMax / S);
  return { tMax, hMax, back: S };
}

/** The coefficients [a₀, a₁, a₂, a₃] of the water level of the flood lab. */
export function floodCoefficients(c: number, T: number, S: number): number[] {
  return [0, c * T, -c * (1 + T / S), c / S];
}

/** The zeros of the parameter lab (Etappe 2, Lektion 9) with their multiplicities. */
export function paramRoots(a: number, b: number): LabZero[] {
  const roots: LabZero[] = [{ x: 0, mult: 1 }];
  const disc = a * a - 4 * b;
  if (disc > 1e-12) {
    const r = Math.sqrt(disc);
    roots.push({ x: (a - r) / 2, mult: 1 }, { x: (a + r) / 2, mult: 1 });
  } else if (Math.abs(disc) <= 1e-12) {
    roots.push({ x: a / 2, mult: 2 });
  }
  return roots.sort((p, q) => p.x - q.x);
}

/** A critical point of the parameter lab: a maximum, a minimum or a stationary point. */
export interface ParamPoint {
  x: number;
  y: number;
  kind: "H" | "T" | "Terrasse";
}

/** The critical points of f(x) = x³ − a·x² + b·x. */
export function paramCritical(a: number, b: number): ParamPoint[] {
  const f = (x: number) => x ** 3 - a * x ** 2 + b * x;
  const disc = a * a - 3 * b;
  if (disc < -1e-12) return [];
  if (Math.abs(disc) <= 1e-12) {
    // One critical point without a change of sign: no extremum.
    return [{ x: a / 3, y: f(a / 3), kind: "Terrasse" }];
  }
  const r = Math.sqrt(disc);
  const x1 = (a - r) / 3;
  const x2 = (a + r) / 3;
  const points: ParamPoint[] = [
    { x: x1, y: f(x1), kind: "H" },
    { x: x2, y: f(x2), kind: "T" },
  ];
  // A zero of even multiplicity is a stationary point, not an extremum.
  const roots = paramRoots(a, b);
  for (const point of points) {
    const root = roots.find((zero) => Math.abs(zero.x - point.x) < 1e-9);
    if (root && root.mult === 2) point.kind = "Terrasse";
  }
  return points;
}

// ─── Zeichenhilfen ──────────────────────────────────────────────────────────

/** A line of text on a soft panel in the upper left of the plot. */
function panel(plot: Plot, lines: Array<[string, string]>): string {
  return infoBox(plot.box.x + 14, plot.box.y + 22, lines, "start");
}

/** A point label in the drawing, e.g. "P(2 | −1)". */
function pointLabel(name: string, x: number, y: number, digits = 2): string {
  return `${name}${point(x, y, digits)}`;
}

// ─── g1: Grad, Koeffizienten, Absolutglied ──────────────────────────────────

const g1Plot = (): Plot => new Plot(-3, 3, -6, 6);

/** The coefficients [a₀, …, a₄] of the degree lab. */
export function degreeCoefficients(v: LabValues): number[] {
  return [v.a0, v.a1, v.a2, v.a3, v.a4];
}

function degreeView(v: LabValues): string {
  const plot = g1Plot();
  const coeffs = degreeCoefficients(v);
  const degree = polyDegree(coeffs);
  const f = (x: number) => polyValue(coeffs, x);
  let out = open("Der Graph einer ganzrationalen Funktion mit Grad, Leitkoeffizient und Absolutglied");
  out += plot.clip("clip-degree") + plot.grid(1, 1);
  out += clipped("clip-degree", plot.graph(f, "lab-curve"));
  const P = plot.P(0, v.a0);
  out += circle(P.x, P.y, 5, "lab-point-a");
  out += text(P.x + 10, P.y - 8, `(0 | ${fmt(v.a0)})`, "lab-text-small");
  const lines: Array<[string, string]> = [
    [`f(x) = ${polyTerm(coeffs)}`, "lab-text lab-text-big"],
    [degree < 0 ? "Nullpolynom: Grad nicht definiert" : `Grad ${degree}`, "lab-text"],
    [
      degree > 0 ? `Leitkoeffizient a${SUP[degree - 1]} = ${fmt(coeffs[degree])}` : "kein Leitkoeffizient",
      "lab-text-muted",
    ],
    [`Absolutglied a₀ = ${fmt(v.a0)}`, "lab-text-muted"],
  ];
  out += panel(plot, lines);
  out += handle("null", P.x, P.y, "Schnittpunkt mit der y-Achse: Absolutglied ändern");
  out += close();
  return out;
}

// ─── g2: Nullstellen und Vielfachheit ───────────────────────────────────────

const g2Plot = (): Plot => new Plot(-5, 5, -6, 6, { x: 20, y: 44, w: 480, h: 250 });

/** The coefficients of the factorised term of the multiplicity lab. */
export function multiplicityCoefficients(v: LabValues): number[] {
  // (x − r₁)^{m₁}(x − r₂)^{m₂} by repeated multiplication
  let product = [1];
  for (let k = 0; k < v.m1; k++) product = multiplyLinear(product, -v.r1);
  for (let k = 0; k < v.m2; k++) product = multiplyLinear(product, -v.r2);
  return product.map((c) => c * v.a);
}

/** Multiplies a coefficient list by (x + c). */
function multiplyLinear(coeffs: number[], c: number): number[] {
  const out = new Array<number>(coeffs.length + 1).fill(0);
  for (let d = 0; d < coeffs.length; d++) {
    out[d] += coeffs[d] * c;
    out[d + 1] += coeffs[d];
  }
  return out;
}

/** The zero of the factorised term that the domain leaves out. */
export function excludedZero(v: LabValues): number | null {
  if (v.dom === 1) return v.r1;
  if (v.dom === 2) return v.r2;
  return null;
}

function multiplicityView(v: LabValues): string {
  const plot = g2Plot();
  const zeros: LabZero[] = zeroList([v.r1, v.r2]);
  const excluded = excludedZero(v);
  const f = (x: number) => v.a * (x - v.r1) ** v.m1 * (x - v.r2) ** v.m2;
  let out = open("Ein Polynom in faktorisierter Form mit seinen Nullstellen und ihrer Vielfachheit");
  out += plot.clip("clip-multi") + plot.grid(1, 1);
  out += clipped("clip-multi", plot.graph(f, "lab-curve"));
  for (const zero of zeros) {
    if (!plot.contains(zero.x, 0)) continue;
    const P = plot.P(zero.x, 0);
    const outOfDomain = excluded !== null && Math.abs(excluded - zero.x) < 1e-9;
    out += circle(P.x, P.y, outOfDomain ? 6 : 6, outOfDomain ? "lab-dot-small" : "lab-point-ok");
    out += text(P.x, P.y - 10, `${fmt(zero.x)} (${multiplicityText(zero.mult)})`, "lab-text-small", "middle");
  }
  // The sign of the term on the intervals between the zeros.
  const signs = signIntervals(zeros, v.a);
  const stripY = 312;
  for (let i = 0; i < signs.length; i++) {
    const lo = i === 0 ? plot.xmin : zeros[i - 1].x;
    const hi = i === signs.length - 1 ? plot.xmax : zeros[i].x;
    out += rect(plot.X(lo), stripY, plot.X(hi) - plot.X(lo), 10, signs[i] > 0 ? "lab-bar-ok" : "lab-bar-bad");
  }
  for (const zero of zeros) {
    out += text(plot.X(zero.x), stripY + 26, fmt(zero.x), "lab-text-tick", "middle");
  }
  const lines: Array<[string, string]> = [
    [`f(x) = ${factoredTerm(v.a, zeros.map((zero) => ({ r: zero.x, mult: zero.mult })))}`, "lab-text lab-text-big"],
    [`= ${polyTerm(multiplicityCoefficients(v))}`, "lab-text-muted"],
    [
      excluded === null ? "𝔻 = ℝ" : `𝔻 = ℝ \\ {${fmt(excluded)}}`,
      "lab-text-muted",
    ],
  ];
  out += panel(plot, lines);
  out += close();
  return out;
}

// ─── g3: Die drei Darstellungsformen ───────────────────────────────────────

const g3Plot = (): Plot => new Plot(-5, 5, -10, 10);

/** The factor a of the form lab, from the point P on the graph. */
export function factorFromPoint(v: LabValues): { a: number; ok: boolean } {
  const m2 = v.vief === 2 ? 2 : 1;
  const denominator = (v.px - v.r1) * (v.px - v.r2) ** m2;
  if (denominator === 0) return { a: 0, ok: false };
  return { a: v.py / denominator, ok: true };
}

/** The coefficients of the form lab. */
export function formCoefficients(v: LabValues): number[] {
  const { a, ok } = factorFromPoint(v);
  if (!ok) return [0, 0, 0, 0];
  const m2 = v.vief === 2 ? 2 : 1;
  let product = [1];
  product = multiplyLinear(product, -v.r1);
  for (let k = 0; k < m2; k++) product = multiplyLinear(product, -v.r2);
  return product.map((c) => c * a);
}

function formView(v: LabValues): string {
  const plot = g3Plot();
  const coeffs = formCoefficients(v);
  const { a, ok } = factorFromPoint(v);
  const degree = polyDegree(coeffs);
  const f = (x: number) => polyValue(coeffs, x);
  let out = open("Ein Term aus Nullstellen und einem Punkt, in allen drei Darstellungsformen");
  out += plot.clip("clip-forms") + plot.grid(1, 1);
  if (ok) out += clipped("clip-forms", plot.graph(f, "lab-curve"));
  for (const r of [v.r1, v.r2]) {
    if (!plot.contains(r, 0)) continue;
    const Z = plot.P(r, 0);
    out += circle(Z.x, Z.y, 6, "lab-point-ok");
    out += text(Z.x, Z.y - 10, fmt(r), "lab-text-small", "middle");
  }
  const P = plot.P(v.px, v.py);
  out += circle(P.x, P.y, 6, "lab-point-a");
  out += text(P.x + 10, P.y - 8, pointLabel("P", v.px, v.py), "lab-text-small");
  const factors = [{ r: v.r1, mult: 1 }, { r: v.r2, mult: v.vief === 2 ? 2 : 1 }];
  const lines: Array<[string, string]> = ok
    ? [
        [`f(x) = ${factoredTerm(a, factors)}`, "lab-text lab-text-big"],
        [`= ${polyTerm(coeffs)}`, "lab-text lab-text-muted"],
        [
          degree === 2
            ? `= ${vertexForm(coeffs[2], -coeffs[1] / (2 * coeffs[2]), coeffs[0] - (coeffs[1] * coeffs[1]) / (4 * coeffs[2]))}`
            : `Grad ${degree}: keine Scheitelform`,
          "lab-text lab-text-muted",
        ],
      ]
    : [
        ["P liegt auf einer Nullstelle", "lab-text lab-text-bad"],
        ["a ist nicht eindeutig bestimmt", "lab-text lab-text-bad"],
      ];
  out += panel(plot, lines);
  out += handle("r1", plot.P(v.r1, 0).x, plot.P(v.r1, 0).y, "Erste Nullstelle verschieben", "lab-handle lab-handle-b");
  out += handle("r2", plot.P(v.r2, 0).x, plot.P(v.r2, 0).y, "Zweite Nullstelle verschieben", "lab-handle lab-handle-b");
  out += handle("P", P.x, P.y, "Punkt P auf dem Graphen");
  out += close();
  return out;
}

// ─── g4: Schnittpunkte zweier Polynome ──────────────────────────────────────

const g4Plot = (): Plot => new Plot(-3, 3, -8, 8);

/** The two terms of the intersection lab: f(x) = x³ + p and g(x) = −x³ + q·x + r. */
export function intersectTerms(v: LabValues): { f: (x: number) => number; g: (x: number) => number } {
  return {
    f: (x: number) => x ** 3 + v.p,
    g: (x: number) => -(x ** 3) + v.q * x + v.r,
  };
}

/** The common points of the two graphs: the roots of f − g. */
export function commonPoints(v: LabValues): { roots: number[]; multiple: boolean } {
  return depressedCubic(-v.q / 2, (v.p - v.r) / 2);
}

function intersectView(v: LabValues): string {
  const plot = g4Plot();
  const { f, g } = intersectTerms(v);
  const info = commonPoints(v);
  let out = open("Zwei ganzrationale Funktionen und ihre gemeinsamen Punkte");
  out += plot.clip("clip-intersect") + plot.grid(1, 1);
  out += clipped("clip-intersect", plot.graph(f, "lab-curve") + plot.graph(g, "lab-curve-2"));
  for (const x of info.roots) {
    const y = f(x);
    if (!plot.contains(x, y)) continue;
    const P = plot.P(x, y);
    out += circle(P.x, P.y, 6, "lab-point-ok");
    out += text(P.x + 9, P.y - 8, point(x, y), "lab-text-small");
  }
  const fText = `x³${v.p === 0 ? "" : ` ${v.p > 0 ? "+" : "−"} ${fmt(Math.abs(v.p))}`}`;
  const qText = v.q === 0 ? "" : v.q === 1 ? "x" : `${fmt(v.q)}·x`;
  const gText = `−x³${qText === "" ? "" : ` ${v.q > 0 ? "+" : "−"} ${qText}`}${v.r === 0 ? "" : ` ${v.r > 0 ? "+" : "−"} ${fmt(Math.abs(v.r))}`}`;
  const lines: Array<[string, string]> = [
    [`f(x) = ${fText}`, "lab-text"],
    [`g(x) = ${gText}`, "lab-text"],
    [`f − g = ${polyTerm([v.p - v.r, -v.q, 0, 2])}`, "lab-text-muted"],
    [commonKind(info), "lab-text lab-text-big"],
  ];
  out += panel(plot, lines);
  out += close();
  return out;
}

/** What the common points mean: crossing, touching or a mix. */
export function commonKind(info: { roots: number[]; multiple: boolean }): string {
  if (info.roots.length === 3) return "drei gemeinsame Punkte";
  if (info.roots.length === 2) {
    return info.multiple ? "eine Berührstelle und ein Schnittpunkt" : "zwei gemeinsame Punkte";
  }
  if (info.roots.length === 1) {
    return info.multiple ? "eine Berührstelle (dreifache Nullstelle)" : "ein gemeinsamer Punkt";
  }
  return "kein gemeinsamer Punkt";
}

// ─── g5: Symmetrie ──────────────────────────────────────────────────────────

const g5Plot = (): Plot => new Plot(-4, 4, -8, 8);

/** The coefficients [a₀, …, a₄] of the symmetry lab. */
export function symmetryCoefficients(v: LabValues): number[] {
  return [v.c0, v.c1, v.c2, v.c3, v.c4];
}

/** The symmetry of a term: zur y-Achse, zum Ursprung oder keine. */
export function symmetryOf(coeffs: number[]): string {
  const odd = oddPart(coeffs).some((c) => c !== 0);
  const even = evenPart(coeffs).some((c) => c !== 0);
  if (!odd && !even) return "Nullpolynom: zu beiden Achsen symmetrisch";
  if (!odd) return "achsensymmetrisch zur y-Achse";
  if (!even) return "punktsymmetrisch zum Ursprung";
  return "weder noch";
}

function symmetryView(v: LabValues): string {
  const plot = g5Plot();
  const coeffs = symmetryCoefficients(v);
  const f = (x: number) => polyValue(coeffs, x);
  const mirror = (x: number) => polyValue(coeffs, -x);
  let out = open("Ein Graph und sein Spiegelbild an der y-Achse: die Symmetrie ganzrationaler Funktionen");
  out += plot.clip("clip-symmetry") + plot.grid(1, 1);
  out += clipped("clip-symmetry", plot.graph(mirror, "lab-curve-dashed") + plot.graph(f, "lab-curve"));
  const lines: Array<[string, string]> = [
    [`f(x) = ${polyTerm(coeffs)}`, "lab-text lab-text-big"],
    [symmetryOf(coeffs), "lab-text lab-text-c"],
    [`f(−x) = ${polyTerm(coeffs.map((c, d) => (d % 2 === 0 ? c : -c)))}`, "lab-text-muted"],
  ];
  out += panel(plot, lines);
  out += close();
  return out;
}

// ─── g6: Globalverlauf ──────────────────────────────────────────────────────

const g6Plot = (): Plot => new Plot(-5, 5, -8, 8);

/** The behaviour of f(x) = a·xⁿ for x → −∞ and x → +∞. */
export function globalBehaviour(degree: number, a: number): { left: string; right: string } {
  if (degree === 0) return { left: fmt(a), right: fmt(a) };
  if (degree % 2 === 1) {
    return { left: a > 0 ? "−∞" : "∞", right: a > 0 ? "∞" : "−∞" };
  }
  return { left: a > 0 ? "∞" : "−∞", right: a > 0 ? "∞" : "−∞" };
}

/** The term f(x) = a·xⁿ as text: "−2x³", "x²" or "3". */
export function monomialText(degree: number, a: number): string {
  if (degree === 0) return fmt(a);
  const sign = a < 0 ? "−" : "";
  const body = degree === 1 ? "x" : `x${superscript(degree)}`;
  const factor = Math.abs(a) === 1 ? "" : fmt(Math.abs(a));
  return `${sign}${factor}${body}`;
}

/** The way the graph runs, in words. */
export function globalText(degree: number, a: number): string {
  if (degree === 0) return "waagrechte Gerade";
  const { left, right } = globalBehaviour(degree, a);
  const down = (value: string) => (value === "−∞" ? "unten" : "oben");
  return `von links ${down(left)} nach rechts ${down(right)}`;
}

function globalView(v: LabValues): string {
  const plot = g6Plot();
  const degree = v.grad;
  const sign = v.sign;
  const a = sign * v.a;
  const f = (x: number) => a * x ** degree;
  let out = open("Der Globalverlauf einer ganzrationalen Funktion: links und rechts");
  out += plot.clip("clip-global") + plot.grid(1, 1);
  out += clipped("clip-global", plot.graph(f, "lab-curve"));
  const { left, right } = globalBehaviour(degree, a);
  const yLeft = left === "−∞" ? plot.ymin + 1 : left === "∞" ? plot.ymax - 1 : plot.Y(a);
  const yRight = right === "−∞" ? plot.ymin + 1 : right === "∞" ? plot.ymax - 1 : plot.Y(a);
  out += arrow(plot.X(plot.xmin) + 6, yLeft, plot.X(plot.xmin) + 34, yLeft, "lab-axis", 2.5);
  out += arrow(plot.X(plot.xmax) - 6, yRight, plot.X(plot.xmax) - 34, yRight, "lab-axis", 2.5);
  const lines: Array<[string, string]> = [
    [`f(x) = ${monomialText(degree, a)}`, "lab-text lab-text-big"],
    [`Grad ${degree}, a = ${fmt(a)}`, "lab-text"],
    [globalText(degree, a), "lab-text lab-text-c"],
  ];
  out += panel(plot, lines);
  out += close();
  return out;
}

// ─── g7: Ungleichungen ──────────────────────────────────────────────────────

const g7Plot = (): Plot => new Plot(-5, 5, -8, 8, { x: 20, y: 44, w: 480, h: 250 });

/** The zeros of the inequality lab with their multiplicities. */
export function inequalityZeros(v: LabValues): LabZero[] {
  return zeroList([v.r1, v.r2, v.r3, v.r4]);
}

/** The solution set of the inequality lab for the chosen relation. */
export function inequalityPieces(v: LabValues): Piece[] {
  const zeros = inequalityZeros(v);
  const signs = signIntervals(zeros, v.a);
  const selected = v.rel === 0 || v.rel === 1 ? 1 : -1;
  const withEquality = v.rel === 1 || v.rel === 3;
  return solutionPieces(zeros, signs, selected, withEquality);
}

/** The relation of the inequality lab as text: "f(x) > 0". */
export function relationText(rel: number): string {
  return ["f(x) > 0", "f(x) ≥ 0", "f(x) < 0", "f(x) ≤ 0"][rel] ?? "f(x) > 0";
}

function inequalityView(v: LabValues): string {
  const plot = g7Plot();
  const zeros = inequalityZeros(v);
  const signs = signIntervals(zeros, v.a);
  const pieces = inequalityPieces(v);
  const f = (x: number) =>
    v.a * (x - v.r1) * (x - v.r2) * (x - v.r3) * (x - v.r4);
  let out = open("Ein Polynom mit Vorzeichentabelle und der Lösungsmenge der Ungleichung");
  out += plot.clip("clip-ineq") + plot.grid(1, 1);
  out += clipped("clip-ineq", plot.graph(f, "lab-curve"));
  for (const zero of zeros) {
    if (!plot.contains(zero.x, 0)) continue;
    const Z = plot.P(zero.x, 0);
    out += circle(Z.x, Z.y, 5, "lab-point-ok");
    out += text(Z.x, Z.y - 9, fmt(zero.x), "lab-text-small", "middle");
  }
  // The solution set along the x-axis.
  for (const piece of pieces) {
    const lo = piece.lo === Number.NEGATIVE_INFINITY ? plot.xmin : piece.lo;
    const hi = piece.hi === Number.POSITIVE_INFINITY ? plot.xmax : piece.hi;
    out += rect(plot.X(lo), plot.Y(0) - 4, Math.max(2, plot.X(hi) - plot.X(lo)), 8, "lab-bar-ok");
  }
  const stripY = 312;
  for (let i = 0; i < signs.length; i++) {
    const lo = i === 0 ? plot.xmin : zeros[i - 1].x;
    const hi = i === signs.length - 1 ? plot.xmax : zeros[i].x;
    out += rect(plot.X(lo), stripY, plot.X(hi) - plot.X(lo), 10, signs[i] > 0 ? "lab-bar-ok" : "lab-bar-bad");
  }
  for (const zero of zeros) {
    out += text(plot.X(zero.x), stripY + 26, fmt(zero.x), "lab-text-tick", "middle");
  }
  const lines: Array<[string, string]> = [
    [`f(x) = ${factoredTerm(v.a, zeros.map((zero) => ({ r: zero.x, mult: zero.mult })))}`, "lab-text lab-text-big"],
    [relationText(v.rel), "lab-text lab-text-c"],
    [solutionText(pieces), "lab-text lab-text-muted"],
  ];
  out += panel(plot, lines);
  out += close();
  return out;
}

// ─── g8: Sachkontext ────────────────────────────────────────────────────────

const g8Plot = (): Plot => new Plot(0, 14, -2, 12, { x: 20, y: 44, w: 480, h: 250 });

function contextView(v: LabValues): string {
  const plot = g8Plot();
  const coeffs = floodCoefficients(v.c, v.T, v.S);
  const model = floodModel(v.c, v.T, v.S);
  const f = (x: number) => polyValue(coeffs, x);
  let out = open("Der Pegelstand eines Flusses nach einem Starkregen");
  out += plot.clip("clip-flood") + plot.grid(1, 1);
  const visible = (x: number) => x >= 0 && x <= v.S;
  out += clipped("clip-flood", plot.graph((x) => (visible(x) ? f(x) : Number.NaN), "lab-curve"));
  const peak = plot.P(model.tMax, model.hMax);
  if (plot.contains(model.tMax, model.hMax)) {
    out += circle(peak.x, peak.y, 6, "lab-point-ok");
    out += text(peak.x + 10, peak.y - 8, `Höchststand ${fmt(model.hMax, 2)} dm`, "lab-text-small");
  }
  for (const x of [0, v.S]) {
    const Z = plot.P(x, 0);
    if (!plot.contains(x, 0)) continue;
    out += circle(Z.x, Z.y, 5, "lab-point-a");
    out += text(Z.x, Z.y - 9, `t = ${fmt(x)}`, "lab-text-small", "middle");
  }
  const lines: Array<[string, string]> = [
    [`h(t) = ${polyTerm(coeffs, 3, "t")}`, "lab-text lab-text-big"],
    [`Höchststand ${fmt(model.hMax, 2)} dm bei t = ${fmt(model.tMax, 2)} h`, "lab-text lab-text-c"],
    [`𝔻 = [0; ${fmt(v.S)}]`, "lab-text-muted"],
  ];
  out += panel(plot, lines);
  out += close();
  return out;
}

// ─── g9: Parameter ──────────────────────────────────────────────────────────

const g9Plot = (): Plot => new Plot(-4, 4, -8, 8);

/** The term of the parameter lab: f(x) = x³ − a·x² + b·x. */
export function parameterCoefficients(v: LabValues): number[] {
  return [0, v.b, -v.a, 1];
}

function parameterView(v: LabValues): string {
  const plot = g9Plot();
  const coeffs = parameterCoefficients(v);
  const f = (x: number) => polyValue(coeffs, x);
  const roots = paramRoots(v.a, v.b);
  const points = paramCritical(v.a, v.b);
  let out = open("Eine ganzrationale Funktion mit einem linearen Parameter und ihren Eigenschaften");
  out += plot.clip("clip-param") + plot.grid(1, 1);
  out += clipped("clip-param", plot.graph(f, "lab-curve"));
  for (const root of roots) {
    if (!plot.contains(root.x, 0)) continue;
    const Z = plot.P(root.x, 0);
    out += circle(Z.x, Z.y, root.mult === 1 ? 5 : 6, root.mult === 1 ? "lab-point-ok" : "lab-point-a");
    out += text(Z.x, Z.y - 10, `${fmt(root.x)}${root.mult === 1 ? "" : " (doppelt)"}`, "lab-text-small", "middle");
  }
  for (const critical of points) {
    if (!plot.contains(critical.x, critical.y)) continue;
    const P = plot.P(critical.x, critical.y);
    out += circle(P.x, P.y, 5, critical.kind === "Terrasse" ? "lab-dot-small" : "lab-point-b");
    out += text(P.x + 9, P.y - 8, `${critical.kind}${point(critical.x, critical.y)}`, "lab-text-small");
  }
  const lines: Array<[string, string]> = [
    [`f(x) = ${polyTerm(parameterCoefficients(v))}`, "lab-text lab-text-big"],
    [`Nullstellen: ${roots.map((root) => `${fmt(root.x)}${root.mult === 1 ? "" : " (doppelt)"}`).join(", ")}`, "lab-text"],
    [points.length === 0 ? "kein Extrempunkt" : `${points.map((p) => `${p.kind}${point(p.x, p.y)}`).join(", ")}`, "lab-text lab-text-c"],
  ];
  out += panel(plot, lines);
  out += close();
  return out;
}

// ─── Die neun Laborzeichnungen ──────────────────────────────────────────────

export const GANZRATIONAL_VIEWS: Record<Stage2Kind, LabView> = {
  "poly-degree": {
    render: degreeView,
    handles: {
      null: {
        y: "a0",
        drag: (p) => ({ a0: snapToStep(g1Plot().invY(p.y), -6, 1) }),
      },
    },
  },
  multiplicity: { render: multiplicityView },
  "poly-forms": {
    render: formView,
    handles: {
      r1: {
        x: "r1",
        drag: (p) => ({ r1: snapToStep(g3Plot().invX(p.x), -4, 0.5) }),
      },
      r2: {
        x: "r2",
        drag: (p) => ({ r2: snapToStep(g3Plot().invX(p.x), -4, 0.5) }),
      },
      P: {
        x: "px",
        y: "py",
        drag: (p) => ({
          px: snapToStep(g3Plot().invX(p.x), -4, 0.5),
          py: snapToStep(g3Plot().invY(p.y), -8, 1),
        }),
      },
    },
  },
  "poly-intersect": { render: intersectView },
  symmetry: { render: symmetryView },
  "global-behaviour": { render: globalView },
  "poly-inequality": { render: inequalityView },
  "poly-context": { render: contextView },
  "poly-parameter": { render: parameterView },
};
