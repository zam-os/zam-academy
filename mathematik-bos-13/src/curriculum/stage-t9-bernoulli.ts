import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t9-bernoulli";
const tracks = ["T"] as const;

const spec = {
  id: "t20-bernoulli-ketten",
  title: "Bernoulli-Ketten",
  subtitle: "Bernoulli-Experimente, Kettenlänge n und Trefferwahrscheinlichkeit p",
  whyItMatters:
    "Qualitätsprüfungen, Umfragen und Glücksspiele bestehen aus wiederholten Ja-Nein-Entscheidungen. Die Bernoulli-Kette beschreibt solche Wiederholungen mit zwei Parametern.",
  explanation:
    "Ein Bernoulli-Experiment hat nur zwei für die Fragestellung relevante Ausgänge, meist Treffer und Niete, mit der Trefferwahrscheinlichkeit p und der Nietenwahrscheinlichkeit 1 − p. Das Werfen einer Laplace-Münze ist ein Bernoulli-Experiment, wenn man „Wappen“ als Treffer wählt. Eine Bernoulli-Kette wiederholt dasselbe Bernoulli-Experiment n-mal unabhängig voneinander mit gleich bleibendem p; das dreimalige Werfen eines Laplace-Würfels mit „Sechs“ als Treffer ist eine Bernoulli-Kette mit n = 3 und p = 1/6. Die Parameter sind also die Kettenlänge n und die Trefferwahrscheinlichkeit p; man schreibt kurz B(n; p). Für genau k Treffer gibt es (n über k) mögliche Anordnungen der Treffer auf die n Stufen. Jede einzelne Anordnung mit k Treffern und n − k Nieten hat die Wahrscheinlichkeit p<sup>k</sup>·(1 − p)<sup>n−k</sup>. Die Bernoulli-Formel fasst das zusammen: P(X = k) = (n über k)·p<sup>k</sup>·(1 − p)<sup>n−k</sup>. Häufig fragt man nach „mindestens einem Treffer“; das Gegenereignis ist „kein Treffer“, also P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − p)<sup>n</sup>. Ebenso berechnet man mit dem Gegenereignis P(X ≥ k) = 1 − P(X ≤ k − 1).",
  example:
    "Ein fairer Würfel wird dreimal geworfen; „Sechs“ sei ein Treffer mit p = 1/6. Dann ist n = 3 und die Wahrscheinlichkeit für genau zwei Treffer P(X = 2) = (3 über 2)·(1/6)²·(5/6)¹ = 3·(1/36)·(5/6) = 15/216 = 5/72 ≈ 0,0694. Für genau einen Treffer gilt P(X = 1) = 3·(1/6)·(5/6)² = 75/216 = 25/72 ≈ 0,3472. Die Wahrscheinlichkeit für mindestens einen Treffer ist P(X ≥ 1) = 1 − P(X = 0) = 1 − (5/6)³ = 1 − 125/216 = 91/216 ≈ 0,4213. Beim fünfmaligen Drehen eines Glücksrades mit Trefferwahrscheinlichkeit p = 0,2 ist die Wahrscheinlichkeit für mindestens einen Treffer P(X ≥ 1) = 1 − 0,8⁵ = 1 − 0,32768 = 0,67232.",
  rule:
    "Bernoulli-Kette: n unabhängige Wiederholungen desselben Experiments mit gleichem p. P(X = k) = (n über k)·p^k·(1 − p)^(n − k); für „mindestens ein Treffer“ das Gegenereignis 1 − (1 − p)^n verwenden.",
  formulas: [
    { name: "Bernoulli-Formel", html: "P(X = k) = (n über k) · p<sup>k</sup> · (1 − p)<sup>n−k</sup>", quantities: "genau k Treffer in n unabhängigen Stufen" },
    { name: "Gegenereignis", html: "P(X ≥ 1) = 1 − (1 − p)<sup>n</sup>", quantities: "mindestens ein Treffer" },
    { name: "Anordnung mit k Treffern", html: "Anzahl = (n über k)", quantities: "Positionen der k Treffer auf die n Stufen" },
    { name: "Parameter", html: "X ~ B(n; p)", quantities: "Kettenlänge n und Trefferwahrscheinlichkeit p" },
  ],
  quiz: {
    question: "Welche Bedingung ist für eine Bernoulli-Kette mit n = 10 Stufen erforderlich?",
    options: [
      "Zehn unabhängige Wiederholungen mit jeweils derselben Trefferwahrscheinlichkeit p.",
      "Zehn Versuche, bei denen sich p nach jedem Treffer ändert.",
      "Zehn verschiedene Experimente mit beliebig vielen Ausgängen.",
      "Ziehen ohne Zurücklegen aus einer Urne mit 10 Kugeln.",
    ] as [string, string, string, string],
    explanation:
      "Eine Bernoulli-Kette verlangt unabhängige Wiederholungen desselben Experiments mit konstantem p und genau zwei relevanten Ausgängen pro Stufe.",
  },
  lab: {
    kind: "bernoulli-distribution" as const,
    intro:
      "Verändere Kettenlänge n, Trefferwahrscheinlichkeit p und Trefferzahl k. Die Stäbe zeigen die Wahrscheinlichkeitsverteilung; beobachte P(X = k), Erwartungswert und Standardabweichung.",
  },
  exerciseFocus: 0,
};

export const STAGE_T9: Stage = {
  id: STAGE_ID,
  stageNumber: 9,
  track: "T",
  title: "Bernoulli-Ketten",
  subtitle: "Bernoulli-Experimente, Bernoulli-Formel und Gegenereignis",
  icon: "◉",
  accent: "#bf4c74",
  badgeTitle: "Treffer und Nieten",
  lehrplanLabel: "M13 LB 9 (T) · ca. 6 Std.",
  lessons: [defineLesson({ stageId: STAGE_ID, stepNumber: 1 }, { ...spec, tracks: [...tracks], lehrplan: `M13 LB 9 (T): ${spec.title}` })],
};
