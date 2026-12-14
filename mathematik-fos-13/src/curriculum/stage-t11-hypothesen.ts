import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t11-hypothesen";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 11 (T): ${topic}`;

const specs = [
  {
    id: "t23-hypothesentest-fehler",
    title: "Hypothesentest und Fehlerarten",
    subtitle: "Entscheidungsregel, Risiko erster und zweiter Art",
    whyItMatters:
      "Qualitätsprüfungen und Umfragen müssen aus einem Stichprobenergebnis eine belastbare Entscheidung treffen. Dabei sind zwei Fehler möglich, deren Wahrscheinlichkeiten du berechnen und abwägen musst.",
    explanation:
      "Bei einem einseitigen Hypothesentest geht es um den prozentualen Anteil p eines Merkmals in einer Grundgesamtheit. Man stellt eine Nullhypothese H₀ und eine Gegenhypothese H₁ auf, beispielsweise H₀: p ≤ 0,5 gegen H₁: p > 0,5 (rechtsseitiger Test) oder H₀: p ≥ 0,5 gegen H₁: p < 0,5 (linksseitiger Test). An einer Stichprobe vom Umfang n bestimmt man eine binomialverteilte Testgröße X, etwa die Anzahl der Treffer unter der Annahme p = p₀. Eine Entscheidungsregel legt einen Ablehnungsbereich und einen Annahmebereich fest: Fällt X in den Ablehnungsbereich, wird H₀ verworfen und H₁ gestützt, sonst wird H₀ beibehalten. Unabhängig vom Stichprobenergebnis sind zwei Fehler möglich. Ein Fehler erster Art liegt vor, wenn H₀ fälschlich verworfen wird, obwohl sie wahr ist; seine Wahrscheinlichkeit ist das Risiko erster Art α = P<sub>p₀</sub>(X im Ablehnungsbereich). Ein Fehler zweiter Art liegt vor, wenn H₀ fälschlich beibehalten wird, obwohl eine konkrete Alternative p₁ gilt; seine Wahrscheinlichkeit ist das Risiko zweiter Art β = P<sub>p₁</sub>(X im Annahmebereich). Je nachdem, wo man die Grenze setzt, wird der Ablehnungsbereich größer oder kleiner: Ein größerer Ablehnungsbereich senkt β, erhöht aber α; ein kleinerer senkt α, erhöht aber β. Die Wahrscheinlichkeit, eine wahre Alternative zu erkennen, heißt Trennschärfe 1 − β. Digitale Werkzeuge veranschaulichen diese Abhängigkeit.",
    example:
      "Bei einer Stichprobe mit n = 20 und p₀ = 0,5 soll ein rechtsseitiger Test H₀: p ≤ 0,5 gegen H₁: p > 0,5 durchgeführt werden. Man verwirft H₀, wenn X ≥ 14 ist. Dann ist das Risiko erster Art α = P(X ≥ 14) = 1 − P(X ≤ 13) ≈ 0,0577. Wird H₀ tatsächlich beibehalten, obwohl in Wahrheit p₁ = 0,7 gilt, so ist das Risiko zweiter Art β = P(X ≤ 13 | p₁ = 0,7) ≈ 0,3920, die Trennschärfe also etwa 0,608. Verschiebt man die Entscheidungsgrenze auf X ≥ 13, so steigt α auf P(X ≥ 13) ≈ 0,1316, während β auf P(X ≤ 12 | p₁ = 0,7) ≈ 0,2277 sinkt. Die Grenze verändert also beide Fehlerwahrscheinlichkeiten gegenläufig.",
    rule:
      "Testgröße X ist binomialverteilt unter p₀. Fehler erster Art: H₀ verworfen, obwohl wahr, Risiko α = P<sub>p₀</sub>(Ablehnungsbereich). Fehler zweiter Art: H₀ beibehalten, obwohl p₁ gilt, Risiko β = P<sub>p₁</sub>(Annahmebereich).",
    formulas: [
      { name: "Testgröße", html: "X ~ B(n; p₀)", quantities: "Anzahl der Treffer in der Stichprobe unter H₀" },
      { name: "Entscheidungsregel", html: "X ∈ Ablehnungsbereich ⇒ H₀ verwerfen", quantities: "sonst H₀ beibehalten" },
      { name: "Risiko erster Art", html: "α = P<sub>p₀</sub>(X ∈ Ablehnungsbereich)", quantities: "H₀ wird verworfen, obwohl sie wahr ist" },
      { name: "Risiko zweiter Art", html: "β = P<sub>p₁</sub>(X ∈ Annahmebereich)", quantities: "H₀ wird beibehalten, obwohl p₁ gilt" },
      { name: "Trennschärfe", html: "1 − β", quantities: "Wahrscheinlichkeit, eine wahre Alternative zu erkennen" },
    ],
    quiz: {
      question: "Was bedeutet ein Fehler erster Art bei einem Hypothesentest?",
      options: [
        "H₀ wird verworfen, obwohl sie in Wahrheit gilt.",
        "H₀ wird beibehalten, obwohl die Alternative gilt.",
        "Die Stichprobe ist zu klein, obwohl das Ergebnis stimmt.",
        "Die Gegenhypothese wird bewiesen, obwohl sie nur plausibel ist.",
      ] as [string, string, string, string],
      explanation:
        "Ein Fehler erster Art tritt auf, wenn die Nullhypothese fälschlich abgelehnt wird, obwohl sie wahr ist. Seine Wahrscheinlichkeit wird mit α bezeichnet.",
    },
    lab: {
      kind: "hypothesis-test" as const,
      intro:
        "Verändere Stichprobenumfang n, Nullhypothese p₀, Alternative p₁ und kritischen Wert k. Beobachte, wie sich Risiko erster Art, Risiko zweiter Art und Trennschärfe verschieben.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t24-signifikanzniveau-interpretation",
    title: "Signifikanzniveau, Ablehnungsbereich und Interpretation",
    subtitle: "Einseitige Signifikanztests durchführen und Ergebnisse deuten",
    whyItMatters:
      "Umfragen vor Wahlen und Qualitätstests nennen Signifikanzniveaus. Du musst den maximalen Ablehnungsbereich bestimmen und Aussagen über die Grundgesamtheit richtig deuten.",
    explanation:
      "Bei einem einseitigen Signifikanztest wird vor der Stichprobe ein Signifikanzniveau α festgelegt, häufig α = 0,05 oder α = 0,01. Man sucht den maximalen Ablehnungsbereich der Nullhypothese, dessen Wahrscheinlichkeit unter p₀ höchstens α beträgt: Beim rechtsseitigen Test H₀: p ≤ p₀ gegen H₁: p > p₀ ist das die größte Zahl k mit P<sub>p₀</sub>(X ≥ k) ≤ α, beim linksseitigen Test entsprechend die größte Zahl k mit P<sub>p₀</sub>(X ≤ k) ≤ α. Der zugehörige Annahmebereich enthält alle übrigen Werte. Mit dem kritischen Wert ergibt sich die Entscheidungsregel: Fällt die Trefferzahl in den Ablehnungsbereich, wird H₀ auf dem Signifikanzniveau α abgelehnt; sonst wird sie nicht abgelehnt. Die Interpretation muss den Sachzusammenhang beachten und Fehlinterpretationen vermeiden: Ein signifikantes Ergebnis ist kein Beweis für H₁, sondern zeigt, dass das beobachtete Ergebnis unter H₀ sehr unwahrscheinlich wäre. Wird H₀ nicht abgelehnt, heißt das nicht, dass H₀ wahr ist; oft ist der Stichprobenumfang zu klein oder das Ergebnis mit H₀ vereinbar. Das Signifikanzniveau α ist die Fehlerwahrscheinlichkeit vor der Stichprobe und keine Aussage über die Wahrscheinlichkeit, dass die eigene Entscheidung im konkreten Fall falsch ist. Bei Umfragen vor Wahlen muss man außerdem fragen, welche Grundgesamtheit befragt wurde und ob die Stichprobe repräsentativ ist.",
    example:
      "Eine Partei behauptet, mindestens 30 Prozent der Wählerinnen und Wähler zu erreichen. Man testet H₀: p ≥ 0,3 gegen H₁: p < 0,3 linksseitig mit n = 100 und α = 0,05. Gesucht ist der größte Wert k mit P<sub>0,3</sub>(X ≤ k) ≤ 0,05. Aus der Binomialverteilung erhält man P(X ≤ 19) ≈ 0,0089, P(X ≤ 20) ≈ 0,0165, P(X ≤ 21) ≈ 0,0288, P(X ≤ 22) ≈ 0,0479 und P(X ≤ 23) ≈ 0,0755. Da P(X ≤ 22) ≤ 0,05, aber P(X ≤ 23) > 0,05, ist der maximale Ablehnungsbereich {0; 1; …; 22}; der Annahmebereich ist {23; …; 100}. Werden in der Stichprobe höchstens 22 Treffer beobachtet, wird H₀ auf dem 5-Prozent-Niveau abgelehnt. Bei 22 Treffern lautet die vorsichtige Deutung: Das Ergebnis spricht gegen die Behauptung; es beweist aber nicht, dass der wahre Anteil unter 30 Prozent liegt.",
    rule:
      "Maximaler Ablehnungsbereich: größte Grenze, deren Wahrscheinlichkeit unter p₀ noch höchstens α ist. Signifikant heißt: unwahrscheinlich unter H₀, nicht: H₁ ist bewiesen. Nicht abgelehnt heißt nicht: H₀ ist wahr.",
    formulas: [
      { name: "Rechtsseitiger Test", html: "H₀: p ≤ p₀ gegen H₁: p > p₀", quantities: "Ablehnungsbereich X ≥ k mit P unter p₀ von X ≥ k höchstens α" },
      { name: "Linksseitiger Test", html: "H₀: p ≥ p₀ gegen H₁: p < p₀", quantities: "Ablehnungsbereich X ≤ k mit P unter p₀ von X ≤ k höchstens α" },
      { name: "Signifikanzniveau", html: "α = P<sub>p₀</sub>(X ∈ Ablehnungsbereich) ≤ α<sub>vorgegeben</sub>", quantities: "Fehlerwahrscheinlichkeit erster Art vor der Stichprobe" },
      { name: "Entscheidung", html: "X im Ablehnungsbereich ⇒ H₀ ablehnen", quantities: "sonst H₀ nicht ablehnen" },
    ],
    quiz: {
      question: "Was bedeutet es, wenn H₀ bei einem Signifikanztest auf dem Niveau α = 0,05 nicht abgelehnt wird?",
      options: [
        "Das Stichprobenergebnis ist mit H₀ vereinbar; H₀ ist damit nicht bewiesen.",
        "H₀ ist mit 95 Prozent Wahrscheinlichkeit wahr.",
        "H₁ ist mit 5 Prozent Wahrscheinlichkeit wahr.",
        "Der Test hat einen Rechenfehler, denn H₀ muss immer abgelehnt werden.",
      ] as [string, string, string, string],
      explanation:
        "Nicht abzulehnen bedeutet nur, dass das beobachtete Ergebnis unter H₀ nicht unwahrscheinlich genug war. Es beweist weder H₀ noch macht es H₀ wahrscheinlich.",
    },
    lab: {
      kind: "hypothesis-test" as const,
      intro:
        "Stelle Stichprobenumfang, p₀ und den kritischen Wert ein. Prüfe, ob das Risiko erster Art unter dem Signifikanzniveau bleibt, und vergleiche Annahme- und Ablehnungsbereich im Stabdiagramm.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T11: Stage = {
  id: STAGE_ID,
  stageNumber: 11,
  track: "T",
  title: "Testen von Hypothesen mit binomialverteilten Testgrößen",
  subtitle: "Einseitige Signifikanztests, Fehlerarten und Interpretation",
  icon: "⚖️",
  accent: "#7b6fb0",
  badgeTitle: "Entscheiden unter Unsicherheit",
  lehrplanLabel: "M13 LB 11 (T) · ca. 10 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
