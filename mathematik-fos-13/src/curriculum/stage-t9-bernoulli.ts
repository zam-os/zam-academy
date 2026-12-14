import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t9-bernoulli";
const tracks = ["T"] as const;

const spec = {
  id: "t20-bernoulli-ketten",
  title: "Bernoulli-Ketten",
  subtitle: "Treffer, Nieten und eingeschränkte Anordnungen",
  whyItMatters:
    "Qualitätsprüfungen, Umfragen und Glücksspiele bestehen aus wiederholten Ja-Nein-Entscheidungen. Die Bernoulli-Kette beschreibt solche Wiederholungen mit zwei Parametern.",
  explanation:
    "Ein Bernoulli-Experiment hat nur zwei für die Fragestellung relevante Ausgänge, meist Treffer und Niete, mit der Trefferwahrscheinlichkeit p und der Nietenwahrscheinlichkeit 1 − p. Eine Bernoulli-Kette wiederholt dasselbe Experiment n-mal unabhängig voneinander mit gleich bleibendem p. Die Parameter sind die Kettenlänge n und die Trefferwahrscheinlichkeit p; man schreibt kurz B(n; p). Für genau k Treffer gibt es (n über k) mögliche Anordnungen der Treffer auf die n Stufen. Jede einzelne Anordnung mit k Treffern und n − k Nieten hat die Wahrscheinlichkeit p<sup>k</sup>·(1 − p)<sup>n−k</sup>. Die Bernoulli-Formel fasst das zusammen: P(X = k) = (n über k)·p<sup>k</sup>·(1 − p)<sup>n−k</sup>. Mit dem Gegenereignis berechnet man oft P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − p)<sup>n</sup>. Ist die Anordnung eingeschränkt, etwa „Treffer und Niete wechseln sich ab“ oder „zwei Treffer folgen unmittelbar aufeinander“, so zählt man zuerst die zulässigen Anordnungen und multipliziert die Anzahl mit der Wahrscheinlichkeit jeder einzelnen Anordnung. Beispiele für Einschränkungen: Bei n = 6 wechseln sich T und N nur in den Anordnungen TNTNTN und NTNTNT ab, also in 2 Fällen. „Mindestens zwei Treffer aufeinanderfolgend“ ist das Gegenereignis zu „keine zwei Treffer benachbart“ oder lässt sich durch direktes Zählen der Muster lösen.",
  example:
    "Ein fairer Würfel wird dreimal geworfen; „Sechs“ sei ein Treffer mit p = 1/6. Dann ist n = 3 und die Wahrscheinlichkeit für genau zwei Treffer P(X = 2) = (3 über 2)·(1/6)²·(5/6)¹ = 3·(1/36)·(5/6) = 15/216 = 5/72 ≈ 0,0694. Für genau einen Treffer gilt P(X = 1) = 3·(1/6)·(5/6)² = 75/216 = 25/72 ≈ 0,3472. Die Wahrscheinlichkeit für mindestens einen Treffer ist P(X ≥ 1) = 1 − P(X = 0) = 1 − (5/6)³ = 1 − 125/216 = 91/216 ≈ 0,4213. Bei fünf Würfen mit p = 1/2 sind die Anordnungen mit abwechselnd Treffer und Niete TNTNT und NTNTN; jede hat die Wahrscheinlichkeit (1/2)⁵ = 1/32, also ist P(abwechselnd) = 2/32 = 1/16 = 0,0625.",
  rule:
    "Bernoulli-Kette: n unabhängige Wiederholungen mit gleichem p. P(X = k) = (n über k)·p^k·(1 − p)^(n − k); bei eingeschränkter Anordnung zulässige Anordnungen zählen und mit der Einzelwahrscheinlichkeit multiplizieren.",
  formulas: [
    { name: "Bernoulli-Formel", html: "P(X = k) = (n über k) · p<sup>k</sup> · (1 − p)<sup>n−k</sup>", quantities: "genau k Treffer in n unabhängigen Stufen" },
    { name: "Gegenereignis", html: "P(X ≥ 1) = 1 − (1 − p)<sup>n</sup>", quantities: "mindestens ein Treffer" },
    { name: "Anordnung mit k Treffern", html: "Anzahl = (n über k)", quantities: "Positionen der k Treffer auf die n Stufen" },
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
  subtitle: "Voraussetzungen, Bernoulli-Formel und eingeschränkte Anordnungen",
  icon: "◉",
  accent: "#bf4c74",
  badgeTitle: "Treffer und Nieten",
  lehrplanLabel: "M13 LB 9 (T) · ca. 8 Std.",
  lessons: [defineLesson({ stageId: STAGE_ID, stepNumber: 1 }, { ...spec, tracks: [...tracks], lehrplan: `M13 LB 9 (T): ${spec.title}` })],
};
