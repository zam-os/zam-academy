import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t1-umkehrfunktionen";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 1 (T): ${topic}`;

const specs = [
  {
    id: "t1-umkehrbarkeit",
    title: "Umkehrbarkeit und Umkehrfunktion",
    subtitle: "Wann lässt sich eine Funktion eindeutig umkehren?",
    whyItMatters:
      "Viele Prozesse will man rückwärts rechnen: aus einem Messwert auf den Ausgangszustand schließen. Das geht nur, wenn die Zuordnung eindeutig umkehrbar ist.",
    explanation:
      "Eine Funktion f ist umkehrbar, wenn jeder Wert y der Wertemenge genau einmal angenommen wird. Jede streng monotone Funktion ist auf ihrer Definitionsmenge umkehrbar. Eine nicht monotone Funktion kann umkehrbar werden, wenn man die Definitionsmenge passend einschränkt, zum Beispiel x² auf [0; ∞). Die Umkehrfunktion f⁻¹ ordnet jedem y das eindeutige x mit f(x) = y zu. Ihre wesentlichen Eigenschaften erhält man durch Tauschen von Definitionsmenge und Wertemenge: f⁻¹ hat die Definitionsmenge 𝕎(f) und die Wertemenge 𝔻(f); Nullstellen, Monotonie, Extremstellen und Asymptoten übertragen sich entsprechend. Ob eine vorgegebene Funktion g die Umkehrfunktion von f ist, prüfst du mit beiden Proben: f(g(y)) = y für alle y ∈ 𝕎(f) und g(f(x)) = x für alle x ∈ 𝔻(f).",
    example:
      "Die Funktion f(x) = (x − 2)² ist auf ganz ℝ nicht umkehrbar, denn f(1) = f(3) = 1. Schränkt man sie auf 𝔻 = [2; ∞) ein, ist sie streng steigend und damit umkehrbar. Auflösen von y = (x − 2)² mit x ≥ 2 liefert x = √y + 2. Also ist g(y) = √y + 2 mit 𝔻(g) = [0; ∞) die Umkehrfunktion. Probe: f(g(y)) = (√y + 2 − 2)² = y für y ≥ 0 und g(f(x)) = √((x − 2)²) + 2 = x für x ≥ 2.",
    rule:
      "Umkehrbar heißt: Jeder Funktionswert kommt nur einmal vor. Prüfe Monotonie oder schränke die Definitionsmenge ein; die Probe mit beiden Verkettungen bestätigt die Umkehrfunktion.",
    formulas: [
      { name: "Umkehrbarkeit", html: "f(x₁) = f(x₂) ⇒ x₁ = x₂", quantities: "jeder Wert der Wertemenge hat genau ein Urbild" },
      { name: "Probe der Umkehrfunktion", html: "f(g(y)) = y und g(f(x)) = x", quantities: "für alle y ∈ 𝕎(f) und alle x ∈ 𝔻(f)" },
      { name: "Mengen tauschen", html: "𝔻(f⁻¹) = 𝕎(f), 𝕎(f⁻¹) = 𝔻(f)", quantities: "Definitions- und Wertemenge der Umkehrfunktion" },
    ],
    quiz: {
      question: "Was ist die kleinste sinnvolle Einschränkung, damit f(x) = x² umkehrbar ist?",
      options: [
        "𝔻 = [0; ∞), denn dort ist f streng steigend.",
        "𝔻 = ℝ, denn x² ist eine gerade Funktion.",
        "𝔻 = (−10; 10), denn kleine Intervalle sind immer umkehrbar.",
        "𝔻 = [0; 2], denn nur dort ist x² definiert.",
      ] as [string, string, string, string],
      explanation:
        "Auf [0; ∞) ist x² streng steigend und nimmt jeden Wert genau einmal an. Auf ganz ℝ gilt f(1) = f(−1), und auch jedes andere symmetrische Intervall um 0 ist nicht umkehrbar.",
    },
    lab: {
      kind: "inverse-graph" as const,
      intro:
        "Verändere Steigung, Achsenabschnitt und Stelle x₀. Der Graph von f und die gespiegelte Umkehrfunktion zeigen, wie sich Steigung und Werte übertragen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t2-umkehrfunktion-graph-term",
    title: "Graph und Term der Umkehrfunktion",
    subtitle: "Spiegeln an y = x und Gleichungen nach x auflösen",
    whyItMatters:
      "Aus einem Funktionsgraphen oder einem Rechenausdruck soll die Rückrichtung ablesbar werden – zeichnerisch durch Spiegeln, rechnerisch durch Umformen.",
    explanation:
      "Der Graph von f⁻¹ entsteht aus dem Graphen von f durch Spiegelung an der Geraden y = x. Aus dem Punkt P(a | b) auf dem Graphen von f wird P′(b | a) auf dem Graphen von f⁻¹. Damit werden waagrechte Asymptoten zu senkrechten und umgekehrt; Definitionslücken und Nullstellen tauschen ihre Rollen mit den entsprechenden y-Werten. Den Term der Umkehrfunktion ermittelst du, indem du die Gleichung y = f(x) für x ∈ 𝔻(f) nach x auflöst und anschließend die Variablen tauschst. Das funktioniert bei linearen Funktionen, bei quadratischen Funktionen auf einer passenden eingeschränkten Definitionsmenge, bei Exponentialfunktionen und bei gebrochenrationalen Funktionen mit Zähler- und Nennergrad höchstens 1, etwa f(x) = (ax + b)/(cx + d). Bei f(x) = a·e<sup>bx</sup> + c mit a ≠ 0 und b ≠ 0 logarithmierst du: Aus y − c = a·e<sup>bx</sup> folgt x = ln((y − c)/a)/b. Die Wertemenge von f wird dabei zur Definitionsmenge von f⁻¹.",
    example:
      "Für f(x) = (2x + 1)/(x − 3) mit 𝔻 = ℝ \\ {3} gilt: y(x − 3) = 2x + 1, also yx − 3y = 2x + 1 und x(y − 2) = 3y + 1. Für y ≠ 2 folgt x = (3y + 1)/(y − 2). Nach Tauschen der Variablen ist f⁻¹(x) = (3x + 1)/(x − 2) mit 𝔻(f⁻¹) = ℝ \\ {2}. Der Punkt (4 | 9) auf dem Graphen von f wird zu (9 | 4) auf dem Graphen von f⁻¹. Für die Exponentialfunktion f(x) = 2·e<sup>x</sup> − 1 mit 𝕎 = (−1; ∞) liefert das Auflösen x = ln((y + 1)/2), also f⁻¹(x) = ln((x + 1)/2) mit 𝔻(f⁻¹) = (−1; ∞); der Punkt (0 | 1) wird dabei zu (1 | 0).",
    rule:
      "Graph: an y = x spiegeln. Term: y = f(x) nach x auflösen, dann x und y tauschen; Definitionsmenge und Wertemenge vertauschen sich dabei.",
    formulas: [
      { name: "Spiegelung", html: "(a | b) ∈ G<sub>f</sub> ⇔ (b | a) ∈ G<sub>f⁻¹</sub>", quantities: "Spiegelung an der Geraden y = x" },
      { name: "Lineare Umkehrfunktion", html: "f(x) = ax + b ⇒ f⁻¹(x) = (x − b)/a", quantities: "a ≠ 0" },
      { name: "Gebrochenrationale Umkehrfunktion", html: "f(x) = (ax + b)/(cx + d) ⇒ f⁻¹(x) = (b − dx)/(cx − a)", quantities: "c ≠ 0 und Nenner nicht null" },
      { name: "Umkehrfunktion einer Exponentialfunktion", html: "f(x) = a·e<sup>bx</sup> + c ⇒ f⁻¹(x) = ln((x − c)/a)/b", quantities: "a ≠ 0, b ≠ 0; x − c und a haben dasselbe Vorzeichen" },
    ],
    quiz: {
      question: "Welcher Punkt liegt auf dem Graphen der Umkehrfunktion von f, wenn (3 | −2) auf dem Graphen von f liegt?",
      options: [
        "(−2 | 3), denn die Koordinaten werden bei der Spiegelung an y = x getauscht.",
        "(3 | 2), denn nur das Vorzeichen ändert sich.",
        "(−3 | 2), denn beide Koordinaten werden negiert.",
        "(2 | −3), denn die Umkehrfunktion verschiebt um 1.",
      ] as [string, string, string, string],
      explanation:
        "Die Spiegelung an y = x vertauscht x- und y-Koordinate. Aus (3 | −2) wird deshalb (−2 | 3).",
    },
    lab: {
      kind: "inverse-graph" as const,
      intro:
        "Beobachte die Gerade y = x und die gespiegelte Gerade. Lies ab, wie f⁻¹(x₀) und die Steigung von f⁻¹ mit den Werten von f zusammenhängen.",
    },
    exerciseFocus: 1,
  },
  {
    id: "t3-umkehrregel-wurzel-ln-arctan",
    title: "Umkehrregel, Wurzel-, ln- und arctan-Funktion",
    subtitle: "Ableitungen der Umkehrfunktionen",
    whyItMatters:
      "Wurzel, natürlicher Logarithmus und Arkustangens begegnen dir als Umkehrfunktionen in vielen Modellen. Ihre Ableitungen erklären ihr Wachstum und ihre Krümmung.",
    explanation:
      "Ist f umkehrbar und an der Stelle x differenzierbar mit f′(x) ≠ 0, dann ist f⁻¹ an der Stelle y = f(x) differenzierbar und es gilt die Umkehrregel (f⁻¹)′(y) = 1/f′(x). Anschaulich: Spiegeln an y = x vertauscht die Steigungen, aus der Steigung m wird 1/m. Damit erhält man die Ableitungen der drei wichtigen Umkehrfunktionen: Die Wurzelfunktion √x ist die Umkehrfunktion von x² auf [0; ∞), also (√x)′ = 1/(2√x) für x > 0. Die ln-Funktion ist die Umkehrfunktion von e<sup>x</sup>, also (ln x)′ = 1/x für x > 0. Die Tangensfunktion ist auf dem Intervall ]-π/2; π/2[ streng steigend und nimmt dort jede reelle Zahl genau einmal an. Ihre Umkehrfunktion ist der Arkustangens mit 𝔻 = ℝ und 𝕎 = ]-π/2; π/2[. Wegen tan′(x) = 1/cos²(x) = 1 + tan²(x) liefert die Umkehrregel (arctan x)′ = 1/(1 + x²) für alle x. Es gilt arctan(0) = 0 und arctan(1) = π/4; für x gegen ±∞ nähert sich der Graph den waagrechten Asymptoten y = ±π/2. Mit der Umkehrregel berechnest du auch die Steigung einer Geraden, die den Graphen der Umkehrfunktion in einem vorgegebenen Punkt berührt.",
    example:
      "Für f(x) = x² + 1 auf [0; ∞) ist f⁻¹(x) = √(x − 1) mit x ≥ 1. Die Steigung des Graphen von f⁻¹ bei x = 5 ist (f⁻¹)′(5) = 1/(2√(5 − 1)) = 1/4. Mit der Umkehrregel: Der Punkt auf dem Graphen von f hat x = 2, denn f(2) = 5. Dort ist f′(2) = 4, also (f⁻¹)′(5) = 1/f′(2) = 1/4. Ebenso ist die Ableitung von arctan x an der Stelle 1 gleich 1/(1 + 1²) = 1/2. Der Arkustangens hat 𝔻 = ℝ und 𝕎 = ]-π/2; π/2[; wegen tan(π/4) = 1 ist arctan(1) = π/4, und für x → ∞ strebt arctan(x) gegen π/2.",
    rule:
      "Umkehrregel: (f⁻¹)′(f(x)) = 1/f′(x), sofern f′(x) ≠ 0. Daraus folgen (√x)′ = 1/(2√x), (ln x)′ = 1/x und (arctan x)′ = 1/(1 + x²).",
    formulas: [
      { name: "Umkehrregel", html: "(f⁻¹)′(y) = 1 / f′(x) mit y = f(x)", quantities: "f′(x) ≠ 0" },
      { name: "Ableitung der Wurzel", html: "(√x)′ = 1/(2√x)", quantities: "x > 0" },
      { name: "Ableitung des natürlichen Logarithmus", html: "(ln x)′ = 1/x", quantities: "x > 0" },
      { name: "Ableitung des Arkustangens", html: "(arctan x)′ = 1/(1 + x²)", quantities: "x ∈ ℝ" },
      { name: "Eigenschaften des Arkustangens", html: "𝔻 = ℝ, 𝕎 = ]-π/2; π/2[", quantities: "Umkehrfunktion von tan auf ]-π/2; π/2[; arctan(0) = 0, arctan(1) = π/4" },
    ],
    quiz: {
      question: "Wie groß ist die Steigung des Graphen von f⁻¹ an der Stelle y = 4, wenn f(2) = 4 und f′(2) = 8 gilt?",
      options: [
        "1/8, denn die Umkehrregel bildet den Kehrwert der Steigung von f.",
        "8, denn die Steigung bleibt beim Umkehren gleich.",
        "−8, denn die Spiegelung ändert das Vorzeichen.",
        "1/4, denn man halbiert die Steigung.",
      ] as [string, string, string, string],
      explanation:
        "Die Umkehrregel lautet (f⁻¹)′(y) = 1/f′(x) mit y = f(x). Aus f′(2) = 8 wird daher (f⁻¹)′(4) = 1/8.",
    },
    lab: {
      kind: "inverse-graph" as const,
      intro:
        "Stelle Steigung und Lage der Geraden ein und beobachte die Steigung der Umkehrfunktion. Vergleiche die angezeigten Werte mit 1 geteilt durch die Ausgangssteigung.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T1: Stage = {
  id: STAGE_ID,
  stageNumber: 1,
  track: "T",
  title: "Umkehrfunktionen",
  subtitle: "Umkehrbarkeit, Graphen, Terme und Ableitungen",
  icon: "↩️",
  accent: "#2f7d8c",
  badgeTitle: "Rückwärts eindeutig",
  lehrplanLabel: "M13 LB 1 (T) · ca. 20 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      {
        ...spec,
        tracks: [...tracks],
        lehrplan: L(spec.title),
        formulas: spec.formulas,
        quiz: spec.quiz,
        lab: spec.lab,
      },
    ),
  ),
};
