import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-8-hypothesentest";
const tracks = ["NT"] as const;

const specs = [
  {
    id: "h1-testidee",
    title: "Hypothesen und einseitiger Test",
    subtitle: "Nullhypothese, Gegenhypothese und Entscheidungsregel",
    explanation:
      "Ein einseitiger Hypothesentest prüft, ob ein Anteil p auffällig größer oder kleiner als p₀ ist. Die Nullhypothese H₀ behauptet p ≤ p₀ beziehungsweise p ≥ p₀, die Gegenhypothese H₁ die entgegengesetzte Richtung. Eine binomialverteilte Trefferzahl ist die Testgröße.",
    example:
      "Vermutest du einen höheren Anteil fehlerhafter Teile als 5 Prozent, testest du H₀: p ≤ 0,05 gegen H₁: p > 0,05. Ein rechtsseitiger Ablehnungsbereich enthält dann große Trefferzahlen.",
    rule:
      "Die vermutete Abweichung bestimmt die Testrichtung: zu groß → rechtsseitig, zu klein → linksseitig.",
    formulas: [
      { name: "Rechtsseitiger Test", html: "H₀: p ≤ p₀ gegen H₁: p > p₀", quantities: "Ablehnungsbereich mit großen X-Werten" },
      { name: "Linksseitiger Test", html: "H₀: p ≥ p₀ gegen H₁: p < p₀", quantities: "Ablehnungsbereich mit kleinen X-Werten" },
    ],
    quiz: {
      question: "Welche Testrichtung passt zur Vermutung p > 0,4?",
      options: [
        "Rechtsseitig.",
        "Linksseitig.",
        "Zweiseitig ohne Ablehnungsbereich.",
        "Gar kein Test.",
      ] as [string, string, string, string],
      explanation: "Auffällig große Trefferzahlen sprechen für p > p₀; deshalb liegt der Ablehnungsbereich rechts.",
    },
    exerciseFocus: 0,
  },
  {
    id: "h2-fehlerarten",
    title: "Fehler erster und zweiter Art",
    subtitle: "Fehlentscheidungen und ihre Wahrscheinlichkeiten",
    explanation:
      "Ein Fehler erster Art lehnt eine wahre Nullhypothese ab. Ein Fehler zweiter Art nimmt H₀ an, obwohl eine konkrete Alternative p₁ gilt. Ihre Wahrscheinlichkeiten hängen von p₀, p₁, n und dem Ablehnungsbereich ab.",
    example:
      "Beim rechtsseitigen Test mit H₀: p ≤ 0,4 sei der Ablehnungsbereich {18, …, 30}. Unter p₀ = 0,4 berechnest du α = P(X ≥ 18). Unter p₁ = 0,6 ist β = P(X ≤ 17).",
    rule:
      "α gehört zum Fehler erster Art unter H₀; β zum Fehler zweiter Art unter einer festgelegten Alternative p₁.",
    formulas: [
      { name: "Fehler 1. Art", html: "α = P(H₀ ablehnen | H₀ wahr)", quantities: "falsche Ablehnung" },
      { name: "Fehler 2. Art", html: "β = P(H₀ annehmen | p = p₁)", quantities: "falsche Annahme bei konkreter Alternative" },
    ],
    quiz: {
      question: "Wann liegt ein Fehler erster Art vor?",
      options: [
        "H₀ wird abgelehnt, obwohl H₀ wahr ist.",
        "H₀ wird angenommen, obwohl H₁ wahr ist.",
        "H₀ und H₁ sind identisch.",
        "Die Stichprobe hat genau n Elemente.",
      ] as [string, string, string, string],
      explanation: "„Erste Art“ bedeutet, gegen die wahre Nullhypothese zu entscheiden.",
    },
    exerciseFocus: 1,
  },
  {
    id: "h3-entscheidungsregel-aendern",
    title: "Entscheidungsregel und Fehlerrisiko",
    subtitle: "Schwellenwert und Zielkonflikt von α und β",
    explanation:
      "Eine strengere Entscheidungsregel, die H₀ seltener ablehnt, verkleinert meist α und vergrößert β. Eine größere Stichprobe kann beide Risiken reduzieren. Deshalb legst du Stichprobenumfang und Schwelle nach der Bedeutung der Fehler fest.",
    example:
      "Wird im rechtsseitigen Test die kritische Grenze von 14 auf 16 erhöht, wird H₀ seltener abgelehnt. Damit sinkt α, aber einige Stichproben mit echter Erhöhung landen nun im Annahmebereich: β steigt.",
    rule:
      "Grenze schärfer machen verringert falsche Ablehnungen, erkennt eine wirkliche Abweichung aber eventuell seltener.",
    formulas: [
      { name: "Rechtsseitig ablehnen", html: "X ≥ k", quantities: "größeres k macht die Ablehnung strenger" },
      { name: "Annahme", html: "X ≤ k − 1", quantities: "Gegenereignis zum Ablehnungsbereich" },
    ],
    quiz: {
      question: "Was bewirkt bei festem n ein größeres k im rechtsseitigen Test?",
      options: [
        "α wird kleiner, β steigt in der Regel.",
        "α und β werden beide zwingend kleiner.",
        "Die Verteilung verliert ihren Binomialcharakter.",
        "p₀ ändert sich automatisch.",
      ] as [string, string, string, string],
      explanation: "Die härtere Grenze lehnt H₀ seltener ab; dadurch sinkt α, aber eine reale Alternative wird leichter übersehen.",
    },
    exerciseFocus: 0,
  },
  {
    id: "h4-signifikanzniveau",
    title: "Signifikanzniveau und maximaler Ablehnungsbereich",
    subtitle: "Kritischen Wert für ein vorgegebenes α bestimmen",
    explanation:
      "Das Signifikanzniveau αmax begrenzt das erlaubte Risiko erster Art. Beim rechtsseitigen Test suchst du den größten Ablehnungsbereich {k, …, n}, für den Pₚ₀(X ≥ k) noch höchstens αmax ist. Damit wird k möglichst klein, ohne αmax zu überschreiten.",
    example:
      "Für einen Test mit P₀(X ≥ 12) = 0,072 und P₀(X ≥ 13) = 0,031 bei αmax = 0,05 ist k = 13 der kritische Wert. Der maximale Ablehnungsbereich ist {13, …, n}.",
    rule:
      "Teste rechtsseitig die Schwellen von groß zu klein oder nutze F; die endgültige Schwelle muss α ≤ αmax und der nächstgrößere Ablehnungsbereich α > αmax erfüllen.",
    formulas: [
      { name: "Signifikanzniveau", html: "P(H₀ ablehnen | p = p₀) ≤ αₘₐₓ", quantities: "Risiko 1. Art ist nach oben begrenzt" },
      { name: "Rechtsseitige Grenze", html: "k = min{j | P(X ≥ j) ≤ αₘₐₓ}", quantities: "maximaler zulässiger Ablehnungsbereich" },
    ],
    quiz: {
      question: "Warum ist k = 12 falsch, wenn P(X ≥ 12) = 0,072 und α = 0,05?",
      options: [
        "Das Risiko erster Art wäre mit 0,072 größer als erlaubt.",
        "0,072 ist kleiner als 0,05.",
        "Der Ablehnungsbereich wäre zu klein.",
        "n wäre negativ.",
      ] as [string, string, string, string],
      explanation: "Das vorgegebene Signifikanzniveau begrenzt P(H₀ ablehnen | p₀) von oben.",
    },
    exerciseFocus: 1,
  },
  {
    id: "h5-test-interpretieren",
    title: "Testergebnisse richtig interpretieren",
    subtitle: "Signifikant ist nicht gleich wahr oder wichtig",
    explanation:
      "Ein Ergebnis im Ablehnungsbereich spricht gegen H₀ unter der gewählten Regel, beweist H₁ aber nicht sicher. Ein Ergebnis im Annahmebereich beweist H₀ ebenfalls nicht. Entscheidend sind Modellannahmen, Stichprobenziehung, Effektgröße und praktische Bedeutung.",
    example:
      "Eine Umfrage liefert einen signifikant höheren Anteil als 50 Prozent. Das bedeutet: Unter dem 50-Prozent-Modell wäre das Ergebnis selten. Es sagt weder, dass die ganze Bevölkerung sicher über 50 Prozent liegt, noch ob die Abweichung groß genug für eine praktische Maßnahme ist.",
    rule:
      "Formuliere nur die Aussage, die das Stichprobenergebnis und die gewählte Regel tragen; keine Sicherheit und keine Kausalität hinzufügen.",
    formulas: [
      { name: "Statistische Entscheidung", html: "Ergebnis ∈ Ablehnungsbereich ⇨ H₀ ablehnen", quantities: "bezogen auf α und das Modell" },
      { name: "Annahmebereich", html: "Ergebnis ∉ Ablehnungsbereich ⇨ kein Beleg gegen H₀", quantities: "nicht „H₀ bewiesen“" },
    ],
    quiz: {
      question: "Was bedeutet ein nicht signifikanter Wert korrekt?",
      options: [
        "Die Daten liefern unter der gewählten Regel keinen hinreichenden Grund, H₀ abzulehnen.",
        "H₀ ist bewiesen.",
        "H₁ ist unmöglich.",
        "Kein Zufallsfehler kann auftreten.",
      ] as [string, string, string, string],
      explanation: "Nicht signifikant ist eine Entscheidung über die Evidenzregel, kein Beweis für die Nullhypothese.",
    },
    exerciseFocus: 0,
  },
].map((spec) => ({
  ...spec,
  tracks,
  lehrplan: `M12 LB 6 (NT): ${spec.title}`,
  whyItMatters:
    "Hypothesentests strukturieren Entscheidungen in Qualitätskontrolle und Umfragen. Fehlinterpretationen können die Statistik überzeugender erscheinen lassen, als sie ist.",
  lab: {
    kind: "hypothesis-test" as const,
    intro:
      "Stelle p₀, Alternative, Stichprobenumfang und kritischen Wert ein. Die Readouts trennen Risiko erster Art, Trennschärfe und Risiko zweiter Art.",
  },
}));

export const STAGE_HYPOTHESIS: Stage = {
  id: STAGE_ID,
  stageNumber: 8,
  title: "Hypothesen testen",
  subtitle: "Einseitige Tests, Fehler, Signifikanzniveau und Deutung",
  icon: "H₀",
  accent: "#c45d42",
  badgeTitle: "Risikobewusst testen",
  lehrplanLabel: "M12 LB 6 (NT)",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...spec.tracks] },
    ),
  ),
};
