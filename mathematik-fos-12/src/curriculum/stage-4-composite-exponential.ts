import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-4-komplexe-exponentialfunktion";
const track = ["T"] as const;
const label = "M12 LB 4 (T)";

const specs = [
  {
    id: "k1-e-funktion",
    title: "b^g(x) als e-Funktion schreiben",
    subtitle: "Natürlicher Logarithmus als Basiswechsel",
    explanation:
      "Jede positive Basis b kann als b = e^(ln b) geschrieben werden. Daraus folgt b^(g(x)) = e^(g(x) ln b). Diese Darstellung macht Produkt-, Ketten- und Integrationsregeln nutzbar.",
    example:
      "3^(2x − 1) = e^((2x − 1) ln 3). Der Exponent ist linear; seine Ableitung wäre 2 ln 3.",
    rule:
      "Ersetze b^(g(x)) durch e^(g(x) ln b); der Funktionswert bleibt gleich.",
    formulas: [
      { name: "Basiswechsel", html: "b^(g(x)) = e^(g(x) · ln b)", quantities: "b > 0" },
      { name: "Ableitung", html: "(b^(g(x)))′ = g′(x) ln(b) · b^(g(x))", quantities: "Kettenregel" },
    ],
    quiz: {
      question: "Welche e-Form hat 2^(3x + 1)?",
      options: [
        "e^((3x + 1) ln 2).",
        "e^(3x + ln 2).",
        "3e^(2x + 1).",
        "ln(2)e^(3x + 1).",
      ] as [string, string, string, string],
      explanation: "Schreibe 2 = e^(ln 2) und verwende (e^(ln 2))^(3x + 1).",
    },
    exerciseFocus: 0,
  },
  {
    id: "k2-produkt-kette",
    title: "Produkt- und Kettenregel",
    subtitle: "Funktionen f(x) · e^(g(x)) ableiten",
    explanation:
      "Für h(x) = u(x) · v(x) gilt h′ = u′v + uv′. Ist v(x) = e^(g(x)), dann ist v′(x) = g′(x)e^(g(x)); beide Regeln werden deshalb gleichzeitig benötigt.",
    example:
      "Für h(x) = (2x − 1)e^(3x) ist h′(x) = 2e^(3x) + 3(2x − 1)e^(3x) = (6x − 1)e^(3x).",
    rule:
      "Erst u und v benennen, v über die Kettenregel ableiten und danach die Produktregel vollständig hinschreiben.",
    formulas: [
      { name: "Produktregel", html: "(u · v)′ = u′v + uv′", quantities: "u und v differenzierbare Funktionen" },
      { name: "Kettenregel für e", html: "(e^(g(x)))′ = g′(x)e^(g(x))", quantities: "innerer Term wird abgeleitet" },
    ],
    quiz: {
      question: "Welche Ableitung hat (x + 2)e^(3x)?",
      options: [
        "[1 + 3(x + 2)]e^(3x).",
        "e^(3x) + 2.",
        "3(x + 2)e^(3x).",
        "x + 2 + 3e^(3x).",
      ] as [string, string, string, string],
      explanation: "u′v = e^(3x), uv′ = (x + 2)3e^(3x); beide Summanden bleiben erhalten.",
    },
    exerciseFocus: 1,
  },
  {
    id: "k3-besondere-punkte",
    title: "Besondere Punkte",
    subtitle: "Null-, Extrem-, Rand- und Wendepunkte",
    explanation:
      "Da e^(g(x)) niemals null ist, liegen Nullstellen von f(x)e^(g(x)) bei den Nullstellen von f. Extremstellen bestimmst du über h′ = 0, Wendestellen über h″ und den Vorzeichenwechsel. Bei beschränkter Definitionsmenge prüfst du zusätzlich die Ränder.",
    example:
      "h(x) = xe^(−x) hat die Nullstelle 0. h′(x) = (1 − x)e^(−x), also liegt bei x = 1 ein Hochpunkt H(1 | 1/e), weil h′ vorher positiv und danach negativ ist.",
    rule:
      "Nutze zuerst, dass die e-Potenz nie 0 ist. Für Extreme und Wendepunkte gelten dieselben Ableitungskriterien wie bei anderen Funktionen.",
    formulas: [
      { name: "Nullstellen", html: "f(x)e^(g(x)) = 0 ⇔ f(x) = 0", quantities: "e^(g(x)) > 0" },
      { name: "Extremkandidat", html: "h′(x₀) = 0", quantities: "Vorzeichenwechsel zusätzlich prüfen" },
    ],
    quiz: {
      question: "Warum sind Nullstellen von (2x − 1)e^(x) nur Nullstellen von 2x − 1?",
      options: [
        "Weil e^x für jedes x strikt positiv ist.",
        "Weil e^x nur bei x = 0 null ist.",
        "Weil 2x − 1 immer positiv ist.",
        "Weil Produkte keine Nullstellen haben.",
      ] as [string, string, string, string],
      explanation: "Die natürliche Exponentialfunktion hat keine Nullstelle; ein Produkt ist nur dann 0, wenn der lineare Faktor 0 ist.",
    },
    exerciseFocus: 0,
  },
  {
    id: "k4-graph-eigenschaften",
    title: "Graph und wesentliche Eigenschaften",
    subtitle: "Symmetrie, Monotonie, Krümmung, Asymptote und Globalverlauf",
    explanation:
      "Bei verknüpften Exponentialfunktionen kombinierst du Vorzeichen und Grad von f und g. Die e-Potenz dominiert für große x jede lineare oder quadratische Funktion. Dadurch lassen sich Asymptoten und Grenzverhalten begründen.",
    example:
      "h(x) = x²e^(−x) ist für x > 0 positiv, hat h(0) = 0 und nähert sich für x → ∞ der 0. Für große x wird der Zerfallsfaktor e^(−x) stärker als x².",
    rule:
      "Untersuche Symmetrie rechnerisch, nutze Ableitungen für Monotonie und Krümmung und begründe den Globalverlauf mit der Dominanz der e-Funktion.",
    formulas: [
      { name: "Achsensymmetrie", html: "h(−x) = h(x)", quantities: "zur y-Achse" },
      { name: "Punktsymmetrie", html: "h(−x) = −h(x)", quantities: "zum Ursprung" },
      { name: "e-Dominanz", html: "e^(−x) · x² → 0", quantities: "für x → ∞" },
    ],
    quiz: {
      question: "Was gilt für x²e^(−x) bei x → ∞?",
      options: [
        "Der Funktionswert strebt gegen 0.",
        "Der Funktionswert strebt gegen ∞.",
        "Der Funktionswert ist konstant.",
        "Der Ausdruck hat keine Grenzwertaussage.",
      ] as [string, string, string, string],
      explanation: "Der exponentielle Zerfall wächst stärker als die quadratische Potenz und dominiert den Grenzverlauf.",
    },
    exerciseFocus: 1,
  },
  {
    id: "k5-stammfunktion-flaeche",
    title: "Stammfunktion nachweisen und Integral deuten",
    subtitle: "Flächenbilanz von f(x)e^(g(x))",
    explanation:
      "Eine vorgegebene Stammfunktion H prüfst du durch Ableiten. Beim bestimmten Integral kommen die bewährten Deutungen als Flächenbilanz oder als Inhalt einer endlichen Fläche hinzu.",
    example:
      "H(x) = (2x − 1)e^x ist eine Stammfunktion von h(x) = (2x + 1)e^x, denn H′(x) = 2e^x + (2x − 1)e^x = (2x + 1)e^x. Damit ist ∫₀¹ h(x) dx = H(1) − H(0) = e + 1.",
    rule:
      "Prüfe die Stammfunktion immer mit Produkt- und Kettenregel; berechne erst danach Flächenbilanz oder Flächeninhalt.",
    formulas: [
      { name: "Prüfung", html: "H′(x) = h(x)", quantities: "Nachweis der Stammfunktion" },
      { name: "Bestimmtes Integral", html: "∫ₐᵇ h(x) dx = H(b) − H(a)", quantities: "H Stammfunktion von h" },
    ],
    quiz: {
      question: "Womit prüfst du eine vorgeschlagene Stammfunktion von (2x + 1)e^x?",
      options: [
        "Mit Produkt- und Kettenregel durch Ableiten.",
        "Nur durch Einsetzen von x = 0.",
        "Durch die Binomialformel.",
        "Durch das Skalarprodukt.",
      ] as [string, string, string, string],
      explanation: "Die Ableitungsregeln müssen genau den Integranden reproduzieren.",
    },
    exerciseFocus: 1,
  },
  {
    id: "k6-anwendungsmodelle",
    title: "Anwendungen mit verknüpften Exponentialfunktionen",
    subtitle: "Modellierung, Interpretation und Plausibilität",
    explanation:
      "Viele Verläufe steigen zunächst und fallen danach oder umgekehrt. Der lineare oder quadratische Faktor modelliert Start- und Verlaufsmerkmale, die e-Potenz gibt Wachstum oder Abklingen wieder.",
    example:
      "Die Schadstoffrate c(t) = 12te^(−0,4t) beginnt bei 0, steigt bis zum Maximum und klingt dann ab. c′(t) = 12(1 − 0,4t)e^(−0,4t) liefert den Maximum-Kandidaten t = 2,5.",
    rule:
      "Bestimme eine sinnvolle Definitionsmenge, untersuche Extremwerte und Grenzverhalten und formuliere am Ende eine Aussage mit Einheit.",
    formulas: [
      { name: "Modell", html: "h(x) = (ax + b)e^(cx)", quantities: "f und g heißen lineare oder quadratische Teile des Modells" },
      { name: "Extrembedingung", html: "h′(x) = 0", quantities: "zusätzlich Vorzeichenwechsel und Sachbereich prüfen" },
    ],
    quiz: {
      question: "Warum darf ein Modell mit xe^(−x) nicht unbegrenzt auf die Vergangenheit übertragen werden?",
      options: [
        "Die mathematische Funktion ist nicht automatisch auf alle Sachwerte sinnvoll anwendbar.",
        "Weil e^(−x) nur bei x > 0 existiert.",
        "Weil x niemals negativ sein darf.",
        "Weil keine Ableitung existiert.",
      ] as [string, string, string, string],
      explanation: "Ein mathematischer Term allein legt noch keinen sachlich sinnvollen Gültigkeitsbereich fest.",
    },
    exerciseFocus: 0,
  },
].map((spec) => ({
  ...spec,
  tracks: track,
  lehrplan: `${label}: ${spec.title}`,
  whyItMatters:
    "Die Verknüpfung von Exponentialfunktion und Polynom tritt in Technikprozessen als Anstieg, Abklingen oder zeitlich begrenzte Belastung auf.",
  lab: {
    kind: "composite-graph" as const,
    intro:
      "Verändere den linearen Faktor und den Exponenten. Der Graph, sein Funktionswert und seine Ableitung machen Produkt- und Kettenregel sichtbar.",
  },
}));

export const STAGE_COMPOSITE_EXPONENTIAL: Stage = {
  id: STAGE_ID,
  stageNumber: 4,
  title: "Verknüpfte Exponentialfunktionen",
  subtitle: "Kurvendiskussion von f(x) · e^(g(x))",
  icon: "ƒe",
  accent: "#9a5fca",
  badgeTitle: "Produkt und Kette",
  lehrplanLabel: "M12 LB 4 (T)",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...spec.tracks] },
    ),
  ),
};
