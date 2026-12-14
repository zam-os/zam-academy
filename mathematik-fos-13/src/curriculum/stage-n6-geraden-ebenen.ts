import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-n6-geraden-ebenen";
const tracks = ["NT"] as const;
const L = (topic: string) => `M13 LB 6 (NT): ${topic}`;

const specs = [
  {
    id: "n18-geraden-ebenen-gleichungen",
    title: "Geraden und Ebenen im Raum",
    subtitle: "Parameterform, Normalenform und Koordinatenform",
    whyItMatters:
      "Räumliche Objekte werden erst berechenbar, wenn sie als Gleichung vorliegen. Ob Gerade, Ebene oder Lagebeziehung: Die passende Form erleichtert die Rechnung.",
    explanation:
      "Eine Gerade im dreidimensionalen Raum wird durch eine Parameterform beschrieben: g: x→ = p→ + t·u→ mit t ∈ ℝ. Dabei ist p→ der Ortsvektor eines Aufpunkts und u→ ≠ 0→ ein Richtungsvektor. Alle Punkte mit Parameter t liegen auf der Geraden. Eine Ebene kann ebenfalls in Parameterform angegeben werden: E: x→ = p→ + s·u→ + t·v→ mit s, t ∈ ℝ, wobei u→ und v→ nicht kollinear sind (sie spannen die Ebene auf). Aus der Parameterform erhält man einen Normalenvektor n→ durch das Kreuzprodukt n→ = u→ × v→. Mit ihm lautet die Normalenform (x→ − p→)·n→ = 0, also die Menge aller Punkte x→, deren Verbindungsvektor zum Aufpunkt senkrecht auf n→ steht. Ausmultiplizieren liefert die Koordinatenform n₁·x + n₂·y + n₃·z = d mit d = p→·n→. Umgekehrt kann man aus der Koordinatenform drei Punkte der Ebene bestimmen (etwa die Achsenschnittpunkte, wenn sie existieren) und daraus wiederum eine Parameterform aufstellen. Eine Gerade liegt in einer Ebene, wenn ihr Richtungsvektor senkrecht zum Normalenvektor steht und der Aufpunkt die Ebenengleichung erfüllt. Für den Winkel zwischen Gerade und Ebene gilt sin φ = |u→·n→|/(|u→|·|n→|); für zwei Ebenen ist der Schnittwinkel der (spitze) Winkel zwischen ihren Normalenvektoren. Besondere Lagen wie Parallelität zu Koordinatenachsen oder -ebenen liest man aus den Komponenten von Richtungs- und Normalenvektor ab.",
    example:
      "Gegeben ist die Gerade g: x→ = (1; 2; 0) + t·(2; −1; 3). Für t = 1 erhält man den Punkt (3; 1; 3), für t = −1 den Punkt (−1; 3; −3). Die Ebene durch p→ = (0; 1; 2) mit den Spannvektoren u→ = (1; 0; 1) und v→ = (0; 2; 1) hat den Normalenvektor u→ × v→ = (0·1 − 1·2; 1·0 − 1·1; 1·2 − 0·0) = (−2; −1; 2). Also ist die Normalenform (x→ − (0; 1; 2))·(−2; −1; 2) = 0. Ausmultipliziert ergibt sich −2x − y + 2z = −1·1 + 2·2 = 3 beziehungsweise 2x + y − 2z = −3. Probe mit p→: y = 1, z = 2 liefert 0 + 1 − 4 = −3, passt. Der Punkt (3; 1; 3) der Geraden liegt nicht in der Ebene, denn 2·3 + 1 − 2·3 = 1 ≠ −3.",
    rule:
      "Gerade: x→ = p→ + t·u→. Ebene: Parameterform mit zwei unabhängigen Spannvektoren, Normalenform (x→ − p→)·n→ = 0 mit n→ = u→ × v→, Koordinatenform n₁x + n₂y + n₃z = d.",
    formulas: [
      { name: "Gerade in Parameterform", html: "g: x→ = p→ + t·u→, t ∈ ℝ", quantities: "Aufpunkt p→, Richtungsvektor u→ ≠ 0→" },
      { name: "Ebene in Parameterform", html: "E: x→ = p→ + s·u→ + t·v→, s,t ∈ ℝ", quantities: "u→, v→ nicht kollinear" },
      { name: "Normalenform", html: "(x→ − p→) · n→ = 0", quantities: "n→ = u→ × v→ steht senkrecht auf der Ebene" },
      { name: "Koordinatenform", html: "n₁x + n₂y + n₃z = d", quantities: "d = p→ · n→" },
      { name: "Winkel Gerade–Ebene", html: "sin φ = |u→ · n→| / (|u→| · |n→|)", quantities: "0° ≤ φ ≤ 90°" },
    ],
    quiz: {
      question: "Wie erhält man aus den Spannvektoren u→ und v→ einer Ebene einen Normalenvektor?",
      options: [
        "Mit dem Kreuzprodukt n→ = u→ × v→.",
        "Mit der Summe n→ = u→ + v→.",
        "Mit dem Skalarprodukt n→ = u→ · v→.",
        "Mit der Differenz n→ = u→ − v→.",
      ] as [string, string, string, string],
      explanation:
        "Das Kreuzprodukt u→ × v→ steht senkrecht auf beiden Spannvektoren und damit senkrecht auf der von ihnen aufgespannten Ebene. Es ist daher ein Normalenvektor.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Stelle zwei Vektoren ein, die als Richtung und Normalenvektor oder als Spannvektoren dienen. Orthogonalität, Spannfläche und Betrag helfen, die Lage im Raum zu beurteilen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n19-lagebesonderheiten-schnitt",
    title: "Lagebeziehungen, Schnittmengen und Schnittwinkel",
    subtitle: "Geraden und Ebenen im Raum untersuchen",
    whyItMatters:
      "Ob zwei Geraden sich schneiden, parallel oder windschief sind, entscheidet über Schnittpunkte, Abstände und Konstruktionen. Systematische Lageuntersuchungen sparen Fehlannahmen.",
    explanation:
      "Geraden und Ebenen können besondere Lagen im kartesischen Koordinatensystem haben: Eine Gerade verläuft parallel zu einer Koordinatenachse, wenn ihr Richtungsvektor nur eine von null verschiedene Komponente hat; eine Ebene ist parallel zu einer Koordinatenebene, wenn ihr Normalenvektor nur eine Komponente besitzt (dann heißt sie Koordinatenebene, falls d = 0, sonst parallele Ebene). Im Schrägbild veranschaulicht man solche Lagen durch die Projektion der Koordinaten. Für die Lage zweier Geraden g und h prüft man zuerst die Richtungsvektoren: Sind sie kollinear, so sind die Geraden parallel oder identisch (letzteres, wenn der Aufpunkt der einen auf der anderen liegt). Sind die Richtungen nicht kollinear, setzt man die Parameterformen gleich und löst das entstehende Gleichungssystem. Hat es eine Lösung, schneiden sich die Geraden in einem Schnittpunkt; hat es keine Lösung, sind sie windschief (nicht parallel und schneiden sich nicht). Bei Gerade und Ebene setzt man die Geradengleichung in die Ebenengleichung ein: Ergibt sich genau ein Parameterwert, erhält man den Durchstoßpunkt; ergibt sich eine Gleichung ohne Lösung, ist die Gerade parallel zur Ebene (oder liegt nicht in ihr); ist die Gleichung für alle Parameter erfüllt, liegt die Gerade in der Ebene. Zwei Ebenen sind parallel oder identisch, wenn ihre Normalenvektoren kollinear sind; andernfalls schneiden sie sich in einer Schnittgeraden, die man durch Lösen des Gleichungssystems bestimmt. Achsenschnittpunkte einer Ebene erhält man, indem man zwei Koordinaten null setzt. Den Schnittwinkel zwischen zwei Geraden berechnet man mit ihren Richtungsvektoren über cos φ = |u→·v→|/(|u→||v→|) (spitzer Winkel); bei Gerade und Ebene gilt sin φ = |u→·n→|/(|u→||n→|), bei zwei Ebenen verwendet man die Normalenvektoren.",
    example:
      "Untersuche g: x→ = (1; 0; 2) + t·(1; 1; 0) und h: x→ = (3; 2; 0) + s·(0; 1; 1). Gleichsetzen liefert 1 + t = 3, t = 2 + s und 2 = s. Aus der dritten Gleichung s = 2, dann t = 4, und die erste Gleichung ergibt 1 + 4 = 5 ≠ 3. Es gibt keine Lösung, die Richtungen (1; 1; 0) und (0; 1; 1) sind nicht kollinear, also sind g und h windschief. Dagegen schneiden sich g: x→ = (1; 0; 2) + t·(1; 1; 0) und k: x→ = (3; 4; 2) + s·(0; −1; 0): Aus z = 2 folgt immer 2 = 2; y: t = 4 − s; x: 1 + t = 3, also t = 2 und s = 2. Der Schnittpunkt ist (3; 2; 2). Schnittwinkel von g und k: u→ = (1; 1; 0), v→ = (0; −1; 0), u→·v→ = −1, |u→||v→| = √2, also cos φ = |−1|/√2 ≈ 0,707 und φ = 45°. Für die Ebene E: 2x + y − z = 4 und die Gerade g: x→ = (0; 0; 0) + t·(1; 1; 1) erhält man 2t + t − t = 2t = 4, also t = 2 und den Durchstoßpunkt (2; 2; 2).",
    rule:
      "Lage untersuchen: Richtungen auf Kollinearität prüfen, dann gleichsetzen beziehungsweise in die Ebenengleichung einsetzen. Schnittwinkel über Beträge von Skalarprodukt und Beträgen berechnen, damit der spitze Winkel entsteht.",
    formulas: [
      { name: "Lage zweier Geraden", html: "kollinear ⇒ parallel oder identisch; sonst Gleichungssystem lösen", quantities: "Lösung: Schnittpunkt; keine Lösung: windschief" },
      { name: "Gerade und Ebene", html: "g in E einsetzen und den Parameter bestimmen", quantities: "eindeutige Lösung: Durchstoßpunkt; keine: parallel; alle: enthalten" },
      { name: "Schnittwinkel zweier Geraden", html: "cos φ = |u→ · v→| / (|u→| · |v→|)", quantities: "spitzer Winkel zwischen den Richtungen" },
      { name: "Schnittwinkel Gerade–Ebene", html: "sin φ = |u→ · n→| / (|u→| · |n→|)", quantities: "φ zwischen Gerade und Ebene" },
    ],
    quiz: {
      question: "Wie erkennt man bei zwei Geraden, ob sie windschief sind?",
      options: [
        "Die Richtungsvektoren sind nicht kollinear und das Gleichungssystem der Parameterformen hat keine Lösung.",
        "Die Richtungsvektoren sind kollinear und die Geraden haben verschiedene Aufpunkte.",
        "Die beiden Geraden haben verschiedene Richtungsvektoren, dann sind sie immer windschief.",
        "Die Geraden liegen in derselben Ebene wie die Koordinatenachsen.",
      ] as [string, string, string, string],
      explanation:
        "Windschief heißt weder parallel noch schneidend. Also dürfen die Richtungsvektoren nicht kollinear sein, und das Gleichsetzen der Geraden liefert keine Lösung.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Verändere die beiden Vektoren. Prüfe Kollinearität, Orthogonalität und Spannfläche und stelle so parallele, senkrechte und schräge Richtungen im Raum ein.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n20-lot-abstand-spiegelung-modell",
    title: "Lotfußpunkt, Abstand, Spiegelung und Modellierung",
    subtitle: "Abstände im Raum berechnen und Sachsituationen modellieren",
    whyItMatters:
      "Abstände von Punkten zu Geraden und Ebenen und Spiegelungen sind Grundlagen für Konstruktionen, Sicherheitsabstände und räumliche Modelle.",
    explanation:
      "Der Lotfußpunkt F eines Punktes P bezüglich einer Ebene E ist der Punkt auf E, für den der Vektor PF→ senkrecht auf E steht, also parallel zum Normalenvektor n→ ist. Mit der Koordinatenform n₁x + n₂y + n₃z = d und P(p₁ | p₂ | p₃) gilt für den Abstand d(P, E) = |n₁p₁ + n₂p₂ + n₃p₃ − d| / |n→|. Den Lotfußpunkt erhält man durch F = P − ((n→·p→ − d)/|n→|²)·n→, das Spiegelbild durch S = P − 2·((n→·p→ − d)/|n→|²)·n→. Bei einer Geraden g: x→ = a→ + t·u→ bestimmt man den Lotfußpunkt von P, indem man den Vektor (a→ + t·u→ − p→) senkrecht zu u→ setzt: (a→ + t·u→ − p→)·u→ = 0. Daraus folgt t und damit F und der Abstand |PF→|. Mit demselben Verfahren berechnet man Abstände paralleler Geraden oder Ebenen (einen Punkt der einen wählen), den Abstand einer zu einer Ebene parallelen Geraden und den Abstand zweier windschiefer Geraden (Hilfsebene durch die eine Gerade, die zur anderen Geraden parallel ist, und Abstand eines Punktes der anderen Geraden von dieser Ebene). Spiegelungen von Punkten und Geraden an Ebenen oder Geraden nutzt man für symmetrische Konstruktionen. In Modellierungsaufgaben übersetzt man eine Sachsituation in Punkte, Geraden und Ebenen: etwa die Neigung eines Daches als Ebene, den Verlauf eines Seils oder einer Antenne als Gerade und den gesuchten Abstand als Punkt-Ebene-Abstand. Die Zwischenergebnisse werden mit Einheiten berechnet und im Sachkontext gedeutet. Digitale Werkzeuge visualisieren Lagebeziehungen und kontrollieren die Rechnung, ersetzen aber nicht die Interpretation.",
    example:
      "Gegeben ist die Ebene E: x + y + z = 6 und der Punkt P(1 | 1 | 1). Dann ist n→ = (1; 1; 1), |n→| = √3 und n→·p→ − d = 1 + 1 + 1 − 6 = −3. Der Abstand ist |−3|/√3 = √3 ≈ 1,73. Der Lotfußpunkt ist F = P − (−3/3)·(1; 1; 1) = (1; 1; 1) + (1; 1; 1) = (2; 2; 2). Probe: F liegt in E, denn 2 + 2 + 2 = 6, und PF→ = (1; 1; 1) ist parallel zu n→. Das Spiegelbild von P an E ist S = P − 2·(−3/3)·(1; 1; 1) = (3; 3; 3); der Mittelpunkt von P und S ist F. Für den Abstand des Punktes P(1 | 1 | 1) von der Geraden g: x→ = (0; 0; 0) + t·(1; 0; 0) ist der Lotfußpunkt F(1 | 0 | 0), denn (1; 1; 1) − (1; 0; 0) = (0; 1; 1) steht senkrecht auf (1; 0; 0). Der Abstand ist |PF→| = √2 ≈ 1,41. Ein Dach als Ebene E: z = 4 − 0,5x beschreibt eine Höhe; der Abstand eines Antennenfußpunkts von dieser Ebene wird mit der Abstandsformel berechnet und in Metern gedeutet.",
    rule:
      "Abstand Punkt–Ebene: |n→·p→ − d|/|n→|. Lotfußpunkt durch Projektion entlang n→, Spiegelpunkt durch doppelte Projektion. Punkt–Gerade: Lotbedingung (F − P)·u→ = 0 lösen. In Sachsituationen Einheiten und Deutung prüfen.",
    formulas: [
      { name: "Abstand Punkt–Ebene", html: "d(P, E) = |n₁p₁ + n₂p₂ + n₃p₃ − d| / |n→|", quantities: "E in Koordinatenform n₁x + n₂y + n₃z = d" },
      { name: "Lotfußpunkt an der Ebene", html: "F = P − ((n→·p→ − d)/|n→|²)·n→", quantities: "Projektion von P entlang des Normalenvektors" },
      { name: "Spiegelpunkt an der Ebene", html: "S = P − 2·((n→·p→ − d)/|n→|²)·n→", quantities: "F ist der Mittelpunkt von P und S" },
      { name: "Lotbedingung an einer Geraden", html: "(a→ + t·u→ − p→) · u→ = 0", quantities: "bestimmt den Lotfußpunkt auf g: x→ = a→ + t·u→" },
    ],
    quiz: {
      question: "Welche Formel liefert den Abstand des Punktes P von der Ebene E: n₁x + n₂y + n₃z = d?",
      options: [
        "|n₁p₁ + n₂p₂ + n₃p₃ − d| geteilt durch |n→|.",
        "|n→ · p→| geteilt durch d.",
        "|p→| − d, ohne Betrag des Normalenvektors.",
        "Der Betrag des Kreuzprodukts aus p→ und n→.",
      ] as [string, string, string, string],
      explanation:
        "Setzt man P in die Normalenform ein, erhält man den vorzeichenbehafteten Abstand mal |n→|. Der Betrag geteilt durch |n→| ergibt den Abstand.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Verändere a→ und b→ als Orts- beziehungsweise Normalenvektor. Orthogonalität und Beträge zeigen, wie Lotvektoren und Abstände im Raum entstehen; prüfe Spiegelungen durch Vorzeichenwechsel.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_N6: Stage = {
  id: STAGE_ID,
  stageNumber: 6,
  track: "NT",
  title: "Geraden und Ebenen im dreidimensionalen Raum",
  subtitle: "Gleichungen, Lagebeziehungen, Winkel, Abstände und Spiegelungen",
  icon: "🧊",
  accent: "#3d8b8b",
  badgeTitle: "Raumgeometrie",
  lehrplanLabel: "M13 LB 6 (NT) · ca. 28 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
