import { fmt, round } from "../exercises/format";
import { simpsonInfo, tableComplete, tableNote, tableProbabilities } from "../lab/views-bedingt";
import type { Rng } from "../exercises/rng";
import type { ExerciseTask, Lesson, Stage } from "../model/types";
import { choiceField, numberField, yesNo } from "./helpers";

const STAGE_ID = "stage-7-bedingt";

/**
 * Etappe 7: Bedingte Wahrscheinlichkeit und Unabhängigkeit.
 *
 * Lektionen (id: Laborart):
 *   b1-bedingt: conditional
 *   b2-drei-wahrscheinlichkeiten: three-probs
 *   b3-unabhaengigkeit: independence
 *   b4-fehlinterpretationen: simpson
 *
 * Jede Lektion nennt ihre Ausbildungsrichtungen in `tracks` und ihren
 * Lernbereich in `lehrplan`.
 */

// ─── 7.1 Bedingte Wahrscheinlichkeit ────────────────────────────────────────

/** Anteile für Level 1: P(A), P(B) und P(A ∩ B) in Prozent. */
const TAFEL_ANTEILE: Array<[number, number, number]> = [
  [40, 60, 30],
  [50, 50, 25],
  [60, 40, 20],
  [30, 70, 15],
  [50, 60, 40],
  [40, 40, 10],
  [60, 60, 45],
  [70, 30, 10],
];

/** Sachkontexte für Level 2: die Zahlen sind erfunden und so gerechnet. */
interface Kontext {
  /** Der Aufgabentext. */
  text: string;
  /** Die gegebenen Zeilen. */
  given: string[];
  /** P_B(A) */
  pBA: number;
  /** P(A) */
  pA: number;
  /** Der Rechenweg in Worten. */
  rechnung: string[];
  /** Die Aussage über die Wirkung der Bedingung. */
  wirkung: string;
}

const KONTEXTE: Kontext[] = [
  {
    text:
      "In einer Werkhalle werden 1000 Geräte geprüft. 400 davon kommen aus Maschine M (Ereignis B), die übrigen 600 aus Maschine N. Fehlerhaft (Ereignis A) sind 100 Geräte, davon 60 aus Maschine M und 40 aus Maschine N. Wie groß ist die Wahrscheinlichkeit, dass ein Gerät fehlerhaft ist, wenn man weiß, dass es aus Maschine M kommt? Und wie groß ist die Wahrscheinlichkeit ohne jede Bedingung?",
    given: [
      "1000 geprüfte Geräte, davon 400 aus Maschine M",
      "60 Geräte aus Maschine M sind fehlerhaft, 40 aus Maschine N",
      "insgesamt sind 100 Geräte fehlerhaft",
    ],
    pBA: 60 / 400,
    pA: 100 / 1000,
    rechnung: [
      "Unter der Bedingung B zählen nur die 400 Geräte aus Maschine M: davon sind 60 fehlerhaft, also P<sub>B</sub>(A) = 60 : 400 = 0,15.",
      "Ohne Bedingung sind 100 von 1000 Geräten fehlerhaft, also P(A) = 100 : 1000 = 0,1.",
    ],
    wirkung: "Die Maschine M erhöht die Wahrscheinlichkeit für einen Fehler.",
  },
  {
    text:
      "An einer fiktiven Schule werden 1000 Schülerinnen und Schüler gezählt. 300 von ihnen fahren mit dem Schulbus (Ereignis B). Von den Busfahrenden wohnen 90 im Norden der Stadt (Ereignis A), insgesamt wohnen aber 120 Schülerinnen und Schüler im Norden. Wie groß ist die Wahrscheinlichkeit, dass jemand im Norden wohnt, wenn man weiß, dass die Person mit dem Bus fährt? Und wie groß ist sie ohne jede Bedingung?",
    given: [
      "1000 Schülerinnen und Schüler, 300 davon fahren mit dem Schulbus",
      "von den 300 Busfahrenden wohnen 90 im Norden",
      "insgesamt wohnen 120 im Norden",
    ],
    pBA: 90 / 300,
    pA: 120 / 1000,
    rechnung: [
      "Unter der Bedingung B zählen nur die 300 Busfahrenden: davon wohnen 90 im Norden, also P<sub>B</sub>(A) = 90 : 300 = 0,3.",
      "Ohne Bedingung wohnen 120 von 1000 im Norden, also P(A) = 120 : 1000 = 0,12.",
    ],
    wirkung: "Der Bus erhöht die Wahrscheinlichkeit, im Norden zu wohnen.",
  },
  {
    text:
      "Eine fiktive Studie untersucht 1000 Personen mit einem neuen Test auf eine Krankheit. 100 Personen sind krank (Ereignis A), 900 sind gesund. Der Test meldet bei 80 der Kranken und bei 90 der Gesunden ein positives Ergebnis (Ereignis B). Wie groß ist die Wahrscheinlichkeit, dass eine Person krank ist, wenn der Test positiv ausfällt? Und wie groß ist die Wahrscheinlichkeit, dass eine zufällig gewählte Person krank ist?",
    given: [
      "1000 untersuchte Personen, davon 100 krank und 900 gesund",
      "der Test ist bei 80 Kranken und bei 90 Gesunden positiv",
    ],
    pBA: 80 / 170,
    pA: 100 / 1000,
    rechnung: [
      "Ein positives Ergebnis gibt es bei 80 + 90 = 170 Personen. Davon sind 80 krank, also P<sub>B</sub>(A) = 80 : 170 = 0,471.",
      "Ohne Bedingung sind 100 von 1000 Personen krank, also P(A) = 100 : 1000 = 0,1.",
    ],
    wirkung: "Das positive Testergebnis hebt die Wahrscheinlichkeit für eine Krankheit stark an.",
  },
  {
    text:
      "Eine fiktive Serienfertigung prüft 2000 Bauteile. 300 davon stammen aus der neuen Serie (Ereignis B), die übrigen 1700 aus der alten Serie. Fehlerhaft (Ereignis A) sind 60 Bauteile, davon 30 aus der neuen Serie. Wie groß ist die Wahrscheinlichkeit, dass ein Bauteil fehlerhaft ist, wenn man weiß, dass es aus der neuen Serie kommt? Und wie groß ist die Wahrscheinlichkeit ohne jede Bedingung?",
    given: [
      "2000 geprüfte Bauteile, davon 300 aus der neuen Serie",
      "30 Bauteile aus der neuen Serie sind fehlerhaft",
      "insgesamt sind 60 Bauteile fehlerhaft",
    ],
    pBA: 30 / 300,
    pA: 60 / 2000,
    rechnung: [
      "Unter der Bedingung B zählen nur die 300 Bauteile der neuen Serie: davon sind 30 fehlerhaft, also P<sub>B</sub>(A) = 30 : 300 = 0,1.",
      "Ohne Bedingung sind 60 von 2000 Bauteilen fehlerhaft, also P(A) = 60 : 2000 = 0,03.",
    ],
    wirkung: "Die neue Serie hebt die Wahrscheinlichkeit für einen Fehler.",
  },
];

const bedingt: Lesson = {
  id: "b1-bedingt",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Bedingte Wahrscheinlichkeit",
  subtitle: "P_B(A): Was gilt, wenn B schon eingetreten ist?",
  tracks: ["NT"],
  lehrplan: `M11 LB 5 (NT): Bedingte Wahrscheinlichkeit P_B(A), Vierfeldertafel, Baumdiagramm und Mengenbild`,
  whyItMatters:
    "Ob ein Testergebnis krank bedeutet, ob eine Maschine fehlerhafte Teile liefert oder ob eine Wahl statistisch sicher ist: Sobald du weißt, dass etwas eingetreten ist, ändert sich die Antwort. Wer die bedingte Wahrscheinlichkeit nicht vom Durchschnitt trennt, rechnet falsch.",
  explanationHtml: `
    <p>Der Wetterbericht sagt: „Morgen regnet es mit 60 % Wahrscheinlichkeit.“ Am nächsten Morgen regnet es tatsächlich. Wie wahrscheinlich ist es dann, dass es den ganzen Tag regnet? Die Antwort hängt davon ab, <strong>unter welcher Bedingung</strong> du die Frage stellst. Genau das ist die Aufgabe der <strong>bedingten Wahrscheinlichkeit</strong>.</p>
    <p>Du weißt schon, dass ein Ereignis B eingetreten ist, und fragst nach der Wahrscheinlichkeit für ein anderes Ereignis A. Geschrieben wird das als <strong>P<sub>B</sub>(A)</strong> („P von A unter der Bedingung B“). Die Rechnung ist eine Teilung: Im Zähler stehen die Fälle, in denen <strong>beide</strong> Ereignisse eintreten, im Nenner die Fälle, in denen B eintritt.</p>
    <ul>
      <li><strong>Vierfeldertafel:</strong> P<sub>B</sub>(A) = P(A ∩ B) : P(B). Du teilst das Feld A ∩ B durch die ganze Spalte B.</li>
      <li><strong>Baumdiagramm:</strong> Der erste Ast steht für B, der zweite für A. P<sub>B</sub>(A) ist der Anteil, den die Fälle von B aus für A bestreiten.</li>
      <li><strong>Mengenbild:</strong> Die Menge B wird zur neuen Grundmenge; gesucht ist der Anteil von A ∩ B an B.</li>
    </ul>
    <p>Die Bedingung kann die Wahrscheinlichkeit <strong>erhöhen</strong>, <strong>senken</strong> oder <strong>gar nicht verändern</strong>. Das hängt davon ab, wie A und B zusammenhängen: Wer die Bedingung weglässt, rechnet mit P(A) und liegt deshalb oft daneben.</p>
    <div class="example">Eine Werkhalle prüft 1000 Geräte. 400 davon kommen aus Maschine M (Ereignis B), 600 aus Maschine N. Fehlerhaft (Ereignis A) sind 100 Geräte, davon 60 aus Maschine M und 40 aus Maschine N.<br>P(A) = 100 : 1000 = 0,1 — ohne jede Bedingung.<br>P<sub>B</sub>(A) = 60 : 400 = 0,15 — unter der Bedingung „das Gerät kommt aus M“ ist ein Fehler wahrscheinlicher.<br>P<sub>A</sub>(B) = 60 : 100 = 0,6 — die umgekehrte Frage: Unter den fehlerhaften Geräten kommen 60 % aus Maschine M.</div>
    <div class="merke"><strong>Merke:</strong> Unter der Bedingung B wird der Nenner P(B): gezählt werden nur die Fälle, in denen B eingetreten ist. P<sub>B</sub>(A) = P(A ∩ B) : P(B). Und genau dann, wenn P<sub>B</sub>(A) = P(A) gilt, sind A und B stochastisch unabhängig.</div>
  `,
  formulas: [
    {
      name: "Bedingte Wahrscheinlichkeit",
      html: "P<sub>B</sub>(A) = P(A ∩ B) : P(B)",
      quantities: "P(A ∩ B): beide Ereignisse treffen ein; P(B): nur die Fälle mit B",
    },
    {
      name: "Aus der Vierfeldertafel",
      html: "P<sub>B</sub>(A) = P(A ∩ B) : (P(A ∩ B) + P(nicht A ∩ B))",
      quantities: "du teilst das Feld A ∩ B durch die Spalte B",
    },
    {
      name: "Bedingung ohne Einfluss",
      html: "P<sub>B</sub>(A) = P(A) &hArr; A und B sind stochastisch unabhängig",
      quantities: "die Bedingung ändert die Wahrscheinlichkeit nicht",
    },
  ],
  quiz: {
    question: "Was gibt die bedingte Wahrscheinlichkeit P_B(A) an?",
    options: [
      "Die Wahrscheinlichkeit für A, wenn B eingetreten ist.",
      "Die Wahrscheinlichkeit für B, wenn A eingetreten ist.",
      "Die Wahrscheinlichkeit dafür, dass A und B gleichzeitig eintreten.",
      "Die Wahrscheinlichkeit für A, geteilt durch die Wahrscheinlichkeit für B.",
    ],
    correctIndex: 0,
    explanation:
      "Der Index B steht für die Bedingung: Es werden nur die Fälle betrachtet, in denen B eingetreten ist. P_A(B) ist die umgekehrte Frage, P(A ∩ B) ist die gemeinsame Wahrscheinlichkeit.",
  },
  lab: {
    kind: "conditional",
    title: "Labor: Bedingte Wahrscheinlichkeit in der Vierfeldertafel",
    intro:
      "Stelle die vier Anteile der Vierfeldertafel ein. Rechts siehst du, wie P_B(A) als Anteil der Spalte B aussieht und was die Bedingung B mit der Wahrscheinlichkeit für A macht.",
    params: [
      { type: "range", key: "ab", label: "A ∩ B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 30, digits: 0 },
      { type: "range", key: "an", label: "A ∩ nicht B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 20, digits: 0 },
      { type: "range", key: "nb", label: "nicht A ∩ B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 20, digits: 0 },
      { type: "range", key: "nn", label: "nicht A ∩ nicht B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 30, digits: 0 },
    ],
    readouts: [
      { key: "pA", label: "P(A)", digits: 3, compute: (v) => tableProbabilities(v).pA },
      { key: "pB", label: "P(B)", digits: 3, compute: (v) => tableProbabilities(v).pB },
      { key: "pAB", label: "P(A ∩ B)", digits: 3, compute: (v) => tableProbabilities(v).pAB },
      {
        key: "pBA",
        label: "P_B(A)",
        emphasis: true,
        digits: 3,
        compute: (v) => {
          const p = tableProbabilities(v);
          return p.pBA === null ? "nicht definiert (P(B) = 0)" : p.pBA;
        },
      },
      { key: "note", label: "Die Tafel", compute: (v) => tableNote(v) },
    ],
    goals: [
      {
        id: "pba-hoch",
        text: "Bringe die bedingte Wahrscheinlichkeit P_B(A) auf 0,8.",
        check: (v) => {
          const p = tableProbabilities(v);
          return p.pBA !== null && Math.abs(p.pBA - 0.8) < 1e-9;
        },
      },
      {
        id: "senkt",
        text: "Senke die Wahrscheinlichkeit für A durch die Bedingung B: P_B(A) muss kleiner sein als P(A).",
        check: (v) => {
          const p = tableProbabilities(v);
          return p.pBA !== null && p.pBA < p.pA - 1e-9;
        },
      },
      {
        id: "gleich",
        text: "Zeige, dass B die Wahrscheinlichkeit für A nicht verändert: P_B(A) = P(A).",
        check: (v) => {
          const p = tableProbabilities(v);
          return p.pBA !== null && Math.abs(p.pBA - p.pA) < 1e-9;
        },
      },
    ],
  },
  exercises: [
    {
      id: "baum",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const pB = rng.pick([0.3, 0.4, 0.5, 0.6]);
          const qB = rng.pick([0.2, 0.3, 0.5, 0.7, 0.8]);
          const qNotB = rng.pick([0.1, 0.2, 0.4, 0.6]);
          const pAB = pB * qB;
          const pA = pB * qB + (1 - pB) * qNotB;
          return {
            prompt:
              "Ein Zufallsexperiment läuft in zwei Stufen: Zuerst tritt B oder nicht B ein, danach A oder nicht A. Berechne daraus P(A ∩ B) und P(A).",
            given: [
              `P(B) = ${fmt(pB)}`,
              "auf dem Ast B trifft A mit " + fmt(qB) + " ein",
              "auf dem Ast nicht B trifft A mit " + fmt(qNotB) + " ein",
            ],
            formulaHint:
              "Baumdiagramm: P(A ∩ B) = P(B) · P_B(A); P(A) = P(B) · P_B(A) + P(nicht B) · P(A | nicht B)",
            fields: [
              numberField("P(A ∩ B) =", pAB, "", 3, {
                slips: [{ value: pA, hint: "Das ist P(A) über beide Äste. P(A ∩ B) zählt nur den Ast B." }],
              }),
              numberField("P(A) =", pA, "", 3, {
                slips: [{ value: pAB, hint: "Das ist P(A ∩ B). Für P(A) zählst du beide Äste des Baums." }]
              }),
            ],
            steps: [
              `Ast B: P(B) · P_B(A) = ${fmt(pB)} · ${fmt(qB)} = ${fmt(pAB, 3)}.`,
              `Ast nicht B: P(nicht B) · P(A | nicht B) = ${fmt(1 - pB)} · ${fmt(qNotB)} = ${fmt((1 - pB) * qNotB, 3)}.`,
              `Beide Äste zusammen: P(A) = ${fmt(pAB, 3)} + ${fmt((1 - pB) * qNotB, 3)} = ${fmt(pA, 3)}.`,
              `<strong>P(A ∩ B) = ${fmt(pAB, 3)}, P(A) = ${fmt(pA, 3)}</strong>`,
            ],
            meta: { pB, qB, qNotB },
          };
        }
        return {
          prompt:
            "Eine fiktive Autowerkstatt prüft 1000 Autos. Zuerst kommt jedes Auto durch die Endkontrolle (Ereignis B, 400 Autos) oder durch die Schnellkontrolle (600 Autos). Von den 400 Autos der Endkontrolle sind 30 % fehlerhaft (Ereignis A), von den 600 Autos der Schnellkontrolle 5 %. Berechne P(A ∩ B) und P(A).",
          given: [
            "Endkontrolle B: 400 Autos, davon 30 % fehlerhaft",
            "Schnellkontrolle: 600 Autos, davon 5 % fehlerhaft",
          ],
          fields: [
            numberField("P(A ∩ B) =", 0.12, "", 3, {
              slips: [{ value: 0.3, hint: "Das ist P_B(A), der Anteil am Ast B. Gesucht ist der Anteil an allen 1000 Autos." }]
            }),
            numberField("P(A) =", 0.15, "", 3, {
              slips: [{ value: 0.12, hint: "Das ist P(A ∩ B). Für P(A) zählst du beide Kontrollarten." }]
            }),
          ],
          steps: [
            "Endkontrolle: 0,4 · 0,3 = 0,12 der Autos sind fehlerhaft und durch die Endkontrolle gegangen.",
            "Schnellkontrolle: 0,6 · 0,05 = 0,03 der Autos sind fehlerhaft.",
            "Insgesamt: P(A) = 0,12 + 0,03 = 0,15.",
            "<strong>P(A ∩ B) = 0,12, P(A) = 0,15</strong>",
          ],
          meta: { pB: 0.4, qB: 0.3, qNotB: 0.05 },
        };
      },
    },
    {
      id: "tafel",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const [pA, pB, pAB] = rng.pick(TAFEL_ANTEILE);
          const ab = pAB;
          const an = pA - pAB;
          const nb = pB - pAB;
          const nn = 100 - pA - pB + pAB;
          const answer = pAB / pB;
          const pAB_A = pAB / pA;
          return {
            prompt:
              "Die Vierfeldertafel zeigt die vier Anteile eines Zufallsexperiments. Berechne die bedingte Wahrscheinlichkeit P_B(A) und zum Vergleich die unbedingte Wahrscheinlichkeit P(A).",
            given: [
              "Vierfeldertafel:",
              `A ∩ B: ${fmt(ab)} %`,
              `A ∩ nicht B: ${fmt(an)} %`,
              `nicht A ∩ B: ${fmt(nb)} %`,
              `nicht A ∩ nicht B: ${fmt(nn)} %`,
            ],
            formulaHint:
              "P<sub>B</sub>(A) = P(A ∩ B) : P(B); in der Tafel ist P(B) = P(A ∩ B) + P(nicht A ∩ B) und P(A) = P(A ∩ B) + P(A ∩ nicht B)",
            fields: [
              numberField("P<sub>B</sub>(A) =", answer, "", 3, {
                slips: [
                  { value: pA / 100, hint: "Das ist P(A) ohne Bedingung. Unter der Bedingung B gehört P(A ∩ B) geteilt durch P(B)." },
                  { value: pAB_A, hint: "P_A(B) und P_B(A) sind vertauscht: hier wird durch P(A) geteilt." },
                ],
              }),
              numberField("P(A) =", pA / 100, "", 3, {
                slips: [{ value: answer, hint: "Das ist P_B(A). Gefragt ist P(A) ohne jede Bedingung." }],
              }),
            ],
            steps: [
              `Die Spalte B ist die Grundmenge der Bedingung: P(B) = ${fmt(ab)} % + ${fmt(nb)} % = ${fmt(pB)} %.`,
              `Der Zähler ist das Feld A ∩ B mit ${fmt(ab)} %: P<sub>B</sub>(A) = ${fmt(ab)} : ${fmt(pB)} = ${fmt(answer, 3)}.`,
              `Ohne Bedingung zählt die ganze Zeile A: P(A) = ${fmt(ab)} % + ${fmt(an)} % = ${fmt(pA)} %.`,
              `<strong>P<sub>B</sub>(A) = ${fmt(answer, 3)}, P(A) = ${fmt(pA / 100, 3)}</strong>`,
            ],
            meta: { pA, pB, pAB },
          };
        }
        const kontext = rng.pick(KONTEXTE);
        const hebt = kontext.pBA > kontext.pA;
        const senkt = kontext.pBA < kontext.pA;
        return {
          prompt: kontext.text,
          given: kontext.given,
          fields: [
            numberField("P<sub>B</sub>(A) =", kontext.pBA, "", 3, {
              slips: [{ value: kontext.pA, hint: "Das ist P(A) ohne Bedingung. Unter der Bedingung B gehört P(A ∩ B) geteilt durch P(B)." }],
            }),
            numberField("P(A) =", kontext.pA, "", 3, {
              slips: [{ value: kontext.pBA, hint: "Das ist P_B(A). Gefragt ist P(A) ohne jede Bedingung." }],
            }),
            choiceField(
              "Wie wirkt die Bedingung B auf die Wahrscheinlichkeit für A?",
              [
                "Die Bedingung erhöht die Wahrscheinlichkeit für A.",
                "Die Bedingung senkt die Wahrscheinlichkeit für A.",
                "Die Bedingung ändert die Wahrscheinlichkeit für A nicht.",
              ],
              hebt ? 0 : senkt ? 1 : 2,
            ),
          ],
          steps: [
            ...kontext.rechnung,
            `<strong>P<sub>B</sub>(A) = ${fmt(kontext.pBA, 3)}, P(A) = ${fmt(kontext.pA, 3)}: ${kontext.wirkung}</strong>`,
          ],
          meta: { pBA: kontext.pBA, pA: kontext.pA },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du liest P_B(A) aus der Vierfeldertafel und aus dem Sachkontext und trennst die bedingte von der unbedingten Wahrscheinlichkeit.",
};

// ─── 7.2 Die drei Wahrscheinlichkeiten ──────────────────────────────────────

/** Anteile für Level 1: P(A), P(B) und P(A ∩ B) in Prozent. */
const TAFEL_ANTEILE_2: Array<[number, number, number]> = [
  [35, 45, 20],
  [45, 55, 25],
  [25, 45, 10],
  [55, 45, 30],
  [40, 70, 25],
  [60, 30, 15],
  [50, 40, 20],
  [65, 55, 40],
];

/** Sachkontexte für Level 2 mit den Zahlen, aus denen die drei Werte folgen. */
interface DreiKontext {
  /** Der Aufgabentext. */
  text: string;
  /** Die gegebenen Zeilen; sie benennen A und B. */
  given: string[];
  /** Die Zahl aller Fälle. */
  gesamt: number;
  /** Die Zahl der Fälle mit A. */
  mitA: number;
  /** Die Zahl der Fälle mit B. */
  mitB: number;
  /** Die Zahl der Fälle mit A und B. */
  beide: number;
}

const DREI_KONTEXTE: DreiKontext[] = [
  {
    text:
      "Eine fiktive Studie untersucht 1000 Personen mit einem neuen Test auf eine Krankheit. Der Test meldet bei 80 der 100 Kranken und bei 90 der 900 Gesunden ein positives Ergebnis.",
    given: [
      "Ereignis A: die Person ist krank (100 von 1000 Personen)",
      "Ereignis B: der Test ist positiv (80 der 100 Kranken und 90 der 900 Gesunden)",
    ],
    gesamt: 1000,
    mitA: 100,
    mitB: 170,
    beide: 80,
  },
  {
    text:
      "Eine fiktive Werkhalle prüft 1000 Geräte. 400 davon kommen aus Maschine M. Fehlerhaft sind 100 Geräte, davon 60 aus Maschine M.",
    given: [
      "Ereignis A: das Gerät ist fehlerhaft (100 von 1000 Geräten)",
      "Ereignis B: das Gerät kommt aus Maschine M (400 Geräte, davon 60 fehlerhaft)",
    ],
    gesamt: 1000,
    mitA: 100,
    mitB: 400,
    beide: 60,
  },
  {
    text:
      "An einer fiktiven Schule werden 1000 Schülerinnen und Schüler gezählt. 300 fahren mit dem Schulbus. Von den Busfahrenden wohnen 90 im Norden, insgesamt wohnen 120 im Norden.",
    given: [
      "Ereignis A: die Person wohnt im Norden (120 von 1000)",
      "Ereignis B: die Person fährt mit dem Schulbus (300, davon 90 im Norden)",
    ],
    gesamt: 1000,
    mitA: 120,
    mitB: 300,
    beide: 90,
  },
];

/** Die drei Fragestellungen und die dazu passende der drei Wahrscheinlichkeiten. */
const DREI_FRAGEN = [
  { text: "Wie groß ist die Wahrscheinlichkeit für A, wenn B eingetreten ist?", key: "pBA", index: 0 },
  { text: "Wie groß ist die Wahrscheinlichkeit für B, wenn A eingetreten ist?", key: "pAB_A", index: 1 },
  { text: "Wie groß ist die Wahrscheinlichkeit, dass A und B gleichzeitig eintreten?", key: "pAB", index: 2 },
] as const;

const drei: Lesson = {
  id: "b2-drei-wahrscheinlichkeiten",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Drei Wahrscheinlichkeiten, ein Feld",
  subtitle: "P_B(A), P_A(B) und P(A ∩ B) auseinanderhalten",
  tracks: ["NT"],
  lehrplan: `M11 LB 5 (NT): Unterscheidung von P_B(A), P_A(B) und P(A ∩ B) im Sachkontext`,
  whyItMatters:
    "In jeder Meldung steckt eine Frage nach dem Nenner: Ist die Zahl auf alle Menschen bezogen oder nur auf die mit dem Merkmal? Wer P_B(A) und P_A(B) verwechselt, hält eine Quote für eine andere und zieht die falsche Schlussfolgerung.",
  explanationHtml: `
    <p>Aus derselben Vierfeldertafel entstehen drei Wahrscheinlichkeiten. Alle drei entstehen aus dem Feld <strong>A ∩ B</strong> — nur der Nenner ist jedes Mal ein anderer:</p>
    <ul>
      <li><strong>P<sub>B</sub>(A) = P(A | B)</strong>: Das Feld A ∩ B geteilt durch die Spalte B. Die Frage lautet: Wie wahrscheinlich ist A, wenn B gilt?</li>
      <li><strong>P<sub>A</sub>(B) = P(B | A)</strong>: Das Feld A ∩ B geteilt durch die Zeile A. Die Frage lautet: Wie wahrscheinlich ist B, wenn A gilt?</li>
      <li><strong>P(A ∩ B)</strong>: Das Feld A ∩ B geteilt durch die ganze Stichprobe. Die Frage lautet: Wie wahrscheinlich treffen A und B gleichzeitig ein?</li>
    </ul>
    <p>Die häufigste Verwechslung ist die erste mit der zweiten: „Der Test ist bei 80 % der Kranken positiv“ bedeutet P<sub>A</sub>(B) = 0,8 und <strong>nicht</strong> P<sub>B</sub>(A). Beide Zahlen kommen aus demselben Feld, aber aus verschiedenen Grundmengen. Sie sind gleich, wenn die beiden Grundmengen gleich groß sind, also wenn P(A) = P(B) gilt.</p>
    <div class="example">Fiktive Studie: 1000 Personen werden auf eine Krankheit getestet. 100 sind krank (A), 900 sind gesund. Das Testergebnis ist bei 80 der Kranken und bei 90 der Gesunden positiv (B).<br>P(A ∩ B) = 80 : 1000 = 0,08 — 8 % aller Personen sind krank und getestet positiv.<br>P<sub>B</sub>(A) = 80 : 170 = 0,471 — unter den 170 positiv Getesteten sind 80 krank.<br>P<sub>A</sub>(B) = 80 : 100 = 0,8 — unter den 100 Kranken sind 80 positiv getestet.</div>
    <div class="merke"><strong>Merke:</strong> Die drei Wahrscheinlichkeiten haben drei verschiedene Nenner: P(B), P(A) und die ganze Stichprobe. P<sub>B</sub>(A) = P<sub>A</sub>(B) gilt, wenn die beiden Nenner übereinstimmen, also wenn P(A) = P(B) ist.</div>
  `,
  formulas: [
    { name: "Unter der Bedingung B", html: "P<sub>B</sub>(A) = P(A ∩ B) : P(B)", quantities: "Nenner: die Spalte B der Tafel" },
    { name: "Unter der Bedingung A", html: "P<sub>A</sub>(B) = P(A ∩ B) : P(A)", quantities: "Nenner: die Zeile A der Tafel" },
    { name: "Beide zusammen", html: "P(A ∩ B) = P(A) · P<sub>B</sub>(A) = P(B) · P<sub>A</sub>(B)", quantities: "Nenner: die ganze Stichprobe" },
  ],
  quiz: {
    question: "Was beschreibt P_A(B)?",
    options: [
      "Die Wahrscheinlichkeit für B, wenn A eingetreten ist.",
      "Die Wahrscheinlichkeit für A, wenn B eingetreten ist.",
      "Die Wahrscheinlichkeit, dass A und B gleichzeitig eintreten.",
      "Die Wahrscheinlichkeit für B ohne jede Bedingung.",
    ],
    correctIndex: 0,
    explanation:
      "Der Index steht immer für die Bedingung, der Rest für das gesuchte Ereignis: P_A(B) fragt nach B unter der Bedingung A. P_B(A) fragt nach A unter der Bedingung B.",
  },
  lab: {
    kind: "three-probs",
    title: "Labor: Drei Anteile an einem Feld",
    intro:
      "Stelle die vier Anteile der Vierfeldertafel ein. Rechts wird das Feld A ∩ B dreimal geteilt: durch die Spalte B, durch die Zeile A und durch alle Felder. So entstehen die drei Wahrscheinlichkeiten.",
    params: [
      { type: "range", key: "ab", label: "A ∩ B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 30, digits: 0 },
      { type: "range", key: "an", label: "A ∩ nicht B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 40, digits: 0 },
      { type: "range", key: "nb", label: "nicht A ∩ B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 20, digits: 0 },
      { type: "range", key: "nn", label: "nicht A ∩ nicht B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 10, digits: 0 },
    ],
    readouts: [
      {
        key: "pBA",
        label: "P_B(A)",
        emphasis: true,
        digits: 3,
        compute: (v) => {
          const p = tableProbabilities(v);
          return p.pBA === null ? "nicht definiert (P(B) = 0)" : p.pBA;
        },
      },
      {
        key: "pAB_A",
        label: "P_A(B)",
        emphasis: true,
        digits: 3,
        compute: (v) => {
          const p = tableProbabilities(v);
          return p.pAB_A === null ? "nicht definiert (P(A) = 0)" : p.pAB_A;
        },
      },
      { key: "pAB", label: "P(A ∩ B)", emphasis: true, digits: 3, compute: (v) => tableProbabilities(v).pAB },
      { key: "pA", label: "P(A)", digits: 3, compute: (v) => tableProbabilities(v).pA },
      { key: "pB", label: "P(B)", digits: 3, compute: (v) => tableProbabilities(v).pB },
      { key: "note", label: "Die Tafel", compute: (v) => tableNote(v) },
    ],
    goals: [
      {
        id: "pba-90",
        text: "Erreiche P_B(A) = 0,9 und P_A(B) = 0,3: Die beiden bedingten Wahrscheinlichkeiten sind weit auseinander.",
        check: (v) => {
          const p = tableProbabilities(v);
          return p.pBA !== null && p.pAB_A !== null && Math.abs(p.pBA - 0.9) < 1e-9 && Math.abs(p.pAB_A - 0.3) < 1e-9;
        },
      },
      {
        id: "schnitt-20",
        text: "Bringe die gemeinsame Wahrscheinlichkeit P(A ∩ B) auf 0,2.",
        check: (v) => Math.abs(tableProbabilities(v).pAB - 0.2) < 1e-9,
      },
      {
        id: "gleich",
        text: "Zeige, dass P_B(A) = P_A(B) gilt: Beide bedingten Wahrscheinlichkeiten sind gleich.",
        check: (v) => {
          const p = tableProbabilities(v);
          return p.pBA !== null && p.pAB_A !== null && Math.abs(p.pBA - p.pAB_A) < 1e-9;
        },
      },
    ],
  },
  exercises: [
    {
      id: "drei-werte",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const [pA, pB, pAB] = rng.pick(TAFEL_ANTEILE_2);
          const ab = pAB;
          const an = pA - pAB;
          const nb = pB - pAB;
          const nn = 100 - pA - pB + pAB;
          const pBA = pAB / pB;
          const pAB_A = pAB / pA;
          const pABWert = pAB / 100;
          return {
            prompt:
              "Die Vierfeldertafel zeigt die vier Anteile eines Zufallsexperiments. Berechne die drei Wahrscheinlichkeiten P_B(A), P_A(B) und P(A ∩ B).",
            given: [
              "Vierfeldertafel:",
              `A ∩ B: ${fmt(ab)} %`,
              `A ∩ nicht B: ${fmt(an)} %`,
              `nicht A ∩ B: ${fmt(nb)} %`,
              `nicht A ∩ nicht B: ${fmt(nn)} %`,
            ],
            formulaHint:
              "P<sub>B</sub>(A) = P(A ∩ B) : P(B) mit P(B) = P(A ∩ B) + P(nicht A ∩ B); P<sub>A</sub>(B) = P(A ∩ B) : P(A) mit P(A) = P(A ∩ B) + P(A ∩ nicht B); P(A ∩ B) = P(A ∩ B) : 100 %",
            fields: [
              numberField("P<sub>B</sub>(A) =", pBA, "", 3, {
                slips: [{ value: pAB_A, hint: "P_A(B) und P_B(A) sind vertauscht: hier wird durch P(A) geteilt." }],
              }),
              numberField("P<sub>A</sub>(B) =", pAB_A, "", 3, {
                slips: [{ value: pBA, hint: "P_B(A) und P_A(B) sind vertauscht: hier wird durch P(B) geteilt." }],
              }),
              numberField("P(A ∩ B) =", pABWert, "", 3, {
                slips: [{ value: pBA, hint: "Das ist P_B(A). Für P(A ∩ B) wird durch die ganze Stichprobe geteilt." }],
              }),
            ],
            steps: [
              `Spalte B: P(B) = ${fmt(ab)} % + ${fmt(nb)} % = ${fmt(pB)} %. Zeile A: P(A) = ${fmt(ab)} % + ${fmt(an)} % = ${fmt(pA)} %.`,
              `P<sub>B</sub>(A) = ${fmt(ab)} : ${fmt(pB)} = ${fmt(pBA, 3)} und P<sub>A</sub>(B) = ${fmt(ab)} : ${fmt(pA)} = ${fmt(pAB_A, 3)}.`,
              `Die ganze Stichprobe hat 100 %: P(A ∩ B) = ${fmt(ab)} : 100 = ${fmt(pABWert, 3)}.`,
              `<strong>P<sub>B</sub>(A) = ${fmt(pBA, 3)}, P<sub>A</sub>(B) = ${fmt(pAB_A, 3)}, P(A ∩ B) = ${fmt(pABWert, 3)}</strong>`,
            ],
            meta: { pA, pB, pAB },
          };
        }
        const kontext = rng.pick(DREI_KONTEXTE);
        const frage = rng.pick(DREI_FRAGEN);
        const pBA = kontext.beide / kontext.mitB;
        const pAB_A = kontext.beide / kontext.mitA;
        const pABWert = kontext.beide / kontext.gesamt;
        const antwort = frage.key === "pBA" ? pBA : frage.key === "pAB_A" ? pAB_A : pABWert;
        const rechnung =
          frage.key === "pBA"
            ? `Unter der Bedingung B zählen die ${fmt(kontext.mitB)} Fälle mit B, davon treffen ${fmt(kontext.beide)} auch A: P<sub>B</sub>(A) = ${fmt(kontext.beide)} : ${fmt(kontext.mitB)} = ${fmt(pBA, 3)}.`
            : frage.key === "pAB_A"
              ? `Unter der Bedingung A zählen die ${fmt(kontext.mitA)} Fälle mit A, davon treffen ${fmt(kontext.beide)} auch B: P<sub>A</sub>(B) = ${fmt(kontext.beide)} : ${fmt(kontext.mitA)} = ${fmt(pAB_A, 3)}.`
              : `Die ganze Stichprobe umfasst ${fmt(kontext.gesamt)} Fälle, davon treffen ${fmt(kontext.beide)} beide Ereignisse: P(A ∩ B) = ${fmt(kontext.beide)} : ${fmt(kontext.gesamt)} = ${fmt(pABWert, 3)}.`;
        return {
          prompt: `${kontext.text} ${frage.text}`,
          given: kontext.given,
          fields: [
            choiceField("Welche der drei Wahrscheinlichkeiten passt zur Frage?", [
              "P_B(A): A unter der Bedingung B",
              "P_A(B): B unter der Bedingung A",
              "P(A ∩ B): A und B gleichzeitig",
            ], frage.index),
            numberField("Die gesuchte Wahrscheinlichkeit =", antwort, "", 3, {
              slips: [
                { value: pBA, hint: "Das ist eine andere der drei Wahrscheinlichkeiten: prüfe, welcher Nenner zur Frage gehört." },
              ],
            }),
          ],
          steps: [
            `Zur Frage gehört der Nenner: ${frage.key === "pBA" ? "die Spalte B" : frage.key === "pAB_A" ? "die Zeile A" : "die ganze Stichprobe"}.`,
            rechnung,
            `<strong>${frage.text} Antwort: ${fmt(antwort, 3)}</strong>`,
          ],
          meta: { pBA, pAB_A, pAB: pABWert },
        };
      },
    },
    {
      id: "baum",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const pB = rng.pick([0.3, 0.4, 0.5, 0.6]);
          const qB = rng.pick([0.2, 0.3, 0.5, 0.7, 0.8]);
          const qNotB = rng.pick([0.1, 0.2, 0.4, 0.6]);
          const pAB = pB * qB;
          const pA = pB * qB + (1 - pB) * qNotB;
          const pBA = qB;
          const pAB_A = pAB / pA;
          return {
            prompt:
              "Ein Zufallsexperiment läuft in zwei Stufen: Zuerst tritt B oder nicht B ein, danach A oder nicht A. Bestimme daraus die drei Wahrscheinlichkeiten P_B(A), P_A(B) und P(A ∩ B).",
            given: [
              `P(B) = ${fmt(pB)}`,
              "auf dem Ast B trifft A mit " + fmt(qB) + " ein",
              "auf dem Ast nicht B trifft A mit " + fmt(qNotB) + " ein",
            ],
            formulaHint:
              "Baumdiagramm: P(A ∩ B) = P(B) · P_B(A); P(A) = P(B) · P_B(A) + P(nicht B) · P(A | nicht B); danach P_B(A) = P(A ∩ B) : P(B) und P_A(B) = P(A ∩ B) : P(A)",
            fields: [
              numberField("P<sub>B</sub>(A) =", pBA, "", 3, {
                slips: [{ value: pAB_A, hint: "Das ist P_A(B). Die beiden bedingten Wahrscheinlichkeiten haben verschiedene Nenner." }],
              }),
              numberField("P<sub>A</sub>(B) =", pAB_A, "", 3, {
                slips: [{ value: pBA, hint: "Das ist P_B(A). Die beiden bedingten Wahrscheinlichkeiten haben verschiedene Nenner." }],
              }),
              numberField("P(A ∩ B) =", pAB, "", 3, {
                slips: [{ value: pA, hint: "Das ist P(A). Für P(A ∩ B) zählst du nur den Ast B." }]
              }),
            ],
            steps: [
              `Ast B: P(A ∩ B) = P(B) · P_B(A) = ${fmt(pB)} · ${fmt(qB)} = ${fmt(pAB, 3)}.`,
              `Beide Äste: P(A) = ${fmt(pAB, 3)} + ${fmt((1 - pB) * qNotB, 3)} = ${fmt(pA, 3)}.`,
              `P<sub>B</sub>(A) = ${fmt(pAB, 3)} : ${fmt(pB)} = ${fmt(pBA, 3)}, P<sub>A</sub>(B) = ${fmt(pAB, 3)} : ${fmt(pA, 3)} = ${fmt(pAB_A, 3)}.`,
              `<strong>P<sub>B</sub>(A) = ${fmt(pBA, 3)}, P<sub>A</sub>(B) = ${fmt(pAB_A, 3)}, P(A ∩ B) = ${fmt(pAB, 3)}</strong>`,
            ],
            meta: { pB, qB, qNotB },
          };
        }
        return {
          prompt:
            "Ein fiktiver Onlineshop versendet 40 % der Bestellungen per Express (Ereignis B). Bei Expresslieferung sind 25 % der Pakete beschädigt (Ereignis A), bei normaler Lieferung 5 %. Bestimme die drei Wahrscheinlichkeiten P_B(A), P_A(B) und P(A ∩ B).",
          given: [
            "40 % der Bestellungen sind Expresslieferungen",
            "bei Express sind 25 % der Pakete beschädigt, sonst 5 %",
          ],
          fields: [
            numberField("P<sub>B</sub>(A) =", 0.25, "", 3, {
              slips: [{ value: 0.4, hint: "Das ist P(B), der Anteil der Expresslieferungen. Gefragt ist der Anteil der beschädigten Pakete darunter." }],
            }),
            numberField("P<sub>A</sub>(B) =", 0.1 / 0.13, "", 3, {
              slips: [{ value: 0.1, hint: "Das ist P(A ∩ B). P_A(B) teilt dasselbe Feld durch P(A)." }],
            }),
            numberField("P(A ∩ B) =", 0.1, "", 3, {
              slips: [{ value: 0.13, hint: "Das ist P(A). Für P(A ∩ B) zählst du nur die Expresslieferungen." }]
            }),
          ],
          steps: [
            "Express: P(A ∩ B) = 0,4 · 0,25 = 0,1.",
            "Normal: 0,6 · 0,05 = 0,03. Insgesamt P(A) = 0,1 + 0,03 = 0,13.",
            "P_B(A) = 0,1 : 0,4 = 0,25 und P_A(B) = 0,1 : 0,13 = 0,769.",
            "<strong>P_B(A) = 0,25, P_A(B) = 0,769, P(A ∩ B) = 0,1</strong>",
          ],
          meta: { pB: 0.4, qB: 0.25, qNotB: 0.05 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du erkennst an der Frage, welcher Nenner gehört, und trennst P_B(A), P_A(B) und P(A ∩ B) sicher.",
};

// ─── 7.3 Unabhängigkeit ─────────────────────────────────────────────────────

/** Datensätze für Level 1: P(A), P(B) und P(A ∩ B). */
const UNABHAENGIG_DATEN: Array<[number, number, number]> = [
  [0.5, 0.4, 0.2],
  [0.6, 0.5, 0.15],
  [0.3, 0.7, 0.25],
  [0.8, 0.5, 0.4],
  [0.25, 0.6, 0.1],
  [0.4, 0.4, 0.16],
  [0.7, 0.2, 0.1],
  [0.45, 0.8, 0.36],
];

/** Sachkontexte für Level 2 mit den Zahlen der Tafel. */
interface AbhaengigkeitsKontext {
  /** Der Aufgabentext. */
  text: string;
  /** Die gegebenen Zeilen. */
  given: string[];
  /** P(A) */
  pA: number;
  /** P(B) */
  pB: number;
  /** P(A ∩ B) */
  pAB: number;
  /** Die Rechnung in Worten. */
  rechnung: string;
}

const ABHAENGIGKEIT_KONTEXTE: AbhaengigkeitsKontext[] = [
  {
    text:
      "In einer fiktiven Fertigung werden 1000 Teile von Maschine 1 und danach von Maschine 2 geprüft. Maschine 1 liefert bei 800 Teilen ein gutes Ergebnis, Maschine 2 bei 900. Bei 720 Teilen liefern beide Maschinen ein gutes Ergebnis.",
    given: [
      "Ereignis A: Maschine 1 liefert ein gutes Ergebnis (800 von 1000)",
      "Ereignis B: Maschine 2 liefert ein gutes Ergebnis (900 von 1000)",
      "A und B treffen bei 720 Teilen zusammen",
    ],
    pA: 0.8,
    pB: 0.9,
    pAB: 0.72,
    rechnung: "P(A) · P(B) = 0,8 · 0,9 = 0,72.",
  },
  {
    text:
      "In einer fiktiven Lostrommel liegen 3 rote und 3 blaue Kugeln. Es wird zweimal ohne Zurücklegen gezogen. In 10 von 50 Doppelziehungen waren beide Kugeln rot.",
    given: [
      "Ereignis A: die erste Kugel ist rot (3 von 6)",
      "Ereignis B: die zweite Kugel ist rot (ebenfalls 3 von 6)",
      "A und B treffen bei 10 von 50 Doppelziehungen zusammen",
    ],
    pA: 0.5,
    pB: 0.5,
    pAB: 0.2,
    rechnung: "P(A) · P(B) = 0,5 · 0,5 = 0,25.",
  },
  {
    text:
      "In einer fiktiven Umfrage werden 1000 Personen befragt. 500 davon sind Frauen. 150 Frauen und 150 Männer rauchen.",
    given: [
      "Ereignis A: die Person ist eine Frau (500 von 1000)",
      "Ereignis B: die Person raucht (300 von 1000)",
      "A und B treffen bei 150 von 1000 Personen zusammen",
    ],
    pA: 0.5,
    pB: 0.3,
    pAB: 0.15,
    rechnung: "P(A) · P(B) = 0,5 · 0,3 = 0,15.",
  },
];

const unabhaengigkeit: Lesson = {
  id: "b3-unabhaengigkeit",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Unabhängigkeit",
  subtitle: "Wann ändert B die Wahrscheinlichkeit für A gar nicht?",
  tracks: ["NT"],
  lehrplan: `M11 LB 5 (NT): Stochastische Unabhängigkeit, Prüfung mit Berechnungen und Vierfeldertafel`,
  whyItMatters:
    "Zwei Größen können scheinbar nichts miteinander zu tun haben und trotzdem eng zusammenhängen. Wer Unabhängigkeit prüfen kann, erkennt, welche Zahlen sich zwangsläufig ändern, wenn sich eine Größe ändert — und wer neue Tabellen aufbauen will, braucht sie für die fehlenden Felder.",
  explanationHtml: `
    <p>Zwei Ereignisse heißen <strong>stochastisch unabhängig</strong>, wenn das Eintreten von B die Wahrscheinlichkeit für A <strong>nicht</strong> verändert. Mathematisch bedeutet das: P<sub>B</sub>(A) = P(A). Umformuliert auf die Vierfeldertafel gilt genau dann Unabhängigkeit, wenn</p>
    <p><strong>P(A ∩ B) = P(A) · P(B)</strong></p>
    <p>Das ist eine Rechnung mit zwei Wegen zum selben Feld: links der Anteil, den beide Ereignisse zusammen ausmachen, rechts das Produkt der beiden Randsummen. Sind die beiden Werte gleich, sind A und B unabhängig; sind sie verschieden, hängen sie voneinander ab. Im Baumdiagramm zeigt sich dasselbe: Bei Unabhängigkeit ist der Anteil des zweiten Astes auf <strong>jedem</strong> Ast des ersten gleich.</p>
    <ul>
      <li><strong>Unabhängig heißt nicht „nie zusammen“:</strong> A und B können sehr oft gemeinsam auftreten — nur eben immer in demselben Anteil.</li>
      <li><strong>Unabhängigkeit hilft beim Rechnen:</strong> Fehlt in einer Vierfeldertafel ein Feld, rechnest du es mit P(A) · P(B) und den Ergänzungen P(A) · (1 − P(B)) und (1 − P(A)) · P(B).</li>
    </ul>
    <div class="example">Fiktive Umfrage unter 1000 Personen: 500 sind Frauen (A), 300 rauchen (B). 150 Frauen und 150 Männer rauchen.<br>P(A ∩ B) = 150 : 1000 = 0,15.<br>P(A) · P(B) = 0,5 · 0,3 = 0,15.<br>Beide Werte sind gleich: Ob eine Person raucht, hängt nicht davon ab, ob sie eine Frau ist — die Ereignisse sind unabhängig.</div>
    <div class="merke"><strong>Merke:</strong> A und B sind unabhängig genau dann, wenn P(A ∩ B) = P(A) · P(B) gilt, gleichbedeutend wenn P<sub>B</sub>(A) = P(A) gilt. Unabhängig heißt: Die Wahrscheinlichkeit für A ändert sich durch B nicht.</div>
  `,
  formulas: [
    { name: "Unabhängigkeit", html: "P(A ∩ B) = P(A) · P(B) &hArr; P<sub>B</sub>(A) = P(A)", quantities: "A und B sind stochastisch unabhängig" },
    { name: "Die fehlenden Felder einer Tafel", html: "P(A ∩ nicht B) = P(A) · (1 − P(B)), P(nicht A ∩ B) = (1 − P(A)) · P(B)", quantities: "nur bei unabhängigen Ereignissen" },
    { name: "Prüfung im Baumdiagramm", html: "P<sub>B</sub>(A) = P<sub>nicht B</sub>(A)", quantities: "der zweite Ast hat auf jedem Ast des ersten denselben Anteil" },
  ],
  quiz: {
    question: "Wann sind zwei Ereignisse A und B stochastisch unabhängig?",
    options: [
      "Wenn P(A ∩ B) = P(A) · P(B) gilt.",
      "Wenn P_B(A) = P_A(B) gilt.",
      "Wenn A und B nie gleichzeitig eintreten.",
      "Wenn P(A) + P(B) = 1 gilt.",
    ],
    correctIndex: 0,
    explanation:
      "Unabhängig heißt, dass B die Wahrscheinlichkeit für A nicht verändert: P_B(A) = P(A). Umformen ergibt P(A ∩ B) = P(A) · P(B).",
  },
  lab: {
    kind: "independence",
    title: "Labor: Unabhängigkeit in der Vierfeldertafel",
    intro:
      "Stelle die vier Anteile der Vierfeldertafel ein. Rechts stehen sich P(A ∩ B) und das Produkt P(A) · P(B) gegenüber. Sind beide gleich, sind A und B unabhängig.",
    params: [
      { type: "range", key: "ab", label: "A ∩ B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 20, digits: 0 },
      { type: "range", key: "an", label: "A ∩ nicht B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 30, digits: 0 },
      { type: "range", key: "nb", label: "nicht A ∩ B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 30, digits: 0 },
      { type: "range", key: "nn", label: "nicht A ∩ nicht B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 20, digits: 0 },
    ],
    readouts: [
      { key: "pA", label: "P(A)", digits: 3, compute: (v) => tableProbabilities(v).pA },
      { key: "pB", label: "P(B)", digits: 3, compute: (v) => tableProbabilities(v).pB },
      { key: "pAB", label: "P(A ∩ B)", digits: 3, compute: (v) => tableProbabilities(v).pAB },
      { key: "product", label: "P(A) · P(B)", digits: 3, compute: (v) => tableProbabilities(v).pA * tableProbabilities(v).pB },
      {
        key: "diff",
        label: "Differenz",
        digits: 3,
        compute: (v) => {
          const p = tableProbabilities(v);
          return p.pAB - p.pA * p.pB;
        },
      },
      {
        key: "verdict",
        label: "Das Urteil",
        compute: (v) => {
          const p = tableProbabilities(v);
          if (!tableComplete(v)) return "Die Tafel ist unvollständig: erst auf 100 % bringen.";
          return Math.abs(p.pAB - p.pA * p.pB) < 1e-9
            ? "unabhängig: P_B(A) = P(A)"
            : p.pAB > p.pA * p.pB
              ? "abhängig: A und B treten öfter zusammen auf"
              : "abhängig: A und B treten seltener zusammen auf";
        },
      },
    ],
    goals: [
      {
        id: "unabhaengig",
        text: "Bringe die Tafel auf Unabhängigkeit: P(A ∩ B) muss genau P(A) · P(B) sein.",
        check: (v) => {
          const p = tableProbabilities(v);
          return tableComplete(v) && Math.abs(p.pAB - p.pA * p.pB) < 1e-9;
        },
      },
      {
        id: "positiv",
        text: "Erzeuge eine Abhängigkeit, bei der A und B häufiger zusammen auftreten als erwartet: P(A ∩ B) ist größer als P(A) · P(B).",
        check: (v) => {
          const p = tableProbabilities(v);
          return tableComplete(v) && p.pAB > p.pA * p.pB + 1e-9;
        },
      },
      {
        id: "rand-summen",
        text: "Baue die Tafel mit P(A) = 0,6 und P(B) = 0,5 so, dass A und B unabhängig sind.",
        check: (v) => {
          const p = tableProbabilities(v);
          return (
            tableComplete(v) &&
            Math.abs(p.pA - 0.6) < 1e-9 &&
            Math.abs(p.pB - 0.5) < 1e-9 &&
            Math.abs(p.pAB - p.pA * p.pB) < 1e-9
          );
        },
      },
    ],
  },
  exercises: [
    {
      id: "pruefung",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const [pA, pB, pAB] = rng.pick(UNABHAENGIG_DATEN);
          const product = round(pA * pB, 6);
          const diff = round(pAB - product, 6) + 0;
          const unabhaengig = Math.abs(diff) < 1e-9;
          return {
            prompt:
              "Für ein Zufallsexperiment sind P(A), P(B) und P(A ∩ B) gegeben. Prüfe, ob A und B stochastisch unabhängig sind, und gib den Vergleich an.",
            given: [
              `P(A) = ${fmt(pA)}`,
              `P(B) = ${fmt(pB)}`,
              `P(A ∩ B) = ${fmt(pAB)}`,
            ],
            formulaHint:
              "A und B sind unabhängig, wenn P(A ∩ B) = P(A) · P(B) gilt; vergleiche dazu das Produkt mit dem gegebenen Wert.",
            fields: [
              choiceField("Sind A und B stochastisch unabhängig?", ["unabhängig", "abhängig"], unabhaengig ? 0 : 1),
              numberField("P(A) · P(B) =", product, "", 3, {
                slips: [{ value: pAB, hint: "Das ist der gegebene Wert P(A ∩ B). Gefragt ist das Produkt der beiden Randsummen." }],
              }),
              numberField("Differenz P(A ∩ B) − P(A) · P(B) =", diff, "", 3, {
                slips: [{ value: -diff, hint: "Die Differenz ist P(A ∩ B) − P(A) · P(B), in dieser Reihenfolge." }]
              }),
            ],
            steps: [
              `Produkt: P(A) · P(B) = ${fmt(pA)} · ${fmt(pB)} = ${fmt(product, 3)}.`,
              `Gegeben ist P(A ∩ B) = ${fmt(pAB)}, die Differenz beträgt ${fmt(diff, 3)}.`,
              unabhaengig
                ? "Beide Werte sind gleich: A und B sind unabhängig, denn B ändert die Wahrscheinlichkeit für A nicht."
                : "Die Werte sind verschieden: A und B sind abhängig, denn B verändert die Wahrscheinlichkeit für A.",
              `<strong>A und B sind ${unabhaengig ? "unabhängig" : "abhängig"}</strong>`,
            ],
            meta: { pA, pB, pAB, product },
          };
        }
        const kontext = rng.pick(ABHAENGIGKEIT_KONTEXTE);
        const product = kontext.pA * kontext.pB;
        const diff = kontext.pAB - product;
        const unabhaengig = Math.abs(diff) < 1e-9;
        const pAnichtB = kontext.pA - kontext.pAB;
        return {
          prompt: `${kontext.text} Untersuche, ob A und B stochastisch unabhängig sind, und vervollständige die Vierfeldertafel.`,
          given: kontext.given,
          fields: [
            choiceField("Sind A und B stochastisch unabhängig?", ["unabhängig", "abhängig"], unabhaengig ? 0 : 1),
            numberField("P(A ∩ B) =", kontext.pAB, "", 3, {
              slips: [{ value: product, hint: "Das ist P(A) · P(B). Gefragt ist der gegebene Anteil aus der Tafel." }]
            }),
            numberField("P(A) · P(B) =", product, "", 3, {
              slips: [{ value: kontext.pAB, hint: "Das ist der gegebene Wert P(A ∩ B). Gefragt ist das Produkt der Randsummen." }]
            }),
            numberField("P(A ∩ nicht B) =", pAnichtB, "", 3, {
              slips: [{ value: kontext.pA + kontext.pAB, hint: "Aus der Zeile A fallen die Fälle mit A und B heraus: P(A) − P(A ∩ B)." }]
            }),
          ],
          steps: [
            `Aus den Angaben: P(A) = ${fmt(kontext.pA)}, P(B) = ${fmt(kontext.pB)}, P(A ∩ B) = ${fmt(kontext.pAB)}.`,
            `Zum Vergleich ${kontext.rechnung}`,
            unabhaengig
              ? "Die Werte sind gleich: A und B sind unabhängig."
              : "Die Werte sind verschieden: A und B sind abhängig.",
            `Das fehlende Feld: P(A ∩ nicht B) = P(A) − P(A ∩ B) = ${fmt(kontext.pA)} − ${fmt(kontext.pAB)} = ${fmt(pAnichtB, 3)}.`,
            `<strong>A und B sind ${unabhaengig ? "unabhängig" : "abhängig"}, P(A ∩ nicht B) = ${fmt(pAnichtB, 3)}</strong>`,
          ],
          meta: { pA: kontext.pA, pB: kontext.pB, pAB: kontext.pAB },
        };
      },
    },
    {
      id: "baum",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const pB = rng.pick([0.3, 0.4, 0.5, 0.6, 0.7]);
          const qB = rng.pick([0.2, 0.4, 0.6, 0.8]);
          const qNotB = rng.pick([0.2, 0.4, 0.6, 0.8]);
          const pAB = pB * qB;
          const pA = pB * qB + (1 - pB) * qNotB;
          const unabhaengig = Math.abs(qB - qNotB) < 1e-9;
          return {
            prompt:
              "Ein Baumdiagramm hat zwei erste Äste: B und nicht B. Auf jedem Ast ist eingetragen, mit welchem Anteil A eintritt. Sind A und B stochastisch unabhängig? Berechne P(A ∩ B) und P(A).",
            given: [
              `P(B) = ${fmt(pB)}`,
              "auf dem Ast B trifft A mit " + fmt(qB) + " ein",
              "auf dem Ast nicht B trifft A mit " + fmt(qNotB) + " ein",
            ],
            formulaHint:
              "Im Baum sind A und B unabhängig, wenn der Anteil auf dem zweiten Ast auf beiden Ästen gleich ist; P(A ∩ B) = P(B) · P_B(A)",
            fields: [
              choiceField("Sind A und B stochastisch unabhängig?", ["unabhängig", "abhängig"], unabhaengig ? 0 : 1),
              numberField("P(A ∩ B) =", pAB, "", 3, {
                slips: [{ value: pA, hint: "Das ist P(A) über beide Äste. P(A ∩ B) zählt nur den Ast B." }]
              }),
              numberField("P(A) =", pA, "", 3, {
                slips: [{ value: pAB, hint: "Das ist P(A ∩ B). Für P(A) zählst du beide Äste des Baums." }]
              }),
            ],
            steps: [
              unabhaengig
                ? "Der Anteil für A ist auf beiden Ästen gleich, also ändert B die Wahrscheinlichkeit für A nicht: A und B sind unabhängig."
                : "Der Anteil für A ist auf den beiden Ästen verschieden, also hängt A von B ab: A und B sind abhängig.",
              `Ast B: P(A ∩ B) = ${fmt(pB)} · ${fmt(qB)} = ${fmt(pAB, 3)}.`,
              `Beide Äste: P(A) = ${fmt(pAB, 3)} + ${fmt((1 - pB) * qNotB, 3)} = ${fmt(pA, 3)}.`,
              `<strong>A und B sind ${unabhaengig ? "unabhängig" : "abhängig"}, P(A ∩ B) = ${fmt(pAB, 3)}, P(A) = ${fmt(pA, 3)}</strong>`,
            ],
            meta: { pB, qB, qNotB },
          };
        }
        const pA = rng.pick([0.6, 0.7, 0.8]);
        const pB = rng.pick([0.3, 0.4, 0.5, 0.6]);
        const pAB = pA * pB;
        const pNichtANichtB = (1 - pA) * (1 - pB);
        return {
          prompt:
            "In einer fiktiven Abteilung gilt zwischen zwei Größen A und B kein Zusammenhang. A trifft mit der angegebenen Wahrscheinlichkeit ein, B ebenso. Berechne daraus die Felder P(A ∩ B) und P(nicht A ∩ nicht B) der Vierfeldertafel.",
          given: [
            `P(A) = ${fmt(pA)}`,
            `P(B) = ${fmt(pB)}`,
            "A und B sind unabhängig",
          ],
          fields: [
            numberField("P(A ∩ B) =", pAB, "", 3, {
              slips: [{ value: pA, hint: "Das ist P(A). Bei unabhängigen Ereignissen ist P(A ∩ B) = P(A) · P(B)." }]
            }),
            numberField("P(nicht A ∩ nicht B) =", pNichtANichtB, "", 3, {
              slips: [{ value: 1 - pAB, hint: "1 − P(A ∩ B) ist das Gegenereignis von A ∩ B, also alles außer „A und B“. Gesucht ist nur der Rest, in dem weder A noch B eintritt: (1 − P(A)) · (1 − P(B))." }]
            }),
          ],
          steps: [
            `Unabhängig heißt: P(A ∩ B) = P(A) · P(B) = ${fmt(pA)} · ${fmt(pB)} = ${fmt(pAB, 3)}.`,
            `Ebenso gilt P(nicht A ∩ nicht B) = (1 − P(A)) · (1 − P(B)) = ${fmt(1 - pA)} · ${fmt(1 - pB)} = ${fmt(pNichtANichtB, 3)}.`,
            `<strong>P(A ∩ B) = ${fmt(pAB, 3)}, P(nicht A ∩ nicht B) = ${fmt(pNichtANichtB, 3)}</strong>`,
          ],
          meta: { pA, pB },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du prüfst Unabhängigkeit mit der Vierfeldertafel, mit dem Baumdiagramm und mit Zahlen aus dem Sachkontext.",
};

// ─── 7.4 Fehlinterpretationen ──────────────────────────────────────────────

/** Eine Behauptung aus einer fiktiven Meldung und ihre Prüfung. */
interface Behauptung {
  /** Der Aufgabentext. */
  text: string;
  /** Die gegebenen Zeilen. */
  given: string[];
  /** Die Frage zur Behauptung. */
  frage: string;
  /** Ein weiterer Teil der Frage, der in den Aufgabentext gehört. */
  zusatz?: string;
  /** Richtig oder falsch? */
  richtig: boolean;
  /** Der gesuchte Wert, falls eine Zahl gefragt ist. */
  wert?: number;
  /** Die Beschriftung des Zahlenfeldes. */
  wertLabel?: string;
  /** Ein typischer Fehlgriff mit Erklärung. */
  slip: { value: number; hint: string };
  /** Der Rechenweg. */
  rechnung: string[];
  /** Der Schluss. */
  schluss: string;
}

const BEHAUPTUNGEN: Behauptung[] = [
  {
    text:
      "Eine fiktive Zeitung schreibt über eine Studie: „Unter allen positiv Getesteten sind 80 % krank.“ Die Studie hat 1000 Personen untersucht, davon 100 krank. Der Test ist bei 80 der 100 Kranken und bei 90 der 900 Gesunden positiv.",
    given: [
      "Ereignis A: die Person ist krank (100 von 1000)",
      "Ereignis B: der Test ist positiv (80 der Kranken und 90 der Gesunden)",
    ],
    frage: "Stimmt die Aussage der Zeitung?",
    richtig: false,
    wert: 80 / 170,
    wertLabel: "Die richtige Wahrscheinlichkeit =",
    slip: { value: 0.8, hint: "Das ist P_A(B), also P(Test positiv | krank). Die Zeitung hat die beiden Richtungen vertauscht." },
    rechnung: [
      "Positiv getestet sind 80 + 90 = 170 Personen, davon 80 krank: P<sub>B</sub>(A) = 80 : 170 = 0,471.",
      "Die Zahl 0,8 der Zeitung ist P<sub>A</sub>(B) = 80 : 100: der Anteil der Kranken mit positivem Test.",
    ],
    schluss: "Die Aussage ist falsch: 0,8 gilt für die Kranken, nicht für die positiv Getesteten.",
  },
  {
    text:
      "Eine fiktive Firma bewirbt ihren Test mit dem Satz: „Wenn der Test positiv ist, sind Sie mit 99 % Wahrscheinlichkeit krank.“ Bei 10 von 1000 untersuchten Personen wurde eine Krankheit festgestellt. Der Test erkennt alle 10 Kranken, meldet aber auch bei 99 der 990 Gesunden ein positives Ergebnis.",
    given: [
      "10 von 1000 untersuchten Personen sind krank",
      "der Test ist bei allen 10 Kranken und bei 99 der 990 Gesunden positiv",
    ],
    frage: "Stimmt der Werbespruch?",
    richtig: false,
    wert: 10 / 109,
    wertLabel: "Die richtige Wahrscheinlichkeit =",
    slip: { value: 0.99, hint: "Die Werbezahl 99 % ist nicht die gesuchte Wahrscheinlichkeit: Unter den 109 positiv Getesteten sind nur 10 krank, also P_B(A) = 10 : 109 ≈ 0,092." },
    rechnung: [
      "Positiv sind 10 + 99 = 109 Personen, davon 10 krank: P<sub>B</sub>(A) = 10 : 109 = 0,092.",
      "Die Werbung rechnet durch 10 statt durch 109: sie verwechselt P<sub>A</sub>(B) = 10 : 10 = 1 mit P<sub>B</sub>(A).",
    ],
    schluss: "Der Werbespruch ist falsch: Die richtige Wahrscheinlichkeit ist 0,092.",
  },
  {
    text:
      "Eine fiktive Zeitung schreibt: „96 % der Befragten sind mit dem Schulbus zufrieden.“ Die Zeitung hatte 1000 Einwohner angeschrieben, aber nur 200 haben geantwortet. 192 der Antwortenden sind zufrieden.",
    given: [
      "1000 Einwohner wurden angeschrieben, 200 haben geantwortet",
      "192 der 200 Antwortenden sind mit dem Schulbus zufrieden",
    ],
    frage: "Kann man aus diesen Angaben schließen, dass 96 % aller Einwohner zufrieden sind?",
    richtig: false,
    wert: 192 / 1000,
    wertLabel: "Der Anteil der Zufriedenen bezogen auf alle 1000 Einwohner =",
    slip: { value: 0.96, hint: "96 % beziehen sich nur auf die 200 Antwortenden, nicht auf alle 1000 Einwohner." },
    rechnung: [
      "Die 96 % sind 192 : 200: Sie gelten nur für die Gruppe der Antwortenden.",
      "Bezogen auf alle 1000 Einwohner sind es 192 : 1000 = 0,192.",
    ],
    schluss: "Die Schlussfolgerung ist nicht zulässig: Ohne Bezugsgröße sagt die Prozentzahl nichts über alle Einwohner.",
  },
  {
    text:
      "Eine fiktive Erhebung unter 200 Personen: 80 trinken täglich Kaffee. Von den Kaffeetrinkern leben 40 % länger als 10 Jahre, von den anderen 30 %. Zwei Jahre später wird berichtet, Kaffee erhöhe die Lebenserwartung.",
    given: [
      "200 befragte Personen, davon 80 Kaffeetrinker",
      "40 % der Kaffeetrinker und 30 % der anderen leben länger als 10 Jahre",
    ],
    frage: "Belegt die Erhebung, dass Kaffee die Lebenserwartung erhöht?",
    zusatz: "Wie groß ist der Unterschied der beiden Anteile?",
    richtig: false,
    wert: 0.1,
    wertLabel: "Der Unterschied der beiden Anteile (als Dezimalzahl) =",
    slip: { value: 0.4, hint: "Das ist der Anteil der Kaffeetrinker mit langer Lebensdauer, nicht der Unterschied der beiden Anteile." },
    rechnung: [
      "Die Anteile unterscheiden sich um 40 % − 30 % = 10 Prozentpunkte, in Dezimalschreibweise also um 0,1.",
      "Ein gemeinsames Auftreten belegt keine Wirkung: Es können andere Merkmale (Alter, Beruf, Gesundheit) die Zahlen erklären.",
    ],
    schluss: "Nein: Aus der Erhebung folgt kein Beweis für eine Wirkung des Kaffees; der Unterschied der Anteile beträgt 0,1.",
  },
  {
    text:
      "Eine fiktive Zeitung schreibt über eine Studie mit zwei Behandlungen: „Behandlung A ist die bessere, denn bei leichten und bei schweren Fällen hat sie die höhere Erfolgsquote.“ Behandlung A wirkt bei leichten Fällen mit 90 % und bei schweren Fällen mit 60 %, Behandlung B mit 80 % bzw. 40 %. Bei A sind 90 % der Fälle schwer, bei B nur 10 %.",
    given: [
      "Erfolgsquote A: 90 % bei leichten Fällen, 60 % bei schweren Fällen",
      "Erfolgsquote B: 80 % bei leichten Fällen, 40 % bei schweren Fällen",
      "90 % der Fälle bei A sind schwer, bei B nur 10 %",
    ],
    frage: "Trifft die Aussage der Zeitung zu?",
    richtig: false,
    wert: 63,
    wertLabel: "Die Gesamtquote von Behandlung A (in Prozent) =",
    slip: { value: 90, hint: "Das ist die Quote von A bei leichten Fällen, nicht die Gesamtquote über alle Fälle." },
    rechnung: [
      "Behandlung A, 100 Fälle: 10 leichte Fälle zu 90 % und 90 schwere zu 60 % liefern 9 + 54 = 63 Erfolge, also 63 %.",
      "Behandlung B, 100 Fälle: 90 leichte Fälle zu 80 % und 10 schwere zu 40 % liefern 72 + 4 = 76 Erfolge, also 76 %.",
    ],
    schluss: "Die Aussage ist falsch: A hat zwar in beiden Gruppen die höhere Quote, insgesamt aber nur 63 % statt 76 %.",
  },
  {
    text:
      "Eine fiktive Zeitung schreibt über eine Studie: „Unter allen positiv Getesteten sind 90 % krank.“ Die Studie hat 1000 Personen untersucht, davon 100 krank. Der Test ist bei 90 der 100 Kranken und bei 10 der 900 Gesunden positiv.",
    given: [
      "Ereignis A: die Person ist krank (100 von 1000)",
      "Ereignis B: der Test ist positiv (90 der Kranken und 10 der Gesunden)",
    ],
    frage: "Stimmt die Aussage der Zeitung?",
    richtig: true,
    wert: 0.9,
    wertLabel: "Die Wahrscheinlichkeit aus der Studie =",
    slip: { value: 0.1, hint: "Das ist P(A), der Anteil der Kranken an allen untersuchten Personen." },
    rechnung: [
      "Positiv getestet sind 90 + 10 = 100 Personen, davon 90 krank: P<sub>B</sub>(A) = 90 : 100 = 0,9.",
      "Die Aussage nennt genau diese Wahrscheinlichkeit: unter den positiv Getesteten sind 90 % krank.",
    ],
    schluss: "Die Aussage stimmt: P_B(A) = 0,9.",
  },
];

const fehlinterpretationen: Lesson = {
  id: "b4-fehlinterpretationen",
  stageId: STAGE_ID,
  stepNumber: 4,
  title: "Fehlinterpretationen",
  subtitle: "Wenn man einer Statistik blind glaubt",
  tracks: ["NT"],
  lehrplan: `M11 LB 5 (NT): Beurteilung von Folgerungen aus Statistiken, Fehlinterpretationen von Wahrscheinlichkeiten`,
  whyItMatters:
    "In Zeitungen, Wahlkampf und Werbung stehen fast täglich Prozentzahlen. Wer nicht prüft, welche Gruppe im Nenner steht und welche Gruppe man vergleicht, übernimmt fremde Schlüsse, die gar nicht gedeckt sind.",
  explanationHtml: `
    <p>Statistiken sind nicht das Problem, falsche Schlüsse aus Statistiken sind es. Fünf Fehler kehren immer wieder:</p>
    <ul>
      <li><strong>Die Richtung verwechseln:</strong> P<sub>B</sub>(A) ist nicht P<sub>A</sub>(B). „Bei 80 % der Kranken ist der Test positiv“ heißt nicht, dass 80 % der positiv Getesteten krank sind.</li>
      <li><strong>Die Basisrate vergessen:</strong> Ist eine Krankheit selten, bleibt P<sub>B</sub>(A) auch bei einem sehr guten Test klein.</li>
      <li><strong>Prozent ohne Bezugsgröße:</strong> „96 % sind zufrieden“ gilt für die Befragten — nicht für alle.</li>
      <li><strong>Zusammenhang ist nicht Ursache:</strong> Dass zwei Größen gemeinsam auftreten, beweist keine Wirkung.</li>
      <li><strong>Die Gesamtsumme widerspricht den Gruppen (Simpson-Paradoxon):</strong> Wer nur Gruppen vergleicht, kann das falsche Bild bekommen.</li>
    </ul>
    <p>Das Simpson-Paradoxon entsteht aus der <strong>Zusammensetzung</strong> der Fälle: Bekommt eine Behandlung mehr schwere Fälle, sinkt ihre Gesamtquote, auch wenn sie in beiden Gruppen besser wirkt. Genau deshalb muss man immer die Gesamtsumme mitrechnen.</p>
    <div class="example">Fiktive Studie: Behandlung A wirkt bei leichten Fällen mit 90 % und bei schweren Fällen mit 60 %, Behandlung B mit 80 % bzw. 40 %. Bei A sind 90 % der Fälle schwer, bei B nur 10 %.<br>Quote A gesamt: 10 leichte Fälle zu 90 % und 90 schwere zu 60 % → 9 + 54 = 63 Erfolge von 100, also 63 %.<br>Quote B gesamt: 90 leichte Fälle zu 80 % und 10 schwere zu 40 % → 72 + 4 = 76 Erfolge von 100, also 76 %.<br>A ist in beiden Gruppen besser, hat aber insgesamt die kleinere Quote: Das Simpson-Paradoxon. Wer nur „A ist in beiden Gruppen besser“ zitiert, verschweigt die Gesamtzahl.</div>
    <div class="merke"><strong>Merke:</strong> Bevor du einer Statistik glaubst: Welche Grundmenge steht im Nenner? Ändert sich die Aussage, wenn du die Gruppe wechselst? Und: Ein Zusammenhang ist noch keine Ursache.</div>
  `,
  formulas: [
    {
      name: "Die beiden Richtungen",
      html: "P<sub>B</sub>(A) = P(A ∩ B) : P(B) &ne; P<sub>A</sub>(B) = P(A ∩ B) : P(A)",
      quantities: "die Nenner sind verschieden",
    },
    {
      name: "Gesamtquote einer Behandlung",
      html: "Quote = P(Erfolg | leicht) · P(leicht) + P(Erfolg | schwer) · P(schwer)",
      quantities: "die Zusammensetzung der Fälle steckt in den Anteilen",
    },
    {
      name: "Bezugsgröße",
      html: "Quote = Erfolge : Fälle der betrachteten Gruppe",
      quantities: "ohne Bezugsgröße ist eine Prozentzahl wertlos",
    },
  ],
  quiz: {
    question:
      "Eine Zeitung schreibt: „Unter allen positiv Getesteten sind 80 % krank.“ Getestet wurden 1000 Personen, davon 100 krank; der Test ist bei 80 der Kranken und bei 90 der Gesunden positiv. Was stimmt?",
    options: [
      "Die Aussage ist falsch: P_B(A) = 80 : 170 = 0,471.",
      "Die Aussage ist richtig, denn 80 : 100 = 0,8.",
      "Die Aussage ist falsch: P_B(A) = 80 : 1000 = 0,08.",
      "Die Aussage ist richtig, weil 80 % der Kranken positiv getestet werden.",
    ],
    correctIndex: 0,
    explanation:
      "Unter den 170 positiv Getesteten sind 80 krank, also P_B(A) = 80 : 170 = 0,471. Die Zahl 0,8 ist P_A(B): der Anteil der Kranken mit positivem Test.",
  },
  lab: {
    kind: "simpson",
    title: "Labor: Zwei Behandlungen, zwei Gesamtquoten",
    intro:
      "Behandlung A und Behandlung B bekommen leichte und schwere Fälle in unterschiedlichem Anteil. Verändere die Anteile und die Fallzahlen: In der Gruppe A nennt das Ereignis A den Erfolg und das Ereignis B den schweren Fall, also ist P_B(A) die Erfolgsquote bei schweren Fällen und P_A(B) der Anteil der schweren Fälle unter den Erfolgreichen.",
    params: [
      { type: "range", key: "mixA", label: "Anteil der schweren Fälle bei A", unit: "%", min: 0, max: 100, step: 5, value: 60, digits: 0 },
      { type: "range", key: "mixB", label: "Anteil der schweren Fälle bei B", unit: "%", min: 0, max: 100, step: 5, value: 80, digits: 0 },
      { type: "range", key: "nA", label: "Fallzahl bei Behandlung A", unit: "", min: 10, max: 300, step: 10, value: 100, digits: 0 },
      { type: "range", key: "nB", label: "Fallzahl bei Behandlung B", unit: "", min: 10, max: 300, step: 10, value: 100, digits: 0 },
    ],
    readouts: [
      { key: "quoteA", label: "Quote von A gesamt", unit: "%", digits: 1, compute: (v) => simpsonInfo(v).quoteA * 100 },
      { key: "quoteB", label: "Quote von B gesamt", unit: "%", digits: 1, compute: (v) => simpsonInfo(v).quoteB * 100 },
      {
        key: "pBA",
        label: "P_B(A): Erfolg bei schwerem Fall",
        emphasis: true,
        digits: 3,
        compute: (v) => simpsonInfo(v).pBA,
      },
      {
        key: "pAB",
        label: "P_A(B): schwerer Fall bei Erfolg",
        emphasis: true,
        digits: 3,
        compute: (v) => simpsonInfo(v).pAB,
      },
      { key: "erfolgeA", label: "Erfolge bei A", digits: 1, compute: (v) => simpsonInfo(v).erfolgeA },
      { key: "erfolgeB", label: "Erfolge bei B", digits: 1, compute: (v) => simpsonInfo(v).erfolgeB },
      { key: "verdict", label: "Das Urteil", compute: (v) => simpsonInfo(v).verdict },
    ],
    goals: [
      {
        id: "paradoxon",
        text: "Erzeuge das Simpson-Paradoxon: Behandlung A ist bei leichten und bei schweren Fällen besser, hat aber insgesamt die kleinere Quote.",
        check: (v) => simpsonInfo(v).quoteA < simpsonInfo(v).quoteB - 1e-9,
      },
      {
        id: "basisraten",
        text: "Sorge dafür, dass sich P_B(A) und P_A(B) in der Gruppe A um mindestens 25 Prozentpunkte unterscheiden.",
        check: (v) => {
          const info = simpsonInfo(v);
          return Math.abs(info.pBA - info.pAB) >= 0.25 - 1e-9;
        },
      },
      {
        id: "mehr-erfolge",
        text: "Erreiche eine Lage, in der Behandlung A mehr Erfolge hat, aber eine kleinere Quote als Behandlung B.",
        check: (v) => {
          const info = simpsonInfo(v);
          return info.quoteA < info.quoteB - 1e-9 && info.erfolgeA > info.erfolgeB;
        },
      },
    ],
  },
  exercises: [
    {
      id: "behauptung",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const behauptung = rng.pick(BEHAUPTUNGEN);
          const fields: ExerciseTask["fields"] = [yesNo(behauptung.frage, behauptung.richtig)];
          if (behauptung.wert !== undefined) {
            fields.push(
              numberField(behauptung.wertLabel ?? "Der richtige Wert =", behauptung.wert, "", 3, {
                slips: [behauptung.slip],
              }),
            );
          }
          return {
            prompt: `${behauptung.text} ${behauptung.frage}${behauptung.zusatz ? " " + behauptung.zusatz : ""}`,
            given: behauptung.given,
            formulaHint:
              "Prüfe die Bezugsgröße: P<sub>B</sub>(A) = P(A ∩ B) : P(B), P<sub>A</sub>(B) = P(A ∩ B) : P(A); eine Prozentzahl ohne Bezugsgröße gilt nur für die betrachtete Gruppe.",
            fields,
            steps: [
              ...behauptung.rechnung,
              `<strong>${behauptung.schluss}</strong>`,
            ],
            meta: { richtig: behauptung.richtig ? 1 : 0 },
          };
        }
        const mixB = rng.pick([10, 20, 30]);
        const mixA = rng.pick(mixB === 10 ? [60, 70, 80] : mixB === 20 ? [70, 80, 90] : [80, 90]);
        const quoteA = 90 - (0.3 * mixA);
        const quoteB = 80 - (0.4 * mixB);
        const erfolgeA = (100 - mixA) * 0.9 + mixA * 0.6;
        const erfolgeB = (100 - mixB) * 0.8 + mixB * 0.4;
        return {
          prompt:
            "Eine fiktive Studie vergleicht zwei Behandlungen. Behandlung A wirkt bei leichten Fällen mit 90 % Erfolg und bei schweren Fällen mit 60 %, Behandlung B mit 80 % bzw. 40 %. Bei A sind viele Fälle schwer, bei B wenige. Berechne die Gesamtquote beider Behandlungen und entscheide, ob A insgesamt die bessere Behandlung ist.",
          given: [
            "Erfolgsquote A: 90 % bei leichten Fällen, 60 % bei schweren Fällen",
            "Erfolgsquote B: 80 % bei leichten Fällen, 40 % bei schweren Fällen",
            `Anteil der schweren Fälle: bei A ${fmt(mixA)} %, bei B ${fmt(mixB)} %`,
          ],
          fields: [
            numberField("Gesamtquote von A =", quoteA, "%", 2, {
              slips: [{ value: 90, hint: "Das ist die Quote von A bei leichten Fällen. Die Gesamtquote mischt beide Arten von Fällen." }],
            }),
            numberField("Gesamtquote von B =", quoteB, "%", 2, {
              slips: [{ value: 80, hint: "Das ist die Quote von B bei leichten Fällen. Die Gesamtquote mischt beide Arten von Fällen." }],
            }),
            yesNo("Ist Behandlung A insgesamt die bessere Behandlung?", false),
          ],
          steps: [
            `Behandlung A, 100 Fälle: ${fmt(100 - mixA)} leichte Fälle zu 90 % und ${fmt(mixA)} schwere zu 60 % liefern ${fmt((100 - mixA) * 0.9)} + ${fmt(mixA * 0.6)} = ${fmt(erfolgeA, 1)} Erfolge, also ${fmt(quoteA, 1)} %.`,
            `Behandlung B, 100 Fälle: ${fmt(100 - mixB)} leichte Fälle zu 80 % und ${fmt(mixB)} schwere zu 40 % liefern ${fmt((100 - mixB) * 0.8)} + ${fmt(mixB * 0.4)} = ${fmt(erfolgeB, 1)} Erfolge, also ${fmt(quoteB, 1)} %.`,
            "A ist bei leichten Fällen (90 % statt 80 %) und bei schweren Fällen (60 % statt 40 %) besser, insgesamt aber schlechter: Das ist das Simpson-Paradoxon.",
            `<strong>Quote A = ${fmt(quoteA, 1)} %, Quote B = ${fmt(quoteB, 1)} %: A ist insgesamt nicht die bessere Behandlung.</strong>`,
          ],
          meta: { mixA, mixB, quoteA, quoteB },
        };
      },
    },
    {
      id: "bezugsgroesse",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const gesamt = rng.pick([500, 800, 1000]);
          const anteil = rng.pick([0.36, 0.48, 0.72]);
          const anzahl = Math.round(gesamt * anteil);
          return {
            prompt:
              "Eine fiktive Umfrage unter den Schülerinnen und Schülern einer Schule: Der angegebene Anteil ist mit dem Schulbusangebot zufrieden. Wie viele sind das, und wie viele nicht?",
            given: [
              `Anteil der Zufriedenen: ${fmt(anteil * 100)} %`,
              `Schülerinnen und Schüler an der Schule: ${fmt(gesamt)}`,
            ],
            formulaHint:
              "Anzahl = Anteil · Grundmenge; die Grundmenge ist die Bezugsgröße, ohne die eine Prozentzahl nichts über alle sagt.",
            fields: [
              numberField("Das sind zufrieden =", anzahl, "", 0, {
                slips: [{ value: gesamt, hint: "Das ist die ganze Grundmenge: Der Anteil muss noch mit der Grundmenge verrechnet werden." }],
              }),
              numberField("Das sind nicht zufrieden =", gesamt - anzahl, "", 0, {
                slips: [{ value: anzahl, hint: "Das ist die Zahl der Zufriedenen. Gesucht ist der Rest." }],
              }),
            ],
            steps: [
              `Anzahl = ${fmt(anteil * 100)} % · ${fmt(gesamt)} = ${fmt(anzahl)}.`,
              `Der Rest: ${fmt(gesamt)} − ${fmt(anzahl)} = ${fmt(gesamt - anzahl)}.`,
              `<strong>${fmt(anzahl)} sind zufrieden, ${fmt(gesamt - anzahl)} nicht.</strong>`,
            ],
            meta: { gesamt, anteil },
          };
        }
        return {
          prompt:
            "Zwei fiktive Kliniken berichten über ihre Operationen. Klinik A hat 90 Erfolge bei 1000 Operationen, Klinik B hat 80 Erfolge bei 100 Operationen. Vergleiche die Kliniken: Wer hat mehr Erfolge, wer hat die bessere Quote?",
          given: [
            "Klinik A: 90 Erfolge bei 1000 Operationen",
            "Klinik B: 80 Erfolge bei 100 Operationen",
          ],
          fields: [
            numberField("Erfolge in Klinik A =", 90, "", 0),
            numberField("Erfolge in Klinik B =", 80, "", 0),
            yesNo("Hat Klinik A mehr Erfolge?", true),
            yesNo("Hat Klinik A die bessere Quote?", false),
          ],
          steps: [
            "Klinik A: 90 Erfolge bei 1000 Operationen, also 90 : 1000 = 0,09 Quote.",
            "Klinik B: 80 Erfolge bei 100 Operationen, also 80 : 100 = 0,8 Quote.",
            "Die absoluten Zahlen haben verschiedene Bezugsgrößen: Vergleichen muss man die Quoten.",
            "<strong>Klinik A hat mehr Erfolge (90 : 80), aber die schlechtere Quote (9 % : 80 %).</strong>",
          ],
          meta: { aErfolge: 90, bErfolge: 80 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du prüfst fremde Statistiken auf ihren Nenner, ihre Bezugsgröße und ihre Gesamtsumme, bevor du ihnen glaubst.",
};

export const STAGE_BEDINGT: Stage = {
  id: STAGE_ID,
  stageNumber: 7,
  title: "Bedingte Wahrscheinlichkeit und Unabhängigkeit",
  subtitle: "P_B(A), Vierfeldertafel, stochastische Unabhängigkeit, Fehlinterpretationen",
  icon: "🔀",
  accent: "#059669",
  badgeTitle: "Bedingungs-Profi",
  lehrplanLabel: "LB 5 (ABU, G, S, W, GH, IW)",
  lessons: [bedingt, drei, unabhaengigkeit, fehlinterpretationen],
};
