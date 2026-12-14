import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-n5-produkte";
const tracks = ["NT"] as const;
const L = (topic: string) => `M13 LB 5 (NT): ${topic}`;

const specs = [
  {
    id: "n15-skalarprodukt-winkel-parameter",
    title: "Skalarprodukt, Winkel und Parameter",
    subtitle: "Orthogonalität und Längen mit dem Skalarprodukt untersuchen",
    whyItMatters:
      "Ob zwei Bauteile rechtwinklig zueinanderstehen oder eine Kraft eine bestimmte Wirkung hat, entscheidet das Skalarprodukt. Parametrisierte Vektoren liefern dabei Gleichungen.",
    explanation:
      "Das Skalarprodukt zweier Vektoren a→ = (x; y; z) und b→ = (u; v; w) ist die Zahl a→ · b→ = x·u + y·v + z·w. Es gelten das Kommutativgesetz a→·b→ = b→·a→, das gemischte Assoziativgesetz (r·a→)·b→ = r·(a→·b→) und das Distributivgesetz a→·(b→ + c→) = a→·b→ + a→·c→. Insbesondere ist a→·a→ = |a→|². Für den Winkel φ zwischen zwei vom Nullvektor verschiedenen Vektoren gilt cos φ = (a→·b→)/(|a→|·|b→|) und damit 0° ≤ φ ≤ 180°. Zwei Vektoren stehen genau dann senkrecht aufeinander (sind orthogonal), wenn a→·b→ = 0 ist. Das Skalarprodukt ist positiv bei spitzem Winkel, negativ bei stumpfem Winkel. Hängen die Koordinaten eines Vektors von einem linearen Parameter ab, etwa a→(t) = (t; 2t − 1; 3), so führt die Frage nach einem bestimmten Betrag auf |a→(t)|² = L², also eine quadratische Gleichung in t; die Frage nach Orthogonalität zu einem anderen Vektor liefert a→(t)·b→ = 0 und damit eine lineare oder quadratische Gleichung. Auch Winkelaufgaben mit Parameter werden so auf Gleichungen zurückgeführt. Alle Lösungen im Definitionsbereich angeben und bei quadratischen Gleichungen beide Vorzeichen prüfen.",
    example:
      "Für a→ = (1; 2; −2) und b→ = (2; −1; 0) ist a→·b→ = 1·2 + 2·(−1) + (−2)·0 = 2 − 2 + 0 = 0. Die Vektoren stehen also orthogonal zueinander. Ihre Beträge sind |a→| = √(1 + 4 + 4) = 3 und |b→| = √5, der Winkel beträgt 90°. Für a→ = (2; 0; 0) und b→ = (1; 1; 0) ist a→·b→ = 2 und |a→|·|b→| = 2·√2, also cos φ = 2/(2√2) = 1/√2 ≈ 0,707 und φ = 45°. Mit Parameter: Gesucht sind alle t, für die a→(t) = (t; 1; 2) orthogonal zu b→ = (3; t; −1) ist. Aus a→(t)·b→ = 3t + t − 2 = 4t − 2 = 0 folgt t = 0,5. Für |a→(t)| = 3 gilt t² + 1² + 2² = 9, also t² = 4 und t = ±2.",
    rule:
      "Skalarprodukt koordinatenweise multiplizieren und addieren. Orthogonal: a→·b→ = 0. Winkel: cos φ = (a→·b→)/(|a→||b→|). Mit linearem Parameter entsteht eine Gleichung in t, die alle gesuchten Werte liefert.",
    formulas: [
      { name: "Skalarprodukt", html: "a→ · b→ = x·u + y·v + z·w", quantities: "für a→ = (x; y; z), b→ = (u; v; w)" },
      { name: "Winkel", html: "cos φ = (a→ · b→) / (|a→| · |b→|)", quantities: "0° ≤ φ ≤ 180°" },
      { name: "Orthogonalität", html: "a→ ⊥ b→ ⇔ a→ · b→ = 0", quantities: "für vom Nullvektor verschiedene Vektoren" },
      { name: "Betrag quadratisch", html: "|a→|² = a→ · a→", quantities: "hilfreich für Gleichungen mit Parameter" },
    ],
    quiz: {
      question: "Für welchen Wert von t sind a→ = (t; 1; 0) und b→ = (2; t; 0) orthogonal?",
      options: [
        "Für t = 0, denn a→·b→ = 2t + t = 3t = 0.",
        "Für t = 1, denn dann sind beide Vektoren gleich lang.",
        "Für t = 2, denn dann ist die erste Komponente 2.",
        "Für kein t, denn orthogonale Vektoren müssen verschiedene Längen haben.",
      ] as [string, string, string, string],
      explanation:
        "Das Skalarprodukt ist t·2 + 1·t + 0·0 = 3t. Orthogonalität verlangt 3t = 0, also t = 0. Für t = 0 ist a→ = (0; 1; 0) und b→ = (2; 0; 0).",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Stelle a→ und b→ ein. Das Skalarprodukt zeigt, ob der Winkel spitz, recht oder stumpf ist; beobachte Norm und Spannfläche bei orthogonalen und parallelen Vektoren.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n16-kreuzprodukt-parameter",
    title: "Kreuzprodukt, Flächen und Parameter",
    subtitle: "Normalenvektoren, Spannflächen und Kollinearität",
    whyItMatters:
      "Mit dem Kreuzprodukt findest du Normalenvektoren für Ebenen und berechnest Flächeninhalte im Raum. Bei parameterabhängigen Vektoren entstehen Gleichungen für Flächen und Kollinearität.",
    explanation:
      "Das Kreuzprodukt (Vektorprodukt) zweier Vektoren a→ = (x; y; z) und b→ = (u; v; w) ist der Vektor a→ × b→ = (y·w − z·v; z·u − x·w; x·v − y·u). Er steht senkrecht auf a→ und auf b→ und ist deshalb ein Normalenvektor der von beiden aufgespannten Ebene. Es gelten das Antikommutativgesetz a→ × b→ = −(b→ × a→), (r·a→) × b→ = r·(a→ × b→) und das Distributivgesetz. Der Betrag |a→ × b→| ist der Flächeninhalt des Parallelogramms, das von a→ und b→ aufgespannt wird; der Flächeninhalt eines Dreiecks mit den Seitenvektoren a→ und b→ ist die Hälfte davon. Zwei vom Nullvektor verschiedene Vektoren sind genau dann kollinear (parallel), wenn a→ × b→ = 0→ ist. Hängen die Koordinaten eines Vektors von einem linearen Parameter t ab, so führt die Bedingung „kollinear zu einem anderen Vektor“ auf das Verschwinden aller Komponenten des Kreuzprodukts, also auf ein Gleichungssystem in t. Die Bedingung „spannt ein Dreieck oder Parallelogramm mit festgelegtem Flächeninhalt auf“ führt auf |a→(t) × b→| = A beziehungsweise ½|a→(t) × b→| = A; man quadriert oder löst die Betragsgleichung und prüft alle Werte durch Einsetzen.",
    example:
      "Für a→ = (1; 2; 0) und b→ = (0; 1; 3) ist a→ × b→ = (2·3 − 0·1; 0·0 − 1·3; 1·1 − 2·0) = (6; −3; 1). Probe: (6; −3; 1)·(1; 2; 0) = 6 − 6 + 0 = 0 und (6; −3; 1)·(0; 1; 3) = 0 − 3 + 3 = 0, also steht der Vektor senkrecht auf beiden. Das Parallelogramm aus a→ und b→ hat die Fläche |a→ × b→| = √(36 + 9 + 1) = √46 ≈ 6,78; ein Dreieck mit diesen Seitenvektoren hat die Fläche √46/2 ≈ 3,39. Mit Parameter: Für a→(t) = (t; 2; 0) und b→ = (1; t; 0) ist a→ × b→ = (0; 0; t² − 2). Kollinear sind sie, wenn t² − 2 = 0, also t = ±√2. Soll das Parallelogramm die Fläche 2 haben, muss |t² − 2| = 2 gelten, also t² = 4 oder t² = 0, das heißt t = ±2 oder t = 0. Bei t = 0 sind beide Vektoren vom Nullvektor verschieden, denn a→(0) = (0; 2; 0) und b→ = (1; 0; 0); die Fläche ist 2, also ist t = 0 zulässig.",
    rule:
      "Kreuzprodukt komponentenweise berechnen; es ist orthogonal zu beiden Vektoren. |a→ × b→| ist die Parallelogrammfläche, die Hälfte davon die Dreiecksfläche. Kollinear heißt a→ × b→ = 0→.",
    formulas: [
      { name: "Kreuzprodukt", html: "a→ × b→ = (y·w − z·v; z·u − x·w; x·v − y·u)", quantities: "für a→ = (x; y; z), b→ = (u; v; w)" },
      { name: "Orthogonalität", html: "(a→ × b→) · a→ = 0, (a→ × b→) · b→ = 0", quantities: "Normalenvektor zu beiden Vektoren" },
      { name: "Flächeninhalt", html: "A<sub>Parallelogramm</sub> = |a→ × b→|, A<sub>Dreieck</sub> = ½·|a→ × b→|", quantities: "von a→ und b→ aufgespannt" },
      { name: "Kollinearität", html: "a→ × b→ = 0→", quantities: "für vom Nullvektor verschiedene Vektoren" },
    ],
    quiz: {
      question: "Was ist der Betrag |a→ × b→| geometrisch?",
      options: [
        "Der Flächeninhalt des Parallelogramms, das von a→ und b→ aufgespannt wird.",
        "Das Volumen des Spats aus a→ und b→.",
        "Der Winkel zwischen a→ und b→ in Grad.",
        "Die Summe der Beträge |a→| + |b→|.",
      ] as [string, string, string, string],
      explanation:
        "Der Betrag des Kreuzprodukts entspricht dem Flächeninhalt des von a→ und b→ aufgespannten Parallelogramms; die Dreiecksfläche ist die Hälfte davon.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Stelle a→ und b→ ein. Die Anzeige zeigt die Spannfläche |a→ × b→| und prüft Kollinearität; beobachte, wie die Fläche bei parallelen Vektoren gegen null geht.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n17-spatprodukt-parameter",
    title: "Spatprodukt, Volumen und Komplanarität",
    subtitle: "Volumen von Spat und Pyramide, Parameterbestimmung",
    whyItMatters:
      "Im Raum sind Volumen und Komplanarität zentrale Fragen. Das Spatprodukt liefert beides in einer einzigen Determinante.",
    explanation:
      "Das Spatprodukt dreier Vektoren a→, b→ und c→ ist definiert als (a→ × b→) · c→. Sein Betrag ist das Volumen des Spats (Parallelepipeds), der von a→, b→ und c→ aufgespannt wird: V<sub>Spat</sub> = |(a→ × b→) · c→|. Für eine Pyramide mit parallelogrammförmiger Grundfläche aus a→ und b→ und Höhe in Richtung c→ ist das Volumen ein Drittel davon; für einen Tetraeder (Dreieckspyramide) mit den drei Kanten a→, b→ und c→ ist es ein Sechstel. Das Spatprodukt ist null, wenn die drei Vektoren komplanar sind, also in einer gemeinsamen Ebene liegen; dann sind sie linear abhängig. Rechnet man das Spatprodukt aus, erhält man die Determinante der Matrix mit den Zeilen (oder Spalten) a→, b→, c→. Hängt ein Vektor a→(t) linear von einem Parameter t ab, so liefert die Bedingung „komplanar zu b→ und c→“ die Gleichung (a→(t) × b→)·c→ = 0, also eine lineare Gleichung in t. Die Bedingung „spannt mit b→ und c→ einen Spat mit festgelegtem Volumen auf“ führt auf |(a→(t) × b→)·c→| = V, also auf eine Betragsgleichung, die gegebenenfalls zwei Lösungen für t hat. Das Vorzeichen des Spatprodukts hängt von der Orientierung der Vektoren ab, das Volumen ist der Betrag.",
    example:
      "Für a→ = (1; 0; 0), b→ = (0; 2; 0) und c→ = (0; 0; 3) ist a→ × b→ = (0; 0; 2) und (a→ × b→)·c→ = 6. Der Spat ist ein Quader mit Volumen 1·2·3 = 6. Eine Pyramide mit derselben Grundfläche und Höhe 3 hat das Volumen 6/3 = 2; ein Tetraeder mit den drei Kanten a→, b→, c→ hat das Volumen 6/6 = 1. Für a→ = (1; 2; 3), b→ = (2; 0; 1) und c→ = (1; 1; 1) ist a→ × b→ = (2·1 − 3·0; 3·2 − 1·1; 1·0 − 2·2) = (2; 5; −4). Dann ist (a→ × b→)·c→ = 2·1 + 5·1 + (−4)·1 = 3. Das Spatvolumen ist 3. Mit Parameter: a→(t) = (t; 1; 1), b→ = (1; 0; 1), c→ = (0; 1; 1). Dann ist b→ × c→ = (−1; −1; 1) und a→(t)·(b→ × c→) = −t − 1 + 1 = −t. Komplanar sind die Vektoren für t = 0. Soll das Spatvolumen 2 betragen, gilt |−t| = 2, also t = 2 oder t = −2.",
    rule:
      "Spatprodukt (a→ × b→)·c→: Betrag ist das Spatvolumen; Pyramide mit Parallelogrammgrundfläche 1/3 davon, Tetraeder 1/6. Komplanar heißt Spatprodukt null.",
    formulas: [
      { name: "Spatprodukt", html: "(a→ × b→) · c→", quantities: "Determinante der drei Vektoren" },
      { name: "Spatvolumen", html: "V<sub>Spat</sub> = |(a→ × b→) · c→|", quantities: "Volumen des aufgespannten Spats" },
      { name: "Pyramidenvolumen", html: "V<sub>Pyramide</sub> = 1/3 · |(a→ × b→) · c→|", quantities: "Parallelogramm-Grundfläche; Tetraeder: 1/6" },
      { name: "Komplanarität", html: "(a→ × b→) · c→ = 0", quantities: "die drei Vektoren liegen in einer Ebene" },
    ],
    quiz: {
      question: "Was bedeutet (a→ × b→)·c→ = 0 für drei Vektoren im Raum?",
      options: [
        "Die drei Vektoren sind komplanar, liegen also in einer gemeinsamen Ebene.",
        "Die drei Vektoren stehen paarweise senkrecht aufeinander.",
        "Das Spatvolumen ist maximal.",
        "Einer der Vektoren muss der Nullvektor sein.",
      ] as [string, string, string, string],
      explanation:
        "Das Spatprodukt ist das orientierte Volumen des Spats. Ist es null, entartet der Spat zu einer Ebene; die drei Vektoren sind linear abhängig und komplanar.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Stelle a→ und b→ ein; als dritter Vektor c→ = (1 | 1 | 1) ist fest. Das angezeigte Spatvolumen und die Kollinearitätsprüfung helfen, komplanare Lagen und Volumina zu untersuchen.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_N5: Stage = {
  id: STAGE_ID,
  stageNumber: 5,
  track: "NT",
  title: "Produkte von Vektoren",
  subtitle: "Skalarprodukt, Kreuzprodukt und Spatprodukt mit Parameteraufgaben",
  icon: "✖️",
  accent: "#7a5fa8",
  badgeTitle: "Vektoren multiplizieren",
  lehrplanLabel: "M13 LB 5 (NT) · ca. 10 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
