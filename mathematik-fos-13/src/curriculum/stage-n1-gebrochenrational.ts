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
  {
    id: "n3-ableitung-terme-graph",
    title: "Ableitungen, Funktionsterme und Graphen",
    subtitle: "Quotientenregel, Kurvendiskussion und Rekonstruktion",
    whyItMatters:
      "Aus einer gebrochenrationalen Funktion sollen Extrema, Tangenten und ein sauberer Graph entstehen – oder umgekehrt aus Eigenschaften der passende Funktionsterm.",
    explanation:
      "Die Ableitung einer gebrochenrationalen Funktion f(x) = z(x)/n(x) wird mit der Quotientenregel gebildet: f′(x) = (z′(x)·n(x) − z(x)·n′(x)) / (n(x))². Häufig kürzt man anschließend den Zähler. Zusammen mit Produkt- und Kettenregel bestimmst du damit Monotonie, Extrem- und Terrassenpunkte, Wendepunkte, Tangentensteigungen und die Krümmung. Für die Zeichnung eines geeigneten Ausschnitts nutzt du die größtmögliche Definitionsmenge, Nullstellen, Schnittpunkte mit der y-Achse, Symmetrien, das Globalverhalten, Asymptoten und die Lage der Extrema; eine Wertetabelle ergänzt die Skizze. Umgekehrt lässt sich aus Informationen wie Nullstellen, Polstellen, Asymptoten und einem Punkt ein Funktionsterm aufstellen: Nullstellen liefern Linearfaktoren im Zähler, Polstellen Linearfaktoren im Nenner, eine waagrechte Asymptote bestimmt das Verhältnis der Grade beziehungsweise den führenden Koeffizienten, und ein weiterer Punkt legt die Konstante fest. So entsteht ein zum Graphen passender gebrochenrationaler Term, der alle Bedingungen erfüllt.",
    example:
      "Für f(x) = x²/(x − 1) mit 𝔻 = ℝ \\ {1} liefert die Quotientenregel f′(x) = (2x·(x − 1) − x²·1)/(x − 1)² = (x² − 2x)/(x − 1)² = x(x − 2)/(x − 1)². Die Nullstellen von f′ sind x = 0 und x = 2. Da der Nenner (x − 1)² im Definitionsbereich positiv ist, entscheidet der Zähler x(x − 2): Für x < 0 ist f′ > 0, zwischen 0 und 2 (außer bei 1) ist f′ < 0, für x > 2 ist f′ > 0. Also hat der Graph bei x = 0 einen Hochpunkt H(0 | 0) und bei x = 2 einen Tiefpunkt T(2 | 4). Polynomdivision ergibt f(x) = x + 1 + 1/(x − 1); für x gegen ±∞ geht 1/(x − 1) gegen 0, daher ist y = x + 1 schräge Asymptote und x = 1 Polstelle.",
    rule:
      "Quotientenregel: f′ = (z′n − zn′)/n². Für den Graphen alle Bausteine sammeln: Definitionsmenge, Achsenschnittpunkte, Asymptoten, f′ und f″. Für die Rekonstruktion Faktoren aus Null- und Polstellen plus Punktbedingung nutzen.",
    formulas: [
      { name: "Quotientenregel", html: "f′(x) = (z′(x)·n(x) − z(x)·n′(x)) / (n(x))²", quantities: "für f(x) = z(x)/n(x)" },
      { name: "Extremkandidaten", html: "z′(x)·n(x) − z(x)·n′(x) = 0", quantities: "bei n(x) ≠ 0; Vorzeichenwechsel prüfen" },
      { name: "Term aus Nullstellen und Polstellen", html: "f(x) = a·(x − x₁)·… / ((x − p₁)·…)", quantities: "Faktor a aus einer Punktbedingung oder Asymptote" },
    ],
    quiz: {
      question: "Wie lautet die Quotientenregel für f(x) = z(x)/n(x)?",
      options: [
        "f′(x) = (z′(x)·n(x) − z(x)·n′(x)) / (n(x))².",
        "f′(x) = (z′(x)·n′(x)) / (n(x))².",
        "f′(x) = (z(x)·n′(x) − z′(x)·n(x)) / (n(x))².",
        "f′(x) = z′(x)/n′(x), sofern n′(x) ungleich null ist.",
      ] as [string, string, string, string],
      explanation:
        "Die Quotientenregel lautet f′ = (z′n − zn′)/n². Die Reihenfolge im Zähler und das Quadrat des Nenners sind entscheidend.",
    },
    lab: {
      kind: "rational-graph" as const,
      intro:
        "Verändere die Parameter a, b und c und beobachte die Steigung f′(x₀). Die Polstelle liegt bei x = −c, die waagrechte Asymptote bei y = a; suche Stellen mit waagrechter Tangente.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n4-stammfunktion-flaeche-anwendung",
    title: "Stammfunktionen, Flächen und Anwendungen",
    subtitle: "Gebrochenrationale Funktionen integrieren und Flächenbilanzen deuten",
    whyItMatters:
      "Materialkosten, Füllmengen und Flächen unter Kennlinien führen auf Integrale gebrochenrationaler Funktionen. Die Flächenbilanz hat dabei eine anschauliche Bedeutung.",
    explanation:
      "Um eine gebrochenrationale Funktion zu integrieren, zerlegt man sie zunächst in ihren ganzrationalen Anteil und den echt gebrochenrationalen Rest, etwa durch Polynomdivision. Den ganzrationalen Anteil integriert man mit der Potenzregel. Für den Rest verwendet man bei einfachen Nennernullstellen die Partialbruchzerlegung: Jeder Summand der Form A/(x − c) hat die Stammfunktion A·ln|x − c|. Auch Terme wie 1/(x + b)² werden mit der Potenzregel integriert, und ein Faktor im Zähler, der die Ableitung des Nenners ist, führt auf einen Logarithmus. Mit einer Stammfunktion berechnet man bestimmte Integrale und damit Flächenbilanzen zwischen dem Graphen und der x-Achse über einem endlichen Intervall; Flächen unterhalb der Achse gehen negativ ein. Geometrisch lässt sich auch die Fläche zwischen dem Graphen und einer schrägen oder waagrechten Asymptote bestimmen, indem man die Differenzfunktion integriert. Bei anwendungsorientierten Aufgaben wie der Kosten- oder Materialoptimierung einer zylindrischen Dose stellst du zuerst den Zusammenhang zwischen den Größen her, leitest eine Zielfunktion ab und nutzt Ableitung und Integral, um Minimum, Maximum oder Gesamtmenge zu bestimmen. Das bestimmte Integral als Flächenbilanz hilft, Zu- und Abflüsse oder Überschüsse im Sachkontext zu deuten.",
    example:
      "Für f(x) = (x² + 1)/(x + 1) liefert Polynomdivision f(x) = x − 1 + 2/(x + 1) für x ≠ −1. Eine Stammfunktion ist F(x) = x²/2 − x + 2·ln|x + 1|. Das Integral von 0 bis 2 ergibt F(2) − F(0) = (2 − 2 + 2·ln 3) − (0 − 0 + 2·ln 1) = 2·ln 3 ≈ 2,20. Die Fläche zwischen dem Graphen von f(x) = 1/x und der x-Achse von x = 1 bis x = 3 ist ∫₁³ 1/x dx = [ln x]₁³ = ln 3 − ln 1 = ln 3 ≈ 1,10. Verteilt sich eine Rate q(x) = 4/(x + 1) Liter pro Stunde von x = 0 bis x = 3, so fließen insgesamt ∫₀³ 4/(x + 1) dx = [4·ln(x + 1)]₀³ = 4·ln 4 ≈ 5,55 Liter.",
    rule:
      "Polynomdivision und Partialbruchzerlegung machen gebrochenrationale Integranden integrierbar. Stammfunktionen von 1/(x − c) sind ln-Terme; bestimmte Integrale liefern Flächenbilanzen, die im Sachkontext zu deuten sind.",
    formulas: [
      { name: "Logarithmisches Grundintegral", html: "∫ 1/(x − c) dx = ln|x − c| + C", quantities: "x ≠ c" },
      { name: "Potenzregel für negative Exponenten", html: "∫ 1/(x + b)² dx = −1/(x + b) + C", quantities: "x ≠ −b" },
      { name: "Flächenbilanz", html: "∫<sub>a</sub><sup>b</sup> f(x) dx = A(b) − A(a)", quantities: "A ist eine Stammfunktion von f" },
      { name: "Fläche zur Asymptote", html: "∫<sub>a</sub><sup>b</sup> (f(x) − g(x)) dx", quantities: "g ist die Gleichung der Asymptote" },
    ],
    quiz: {
      question: "Welche Stammfunktion gehört zu f(x) = 1/(x − 2) auf einem Intervall ohne x = 2?",
      options: [
        "F(x) = ln|x − 2| + C, denn die Ableitung von ln|x − 2| ist 1/(x − 2).",
        "F(x) = 1/(x − 2)² + C, denn die Potenz bleibt erhalten.",
        "F(x) = −1/(x − 2) + C, denn die Potenzregel liefert den Kehrwert.",
        "F(x) = ln(x − 2)² + C für alle x einschließlich 2.",
      ] as [string, string, string, string],
      explanation:
        "Die Ableitung von ln|x − 2| ist 1/(x − 2). Daher ist F(x) = ln|x − 2| + C eine Stammfunktion auf jedem Intervall, das x = 2 nicht enthält.",
    },
    lab: {
      kind: "area-lab" as const,
      intro:
        "Wähle die rationalen Integranden a/(x + b) oder a/(x + b)² und verändere Grenzen und Parameter. Die Flächenbilanz zeigt das Ergebnis der Integration; beobachte auch negative Bilanzen.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_N1: Stage = {
  id: STAGE_ID,
  stageNumber: 1,
  track: "NT",
  title: "Gebrochenrationale Funktionen",
  subtitle: "Definitionsmenge, Lücken, Asymptoten, Ableitungen und Flächen",
  icon: "➗",
  accent: "#356b8c",
  badgeTitle: "Brüche beherrschen",
  lehrplanLabel: "M13 LB 1 (NT) · ca. 34 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
