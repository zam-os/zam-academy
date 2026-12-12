import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-6-bernoulli";
const tracks = ["NT"] as const;

const specs = [
  {
    id: "s1-bernoulli-experiment",
    title: "Bernoulli-Experiment und Bernoulli-Kette",
    subtitle: "Zwei Ausgänge, konstantes p und unabhängige Wiederholungen",
    explanation:
      "Ein Bernoulli-Experiment hat genau zwei für die Untersuchung relevante Ausgänge, meist Treffer und Niete. Eine Bernoulli-Kette wiederholt dasselbe Experiment n-mal unabhängig mit unveränderter Trefferwahrscheinlichkeit p.",
    example:
      "Ein fairer Würfel wird dreimal geworfen. Betrachte „6“ als Treffer. Jeder Wurf hat dieselben zwei relevanten Ausgänge Treffer/Niete, Trefferwahrscheinlichkeit p = 1/6 und Unabhängigkeit: n = 3, p = 1/6.",
    rule:
      "Für eine Bernoulli-Kette müssen zwei Ausgänge, konstantes p, unabhängige Wiederholungen und feste Kettenlänge vorliegen.",
    formulas: [
      { name: "Treffer/Niete", html: "P(Treffer) = p, P(Niete) = 1 − p", quantities: "0 ≤ p ≤ 1" },
      { name: "Kette", html: "B(n; p)", quantities: "n Wiederholungen, konstantes p" },
    ],
    quiz: {
      question: "Welche Situation ist eine Bernoulli-Kette?",
      options: [
        "Zehn unabhängige Qualitätsprüfungen mit gleichbleibender Fehlerquote 4 Prozent.",
        "Ziehen aus einer Urne ohne Zurücklegen.",
        "Messen aller Körpergrößen einer Klasse.",
        "Zwei Würfe mit absichtlich unterschiedlichen Münzen.",
      ] as [string, string, string, string],
      explanation: "Gleiche Trefferwahrscheinlichkeit und Unabhängigkeit über zehn Wiederholungen sind die entscheidenden Bedingungen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "s2-bernoulli-wahrscheinlichkeiten",
    title: "Wahrscheinlichkeiten in Bernoulli-Ketten",
    subtitle: "Bernoulli-Formel, Gegenereignis und eingeschränkte Anordnung",
    explanation:
      "Bei genau k Treffern gibt es (n über k) mögliche Trefferpositionen. Die Bernoulli-Formel multipliziert diese Anzahl mit p^k(1 − p)^(n − k). Bei Bedingungen wie abwechselnden oder unmittelbar aufeinanderfolgenden Treffern zählst du nur die passenden Anordnungen.",
    example:
      "Bei dreimaligem Werfen einer fairen Münze ist P(genau 2 Treffer) = 3 · (1/2)² · (1/2) = 3/8. Für abwechselnde Treffer/Niete gibt es nur TNT und NTN, also zwei von acht Anordnungen: P = 2/8 = 1/4.",
    rule:
      "Zuerst die zulässigen Anordnungen zählen, dann für jede Anordnung dasselbe Wahrscheinlichkeitsprodukt bilden.",
    formulas: [
      { name: "Bernoulli-Formel", html: "P(X = k) = (n über k) p^k(1 − p)^(n − k)", quantities: "genau k Treffer in n Stufen" },
      { name: "Gegenereignis", html: "P(Ā) = 1 − P(A)", quantities: "A und Ā zerlegen den Ergebnisraum vollständig" },
    ],
    quiz: {
      question: "Warum enthält die Bernoulli-Formel den Binomialkoeffizienten?",
      options: [
        "Er zählt die möglichen Anordnungen der k Treffer.",
        "Er berechnet die Trefferwahrscheinlichkeit p.",
        "Er ersetzt das Gegenereignis immer.",
        "Er zählt nur die Nieten.",
      ] as [string, string, string, string],
      explanation: "Für genau k Treffer gibt es (n über k) gleichwahrscheinliche Positionen der Treffer, falls p in jeder Stufe gleich ist.",
    },
    exerciseFocus: 1,
  },
].map((spec) => ({
  ...spec,
  tracks,
  lehrplan: `M12 LB 4 (NT): ${spec.title}`,
  whyItMatters:
    "Qualitätskontrolle und wiederholte Ja/Nein-Entscheidungen sind typische Bernoulli-Situationen. Die Voraussetzungen müssen vor jeder Rechnung geprüft werden.",
  lab: {
    kind: "bernoulli-distribution" as const,
    intro:
      "Stelle Kettenlänge, Trefferquote und Trefferzahl ein. Die Stäbe zeigen die Bernoulli-Wahrscheinlichkeit und die Kennzahlen der Kette.",
  },
}));

export const STAGE_BERNOULLI: Stage = {
  id: STAGE_ID,
  stageNumber: 6,
  title: "Bernoulli-Ketten",
  subtitle: "Voraussetzungen, Parameter und Wahrscheinlichkeiten",
  icon: "◉",
  accent: "#bf4c74",
  badgeTitle: "Treffer/Niete",
  lehrplanLabel: "M12 LB 4 (NT)",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...spec.tracks] },
    ),
  ),
};
