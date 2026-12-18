import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t7-haeufigkeit";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 7 (T): ${topic}`;

const specs = [
  {
    id: "t14-haeufigkeiten-grosse-zahlen",
    title: "Häufigkeiten und das Gesetz der großen Zahlen",
    subtitle: "Absolute und relative Häufigkeit, Schätzwerte für Wahrscheinlichkeiten",
    whyItMatters:
      "Messreihen und Umfragen liefern Häufigkeiten, keine Wahrscheinlichkeiten. Du musst Häufigkeiten berechnen, vergleichen und als Schätzwerte einordnen.",
    explanation:
      "Führt man ein Zufallsexperiment n-mal durch und tritt ein Ereignis A in k Fällen ein, heißt k die absolute Häufigkeit H(A). Die relative Häufigkeit ist h(A) = H(A)/n. Sie liegt immer zwischen 0 und 1. Für das Gegenereignis gilt h(Ā) = 1 − h(A), für das sichere Ereignis h(Ω) = 1 und für das unmögliche h(leere Menge) = 0. Sind A und B unvereinbar, so addieren sich die relativen Häufigkeiten; allgemein gilt die Siebformel (Satz von Sylvester): h(A ∪ B) = h(A) + h(B) − h(A ∩ B). Mit wachsendem n pendelt sich die relative Häufigkeit eines Ereignisses in der Regel um einen festen Wert ein. Diese Erfahrung beschreibt das empirische Gesetz der großen Zahlen. Relative Häufigkeiten dienen deshalb als Schätzwerte für die Wahrscheinlichkeit P(A), und die Rechenregeln für relative Häufigkeiten übertragen sich auf Wahrscheinlichkeiten: 0 ≤ P(A) ≤ 1, P(Ā) = 1 − P(A), P(A ∪ B) = P(A) + P(B) − P(A ∩ B) und P(A ∪ B) = P(A) + P(B) für unvereinbare Ereignisse. Das eigene wiederholte Durchführen eines Experiments und die Auswertung in einer Tabelle oder einem Tabellenkalkulationsprogramm hilft, die Streuung bei kleinen n zu sehen.",
    example:
      "Ein Würfel wird 200-mal geworfen; die Sechs fällt 34-mal. Dann ist H(Sechs) = 34 und h(Sechs) = 34/200 = 0,17 = 17 %. Für das Gegenereignis „keine Sechs“ gilt h = 1 − 0,17 = 0,83. Bei einer Umfrage von 250 Personen tragen 90 eine Brille (A) und 60 haben blaue Augen (B); 25 haben beides. Dann ist h(A ∪ B) = 90/250 + 60/250 − 25/250 = 125/250 = 0,5. Als Schätzung für die Wahrscheinlichkeit, dass eine zufällig gewählte Person A oder B erfüllt, verwendet man 0,5. Bei nur 10 Würfen wäre die relative Häufigkeit viel stärker vom Zufall geprägt.",
    rule:
      "Relative Häufigkeit h(A) = H(A)/n mit 0 ≤ h(A) ≤ 1, h(Ā) = 1 − h(A) und h(A ∪ B) = h(A) + h(B) − h(A ∩ B). Bei großer Versuchszahl nutzt man h(A) als Schätzwert für P(A).",
    formulas: [
      { name: "Relative Häufigkeit", html: "h(A) = H(A) / n", quantities: "H(A) absolute Häufigkeit bei n Versuchen" },
      { name: "Gegenereignis", html: "h(Ā) = 1 − h(A)", quantities: "gilt genauso für Wahrscheinlichkeiten" },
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
      "Ein Zufallsexperiment heißt Laplace-Experiment, wenn alle Ergebnisse des Ergebnisraums gleich wahrscheinlich sind. Dann gilt für jedes Ereignis A: P(A) = |A| / |Ω|, also Anzahl der günstigen Ergebnisse geteilt durch Anzahl aller Ergebnisse. Beispiele sind der faire Würfel, die faire Münze oder das Ziehen einer Kugel aus einer Urne mit gleich großen Kugeln. Nicht jedes Zufallsexperiment ist ein Laplace-Experiment: Bei einem gezinkten Würfel oder einer Reißzwecke sind die Ergebnisse nicht gleich wahrscheinlich, und man braucht andere Modelle. Bei mehrstufigen Zufallsexperimenten zeichnet man ein Baumdiagramm. Die Wahrscheinlichkeit eines Ergebnisses ist das Produkt der Wahrscheinlichkeiten entlang des zugehörigen Pfades (erste Pfadregel, Produktregel). Die Wahrscheinlichkeit eines Ereignisses erhält man durch Addition der Wahrscheinlichkeiten aller Pfade, die zu diesem Ereignis führen (zweite Pfadregel, Summenregel). An jedem Knoten gilt die Verzweigungsregel: Die Wahrscheinlichkeiten der von dort ausgehenden Zweige addieren sich zu 1. Zieht man ohne Zurücklegen, ändern sich die Wahrscheinlichkeiten nach der ersten Stufe, denn die Anzahl der verbleibenden Kugeln und die Zusammensetzung hängen vom ersten Ergebnis ab. Beim Ziehen mit Zurücklegen bleiben die Wahrscheinlichkeiten in jeder Stufe gleich.",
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
      "Eine Vierfeldertafel stellt zwei Ereignisse A und B mit ihren Gegenereignissen Ā und B̄ in vier Feldern dar. Die Einträge sind die absoluten Häufigkeiten der Schnittmengen A ∩ B, A ∩ B̄, Ā ∩ B und Ā ∩ B̄. Am Rand stehen die Zeilen- und Spaltensummen sowie die Gesamtzahl n. Teilt man alle Einträge durch n, erhält man die relativen Häufigkeiten beziehungsweise bei Wahrscheinlichkeiten die Wahrscheinlichkeiten der entsprechenden Schnittmengen. Aus der Tafel liest man direkt ab: P(A) ist die Zeilensumme von A geteilt durch n, P(B) die Spaltensumme von B geteilt durch n, P(A ∩ B) steht im Inneren, P(A ∪ B) = P(A) + P(B) − P(A ∩ B) und P(Ā) = 1 − P(A). Fehlen Einträge, lassen sich die übrigen über die Summenregeln bestimmen: Jede Zeile und jede Spalte ergänzt sich mit dem Gegenstück auf n. So ist die Vierfeldertafel ein Werkzeug, um aus wenigen Angaben alle Verknüpfungen zweier Ereignisse zu berechnen.",
    example:
      "In einer Klasse mit 100 Schülerinnen und Schülern spielen 60 Fußball (A), 30 spielen Schach (B), und 15 machen beides. Dann ist H(A ∩ B) = 15, H(A ∩ B̄) = 60 − 15 = 45, H(Ā ∩ B) = 30 − 15 = 15 und H(Ā ∩ B̄) = 100 − 15 − 45 − 15 = 25. Die Wahrscheinlichkeit, dass eine zufällig gewählte Person Fußball oder Schach spielt, ist P(A ∪ B) = 60/100 + 30/100 − 15/100 = 75/100 = 0,75. Die bedingte Wahrscheinlichkeit P(B | A) = 15/60 = 0,25, also jeder vierte Fußballspieler spielt auch Schach. P(A | B) = 15/30 = 0,5.",
    rule:
      "In der Vierfeldertafel stehen innen die Schnittmengen, am Rand die Summen. Aus ihnen liest du P(A), P(B), P(A ∩ B) und mit P(A ∪ B) = P(A) + P(B) − P(A ∩ B) alle Verknüpfungen ab.",
    formulas: [
      { name: "Verteilung in der Tafel", html: "A ∩ B, A ∩ B̄, Ā ∩ B, Ā ∩ B̄", quantities: "die vier inneren Felder" },
      { name: "Zeilensumme", html: "P(A) = P(A ∩ B) + P(A ∩ B̄)", quantities: "und entsprechend für Ā, B und B̄" },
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
  {
    id: "t17-bedingte-wahrscheinlichkeit",
    title: "Bedingte Wahrscheinlichkeit",
    subtitle: "P(A | B), P(B | A) und P(A ∩ B) unterscheiden",
    whyItMatters:
      "Ob ein Ereignis wahrscheinlich ist, hängt oft von einer Vorbedingung ab. Verwechselt man bedingte Wahrscheinlichkeit mit der gemeinsamen Wahrscheinlichkeit, entstehen falsche Schlüsse.",
    explanation:
      "Bei einem Zufallsexperiment kann das Eintreten eines Ereignisses B die Wahrscheinlichkeit für ein Ereignis A verändern. Die bedingte Wahrscheinlichkeit von A unter der Bedingung B ist P(A | B) = P(A ∩ B) / P(B), sofern P(B) > 0. Sie beschreibt die Wahrscheinlichkeit von A, wenn man bereits weiß, dass B eingetreten ist; der Ergebnisraum wird dadurch auf B eingeschränkt. Aus der Definition folgt die Multiplikationsregel P(A ∩ B) = P(B) · P(A | B) = P(A) · P(B | A). In einem Baumdiagramm stehen an den Zweigen der zweiten Stufe bedingte Wahrscheinlichkeiten, etwa P(B | A) und P(B | Ā); die Pfadwahrscheinlichkeit P(A ∩ B) ist das Produkt aus P(A) und P(B | A). In einer Vierfeldertafel berechnet man P(A | B) aus dem Feld A ∩ B geteilt durch die Spaltensumme von B. Drei Größen müssen sauber unterschieden werden: P(A ∩ B) beschreibt „A und B gemeinsam“, P(A | B) beschreibt „A, wenn B schon bekannt ist“ und P(B | A) beschreibt „B, wenn A schon bekannt ist“. Sie sind nur in Sonderfällen gleich groß. Im Sachkontext muss die Bedingung treffend formuliert werden, etwa „Wahrscheinlichkeit für eine Krankheit bei positivem Test“ im Unterschied zu „Wahrscheinlichkeit für einen positiven Test bei Krankheit“.",
    example:
      "In einer Gruppe von 200 Personen haben 40 eine bestimmte Allergie A, 60 zeigen ein Symptom B, und 24 haben sowohl Allergie als auch Symptom. Dann ist P(A) = 40/200 = 0,2, P(B) = 60/200 = 0,3 und P(A ∩ B) = 24/200 = 0,12. Die bedingte Wahrscheinlichkeit P(A | B) = P(A ∩ B)/P(B) = 0,12/0,3 = 0,4, also 40 Prozent der Personen mit Symptom haben die Allergie. Umgekehrt ist P(B | A) = 0,12/0,2 = 0,6. Dass P(A | B) = 0,4 und P(B | A) = 0,6 verschieden sind, zeigt, warum man die Bedingung nicht vertauschen darf. Mit der Multiplikationsregel gilt passend P(A ∩ B) = P(A)·P(B | A) = 0,2·0,6 = 0,12.",
    rule:
      "P(A | B) = P(A ∩ B)/P(B). Die Bedingung steht rechts vom Strich; P(A ∩ B), P(A | B) und P(B | A) beschreiben drei verschiedene Situationen.",
    formulas: [
      { name: "Bedingte Wahrscheinlichkeit", html: "P(A | B) = P(A ∩ B) / P(B)", quantities: "P(B) > 0" },
      { name: "Multiplikationsregel", html: "P(A ∩ B) = P(A) · P(B | A) = P(B) · P(A | B)", quantities: "Produkt aus erster Stufe und bedingter Wahrscheinlichkeit" },
      { name: "Aus der Vierfeldertafel", html: "P(A | B) = H(A ∩ B) / H(B)", quantities: "Schnitt durch die Spaltensumme der Bedingung" },
    ],
    quiz: {
      question: "Es gilt P(A) = 0,5, P(B) = 0,4 und P(A ∩ B) = 0,2. Wie groß ist P(A | B)?",
      options: [
        "0,5, denn P(A | B) = 0,2 geteilt durch 0,4 = 0,5.",
        "0,2, denn das ist die Wahrscheinlichkeit des Schnitts.",
        "0,4, denn die Bedingung wird übernommen.",
        "0,8, denn man addiert 0,4 und 0,4.",
      ] as [string, string, string, string],
      explanation:
        "Nach Definition ist P(A | B) = P(A ∩ B)/P(B) = 0,2/0,4 = 0,5. Der Schnitt 0,2 ist nicht die bedingte Wahrscheinlichkeit.",
    },
    lab: {
      kind: "tree-lab" as const,
      intro:
        "Verändere P(A), P(B | A) und P(B | Ā). Die Anzeige unterscheidet P(A ∩ B), P(B) und P(A | B); beobachte, wie eine Änderung von P(A) die bedingte Wahrscheinlichkeit verschiebt.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t18-unabhaengigkeit-fehlinterpretation",
    title: "Stochastische Unabhängigkeit und Fehlinterpretationen",
    subtitle: "Unabhängigkeit prüfen und Statistiken kritisch lesen",
    whyItMatters:
      "Zeitungen und Wahlprognosen verwechseln oft Unabhängigkeit, Bedingung und Ursache. Wer die Rechenkriterien kennt, erkennt falsche Folgerungen.",
    explanation:
      "Zwei Ereignisse A und B heißen stochastisch unabhängig, wenn das Eintreten des einen die Wahrscheinlichkeit des anderen nicht verändert. Das ist genau dann der Fall, wenn P(A ∩ B) = P(A) · P(B) gilt. Ist zusätzlich P(B) > 0, sind dazu äquivalent P(A | B) = P(A) und mit P(A) > 0 auch P(B | A) = P(B). In einer Vierfeldertafel prüft man die Unabhängigkeit am einfachsten über die Produkte der Diagonalzellen: n₁₁·n₀₀ = n₁₀·n₀₁ beziehungsweise P(A ∩ B) = P(A)·P(B). Unabhängigkeit nutzt man beim Anfertigen von Vierfeldertafeln und Baumdiagrammen, weil sich fehlende Zellwahrscheinlichkeiten dann durch Multiplizieren ergeben. Wichtig: Unabhängigkeit bedeutet nicht Unvereinbarkeit und nicht Ursachenfreiheit im kausalen Sinn. Häufige Fehlinterpretationen statistischer Aussagen sind das Vertauschen von Ereignis und Bedingung (P(A | B) mit P(B | A) verwechseln) und das Übersehen der Grundgesamtheit, auf die sich eine Zahl bezieht. Bei politischen oder gesellschaftlichen Zahlen prüft man deshalb, welche Bedingung gilt, welche Gruppe betrachtet wird und ob eine Korrelation fälschlich als Ursache gedeutet wird.",
    example:
      "Bei 100 Personen gilt: 20 haben Merkmal A, 30 Merkmal B, 6 haben beide. Dann ist P(A) = 0,2, P(B) = 0,3 und P(A ∩ B) = 0,06. Wegen 0,2 · 0,3 = 0,06 ist P(A ∩ B) = P(A)·P(B), also sind A und B stochastisch unabhängig. Die Felder der Vierfeldertafel sind n₁₁ = 6, n₁₀ = 14, n₀₁ = 24 und n₀₀ = 56. Wegen 6·56 = 336 und 14·24 = 336 gilt auch das Diagonalenkriterium n₁₁·n₀₀ = n₁₀·n₀₁. Gäbe es dagegen 12 Personen mit beiden Merkmalen, wäre P(A ∩ B) = 0,12 ungleich 0,06, also läge Abhängigkeit vor. Ein Zeitungsartikel, der aus „80 Prozent der Befragten mit Symptom hatten Kontakt“ folgert, fast alle Kontaktpersonen würden krank, verwechselt P(Symptom | Kontakt) mit P(Kontakt | Symptom).",
    rule:
      "Unabhängig heißt P(A ∩ B) = P(A)·P(B), äquivalent P(A | B) = P(A) beziehungsweise P(B | A) = P(B). Prüfe bei Statistiken immer, welche Bedingung gemeint ist und auf welche Grundgesamtheit sich die Zahl bezieht.",
    formulas: [
      { name: "Unabhängigkeit", html: "P(A ∩ B) = P(A) · P(B)", quantities: "Multiplikationskriterium" },
      { name: "Bedingte Fassung", html: "P(A | B) = P(A) und P(B | A) = P(B)", quantities: "falls die bedingenden Wahrscheinlichkeiten größer als null sind" },
      { name: "Prüfung in der Vierfeldertafel", html: "n₁₁ · n₀₀ = n₁₀ · n₀₁", quantities: "Produkte der Diagonalzellen vergleichen" },
    ],
    quiz: {
      question: "Welche Gleichung ist das Kriterium für die stochastische Unabhängigkeit zweier Ereignisse A und B?",
      options: [
        "P(A ∩ B) = P(A) · P(B).",
        "P(A ∪ B) = P(A) + P(B).",
        "P(A | B) = P(B | A) für alle A und B.",
        "P(A ∩ B) = 0, denn unabhängige Ereignisse schließen sich aus.",
      ] as [string, string, string, string],
      explanation:
        "Unabhängigkeit bedeutet, dass das eine Ereignis die Wahrscheinlichkeit des anderen nicht beeinflusst. Das ist gleichbedeutend mit P(A ∩ B) = P(A)·P(B).",
    },
    lab: {
      kind: "contingency-table" as const,
      intro:
        "Verändere die vier Felder der Vierfeldertafel. Die Anzeige prüft, ob P(A | B) gleich P(A) ist, und markiert, ob Unabhängigkeit vorliegt.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T7: Stage = {
  id: STAGE_ID,
  stageNumber: 7,
  track: "T",
  title: "Relative Häufigkeit und Wahrscheinlichkeit",
  subtitle: "Häufigkeiten, Vierfeldertafel, Laplace, Baumdiagramme, bedingte Wahrscheinlichkeit und Unabhängigkeit",
  icon: "🎯",
  accent: "#a0528a",
  badgeTitle: "Häufigkeit und Wahrscheinlichkeit",
  lehrplanLabel: "M13 LB 7 (T) · ca. 14 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
