import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t10-zufallsgroesse";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 10 (T): ${topic}`;

const specs = [
  {
    id: "t21-zufallsgroesse-masszahlen",
    title: "Zufallsgröße, Verteilung und Maßzahlen",
    subtitle: "Erwartungswert, Varianz und Standardabweichung",
    whyItMatters:
      "Ob ein Spiel fair ist oder zwei Verteilungen vergleichbar sind, entscheiden nicht einzelne Wahrscheinlichkeiten, sondern Erwartungswert und Streuung.",
    explanation:
      "Eine Zufallsgröße X ordnet jedem Ergebnis eines Zufallsexperiments genau eine reelle Zahl zu, den Zufallswert. Die Wahrscheinlichkeitsverteilung einer diskreten Zufallsgröße gibt für jeden möglichen Wert x<sub>i</sub> die Wahrscheinlichkeit P(X = x<sub>i</sub>) an; man stellt sie als Tabelle oder Stabdiagramm dar. Die Summe aller Wahrscheinlichkeiten ist 1. Der Erwartungswert μ = E(X) = Σ x<sub>i</sub>·P(X = x<sub>i</sub>) ist der auf Dauer zu erwartende Mittelwert. Die Varianz Var(X) = Σ (x<sub>i</sub> − μ)²·P(X = x<sub>i</sub>) misst die mittlere quadratische Abweichung vom Erwartungswert; mit der Verschiebungsformel gilt Var(X) = E(X²) − μ², wobei E(X²) = Σ x<sub>i</sub>²·P(X = x<sub>i</sub>) ist. Die Standardabweichung σ = √Var(X) beschreibt die Streuung in derselben Einheit wie X. Bei einem Spiel mit Einsatz e und Auszahlung X ist der Gewinn G = X − e; das Spiel ist fair, wenn E(G) = 0, günstig für den Spieler bei E(G) > 0 und ungünstig bei E(G) < 0. Zum Vergleich zweier Verteilungen nutzt man Erwartungswert und Standardabweichung gemeinsam: Eine Verteilung mit größerem μ ist im Mittel höher, eine mit größerem σ streut stärker.",
    example:
      "Ein Glücksrad zeigt mit Wahrscheinlichkeit 0,5 den Wert 0, mit 0,3 den Wert 2 und mit 0,2 den Wert 5. Dann ist E(X) = 0·0,5 + 2·0,3 + 5·0,2 = 0 + 0,6 + 1 = 1,6. Weiter ist E(X²) = 0²·0,5 + 2²·0,3 + 5²·0,2 = 1,2 + 5 = 6,2. Mit der Verschiebungsformel folgt Var(X) = 6,2 − 1,6² = 6,2 − 2,56 = 3,64 und σ = √3,64 ≈ 1,91. Kostet ein Spiel 2 Euro Einsatz und zahlt X Euro aus, so ist der erwartete Gewinn E(X − 2) = 1,6 − 2 = −0,4 Euro; das Spiel ist für den Spieler ungünstig.",
    rule:
      "Erwartungswert μ = Σ xᵢ·P(X = xᵢ), Varianz Var(X) = E(X²) − μ², Standardabweichung σ = √Var(X). Fair heißt E(Gewinn) = 0.",
    formulas: [
      { name: "Erwartungswert", html: "μ = E(X) = Σ x<sub>i</sub> · P(X = x<sub>i</sub>)", quantities: "gewichteter Mittelwert der Zufallswerte" },
      { name: "Varianz", html: "Var(X) = Σ (x<sub>i</sub> − μ)² · P(X = x<sub>i</sub>)", quantities: "mittlere quadratische Abweichung" },
      { name: "Verschiebungsformel", html: "Var(X) = E(X²) − μ²", quantities: "oft rechentechnisch bequemer" },
      { name: "Standardabweichung", html: "σ = √Var(X)", quantities: "Streuung in der Einheit von X" },
    ],
    quiz: {
      question: "Welche Aussage über ein Spiel mit Einsatz 2 Euro und erwarteter Auszahlung E(X) = 1,6 Euro stimmt?",
      options: [
        "Der erwartete Gewinn ist 1,6 − 2 = −0,4 Euro; das Spiel ist für den Spieler ungünstig.",
        "Das Spiel ist fair, weil die Auszahlung positiv ist.",
        "Das Spiel ist günstig, weil 1,6 kleiner als 2 ist.",
        "Der Erwartungswert des Gewinns ist 2 Euro.",
      ] as [string, string, string, string],
      explanation:
        "Der Gewinn ist G = X − 2 mit E(G) = E(X) − 2 = 1,6 − 2 = −0,4 Euro. Ein negativer erwarteter Gewinn bedeutet einen Nachteil für den Spieler.",
    },
    lab: {
      kind: "random-variable-distribution" as const,
      intro:
        "Verändere n, p und k. Die Stäbe zeigen die Wahrscheinlichkeitsverteilung; beobachte Erwartungswert, Varianz und Standardabweichung und vergleiche verschiedene Einstellungen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t22-binomial-kumuliert",
    title: "Binomialverteilung und kumulierte Wahrscheinlichkeiten",
    subtitle: "Bereiche bei binomialverteilten Zufallsgrößen berechnen",
    whyItMatters:
      "In Qualitätskontrolle und Umfragen fragt man selten nach genau einem Wert, sondern nach Bereichen wie „höchstens 3 Fehler“ oder „mindestens 8 Treffer“.",
    explanation:
      "Eine Zufallsgröße X ist binomialverteilt mit Parametern n und p, wenn X die Anzahl der Treffer in einer Bernoulli-Kette der Länge n mit Trefferwahrscheinlichkeit p ist. Man schreibt X ~ B(n; p). Voraussetzungen sind also n unabhängige Versuche mit genau zwei relevanten Ausgängen und konstantem p. Für die Wahrscheinlichkeit genau k Treffer gilt die Bernoulli-Formel P(X = k) = (n über k)·p<sup>k</sup>·(1 − p)<sup>n−k</sup>. Für die binomialverteilte Zufallsgröße gilt E(X) = n·p, Var(X) = n·p·(1 − p) und σ = √(n·p·(1 − p)). Viele Fragen betreffen Bereiche. Die kumulierte Wahrscheinlichkeit F(k) = P(X ≤ k) = Σ<sub>i=0</sub><sup>k</sup> P(X = i) wird mit Tabellen oder digitalen Werkzeugen bestimmt. Mit dem Gegenereignis gilt P(X ≥ k) = 1 − P(X ≤ k − 1), P(X > k) = 1 − P(X ≤ k) und für ein Intervall P(a ≤ X ≤ b) = P(X ≤ b) − P(X ≤ a − 1). Die Wahrscheinlichkeiten lassen sich als Flächen unter dem Stabdiagramm veranschaulichen. Rechne sorgfältig mit den Grenzen: „mindestens 4“ schließt die 4 ein, also Gegenereignis „höchstens 3“. Für die Grenzen a = μ − n·σ und b = μ + n·σ mit n = 1, 2 oder 3 berechnest du P(a ≤ X ≤ b) = F(b) − F(a − 1); die Grenzen werden dabei auf ganze Zahlen abgerundet beziehungsweise aufgerundet. Solche Intervalle zeigen, wie viel Wahrscheinlichkeit in der Umgebung des Erwartungswerts liegt.",
    example:
      "Ein Multiple-Choice-Test hat 10 Fragen mit je 5 Antworten; geraten werden Treffer mit p = 0,2. Dann ist μ = 10·0,2 = 2 und σ = √(10·0,2·0,8) = √1,6 ≈ 1,26. Die Wahrscheinlichkeit für genau 3 Treffer ist P(X = 3) = (10 über 3)·0,2³·0,8⁷ = 120·0,008·0,2097152 ≈ 0,2013. Weniger als 3 Treffer bedeutet X ≤ 2: P(X ≤ 2) = P(X = 0) + P(X = 1) + P(X = 2) ≈ 0,1074 + 0,2684 + 0,3020 = 0,6778. Mindestens 3 Treffer ist das Gegenereignis: P(X ≥ 3) = 1 − P(X ≤ 2) ≈ 1 − 0,6778 = 0,3222. Höchstens 5 Treffer entspricht P(X ≤ 5) und wird direkt kumuliert aus der Tabelle abgelesen. Für das Intervall μ ± σ rundet man die Grenzen 2 − 1,26 = 0,74 und 2 + 1,26 = 3,26 zu 1 und 3 und erhält P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) ≈ 0,8791 − 0,1074 = 0,7717.",
    rule:
      "Binomialverteilung nur bei Bernoulli-Kette mit konstantem p. Bereiche über die kumulierte Verteilung F(k) = P(X ≤ k) berechnen und die Gegenereignisregel passend einsetzen.",
    formulas: [
      { name: "Binomialverteilung", html: "X ~ B(n; p): P(X = k) = (n über k)·p<sup>k</sup>·(1 − p)<sup>n−k</sup>", quantities: "Anzahl der Treffer in einer Bernoulli-Kette" },
      { name: "Kumulierte Wahrscheinlichkeit", html: "F(k) = P(X ≤ k) = Σ<sub>i=0</sub><sup>k</sup> P(X = i)", quantities: "höchstens k Treffer" },
      { name: "Gegenereignis", html: "P(X ≥ k) = 1 − P(X ≤ k − 1)", quantities: "mindestens k Treffer" },
      { name: "Intervall", html: "P(a ≤ X ≤ b) = F(b) − F(a − 1)", quantities: "Werte zwischen a und b einschließlich" },
      { name: "Maßzahlen", html: "μ = n·p, σ = √(n·p·(1 − p))", quantities: "Erwartungswert und Standardabweichung" },
    ],
    quiz: {
      question: "Wie berechnet man P(X ≥ 4) für eine binomialverteilte Zufallsgröße X geschickt mit der kumulierten Verteilung?",
      options: [
        "P(X ≥ 4) = 1 − P(X ≤ 3), also 1 minus die kumulierte Wahrscheinlichkeit bis 3.",
        "P(X ≥ 4) = P(X ≤ 4), denn die Grenze wird nur umgedreht.",
        "P(X ≥ 4) = 1 − P(X ≤ 4), denn die 4 gehört nicht dazu.",
        "P(X ≥ 4) = P(X = 4), denn größere Werte sind unmöglich.",
      ] as [string, string, string, string],
      explanation:
        "Das Gegenereignis zu „mindestens 4 Treffer“ ist „höchstens 3 Treffer“. Daher gilt P(X ≥ 4) = 1 − P(X ≤ 3) = 1 − F(3).",
    },
    lab: {
      kind: "random-variable-distribution" as const,
      intro:
        "Verändere n, p und k. Die hervorgehobene Stabwahrscheinlichkeit zeigt P(X = k), die Anzeige zusätzlich P(X ≤ k); prüfe damit Bereiche wie höchstens k oder mindestens k Treffer.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T10: Stage = {
  id: STAGE_ID,
  stageNumber: 10,
  track: "T",
  title: "Zufallsgröße und Wahrscheinlichkeitsverteilung",
  subtitle: "Verteilungen, Maßzahlen, Binomialverteilung und kumulierte Bereiche",
  icon: "📊",
  accent: "#3f8f8a",
  badgeTitle: "Verteilt und gestreut",
  lehrplanLabel: "M13 LB 10 (T) · ca. 14 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
