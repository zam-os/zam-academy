import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t4-anwendung";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 4 (T): ${topic}`;

const specs = [
  {
    id: "t9-rotationskoerper",
    title: "Rotationskörper und Volumen",
    subtitle: "Volumen durch Integration von Querschnittsflächen",
    whyItMatters:
      "Gefäßformen, Wellen und Düsen entstehen durch Rotation. Mit dem Integral berechnest du ihr Volumen aus der Profilkurve.",
    explanation:
      "Rotiert der Graph einer nichtnegativen Funktion f über [a; b] um die x-Achse, entsteht ein Rotationskörper. Zerlegt man ihn in dünne Scheiben senkrecht zur x-Achse, hat eine Scheibe an der Stelle x näherungsweise den Radius f(x) und die Querschnittsfläche π·(f(x))². Aufsummieren und den Grenzübergang bilden liefert das Volumen V = π·∫<sub>a</sub><sup>b</sup> (f(x))² dx. Rotiert der Graph um die y-Achse, verwendet man die Umkehrfunktion x = g(y) und integriert entlang der y-Achse: V = π·∫<sub>c</sub><sup>d</sup> (g(y))² dy, wenn der Graph zwischen den y-Werten c und d verläuft. Anschaulich entsteht der Körper durch Spiegeln des Profils an der Rotationsachse; der Radius an jeder Stelle ist der Abstand des Graphen von der Achse.",
    example:
      "Der Graph von f(x) = √x auf [0; 4] rotiert um die x-Achse. Dann ist V = π·∫₀⁴ (√x)² dx = π·∫₀⁴ x dx = π·[x²/2]₀⁴ = π·8 = 8π. Der Körper ist ein Paraboloid mit Radius 2 an der Stelle x = 4. Rotiert derselbe Graph y = √x um die y-Achse, schreibt man x = y² für 0 ≤ y ≤ 2 und erhält V = π·∫₀² (y²)² dy = π·[y⁵/5]₀² = 32π/5.",
    rule:
      "Rotation um die x-Achse: V = π·∫<sub>a</sub><sup>b</sup> (f(x))² dx. Rotation um die y-Achse: V = π·∫<sub>c</sub><sup>d</sup> (g(y))² dy mit x = g(y).",
    formulas: [
      { name: "Volumen um die x-Achse", html: "V = π · ∫<sub>a</sub><sup>b</sup> (f(x))² dx", quantities: "f(x) ≥ 0 auf [a; b]" },
      { name: "Volumen um die y-Achse", html: "V = π · ∫<sub>c</sub><sup>d</sup> (g(y))² dy", quantities: "x = g(y) ist die Umkehrfunktion des Profils" },
      { name: "Kreisscheibe", html: "A(x) = π · (f(x))²", quantities: "Querschnittsfläche senkrecht zur Rotationsachse" },
    ],
    quiz: {
      question: "Welche Formel beschreibt das Volumen bei Rotation des Graphen von f(x) um die x-Achse über [a; b]?",
      options: [
        "V = π · ∫ von a bis b über (f(x))² dx.",
        "V = ∫ von a bis b über f(x) dx, ohne Faktor π.",
        "V = 2π · ∫ von a bis b über f(x) dx.",
        "V = π · ∫ von a bis b über f′(x) dx.",
      ] as [string, string, string, string],
      explanation:
        "Jede dünne Scheibe senkrecht zur x-Achse hat die Fläche π·(f(x))². Integration über x summiert die Scheibenvolumen und ergibt V = π∫ₐᵇ (f(x))² dx.",
    },
    lab: {
      kind: "rotation-lab" as const,
      intro:
        "Verändere Streckfaktor a und obere Grenze b. Das Profil wird an der x-Achse gespiegelt; beobachte, wie Volumen und Radius mit a und b wachsen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t10-verknuepfte-funktionen-grenzwerte",
    title: "Verknüpfte Funktionen, Grenzwerte und Modelle",
    subtitle: "Eigenschaften, Asymptoten, Flächen und Sachsituationen",
    whyItMatters:
      "Modelle in Technik und Naturwissenschaft sind selten einfache Polynome. Du musst ihr Verhalten an Rändern, ihre Extrema und ihre Flächenbilanz beurteilen können.",
    explanation:
      "Verknüpfte und verkettete Funktionen entstehen aus rationalen, Wurzel-, ln- und arctan-Funktionen, etwa f(x) = (x + 1)·e<sup>−x</sup> oder g(x) = ln(x)/x. Für die Kurvendiskussion bestimmst du die größtmögliche Definitionsmenge, Nullstellen, Schnittpunkte mit den Achsen, Symmetrien, Ableitungen, Extrem- und Wendestellen sowie das Verhalten für x gegen ±∞ und an Definitionslücken. Bei Grenzwerten hilft die Dominanz eines Faktors: Für x gegen unendlich wächst e<sup>x</sup> schneller als jede Potenz, ln x langsamer als jede positive Potenz. Damit erhält man etwa lim<sub>x→∞</sub> (x + 1)e<sup>−x</sup> = 0 und lim<sub>x→∞</sub> ln(x)/x = 0. Waagrechte Asymptoten sind Geraden y = c, denen sich der Graph für x gegen ±∞ annähert; senkrechte Asymptoten entstehen an Definitionslücken, an denen die Funktionswerte unbeschränkt wachsen. Flächeninhalte und Flächenbilanzen zwischen Graph und x-Achse berechnest du mit bestimmten Integralen, wobei Flächen unterhalb der Achse negativ in die Bilanz eingehen. Die Wertemenge erhältst du aus dem Verlauf: Auf jedem zusammenhängenden Abschnitt der Definitionsmenge reicht sie vom kleinsten bis zum größten Funktionswert; an Polstellen und Asymptoten betrachtest du die Ränder getrennt. Den Graphen zeichnest du in einem vorgegebenen Definitionsbereich: Asymptoten gestrichelt eintragen, Nullstellen, Extrem-, Terrassen- und Wendepunkte markieren, die Äste mit dem Vorzeichen von f′ und f″ in die richtige Richtung legen und wenige Funktionswerte ergänzen. In Sachkontexten prüfst du zunächst, ob das Modell sinnvoll passt, berechnest dann die gefragten Größen und deutest sie mit Einheiten und im Sachzusammenhang.",
    example:
      "Für f(x) = (x + 1)·e<sup>−x</sup> ist 𝔻 = ℝ. Nullstelle: x = −1; f(0) = 1. Mit der Produkt- und Kettenregel folgt f′(x) = e<sup>−x</sup> − (x + 1)e<sup>−x</sup> = −x·e<sup>−x</sup>. Also ist f′(0) = 0, für x < 0 ist f′ > 0 und für x > 0 ist f′ < 0: Der Graph hat bei x = 0 einen Hochpunkt H(0 | 1). Wegen e<sup>−x</sup> → 0 für x → ∞ gilt lim<sub>x→∞</sub> f(x) = 0, die x-Achse ist waagrechte Asymptote. Für x → −∞ wächst (x + 1)e<sup>−x</sup> betragsmäßig über jede Schranke gegen −∞. Die Flächenbilanz von 0 bis b ist ∫₀<sup>b</sup> (x + 1)e<sup>−x</sup> dx = [−(x + 2)e<sup>−x</sup>]₀<sup>b</sup> = 2 − (b + 2)e<sup>−b</sup>.",
    rule:
      "Bestimme Definitionsmenge, Ableitungen, Null- und Randverhalten, dann Skizze und Fläche. Nutze Dominanzregeln für Grenzwerte und prüfe jedes Ergebnis im Sachkontext.",
    formulas: [
      { name: "Dominanz für Grenzwerte", html: "lim<sub>x→∞</sub> x·e<sup>−x</sup> = 0, lim<sub>x→∞</sub> ln(x)/x = 0", quantities: "e-Funktion dominiert Potenzen, Potenzen dominieren ln" },
      { name: "Waagrechte Asymptote", html: "lim<sub>x→±∞</sub> f(x) = c ⇒ y = c", quantities: "bei endlichem Grenzwert c" },
      { name: "Senkrechte Asymptote", html: "lim<sub>x→x₀</sub> |f(x)| = ∞ ⇒ x = x₀", quantities: "an einer Definitionslücke x₀" },
      { name: "Flächenbilanz", html: "∫<sub>a</sub><sup>b</sup> f(x) dx", quantities: "oberhalb der x-Achse positiv, unterhalb negativ" },
    ],
    quiz: {
      question: "Welchen Grenzwert hat (x + 1)·e^(−x) für x gegen unendlich?",
      options: [
        "0, weil die e-Funktion mit negativem Exponenten schneller fällt als x wächst.",
        "1, weil x + 1 gegen 1 strebt.",
        "Unendlich, weil x + 1 unbegrenzt wächst.",
        "−1, weil e^(−x) negativ wird.",
      ] as [string, string, string, string],
      explanation:
        "Für x gegen unendlich wächst x + 1 linear, während e^(−x) gegen 0 fällt. Die Exponentialfunktion dominiert, deshalb geht das Produkt gegen 0.",
    },
    lab: {
      kind: "mixed-graph" as const,
      intro:
        "Wähle einen Funktionstyp und verändere die Parameter sowie x₀. Beobachte Funktionswert, Steigung und Krümmung und prüfe, wie sich Definitionsbereich und Verlauf ändern.",
    },
    exerciseFocus: 1,
  },
  {
    id: "t10b-gebrochenrational-kurvendiskussion",
    title: "Kurvendiskussion gebrochenrationaler Funktionen",
    subtitle: "Ableitungen, Extrem- und Wendepunkte, Graph im vorgegebenen Definitionsbereich",
    whyItMatters:
      "Viele Kennlinien sind Quotienten zweier Polynome. Wer ihre Äste, Extrema und Asymptoten berechnet, zeichnet den Graphen sicher und beurteilt das Modell.",
    explanation:
      "Für eine gebrochenrationale Funktion f(x) = z(x)/n(x) beginnst du mit der größtmöglichen Definitionsmenge: Die Nullstellen des Nenners sind Definitionslücken. Kürzt man gemeinsame Faktoren, entstehen hebbare Lücken; bleibt eine Nennernullstelle übrig, liegt eine Polstelle mit senkrechter Asymptote vor. Das Verhalten für x gegen ±∞ liefert die waagrechte Asymptote (Zählergrad kleiner oder gleich Nennergrad) oder die schräge Asymptote aus der Polynomdivision (Zählergrad = Nennergrad + 1). Die Ableitungen bildest du mit der Quotientenregel, gegebenenfalls zusätzlich mit Produkt- und Kettenregel. Die Nullstellen von f′ sind Kandidaten für Extrem- und Terrassenpunkte; das Vorzeichen von f′ zeigt das Steigungsverhalten. Die Nullstellen von f″ sind Kandidaten für Wendepunkte; das Vorzeichen von f″ zeigt das Krümmungsverhalten (f″ > 0 linksgekrümmt, f″ < 0 rechtsgekrümmt). Die Wertemenge erhältst du aus den Extrema und dem Verhalten an Polstellen und Asymptoten. Flächeninhalte zwischen Graph und x-Achse berechnest du mit bestimmten Integralen, wobei Flächen unterhalb der Achse negativ in die Bilanz eingehen. Den Graphen zeichnest du in einem vorgegebenen Definitionsbereich: Asymptoten gestrichelt eintragen, Nullstellen, Extrem- und Wendepunkte markieren, die Äste mit dem Vorzeichen von f′ und f″ in die richtige Richtung legen und wenige Funktionswerte ergänzen.",
    example:
      "Für f(x) = x²/(x − 2) ist 𝔻 = ℝ \\ {2}. Die Quotientenregel liefert f′(x) = (2x·(x − 2) − x²)/(x − 2)² = x(x − 4)/(x − 2)². Wegen des positiven Nenners entscheidet der Zähler: f′ > 0 für x < 0 und für x > 4, f′ < 0 für 0 < x < 4 mit Ausnahme der Polstelle. Also liegt bei x = 0 ein Hochpunkt H(0 | 0) und bei x = 4 ein Tiefpunkt T(4 | 8). Die zweite Ableitung ist f″(x) = 8/(x − 2)³; sie wird nie null, also gibt es keine Wendepunkte. Für x < 2 ist f″ < 0 (rechtsgekrümmt), für x > 2 ist f″ > 0 (linksgekrümmt). Polynomdivision ergibt f(x) = x + 2 + 4/(x − 2); damit ist y = x + 2 schräge Asymptote und x = 2 senkrechte Asymptote. Die Wertemenge ist 𝕎 = (−∞; 0] ∪ [8; ∞).",
    rule:
      "Definitionsmenge, Polstellen und Asymptoten zuerst, dann f′ und f″ mit der Quotientenregel. Die Vorzeichen von f′ und f″ liefern Steigungs- und Krümmungsverhalten; Extrema, Wendepunkte und Wertemenge folgen daraus. Den Graphen im vorgegebenen Definitionsbereich mit Asymptoten und markanten Punkten zeichnen.",
    formulas: [
      { name: "Quotientenregel", html: "f′(x) = (z′(x)·n(x) − z(x)·n′(x))/(n(x))²", quantities: "für f(x) = z(x)/n(x)" },
      { name: "Schräge Asymptote", html: "f(x) = m·x + b + r(x)/n(x) ⇒ y = m·x + b", quantities: "Zählergrad = Nennergrad + 1, r(x)/n(x) geht gegen null" },
      { name: "Krümmung", html: "f″(x) > 0: linksgekrümmt; f″(x) < 0: rechtsgekrümmt", quantities: "Vorzeichen der zweiten Ableitung" },
      { name: "Wertemenge", html: "𝕎 = (−∞; 0] ∪ [8; ∞)", quantities: "für f(x) = x²/(x − 2)" },
    ],
    quiz: {
      question: "Welche Aussage über f(x) = x²/(x − 2) ist richtig?",
      options: [
        "Der Graph hat bei x = 4 einen Tiefpunkt T(4 | 8) und die schräge Asymptote y = x + 2.",
        "Der Graph hat bei x = 2 einen Wendepunkt, weil dort der Nenner null wird.",
        "Die Funktion besitzt keine Extrema, weil der Zählergrad größer als der Nennergrad ist.",
        "Die Wertemenge ist ganz ℝ, weil die Funktion für x gegen unendlich unbegrenzt wächst.",
      ] as [string, string, string, string],
      explanation:
        "f′(x) = x(x − 4)/(x − 2)² hat die Nullstellen 0 und 4. Bei x = 4 wechselt f′ von negativ zu positiv, also liegt dort ein Tiefpunkt mit f(4) = 8. Die Polynomdivision liefert f(x) = x + 2 + 4/(x − 2) und damit die schräge Asymptote y = x + 2. Bei x = 2 liegt eine Polstelle und kein Wendepunkt.",
    },
    lab: {
      kind: "rational-graph" as const,
      intro:
        "Verändere Zähler- und Nennerparameter sowie die Stelle x₀. Beobachte Polstelle, waagrechte Asymptote, Funktionswert und Steigung und suche Stellen mit betragsmäßig kleiner Steigung.",
    },
    exerciseFocus: 0,
  },
];

export const STAGE_T4: Stage = {
  id: STAGE_ID,
  stageNumber: 4,
  track: "T",
  title: "Anwendung der Differenzial- und Integralrechnung",
  subtitle: "Rotationskörper, verknüpfte und gebrochenrationale Funktionen, Graphen",
  icon: "🌀",
  accent: "#8a5a9e",
  badgeTitle: "Körper und Kurven",
  lehrplanLabel: "M13 LB 4 (T) · ca. 16 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
