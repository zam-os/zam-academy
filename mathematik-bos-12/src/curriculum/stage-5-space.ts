import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-5-raumgeometrie";
const track = ["T"] as const;
const label = "M12 LB 5 (T)";

const specs = [
  {
    id: "r1-gerade",
    title: "Geraden im Raum",
    subtitle: "Stützpunkt, Richtungsvektor und Parameterform",
    explanation:
      "Eine Gerade im Raum hat die Parameterform g: X⃗ = A⃗ + t · u⃗. A⃗ führt zu einem Stützpunkt, u⃗ gibt die Richtung. Jedes reelle t erzeugt genau einen Punkt der Geraden.",
    example:
      "Durch P(1 | −2 | 3) in Richtung u⃗ = (2 | 1 | −4) gilt g: X⃗ = (1 | −2 | 3) + t(2 | 1 | −4). Für t = 2 erhältst du Q(5 | 0 | −5).",
    rule:
      "Punkt plus Parameter mal Richtungsvektor: X⃗ = A⃗ + t · u⃗.",
    formulas: [
      { name: "Geradengleichung", html: "g: X⃗ = A⃗ + t · u⃗", quantities: "A Stützpunkt, u⃗ ≠ 0 Richtungsvektor, t ∈ ℝ" },
      { name: "Punkt auf g", html: "t = (x₁ − a₁) : u₁", quantities: "alle drei Koordinaten müssen mit demselben t passen" },
    ],
    quiz: {
      question: "Welche geometrische Bedeutung hat ein Vielfaches des Richtungsvektors?",
      options: [
        "Es verschiebt den Stützpunkt entlang der Geraden.",
        "Es verändert immer den Stützpunkt.",
        "Es erzeugt stets einen Normalenvektor zur Geraden.",
        "Es legt eine Ebene fest.",
      ] as [string, string, string, string],
      explanation: "Jeder Wert t liefert einen Punkt auf derselben durch den Richtungsvektor festgelegten Geraden.",
    },
    exerciseFocus: 2,
  },
  {
    id: "r2-ebene-parameterform",
    title: "Ebenen in Parameterform",
    subtitle: "Stützpunkt und zwei nicht kollineare Spannvektoren",
    explanation:
      "Eine Ebene wird durch einen Stützpunkt A und zwei linear unabhängige Spannvektoren u⃗ und v⃗ erzeugt: E: X⃗ = A⃗ + r u⃗ + s v⃗. Zusammen mit allen r, s ∈ ℝ bilden die Linearkombinationen die ganze Ebene.",
    example:
      "E: X⃗ = (1 | 0 | 2) + r(2 | 1 | 0) + s(−1 | 0 | 3) enthält den Stützpunkt A und für r = 1, s = 2 den Punkt (1 + 2 − 2 | 1 | 2 + 6) = (1 | 1 | 8).",
    rule:
      "Zwei Spannvektoren erzeugen eine Ebene nur, wenn sie nicht parallel sind.",
    formulas: [
      { name: "Ebenengleichung", html: "E: X⃗ = A⃗ + r u⃗ + s v⃗", quantities: "u⃗ und v⃗ nicht kollinear; r, s ∈ ℝ" },
      { name: "Nicht kollinear", html: "u⃗ ≠ k v⃗", quantities: "für jedes k ∈ ℝ" },
    ],
    quiz: {
      question: "Wann erzeugen zwei Spannvektoren keine Ebene?",
      options: [
        "Wenn sie kollinear sind.",
        "Wenn sie denselben Nullpunkt haben.",
        "Wenn beide orthogonal sind.",
        "Wenn ihre Beträge verschieden sind.",
      ] as [string, string, string, string],
      explanation: "Kollineare Vektoren spannen nur eine Richtung, daher höchstens eine Gerade.",
    },
    exerciseFocus: 0,
  },
  {
    id: "r3-ebenenformen",
    title: "Normalen- und Koordinatenform",
    subtitle: "Skalarprodukt und Ebenengleichung umformen",
    explanation:
      "Ein Normalenvektor n⃗ steht senkrecht auf der Ebene. In Normalenform gilt n⃗ · (X⃗ − A⃗) = 0. Ausmultipliziert entsteht die Koordinatenform n₁x₁ + n₂x₂ + n₃x₃ = d.",
    example:
      "Mit A(1 | 2 | 0) und n⃗ = (2 | −1 | 3) lautet die Ebene 2(x − 1) − (y − 2) + 3z = 0. Ausmultipliziert ergibt 2x − y + 3z = 0.",
    rule:
      "Normalenvektor mal Verbindungsvektor muss 0 sein. Ausmultiplizieren liefert die Koordinatenform.",
    formulas: [
      { name: "Normalenform", html: "n⃗ · (X⃗ − A⃗) = 0", quantities: "n⃗ steht senkrecht auf E" },
      { name: "Koordinatenform", html: "n₁x + n₂y + n₃z = d", quantities: "Koeffizienten bilden n⃗" },
    ],
    quiz: {
      question: "Welcher Normalenvektor gehört zu 2x − 3y + z = 7?",
      options: [
        "(2 | −3 | 1).",
        "(2 | 3 | −1).",
        "(7 | 0 | 0).",
        "(−3 | 1 | 2).",
      ] as [string, string, string, string],
      explanation: "In der Koordinatenform stehen die Komponenten des Normalenvektors als Koeffizienten.",
    },
    exerciseFocus: 0,
  },
  {
    id: "r4-besondere-lage-schraegbild",
    title: "Besondere Lage im Koordinatensystem",
    subtitle: "Parallelität zu Achsen und Koordinatenebenen, Schrägbild",
    explanation:
      "In einer Parametergleichung erkennst du besondere Lagen an Nullkomponenten. Fehlt in der Koordinatenform z, steht der zugehörige Normalenvektor senkrecht zur z-Achse; die Ebene ist parallel zur z-Achse. Ein Schrägbild zeigt die räumliche Lage schematisch.",
    example:
      "E: 2x + 3y = 6 enthält keine z-Komponente. Damit ist E parallel zur z-Achse. Die x-Achse wird bei (3 | 0 | 0) getroffen, die y-Achse bei (0 | 2 | 0).",
    rule:
      "Fehlende Variable in der Ebenengleichung bedeutet Parallelität der Ebene zur gleichnamigen Achse.",
    formulas: [
      { name: "Parallel zur z-Achse", html: "a x + b y = d", quantities: "Koeffizient von z ist 0" },
      { name: "Koordinatenebene", html: "xy-Ebene: z = 0", quantities: "entsprechend x = 0 und y = 0" },
    ],
    quiz: {
      question: "Zu welcher Achse ist E: 4x − z = 8 parallel?",
      options: [
        "Zur y-Achse.",
        "Zur x-Achse.",
        "Zur z-Achse.",
        "Zu keiner Koordinatenachse.",
      ] as [string, string, string, string],
      explanation: "Die y-Koordinate kommt nicht vor; folglich darf y beliebig verändert werden, ohne E zu verlassen.",
    },
    exerciseFocus: 1,
  },
  {
    id: "r5-lage-schnitt",
    title: "Lagebeziehungen, Schnittmengen und Winkel",
    subtitle: "Gerade–Gerade, Gerade–Ebene und Ebene–Ebene",
    explanation:
      "Vergleiche Richtungsvektoren und löse das Gleichungssystem der Parameter. Bei Geraden unterscheidest du identisch, echt parallel, schneidend oder windschief. Für Gerade–Ebene entsteht ein Punkt, die Gerade liegt in der Ebene oder ist parallel.",
    example:
      "Setzt du g: (1 | 0 | 2) + t(2 | 1 | 1) in E: x + y − z = 0 ein, erhältst du 1 + 2t + t − (2 + t) = −1 + 2t = 0. Mit t = 1/2 liegt der Durchstoßpunkt bei (2 | 0,5 | 2,5).",
    rule:
      "Parameteransatz aufstellen, Gleichungen lösen, Anzahl und Bedeutung der Lösungen geometrisch deuten.",
    formulas: [
      { name: "Winkel zweier Richtungen", html: "cos α = |u⃗ · v⃗| : (|u⃗| · |v⃗|)", quantities: "kleiner Winkel zwischen den Objekten" },
      { name: "Schnittansatz", html: "g = h oder g in E", quantities: "liefert Parameter als Lösungssystem" },
    ],
    quiz: {
      question: "Wann sind zwei Geraden im Raum windschief?",
      options: [
        "Wenn sie nicht parallel sind und keinen Schnittpunkt haben.",
        "Wenn sie dieselbe Richtung haben.",
        "Wenn sie sich schneiden.",
        "Wenn eine den Ursprung enthält.",
      ] as [string, string, string, string],
      explanation: "Windschief bedeutet: unterschiedliche Richtungen, aber kein gemeinsamer Punkt.",
    },
    exerciseFocus: 1,
  },
  {
    id: "r6-abstand-spiegelung",
    title: "Lotfußpunkt, Abstände und Spiegelbilder",
    subtitle: "Orthogonalität als zentrale Bedingung",
    explanation:
      "Der kürzeste Abstand entsteht am Lotfußpunkt. Liegt F auf einer Geraden, muss (P − F) · u⃗ = 0 gelten. Bei einer Ebene verwendest du den Normalenvektor. Der Spiegelpunkt P* entsteht aus P* = P + 2(F − P).",
    example:
      "Für Q(3 | 4 | 2) und die xy-Ebene z = 0 liegt der Lotfußpunkt bei F(3 | 4 | 0). Der Abstand ist 2, der Spiegelpunkt Q*(3 | 4 | −2).",
    rule:
      "Finde zuerst den Lotfußpunkt; der Abstand ist |PF| und das Spiegelbild liegt doppelt so weit in derselben Lotrichtung.",
    formulas: [
      { name: "Lot zu Gerade", html: "(P⃗ − X⃗) · u⃗ = 0", quantities: "Verbindungsvektor steht senkrecht auf u⃗" },
      { name: "Spiegelpunkt", html: "P*⃗ = 2F⃗ − P⃗", quantities: "F ist Lotfußpunkt" },
    ],
    quiz: {
      question: "Wie erhältst du das Spiegelbild P* eines Punktes P an einer Ebene, wenn F der Lotfußpunkt ist?",
      options: [
        "P* = 2F − P.",
        "P* = P + F.",
        "P* = F − 2P.",
        "P* = 0⃗.",
      ] as [string, string, string, string],
      explanation: "F liegt in der Mitte der Strecke PP*. Daher ist F⃗ = (P⃗ + P*⃗) / 2.",
    },
    exerciseFocus: 0,
  },
  {
    id: "r7-modellierung-raum",
    title: "Situationen mit Geraden und Ebenen modellieren",
    subtitle: "Sichtlinien, Kanten, Flächen und kürzeste Wege",
    explanation:
      "Technische und räumliche Probleme werden durch Punkte, Richtungsvektoren, Ebenen und Abstände beschrieben. Zuerst legst du das Koordinatensystem fest, dann übersetzt du die Situation in Objektgleichungen. Auf einer geneigten Rampe bleiben bei einer vertikalen Messung x und y gleich. Der kürzeste Abstand verläuft entlang der Ebenennormalen.",
    example:
      "Eine Rampe liegt in E: z = 0,2x. Von P(0 | 1 | 4) führt das Lot in Richtung (0,2 | 0 | −1). Aus (0 | 1 | 4) + t(0,2 | 0 | −1) in E folgt 4 − t = 0,04t, also t = 4/1,04 ≈ 3,85. Der Lotfußpunkt ist damit (0,77 | 1 | 0,15).",
    rule:
      "Koordinatenwahl dokumentieren, Objekte benennen, gesuchte Beziehung analytisch lösen und die Antwort räumlich prüfen.",
    formulas: [
      { name: "Normalenrichtung", html: "ax + by + cz = d → n⃗ = (a | b | c)", quantities: "für Lotgerade zur Ebene" },
      { name: "Abstand", html: "d(P, E) = |n⃗ · P⃗ − d| : |n⃗|", quantities: "Punkt–Ebene" },
      { name: "Höhendifferenz", html: "Δz = z<sub>P</sub> − mx<sub>P</sub>", quantities: "Vertikale Messung bei E: z = mx" },
    ],
    quiz: {
      question: "Welches Vorgehen ist bei einer räumlichen Modellierungsaufgabe zuerst nötig?",
      options: [
        "Ein Koordinatensystem wählen und die beteiligten Objekte festlegen.",
        "Sofort den Abstand mit Zufallszahlen berechnen.",
        "Nur ein Schrägbild ohne Gleichungen zeichnen.",
        "Die Lösung raten und anschließend probieren.",
      ] as [string, string, string, string],
      explanation: "Ohne definierte Koordinaten und Objektgleichungen ist eine analytische Rechnung nicht eindeutig.",
    },
    exerciseFocus: 2,
  },
].map((spec) => ({
  ...spec,
  tracks: track,
  lehrplan: `${label}: ${spec.title}`,
  whyItMatters:
    "Geraden und Ebenen beschreiben Kanten, Bewegungen, Flächen und kürzeste Verbindungen in technischen räumlichen Modellen.",
  lab: {
    kind: "space-vectors" as const,
    intro:
      "Ziehe die beiden Richtungsvektoren in einer Projektion des Raums. Skalarprodukt, Länge und Parallelitätsanzeige unterstützen die Raumanschauung.",
  },
}));

export const STAGE_SPACE: Stage = {
  id: STAGE_ID,
  stageNumber: 5,
  title: "Geraden und Ebenen im Raum",
  subtitle: "Gleichungen, Lagebeziehungen, Abstände und Modelle",
  icon: "◇",
  accent: "#3578a8",
  badgeTitle: "Raum analytisch",
  lehrplanLabel: "M12 LB 5 (T)",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...spec.tracks] },
    ),
  ),
};
