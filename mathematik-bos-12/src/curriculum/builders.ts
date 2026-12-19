import { lessonTask } from "../exercises/lesson-tasks";
import type { Rng } from "../exercises/rng";
import type {
  DifficultyLevel,
  ExerciseGenerator,
  ExerciseTask,
  LabDefinition,
  LabGoal,
  LabKind,
  Lesson,
  Track,
} from "../model/types";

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

function binomial(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let out = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    out = (out * (n - i + 1)) / i;
  }
  return out;
}

export function binomialProbability(n: number, k: number, p: number): number {
  return binomial(n, k) * p ** k * (1 - p) ** (n - k);
}

export function cumulativeBinomial(
  n: number,
  p: number,
  from: number,
  to: number,
): number {
  let sum = 0;
  for (let k = Math.max(0, from); k <= Math.min(n, to); k++) {
    sum += binomialProbability(n, k, p);
  }
  return sum;
}

function polynomialLab(spec: LessonSpec): LabDefinition {
  const f = (v: Record<string, number>) =>
    v.a * v.x0 ** 3 + v.b * v.x0 ** 2 + v.c * v.x0;
  const fp = (v: Record<string, number>) =>
    3 * v.a * v.x0 ** 2 + 2 * v.b * v.x0 + v.c;
  const fpp = (v: Record<string, number>) => 6 * v.a * v.x0 + 2 * v.b;
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "a (Koeffizient von x³)", -1, 1, 0.5, 0),
      range("b", "b (Koeffizient von x²)", -2, 2, 0.5, 0),
      range("c", "c (Koeffizient von x)", -3, 3, 0.5, 0),
      range("x0", "Stelle x₀", -3, 3, 0.5, 0),
    ],
    readouts: [
      { key: "f", label: "f(x₀)", emphasis: true, compute: f },
      { key: "fp", label: "f′(x₀)", compute: fp },
      { key: "fpp", label: "f″(x₀)", compute: fpp },
    ],
    goals: [
      {
        id: "steigend",
        text: "Stelle eine Stelle mit positiver Änderungsrate ein: f′(x₀) > 0.",
        check: (v) => fp(v) > 0.1,
      },
      {
        id: "fallend",
        text: "Stelle eine Stelle mit negativer Änderungsrate ein: f′(x₀) < 0.",
        check: (v) => fp(v) < -0.1,
      },
      {
        id: "kruemmung",
        text: "Stelle eine Stelle mit f″(x₀) > 0 ein.",
        check: (v) => fpp(v) > 0.1,
      },
    ],
  };
}

function integralLab(spec: LessonSpec): LabDefinition {
  const integral = (v: Record<string, number>) =>
    (v.a / 3) * (v.right ** 3 - v.left ** 3) +
    (v.b / 2) * (v.right ** 2 - v.left ** 2) +
    v.c * (v.right - v.left);
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "a in f(x) = ax² + bx + c", -1, 1, 0.5, 0),
      range("b", "b in f(x) = ax² + bx + c", -2, 2, 0.5, 0),
      range("c", "c in f(x) = ax² + bx + c", -2, 2, 0.5, 0),
      range("left", "untere Grenze", -3, 0, 0.5, -1),
      range("right", "obere Grenze", 0.5, 4, 0.5, 2),
    ],
    readouts: [
      { key: "integral", label: "Flächenbilanz", emphasis: true, compute: integral },
      {
        key: "mean",
        label: "Mittelwert",
        compute: (v) => integral(v) / (v.right - v.left),
      },
      {
        key: "width",
        label: "Intervalllänge",
        compute: (v) => v.right - v.left,
      },
    ],
    goals: [
      {
        id: "positive-bilanz",
        text: "Stelle eine positive Flächenbilanz ein.",
        check: (v) => integral(v) > 0.1,
      },
      {
        id: "negative-bilanz",
        text: "Stelle eine negative Flächenbilanz ein.",
        check: (v) => integral(v) < -0.1,
      },
      {
        id: "grosser-mittelwert",
        text: "Stelle einen Mittelwert über 1 ein.",
        check: (v) => integral(v) / (v.right - v.left) > 1,
      },
    ],
  };
}

function exponentialLab(spec: LessonSpec): LabDefinition {
  const value = (v: Record<string, number>) =>
    v.a * Math.exp(v.c * v.x0) + v.y0;
  const slope = (v: Record<string, number>) =>
    v.a * v.c * Math.exp(v.c * v.x0);
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "Anfangsfaktor a", -4, 4, 0.5, 0),
      range("c", "Wachstumsfaktor im Exponenten c", -1, 1, 0.25, 0),
      range("y0", "Verschiebung y₀", -3, 3, 0.5, 0),
      range("x0", "Stelle x", -3, 3, 0.5, 0),
    ],
    readouts: [
      { key: "value", label: "Funktionswert", emphasis: true, compute: value },
      { key: "slope", label: "momentane Änderung", compute: slope },
      { key: "asymptote", label: "horizontale Asymptote", compute: (v) => v.y0 },
    ],
    goals: [
      {
        id: "wachstum",
        text: "Stelle eine Exponentialfunktion mit positiver Änderungsrate ein.",
        check: (v) => slope(v) > 0.1,
      },
      {
        id: "abnahme",
        text: "Stelle eine Exponentialfunktion mit negativer Änderungsrate ein.",
        check: (v) => slope(v) < -0.1,
      },
      {
        id: "asymptote",
        text: "Verschiebe die horizontale Asymptote auf y = 3.",
        check: (v) => v.y0 === 3,
      },
    ],
  };
}

function compositeLab(spec: LessonSpec): LabDefinition {
  const value = (v: Record<string, number>) =>
    (v.a * v.x0 + v.b) * Math.exp(v.c * v.x0);
  const slope = (v: Record<string, number>) =>
    (v.a + v.c * (v.a * v.x0 + v.b)) * Math.exp(v.c * v.x0);
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("a", "a in f(x) = (ax + b)e^(cx)", -2, 2, 0.5, 0),
      range("b", "b in f(x) = (ax + b)e^(cx)", -2, 2, 0.5, 0),
      range("c", "c in f(x) = (ax + b)e^(cx)", -1, 1, 0.25, 0),
      range("x0", "Stelle x₀", -3, 3, 0.5, 0),
    ],
    readouts: [
      { key: "value", label: "f(x₀)", emphasis: true, compute: value },
      { key: "slope", label: "f′(x₀)", compute: slope },
      {
        key: "limiting",
        label: "Dominanz für x → ∞",
        compute: (v) => (v.c < 0 ? "0" : v.c > 0 && v.a !== 0 ? "∞ oder −∞" : "polynomial"),
      },
    ],
    goals: [
      {
        id: "nullstelle",
        text: "Wähle a und b so, dass f(1) = 0 ist.",
        check: (v) =>
          (v.a !== 0 || v.b !== 0) &&
          Math.abs(v.a + v.b) < 1e-9,
      },
      {
        id: "waagerecht",
        text: "Wähle die Parameter so, dass f′(x₀) = 0 ist.",
        check: (v) =>
          (v.a !== 0 || v.b !== 0) &&
          Math.abs(slope(v)) < 0.02,
      },
      {
        id: "negatives-wachstum",
        text: "Stelle c negativ und f′(x₀) positiv ein.",
        check: (v) => v.c < 0 && slope(v) > 0.1,
      },
    ],
  };
}

function geometryLab(spec: LessonSpec): LabDefinition {
  const dot = (v: Record<string, number>) =>
    v.x * v.u + v.y * v.v + v.z * v.w;
  const norm = (v: Record<string, number>) =>
    Math.hypot(v.x, v.y, v.z);
  const crossNorm = (v: Record<string, number>) =>
    Math.hypot(
      v.y * v.w - v.z * v.v,
      v.z * v.u - v.x * v.w,
      v.x * v.v - v.y * v.u,
    );
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("x", "x-Koordinate von a⃗", -5, 5, 1, 0, "", 0),
      range("y", "y-Koordinate von a⃗", -5, 5, 1, 0, "", 0),
      range("z", "z-Koordinate von a⃗", -5, 5, 1, 0, "", 0),
      range("u", "x-Koordinate von b⃗", -5, 5, 1, 0, "", 0),
      range("v", "y-Koordinate von b⃗", -5, 5, 1, 0, "", 0),
      range("w", "z-Koordinate von b⃗", -5, 5, 1, 0, "", 0),
    ],
    readouts: [
      { key: "norm", label: "|a⃗|", emphasis: true, compute: norm },
      { key: "dot", label: "a⃗ · b⃗", compute: dot },
      {
        key: "parallel",
        label: "parallel?",
        compute: (v) =>
          crossNorm(v) < 1e-9 && norm(v) > 0 && Math.hypot(v.u, v.v, v.w) > 0
            ? "ja"
            : "nein",
      },
      {
        key: "cross",
        label: "Fläche des Spannparallelogramms",
        compute: crossNorm,
      },
    ],
    goals: [
      {
        id: "laenge",
        text: "Stelle einen Vektor a⃗ mit Betrag größer als 4 ein.",
        check: (v) => norm(v) > 4,
      },
      {
        id: "orthogonal",
        text: "Stelle a⃗ und b⃗ orthogonal, beide vom Nullvektor verschieden.",
        check: (v) =>
          Math.abs(dot(v)) < 1e-9 &&
          norm(v) > 0 &&
          Math.hypot(v.u, v.v, v.w) > 0,
      },
      {
        id: "gegenrichtung",
        text: "Stelle ein negatives Skalarprodukt ein.",
        check: (v) => dot(v) < -0.1,
      },
    ],
  };
}

function bernoulliLab(spec: LessonSpec, distribution = false): LabDefinition {
  const cumulative = (values: Record<string, number>) =>
    cumulativeBinomial(values.n, values.p, 0, Math.min(values.n, values.k));
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n", "Kettenlänge n", 2, 10, 1, 2, "", 0),
      range("p", "Trefferwahrscheinlichkeit p", 0.1, 0.9, 0.1, 0.5, "", 1),
      range("k", "Trefferzahl k", 0, 10, 1, 0, "", 0),
    ],
    readouts: [
      {
        key: "exact",
        label: "P(X = k)",
        emphasis: true,
        compute: (v) => (v.k <= v.n ? binomialProbability(v.n, v.k, v.p) : 0),
      },
      {
        key: "expected",
        label: "Erwartungswert μ",
        compute: (v) => v.n * v.p,
      },
      {
        key: "sigma",
        label: "Standardabweichung σ",
        compute: (v) => Math.sqrt(v.n * v.p * (1 - v.p)),
      },
      {
        key: "cumulative",
        label: "P(X ≤ k)",
        compute: cumulative,
      },
    ],
    goals: distribution
      ? [
          {
            id: "erwartung",
            text: "Stelle einen Erwartungswert über 5 ein.",
            check: (v) => v.n * v.p > 5,
          },
          {
            id: "streuung",
            text: "Stelle eine Standardabweichung über 1,4 ein.",
            check: (v) => Math.sqrt(v.n * v.p * (1 - v.p)) > 1.4,
          },
          {
            id: "genau-k",
            text: "Wähle k zwischen 2 und n; die Stabwahrscheinlichkeit soll über 0 liegen.",
            check: (v) => v.k >= 2 && v.k <= v.n,
          },
        ]
      : [
          {
            id: "lange-kette",
            text: "Stelle eine Bernoulli-Kette mit mindestens sechs Stufen ein.",
            check: (v) => v.n >= 6,
          },
          {
            id: "hohe-trefferquote",
            text: "Stelle eine Trefferwahrscheinlichkeit über 0,7 ein.",
            check: (v) => v.p > 0.7,
          },
          {
            id: "zwei-treffer",
            text: "Wähle genau zwei Treffer bei n ≥ 4.",
            check: (v) => v.n >= 4 && v.k === 2,
          },
        ],
  };
}

function hypothesisLab(spec: LessonSpec): LabDefinition {
  const risk = (v: Record<string, number>) =>
    cumulativeBinomial(v.n, v.p0, v.cutoff, v.n);
  const power = (v: Record<string, number>) =>
    cumulativeBinomial(v.n, v.p1, v.cutoff, v.n);
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("n", "Stichprobenumfang n", 10, 30, 5, 20, "", 0),
      range("p0", "Nullhypothese p₀", 0.2, 0.8, 0.1, 0.5, "", 1),
      range("p1", "alternative Trefferquote p₁", 0.2, 0.9, 0.1, 0.5, "", 1),
      range("cutoff", "kritischer Wert k", 0, 30, 1, 30, "", 0),
    ],
    readouts: [
      { key: "alpha", label: "Risiko 1. Art", emphasis: true, compute: risk },
      { key: "power", label: "Trennschärfe", compute: power },
      { key: "beta", label: "Risiko 2. Art", compute: (v) => 1 - power(v) },
    ],
    goals: [
      {
        id: "alpha-klein",
        text: "Wähle den kritischen Wert so, dass das Risiko 1. Art höchstens 0,05 ist.",
        check: (v) => v.cutoff <= v.n && risk(v) <= 0.05 && risk(v) > 0,
      },
      {
        id: "alternative",
        text: "Stelle p₁ größer als p₀ und eine Trennschärfe über 0,5 ein.",
        check: (v) => v.p1 > v.p0 && v.cutoff <= v.n && power(v) > 0.5,
      },
      {
        id: "grosser-stichprobenumfang",
        text: "Stelle n ≥ 25 und k ≤ n ein.",
        check: (v) => v.n >= 25 && v.cutoff <= v.n,
      },
    ],
  };
}

function customLabGoals(id: string): LabGoal[] | undefined {
  const value = (v: Record<string, number>) =>
    v.a * v.x0 ** 3 + v.b * v.x0 ** 2 + v.c * v.x0;
  const slope = (v: Record<string, number>) =>
    3 * v.a * v.x0 ** 2 + 2 * v.b * v.x0 + v.c;
  const curvature = (v: Record<string, number>) =>
    6 * v.a * v.x0 + 2 * v.b;
  const integral = (v: Record<string, number>) =>
    (v.a / 3) * (v.right ** 3 - v.left ** 3) +
    (v.b / 2) * (v.right ** 2 - v.left ** 2) +
    v.c * (v.right - v.left);
  const expValue = (v: Record<string, number>) =>
    v.a * Math.exp(v.c * v.x0) + v.y0;
  const expSlope = (v: Record<string, number>) =>
    v.a * v.c * Math.exp(v.c * v.x0);
  const compositeValue = (v: Record<string, number>) =>
    (v.a * v.x0 + v.b) * Math.exp(v.c * v.x0);
  const compositeSlope = (v: Record<string, number>) =>
    (v.a + v.c * (v.a * v.x0 + v.b)) * Math.exp(v.c * v.x0);
  const dot = (v: Record<string, number>) =>
    v.x * v.u + v.y * v.v + v.z * v.w;
  const length = (v: Record<string, number>) =>
    Math.hypot(v.x, v.y, v.z);
  const cross = (v: Record<string, number>) =>
    Math.hypot(
      v.y * v.w - v.z * v.v,
      v.z * v.u - v.x * v.w,
      v.x * v.v - v.y * v.u,
    );
  const goals = (
    entries: Array<[string, string, (v: Record<string, number>) => boolean]>,
  ): LabGoal[] =>
    entries.map(([goalId, text, check]) => ({ id: goalId, text, check }));

  if (id === "d1-relative-extrempunkte") return goals([
    ["kandidat", "Stelle x₀ so ein, dass f′(x₀) = 0 und a ≠ 0 gilt.", (v) => v.a !== 0 && Math.abs(slope(v)) < 0.1],
    ["hochpunkt", "Erzeuge einen Kandidaten mit f″(x₀) < 0 für einen Hochpunkt.", (v) => Math.abs(slope(v)) < 0.1 && curvature(v) < -0.1],
    ["tiefpunkt", "Erzeuge einen Kandidaten mit f″(x₀) > 0 für einen Tiefpunkt.", (v) => Math.abs(slope(v)) < 0.1 && curvature(v) > 0.1],
  ]);
  if (id === "d2-rand-absolut") return goals([
    ["linke-hälfte", "Lege x₀ in der linken Hälfte und finde f(x₀) > 4.", (v) => v.x0 < 0 && value(v) > 4],
    ["rechte-hälfte", "Lege x₀ in der rechten Hälfte und finde f(x₀) < −4.", (v) => v.x0 > 0 && value(v) < -4],
    ["intervallvergleich", "Stelle unterschiedliche Vorzeichen von f′ links und rechts her und vergleiche die Randkandidaten.", (v) => v.a !== 0 && v.x0 !== 0 && Math.abs(slope(v)) > 2],
  ]);
  if (id === "d3-wertemenge") return goals([
    ["obergrenze", "Erzeuge einen positiven Höchstwert über 4.", (v) => value(v) > 4 && curvature(v) < 0],
    ["untergrenze", "Erzeuge einen negativen Tiefstwert unter −4.", (v) => value(v) < -4 && curvature(v) > 0],
    ["wertebereich", "Stelle eine Funktion mit f(x₀) > 2 und negativer Krümmung ein.", (v) => value(v) > 2 && curvature(v) < 0],
  ]);
  if (id === "d4-modell-extremwert") return goals([
    ["bestwert", "Stelle einen positiven Modellwert mit kleiner Änderungsrate ein.", (v) => Math.abs(slope(v)) < 1 && value(v) > 1],
    ["rand-na", "Erzeuge nahe bei x₀ = 3 einen negativen Wert als Gegenbeispiel zum Optimum.", (v) => v.x0 === 3 && value(v) < 0],
    ["plausibel", "Wähle einen nichtnegativen Zielfunktionswert im Inneren x₀ zwischen −1 und 1.", (v) => Math.abs(v.x0) <= 1 && value(v) >= 0 && (v.a !== 0 || v.b !== 0)],
  ]);
  if (id === "d5-kruemmung-aenderungsrate") return goals([
    ["f-links", "Stelle Linkskrümmung mit f″(x₀) > 0 ein.", (v) => curvature(v) > 0.5],
    ["f-rechts", "Stelle Rechtskrümmung mit f″(x₀) < 0 ein.", (v) => curvature(v) < -0.5],
    ["rate-extrem", "Finde einen Bereich, in dem f′(x₀) zwischen −3 und 0 liegt: Dort ist die Rate klein.", (v) => slope(v) > -3 && slope(v) < -0.1],
  ]);
  if (id === "d6-parameter-extrema") return goals([
    ["parameter-positiv", "Wähle den Parameter a > 0 und einen inneren Tiefpunktkandidaten.", (v) => v.a > 0 && Math.abs(slope(v)) < 0.1 && curvature(v) > 0],
    ["parameter-negativ", "Wähle den Parameter a < 0 und einen inneren Hochpunktkandidaten.", (v) => v.a < 0 && Math.abs(slope(v)) < 0.1 && curvature(v) < 0],
    ["rand gewinnt", "Verschiebe den Parameter a so, dass bei x₀ ≥ 2 die Steigung positiv ist: Der Rand gewinnt.", (v) => v.a > 0 && v.x0 >= 2 && slope(v) > 0.1],
  ]);
  if (id === "d7-term-aus-bedingungen") return goals([
    ["punkt", "Erfülle f(0) = 0 und f(1) > 0 mit passenden Koeffizienten.", (v) => v.x0 === 1 && value(v) > 0],
    ["steigung", "Erfülle an x₀ eine Steigung von genau 2.", (v) => Math.abs(slope(v) - 2) < 0.1 && (v.a !== 0 || v.b !== 0)],
    ["kruemmung", "Erfülle f″(x₀) = 2 mit einer nichtkonstanten Funktion.", (v) => Math.abs(curvature(v) - 2) < 0.1 && (v.a !== 0 || v.b !== 0)],
  ]);
  if (id === "d8-ableitungsgraphen") return goals([
    ["f-steigt", "Wähle einen Punkt mit f′ > 0.", (v) => slope(v) > 0.5],
    ["f-faellt", "Wähle einen Punkt mit f′ < 0.", (v) => slope(v) < -0.5],
    ["extrem-aus-null", "Erzeuge f′ = 0 und einen Vorzeichenhinweis durch f″ ≠ 0.", (v) => Math.abs(slope(v)) < 0.1 && Math.abs(curvature(v)) > 0.5],
  ]);

  if (id === "i1-stammfunktion-nachweis") return goals([
    ["ableiten", "Stelle einen nichtkonstanten Integranden her, dessen Ableitungsprobe sichtbar ist.", (v) => v.a !== 0 || v.b !== 0],
    ["konstante", "Wähle a = 0 und b ≠ 0: Faktor- und Potenzregel reichen.", (v) => v.a === 0 && v.b !== 0],
    ["positiver-wert", "Erzeuge auf dem Intervall eine positive Flächenbilanz.", (v) => integral(v) > 1],
  ]);
  if (id === "i2-stammfunktionen-regeln") return goals([
    ["quadratisch", "Wähle einen quadratischen Integranden mit a ≠ 0.", (v) => v.a !== 0],
    ["linear", "Wähle a = 0, b ≠ 0 und integriere mit der Potenzregel.", (v) => v.a === 0 && v.b !== 0],
    ["konstant", "Wähle a = b = 0, c ≠ 0 und bestimme die Stammschar.", (v) => v.a === 0 && v.b === 0 && v.c !== 0],
  ]);
  if (id === "i3-unbestimmtes-integral") return goals([
    ["schar", "Erzeuge denselben Integranden bei positivem und negativem Intervallumfang.", (v) => integral(v) !== 0 && v.a * v.c < 0],
    ["null-integral", "Stelle ein Intervall her, dessen Flächenbilanz 0 beträgt.", (v) => Math.abs(integral(v)) < 0.1 && (v.a !== 0 || v.b !== 0 || v.c !== 0)],
    ["fachbegriffe", "Wähle c = 0 und a oder b ungleich 0.", (v) => v.c === 0 && (v.a !== 0 || v.b !== 0)],
  ]);
  if (id === "i4-bestimmtes-integral") return goals([
    ["berechnen", "Stelle ein Intervall der Länge mindestens 2,5 und einen nichtkonstanten Integranden ein.", (v) => v.right - v.left >= 2.5 && (v.a !== 0 || v.b !== 0)],
    ["invertieren", "Erzeuge eine negative Flächenbilanz.", (v) => integral(v) < -1],
    ["additiv", "Erzeuge zwei verschiedene Koeffizienten und eine positive Bilanz.", (v) => v.a !== 0 && v.b !== 0 && integral(v) > 1],
  ]);
  if (id === "i5-flaechenbilanz") return goals([
    ["positiv", "Erzeuge eine positive Bilanz des Integranden.", (v) => integral(v) > 1],
    ["negativ", "Erzeuge eine negative Bilanz mit nichtverschwindendem Graphen.", (v) => integral(v) < -1],
    ["ausgleich", "Suche eine Bilanz nahe 0, obwohl f nicht identisch null ist.", (v) => Math.abs(integral(v)) < 0.1 && (v.a !== 0 || v.b !== 0 || v.c !== 0)],
  ]);
  if (id === "i6-mittelwert") return goals([
    ["mittel-eins", "Stelle einen Mittelwert größer als 1 ein.", (v) => integral(v) / (v.right - v.left) > 1],
    ["mittel-negativ", "Stelle einen Mittelwert kleiner als −1 ein.", (v) => integral(v) / (v.right - v.left) < -1],
    ["mittel-null", "Erzeuge einen Mittelwert nahe 0 bei einem nicht konstanten Integranden.", (v) => Math.abs(integral(v)) < 0.1 && (v.a !== 0 || v.b !== 0)],
  ]);
  if (id === "i7-gesamt-aenderung-graph-stamm") return goals([
    ["gesamt-positiv", "Die Rate soll insgesamt positiv sein.", (v) => integral(v) > 2],
    ["gesamt-negativ", "Die Rate soll insgesamt negativ sein.", (v) => integral(v) < -2],
    ["stamm-steigt", "Wähle einen Integranden mit positiver mittlerer Rate.", (v) => integral(v) / (v.right - v.left) > 0.5],
  ]);

  if (id === "e1-exponentialfunktion") return goals([
    ["wachstum", "Stelle eine exponentielle Zunahme mit c > 0 ein.", (v) => v.a * v.c > 0.1],
    ["abnahme", "Stelle eine exponentielle Abnahme mit c < 0 und a > 0 ein.", (v) => v.a > 0 && v.c < -0.1],
    ["startwert", "Erzeuge bei kleinem Exponenten c einen positiven Referenzwert.", (v) => Math.abs(v.c) < 0.5 && v.a > 0 && expValue(v) > 0],
  ]);
  if (id === "e2-eigenschaften-graph") return goals([
    ["oberhalb", "Lege den Graphen oberhalb seiner Asymptote.", (v) => expValue(v) - v.y0 > 2],
    ["unterhalb", "Lege den Graphen unterhalb seiner Asymptote.", (v) => expValue(v) - v.y0 < -2],
    ["asymptote-drei", "Verschiebe die horizontale Asymptote auf y = 3.", (v) => v.y0 === 3],
  ]);
  if (id === "e3-parameter-exponential") return goals([
    ["referenz", "Stelle einen Referenzwert f(x₀) > 3 bei positivem a ein.", (v) => v.a > 0 && expValue(v) > 3],
    ["exponent-richtung", "Ändere c so, dass die momentane Rate positiv ist.", (v) => expSlope(v) > 0.1],
    ["senkrecht", "Verschiebe y₀ unter 0 und behalte einen nichtverschwindenden Graphen.", (v) => v.y0 < 0 && v.a !== 0],
  ]);
  if (id === "e4-darstellungsformen") return goals([
    ["e-form", "Erzeuge c > 0 und lies die gleiche Wirkung im e-Exponenten ab.", (v) => v.c > 0 && v.a !== 0],
    ["negative-e", "Erzeuge c < 0 und einen positiven Funktionswert.", (v) => v.c < 0 && expValue(v) > 0],
    ["konstant", "Stelle einen kleinen Exponenten mit |c| < 0,3 ein.", (v) => Math.abs(v.c) < 0.3 && v.a !== 0],
  ]);
  if (id === "e5-graph-auslesen") return goals([
    ["a-negativ", "Stelle a < 0 her: Der Graph liegt unter seiner Asymptote.", (v) => v.a < 0],
    ["a-positiv", "Stelle a > 0 her: Der Graph liegt oberhalb seiner Asymptote.", (v) => v.a > 0],
    ["annaherung", "Erzeuge c < 0 und Annäherung an die Asymptote für x → ∞.", (v) => v.c < 0 && v.a !== 0],
  ]);
  if (id === "e6-exponentielle-modelle") return goals([
    ["zunahme", "Modelliere Zunahme mit positiver Änderungsrate.", (v) => expSlope(v) > 0.5],
    ["abnahme", "Modelliere Abnahme mit negativer Änderungsrate.", (v) => expSlope(v) < -0.5],
    ["sinnvoller-wert", "Wähle einen positiven Wert auf der beschränkten Asymptote y₀ ≥ 0.", (v) => v.y0 >= 0 && expValue(v) > 2],
  ]);
  if (id === "e7-logarithmus-gleichung") return goals([
    ["zeit-suchen", "Erzeuge bei x₀ > 0 einen Funktionswert über der Asymptote.", (v) => v.x0 > 0 && expValue(v) - v.y0 > 1],
    ["inverse-richtung", "Erzeuge c < 0 und eine Abnahme gegenüber f(0).", (v) => v.c < 0 && v.a > 0 && v.x0 > 0],
    ["ziel-wert", "Stelle f(x₀) = 3 oder einen Wert möglichst nahe daran ein.", (v) => Math.abs(expValue(v) - 3) < 0.1],
  ]);
  if (id === "e8-ableitung-integral") return goals([
    ["ableiten", "Erzeuge f′(x₀) > 1 für die natürliche Exponentialfunktion.", (v) => expSlope(v) > 1],
    ["stammfunktion", "Erzeuge c < 0 und eine negative Änderungsrate.", (v) => v.c < 0 && v.a > 0],
    ["sachflaeche", "Erzeuge eine positive Funktion mit |y₀| ≤ 1.", (v) => Math.abs(v.y0) <= 1 && v.a > 0 && expValue(v) > 1],
  ]);

  if (id === "k1-e-funktion") return goals([
    ["basiswechsel", "Wähle c ≠ 0 und positive e-Äquivalenzparameter.", (v) => v.c !== 0 && v.a !== 0],
    ["lineare-inneres", "Stelle a > 0 und b ≠ 0 ein.", (v) => v.a > 0 && v.b !== 0],
    ["konstante", "Erzeuge |c| < 0,3 als annähernd konstante Exponentialkomponente.", (v) => Math.abs(v.c) < 0.3 && (v.a !== 0 || v.b !== 0)],
  ]);
  if (id === "k2-produkt-kette") return goals([
    ["produktregel", "Erzeuge h(x₀) und h′(x₀) beide positiv.", (v) => compositeValue(v) > 0 && compositeSlope(v) > 0],
    ["kettenregel", "Erzeuge c < 0 und nichtverschwindende Steigung.", (v) => v.c < 0 && Math.abs(compositeSlope(v)) > 0.1],
    ["vorzeichen", "Erzeuge negative Rate trotz positivem Funktionswert.", (v) => compositeValue(v) > 0 && compositeSlope(v) < -0.1],
  ]);
  if (id === "k3-besondere-punkte") return goals([
    ["null", "Wähle a x₀ + b = 0: Die e-Potenz bleibt positiv, trotzdem ist h = 0.", (v) => Math.abs(v.a * v.x0 + v.b) < 0.1 && (v.a !== 0 || v.b !== 0)],
    ["extrem", "Erzeuge h′(x₀) = 0 an einer nichtverschwindenden Stelle.", (v) => Math.abs(compositeSlope(v)) < 0.05 && Math.abs(compositeValue(v)) > 0.1],
    ["hochpunkt", "Erzeuge ein Maximumkriterium mit c < 0 und Wert > 0.", (v) => v.c < 0 && compositeValue(v) > 0 && Math.abs(compositeSlope(v)) < 0.05],
  ]);
  if (id === "k4-graph-eigenschaften") return goals([
    ["dominanz", "Stelle c < 0 ein und prüfe den Grenzwert über x → ∞.", (v) => v.c < 0],
    ["wachstum", "Stelle c > 0 und a ≠ 0 für unbegrenztes Wachstum ein.", (v) => v.c > 0 && v.a !== 0],
    ["krümmung", "Wähle |c| < 0,3: Der lineare Anteil bestimmt den lokalen Verlauf.", (v) => Math.abs(v.c) < 0.3 && (v.a !== 0 || v.b !== 0)],
  ]);
  if (id === "k5-stammfunktion-flaeche") return goals([
    ["nachweis", "Stelle c = 1 ein, damit Produktregel und e-Ableitung direkt prüfbar sind.", (v) => v.c === 1],
    ["positive-flaeche", "Erzeuge h(x₀) > 0 bei c ≠ 0.", (v) => compositeValue(v) > 1 && v.c !== 0],
    ["bilanz-negativ", "Erzeuge h(x₀) < 0 bei c ≠ 0.", (v) => compositeValue(v) < -1 && v.c !== 0],
  ]);
  if (id === "k6-anwendungsmodelle") return goals([
    ["maximum", "Erzeuge im Sachbereich c < 0 und eine waagerechte Tangente.", (v) => v.c < 0 && Math.abs(compositeSlope(v)) < 0.05],
    ["anstieg", "Erzeuge einen positiven Funktionswert mit positiver Rate.", (v) => compositeValue(v) > 0 && compositeSlope(v) > 0.1],
    ["abklingen", "Erzeuge einen positiven Funktionswert mit negativer Rate.", (v) => compositeValue(v) > 0 && compositeSlope(v) < -0.1],
  ]);

  if (id === "r1-gerade") return goals([
    ["richtung", "Ziehe a als Richtungsvektor auf die Länge zwischen 3 und 5.", (v) => length(v) >= 3 && length(v) <= 5],
    ["raum", "Ziehe a so, dass x, y und z ungleich 0 sind.", (v) => v.x * v.y * v.z !== 0],
    ["parameter", "Stelle zwei Vektoren mit unterschiedlicher Richtung ein.", (v) => cross(v) > 1],
  ]);
  if (id === "r2-ebene-parameterform") return goals([
    ["spannt", "Die beiden Spannvektoren sollen eine positive Fläche aufspannen.", (v) => cross(v) > 1],
    ["nicht-eben", "Vermeide kollineare Vektoren: Das Kreuzprodukt muss groß sein.", (v) => cross(v) > 4],
    ["unabhaengig", "Stelle a und b orthogonal und vom Nullvektor verschieden ein.", (v) => Math.abs(dot(v)) < 0.1 && length(v) > 0 && Math.hypot(v.u, v.v, v.w) > 0],
  ]);
  if (id === "r3-ebenenformen") return goals([
    ["normal", "Ziehe a und b orthogonal: b kann als Normalenvektor dienen.", (v) => Math.abs(dot(v)) < 0.1 && length(v) > 0 && Math.hypot(v.u, v.v, v.w) > 0],
    ["koordinaten", "Wähle einen Nichtnull-Normalenvektor mit x- und z-Komponente.", (v) => v.u !== 0 && v.w !== 0],
    ["kein-normal", "Erzeuge ein positives Skalarprodukt als Gegenbeispiel zur Normalenlage.", (v) => dot(v) > 2],
  ]);
  if (id === "r4-besondere-lage-schraegbild") return goals([
    ["parallel-z", "Stelle a so ein, dass die z-Komponente 0 ist und x,y nicht.", (v) => v.z === 0 && v.x * v.y !== 0],
    ["koordinatenachsen", "Stelle a parallel zur x-Achse.", (v) => v.x !== 0 && v.y === 0 && v.z === 0],
    ["allgemein", "Stelle einen Richtungsvektor mit drei Nichtnull-Komponenten ein.", (v) => v.x * v.y * v.z !== 0],
  ]);
  if (id === "r5-lage-schnitt") return goals([
    ["schneidend", "Stelle Vektoren mit Schnittwinkel kleiner als 90 Grad ein.", (v) => dot(v) > 1 && cross(v) > 1],
    ["orthogonal", "Stelle Richtungen orthogonal zueinander ein.", (v) => Math.abs(dot(v)) < 0.1 && cross(v) > 1],
    ["parallel", "Stelle zwei parallele, nichtverschwindende Raumrichtungen ein.", (v) => cross(v) < 0.1 && length(v) > 0 && Math.hypot(v.u, v.v, v.w) > 0],
  ]);
  if (id === "r6-abstand-spiegelung") return goals([
    ["lot", "Erzeuge senkrechte Richtungen als Lotbeziehung.", (v) => Math.abs(dot(v)) < 0.1 && cross(v) > 1],
    ["abstand", "Stelle einen Normalenvektor mit Betrag mindestens 5 ein.", (v) => Math.hypot(v.u, v.v, v.w) >= 5],
    ["spiegel", "Stelle einen negativen Koordinatenspiegel in z-Richtung her.", (v) => v.z * v.w < 0],
  ]);
  if (id === "r7-modellierung-raum") return goals([
    ["rampe", "Modelliere eine Rampe mit positiven x- und z-Richtungen.", (v) => v.x > 0 && v.z > 0],
    ["sichtlinie", "Stelle eine nicht waagerechte Raumrichtung mit |a| > 4 ein.", (v) => v.z !== 0 && length(v) > 4],
    ["montage", "Wähle zwei vom Nullvektor verschiedene orthogonale Richtungen.", (v) => Math.abs(dot(v)) < 0.1 && cross(v) > 0.1],
  ]);

  if (id === "s1-bernoulli-experiment") return goals([
    ["kette", "Stelle eine Kette mit n ≥ 6 ein.", (v) => v.n >= 6],
    ["trefferquote", "Stelle eine konstante Trefferquote p ≥ 0,7 ein.", (v) => v.p >= 0.7],
    ["parameter", "Wähle n ≥ 4 und k = 2.", (v) => v.n >= 4 && v.k === 2],
  ]);
  if (id === "s2-bernoulli-wahrscheinlichkeiten") return goals([
    ["genau", "Wähle k = 2 und n ≥ 4; P(X = 2) ist positiv.", (v) => v.k === 2 && v.n >= 4],
    ["unwahrscheinlich", "Stelle eine Einzelwahrscheinlichkeit unter 0,05 ein.", (v) => v.k <= v.n && binomialProbability(v.n, v.k, v.p) < 0.05],
    ["gegenereignis", "Wähle k ≥ 1 mit P(X = k) über 0,1.", (v) => v.k >= 1 && v.k <= v.n && binomialProbability(v.n, v.k, v.p) > 0.1],
  ]);
  if (id === "z1-zufallsgroesse") return goals([
    ["werteabbildung", "Wähle k ≤ n: Der Trefferwert ist dann eindeutig.", (v) => v.k <= v.n && v.k > 0],
    ["nullwert", "Stelle den inneren Zufallswert 4 ein.", (v) => v.k === 4],
    ["hoher-wert", "Stelle einen Zufallswert k ≥ 6 ein.", (v) => v.k >= 6],
  ]);
  if (id === "z2-wahrscheinlichkeitsverteilung") return goals([
    ["normiert", "Wähle n ≥ 8 und einen zentralen Stab mit k zwischen n/3 und 2n/3.", (v) => v.n >= 8 && v.k >= v.n / 3 && v.k <= 2 * v.n / 3],
    ["summe", "Erzeuge eine kumulierte Wahrscheinlichkeit über 0,8.", (v) => cumulativeBinomial(v.n, v.p, 0, Math.min(v.n, v.k)) > 0.8],
    ["stab", "Wähle den Stab mit k = n.", (v) => v.k === v.n],
  ]);
  if (id === "z3-masszahlen") return goals([
    ["erwartung", "Stelle μ > 5 ein.", (v) => v.n * v.p > 5],
    ["varianz", "Stelle eine Varianz über 2 ein.", (v) => v.n * v.p * (1 - v.p) > 2],
    ["sigma", "Stelle eine Standardabweichung über 1,4 ein.", (v) => Math.sqrt(v.n * v.p * (1 - v.p)) > 1.4],
  ]);
  if (id === "z4-binomialverteilung") return goals([
    ["modell", "Wähle n ≥ 8 und p zwischen 0,2 und 0,8.", (v) => v.n >= 8 && v.p >= 0.2 && v.p <= 0.8],
    ["mu", "Erzeuge μ = n · p größer als 4.", (v) => v.n * v.p > 4],
    ["sigma", "Erzeuge σ über 1.", (v) => Math.sqrt(v.n * v.p * (1 - v.p)) > 1],
  ]);
  if (id === "z5-kumulierte-bereiche") return goals([
    ["wenigstens", "Stelle k ≥ 4 ein und berechne P(X ≥ k) über das Gegenereignis.", (v) => v.n >= 4 && v.k >= 4 && v.k <= v.n],
    ["hoechstens", "Stelle P(X ≤ k) über 0,9 ein.", (v) => cumulativeBinomial(v.n, v.p, 0, Math.min(v.n, v.k)) > 0.9],
    ["zwischen", "Wähle 2 ≤ k < n für einen inneren Wertebereich.", (v) => v.k >= 2 && v.k < v.n],
  ]);

  const alpha = (v: Record<string, number>) =>
    cumulativeBinomial(v.n, v.p0, v.cutoff, v.n);
  const power = (v: Record<string, number>) =>
    cumulativeBinomial(v.n, v.p1, v.cutoff, v.n);
  if (id === "h1-testidee") return goals([
    ["rechts", "Wähle eine große kritische Grenze für einen rechtsseitigen Ablehnungsbereich.", (v) => v.cutoff > v.n * v.p0 && v.cutoff <= v.n],
    ["links-richtung", "Stelle p₁ > p₀ ein: Die Gegenhypothese liegt rechts.", (v) => v.p1 > v.p0],
    ["testgroesse", "Stelle X mit n ≥ 25 und einer Schwelle höchstens n dar.", (v) => v.n >= 25 && v.p0 > 0 && v.p0 < 1 && v.cutoff <= v.n],
  ]);
  if (id === "h2-fehlerarten") return goals([
    ["alpha", "Erzeuge ein Risiko erster Art zwischen 0 und 0,05.", (v) => v.cutoff <= v.n && alpha(v) > 0 && alpha(v) <= 0.05],
    ["beta", "Stelle eine konkrete Alternative mit Risiko zweiter Art über 0,2 ein.", (v) => v.p1 > v.p0 && v.cutoff <= v.n && 1 - power(v) > 0.2],
    ["tradeoff", "Vergrößere die Stichprobe bei gleicher Schwellenidee auf n ≥ 25.", (v) => v.n >= 25 && v.cutoff <= v.n],
  ]);
  if (id === "h3-entscheidungsregel-aendern") return goals([
    ["streng", "Verschiebe k so, dass α höchstens 0,05 beträgt.", (v) => v.cutoff <= v.n && alpha(v) <= 0.05 && alpha(v) > 0],
    ["mild", "Wähle eine Regel mit α über 0,05 als Vergleich.", (v) => v.cutoff <= v.n && alpha(v) > 0.05],
    ["wirkung", "Stelle p₁ > p₀ ein und beobachte die Trennschärfe über 0,5.", (v) => v.p1 > v.p0 && v.cutoff <= v.n && power(v) > 0.5],
  ]);
  if (id === "h4-signifikanzniveau") return goals([
    ["niveau", "Finde die kleinste rechtsseitige Schwelle mit α ≤ 0,05.", (v) => v.cutoff <= v.n && alpha(v) <= 0.05 && (v.cutoff <= 0 || cumulativeBinomial(v.n, v.p0, v.cutoff - 1, v.n) > 0.05)],
    ["klein-alpha", "Stelle α unter 0,01 ein.", (v) => v.cutoff <= v.n && alpha(v) > 0 && alpha(v) < 0.01],
    ["annahme", "Erzeuge eine Schwelle innerhalb von 0 und n.", (v) => v.cutoff >= 0 && v.cutoff <= v.n],
  ]);
  if (id === "h5-test-interpretieren") return goals([
    ["evidenz", "Wähle eine Regel mit α ≤ 0,05 und p₁ > p₀.", (v) => v.p1 > v.p0 && v.cutoff <= v.n && alpha(v) <= 0.05],
    ["keine-beweis", "Stelle eine Alternative mit Trennschärfe unter 1 ein.", (v) => v.p1 > v.p0 && v.cutoff <= v.n && power(v) < 1],
    ["kontext", "Halte p₀ konstant und ändere n auf mindestens 25.", (v) => v.n >= 25 && v.cutoff <= v.n],
  ]);
  return undefined;
}

function labOf(spec: LessonSpec): LabDefinition {
  const lab =
    spec.lab.kind === "polynomial-graph"
      ? polynomialLab(spec)
      : spec.lab.kind === "integral-plot"
        ? integralLab(spec)
        : spec.lab.kind === "exponential-graph"
          ? exponentialLab(spec)
          : spec.lab.kind === "composite-graph"
            ? compositeLab(spec)
            : spec.lab.kind === "space-vectors"
              ? geometryLab(spec)
              : spec.lab.kind === "bernoulli-distribution"
                ? bernoulliLab(spec)
                : spec.lab.kind === "random-variable-distribution"
                  ? bernoulliLab(spec, true)
                  : hypothesisLab(spec);
  const goals = customLabGoals(spec.id);
  return goals ? { ...lab, goals } : lab;
}

function taskFor(
  spec: LessonSpec,
  variant: number,
  rng: Rng,
  level: DifficultyLevel,
): ExerciseTask {
  return lessonTask(spec.id, rng, level, variant);
}

function exerciseGenerators(spec: LessonSpec): ExerciseGenerator[] {
  return [0, 1].map((variant) => ({
    id: variant === 0 ? "grundrechung" : "transfer",
    make: (rng, level) => taskFor(spec, variant, rng, level),
  }));
}

export function defineLesson(
  context: BuilderContext,
  spec: LessonSpec,
  implementations?: Pick<Lesson, "lab" | "exercises">,
): Lesson {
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
    lab: implementations?.lab ?? labOf(spec),
    exercises: implementations?.exercises ?? exerciseGenerators(spec),
    requiredCorrect: 3,
    celebrationMessage: `Du beherrschst „${spec.title}“ und kannst die Verfahren auf neue Situationen übertragen.`,
  };
}
