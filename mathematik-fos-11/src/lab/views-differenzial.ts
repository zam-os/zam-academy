import { fmt, linear, round, term } from "../exercises/format";
import type { LabValues, Stage3Kind } from "../model/types";
import {
  arrow,
  circle,
  clamp,
  clipped,
  close,
  handle,
  infoBox,
  type LabView,
  line,
  open,
  Plot,
  type Pt,
  rect,
  text,
} from "./svg";

/* ─── Model: polynomials, their derivatives and their roots ─────────────── */

/** Coefficients from the highest power down: [a_n, …, a_1, a_0]. */
export type Coeffs = number[];

/** A rectangle of the drawing, the box of a plot. */
type Box = { x: number; y: number; w: number; h: number };

/** The coefficients without leading zeros. */
export function trimmed(coeffs: Coeffs): Coeffs {
  const c = [...coeffs];
  while (c.length > 1 && c[0] === 0) c.shift();
  return c;
}

/** f(x) for coefficients given from the highest power down (Horner). */
export function polyValue(coeffs: Coeffs, x: number): number {
  let value = 0;
  for (const c of coeffs) value = value * x + c;
  return value;
}

/** The coefficients of f′. */
export function polyDerivCoeffs(coeffs: Coeffs): Coeffs {
  const c = trimmed(coeffs);
  if (c.length <= 1) return [0];
  const degree = c.length - 1;
  const out: Coeffs = [];
  for (let i = 0; i < c.length - 1; i++) out.push(c[i] * (degree - i));
  return out;
}

/** The coefficients of f″. */
export function polySecondCoeffs(coeffs: Coeffs): Coeffs {
  return polyDerivCoeffs(polyDerivCoeffs(coeffs));
}

/** f′(x). */
export function polyDeriv(coeffs: Coeffs, x: number): number {
  return polyValue(polyDerivCoeffs(coeffs), x);
}

/** f″(x). */
export function polySecond(coeffs: Coeffs, x: number): number {
  return polyValue(polySecondCoeffs(coeffs), x);
}

/** The zero of f between lo and hi, where f changes its sign. */
function bisect(f: (x: number) => number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  let fa = f(a);
  for (let i = 0; i < 100; i++) {
    const mid = (a + b) / 2;
    const fm = f(mid);
    if (fm === 0) return mid;
    if (fa * fm < 0) b = mid;
    else {
      a = mid;
      fa = fm;
    }
  }
  return (a + b) / 2;
}

/** The real zeros of a polynomial, sorted. */
export function realRoots(coeffs: Coeffs): number[] {
  const c = trimmed(coeffs);
  const degree = c.length - 1;
  if (degree <= 0) return [];
  // A linear polynomial a·x + b has the zero −b : a; without a it has none.
  if (degree === 1) return c[0] === 0 ? [] : [-c[1] / c[0]];
  if (degree === 2) {
    const [a, b, d] = c;
    const D = b * b - 4 * a * d;
    if (D < 0) return [];
    const root = Math.sqrt(D);
    const x1 = (-b - root) / (2 * a);
    const x2 = (-b + root) / (2 * a);
    return Math.abs(x1 - x2) < 1e-9 ? [x1] : [x1, x2].sort((p, q) => p - q);
  }
  // Higher degrees: the zeros lie between the critical points, so the graph
  // changes its sign at most once in each such interval.
  const critical = realRoots(polyDerivCoeffs(c));
  const edges = [-1e6, ...critical, 1e6];
  const roots: number[] = [];
  for (const point of critical) {
    if (Math.abs(polyValue(c, point)) < 1e-7) roots.push(point);
  }
  for (let i = 0; i < edges.length - 1; i++) {
    const lo = edges[i];
    const hi = edges[i + 1];
    const flo = polyValue(c, lo);
    const fhi = polyValue(c, hi);
    if (!Number.isFinite(flo) || !Number.isFinite(fhi)) continue;
    if (flo * fhi < 0) roots.push(bisect((x) => polyValue(c, x), lo, hi));
  }
  return [...new Set(roots.map((r) => round(r, 8)))].sort((p, q) => p - q);
}

/** A local extremum of a polynomial. */
export interface Extremum {
  x: number;
  y: number;
  kind: "Hochpunkt" | "Tiefpunkt";
}

/** The local extrema of a polynomial: the places where f′ changes its sign. */
export function extremaOf(coeffs: Coeffs): Extremum[] {
  const roots = realRoots(polyDerivCoeffs(coeffs));
  const out: Extremum[] = [];
  roots.forEach((r, i) => {
    const left = i === 0 ? r - 1 : (roots[i - 1] + r) / 2;
    const right = i === roots.length - 1 ? r + 1 : (r + roots[i + 1]) / 2;
    const before = polyDeriv(coeffs, left);
    const after = polyDeriv(coeffs, right);
    if (before === 0 || after === 0) return;
    if (Math.sign(before) === Math.sign(after)) return;
    out.push({ x: r, y: polyValue(coeffs, r), kind: before > 0 ? "Hochpunkt" : "Tiefpunkt" });
  });
  return out;
}

/** A point of the graph where the curvature changes. */
export interface Inflection {
  x: number;
  y: number;
}

/** The points where f″ changes its sign. */
export function inflectionPoints(coeffs: Coeffs): Inflection[] {
  const roots = realRoots(polySecondCoeffs(coeffs));
  const out: Inflection[] = [];
  roots.forEach((r, i) => {
    const left = i === 0 ? r - 1 : (roots[i - 1] + r) / 2;
    const right = i === roots.length - 1 ? r + 1 : (r + roots[i + 1]) / 2;
    const before = polySecond(coeffs, left);
    const after = polySecond(coeffs, right);
    if (before === 0 || after === 0) return;
    if (Math.sign(before) === Math.sign(after)) return;
    out.push({ x: r, y: polyValue(coeffs, r) });
  });
  return out;
}

/** The largest value of f′ on an interval; negative means f falls there. */
export function maxDerivativeOn(coeffs: Coeffs, from: number, to: number): number {
  const f2 = polyDerivCoeffs(coeffs);
  const A = f2[0] ?? 0;
  const B = f2.length > 1 ? f2[1] : 0;
  const candidates = [from, to];
  if (A !== 0) {
    const vertex = -B / (2 * A);
    if (vertex > from && vertex < to) candidates.push(vertex);
  }
  return Math.max(...candidates.map((x) => polyDeriv(coeffs, x)));
}

/** Superscript digits for the powers a polynomial can have. */
const SUPERS: Record<number, string> = { 2: "²", 3: "³", 4: "⁴", 5: "⁵" };

/** A polynomial as text: "x³ − 3x + 1". */
export function polyTerm(coeffs: Coeffs, digits = 2): string {
  const c = trimmed(coeffs);
  const degree = c.length - 1;
  let out = "";
  for (let i = 0; i < c.length; i++) {
    const power = degree - i;
    const variable = power === 0 ? "" : power === 1 ? "x" : `x${SUPERS[power] ?? `^${power}`}`;
    out += term(c[i], variable, out === "", digits);
  }
  return out || "0";
}

/** The zeros of a polynomial as text: "x = −2; x = 1" or "keine". */
export function rootsText(roots: number[], digits = 2): string {
  if (roots.length === 0) return "keine";
  return roots.map((r) => `x = ${fmt(r, digits)}`).join("; ");
}

/** The extrema of a polynomial as text: "H(−1 | 2); T(1 | −2)" or "keine". */
export function extremaText(extrema: Extremum[], digits = 2): string {
  if (extrema.length === 0) return "keine";
  return extrema
    .map((e) => `${e.kind[0]}(${fmt(e.x, digits)} | ${fmt(e.y, digits)})`)
    .join("; ");
}

/** The points of the graph where the curvature changes, as text. */
export function inflectionText(points: Inflection[], digits = 2): string {
  if (points.length === 0) return "keine";
  return points.map((p) => `W(${fmt(p.x, digits)} | ${fmt(p.y, digits)})`).join("; ");
}

/** Where the graph rises and falls, as text. */
export function monotonicText(coeffs: Coeffs, digits = 2): string {
  const crit = realRoots(polyDerivCoeffs(coeffs));
  const bounds: Array<number | null> = [null, ...crit, null];
  const rising: string[] = [];
  const falling: string[] = [];
  for (let i = 0; i < bounds.length - 1; i++) {
    const lo = bounds[i];
    const hi = bounds[i + 1];
    const mid =
      lo === null
        ? hi === null
          ? 0
          : (hi as number) - 1
        : hi === null
          ? (lo as number) + 1
          : ((lo as number) + (hi as number)) / 2;
    const value = polyDeriv(coeffs, mid);
    const label = `${lo === null ? "−∞" : fmt(lo, digits)}; ${hi === null ? "∞" : fmt(hi, digits)}`;
    if (value > 0) rising.push(label);
    else if (value < 0) falling.push(label);
  }
  const parts: string[] = [];
  if (rising.length) parts.push(`steigend auf ${rising.map((l) => `(${l})`).join(" und ")}`);
  if (falling.length) parts.push(`fallend auf ${falling.map((l) => `(${l})`).join(" und ")}`);
  return parts.join(", ") || "f ist konstant";
}

/** The symmetry of the graph, as text. */
export function symmetryText(coeffs: Coeffs): string {
  const c = trimmed(coeffs);
  const degree = c.length - 1;
  const odd = c.some((value, i) => (degree - i) % 2 === 1 && value !== 0);
  const even = c.some((value, i) => (degree - i) % 2 === 0 && value !== 0);
  if (!odd && even) return "achsensymmetrisch zur y-Achse";
  if (odd && !even) return "punktsymmetrisch zum Ursprung";
  return "keine Symmetrie";
}

/** The behaviour of the graph for large x, as text. */
export function globalText(coeffs: Coeffs): string {
  const c = trimmed(coeffs);
  const degree = c.length - 1;
  const a = c[0];
  if (degree === 0) return "konstant";
  if (degree % 2 === 1) {
    return a > 0
      ? "f(x) → −∞ für x → −∞, f(x) → +∞ für x → +∞"
      : "f(x) → +∞ für x → −∞, f(x) → −∞ für x → +∞";
  }
  return a > 0 ? "f(x) → +∞ für x → ±∞" : "f(x) → −∞ für x → ±∞";
}

/** The slope of the secant through (x0 | f(x0)) and (x1 | f(x1)). */
export function secantSlope(f: (x: number) => number, x0: number, x1: number): number | undefined {
  if (x1 === x0) return undefined;
  return (f(x1) - f(x0)) / (x1 - x0);
}

/* ─── Drawing helpers ───────────────────────────────────────────────────── */

/** One line of a panel: its content and its class. */
type PanelLine = [string, string];

/** The size infoBox() gives a panel with these lines. */
function panelSize(lines: PanelLine[]): { w: number; h: number } {
  const shown = lines.filter(([content]) => content);
  const widthOf = ([content, cls]: PanelLine) =>
    content.length * (cls.includes("big") ? 9.2 : cls.includes("small") ? 6.2 : 7.3);
  return { w: Math.max(0, ...shown.map(widthOf)) + 16, h: shown.length * 20 + 8 };
}

/**
 * An info panel in the corner of the plot where it hides the fewest curve
 * points and no handle, so the drawing stays readable.
 */
function placeInfo(
  plot: Plot,
  lines: PanelLine[],
  avoid: Pt[],
  curves: Array<(x: number) => number>,
): string {
  const { w, h } = panelSize(lines);
  const { x: bx, y: by, w: bw, h: bh } = plot.box;
  const candidates = [
    { x: bx + 14, y: by + 22, anchor: "start" as const },
    { x: bx + bw - 14, y: by + 22, anchor: "end" as const },
    { x: bx + 14, y: by + bh - h + 11, anchor: "start" as const },
    { x: bx + bw - 14, y: by + bh - h + 11, anchor: "end" as const },
  ];
  const samples: Array<{ p: Pt; length: number }> = [];
  for (const f of curves) {
    let previous: Pt | null = null;
    for (let i = 0; i <= 240; i++) {
      const x = plot.xmin + ((plot.xmax - plot.xmin) * i) / 240;
      const y = f(x);
      if (!Number.isFinite(y) || y < plot.ymin || y > plot.ymax) {
        previous = null;
        continue;
      }
      const p = plot.P(x, y);
      samples.push({ p, length: previous ? Math.hypot(p.x - previous.x, p.y - previous.y) : 1 });
      previous = p;
    }
  }
  let best = candidates[0];
  let bestScore = Number.POSITIVE_INFINITY;
  for (const candidate of candidates) {
    const left = candidate.anchor === "start" ? candidate.x - 8 : candidate.x - w + 8;
    const top = candidate.y - 17;
    const inside = (p: Pt, pad: number) =>
      p.x >= left - pad && p.x <= left + w + pad && p.y >= top - pad && p.y <= top + h + pad;
    const covered = samples.filter((sample) => inside(sample.p, 2)).reduce((t, s) => t + s.length, 0);
    const score = covered + 400 * avoid.filter((p) => inside(p, 14)).length;
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return infoBox(best.x, best.y, lines, best.anchor);
}

/** Grid, axes and tick labels with a separate step for x and y. */
function gridOf(plot: Plot, xStep: number, yStep: number, xEvery = 1, yEvery = 1): string {
  const { x: bx, y: by, w: bw, h: bh } = plot.box;
  let out = rect(bx, by, bw, bh, "lab-plot-bg");
  for (let x = Math.ceil(plot.xmin / xStep) * xStep; x <= plot.xmax + 1e-9; x += xStep) {
    out += line(plot.X(x), by, plot.X(x), by + bh, "lab-grid");
  }
  for (let y = Math.ceil(plot.ymin / yStep) * yStep; y <= plot.ymax + 1e-9; y += yStep) {
    out += line(bx, plot.Y(y), bx + bw, plot.Y(y), "lab-grid");
  }
  const x0 = clamp(plot.X(0), bx, bx + bw);
  const y0 = clamp(plot.Y(0), by, by + bh);
  out += arrow(bx, y0, bx + bw + 4, y0, "lab-axis", 1.4);
  out += arrow(x0, by + bh, x0, by - 4, "lab-axis", 1.4);
  out += text(bx + bw - 4, y0 - 6, "x", "lab-text-axis", "end");
  out += text(x0 + 7, by + 11, "y", "lab-text-axis");
  for (let x = Math.ceil(plot.xmin / xEvery) * xEvery; x <= plot.xmax - 0.5 * xEvery + 1e-9; x += xEvery) {
    if (Math.abs(x) < 1e-9) continue;
    out += text(plot.X(x), y0 + 13, fmt(x, 2), "lab-text-tick", "middle");
  }
  for (let y = Math.ceil(plot.ymin / yEvery) * yEvery; y <= plot.ymax - 0.5 * yEvery + 1e-9; y += yEvery) {
    if (Math.abs(y) < 1e-9) continue;
    out += text(x0 - 5, plot.Y(y) + 4, fmt(y, 2), "lab-text-tick", "end");
  }
  return out;
}

/** A plot whose y-range fits the curve, so nothing important is cut off. */
function autoPlot(xmin: number, xmax: number, f: (x: number) => number, box: Box, step = 5): Plot {
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  for (let i = 0; i <= 160; i++) {
    const x = xmin + ((xmax - xmin) * i) / 160;
    const y = f(x);
    if (!Number.isFinite(y)) continue;
    min = Math.min(min, y);
    max = Math.max(max, y);
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    min = -step;
    max = step;
  }
  const ymin = Math.min(Math.floor(min / step) * step, 0);
  const ymax = Math.max(Math.ceil(max / step) * step, step);
  return new Plot(xmin, xmax, ymin, ymax, box);
}

/* ─── The labs of Etappe 3 ──────────────────────────────────────────────── */

/** The function of the secant lab: f(x) = x³. */
export const CUBIC = (x: number): number => x * x * x;

/** The function of the tangent lab: f(x) = x². */
export const PARABOLA = (x: number): number => x * x;

/** The function of the derivative graph lab: f(x) = x³ − 3x. */
export const CUBIC_MINUS = (x: number): number => x * x * x - 3 * x;

/** Its derivative: f′(x) = 3x² − 3. */
export const CUBIC_MINUS_PRIME = (x: number): number => 3 * x * x - 3;

const secantPlot = (): Plot => new Plot(-3.2, 3.2, -34, 34);

function secantView(v: LabValues): string {
  const plot = secantPlot();
  const p = plot.P(v.x0, CUBIC(v.x0));
  const q = plot.P(v.x1, CUBIC(v.x1));
  const r = plot.P(v.x2, CUBIC(v.x2));
  const h1 = v.x1 - v.x0;
  const h2 = v.x2 - v.x0;
  const m1 = secantSlope(CUBIC, v.x0, v.x1);
  const m2 = secantSlope(CUBIC, v.x0, v.x2);
  let out = open("Sekanten durch zwei Punkte auf dem Graphen von f mit x³");
  out += plot.clip("clip-secant") + gridOf(plot, 1, 10, 1, 20);
  out += clipped("clip-secant", plot.graph(CUBIC, "lab-curve"));
  if (m2 !== undefined) {
    out += clipped("clip-secant", line(p.x, p.y, r.x, r.y, "lab-curve-c"));
  }
  if (m1 !== undefined) {
    out += clipped("clip-secant", line(p.x, p.y, q.x, q.y, "lab-curve-2"));
    const corner = plot.P(v.x1, CUBIC(v.x0));
    out += clipped(
      "clip-secant",
      line(p.x, p.y, corner.x, corner.y, "lab-dashed") + line(corner.x, corner.y, q.x, q.y, "lab-dashed"),
    );
    const right = v.x1 > v.x0;
    out += text(
      (p.x + corner.x) / 2,
      p.y + (right ? 15 : -7),
      `h = ${fmt(h1)}`,
      "lab-text-small",
      "middle",
    );
    out += text(
      corner.x + (right ? 6 : -6),
      (corner.y + q.y) / 2 + 4,
      `Δy = ${fmt(CUBIC(v.x1) - CUBIC(v.x0))}`,
      "lab-text-small",
      right ? "start" : "end",
    );
  }
  const lines: PanelLine[] = [
    ["f(x) = x³", "lab-text"],
    [`P(${fmt(v.x0)} | ${fmt(CUBIC(v.x0))})`, "lab-text-small"],
    [`Q(${fmt(v.x1)} | ${fmt(CUBIC(v.x1))})`, "lab-text-small"],
    [`h = ${fmt(h1)},  m = ${m1 === undefined ? "–" : fmt(m1)}`, "lab-text lab-text-big"],
    [`R(${fmt(v.x2)} | ${fmt(CUBIC(v.x2))}):  h = ${fmt(h2)},  m = ${m2 === undefined ? "–" : fmt(m2)}`, "lab-text-small"],
  ];
  out += placeInfo(plot, lines, [p, q, r], [CUBIC]);
  out += handle("P", p.x, p.y, "Punkt P auf dem Graphen: x-Koordinate ändern");
  out += handle("Q", q.x, q.y, "Punkt Q auf dem Graphen: x-Koordinate ändern", "lab-handle lab-handle-a");
  out += handle("R", r.x, r.y, "Punkt R auf dem Graphen: x-Koordinate ändern", "lab-handle lab-handle-b");
  out += close();
  return out;
}

const limitPlot = (): Plot => new Plot(-3.2, 3.2, -1.5, 10);

function tangentLimitView(v: LabValues): string {
  const plot = limitPlot();
  const x0 = v.x0;
  const q = x0 + v.h;
  const p = plot.P(x0, PARABOLA(x0));
  const s = plot.P(q, PARABOLA(q));
  const slope = 2 * x0;
  const dq = (PARABOLA(q) - PARABOLA(x0)) / v.h;
  let out = open("Die Sekante rückt näher an die Tangente, wenn h kleiner wird");
  out += plot.clip("clip-limit") + gridOf(plot, 1, 1, 1, 1);
  out += clipped("clip-limit", plot.graph(PARABOLA, "lab-curve"));
  // The tangent at P and the secant to Q.
  const tangent = clipped(
    "clip-limit",
    line(plot.X(-3.2), plot.Y(slope * -3.2 + PARABOLA(x0) - slope * x0), plot.X(3.2), plot.Y(slope * 3.2 + PARABOLA(x0) - slope * x0), "lab-curve-dashed"),
  );
  out += tangent;
  out += clipped("clip-limit", line(p.x, p.y, s.x, s.y, "lab-curve-2"));
  const corner = plot.P(q, PARABOLA(x0));
  out += clipped(
    "clip-limit",
    line(p.x, p.y, corner.x, corner.y, "lab-dashed") + line(corner.x, corner.y, s.x, s.y, "lab-dashed"),
  );
  out += circle(p.x, p.y, 5, "lab-point-ok");
  out += circle(s.x, s.y, 5, "lab-point-a");
  out += text(p.x - 9, p.y + 16, "P", "lab-text-small", "end");
  out += text(s.x + 9, s.y + 16, "Q", "lab-text-small");
  const lines: PanelLine[] = [
    ["f(x) = x²", "lab-text"],
    [`P(${fmt(x0)} | ${fmt(PARABOLA(x0))})`, "lab-text-small"],
    [`h = ${fmt(v.h, 2)}`, "lab-text"],
    [`Differenzenquotient = ${fmt(dq)}`, "lab-text lab-text-big"],
    [`Grenzwert = ${fmt(slope)}`, "lab-text lab-text-ok"],
  ];
  out += placeInfo(plot, lines, [p, s], [PARABOLA]);
  out += handle("P", p.x, p.y, "Berührpunkt P auf dem Graphen: x-Koordinate ändern");
  out += close();
  return out;
}

const LEFT_BOX: Box = { x: 14, y: 44, w: 234, h: 268 };
const RIGHT_BOX: Box = { x: 272, y: 44, w: 234, h: 268 };

function derivativeGraphView(v: LabValues): string {
  const left = new Plot(-3.1, 3.1, -19, 19, LEFT_BOX);
  const right = new Plot(-3.1, 3.1, -5, 25, RIGHT_BOX);
  const p = left.P(v.x0, CUBIC_MINUS(v.x0));
  const slope = CUBIC_MINUS_PRIME(v.x0);
  let out = open("Der Graph von f und der Graph von f′ nebeneinander");
  out += text(left.box.x + 4, 26, "f", "lab-text lab-text-big");
  out += text(right.box.x + 4, 26, "f′", "lab-text lab-text-big");
  out += left.clip("clip-df-left") + gridOf(left, 1, 5, 1, 10);
  out += right.clip("clip-df-right") + gridOf(right, 1, 5, 1, 5);
  out += clipped("clip-df-left", left.graph(CUBIC_MINUS, "lab-curve"));
  out += clipped("clip-df-right", right.graph(CUBIC_MINUS_PRIME, "lab-curve-2"));
  // The tangent at P in the graph of f.
  const tangentLeft = clipped(
    "clip-df-left",
    line(
      left.X(-3.1),
      left.Y(slope * -3.1 + CUBIC_MINUS(v.x0) - slope * v.x0),
      left.X(3.1),
      left.Y(slope * 3.1 + CUBIC_MINUS(v.x0) - slope * v.x0),
      "lab-curve-dashed",
    ),
  );
  out += tangentLeft;
  out += clipped("clip-df-left", line(left.X(v.x0), left.box.y, left.X(v.x0), left.box.y + left.box.h, "lab-dashed"));
  out += clipped("clip-df-right", line(right.X(v.x0), right.box.y, right.X(v.x0), right.box.y + right.box.h, "lab-dashed"));
  // The zeros of f′ in the graph of f′.
  for (const zero of [-1, 1]) {
    const z = right.P(zero, 0);
    out += circle(z.x, z.y, 4, "lab-point-a");
  }
  out += circle(p.x, p.y, 5, "lab-point-ok");
  const q = right.P(v.x0, slope);
  out += circle(q.x, q.y, 6, "lab-point-ok");
  out += text(p.x + 9, p.y - 8, "P", "lab-text-small");
  out += text(q.x + 9, q.y - 8, `f′(${fmt(v.x0)})`, "lab-text-small");
  out += handle("P", p.x, p.y, "Punkt P auf dem Graphen von f: x-Koordinate ändern");
  out += close();
  return out;
}

function derivativeRulesView(v: LabValues): string {
  const coeffs = [v.c3, v.c2, v.c1, v.c0];
  const f = (x: number) => polyValue(coeffs, x);
  const slope = polyDeriv(coeffs, v.x0);
  const plot = autoPlot(-4, 4, f, { x: 20, y: 44, w: 480, h: 268 }, 5);
  const p = plot.P(v.x0, f(v.x0));
  let out = open("Ein Polynom mit einstellbaren Koeffizienten und seine Ableitung");
  out += plot.clip("clip-rules") + gridOf(plot, 1, 5, 1, 10);
  out += clipped("clip-rules", plot.graph(f, "lab-curve"));
  const tangent = clipped(
    "clip-rules",
    line(
      plot.X(plot.xmin),
      plot.Y(slope * plot.xmin + f(v.x0) - slope * v.x0),
      plot.X(plot.xmax),
      plot.Y(slope * plot.xmax + f(v.x0) - slope * v.x0),
      "lab-curve-dashed",
    ),
  );
  out += tangent;
  out += circle(p.x, p.y, 5, "lab-point-ok");
  out += text(p.x + 9, p.y - 8, `P(${fmt(v.x0)} | ${fmt(f(v.x0))})`, "lab-text-small");
  const lines: PanelLine[] = [
    [`f(x) = ${polyTerm(coeffs)}`, "lab-text lab-text-big"],
    [`f′(x) = ${polyTerm(polyDerivCoeffs(coeffs))}`, "lab-text lab-text-ok"],
    [`f′(${fmt(v.x0)}) = ${fmt(slope)}`, "lab-text"],
  ];
  out += placeInfo(plot, lines, [p], [f]);
  out += handle("P", p.x, p.y, "Punkt P auf dem Graphen: x-Koordinate ändern");
  out += close();
  return out;
}

function tangentLineView(v: LabValues): string {
  const plot = limitPlot();
  const x0 = v.x0;
  const slope = 2 * x0;
  const p = plot.P(x0, PARABOLA(x0));
  const yIntercept = -x0 * x0;
  const xIntercept = x0 === 0 ? 0 : x0 / 2;
  let out = open("Die Tangente an den Graphen von f mit x² im Punkt P");
  out += plot.clip("clip-tangent") + gridOf(plot, 1, 1, 1, 1);
  out += clipped("clip-tangent", plot.graph(PARABOLA, "lab-curve"));
  out += clipped(
    "clip-tangent",
    line(plot.X(plot.xmin), plot.Y(slope * plot.xmin + yIntercept), plot.X(plot.xmax), plot.Y(slope * plot.xmax + yIntercept), "lab-curve-2"),
  );
  // The intercepts of the tangent with the axes.
  if (x0 !== 0) {
    const xi = plot.P(xIntercept, 0);
    out += circle(xi.x, xi.y, 4, "lab-point-a");
    out += text(xi.x, xi.y + 16, `(${fmt(xIntercept)} | 0)`, "lab-text-small", "middle");
  }
  const yi = plot.P(0, yIntercept);
  if (plot.contains(0, yIntercept)) {
    out += circle(yi.x, yi.y, 4, "lab-point-a");
    out += text(yi.x + 8, yi.y - 6, `(0 | ${fmt(yIntercept)})`, "lab-text-small");
  }
  out += circle(p.x, p.y, 5, "lab-point-ok");
  out += text(p.x + 9, p.y - 8, `P(${fmt(x0)} | ${fmt(PARABOLA(x0))})`, "lab-text-small");
  const lines: PanelLine[] = [
    ["f(x) = x²", "lab-text"],
    [`Tangentensteigung = ${fmt(slope)}`, "lab-text lab-text-big"],
    [`y = ${linear(slope, yIntercept)}`, "lab-text lab-text-ok"],
    [`y-Achsenabschnitt ${fmt(yIntercept)}, x-Achsenabschnitt ${fmt(xIntercept, 3)}`, "lab-text-small"],
  ];
  out += placeInfo(plot, lines, [p], [PARABOLA]);
  out += handle("P", p.x, p.y, "Berührpunkt P auf dem Graphen: x-Koordinate ändern");
  out += close();
  return out;
}

function monotonicExtremaView(v: LabValues): string {
  const coeffs = [v.a, v.b, v.c, v.d];
  const f = (x: number) => polyValue(coeffs, x);
  const left = autoPlot(-3.2, 3.2, f, LEFT_BOX, 5);
  const right = new Plot(-3.2, 3.2, -14, 14, RIGHT_BOX);
  const extrema = extremaOf(coeffs);
  let out = open("Der Graph eines Polynoms dritten Grades und seine Ableitung");
  out += text(left.box.x + 4, 26, "f", "lab-text lab-text-big");
  out += text(right.box.x + 4, 26, "f′", "lab-text lab-text-big");
  out += left.clip("clip-mono-left") + gridOf(left, 1, 5, 1, 10);
  out += right.clip("clip-mono-right") + gridOf(right, 1, 5, 1, 10);
  out += clipped("clip-mono-left", left.graph(f, "lab-curve"));
  out += clipped("clip-mono-right", right.graph((x) => polyDeriv(coeffs, x), "lab-curve-2"));
  for (const e of extrema) {
    const p = left.P(e.x, e.y);
    out += circle(p.x, p.y, 5, e.kind === "Hochpunkt" ? "lab-point-a" : "lab-point-ok");
    out += text(p.x + 9, p.y - 8, `${e.kind[0]}(${fmt(e.x)} | ${fmt(e.y)})`, "lab-text-small");
    const z = right.P(e.x, 0);
    out += circle(z.x, z.y, 4, "lab-dot-small");
  }
  const lines: PanelLine[] = [
    [`f(x) = ${polyTerm(coeffs)}`, "lab-text lab-text-big"],
    [`f′(x) = ${polyTerm(polyDerivCoeffs(coeffs))}`, "lab-text"],
    [`Nullstellen von f′: ${rootsText(realRoots(polyDerivCoeffs(coeffs)))}`, "lab-text-small"],
    [`${extremaText(extrema)}`, "lab-text lab-text-ok"],
    [monotonicText(coeffs), "lab-text-small"],
  ];
  out += placeInfo(left, lines, extrema.map((e) => left.P(e.x, e.y)), [f]);
  out += close();
  return out;
}

/** The two functions of the curvature lab: a cubic and a quadratic. */
export const CURVATURE_FUNCTIONS = [
  {
    f: (x: number) => x * x * x - 3 * x,
    f1: (x: number) => 3 * x * x - 3,
    f2: (x: number) => 6 * x,
    text: "f(x) = x³ − 3x",
  },
  { f: (x: number) => x * x - 2 * x, f1: (x: number) => 2 * x - 2, f2: () => 2, text: "f(x) = x² − 2x" },
];

function curvatureView(v: LabValues): string {
  const index = v.fkt === 1 ? 1 : 0;
  const model = CURVATURE_FUNCTIONS[index];
  const plot = autoPlot(-3.2, 3.2, model.f, { x: 20, y: 44, w: 480, h: 268 }, 5);
  const p = plot.P(v.x0, model.f(v.x0));
  const second = model.f2(v.x0);
  const slope = model.f1(v.x0);
  let out = open("Krümmung und Wendepunkt am Graphen einer Funktion");
  out += plot.clip("clip-curve") + gridOf(plot, 1, 5, 1, 10);
  out += clipped("clip-curve", plot.graph(model.f, "lab-curve"));
  const tangent = clipped(
    "clip-curve",
    line(
      plot.X(plot.xmin),
      plot.Y(slope * plot.xmin + model.f(v.x0) - slope * v.x0),
      plot.X(plot.xmax),
      plot.Y(slope * plot.xmax + model.f(v.x0) - slope * v.x0),
      "lab-curve-dashed",
    ),
  );
  out += tangent;
  out += circle(p.x, p.y, 5, "lab-point-ok");
  out += text(p.x + 9, p.y - 8, `P(${fmt(v.x0)} | ${fmt(model.f(v.x0))})`, "lab-text-small");
  const inflection = index === 0 ? inflectionPoints([1, 0, -3, 0]) : [];
  for (const point of inflection) {
    const w = plot.P(point.x, point.y);
    out += circle(w.x, w.y, 5, "lab-point-a");
    out += text(w.x + 9, w.y + 16, `W(${fmt(point.x)} | ${fmt(point.y)})`, "lab-text-small");
  }
  const lines: PanelLine[] = [
    [model.text, "lab-text lab-text-big"],
    [`f′(${fmt(v.x0)}) = ${fmt(slope)}`, "lab-text"],
    [`f″(${fmt(v.x0)}) = ${fmt(second)}`, "lab-text lab-text-ok"],
    [second < 0 ? "Rechtskrümmung" : second > 0 ? "Linkskrümmung" : "f″ = 0: Krümmung wechselt", "lab-text"],
    [`Wendepunkte: ${inflectionText(inflection)}`, "lab-text-small"],
  ];
  out += placeInfo(plot, lines, [p], [model.f]);
  out += handle("P", p.x, p.y, "Punkt P auf dem Graphen: x-Koordinate ändern");
  out += close();
  return out;
}

function curveSketchView(v: LabValues): string {
  const coeffs = [v.a, v.b, v.c, v.d, v.e];
  const f = (x: number) => polyValue(coeffs, x);
  const plot = autoPlot(-3.2, 3.2, f, { x: 20, y: 44, w: 480, h: 268 }, 5);
  const extrema = extremaOf(coeffs);
  const inflections = inflectionPoints(coeffs);
  let out = open("Alle wichtigen Eigenschaften einer ganzrationalen Funktion");
  out += plot.clip("clip-sketch") + gridOf(plot, 1, 5, 1, 10);
  out += clipped("clip-sketch", plot.graph(f, "lab-curve"));
  for (const root of realRoots(coeffs)) {
    if (!plot.contains(root, 0)) continue;
    const p = plot.P(root, 0);
    out += circle(p.x, p.y, 5, "lab-point-ok");
  }
  for (const e of extrema) {
    const p = plot.P(e.x, e.y);
    if (!plot.contains(e.x, e.y)) continue;
    out += circle(p.x, p.y, 5, e.kind === "Hochpunkt" ? "lab-point-a" : "lab-point-ok");
    out += text(p.x + 9, p.y - 8, `${e.kind[0]}(${fmt(e.x)} | ${fmt(e.y)})`, "lab-text-small");
  }
  for (const w of inflections) {
    if (!plot.contains(w.x, w.y)) continue;
    const p = plot.P(w.x, w.y);
    out += circle(p.x, p.y, 4, "lab-dot-small");
  }
  const lines: PanelLine[] = [
    [`f(x) = ${polyTerm(coeffs)}`, "lab-text lab-text-big"],
    [`Nullstellen: ${rootsText(realRoots(coeffs))}`, "lab-text"],
    [`y-Achsenabschnitt: ${fmt(v.e)}`, "lab-text-small"],
    [symmetryText(coeffs), "lab-text-small"],
    [`${extremaText(extrema)}`, "lab-text lab-text-ok"],
    [`Wendepunkte: ${inflectionText(inflections)}`, "lab-text-small"],
  ];
  out += placeInfo(plot, lines, extrema.map((e) => plot.P(e.x, e.y)), [f]);
  out += close();
  return out;
}

/** The family of the parameter lab: f_a(x) = x³ − a·x + a. */
export const PARAMETER_FAMILY = (a: number) => (x: number) => x * x * x - a * x + a;

function derivParameterView(v: LabValues): string {
  const f = PARAMETER_FAMILY(v.a);
  const plot = autoPlot(-3.2, 3.2, f, { x: 20, y: 44, w: 480, h: 268 }, 5);
  const p = plot.P(v.x0, f(v.x0));
  const slope = 3 * v.x0 * v.x0 - v.a;
  const extrema = extremaOf([1, 0, -v.a, v.a]);
  let out = open("Die Familie f mit x³ − a mal x + a und ihre Ableitung");
  out += plot.clip("clip-param") + gridOf(plot, 1, 5, 1, 10);
  out += clipped("clip-param", plot.graph(f, "lab-curve"));
  for (const e of extrema) {
    const point = plot.P(e.x, e.y);
    if (!plot.contains(e.x, e.y)) continue;
    out += circle(point.x, point.y, 5, e.kind === "Hochpunkt" ? "lab-point-a" : "lab-point-ok");
    out += text(point.x + 9, point.y - 8, `${e.kind[0]}(${fmt(e.x)} | ${fmt(e.y)})`, "lab-text-small");
  }
  const w = plot.P(0, v.a);
  if (plot.contains(0, v.a)) {
    out += circle(w.x, w.y, 5, "lab-point-a");
    out += text(w.x + 9, w.y + 16, `W(0 | ${fmt(v.a)})`, "lab-text-small");
  }
  const tangent = clipped(
    "clip-param",
    line(
      plot.X(plot.xmin),
      plot.Y(slope * plot.xmin + f(v.x0) - slope * v.x0),
      plot.X(plot.xmax),
      plot.Y(slope * plot.xmax + f(v.x0) - slope * v.x0),
      "lab-curve-dashed",
    ),
  );
  out += tangent;
  out += circle(p.x, p.y, 5, "lab-point-ok");
  out += text(p.x + 9, p.y - 8, `P(${fmt(v.x0)} | ${fmt(f(v.x0))})`, "lab-text-small");
  const lines: PanelLine[] = [
    [`f(x) = x³ − ${fmt(v.a)}x + ${fmt(v.a)}`, "lab-text lab-text-big"],
    [`f′(x) = 3x² − ${fmt(v.a)}`, "lab-text lab-text-ok"],
    [`Tangente bei x = ${fmt(v.x0)}: m = ${fmt(slope)}`, "lab-text"],
    [`${extremaText(extrema)}`, "lab-text-small"],
    [`Wendepunkt: W(0 | ${fmt(v.a)})`, "lab-text-small"],
  ];
  out += placeInfo(plot, lines, [p], [f]);
  out += handle("P", p.x, p.y, "Punkt P auf dem Graphen: x-Koordinate ändern");
  out += close();
  return out;
}

/** The nine drawings of Etappe 3. */
export const DIFFERENZIAL_VIEWS: Record<Stage3Kind, LabView> = {
  secant: {
    render: secantView,
    handles: {
      P: { x: "x0", drag: (p) => ({ x0: secantPlot().invX(p.x) }) },
      Q: { x: "x1", drag: (p) => ({ x1: secantPlot().invX(p.x) }) },
      R: { x: "x2", drag: (p) => ({ x2: secantPlot().invX(p.x) }) },
    },
  },
  "tangent-limit": {
    render: tangentLimitView,
    handles: {
      P: { x: "x0", drag: (p) => ({ x0: limitPlot().invX(p.x) }) },
    },
  },
  "derivative-graph": {
    render: derivativeGraphView,
    handles: {
      P: { x: "x0", drag: (p) => ({ x0: new Plot(-3.1, 3.1, -19, 19, LEFT_BOX).invX(p.x) }) },
    },
  },
  "derivative-rules": {
    render: derivativeRulesView,
    handles: {
      P: {
        x: "x0",
        drag: (p, v) => {
          const coeffs = [v.c3, v.c2, v.c1, v.c0];
          const f = (x: number) => polyValue(coeffs, x);
          const plot = autoPlot(-4, 4, f, { x: 20, y: 44, w: 480, h: 268 }, 5);
          return { x0: plot.invX(p.x) };
        },
      },
    },
  },
  "tangent-line": {
    render: tangentLineView,
    handles: {
      P: { x: "x0", drag: (p) => ({ x0: limitPlot().invX(p.x) }) },
    },
  },
  "monotonic-extrema": { render: monotonicExtremaView },
  curvature: {
    render: curvatureView,
    handles: {
      P: {
        x: "x0",
        drag: (p, v) => {
          const index = v.fkt === 1 ? 1 : 0;
          const model = CURVATURE_FUNCTIONS[index];
          const plot = autoPlot(-3.2, 3.2, model.f, { x: 20, y: 44, w: 480, h: 268 }, 5);
          return { x0: plot.invX(p.x) };
        },
      },
    },
  },
  "curve-sketch": { render: curveSketchView },
  "deriv-parameter": {
    render: derivParameterView,
    handles: {
      P: {
        x: "x0",
        drag: (p, v) => {
          const plot = autoPlot(-3.2, 3.2, PARAMETER_FAMILY(v.a), { x: 20, y: 44, w: 480, h: 268 }, 5);
          return { x0: plot.invX(p.x) };
        },
      },
    },
  },
};
