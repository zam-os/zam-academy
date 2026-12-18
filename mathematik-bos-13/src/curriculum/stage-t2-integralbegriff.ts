import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t2-integralbegriff";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 2 (T): ${topic}`;

const specs = [
  {
    id: "t4-ober-untersumme",
    title: "Ober- und Untersumme",
    subtitle: "Flächeninhalte begrenzen und dem Integral annähern",
    whyItMatters:
      "Bevor ein Integral berechnet wird, muss klar sein, was es bedeutet: ein Grenzwert von immer feineren Rechtecksummen. So kontrollierst du Näherungen und verstehst Näherungsverfahren.",
    explanation:
      "Gegeben ist eine nichtnegative Funktion f auf einem abgeschlossenen Intervall [a; b]. Zerlegt man das Intervall in n gleich lange Teile der Breite Δx = (b − a)/n, erhält man Rechtecke über jedem Teilintervall. Die Untersumme U<sub>n</sub> nutzt den kleinsten Funktionswert, die Obersumme O<sub>n</sub> den größten Funktionswert auf jedem Teilintervall als Höhe. Für eine monoton steigende Funktion sind das der linke beziehungsweise rechte Randwert; allgemein bestimmst du die Summe der einzelnen Rechteckflächen. Mit jeder Verfeinerung gilt U<sub>n</sub> ≤ A ≤ O<sub>n</sub>, und die Differenz O<sub>n</sub> − U<sub>n</sub> wird kleiner. Diese Abschätzung mit Rechteckstreifen heißt Streifenmethode. Für f(x) = x² auf [0; 2] lässt sich der exakte Wert mit der Streifenbreite Δx = 2/n berechnen: O<sub>n</sub> = (4/3)·(n + 1)(2n + 1)/n² und U<sub>n</sub> = (4/3)·(n − 1)(2n − 1)/n². Lässt man die Streifenbreite gegen null gehen, also n gegen unendlich, streben beide Ausdrücke gegen 8/3; das ist die Maßzahl des Flächeninhalts. Für unendlich viele Summanden (n gegen unendlich) streben beide Summen gegen denselben Flächeninhalt A = ∫<sub>a</sub><sup>b</sup> f(x) dx, wenn f integrierbar ist. Digitale Werkzeuge berechnen diese Grenzwerte numerisch.",
    example:
      "Für f(x) = x² auf [0; 2] mit n = 4 Teilintervallen ist Δx = 0,5. Die linken Randwerte sind 0, 0,5, 1 und 1,5, also U₄ = 0,5 · (0 + 0,25 + 1 + 2,25) = 1,75. Die rechten Randwerte sind 0,5, 1, 1,5 und 2, also O₄ = 0,5 · (0,25 + 1 + 2,25 + 4) = 3,75. Der exakte Flächeninhalt beträgt ∫₀² x² dx = 8/3 ≈ 2,67 und liegt zwischen beiden Summen. Die allgemeinen Formeln liefern O₄ = (4/3)·5·9/16 = 3,75 und U₄ = (4/3)·3·7/16 = 1,75. Für n gegen unendlich gehen (4/3)·(n + 1)(2n + 1)/n² und (4/3)·(n − 1)(2n − 1)/n² beide gegen 8/3. Mit n = 100 wird die Lücke bereits sehr klein.",
    rule:
      "Untersumme und Obersumme schätzen denselben Flächeninhalt von unten und oben ein (Streifenmethode). Mit wachsendem n schrumpft ihre Differenz; der gemeinsame Grenzwert ist das Integral.",
    formulas: [
      { name: "Teilintervallbreite", html: "Δx = (b − a)/n", quantities: "n gleich lange Teilintervalle auf [a; b]" },
      { name: "Untersumme", html: "U<sub>n</sub> = Σ m<sub>i</sub> · Δx", quantities: "mᵢ ist der kleinste Funktionswert auf dem i-ten Teilintervall" },
      { name: "Obersumme", html: "O<sub>n</sub> = Σ M<sub>i</sub> · Δx", quantities: "Mᵢ ist der größte Funktionswert auf dem i-ten Teilintervall" },
      { name: "Grenzwert", html: "U<sub>n</sub> ≤ ∫<sub>a</sub><sup>b</sup> f(x) dx ≤ O<sub>n</sub>", quantities: "für jede Zerlegung und jede integrierbare Funktion" },
      { name: "Streifenmethode für x² auf [0; 2]", html: "O<sub>n</sub> = (4/3)·(n + 1)(2n + 1)/n², U<sub>n</sub> = (4/3)·(n − 1)(2n − 1)/n²", quantities: "Streifenbreite Δx = 2/n; beide Summen gehen gegen 8/3" },
    ],
    quiz: {
      question: "Warum nähern sich Untersumme und Obersumme demselben Flächeninhalt?",
      options: [
        "Die Differenz der Summen wird mit feinerer Zerlegung beliebig klein.",
        "Weil jede Funktion streng steigend ist.",
        "Weil die Obersumme immer doppelt so groß wie die Untersumme ist.",
        "Weil bei n Rechtecken nur die Randwerte zählen.",
      ] as [string, string, string, string],
      explanation:
        "Die Summen schließen den Flächeninhalt von unten und oben ein. Je feiner die Zerlegung, desto kleiner werden die Höhenunterschiede auf den Teilintervallen und damit die Differenz Oₙ − Uₙ.",
    },
    lab: {
      kind: "riemann-sum" as const,
      intro:
        "Verändere Funktion, Teilungszahl n und rechte Grenze. Vergleiche Unter- und Obersumme mit dem exakten Integralwert und beobachte, wie die Rechtecke die Fläche immer besser ausfüllen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t5-integralfunktion-hauptsatz",
    title: "Integralfunktion und Hauptsatz",
    subtitle: "F(x) = ∫ f(t) dt und der Zusammenhang mit der Ableitung",
    whyItMatters:
      "Der Hauptsatz verbindet Flächeninhalte mit Ableitungen. Damit kannst du Integralfunktionen untersuchen, ohne eine Stammfunktion zu kennen.",
    explanation:
      "Ist f auf einem Intervall stetig und a eine feste Zahl aus diesem Intervall, heißt F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt die Integralfunktion mit unterer Grenze a. Ihr Wert ist die orientierte Fläche zwischen dem Graphen von f und der x-Achse von a bis x: Flächen oberhalb der Achse zählen positiv, unterhalb negativ. Der Hauptsatz der Differenzial- und Integralrechnung besagt: F′(x) = f(x) für alle x im Intervall. Damit bestimmst du Eigenschaften des Graphen von F direkt aus f: F ist dort monoton steigend, wo f positiv ist, und fallend, wo f negativ ist. Extremstellen von F liegen an Vorzeichenwechseln von f, Wendestellen dort, wo f extremal ist. Nullstellen von F entsprechen Stellen, an denen die Flächenbilanz von a bis x null ist. Die Integralfunktion lässt sich integralfrei darstellen, wenn eine Stammfunktion A von f bekannt ist: F(x) = A(x) − A(a). Auch wenn kein elementarer Term für A existiert, etwa bei e<sup>−t²</sup>, gelten alle Aussagen über F über den Hauptsatz.",
    example:
      "Für f(t) = t² und a = 0 ist F(x) = ∫₀<sup>x</sup> t² dt = [t³/3]₀<sup>x</sup> = x³/3. Dann gilt F′(x) = x² = f(x). Da f(t) = t² ≥ 0 ist und nur bei t = 0 null wird, ist F auf ganz ℝ monoton steigend und hat bei x = 0 eine Terrassenstelle (waagrechte Tangente ohne Vorzeichenwechsel von F′). Für f(t) = 1/t und a = 1 erhält man F(x) = ln x für x > 0. Die Integralfunktion G(x) = ∫₀<sup>x</sup> e<sup>−t²</sup> dt hat keinen elementaren Funktionsterm, aber G′(x) = e<sup>−x²</sup> > 0, also ist G streng steigend.",
    rule:
      "Hauptsatz: F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt ⇒ F′(x) = f(x). Eigenschaften von F liest du aus dem Vorzeichen und Verlauf von f ab; integralfrei gilt F(x) = A(x) − A(a).",
    formulas: [
      { name: "Integralfunktion", html: "F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt", quantities: "orientierte Fläche von a bis x" },
      { name: "Hauptsatz", html: "F′(x) = f(x)", quantities: "f stetig auf dem betrachteten Intervall" },
      { name: "Integralfreie Darstellung", html: "F(x) = A(x) − A(a)", quantities: "A ist eine Stammfunktion von f" },
    ],
    quiz: {
      question: "Was folgt aus dem Hauptsatz für F(x) = ∫ von 2 bis x über f(t) dt, wenn f(t) > 0 für alle t gilt?",
      options: [
        "F′(x) = f(x) > 0, also ist F streng steigend.",
        "F ist konstant, weil die untere Grenze fest ist.",
        "F′(x) = 0 für alle x, weil f keine Nullstelle hat.",
        "F ist streng fallend, weil f positiv ist.",
      ] as [string, string, string, string],
      explanation:
        "Der Hauptsatz liefert F′(x) = f(x). Weil f überall positiv ist, ist die Ableitung von F positiv und F damit streng steigend.",
    },
    lab: {
      kind: "integral-function" as const,
      intro:
        "Verschiebe die untere Grenze und x₀ und den Integranden. Die Fläche zwischen Graph und Achse ist der Funktionswert F(x₀); f(x₀) zeigt die Steigung der Integralfunktion.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T2: Stage = {
  id: STAGE_ID,
  stageNumber: 2,
  track: "T",
  title: "Vertiefung des Integralbegriffs",
  subtitle: "Riemann-Summen, Integralfunktionen und Hauptsatz",
  icon: "🧮",
  accent: "#3b71a8",
  badgeTitle: "Fläche als Grenzwert",
  lehrplanLabel: "M13 LB 2 (T) · ca. 8 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
