import { lessonTask } from "../exercises/lesson-tasks";
import type { Rng } from "../exercises/rng";
import type {
  DifficultyLevel,
  ExerciseGenerator,
  ExerciseTask,
  LabDefinition,
  LabGoal,
  LabKind,
  LabValues,
  Lesson,
  Track,
} from "../model/types";
import {
  AREA_FORMS,
  MIXED_FORMS,
  NT_MIXED_FORMS,
  RATIONAL_AREA_FORMS,
  areaDefinite,
  areaValue,
  improperLimit,
  improperTail,
  integralFunction,
  integralIntegrand,
  inverseOf,
  inverseValue,
  lnSlope,
  lnValue,
  mixedCurvature,
  mixedDomainNote,
  mixedSlope,
  mixedValue,
  odeSlope,
  odeValue,
  rationalSlope,
  rationalValue,
  riemannIntegral,
  riemannSum,
  rotationValue,
  rotationVolume,
} from "../lab/forms";

export interface LessonSpec {
  id: string;
  title: string;
  subtitle: string;
  tracks: Track[];
  lehrplan: string;
  whyItMatters: string;
  explanation: string;
  example: string;
  rule: string;
  formulas: Array<{ name: string; html: string; quantities: string }>;
  quiz: {
    question: string;
    options: [string, string, string, string];
    explanation: string;
  };
  lab: {
    kind: LabKind;
    intro: string;
  };
  exerciseFocus?: number;
}

type BuilderContext = {
  stageId: string;
  stepNumber: number;
};

const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  value: number,
  unit = "",
  digits = 1,
) => ({ type: "range" as const, key, label, min, max, step, value, unit, digits });

const choice = (
  key: string,
  label: string,
  options: Array<[number, string]>,
  value: number,
) => ({
  type: "choice" as const,
  key,
  label,
  options: options.map(([optionValue, optionLabel]) => ({ value: optionValue, label: optionLabel })),
  value,
});

/** Simulation state without a control; a change of a slider or choice restarts it. */
const state = (key: string, value: number) => ({
  type: "state" as const,
  key,
  value,
  resetOnChange: true,
});

/**
 * The forms a track works with. The non-technical Ausbildungsrichtungen
 * combine exponential and logarithmic terms with rational functions only.
 */
const mixedForms = (spec: LessonSpec): Array<[number, string]> =>
  spec.tracks.includes("NT")
    ? NT_MIXED_FORMS
    : MIXED_FORMS.map((label, index) => [index, label] as [number, string]);

const areaForms = (spec: LessonSpec): Array<[number, string]> =>
  spec.tracks.includes("NT")
    ? RATIONAL_AREA_FORMS
    : AREA_FORMS.map((label, index) => [index, label] as [number, string]);

function factorial(n: number): number {
  let value = 1;
  for (let i = 2; i <= n; i++) value *= i;
  return value;
}

function variations(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return factorial(n) / factorial(n - k);
}

function combinations(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return variations(n, k) / factorial(k);
}

/** The determinant of the three vectors of the basis lab (columns a→, b→, c→). */
function basisDeterminant(v: LabValues): number {
  return (
    v.ax * (v.by * v.cz - v.bz * v.cy) -
    v.ay * (v.bx * v.cz - v.bz * v.cx) +
    v.az * (v.bx * v.cy - v.by * v.cx)
  );
}

export function binomialProbability(n: number, k: number, p: number): number {
  if (k < 0 || k > n) return 0;
  return combinations(n, k) * p ** k * (1 - p) ** (n - k);
}

export function cumulativeBinomial(n: number, p: number, from: number, to: number): number {
  let sum = 0;
  for (let k = Math.max(0, from); k <= Math.min(n, to); k++) {
    sum += binomialProbability(n, k, p);
  }
  return sum;
}

// ─── Lab builders ─────────────────────────────────────────────────────────

function rationalLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "a im Zähler (a·x + b)", -2, 2, 0.5, 0),
      range("b", "b im Zähler (a·x + b)", -2, 2, 0.5, 1),
      range("c", "c im Nenner (x + c)", 0.5, 3, 0.5, 1),
      range("x0", "Stelle x₀", 0.5, 3, 0.5, 1),
    ],
    readouts: [
      { key: "value", label: "f(x₀)", emphasis: true, compute: (v) => rationalValue(v, v.x0) },
      { key: "slope", label: "f′(x₀)", compute: (v) => rationalSlope(v, v.x0) },
      { key: "poleX", label: "Polstelle x", compute: (v) => -v.c },
      { key: "asymptote", label: "waagrechte Asymptote y", compute: (v) => v.a },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function lnLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "Streckfaktor a", -2, 2, 0.5, 1),
      range("b", "Faktor b im Logarithmus", 0.5, 2, 0.5, 1),
      range("d", "Verschiebung d", -3, 3, 1, 0),
      range("x0", "Stelle x₀", 0.5, 4, 0.5, 2),
    ],
    readouts: [
      { key: "value", label: "f(x₀)", emphasis: true, compute: (v) => lnValue(v, v.x0) },
      { key: "slope", label: "f′(x₀)", compute: (v) => lnSlope(v, v.x0) },
      { key: "zeroShift", label: "f(1/b)", compute: (v) => v.d },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function inverseLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "Steigung a von f", 0.5, 2, 0.5, 1),
      range("b", "Achsenabschnitt b von f", -3, 3, 1, 0),
      range("x0", "Stelle x₀", -2, 3, 1, 1),
    ],
    readouts: [
      { key: "value", label: "f(x₀)", emphasis: true, compute: (v) => inverseValue(v, v.x0) },
      { key: "inverseValue", label: "f⁻¹(x₀)", compute: (v) => inverseOf(v, v.x0) },
      { key: "inverseSlope", label: "Steigung von f⁻¹", compute: (v) => 1 / v.a },
      { key: "slope", label: "Steigung von f", compute: (v) => v.a },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function riemannLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "Koeffizient a in f(x) = ax² + b", 0.25, 2, 0.25, 0.5),
      range("b", "Konstante b in f(x) = ax² + b", 0, 3, 0.5, 0),
      range("n", "Anzahl der Teilintervalle n", 2, 8, 1, 2, "", 0),
      range("right", "rechte Grenze", 1, 4, 0.5, 2),
    ],
    readouts: [
      { key: "lower", label: "Untersumme", compute: (v) => riemannSum(v, "lower") },
      { key: "upper", label: "Obersumme", emphasis: true, compute: (v) => riemannSum(v, "upper") },
      { key: "exact", label: "exakter Integralwert", compute: (v) => riemannIntegral(v) },
      { key: "difference", label: "Ober minus Unter", compute: (v) => riemannSum(v, "upper") - riemannSum(v, "lower") },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function integralFunctionLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "Koeffizient a in f(t) = at² + bt + 1", -1, 2, 0.5, 0.5),
      range("b", "Koeffizient b in f(t) = at² + bt + 1", -2, 2, 0.5, 0),
      range("left", "untere Grenze", -2, 1, 0.5, 0),
      range("x0", "obere Grenze x₀", -1, 3, 0.5, 1),
    ],
    readouts: [
      { key: "F", label: "F(x₀)", emphasis: true, compute: (v) => integralFunction(v, v.x0) },
      { key: "f", label: "f(x₀)", compute: (v) => integralIntegrand(v, v.x0) },
      { key: "width", label: "Intervalllänge x₀ − links", compute: (v) => v.x0 - v.left },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function mixedLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      choice("form", "Funktionstyp", mixedForms(spec), mixedForms(spec)[0][0]),
      range("a", "Parameter a", -2, 2, 0.5, 1),
      range("b", "Parameter b", -2, 2, 0.5, 0),
      range("c", "Parameter c", -1, 1, 0.5, 0),
      range("x0", "Stelle x₀", 0.5, 3, 0.5, 1.5),
    ],
    readouts: [
      { key: "value", label: "f(x₀)", emphasis: true, compute: (v) => mixedValue(v, v.x0) },
      { key: "slope", label: "f′(x₀)", compute: (v) => mixedSlope(v, v.x0) },
      { key: "curvature", label: "f″(x₀)", compute: (v) => mixedCurvature(v, v.x0) },
      { key: "domain", label: "Definitionsbereich", compute: (v) => mixedDomainNote(Math.round(v.form)) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function areaLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      choice("form", "Integrand", areaForms(spec), areaForms(spec)[0][0]),
      range("a", "Parameter a", -2, 2, 0.5, 1),
      range("b", "Parameter b", 1, 4, 1, 1),
      range("left", "untere Grenze", 0.5, 2, 0.5, 1),
      range("right", "obere Grenze", 2.5, 4, 0.5, 3),
    ],
    readouts: [
      { key: "area", label: "Flächenbilanz", emphasis: true, compute: (v) => areaDefinite(v) },
      { key: "absolute", label: "Flächeninhalt (Betrag)", compute: (v) => Math.abs(areaDefinite(v)) },
      { key: "midValue", label: "f in der Intervallmitte", compute: (v) => areaValue(v, (v.left + v.right) / 2) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function improperLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      choice(
        "art",
        "Integrand",
        [
          [0, "a/x² auf [1; ∞)"],
          [1, "a/x auf [1; ∞)"],
          [2, "a/(x + 1)² auf [0; ∞)"],
        ],
        0,
      ),
      range("a", "Parameter a", 0.5, 2, 0.5, 1),
      range("B", "obere Grenze B", 2, 8, 1, 4, "", 0),
    ],
    readouts: [
      { key: "tail", label: "Integral von der unteren Grenze bis B", emphasis: true, compute: (v) => improperTail(v) },
      { key: "limit", label: "Grenzwert für B gegen unendlich", compute: (v) => improperLimit(v) },
      { key: "converges", label: "endlicher Grenzwert?", compute: (v) => (Math.round(v.art) === 1 ? "nein" : "ja") },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function rotationLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "Streckfaktor a", 0.5, 2, 0.5, 1),
      range("b", "obere Grenze b", 1, 4, 0.5, 2),
    ],
    readouts: [
      { key: "volume", label: "Volumen V", emphasis: true, compute: (v) => rotationVolume(v) },
      { key: "radius", label: "Radius bei b", compute: (v) => rotationValue(v, v.b) },
      { key: "piCoefficient", label: "V geteilt durch π", compute: (v) => (rotationVolume(v) / Math.PI) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function odeLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("k", "Wachstumskonstante k", -0.5, 0.5, 0.25, 0),
      range("y0", "Anfangswert y₀", 1, 5, 1, 2),
      range("t", "Zeitpunkt t", 0, 4, 0.5, 1),
    ],
    readouts: [
      { key: "value", label: "y(t)", emphasis: true, compute: (v) => odeValue(v, v.t) },
      { key: "slope", label: "y′(t)", compute: (v) => odeSlope(v, v.t) },
      { key: "ratio", label: "y′(t) geteilt durch y(t)", compute: (v) => odeSlope(v, v.t) / odeValue(v, v.t) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function frequencyLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("k", "absolute Häufigkeit der Treffer", 0, 15, 1, 3, "", 0),
      range("n", "Anzahl der Versuche n", 15, 30, 1, 20, "", 0),
    ],
    readouts: [
      { key: "absolute", label: "absolute Häufigkeit", emphasis: true, compute: (v) => v.k },
      { key: "relative", label: "relative Häufigkeit", compute: (v) => v.k / v.n },
      { key: "percent", label: "relative Häufigkeit in Prozent", compute: (v) => (100 * v.k) / v.n, unit: "%", digits: 1 },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function treeLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("pA", "P(A)", 0.1, 0.9, 0.1, 0.5),
      range("pBA", "P(B | A)", 0.1, 0.9, 0.1, 0.5),
      range("pBnA", "P(B | Ā)", 0.1, 0.9, 0.1, 0.4),
    ],
    readouts: [
      { key: "pAB", label: "P(A ∩ B)", emphasis: true, compute: (v) => v.pA * v.pBA },
      { key: "pB", label: "P(B)", compute: (v) => v.pA * v.pBA + (1 - v.pA) * v.pBnA },
      { key: "pA_B", label: "P(A | B)", compute: (v) => (v.pA * v.pBA) / (v.pA * v.pBA + (1 - v.pA) * v.pBnA) },
      { key: "pA", label: "P(A)", compute: (v) => v.pA },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function contingencyLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n11", "A und B", 1, 10, 1, 1, "", 0),
      range("n10", "A und nicht B", 1, 10, 1, 2, "", 0),
      range("n01", "nicht A und B", 1, 10, 1, 3, "", 0),
      range("n00", "weder A noch B", 1, 10, 1, 4, "", 0),
    ],
    readouts: [
      { key: "pA", label: "P(A)", emphasis: true, compute: (v) => (v.n11 + v.n10) / (v.n11 + v.n10 + v.n01 + v.n00) },
      { key: "pB", label: "P(B)", compute: (v) => (v.n11 + v.n01) / (v.n11 + v.n10 + v.n01 + v.n00) },
      { key: "pAB", label: "P(A ∩ B)", compute: (v) => v.n11 / (v.n11 + v.n10 + v.n01 + v.n00) },
      { key: "pA_B", label: "P(A | B)", compute: (v) => v.n11 / (v.n11 + v.n01) },
      { key: "pB_A", label: "P(B | A)", compute: (v) => v.n11 / (v.n11 + v.n10) },
      {
        key: "independent",
        label: "stochastisch unabhängig?",
        compute: (v) => (Math.abs(v.n11 * v.n00 - v.n10 * v.n01) < 1e-9 ? "ja" : "nein"),
      },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function countLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n", "Anzahl n", 5, 10, 1, 5, "", 0),
      range("k", "Auswahl k", 0, 5, 1, 2, "", 0),
    ],
    readouts: [
      { key: "perms", label: "Permutationen n!", compute: (v) => factorial(Math.round(v.n)) },
      { key: "variations", label: "Variationen V(n, k)", compute: (v) => variations(Math.round(v.n), Math.round(v.k)) },
      { key: "combinations", label: "Kombinationen C(n, k)", emphasis: true, compute: (v) => combinations(Math.round(v.n), Math.round(v.k)) },
      { key: "probability", label: "1 geteilt durch C(n, k)", compute: (v) => 1 / combinations(Math.round(v.n), Math.round(v.k)) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function linearSystemLab(spec: LessonSpec): LabDefinition {
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "a in x + a·y = b", 0, 2, 1, 0, "", 0),
      range("b", "b in x + a·y = b", 0, 4, 1, 1, "", 0),
      range("c", "c in c·x + 3y = d", 0, 2, 1, 0, "", 0),
      range("d", "d in c·x + 3y = d", 0, 6, 1, 2, "", 0),
    ],
    readouts: [
      { key: "x", label: "x", emphasis: true, compute: (v) => (3 * v.b - v.a * v.d) / (3 - v.a * v.c) },
      { key: "y", label: "y", compute: (v) => (v.d - v.c * v.b) / (3 - v.a * v.c) },
      { key: "det", label: "Determinante", compute: (v) => 3 - v.a * v.c },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function vectorLab(spec: LessonSpec): LabDefinition {
  const det = (v: Record<string, number>) =>
    v.x * (v.v - v.w) - v.y * (v.u - v.w) + v.z * (v.u - v.v);
  const readouts: LabDefinition["readouts"] = [
    { key: "norm", label: "|a→|", emphasis: true, compute: (v) => Math.hypot(v.x, v.y, v.z) },
    { key: "dot", label: "a→ · b→", compute: (v) => v.x * v.u + v.y * v.v + v.z * v.w },
    {
      key: "parallel",
      label: "kollinear?",
      compute: (v) => {
        const cross = Math.hypot(v.y * v.w - v.z * v.v, v.z * v.u - v.x * v.w, v.x * v.v - v.y * v.u);
        const normA = Math.hypot(v.x, v.y, v.z);
        const normB = Math.hypot(v.u, v.v, v.w);
        return cross < 1e-9 && normA > 0 && normB > 0 ? "ja" : "nein";
      },
    },
    {
      key: "crossArea",
      label: "Fläche des Spannparallelogramms",
      compute: (v) => Math.hypot(v.y * v.w - v.z * v.v, v.z * v.u - v.x * v.w, v.x * v.v - v.y * v.u),
    },
  ];
  if (spec.id === "n17-spatprodukt-parameter") {
    readouts.push({ key: "det", label: "Spatvolumen mit c→ = (1 | 1 | 1)", compute: (v) => Math.abs(det(v)) });
  }
  if (spec.id === "n14c-vektoroperationen-kraft-schwerpunkt") {
    readouts.push({
      key: "sumNorm",
      label: "|a→ + b→|",
      emphasis: true,
      compute: (v) => Math.hypot(v.x + v.u, v.y + v.v, v.z + v.w),
    });
    readouts.push({
      key: "diffNorm",
      label: "|a→ − b→|",
      compute: (v) => Math.hypot(v.x - v.u, v.y - v.v, v.z - v.w),
    });
  }
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("x", "x-Koordinate von a→", -4, 4, 1, 1, "", 0),
      range("y", "y-Koordinate von a→", -4, 4, 1, 0, "", 0),
      range("z", "z-Koordinate von a→", -4, 4, 1, 0, "", 0),
      range("u", "x-Koordinate von b→", -4, 4, 1, 0, "", 0),
      range("v", "y-Koordinate von b→", -4, 4, 1, 1, "", 0),
      range("w", "z-Koordinate von b→", -4, 4, 1, 0, "", 0),
    ],
    readouts,
    goals: customLabGoals(spec.id) ?? [],
  };
}

function bernoulliLab(spec: LessonSpec): LabDefinition {
  return {
    kind: "bernoulli-distribution",
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n", "Kettenlänge n", 2, 10, 1, 2, "", 0),
      range("p", "Trefferwahrscheinlichkeit p", 0.1, 0.9, 0.1, 0.5),
      range("k", "Trefferzahl k", 0, 10, 1, 0, "", 0),
    ],
    readouts: [
      { key: "exact", label: "P(X = k)", emphasis: true, compute: (v) => (v.k <= v.n ? binomialProbability(v.n, v.k, v.p) : 0) },
      { key: "expected", label: "Erwartungswert μ", compute: (v) => v.n * v.p },
      { key: "sigma", label: "Standardabweichung σ", compute: (v) => Math.sqrt(v.n * v.p * (1 - v.p)) },
      { key: "cumulative", label: "P(X ≤ k)", compute: (v) => cumulativeBinomial(v.n, v.p, 0, Math.min(v.n, v.k)) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function randomVariableLab(spec: LessonSpec): LabDefinition {
  return {
    kind: "random-variable-distribution",
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n", "Kettenlänge n", 2, 10, 1, 2, "", 0),
      range("p", "Trefferwahrscheinlichkeit p", 0.1, 0.9, 0.1, 0.5),
      range("k", "Trefferzahl k", 0, 10, 1, 0, "", 0),
    ],
    readouts: [
      { key: "exact", label: "P(X = k)", emphasis: true, compute: (v) => (v.k <= v.n ? binomialProbability(v.n, v.k, v.p) : 0) },
      { key: "expected", label: "Erwartungswert μ", compute: (v) => v.n * v.p },
      { key: "sigma", label: "Standardabweichung σ", compute: (v) => Math.sqrt(v.n * v.p * (1 - v.p)) },
      { key: "variance", label: "Varianz σ²", compute: (v) => v.n * v.p * (1 - v.p) },
      { key: "cumulative", label: "P(X ≤ k)", compute: (v) => cumulativeBinomial(v.n, v.p, 0, Math.min(v.n, v.k)) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function hypothesisLab(spec: LessonSpec): LabDefinition {
  const risk = (v: Record<string, number>) => cumulativeBinomial(v.n, v.p0, v.cutoff, v.n);
  const power = (v: Record<string, number>) => cumulativeBinomial(v.n, v.p1, v.cutoff, v.n);
  return {
    kind: "hypothesis-test",
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n", "Stichprobenumfang n", 10, 30, 5, 20, "", 0),
      range("p0", "Nullhypothese p₀", 0.2, 0.8, 0.1, 0.5),
      range("p1", "alternative Trefferquote p₁", 0.2, 0.9, 0.1, 0.5),
      range("cutoff", "kritischer Wert k", 0, 30, 1, 30, "", 0),
    ],
    readouts: [
      { key: "alpha", label: "Risiko erster Art", emphasis: true, compute: risk },
      { key: "power", label: "Trennschärfe", compute: power },
      { key: "beta", label: "Risiko zweiter Art", compute: (v) => 1 - power(v) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function planeLab(spec: LessonSpec): LabDefinition {
  const norm = (v: Record<string, number>) => Math.hypot(v.n1, v.n2, v.n3);
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n1", "x-Komponente des Normalenvektors n→", -1, 1, 1, 1, "", 0),
      range("n2", "y-Komponente des Normalenvektors n→", -1, 1, 1, 0, "", 0),
      range("n3", "z-Komponente des Normalenvektors n→", -1, 1, 1, 0, "", 0),
      range("d", "rechte Seite d in n→ · x→ = d", 0, 6, 1, 1, "", 0),
    ],
    readouts: [
      { key: "norm", label: "|n→|", compute: norm },
      { key: "distanceOrigin", label: "Abstand der Ebene vom Ursprung", emphasis: true, compute: (v) => (norm(v) > 0 ? Math.abs(v.d) / norm(v) : 0) },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function linePlaneLab(spec: LessonSpec): LabDefinition {
  const normU = (v: Record<string, number>) => Math.hypot(v.a, v.b, v.c);
  const normN = (v: Record<string, number>) => Math.hypot(v.n1, v.n2, v.n3);
  const dot = (v: Record<string, number>) => v.a * v.n1 + v.b * v.n2 + v.c * v.n3;
  const crossLen = (v: Record<string, number>) =>
    Math.hypot(
      v.b * v.n3 - v.c * v.n2,
      v.c * v.n1 - v.a * v.n3,
      v.a * v.n2 - v.b * v.n1,
    );
  const angle = (v: Record<string, number>) => {
    const denom = normU(v) * normN(v);
    if (denom < 1e-12) return 0;
    const ratio = Math.min(1, Math.max(0, Math.abs(dot(v)) / denom));
    return (Math.asin(ratio) * 180) / Math.PI;
  };
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "x-Komponente des Richtungsvektors u→", -2, 2, 1, 1, "", 0),
      range("b", "y-Komponente des Richtungsvektors u→", -2, 2, 1, 0, "", 0),
      range("c", "z-Komponente des Richtungsvektors u→", -2, 2, 1, 0, "", 0),
      range("n1", "x-Komponente des Normalenvektors n→", -2, 2, 1, 1, "", 0),
      range("n2", "y-Komponente des Normalenvektors n→", -2, 2, 1, 1, "", 0),
      range("n3", "z-Komponente des Normalenvektors n→", -2, 2, 1, 0, "", 0),
    ],
    readouts: [
      { key: "angle", label: "Schnittwinkel zwischen Gerade und Ebene", emphasis: true, compute: angle, unit: "°" },
      { key: "dot", label: "u→ · n→", compute: dot },
      {
        key: "relation",
        label: "Lage der Geraden zur Ebene",
        compute: (v) => {
          if (normU(v) < 1e-9 || normN(v) < 1e-9) return "nicht definiert";
          if (Math.abs(dot(v)) < 1e-9) return "liegt in der Ebene";
          if (crossLen(v) < 1e-9) return "senkrecht zur Ebene";
          return "schräg schneidend";
        },
      },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function pointPlaneLab(spec: LessonSpec): LabDefinition {
  const normN = (v: Record<string, number>) => Math.hypot(v.n1, v.n2, v.n3);
  const dot = (v: Record<string, number>) => v.n1 * v.p1 + v.n2 * v.p2 + v.n3 * v.p3;
  const foot = (v: Record<string, number>): [number, number, number] => {
    const n2 = v.n1 ** 2 + v.n2 ** 2 + v.n3 ** 2;
    if (n2 < 1e-12) return [v.p1, v.p2, v.p3];
    const k = dot(v) / n2;
    return [v.p1 - k * v.n1, v.p2 - k * v.n2, v.p3 - k * v.n3];
  };
  const mirror = (v: Record<string, number>): [number, number, number] => {
    const n2 = v.n1 ** 2 + v.n2 ** 2 + v.n3 ** 2;
    if (n2 < 1e-12) return [v.p1, v.p2, v.p3];
    const k = (2 * dot(v)) / n2;
    return [v.p1 - k * v.n1, v.p2 - k * v.n2, v.p3 - k * v.n3];
  };
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n1", "x-Komponente des Normalenvektors n→", 1, 2, 1, 1, "", 0),
      range("n2", "y-Komponente des Normalenvektors n→", -1, 1, 1, 0, "", 0),
      range("n3", "z-Komponente des Normalenvektors n→", -1, 1, 1, 0, "", 0),
      range("p1", "x-Koordinate des Punktes P", -2, 2, 1, 1, "", 0),
      range("p2", "y-Koordinate des Punktes P", -2, 2, 1, 0, "", 0),
      range("p3", "z-Koordinate des Punktes P", -2, 2, 1, 0, "", 0),
    ],
    readouts: [
      { key: "distance", label: "Abstand des Punktes von der Ebene", emphasis: true, compute: (v) => (normN(v) > 0 ? Math.abs(dot(v)) / normN(v) : 0) },
      { key: "footX", label: "x-Koordinate des Lotfußpunkts", compute: (v) => foot(v)[0] },
      { key: "footY", label: "y-Koordinate des Lotfußpunkts", compute: (v) => foot(v)[1] },
      { key: "footZ", label: "z-Koordinate des Lotfußpunkts", compute: (v) => foot(v)[2] },
      { key: "mirrorX", label: "x-Koordinate des Spiegelpunktes", compute: (v) => mirror(v)[0] },
      { key: "mirrorY", label: "y-Koordinate des Spiegelpunktes", compute: (v) => mirror(v)[1] },
      { key: "mirrorZ", label: "z-Koordinate des Spiegelpunktes", compute: (v) => mirror(v)[2] },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function urnLab(spec: LessonSpec): LabDefinition {
  const draw = (values: LabValues): LabValues => {
    const red = Math.round(values.red);
    const blue = Math.round(values.blue);
    const without = Math.round(values.mode) === 1;
    const total = red + blue - (without ? values.draws : 0);
    if (total <= 0) return { ...values };
    const redLeft = red - (without ? values.hits : 0);
    const seed = (Math.round(values.seed) * 1103515245 + 12345) % 2147483648;
    const hit = (seed / 2147483648) * total < redLeft;
    return {
      ...values,
      seed,
      draws: values.draws + 1,
      hits: values.hits + (hit ? 1 : 0),
      misses: values.misses + (hit ? 0 : 1),
    };
  };
  const restart: LabValues = { draws: 0, hits: 0, misses: 0, seed: 1 };
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("red", "rote Kugeln", 1, 6, 1, 3, "", 0),
      range("blue", "blaue Kugeln", 1, 6, 1, 2, "", 0),
      choice("mode", "Ziehen", [[0, "mit Zurücklegen"], [1, "ohne Zurücklegen"]], 0),
      state("draws", 0),
      state("hits", 0),
      state("misses", 0),
      state("seed", 1),
    ],
    readouts: [
      { key: "draws", label: "Züge", compute: (v) => v.draws },
      { key: "hits", label: "rote Kugeln gezogen", compute: (v) => v.hits },
      { key: "misses", label: "blaue Kugeln gezogen", compute: (v) => v.misses },
      {
        key: "relative",
        label: "relative Häufigkeit rot",
        emphasis: true,
        compute: (v) => (v.draws > 0 ? v.hits / v.draws : 0),
      },
      { key: "expected", label: "erwartete Quote rot", compute: (v) => v.red / (v.red + v.blue) },
    ],
    goals: customLabGoals(spec.id) ?? [],
    actions: [
      { id: "ziehen", label: "Kugel ziehen", apply: (values) => draw(values) },
      {
        id: "simulation",
        label: "Simulation mit 50 Zügen",
        apply: (values) => {
          let next = values;
          for (let i = 0; i < 50; i++) next = draw(next);
          return next;
        },
      },
      { id: "neustart", label: "Neu starten", apply: (values) => ({ ...values, ...restart }) },
    ],
  };
}

function basisLab(spec: LessonSpec): LabDefinition {
  const crossLen = (a: [number, number, number], b: [number, number, number]) =>
    Math.hypot(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]);
  const span = (v: LabValues): string => {
    const a: [number, number, number] = [v.ax, v.ay, v.az];
    const b: [number, number, number] = [v.bx, v.by, v.bz];
    const c: [number, number, number] = [v.cx, v.cy, v.cz];
    if (Math.abs(basisDeterminant(v)) > 1e-9) return "IR³";
    if (crossLen(a, b) > 1e-9 || crossLen(a, c) > 1e-9 || crossLen(b, c) > 1e-9) return "Ebene";
    const any = Math.hypot(a[0], a[1], a[2]) + Math.hypot(b[0], b[1], b[2]) + Math.hypot(c[0], c[1], c[2]);
    return any > 1e-9 ? "Gerade" : "nur der Ursprung";
  };
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("ax", "x-Koordinate von a→", -3, 3, 1, 1, "", 0),
      range("ay", "y-Koordinate von a→", -3, 3, 1, 1, "", 0),
      range("az", "z-Koordinate von a→", -3, 3, 1, 0, "", 0),
      range("bx", "x-Koordinate von b→", -3, 3, 1, 0, "", 0),
      range("by", "y-Koordinate von b→", -3, 3, 1, 1, "", 0),
      range("bz", "z-Koordinate von b→", -3, 3, 1, 1, "", 0),
      range("cx", "x-Koordinate von c→", -3, 3, 1, 1, "", 0),
      range("cy", "y-Koordinate von c→", -3, 3, 1, 0, "", 0),
      range("cz", "z-Koordinate von c→", -3, 3, 1, 1, "", 0),
    ],
    readouts: [
      { key: "det", label: "Determinante det(a→, b→, c→)", emphasis: true, compute: (v) => basisDeterminant(v) },
      { key: "volume", label: "Spatvolumen", compute: (v) => Math.abs(basisDeterminant(v)) },
      {
        key: "independent",
        label: "linear unabhängig?",
        compute: (v) => (Math.abs(basisDeterminant(v)) > 1e-9 ? "ja" : "nein"),
      },
      { key: "span", label: "aufgespannter Raum", compute: span },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function tracesLab(spec: LessonSpec): LabDefinition {
  const num1 = (value: number): string => {
    const rounded = Math.round(value * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(".", ",");
  };
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "Achsenabschnitt a auf der x-Achse", 1, 4, 0.5, 2),
      range("b", "Achsenabschnitt b auf der y-Achse", 1, 4, 0.5, 3),
      range("c", "Achsenabschnitt c auf der z-Achse", 1, 4, 0.5, 4),
    ],
    readouts: [
      { key: "volume", label: "Volumen des Tetraeders", emphasis: true, compute: (v) => (v.a * v.b * v.c) / 6 },
      {
        key: "distance",
        label: "Abstand der Ebene vom Ursprung",
        compute: (v) => 1 / Math.sqrt(1 / v.a ** 2 + 1 / v.b ** 2 + 1 / v.c ** 2),
      },
      {
        key: "traceXY",
        label: "Spurgerade in der xy-Ebene",
        compute: (v) => `x/${num1(v.a)} + y/${num1(v.b)} = 1`,
      },
      {
        key: "points",
        label: "Achsenschnittpunkte",
        compute: (v) => `(${num1(v.a)} | 0 | 0), (0 | ${num1(v.b)} | 0), (0 | 0 | ${num1(v.c)})`,
      },
    ],
    goals: customLabGoals(spec.id) ?? [],
  };
}

function labOf(spec: LessonSpec): LabDefinition {
  switch (spec.lab.kind) {
    case "rational-graph":
      return rationalLab(spec);
    case "ln-graph":
      return lnLab(spec);
    case "inverse-graph":
      return inverseLab(spec);
    case "riemann-sum":
      return riemannLab(spec);
    case "integral-function":
      return integralFunctionLab(spec);
    case "mixed-graph":
      return mixedLab(spec);
    case "area-lab":
      return areaLab(spec);
    case "improper-lab":
      return improperLab(spec);
    case "urn-lab":
      return urnLab(spec);
    case "basis-lab":
      return basisLab(spec);
    case "traces-lab":
      return tracesLab(spec);
    case "rotation-lab":
      return rotationLab(spec);
    case "ode-graph":
      return odeLab(spec);
    case "frequency-lab":
      return frequencyLab(spec);
    case "tree-lab":
      return treeLab(spec);
    case "contingency-table":
      return contingencyLab(spec);
    case "count-lab":
      return countLab(spec);
    case "linear-system":
      return linearSystemLab(spec);
    case "plane-lab":
      return planeLab(spec);
    case "line-plane-lab":
      return linePlaneLab(spec);
    case "point-plane-lab":
      return pointPlaneLab(spec);
    case "bernoulli-distribution":
      return bernoulliLab(spec);
    case "random-variable-distribution":
      return randomVariableLab(spec);
    case "hypothesis-test":
      return hypothesisLab(spec);
    case "space-vectors":
      return vectorLab(spec);
    default:
      throw new Error(`Lab kind ${spec.lab.kind} is not used by Mathematik 13`);
  }
}

// ─── Goals per lesson ─────────────────────────────────────────────────────

function customLabGoals(id: string): LabGoal[] | undefined {
  type GoalSpec = [string, string, (v: Record<string, number>) => boolean];
  const goals = (entries: GoalSpec[]): LabGoal[] =>
    entries.map(([goalId, text, check]) => ({ id: goalId, text, check }));
  const cross = (v: Record<string, number>) =>
    Math.hypot(v.y * v.w - v.z * v.v, v.z * v.u - v.x * v.w, v.x * v.v - v.y * v.u);
  const vecA = (v: Record<string, number>) => Math.hypot(v.x, v.y, v.z);
  const vecB = (v: Record<string, number>) => Math.hypot(v.u, v.v, v.w);
  const dot = (v: Record<string, number>) => v.x * v.u + v.y * v.v + v.z * v.w;
  const detC = (v: Record<string, number>) =>
    Math.abs(v.x * (v.v - v.w) - v.y * (v.u - v.w) + v.z * (v.u - v.v));

  if (id === "t1-umkehrbarkeit") return goals([
    ["steigend", "Stelle eine steigende Umkehrfunktion mit a > 0 und f(x₀) > x₀ ein.", (v) => v.a > 0 && inverseValue(v, v.x0) > v.x0],
    ["fallende-basis", "Wähle b < 0, damit der Graph unterhalb der x-Achse startet.", (v) => v.b < 0],
    ["inverse-negativ", "Erzeuge f⁻¹(x₀) < 0 bei positivem a.", (v) => inverseOf(v, v.x0) < 0 && v.a > 0],
  ]);
  if (id === "t2-umkehrfunktion-graph-term") return goals([
    ["gleiche-steigung", "Wähle a = 1 und b = −1: f und f⁻¹ haben dieselbe Steigung 1.", (v) => v.a === 1 && v.b === -1],
    ["inverse-klein", "Erzeuge f⁻¹(x₀) < 0.", (v) => inverseOf(v, v.x0) < 0],
    ["fixpunkt", "Finde eine Stelle mit f⁻¹(x₀) = f(x₀) bei a ≠ 1.", (v) => v.a !== 1 && Math.abs(inverseValue(v, v.x0) - inverseOf(v, v.x0)) < 1e-9],
  ]);
  if (id === "t3-umkehrregel-wurzel-ln-arctan") return goals([
    ["flach", "Wähle a = 2, damit die Umkehrfunktion die Steigung 0,5 hat.", (v) => v.a === 2],
    ["steil", "Erzeuge eine Umkehrfunktion mit Steigung 2.", (v) => Math.abs(1 / v.a - 2) < 1e-9],
    ["punkt", "Erzeuge f(x₀) > 0 und f⁻¹(x₀) > 0 mit a ≠ 1.", (v) => v.a !== 1 && inverseValue(v, v.x0) > 0 && inverseOf(v, v.x0) > 0],
  ]);

  if (id === "t4-ober-untersumme") return goals([
    ["acht-teile", "Teile das Intervall in acht Teilintervalle.", (v) => Math.round(v.n) === 8],
    ["fein-daneben", "Erzeuge eine Lücke zwischen Ober- und Untersumme unter 1.", (v) => riemannSum(v, "upper") - riemannSum(v, "lower") < 1],
    ["gross", "Erzeuge einen exakten Integralwert über 5.", (v) => riemannIntegral(v) > 5],
  ]);
  if (id === "t5-integralfunktion-hauptsatz") return goals([
    ["positiv", "Erzeuge F(x₀) > 2 mit x₀ > links.", (v) => v.x0 > v.left && integralFunction(v, v.x0) > 2],
    ["negativ", "Erzeuge F(x₀) < −1.", (v) => integralFunction(v, v.x0) < -1],
    ["steil", "Wähle f(x₀) > 2, damit die Integralfunktion dort stark steigt.", (v) => integralIntegrand(v, v.x0) > 2],
  ]);

  if (id === "t6-partielle-integration") return goals([
    ["positiv", "Wähle die Form a·x·e^x und erzeuge eine positive Flächenbilanz unter 30.", (v) => Math.round(v.form) === 0 && areaDefinite(v) > 0 && areaDefinite(v) < 30],
    ["negative-bilanz", "Erzeuge durch negatives a eine negative Flächenbilanz.", (v) => v.a < 0 && areaDefinite(v) < -1],
    ["ln-form", "Wechsle zu a·ln(x) + b und erzeuge eine Fläche über 2.", (v) => Math.round(v.form) === 3 && areaDefinite(v) > 2],
  ]);
  if (id === "t7-substitution-partialbruch") return goals([
    ["substitution", "Wähle a·x/(x² + b) mit positivem a und einer Fläche über 0,5.", (v) => Math.round(v.form) === 1 && v.a > 0 && areaDefinite(v) > 0.5],
    ["partialbruch", "Wähle a/(x + b) mit positivem a; die Fläche soll über 0,3 liegen.", (v) => Math.round(v.form) === 2 && v.a > 0 && areaDefinite(v) > 0.3],
    ["quadratischer-nenner", "Wähle a/(x + b)² und erzeuge eine Fläche über 0,1.", (v) => Math.round(v.form) === 4 && areaDefinite(v) > 0.1],
  ]);
  if (id === "t8-uneigentliche-integrale") return goals([
    ["endlich", "Wähle ein konvergentes Integral mit Grenzwert 2.", (v) => typeof improperLimit(v) === "number" && improperLimit(v) === 2],
    ["divergent", "Wähle die divergente Form a/x mit positivem a.", (v) => Math.round(v.art) === 1 && v.a > 0],
    ["teilflaeche", "Erzeuge eine Teilfläche bis B über 1,2.", (v) => improperTail(v) > 1.2],
  ]);

  if (id === "t9-rotationskoerper") return goals([
    ["grosses-volumen", "Erzeuge ein Rotationsvolumen über 20.", (v) => rotationVolume(v) > 20],
    ["radius", "Erzeuge einen Radius über 2,5 bei b.", (v) => rotationValue(v, v.b) > 2.5],
    ["pi-anteil", "Wähle V/π größer als 6.", (v) => rotationVolume(v) / Math.PI > 6],
  ]);
  if (id === "t10-verknuepfte-funktionen-grenzwerte") return goals([
    ["log-wachstum", "Wähle eine Logarithmusfunktion a·ln(x) + bx + c mit f(x₀) > 1.", (v) => Math.round(v.form) === 1 && mixedValue(v, v.x0) > 1],
    ["fallend", "Erzeuge f′(x₀) < −0,5.", (v) => mixedSlope(v, v.x0) < -0.5],
    ["wendung", "Erzeuge f″(x₀) mit Betrag größer als 1.", (v) => Math.abs(mixedCurvature(v, v.x0)) > 1],
  ]);

  if (id === "t11-dgl-begriff-loesungen") return goals([
    ["wachstum", "Wähle k > 0, damit die Lösung exponentiell wächst.", (v) => v.k > 0 && v.t > 0],
    ["zerfall", "Wähle k < 0 und einen Zeitpunkt t > 1.", (v) => v.k < 0 && v.t > 1],
    ["konstant", "Wähle k = 0 und t ≥ 2: Die Lösung bleibt konstant.", (v) => v.k === 0 && v.t >= 2],
  ]);
  if (id === "t12-separation-anfangswert") return goals([
    ["start", "Wähle t = 0, damit y(t) den Anfangswert zeigt.", (v) => v.t === 0],
    ["abnahme", "Erzeuge eine Abnahme mit y′(t) < −0,2.", (v) => odeSlope(v, v.t) < -0.2],
    ["verdopplung", "Erzeuge y(t) > 4 bei positivem k.", (v) => v.k > 0 && odeValue(v, v.t) > 4],
  ]);

  if (id === "t13-zufallsexperiment-ereignisse") return goals([
    ["schnitt", "Erzeuge P(A ∩ B) > 0,3.", (v) => v.pA * v.pBA > 0.3],
    ["bedingt", "Erzeuge P(A | B) > 0,6.", (v) => (v.pA * v.pBA) / (v.pA * v.pBA + (1 - v.pA) * v.pBnA) > 0.6],
    ["unabhaengig-nah", "Wähle P(B | A) = P(B | Ā): B hängt nicht von A ab.", (v) => Math.abs(v.pBA - v.pBnA) < 1e-9],
  ]);
  if (id === "t14-haeufigkeiten-grosse-zahlen") return goals([
    ["relativ-null", "Wähle k = 0 Treffer.", (v) => Math.round(v.k) === 0],
    ["relativ-eins", "Wähle n = 15 und k = 15: relative Häufigkeit 1.", (v) => Math.round(v.n) === 15 && Math.round(v.k) === 15],
    ["viele-versuche", "Wähle n = 30 Versuche und eine relative Häufigkeit um 0,5.", (v) => Math.round(v.n) === 30 && Math.abs(v.k / v.n - 0.5) < 0.06],
  ]);
  if (id === "t15-laplace-baumdiagramm") return goals([
    ["beide-gleich", "Wähle P(A) = 0,7 und P(B | A) = 0,9.", (v) => v.pA === 0.7 && v.pBA === 0.9],
    ["pfad-klein", "Erzeuge P(A ∩ B) unter 0,05.", (v) => v.pA * v.pBA < 0.05],
    ["zweiter-pfad", "Erzeuge P(Ā ∩ B) > 0,4.", (v) => (1 - v.pA) * v.pBnA > 0.4],
  ]);
  if (id === "t16-vierfeldertafel") return goals([
    ["unabhaengig", "Stelle alle vier Felder gleich ein: Unabhängigkeit liegt vor.", (v) => v.n11 === v.n10 && v.n10 === v.n01 && v.n01 === v.n00],
    ["bedingt-gross", "Erzeuge P(A | B) > 0,8.", (v) => v.n11 / (v.n11 + v.n01) > 0.8],
    ["p-ab", "Erzeuge P(A ∩ B) > 0,3.", (v) => v.n11 / (v.n11 + v.n10 + v.n01 + v.n00) > 0.3],
  ]);

  if (id === "t17-bedingte-wahrscheinlichkeit") return goals([
    ["bedingt", "Wähle P(B | A) = 0,9 und P(A) = 0,7.", (v) => v.pBA === 0.9 && v.pA === 0.7],
    ["bedingt-hoch", "Erzeuge P(A | B) > 0,75.", (v) => (v.pA * v.pBA) / (v.pA * v.pBA + (1 - v.pA) * v.pBnA) > 0.75],
    ["b-niedrig", "Erzeuge P(B) < 0,3.", (v) => v.pA * v.pBA + (1 - v.pA) * v.pBnA < 0.3],
  ]);
  if (id === "t18-unabhaengigkeit-fehlinterpretation") return goals([
    ["unabhaengig", "Stelle die Randhäufigkeiten so ein, dass Unabhängigkeit gilt.", (v) => Math.abs(v.n11 * v.n00 - v.n10 * v.n01) < 1e-9],
    ["positiv-abhaengig", "Erzeuge P(A | B) > P(B | A) bei positivem Zusammenhang.", (v) => v.n11 / (v.n11 + v.n01) > v.n11 / (v.n11 + v.n10) && Math.abs(v.n11 * v.n00 - v.n10 * v.n01) > 1e-9 && v.n11 * v.n00 > v.n10 * v.n01],
    ["pA-gross", "Erzeuge P(A) > 0,6.", (v) => (v.n11 + v.n10) / (v.n11 + v.n10 + v.n01 + v.n00) > 0.6],
  ]);

  if (id === "t19-kombinatorik") return goals([
    ["zehn", "Wähle n = 10.", (v) => Math.round(v.n) === 10],
    ["grosse-kombination", "Erzeuge C(n, k) > 100.", (v) => combinations(Math.round(v.n), Math.round(v.k)) > 100],
    ["variation", "Erzeuge V(n, k) > 1000.", (v) => variations(Math.round(v.n), Math.round(v.k)) > 1000],
  ]);
  if (id === "t20-bernoulli-ketten") return goals([
    ["lange-kette", "Wähle n ≥ 8 Stufen.", (v) => Math.round(v.n) >= 8],
    ["hohe-quote", "Wähle p = 0,9.", (v) => Math.abs(v.p - 0.9) < 1e-9],
    ["zwei-treffer", "Wähle k = 2 bei n ≥ 5.", (v) => Math.round(v.k) === 2 && Math.round(v.n) >= 5],
  ]);

  if (id === "t21-zufallsgroesse-masszahlen") return goals([
    ["erwartung", "Erzeuge μ > 5.", (v) => v.n * v.p > 5],
    ["varianz", "Erzeuge eine Varianz über 1,5.", (v) => v.n * v.p * (1 - v.p) > 1.5],
    ["streuung", "Erzeuge σ > 1,2.", (v) => Math.sqrt(v.n * v.p * (1 - v.p)) > 1.2],
  ]);
  if (id === "t22-binomial-kumuliert") return goals([
    ["kumuliert", "Erzeuge P(X ≤ k) > 0,8.", (v) => cumulativeBinomial(v.n, v.p, 0, Math.min(v.n, v.k)) > 0.8],
    ["genau", "Wähle k = 2 und n ≥ 4.", (v) => Math.round(v.k) === 2 && Math.round(v.n) >= 4],
    ["gegenereignis", "Erzeuge P(X ≤ k) < 0,3 mit k ≥ 1.", (v) => Math.round(v.k) >= 1 && cumulativeBinomial(v.n, v.p, 0, Math.min(v.n, v.k)) < 0.3],
  ]);

  if (id === "t23-hypothesentest-fehler") return goals([
    ["alpha-klein", "Wähle den kritischen Wert so, dass das Risiko erster Art höchstens 0,05 ist.", (v) => v.cutoff <= v.n && cumulativeBinomial(v.n, v.p0, v.cutoff, v.n) <= 0.05 && cumulativeBinomial(v.n, v.p0, v.cutoff, v.n) > 0],
    ["beta-sichtbar", "Erzeuge ein Risiko zweiter Art über 0,5 bei p₁ > p₀.", (v) => v.p1 > v.p0 && v.cutoff <= v.n && 1 - cumulativeBinomial(v.n, v.p1, v.cutoff, v.n) > 0.5],
    ["gross", "Wähle n = 30 und k ≤ n.", (v) => Math.round(v.n) === 30 && v.cutoff <= v.n],
  ]);
  if (id === "t24-signifikanzniveau-interpretation") return goals([
    ["niveau", "Finde den größten kritischen Wert mit α ≤ 0,05.", (v) => {
      const alpha = cumulativeBinomial(v.n, v.p0, v.cutoff, v.n);
      const prev = v.cutoff > 0 ? cumulativeBinomial(v.n, v.p0, v.cutoff - 1, v.n) : 1;
      return v.cutoff <= v.n && alpha <= 0.05 && prev > 0.05;
    }],
    ["streng", "Erzeuge 0 < α < 0,01.", (v) => { const a = cumulativeBinomial(v.n, v.p0, v.cutoff, v.n); return v.cutoff <= v.n && a > 0 && a < 0.01; }],
    ["trennschaerfe", "Erzeuge Trennschärfe über 0,8 bei p₁ > p₀.", (v) => v.p1 > v.p0 && v.cutoff <= v.n && cumulativeBinomial(v.n, v.p1, v.cutoff, v.n) > 0.8],
  ]);

  if (id === "n1-gebrochenrational-grundlagen") return goals([
    ["wert-gross", "Erzeuge f(x₀) > 1 mit positivem a.", (v) => rationalValue(v, v.x0) > 1 && v.a > 0],
    ["pol-negativ", "Erzeuge f(x₀) < 0.", (v) => rationalValue(v, v.x0) < 0],
    ["steigend", "Erzeuge f′(x₀) > 0.", (v) => rationalSlope(v, v.x0) > 0],
  ]);
  if (id === "n2-definitionsluecken-asymptoten") return goals([
    ["pol-nahe", "Wähle x₀ = 0,5 und c = 0,5: Die Stelle liegt nahe der Polstelle.", (v) => v.x0 === 0.5 && v.c === 0.5],
    ["senkrecht", "Erzeuge f(x₀) < −1 bei positiver Stelle.", (v) => rationalValue(v, v.x0) < -1],
    ["asymptote", "Wähle a = 2, damit die waagrechte Asymptote y = 2 ist.", (v) => v.a === 2],
  ]);
  if (id === "n3-ableitung-terme-graph") return goals([
    ["extrem", "Erzeuge eine nahezu waagrechte Tangente: |f′(x₀)| < 0,1 bei x₀ > 0.", (v) => v.x0 > 0 && Math.abs(rationalSlope(v, v.x0)) < 0.1],
    ["negative-steigung", "Erzeuge eine negative Steigung f′(x₀) < −0,5.", (v) => rationalSlope(v, v.x0) < -0.5],
    ["positive-steigung", "Erzeuge eine positive Steigung f′(x₀) > 1.", (v) => rationalSlope(v, v.x0) > 1],
  ]);
  if (id === "n4-stammfunktion-flaeche-anwendung") return goals([
    ["log-flaeche", "Wähle die Form a/(x + b) mit positivem a und einer Fläche über 0,3.", (v) => Math.round(v.form) === 2 && v.a > 0 && areaDefinite(v) > 0.3],
    ["quadrat", "Wähle a/(x + b)² und erzeuge eine Fläche über 0,1.", (v) => Math.round(v.form) === 4 && areaDefinite(v) > 0.1],
    ["bilanz-negativ", "Erzeuge eine negative Flächenbilanz.", (v) => areaDefinite(v) < -0.2],
  ]);

  if (id === "n5-ln-umkehr-rechengesetze") return goals([
    ["stark-negativ", "Erzeuge f(x₀) < −2.", (v) => lnValue(v, v.x0) < -2],
    ["negativ", "Erzeuge f(x₀) < −1.", (v) => lnValue(v, v.x0) < -1],
    ["streckung", "Wähle a = 2 und b = 1, damit der Faktor vor dem Logarithmus 2 ist.", (v) => v.a === 2 && v.b === 1],
  ]);
  if (id === "n6-ln-eigenschaften-parameter") return goals([
    ["verschoben", "Wähle d = 3: Der Graph wird um 3 nach oben verschoben.", (v) => v.d === 3],
    ["streckung", "Erzeuge f(x₀) > 2.", (v) => lnValue(v, v.x0) > 2],
    ["ableitung-negativ", "Wähle a < 0, damit f′(x₀) negativ ist.", (v) => v.a < 0],
  ]);
  if (id === "n7-ln-ableitung-sachkontext") return goals([
    ["steigung-eins", "Wähle a = x₀, damit f′(x₀) = 1 ist.", (v) => Math.abs(lnSlope(v, v.x0) - 1) < 1e-9],
    ["steigung-klein", "Erzeuge f′(x₀) < 0,5.", (v) => Math.abs(lnSlope(v, v.x0)) < 0.5],
    ["wert-gross", "Erzeuge f(x₀) > 3.", (v) => lnValue(v, v.x0) > 3],
  ]);

  if (id === "n8-verknuepfte-kurvendiskussion") return goals([
    ["log-typ", "Wähle den Logarithmustyp a·ln(x) + bx + c.", (v) => Math.round(v.form) === 1],
    ["linksgekruemmt", "Erzeuge f″(x₀) > 0,5.", (v) => mixedCurvature(v, v.x0) > 0.5],
    ["fallend-positiv", "Erzeuge f(x₀) > 1 und f′(x₀) < 0.", (v) => mixedValue(v, v.x0) > 1 && mixedSlope(v, v.x0) < 0],
  ]);
  if (id === "n9-verknuepfte-stammfunktion-flaeche") return goals([
    ["produkt-positiv", "Wähle (ax + b)e^(cx) mit positivem Wert und negativer Änderung.", (v) => Math.round(v.form) === 0 && mixedValue(v, v.x0) > 1 && mixedSlope(v, v.x0) < 0],
    ["log-flaeche", "Wähle a·ln(x) + bx + c mit f(x₀) > 0.", (v) => Math.round(v.form) === 1 && mixedValue(v, v.x0) > 0],
    ["x-ln", "Wähle a·x·ln(x) + bx + c mit f(x₀) > 1.", (v) => Math.round(v.form) === 4 && mixedValue(v, v.x0) > 1],
  ]);
  if (id === "n10-verknuepfte-grenzwerte-modell") return goals([
    ["exponent", "Wähle a·x²·e^(cx) + b mit c < 0: modelliert Abklingen.", (v) => Math.round(v.form) === 5 && v.c < 0],
    ["log-wachstum", "Wähle a·ln(x) + bx + c mit positivem b.", (v) => Math.round(v.form) === 1 && v.b > 0],
    ["fallend", "Erzeuge f′(x₀) < −0,2.", (v) => mixedSlope(v, v.x0) < -0.2],
  ]);

  if (id === "n11-punkte-schraegbild-symmetrie") return goals([
    ["z-achse", "Lege P mit x = 0 und y = 0 auf die z-Achse, mit z ≠ 0.", (v) => v.x === 0 && v.y === 0 && v.z !== 0],
    ["xy-ebene", "Lege Q in die xy-Ebene mit u ≠ 0 und v ≠ 0.", (v) => v.w === 0 && v.u !== 0 && v.v !== 0],
    ["ursprungssymmetrisch", "Stelle Q = −P ein: punktsymmetrisch zum Ursprung.", (v) => v.u === -v.x && v.v === -v.y && v.w === -v.z && vecA(v) > 0],
  ]);
  if (id === "n12-vektoren-betrag-ortsvektoren") return goals([
    ["betrag-fuenf", "Erzeuge |a→| > 5.", (v) => vecA(v) > 5],
    ["ortsfaktor", "Erzeuge |b→| = 4.", (v) => Math.abs(vecB(v) - 4) < 1e-9],
    ["einheitsnaehe", "Erzeuge |a→| = 4 und a→ · b→ = 0.", (v) => Math.abs(vecA(v) - 4) < 1e-9 && Math.abs(dot(v)) < 1e-9 && vecB(v) > 0],
  ]);
  if (id === "n13-linearkombination-lage") return goals([
    ["kollinear", "Stelle a→ und b→ kollinear und verschieden vom Nullvektor ein.", (v) => cross(v) < 1e-9 && vecA(v) > 0 && vecB(v) > 0],
    ["orthogonal", "Erzeuge orthogonale Vektoren mit Beträgen mindestens 4.", (v) => Math.abs(dot(v)) < 1e-9 && vecA(v) >= 4 && vecB(v) >= 4],
    ["flaeche", "Erzeuge eine Spannfläche über 20.", (v) => cross(v) > 20],
  ]);
  if (id === "n14-lgs-loesen-sachkontext") return goals([
    ["positiv", "Erzeuge x > 1 und y > 0,5.", (v) => (3 * v.b - v.a * v.d) / (3 - v.a * v.c) > 1 && (v.d - v.c * v.b) / (3 - v.a * v.c) > 0.5],
    ["negative-x", "Erzeuge x < 0.", (v) => (3 * v.b - v.a * v.d) / (3 - v.a * v.c) < 0],
    ["det-eins", "Wähle die Determinante 1.", (v) => Math.round(3 - v.a * v.c) === 1],
  ]);

  if (id === "n15-skalarprodukt-winkel-parameter") return goals([
    ["orthogonal", "Erzeuge orthogonale Vektoren mit Beträgen mindestens 4.", (v) => Math.abs(dot(v)) < 1e-9 && vecA(v) >= 4 && vecB(v) >= 4],
    ["spitz", "Erzeuge einen spitzen Winkel: a→ · b→ > 0.", (v) => dot(v) > 0],
    ["stumpf", "Erzeuge einen stumpfen Winkel: a→ · b→ < 0.", (v) => dot(v) < 0],
  ]);
  if (id === "n16-kreuzprodukt-parameter") return goals([
    ["normal", "Erzeuge zwei orthogonale Vektoren mit Spannfläche über 4.", (v) => Math.abs(dot(v)) < 1e-9 && cross(v) > 4],
    ["kollinear", "Erzeuge kollineare Vektoren ungleich null: Kreuzprodukt null.", (v) => cross(v) < 1e-9 && vecA(v) > 0 && vecB(v) > 0],
    ["flaeche-gross", "Erzeuge eine Fläche über 20.", (v) => cross(v) > 20],
  ]);
  if (id === "n17-spatprodukt-parameter") return goals([
    ["komplanar", "Erzeuge ein Spatvolumen 0 mit c→ = (1 | 1 | 1), aber a→, b→ ungleich null.", (v) => detC(v) < 1e-9 && vecA(v) > 0 && vecB(v) > 0],
    ["volumen", "Erzeuge ein Spatvolumen über 8.", (v) => detC(v) > 8],
    ["spitz", "Erzeuge a→ · b→ > 0.", (v) => dot(v) > 0],
  ]);

  if (id === "n18-geraden-ebenen-gleichungen") return goals([
    ["xy-parallel", "Wähle einen Normalenvektor mit n1 = 0 und n2 = 0, der nicht der Nullvektor ist.", (v) => v.n1 === 0 && v.n2 === 0 && v.n3 !== 0],
    ["durch-ursprung", "Wähle d = 0, damit die Ebene durch den Ursprung geht.", (v) => v.d === 0],
    ["abstand", "Erzeuge einen Abstand der Ebene vom Ursprung über 2,5.", (v) => Math.hypot(v.n1, v.n2, v.n3) > 0 && Math.abs(v.d) / Math.hypot(v.n1, v.n2, v.n3) > 2.5],
  ]);
  if (id === "n19-lagebesonderheiten-schnitt") return goals([
    ["in-der-ebene", "Erzeuge eine Gerade, die in der Ebene liegt: u→ · n→ = 0 bei beiden Vektoren ungleich null.", (v) => {
      const un = Math.hypot(v.a, v.b, v.c);
      const nn = Math.hypot(v.n1, v.n2, v.n3);
      return un > 0 && nn > 0 && Math.abs(v.a * v.n1 + v.b * v.n2 + v.c * v.n3) < 1e-9;
    }],
    ["senkrecht", "Erzeuge eine Gerade senkrecht zur Ebene: u→ und n→ sind parallel und ungleich null.", (v) => {
      const un = Math.hypot(v.a, v.b, v.c);
      const nn = Math.hypot(v.n1, v.n2, v.n3);
      const cr = Math.hypot(v.b * v.n3 - v.c * v.n2, v.c * v.n1 - v.a * v.n3, v.a * v.n2 - v.b * v.n1);
      return un > 0 && nn > 0 && cr < 1e-9;
    }],
    ["winkel", "Erzeuge einen Schnittwinkel zwischen 20° und 40°.", (v) => {
      const un = Math.hypot(v.a, v.b, v.c);
      const nn = Math.hypot(v.n1, v.n2, v.n3);
      if (un < 1e-12 || nn < 1e-12) return false;
      const deg = (Math.asin(Math.min(1, Math.abs(v.a * v.n1 + v.b * v.n2 + v.c * v.n3) / (un * nn))) * 180) / Math.PI;
      return deg > 20 && deg < 40;
    }],
  ]);
  if (id === "n20-lot-abstand-spiegelung-modell") return goals([
    ["abstand-gross", "Erzeuge einen Abstand des Punktes von der Ebene über 2.", (v) => {
      const n2 = v.n1 ** 2 + v.n2 ** 2 + v.n3 ** 2;
      const d = Math.abs(v.n1 * v.p1 + v.n2 * v.p2 + v.n3 * v.p3);
      return n2 > 0 && d / Math.sqrt(n2) > 2;
    }],
    ["lotfuss", "Erzeuge einen Lotfußpunkt mit positiver x-Koordinate.", (v) => {
      const n2 = v.n1 ** 2 + v.n2 ** 2 + v.n3 ** 2;
      const fx = v.p1 - ((v.n1 * v.p1 + v.n2 * v.p2 + v.n3 * v.p3) / n2) * v.n1;
      return fx > 0.1;
    }],
    ["spiegel", "Erzeuge einen Spiegelpunkt mit negativer y-Koordinate.", (v) => {
      const n2 = v.n1 ** 2 + v.n2 ** 2 + v.n3 ** 2;
      const my = v.p2 - ((2 * (v.n1 * v.p1 + v.n2 * v.p2 + v.n3 * v.p3)) / n2) * v.n2;
      return my < -0.1;
    }],
  ]);
  if (id === "t10b-gebrochenrational-kurvendiskussion") return goals([
    ["flache-tangente", "Erzeuge eine nahezu waagrechte Tangente: |f′(x₀)| < 0,1.", (v) => Math.abs(rationalSlope(v, v.x0)) < 0.1],
    ["asymptote-negativ", "Wähle a = −2, damit die waagrechte Asymptote y = −2 ist.", (v) => v.a === -2],
    ["wert-gross", "Erzeuge f(x₀) > 2.", (v) => rationalValue(v, v.x0) > 2],
  ]);
  if (id === "t13b-urnenmodell-simulation") return goals([
    ["zehn-zuege", "Ziehe mindestens zehn Kugeln.", (v) => v.draws >= 10],
    ["quote-hoch", "Erzeuge eine relative Häufigkeit roter Kugeln über 0,7.", (v) => v.draws > 0 && v.hits / v.draws > 0.7],
    ["quote-niedrig", "Erzeuge eine relative Häufigkeit roter Kugeln unter 0,3.", (v) => v.draws > 0 && v.hits / v.draws < 0.3],
  ]);
  if (id === "n4b-uneigentliche-integrale") return goals([
    ["konvergent", "Wähle a/(x + 1)² mit a = 1: Das uneigentliche Integral konvergiert gegen 1.", (v) => Math.round(v.art) === 2 && v.a === 1],
    ["divergent", "Wähle a/x mit a = 1,5: Das Integral wächst unbegrenzt.", (v) => Math.round(v.art) === 1 && v.a === 1.5],
    ["grosser-grenzwert", "Erzeuge einen endlichen Grenzwert über 1,5.", (v) => {
      const limit = improperLimit(v);
      return typeof limit === "number" && limit > 1.5;
    }],
  ]);
  if (id === "n4c-graphen-skizzieren") return goals([
    ["ast-unten", "Erzeuge einen Ast unterhalb der Asymptote: f(x₀) < a.", (v) => rationalValue(v, v.x0) < v.a],
    ["pol-verschieben", "Wähle c = 2, damit die Polstelle bei x = −2 liegt.", (v) => v.c === 2],
    ["asymptote-oben", "Wähle a = 2 und erzeuge f(x₀) > 1.", (v) => v.a === 2 && rationalValue(v, v.x0) > 1],
  ]);
  if (id === "n14b-lineare-unabhaengigkeit-basis") return goals([
    ["unabhaengig", "Stelle drei linear unabhängige Vektoren mit einem Spatvolumen über 10 ein.", (v) => Math.abs(basisDeterminant(v)) > 10],
    ["abhaengig", "Erzeuge eine Determinante 0, sodass die drei Vektoren linear abhängig sind.", (v) => Math.abs(basisDeterminant(v)) < 1e-9 && Math.hypot(v.ax, v.ay, v.az) + Math.hypot(v.bx, v.by, v.bz) + Math.hypot(v.cx, v.cy, v.cz) > 0],
    ["standardbasis", "Wähle die Standardbasis a→ = (1 | 0 | 0), b→ = (0 | 1 | 0) und c→ = (0 | 0 | 1).", (v) => v.ax === 1 && v.ay === 0 && v.az === 0 && v.bx === 0 && v.by === 1 && v.bz === 0 && v.cx === 0 && v.cy === 0 && v.cz === 1],
  ]);
  if (id === "n14c-vektoroperationen-kraft-schwerpunkt") return goals([
    ["summe", "Erzeuge eine resultierende Kraft mit |a→ + b→| > 5.", (v) => Math.hypot(v.x + v.u, v.y + v.v, v.z + v.w) > 5],
    ["gegenvektor", "Stelle b→ = −a→ ein, sodass die Summe der Nullvektor ist.", (v) => Math.hypot(v.x + v.u, v.y + v.v, v.z + v.w) < 1e-9 && Math.hypot(v.x, v.y, v.z) > 0],
    ["differenz", "Erzeuge eine Differenz mit |a→ − b→| > 6.", (v) => Math.hypot(v.x - v.u, v.y - v.v, v.z - v.w) > 6],
  ]);
  if (id === "n20b-spurpunkte-spurgeraden") return goals([
    ["tetra-gross", "Erzeuge ein Tetraedervolumen über 4.", (v) => (v.a * v.b * v.c) / 6 > 4],
    ["abstand-klein", "Erzeuge einen Abstand der Ebene vom Ursprung unter 1.", (v) => 1 / Math.sqrt(1 / v.a ** 2 + 1 / v.b ** 2 + 1 / v.c ** 2) < 1],
    ["gleich", "Wähle a = b = c, sodass die Ebene alle drei Achsen gleich weit schneidet.", (v) => v.a === v.b && v.b === v.c],
  ]);

  return undefined;
}

// ─── Lesson builder ───────────────────────────────────────────────────────

function taskFor(spec: LessonSpec, variant: number, rng: Rng, level: DifficultyLevel): ExerciseTask {
  return lessonTask(spec.id, rng, level, variant);
}

function exerciseGenerators(spec: LessonSpec): ExerciseGenerator[] {
  return [0, 1].map((variant) => ({
    id: variant === 0 ? "grundrechnung" : "transfer",
    make: (rng, level) => taskFor(spec, variant, rng, level),
  }));
}

export function defineLesson(context: BuilderContext, spec: LessonSpec): Lesson {
  return {
    id: spec.id,
    stageId: context.stageId,
    stepNumber: context.stepNumber,
    title: spec.title,
    subtitle: spec.subtitle,
    tracks: spec.tracks,
    lehrplan: spec.lehrplan,
    whyItMatters: spec.whyItMatters,
    explanationHtml: `
      <p>${spec.explanation}</p>
      <div class="example"><strong>Durchgerechnetes Beispiel:</strong> ${spec.example}</div>
      <div class="merke"><strong>Merke:</strong> ${spec.rule}</div>
    `,
    formulas: spec.formulas,
    quiz: {
      question: spec.quiz.question,
      options: spec.quiz.options,
      correctIndex: 0,
      explanation: spec.quiz.explanation,
    },
    lab: labOf(spec),
    exercises: exerciseGenerators(spec),
    requiredCorrect: 3,
    celebrationMessage: `Du beherrschst „${spec.title}“ und kannst die Verfahren auf neue Situationen übertragen.`,
  };
}
