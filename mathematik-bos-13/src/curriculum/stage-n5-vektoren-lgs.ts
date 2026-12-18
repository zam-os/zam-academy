import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-n5-vektoren-lgs";
const tracks = ["NT"] as const;
const L = (topic: string) => `M13 LB 5 (NT): ${topic}`;

const specs = [
  {
    id: "n11-punkte-schraegbild-symmetrie",
    title: "Punkte im Raum, Schrägbild und Symmetrie",
    subtitle: "Koordinaten, besondere Lagen und symmetrische Punkte",
    whyItMatters:
      "Im dreidimensionalen Raum bauen und konstruieren wir Punkte und Körper. Koordinaten verraten sofort, ob ein Punkt auf einer Achse, in einer Ebene oder symmetrisch zu einem anderen liegt.",
    explanation:
      "Im dreidimensionalen kartesischen Koordinatensystem wird ein Punkt P durch sein Zahlentripel (x | y | z) beschrieben. Im Schrägbild zeichnet man die x-Achse nach rechts, die y-Achse schräg nach oben (oder in die Tiefe) und die z-Achse senkrecht nach oben; die drei Achsen stehen paarweise senkrecht aufeinander. Aus den Koordinaten liest man besondere Lagen ab: Ein Punkt liegt auf der x-Achse, wenn y = 0 und z = 0 ist, entsprechend auf der y- oder z-Achse. Er liegt in der xy-Ebene, wenn z = 0 ist, in der xz-Ebene bei y = 0 und in der yz-Ebene bei x = 0. Punkte und Polygone zeichnet man, indem man die Koordinaten im Schrägbild einträgt und die Strecken beziehungsweise Flächen verbindet. Zwei Punkte P(x | y | z) und Q(u | v | w) haben eine besondere symmetrische Lage, wenn man sie durch Spiegelung auseinander erhält: punktsymmetrisch zum Ursprung bei u = −x, v = −y, w = −z; spiegelsymmetrisch zur x-Achse bei u = x, v = −y, w = −z; zur xy-Ebene bei u = x, v = y, w = −z. Entsprechend ändern sich bei Spiegelungen an den anderen Achsen und Ebenen die übrigen Vorzeichen.",
    example:
      "Der Punkt P(2 | −1 | 3) hat alle drei Koordinaten ungleich null und liegt damit in keiner Koordinatenebene. Der Punkt A(0 | 0 | 4) liegt auf der z-Achse, B(0 | 2 | 0) auf der y-Achse und C(3 | −1 | 0) in der xy-Ebene. Spiegelt man P am Ursprung, entsteht P*(−2 | 1 | −3). Die Spiegelung an der x-Achse ergibt P₁(2 | 1 | −3), die Spiegelung an der xz-Ebene (y = 0) ergibt P₂(2 | 1 | 3). Das Dreieck mit den Punkten O(0 | 0 | 0), A(2 | 0 | 0) und B(0 | 1 | 0) liegt in der xy-Ebene; im Schrägbild wird O mit A auf der waagrechten x-Achse und B auf der schrägen y-Achse verbunden.",
    rule:
      "Koordinaten sagen die Lage: zwei Nullen bedeutet auf einer Achse, eine Null bedeutet in einer Koordinatenebene. Symmetrie: Vorzeichen gezielt umkehren – Ursprung alle drei, Achse zwei, Ebene eine Koordinate.",
    formulas: [
      { name: "Punkt im Raum", html: "P(x | y | z)", quantities: "x-, y- und z-Koordinate" },
      { name: "Lage in einer Koordinatenebene", html: "z = 0: xy-Ebene, y = 0: xz-Ebene, x = 0: yz-Ebene", quantities: "eine Koordinate null" },
      { name: "Punkt auf einer Koordinatenachse", html: "z. B. y = z = 0: x-Achse", quantities: "zwei Koordinaten null" },
      { name: "Punktsymmetrie zum Ursprung", html: "Q = (−x | −y | −z)", quantities: "alle drei Vorzeichen umgekehrt" },
      { name: "Spiegelung an der xy-Ebene", html: "Q = (x | y | −z)", quantities: "nur die z-Koordinate ändert das Vorzeichen" },
    ],
    quiz: {
      question: "Welche besondere Lage hat der Punkt P(0 | 4 | 0) im dreidimensionalen Koordinatensystem?",
      options: [
        "Er liegt auf der y-Achse, denn nur seine y-Koordinate ist ungleich null.",
        "Er liegt in der xy-Ebene, denn x und z sind null.",
        "Er liegt auf der z-Achse, denn die erste Koordinate ist null.",
        "Er liegt im Ursprung, denn zwei Koordinaten sind null.",
      ] as [string, string, string, string],
      explanation:
        "Bei P sind x = 0 und z = 0, während y = 4 ist. Alle Punkte mit dieser Eigenschaft liegen auf der y-Achse.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Verändere die Koordinaten der beiden Punkte über die sechs Regler. Beobachte Lage, Länge und das Skalarprodukt der Ortsvektoren; stelle besondere Lagen und Symmetrien ein.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n12-vektoren-betrag-ortsvektoren",
    title: "Vektoren, Betrag und Ortsvektoren",
    subtitle: "Pfeile, Spaltenvektoren und Längen im Raum",
    whyItMatters:
      "Vektoren beschreiben Verschiebungen und Kräfte richtungsabhängig. Ihr Betrag liefert Abstände und Längen im zwei- und dreidimensionalen Raum.",
    explanation:
      "Ein Vektor des Anschauungsraums ist die Menge aller Pfeile mit gleicher Länge, gleicher Richtung und gleicher Orientierung. Einen Vektor schreibt man als Spaltenvektor a→ = (x; y; z) beziehungsweise im Zweidimensionalen als (x; y). Jeder Pfeil, der einen Vektor darstellt, heißt Repräsentant. Den Ortsvektor eines Punktes P(x | y | z) erhält man, indem man den Ursprung O mit P verbindet: OP→ = (x; y; z). Umgekehrt gehört zu jedem Ortsvektor genau ein Punkt. Den Betrag (die Länge) eines Vektors berechnet man mit dem Satz des Pythagoras: |a→| = √(x² + y² + z²) im Raum und |a→| = √(x² + y²) in der Ebene. Der Betrag ist stets nichtnegativ und nur beim Nullvektor null. Der Abstand zweier Punkte P und Q ist der Betrag des Verbindungsvektors PQ→ = q→ − p→. Einen Vektor mit Länge 1 nennt man Einheitsvektor; aus einem Vektor a→ ≠ 0 erhält man den zugehörigen Einheitsvektor durch Division durch seinen Betrag: e→ = a→/|a→|. In einem zweidimensionalen kartesischen Koordinatensystem zeichnet man Repräsentanten als Pfeile von einem beliebigen Anfangspunkt aus; im dreidimensionalen Schrägbild zeigt man die räumliche Richtung durch die Projektion der drei Komponenten.",
    example:
      "Für a→ = (2; −1; 2) ist |a→| = √(2² + (−1)² + 2²) = √(4 + 1 + 4) = √9 = 3. Der Vektor ist also 3 Einheiten lang. Der Einheitsvektor in Richtung a→ ist e→ = (1/3)·a→ = (2/3; −1/3; 2/3) mit Betrag 1. Für die Punkte P(1 | 2 | 0) und Q(3 | −1 | 4) ist der Verbindungsvektor PQ→ = Q − P = (2; −3; 4) und der Abstand |PQ→| = √(4 + 9 + 16) = √29 ≈ 5,39. Der Ortsvektor von P ist p→ = (1; 2; 0) mit |p→| = √5 ≈ 2,24.",
    rule:
      "Betrag im Raum: |a→| = √(x² + y² + z²). Ortsvektor OP→ = (x; y; z); Verbindungsvektor PQ→ = q→ − p→; Einheitsvektor e→ = a→/|a→|.",
    formulas: [
      { name: "Betrag eines Raumvektors", html: "|a→| = √(x² + y² + z²)", quantities: "Länge des Vektors a→ = (x; y; z)" },
      { name: "Abstand zweier Punkte", html: "|PQ→| = |q→ − p→|", quantities: "Länge des Verbindungsvektors" },
      { name: "Einheitsvektor", html: "e→ = a→ / |a→|", quantities: "für a→ ≠ 0, Länge 1" },
      { name: "Ortsvektor", html: "OP→ = (x; y; z)", quantities: "Pfeil vom Ursprung zum Punkt P" },
    ],
    quiz: {
      question: "Wie lang ist der Vektor a→ = (3; 0; 4)?",
      options: [
        "5, denn √(9 + 0 + 16) = √25 = 5.",
        "7, denn man addiert 3 und 4.",
        "12, denn die Koordinaten werden multipliziert.",
        "√7, denn man addiert die Quadrate nicht.",
      ] as [string, string, string, string],
      explanation:
        "Der Betrag ist die Wurzel aus der Summe der Quadrate der Komponenten: √(3² + 0² + 4²) = √25 = 5.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Stelle die Koordinaten von a→ und b→ ein. Die Anzeige zeigt die Beträge, das Skalarprodukt und die Spannfläche; beobachte, wie sich der Betrag mit den Komponenten ändert.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n13-linearkombination-lage",
    title: "Linearkombinationen und Lage von Vektoren",
    subtitle: "Addieren, skalieren, Kollinearität und Komplanarität",
    whyItMatters:
      "Kräfte, Geschwindigkeiten und Verschiebungen setzen sich aus Vektoren zusammen. Linearkombinationen zeigen, ob ein Vektor aus anderen aufgebaut werden kann.",
    explanation:
      "Die Addition zweier Vektoren erfolgt koordinatenweise, ebenso die Subtraktion und die Multiplikation mit einer reellen Zahl (skalare Multiplikation): r·(x; y; z) = (rx; ry; rz). Eine Linearkombination der Vektoren v→₁, …, v→ₙ ist eine Summe der Form r₁v→₁ + r₂v→₂ + … + rₙv→ₙ mit reellen Skalaren rᵢ. Es gelten das Kommutativgesetz, das Assoziativgesetz und das Distributivgesetz. Eine Vektorkette addiert man, indem man die Endpunkte der Repräsentanten aneinanderreiht; der Vektor vom Anfang zum Ende ist die Summe. Skalare Vielfache eines Vektors zeigen in dieselbe oder entgegengesetzte Richtung; zwei vom Nullvektor verschiedene Vektoren sind genau dann kollinear (parallel), wenn der eine ein Vielfaches des anderen ist. Drei Vektoren heißen komplanar, wenn sie in einer Ebene liegen, also einer als Linearkombination der beiden anderen darstellbar ist. Um zu prüfen, ob ein Vektor eine Linearkombination von bis zu drei gegebenen Vektoren ist, setzt man die Linearkombination mit unbekannten Skalaren an und löst das entstehende lineare Gleichungssystem. Ist es lösbar, gibt man eine solche Linearkombination an; ist es unlösbar, liegt der Vektor nicht in der aufgespannten Menge. Die gegenseitige Lage von Repräsentanten untersucht man ebenfalls über Vielfachheiten und Koordinaten.",
    example:
      "Gegeben sind a→ = (1; 2; 0), b→ = (0; 1; 3) und c→ = (2; 5; 3). Es gilt 2·a→ + 1·b→ = (2; 4; 0) + (0; 1; 3) = (2; 5; 3) = c→. Also ist c→ eine Linearkombination von a→ und b→ (mit den Skalaren 2 und 1). Dagegen ist d→ = (1; 0; 1) nicht als r·a→ + s·b→ darstellbar: Aus x = 1 folgt r = 1, aus z = 1 folgt 3s = 1, also s = 1/3; dann wäre die y-Komponente r + s = 1 + 1/3 = 4/3, nicht 0. Die Vektoren (2; 4; 6) und (−1; −2; −3) sind kollinear, denn (2; 4; 6) = −2·(−1; −2; −3). Die Vektoren a→, b→ und c→ sind komplanar, weil c→ in der von a→ und b→ aufgespannten Ebene liegt.",
    rule:
      "Linearkombination koordinatenweise bilden. Kollinear: Vektor ist Vielfaches des anderen. Linearkombination prüfen heißt: Ansatz mit Skalaren aufstellen und das Gleichungssystem lösen.",
    formulas: [
      { name: "Skalare Multiplikation", html: "r·(x; y; z) = (r·x; r·y; r·z)", quantities: "r ∈ ℝ" },
      { name: "Linearkombination", html: "r₁v→₁ + r₂v→₂ + … + rₙv→ₙ", quantities: "reelle Koeffizienten rᵢ" },
      { name: "Kollinearität", html: "a→ = r·b→ mit r ∈ ℝ", quantities: "für vom Nullvektor verschiedene Vektoren" },
      { name: "Komplanarität", html: "c→ = r·a→ + s·b→", quantities: "drei Vektoren liegen in einer Ebene" },
    ],
    quiz: {
      question: "Welche Aussage beschreibt eine Linearkombination der Vektoren a→ und b→?",
      options: [
        "Ein Vektor der Form r·a→ + s·b→ mit reellen Zahlen r und s.",
        "Das Kreuzprodukt a→ × b→.",
        "Der Betrag |a→| + |b→|.",
        "Nur der Vektor a→ + b→, andere Faktoren sind nicht erlaubt.",
      ] as [string, string, string, string],
      explanation:
        "Eine Linearkombination von a→ und b→ ist jede Summe r·a→ + s·b→ mit beliebigen reellen Skalaren r und s.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Stelle a→ und b→ ein. Die Anzeige prüft Kollinearität, zeigt das Skalarprodukt und die Spannfläche; suche kollineare und orthogonale Richtungen.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n14-lgs-loesen-sachkontext",
    title: "Lineare Gleichungssysteme und Sachsituationen",
    subtitle: "Gauß-Verfahren, Lösungsfälle und Interpretation",
    whyItMatters:
      "Mischungs-, Kosten- und Kräfteaufgaben führen auf lineare Gleichungssysteme. Du musst Lösungen finden und im Sachkontext deuten können.",
    explanation:
      "Ein lineares Gleichungssystem (LGS) mit höchstens drei Gleichungen und höchstens vier Unbekannten lässt sich in Gestalt einer erweiterten Koeffizientenmatrix schreiben. Die Koeffizienten der Unbekannten stehen vor dem senkrechten Strich, die rechte Seite dahinter. Mit dem Gauß-Verfahren formt man die Matrix durch elementare Zeilenumformungen auf Stufenform: Zeilen tauschen, eine Zeile mit einer Zahl ungleich null multiplizieren und ein Vielfaches einer Zeile zu einer anderen addieren. Aus der Stufenform liest man die Lösungsmenge ab. Hat das System weniger Gleichungen als Unbekannte, bleibt mindestens eine freie Variable: Man setzt sie als Parameter ein und liest die Lösungsmenge als Gerade oder Ebene im Raum ab. Drei Fälle sind möglich: Das LGS hat genau eine Lösung (eindeutig lösbar), keine Lösung (etwa bei einer Zeile 0 = c mit c ≠ 0) oder unendlich viele Lösungen (mindestens eine freie Variable). Auch überbestimmte Systeme mit mehr Gleichungen als Unbekannten und unterbestimmte Systeme mit mehr Unbekannten als Gleichungen kommen vor. Digitale Werkzeuge können die Rechnung kontrollieren oder übernehmen, die Lösung wird aber anhand des Sachverhalts geprüft. Anwendungsorientierte Aufgaben übersetzt man zuerst in Gleichungen: Lege für jede Unbekannte eine Größe mit Einheit fest, stelle die Beziehungen aus dem Text auf, löse das LGS und deute die Lösung im Sachkontext mit Einheiten und Plausibilitätsprüfung. Linearkombinationen von Vektoren führen ebenfalls auf LGS, wenn gesuchte Skalare oder Anteile bestimmt werden sollen.",
    example:
      "Gesucht sind zwei Zahlen x und y mit x + 2y = 7 und 3x − y = 7. Aus der ersten Gleichung folgt x = 7 − 2y. Einsetzen in die zweite liefert 3(7 − 2y) − y = 7, also 21 − 6y − y = 7 und −7y = −14, also y = 2. Dann ist x = 7 − 4 = 3. Die Lösung ist (x | y) = (3 | 2). Mit dem Gauß-Verfahren lautet die erweiterte Matrix [[1, 2 | 7], [3, −1 | 7]]. Zweite Zeile minus 3-mal erste ergibt [[1, 2 | 7], [0, −7 | −14]], also y = 2 und x = 3. Ein Mischungsbeispiel: Aus zwei Sorten zu 4 Euro/kg und 7 Euro/kg sollen 20 kg einer Mischung zu 5,50 Euro/kg entstehen. Mit x kg der ersten und y kg der zweiten Sorte gilt x + y = 20 und 4x + 7y = 5,50·20 = 110. Daraus folgt 4(20 − y) + 7y = 110, also 80 + 3y = 110 und y = 10, x = 10. Es werden je 10 kg gemischt. Ein System mit vier Unbekannten: x + y + z + w = 4 und x − y + z − w = 0. Addiert man beide Gleichungen, folgt 2x + 2z = 4, also x + z = 2; subtrahiert man die zweite von der ersten, folgt 2y + 2w = 4, also y + w = 2. Mit den freien Variablen z = s und w = t ist x = 2 − s und y = 2 − t; die Lösungsmenge ist {(2 − s | 2 − t | s | t) : s, t ∈ ℝ}.",
    rule:
      "LGS aufstellen, als erweiterte Koeffizientenmatrix schreiben und mit dem Gauß-Verfahren auf Stufenform bringen. Lösungsfall benennen (eindeutig, keine, unendlich viele), bei unterbestimmten Systemen freie Variablen als Parameter wählen und im Sachkontext mit Einheiten prüfen.",
    formulas: [
      { name: "Erweiterte Koeffizientenmatrix", html: "[A | b]", quantities: "Koeffizienten der Unbekannten links, rechte Seite rechts" },
      { name: "Gauß-Verfahren", html: "Zeilen tauschen, Zeile mal Zahl ≠ 0, Vielfaches addieren", quantities: "elementare Zeilenumformungen erhalten die Lösungsmenge" },
      { name: "Lösungsfälle", html: "eindeutig, keine Lösung, unendlich viele Lösungen", quantities: "abhängig von der Stufenform" },
      { name: "Lösungsmenge mit freien Variablen", html: "{(2 − s | 2 − t | s | t) : s, t ∈ ℝ}", quantities: "s und t sind freie Variablen" },
    ],
    quiz: {
      question: "Welche Lösungsmenge hat ein LGS, wenn in der Stufenform eine Zeile (0 0 0 | 5) entsteht?",
      options: [
        "Die leere Menge, denn die Gleichung 0 = 5 ist falsch.",
        "Genau eine Lösung, denn 5 ist eine Zahl.",
        "Unendlich viele Lösungen, denn zwei Nullen stehen in der Zeile.",
        "Alle reellen Zahlen, denn rechts steht eine positive Zahl.",
      ] as [string, string, string, string],
      explanation:
        "Die Zeile (0 0 0 | 5) bedeutet 0·x + 0·y + 0·z = 5, also 0 = 5. Das ist ein Widerspruch; das Gleichungssystem hat keine Lösung.",
    },
    lab: {
      kind: "linear-system" as const,
      intro:
        "Verändere die Koeffizienten a, b, c und d. Die beiden Geraden schneiden sich im Lösungsvektor; die Anzeige gibt x, y und die Determinante aus.",
    },
    exerciseFocus: 1,
  },
  {
    id: "n14b-lineare-unabhaengigkeit-basis",
    title: "Lineare Unabhängigkeit und Basis",
    subtitle: "Vektoren auf Abhängigkeit prüfen und Basen bestimmen",
    whyItMatters:
      "Ob sich ein Vektor aus anderen zusammensetzen lässt, entscheidet über die Lösbarkeit von Gleichungssystemen und darüber, ob ein Koordinatensystem vollständig ist.",
    explanation:
      "Eine endliche Menge von Vektoren heißt linear unabhängig, wenn sich der Nullvektor nur mit lauter Nullkoeffizienten als Linearkombination darstellen lässt: Aus r₁v→₁ + … + rₙv→ₙ = 0→ folgt r₁ = … = rₙ = 0. Gibt es eine Darstellung des Nullvektors mit mindestens einem Koeffizienten ungleich null, sind die Vektoren linear abhängig. Zwei vom Nullvektor verschiedene Vektoren sind genau dann linear abhängig, wenn sie kollinear sind. Drei Vektoren im IR³ sind genau dann linear unabhängig, wenn die Determinante der Matrix aus ihren Spalten ungleich null ist; dann spannen sie den ganzen Raum auf und bilden eine Basis des IR³. Im IR² bilden zwei linear unabhängige Vektoren eine Basis. Jeder Vektor des Raums lässt sich dann eindeutig als Linearkombination der Basisvektoren darstellen. Die Standardbasis des IR³ besteht aus den Einheitsvektoren e→₁ = (1; 0; 0), e→₂ = (0; 1; 0) und e→₃ = (0; 0; 1).",
    example:
      "Die Vektoren a→ = (1; 0; 0), b→ = (0; 1; 0) und c→ = (0; 0; 1) bilden die Standardbasis; die Determinante ist 1 und damit ungleich null, die Vektoren sind linear unabhängig. Für a→ = (1; 2; 0), b→ = (0; 1; 3) und c→ = (2; 5; 3) gilt 2·a→ + b→ = (2; 5; 3) = c→; damit ist c→ eine Linearkombination der beiden anderen, die drei Vektoren sind linear abhängig und die Determinante ist 0. Die Vektoren (1; 1; 0) und (2; 2; 0) sind kollinear und damit linear abhängig; im IR² bilden sie keine Basis.",
    rule:
      "Linear unabhängig heißt: Der Nullvektor entsteht nur mit lauter Nullkoeffizienten. Bei zwei Vektoren die Kollinearität prüfen, bei drei Vektoren im IR³ die Determinante: ungleich null bedeutet linear unabhängig und damit Basis.",
    formulas: [
      { name: "Lineare Unabhängigkeit", html: "r₁v→₁ + … + rₙv→ₙ = 0→ ⇒ r₁ = … = rₙ = 0", quantities: "keine Darstellung des Nullvektors mit Koeffizienten ungleich null" },
      { name: "Determinante dreier Vektoren", html: "det(a→, b→, c→) ≠ 0 ⇔ linear unabhängig", quantities: "im IR³; dann bilden die Vektoren eine Basis" },
      { name: "Standardbasis des IR³", html: "e→₁ = (1; 0; 0), e→₂ = (0; 1; 0), e→₃ = (0; 0; 1)", quantities: "drei linear unabhängige Einheitsvektoren" },
    ],
    quiz: {
      question: "Wann sind drei Vektoren im IR³ linear unabhängig?",
      options: [
        "Wenn die Determinante der Matrix aus ihren Spalten ungleich null ist.",
        "Wenn alle drei Vektoren dieselbe Länge haben.",
        "Wenn je zwei von ihnen kollinear sind.",
        "Wenn ihre Summe der Nullvektor ist.",
      ] as [string, string, string, string],
      explanation:
        "Drei Vektoren im IR³ sind genau dann linear unabhängig, wenn die Determinante der zugehörigen Matrix ungleich null ist. Dann spannen sie den Raum auf und bilden eine Basis.",
    },
    lab: {
      kind: "basis-lab" as const,
      intro:
        "Stelle drei Vektoren ein. Die Anzeige gibt Determinante, Spatvolumen und an, ob die Vektoren linear unabhängig sind und welchen Raum sie aufspannen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "n14c-vektoroperationen-kraft-schwerpunkt",
    title: "Vektoroperationen, Kräfte und Schwerpunkt",
    subtitle: "Addieren, subtrahieren, skalieren und Punkte aus Vektoren bestimmen",
    whyItMatters:
      "Mehrere Teilkräfte auf einen Körper ergeben eine resultierende Kraft. Punkte wie der Schwerpunkt eines Dreiecks entstehen aus Vektoroperationen.",
    explanation:
      "Vektoren werden koordinatenweise addiert und subtrahiert; die skalare Multiplikation multipliziert jede Koordinate mit derselben reellen Zahl. Grafisch reiht man die Repräsentanten aneinander: Der Vektor vom Anfang des ersten zum Ende des letzten Pfeils ist die Summe. Wirken auf einen Körper mehrere Teilkräfte, ist die resultierende Kraft die Summe der Kraftvektoren; ihr Betrag gibt die Stärke und ihre Richtung die Wirkungsrichtung an. Der Mittelpunkt M einer Strecke mit den Endpunkten A und B hat den Ortsvektor m→ = (a→ + b→)/2. Der Schwerpunkt S eines Dreiecks mit den Eckpunkten A, B und C hat den Ortsvektor s→ = (a→ + b→ + c→)/3; er ist der Schnittpunkt der Seitenhalbierenden und teilt jede im Verhältnis 2 : 1. Alle diese Punkte lassen sich im zwei- und dreidimensionalen Raum mit Spaltenvektoren berechnen.",
    example:
      "Auf einen Körper wirken die Kräfte F→₁ = (3; 1; 2) und F→₂ = (−1; 2; 0) in kN. Die resultierende Kraft ist F→ = F→₁ + F→₂ = (2; 3; 2) mit dem Betrag |F→| = √(4 + 9 + 4) = √17 ≈ 4,12 kN. Für das Dreieck mit A(2 | 0 | 1), B(4 | 2 | 0) und C(0 | 2 | 3) ist der Schwerpunkt S = ((2 + 4 + 0)/3 | (0 + 2 + 2)/3 | (1 + 0 + 3)/3) = (2 | 4/3 | 4/3). Der Mittelpunkt der Strecke AB ist M = ((2 + 4)/2 | (0 + 2)/2 | (1 + 0)/2) = (3 | 1 | 0,5).",
    rule:
      "Vektoren koordinatenweise addieren, subtrahieren und skalieren. Resultierende Kraft ist die Summe der Teilkräfte; Mittelpunkt (a→ + b→)/2; Schwerpunkt (a→ + b→ + c→)/3.",
    formulas: [
      { name: "Summe zweier Vektoren", html: "(x₁; y₁; z₁) + (x₂; y₂; z₂) = (x₁ + x₂; y₁ + y₂; z₁ + z₂)", quantities: "koordinatenweise" },
      { name: "Resultierende Kraft", html: "F→ = F→₁ + F→₂ + …", quantities: "der Betrag |F→| ist die Stärke der Gesamtkraft" },
      { name: "Mittelpunkt einer Strecke", html: "m→ = (a→ + b→)/2", quantities: "Ortsvektor des Mittelpunkts von A und B" },
      { name: "Schwerpunkt eines Dreiecks", html: "s→ = (a→ + b→ + c→)/3", quantities: "Ortsvektor des Schwerpunkts von A, B und C" },
    ],
    quiz: {
      question: "Wie berechnet man den Schwerpunkt eines Dreiecks mit den Eckpunkten A, B und C?",
      options: [
        "Man mittelt die drei Ortsvektoren: s→ = (a→ + b→ + c→)/3.",
        "Man addiert nur die beiden ersten Ortsvektoren und halbiert die Summe.",
        "Man bildet das Kreuzprodukt aus zwei Seitenvektoren.",
        "Man wählt den Mittelpunkt der längsten Seite.",
      ] as [string, string, string, string],
      explanation:
        "Der Schwerpunkt eines Dreiecks ist der Schnittpunkt der Seitenhalbierenden. Sein Ortsvektor ist das arithmetische Mittel der drei Eckpunkt-Ortsvektoren.",
    },
    lab: {
      kind: "space-vectors" as const,
      intro:
        "Stelle die Vektoren a→ und b→ ein. Die Anzeige zeigt Betrag der Summe und der Differenz sowie das Skalarprodukt; beobachte, wie sich die resultierende Größe mit den Komponenten ändert.",
    },
    exerciseFocus: 0,
  },
];

export const STAGE_N5: Stage = {
  id: STAGE_ID,
  stageNumber: 5,
  track: "NT",
  title: "Vektoren im IR² und IR³, lineare Unabhängigkeit und LGS",
  subtitle: "Punkte im Raum, Vektoren, Linearkombinationen und Gauß-Verfahren",
  icon: "📐",
  accent: "#4e7ea8",
  badgeTitle: "Räumlich rechnen",
  lehrplanLabel: "M13 LB 5 (NT) · ca. 20 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
