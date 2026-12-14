import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t7-bedingte";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 7 (T): ${topic}`;

const specs = [
  {
    id: "t17-bedingte-wahrscheinlichkeit",
    title: "Bedingte Wahrscheinlichkeit",
    subtitle: "P(A | B), P(B | A) und P(A ∩ B) unterscheiden",
    whyItMatters:
      "Ob ein Ereignis wahrscheinlich ist, hängt oft von einer Vorbedingung ab. Verwechselt man bedingte Wahrscheinlichkeit mit der gemeinsamen Wahrscheinlichkeit, entstehen falsche Schlüsse.",
    explanation:
      "Bei einem Zufallsexperiment kann das Eintreten eines Ereignisses B die Wahrscheinlichkeit für ein Ereignis A verändern. Die bedingte Wahrscheinlichkeit von A unter der Bedingung B ist P(A | B) = P(A ∩ B) / P(B), sofern P(B) > 0. Sie beschreibt die Wahrscheinlichkeit von A, wenn man bereits weiß, dass B eingetreten ist; der Ergebnisraum wird dadurch auf B eingeschränkt. Aus der Definition folgt die Multiplikationsregel P(A ∩ B) = P(B) · P(A | B) = P(A) · P(B | A). In einem Baumdiagramm stehen an den Zweigen der zweiten Stufe bedingte Wahrscheinlichkeiten, etwa P(B | A) und P(B | Ā); die Pfadwahrscheinlichkeit P(A ∩ B) ist das Produkt aus P(A) und P(B | A). In einer Vierfeldertafel berechnet man P(A | B) aus dem Feld A ∩ B geteilt durch die Spaltensumme von B. Drei Größen müssen sauber unterschieden werden: P(A ∩ B) beschreibt „A und B gemeinsam“, P(A | B) beschreibt „A, wenn B schon bekannt ist“ und P(B | A) beschreibt „B, wenn A schon bekannt ist“. Sie sind nur in Sonderfällen gleich groß. Im Sachkontext muss die Bedingung treffend formuliert werden, etwa „Wahrscheinlichkeit für eine Krankheit bei positivem Test“ im Unterschied zu „Wahrscheinlichkeit für einen positiven Test bei Krankheit“.",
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
      "Zwei Ereignisse A und B heißen stochastisch unabhängig, wenn das Eintreten des einen die Wahrscheinlichkeit des anderen nicht verändert. Das ist genau dann der Fall, wenn P(A ∩ B) = P(A) · P(B) gilt. Ist zusätzlich P(B) > 0, sind dazu äquivalent P(A | B) = P(A) und mit P(A) > 0 auch P(B | A) = P(B). In einer Vierfeldertafel prüft man die Unabhängigkeit am einfachsten über die Produkte der Diagonalzellen: n₁₁·n₀₀ = n₁₀·n₀₁ beziehungsweise P(A ∩ B) = P(A)·P(B). Unabhängigkeit nutzt man beim Anfertigen von Vierfeldertafeln und Baumdiagrammen, weil sich fehlende Zellwahrscheinlichkeiten dann durch Multiplizieren ergeben. Wichtig: Unabhängigkeit bedeutet nicht Unvereinbarkeit und nicht Ursachenfreiheit im kausalen Sinn. Häufige Fehlinterpretationen statistischer Aussagen sind das Vertauschen von Ereignis und Bedingung (P(A | B) mit P(B | A) verwechseln), das Übersehen der Grundgesamtheit oder das Ändern bedingter Wahrscheinlichkeiten je nach betrachteter Teilmenge der Daten, wie beim Simpson-Paradoxon: Ein Zusammenhang in Teilgruppen kann sich in der Gesamtgruppe umkehren, weil sich die Gruppengrößen und die Verteilung eines Störfaktors unterscheiden. Bei politischen oder gesellschaftlichen Zahlen prüft man deshalb, welche Bedingung gilt, welche Gruppe betrachtet wird und ob eine Korrelation fälschlich als Ursache gedeutet wird.",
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
  title: "Bedingte Wahrscheinlichkeit und stochastische Unabhängigkeit",
  subtitle: "Bedingen, unterscheiden, Unabhängigkeit prüfen und Statistiken lesen",
  icon: "🔀",
  accent: "#a0528a",
  badgeTitle: "Bedingung beachten",
  lehrplanLabel: "M13 LB 7 (T) · ca. 10 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
