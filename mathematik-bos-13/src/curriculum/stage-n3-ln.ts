import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-n3-ln";
const tracks = ["NT"] as const;
const L = (topic: string) => `M13 LB 3 (NT): ${topic}`;

const specs = [
  {
    id: "n5-ln-umkehr-rechengesetze",
    title: "Der natürliche Logarithmus",
    subtitle: "Umkehrfunktion der e-Funktion und Rechengesetze",
    whyItMatters:
      "Exponentielles Wachstum wird rückwärts erst mit dem Logarithmus berechenbar: Wie lange dauert es, bis ein Bestand einen Zielwert erreicht?",
    explanation:
      "Die natürliche Exponentialfunktion x ↦ e<sup>x</sup> ist auf ℝ streng steigend und hat die Wertemenge (0; ∞). Ihre Umkehrfunktion ist der natürliche Logarithmus ln; er ist nur für positive Zahlen definiert und hat die Wertemenge ℝ. Es gelten die Identitäten ln(e<sup>x</sup>) = x für alle x ∈ ℝ und e<sup>ln x</sup> = x für x > 0. Der Graph von ln entsteht durch Spiegelung von e<sup>x</sup> an y = x; er verläuft durch den Punkt (1 | 0), hat die y-Achse als senkrechte Asymptote und wächst für große x unbeschränkt, aber immer langsamer. Mit den Rechengesetzen für Logarithmen lassen sich Terme vereinfachen und Gleichungen lösen: ln(a·b) = ln a + ln b, ln(a/b) = ln a − ln b und ln(a<sup>r</sup>) = r·ln a für a, b > 0. Insbesondere gilt ln 1 = 0, ln e = 1. Um eine exponentiell wachsende Größe N(t) = N₀·e<sup>kt</sup> oder N(t) = N₀·b<sup>t</sup> auf einen Zielwert zu bringen, logarithmiert man: Aus N₀·b<sup>t</sup> = Z folgt t = ln(Z/N₀) / ln b, sofern Z/N₀ > 0. Für die Basis b gilt ln b = ln(b), also b<sup>t</sup> = e<sup>t·ln b</sup>. Der Logarithmus zur Basis a lässt sich mit dem natürlichen Logarithmus darstellen: log<sub>a</sub>(x) = ln(x)/ln(a) für a > 0, a ≠ 1 und x > 0. Damit ist die Umkehrfunktion von x ↦ a<sup>x</sup> gerade log<sub>a</sub>, und es gilt a<sup>x</sup> = e<sup>x·ln a</sup>.",
    example:
      "Eine Bakterienkultur wächst nach N(t) = 500·e<sup>0,08t</sup> mit t in Stunden. Wann sind es 2000 Bakterien? Aus 500·e<sup>0,08t</sup> = 2000 folgt e<sup>0,08t</sup> = 4 und nach Logarithmieren 0,08t = ln 4, also t = ln 4 / 0,08 ≈ 17,33 Stunden. Ein Kapital wächst mit dem Faktor 1,05 pro Jahr. Aus 1,05<sup>t</sup> = 2 folgt t = ln 2 / ln 1,05 ≈ 14,2 Jahre bis zur Verdopplung. Mit den Rechengesetzen gilt etwa ln(8) = ln(2³) = 3·ln 2 und ln(0,5) = ln(1/2) = −ln 2 ≈ −0,693. Der Logarithmus zur Basis 10 lässt sich mit ln schreiben: log<sub>10</sub>(1000) = ln(1000)/ln(10) = 3, und log<sub>2</sub>(8) = ln 8/ln 2 = 3.",
    rule:
      "ln ist die Umkehrfunktion von e^x: ln(e^x) = x und e^(ln x) = x für x > 0. Rechengesetze: Produkt wird Summe, Quotient wird Differenz, Potenz wird Faktor. Gleichungen löst man durch Logarithmieren. Logarithmen zur Basis a rechnet man mit log<sub>a</sub>(x) = ln(x)/ln(a) auf ln um.",
    formulas: [
      { name: "Umkehrung", html: "ln(e<sup>x</sup>) = x, e<sup>ln x</sup> = x", quantities: "für alle x ∈ ℝ bzw. x > 0" },
      { name: "Produktregel", html: "ln(a·b) = ln a + ln b", quantities: "a, b > 0" },
      { name: "Quotientenregel", html: "ln(a/b) = ln a − ln b", quantities: "a, b > 0" },
      { name: "Potenzregel", html: "ln(a<sup>r</sup>) = r·ln a", quantities: "a > 0, r ∈ ℝ" },
      { name: "Zielwert berechnen", html: "N₀·b<sup>t</sup> = Z ⇒ t = ln(Z/N₀)/ln b", quantities: "für Z/N₀ > 0 und b > 0, b ≠ 1" },
      { name: "Logarithmus zur Basis a", html: "log<sub>a</sub>(x) = ln(x)/ln(a)", quantities: "a > 0, a ≠ 1, x > 0" },
    ],
    quiz: {
      question: "Welchen Wert hat ln(1/e)?",
      options: [
        "−1, denn ln(1/e) = ln(1) − ln(e) = 0 − 1 = −1.",
        "1, denn e hoch 1 ist ungefähr 2,718.",
        "0, denn der Logarithmus von 1 ist immer 0.",
        "e, denn ln und e heben sich auf.",
      ] as [string, string, string, string],
      explanation:
        "Mit der Quotientenregel und ln 1 = 0, ln e = 1 folgt ln(1/e) = ln 1 − ln e = −1. Außerdem ist e^(−1) = 1/e.",
    },
    lab: {
      kind: "ln-graph" as const,
      intro:
        "Verändere a, b, d und x₀. Die Kurve zeigt a·ln(b·x) + d; beobachte die senkrechte Asymptote x = 0, die Nullstelle und wie der Faktor a die Steigung verändert.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n6-ln-eigenschaften-parameter",
    title: "Eigenschaften und Parameter der ln-Funktion",
    subtitle: "f(x) = a·ln(b·x − c) + d untersuchen",
    whyItMatters:
      "In Wachstums- und Dämpfungsmodellen treten verschobene und gestreckte Logarithmusfunktionen auf. Ihre Parameter bestimmen Definitionsbereich, Nullstellen und Verlauf.",
    explanation:
      "Betrachtet wird die Funktion f(x) = a·ln(b·x − c) + d mit b > 0, a ≠ 0. Der Logarithmus ist nur für positive Argumente definiert, daher gilt b·x − c > 0, also x > c/b. Die größtmögliche Definitionsmenge ist 𝔻 = (c/b; ∞). Die Wertemenge ist ganz ℝ, denn ln durchläuft alle reellen Werte. Die senkrechte Asymptote liegt bei x = c/b: Für x → (c/b)⁺ gilt ln(bx − c) → −∞, also f(x) → −∞ bei a > 0 und f(x) → +∞ bei a < 0. Für x → ∞ gilt ln(bx − c) → ∞, daher f(x) → ∞ bei a > 0 und f(x) → −∞ bei a < 0; eine waagrechte Asymptote gibt es nicht. Die Nullstelle erhält man aus a·ln(bx − c) + d = 0, also ln(bx − c) = −d/a und bx − c = e<sup>−d/a</sup>, das heißt x = (c + e<sup>−d/a</sup>)/b. Der Parameter a streckt oder staucht das Bild vertikal und spiegelt bei a < 0 an der x-Achse; b streckt oder staucht horizontal (b > 1 staucht, 0 < b < 1 streckt) und verschiebt zusammen mit c die Asymptote; c verschiebt horizontal; d verschiebt vertikal. Wegen f′(x) = a·b/(b·x − c) = a/(x − c/b) ist f für a > 0 streng steigend und für a < 0 streng fallend. Aus einem vorgegebenen Graphen mit Asymptote liest man c/b ab, ebenso Vorzeichen und Größe von a aus Verlauf und Steigung, d aus einem bekannten Punkt und weitere Informationen aus Nullstelle oder Wertetabelle.",
    example:
      "Für f(x) = 2·ln(3x − 6) + 1 ist b = 3, c = 6, a = 2 und d = 1. Die Definitionsmenge ist 3x − 6 > 0, also x > 2; die senkrechte Asymptote ist x = 2. Für x → 2⁺ geht f gegen −∞, für x → ∞ gegen +∞. Die Nullstelle folgt aus ln(3x − 6) = −0,5, also 3x − 6 = e<sup>−0,5</sup> ≈ 0,6065 und x ≈ (6 + 0,6065)/3 ≈ 2,202. Der Punkt (x = 3) liefert f(3) = 2·ln(3) + 1 ≈ 3,197. Die Ableitung ist f′(x) = 2·3/(3x − 6) = 2/(x − 2), also für x > 2 stets positiv: Der Graph steigt und seine Steigung nimmt mit wachsendem x ab, während sie sich der Asymptote x = 2 von rechts nähert.",
    rule:
      "f(x) = a·ln(b·x − c) + d hat 𝔻 = (c/b; ∞), senkrechte Asymptote x = c/b und Wertemenge ℝ. Der Parameter a bestimmt Richtung und Streckung, b und c die Lage der Asymptote, d die vertikale Verschiebung.",
    formulas: [
      { name: "Definitionsmenge", html: "b·x − c > 0 ⇒ x > c/b", quantities: "für b > 0" },
      { name: "Senkrechte Asymptote", html: "x = c/b", quantities: "Argument des Logarithmus wird null" },
      { name: "Nullstelle", html: "x = (c + e<sup>−d/a</sup>)/b", quantities: "für a ≠ 0" },
      { name: "Ableitung", html: "f′(x) = a·b/(b·x − c) = a/(x − c/b)", quantities: "für x > c/b" },
    ],
    quiz: {
      question: "Welche Definitionsmenge hat f(x) = ln(2x − 8)?",
      options: [
        "𝔻 = (4; ∞), denn 2x − 8 muss größer als 0 sein.",
        "𝔻 = [4; ∞), denn bei x = 4 ist der Term null erlaubt.",
        "𝔻 = ℝ ohne 4, denn bei x = 4 liegt eine Polstelle vor.",
        "𝔻 = (0; ∞), denn der Logarithmus ist nur für positive x definiert.",
      ] as [string, string, string, string],
      explanation:
        "Der Logarithmus ist nur für positive Argumente definiert: 2x − 8 > 0 liefert x > 4. Bei x = 4 wird das Argument null, dort liegt die senkrechte Asymptote.",
    },
    lab: {
      kind: "ln-graph" as const,
      intro:
        "Verändere Streckfaktor a, Faktor b, Verschiebung d und Stelle x₀. Prüfe, wie a das Monotonieverhalten und die Steilheit bestimmt und wie b und d den Graphen verschieben.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n7-ln-ableitung-sachkontext",
    title: "Ableitung der ln-Funktion und Sachkontexte",
    subtitle: "Kettenregel, Steigung und logarithmische Modelle",
    whyItMatters:
      "Logarithmische Modelle beschreiben Wachstum mit abnehmender Rate. Mit der Ableitung beurteilst du, wie schnell sich eine Größe ändert.",
    explanation:
      "Die Ableitung des natürlichen Logarithmus ist (ln x)′ = 1/x für x > 0. Mit der Kettenregel folgt für f(x) = a·ln(b·x − c) + d: f′(x) = a·b/(b·x − c) = a/(x − c/b). Die Ableitung ist also wieder eine gebrochenrationale Funktion. Für Terme wie x·ln x verwendet man die Produktregel: (x·ln x)′ = ln x + x·(1/x) = ln x + 1. Für ln(g(x)) gilt (ln(g(x)))′ = g′(x)/g(x), sofern g(x) > 0. Mit der Ableitung bestimmst du Tangentensteigungen, Monotonie und Extremstellen und prüfst die Aussage von Modellen: Eine streng steigende Logarithmusfunktion mit a > 0 wächst immer langsamer, ihre Steigung f′(x) = a/(x − c/b) nimmt für x > c/b stetig ab, aber sie wächst unbeschränkt. In Sachkontexten werden Größen wie Konzentration, Pegel oder Informationsgehalt durch Logarithmusfunktionen modelliert. Logarithmen zur Basis a schreibt man dafür mit der ln-Funktion: log<sub>a</sub>(x) = ln(x)/ln(a). Du ermittelst Definitionsmenge, Nullstelle, Asymptote, Funktionswerte und Steigung, interpretierst die Ergebnisse mit Einheiten und prüfst, ob das Modell im Sachkontext sinnvoll ist, etwa ob der Definitionsbereich zum betrachteten Zeitraum passt. Digitale Werkzeuge helfen beim Zeichnen und bei der Kontrolle von Rechnungen; die Deutung bleibt deine Aufgabe.",
    example:
      "Für f(x) = 3·ln(2x + 1) − 2 mit x > −0,5 ist f′(x) = 3·2/(2x + 1) = 6/(2x + 1). An der Stelle x = 1 gilt f′(1) = 6/3 = 2, die Steigung der Tangente in P(1 | f(1)) ist also 2. Der Funktionswert ist f(1) = 3·ln 3 − 2 ≈ 1,296. Die Tangente hat die Gleichung t(x) = 2(x − 1) + f(1) ≈ 2x − 0,704. Für die Funktion h(x) = x·ln x mit x > 0 gilt h′(x) = ln x + 1; h′(1) = 1 und h′ hat seine Nullstelle bei x = e<sup>−1</sup> ≈ 0,368, wo h ein Minimum hat. Ein Modell M(x) = 5·ln(x/10) + 20 für eine Konzentration ist nur für x > 0 definiert und hat bei x = 10 den Wert 20. Ein Logarithmus zur Basis 10 lässt sich damit als log<sub>10</sub>(x) = ln(x)/ln(10) ≈ ln(x)/2,303 schreiben.",
    rule:
      "(ln x)′ = 1/x und (a·ln(bx − c) + d)′ = a·b/(bx − c). Produkt- und Kettenregel anwenden; bei Modellen Definitionsbereich, Werte, Steigung und Einheiten im Sachkontext prüfen.",
    formulas: [
      { name: "Ableitung des natürlichen Logarithmus", html: "(ln x)′ = 1/x", quantities: "x > 0" },
      { name: "Verschobene und gestreckte ln-Funktion", html: "(a·ln(b·x − c) + d)′ = a·b/(b·x − c)", quantities: "b·x − c > 0" },
      { name: "Kettenregel mit ln", html: "(ln(g(x)))′ = g′(x)/g(x)", quantities: "g(x) > 0" },
      { name: "Produktregel mit ln", html: "(x·ln x)′ = ln x + 1", quantities: "x > 0" },
      { name: "Logarithmus zur Basis a", html: "log<sub>a</sub>(x) = ln(x)/ln(a)", quantities: "a > 0, a ≠ 1, x > 0" },
    ],
    quiz: {
      question: "Wie lautet die Ableitung von f(x) = 4·ln(3x) für x > 0?",
      options: [
        "f′(x) = 4/x, denn 4·3/(3x) kürzt sich zu 4/x.",
        "f′(x) = 4/(3x), denn die innere Ableitung bleibt im Nenner.",
        "f′(x) = 12·ln(3x), denn die 3 wandert vor den Logarithmus.",
        "f′(x) = 4·ln(3), denn ln(3x) ist konstant.",
      ] as [string, string, string, string],
      explanation:
        "Mit der Kettenregel ist f′(x) = 4·3/(3x) = 4/x. Der Faktor 3 aus der inneren Ableitung kürzt sich mit dem Argument 3x.",
    },
    lab: {
      kind: "ln-graph" as const,
      intro:
        "Stelle a, b, d und x₀ ein. Die Anzeige zeigt Funktionswert und Steigung von a·ln(b·x) + d; prüfe, dass die Steigung mit wachsendem x abnimmt und für a < 0 negativ ist.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_N3: Stage = {
  id: STAGE_ID,
  stageNumber: 3,
  track: "NT",
  title: "Grundlegende Eigenschaften der ln-Funktion",
  subtitle: "Umkehrfunktion, Rechengesetze, Parameter und Ableitung",
  icon: "ln",
  accent: "#4d7f47",
  badgeTitle: "Logarithmus verstehen",
  lehrplanLabel: "M13 LB 3 (NT) · ca. 20 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
