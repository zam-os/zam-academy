import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t3-integrationsverfahren";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 3 (T): ${topic}`;

const specs = [
  {
    id: "t6-partielle-integration",
    title: "Partielle Integration",
    subtitle: "Produkte geschickt integrieren",
    whyItMatters:
      "Viele Änderungsraten sind Produkte zweier Faktoren, etwa eine wachsende Menge mal eine veränderliche Rate. Die partielle Integration macht solche Produkte integrierbar.",
    explanation:
      "Die Produktregel der Differentiation liefert (u·v)′ = u′·v + u·v′. Integriert man beide Seiten, entsteht die Formel der partiellen Integration: ∫ u(x)·v′(x) dx = u(x)·v(x) − ∫ u′(x)·v(x) dx. Für bestimmte Integrale gilt entsprechend ∫<sub>a</sub><sup>b</sup> u·v′ dx = [u·v]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> u′·v dx. Man wählt u so, dass u′ einfacher wird, und v′ so, dass v leicht zu bilden ist. Bewährt ist die Wahl u = Polynom oder u = ln x bei Produkten mit e<sup>x</sup>, x oder trigonometrischen Faktoren. Manchmal muss man die Formel mehrfach anwenden oder nach dem gesuchten Integral auflösen.",
    example:
      "Gesucht ist ∫₀¹ x·e<sup>x</sup> dx. Mit u(x) = x und v′(x) = e<sup>x</sup> sind u′(x) = 1 und v(x) = e<sup>x</sup>. Dann gilt ∫₀¹ x e<sup>x</sup> dx = [x·e<sup>x</sup>]₀¹ − ∫₀¹ 1·e<sup>x</sup> dx = (1·e − 0) − [e<sup>x</sup>]₀¹ = e − (e − 1) = 1. Für ∫ ln x dx wählt man u = ln x und v′ = 1; mit u′ = 1/x und v = x folgt ∫ ln x dx = x·ln x − ∫ 1 dx = x·ln x − x + C.",
    rule:
      "Partielle Integration ist die Produktregel rückwärts: ∫ u·v′ dx = u·v − ∫ u′·v dx. Wähle u so, dass u′ einfacher wird, und v′ so, dass v′ einfach zu integrieren ist.",
    formulas: [
      { name: "Partielle Integration", html: "∫ u(x)·v′(x) dx = u(x)·v(x) − ∫ u′(x)·v(x) dx", quantities: "u und v sind differenzierbare Funktionen" },
      { name: "Bestimmtes Integral", html: "∫<sub>a</sub><sup>b</sup> u·v′ dx = [u·v]<sub>a</sub><sup>b</sup> − ∫<sub>a</sub><sup>b</sup> u′·v dx", quantities: "Grenzen werden nur beim ersten Term eingesetzt" },
      { name: "Stammfunktion von ln x", html: "∫ ln x dx = x·ln x − x + C", quantities: "für x > 0" },
    ],
    quiz: {
      question: "Welche Wahl von u und v′ ist für ∫ x·e^x dx am geschicktesten?",
      options: [
        "u = x und v′ = e^x, denn dann wird u′ = 1 und das Restintegral einfacher.",
        "u = e^x und v′ = x, denn e^x ist leicht abzuleiten.",
        "u = x·e^x und v′ = 1, denn dann entsteht nur ein Integral.",
        "u = 1 und v′ = x·e^x, denn Konstantes fällt beim Ableiten weg.",
      ] as [string, string, string, string],
      explanation:
        "Mit u = x wird u′ = 1, und v = e^x ist leicht zu bilden. Das Restintegral ∫ 1·e^x dx lässt sich direkt berechnen. Die umgekehrte Wahl würde das Integral verkomplizieren.",
    },
    lab: {
      kind: "area-lab" as const,
      intro:
        "Wähle den Integranden a·x·e^x oder a·ln(x) + b und verändere Grenzen und Parameter. Die Flächenbilanz zeigt das Ergebnis der partiellen Integration; verschiebe die Grenzen und beobachte das Vorzeichen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t7-substitution-partialbruch",
    title: "Substitution und Partialbruchzerlegung",
    subtitle: "Verkettete Integranden und gebrochenrationale Funktionen integrieren",
    whyItMatters:
      "Viele Integranden sind verkettet oder gebrochenrational. Substitution und Partialbruchzerlegung führen sie auf Grundintegrale zurück.",
    explanation:
      "Bei der Integration durch Substitution ersetzt man einen inneren Term durch eine neue Variable: Ist u = g(x), so ist du = g′(x) dx, und es gilt ∫ f(g(x))·g′(x) dx = ∫ f(u) du. Bei einem bestimmten Integral werden auch die Grenzen umgerechnet: aus x = a wird u = g(a), aus x = b wird u = g(b). Die Integrationsgrenzen müssen nicht zurückgesetzt werden, wenn man direkt in u rechnet. Bei gebrochenrationalen Funktionen mit einfachen reellen Nennernullstellen zerlegt man den Integranden in Partialbrüche. Hat der Nenner die Nullstellen x₁ und x₂, setzt man zum Beispiel (px + q)/((x − x₁)(x − x₂)) = A/(x − x₁) + B/(x − x₂) und bestimmt A und B durch Koeffizientenvergleich oder Einsetzen der Nullstellen. Jeder Partialbruch wird mit ∫ 1/(x − c) dx = ln|x − c| + C integriert. Typische Grundintegrale wie ∫ e<sup>ax+b</sup> dx = (1/a)·e<sup>ax+b</sup> + C und ∫ 1/(ax + b) dx = (1/a)·ln|ax + b| + C stehen zusätzlich zur Verfügung. Drei Typen von unbestimmten Integralen kommen besonders häufig vor und lassen sich immer integralfrei darstellen. Erstens: ∫ f′(x)/f(x) dx = ln|f(x)| + C, denn mit u = f(x) ist du = f′(x) dx. Zweitens: ∫ (a·x + b)/(k·(x − c)<sup>n</sup>) dx mit k ≠ 0 und n ∈ ℕ. Du setzt u = x − c, dann wird der Zähler zu a·u + (a·c + b). Für n = 1 entsteht (1/k)·(a·u + (a·c + b)·ln|u|) + C, für n = 2 (1/k)·(a·ln|u| − (a·c + b)/u) + C und für n ≥ 3 (1/k)·(a·u<sup>2−n</sup>/(2 − n) + (a·c + b)·u<sup>1−n</sup>/(1 − n)) + C. Drittens: ∫ 1/(a·x² + b·x + c) dx mit a ≠ 0. Hier entscheidet die Diskriminante D = b² − 4ac. Für D < 0 liefert die quadratische Ergänzung (2/√(4ac − b²))·arctan((2a·x + b)/√(4ac − b²)) + C, für D > 0 zerlegst du den Integranden in zwei Partialbrüche, und für D = 0 gilt −1/(a·(x − x₀)) + C mit x₀ = −b/(2a).",
    example:
      "Substitution: ∫₀² 2x·e<sup>x²</sup> dx. Mit u = x² ist du = 2x dx; die Grenzen werden zu u = 0 und u = 4. Also gilt ∫₀² 2x e<sup>x²</sup> dx = ∫₀⁴ e<sup>u</sup> du = [e<sup>u</sup>]₀⁴ = e⁴ − 1. Partialbruchzerlegung: Für (3x + 1)/((x − 1)(x + 2)) setzt man A/(x − 1) + B/(x + 2). Aus 3x + 1 = A(x + 2) + B(x − 1) folgt durch Einsetzen von x = 1: 4 = 3A, also A = 4/3, und für x = −2: −5 = −3B, also B = 5/3. Damit ist ∫ (3x + 1)/((x − 1)(x + 2)) dx = (4/3)·ln|x − 1| + (5/3)·ln|x + 2| + C. Zum zweiten Typ: ∫ (2x + 1)/(x − 3)² dx. Mit u = x − 3 wird der Zähler zu 2u + 7, also ∫ (2u + 7)/u² du = 2·ln|u| − 7/u + C = 2·ln|x − 3| − 7/(x − 3) + C. Zum dritten Typ: ∫ 1/(x² + 4) dx = (2/√16)·arctan(2x/4) + C = (1/2)·arctan(x/2) + C, denn hier ist D = 0 − 16 < 0.",
    rule:
      "Substitution: inneren Term u = g(x) setzen, du = g′(x) dx ersetzen und bei bestimmten Integralen die Grenzen mit umrechnen. Partialbruch: bei einfachen Nennernullstellen in A/(x − x₁) + B/(x − x₂) zerlegen und gliedweise logarithmisch integrieren. Die drei Typen f′/f, (ax + b)/(k·(x − c)^n) und 1/(ax² + bx + c) erkennst du am Aufbau des Integranden.",
    formulas: [
      { name: "Substitution", html: "∫ f(g(x))·g′(x) dx = ∫ f(u) du mit u = g(x)", quantities: "du = g′(x) dx" },
      { name: "Grenzen umrechnen", html: "∫<sub>a</sub><sup>b</sup> f(g(x))g′(x) dx = ∫<sub>g(a)</sub><sup>g(b)</sup> f(u) du", quantities: "bei bestimmten Integralen" },
      { name: "Partialbruchzerlegung", html: "(px + q)/((x − x₁)(x − x₂)) = A/(x − x₁) + B/(x − x₂)", quantities: "x₁ ≠ x₂, einfache reelle Nennernullstellen" },
      { name: "Logarithmisches Grundintegral", html: "∫ 1/(x − c) dx = ln|x − c| + C", quantities: "x ≠ c" },
      { name: "Typ f′/f", html: "∫ f′(x)/f(x) dx = ln|f(x)| + C", quantities: "f(x) ≠ 0; Substitution u = f(x)" },
      { name: "Typ (ax + b)/(k·(x − c)^n)", html: "∫ (a·x + b)/(k·(x − c)<sup>n</sup>) dx mit u = x − c", quantities: "k ≠ 0, n ∈ ℕ; der Zähler wird zu a·u + (a·c + b)" },
      { name: "Typ 1/(ax² + bx + c) bei D < 0", html: "∫ 1/(a·x² + b·x + c) dx = (2/√(4ac − b²))·arctan((2a·x + b)/√(4ac − b²)) + C", quantities: "a ≠ 0 und b² − 4ac < 0" },
    ],
    quiz: {
      question: "Welche Substitution passt für ∫ x·(x² + 1)⁴ dx?",
      options: [
        "u = x² + 1, denn dann ist du = 2x dx und x dx = du/2.",
        "u = x, denn x ist der äußere Faktor.",
        "u = (x² + 1)⁴, denn die Potenz ist der schwierigste Teil.",
        "u = x², denn dann verschwindet das x vollständig.",
      ] as [string, string, string, string],
      explanation:
        "Der innere Term ist x² + 1. Sein Ableitungsfaktor 2x unterscheidet sich nur um den Faktor 2 von x, sodass man x dx durch du/2 ersetzen kann.",
    },
    lab: {
      kind: "area-lab" as const,
      intro:
        "Wechsle zwischen den Integranden a·x/(x² + b), a/(x + b) und a/(x + b)². Die Flächenbilanz über der gewählten Intervallbreite zeigt das Ergebnis von Substitution und Partialbruchzerlegung.",
    },
    exerciseFocus: 1,
  },
  {
    id: "t8-uneigentliche-integrale",
    title: "Uneigentliche Integrale",
    subtitle: "Unbegrenzte Flächen mit endlicher Maßzahl",
    whyItMatters:
      "In Wahrscheinlichkeiten und Naturwissenschaften entstehen Flächen, die bis ins Unendliche reichen. Entscheidend ist, ob ihre Maßzahl endlich bleibt.",
    explanation:
      "Ein uneigentliches Integral erster Art hat ein unbegrenztes Integrationsintervall, zum Beispiel ∫<sub>a</sub><sup>∞</sup> f(x) dx = lim<sub>B→∞</sub> ∫<sub>a</sub><sup>B</sup> f(x) dx. Ein uneigentliches Integral zweiter Art hat einen Integranden, der an einer Randstelle unbeschränkt wird, etwa ∫₀¹ 1/√x dx = lim<sub>ε→0+</sub> ∫<sub>ε</sub>¹ 1/√x dx. Man berechnet zunächst das Integral bis zu einer endlichen Grenze B beziehungsweise mit einer kleinen Aussparung ε und untersucht dann den Grenzwert. Existiert der Grenzwert als endliche Zahl, heißt das uneigentliche Integral konvergent und man nennt diesen Grenzwert den Wert des Integrals; andernfalls heißt es divergent. Beispiele: ∫₁<sup>∞</sup> 1/x² dx = lim<sub>B→∞</sub> (1 − 1/B) = 1 konvergiert. ∫₁<sup>∞</sup> 1/x dx = lim<sub>B→∞</sub> ln B divergiert. ∫₀¹ 1/√x dx = lim<sub>ε→0+</sub> 2(1 − √ε) = 2 konvergiert. Bei gebrochenrationalen Integranden mit Polstellen muss man an jeder Stelle innerhalb des Intervalls gesondert untersuchen; schon ein divergenter Teil macht das ganze Integral divergent.",
    example:
      "Das uneigentliche Integral ∫₁<sup>∞</sup> a/x² dx hat für a > 0 den Wert lim<sub>B→∞</sub> a·(1 − 1/B) = a. Für a = 2 ist der Flächeninhalt also 2, obwohl sich die Fläche unendlich weit nach rechts erstreckt. Dagegen ist ∫₁<sup>∞</sup> 1/x dx divergent, weil die Stammfunktion ln B für B gegen unendlich über jede Schranke wächst. Das Integral ∫₀¹ 1/√x dx = 2 ist ein konvergentes uneigentliches Integral zweiter Art.",
    rule:
      "Zuerst die endliche Grenze B oder ε einsetzen, dann den Grenzwert bilden. Konvergent heißt: Der Grenzwert ist eine endliche Zahl. Divergent heißt: Der Grenzwert existiert nicht als endliche Zahl.",
    formulas: [
      { name: "Uneigentliches Integral erster Art", html: "∫<sub>a</sub><sup>∞</sup> f(x) dx = lim<sub>B→∞</sub> ∫<sub>a</sub><sup>B</sup> f(x) dx", quantities: "unbegrenztes Intervall" },
      { name: "Uneigentliches Integral zweiter Art", html: "∫<sub>a</sub><sup>b</sup> f(x) dx = lim<sub>ε→0+</sub> ∫<sub>a+ε</sub><sup>b</sup> f(x) dx", quantities: "f wird bei a unbeschränkt" },
      { name: "Beispiel konvergent", html: "∫<sub>1</sub><sup>∞</sup> 1/x² dx = 1", quantities: "endliche Fläche trotz unendlichen Intervalls" },
      { name: "Beispiel divergent", html: "∫<sub>1</sub><sup>∞</sup> 1/x dx = lim<sub>B→∞</sub> ln B", quantities: "wächst über jede endliche Schranke" },
    ],
    quiz: {
      question: "Wie entscheidet man, ob das Integral von 1 bis unendlich über 1/x² dx konvergiert?",
      options: [
        "Man bildet den Grenzwert für B gegen unendlich von ∫ von 1 bis B über 1/x² dx = 1 − 1/B. Der Grenzwert ist 1, also konvergiert das Integral.",
        "Man setzt einfach B = ∞ ein und erhält 1/∞ = 0.",
        "Jedes Integral mit unendlicher oberer Grenze divergiert automatisch.",
        "Man berechnet nur den Integranden an der Stelle 1 und erhält 1.",
      ] as [string, string, string, string],
      explanation:
        "Bei uneigentlichen Integralen berechnet man zuerst das endliche Integral bis B und bildet danach den Grenzwert. Hier bleibt der Grenzwert 1 endlich, also liegt Konvergenz vor.",
    },
    lab: {
      kind: "improper-lab" as const,
      intro:
        "Wähle den Integranden a/x², a/x oder a/(x + 1)² und verschiebe die obere Grenze B. Beobachte, wie sich die Teilfläche dem Grenzwert nähert oder darüber hinaus wächst.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T3: Stage = {
  id: STAGE_ID,
  stageNumber: 3,
  track: "T",
  title: "Integralrechnung und Integrationsverfahren",
  subtitle: "Partielle Integration, Substitution, Partialbruch, uneigentliche Integrale",
  icon: "∫",
  accent: "#5e6fb0",
  badgeTitle: "Stammfunktionen finden",
  lehrplanLabel: "M13 LB 3 (T) · ca. 20 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
