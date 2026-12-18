import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t6-zufallsexperiment";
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
      "Ein Zufallsexperiment ist ein Vorgang, dessen Ausgang bei gleichen Bedingungen nicht vorhersehbar ist und der sich beliebig oft unter gleichen Bedingungen wiederholen lässt; die Menge aller möglichen Ergebnisse ist der Ergebnisraum Ω, seine Mächtigkeit |Ω| ist die Anzahl der Ergebnisse. Handelt es sich dagegen um einen planbaren Ablauf ohne Zufall, wie das Falten eines Blattes nach fester Anleitung, ist es kein Zufallsexperiment. Ein Ereignis E ist eine Teilmenge von Ω, das Gegenereignis Ē enthält alle Ergebnisse, die nicht in E liegen. Ein Elementarereignis enthält genau ein Ergebnis. Ereignisse können sicher (E = Ω), unmöglich (E leer) oder möglich sein. Für zwei Ereignisse A und B unterscheidet man vereinbar (A ∩ B nicht leer), unvereinbar (A ∩ B leer) und identisch (A = B). A zieht B nach sich, wenn A eine Teilmenge von B ist: Immer wenn A eintritt, tritt auch B ein. Die Verknüpfungen sind Schnitt A ∩ B (beide), Vereinigung A ∪ B (mindestens eines), Differenz A \\ B (A, aber nicht B) und Gegenereignis. Es gelten die Gesetze von De Morgan: (A ∪ B)̄ = Ā ∩ B̄ und (A ∩ B)̄ = Ā ∪ B̄, außerdem Kommutativ-, Assoziativ- und Distributivgesetze. In Venn-Diagrammen wird Ω als Rechteck gezeichnet und jedes Ereignis als Kreis; A ∩ B ist die Überlappung, A ∪ B die Vereinigungsfläche und Ā die Fläche außerhalb von A. Ein- und mehrstufige Experimente beschreibt man mit Baumdiagrammen; Urnenmodelle mit oder ohne Zurücklegen übertragen viele Sachsituationen in ein solches Schema. Bei Unregelmäßigkeiten wie gezinkten Würfeln trägt jeder Pfad seine eigene Wahrscheinlichkeit.",
    example:
      "Beim einmaligen Würfeln ist Ω = {1, 2, 3, 4, 5, 6} mit |Ω| = 6. Das Ereignis A = „gerade Zahl“ ist A = {2, 4, 6}, das Gegenereignis Ā = {1, 3, 5}. Mit B = „Zahl größer als 3“ = {4, 5, 6} gilt A ∩ B = {4, 6} („gerade und größer als 3“) und A ∪ B = {2, 3, 4, 5, 6}. Die Ereignisse A und B sind vereinbar, denn A ∩ B ist nicht leer. Nach De Morgan ist (A ∩ B)̄ = {1, 2, 3, 5} = Ā ∪ B̄ mit Ā = {1, 3, 5} und B̄ = {1, 2, 3}. Im Venn-Diagramm zu Ω = {1, …, 6} sind A und B zwei Kreise, die sich in {4, 6} überlappen. Mit C = {4, 6} zieht C das Ereignis B nach sich, denn jedes Ergebnis aus C liegt auch in B; A und C sind nicht identisch, weil 2 zu A, aber nicht zu C gehört. Beim zweistufigen Ziehen aus einer Urne ohne Zurücklegen hat jeder Pfad im Baumdiagramm die Wahrscheinlichkeit Produkt der Zweigwahrscheinlichkeiten entlang des Pfades.",
    rule:
      "Erst Ω und die Ereignisse als Mengen notieren, dann verknüpfen. Gegenereignis, Schnitt, Vereinigung und Differenz gehorchen den Mengengesetzen, insbesondere De Morgan; A zieht B nach sich, wenn A eine Teilmenge von B ist.",
    formulas: [
      { name: "Gegenereignis", html: "Ā = Ω \\ A", quantities: "alle Ergebnisse, die nicht zu A gehören" },
      { name: "Schnitt und Vereinigung", html: "A ∩ B: A und B; A ∪ B: A oder B", quantities: "Mengenverknüpfungen von Ereignissen" },
      { name: "De Morgan", html: "(A ∪ B)̄ = Ā ∩ B̄, (A ∩ B)̄ = Ā ∪ B̄", quantities: "Regeln für Gegenereignisse von Verknüpfungen" },
      { name: "A zieht B nach sich", html: "A ⊆ B", quantities: "jedes Ergebnis aus A liegt auch in B" },
      { name: "Mächtigkeit", html: "|Ω|", quantities: "Anzahl der Ergebnisse im Ergebnisraum" },
    ],
    quiz: {
      question: "Wie lautet das Gegenereignis zu A = {2, 4, 6} beim Würfeln mit Ω = {1, 2, 3, 4, 5, 6}?",
      options: [
        "Ā = {1, 3, 5}, also alle ungeraden Augenzahlen.",
        "Ā = {2, 4, 6}, denn das Gegenereignis ist gleich A.",
        "Ā = {1, 2, 3}, also die ersten drei Augenzahlen.",
        "Ā = die leere Menge, denn A ist möglich.",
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
    id: "t13b-urnenmodell-simulation",
    title: "Urnenmodell und Simulation",
    subtitle: "Zufallsexperimente mit Kugeln nachbilden und simulieren",
    whyItMatters:
      "Viele Alltagssituationen lassen sich auf ein Ziehen aus einer Urne zurückführen. Wer das Modell kennt, simuliert Experimente, die sich in der Wirklichkeit nicht beliebig oft durchführen lassen.",
    explanation:
      "Beim Urnenmodell werden die möglichen Ergebnisse eines Zufallsexperiments durch Kugeln in einer Urne dargestellt. Zieht man mit Zurücklegen, bleibt die Zusammensetzung der Urne bei jedem Zug gleich; zieht man ohne Zurücklegen, wird die Urne bei jedem Zug um eine Kugel ärmer, und die Wahrscheinlichkeiten der folgenden Züge hängen von den bisherigen Ergebnissen ab. Bei zwei Zügen entsteht ein Baumdiagramm mit vier Pfaden; die Wahrscheinlichkeit eines Pfades ist das Produkt der Zweigwahrscheinlichkeiten entlang des Pfades. Viele reale Vorgänge lassen sich so modellieren: die Auswahl von Personen, die Qualitätsprüfung einer Lieferung oder das Ziehen von Losen. Eine Simulation bildet das Zufallsexperiment mit Zufallszahlen nach. Man erzeugt gleichverteilte Zufallsziffern, ordnet sie den Ergebnissen des Experiments zu und wiederholt den Vorgang oft. Die relativen Häufigkeiten der Simulation nähern sich dann den theoretischen Wahrscheinlichkeiten an. Wichtig ist, dass die Simulation dieselbe Struktur hat wie das Original: gleiche Anzahl der Ausgänge, gleiche Wahrscheinlichkeiten und gleiche Abhängigkeiten zwischen den Stufen.",
    example:
      "Eine Urne enthält 3 rote und 2 blaue Kugeln. Es wird zweimal ohne Zurücklegen gezogen. Der Ergebnisraum ist Ω = {rr; rb; br; bb} mit |Ω| = 4. Für „zuerst rot, dann blau“ gilt P(rb) = (3/5)·(2/4) = 3/10. Für die Simulation teilt man die Ziffern 0 bis 9 so auf, dass jede Kugel gleich oft vorkommt: Die Ziffern 0 bis 5 stehen für rot, die Ziffern 6 bis 9 für blau. Für den zweiten Zug verwendet man die nächste Ziffer; die bereits gezogene Kugel darf dabei nicht mehr vorkommen. Wiederholt man die Simulation 100-mal, liegt der Anteil der Ergebnisse mit genau einer roten Kugel meist in der Nähe des theoretischen Werts P(rb) + P(br) = 3/10 + 3/10 = 0,6.",
    rule:
      "Urnenmodell: Ergebnisse als Kugeln, Ziehen mit oder ohne Zurücklegen. Simulation: Zufallsziffern den Ergebnissen zuordnen, oft wiederholen und die relativen Häufigkeiten mit den theoretischen Wahrscheinlichkeiten vergleichen.",
    formulas: [
      { name: "Ziehen mit Zurücklegen", html: "P(rot) = r/(r + b) bei jedem Zug", quantities: "r rote und b blaue Kugeln" },
      { name: "Ziehen ohne Zurücklegen", html: "P(rot im zweiten Zug) = (r − 1)/(r + b − 1)", quantities: "nach einer roten Kugel im ersten Zug" },
      { name: "Pfadregel", html: "P(Pfad) = p₁ · p₂", quantities: "Produkt der Zweigwahrscheinlichkeiten" },
      { name: "Simulation", html: "h(E) ≈ P(E) bei vielen Wiederholungen", quantities: "relative Häufigkeit als Schätzwert" },
    ],
    quiz: {
      question: "Was ändert sich beim Ziehen ohne Zurücklegen gegenüber dem Ziehen mit Zurücklegen?",
      options: [
        "Nach jedem Zug ist eine Kugel weniger in der Urne; die Wahrscheinlichkeiten der folgenden Züge hängen vom bisherigen Ergebnis ab.",
        "Die Wahrscheinlichkeiten bleiben bei jedem Zug gleich, nur die Reihenfolge der Züge ändert sich.",
        "Es können keine Ergebnisse mehr auftreten, die vorher möglich waren.",
        "Der Ergebnisraum wird kleiner, weil nur noch eine Kugel in der Urne liegt.",
      ] as [string, string, string, string],
      explanation:
        "Ohne Zurücklegen wird die Urne bei jedem Zug um eine Kugel ärmer. Deshalb hängen die Wahrscheinlichkeiten der zweiten Stufe vom Ergebnis der ersten Stufe ab; der Ergebnisraum selbst bleibt gleich.",
    },
    lab: {
      kind: "urn-lab" as const,
      intro:
        "Stelle die Anzahl roter und blauer Kugeln ein und wähle, ob mit oder ohne Zurücklegen gezogen wird. Ziehe einzelne Kugeln oder starte eine Simulation und vergleiche die relative Häufigkeit mit der erwarteten Quote.",
    },
    exerciseFocus: 0,
  },
];

export const STAGE_T6: Stage = {
  id: STAGE_ID,
  stageNumber: 6,
  track: "T",
  title: "Zufallsexperiment und Ereignis",
  subtitle: "Ergebnisräume, Ereignisse, Mengenverknüpfungen und Simulation mit dem Urnenmodell",
  icon: "🎲",
  accent: "#c0566a",
  badgeTitle: "Zufall strukturieren",
  lehrplanLabel: "M13 LB 6 (T) · ca. 8 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
