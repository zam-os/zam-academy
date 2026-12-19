import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-n1-gebrochenrational";
const tracks = ["NT"] as const;
const L = (topic: string) => `M13 LB 1 (NT): ${topic}`;

const specs = [
  {
    id: "n1-gebrochenrational-grundlagen",
    title: "Gebrochenrationale Funktionen",
    subtitle: "Definitionsmenge, Eigenschaften und Darstellungsformen",
    whyItMatters:
      "Viele technische Zusammenhänge sind Verhältnisse zweier Größen. Gebrochenrationale Funktionen zeigen, wo Definitionslücken liegen, wie sich der Graph verhält und welche Form den Aufbau verrät.",
    explanation:
      "Eine gebrochenrationale Funktion hat die Form f(x) = z(x)/n(x), wobei z und n ganzrationale Terme (Polynome) sind und n nicht das Nullpolynom ist. Die größtmögliche Definitionsmenge 𝔻 besteht aus allen reellen Zahlen, für die der Nenner ungleich null ist; die Nullstellen des Nenners sind Definitionslücken. Ist der Zählergrad kleiner als der Nennergrad, heißt die Funktion echt gebrochenrational, bei größerem oder gleichem Zählergrad unecht gebrochenrational. Wesentliche Eigenschaften sind Definitions- und Wertemenge, Symmetrie (Achsensymmetrie zur y-Achse bei f(−x) = f(x), Punktsymmetrie zum Ursprung bei f(−x) = −f(x)), Schnittpunkte mit den Koordinatenachsen, Globalverhalten und die Art der Definitionslücken. Man unterscheidet stetig behebbare Lücken, an denen Zähler und Nenner zugleich null sind und sich der gemeinsame Faktor kürzen lässt, von Unendlichkeitsstellen (Polstellen), an denen der Nenner null wird, der gekürzte Zähler aber nicht. Darstellungsformen sind der reine Bruchterm, der gemischte Bruchterm nach Polynomdivision (ganzrationaler Anteil plus echt gebrochenrationaler Rest), die vollständig faktorisierte Form und die ausmultiplizierte Form. Durch Kürzen, Polynomdivision und Faktorisieren führt man diese Formen ineinander über.",
    example:
      "Für f(x) = (x² − 1)/(x − 2) ist der Nenner bei x = 2 null, also 𝔻 = ℝ \\ {2}. Da der Zählergrad 2 gleich dem Nennergrad 1? Nein, 2 ist größer als 1, also liegt eine unecht gebrochenrationale Funktion vor. Polynomdivision liefert (x² − 1) : (x − 2) = x + 2 + 3/(x − 2), denn (x + 2)(x − 2) + 3 = x² − 4 + 3 = x² − 1. Die gemischte Form zeigt den ganzrationalen Anteil x + 2 und den echt gebrochenrationalen Rest 3/(x − 2). Nullstellen: x² − 1 = 0 mit x = ±1, also N₁(−1 | 0) und N₂(1 | 0), beide sind von der Definitionslücke 2 verschieden. Schnitt mit der y-Achse: f(0) = (−1)/(−2) = 0,5.",
    rule:
      "Gebrochenrational: f(x) = z(x)/n(x). 𝔻 = ℝ ohne die Nullstellen des Nenners. Kürzen deckt behebbare Lücken auf; Polynomdivision liefert die gemischte Form und zeigt das Verhalten für große x.",
    formulas: [
      { name: "Gebrochenrationale Funktion", html: "f(x) = z(x)/n(x)", quantities: "z und n sind ganzrationale Terme, n nicht das Nullpolynom" },
      { name: "Definitionsmenge", html: "𝔻 = ℝ \\ {x: n(x) = 0}", quantities: "alle Nullstellen des Nenners ausschließen" },
      { name: "Symmetrie", html: "f(−x) = f(x) oder f(−x) = −f(x)", quantities: "Achsensymmetrie zur y-Achse bzw. Punktsymmetrie zum Ursprung" },
      { name: "Gemischte Form", html: "f(x) = q(x) + r(x)/n(x)", quantities: "q aus Polynomdivision, Grad von r kleiner als Grad von n" },
    ],
    quiz: {
      question: "Wie lautet die größtmögliche Definitionsmenge von f(x) = (x + 1)/(x² − 4)?",
      options: [
        "𝔻 = ℝ ohne die Werte 2 und −2, denn dort ist der Nenner null.",
        "𝔻 = ℝ ohne −1, denn dort ist der Zähler null.",
        "𝔻 = ℝ, denn der Zähler hebt die Nullstellen des Nenners auf.",
        "𝔻 = ℝ ohne 4, denn x² − 4 = 0 liefert x = 4.",
      ] as [string, string, string, string],
      explanation:
        "Der Nenner x² − 4 = (x − 2)(x + 2) wird bei x = 2 und x = −2 null. An diesen Stellen ist die Funktion nicht definiert; der Zähler ist dort nicht null, also gibt es keine hebbare Lücke.",
    },
    lab: {
      kind: "rational-graph" as const,
      intro:
        "Verändere Zähler- und Nennerparameter sowie x₀. Beobachte Polstelle, waagrechte Asymptote und wie sich der Funktionswert und die Steigung entlang des Graphen ändern.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n2-definitionsluecken-asymptoten",
    title: "Definitionslücken, Grenzwerte und Asymptoten",
    subtitle: "Stetige Fortsetzung, Pole und Annäherung im Unendlichen",
    whyItMatters:
      "An Maschinenkennlinien und Grenzprozessen entscheidet das Verhalten an Definitionslücken und im Unendlichen über Stabilität und Belastbarkeit.",
    explanation:
      "Hat der Nenner einer gebrochenrationalen Funktion eine Nullstelle x₀ und lässt sich der gemeinsame Faktor mit dem Zähler kürzen, so ist x₀ eine stetig behebbare Definitionslücke. Die Funktion lässt sich dann durch den gekürzten Term stetig fortsetzen: Der Funktionswert an x₀ wird als Grenzwert festgelegt, und die größtmögliche Definitionsmenge der ursprünglichen Funktion bleibt ohne x₀. Bleibt dagegen eine Nullstelle im Nenner nach dem Kürzen übrig, so ist x₀ eine Polstelle (Unendlichkeitsstelle) und der Graph besitzt die senkrechte Asymptote x = x₀. Man bestimmt das Verhalten in der Umgebung der Definitionslücke und für x gegen ±∞ mit Grenzwertsätzen, durch Ausklammern und Kürzen oder durch Polynomdivision. Bei einer Polstelle mit ungerader Ordnung wechselt das Vorzeichen über die Asymptote hinweg, bei gerader Ordnung streben beide Seiten in dieselbe Richtung. Für x gegen ±∞ entsteht eine waagrechte Asymptote y = c, wenn der Zählergrad kleiner oder gleich dem Nennergrad ist (c = 0 bzw. Quotient der führenden Koeffizienten); ist der Zählergrad um eins größer, ergibt die Polynomdivision eine schräge Asymptote y = mx + b. Schneidet man den Graphen mit der Asymptote, setzt man f(x) gleich dem Asymptotenterm und berechnet die Schnittpunkte, sofern sie nicht auf der Definitionslücke liegen. Alles wird in der Limesschreibweise notiert.",
    example:
      "Betrachte f(x) = (x² − 1)/(x − 1). Der Nenner wird bei x = 1 null. Mit (x² − 1)/(x − 1) = ((x − 1)(x + 1))/(x − 1) = x + 1 für x ≠ 1 ist die Definitionslücke stetig behebbar; die stetige Fortsetzung ist g(x) = x + 1 mit g(1) = 2, die größtmögliche Definitionsmenge der Ausgangsfunktion ist ℝ \\ {1}. Dagegen hat h(x) = (x² + 1)/(x − 1) bei x = 1 eine Polstelle: Polynomialdivision ergibt h(x) = x + 1 + 2/(x − 1). Für x → 1⁺ geht h gegen +∞, für x → 1⁻ gegen −∞, also ist x = 1 senkrechte Asymptote. Für x → ±∞ geht 2/(x − 1) gegen 0, daher ist y = x + 1 schräge Asymptote. Schnittpunkt mit der Asymptote: h(x) = x + 1 wäre 2/(x − 1) = 0, was nie eintritt; der Graph schneidet die Asymptote nicht.",
    rule:
      "Kürzen entscheidet über behebbare Lücke oder Polstelle. Grenzwerte an der Lücke und für x gegen ±∞ mit Limesschreibweise notieren; Polynomdivision liefert schräge Asymptoten.",
    formulas: [
      { name: "Stetige Fortsetzung", html: "f(x) = (x − x₀)·z₁(x) / ((x − x₀)·n₁(x)) = z₁(x)/n₁(x)", quantities: "für x ≠ x₀; Wert an x₀ als Grenzwert" },
      { name: "Senkrechte Asymptote", html: "lim<sub>x→x₀</sub> |f(x)| = ∞ ⇒ x = x₀", quantities: "Polstelle nach dem Kürzen" },
      { name: "Waagrechte Asymptote", html: "lim<sub>x→±∞</sub> f(x) = c ⇒ y = c", quantities: "Zählergrad kleiner oder gleich Nennergrad" },
      { name: "Schräge Asymptote", html: "f(x) = mx + b + r(x)/n(x) ⇒ y = mx + b", quantities: "Zählergrad = Nennergrad + 1, r/n geht gegen 0" },
    ],
    quiz: {
      question: "Welche Art von Definitionslücke hat f(x) = (x² − 4)/(x − 2) bei x = 2?",
      options: [
        "Eine stetig behebbare Lücke, denn nach Kürzen bleibt x + 2 übrig.",
        "Eine Polstelle mit Vorzeichenwechsel, denn der Nenner ist null.",
        "Eine Polstelle ohne Vorzeichenwechsel, denn der Nenner hat eine gerade Nullstelle.",
        "Keine Definitionslücke, denn x = 2 ist im Zähler erlaubt.",
      ] as [string, string, string, string],
      explanation:
        "Der Zähler x² − 4 = (x − 2)(x + 2) enthält denselben Faktor wie der Nenner. Nach dem Kürzen bleibt für x ≠ 2 der Term x + 2; der Grenzwert bei x = 2 ist 4, also ist die Lücke stetig behebbar.",
    },
    lab: {
      kind: "rational-graph" as const,
      intro:
        "Verändere den Nennerparameter c, um die Polstelle zu verschieben, und beobachte die waagrechte Asymptote y = a. Die Anzeige liefert f(x₀) und die Steigung an der gewählten Stelle.",
    },
    exerciseFocus: 1,
  },

];

export const STAGE_N1: Stage = {
  id: STAGE_ID,
  stageNumber: 1,
  track: "NT",
  title: "Grundlegende Eigenschaften der gebrochen-rationalen Funktionen",
  subtitle: "Definitionsmenge, Art der Definitionslücken, Symmetrie, Achsenschnittpunkte und Asymptoten",
  icon: "➗",
  accent: "#356b8c",
  badgeTitle: "Brüche beherrschen",
  lehrplanLabel: "M13 LB 1 (NT) · ca. 14 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
