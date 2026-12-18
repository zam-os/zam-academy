import type { LabValues } from "../model/types";

/**
 * The functions the BOS 13 labs draw and compute. Kept in one file so a lab
 * builder's readout and its drawing always use exactly the same formula.
 */

export const rationalValue = (v: LabValues, x: number): number =>
  (v.a * x + v.b) / (x + v.c);

export const rationalSlope = (v: LabValues, x: number): number =>
  (v.a * v.c - v.b) / (x + v.c) ** 2;

export const lnValue = (v: LabValues, x: number): number =>
  aNum(v) * Math.log(v.b * x) + v.d;

export const lnSlope = (v: LabValues, x: number): number => aNum(v) / x;

export const inverseValue = (v: LabValues, x: number): number => v.a * x + v.b;

export const inverseOf = (v: LabValues, y: number): number => (y - v.b) / v.a;

export const riemannValue = (v: LabValues, x: number): number =>
  v.a * x ** 2 + v.b;

export const riemannIntegral = (v: LabValues): number =>
  (v.a / 3) * v.right ** 3 + v.b * v.right;

export const riemannSum = (v: LabValues, kind: "lower" | "upper"): number => {
  const n = Math.max(1, Math.round(v.n));
  const dx = v.right / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const x = kind === "lower" ? i * dx : (i + 1) * dx;
    sum += riemannValue(v, x) * dx;
  }
  return sum;
};

export const integralIntegrand = (v: LabValues, t: number): number =>
  v.a * t ** 2 + v.b * t + 1;

export const integralFunction = (v: LabValues, x: number): number => {
  const anti = (z: number) => (v.a / 3) * z ** 3 + (v.b / 2) * z ** 2 + z;
  return anti(x) - anti(v.left);
};

export const MIXED_FORMS = [
  "(ax + b)·e^(cx)",
  "a·ln(x) + bx + c",
  "a·arctan(x) + bx + c",
  "a·√x + bx + c",
  "a·x·ln(x) + bx + c",
  "a·x²·e^(cx) + b",
] as const;

export function mixedValue(v: LabValues, x: number): number {
  const form = Math.round(v.form);
  if (form === 0) return (v.a * x + v.b) * Math.exp(v.c * x);
  if (form === 1) return v.a * Math.log(x) + v.b * x + v.c;
  if (form === 2) return v.a * Math.atan(x) + v.b * x + v.c;
  if (form === 3) return v.a * Math.sqrt(x) + v.b * x + v.c;
  if (form === 4) return v.a * x * Math.log(x) + v.b * x + v.c;
  return v.a * x ** 2 * Math.exp(v.c * x) + v.b;
}

export function mixedSlope(v: LabValues, x: number): number {
  const form = Math.round(v.form);
  if (form === 0) return (v.a + v.c * (v.a * x + v.b)) * Math.exp(v.c * x);
  if (form === 1) return v.a / x + v.b;
  if (form === 2) return v.a / (1 + x ** 2) + v.b;
  if (form === 3) return v.a / (2 * Math.sqrt(x)) + v.b;
  if (form === 4) return v.a * (Math.log(x) + 1) + v.b;
  return v.a * (2 * x + v.c * x ** 2) * Math.exp(v.c * x);
}

export function mixedCurvature(v: LabValues, x: number): number {
  const form = Math.round(v.form);
  if (form === 0) return v.c * (2 * v.a + v.c * (v.a * x + v.b)) * Math.exp(v.c * x);
  if (form === 1) return -v.a / x ** 2;
  if (form === 2) return (-2 * v.a * x) / (1 + x ** 2) ** 2;
  if (form === 3) return -v.a / (4 * x ** 1.5);
  if (form === 4) return v.a / x;
  return v.a * Math.exp(v.c * x) * (2 + 4 * v.c * x + (v.c * x) ** 2);
}

export function mixedDomainNote(form: number): string {
  if (form === 1 || form === 4) return "x > 0";
  if (form === 3) return "x ≥ 0";
  return "x ∈ ℝ";
}

export const AREA_FORMS = [
  "a·x·e^x",
  "a·x/(x² + b)",
  "a/(x + b)",
  "a·ln(x) + b",
  "a/(x + b)²",
] as const;

export function areaValue(v: LabValues, x: number): number {
  const form = Math.round(v.form);
  if (form === 0) return v.a * x * Math.exp(x);
  if (form === 1) return (v.a * x) / (x ** 2 + v.b);
  if (form === 2) return v.a / (x + v.b);
  if (form === 3) return v.a * Math.log(x) + v.b;
  return v.a / (x + v.b) ** 2;
}

/** An antiderivative of the chosen form. */
export function areaAntiderivative(v: LabValues, x: number): number {
  const form = Math.round(v.form);
  if (form === 0) return v.a * (x - 1) * Math.exp(x);
  if (form === 1) return (v.a / 2) * Math.log(x ** 2 + v.b);
  if (form === 2) return v.a * Math.log(x + v.b);
  if (form === 3) return v.a * (x * Math.log(x) - x) + v.b * x;
  return -v.a / (x + v.b);
}

export function areaDefinite(v: LabValues): number {
  return areaAntiderivative(v, v.right) - areaAntiderivative(v, v.left);
}

export function improperValue(v: LabValues, x: number): number {
  const art = Math.round(v.art);
  if (art === 0) return v.a / x ** 2;
  if (art === 1) return v.a / x;
  return v.a / (x + 1) ** 2;
}

export function improperLower(v: LabValues): number {
  return Math.round(v.art) === 2 ? 0 : 1;
}

export function improperTail(v: LabValues): number {
  const art = Math.round(v.art);
  if (art === 0) return v.a * (1 - 1 / v.B);
  if (art === 1) return v.a * Math.log(v.B);
  return v.a * (1 - 1 / (v.B + 1));
}

export function improperLimit(v: LabValues): number | string {
  const art = Math.round(v.art);
  if (art === 1) return "unendlich";
  return v.a;
}

export function rotationValue(v: LabValues, x: number): number {
  return v.a * Math.sqrt(x);
}

export function rotationVolume(v: LabValues): number {
  return Math.PI * v.a ** 2 * v.b ** 2 / 2;
}

export function odeValue(v: LabValues, t: number): number {
  return v.y0 * Math.exp(v.k * t);
}

export function odeSlope(v: LabValues, t: number): number {
  return v.k * odeValue(v, t);
}

export function aNum(v: LabValues): number {
  return typeof v.a === "number" ? v.a : 0;
}

/**
 * The forms the non-technical Ausbildungsrichtungen combine: exponential and
 * logarithmic terms with rational functions, each with its index in MIXED_FORMS.
 */
export const NT_MIXED_FORMS: Array<[number, string]> = [
  [0, MIXED_FORMS[0]],
  [1, MIXED_FORMS[1]],
  [4, MIXED_FORMS[4]],
  [5, MIXED_FORMS[5]],
];

/** The rational integrands of the non-technical Ausbildungsrichtungen, with their index in AREA_FORMS. */
export const RATIONAL_AREA_FORMS: Array<[number, string]> = [
  [1, AREA_FORMS[1]],
  [2, AREA_FORMS[2]],
  [4, AREA_FORMS[4]],
];
