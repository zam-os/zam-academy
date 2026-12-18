import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-n4-verknuepfte";
const tracks = ["NT"] as const;
const L = (topic: string) => `M13 LB 4 (NT): ${topic}`;

const specs = [
  {
    id: "n8-verknuepfte-kurvendiskussion",
    title: "Kurvendiskussion verknüpfter Exponential- und Logarithmusfunktionen",
    subtitle: "Eigenschaften ermitteln, begründen und Graphen skizzieren",
    whyItMatters:
      "In Naturwissenschaft und Technik heißen viele Modelle x·e^(−x) oder ln(x)/x. Eine vollständige Kurvendiskussion zeigt, wo Maxima, Wendepunkte und Asymptoten liegen.",
    explanation:
      "Ausgewählte verknüpfte und verkettete Funktionen entstehen durch Verknüpfen oder Verketten von Exponential- und Logarithmusfunktionen mit ganzrationalen oder gebrochenrationalen Funktionen, etwa f(x) = x²·e<sup>−x</sup>, g(x) = x·ln x oder h(x) = ln(x)/x. Zur Kurvendiskussion bestimmst du die größtmögliche Definitionsmenge, die Wertemenge, Achsensymmetrie zur y-Achse und Punktsymmetrie zum Koordinatenursprung, Schnittpunkte mit den Achsen, das Verhalten am Rand der Definitionsmenge und für x gegen ±∞ mit Dominanzregeln, die Ableitungen mit Produkt-, Quotienten- und Kettenregel, maximale Monotonie- und Krümmungsintervalle, relative und absolute Extrempunkte, Wendepunkte sowie Asymptoten. Bei einem Produkt aus Polynom und e<sup>ax</sup> dominiert die e-Funktion für x gegen die Richtung, in der |e<sup>ax</sup>| wächst: x²·e<sup>−x</sup> geht für x → ∞ gegen 0, für x → −∞ dagegen gegen +∞. Bei Quotienten mit ln x ist die Definitionsmenge auf x > 0 beschränkt; an der Grenze x → 0⁺ und für x → ∞ untersuchst du das Verhalten mit den Grenzwerten von ln. Aus den Ergebnissen skizzierst du einen geeigneten Ausschnitt des Graphen, markierst Extrem- und Wendepunkte und zeichnest Asymptoten ein. Eine Wertetabelle hilft bei der Kontrolle. Digitale Werkzeuge kannst du zur Kontrolle der Ableitungen und zur Darstellung nutzen.",
    example:
      "Für f(x) = x²·e<sup>−x</sup> ist 𝔻 = ℝ. Nullstelle ist x = 0 (doppelt, also Berührung der x-Achse); für alle x ≠ 0 ist f(x) > 0. Für x → ∞ gilt f(x) → 0 (e<sup>−x</sup> dominiert), für x → −∞ gilt f(x) → +∞. Mit Produktregel und Kettenregel folgt f′(x) = (2x − x²)e<sup>−x</sup> = x(2 − x)e<sup>−x</sup>. Nullstellen von f′ sind x = 0 und x = 2. Das Vorzeichen von f′ wird vom Faktor x(2 − x) bestimmt: Für x < 0 ist f′ < 0, zwischen 0 und 2 ist f′ > 0, für x > 2 ist f′ < 0. Also hat f bei x = 0 ein lokales Minimum T(0 | 0) und bei x = 2 ein lokales Maximum H(2 | 4/e²) ≈ H(2 | 0,541). Differenziert man f′ noch einmal, erhält man f″(x) = (x² − 4x + 2)e<sup>−x</sup> mit Nullstellen x = 2 ± √2; dort liegen die Wendepunkte. Die x-Achse ist waagrechte Asymptote für x → ∞. Die Wertemenge ist 𝕎 = [0; ∞), denn f ist nirgends negativ und wächst für x → −∞ unbeschränkt; der Hochpunkt bei x = 2 ist nur ein relatives Maximum.",
    rule:
      "Erst Definitionsmenge, Wertemenge und Symmetrie, dann Ableitungen mit Produkt-, Quotienten- und Kettenregel, Vorzeichen von f′ und f″ auswerten, Ränder mit Dominanzregeln untersuchen und zum Schluss Asymptoten und markante Punkte in die Skizze eintragen.",
    formulas: [
      { name: "Ableitung eines Produkts", html: "(u·v)′ = u′·v + u·v′", quantities: "z. B. f(x) = x²·e^(−x)" },
      { name: "Ableitung eines Quotienten", html: "(ln(x)/x)′ = (1 − ln x)/x²", quantities: "für x > 0" },
      { name: "Dominanzregel", html: "lim<sub>x→∞</sub> x<sup>n</sup>·e<sup>−x</sup> = 0 und lim<sub>x→∞</sub> ln(x)/x<sup>n</sup> = 0", quantities: "e-Funktion dominiert Potenzen, Potenzen dominieren ln" },
    ],
    quiz: {
      question: "Wie lautet die Ableitung von f(x) = x²·e^(−x)?",
      options: [
        "f′(x) = (2x − x²)·e^(−x), denn Produkt- und Kettenregel liefern 2x·e^(−x) + x²·(−e^(−x)).",
        "f′(x) = 2x·e^(−x), denn die e-Funktion bleibt unverändert.",
        "f′(x) = −x²·e^(−x), denn nur die innere Ableitung zählt.",
        "f′(x) = (2x + x²)·e^(−x), denn das Vorzeichen der Kettenregel bleibt positiv.",
      ] as [string, string, string, string],
      explanation:
        "Mit der Produktregel ist f′ = (x²)′·e^(−x) + x²·(e^(−x))′ = 2x·e^(−x) − x²·e^(−x) = (2x − x²)·e^(−x).",
    },
    lab: {
      kind: "mixed-graph" as const,
      intro:
        "Wähle einen verknüpften Funktionstyp und verändere die Parameter. Beobachte f(x₀), f′(x₀) und f″(x₀) und suche Stellen mit waagrechter Tangente oder Vorzeichenwechsel der Krümmung.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n9-verknuepfte-stammfunktion-flaeche",
    title: "Stammfunktionen und Flächen bei verknüpften Funktionen",
    subtitle: "Ableiten als Nachweis, partielle Integration und Flächenbilanz",
    whyItMatters:
      "Flächen unter Produkten aus Polynom und Exponentialfunktion oder unter Logarithmusfunktionen treten bei Arbeitsintegralen und Wahrscheinlichkeiten auf. Wie man Stammfunktionen findet, ist zentral.",
    explanation:
      "Eine Stammfunktion F einer verknüpften oder verketteten Funktion weist man nach, indem man F ableitet und zeigt, dass F′(x) = f(x) gilt. Umgekehrt findet man Stammfunktionen durch Integrationsverfahren: Bei Produkten aus Polynom und e<sup>x</sup> oder ln x hilft die partielle Integration, bei verketteten Termen wie e<sup>g(x)</sup>·g′(x) die Substitution. Typische Beispiele sind ∫ x·e<sup>x</sup> dx = (x − 1)e<sup>x</sup> + C, ∫ x²·e<sup>−x</sup> dx = −(x² + 2x + 2)e<sup>−x</sup> + C, ∫ ln x dx = x·ln x − x + C und für x > 0 ∫ ln(x)/x dx = (1/2)(ln x)² + C durch Substitution u = ln x. Weitere Grundintegrale sind ∫ e<sup>ax+b</sup> dx = e<sup>ax+b</sup>/a + C für a ≠ 0 und ∫ f′(x)/f(x) dx = ln|f(x)| + C. Für x·ln x hilft die partielle Integration mit u = ln x und v′ = x: ∫ x·ln x dx = x²·ln x/2 − x²/4 + C. Mit diesen Stammfunktionen berechnest du bestimmte Integrale und damit Flächeninhalte und Flächenbilanzen zwischen Graph und x-Achse über einem abgeschlossenen Intervall. Bei Flächen unterhalb der x-Achse gibst du den Betrag an, wenn der geometrische Flächeninhalt gefragt ist; die Flächenbilanz berücksichtigt das Vorzeichen. Aufgaben prüfen oft beide Begriffe und verlangen eine Begründung der Wahl.",
    example:
      "Gesucht ist der Inhalt der Fläche zwischen dem Graphen von f(x) = x·e<sup>−x</sup> und der x-Achse über [0; 2]. Eine Stammfunktion ist F(x) = −(x + 1)e<sup>−x</sup>, denn F′(x) = −1·e<sup>−x</sup> + (x + 1)e<sup>−x</sup> = x·e<sup>−x</sup>. Da f(x) ≥ 0 auf [0; 2] ist, gilt A = ∫₀² x e<sup>−x</sup> dx = F(2) − F(0) = −3e<sup>−2</sup> − (−1) = 1 − 3e<sup>−2</sup> ≈ 0,594. Für f(x) = ln(x)/x auf [1; e] liefert die Substitution u = ln x mit du = dx/x die Stammfunktion F(x) = (ln x)²/2. Die Fläche ist ∫₁<sup>e</sup> ln(x)/x dx = [ (ln x)²/2 ]₁<sup>e</sup> = 1/2 − 0 = 0,5. Für das unbestimmte Integral ∫ x²·e<sup>−x</sup> dx bestätigt man durch Ableiten von −(x² + 2x + 2)e<sup>−x</sup>: Die Ableitung ergibt (−(2x + 2) + x² + 2x + 2)e<sup>−x</sup> = x²·e<sup>−x</sup>. Für f(x) = e<sup>2x+1</sup> ist F(x) = e<sup>2x+1</sup>/2 + C. Für g(x) = 2x/(x² + 1) liefert ∫ g(x) dx = ln(x² + 1) + C, weil der Zähler die Ableitung des Nenners ist. Und ∫₁<sup>e</sup> x·ln x dx = [x²·ln x/2 − x²/4]₁<sup>e</sup> = (e²/2 − e²/4) − (0 − 1/4) = e²/4 + 1/4 ≈ 2,097.",
    rule:
      "Stammfunktion durch Ableiten nachweisen; zum Finden partielle Integration, Substitution oder bekannte Grundintegrale wie ∫ e<sup>ax+b</sup> dx und ∫ f′/f dx nutzen. Flächeninhalte sind Beträge der Flächenbilanz; Grenzen und Vorzeichen sorgfältig prüfen.",
    formulas: [
      { name: "Partielle Integration", html: "∫ u·v′ dx = u·v − ∫ u′·v dx", quantities: "z. B. für x·e^x oder x²·e^(−x)" },
      { name: "Substitution mit ln", html: "∫ ln(x)/x dx = (1/2)·(ln x)² + C", quantities: "x > 0, u = ln x" },
      { name: "Stammfunktion von ln x", html: "∫ ln x dx = x·ln x − x + C", quantities: "x > 0" },
      { name: "Flächeninhalt", html: "A = |∫<sub>a</sub><sup>b</sup> f(x) dx|", quantities: "wenn die Fläche vollständig oberhalb oder unterhalb der x-Achse liegt" },
      { name: "Grundintegral e-Funktion", html: "∫ e<sup>ax+b</sup> dx = e<sup>ax+b</sup>/a + C", quantities: "a ≠ 0" },
      { name: "Logarithmisches Integral", html: "∫ f′(x)/f(x) dx = ln|f(x)| + C", quantities: "f(x) ≠ 0" },
      { name: "Stammfunktion von x·ln x", html: "∫ x·ln x dx = x²·ln x/2 − x²/4 + C", quantities: "x > 0, partielle Integration" },
    ],
    quiz: {
      question: "Welche Stammfunktion passt zu f(x) = x·e^(−x)?",
      options: [
        "F(x) = −(x + 1)·e^(−x) + C, denn abgeleitet ergibt sich x·e^(−x).",
        "F(x) = (x + 1)·e^(−x) + C, denn das Vorzeichen spielt beim Ableiten keine Rolle.",
        "F(x) = x²·e^(−x)/2 + C, denn die Potenzregel genügt.",
        "F(x) = −e^(−x) + C, denn x kürzt sich beim Ableiten.",
      ] as [string, string, string, string],
      explanation:
        "Ableiten von −(x + 1)e^(−x) mit der Produktregel liefert −1·e^(−x) + (x + 1)e^(−x) = x·e^(−x). Also ist F eine Stammfunktion.",
    },
    lab: {
      kind: "mixed-graph" as const,
      intro:
        "Wähle einen Funktionstyp und beobachte Funktionswert, Steigung und Krümmung. Prüfe an Stellen mit f(x₀) = 0 und Vorzeichenwechsel, wie sich Flächeninhalte und Flächenbilanzen zusammensetzen.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n10-verknuepfte-grenzwerte-modell",
    title: "Grenzwerte, Asymptoten und Modellanpassung",
    subtitle: "Verhalten an den Rändern beurteilen und Parameter bestimmen",
    whyItMatters:
      "Ein Modell taugt nur, wenn es das Langzeitverhalten und den Rand des sinnvollen Bereichs richtig beschreibt. Mit höchstens zwei Parametern passt du es an Messdaten an.",
    explanation:
      "Bei verknüpften Funktionen bestimmst du das Verhalten der Funktionswerte an den Rändern der Definitionsmenge rechnerisch und notierst es mit Limesschreibweise. An Definitionslücken wie x = 0 bei ln-Funktionen oder bei gebrochenrationalen Anteilen untersuchst du einseitige Grenzwerte; für x gegen ±∞ nutzt du Dominanzregeln: e<sup>ax</sup> wächst schneller als jede Potenz, ln x langsamer als jede positive Potenz. Daraus ergeben sich senkrechte oder waagrechte Asymptoten und die Art der Annäherung (von oben oder unten). Bei Modellen wie f(x) = (a + b·x)·e<sup>−cx</sup> oder f(x) = a·ln(x) + b beschreibt man eine Realsituation, etwa einen Medikamentenspiegel oder eine Pegelhöhe, und prüft die Eignung: Werden die Messwerte plausibel getroffen? Ist das Langzeitverhalten sinnvoll? Bleiben Funktionswerte im Sachbereich nichtnegativ? Oft sollen ein oder zwei Parameter aus Bedingungen wie einem Messwert, einer Nullstelle, einem Maximum oder dem langfristigen Grenzwert bestimmt werden. Bei Wachstums- und Zerfallsprozessen bestimmt man aus Kenngrößen wie Anfangsbestand und zwei Messwerten den Term N(t) = N₀·e<sup>kt</sup> und trifft damit Vorhersagen über die zeitliche Entwicklung, etwa die Verdopplungs- oder Halbwertszeit. Man setzt die Bedingungen als Gleichungen an, löst sie und prüft das angepasste Modell durch Einsetzen und durch Untersuchung der relevanten Eigenschaften. Die Ergebnisse werden im Sachkontext mit Einheiten gedeutet.",
    example:
      "Der Wirkstoffspiegel nach einer Tablette wird durch f(t) = a·t·e<sup>−bt</sup> mit t ≥ 0 modelliert (t in Stunden, f in mg/l). Nach 1 Stunde werden 2 mg/l gemessen, nach 4 Stunden noch 0,5 mg/l. Aus f(1) = a·e<sup>−b</sup> = 2 und f(4) = 4a·e<sup>−4b</sup> = 0,5 folgt durch Division 4·e<sup>−3b</sup> = 0,25, also e<sup>−3b</sup> = 0,0625 und b = ln 16 / 3 ≈ 0,924. Dann ist a = 2·e<sup>b</sup> ≈ 5,04. Das Modell f(t) = 5,04·t·e<sup>−0,924t</sup> hat den Grenzwert lim<sub>t→∞</sub> f(t) = 0, denn die e-Funktion dominiert t. Die maximale Konzentration liegt dort, wo f′(t) = a(1 − bt)e<sup>−bt</sup> = 0 ist, also bei t = 1/b ≈ 1,08 Stunden, mit f(1/b) = a/(b·e) ≈ 2,01 mg/l. Das Langzeitverhalten f(t) → 0 ist sachlich sinnvoll, weil der Wirkstoff abgebaut wird. Ein Bestand wächst in 6 Jahren von 200 auf 500 Stück. Mit N(t) = N₀·e<sup>kt</sup> gilt N₀ = 200 und 500 = 200·e<sup>6k</sup>, also e<sup>6k</sup> = 2,5 und k = ln 2,5/6 ≈ 0,153. Die Verdopplungszeit ist t = ln 2/k ≈ 4,54 Jahre.",
    rule:
      "Ränder der Definitionsmenge mit Limesschreibweise und Dominanzregeln untersuchen, Asymptoten angeben und ein Modell durch Anpassen von höchstens zwei Parametern und Prüfen der Sachbedingungen beurteilen; Wachstums- und Zerfallsmodelle N(t) = N₀·e<sup>kt</sup> aus Kenngrößen bestimmen.",
    formulas: [
      { name: "Grenzwert mit Dominanz", html: "lim<sub>t→∞</sub> t·e<sup>−bt</sup> = 0 für b > 0", quantities: "e-Funktion dominiert den polynomialen Faktor" },
      { name: "Grenzwert an der Lücke", html: "lim<sub>x→0⁺</sub> ln x = −∞", quantities: "senkrechte Asymptote x = 0" },
      { name: "Modell mit zwei Parametern", html: "f(t) = a·t·e<sup>−bt</sup>", quantities: "a und b aus zwei Messwerten bestimmen" },
      { name: "Wachstumsmodell", html: "N(t) = N₀·e<sup>kt</sup>", quantities: "N₀ Anfangsbestand, k Wachstumskonstante" },
      { name: "Verdopplungszeit", html: "t = ln 2/k", quantities: "k > 0" },
    ],
    quiz: {
      question: "Welches Langzeitverhalten hat f(t) = a·t·e^(−bt) für t gegen unendlich mit a > 0 und b > 0?",
      options: [
        "f(t) geht gegen 0, weil e^(−bt) schneller fällt als t wächst.",
        "f(t) geht gegen unendlich, weil t unbegrenzt wächst.",
        "f(t) bleibt konstant auf dem Wert a.",
        "f(t) geht gegen −unendlich, weil der Exponent negativ ist.",
      ] as [string, string, string, string],
      explanation:
        "Für große t dominiert die fallende Exponentialfunktion e^(−bt) gegenüber dem linearen Faktor t. Daher strebt das Produkt t·e^(−bt) gegen 0.",
    },
    lab: {
      kind: "mixed-graph" as const,
      intro:
        "Wähle einen Funktionstyp und verändere die Parameter. Beobachte, wie sich f(x₀), f′(x₀) und f″(x₀) ändern, und prüfe Randverhalten und Vorzeichen im Definitionsbereich.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_N4: Stage = {
  id: STAGE_ID,
  stageNumber: 4,
  track: "NT",
  title: "Kurvendiskussion verknüpfter und verketteter Funktionen",
  subtitle: "Exponential- und Logarithmusfunktionen verknüpft mit rationalen Funktionen",
  icon: "📈",
  accent: "#9a6a2f",
  badgeTitle: "Kurven beurteilen",
  lehrplanLabel: "M13 LB 4 (NT) · ca. 30 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
