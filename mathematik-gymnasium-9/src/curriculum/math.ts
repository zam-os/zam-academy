/**
 * Pure mathematics behind the lessons, labs and task generators of
 * Mathematik 9. No DOM, no randomness: tests check every function directly
 * (tests/mathematics.test.ts).
 */

export const EPS = 1e-9;

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

export function roundTo(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round(value * factor + Math.sign(value) * EPS) / factor;
}

// ─── LB 1: Quadratwurzeln ──────────────────────────────────────────────────

export function isSquare(n: number): boolean {
  if (n < 0 || !Number.isInteger(n)) return false;
  const r = Math.round(Math.sqrt(n));
  return r * r === n;
}

/** Partial radicization of a natural number: √n = outside · √inside, inside squarefree. */
export function sqrtParts(n: number): { outside: number; inside: number } {
  let outside = 1;
  let inside = Math.round(n);
  for (let f = 2; f * f <= inside; f++) {
    while (inside % (f * f) === 0) {
      inside /= f * f;
      outside *= f;
    }
  }
  return { outside, inside };
}

/** The neighbouring whole numbers of √a, for estimates in the head: k ≤ √a < k + 1. */
export function sqrtBounds(a: number): [number, number] {
  const k = Math.floor(Math.sqrt(a) + EPS);
  return [k, k + 1];
}

/** Heron: x₀ and then xₖ₊₁ = (xₖ + a/xₖ) / 2; returns x₀ … x_steps. */
export function heronSequence(a: number, x0: number, steps: number): number[] {
  const out = [x0];
  let x = x0;
  for (let i = 0; i < steps; i++) {
    x = (x + a / x) / 2;
    out.push(x);
  }
  return out;
}

// ─── LB 2: Quadratische Funktionen ──────────────────────────────────────────

export function quadEval(a: number, b: number, c: number, x: number): number {
  return a * x * x + b * x + c;
}

export function discriminant(a: number, b: number, c: number): number {
  return b * b - 4 * a * c;
}

/** Real solutions of a·x² + b·x + c = 0 (a ≠ 0), ascending; a double root once. */
export function solveQuadratic(a: number, b: number, c: number): number[] {
  if (Math.abs(a) < EPS) return Math.abs(b) < EPS ? [] : [-c / b];
  const d = discriminant(a, b, c);
  if (d < -EPS) return [];
  if (Math.abs(d) <= EPS) return [-b / (2 * a)];
  const s = Math.sqrt(d);
  return [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((p, q) => p - q);
}

/** The vertex of y = a·x² + b·x + c. */
export function vertexOf(
  a: number,
  b: number,
  c: number,
): { x: number; y: number } {
  const x = -b / (2 * a);
  return { x, y: c - (b * b) / (4 * a) };
}

/** Zeros of y = a·(x + d)² + e: none, one double zero or two. */
export function vertexFormZeros(a: number, d: number, e: number): number[] {
  const q = -e / a;
  if (q < -EPS) return [];
  if (Math.abs(q) <= EPS) return [-d];
  const r = Math.sqrt(q);
  return [-d - r, -d + r];
}

/** Gaussian elimination with pivot search; null when the system has no single solution. */
export function solveLinearSystem(
  matrix: number[][],
  rhs: number[],
): number[] | null {
  const n = rhs.length;
  const m = matrix.map((row, i) => [...row, rhs[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++)
      if (Math.abs(m[r][col]) > Math.abs(m[pivot][col])) pivot = r;
    if (Math.abs(m[pivot][col]) < EPS) return null;
    [m[col], m[pivot]] = [m[pivot], m[col]];
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = m[r][col] / m[col][col];
      for (let k = col; k <= n; k++) m[r][k] -= f * m[col][k];
    }
  }
  return m.map((row, i) => row[n] / row[i]);
}

/** The parabola y = a·x² + b·x + c through three points with different x. */
export function parabolaThrough(
  p: readonly [number, number][],
): { a: number; b: number; c: number } | null {
  const sol = solveLinearSystem(
    p.map(([x]) => [x * x, x, 1]),
    p.map(([, y]) => y),
  );
  return sol ? { a: sol[0], b: sol[1], c: sol[2] } : null;
}

/** x-values where the line y = m·x + t meets the hyperbola y = k/x. */
export function lineHyperbola(m: number, t: number, k: number): number[] {
  return solveQuadratic(m, t, -k).filter((x) => Math.abs(x) > EPS);
}

// ─── LB 3: Wahrscheinlichkeit verknüpfter Ereignisse ─────────────────────────

export interface FourField {
  /** Counts of A∩B, A∩B̄, Ā∩B, Ā∩B̄. */
  ab: number;
  aNotB: number;
  notAB: number;
  notANotB: number;
}

export function fourFieldTotals(t: FourField) {
  const a = t.ab + t.aNotB;
  const b = t.ab + t.notAB;
  const n = a + t.notAB + t.notANotB;
  return {
    a,
    b,
    notA: n - a,
    notB: n - b,
    n,
    union: a + b - t.ab,
  };
}

/** P(A ∪ B) = P(A) + P(B) − P(A ∩ B). */
export function unionProb(pA: number, pB: number, pAB: number): number {
  return pA + pB - pAB;
}

// ─── LB 4: Ähnlichkeit ──────────────────────────────────────────────────────

/** Two triangles given by their sides are similar when the sorted ratios agree. */
export function similarBySides(
  s1: readonly number[],
  s2: readonly number[],
): boolean {
  const a = [...s1].sort((p, q) => p - q);
  const b = [...s2].sort((p, q) => p - q);
  const k = b[0] / a[0];
  return a.every((v, i) => Math.abs(b[i] / v - k) < 1e-6);
}

// ─── LB 5: Potenzen und Wurzeln ─────────────────────────────────────────────

/** Real solutions of xⁿ = c for a natural n ≥ 1. */
export function powerEquation(n: number, c: number): number[] {
  if (n % 2 === 1) return [Math.sign(c) * Math.abs(c) ** (1 / n)];
  if (c < -EPS) return [];
  if (Math.abs(c) <= EPS) return [0];
  const r = c ** (1 / n);
  return [-r, r];
}

/** aⁿ for a whole exponent, exact for small bases. */
export function power(base: number, n: number): number {
  let out = 1;
  for (let i = 0; i < Math.abs(n); i++) out *= base;
  return n < 0 ? 1 / out : out;
}

// ─── LB 6 und 7: Dreiecke ──────────────────────────────────────────────────

export const rad = (deg: number) => (deg * Math.PI) / 180;
export const deg = (radians: number) => (radians * 180) / Math.PI;
export const sinD = (a: number) => Math.sin(rad(a));
export const cosD = (a: number) => Math.cos(rad(a));
export const tanD = (a: number) => Math.tan(rad(a));
export const asinD = (v: number) => deg(Math.asin(Math.max(-1, Math.min(1, v))));
export const acosD = (v: number) => deg(Math.acos(Math.max(-1, Math.min(1, v))));
export const atanD = (v: number) => deg(Math.atan(v));

export function hypotenuse(a: number, b: number): number {
  return Math.sqrt(a * a + b * b);
}

export function leg(c: number, a: number): number {
  return Math.sqrt(Math.max(0, c * c - a * a));
}

/** The converse of Pythagoras: right-angled exactly when the two shorter sides fit. */
export function isRightTriangle(a: number, b: number, c: number): boolean {
  const [p, q, r] = [a, b, c].sort((x, y) => x - y);
  return Math.abs(p * p + q * q - r * r) < 1e-6 * r * r;
}

/** Angles in [0°; 360°) with the given sine. */
export function anglesWithSin(v: number): number[] {
  if (Math.abs(v) > 1 + EPS) return [];
  const a = asinD(v);
  const first = (a + 360) % 360;
  const second = (180 - a + 360) % 360;
  return Math.abs(first - second) < 1e-9 ? [first] : [first, second].sort((p, q) => p - q);
}

/** Angles in [0°; 360°) with the given cosine. */
export function anglesWithCos(v: number): number[] {
  if (Math.abs(v) > 1 + EPS) return [];
  const a = acosD(v);
  const second = (360 - a) % 360;
  return Math.abs(a - second) < 1e-9 ? [a] : [a, second].sort((p, q) => p - q);
}

/** Kosinussatz for the side opposite the angle: a² = b² + c² − 2bc · cos α. */
export function cosineSide(b: number, c: number, alphaDeg: number): number {
  return Math.sqrt(Math.max(0, b * b + c * c - 2 * b * c * cosD(alphaDeg)));
}

/** Kosinussatz for the angle opposite a, from three sides. */
export function cosineAngle(a: number, b: number, c: number): number {
  return acosD((b * b + c * c - a * a) / (2 * b * c));
}

/** Sinussatz: b = a · sin β / sin α. */
export function sineSide(a: number, alphaDeg: number, betaDeg: number): number {
  return (a * sinD(betaDeg)) / sinD(alphaDeg);
}

/** A triangle exists for three sides when each is shorter than the other two together. */
export function triangleExists(a: number, b: number, c: number): boolean {
  return a + b > c + EPS && a + c > b + EPS && b + c > a + EPS;
}
