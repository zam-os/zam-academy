import { table, vectors } from "../lab/bos-diagrams";
import { measure, type Scenario } from "./scenario";

export const VECTORS: Scenario[] = [
  {
    id: "v1-vektoren-rechnen", title: "Vektoren addieren, subtrahieren und skalieren", control: "Stärke k der zweiten Kraft",
    application: "Zwei Kräfte greifen am selben Punkt an. Berechne die resultierende Kraft in Koordinaten.",
    explanation: "Ein Vektor kann durch jeden gleich langen, gleich gerichteten Pfeil dargestellt werden. Addiere grafisch Spitze an Anfang und rechnerisch komponentenweise. Subtrahieren heißt den Gegenvektor addieren. Ein negativer Skalar kehrt die Richtung um.",
    example: "(2 | 1 | 0) + 2(1 | −1 | 1) = (4 | −1 | 2). Grafisch trägst du zwei Kopien des zweiten Vektors hinter dem ersten ab.",
    rule: "Bei einer Linearkombination multiplizierst du jede Komponente mit dem zugehörigen Koeffizienten und addierst getrennt nach Koordinate.",
    quiz: ["Was bewirkt Multiplikation mit −2?", "Doppelte Länge und umgekehrte Richtung.", "Halbe Länge und gleiche Richtung.", "Doppelte Länge und gleiche Richtung.", "Drehung um 90°."],
    evaluate: k => ({
      given: `u = (2 | 1 | 0), v = (1 | −1 | 1). Resultierende r = u + ${k} · v.`,
      primary: measure("x-Komponente von r", 2 + k, "Addiere 2 und k · 1."),
      transfer: measure("z-Komponente von r", k, "Addiere 0 und k · 1."),
      drawing: vectors("Pfeiladdition im Raum", [{ name: "u", to: [2, 1, 0] }, { name: "k · v", from: [2, 1, 0], to: [2 + k, 1 - k, k] }, { name: "r", to: [2 + k, 1 - k, k] }]),
    }),
  },
  {
    id: "v2-ortsvektor", title: "Ortsvektoren und Teilpunkte", control: "x-Koordinate k des Endpunkts",
    application: "Eine Verbindung zwischen zwei Punkten soll bei einem Viertel ihrer Länge markiert werden.",
    explanation: "Ein Ortsvektor führt vom Ursprung zu einem Punkt. Der Verbindungsvektor von A nach B ist B − A. Ein Teilpunkt auf der Strecke hat Ortsvektor A + λ(B − A) mit 0 ≤ λ ≤ 1.",
    example: "Zwischen A(2 | 0 | 1) und B(6 | 4 | 5) liegt der Mittelpunkt bei (4 | 2 | 3) und der Viertelpunkt bei (3 | 1 | 2).",
    rule: "A + λ(B − A) ist die Linearkombination (1 − λ)A + λB.",
    quiz: ["Welcher Ausdruck liefert den Mittelpunkt?", "(A + B)/2", "(B − A)/2", "A + B", "2A − B"],
    evaluate: k => ({
      given: `A(0 | 0 | 0), B(${4 * k} | 4 | ${8 * k}). Gesucht ist P bei einem Viertel der Strecke AB.`,
      primary: measure("x-Koordinate von P", k, "Skaliere die x-Komponente des Verbindungsvektors mit ¼."),
      transfer: measure("z-Koordinate von P", 2 * k, "Skaliere ebenso die z-Komponente mit ¼."),
      drawing: vectors("Viertelpunkt auf einer Strecke", [{ name: "B", to: [4 * k, 4, 8 * k] }, { name: "P", to: [k, 1, 2 * k] }]),
    }),
  },
  {
    id: "v3-basis", title: "Lineare Unabhängigkeit und Basis", control: "Komponente k im dritten Vektor",
    application: "Ein Raumkoordinatensystem soll aus drei Richtungspfeilen aufgebaut werden. Prüfe, wie sich die dritte Richtung im Volumen und in der Zerlegung zeigt.",
    explanation: "Vektoren sind linear unabhängig, wenn ihre Linearkombination nur mit lauter Nullkoeffizienten den Nullvektor ergibt. Zwei unabhängige Vektoren bilden eine Basis von ℝ², drei eine Basis von ℝ³. Der Rang der Spaltenmatrix gibt die Zahl der unabhängigen Richtungen an.",
    example: "(1 | 0 | 0) und (0 | 1 | 0) spannen die xy-Ebene auf. (1 | 1 | 0) liegt in ihr und erweitert die Basis nicht. (1 | 1 | 2) bringt eine dritte Richtung hinzu.",
    rule: "In ℝ³ bilden drei Vektoren genau dann eine Basis, wenn die Spaltenmatrix drei Pivotspalten hat.",
    quiz: ["Welche Ergänzung macht aus e₁ und e₂ eine Basis von ℝ³?", "(1 | 1 | 2)", "(1 | 1 | 0)", "(2 | 0 | 0)", "(0 | 0 | 0)"],
    evaluate: k => ({
      given: `Basis u = (1 | 0 | 0), v = (0 | 1 | 0), w = (1 | 1 | ${k}); Zielvektor z = (0 | 0 | ${2 * k}).`,
      primary: measure("dritter Pivot", k, "Die Spaltenmatrix ist bereits in oberer Dreiecksform."),
      transfer: measure("Koeffizient von w in z", 2, "Nur w hat eine z-Komponente. Löse k · γ = 2k."),
      drawing: vectors("Drei unabhängige Pfeile und ihre Grundfläche", [{ name: "u", to: [1, 0, 0] }, { name: "v", to: [0, 1, 0] }, { name: "w", to: [1, 1, k] }], [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]]),
    }),
  },
  {
    id: "v4-gauss", title: "Lösungsmengen mit dem Gauß-Verfahren", control: "Eintrag k der rechten Seite",
    application: "Eine Fertigungsaufgabe liefert drei Gleichungen für vier Mengen. Bestimme eine konkrete Lösung nach Wahl des freien Parameters.",
    explanation: "Schreibe die Koeffizienten und rechte Seite als erweiterte Matrix. Vertausche Zeilen, multipliziere eine Zeile mit einer Zahl ungleich null oder addiere ein Vielfaches einer anderen Zeile. Eine Zeile 0 = c mit c ≠ 0 zeigt einen Widerspruch. Ohne Widerspruch bekommt jede Unbekannte ohne Pivot einen freien Parameter.",
    example: "Aus x + y = 5 und 2x + 2y = 10 folgt nach Elimination 0 = 0. Es bleibt x = 5 − y bei beliebigem y. Mit 11 statt 10 wäre das System widersprüchlich.",
    rule: "Bringe die erweiterte Matrix in Zeilenstufenform und setze anschließend von unten nach oben ein.",
    quiz: ["Was bedeutet die Zeile (0 0 0 | 5)?", "Das System hat keine Lösung.", "Alle Unbekannten sind 0.", "Es gibt genau einen freien Parameter.", "Die Lösung lautet x = 5."],
    evaluate: k => ({
      given: `x + y = ${k + 3}; 2x + 3y + z = ${2 * k + 12}; z + w = 3. Wähle w = 0.`,
      primary: measure("y", 3, "Subtrahiere das Doppelte der ersten Gleichung von der zweiten. Dann steht y + z = 6. Für w = 0 ist z = 3."),
      transfer: measure("x", k, "Setze y = 3 in die erste Gleichung ein."),
      drawing: table("Erweiterte Matrix vor der Elimination", ["x", "y", "z", "w", "rechte Seite"], [["1", "1", "0", "0", String(k + 3)], ["2", "3", "1", "0", String(2 * k + 12)], ["0", "0", "1", "1", "3"]]),
    }),
  },
];

export const PRODUCTS: Scenario[] = [
  {
    id: "w1-skalarprodukt", title: "Skalarprodukt, Winkel und Orthogonalität", control: "Neigung k",
    application: "Zwei Streben treffen sich an einem Knoten. Bestimme das Skalarprodukt und den eingeschlossenen Winkel.",
    explanation: "Das Skalarprodukt ist die Summe der komponentenweisen Produkte. Für zwei Nichtnullvektoren ist der Kosinus des Winkels ihr Skalarprodukt geteilt durch das Produkt ihrer Längen. Ein Skalarprodukt von null bedeutet einen rechten Winkel.",
    example: "u = (2 | 0 | 0), v = (1 | 0 | 1). u · v = 2 und |u||v| = 2√2. Daher beträgt der Winkel 45°.",
    rule: "cos(φ) = (u · v)/(|u||v|) für zwei Nichtnullvektoren.",
    quiz: ["Was gilt bei u · v = 0 für zwei Nichtnullvektoren?", "Die Vektoren sind orthogonal.", "Die Vektoren sind gleich.", "Der Winkel beträgt 0°.", "Sie sind gegenparallel."],
    evaluate: k => ({
      given: `u = (2 | 0 | 0), v = (${k} | 0 | 3).`,
      primary: measure("Skalarprodukt", 2 * k, "Multipliziere jeweils die passenden Komponenten und addiere."),
      transfer: measure("Winkel in Grad", Math.atan2(3, k) * 180 / Math.PI, "Berechne den Arkuskosinus von k/√(k² + 9) im Gradmaß.", 1),
      drawing: vectors("Zwei Raumrichtungen", [{ name: "u", to: [2, 0, 0] }, { name: "v", to: [k, 0, 3] }]),
    }),
  },
  {
    id: "w2-vektorprodukt", title: "Vektorprodukt, Normale und Flächeninhalt", control: "Höhe k der Grundfläche",
    application: "Aus zwei Kantenvektoren entsteht eine Blechfläche. Berechne die Normalenkomponente und den Flächeninhalt eines Dreiecks.",
    explanation: "Das Vektorprodukt u × v steht senkrecht auf u und v. Seine Richtung folgt der Rechte-Hand-Regel. Sein Betrag ist der Flächeninhalt des aufgespannten Parallelogramms; ein Dreieck aus den Kanten hat die halbe Fläche.",
    example: "(3 | 0 | 0) × (1 | 2 | 0) = (0 | 0 | 6). Die Parallelogrammfläche beträgt 6, die Dreiecksfläche 3.",
    rule: "Das Vertauschen der Faktoren kehrt den Normalenvektor um; der Betrag und damit die Fläche bleiben gleich.",
    quiz: ["Was liefert |u × v|/2?", "Den Flächeninhalt des aufgespannten Dreiecks.", "Das Volumen eines Spats.", "Den Winkel zwischen u und v.", "Die Länge der kürzeren Seite."],
    evaluate: k => ({
      given: `u = (2 | 0 | 0), v = (1 | ${k} | 0).`,
      primary: measure("z-Komponente von u × v", 2 * k, "Bilde uₓvᵧ − uᵧvₓ. Die anderen Komponenten sind null."),
      transfer: measure("Dreiecksfläche", k, "Halbiere den Betrag des Vektorprodukts."),
      drawing: vectors("Grundfläche und gemeinsame Normale", [{ name: "u", to: [2, 0, 0] }, { name: "v", to: [1, k, 0] }, { name: "Normale", to: [0, 0, 2 * k] }], [[0, 0, 0], [2, 0, 0], [1, k, 0]]),
    }),
  },
  {
    id: "w3-spatprodukt", title: "Spatprodukt und Volumen", control: "senkrechte Höhe k",
    application: "Eine pyramidenförmige Konstruktion hat eine schiefe Spitze über der Grundfläche. Vergleiche ihr Volumen mit dem umschließenden Spat.",
    explanation: "Das Spatprodukt (u × v) · w kombiniert Grundfläche und senkrechte Höhe. Sein Betrag ist das Spatvolumen. Eine Pyramide über derselben Parallelogramm-Grundfläche mit dieser Höhe hat ein Drittel des Volumens, ein Tetraeder über dem halben Parallelogramm ein Sechstel.",
    example: "Für u = (3 | 0 | 0), v = (1 | 2 | 0), w = (0 | 1 | 5) ergibt (0 | 0 | 6) · w = 30. Das Spatvolumen beträgt 30, das Tetraedervolumen 5.",
    rule: "V(Spat) = |(u × v) · w| und V(Pyramide) = Grundfläche · senkrechte Höhe / 3.",
    quiz: ["Was bedeutet ein Spatprodukt von 0?", "Die drei Kanten spannen kein Raumvolumen auf.", "Die drei Kanten haben gleiche Länge.", "Die Grundfläche ist zwingend 0.", "Die dritte Kante ist zwingend der Nullvektor."],
    evaluate: k => ({
      given: `u = (3 | 0 | 0), v = (1 | 2 | 0), w = (0 | 1 | ${k}).`,
      primary: measure("Spatvolumen", 6 * k, "Das Kreuzprodukt (0 | 0 | 6) wird skalar mit w multipliziert."),
      transfer: measure("Pyramidenvolumen über dem Parallelogramm", 2 * k, "Teile das Spatvolumen durch 3."),
      drawing: vectors("Parallelogramm und Höhenrichtung der Spitze", [{ name: "u", to: [3, 0, 0] }, { name: "v", to: [1, 2, 0] }, { name: "w", to: [0, 1, k] }], [[0, 0, 0], [3, 0, 0], [4, 2, 0], [1, 2, 0]]),
    }),
  },
];

export const TRACES: Scenario[] = [{
  id: "y1-achsen-spuren", title: "Achsenabschnittsform und Spurpunkte", control: "Konstante k der Ebene",
  application: "Für eine Skizze einer schrägen Ebene sollen die Achsenabschnitte bestimmt werden.",
  explanation: "Einen Achsenschnittpunkt findest du, indem du die beiden anderen Koordinaten null setzt. Sind drei endliche Achsenabschnitte a, b, c ungleich null vorhanden, gilt x/a + y/b + z/c = 1. Für eine Spurgerade schneidest du die Ebene mit einer Koordinatenebene. Spurpunkte einer Geraden entstehen ebenso, indem du die fehlende Koordinate des Geradenpunkts null setzt.",
  example: "2x + 3y + z = 6 schneidet die Achsen bei (3 | 0 | 0), (0 | 2 | 0), (0 | 0 | 6). Die xy-Spurgerade verbindet die ersten beiden Punkte. Für g(t) = (1 | 2 | 3) + t(2 | 0 | −1) liegt der xy-Spurpunkt bei t = 3, also (7 | 2 | 0).",
  rule: "Setze für einen Schnitt mit der xy-Ebene z = 0; für einen Achsenschnitt setzt du zwei Koordinaten null.",
  quiz: ["Was erhältst du aus einer Ebene durch z = 0 im Regelfall?", "Ihre Spurgerade in der xy-Ebene.", "Ihren Schnitt mit der z-Achse.", "Ihren Normalenvektor.", "Den Abstand zum Ursprung."],
  evaluate: k => ({
    given: `E: 2x + 3y + z = ${6 * k}.`,
    primary: measure("x-Achsenabschnitt", 3 * k, "Setze y = z = 0 und teile durch 2."),
    transfer: measure("y-Achsenabschnitt", 2 * k, "Setze x = z = 0 und teile durch 3. Beide Punkte bestimmen die xy-Spurgerade."),
    drawing: vectors("Schnittdreieck der Ebene mit den Koordinatenachsen", [{ name: "Sₓ", to: [3 * k, 0, 0] }, { name: "Sᵧ", to: [0, 2 * k, 0] }, { name: "S𝓏", to: [0, 0, 6 * k] }], [[3 * k, 0, 0], [0, 2 * k, 0], [0, 0, 6 * k]]),
  }),
}];
