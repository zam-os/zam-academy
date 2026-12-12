import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-3-exponential";
const common = ["T", "NT"] as const;

const specs = [
  {
    id: "e1-exponentialfunktion",
    title: "Exponentialfunktion",
    subtitle: "Basis, Exponent, Anfangswert und Veränderung",
    tracks: common,
    lehrplan: "M12 LB 3 (T) · M12 LB 3 (NT): Exponentialfunktion und Fachbegriffe",
    whyItMatters:
      "Bei Zinsen, Abbauprozessen und Wachstum multipliziert sich die Größe in gleichen Schritten mit demselben Faktor.",
    explanation:
      "In f(x) = a · bˣ ist b > 0 die Basis und x der Exponent. a = f(0) ist der Anfangswert. Für b > 1 wächst die Funktion, für 0 < b < 1 fällt sie. In den nichttechnischen Ausbildungsrichtungen ist auch die e-Funktion b = e wichtig.",
    example:
      "100 Bakterien vermehren sich pro Stunde mit dem Faktor 1,2. Nach 5 Stunden sind es 100 · 1,2⁵ = 248,83, also rund 249 Bakterien.",
    rule:
      "Bei linearem Wachstum wird addiert, bei exponentiellem Wachstum mit einem festen Faktor multipliziert.",
    formulas: [
      { name: "Exponentialfunktion", html: "f(x) = a · bˣ", quantities: "a Anfangswert, b > 0, b ≠ 1" },
      { name: "Wachstumsfaktor", html: "q = f(x + 1) : f(x)", quantities: "konstant für gleiche x-Schritte" },
    ],
    quiz: {
      question: "Welche Funktion wächst exponentiell?",
      options: [
        "f(x) = 5 · 1,2ˣ.",
        "f(x) = 5 + 1,2x.",
        "f(x) = x² + 5.",
        "f(x) = |x|.",
      ] as [string, string, string, string],
      explanation: "Die unabhängige Größe steht im Exponenten und verändert sich um einen festen Faktor 1,2.",
    },
    lab: { kind: "exponential-graph" as const, intro: "Verändere Vorfaktor, Exponentenfaktor und Verschiebung. Beobachte, wann exponentielles Wachstum oder Abnahme vorliegt." },
    exerciseFocus: 0,
  },
  {
    id: "e2-eigenschaften-graph",
    title: "Eigenschaften des Exponentialgraphen",
    subtitle: "Monotonie, Wertemenge, Achsenschnittpunkte und Asymptote",
    tracks: common,
    lehrplan: "M12 LB 3 (T) · M12 LB 3 (NT): Eigenschaften von Exponentialgraphen",
    whyItMatters:
      "Graphische Eigenschaften liefern schnelle Plausibilitätsprüfungen für Modelle und Warnungen vor unmöglichen Vorhersagen.",
    explanation:
      "Für f(x) = a · bˣ + y₀ mit a ≠ 0 liegt der Graph stets auf einer Seite der Asymptote y = y₀, erreicht sie aber nicht. Vorzeichen und monotones Verhalten folgen aus a, b und der Richtung des Exponenten. Die Wertemenge ist (y₀; ∞) oder (−∞; y₀).",
    example:
      "f(x) = 3 · 2ˣ − 4 hat den y-Achsenabschnitt −1, die Asymptote y = −4 und ist streng steigend. Die Nullstelle folgt aus 3 · 2ˣ = 4: x = ln(4/3) : ln(2) ≈ 0,42.",
    rule:
      "Bestimme zuerst a, b und die Asymptote y₀; daraus folgen Monotonie und Wertemenge.",
    formulas: [
      { name: "Asymptote", html: "y = y₀", quantities: "für f(x) = a · bˣ + y₀" },
      { name: "Wertemenge", html: "𝕎 = (y₀; ∞) oder (−∞; y₀)", quantities: "je nach Vorzeichen von a" },
    ],
    quiz: {
      question: "Welche horizontale Asymptote hat f(x) = 5 · 0,8ˣ − 3?",
      options: [
        "y = −3.",
        "y = 5.",
        "x = −3.",
        "y = 0,8.",
      ] as [string, string, string, string],
      explanation: "Die exponentielle Potenz nähert sich 0; der konstante Verschiebungswert bleibt y = −3.",
    },
    lab: { kind: "exponential-graph" as const, intro: "Verschiebe die Funktion und ändere das Vorzeichen des Exponentenfaktors. Lies Funktionswert und Asymptote direkt ab." },
    exerciseFocus: 1,
  },
  {
    id: "e3-parameter-exponential",
    title: "Parameter der Exponentialfunktion",
    subtitle: "a, b, c, d und y₀ gezielt deuten",
    tracks: common,
    lehrplan: "M12 LB 3 (T) · M12 LB 3 (NT): Einfluss der Parameter",
    whyItMatters:
      "Ein Parameter hat eine konkrete geometrische und sachliche Bedeutung; das vermeidet blindes Probieren mit Funktionen.",
    explanation:
      "Bei a · e^(c(x − d)) + y₀ verschiebt a in der Amplitude, c steuert Wachstum oder Abnahme, d verschiebt waagerecht und y₀ senkrecht. Das Vorzeichen von a spiegelt den Graphen an der Asymptote.",
    example:
      "In f(x) = 2e^(0,3(x − 4)) + 1 liegt die Asymptote bei 1 und f(4) = 3. Ersetzt du 0,3 durch 0,6, wächst f nach rechts doppelt so schnell.",
    rule:
      "Ändere einen Parameter nach dem anderen und beschreibe die Wirkung am Referenzpunkt und an der Asymptote.",
    formulas: [
      { name: "Allgemeine Form", html: "f(x) = a · e^(c(x − d)) + y₀", quantities: "Parameter steuern Stärke, Richtung und Lage" },
      { name: "Referenzpunkt", html: "f(d) = a + y₀", quantities: "e⁰ = 1" },
    ],
    quiz: {
      question: "Welche Aussage beschreibt y₀ in f(x) = a · e^(cx) + y₀?",
      options: [
        "y₀ ist die senkrechte Verschiebung und bestimmt die Asymptote y = y₀.",
        "y₀ ist die Wachstumsbasis.",
        "y₀ ist immer die Nullstelle.",
        "y₀ hat keinen Einfluss auf den Graphen.",
      ] as [string, string, string, string],
      explanation: "Der exponentielle Summand nähert sich für eine Richtung der 0; der konstante Summand bleibt als Asymptote.",
    },
    lab: { kind: "exponential-graph" as const, intro: "Ein einzelner Regler verändert Anfangsfaktor, Exponentenrichtung oder senkrechte Verschiebung. Prüfe jede Wirkung getrennt." },
    exerciseFocus: 2,
  },
  {
    id: "e4-darstellungsformen",
    title: "Darstellungsformen ineinander überführen",
    subtitle: "Potenzen umformen und b = e^(ln b) nutzen",
    tracks: common,
    lehrplan: "M12 LB 3 (T) · M12 LB 3 (NT): Darstellung exponentieller Terme",
    whyItMatters:
      "Eine passende Termform vereinfacht Ableiten, Integrieren oder den Vergleich von Wachstumsfaktoren.",
    explanation:
      "Aus Potenzgesetzen folgt a₁ · b^(cx − d) = a₁ · b⁻ᵈ · (bᶜ)ˣ. Damit erhältst du a₂ · b₂ˣ. Mit b = e^(ln b) wird bˣ zu e^(x ln b); die natürlichen Exponentialterme besitzen dieselben Werte.",
    example:
      "4 · 2^(3x − 2) = 4 · 2⁻² · (2³)ˣ = 1 · 8ˣ. Außerdem gilt 8ˣ = e^(x ln 8).",
    rule:
      "Trenne exponentielle Terme mit Potenzgesetzen und fasse die Zahl vor dem x als neue Basis oder als ln-Faktor zusammen.",
    formulas: [
      { name: "Basiswechsel", html: "bˣ = e^(x · ln b)", quantities: "b > 0" },
      { name: "Potenzen", html: "b^(cx − d) = b⁻ᵈ · (bᶜ)ˣ", quantities: "b > 0" },
    ],
    quiz: {
      question: "Welche Form ist zu 4 · 2^(3x − 2) äquivalent?",
      options: [
        "8ˣ.",
        "8x.",
        "2ˣ + 1.",
        "4 · 6ˣ.",
      ] as [string, string, string, string],
      explanation: "4 · 2^(3x − 2) = 4/4 · (2³)ˣ = 8ˣ.",
    },
    lab: { kind: "exponential-graph" as const, intro: "Vergleiche Parameterdarstellung und e-Form numerisch. Gleiche Funktionswerte zeigen, dass die Terme äquivalent sind." },
    exerciseFocus: 0,
  },
  {
    id: "e5-graph-auslesen",
    title: "Graph und Asymptote rückwärts deuten",
    subtitle: "Vorzeichen und mögliche Parameter aus dem Bild",
    tracks: common,
    lehrplan: "M12 LB 3 (T) · M12 LB 3 (NT): Parameter aus Graph und Asymptote",
    whyItMatters:
      "Messkurven liefern oft zunächst nur das Bild eines Modells. Daraus musst du mögliche Vorzeichen, Achsenlage und Parameterbereiche gewinnen.",
    explanation:
      "Die Höhe der Asymptote liefert y₀. Liegt der Graph darüber, ist a positiv; liegt er darunter, negativ. Wächst die Funktion betragsmäßig nach rechts, ist c positiv, andernfalls negativ bei einer Exponentialfunktion in x-Richtung.",
    example:
      "Ein Graph nähert sich von unten y = 2 und steigt, wenn x größer wird. Damit gilt y₀ = 2, a < 0 und für e^(cx) gilt c < 0.",
    rule:
      "Erst die Asymptote, dann die Seite des Graphen, dann die Richtung der Änderung bestimmen.",
    formulas: [
      { name: "Seite der Asymptote", html: "f − y₀ = a · e^(cx)", quantities: "Vorzeichen von a entscheidet über oben oder unten" },
      { name: "Richtung", html: "sign(c)", quantities: "positiv: Stärke wächst nach rechts; negativ: Stärke fällt" },
    ],
    quiz: {
      question: "Der Graph liegt unter y = 2 und nähert sich ihr für x → ∞. Was passt?",
      options: [
        "a < 0 und c < 0, y₀ = 2.",
        "a > 0 und c > 0, y₀ = −2.",
        "a = 0 und y₀ = −2.",
        "y₀ = 0 und c = 0.",
      ] as [string, string, string, string],
      explanation: "Unter der Asymptote bedeutet negatives a; Annäherung für x → ∞ verlangt c < 0.",
    },
    lab: { kind: "exponential-graph" as const, intro: "Erzeuge Graphen oberhalb und unterhalb der Asymptote. Formuliere aus Bild und Readouts, welche Vorzeichen zwingend sind." },
    exerciseFocus: 1,
  },
  {
    id: "e6-exponentielle-modelle",
    title: "Exponentielle Modelle",
    subtitle: "Wachstum, Abnahme, beschränkte Bereiche und Plausibilität",
    tracks: common,
    lehrplan: "M12 LB 3 (T) · M12 LB 3 (NT): Modellierung exponentieller Zusammenhänge",
    whyItMatters:
      "Zins, Zerfall und Wachstum werden oft als exponentielle Modelle beschrieben. Das Modell muss aber zeitlich und sachlich begrenzt geprüft werden.",
    explanation:
      "Modelliere N(t) = a · bᵗ + y₀. b > 1 bedeutet Zunahme, 0 < b < 1 Abnahme. Eine positive oder negative additive Grenze liefert beschränktes Wachstum; ohne konstante Verschiebung ist es unbeschränkt in eine Richtung.",
    example:
      "Ein Stoff zerfällt pro Stunde um 8 Prozent: N(t) = 60 · 0,92ᵗ. Nach 10 Stunden sind N(10) = 60 · 0,92¹⁰ ≈ 26,06 Einheiten übrig.",
    rule:
      "Aus p Prozent Zunahme wird b = 1 + p/100, aus p Prozent Abnahme b = 1 − p/100.",
    formulas: [
      { name: "Zunahme", html: "N(t) = N₀ · (1 + p : 100)ᵗ", quantities: "p in Prozent je Zeitintervall" },
      { name: "Abnahme", html: "N(t) = N₀ · (1 − p : 100)ᵗ", quantities: "0 < p < 100" },
    ],
    quiz: {
      question: "Wie lautet der Faktor bei 8 Prozent Abnahme pro Zeitschritt?",
      options: [
        "0,92.",
        "1,08.",
        "−0,08.",
        "8.",
      ] as [string, string, string, string],
      explanation: "1 − 8/100 = 0,92; der Bestand wird in jedem Schritt mit 0,92 multipliziert.",
    },
    lab: { kind: "exponential-graph" as const, intro: "Baue Wachstum und Abnahme als e-Funktion nach. Prüfe Funktionswerte, Änderungsrate und die sachliche Gültigkeit des Ausschnitts." },
    exerciseFocus: 2,
  },
  {
    id: "e7-logarithmus-gleichung",
    title: "Exponentialgleichungen mit Logarithmen",
    subtitle: "Zeit oder Stelle aus einem Zielwert bestimmen",
    tracks: common,
    lehrplan: "M12 LB 3 (T) · M12 LB 3 (NT): Logarithmen und Exponentialgleichungen",
    whyItMatters:
      "Eine Vorhersage fragt oft nicht nach dem Wert zu einer Zeit, sondern nach der Zeit zu einem vorgegebenen Wert.",
    explanation:
      "Nach dem Vereinfachen löst du eine Gleichung bˣ = q durch x = log_b(q) = ln(q) : ln(b). Ist die unbekannte Zahl in mehreren Exponentialausdrücken, helfen Logarithmusgesetze, gleicher Basisvergleich oder Substitution.",
    example:
      "Aus 80 · 0,85ᵗ = 20 folgt 0,85ᵗ = 0,25 und t = ln(0,25) : ln(0,85) ≈ 8,53. Das Viertel des Ausgangswerts wird nach gut 8,5 Zeitschritten erreicht.",
    rule:
      "Zuerst isolieren, dann logarithmieren. q muss positiv sein, und ln(b) darf nicht 0 sein.",
    formulas: [
      { name: "Logarithmusdefinition", html: "bˣ = q ⇔ x = ln(q) : ln(b)", quantities: "b > 0, b ≠ 1, q > 0" },
      { name: "Produktgesetz", html: "ln(u · v) = ln u + ln v", quantities: "u > 0, v > 0" },
      { name: "Quotientengesetz", html: "ln(u/v) = ln u − ln v", quantities: "u > 0, v > 0" },
      { name: "Potenzgesetz", html: "ln(u<sup>r</sup>) = r · ln u", quantities: "u > 0, r ∈ ℝ" },
    ],
    quiz: {
      question: "Wie löst du 2ˣ = 10?",
      options: [
        "x = ln(10) : ln(2).",
        "x = 10 : 2.",
        "x = ln(2) : 10.",
        "x = 2 · 10.",
      ] as [string, string, string, string],
      explanation: "Logarithmieren bringt x vor die Logarithmen: x ln(2) = ln(10).",
    },
    lab: { kind: "exponential-graph" as const, intro: "Wähle den gewünschten Funktionswert über die Parameter und prüfe die zugehörige Stelle durch Logarithmieren nach." },
    exerciseFocus: 1,
  },
  {
    id: "e8-ableitung-integral",
    title: "Ableitung und Integral natürlicher Exponentialfunktionen",
    subtitle: "Kettenregel, Stammfunktion und Flächenbilanz",
    tracks: ["NT"] as const,
    lehrplan: "M12 LB 3 (NT): Ableitung und Integral natürlicher Exponentialfunktionen",
    whyItMatters:
      "Die nichttechnischen Ausbildungsrichtungen benötigen momentane Änderungsraten und Gesamtänderungen auch für e-basierte Modelle.",
    explanation:
      "Die Ableitung von eˣ ist eˣ. Für e^(cx) liefert die Kettenregel c · e^(cx). Umgekehrt ist e^(cx) : c eine Stammfunktion. Ein konstantes y₀ liefert beim Integrieren y₀x.",
    example:
      "Für f(x) = 4e^(0,5x) + 2 gilt f′(x) = 2e^(0,5x). Eine Stammfunktion ist F(x) = 8e^(0,5x) + 2x.",
    rule:
      "Leitest du e^(cx), kommt der Faktor c hinzu; integrierst du, teilst du durch c.",
    formulas: [
      { name: "Ableitung", html: "(e^(cx))′ = c · e^(cx)", quantities: "c konstant" },
      { name: "Stammfunktion", html: "∫e^(cx) dx = e^(cx) : c + C", quantities: "c ≠ 0" },
    ],
    quiz: {
      question: "Was ist die Ableitung von 5e^(−2x)?",
      options: [
        "−10e^(−2x).",
        "5e^(−2x).",
        "−2,5e^(−2x).",
        "−10e^(−x).",
      ] as [string, string, string, string],
      explanation: "Faktor 5 bleibt, die innere Ableitung −2 kommt als Faktor hinzu.",
    },
    lab: { kind: "exponential-graph" as const, intro: "Vergleiche Funktionswert, momentane Änderungsrate und Exponentenfaktor. Berechne bei Bedarf auch den Wert eines bestimmten Integrals." },
    exerciseFocus: 2,
  },
];

export const STAGE_EXPONENTIAL: Stage = {
  id: STAGE_ID,
  stageNumber: 3,
  title: "Exponentialfunktion und Logarithmus",
  subtitle: "Eigenschaften, Modelle, Gleichungen und natürliche Exponentialfunktion",
  icon: "e",
  accent: "#ca8a22",
  badgeTitle: "Exponentiell denken",
  lehrplanLabel: "M12 LB 3 (T und NT)",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...spec.tracks] },
    ),
  ),
};
