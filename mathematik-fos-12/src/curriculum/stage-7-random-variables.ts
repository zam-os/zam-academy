import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-7-zufallsgroessen";
const tracks = ["NT"] as const;

const specs = [
  {
    id: "z1-zufallsgroesse",
    title: "Zufallsgröße und Zufallswert",
    subtitle: "Ergebnisse eines Zufallsexperiments in Zahlen übersetzen",
    explanation:
      "Eine Zufallsgröße X ordnet jedem Ergebnis eines Zufallsexperiments eine reelle Zahl zu. Diese Zahl heißt Zufallswert. Mehrere Ergebnisse können denselben Zufallswert besitzen; Ereignisse und Werte sind nicht dasselbe.",
    example:
      "Beim zweimaligen Münzwurf sei X die Anzahl von Kopf. Aus KK, KZ, ZK und ZZ werden die Werte 2, 1, 1 und 0. Die Gleichung X = 1 steht für das Ereignis {KZ, ZK}.",
    rule:
      "Definiere X durch eine eindeutige Zuordnung Ergebnis → Zahl und sammle dann alle Ergebnisse mit demselben Wert.",
    formulas: [
      { name: "Zufallsgröße", html: "X: Ergebnisraum → ℝ", quantities: "eindeutige Zahlenzuordnung" },
      { name: "Werteereignis", html: "{ω | X(ω) = x}", quantities: "alle Ergebnisse mit Zufallswert x" },
    ],
    quiz: {
      question: "Was ist X in einem Zufallsexperiment?",
      options: [
        "Eine Funktion, die jedem Ergebnis eine Zahl zuordnet.",
        "Immer die Wahrscheinlichkeit eines Ereignisses.",
        "Nur ein einzelner Versuchsausgang.",
        "Eine Konstante ohne Zusammenhang zum Ergebnisraum.",
      ] as [string, string, string, string],
      explanation: "Die Zufallsgröße ist eine Zahlenfunktion auf dem Ergebnisraum, kein einzelner Zufallswert.",
    },
    exerciseFocus: 0,
  },
  {
    id: "z2-wahrscheinlichkeitsverteilung",
    title: "Wahrscheinlichkeitsverteilung",
    subtitle: "Tabelle, Stabdiagramm und Histogramm",
    explanation:
      "Die Wahrscheinlichkeitsverteilung einer diskreten Zufallsgröße nennt zu jedem möglichen Wert x die Wahrscheinlichkeit P(X = x). Alle Einzelwahrscheinlichkeiten liegen zwischen 0 und 1 und ergeben zusammen 1.",
    example:
      "Bei zwei fairen Münzwürfen hat X = Anzahl Kopf die Werte 0, 1, 2 mit den Wahrscheinlichkeiten 1/4, 1/2 und 1/4. Im Stabdiagramm stehen die Zufallswerte auf der x-Achse und diese Wahrscheinlichkeiten auf der y-Achse.",
    rule:
      "Prüfe jede Zeile auf 0 ≤ P ≤ 1 und die Summe aller Stabwerte auf 1.",
    formulas: [
      { name: "Normierung", html: "Σ P(X = x) = 1", quantities: "Summe über alle möglichen Zufallswerte" },
      { name: "Einzelwahrscheinlichkeit", html: "P(X = x)", quantities: "Wahrscheinlichkeit des Werteereignisses" },
    ],
    quiz: {
      question: "Welche Kontrolle gilt für jede Wahrscheinlichkeitsverteilung?",
      options: [
        "Alle Einzelwerte liegen in [0; 1] und ihre Summe ist 1.",
        "Jeder Wert ist größer als 0,5.",
        "Die Summe der Zufallswerte ist 1.",
        "Nur der größte Stab darf positiv sein.",
      ] as [string, string, string, string],
      explanation: "Wahrscheinlichkeiten der disjunkten Werteereignisse bilden eine vollständige Normierung auf 1.",
    },
    exerciseFocus: 1,
  },
  {
    id: "z3-masszahlen",
    title: "Erwartungswert, Varianz und Standardabweichung",
    subtitle: "Mittelwert und Streuung einer Verteilung",
    explanation:
      "Der Erwartungswert μ = Σx · P(X = x) ist der gewichtete Mittelwert. Die Varianz misst die erwartete quadratische Abweichung, häufig über E(X²) − μ² berechnet. Ihre Wurzel σ ist die Standardabweichung in derselben Einheit wie X.",
    example:
      "Bei X mit P(X = 0) = 0,25, P(X = 1) = 0,5 und P(X = 2) = 0,25 ist μ = 1. E(X²) = 0,5 + 4 · 0,25 = 1,5, also Var(X) = 1,5 − 1 = 0,5 und σ ≈ 0,71.",
    rule:
      "Erwartungswert heißt nicht sicherer Ausgang. Er ist ein langfristiger Mittelwert; Varianz und Standardabweichung beschreiben die Schwankung.",
    formulas: [
      { name: "Erwartungswert", html: "E(X) = Σ x · P(X = x)", quantities: "gewichteter Mittelwert" },
      { name: "Verschiebungsformel", html: "Var(X) = E(X²) − E(X)²", quantities: "ein effizienter Rechenweg" },
      { name: "Standardabweichung", html: "σ = √Var(X)", quantities: "gleiche Einheit wie X" },
    ],
    quiz: {
      question: "Was beschreibt die Standardabweichung?",
      options: [
        "Die typische Streuung in derselben Einheit wie X.",
        "Die sichere maximale Auszahlung.",
        "Nur die Summe aller Wahrscheinlichkeiten.",
        "Die Anzahl möglicher Werte.",
      ] as [string, string, string, string],
      explanation: "σ ist die Wurzel der Varianz und misst die Schwankung in der Originaleinheit.",
    },
    exerciseFocus: 2,
  },
  {
    id: "z4-binomialverteilung",
    title: "Binomialverteilte Zufallsgröße",
    subtitle: "X ∼ B(n; p), Erwartungswert und Streuung",
    explanation:
      "Zählt X die Treffer in einer Bernoulli-Kette, so ist X binomialverteilt mit Parametern n und p. Dann gilt P(X = k) aus der Bernoulli-Formel, μ = np und σ² = np(1 − p).",
    example:
      "Für X ∼ B(20; 0,3) ist μ = 6 und Var(X) = 20 · 0,3 · 0,7 = 4,2; die Standardabweichung beträgt √4,2 ≈ 2,05.",
    rule:
      "Prüfe erst die Bernoulli-Voraussetzungen. Nur dann darfst du n und p in die Binomialkennzahlen einsetzen.",
    formulas: [
      { name: "Binomialverteilung", html: "X ∼ B(n; p)", quantities: "n Stufen, Trefferquote p" },
      { name: "Erwartungswert", html: "μ = n · p", quantities: "durchschnittliche Trefferzahl" },
      { name: "Varianz", html: "σ² = n · p · (1 − p)", quantities: "Streuung der Trefferzahl" },
    ],
    quiz: {
      question: "Welche Voraussetzung ist für X ∼ B(n; p) nötig?",
      options: [
        "Eine Bernoulli-Kette mit unabhängigen Wiederholungen und konstantem p.",
        "Eine beliebige stetige Verteilung.",
        "Mehr als zwei Ausgänge mit gleicher Wahrscheinlichkeit.",
        "Dass p in jeder Stufe wechselt.",
      ] as [string, string, string, string],
      explanation: "Binomialverteilung beschreibt die Trefferzahl einer Bernoulli-Kette; deren Voraussetzungen bleiben verbindlich.",
    },
    exerciseFocus: 1,
  },
  {
    id: "z5-kumulierte-bereiche",
    title: "Wahrscheinlichkeiten für Wertebereiche",
    subtitle: "Kumulierte Binomialverteilung und Gegenereignis",
    explanation:
      "Bei P(X ≤ k), P(X > k) oder P(a ≤ X ≤ b) addierst du die passenden Einzelwahrscheinlichkeiten. Die kumulierte Binomialverteilung F(k) = P(X ≤ k) liefert viele Teilschritte; mit F(k) und dem Gegenereignis vermeidest du lange Summen.",
    example:
      "Für X ∼ B(10; 0,4) sei F(3) = 0,3823. Dann ist P(X ≥ 4) = 1 − F(3) = 0,6177.",
    rule:
      "Die Grenzen wortgenau in Trefferdichte übersetzen: „mindestens“ startet bei k, „höchstens“ endet bei k, „mehr als“ startet bei k + 1.",
    formulas: [
      { name: "Kumulative Verteilung", html: "F(k) = P(X ≤ k)", quantities: "Summe aller Werte bis k" },
      { name: "Gegenereignis", html: "P(X ≥ k) = 1 − P(X ≤ k − 1)", quantities: "keine Grenze verschieben" },
      { name: "Intervall", html: "P(a ≤ X ≤ b) = F(b) − F(a − 1)", quantities: "inklusive Grenzen" },
    ],
    quiz: {
      question: "Wie berechnest du P(X ≥ 7) mit der kumulierten Verteilung?",
      options: [
        "1 − P(X ≤ 6).",
        "1 − P(X ≤ 7).",
        "P(X ≤ 7).",
        "P(X = 7) allein.",
      ] as [string, string, string, string],
      explanation: "Das Gegenereignis zu X ≥ 7 ist X ≤ 6; die Grenze 7 gehört nicht zum Gegenereignis.",
    },
    exerciseFocus: 2,
  },
].map((spec) => ({
  ...spec,
  tracks,
  lehrplan: `M12 LB 5 (NT): ${spec.title}`,
  whyItMatters:
    "Zufallsgrößen beschreiben Gewinne, Trefferzahlen, Messwerte und Entscheidungen. Maßzahlen und Verteilungen machen Risiken vergleichbar.",
  lab: {
    kind: "random-variable-distribution" as const,
    intro:
      "Verändere n, p und k. Verteilung, Erwartungswert und Standardabweichung reagieren gemeinsam, sodass du Aussagen zu Werten und Bereichen prüfst.",
  },
}));

export const STAGE_RANDOM_VARIABLES: Stage = {
  id: STAGE_ID,
  stageNumber: 7,
  title: "Zufallsgrößen und Verteilungen",
  subtitle: "Werte, Verteilung, Maßzahlen und Binomialbereiche",
  icon: "𝑋",
  accent: "#6d68c4",
  badgeTitle: "Verteilung lesen",
  lehrplanLabel: "M12 LB 5 (NT)",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...spec.tracks] },
    ),
  ),
};
