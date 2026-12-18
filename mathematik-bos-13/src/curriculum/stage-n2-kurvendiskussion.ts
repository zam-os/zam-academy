import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-n2-kurvendiskussion";
const tracks = ["NT"] as const;
const L = (topic: string) => `M13 LB 2 (NT): ${topic}`;

const specs = [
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
      "Um eine gebrochenrationale Funktion zu integrieren, zerlegt man sie zunächst in ihren ganzrationalen Anteil und den echt gebrochenrationalen Rest, etwa durch Polynomdivision. Den ganzrationalen Anteil integriert man mit der Potenzregel. Für den Rest verwendet man bei einfachen Nennernullstellen die Partialbruchzerlegung: Jeder Summand der Form A/(x − c) hat die Stammfunktion A·ln|x − c|. Auch Terme wie 1/(x + b)² werden mit der Potenzregel integriert, und ein Faktor im Zähler, der die Ableitung des Nenners ist, führt auf einen Logarithmus. Ein besonders häufiger Typ ist f(x) = (m·x + t)<sup>−n</sup> mit m ≠ 0 und n ∈ ℕ. Für n = 1 ist F(x) = ln|m·x + t|/m + C, für n ≥ 2 ist F(x) = (m·x + t)<sup>1−n</sup>/(m·(1 − n)) + C. Den Nachweis, dass eine vorgegebene Funktion F eine Stammfunktion von f ist, führst du durch Ableiten: F′(x) muss genau f(x) ergeben. Mit einer Stammfunktion berechnet man bestimmte Integrale und damit Flächenbilanzen zwischen dem Graphen und der x-Achse über einem endlichen Intervall; Flächen unterhalb der Achse gehen negativ ein. Geometrisch lässt sich auch die Fläche zwischen dem Graphen und einer schrägen oder waagrechten Asymptote bestimmen, indem man die Differenzfunktion integriert. Bei anwendungsorientierten Aufgaben wie der Kosten- oder Materialoptimierung einer zylindrischen Dose stellst du zuerst den Zusammenhang zwischen den Größen her, leitest eine Zielfunktion ab und nutzt Ableitung und Integral, um Minimum, Maximum oder Gesamtmenge zu bestimmen. Das bestimmte Integral als Flächenbilanz hilft, Zu- und Abflüsse oder Überschüsse im Sachkontext zu deuten.",
    example:
      "Für f(x) = (x² + 1)/(x + 1) liefert Polynomdivision f(x) = x − 1 + 2/(x + 1) für x ≠ −1. Eine Stammfunktion ist F(x) = x²/2 − x + 2·ln|x + 1|. Das Integral von 0 bis 2 ergibt F(2) − F(0) = (2 − 2 + 2·ln 3) − (0 − 0 + 2·ln 1) = 2·ln 3 ≈ 2,20. Die Fläche zwischen dem Graphen von f(x) = 1/x und der x-Achse von x = 1 bis x = 3 ist ∫₁³ 1/x dx = [ln x]₁³ = ln 3 − ln 1 = ln 3 ≈ 1,10. Verteilt sich eine Rate q(x) = 4/(x + 1) Liter pro Stunde von x = 0 bis x = 3, so fließen insgesamt ∫₀³ 4/(x + 1) dx = [4·ln(x + 1)]₀³ = 4·ln 4 ≈ 5,55 Liter. Zum Typ (m·x + t)<sup>−n</sup>: Für f(x) = (2x − 3)<sup>−2</sup> ist F(x) = (2x − 3)<sup>−1</sup>/(2·(−1)) + C = −1/(2·(2x − 3)) + C. Der Nachweis gelingt durch Ableiten: F′(x) = −(1/2)·(−1)·(2x − 3)<sup>−2</sup>·2 = (2x − 3)<sup>−2</sup> = f(x).",
    rule:
      "Polynomdivision und Partialbruchzerlegung machen gebrochenrationale Integranden integrierbar. Stammfunktionen von 1/(x − c) sind ln-Terme; bestimmte Integrale liefern Flächenbilanzen, die im Sachkontext zu deuten sind.",
    formulas: [
      { name: "Logarithmisches Grundintegral", html: "∫ 1/(x − c) dx = ln|x − c| + C", quantities: "x ≠ c" },
      { name: "Potenzregel für negative Exponenten", html: "∫ 1/(x + b)² dx = −1/(x + b) + C", quantities: "x ≠ −b" },
      { name: "Flächenbilanz", html: "∫<sub>a</sub><sup>b</sup> f(x) dx = A(b) − A(a)", quantities: "A ist eine Stammfunktion von f" },
      { name: "Fläche zur Asymptote", html: "∫<sub>a</sub><sup>b</sup> (f(x) − g(x)) dx", quantities: "g ist die Gleichung der Asymptote" },
      { name: "Stammfunktion von (m·x + t)^(−n)", html: "∫ (m·x + t)<sup>−n</sup> dx = (m·x + t)<sup>1−n</sup>/(m·(1 − n)) + C", quantities: "für n ≥ 2 und m ≠ 0; für n = 1 gilt ln|m·x + t|/m + C" },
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
  {
    id: "n4b-uneigentliche-integrale",
    title: "Uneigentliche Integrale",
    subtitle: "Integrale über unbegrenzte Bereiche und ihre Grenzwerte",
    whyItMatters:
      "Flächen, die sich ins Unendliche erstrecken, können trotzdem einen endlichen Inhalt haben. Ob das Integral konvergiert, entscheidet darüber, ob die Fläche überhaupt einen Inhalt besitzt.",
    explanation:
      "Ein uneigentliches Integral liegt vor, wenn eine Integrationsgrenze unendlich ist (1. Art) oder der Integrand an einer Stelle im Integrationsbereich nicht definiert ist (2. Art). Man ersetzt die unendliche Grenze durch eine endliche Grenze B, berechnet das bestimmte Integral und untersucht den Grenzwert für B gegen unendlich. Existiert ein endlicher Grenzwert, konvergiert das Integral und liefert den Flächeninhalt der unbegrenzten Fläche; wächst der Wert unbeschränkt oder existiert kein Grenzwert, divergiert es. Für ∫₁^∞ 1/x² dx = [−1/x]₁^B = 1 − 1/B strebt der Wert gegen 1, das Integral konvergiert also. Dagegen ist ∫₁^∞ 1/x dx = [ln x]₁^B = ln B unbeschränkt, das Integral divergiert. Bei der 2. Art nähert man sich der Definitionslücke von einer Seite: ∫₀^1 1/(1 − x) dx = [−ln(1 − x)]₀^1 wächst für x gegen 1 unbeschränkt, auch dieses Integral divergiert. Ein Beispiel für ein konvergentes Integral 2. Art, das über die gebrochenrationalen Funktionen hinausgeht, ist ∫₀^1 a/√x dx = [2a·√x]₀^1 = 2a: Der Integrand ist an der Stelle x = 0 nicht definiert, die Fläche hat trotzdem einen endlichen Inhalt. Ob ein uneigentliches Integral existiert, hängt davon ab, wie schnell der Integrand für große x abklingt beziehungsweise wie stark er an der Lücke unbeschränkt wird.",
    example:
      "Für f(x) = 4/(x + 1)² auf [0; ∞) gilt ∫₀^B 4/(x + 1)² dx = [−4/(x + 1)]₀^B = 4 − 4/(B + 1). Für B gegen unendlich geht 4/(B + 1) gegen 0, also konvergiert das Integral gegen 4; die unbegrenzte Fläche unter dem Graphen hat den Inhalt 4. Für g(x) = 2/x auf [1; ∞) ist ∫₁^B 2/x dx = 2·ln B; dieser Wert wächst unbeschränkt, das Integral divergiert. Bei der 2. Art: ∫₀^1 1/(1 − x) dx = [−ln(1 − x)]₀^1; für x gegen 1 geht −ln(1 − x) gegen unendlich, also divergiert auch dieses Integral.",
    rule:
      "Uneigentliches Integral: endliche Grenze B einsetzen, integrieren und den Grenzwert für B gegen unendlich beziehungsweise gegen die Lücke bilden. Ein endlicher Grenzwert bedeutet Konvergenz mit Flächeninhalt, sonst Divergenz.",
    formulas: [
      { name: "Uneigentliches Integral 1. Art", html: "∫<sub>a</sub><sup>∞</sup> f(x) dx = lim<sub>B→∞</sub> ∫<sub>a</sub><sup>B</sup> f(x) dx", quantities: "existiert der Grenzwert endlich, konvergiert das Integral" },
      { name: "Konvergentes Beispiel", html: "∫<sub>1</sub><sup>∞</sup> 1/x² dx = 1", quantities: "Stammfunktion −1/x" },
      { name: "Divergentes Beispiel", html: "∫<sub>1</sub><sup>∞</sup> 1/x dx = lim<sub>B→∞</sub> ln B", quantities: "wächst unbeschränkt" },
      { name: "Uneigentliches Integral 2. Art", html: "∫<sub>a</sub><sup>b</sup> f(x) dx = lim<sub>c→b</sub> ∫<sub>a</sub><sup>c</sup> f(x) dx", quantities: "b ist eine Definitionslücke" },
    ],
    quiz: {
      question: "Wann konvergiert ein uneigentliches Integral 1. Art?",
      options: [
        "Wenn der Grenzwert der Teilintegrale für wachsende obere Grenze endlich ist.",
        "Wenn der Integrand für große x unbeschränkt wächst.",
        "Wenn die obere Grenze eine endliche Zahl ist.",
        "Wenn die Stammfunktion eine Logarithmusfunktion ist.",
      ] as [string, string, string, string],
      explanation:
        "Man ersetzt die unendliche Grenze durch B und bildet den Grenzwert. Ist er endlich, konvergiert das Integral und gibt den Flächeninhalt an.",
    },
    lab: {
      kind: "improper-lab" as const,
      intro:
        "Wähle den Integranden und die obere Grenze B. Beobachte, wie sich die Teilfläche für wachsende B einem endlichen Grenzwert nähert oder unbegrenzt wächst.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n4c-graphen-skizzieren",
    title: "Graphen gebrochenrationaler Funktionen skizzieren",
    subtitle: "Aus Eigenschaften den Verlauf zeichnen und Asymptoten eintragen",
    whyItMatters:
      "Wer die Bausteine einer Kurvendiskussion hat, muss sie in eine Skizze übersetzen. Erst der Graph zeigt, wie sich die Äste an Polstelle und Asymptote annähern.",
    explanation:
      "Zum Skizzieren eines gebrochenrationalen Graphen sammelst du zuerst alle Bausteine: Definitionsmenge mit Polstellen, Nullstellen, Schnittpunkt mit der y-Achse, waagrechte oder schräge Asymptote, Extrem- und Wendepunkte sowie das Vorzeichen von f in den Intervallen zwischen den Polstellen. Dann zeichnest du ein Koordinatensystem mit passendem Ausschnitt, trägst Polstellen als senkrechte gestrichelte Geraden und die Asymptote als Gerade ein, markierst Nullstellen und Extrempunkte und verbindest die Punkte zu zwei oder mehr Ästen. Jeder Ast nähert sich an beiden Enden einer Asymptote an; ob er oberhalb oder unterhalb liegt, entscheidet das Vorzeichen der Differenz f(x) − g(x). Eine Wertetabelle mit wenigen Punkten in der Nähe der Polstelle sichert die Skizze ab. Umgekehrt liest man aus einer vorgegebenen Skizze Polstelle, Asymptote und Nullstellen ab und bestimmt daraus den Funktionsterm.",
    example:
      "Für f(x) = (x + 1)/(x − 2) mit 𝔻 = ℝ \\ {2} ist x = 2 Polstelle, y = 1 waagrechte Asymptote, x = −1 Nullstelle und f(0) = −1/2. Für alle x kleiner als 2 ist f(x) − 1 = 3/(x − 2) negativ, der linke Ast liegt also überall unterhalb der Asymptote (z. B. f(−4) = 0,5); für x größer als 2 ist die Differenz positiv, der rechte Ast liegt oberhalb der Asymptote und nähert sich ihr von oben. Das Vorzeichen von Zähler und Nenner zeigt dagegen, wo der Graph die x-Achse kreuzt: Für x kleiner als −1 und für x größer als 2 ist f positiv, zwischen x = −1 und x = 2 negativ. Die Skizze zeigt zwei Äste, die sich an die Gerade x = 2 und an die Gerade y = 1 anschmiegen.",
    rule:
      "Bausteine sammeln (Polstellen, Asymptote, Nullstellen, Extrema, Vorzeichen), dann die Äste zeichnen und die Annäherung an die Asymptoten prüfen. Aus einer Skizze umgekehrt den Term ablesen.",
    formulas: [
      { name: "Bausteine der Skizze", html: "Polstelle, Asymptote, Nullstellen, Extrempunkte", quantities: "in dieser Reihenfolge eintragen" },
      { name: "Lage zur Asymptote", html: "f(x) − g(x) > 0: Ast oberhalb der Asymptote", quantities: "g ist die Gleichung der Asymptote" },
      { name: "Term aus der Skizze", html: "f(x) = a·(x − x₁)/(x − p)", quantities: "x₁ Nullstelle, p Polstelle, a aus Asymptote oder Punkt" },
    ],
    quiz: {
      question: "Woran erkennt man in einer Skizze eines gebrochenrationalen Graphen eine Polstelle?",
      options: [
        "An einer senkrechten Geraden, an die sich die Äste von beiden Seiten unbeschränkt annähern.",
        "An einer waagrechten Geraden, der sich der Graph für große x nähert.",
        "An einem Punkt, in dem der Graph die x-Achse schneidet.",
        "An einem Punkt mit waagrechter Tangente.",
      ] as [string, string, string, string],
      explanation:
        "An einer Polstelle ist der Nenner null, die Funktionswerte wachsen dort unbeschränkt. In der Skizze stehen die Äste links und rechts einer senkrechten Geraden.",
    },
    lab: {
      kind: "rational-graph" as const,
      intro:
        "Verändere a, b und c und beobachte, wie sich Polstelle, Asymptote und die Lage der Äste ändern. Skizziere den Verlauf für die eingestellten Werte auf Papier und vergleiche mit der Zeichnung.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_N2: Stage = {
  id: STAGE_ID,
  stageNumber: 2,
  track: "NT",
  title: "Kurvendiskussion der gebrochen-rationalen Funktionen",
  subtitle: "Ableitungen, Extrem- und Wendepunkte, Stammfunktionen, uneigentliche Integrale und Graphen",
  icon: "🔎",
  accent: "#7d8c2f",
  badgeTitle: "Kurven beurteilen",
  lehrplanLabel: "M13 LB 2 (NT) · ca. 20 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
