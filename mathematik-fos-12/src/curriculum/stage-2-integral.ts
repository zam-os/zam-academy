import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-2-integrale";
const LEHRPLAN = "M12 LB 2 (T) · M12 LB 2 (NT)";

const specs = [
  {
    id: "i1-stammfunktion-nachweis",
    title: "Stammfunktion durch Ableiten nachweisen",
    subtitle: "Eine Funktion zurück zur Ausgangsfunktion ableiten",
    whyItMatters:
      "Beim Integrieren ist die Ableitungsprobe die schnellste Kontrolle. Du erkennst so Rechen- und Vorzeichenfehler sicher.",
    explanation:
      "F heißt Stammfunktion von f auf einem Intervall, wenn F′(x) = f(x) gilt. Ein vorgegebener Ausdruck wird daher geprüft, indem du ihn ableitest und den Ableitungsterm mit f vergleichst.",
    example:
      "F(x) = ⅓x³ − 2x² + 5 ist eine Stammfunktion von f(x) = x² − 4x, denn F′(x) = x² − 4x. Die Konstante 5 verschwindet beim Ableiten.",
    rule:
      "Stammfunktionen werden immer durch die Ableitung geprüft: F′ = f.",
    formulas: [
      { name: "Stammfunktion", html: "F′(x) = f(x)", quantities: "für alle x im betrachteten Intervall" },
      { name: "Integrationskonstante", html: "(F + C)′ = f", quantities: "C ∈ ℝ verschwindet beim Ableiten" },
    ],
    quiz: {
      question: "Wie prüfst du, ob F eine Stammfunktion von f ist?",
      options: [
        "Du leitest F ab und vergleichst F′ mit f.",
        "Du leitest f zweimal ab.",
        "Du addierst f und F.",
        "Du setzt nur x = 0 ein.",
      ] as [string, string, string, string],
      explanation: "Die definierende Bedingung einer Stammfunktion lautet F′ = f.",
    },
    lab: { kind: "integral-plot" as const, intro: "Verändere eine quadratische Funktion und berechne den zugehörigen Flächeninhalt; die Ableitungsprobe hält den Zusammenhang zur Stammfunktion fest." },
    exerciseFocus: 0,
  },
  {
    id: "i2-stammfunktionen-regeln",
    title: "Alle Stammfunktionen bestimmen",
    subtitle: "Konstanten-, Potenz-, Faktor- und Summenregel",
    whyItMatters:
      "Integrationsregeln ersetzen nicht die Ableitungsprobe, sondern geben dir systematisch alle möglichen Stammfunktionen.",
    explanation:
      "Für Potenzen gilt: xⁿ hat die Stammfunktion xⁿ⁺¹ : (n + 1), sofern n ≠ −1. Konstante Faktoren bleiben erhalten, Summen werden gliedweise integriert. Die beliebige Integrationskonstante C ergänzt jede gefundene Stammfunktion.",
    example:
      "Für f(x) = 6x² − 4x + 3 ist eine Stammfunktion F(x) = 2x³ − 2x² + 3x. Jede Stammfunktion lautet 2x³ − 2x² + 3x + C.",
    rule:
      "Potenz: Exponent plus 1, dann durch den neuen Exponenten teilen. Summen gliedweise integrieren und am Ende + C ergänzen.",
    formulas: [
      { name: "Potenzregel", html: "∫ xⁿ dx = xⁿ⁺¹ : (n + 1) + C", quantities: "n ≠ −1" },
      { name: "Linearität", html: "∫(a f + b g) = a∫f + b∫g", quantities: "a, b konstant" },
    ],
    quiz: {
      question: "Was ist eine Stammfunktion von 6x² − 4x + 3?",
      options: [
        "2x³ − 2x² + 3x + C.",
        "12x − 4 + C.",
        "6x³ − 4x² + 3x + C.",
        "2x² − 2x + 3 + C.",
      ] as [string, string, string, string],
      explanation: "Ableiten von 2x³ − 2x² + 3x ergibt 6x² − 4x + 3.",
    },
    lab: { kind: "integral-plot" as const, intro: "Baue eine quadratische Funktion aus drei Summanden und prüfe ihren Integralausdruck auf dem gewählten Intervall." },
    exerciseFocus: 1,
  },
  {
    id: "i3-unbestimmtes-integral",
    title: "Unbestimmtes Integral und Fachbegriffe",
    subtitle: "Integrand, Differenzial und Integrationskonstante",
    whyItMatters:
      "Klare Begriffe verhindern, dass du eine Funktion mit einem Flächenwert oder einer Integrationsgrenze verwechselst.",
    explanation:
      "Das unbestimmte Integral ∫ f(x) dx steht für die Menge aller Stammfunktionen von f. f heißt Integrand, dx Differenzial, C Integrationskonstante. Eine integralfreie Darstellung ist der Term F(x) + C.",
    example:
      "∫(3x² − 2) dx = x³ − 2x + C. Integrand ist 3x² − 2, das Differenzial dx nennt x als Integrationsvariable, und C beschreibt die ganze Schar paralleler Stammfunktionen.",
    rule:
      "Ein unbestimmtes Integral ist eine Funktionenschar, kein einzelner Zahlenwert.",
    formulas: [
      { name: "Unbestimmtes Integral", html: "∫ f(x) dx = F(x) + C", quantities: "F′ = f und C ∈ ℝ" },
      { name: "Integrand", html: "∫ f(x) dx", quantities: "f(x) ist der Integrand" },
    ],
    quiz: {
      question: "Welche Bedeutung hat C in ∫ f(x) dx = F(x) + C?",
      options: [
        "C steht für beliebige reelle additive Konstanten, die beim Ableiten verschwinden.",
        "C ist immer die untere Integrationsgrenze.",
        "C ist der Flächeninhalt.",
        "C hängt vom x-Wert ab.",
      ] as [string, string, string, string],
      explanation: "Jede additive Konstante liefert eine weitere Stammfunktion derselben Ableitung.",
    },
    lab: { kind: "integral-plot" as const, intro: "Der Integrand bestimmt die Flächenbilanz, der fehlende Zahlenwert C spielt in Differenzen dagegen keine Rolle." },
    exerciseFocus: 2,
  },
  {
    id: "i4-bestimmtes-integral",
    title: "Bestimmtes Integral und Hauptsatz",
    subtitle: "F(b) − F(a), Integrationsgrenzen und Eigenschaften",
    whyItMatters:
      "Der Hauptsatz verwandelt eine Flächen- oder Summationsfrage in die Auswertung einer Stammfunktion.",
    explanation:
      "Für eine Stammfunktion F von f ist ∫ₐᵇ f(x) dx = F(b) − F(a). Das Integral ist linear, additiv bezüglich der Grenzen und wechselt bei Vertauschung der Grenzen sein Vorzeichen.",
    example:
      "Für f(x) = 2x + 1 ist F(x) = x² + x. Auf [1; 3] gilt ∫₁³(2x + 1) dx = F(3) − F(1) = 12 − 2 = 10.",
    rule:
      "Bestimmtes Integral: obere Grenze in F einsetzen, untere Grenze einsetzen, dann subtrahieren.",
    formulas: [
      { name: "Hauptsatz", html: "∫ₐᵇ f(x) dx = F(b) − F(a)", quantities: "F′ = f" },
      { name: "Grenzen vertauschen", html: "∫ᵇₐ f(x) dx = −∫ₐᵇ f(x) dx", quantities: "Vorzeichen wechselt" },
    ],
    quiz: {
      question: "Was ist ∫ᵇᵃ f(x) dx?",
      options: [
        "Das Negative von ∫ₐᵇ f(x) dx.",
        "Gleich ∫ₐᵇ f(x) dx.",
        "Immer 0.",
        "Die Stammfunktion F(x).",
      ] as [string, string, string, string],
      explanation: "Beim Vertauschen der Integrationsgrenzen kehrt sich das Vorzeichen um.",
    },
    lab: { kind: "integral-plot" as const, intro: "Stelle Grenzen und Integrand ein. Das Labor berechnet F(b) − F(a) und zeigt unmittelbar, wie die Grenzen die Bilanz ändern." },
    exerciseFocus: 1,
  },
  {
    id: "i5-flaechenbilanz",
    title: "Flächenbilanz und Flächeninhalt",
    subtitle: "Anteile oberhalb und unterhalb der x-Achse",
    whyItMatters:
      "Ein Integral addiert orientierte Flächen. Ein Flächeninhalt braucht dagegen getrennte Vorzeichenbereiche.",
    explanation:
      "Liegt der Graph oberhalb der x-Achse, zählt die Fläche positiv; unterhalb zählt das Integral sie negativ. Für einen geometrischen Flächeninhalt teilst du an Nullstellen und verwendest den Betrag der Teilintegrale.",
    example:
      "Für f(x) = x auf [−2; 2] ist die Flächenbilanz ∫₋₂² x dx = 0. Der Flächeninhalt beträgt dagegen ½ · 2 · 2 + ½ · 2 · 2 = 4.",
    rule:
      "Bilanz erlaubt Vorzeichen; Flächeninhalt nicht. Teile am Nullstellenwechsel und addiere die Beträge.",
    formulas: [
      { name: "Flächenbilanz", html: "∫ₐᵇ f(x) dx", quantities: "oberhalb positiv, unterhalb negativ" },
      { name: "Flächeninhalt", html: "Σ |∫ₐᵦ f(x) dx|", quantities: "Teilintervalle an den Nullstellen" },
    ],
    quiz: {
      question: "Wann können Flächenbilanz 0 und Flächeninhalt positiv sein?",
      options: [
        "Wenn sich gleich große Flächen oberhalb und unterhalb der x-Achse ausgleichen.",
        "Nur wenn f überall 0 ist.",
        "Wenn keine Integrationsgrenzen existieren.",
        "Wenn die Funktion keine Stammfunktion hat.",
      ] as [string, string, string, string],
      explanation: "Vorzeichen der Teilintegrale können sich aufheben, obwohl die geometrische Fläche besteht.",
    },
    lab: { kind: "integral-plot" as const, intro: "Stelle positive und negative Flächenbilanzen her. Vergleiche das Vorzeichen des Integrals mit der Form des Graphen." },
    exerciseFocus: 2,
  },
  {
    id: "i6-mittelwert",
    title: "Mittelwert einer Größe",
    subtitle: "Integral durch Intervalllänge",
    whyItMatters:
      "Bei wechselnden Temperaturen, Leistungen oder Konzentrationen ist nicht ein einzelner Messwert, sondern der mittlere Wert gefragt.",
    explanation:
      "Der mittlere Funktionswert auf [a; b] ist das Integral auf diesem Intervall geteilt durch seine Länge. Das entstehende Rechteck hat denselben Flächeninhalt wie die Fläche unter dem Graphen.",
    example:
      "Für f(x) = x² auf [0; 3] ist das Integral [x³/3]₀³ = 9. Die Intervalllänge ist 3, der Mittelwert also 9 : 3 = 3.",
    rule:
      "Mittelwert = 1/(b − a) · ∫ₐᵇ f(x) dx.",
    formulas: [
      { name: "Mittelwert", html: "f̄ = (1 : (b − a)) · ∫ₐᵇ f(x) dx", quantities: "a < b" },
      { name: "Rechteckfläche", html: "f̄ · (b − a) = ∫ₐᵇ f(x) dx", quantities: "gleich große Flächen" },
    ],
    quiz: {
      question: "Durch welche Größe teilst du das Integral, um den Mittelwert zu erhalten?",
      options: [
        "Durch b − a, die Intervalllänge.",
        "Durch a + b.",
        "Durch f(b) − f(a).",
        "Durch die Anzahl der Nullstellen.",
      ] as [string, string, string, string],
      explanation: "Der Mittelwert ist die Integralfläche bezogen auf die Breite des Intervalls.",
    },
    lab: { kind: "integral-plot" as const, intro: "Vergleiche Integral und Intervalllänge. Der Readout des Mittelwerts zeigt die Höhe eines flächengleichen Rechtecks." },
    exerciseFocus: 2,
  },
  {
    id: "i7-gesamt-aenderung-graph-stamm",
    title: "Gesamtänderung und Graph einer Stammfunktion",
    subtitle: "Momentanrate integrieren und aus f den Verlauf von F skizzieren",
    whyItMatters:
      "Wenn eine Funktion eine Rate beschreibt, liefert ihr Integral die insgesamt veränderte Menge. Aus dem Graphen der Rate liest du direkt den Verlauf der Stammfunktion.",
    explanation:
      "Ist v eine momentane Rate, so ist ∫ₐᵇ v(t) dt die Gesamtänderung. Wo f = F′ positiv ist, steigt F; wo f negativ ist, fällt F. Nullstellen von f mit Vorzeichenwechsel werden zu Extremstellen von F.",
    example:
      "Eine Rate f(t) = 6 − 2t beschreibt für 0 ≤ t ≤ 3 einen noch positiven, aber sinkenden Zuwachs. Die Gesamtänderung ist [6t − t²]₀³ = 9. Die zugehörige Bestandsgröße steigt auf dem ganzen Intervall und erreicht bei t = 3 eine waagerechte Tangente.",
    rule:
      "Rate integrieren heißt Gesamtänderung berechnen. Das Vorzeichen des Raten-Graphen bestimmt das Monotonieverhalten jeder Stammfunktion.",
    formulas: [
      { name: "Gesamtänderung", html: "F(b) − F(a) = ∫ₐᵇ f(x) dx", quantities: "f = F′ ist die Änderungsrate" },
      { name: "Monotonie von F", html: "F′ = f &gt; 0 ⇔ F steigt", quantities: "mit umgekehrter Aussage für f < 0" },
    ],
    quiz: {
      question: "Wie erkennst du am Graphen einer Rate f die Extremstellen einer Stammfunktion F?",
      options: [
        "An Nullstellen von f, bei denen das Vorzeichen wechselt.",
        "An Nullstellen von F′′ ohne weitere Bedingung.",
        "An allen Schnittpunkten mit der y-Achse.",
        "Nur an den Intervallenden.",
      ] as [string, string, string, string],
      explanation: "F′ = f. Wechselt f von + nach −, hat F einen Hochpunkt; bei − nach + einen Tiefpunkt.",
    },
    lab: { kind: "integral-plot" as const, intro: "Behandle die dargestellte Funktion als Rate. Integral und Flächenbilanz zeigen die gesamte Änderung, der Vorzeichenverlauf den Verlauf einer Stammfunktion." },
    exerciseFocus: 0,
  },
].map((spec) => ({
  ...spec,
  tracks: ["T", "NT"] as const,
  lehrplan: `${LEHRPLAN}: ${spec.title}`,
  lab: spec.lab,
}));

export const STAGE_INTEGRAL: Stage = {
  id: STAGE_ID,
  stageNumber: 2,
  title: "Integralrechnung",
  subtitle: "Stammfunktionen, Flächen, Mittelwerte und Gesamtänderung",
  icon: "∫",
  accent: "#3f8f86",
  badgeTitle: "Integral sicher",
  lehrplanLabel: "M12 LB 2 (T und NT)",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...spec.tracks] },
    ),
  ),
};
