import type { Stage } from "../model/types";
import { defineLesson } from "./builders";

const STAGE_ID = "stage-t5-dgl";
const tracks = ["T"] as const;
const L = (topic: string) => `M13 LB 5 (T): ${topic}`;

const specs = [
  {
    id: "t11-dgl-begriff-loesungen",
    title: "Gewöhnliche Differenzialgleichungen",
    subtitle: "Begriff, Ordnung und Lösungen prüfen",
    whyItMatters:
      "Differenzialgleichungen beschreiben Wachstum, Zerfall und Schwingungen über die Änderungsrate. Bevor du löst, musst du prüfen, was eine Lösung erfüllen muss.",
    explanation:
      "Eine gewöhnliche Differenzialgleichung (DGL) ist eine Gleichung, in der eine gesuchte Funktion y = y(x) und mindestens eine ihrer Ableitungen vorkommen. Gewöhnlich bedeutet: Es gibt nur eine unabhängige Variable. Die Ordnung ist die höchste vorkommende Ableitung. Beispiele: y′ = 2x ist eine DGL erster Ordnung, y″ + y = 0 eine DGL zweiter Ordnung, allgemein F(x, y, y′, …, y<sup>(n)</sup>) = 0 oder y<sup>(n)</sup> = f(x, y, y′, …, y<sup>(n−1)</sup>). Eine Funktion y ist Lösung, wenn sie in die DGL eingesetzt wird und die Gleichung für alle x des betrachteten Intervalls erfüllt. Eine allgemeine Lösung enthält so viele frei wählbare Konstanten wie die Ordnung; durch Anfangswerte werden daraus spezielle Lösungen. Aus einer DGL erster Ordnung in der Form y′ = f(x, y) liest man unmittelbar Eigenschaften der Lösungsgraphen ab: Ist f(x, y) > 0, so ist jede Lösung dort steigend; ist f(x, y) < 0, so ist sie fallend. Bei y′ = k·y etwa wachsen Lösungen für k > 0, fallen für k < 0 und sind für k = 0 konstant.",
    example:
      "Zeige, dass y(x) = C·e<sup>2x</sup> mit beliebigem C eine Lösung von y′ = 2y ist. Ableiten liefert y′(x) = 2C·e<sup>2x</sup>. Andererseits ist 2·y(x) = 2C·e<sup>2x</sup>. Beide Seiten stimmen für alle x überein, also ist y eine Lösung; wegen der frei wählbaren Konstante C ist es die allgemeine Lösung. Dagegen ist y(x) = x² keine Lösung, denn y′ = 2x und 2y = 2x² stimmen nicht für alle x überein. Für die DGL y′ = 4 − y gilt: Wo y < 4 ist, ist y′ > 0, Lösungen steigen; wo y > 4 ist, fallen sie; die konstante Lösung y = 4 erfüllt y′ = 0 = 4 − 4.",
    rule:
      "Einsetzen und beide Seiten vergleichen prüft eine Lösung. Ordnung ist die höchste Ableitung; aus dem Vorzeichen von y′ = f(x, y) liest du Monotonie und Gleichgewichtslagen ab.",
    formulas: [
      { name: "Gewöhnliche DGL n-ter Ordnung", html: "F(x, y, y′, …, y<sup>(n)</sup>) = 0", quantities: "n ist die höchste vorkommende Ableitung" },
      { name: "Explizite Form erster Ordnung", html: "y′ = f(x, y)", quantities: "Vorzeichen von f steuert die Monotonie der Lösungen" },
      { name: "Probe einer Lösung", html: "linke Seite = rechte Seite nach Einsetzen", quantities: "für alle x des betrachteten Intervalls" },
    ],
    quiz: {
      question: "Welche Ordnung hat die Differenzialgleichung y″ + 3y′ − y = 0?",
      options: [
        "Zweite Ordnung, weil die höchste vorkommende Ableitung y″ ist.",
        "Erste Ordnung, weil y′ vorkommt.",
        "Dritte Ordnung, weil drei Summanden vorkommen.",
        "Ordnung null, weil kein x vorkommt.",
      ] as [string, string, string, string],
      explanation:
        "Die Ordnung einer Differenzialgleichung ist die höchste vorkommende Ableitung. Hier ist das y″, also zweite Ordnung.",
    },
    lab: {
      kind: "ode-graph" as const,
      intro:
        "Stelle Wachstumskonstante k, Anfangswert y₀ und Zeitpunkt t ein. Die Lösungskurve y(t) = y₀·e^(kt) zeigt, wie das Vorzeichen von k über Wachstum, Stillstand oder Zerfall entscheidet.",
    },
    exerciseFocus: 0,
  },
  {
    id: "t12-separation-anfangswert",
    title: "Trennung der Variablen und Anfangswertproblem",
    subtitle: "Separierbare Differenzialgleichungen lösen",
    whyItMatters:
      "Radioaktiver Zerfall, Kühlung und exponentielles Wachstum folgen separierbaren Differenzialgleichungen. Aus Messwerten wird mit einem Anfangswert eine konkrete Prognose.",
    explanation:
      "Eine Differenzialgleichung erster Ordnung heißt separierbar, wenn sie sich in der Form y′ = g(x)·h(y) schreiben lässt. Dann trennt man die Variablen: 1/h(y) dy = g(x) dx, sofern h(y) ≠ 0. Integration auf beiden Seiten liefert die allgemeine Lösung in impliziter Form; bei vielen Aufgaben lässt sie sich nach y auflösen. Für die Grundgleichung y′ = k·y erhält man aus 1/y dy = k dx durch Integrieren ln|y| = kx + C₀, also y = C·e<sup>kx</sup> mit C ≠ 0; zusammen mit der konstanten Lösung y = 0 schreibt man meist y(x) = C·e<sup>kx</sup> mit C ∈ ℝ. Ein Anfangswertproblem (AWP) gibt zusätzlich y(x₀) = y₀ vor. Bei einem Randwertproblem sind Bedingungen an zwei verschiedenen Stellen vorgegeben, etwa y(0) = 2 und y(4) = 10; dann legt die erste Bedingung die Konstante C fest und die zweite den Parameter k. Setzt man ein, wird C bestimmt: y₀ = C·e<sup>kx₀</sup>, also C = y₀·e<sup>−kx₀</sup> und y(x) = y₀·e<sup>k(x−x₀)</sup>. Beim radioaktiven Zerfall ist y(t) = y₀·e<sup>−λt</sup> mit Zerfallskonstante λ > 0; die Halbwertszeit T erfüllt e<sup>−λT</sup> = 1/2, also T = ln 2 / λ.",
    example:
      "Gegeben ist y′ = k·y mit y(0) = 3 und k = −0,5. Die allgemeine Lösung ist y(x) = C·e<sup>−0,5x</sup>. Aus y(0) = 3 folgt C = 3, also y(x) = 3·e<sup>−0,5x</sup>. Nach x = 2 ist y(2) = 3·e<sup>−1</sup> ≈ 1,10. Ein radioaktives Präparat mit y₀ = 80 mg und Halbwertszeit T = 10 Tage hat λ = ln 2 / 10 ≈ 0,0693 pro Tag und zerfällt nach dem Gesetz y(t) = 80·e<sup>−0,0693·t</sup>. Nach 20 Tagen sind noch etwa 80·e<sup>−1,386</sup> ≈ 20 mg vorhanden.",
    rule:
      "Separieren: y′ = g(x)·h(y) ⇒ ∫ dy/h(y) = ∫ g(x) dx + C. Anfangswert einsetzen bestimmt C; bei y′ = k·y gilt y(x) = y₀·e<sup>k(x−x₀)</sup>.",
    formulas: [
      { name: "Separierbare DGL", html: "y′ = g(x)·h(y) ⇒ ∫ 1/h(y) dy = ∫ g(x) dx + C", quantities: "h(y) ≠ 0" },
      { name: "Exponentielle Lösung", html: "y′ = k·y ⇒ y(x) = C·e<sup>kx</sup>", quantities: "allgemeine Lösung mit Konstante C" },
      { name: "Anfangswertproblem", html: "y(x₀) = y₀ ⇒ y(x) = y₀·e<sup>k(x−x₀)</sup>", quantities: "für y′ = k·y" },
      { name: "Halbwertszeit", html: "T = ln 2 / λ", quantities: "beim Zerfallsgesetz y(t) = y₀·e^(−λt)" },
    ],
    quiz: {
      question: "Wie lautet die spezielle Lösung von y′ = 2y mit y(0) = 5?",
      options: [
        "y(x) = 5·e^(2x), denn C = y(0) = 5.",
        "y(x) = 2·e^(5x), denn die Zahlen werden vertauscht.",
        "y(x) = 5·e^(x), denn k wird halbiert.",
        "y(x) = 10·e^(2x), denn der Anfangswert wird verdoppelt.",
      ] as [string, string, string, string],
      explanation:
        "Die allgemeine Lösung von y′ = ky ist y(x) = C·e^(kx). Mit k = 2 und y(0) = C·e^0 = C = 5 folgt y(x) = 5·e^(2x).",
    },
    lab: {
      kind: "ode-graph" as const,
      intro:
        "Verändere k, y₀ und t. Bei t = 0 liest du den Anfangswert ab; das Vorzeichen von k zeigt, ob die Lösung wächst oder zerfällt.",
    },
    exerciseFocus: 1,
  },
];

export const STAGE_T5: Stage = {
  id: STAGE_ID,
  stageNumber: 5,
  track: "T",
  title: "Gewöhnliche Differenzialgleichungen",
  subtitle: "Begriff, Lösungen, Trennung der Variablen und Anfangswertprobleme",
  icon: "dy/dx",
  accent: "#b06a3c",
  badgeTitle: "Änderung beschreiben",
  lehrplanLabel: "M13 LB 5 (T) · ca. 20 Std.",
  lessons: specs.map((spec, index) =>
    defineLesson(
      { stageId: STAGE_ID, stepNumber: index + 1 },
      { ...spec, tracks: [...tracks], lehrplan: L(spec.title) },
    ),
  ),
};
