import { fmt } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import type {
  ExerciseGenerator,
  ExerciseTask,
  LabDefinition,
  LabKind,
  Lesson,
  Track,
} from "../model/types";
import { numberField } from "./helpers";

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
  const dot = (v: Record<string, number>) => v.x * v.u + v.y * v.w;
  const norm = (v: Record<string, number>) => Math.hypot(v.x, v.y);
  return {
    kind: spec.lab.kind,
    title: `Labor: ${spec.title}`,
    intro: spec.lab.intro,
    params: [
      range("x", "x-Koordinate von a⃗", -5, 5, 1, 0, "", 0),
      range("y", "y-Koordinate von a⃗", -5, 5, 1, 0, "", 0),
      range("u", "x-Koordinate von b⃗", -5, 5, 1, 0, "", 0),
      range("w", "y-Koordinate von b⃗", -5, 5, 1, 0, "", 0),
    ],
    readouts: [
      { key: "norm", label: "|a⃗|", emphasis: true, compute: norm },
      { key: "dot", label: "a⃗ · b⃗", compute: dot },
      {
        key: "parallel",
        label: "parallel?",
        compute: (v) => (Math.abs(v.x * v.w - v.y * v.u) < 1e-9 && norm(v) > 0 ? "ja" : "nein"),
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
          Math.hypot(v.u, v.w) > 0,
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

function labOf(spec: LessonSpec): LabDefinition {
  if (spec.lab.kind === "mapping") return polynomialLab(spec);
  if (spec.lab.kind === "poly-degree") return integralLab(spec);
  if (spec.lab.kind === "secant") return exponentialLab(spec);
  if (spec.lab.kind === "space-points") return compositeLab(spec);
  if (spec.lab.kind === "dot-product") return geometryLab(spec);
  if (spec.lab.kind === "sample-space") return bernoulliLab(spec);
  if (spec.lab.kind === "conditional") return bernoulliLab(spec, true);
  return hypothesisLab(spec);
}

function integer(rng: Rng, min: number, max: number): number {
  return Math.floor(rng.next() * (max - min + 1)) + min;
}

function basicTask(
  focus: number,
  rng: Rng,
  variant: number,
): ExerciseTask {
  const x = integer(rng, 1, 5);
  const mode = (focus + variant) % 5;
  if (mode === 0) {
    const a = integer(rng, 1, 3);
    const b = integer(rng, -4, 4);
    const c = integer(rng, -8, 8);
    const answer = a * x * x + b * x + c;
    return {
      prompt:
        "Berechne den Funktionswert der gegebenen quadratischen Funktion an der angegebenen Stelle.",
      given: [`f(x) = ${fmt(a)}x² ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b))}x ${c < 0 ? "−" : "+"} ${fmt(Math.abs(c))}`, `x = ${fmt(x)}`],
      formulaHint: "Setze x in jeden Term ein und berechne anschließend.",
      fields: [numberField("f(x) =", answer, "", 0)],
      steps: [
        `f(${x}) = ${a} · ${x}² ${b < 0 ? "−" : "+"} ${Math.abs(b)} · ${x} ${c < 0 ? "−" : "+"} ${Math.abs(c)}`,
        `Der Funktionswert ist <strong>${fmt(answer)}</strong>.`,
      ],
    };
  }
  if (mode === 1) {
    const a = integer(rng, 1, 4);
    const b = integer(rng, -5, 5);
    const answer = 2 * a * x + b;
    return {
      prompt: "Bestimme die Steigung des Graphen an der gegebenen Stelle.",
      given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x`, `x₀ = ${x}`],
      formulaHint: "Leite termweise ab: (ax² + bx)′ = 2ax + b.",
      fields: [numberField("f′(x₀) =", answer, "", 0)],
      steps: [
        `f′(x) = ${2 * a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`,
        `f′(${x}) = ${2 * a} · ${x} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = <strong>${fmt(answer)}</strong>.`,
      ],
    };
  }
  if (mode === 2) {
    const a = integer(rng, 1, 4);
    const b = integer(rng, -8, 8);
    const answer = -b / (2 * a);
    return {
      prompt: "Bestimme die x-Koordinate des Scheitelpunkts beziehungsweise des Extrempunkts.",
      given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + 3`],
      formulaHint: "Setze f′(x) = 2ax + b gleich 0.",
      fields: [numberField("x_E =", answer, "", 2)],
      steps: [
        `f′(x) = ${2 * a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`,
        `0 = f′(x) liefert x_E = <strong>${fmt(answer, 2)}</strong>.`,
      ],
    };
  }
  if (mode === 3) {
    const width = integer(rng, 2, 8);
    const height = integer(rng, 2, 6);
    const answer = width * height;
    return {
      prompt:
        "Ein rechteckiger Einsatz hat die angegebene Breite und Höhe. Bestimme das Produkt der beiden Seiten als Flächeninhalt.",
      given: [`Breite b = ${width} m`, `Höhe h = ${height} m`],
      formulaHint: "Der Flächeninhalt eines Rechtecks ist b · h.",
      fields: [numberField("A =", answer, "m²", 0)],
      steps: [
        `A = ${width} m · ${height} m`,
        `Das Produkt ist <strong>${answer} m²</strong>.`,
      ],
    };
  }
  const slope1 = integer(rng, -3, 3);
  const x0 = integer(rng, -4, 4);
  const y0 = integer(rng, -8, 8);
  const answer = y0 - slope1 * x0;
  return {
    prompt:
      "Die Änderungsrate einer linearen Modellfunktion ist konstant. Bestimme den y-Achsenabschnitt aus dem gegebenen Punkt.",
    given: [`m = ${fmt(slope1)}`, `P(${fmt(x0)} | ${fmt(y0)})`],
    formulaHint: "Setze den Punkt in y = m · x + t ein.",
    fields: [numberField("t =", answer, "", 0)],
    steps: [
      `${fmt(y0)} = ${fmt(slope1)} · ${fmt(x0)} + t`,
      `Damit ist t = <strong>${fmt(answer)}</strong>.`,
    ],
  };
}

function integralTask(
  focus: number,
  rng: Rng,
  variant: number,
): ExerciseTask {
  const a = integer(rng, 1, 4);
  const b = integer(rng, -3, 3);
  const lo = integer(rng, -2, 1);
  const hi = lo + integer(rng, 2, 4);
  const mode = (focus + variant) % 3;
  const antiderivative = (x: number) => (a / 3) * x ** 3 + (b / 2) * x ** 2;
  const integral = antiderivative(hi) - antiderivative(lo);
  if (mode === 0) {
    const x = integer(rng, 0, 4);
    return {
      prompt: "Bestimme den Wert einer Stammfunktion von f an der angegebenen Stelle, wenn F(0) = 0 gilt.",
      given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x`, `x = ${x}`],
      formulaHint: "Erhöhe den Exponenten um 1 und teile durch den neuen Exponenten.",
      fields: [numberField("F(x) =", antiderivative(x), "", 2)],
      steps: [
        `F(x) = ${fmt(a / 3, 2)}x³ ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b) / 2, 2)}x² + C, C = 0`,
        `F(${x}) = <strong>${fmt(antiderivative(x), 2)}</strong>.`,
      ],
    };
  }
  if (mode === 1) {
    return {
      prompt: "Berechne das bestimmte Integral mit dem Hauptsatz der Differenzial- und Integralrechnung.",
      given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x`, `Grenzen: ${lo} und ${hi}`],
      formulaHint: "Finde F und berechne F(b) − F(a).",
      fields: [numberField("Integral =", integral, "", 2)],
      steps: [
        `F(x) = ${fmt(a / 3, 2)}x³ ${b < 0 ? "−" : "+"} ${fmt(Math.abs(b) / 2, 2)}x²`,
        `F(${hi}) − F(${lo}) = <strong>${fmt(integral, 2)}</strong>.`,
      ],
    };
  }
  const mean = integral / (hi - lo);
  return {
    prompt:
      "Bestimme den Mittelwert der gegebenen Funktion auf dem angegebenen Intervall.",
    given: [`f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x`, `[${lo}; ${hi}]`],
    formulaHint: "Mittelwert = Integral von f von a bis b, geteilt durch b − a.",
    fields: [numberField("m =", mean, "", 2)],
    steps: [
      `Das Integral auf [${lo}; ${hi}] ist ${fmt(integral, 2)}.`,
      `m = ${fmt(integral, 2)} : ${hi - lo} = <strong>${fmt(mean, 2)}</strong>.`,
    ],
  };
}

function exponentialTask(
  focus: number,
  rng: Rng,
  variant: number,
): ExerciseTask {
  const a = integer(rng, 2, 8);
  const base = [1.2, 1.5, 2, 0.5, 0.8][integer(rng, 0, 4)];
  const t = integer(rng, 2, 7);
  const mode = (focus + variant) % 3;
  if (mode === 0) {
    const answer = a * base ** t;
    return {
      prompt:
        "Eine Größe entwickelt sich exponentiell. Berechne ihren Wert nach der gegebenen Zeit.",
      given: [`f(t) = ${a} · ${fmt(base, 1)}^t`, `t = ${t}`],
      formulaHint: "Setze t in den Exponenten ein.",
      fields: [numberField("f(t) =", answer, "", 2)],
      steps: [
        `f(${t}) = ${a} · ${fmt(base, 1)}^${t}`,
        `Der Wert ist <strong>${fmt(answer, 2)}</strong>.`,
      ],
    };
  }
  if (mode === 1) {
    const target = a * base ** t;
    const answer = t;
    return {
      prompt:
        "Ermittle die Zeit, nach der die exponentiell wachsende Größe den angegebenen Wert erreicht.",
      given: [`f(t) = ${a} · ${fmt(base, 1)}^t`, `f(t) = ${fmt(target, 2)}`],
      formulaHint: "Teile durch a und logarithmiere beide Seiten.",
      fields: [numberField("t =", answer, "", 2)],
      steps: [
        `t = ln(${fmt(target, 2)} : ${a}) : ln(${fmt(base, 1)})`,
        `Damit ist t = <strong>${fmt(answer, 2)}</strong>.`,
      ],
    };
  }
  const c = integer(rng, 1, 3) * 0.1;
  const x = integer(rng, 1, 6);
  const answer = a * c * Math.exp(c * x);
  return {
    prompt:
      "Bestimme die momentane Änderungsrate einer natürlichen Exponentialfunktion.",
    given: [`f(x) = ${a}e^(${fmt(c, 1)}x)`, `x = ${x}`],
    formulaHint: "Kettenregel: (a e^(cx))′ = a · c · e^(cx).",
    fields: [numberField("f′(x) =", answer, "", 2)],
    steps: [
      `f′(x) = ${a} · ${fmt(c, 1)} · e^(${fmt(c, 1)}x)`,
      `f′(${x}) = <strong>${fmt(answer, 2)}</strong>.`,
    ],
  };
}

function compositeTask(
  focus: number,
  rng: Rng,
  variant: number,
): ExerciseTask {
  const a = integer(rng, 1, 4);
  const b = integer(rng, -3, 3);
  const c = integer(rng, 1, 3) / 2;
  const x = integer(rng, 0, 3);
  const mode = (focus + variant) % 2;
  if (mode === 0) {
    const value = (a * x + b) * Math.exp(c * x);
    return {
      prompt:
        "Eine exponentiell gedämpfte oder verstärkte Größe wird durch eine Produktfunktion beschrieben. Berechne den Funktionswert.",
      given: [`f(x) = (${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}) · e^(${fmt(c, 1)}x)`, `x = ${x}`],
      formulaHint: "Berechne zuerst den linearen Faktor und danach die e-Potenz.",
      fields: [numberField("f(x) =", value, "", 2)],
      steps: [
        `Der lineare Faktor ist ${a * x + b}, die e-Potenz ist e^(${fmt(c * x, 1)}).`,
        `f(${x}) = <strong>${fmt(value, 2)}</strong>.`,
      ],
    };
  }
  const slope =
    (a + c * (a * x + b)) * Math.exp(c * x);
  return {
    prompt:
      "Bestimme die Ableitung der Produktfunktion an der angegebenen Stelle.",
    given: [`f(x) = (${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}) · e^(${fmt(c, 1)}x)`, `x = ${x}`],
    formulaHint: "Produkt- und Kettenregel: (u · v)′ = u′v + uv′.",
    fields: [numberField("f′(x) =", slope, "", 2)],
    steps: [
      `f′(x) = [${a} + ${fmt(c, 1)}(${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)})] · e^(${fmt(c, 1)}x)`,
      `f′(${x}) = <strong>${fmt(slope, 2)}</strong>.`,
    ],
  };
}

function geometryTask(
  focus: number,
  rng: Rng,
  variant: number,
): ExerciseTask {
  const x = integer(rng, -3, 3);
  const y = integer(rng, -3, 3);
  const u = integer(rng, -3, 3);
  const w = integer(rng, -3, 3);
  const mode = (focus + variant) % 3;
  if (mode === 0) {
    const dot = x * u + y * w;
    return {
      prompt: "Berechne das Skalarprodukt zweier Vektoren im zweidimensionalen Anschauungsraum.",
      given: [
        `a⃗ = (${fmt(x)} | ${fmt(y)})`,
        `b⃗ = (${fmt(u)} | ${fmt(w)})`,
      ],
      formulaHint: "Multipliziere die passenden Koordinaten und addiere die Produkte.",
      fields: [numberField("a⃗ · b⃗ =", dot, "", 0)],
      steps: [
        `a⃗ · b⃗ = ${fmt(x)} · (${fmt(u)}) ${y * w < 0 ? "−" : "+"} ${fmt(Math.abs(y * w))}`,
        `Das Skalarprodukt ist <strong>${fmt(dot)}</strong>.`,
      ],
    };
  }
  if (mode === 1) {
    const length = Math.hypot(x, y);
    return {
      prompt: "Bestimme die Länge eines Richtungsvektors einer Geraden.",
      given: [`v⃗ = (${fmt(x)} | ${fmt(y)})`],
      formulaHint: "|v⃗| = √(x² + y²).",
      fields: [numberField("|v⃗| =", length, "", 2)],
      steps: [
        `|v⃗| = √((${fmt(x)})² + (${fmt(y)})²)`,
        `Die Länge ist <strong>${fmt(length, 2)}</strong>.`,
      ],
    };
  }
  const px = integer(rng, 0, 6);
  const py = integer(rng, 0, 6);
  const parameter = integer(rng, 1, 4);
  return {
    prompt:
      "Eine Gerade ist in Parameterform gegeben. Bestimme den Punkt für den angegebenen Parameter.",
    given: [
      `g: X⃗ = (${px} | ${py}) + t · (${fmt(x)} | ${fmt(y)})`,
      `t = ${parameter}`,
    ],
    formulaHint: "Ortsvektor plus t mal Richtungsvektor.",
    fields: [
      numberField("x =", px + parameter * x, "", 0),
      numberField("y =", py + parameter * y, "", 0),
    ],
    steps: [
      `X⃗ = (${px} + ${parameter} · (${fmt(x)}) | ${py} + ${parameter} · (${fmt(y)}))`,
      `Der Punkt ist P(<strong>${fmt(px + parameter * x)} | ${fmt(py + parameter * y)}</strong>).`,
    ],
  };
}

function stochasticTask(
  family: "bernoulli" | "distribution",
  focus: number,
  rng: Rng,
  variant: number,
): ExerciseTask {
  const n = integer(rng, 4, 10);
  const p = integer(rng, 2, 8) / 10;
  const k = integer(rng, 1, n - 1);
  const mode = (focus + variant) % 3;
  if (family === "bernoulli" || mode === 0) {
    const probability = binomialProbability(n, k, p);
    return {
      prompt:
        "Berechne die Wahrscheinlichkeit für genau k Treffer in einer Bernoulli-Kette.",
      given: [`n = ${n}`, `k = ${k}`, `p = ${fmt(p, 1)}`],
      formulaHint: "P(X = k) = (n über k) · p^k · (1 − p)^(n − k).",
      fields: [numberField("P(X = k) =", probability, "", 3)],
      steps: [
        `P(X = ${k}) = ( ${n} über ${k} ) · ${fmt(p, 1)}^${k} · ${fmt(1 - p, 1)}^${n - k}`,
        `Die Wahrscheinlichkeit ist <strong>${fmt(probability, 3)}</strong>.`,
      ],
    };
  }
  if (mode === 1) {
    const expected = n * p;
    return {
      prompt:
        "Eine Zufallsgröße ist binomialverteilt. Berechne ihren Erwartungswert.",
      given: [`n = ${n}`, `p = ${fmt(p, 1)}`],
      formulaHint: "Für X ∼ B(n; p) gilt μ = n · p.",
      fields: [numberField("μ =", expected, "", 2)],
      steps: [
        `μ = ${n} · ${fmt(p, 1)}`,
        `Der Erwartungswert ist <strong>${fmt(expected, 2)}</strong>.`,
      ],
    };
  }
  const sigma = Math.sqrt(n * p * (1 - p));
  return {
    prompt:
      "Bestimme die Standardabweichung einer binomialverteilten Zufallsgröße.",
    given: [`n = ${n}`, `p = ${fmt(p, 1)}`],
    formulaHint: "σ = √(n · p · (1 − p)).",
    fields: [numberField("σ =", sigma, "", 2)],
    steps: [
      `σ = √(${n} · ${fmt(p, 1)} · ${fmt(1 - p, 1)})`,
      `Die Standardabweichung ist <strong>${fmt(sigma, 2)}</strong>.`,
    ],
  };
}

function hypothesisTask(
  focus: number,
  rng: Rng,
  variant: number,
): ExerciseTask {
  const n = integer(rng, 12, 24);
  const p0 = integer(rng, 3, 6) / 10;
  const cutoff = Math.min(n, Math.ceil(n * p0 + 3));
  const mode = (focus + variant) % 2;
  if (mode === 0) {
    const alpha = cumulativeBinomial(n, p0, cutoff, n);
    return {
      prompt:
        "Bestimme das Risiko erster Art des rechtsseitigen Hypothesentests.",
      given: [`H₀: p = ${fmt(p0, 1)}`, `n = ${n}`, `Ablehnungsbereich: {${cutoff}, …, ${n}}`],
      formulaHint: "Unter H₀ ist X binomialverteilt. Addiere P(X = k) über den Ablehnungsbereich.",
      fields: [numberField("α =", alpha, "", 3, { absTolerance: 0.002 })],
      steps: [
        `X ∼ B(${n}; ${fmt(p0, 1)})`,
        `α = P(X ≥ ${cutoff}) = <strong>${fmt(alpha, 3)}</strong>.`,
      ],
    };
  }
  const p1 = Math.min(0.9, p0 + 0.2);
  const reject = cumulativeBinomial(n, p1, cutoff, n);
  return {
    prompt:
      "Eine Alternative behauptet eine höhere Trefferquote. Berechne das Risiko zweiter Art.",
    given: [`p₁ = ${fmt(p1, 1)}`, `n = ${n}`, `Ablehnungsbereich: {${cutoff}, …, ${n}}`],
    formulaHint: "β ist die Annahmewahrscheinlichkeit P(X ≤ k − 1), wenn p₁ gilt.",
    fields: [numberField("β =", 1 - reject, "", 3, { absTolerance: 0.002 })],
    steps: [
      `Unter p₁ gilt P(X ≥ ${cutoff}) = ${fmt(reject, 3)}.`,
      `β = 1 − ${fmt(reject, 3)} = <strong>${fmt(1 - reject, 3)}</strong>.`,
    ],
  };
}

function taskFor(
  spec: LessonSpec,
  variant: number,
  rng: Rng,
): ExerciseTask {
  const focus = spec.exerciseFocus ?? 0;
  if (spec.lab.kind === "mapping") return basicTask(focus, rng, variant);
  if (spec.lab.kind === "poly-degree") return integralTask(focus, rng, variant);
  if (spec.lab.kind === "secant") return exponentialTask(focus, rng, variant);
  if (spec.lab.kind === "space-points") return compositeTask(focus, rng, variant);
  if (spec.lab.kind === "dot-product") return geometryTask(focus, rng, variant);
  if (spec.lab.kind === "sample-space") {
    return stochasticTask("bernoulli", focus, rng, variant);
  }
  if (spec.lab.kind === "conditional") {
    return stochasticTask("distribution", focus, rng, variant);
  }
  return hypothesisTask(focus, rng, variant);
}

function exerciseGenerators(spec: LessonSpec): ExerciseGenerator[] {
  const germanMinus = (text: string) =>
    text.replace(/(^|[\s(=:|,{±>])-(?=\d)/g, "$1−");
  return [0, 1].map((variant) => ({
    id: variant === 0 ? "grundrechung" : "transfer",
    make: (rng, level) => {
      const task = taskFor(spec, variant + (level === 2 ? 1 : 0), rng);
      return {
        ...task,
        prompt: germanMinus(
          level === 2
            ? `${task.prompt} Begründe den Rechenweg so, dass du das Ergebnis im Sachkontext prüfen kannst.`
            : task.prompt,
        ),
        given: task.given.map(germanMinus),
        formulaHint:
          level === 1 && task.formulaHint
            ? germanMinus(task.formulaHint)
            : undefined,
        fields: task.fields.map((field) =>
          field.kind === "number"
            ? {
                ...field,
                label: germanMinus(field.label),
                slips: field.slips?.map((slip) => ({
                  ...slip,
                  hint: germanMinus(slip.hint),
                })),
              }
            : {
                ...field,
                label: germanMinus(field.label),
                options: field.options.map(germanMinus),
              },
        ),
        steps: task.steps.map((step, i) =>
          germanMinus(
            i === task.steps.length - 1 && !step.includes("<strong>")
              ? `<strong>${step}</strong>`
              : step,
          ),
        ),
      };
    },
  }));
}

export function defineLesson(
  context: BuilderContext,
  spec: LessonSpec,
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
    lab: labOf(spec),
    exercises: exerciseGenerators(spec),
    requiredCorrect: 3,
    celebrationMessage: `Du beherrschst „${spec.title}“ und kannst die Verfahren auf neue Situationen übertragen.`,
  };
}
