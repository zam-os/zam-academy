import { fmt } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import {
  arrangements,
  binomial,
  countingInfo,
  factorial,
  power,
  urnCount,
  urnProbability,
} from "../lab/views-kombinatorik";
import type { ExerciseTask, Lesson, Stage } from "../model/types";
import { choiceField, numberField } from "./helpers";

const STAGE_ID = "stage-8-kombinatorik";

/**
 * Etappe 8: Kombinatorik.
 *
 * Lektionen (id: Laborart):
 *   k1-zaehlprinzip: counting
 *   k2-variation-kombination: variation-combination
 *   k3-kombinatorik-wahrscheinlichkeit: comb-probability
 *
 * Alle Lektionen gehören zu den nichttechnischen Ausbildungsrichtungen
 * (M11 Lernbereich 6) und tragen `tracks: ["NT"]`.
 */

// ─── 8.1 Zählprinzip und Permutation ────────────────────────────────────────

const zaehlprinzip: Lesson = {
  id: "k1-zaehlprinzip",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Zählprinzip und Permutation",
  subtitle: "Produktregel, Baumdiagramm und Fakultät",
  tracks: ["NT"],
  lehrplan: "M11 LB 6 (NT): Kombinatorik – Zählprinzip und Permutation",
  whyItMatters:
    "Wie viele Passwörter gibt es, wie viele Sitzordnungen, wie viele Menüs? Wer systematisch zählt statt zu raten, erkennt auch, wie schnell die Anzahl wächst – und wie viel sicherer ein längeres Passwort ist.",
  explanationHtml: `
    <p>Du stehst vor einem Menü mit 3 Vorspeisen, 4 Hauptgerichten und 2 Desserts. Wie viele verschiedene Menüs gibt es? Die Antwort ist nicht 3 + 4 + 2, sondern <strong>3 · 4 · 2 = 24</strong>. Jede Vorspeise lässt sich mit jedem Hauptgericht und jedem Dessert kombinieren.</p>
    <p>Das ist das <strong>allgemeine Zählprinzip</strong> (Produktregel): Gibt es für die erste Entscheidung a Möglichkeiten, für die zweite b und für die dritte c, dann gibt es für die ganze Entscheidung a · b · c Möglichkeiten. Ein <strong>Baumdiagramm</strong> macht das sichtbar: Jeder Ast der ersten Stufe trägt alle Äste der zweiten Stufe.</p>
    <ul>
      <li><strong>Unabhängige Stufen:</strong> Die Anzahl ist das Produkt der Anzahlen je Stufe.</li>
      <li><strong>Ziehen mit Zurücklegen:</strong> Jede Stufe hat wieder dieselbe Anzahl, also n · n · … · n bei k Ziehungen.</li>
      <li><strong>Ziehen ohne Zurücklegen:</strong> Jede Stufe hat eine Möglichkeit weniger, also n · (n − 1) · … · (n − k + 1).</li>
      <li><strong>Permutation:</strong> Werden alle n Elemente angeordnet, ist das Produkt n · (n − 1) · … · 1 = <strong>n!</strong> (n Fakultät).</li>
    </ul>
    <div class="example">Ein Passwort aus 3 Zeichen, für jedes Zeichen stehen 10 Ziffern zur Verfügung, Wiederholungen sind erlaubt: 10 · 10 · 10 = 1000 Passwörter.<br>Vier Personen setzen sich auf vier Stühle: 4 · 3 · 2 · 1 = 4! = 24 Reihenfolgen.<br>Aus 5 Kugeln werden 3 ohne Zurücklegen gezogen: 5 · 4 · 3 = 60 Reihenfolgen.</div>
    <div class="merke"><strong>Merke:</strong> Zählen heißt multiplizieren: Für jede Stufe die Anzahl der Möglichkeiten, dann das Produkt. Werden alle n Elemente angeordnet, ist das Produkt n! = n · (n − 1) · … · 1.</div>
  `,
  formulas: [
    {
      name: "Allgemeines Zählprinzip",
      html: "a · b · c",
      quantities: "a, b, c: Anzahl der Möglichkeiten der ersten, zweiten und dritten Stufe",
    },
    {
      name: "Ziehen mit Zurücklegen",
      html: "n · n · … · n (k-mal)",
      quantities: "n: Kugeln in der Urne, k: Anzahl der Ziehungen",
    },
    {
      name: "Ziehen ohne Zurücklegen",
      html: "n · (n − 1) · … · (n − k + 1)",
      quantities: "n: Kugeln in der Urne, k: Anzahl der Ziehungen",
    },
    {
      name: "Permutation",
      html: "n! = n · (n − 1) · … · 1",
      quantities: "n: Anzahl der anzuordnenden Elemente",
    },
  ],
  quiz: {
    question: "Ein Menü besteht aus 3 Vorspeisen, 4 Hauptgerichten und 2 Desserts. Wie viele verschiedene Menüs gibt es?",
    options: [
      "3 · 4 · 2 = 24 Menüs.",
      "3 + 4 + 2 = 9 Menüs.",
      "3 · 4 + 2 = 14 Menüs.",
      "3 · 4 · 2 · 3 = 72 Menüs.",
    ],
    correctIndex: 0,
    explanation:
      "Jede Vorspeise lässt sich mit jedem Hauptgericht und jedem Dessert kombinieren: 3 · 4 · 2 = 24. Addiert man die Anzahlen, zählt man die Gerichte und nicht die Menüs.",
  },
  lab: {
    kind: "counting",
    title: "Labor: Zählprinzip im Baumdiagramm",
    intro:
      "Stelle ein Menü aus drei Gängen zusammen oder ziehe aus einer Urne. Das Labor zeigt das Produkt der Stufen und die Gesamtzahl der Möglichkeiten.",
    params: [
      {
        type: "choice",
        key: "modus",
        label: "Was zählst du?",
        options: [
          { value: 0, label: "Menü aus drei Gängen" },
          { value: 1, label: "Ziehungen aus einer Urne" },
        ],
        value: 0,
      },
      {
        type: "range",
        key: "a",
        label: "1. Gang: Gerichte",
        unit: "",
        min: 2,
        max: 6,
        step: 1,
        value: 3,
        digits: 0,
        showIf: (v) => v.modus === 0,
      },
      {
        type: "range",
        key: "b",
        label: "2. Gang: Gerichte",
        unit: "",
        min: 2,
        max: 6,
        step: 1,
        value: 3,
        digits: 0,
        showIf: (v) => v.modus === 0,
      },
      {
        type: "range",
        key: "c",
        label: "3. Gang: Gerichte",
        unit: "",
        min: 2,
        max: 6,
        step: 1,
        value: 2,
        digits: 0,
        showIf: (v) => v.modus === 0,
      },
      {
        type: "range",
        key: "n",
        label: "Kugeln in der Urne",
        unit: "",
        min: 2,
        max: 6,
        step: 1,
        value: 4,
        digits: 0,
        showIf: (v) => v.modus === 1,
      },
      {
        type: "range",
        key: "k",
        label: "Ziehungen",
        unit: "",
        min: 1,
        max: 5,
        step: 1,
        value: 2,
        digits: 0,
        showIf: (v) => v.modus === 1,
      },
      {
        type: "choice",
        key: "zurueck",
        label: "Zurücklegen?",
        options: [
          { value: 0, label: "ohne Zurücklegen" },
          { value: 1, label: "mit Zurücklegen" },
        ],
        value: 0,
        showIf: (v) => v.modus === 1,
      },
    ],
    readouts: [
      { key: "gesamt", label: "Möglichkeiten", emphasis: true, digits: 0, compute: (v) => countingInfo(v).gesamt },
      { key: "rechnung", label: "Rechnung", compute: (v) => countingInfo(v).rechnung },
      { key: "art", label: "Was gezählt wird", compute: (v) => countingInfo(v).art },
      { key: "hinweis", label: "Hinweis", compute: (v) => countingInfo(v).hinweis },
    ],
    goals: [
      {
        id: "genau-24",
        text: "Finde eine Einstellung mit genau 24 Möglichkeiten.",
        check: (v) => countingInfo(v).gesamt === 24,
      },
      {
        id: "permutation-5",
        text: "Ziehe fünfmal ohne Zurücklegen aus fünf Kugeln: das sind 5! = 120 Anordnungen.",
        check: (v) => {
          const info = countingInfo(v);
          return v.modus === 1 && v.n === 5 && v.k === 5 && v.zurueck === 0 && info.gesamt === 120;
        },
      },
      {
        id: "dritte-stufe-halb",
        text: "Stelle ein Menü zusammen, in dem der dritte Gang halb so viele Gerichte hat wie der zweite.",
        check: (v) => v.modus === 0 && v.b === 2 * v.c,
      },
    ],
  },
  exercises: [
    {
      id: "produktregel",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const a = rng.int(2, 5);
          const b = rng.int(2, 4);
          const c = rng.int(2, 5);
          const gesamt = a * b * c;
          return {
            prompt:
              "Ein Menü besteht aus drei Gängen. Für jeden Gang gibt es mehrere Gerichte. Wie viele verschiedene Menüs gibt es?",
            given: [`1. Gang: ${fmt(a, 0)} Gerichte`, `2. Gang: ${fmt(b, 0)} Gerichte`, `3. Gang: ${fmt(c, 0)} Gerichte`],
            formulaHint: "Produktregel: Anzahl des ersten Gangs mal Anzahl des zweiten Gangs mal Anzahl des dritten Gangs",
            fields: [
              numberField("Anzahl der Menüs =", gesamt, "", 0, {
                slips: [
                  { value: a + b + c, hint: "Nicht addieren: Zu jeder Vorspeise gehören alle Hauptgerichte und Desserts." },
                  { value: a * b + c, hint: "Auch der dritte Gang wird multipliziert." },
                ],
              }),
            ],
            steps: [
              `Zu jedem Gericht des ersten Gangs gibt es ${fmt(b, 0)} · ${fmt(c, 0)} = ${fmt(b * c, 0)} Menüs.`,
              `Insgesamt also ${fmt(a, 0)} · ${fmt(b, 0)} · ${fmt(c, 0)} = ${fmt(gesamt, 0)}.`,
              `<strong>Anzahl der Menüs = ${fmt(gesamt, 0)}</strong>`,
            ],
            meta: { a, b, c, gesamt },
          };
        }
        const a = rng.int(2, 4);
        const b = rng.int(2, 4);
        const c = rng.int(3, 5);
        const ausfall = rng.int(1, c - 1);
        const vorher = a * b * c;
        const nachher = a * b * (c - ausfall);
        return {
          prompt:
            "Eine Kantine stellt ein Menü aus Vorspeise, Hauptgericht und Dessert zusammen. Wegen einer Lieferverzögerung fällt ein Teil der Desserts weg. Wie viele Menüs gab es vorher, und wie viele gibt es jetzt?",
          given: [
            `Vorspeisen: ${fmt(a, 0)}`,
            `Hauptgerichte: ${fmt(b, 0)}`,
            `Desserts: ${fmt(c, 0)}, davon ${fmt(ausfall, 0)} nicht lieferbar`,
          ],
          fields: [
            numberField("Menüs vorher =", vorher, "", 0, {
              slips: [{ value: a + b + c, hint: "Nicht addieren: Die drei Anzahlen werden multipliziert." }],
            }),
            numberField("Menüs jetzt =", nachher, "", 0, {
              slips: [
                { value: vorher, hint: "Die nicht lieferbaren Desserts fehlen noch in deiner Rechnung." },
                { value: nachher + ausfall, hint: "Die übrigen Desserts werden multipliziert, nicht addiert." },
              ],
            }),
          ],
          steps: [
            `Vorher: ${fmt(a, 0)} · ${fmt(b, 0)} · ${fmt(c, 0)} = ${fmt(vorher, 0)} Menüs.`,
            `Jetzt bleiben ${fmt(c - ausfall, 0)} Desserts: ${fmt(a, 0)} · ${fmt(b, 0)} · ${fmt(c - ausfall, 0)} = ${fmt(nachher, 0)}.`,
            `<strong>Vorher ${fmt(vorher, 0)} Menüs, jetzt ${fmt(nachher, 0)} Menüs.</strong>`,
          ],
          meta: { a, b, c, ausfall, vorher, nachher },
        };
      },
    },
    {
      id: "permutation",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        const n = rng.int(3, 6);
        const alle = factorial(n);
        if (level === 1) {
          return {
            prompt: `Wie viele verschiedene Reihenfolgen gibt es, wenn alle ${fmt(n, 0)} Elemente einer Menge in einer Reihe angeordnet werden?`,
            given: [`n = ${fmt(n, 0)} verschiedene Elemente`, "jedes Element kommt genau einmal vor"],
            formulaHint: "n! = n · (n − 1) · … · 1",
            fields: [
              numberField("Anzahl der Reihenfolgen =", alle, "", 0, {
                slips: [
                  { value: n * n, hint: "Nicht jedes Element kann an jeder Stelle stehen: Nach der ersten Wahl fehlt eine Möglichkeit." },
                  { value: n, hint: "Das ist nur die Anzahl der Elemente. Multipliziere die fallenden Anzahlen." },
                ],
              }),
            ],
            steps: [
              `Erste Stelle: ${fmt(n, 0)} Möglichkeiten, zweite: ${fmt(n - 1, 0)}, dann ${fmt(n - 2, 0)} und so weiter.`,
              `${fmt(n, 0)}! = ${fmt(n, 0)} · ${fmt(n - 1, 0)} · … · 1 = ${fmt(alle, 0)}.`,
              `<strong>Anzahl der Reihenfolgen = ${fmt(alle, 0)}</strong>`,
            ],
            meta: { n, alle },
          };
        }
        const fest = factorial(n - 1);
        return {
          prompt:
            "In ein Regal sollen verschiedene Bücher gestellt werden. Wie viele Reihenfolgen gibt es insgesamt, und wie viele bleiben, wenn das erste Buch schon feststeht?",
          given: [`${fmt(n, 0)} verschiedene Bücher`, "das erste Buch steht fest, die übrigen werden angeordnet"],
          fields: [
            numberField("Reihenfolgen insgesamt =", alle, "", 0, {
              slips: [{ value: n * n, hint: "Nach jeder Wahl fehlt eine Möglichkeit: Multipliziere die fallenden Anzahlen." }],
            }),
            numberField("Reihenfolgen mit festem ersten Buch =", fest, "", 0, {
              slips: [
                { value: alle, hint: "Das erste Buch steht fest, deshalb werden nur die übrigen Bücher angeordnet." },
                { value: (n - 1) * (n - 1), hint: "Auch hier fehlt nach jeder Wahl eine Möglichkeit." },
              ],
            }),
          ],
          steps: [
            `Insgesamt: ${fmt(n, 0)}! = ${fmt(alle, 0)} Reihenfolgen.`,
            `Mit festem ersten Buch werden nur noch ${fmt(n - 1, 0)} Bücher angeordnet: ${fmt(n - 1, 0)}! = ${fmt(fest, 0)}.`,
            `<strong>Insgesamt ${fmt(alle, 0)} Reihenfolgen, mit festem ersten Buch ${fmt(fest, 0)}.</strong>`,
          ],
          meta: { n, alle, fest },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du zählst mehrstufige Entscheidungen mit dem Produkt der Stufen und ordnest alle Elemente mit n! an.",
};

// ─── 8.2 Variation und Kombination ──────────────────────────────────────────

/** Die fünf Namen, aus denen eine Aufgabe die Art der Problemstellung wählen lässt. */
const ART_OPTIONEN = [
  "Permutation",
  "Variation ohne Zurücklegen",
  "Variation mit Zurücklegen",
  "Kombination ohne Zurücklegen",
  "Kombination mit Zurücklegen",
];

/** Die Stelle eines Artnamens in der Auswahlliste. */
function artIndex(art: string): number {
  const at = ART_OPTIONEN.indexOf(art);
  return at >= 0 ? at : 0;
}

interface UrnSzenario {
  n: number;
  k: number;
  zurueck: 0 | 1;
  reihenfolge: 0 | 1;
}

/** Ziehungen für Level 1: immer k < n, damit die Art eindeutig ist. */
const URNEN_SZENARIEN: UrnSzenario[] = [
  { n: 5, k: 2, zurueck: 0, reihenfolge: 0 },
  { n: 6, k: 2, zurueck: 0, reihenfolge: 1 },
  { n: 4, k: 2, zurueck: 0, reihenfolge: 1 },
  { n: 3, k: 3, zurueck: 1, reihenfolge: 0 },
  { n: 4, k: 2, zurueck: 1, reihenfolge: 0 },
  { n: 4, k: 2, zurueck: 1, reihenfolge: 1 },
  { n: 7, k: 3, zurueck: 0, reihenfolge: 0 },
  { n: 8, k: 3, zurueck: 0, reihenfolge: 1 },
  { n: 5, k: 3, zurueck: 1, reihenfolge: 0 },
  { n: 6, k: 3, zurueck: 1, reihenfolge: 1 },
];

interface UrnKontext extends UrnSzenario {
  text: string;
  given: string[];
}

/** Sachkontexte für Level 2. */
const URNEN_KONTEXTE: UrnKontext[] = [
  {
    text: "Aus einer Urne mit 6 Kugeln werden 2 Kugeln gezogen, ohne Zurücklegen. Die Reihenfolge spielt keine Rolle. Wie viele verschiedene Paare gibt es, und um welche Art von Problemstellung handelt es sich?",
    given: ["6 Kugeln, 2 Ziehungen", "ohne Zurücklegen", "Reihenfolge egal"],
    n: 6,
    k: 2,
    zurueck: 0,
    reihenfolge: 1,
  },
  {
    text: "Ein Passwort besteht aus 3 Zeichen. Für jedes Zeichen stehen 5 Zeichen zur Verfügung, Wiederholungen sind erlaubt. Wie viele Passwörter gibt es, und um welche Art von Problemstellung handelt es sich?",
    given: ["3 Zeichen", "5 Zeichen im Vorrat", "Wiederholungen erlaubt, Reihenfolge beachten"],
    n: 5,
    k: 3,
    zurueck: 1,
    reihenfolge: 0,
  },
  {
    text: "Bei einem Wettkampf treten 7 Personen an. Die ersten drei Plätze werden in einer Reihenfolge vergeben. Wie viele verschiedene Podestbesetzungen gibt es, und um welche Art von Problemstellung handelt es sich?",
    given: ["7 Personen", "die ersten 3 Plätze in einer Reihenfolge", "ohne Zurücklegen"],
    n: 7,
    k: 3,
    zurueck: 0,
    reihenfolge: 0,
  },
  {
    text: "Aus 8 Personen wird ein Team aus 3 Personen gewählt. Wie viele verschiedene Teams gibt es, und um welche Art von Problemstellung handelt es sich?",
    given: ["8 Personen", "Team aus 3 Personen", "Reihenfolge egal"],
    n: 8,
    k: 3,
    zurueck: 0,
    reihenfolge: 1,
  },
  {
    text: "In einer Eisdiele werden 2 Kugeln aus 4 Sorten gewählt; dieselbe Sorte darf zweimal vorkommen, und die Reihenfolge der Kugeln ist egal. Wie viele verschiedene Becher gibt es, und um welche Art von Problemstellung handelt es sich?",
    given: ["4 Sorten", "2 Kugeln", "gleiche Sorte erlaubt, Reihenfolge egal"],
    n: 4,
    k: 2,
    zurueck: 1,
    reihenfolge: 1,
  },
];

const variationKombination: Lesson = {
  id: "k2-variation-kombination",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Variation und Kombination",
  subtitle: "Vier Arten von Zählproblemen und ihre Formeln",
  tracks: ["NT"],
  lehrplan: "M11 LB 6 (NT): Kombinatorik – Variation und Kombination",
  whyItMatters:
    "Ob du ein Team wählst, ein Passwort bildest oder die ersten drei Plätze vergibst: Immer entscheiden zwei Fragen über die Formel. Wer sie zuerst stellt, verwechselt keine Auswahl mit einer Reihenfolge.",
  explanationHtml: `
    <p>Fast jedes Zählproblem lässt sich auf ein Urnenmodell zurückführen: Aus n Kugeln werden k Kugeln gezogen. Zwei Fragen entscheiden, welche Formel gilt: <strong>Wird die Kugel zurückgelegt?</strong> Und <strong>spielt die Reihenfolge eine Rolle?</strong></p>
    <ul>
      <li><strong>Permutation</strong> (alle n Kugeln, Reihenfolge beachten): n! = n · (n − 1) · … · 1.</li>
      <li><strong>Variation ohne Zurücklegen</strong> (k aus n, Reihenfolge beachten): n · (n − 1) · … · (n − k + 1) = n! : (n − k)!.</li>
      <li><strong>Variation mit Zurücklegen</strong> (k aus n, Reihenfolge beachten): n · n · … · n.</li>
      <li><strong>Kombination ohne Zurücklegen</strong> (k aus n, Reihenfolge egal): n! : (k! · (n − k)!), geschrieben als „n über k“.</li>
      <li><strong>Kombination mit Zurücklegen</strong> (k aus n, Reihenfolge egal): (n + k − 1)! : (k! · (n − 1)!).</li>
    </ul>
    <p>Warum teilt man bei der Kombination durch k!? Weil dieselben k Kugeln in k! Reihenfolgen stehen können, die alle dieselbe Auswahl bedeuten. Bei der Variation zählt jede Reihenfolge als eigenes Ergebnis.</p>
    <div class="example">Aus 6 Kugeln werden 2 gezogen.<br>Ohne Zurücklegen, Reihenfolge beachten: 6 · 5 = 30.<br>Ohne Zurücklegen, Reihenfolge egal: 30 : 2! = 15.<br>Mit Zurücklegen, Reihenfolge beachten: 6 · 6 = 36.<br>Mit Zurücklegen, Reihenfolge egal: (6 + 2 − 1)! : (2! · 5!) = 21.</div>
    <div class="merke"><strong>Merke:</strong> Erst die zwei Fragen stellen — zurücklegen oder nicht, Reihenfolge oder nicht — dann die Formel wählen. „n über k“ zählt Auswahlen, n! : (n − k)! zählt Reihenfolgen.</div>
  `,
  formulas: [
    {
      name: "Permutation",
      html: "n! = n · (n − 1) · … · 1",
      quantities: "n: Anzahl der Elemente, die alle angeordnet werden",
    },
    {
      name: "Variation ohne Zurücklegen",
      html: "n! : (n − k)!",
      quantities: "n: Kugeln, k: Ziehungen, Reihenfolge beachten",
    },
    {
      name: "Variation mit Zurücklegen",
      html: "n · n · … · n (k-mal)",
      quantities: "n: Kugeln, k: Ziehungen, Reihenfolge beachten",
    },
    {
      name: "Kombination ohne Zurücklegen",
      html: "n! : (k! · (n − k)!)",
      quantities: "n über k: Auswahlen von k aus n Kugeln, Reihenfolge egal",
    },
    {
      name: "Kombination mit Zurücklegen",
      html: "(n + k − 1)! : (k! · (n − 1)!)",
      quantities: "n: Kugeln, k: Ziehungen, Reihenfolge egal",
    },
  ],
  quiz: {
    question:
      "Aus einer Urne mit 6 Kugeln werden 2 Kugeln ohne Zurücklegen gezogen; die Reihenfolge spielt keine Rolle. Welche Formel zählt die möglichen Paare?",
    options: [
      "6 über 2 = 6! : (2! · 4!) = 15 Paare.",
      "6 · 5 = 30 Paare.",
      "6 · 6 = 36 Paare.",
      "6! = 720 Paare.",
    ],
    correctIndex: 0,
    explanation:
      "Ohne Zurücklegen und ohne Reihenfolge ist es eine Kombination: n über k = 6! : (2! · 4!) = 15. Die Zahl 30 zählt dieselben Paare in beiden Reihenfolgen.",
  },
  lab: {
    kind: "variation-combination",
    title: "Labor: die vier Arten im Vergleich",
    intro:
      "Stelle n Kugeln, k Ziehungen, das Zurücklegen und die Reihenfolge ein. Das Labor zeigt alle vier Anzahlen und hebt die Art hervor, die zu deiner Einstellung gehört.",
    params: [
      { type: "range", key: "n", label: "Kugeln in der Urne", unit: "", min: 2, max: 8, step: 1, value: 5, digits: 0 },
      { type: "range", key: "k", label: "Ziehungen", unit: "", min: 1, max: 4, step: 1, value: 2, digits: 0 },
      {
        type: "choice",
        key: "zurueck",
        label: "Zurücklegen?",
        options: [
          { value: 0, label: "ohne Zurücklegen" },
          { value: 1, label: "mit Zurücklegen" },
        ],
        value: 0,
      },
      {
        type: "choice",
        key: "reihenfolge",
        label: "Reihenfolge?",
        options: [
          { value: 0, label: "Reihenfolge beachten" },
          { value: 1, label: "Reihenfolge egal" },
        ],
        value: 0,
      },
    ],
    readouts: [
      { key: "anzahl", label: "Anzahl", emphasis: true, digits: 0, compute: (v) => urnCount(v).count },
      { key: "art", label: "Art der Problemstellung", compute: (v) => urnCount(v).art },
      { key: "formel", label: "Formel", compute: (v) => urnCount(v).formel },
      { key: "hinweis", label: "Hinweis", compute: (v) => urnCount(v).hinweis },
    ],
    goals: [
      {
        id: "kombination-6-2",
        text: "Kombination ohne Zurücklegen: 6 Kugeln, 2 Ziehungen, Reihenfolge egal. Die Anzahl ist 15.",
        check: (v) => {
          const info = urnCount(v);
          return info.n === 6 && info.k === 2 && !info.withReplacement && !info.ordered && info.count === 15;
        },
      },
      {
        id: "variation-mit-3-4",
        text: "Variation mit Zurücklegen: 3 Kugeln, 4 Ziehungen, Reihenfolge beachten. Die Anzahl ist 81.",
        check: (v) => {
          const info = urnCount(v);
          return info.n === 3 && info.k === 4 && info.withReplacement && info.ordered && info.count === 81;
        },
      },
      {
        id: "permutation-4",
        text: "Permutation: 4 Kugeln, 4 Ziehungen ohne Zurücklegen, Reihenfolge beachten. Die Anzahl ist 24.",
        check: (v) => {
          const info = urnCount(v);
          return info.n === 4 && info.k === 4 && !info.withReplacement && info.ordered && info.count === 24;
        },
      },
    ],
  },
  exercises: [
    {
      id: "urne-art",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const s = rng.pick(URNEN_SZENARIEN);
          const info = urnCount({ n: s.n, k: s.k, zurueck: s.zurueck, reihenfolge: s.reihenfolge });
          return {
            prompt:
              "Aus einer Urne mit n Kugeln werden k Kugeln gezogen. Bestimme die Anzahl der Möglichkeiten und die Art der Problemstellung.",
            given: [
              `n = ${fmt(s.n, 0)} Kugeln`,
              `k = ${fmt(s.k, 0)} Ziehungen`,
              s.zurueck === 1 ? "die Kugeln werden zurückgelegt" : "die Kugeln werden nicht zurückgelegt",
              s.reihenfolge === 0 ? "die Reihenfolge spielt eine Rolle" : "die Reihenfolge spielt keine Rolle",
            ],
            formulaHint:
              "Permutation: n!; Variation ohne Zurücklegen: n! : (n − k)!; Variation mit Zurücklegen: n · n · … · n (k-mal); Kombination ohne Zurücklegen: n! : (k! · (n − k)!); Kombination mit Zurücklegen: (n + k − 1)! : (k! · (n − 1)!)",
            fields: [
              numberField("Anzahl =", info.count, "", 0, {
                slips: [
                  {
                    value: s.zurueck === 1 ? power(s.n, s.k) : arrangements(s.n, s.k),
                    hint: "Das ist die Anzahl mit Reihenfolge. Wegen der Reihenfolge-Regel deiner Aufgabe gilt eine andere Formel.",
                  },
                ],
              }),
              choiceField("Art der Problemstellung", ART_OPTIONEN, artIndex(info.art)),
            ],
            steps: [
              `Zwei Fragen entscheiden: ${s.zurueck === 1 ? "mit" : "ohne"} Zurücklegen, ${s.reihenfolge === 0 ? "Reihenfolge beachten" : "Reihenfolge egal"}.`,
              `Das ist ${info.art}: ${info.formel} = ${fmt(info.count, 0)}.`,
              `<strong>${info.art}: ${fmt(info.count, 0)} Möglichkeiten</strong>`,
            ],
            meta: { n: s.n, k: s.k, zurueck: s.zurueck, reihenfolge: s.reihenfolge, count: info.count },
          };
        }
        const kontext = rng.pick(URNEN_KONTEXTE);
        const info = urnCount({
          n: kontext.n,
          k: kontext.k,
          zurueck: kontext.zurueck,
          reihenfolge: kontext.reihenfolge,
        });
        return {
          prompt: kontext.text,
          given: kontext.given,
          fields: [
            numberField("Anzahl =", info.count, "", 0, {
              slips: [
                {
                  value: kontext.zurueck === 1 ? power(kontext.n, kontext.k) : arrangements(kontext.n, kontext.k),
                  hint: "Das ist die Anzahl mit Reihenfolge. Prüfe, ob die Reihenfolge in deiner Aufgabe eine Rolle spielt.",
                },
              ],
            }),
            choiceField("Art der Problemstellung", ART_OPTIONEN, artIndex(info.art)),
          ],
          steps: [
            `Zuerst die zwei Fragen: ${kontext.zurueck === 1 ? "mit" : "ohne"} Zurücklegen, ${kontext.reihenfolge === 0 ? "Reihenfolge beachten" : "Reihenfolge egal"}.`,
            `Also ${info.art}: ${info.formel} = ${fmt(info.count, 0)}.`,
            `<strong>${info.art}: ${fmt(info.count, 0)} Möglichkeiten</strong>`,
          ],
          meta: { n: kontext.n, k: kontext.k, count: info.count },
        };
      },
    },
    {
      id: "binom-anzahl",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        if (level === 1) {
          const n = rng.int(4, 9);
          const k = rng.int(2, Math.min(4, n - 1));
          const wert = binomial(n, k);
          return {
            prompt: "Berechne die Anzahl der Auswahlen von k aus n Elementen, wenn die Reihenfolge keine Rolle spielt.",
            given: [`n = ${fmt(n, 0)}`, `k = ${fmt(k, 0)}`, "ohne Zurücklegen, Reihenfolge egal"],
            formulaHint: "n über k = n! : (k! · (n − k)!)",
            fields: [
              numberField("n über k =", wert, "", 0, {
                slips: [
                  { value: arrangements(n, k), hint: "Das ist die Anzahl mit Reihenfolge. Teile noch durch k!." },
                  { value: n * k, hint: "Nicht multiplizieren: Die Anzahl der Auswahlen ist n über k." },
                ],
              }),
            ],
            steps: [
              `n! = ${fmt(factorial(n), 0)}, k! = ${fmt(factorial(k), 0)} und (n − k)! = ${fmt(factorial(n - k), 0)}.`,
              `${fmt(n, 0)} über ${fmt(k, 0)} = ${fmt(factorial(n), 0)} : (${fmt(factorial(k), 0)} · ${fmt(factorial(n - k), 0)}) = ${fmt(wert, 0)}.`,
              `<strong>${fmt(n, 0)} über ${fmt(k, 0)} = ${fmt(wert, 0)}</strong>`,
            ],
            meta: { n, k, wert },
          };
        }
        const n = rng.int(4, 8);
        const k = rng.int(2, Math.min(3, n - 1));
        const teams = binomial(n, k);
        const aemter = arrangements(n, k);
        return {
          prompt:
            "Aus n Personen sollen k Personen ausgewählt werden. Wie viele Teams gibt es, wenn die Reihenfolge keine Rolle spielt, und wie viele Besetzungen, wenn jedes Teammitglied ein eigenes Amt bekommt?",
          given: [`${fmt(n, 0)} Personen`, `${fmt(k, 0)} werden ausgewählt`, "ohne Zurücklegen"],
          fields: [
            numberField("Teams (Reihenfolge egal) =", teams, "", 0, {
              slips: [{ value: aemter, hint: "Das ist die Anzahl mit Reihenfolge. Teile noch durch k!." }],
            }),
            numberField("Besetzungen (Reihenfolge beachten) =", aemter, "", 0, {
              slips: [
                { value: teams, hint: "Das ist die Anzahl ohne Reihenfolge. Multipliziere noch mit k!." },
                { value: n * k, hint: "Nach jeder Wahl fehlt eine Person: n · (n − 1) · … " },
              ],
            }),
          ],
          steps: [
            `Teams: ${fmt(n, 0)} über ${fmt(k, 0)} = ${fmt(teams, 0)}.`,
            `Besetzungen: ${fmt(n, 0)} · ${fmt(n - 1, 0)} · … = ${fmt(aemter, 0)}, also ${fmt(k, 0)}! mal so viele wie Teams.`,
            `<strong>Teams ${fmt(teams, 0)}, Besetzungen ${fmt(aemter, 0)}</strong>`,
          ],
          meta: { n, k, teams, aemter },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du entscheidest mit zwei Fragen, ob ein Zählproblem eine Variation oder eine Kombination ist, und wählst dann die passende Formel.",
};

// ─── 8.3 Kombinatorik und Wahrscheinlichkeit ────────────────────────────────

interface UrnenZiehung {
  n: number;
  rot: number;
  zuege: number;
  treffer: number;
}

/** Ziehungen ohne Zurücklegen für Level 1, immer mit k ≤ n und t ≤ k. */
const URNEN_ZIEHUNGEN: UrnenZiehung[] = [
  { n: 6, rot: 2, zuege: 2, treffer: 1 },
  { n: 4, rot: 2, zuege: 2, treffer: 2 },
  { n: 5, rot: 3, zuege: 2, treffer: 1 },
  { n: 6, rot: 3, zuege: 2, treffer: 2 },
  { n: 8, rot: 3, zuege: 3, treffer: 2 },
  { n: 7, rot: 2, zuege: 3, treffer: 1 },
  { n: 10, rot: 4, zuege: 3, treffer: 2 },
  { n: 9, rot: 3, zuege: 2, treffer: 0 },
];

interface UrnenKontext extends UrnenZiehung {
  text: string;
  given: string[];
}

/** Sachkontexte für Level 2. */
const ZIEHUNGS_KONTEXTE: UrnenKontext[] = [
  {
    text: "Bei einer Qualitätskontrolle werden aus 10 Bauteilen 3 Stück ohne Zurücklegen entnommen; 4 der 10 Bauteile sind fehlerhaft. Wie groß ist die Wahrscheinlichkeit, dass genau 2 fehlerhafte Bauteile dabei sind?",
    given: ["10 Bauteile, davon 4 fehlerhaft", "3 werden ohne Zurücklegen entnommen", "Reihenfolge egal"],
    n: 10,
    rot: 4,
    zuege: 3,
    treffer: 2,
  },
  {
    text: "In einer Urne liegen 7 Kugeln, davon 2 rote. Es werden 3 Kugeln ohne Zurücklegen gezogen, die Reihenfolge ist egal. Wie groß ist die Wahrscheinlichkeit, dass genau eine rote Kugel dabei ist?",
    given: ["7 Kugeln, davon 2 rote", "3 Ziehungen ohne Zurücklegen", "Reihenfolge egal"],
    n: 7,
    rot: 2,
    zuege: 3,
    treffer: 1,
  },
  {
    text: "Aus 9 Karten werden 2 Karten ohne Zurücklegen gezogen; 3 der 9 Karten sind Trümpfe. Wie groß ist die Wahrscheinlichkeit, dass keine Karte ein Trumpf ist?",
    given: ["9 Karten, davon 3 Trümpfe", "2 Ziehungen ohne Zurücklegen", "Reihenfolge egal"],
    n: 9,
    rot: 3,
    zuege: 2,
    treffer: 0,
  },
  {
    text: "Ein Becher enthält 6 Kugeln, davon 3 rote. Es werden 2 Kugeln ohne Zurücklegen gezogen, die Reihenfolge ist egal. Wie groß ist die Wahrscheinlichkeit, dass beide Kugeln rot sind?",
    given: ["6 Kugeln, davon 3 rote", "2 Ziehungen ohne Zurücklegen", "Reihenfolge egal"],
    n: 6,
    rot: 3,
    zuege: 2,
    treffer: 2,
  },
];

interface PasswortKontext {
  text: string;
  given: string[];
  z: number;
  l: number;
}

const PASSWORT_KONTEXTE: PasswortKontext[] = [
  {
    text: "Ein vierstelliger Code aus den Ziffern 0 bis 9 wird zufällig gewählt; jede Ziffer darf mehrfach vorkommen. Wie viele Codes gibt es, und wie groß ist die Wahrscheinlichkeit, dass alle vier Ziffern verschieden sind?",
    given: ["4 Stellen", "10 Ziffern von 0 bis 9", "Wiederholungen erlaubt"],
    z: 10,
    l: 4,
  },
  {
    text: "Ein Passwort aus 3 Zeichen wird zufällig aus 6 Zeichen gebildet; Wiederholungen sind erlaubt. Wie viele Passwörter gibt es, und wie groß ist die Wahrscheinlichkeit, dass alle drei Zeichen verschieden sind?",
    given: ["3 Zeichen", "6 Zeichen im Vorrat", "Wiederholungen erlaubt"],
    z: 6,
    l: 3,
  },
  {
    text: "Ein Code aus 5 Stellen wird zufällig aus 8 Zeichen gebildet; Wiederholungen sind erlaubt. Wie viele Codes gibt es, und wie groß ist die Wahrscheinlichkeit, dass alle fünf Zeichen verschieden sind?",
    given: ["5 Stellen", "8 Zeichen im Vorrat", "Wiederholungen erlaubt"],
    z: 8,
    l: 5,
  },
];

const kombinatorikWahrscheinlichkeit: Lesson = {
  id: "k3-kombinatorik-wahrscheinlichkeit",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Kombinatorik und Wahrscheinlichkeit",
  subtitle: "Günstige durch mögliche Ergebnisse",
  tracks: ["NT"],
  lehrplan: "M11 LB 6 (NT): Kombinatorik – Wahrscheinlichkeiten mit kombinatorischen Formeln",
  whyItMatters:
    "Ob ein Passwort sicher ist, ein Los gewinnt oder eine Lieferung fehlerhafte Teile enthält: Die Kombinatorik liefert die beiden Zahlen, aus denen die Wahrscheinlichkeit folgt – und damit die Grundlage für Entscheidungen.",
  explanationHtml: `
    <p>Bei einem Laplace-Experiment sind alle Ergebnisse gleich wahrscheinlich. Dann gilt <strong>P(A) = Anzahl der günstigen Ergebnisse : Anzahl der möglichen Ergebnisse</strong>. Die Kombinatorik liefert beide Anzahlen.</p>
    <p>Typisch ist das Ziehen ohne Zurücklegen, bei dem die Reihenfolge keine Rolle spielt: Aus n Kugeln werden k gezogen, r davon sind rot. Gesucht ist die Wahrscheinlichkeit, dass genau t rote Kugeln dabei sind. Die möglichen Auswahlen zählt „n über k“, die günstigen Auswahlen zählt „r über t“ mal „n − r über k − t“: Man wählt t rote aus den r roten Kugeln und die übrigen k − t aus den n − r nicht roten.</p>
    <ul>
      <li>Erst die möglichen Auswahlen zählen, dann die günstigen.</li>
      <li>Das Produkt zweier Binomialkoeffizienten entsteht, weil beide Wahlen unabhängig voneinander getroffen werden.</li>
      <li>Den Bruch kürzen und erst dann in eine Dezimalzahl umrechnen.</li>
      <li>Ist die Zahl der günstigen Auswahlen 0, ist P(A) = 0; ist sie gleich der Zahl der möglichen, ist P(A) = 1.</li>
    </ul>
    <div class="example">Urne mit 6 Kugeln, davon 2 rot. Es werden 2 Kugeln ohne Zurücklegen gezogen, die Reihenfolge ist egal. Gesucht: genau eine rote Kugel.<br>Mögliche Auswahlen: 6 über 2 = 15.<br>Günstige Auswahlen: 2 über 1 · 4 über 1 = 2 · 4 = 8.<br>P(A) = 8 : 15 ≈ 0,533.</div>
    <div class="merke"><strong>Merke:</strong> P(A) = günstige : mögliche Ergebnisse. Bei „genau t rote Kugeln“ zählt man die günstigen Auswahlen als Produkt zweier Binomialkoeffizienten.</div>
  `,
  formulas: [
    {
      name: "Laplace-Wahrscheinlichkeit",
      html: "P(A) = günstige Ergebnisse : mögliche Ergebnisse",
      quantities: "alle Ergebnisse des Experiments sind gleich wahrscheinlich",
    },
    {
      name: "Genau t rote Kugeln",
      html: "P(A) = („r über t“ · „n − r über k − t“) : „n über k“",
      quantities: "n: Kugeln, r: rote Kugeln, k: Ziehungen, t: rote Kugeln in der Ziehung",
    },
    {
      name: "Mögliche Auswahlen",
      html: "n! : (k! · (n − k)!)",
      quantities: "n über k: Auswahlen von k aus n Kugeln, Reihenfolge egal",
    },
  ],
  quiz: {
    question:
      "Aus einer Urne mit 6 Kugeln, davon 2 rote, werden 2 Kugeln ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit für genau eine rote Kugel?",
    options: [
      "8 : 15, also etwa 0,533.",
      "2 : 6, also etwa 0,333.",
      "4 : 15, also etwa 0,267.",
      "8 : 36, also etwa 0,222.",
    ],
    correctIndex: 0,
    explanation:
      "Möglich sind 6 über 2 = 15 Auswahlen. Günstig sind 2 über 1 · 4 über 1 = 8, also P(A) = 8 : 15.",
  },
  lab: {
    kind: "comb-probability",
    title: "Labor: günstige und mögliche Auswahlen",
    intro:
      "Stelle die Urne zusammen: Kugeln, rote Kugeln, Ziehungen und die Zahl der roten Kugeln, die dabei sein sollen. Das Labor zählt die möglichen und die günstigen Auswahlen.",
    params: [
      { type: "range", key: "n", label: "Kugeln in der Urne", unit: "", min: 4, max: 10, step: 1, value: 6, digits: 0 },
      { type: "range", key: "rot", label: "davon rot", unit: "", min: 1, max: 4, step: 1, value: 2, digits: 0 },
      { type: "range", key: "zuege", label: "Ziehungen", unit: "", min: 1, max: 4, step: 1, value: 2, digits: 0 },
      { type: "range", key: "treffer", label: "rote Kugeln in der Ziehung", unit: "", min: 0, max: 4, step: 1, value: 1, digits: 0 },
    ],
    readouts: [
      { key: "guenstige", label: "günstige Auswahlen", digits: 0, compute: (v) => urnProbability(v).guenstige },
      { key: "moegliche", label: "mögliche Auswahlen", digits: 0, compute: (v) => urnProbability(v).moegliche },
      { key: "p", label: "P(A)", emphasis: true, digits: 3, compute: (v) => urnProbability(v).p },
      { key: "bruch", label: "Bruch", compute: (v) => urnProbability(v).bruch },
      { key: "hinweis", label: "Hinweis", compute: (v) => urnProbability(v).hinweis },
    ],
    goals: [
      {
        id: "p-ein-sechstel",
        text: "Stelle ein Experiment zusammen, bei dem P(A) genau 1/6 ist.",
        check: (v) => {
          const info = urnProbability(v);
          return Math.abs(info.p - 1 / 6) < 1e-9;
        },
      },
      {
        id: "p-eins",
        text: "Alle gezogenen Kugeln sind rot: P(A) = 1.",
        check: (v) => {
          const info = urnProbability(v);
          return Math.abs(info.p - 1) < 1e-9;
        },
      },
      {
        id: "p-null",
        text: "Ein Ereignis, das nicht eintreten kann: P(A) = 0.",
        check: (v) => urnProbability(v).p === 0,
      },
    ],
  },
  exercises: [
    {
      id: "laplace-kombi",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        const s = level === 1 ? rng.pick(URNEN_ZIEHUNGEN) : rng.pick(ZIEHUNGS_KONTEXTE);
        const info = urnProbability({ n: s.n, rot: s.rot, zuege: s.zuege, treffer: s.treffer });
        const text =
          level === 1
            ? "Aus einer Urne mit n Kugeln, davon r rote, werden k Kugeln ohne Zurücklegen gezogen; die Reihenfolge ist egal. Berechne die Zahl der günstigen Auswahlen und die Wahrscheinlichkeit, dass genau t rote Kugeln dabei sind."
            : (s as UrnenKontext).text;
        const given =
          level === 1
            ? [
                `n = ${fmt(s.n, 0)} Kugeln`,
                `r = ${fmt(s.rot, 0)} rote Kugeln`,
                `k = ${fmt(s.zuege, 0)} Ziehungen`,
                `t = ${fmt(s.treffer, 0)} rote Kugeln`,
              ]
            : (s as UrnenKontext).given;
        return {
          prompt: text,
          given,
          formulaHint:
            level === 1
              ? "P(A) = (r über t · (n − r) über (k − t)) : (n über k)"
              : undefined,
          fields: [
            numberField("günstige Auswahlen =", info.guenstige, "", 0, {
              slips: [
                { value: info.moegliche, hint: "Das ist die Zahl aller möglichen Auswahlen, nicht der günstigen." },
                { value: binomial(s.rot, s.treffer), hint: "Es fehlt noch der Anteil der nicht roten Kugeln: multipliziere mit (n − r) über (k − t)." },
              ],
            }),
            numberField("P(A) =", info.p, "", 3, {
              slips: [
                { value: s.rot / s.n, hint: "Das ist die Wahrscheinlichkeit für eine rote Kugel bei einer einzigen Ziehung." },
                { value: info.guenstige / (s.n * s.n), hint: "Der Nenner ist die Zahl der möglichen Auswahlen, nicht n · n." },
              ],
            }),
          ],
          steps: [
            `Mögliche Auswahlen: ${fmt(s.n, 0)} über ${fmt(s.zuege, 0)} = ${fmt(info.moegliche, 0)}.`,
            `Günstige Auswahlen: ${fmt(s.rot, 0)} über ${fmt(s.treffer, 0)} · ${fmt(s.n - s.rot, 0)} über ${fmt(s.zuege - s.treffer, 0)} = ${fmt(info.guenstige, 0)}.`,
            `P(A) = ${fmt(info.guenstige, 0)} : ${fmt(info.moegliche, 0)} = ${info.bruch} ≈ ${fmt(info.p, 3)}.`,
            `<strong>günstige Auswahlen = ${fmt(info.guenstige, 0)}, P(A) = ${fmt(info.p, 3)}</strong>`,
          ],
          meta: { n: s.n, rot: s.rot, zuege: s.zuege, treffer: s.treffer, guenstige: info.guenstige, moegliche: info.moegliche },
        };
      },
    },
    {
      id: "passwort",
      make: (rng: Rng, level: 1 | 2): ExerciseTask => {
        const z = level === 1 ? rng.int(4, 10) : 0;
        const l = level === 1 ? rng.int(2, Math.min(4, z)) : 0;
        const kontext = level === 2 ? rng.pick(PASSWORT_KONTEXTE) : null;
        const zeichen = kontext ? kontext.z : z;
        const laenge = kontext ? kontext.l : l;
        const alle = power(zeichen, laenge);
        const verschieden = arrangements(zeichen, laenge);
        const p = alle > 0 ? verschieden / alle : 0;
        return {
          prompt:
            level === 1
              ? "Ein Passwort besteht aus l Zeichen, jedes Zeichen wird zufällig aus z Zeichen gewählt; Wiederholungen sind erlaubt. Wie viele Passwörter gibt es, und wie groß ist die Wahrscheinlichkeit, dass alle Zeichen verschieden sind?"
              : kontext!.text,
          given:
            level === 1
              ? [`l = ${fmt(laenge, 0)} Zeichen`, `z = ${fmt(zeichen, 0)} Zeichen im Vorrat`, "jedes Zeichen wird unabhängig gewählt"]
              : kontext!.given,
          formulaHint:
            level === 1
              ? "Anzahl: z · z · … · z (l-mal); alle Zeichen verschieden: z · (z − 1) · … · (z − l + 1), geteilt durch die Anzahl aller Passwörter"
              : undefined,
          fields: [
            numberField("Anzahl der Passwörter =", alle, "", 0, {
              slips: [
                { value: zeichen * laenge, hint: "Nicht multiplizieren: Jedes Zeichen hat z Möglichkeiten, also z hoch l." },
              ],
            }),
            numberField("P(alle Zeichen verschieden) =", p, "", 3, {
              slips: [
                { value: 1, hint: "Nicht jedes Passwort hat lauter verschiedene Zeichen: Ziehe ohne Zurücklegen und teile durch die Gesamtzahl." },
                { value: verschieden / (zeichen * laenge), hint: "Der Nenner ist die Zahl aller Passwörter, nicht z · l." },
              ],
            }),
          ],
          steps: [
            `Alle Passwörter: ${fmt(zeichen, 0)} · ${fmt(zeichen, 0)} · … = ${fmt(alle, 0)}.`,
            `Mit lauter verschiedenen Zeichen: ${fmt(zeichen, 0)} · ${fmt(zeichen - 1, 0)} · … = ${fmt(verschieden, 0)}.`,
            `P = ${fmt(verschieden, 0)} : ${fmt(alle, 0)} ≈ ${fmt(p, 3)}.`,
            `<strong>${fmt(alle, 0)} Passwörter, P(alle verschieden) = ${fmt(p, 3)}</strong>`,
          ],
          meta: { zeichen, laenge, alle, verschieden },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage:
    "Du zählst günstige und mögliche Auswahlen mit kombinatorischen Formeln und rechnest daraus Wahrscheinlichkeiten aus.",
};

// ─── Die Etappe ─────────────────────────────────────────────────────────────

export const STAGE_KOMBINATORIK: Stage = {
  id: STAGE_ID,
  stageNumber: 8,
  title: "Kombinatorik",
  subtitle: "Zählprinzip, Permutation, Variation, Kombination und Wahrscheinlichkeiten",
  icon: "🔢",
  accent: "#4f46e5",
  badgeTitle: "Kombinatorik-Profi",
  lehrplanLabel: "LB 6 (ABU, G, S, W, GH, IW)",
  lessons: [zaehlprinzip, variationKombination, kombinatorikWahrscheinlichkeit],
};
