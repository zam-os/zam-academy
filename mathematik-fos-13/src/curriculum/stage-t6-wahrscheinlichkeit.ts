import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t6-wahrscheinlichkeit";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 6 (T): ${topic}`;

const specs = [
  {
    id: "t13-zufallsexperiment-ereignisse",
    title: "Zufallsexperimente, Ergebnisräume und Ereignisse",
    subtitle: "Ergebnisse, Ereignisse, Gegenereignisse und Mengenverknüpfungen",
    whyItMatters:
      "Jede Wahrscheinlichkeitsrechnung beginnt mit einem sauber beschriebenen Zufallsexperiment. Ergebnisse und Ereignisse als Mengen zu schreiben, verhindert Denkfehler.",
    explanation:
      "Ein Zufallsexperiment ist ein Vorgang, dessen Ausgang bei gleichen Bedingungen nicht vorhersehbar ist und der sich beliebig oft unter gleichen Bedingungen wiederholen lässt; die Menge aller möglichen Ergebnisse ist der Ergebnisraum Ω. Handelt es sich dagegen um einen planbaren Ablauf ohne Zufall, wie das Falten eines Blattes nach fester Anleitung, ist es kein Zufallsexperiment. Ein Ereignis E ist eine Teilmenge von Ω, das Gegenereignis Ē enthält alle Ergebnisse, die nicht in E liegen. Ein Elementarereignis enthält genau ein Ergebnis. Ereignisse können sicher (E = Ω), unmöglich (E leer) oder möglich sein. Für zwei Ereignisse A und B unterscheidet man vereinbar (A ∩ B nicht leer), unvereinbar (A ∩ B leer) und identisch (A = B). Die Verknüpfungen sind Schnitt A ∩ B (beide), Vereinigung A ∪ B (mindestens eines), Differenz A \\ B (A, aber nicht B) und Gegenereignis. Es gelten die Gesetze von De Morgan: (A ∪ B)̄ = Ā ∩ B̄ und (A ∩ B)̄ = Ā ∪ B̄, außerdem Kommutativ-, Assoziativ- und Distributivgesetze. In Venn-Diagrammen werden diese Mengen als Flächen dargestellt. Ein- und mehrstufige Experimente beschreibt man mit Baumdiagrammen; Urnenmodelle mit oder ohne Zurücklegen übertragen viele Sachsituationen in ein solches Schema. Bei Unregelmäßigkeiten wie gezinkten Würfeln trägt jeder Pfad seine eigene Wahrscheinlichkeit.",
    example:
      "Beim einmaligen Würfeln ist Ω = {1, 2, 3, 4, 5, 6}. Das Ereignis A = „gerade Zahl“ ist A = {2, 4, 6}, das Gegenereignis Ā = {1, 3, 5}. Mit B = „Zahl größer als 3“ = {4, 5, 6} gilt A ∩ B = {4, 6} („gerade und größer als 3“) und A ∪ B = {2, 3, 4, 5, 6}. Die Ereignisse A und B sind vereinbar, denn A ∩ B ist nicht leer. Nach De Morgan ist (A ∩ B)̄ = {1, 2, 3, 5} = Ā ∪ B̄ mit Ā = {1, 3, 5} und B̄ = {1, 2, 3}. Beim zweistufigen Ziehen aus einer Urne ohne Zurücklegen hat jeder Pfad im Baumdiagramm die Wahrscheinlichkeit Produkt der Zweigwahrscheinlichkeiten entlang des Pfades.",
    rule:
      "Erst Ω und die Ereignisse als Mengen notieren, dann verknüpfen. Gegenereignis, Schnitt, Vereinigung und Differenz gehorchen den Mengengesetzen, insbesondere De Morgan.",
    formulas: [
      { name: "Gegenereignis", html: "Ā = Ω \\ A", quantities: "alle Ergebnisse, die nicht zu A gehören" },
      { name: "Schnitt und Vereinigung", html: "A ∩ B: A und B; A ∪ B: A oder B", quantities: "Mengenverknüpfungen von Ereignissen" },
      { name: "De Morgan", html: "(A ∪ B)̄ = Ā ∩ B̄, (A ∩ B)̄ = Ā ∪ B̄", quantities: "Regeln für Gegenereignisse von Verknüpfungen" },
    ],
    quiz: {
      question: "Wie lautet das Gegenereignis zu A = {2, 4, 6} beim Würfeln mit Ω = {1, 2, 3, 4, 5, 6}?",
      options: [
        "Ā = {1, 3, 5}, also alle ungeraden Augenzahlen.",
        "Ā = {2, 4, 6}, denn das Gegenereignis ist gleich A.",
        "Ā = {1, 2, 3}, also die ersten drei Augenzahlen.",
        "Ā = die leere Menge, denn A ist möglich.",
      ] as [string, string, string, string],
      explanation:
        "Das Gegenereignis enthält genau die Ergebnisse aus Ω, die nicht in A liegen. Von 1 bis 6 bleiben also 1, 3 und 5 übrig.",
    },
    lab: {
      kind: "tree-lab" as const,
      intro:
        "Verändere die Wahrscheinlichkeiten an den Verzweigungen des zweistufigen Baumdiagramms. Beobachte P(A ∩ B), P(B) und die bedingte Wahrscheinlichkeit P(A | B).",
    },
    exerciseFocus: 0,
  },
  {
    id: "t14-haeufigkeiten-grosse-zahlen",
    title: "Häufigkeiten und das Gesetz der großen Zahlen",
    subtitle: "Absolute und relative Häufigkeit, Schätzwerte für Wahrscheinlichkeiten",
    whyItMatters:
      "Messreihen und Umfragen liefern Häufigkeiten, keine Wahrscheinlichkeiten. Du musst Häufigkeiten berechnen, vergleichen und als Schätzwerte einordnen.",
    explanation:
      "Führt man ein Zufallsexperiment n-mal durch und tritt ein Ereignis A in k Fällen ein, heißt k die absolute Häufigkeit H(A). Die relative Häufigkeit ist h(A) = H(A)/n. Sie liegt immer zwischen 0 und 1. Für das Gegenereignis gilt h(Ā) = 1 − h(A), für das sichere Ereignis h(Ω) = 1 und für das unmögliche h(leere Menge) = 0. Sind A und B unvereinbar, so addieren sich die relativen Häufigkeiten; allgemein gilt die Siebformel (Satz von Sylvester): h(A ∪ B) = h(A) + h(B) − h(A ∩ B). Mit wachsendem n pendelt sich die relative Häufigkeit eines Ereignisses in der Regel um einen festen Wert ein. Diese Erfahrung beschreibt das empirische Gesetz der großen Zahlen. Relative Häufigkeiten dienen deshalb als Schätzwerte für die Wahrscheinlichkeit P(A), und die Rechenregeln für relative Häufigkeiten übertragen sich auf Wahrscheinlichkeiten: 0 ≤ P(A) ≤ 1, P(Ā) = 1 − P(A), P(A ∪ B) = P(A) + P(B) − P(A ∩ B) und P(A ∪ B) = P(A) + P(B) für unvereinbare Ereignisse. Das eigene wiederholte Durchführen eines Experiments und die Auswertung in einer Tabelle oder einem Tabellenkalkulationsprogramm hilft, die Streuung bei kleinen n zu sehen.",
    example:
      "Ein Würfel wird 200-mal geworfen; die Sechs fällt 34-mal. Dann ist H(Sechs) = 34 und h(Sechs) = 34/200 = 0,17 = 17 %. Für das Gegenereignis „keine Sechs“ gilt h = 1 − 0,17 = 0,83. Bei einer Umfrage von 250 Personen tragen 90 eine Brille (A) und 60 haben blaue Augen (B); 25 haben beides. Dann ist h(A ∪ B) = 90/250 + 60/250 − 25/250 = 125/250 = 0,5. Als Schätzung für die Wahrscheinlichkeit, dass eine zufällig gewählte Person A oder B erfüllt, verwendet man 0,5. Bei nur 10 Würfen wäre die relative Häufigkeit viel stärker vom Zufall geprägt.",
    rule:
      "Relative Häufigkeit h(A) = H(A)/n mit 0 ≤ h(A) ≤ 1, h(Ā) = 1 − h(A) und h(A ∪ B) = h(A) + h(B) − h(A ∩ B). Bei großer Versuchszahl nutzt man h(A) als Schätzwert für P(A).",
    formulas: [
      { name: "Relative Häufigkeit", html: "h(A) = H(A) / n", quantities: "H(A) absolute Häufigkeit bei n Versuchen" },
      { name: "Gegenereignis", html: "h(Ā) = 1 − h(A)", quantities: "gilt genauso für Wahrscheinlichkeiten" },
      { name: "Siebformel", html: "h(A ∪ B) = h(A) + h(B) − h(A ∩ B)", quantities: "Satz von Sylvester" },
      { name: "Gesetz der großen Zahlen", html: "h(A) ≈ P(A) für große n", quantities: "relative Häufigkeit als Schätzwert" },
    ],
    quiz: {
      question: "Bei 400 Versuchen tritt ein Ereignis A 84-mal ein. Wie groß ist die relative Häufigkeit?",
      options: [
        "0,21, denn 84 geteilt durch 400 ergibt 0,21.",
        "84, denn die absolute Häufigkeit bleibt unverändert.",
        "0,084, denn man teilt durch 1000.",
        "4,76, denn man teilt 400 durch 84.",
      ] as [string, string, string, string],
      explanation:
        "Die relative Häufigkeit ist absolute Häufigkeit geteilt durch Versuchszahl: 84/400 = 0,21, also 21 Prozent.",
    },
    lab: {
      kind: "frequency-lab" as const,
      intro:
        "Stelle Trefferzahl k und Versuchszahl n ein. Die Balken zeigen absolute Häufigkeiten, die Anzeige die relative Häufigkeit und ihren Prozentwert. Vergleiche kleine und große n.",
    },
    exerciseFocus: 1,
  },
  {
    id: "t15-laplace-baumdiagramm",
    title: "Laplace-Experimente und Baumdiagramme",
    subtitle: "Gleichwahrscheinliche Ergebnisse und Pfadregeln",
    whyItMatters:
      "Vom fairen Würfel bis zum mehrstufigen Ziehen ohne Zurücklegen: Baumdiagramme und Pfadregeln machen Wahrscheinlichkeiten systematisch berechenbar.",
    explanation:
      "Ein Zufallsexperiment heißt Laplace-Experiment, wenn alle Ergebnisse des Ergebnisraums gleich wahrscheinlich sind. Dann gilt für jedes Ereignis A: P(A) = |A| / |Ω|, also Anzahl der günstigen Ergebnisse geteilt durch Anzahl aller Ergebnisse. Beispiele sind der faire Würfel, die faire Münze oder das Ziehen einer Kugel aus einer Urne mit gleich großen Kugeln. Bei mehrstufigen Zufallsexperimenten zeichnet man ein Baumdiagramm. Die Wahrscheinlichkeit eines Ergebnisses ist das Produkt der Wahrscheinlichkeiten entlang des zugehörigen Pfades (erste Pfadregel, Produktregel). Die Wahrscheinlichkeit eines Ereignisses erhält man durch Addition der Wahrscheinlichkeiten aller Pfade, die zu diesem Ereignis führen (zweite Pfadregel, Summenregel). An jedem Knoten gilt die Verzweigungsregel: Die Wahrscheinlichkeiten der von dort ausgehenden Zweige addieren sich zu 1. Zieht man ohne Zurücklegen, ändern sich die Wahrscheinlichkeiten nach der ersten Stufe, denn die Anzahl der verbleibenden Kugeln und die Zusammensetzung hängen vom ersten Ergebnis ab. Beim Ziehen mit Zurücklegen bleiben die Wahrscheinlichkeiten in jeder Stufe gleich.",
    example:
      "Aus einer Urne mit 3 roten und 2 blauen Kugeln werden zwei Kugeln ohne Zurücklegen gezogen. Für „zuerst rot, dann blau“ gilt P(RB) = (3/5)·(2/4) = 6/20 = 3/10. Für „genau eine rote Kugel“ sind die Pfade RB und BR günstig: P = (3/5)·(2/4) + (2/5)·(3/4) = 6/20 + 6/20 = 12/20 = 0,6. Beim Ziehen mit Zurücklegen wäre P(RB) = (3/5)·(2/5) = 6/25 = 0,24, weil sich die Wahrscheinlichkeiten in der zweiten Stufe nicht ändern. Bei einem fairen Würfel ist P(gerade Zahl) = 3/6 = 0,5, denn drei der sechs gleich wahrscheinlichen Ergebnisse sind günstig.",
    rule:
      "Laplace: P(A) = Anzahl günstiger Ergebnisse geteilt durch Anzahl aller Ergebnisse. Im Baumdiagramm: entlang eines Pfades multiplizieren, über mehrere Pfade addieren, an jedem Knoten ergibt die Summe der Zweige 1.",
    formulas: [
      { name: "Laplace-Wahrscheinlichkeit", html: "P(A) = |A| / |Ω|", quantities: "wenn alle Ergebnisse gleich wahrscheinlich sind" },
      { name: "Produktregel", html: "P(Pfad) = p₁ · p₂ · … · pₖ", quantities: "Wahrscheinlichkeiten entlang eines Pfades multiplizieren" },
      { name: "Summenregel", html: "P(E) = Summe der Pfadwahrscheinlichkeiten", quantities: "alle Pfade, die zum Ereignis E gehören" },
      { name: "Verzweigungsregel", html: "Summe der Zweigwahrscheinlichkeiten = 1", quantities: "an jedem Verzweigungsknoten" },
    ],
    quiz: {
      question: "Aus einer Urne mit 4 roten und 6 blauen Kugeln wird zweimal ohne Zurücklegen gezogen. Wie groß ist P(erst rot, dann blau)?",
      options: [
        "(4/10) · (6/9) = 24/90, denn nach rot bleiben 9 Kugeln mit 6 blauen.",
        "(4/10) · (6/10) = 24/100, denn die Wahrscheinlichkeit bleibt gleich.",
        "(4/10) + (6/10) = 1, denn man addiert die Zweige.",
        "(6/10) · (4/10) = 24/100, denn die Reihenfolge ändert nichts.",
      ] as [string, string, string, string],
      explanation:
        "Ohne Zurücklegen hat man nach der roten Kugel noch 9 Kugeln, davon 6 blaue. Entlang des Pfades multipliziert man (4/10)·(6/9) = 24/90 = 4/15.",
    },
    lab: {
      kind: "tree-lab" as const,
      intro:
        "Verändere die Zweigwahrscheinlichkeiten im Baumdiagramm und vergleiche Produkt- und Summenregel mit den angezeigten Wahrscheinlichkeiten P(A ∩ B), P(B) und P(A | B).",
    },
    exerciseFocus: 0,
  },
  {
    id: "t16-vierfeldertafel",
    title: "Vierfeldertafel",
    subtitle: "Zwei Merkmale und ihre Verknüpfungen systematisch erfassen",
    whyItMatters:
      "Umfragen und Tests erfassen oft zwei Merkmale gleichzeitig. Eine Vierfeldertafel ordnet Häufigkeiten und Wahrscheinlichkeiten so, dass Verknüpfungen leicht ablesbar sind.",
    explanation:
      "Eine Vierfeldertafel stellt zwei Ereignisse A und B mit ihren Gegenereignissen Ā und B̄ in vier Feldern dar. Die Einträge sind die absoluten Häufigkeiten der Schnittmengen A ∩ B, A ∩ B̄, Ā ∩ B und Ā ∩ B̄. Am Rand stehen die Zeilen- und Spaltensummen sowie die Gesamtzahl n. Teilt man alle Einträge durch n, erhält man die relativen Häufigkeiten beziehungsweise bei Wahrscheinlichkeiten die Wahrscheinlichkeiten der entsprechenden Schnittmengen. Aus der Tafel liest man direkt ab: P(A) ist die Zeilensumme von A geteilt durch n, P(B) die Spaltensumme von B geteilt durch n, P(A ∩ B) steht im Inneren, P(A ∪ B) = P(A) + P(B) − P(A ∩ B) und P(Ā) = 1 − P(A). Fehlen Einträge, lassen sich die übrigen über die Summenregeln bestimmen: Jede Zeile und jede Spalte ergänzt sich mit dem Gegenstück auf n. So ist die Vierfeldertafel ein Werkzeug, um aus wenigen Angaben alle Verknüpfungen zweier Ereignisse zu berechnen.",
    example:
      "In einer Klasse mit 100 Schülerinnen und Schülern spielen 60 Fußball (A), 30 spielen Schach (B), und 15 machen beides. Dann ist H(A ∩ B) = 15, H(A ∩ B̄) = 60 − 15 = 45, H(Ā ∩ B) = 30 − 15 = 15 und H(Ā ∩ B̄) = 100 − 15 − 45 − 15 = 25. Die Wahrscheinlichkeit, dass eine zufällig gewählte Person Fußball oder Schach spielt, ist P(A ∪ B) = 60/100 + 30/100 − 15/100 = 75/100 = 0,75. Die bedingte Wahrscheinlichkeit P(B | A) = 15/60 = 0,25, also jeder vierte Fußballspieler spielt auch Schach. P(A | B) = 15/30 = 0,5.",
    rule:
      "In der Vierfeldertafel stehen innen die Schnittmengen, am Rand die Summen. Aus ihnen liest du P(A), P(B), P(A ∩ B) und mit P(A ∪ B) = P(A) + P(B) − P(A ∩ B) alle Verknüpfungen ab.",
    formulas: [
      { name: "Verteilung in der Tafel", html: "A ∩ B, A ∩ B̄, Ā ∩ B, Ā ∩ B̄", quantities: "die vier inneren Felder" },
      { name: "Zeilensumme", html: "P(A) = P(A ∩ B) + P(A ∩ B̄)", quantities: "und entsprechend für Ā, B und B̄" },
      { name: "Vereinigung", html: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", quantities: "aus den Rand- und Innenfeldern" },
    ],
    quiz: {
      question: "In einer Vierfeldertafel gilt P(A) = 0,6, P(B) = 0,5 und P(A ∩ B) = 0,3. Wie groß ist P(A ∪ B)?",
      options: [
        "0,8, denn P(A ∪ B) = 0,6 + 0,5 − 0,3 = 0,8.",
        "1,1, denn man addiert 0,6 und 0,5.",
        "0,3, denn die Vereinigung ist der Schnitt.",
        "0,2, denn man subtrahiert 0,3 von 0,5.",
      ] as [string, string, string, string],
      explanation:
        "Die Formel P(A ∪ B) = P(A) + P(B) − P(A ∩ B) vermeidet die Doppelzählung des Schnitts: 0,6 + 0,5 − 0,3 = 0,8.",
    },
    lab: {
      kind: "contingency-table" as const,
      intro:
        "Verändere die vier Zellhäufigkeiten. Die Vierfeldertafel zeigt die Randsummen, P(A ∩ B) und P(A | B); prüfe, wann P(A | B) gleich P(A) ist.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T6: Stage = {
  id: STAGE_ID,
  stageNumber: 6,
  track: "T",
  title: "Grundlagen der Wahrscheinlichkeitsrechnung",
  subtitle: "Zufallsexperimente, Ereignisse, Häufigkeiten, Laplace und Vierfeldertafel",
  icon: "🎲",
  accent: "#c0566a",
  badgeTitle: "Zufall strukturieren",
  lehrplanLabel: "M13 LB 6 (T) · ca. 10 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
