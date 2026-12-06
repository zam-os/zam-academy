import { fmt, round } from "../exercises/format";
import { createRng, type Rng } from "../exercises/rng";
import {
  ereignisP,
  eventText,
  laplaceModel,
  omegaText,
  sampleSpace,
  treeModel,
  trifftEreignis,
  vennModel,
  vierfelderModel,
} from "../lab/views-wahrscheinlichkeit";
import type { DifficultyLevel, ExerciseTask, Lesson, Stage } from "../model/types";
import { choiceField, numberField, yesNo } from "./helpers";

const STAGE_ID = "stage-6-wahrscheinlichkeit";
const LEHRPLAN = "M11 LB 4 (NT)";

/**
 * Etappe 6: Grundlagen der Wahrscheinlichkeitsrechnung.
 *
 * Lektionen (id: Laborart):
 *   w1-zufallsexperiment: sample-space
 *   w2-ereignisse: venn-events
 *   w3-haeufigkeiten: frequency-sim
 *   w4-laplace: laplace
 *   w5-baumdiagramm: tree-paths
 *   w6-vierfeldertafel: four-field
 *
 * Jede Lektion nennt ihre Ausbildungsrichtungen in `tracks` und ihren
 * Lernbereich in `lehrplan`.
 */

// ─── 6.1 Zufallsexperiment und Ergebnisraum ─────────────────────────────────

/** Alltagssituationen: Ist es ein Zufallsexperiment? */
interface Zufallslage {
  /** Die Situation. */
  text: string;
  /** True, wenn die drei Merkmale eines Zufallsexperiments erfüllt sind. */
  zufaellig: boolean;
  /** Welches Merkmal fehlt (nur bei "nein"). */
  fehlt: number;
}

/** Die drei Merkmale eines Zufallsexperiments, in der Reihenfolge der Auswahl. */
const MERKMALE = [
  "Der Ausgang ist vorhersehbar.",
  "Die Versuchsbedingungen sind nicht fest.",
  "Der Versuch lässt sich nicht beliebig oft wiederholen.",
];

const ZUFALLSLAGEN: Zufallslage[] = [
  {
    text: "Ein fairer Würfel wird gewürfelt und die Augenzahl notiert.",
    zufaellig: true,
    fehlt: -1,
  },
  {
    text: "Ein Glücksrad mit sechs gleich großen Feldern wird gedreht.",
    zufaellig: true,
    fehlt: -1,
  },
  {
    text: "Aus einer Urne mit fünf roten und fünf blauen Kugeln wird mit geschlossenen Augen eine Kugel gezogen und wieder zurückgelegt.",
    zufaellig: true,
    fehlt: -1,
  },
  {
    text: "Ein Computerwürfel zeigt eine Zahl von 1 bis 6.",
    zufaellig: true,
    fehlt: -1,
  },
  {
    text: "Ein Los wird gezogen, dessen Nummer vorher von der Lehrkraft festgelegt wurde.",
    zufaellig: false,
    fehlt: 0,
  },
  {
    text: "Zwei Personen ziehen gleichzeitig an einem Seil; jede zieht so stark, dass sie gewinnt.",
    zufaellig: false,
    fehlt: 1,
  },
  {
    text: "Ein Gewinnlos wird gezogen und danach vernichtet, sodass nur ein einziger Versuch möglich ist.",
    zufaellig: false,
    fehlt: 2,
  },
];

const zufallsexperiment: Lesson = {
  id: "w1-zufallsexperiment",
  stageId: STAGE_ID,
  stepNumber: 1,
  title: "Zufallsexperimente und Ergebnisräume",
  subtitle: "Wann ist ein Versuch ein Zufallsexperiment, und was steht im Ergebnisraum?",
  tracks: ["NT"],
  lehrplan: `${LEHRPLAN}: Zufallsexperimente, Urnenmodell, Ergebnisraum und Ereignisse als Teilmengen`,
  whyItMatters:
    "Im Losverfahren, in der Qualitätsprüfung und bei jedem Test entscheidet der Zufall mit. Wer den Ergebnisraum eines Experiments aufschreibt, kann später jede Wahrscheinlichkeit daraus ablesen — und erkennt sofort, wenn eine Aufgabe noch gar keine Zufallsexperiment ist.",
  explanationHtml: `
    <p>Ein <strong>Zufallsexperiment</strong> (auch Zufallsversuch) hat drei Merkmale: Der <strong>Ausgang</strong> ist nicht vorhersehbar, die <strong>Versuchsbedingungen</strong> stehen vorher fest, und der Versuch lässt sich unter denselben Bedingungen <strong>beliebig oft wiederholen</strong>. Ein Würfelwurf erfüllt alle drei Merkmale, das Ablesen eines Thermometers nicht: Dort ändert das Messen den Ausgang nicht, der Versuch ist also kein Zufallsexperiment.</p>
    <p>Je nachdem, wie viele Ziehungen nacheinander stattfinden, ist ein Zufallsexperiment <strong>einstufig</strong> (ein Wurf) oder <strong>mehrstufig</strong> (zwei Ziehungen nacheinander). Viele Alltagssituationen lassen sich auf ein <strong>Urnenmodell</strong> zurückführen: In der Urne liegen Kugeln, gezogen wird mit geschlossenen Augen, und jede Kugel ist gleich wahrscheinlich.</p>
    <p>Die Menge aller möglichen Ergebnisse heißt <strong>Ergebnisraum Ω</strong>. Ein einzelnes Ergebnis ist ein Element von Ω, ein <strong>Ereignis A</strong> ist eine <strong>Teilmenge</strong> von Ω: Sie besteht aus genau den Ergebnissen, bei denen das Ereignis eintritt. Die Anzahl der Elemente von Ω heißt <strong>Mächtigkeit |Ω|</strong>. Gibt es nicht genug Kugeln, verschwinden Ergebnisse aus Ω: Aus einer roten und einer blauen Kugel kann beim zweimaligen Ziehen ohne Zurücklegen die Folge (blau; blau) nicht entstehen.</p>
    <div class="example">Eine Urne enthält 3 rote und 2 blaue Kugeln, es wird zweimal ohne Zurücklegen gezogen. Der Ergebnisraum ist Ω = {(rot; blau); (rot; rot); (blau; rot); (blau; blau)}, also |Ω| = 4. Das Ereignis A = {(rot; rot); (rot; blau); (blau; rot)} bedeutet „mindestens eine rote Kugel“ und hat |A| = 3.</div>
    <div class="merke"><strong>Merke:</strong> Zu jedem Zufallsexperiment gehört genau ein Ergebnisraum Ω. Jedes Ereignis A ist eine Teilmenge von Ω, und |A| ≤ |Ω| gilt immer. Wer zuerst Ω aufschreibt, kann danach jede Ereignismenge daraus ablesen.</div>
  `,
  formulas: [
    {
      name: "Ergebnisraum",
      html: "Ω = { ω<sub>1</sub>; ω<sub>2</sub>; … }",
      quantities: "ω: ein mögliches Ergebnis; alle Ergebnisse stehen in Ω",
    },
    {
      name: "Mächtigkeit",
      html: "|Ω| = Anzahl der Ergebnisse in Ω",
      quantities: "bei zwei Würfen mit n Seiten: n · n",
    },
    {
      name: "Ereignis",
      html: "A ⊆ Ω,  A = { ω ∈ Ω : … }",
      quantities: "|A|: Anzahl der Ergebnisse, bei denen A eintritt",
    },
  ],
  quiz: {
    question: "Woran erkennst du ein Zufallsexperiment?",
    options: [
      "Der Ausgang ist nicht vorhersehbar, die Versuchsbedingungen stehen aber fest.",
      "Je öfter der Versuch wiederholt wird, desto eher lässt sich der Ausgang vorhersagen.",
      "Der Ausgang hängt nur vom Zufall ab, die Versuchsbedingungen sind dabei beliebig.",
    ],
    correctIndex: 0,
    explanation:
      "Alle drei Merkmale müssen zugleich gelten: Der Ausgang ist nicht vorhersehbar, die Versuchsbedingungen sind fest, und der Versuch ist beliebig oft wiederholbar. Fällt eines davon weg, ist es kein Zufallsexperiment.",
  },
  lab: {
    kind: "sample-space",
    title: "Labor: Der Ergebnisraum einer Urne",
    intro:
      "Lege fest, wie viele Kugeln rot und blau sind und wie oft gezogen wird. Das Labor listet alle möglichen Farbfolgen auf und markiert das Ereignis A: mindestens eine rote Kugel.",
    params: [
      { type: "range", key: "rot", label: "Rote Kugeln in der Urne", unit: "", min: 1, max: 6, step: 1, value: 3, digits: 0 },
      { type: "range", key: "blau", label: "Blaue Kugeln in der Urne", unit: "", min: 1, max: 6, step: 1, value: 2, digits: 0 },
      {
        type: "choice",
        key: "stufen",
        label: "Ziehungen",
        options: [
          { value: 1, label: "eine Ziehung" },
          { value: 2, label: "zwei Ziehungen" },
          { value: 3, label: "drei Ziehungen" },
        ],
        value: 1,
      },
    ],
    readouts: [
      { key: "omega", label: "Ergebnisraum Ω", compute: (v) => omegaText(sampleSpace(v).folgen) },
      { key: "anzahl", label: "Mächtigkeit |Ω|", digits: 0, compute: (v) => sampleSpace(v).folgen.length },
      {
        key: "a",
        label: "Mächtigkeit |A|: mindestens eine rote Kugel",
        digits: 0,
        compute: (v) => sampleSpace(v).inA.length,
      },
      { key: "ereignis", label: "Ereignis A als Teilmenge", compute: (v) => eventText(sampleSpace(v).inA) },
    ],
    goals: [
      {
        id: "omega-4",
        text: "Der Ergebnisraum eines zweistufigen Experiments soll genau 4 Ergebnisse haben.",
        check: (v) => {
          const raum = sampleSpace(v);
          return raum.stufen === 2 && raum.folgen.length === 4;
        },
      },
      {
        id: "omega-8",
        text: "Der Ergebnisraum eines dreistufigen Experiments soll genau 8 Ergebnisse haben.",
        check: (v) => {
          const raum = sampleSpace(v);
          return raum.stufen === 3 && raum.folgen.length === 8;
        },
      },
      {
        id: "sicher",
        text: "Jedes Ergebnis soll eine rote Kugel enthalten: A umfasst den ganzen Ergebnisraum.",
        check: (v) => {
          const raum = sampleSpace(v);
          return raum.folgen.length > 0 && raum.inA.length === raum.folgen.length;
        },
      },
    ],
  },
  exercises: [
    {
      id: "omega-wuerfel",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        const seiten = rng.pick([4, 6, 8, 10]);
        if (level === 1) {
          const zweimal = rng.next() < 0.6;
          const antwort = zweimal ? seiten * seiten : seiten;
          return {
            prompt: `Ein Spielwürfel mit ${seiten} Seiten wird ${zweimal ? "zweimal hintereinander" : "einmal"} gewürfelt. Wie viele Ergebnisse hat der Ergebnisraum Ω?`,
            given: [
              `Der Würfel hat ${seiten} Seiten, die alle gleich wahrscheinlich sind.`,
              zweimal
                ? "Es wird zweimal gewürfelt, und die Reihenfolge der Würfe zählt."
                : "Es wird einmal gewürfelt.",
            ],
            formulaHint:
              "Ω enthält alle möglichen Ergebnisse. Bei einem Wurf mit n Seiten hat Ω n Elemente, bei zwei Würfen n · n Elemente.",
            fields: [numberField("|Ω| =", antwort, "", 0)],
            steps: [
              "Tipp: Überlege, wie viele Möglichkeiten jede Stufe hat, und Multipliziere sie.",
              `Jede Stufe hat ${seiten} Möglichkeiten.`,
              zweimal
                ? `Zwei Stufen ergeben ${seiten} · ${seiten} = ${antwort} Ergebnisse, denn die Reihenfolge zählt.`
                : `Eine Stufe ergibt ${seiten} Ergebnisse.`,
              `<strong>|Ω| = ${antwort}</strong>`,
            ],
            meta: { seiten, antwort },
          };
        }
        const summe = rng.int(2, 2 * seiten);
        const treffer = summe <= seiten + 1 ? summe - 1 : 2 * seiten + 1 - summe;
        return {
          prompt: `Ein Spielwürfel mit ${seiten} Seiten wird zweimal gewürfelt. Das Ereignis A ist „die Summe der beiden Augenzahlen ist ${summe}“. Wie viele Ergebnisse gehören zu A, und wie viele hat der ganze Ergebnisraum?`,
          given: [
            `Der Würfel hat ${seiten} Seiten, die alle gleich wahrscheinlich sind.`,
            `Gezogen wird zweimal; jedes Paar (erster Wurf; zweiter Wurf) ist ein Ergebnis.`,
            `A = { (i; j) : i + j = ${summe} }, wobei i und j zwischen 1 und ${seiten} liegen.`,
          ],
          fields: [
            numberField("|A| =", treffer, "", 0, {
              slips:
                summe <= seiten + 1
                  ? [{ value: summe, hint: "Das ist die Summe selbst, nicht die Anzahl der Paare. Überlege, wie viele Werte für den ersten Wurf möglich sind." }]
                  : [{ value: 2 * seiten + 1 - summe + 1, hint: "Der Rand zählt doppelt: Für die Summe gibt es zwei Seiten, die Paare zählen aber nur einmal." }],
            }),
            numberField("|Ω| =", seiten * seiten, "", 0),
          ],
          steps: [
            "Tipp: Schreibe die Paare (1; 1), (1; 2), (2; 1) … auf und streiche alle, deren Summe nicht passt.",
            `Für die Summe ${summe} gibt es ${treffer} passende Paare.`,
            `Der Ergebnisraum enthält ${seiten} · ${seiten} = ${seiten * seiten} Ergebnisse.`,
            `<strong>|A| = ${treffer}, |Ω| = ${seiten * seiten}</strong>`,
          ],
          meta: { seiten, summe, treffer },
        };
      },
    },
    {
      id: "zufallsexperiment",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        const lage = level === 1 ? rng.pick(ZUFALLSLAGEN) : rng.pick(ZUFALLSLAGEN.filter((l) => !l.zufaellig));
        if (level === 1) {
          return {
            prompt: `Lage: ${lage.text} Ist das ein Zufallsexperiment? Begründe deine Antwort mit den drei Merkmalen.`,
            given: [
              "Ein Zufallsexperiment hat drei Merkmale: Der Ausgang ist nicht vorhersehbar, die Versuchsbedingungen stehen fest, und der Versuch lässt sich beliebig oft wiederholen.",
            ],
            formulaHint:
              "Prüfe alle drei Merkmale: nicht vorhersehbarer Ausgang, feste Versuchsbedingungen, beliebig oft wiederholbar. Fehlt eines, ist es kein Zufallsexperiment.",
            fields: [yesNo("Zufallsexperiment?", lage.zufaellig)],
            steps: [
              "Tipp: Prüfe alle drei Merkmale einzeln.",
              lage.zufaellig
                ? "Der Ausgang ist offen, die Bedingungen stehen fest, und der Versuch lässt sich wiederholen."
                : MERKMALE[lage.fehlt] + " Damit fehlt ein Merkmal.",
              `<strong>${lage.zufaellig ? "Ja, das ist ein Zufallsexperiment." : "Nein, das ist kein Zufallsexperiment."}</strong>`,
            ],
            meta: {},
          };
        }
        return {
          prompt: `Lage: ${lage.text} Ist das ein Zufallsexperiment, und welches Merkmal fehlt?`,
          given: [
            "Ein Zufallsexperiment hat drei Merkmale: Der Ausgang ist nicht vorhersehbar, die Versuchsbedingungen stehen fest, und der Versuch lässt sich beliebig oft wiederholen.",
          ],
          fields: [
            yesNo("Zufallsexperiment?", lage.zufaellig),
            choiceField("Welches Merkmal fehlt?", MERKMALE, lage.fehlt),
          ],
          steps: [
            "Tipp: Prüfe zuerst, ob der Ausgang vorhersehbar ist, dann die Versuchsbedingungen und zuletzt die Wiederholbarkeit.",
            `In dieser Lage gilt: ${MERKMALE[lage.fehlt]}`,
            `<strong>Nein, das ist kein Zufallsexperiment.</strong>`,
          ],
          meta: {},
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du kennst jetzt Ergebnisraum und Ereignismenge – die Basis für alle Wahrscheinlichkeiten.",
};

// ─── 6.2 Ereignisse, Gegenereignisse und Verknüpfungen ───────────────────────

/** Zwei Ereignisse mit gegebenen Wahrscheinlichkeiten, die zusammenpassen. */
const VERKNETZUNGEN: Array<[number, number, number]> = [
  [0.3, 0.5, 0.1],
  [0.4, 0.6, 0.2],
  [0.5, 0.4, 0.15],
  [0.6, 0.3, 0.2],
  [0.25, 0.5, 0.1],
  [0.7, 0.4, 0.2],
  [0.35, 0.65, 0.25],
  [0.5, 0.5, 0.3],
  [0.2, 0.4, 0.05],
  [0.45, 0.45, 0.1],
];

/** Gruppen, in denen die Zahlen für A, B und den Schnitt zusammenpassen. */
const GRUPPEN: Array<{ personen: number; a: number; b: number; s: number }> = [
  { personen: 40, a: 24, b: 20, s: 12 },
  { personen: 50, a: 20, b: 30, s: 10 },
  { personen: 60, a: 36, b: 18, s: 12 },
  { personen: 80, a: 32, b: 56, s: 16 },
  { personen: 100, a: 60, b: 30, s: 10 },
  { personen: 120, a: 48, b: 72, s: 12 },
  { personen: 50, a: 25, b: 25, s: 5 },
  { personen: 100, a: 70, b: 50, s: 20 },
  { personen: 40, a: 16, b: 24, s: 4 },
  { personen: 60, a: 45, b: 30, s: 15 },
];

const ereignisse: Lesson = {
  id: "w2-ereignisse",
  stageId: STAGE_ID,
  stepNumber: 2,
  title: "Ereignisse und ihre Verknüpfungen",
  subtitle: "Schnitt, Vereinigung und Gegenereignis im Venn-Diagramm",
  tracks: ["NT"],
  lehrplan: `${LEHRPLAN}: Ereignisse, Gegenereignisse, Mengenoperationen und die Rechenregeln der Wahrscheinlichkeiten`,
  whyItMatters:
    "Fast jede Frage der Wahrscheinlichkeitsrechnung lässt sich als Frage nach einer Vereinigung oder einem Schnitt formulieren: Wer beide überschneidenden Flächen einmal zu viel abzieht, bekommt ein Ergebnis über 1. Mit den Rechenregeln der Lektion passiert das nicht.",
  explanationHtml: `
    <p>Ein <strong>Ereignis A</strong> ist eine Teilmenge des Ergebnisraums Ω. Was <strong>nicht</strong> eintritt, bildet das <strong>Gegenereignis Ā</strong> (gesprochen „A quer“): Es enthält alle Ergebnisse, die nicht zu A gehören. Damit gilt <strong>P(Ā) = 1 − P(A)</strong>.</p>
    <p>Zwei Ereignisse kannst du <strong>verknüpfen</strong>: Der <strong>Schnitt A ∩ B</strong> besteht aus den Ergebnissen, bei denen A und B beide eintreten, die <strong>Vereinigung A ∪ B</strong> aus denen, bei denen mindestens eines der beiden Ereignisse eintritt. Im Venn-Diagramm ist der Schnitt die Überschneidungsfläche, die Vereinigung die gemeinsame Fläche beider Kreise.</p>
    <p>Für die Wahrscheinlichkeiten gilt die <strong>Additivität</strong>: <strong>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</strong>. Das P(A ∩ B) wird abgezogen, weil die Überschneidungsfläche sonst zweimal gezählt würde. Sind A und B <strong>disjunkt</strong>, haben sie also kein gemeinsames Ergebnis, entfällt die Korrektur: P(A ∪ B) = P(A) + P(B).</p>
    <p>Daneben gibt es besondere Ereignisse: Das <strong>sichere Ereignis</strong> ist Ω selbst mit P(Ω) = 1, das <strong>unmögliche Ereignis</strong> ist die leere Menge mit P(∅) = 0. Ein <strong>elementares Ereignis</strong> besteht aus genau einem Ergebnis, seine Wahrscheinlichkeit ist also 1 : |Ω|.</p>
    <div class="example">In einer Klasse mit 30 Schülerinnen und Schülern sind 18 Mädchen (A) und 12 Mitglieder des Schülerausschusses (B); 9 Mädchen sind im Ausschuss. Dann gilt P(A) = 18 : 30 = 0,6, P(B) = 12 : 30 = 0,4 und P(A ∩ B) = 9 : 30 = 0,3. Die Vereinigung umfasst 18 + 12 − 9 = 21 Schülerinnen und Schüler, also P(A ∪ B) = 21 : 30 = 0,7. Der Rest (9) liegt weder in A noch in B, also im Feld Ā ∩ B̄. Das Gegenereignis Ā hat 30 − 18 = 12 Elemente, also P(Ā) = 12 : 30 = 0,4.</div>
    <div class="merke"><strong>Merke:</strong> P(A ∪ B) = P(A) + P(B) − P(A ∩ B) und P(Ā) = 1 − P(A). Je größer die Überschneidung von A und B, desto kleiner ist ihre Vereinigung. Disjunkte Ereignisse überschneiden sich gar nicht, dann darf nichts abgezogen werden.</div>
  `,
  formulas: [
    { name: "Gegenereignis", html: "P(Ā) = 1 − P(A)", quantities: "Ā enthält alle Ergebnisse, die nicht zu A gehören" },
    {
      name: "Vereinigung",
      html: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
      quantities: "der Schnitt wird abgezogen, weil er sonst doppelt zählt",
    },
    {
      name: "Disjunkte Ereignisse",
      html: "A ∩ B = ∅ ⇒ P(A ∪ B) = P(A) + P(B)",
      quantities: "kein gemeinsames Ergebnis, also keine Korrektur",
    },
    { name: "Additivität", html: "P(Ω) = 1,  P(∅) = 0", quantities: "sicheres und unmögliches Ereignis" },
  ],
  quiz: {
    question: "Wie berechnest du P(A ∪ B), wenn sich A und B überschneiden?",
    options: [
      "P(A) + P(B) − P(A ∩ B)",
      "P(A) + P(B)",
      "P(A) · P(B)",
      "P(A) + P(B) + P(A ∩ B)",
    ],
    correctIndex: 0,
    explanation:
      "Die Überschneidungsfläche gehört zu beiden Ereignissen und würde bei der Addition doppelt gezählt. Deshalb zieht man P(A ∩ B) einmal ab. Ohne Überschneidung (disjunkt) darf man nichts abziehen.",
  },
  lab: {
    kind: "venn-events",
    title: "Labor: Zwei Ereignisse im Ergebnisfeld",
    intro:
      "Verschiebe die Kreise über das Ergebnisfeld mit 100 gleich wahrscheinlichen Feldern. Die abgelesenen Wahrscheinlichkeiten zeigen, wie Schnitt und Vereinigung vom Bild abhängen.",
    params: [
      { type: "range", key: "rA", label: "Radius des Kreises A", unit: "", min: 20, max: 145, step: 5, value: 60, digits: 0 },
      { type: "range", key: "rB", label: "Radius des Kreises B", unit: "", min: 20, max: 145, step: 5, value: 60, digits: 0 },
      { type: "range", key: "abstand", label: "Abstand der Kreise", unit: "", min: 0, max: 200, step: 5, value: 60, digits: 0 },
    ],
    readouts: [
      { key: "pa", label: "P(A)", digits: 2, compute: (v) => vennModel(v).pA },
      { key: "pb", label: "P(B)", digits: 2, compute: (v) => vennModel(v).pB },
      { key: "pab", label: "P(A ∩ B)", digits: 2, compute: (v) => vennModel(v).pAB },
      { key: "punion", label: "P(A ∪ B)", emphasis: true, digits: 2, compute: (v) => vennModel(v).pVereinigung },
      { key: "relation", label: "Verhältnis von A und B", compute: (v) => vennModel(v).relation },
    ],
    goals: [
      {
        id: "disjunkt",
        text: "A und B sollen disjunkt sein: kein Feld darf zu beiden Ereignissen gehören.",
        check: (v) => vennModel(v).anzahlAB === 0,
      },
      {
        id: "vereinigung-80",
        text: "Die Vereinigung von A und B soll genau 80 der 100 Felder enthalten.",
        check: (v) => vennModel(v).anzahlVereinigung === 80,
      },
      {
        id: "gegenereignis-80",
        text: "Das Gegenereignis Ā soll 80 der 100 Felder enthalten, also P(Ā) = 0,8.",
        check: (v) => vennModel(v).anzahlA === 20,
      },
    ],
  },
  exercises: [
    {
      id: "vereinigung",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const [pA, pB, pAB] = rng.pick(VERKNETZUNGEN);
          const antwort = round(pA + pB - pAB, 3);
          return {
            prompt:
              "Für zwei Ereignisse A und B sind die Wahrscheinlichkeiten gegeben. Berechne die Wahrscheinlichkeit der Vereinigung A ∪ B.",
            given: [
              `P(A) = ${fmt(pA)}`,
              `P(B) = ${fmt(pB)}`,
              `P(A ∩ B) = ${fmt(pAB)}`,
            ],
            formulaHint:
              "P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Den Schnitt abziehen, weil die Überschneidung sonst doppelt gezählt wird.",
            fields: [
              numberField("P(A ∪ B) =", antwort, "", 3, {
                slips: [
                  { value: round(pA + pB, 3), hint: "Du hast den Schnitt nicht abgezogen. Die Überschneidung würde doppelt zählen." },
                  { value: round(pAB, 3), hint: "Das ist nur die Überschneidung. Die Vereinigung umfasst auch die Ergebnisse, die nur zu A oder nur zu B gehören." },
                ],
              }),
            ],
            steps: [
              "Tipp: Addiere P(A) und P(B) und ziehe danach P(A ∩ B) ab.",
              `${fmt(pA)} + ${fmt(pB)} − ${fmt(pAB)} = ${fmt(antwort)}`,
              `<strong>P(A ∪ B) = ${fmt(antwort)}</strong>`,
            ],
            meta: { pA, pB, pAB },
          };
        }
        const gruppe = rng.pick(GRUPPEN);
        const personen = gruppe.personen;
        const a = gruppe.a;
        const b = gruppe.b;
        const s = gruppe.s;
        const antwort = round((a + b - s) / personen, 3);
        return {
          prompt:
            "In einer Gruppe wird gezählt, wer zur Fußballmannschaft (Ereignis A) gehört und wer einen Musikkurs (Ereignis B) besucht. Wie groß ist die Wahrscheinlichkeit, dass jemand mindestens in einer der beiden Gruppen ist? Gib auch die Anzahl der Personen an.",
          given: [
            `Die Gruppe hat ${personen} Personen.`,
            `${a} gehören zur Fußballmannschaft (A), ${b} besuchen einen Musikkurs (B).`,
            `${s} Personen gehören zu beiden Gruppen.`,
          ],
          fields: [
            numberField("Anzahl in A ∪ B =", a + b - s, "", 0),
            numberField("P(A ∪ B) =", antwort, "", 3),
          ],
          steps: [
            "Tipp: Zähle erst alle Personen aus beiden Gruppen und ziehe dann die doppelt gezählten ab.",
            `${a} + ${b} − ${s} = ${a + b - s} Personen sind in mindestens einer Gruppe.`,
            `Der Anteil ist ${a + b - s} : ${personen} = ${fmt(antwort)}.`,
            `<strong>${a + b - s} Personen, also P(A ∪ B) = ${fmt(antwort)}</strong>`,
          ],
          meta: { personen, a, b, s },
        };
      },
    },
    {
      id: "gegenereignis",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const pA = rng.pick([0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85]);
          return {
            prompt:
              "Zu einem Ereignis A ist die Wahrscheinlichkeit gegeben. Berechne die Wahrscheinlichkeit des Gegenereignisses Ā.",
            given: [`P(A) = ${fmt(pA)}`],
            formulaHint: "P(Ā) = 1 − P(A). Die beiden Wahrscheinlichkeiten ergänzen sich zu 1.",
            fields: [
              numberField("P(Ā) =", round(1 - pA, 3), "", 3, {
                slips: [
                  { value: round(1 + pA, 3), hint: "Das Gegenereignis ist nicht wahrscheinlicher als A. Rechne 1 − P(A)." },
                  { value: round(pA, 3), hint: "Du hast P(A) selbst abgeschrieben. Das Gegenereignis ist alles, was nicht zu A gehört." },
                ],
              }),
            ],
            steps: [
              "Tipp: A und Ā ergänzen sich zu 1.",
              `1 − ${fmt(pA)} = ${fmt(round(1 - pA, 3))}`,
              `<strong>P(Ā) = ${fmt(round(1 - pA, 3))}</strong>`,
            ],
            meta: { pA },
          };
        }
        const [menge, anteil] = rng.pick([
          [200, 0.25],
          [400, 0.1],
          [300, 0.15],
          [500, 0.08],
          [240, 0.05],
          [120, 0.3],
        ]);
        const mengeA = Math.round(menge * anteil);
        const pA = round(mengeA / menge, 3);
        const pNichtA = round(1 - pA, 3);
        return {
          prompt:
            "In einer Werkhalle werden Bauteile geprüft. Ein Teil ist fehlerhaft (Ereignis A). Zufällig wird ein Teil entnommen und geprüft. Wie viele fehlerhafte Teile sind es insgesamt, und wie groß ist die Wahrscheinlichkeit, dass das entnommene Teil fehlerfrei ist?",
          given: [
            `In der Halle liegen ${menge} geprüfte Bauteile.`,
            `Der Anteil der fehlerhaften Bauteile beträgt ${fmt(anteil * 100, 0)} %.`,
          ],
          fields: [
            numberField("Fehlerhafte Teile =", mengeA, "", 0),
            numberField("P(Ā) =", pNichtA, "", probDigits(pNichtA)),
          ],
          steps: [
            "Tipp: Der Anteil der fehlerhaften Teile ist eine relative Häufigkeit. Multipliziere sie mit der Anzahl der Bauteile.",
            `${fmt(anteil * 100, 0)} % von ${menge} Bauteilen sind ${mengeA} fehlerhafte Teile.`,
            `P(A) = ${mengeA} : ${menge} = ${fmt(pA)}, also P(Ā) = 1 − ${fmt(pA)} = ${fmt(pNichtA)}.`,
            `<strong>${mengeA} fehlerhafte Teile, P(Ā) = ${fmt(pNichtA)}</strong>`,
          ],
          meta: { menge, anteil, mengeA },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Schnitt, Vereinigung und Gegenereignis sitzen – damit sind die Mengenregeln sicher.",
};

// ─── 6.3 Häufigkeiten und das Gesetz der großen Zahlen ──────────────────────

/** Versuchsreihen: wenige Versuche mit starker Abweichung und viele mit geringer. */
const REIHEN: Array<[number, number, number, number]> = [
  [20, 0.3, 2000, 0.18],
  [30, 0.4, 1500, 0.22],
  [50, 0.5, 3000, 0.47],
  [25, 0.2, 1000, 0.18],
  [40, 0.35, 2500, 0.31],
  [15, 0.6, 1200, 0.52],
];

/** Stichproben, in denen die Zahl der Fehler vom Soll abweicht. */
const STICHPROBEN: Array<{ gesamt: number; quote: number; stichprobe: number; gefunden: number }> = [
  { gesamt: 400, quote: 0.04, stichprobe: 50, gefunden: 3 },
  { gesamt: 200, quote: 0.1, stichprobe: 50, gefunden: 3 },
  { gesamt: 500, quote: 0.08, stichprobe: 50, gefunden: 2 },
  { gesamt: 300, quote: 0.12, stichprobe: 50, gefunden: 8 },
  { gesamt: 240, quote: 0.05, stichprobe: 40, gefunden: 1 },
  { gesamt: 600, quote: 0.15, stichprobe: 100, gefunden: 11 },
];

const haeufigkeiten: Lesson = {
  id: "w3-haeufigkeiten",
  stageId: STAGE_ID,
  stepNumber: 3,
  title: "Häufigkeiten und das Gesetz der großen Zahlen",
  subtitle: "Wie viele Treffer gab es, und wie wird daraus ein Schätzwert?",
  tracks: ["NT"],
  lehrplan: `${LEHRPLAN}: Absolute und relative Häufigkeit, empirisches Gesetz der großen Zahlen, Schätzwert für Wahrscheinlichkeiten`,
  whyItMatters:
    "Wenn eine Qualitätsprüfung 500 Teile meldet, kennt niemand die Wahrscheinlichkeit eines Fehlers aus dem Kopf. Erst die relative Häufigkeit liefert einen brauchbaren Schätzwert – und nur, wenn man sie richtig liest.",
  explanationHtml: `
    <p>Führst du ein Zufallsexperiment <strong>n-mal</strong> durch und tritt das Ereignis A <strong>a<sub>n</sub>-mal</strong> ein, so ist a<sub>n</sub> die <strong>absolute Häufigkeit</strong>. Die <strong>relative Häufigkeit</strong> ist der Anteil: <strong>h<sub>n</sub> = a<sub>n</sub> : n</strong>. Sie ist eine Dezimalzahl zwischen 0 und 1.</p>
    <p>Für die relativen Häufigkeiten gelten zwei Eigenschaften: Sie liegen immer <strong>zwischen 0 und 1</strong>, und die relativen Häufigkeiten aller möglichen Ergebnisse eines Experiments ergeben <strong>zusammen 1</strong>. Weil die relative Häufigkeit ein Anteil ist, kann sie genauso gelesen werden wie eine Wahrscheinlichkeit.</p>
    <p>Das <strong>empirische Gesetz der großen Zahlen</strong> sagt: Führt man das Experiment sehr oft durch, dann nähert sich die relative Häufigkeit der Wahrscheinlichkeit des Ereignisses an. Mit 20 Versuchen kann die relative Häufigkeit zufällig weit von der Wahrscheinlichkeit abweichen, mit 2000 Versuchen liegt sie dicht daneben. Deshalb ist die relative Häufigkeit ein <strong>Schätzwert</strong> für die Wahrscheinlichkeit, und die Genauigkeit wächst mit der Anzahl der Versuche.</p>
    <p>Im Unterricht führt ihr das Experiment selbst durch und zählt im Tabellenkalkulationsprogramm die Spalten aus; das Labor hier simuliert denselben Vorgang und zeigt, wie sich die relative Häufigkeit der Wahrscheinlichkeit nähert.</p>
    <div class="example">Ein Würfel wird 200-mal gewürfelt, die Sechs erscheint 47-mal. Die absolute Häufigkeit ist a<sub>200</sub> = 47, die relative Häufigkeit h<sub>200</sub> = 47 : 200 = 0,235. Die Wahrscheinlichkeit einer Sechs liegt bei 1 : 6 = 0,167. Der Schätzwert 0,235 liegt daneben: Bei 200 Versuchen ist eine Abweichung dieser Größe normal. Bei 2000 Versuchen mit 334 Sechsen wäre h = 0,167 und läge fast genau auf der Wahrscheinlichkeit.</div>
    <div class="merke"><strong>Merke:</strong> 0 ≤ h<sub>n</sub> ≤ 1 und die relativen Häufigkeiten aller Ergebnisse ergeben zusammen 1. Je mehr Versuche, desto näher liegt h<sub>n</sub> an der Wahrscheinlichkeit: Das ist das empirische Gesetz der großen Zahlen. Der Schätzwert h<sub>n</sub> ersetzt die Wahrscheinlichkeit, er ist aber nicht gleich ihr.</div>
  `,
  formulas: [
    { name: "Absolute Häufigkeit", html: "a<sub>n</sub> = Anzahl der Treffer in n Versuchen", quantities: "n: Anzahl der Versuche" },
    { name: "Relative Häufigkeit", html: "h<sub>n</sub> = a<sub>n</sub> : n", quantities: "Anteil der Treffer an allen Versuchen" },
    {
      name: "Eigenschaften",
      html: "0 ≤ h<sub>n</sub> ≤ 1,  h<sub>n</sub>(A) + h<sub>n</sub>(B) + … = 1",
      quantities: "die relativen Häufigkeiten aller Ergebnisse ergeben zusammen 1",
    },
    {
      name: "Empirisches Gesetz der großen Zahlen",
      html: "n → ∞ ⇒ h<sub>n</sub> → P(A)",
      quantities: "der Schätzwert nähert sich der Wahrscheinlichkeit",
    },
  ],
  quiz: {
    question: "Was passiert mit der relativen Häufigkeit, wenn du ein Experiment sehr oft wiederholst?",
    options: [
      "Sie nähert sich der Wahrscheinlichkeit des Ereignisses an.",
      "Sie bleibt genau so groß wie bei wenigen Versuchen.",
      "Sie wird kleiner, weil die Versuche leichter werden.",
    ],
    correctIndex: 0,
    explanation:
      "Das ist das empirische Gesetz der großen Zahlen: Die relative Häufigkeit schwankt bei wenigen Versuchen stark, bei sehr vielen Versuchen liegt sie dicht an der Wahrscheinlichkeit.",
  },
  lab: {
    kind: "frequency-sim",
    title: "Labor: Häufigkeiten sammeln",
    intro:
      "Starte die Simulation. Jeder Durchlauf wirft so oft, wie du einstellst. Beobachte, wie die relative Häufigkeit der Treffer mit der Anzahl der Würfe näher an die theoretische Wahrscheinlichkeit heranwandert.",
    params: [
      { type: "range", key: "wuerfe", label: "Würfe je Durchlauf", unit: "", min: 10, max: 100, step: 10, value: 50, digits: 0 },
      {
        type: "choice",
        key: "ereignis",
        label: "Gezähltes Ereignis",
        options: [
          { value: 1, label: "Sechs gewürfelt" },
          { value: 2, label: "ungerade Zahl" },
          { value: 3, label: "Zahl größer als 4" },
        ],
        value: 2,
      },
      { type: "state", key: "laeufe", value: 0, resetOnChange: true },
      { type: "state", key: "treffer", value: 0, resetOnChange: true },
      { type: "state", key: "wuerfe_gesamt", value: 0, resetOnChange: true },
      { type: "state", key: "seed", value: 20260101, resetOnChange: true },
    ],
    readouts: [
      { key: "wuerfe", label: "Würfe insgesamt", digits: 0, compute: (v) => v.wuerfe_gesamt ?? 0 },
      { key: "treffer", label: "Treffer (absolute Häufigkeit)", digits: 0, compute: (v) => v.treffer ?? 0 },
      {
        key: "hf",
        label: "relative Häufigkeit h",
        emphasis: true,
        digits: 3,
        compute: (v) => ((v.wuerfe_gesamt ?? 0) > 0 ? (v.treffer ?? 0) / (v.wuerfe_gesamt ?? 1) : 0),
      },
      { key: "p", label: "P(A) theoretisch", digits: 3, compute: (v) => ereignisP(Math.round(v.ereignis ?? 2)) },
      {
        key: "hinweis",
        label: "Einordnung",
        compute: (v) => {
          const n = v.wuerfe_gesamt ?? 0;
          if (n === 0) return "Noch kein Wurf: die Simulation läuft noch nicht.";
          const h = (v.treffer ?? 0) / n;
          const p = ereignisP(Math.round(v.ereignis ?? 2));
          const abstand = Math.abs(h - p);
          if (abstand <= 0.02) return `Die relative Häufigkeit liegt nur ${fmt(abstand, 3)} von P(A) entfernt.`;
          if (abstand <= 0.05) return `Die relative Häufigkeit liegt ${fmt(abstand, 3)} von P(A) entfernt.`;
          return `Die relative Häufigkeit liegt noch ${fmt(abstand, 3)} von P(A) entfernt: mehr Würfe bringen sie näher heran.`;
        },
      },
    ],
    goals: [
      {
        id: "hf-band",
        text: "Erreiche bei mindestens 200 Würfen eine relative Häufigkeit zwischen 0,45 und 0,55.",
        check: (v) => {
          const n = v.wuerfe_gesamt ?? 0;
          if (n < 200) return false;
          const h = (v.treffer ?? 0) / n;
          return h >= 0.45 && h <= 0.55;
        },
      },
      {
        id: "laeufe-50",
        text: "Führe mindestens 50 Durchläufe der Simulation aus.",
        check: (v) => (v.laeufe ?? 0) >= 50,
      },
      {
        id: "nah",
        text: "Bringe die relative Häufigkeit höchstens 0,02 von P(A) entfernt, und zwar bei mindestens 1000 Würfen.",
        check: (v) => {
          const n = v.wuerfe_gesamt ?? 0;
          if (n < 1000) return false;
          const h = (v.treffer ?? 0) / n;
          return Math.abs(h - ereignisP(Math.round(v.ereignis ?? 2))) <= 0.02;
        },
      },
    ],
    actions: [
      {
        id: "start",
        label: "Simulation starten",
        apply: (values) => {
          const rng = createRng(values.seed);
          const ereignis = Math.round(values.ereignis ?? 2);
          const anzahl = Math.max(1, Math.round(values.wuerfe));
          let treffer = 0;
          for (let i = 0; i < anzahl; i++) {
            if (trifftEreignis(rng.int(1, 6), ereignis)) treffer += 1;
          }
          return {
            laeufe: (values.laeufe ?? 0) + 1,
            treffer: (values.treffer ?? 0) + treffer,
            wuerfe_gesamt: (values.wuerfe_gesamt ?? 0) + anzahl,
            seed: rng.state(),
          };
        },
      },
      {
        id: "reset",
        label: "Zähler zurücksetzen",
        apply: () => ({ laeufe: 0, treffer: 0, wuerfe_gesamt: 0, seed: 20260101 }),
      },
    ],
  },
  exercises: [
    {
      id: "hf-berechnen",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const n = rng.pick([20, 25, 50, 100]);
          const a = rng.int(1, n - 1);
          const h = round(a / n, 2);
          return {
            prompt:
              "Ein Zufallsexperiment wird n-mal wiederholt. Das Ereignis A tritt a-mal ein. Berechne die relative Häufigkeit von A.",
            given: [`Anzahl der Versuche n = ${n}`, `Anzahl der Treffer a = ${a}`],
            formulaHint:
              "hₙ = aₙ : n. Die relative Häufigkeit ist der Anteil der Treffer an allen Versuchen.",
            fields: [
              numberField("h =", h, "", 2, {
                slips: [
                  { value: round(a / 100, 2), hint: "Das ist der Anteil, wenn du durch 100 statt durch n teilst. Der Nenner ist die Anzahl der Versuche." },
                  { value: round(n / a, 2), hint: "Du hast Zähler und Nenner vertauscht. Der Anteil ist a : n." },
                ],
              }),
            ],
            steps: [
              "Tipp: Teile die Anzahl der Treffer durch die Anzahl aller Versuche.",
              `h = ${a} : ${n} = ${fmt(h)}`,
              `<strong>h = ${fmt(h)}</strong>`,
            ],
            meta: { n, a },
          };
        }
        const stichprobe = rng.pick(STICHPROBEN);
        const erwartet = stichprobe.stichprobe * stichprobe.quote;
        const mehr = stichprobe.gefunden > erwartet;
        const gesamtFehler = Math.round(stichprobe.gesamt * stichprobe.quote);
        return {
          prompt:
            "Eine Fertigung hat eine bekannte Fehlerquote. Aus der gesamten Produktion wird eine Stichprobe gezogen und nach Fehlern durchsucht. Berechne die erwartete Anzahl der fehlerhaften Teile und vergleiche mit der Stichprobe.",
          given: [
            `Insgesamt werden ${stichprobe.gesamt} Teile gefertigt, die Fehlerquote beträgt ${fmt(stichprobe.quote * 100, 0)} %.`,
            `Stichprobe von ${stichprobe.stichprobe} Teilen: ${stichprobe.gefunden} davon fehlerhaft.`,
          ],
          fields: [
            numberField("Fehlerhafte Teile in der Produktion =", gesamtFehler, "", 0),
            choiceField(
              "Die Stichprobe hat ...",
              ["mehr Fehler als erwartet", "weniger Fehler als erwartet", "genau so viele Fehler wie erwartet"],
              mehr ? 0 : 1,
            ),
          ],
          steps: [
            "Tipp: Die Fehlerquote ist eine relative Häufigkeit. Multipliziere sie mit der Anzahl der Teile.",
            `In der ganzen Produktion sind ${fmt(stichprobe.quote * 100, 0)} % von ${stichprobe.gesamt} fehlerhaft, also ${gesamtFehler} Teile.`,
            `In ${stichprobe.stichprobe} Teilen wären nach der Quote rund ${fmt(erwartet, 2)} fehlerhafte Teile zu erwarten; tatsächlich gefunden: ${stichprobe.gefunden}.`,
            `<strong>${gesamtFehler} fehlerhafte Teile, die Stichprobe hat ${mehr ? "mehr" : "weniger"} Fehler als erwartet</strong>`,
          ],
          meta: { ...stichprobe },
        };
      },
    },
    {
      id: "gesetz-der-grossen-zahlen",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const n = rng.pick([15, 20, 25, 30, 40, 50]);
          const h = rng.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
          return {
            prompt:
              "Bei einem Experiment wird das Ereignis A beobachtet. Eine Person schließt daraus auf die Wahrscheinlichkeit von A. Was ist richtig?",
            given: [
              `Das Experiment wurde ${n}-mal wiederholt, die relative Häufigkeit von A war ${fmt(h)}.`,
              "Die Person behauptet: Die Wahrscheinlichkeit von A ist genau dieser Wert.",
            ],
            formulaHint:
              "Empirisches Gesetz der großen Zahlen: Mit wachsender Versuchszahl nähert sich die relative Häufigkeit hₙ der Wahrscheinlichkeit P(A) an, ohne sie zu erreichen.",
            fields: [
              choiceField(
                "Richtig ist:",
                [
                  "Der Wert ist ein Schätzwert; erst sehr viele Versuche liefern einen guten Schätzwert.",
                  "Der Wert ist die Wahrscheinlichkeit, denn relative Häufigkeit und Wahrscheinlichkeit sind dasselbe.",
                  "Der Wert ist die Wahrscheinlichkeit, unabhängig davon, wie oft gewürfelt wurde.",
                ],
                0,
              ),
            ],
            steps: [
              "Tipp: Frage dich, was das empirische Gesetz der großen Zahlen sagt.",
              `Bei ${n} Versuchen kann die relative Häufigkeit zufällig deutlich von der Wahrscheinlichkeit abweichen.`,
              "<strong>Richtig ist: Der Wert ist ein Schätzwert; erst sehr viele Versuche liefern einen guten Schätzwert.</strong>",
            ],
            meta: { n, h },
          };
        }
        const [n1, h1, n2, h2] = rng.pick(REIHEN);
        const abstand = round(Math.abs(h1 - h2), 2);
        return {
          prompt:
            "Zwei Versuchsreihen liefern Schätzwerte für dieselbe Wahrscheinlichkeit. Welche Reihe ist der bessere Schätzwert, und wie weit liegen die beiden relativen Häufigkeiten auseinander?",
          given: [
            `Reihe 1: ${n1} Versuche, relative Häufigkeit ${fmt(h1)}.`,
            `Reihe 2: ${n2} Versuche, relative Häufigkeit ${fmt(h2)}.`,
          ],
          fields: [
            choiceField(
              "Besserer Schätzwert:",
              [`die Reihe mit ${n1} Versuchen`, `die Reihe mit ${n2} Versuchen`],
              1,
            ),
            numberField("Abstand der Häufigkeiten =", abstand, "", 2),
          ],
          steps: [
            "Tipp: Nach dem empirischen Gesetz der großen Zahlen ist die Reihe mit den mehr Versuchen der bessere Schätzwert.",
            `Reihe 2 hat ${n2} Versuche und damit den besseren Schätzwert.`,
            `Die Häufigkeiten liegen ${fmt(abstand)} auseinander.`,
            `<strong>Besser ist die Reihe mit ${n2} Versuchen, der Abstand beträgt ${fmt(abstand)}</strong>`,
          ],
          meta: { n1, h1, n2, h2 },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du liest Häufigkeiten richtig und kennst das Gesetz der großen Zahlen.",
};

// ─── 6.4 Laplace-Experimente ────────────────────────────────────────────────

/** Urnen, bei denen die Wahrscheinlichkeiten gut ablesbar sind. */
const URNEN: Array<[number, number]> = [
  [3, 7],
  [4, 6],
  [2, 8],
  [5, 5],
  [1, 9],
  [6, 4],
];

const laplace: Lesson = {
  id: "w4-laplace",
  stageId: STAGE_ID,
  stepNumber: 4,
  title: "Laplace-Experimente",
  subtitle: "Wenn alle Ergebnisse gleich wahrscheinlich sind",
  tracks: ["NT"],
  lehrplan: `${LEHRPLAN}: Laplace-Experiment, Laplace-Wahrscheinlichkeit und die Abgrenzung zu Experimenten mit ungleichen Wahrscheinlichkeiten`,
  whyItMatters:
    "Bei einem fairen Würfel, einer fairen Münze und einer Urne mit gleich gefüllten Kugeln genügt das Zählen: günstige Ergebnisse durch alle Ergebnisse. Genau daran entscheidet sich, ob eine Aufgabe mit Bruchzahlen oder mit Anteilen gerechnet wird.",
  explanationHtml: `
    <p>Ein <strong>Laplace-Experiment</strong> ist ein Zufallsexperiment, bei dem <strong>alle Ergebnisse gleich wahrscheinlich</strong> sind. Dann gilt für jedes Ereignis A die <strong>Laplace-Wahrscheinlichkeit</strong>: <strong>P(A) = |A| : |Ω|</strong>. Man teilt also die Anzahl der günstigen Ergebnisse durch die Anzahl aller möglichen Ergebnisse.</p>
    <p>Die Formel ist einfach anzuwenden, wenn man Ergebnisse zählen kann. Bei einer <strong>Urne</strong> mit n Kugeln ist das Ergebnis die gezogene Kugel: Für eine Ziehung gilt |Ω| = n. Bei <strong>zwei Ziehungen ohne Zurücklegen</strong> ist das Ergebnis das geordnete Paar: |Ω| = n · (n − 1), denn nach der ersten Ziehung ist eine Kugel weniger da. Günstig für „beide Kugeln sind rot“ sind dann r · (r − 1) geordnete Paare, wenn r rote Kugeln in der Urne liegen.</p>
    <p><strong>Nicht</strong> jedes Zufallsexperiment ist ein Laplace-Experiment: Bei einem gezinkten Würfel, bei einer Maschine mit einer bekannten Ausschussquote oder bei einer Urne, in der eine Kugel doppelt so schwer ist, sind die Ergebnisse <strong>ungleich wahrscheinlich</strong>. Dann stimmt der Anteil der günstigen Ergebnisse nicht mehr als Wahrscheinlichkeit, und du musst die Wahrscheinlichkeiten anders begründen.</p>
    <div class="example">Eine Urne enthält 4 rote und 6 blaue Kugeln. Bei einer Ziehung ist |Ω| = 10, für A = „rote Kugel“ ist |A| = 4, also P(A) = 4 : 10 = 0,4. Bei zwei Ziehungen ohne Zurücklegen ist |Ω| = 10 · 9 = 90 und |A| = 4 · 3 = 12 geordnete Paare, also P(A) = 12 : 90 = 0,133. Wer beide Ziehungen zurücklegt, kommt auf andere Werte: dann sind es 100 Paare und 16 rote Paare, also 0,16.</div>
    <div class="merke"><strong>Merke:</strong> P(A) = |A| : |Ω| gilt nur beim Laplace-Experiment, also wenn alle Ergebnisse gleich wahrscheinlich sind. Beim Ziehen ohne Zurücklegen sinkt die Anzahl der Kugeln: |Ω| = n · (n − 1) für zwei Ziehungen. Bei ungleichen Wahrscheinlichkeiten zählt das Verhältnis nicht mehr.</div>
  `,
  formulas: [
    { name: "Laplace-Wahrscheinlichkeit", html: "P(A) = |A| : |Ω|", quantities: "nur bei gleich wahrscheinlichen Ergebnissen" },
    {
      name: "Ergebnisraum einer Urne",
      html: "eine Ziehung: |Ω| = n; zwei Ziehungen ohne Zurücklegen: |Ω| = n · (n − 1)",
      quantities: "n: Anzahl der Kugeln in der Urne",
    },
    {
      name: "Günstige Ergebnisse",
      html: "zwei Ziehungen ohne Zurücklegen: |A| = r · (r − 1)",
      quantities: "r: Anzahl der roten Kugeln",
    },
    {
      name: "Mit Zurücklegen",
      html: "zwei Ziehungen: |Ω| = n · n, |A| = r · r",
      quantities: "die Urne ist beim zweiten Mal wieder vollständig",
    },
  ],
  quiz: {
    question: "Wann darfst du P(A) = |A| : |Ω| anwenden?",
    options: [
      "Wenn alle Ergebnisse des Experiments gleich wahrscheinlich sind.",
      "Immer, wenn du die Ergebnisse zählen kannst.",
      "Wenn das Experiment mehrstufig ist.",
    ],
    correctIndex: 0,
    explanation:
      "Die Formel zählt den Anteil der günstigen Ergebnisse. Nur wenn alle Ergebnisse gleich wahrscheinlich sind, ist dieser Anteil auch die Wahrscheinlichkeit. Bei einem gezinkten Würfel stimmt das Verhältnis nicht mehr.",
  },
  lab: {
    kind: "laplace",
    title: "Labor: Urne mit roten und blauen Kugeln",
    intro:
      "Stelle die Urne ein und wähle das Ereignis. Du siehst die Anzahl der Ergebnisse, die Anzahl der günstigen Ergebnisse und die daraus berechnete Wahrscheinlichkeit.",
    params: [
      { type: "range", key: "rot", label: "Rote Kugeln", unit: "", min: 1, max: 10, step: 1, value: 4, digits: 0 },
      { type: "range", key: "blau", label: "Blaue Kugeln", unit: "", min: 1, max: 10, step: 1, value: 3, digits: 0 },
      {
        type: "choice",
        key: "ereignis",
        label: "Ereignis A",
        options: [
          { value: 1, label: "eine Ziehung: die Kugel ist rot" },
          { value: 2, label: "zwei Ziehungen: mindestens eine Kugel ist rot" },
        ],
        value: 2,
      },
      {
        type: "choice",
        key: "zurueck",
        label: "Zweite Ziehung",
        options: [
          { value: 0, label: "ohne Zurücklegen" },
          { value: 1, label: "mit Zurücklegen" },
        ],
        value: 0,
      },
      {
        type: "choice",
        key: "modell",
        label: "Kugeln",
        options: [
          { value: 0, label: "alle gleich wahrscheinlich" },
          { value: 1, label: "eine Kugel doppelt so wahrscheinlich" },
        ],
        value: 0,
      },
    ],
    readouts: [
      { key: "omega", label: "Anzahl der Ergebnisse |Ω|", digits: 0, compute: (v) => laplaceModel(v).omega },
      { key: "a", label: "Günstige Ergebnisse |A|", digits: 0, compute: (v) => laplaceModel(v).a },
      { key: "p", label: "P(A)", emphasis: true, digits: 3, compute: (v) => laplaceModel(v).p },
      {
        key: "typ",
        label: "Art des Experiments",
        compute: (v) =>
          laplaceModel(v).laplace
            ? "Laplace-Experiment: alle Ergebnisse sind gleich wahrscheinlich, also P(A) = |A| : |Ω|."
            : "Kein Laplace-Experiment: die Ergebnisse sind nicht gleich wahrscheinlich, das Verhältnis |A| : |Ω| ist hier nicht anwendbar.",
      },
    ],
    goals: [
      {
        id: "p-40",
        text: "Bei einer Ziehung soll P(A) = 0,4 sein.",
        check: (v) =>
          v.ereignis === 1 && v.modell === 0 && Math.abs(laplaceModel(v).p - 0.4) < 1e-9,
      },
      {
        id: "mindestens-eine-75",
        text: "Bei zwei Ziehungen mit Zurücklegen soll P(mindestens eine rote Kugel) = 0,75 sein.",
        check: (v) =>
          v.ereignis === 2 &&
          v.zurueck === 1 &&
          v.modell === 0 &&
          Math.abs(laplaceModel(v).p - 0.75) < 1e-9,
      },
      {
        id: "kein-laplace",
        text: "Stelle den Fall ein, in dem die Ergebnisse nicht gleich wahrscheinlich sind.",
        check: (v) => v.modell === 1,
      },
    ],
  },
  exercises: [
    {
      id: "laplace-formel",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const n = rng.pick([6, 8, 10, 12]);
          const k = rng.int(2, n + 1);
          const a = k - 1;
          const p = round(a / n, 3);
          return {
            prompt:
              "Ein Spielwürfel mit n Seiten wird gewürfelt. Das Ereignis A ist „die Augenzahl ist kleiner als k“. Bestimme die Anzahl aller Ergebnisse, die Anzahl der günstigen Ergebnisse und die Wahrscheinlichkeit von A.",
            given: [
              `Der Würfel hat ${n} Seiten, jede Augenzahl ist gleich wahrscheinlich.`,
              `A besteht aus den Augenzahlen 1 bis ${a}.`,
            ],
            formulaHint:
              "P(A) = |A| : |Ω|. Zähle zuerst die günstigen Ergebnisse, dann teile durch die Anzahl aller Ergebnisse.",
            fields: [
              numberField("|Ω| =", n, "", 0),
              numberField("|A| =", a, "", 0),
              numberField("P(A) =", p, "", 3, {
                slips: [
                  { value: round(n / a, 3), hint: "Du hast Zähler und Nenner vertauscht: Günstige durch alle, nicht alle durch günstige." },
                  { value: round(a / 100, 3), hint: "Das ist der Anteil in Prozent. Teile die günstigen Ergebnisse durch die Anzahl aller Ergebnisse." },
                ],
              }),
            ],
            steps: [
              "Tipp: Der Ergebnisraum besteht aus allen Augenzahlen des Würfels.",
              `|Ω| = ${n}, günstig sind die Augenzahlen 1 bis ${a}, also |A| = ${a}.`,
              `P(A) = ${a} : ${n} = ${fmt(p, probDigits(p))}.`,
              `<strong>|Ω| = ${n}, |A| = ${a}, P(A) = ${fmt(p, probDigits(p))}</strong>`,
            ],
            meta: { n, k },
          };
        }
        const [rot, blau] = rng.pick(URNEN);
        const n = rot + blau;
        const p1 = round(rot / n, 3);
        const p2 = round((rot / n) ** 2, 3);
        return {
          prompt:
            "In einer Urne liegen rote und blaue Kugeln. Mit geschlossenen Augen wird gezogen. Berechne die Wahrscheinlichkeit für eine rote Kugel und für zwei rote Kugeln, wenn nach jeder Ziehung zurückgelegt wird.",
          given: [
            `In der Urne liegen ${rot} rote und ${blau} blaue Kugeln.`,
            "Jede Kugel ist gleich wahrscheinlich.",
            "Für die zweite Ziehung wird die erste Kugel zurückgelegt, die Urne ist also wieder vollständig.",
          ],
          fields: [
            numberField("P(rote Kugel) =", p1, "", 3),
            numberField("P(zwei rote Kugeln) =", p2, "", 3, {
              slips: [
                { value: round(p1 / 2, 3), hint: "Das ist die Hälfte. Beim Zurücklegen ist die zweite Ziehung genauso wahrscheinlich wie die erste: Multipliziere die beiden Wahrscheinlichkeiten." },
                { value: round(rot / (n * (n - 1)), 3), hint: "Das wäre das Ziehen ohne Zurücklegen: Dort gibt es n · (n − 1) geordnete Paare. Hier wird die Kugel zurückgelegt, es gibt n · n Paare und die zweite Ziehung ist so wahrscheinlich wie die erste: Multipliziere die beiden Wahrscheinlichkeiten." },
              ],
            }),
          ],
          steps: [
            "Tipp: Beim Zurücklegen ist die zweite Ziehung von der ersten unabhängig.",
            `P(rot) = ${rot} : ${n} = ${fmt(p1)}.`,
            `P(zwei rote) = ${fmt(p1)} · ${fmt(p1)} = ${fmt(p2)}.`,
            `<strong>P(rot) = ${fmt(p1)}, P(zwei rote Kugeln) = ${fmt(p2)}</strong>`,
          ],
          meta: { rot, blau },
        };
      },
    },
    {
      id: "urnenmodell",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const [rot, blau] = rng.pick(URNEN);
          const n = rot + blau;
          const p = round(rot / n, 3);
          return {
            prompt:
              "In einer Urne liegen rote und blaue Kugeln. Mit geschlossenen Augen wird eine Kugel gezogen. Bestimme den Ergebnisraum, die günstigen Ergebnisse für A = „rote Kugel“ und die Wahrscheinlichkeit von A.",
            given: [
              `In der Urne liegen ${rot} rote und ${blau} blaue Kugeln.`,
              "Jede Kugel ist gleich wahrscheinlich, gezogen wird einmal.",
            ],
            formulaHint: "P(A) = |A| : |Ω|. Jede Kugel der Urne ist ein Ergebnis.",
            fields: [
              numberField("|Ω| =", n, "", 0),
              numberField("|A| =", rot, "", 0),
              numberField("P(A) =", p, "", 3),
            ],
            steps: [
              "Tipp: Überlege, was das Ergebnis der Ziehung ist.",
              `Jede der ${n} Kugeln kann gezogen werden, also |Ω| = ${n}; günstig sind die ${rot} roten Kugeln.`,
              `P(A) = ${rot} : ${n} = ${fmt(p)}.`,
              `<strong>|Ω| = ${n}, |A| = ${rot}, P(A) = ${fmt(p)}</strong>`,
            ],
            meta: { rot, blau },
          };
        }
        const [rot, blau] = rng.pick([
          [4, 2],
          [3, 1],
          [3, 3],
          [5, 1],
          [2, 2],
          [6, 3],
        ]);
        const n = rot + blau;
        const omega = n * (n - 1);
        const a = rot * (rot - 1);
        const p = round(a / omega, 3);
        return {
          prompt:
            "In einer Urne liegen rote und blaue Kugeln. Es wird zweimal ohne Zurücklegen gezogen. Bestimme die Anzahl aller geordneten Ergebnisse, die Anzahl der günstigen Ergebnisse für A = „beide Kugeln sind rot“ und die Wahrscheinlichkeit von A.",
          given: [
            `In der Urne liegen ${rot} rote und ${blau} blaue Kugeln.`,
            "Gezogen wird zweimal, die gezogene Kugel wird nicht zurückgelegt.",
            "Das Ergebnis ist das geordnete Paar: erst gezogene Kugel, dann zweite Kugel.",
          ],
          fields: [
            numberField("|Ω| =", omega, "", 0),
            numberField("|A| =", a, "", 0),
            numberField("P(A) =", p, "", 3, {
              slips: [
                { value: round(rot / n, 3), hint: "Das ist die Wahrscheinlichkeit für nur eine rote Kugel. Hier werden beide Ziehungen gezählt." },
                { value: round((rot / n) ** 2, 3), hint: "Das wäre das Ziehen mit Zurücklegen: Dann gibt es n · n geordnete Paare. Ohne Zurücklegen ist die zweite Ziehung aus n − 1 Kugeln." },
              ],
            }),
          ],
          steps: [
            "Tipp: Für die erste Ziehung gibt es n Möglichkeiten, für die zweite n − 1.",
            `|Ω| = ${n} · ${n - 1} = ${omega}; günstig sind ${rot} · ${rot - 1} = ${a} geordnete Paare.`,
            `P(A) = ${a} : ${omega} = ${fmt(p, probDigits(p))}.`,
            `<strong>|Ω| = ${omega}, |A| = ${a}, P(A) = ${fmt(p, probDigits(p))}</strong>`,
          ],
          meta: { rot, blau },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du erkennst Laplace-Experimente und rechnest die Laplace-Wahrscheinlichkeit.",
};

// ─── 6.5 Baumdiagramme ──────────────────────────────────────────────────────

/** Die Wahrscheinlichkeiten der ersten Stufe für die Aufgaben. */
const ERSTE_STUFE = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7];

/** Die Wahrscheinlichkeiten der zweiten Stufe für die Aufgaben. */
const ZWEITE_STUFE = [0.2, 0.3, 0.5, 0.7];

/** Die Wahrscheinlichkeiten der zweiten Stufe nach dem Nicht-Eintreten von A. */
const ZWEITE_STUFE_OHNE_A = [0.1, 0.2, 0.3, 0.4];

/** Urnen für das Ziehen ohne Zurücklegen. */
const URNEN_OHNE_ZURUECK = [
  [4, 2],
  [3, 1],
  [3, 3],
  [5, 1],
  [2, 2],
  [6, 3],
];

/** Nachkommastellen, in denen der Wert genau darstellbar ist. */
function probDigits(value: number): number {
  for (const d of [0, 1, 2, 3]) {
    if (Math.abs(value - round(value, d)) < 1e-9) return d;
  }
  return 3;
}

const baumdiagramm: Lesson = {
  id: "w5-baumdiagramm",
  stageId: STAGE_ID,
  stepNumber: 5,
  title: "Baumdiagramme für mehrstufige Experimente",
  subtitle: "Pfadregeln: erst multiplizieren, dann addieren",
  tracks: ["NT"],
  lehrplan: `${LEHRPLAN}: Baumdiagramme, Pfadmultiplikation und Pfadaddition für mehrstufige Zufallsexperimente`,
  whyItMatters:
    "Zwei Ziehungen, eine Umfrage mit zwei Fragen, eine Maschine mit zwei Stufen: Sobald etwas nacheinander passiert, hilft nur der Baum. Wer die Regeln des Baums kennt, rechnet auch Experimente, bei denen sich die Wahrscheinlichkeiten von Stufe zu Stufe ändern.",
  explanationHtml: `
    <p>Ein mehrstufiges Zufallsexperiment zeichnest du als <strong>Baumdiagramm</strong>: Von einem Startpunkt verzweigt sich der Baum nach den Ergebnissen der ersten Stufe, von jedem Ast aus wieder nach den Ergebnissen der zweiten Stufe. Jeder Ast trägt seine Wahrscheinlichkeit, jeder Endpunkt steht für ein <strong>Ergebnis des Experiments</strong>.</p>
    <p>Die <strong>Pfadregel</strong> (Multiplikationsregel) liefert die Wahrscheinlichkeit eines Pfades: <strong>P(A ∧ B) = P(A) · P(B | A)</strong>. Man multipliziert also die Wahrscheinlichkeiten aller Äste, die man vom Start bis zum Ende des Pfades geht. Der Endpunkt eines Pfades ist ein Ergebnis, und alle Endpunkte zusammen sind der gesamte Ergebnisraum.</p>
    <p>Ein <strong>Ereignis</strong> besteht im Baum meist aus mehreren Pfaden. Dann greift die <strong>Additionsregel</strong>: Du <strong>addierst</strong> die Wahrscheinlichkeiten dieser Pfade. Weil die Pfade sich nicht überschneiden, ist die Summe der vier Pfadwahrscheinlichkeiten eines zweistufigen Experiments genau 1.</p>
    <p>Unregelmäßigkeiten entstehen, wenn die zweite Stufe von der ersten abhängt: Wird ohne Zurücklegen gezogen, sind nach einer roten Kugel andere Wahrscheinlichkeiten möglich als nach einer blauen. Im Baum steht dann an jedem Ast der zweiten Stufe eine andere Zahl. Sind die Wahrscheinlichkeiten der zweiten Stufe überall gleich, hängt die zweite Stufe nicht von der ersten ab.</p>
    <div class="example">Ein Werkstück ist mit 10 % Wahrscheinlichkeit fehlerhaft (A). Ist es fehlerhaft, fällt die Endkontrolle mit 40 % Wahrscheinlichkeit durch (B); ist es einwandfrei, mit 2 %. Im Baum gibt es vier Pfade: P(A ∧ B) = 0,1 · 0,4 = 0,04, P(A ∧ ¬B) = 0,1 · 0,6 = 0,06, P(¬A ∧ B) = 0,9 · 0,02 = 0,018, P(¬A ∧ ¬B) = 0,9 · 0,98 = 0,882. Die Summe ist 1. Das Ereignis B (die Endkontrolle fällt durch) besteht aus zwei Pfaden: P(B) = 0,04 + 0,018 = 0,058.</div>
    <div class="merke"><strong>Merke:</strong> Pfadregel: Die Wahrscheinlichkeit eines Pfades ist das Produkt seiner Astwahrscheinlichkeiten. Additionsregel: Die Wahrscheinlichkeit eines Ereignisses ist die Summe der Wahrscheinlichkeiten seiner Pfade. Die Summe aller Pfade eines Baums ist 1.</div>
  `,
  formulas: [
    { name: "Pfadregel", html: "P(A ∧ B) = P(A) · P(B | A)", quantities: "Multiplikation der Astwahrscheinlichkeiten auf dem Pfad" },
    {
      name: "Pfadwahrscheinlichkeit",
      html: "P(Pfad) = p<sub>1</sub> · p<sub>2</sub> · … · p<sub>k</sub>",
      quantities: "Produkt aller Wahrscheinlichkeiten auf dem Pfad",
    },
    {
      name: "Additionsregel",
      html: "P(E) = Summe der Wahrscheinlichkeiten aller Pfade von E",
      quantities: "die Pfade eines Ereignisses schließen sich aus",
    },
    {
      name: "Summe der Pfade",
      html: "P(A ∧ B) + P(A ∧ ¬B) + P(¬A ∧ B) + P(¬A ∧ ¬B) = 1",
      quantities: "die vier Pfade eines zweistufigen Experiments",
    },
  ],
  quiz: {
    question: "Wie erhält man im Baumdiagramm die Wahrscheinlichkeit eines Pfades?",
    options: [
      "Man multipliziert die Wahrscheinlichkeiten aller Äste auf diesem Pfad.",
      "Man addiert die Wahrscheinlichkeiten aller Äste auf diesem Pfad.",
      "Man nimmt die größte Astwahrscheinlichkeit auf dem Pfad.",
    ],
    correctIndex: 0,
    explanation:
      "Das ist die Pfadregel: Auf einem Pfad werden die Stufen nacheinander durchlaufen, ihre Wahrscheinlichkeiten werden multipliziert. Addiert wird erst, wenn ein Ereignis aus mehreren Pfaden besteht.",
  },
  lab: {
    kind: "tree-paths",
    title: "Labor: Baum mit zwei Stufen",
    intro:
      "Stelle die Wahrscheinlichkeiten der drei Äste ein. Der Baum zeigt die vier Pfade, ihre Wahrscheinlichkeiten und die Wahrscheinlichkeit des gewählten Ereignisses.",
    params: [
      { type: "range", key: "p1", label: "P(A): erste Stufe", unit: "", min: 0, max: 1, step: 0.05, value: 0.5, digits: 2 },
      { type: "range", key: "p2", label: "P(B | A): zweite Stufe nach A", unit: "", min: 0, max: 1, step: 0.05, value: 1, digits: 2 },
      { type: "range", key: "q2", label: "P(B | Ā): zweite Stufe nach Ā", unit: "", min: 0, max: 1, step: 0.05, value: 0.5, digits: 2 },
      {
        type: "choice",
        key: "ereignis",
        label: "Hervorgehobenes Ereignis",
        options: [
          { value: 1, label: "B tritt ein (zwei Pfade)" },
          { value: 2, label: "A oder B tritt ein (drei Pfade)" },
        ],
        value: 1,
      },
    ],
    readouts: [
      { key: "pfad1", label: "Pfad A und B", digits: 3, compute: (v) => treeModel(v).pfade[0] },
      { key: "pfad2", label: "Pfad A und nicht B", digits: 3, compute: (v) => treeModel(v).pfade[1] },
      { key: "pfad3", label: "Pfad nicht A und B", digits: 3, compute: (v) => treeModel(v).pfade[2] },
      { key: "pfad4", label: "Pfad nicht A und nicht B", digits: 3, compute: (v) => treeModel(v).pfade[3] },
      { key: "summe", label: "Summe der vier Pfade", digits: 3, compute: (v) => treeModel(v).summe },
      { key: "ereignis", label: "P(Ereignis)", emphasis: true, digits: 3, compute: (v) => treeModel(v).ereignisP },
      {
        key: "hinweis",
        label: "Zweite Stufe",
        compute: (v) =>
          treeModel(v).regelmaessig
            ? "Die zweite Stufe ist überall gleich wahrscheinlich: sie hängt nicht an der ersten."
            : "Die zweite Stufe hängt an der ersten: nach A und nach Ā sind die Wahrscheinlichkeiten verschieden.",
      },
    ],
    goals: [
      {
        id: "pfad-30",
        text: "Die Wahrscheinlichkeit des Ereignisses B über zwei Pfade soll 0,3 betragen.",
        check: (v) => Math.abs(treeModel(v).pfade[0] + treeModel(v).pfade[2] - 0.3) < 1e-9,
      },
      {
        id: "drei-pfade",
        text: "Die Vereinigung von A und B über drei Pfade soll die Wahrscheinlichkeit 0,6 haben.",
        check: (v) =>
          Math.abs(treeModel(v).pfade[0] + treeModel(v).pfade[1] + treeModel(v).pfade[2] - 0.6) < 1e-9,
      },
      {
        id: "alle-pfade",
        text: "Jeder der vier Pfade soll eine echte Chance behalten: keine Pfadwahrscheinlichkeit darf 0 sein.",
        check: (v) => treeModel(v).pfade.every((p) => p > 0),
      },
    ],
  },
  exercises: [
    {
      id: "pfad-produkt",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const pA = rng.pick(ERSTE_STUFE);
          const pB = rng.pick(ZWEITE_STUFE);
          const antwort = round(pA * pB, 3);
          return {
            prompt:
              "Ein zweistufiges Zufallsexperiment steht als Baum vor: Der erste Ast führt mit der Wahrscheinlichkeit P(A) zum Ereignis A, der zweite Ast des A-Astes mit P(B | A) zum Ereignis B. Berechne die Wahrscheinlichkeit des Pfades A und B.",
            given: [`P(A) = ${fmt(pA)}`, `P(B | A) = ${fmt(pB)}`],
            formulaHint:
              "Pfadregel: P(A ∧ B) = P(A) · P(B | A). Die Wahrscheinlichkeiten auf dem Pfad werden multipliziert.",
            fields: [
              numberField("P(A ∧ B) =", antwort, "", probDigits(antwort), {
                slips: [
                  { value: round(pA + pB, 3), hint: "Du hast addiert. Die Pfadregel sagt: Die Wahrscheinlichkeiten auf dem Pfad werden multipliziert." },
                  { value: round(pA - pB, 3), hint: "Es wird nicht abgezogen. Auf einem Pfad werden die Wahrscheinlichkeiten multipliziert." },
                ],
              }),
            ],
            steps: [
              "Tipp: Der Pfad besteht aus zwei Ästen, also aus zwei Faktoren.",
              `P(A ∧ B) = ${fmt(pA)} · ${fmt(pB)} = ${fmt(antwort)}.`,
              `<strong>P(A ∧ B) = ${fmt(antwort)}</strong>`,
            ],
            meta: { pA, pB },
          };
        }
        const [rot, blau] = rng.pick(URNEN_OHNE_ZURUECK);
        const n = rot + blau;
        const p1 = rot / n;
        const p2 = (rot - 1) / (n - 1);
        const antwort = round(p1 * p2, 3);
        return {
          prompt:
            "Aus einer Urne wird zweimal ohne Zurücklegen gezogen. Berechne die Wahrscheinlichkeit, dass beide Kugeln rot sind, und stelle den Versuch als Baum mit zwei Stufen dar.",
          given: [
            `In der Urne liegen ${rot} rote und ${blau} blaue Kugeln.`,
            "Nach der ersten Ziehung wird die Kugel nicht zurückgelegt.",
          ],
          fields: [
            numberField("P(zwei rote Kugeln) =", antwort, "", probDigits(antwort), {
              slips: [
                { value: round(p1 * p1, 3), hint: "Das wäre das Ziehen mit Zurücklegen. Ohne Zurücklegen sind nach der ersten Ziehung nur noch n − 1 Kugeln in der Urne." },
                { value: round(p1, 3), hint: "Das ist nur die erste Ziehung. Beide Ziehungen müssen multipliziert werden." },
              ],
            }),
          ],
          steps: [
            "Tipp: Der zweite Ast des Baums hängt vom ersten ab: Nach einer roten Kugel ist die Urne kleiner geworden.",
            `Erste Stufe: P(rot) = ${rot} : ${n} = ${fmt(p1, 3)}.`,
            `Zweite Stufe nach rot: P(rot) = ${rot - 1} : ${n - 1} = ${fmt(p2, 3)}.`,
            `Pfadregel: ${fmt(p1, 3)} · ${fmt(p2, 3)} ≈ ${fmt(antwort, probDigits(antwort))}.`,
            `<strong>P(zwei rote Kugeln) = ${fmt(antwort, probDigits(antwort))}</strong>`,
          ],
          meta: { rot, blau },
        };
      },
    },
    {
      id: "pfad-summe",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const pA = rng.pick(ERSTE_STUFE);
          const pB = rng.pick(ZWEITE_STUFE);
          const qB = rng.pick(ZWEITE_STUFE_OHNE_A);
          const antwort = round(pA * pB + (1 - pA) * qB, 3);
          return {
            prompt:
              "Das Ereignis B kann auf zwei Wegen eintreten: über den Ast A und über den Ast Ā. Berechne die Wahrscheinlichkeit von B aus beiden Pfaden.",
            given: [
              `P(A) = ${fmt(pA)}, also P(Ā) = ${fmt(round(1 - pA, 3))}.`,
              `P(B | A) = ${fmt(pB)}, P(B | Ā) = ${fmt(qB)}.`,
            ],
            formulaHint:
              "Additionsregel: P(B) = P(A ∧ B) + P(¬A ∧ B). Berechne erst die beiden Pfade und addiere sie dann.",
            fields: [
              numberField("P(B) =", antwort, "", probDigits(antwort), {
                slips: [
                  { value: round(pA * pB * (1 - pA) * qB, 3), hint: "Du hast alle vier Faktoren multipliziert. Die Pfade werden getrennt berechnet und dann addiert." },
                  { value: round(pA * pB, 3), hint: "Das ist nur der Pfad über A. Der Weg über Ā gehört auch zum Ereignis B." },
                ],
              }),
            ],
            steps: [
              "Tipp: Berechne zuerst die beiden Pfade getrennt und addiere dann.",
              `P(A ∧ B) = ${fmt(pA)} · ${fmt(pB)} = ${fmt(round(pA * pB, 3))}.`,
              `P(¬A ∧ B) = ${fmt(round(1 - pA, 3))} · ${fmt(qB)} = ${fmt(round((1 - pA) * qB, 3))}.`,
              `<strong>P(B) = ${fmt(antwort)}</strong>`,
            ],
            meta: { pA, pB, qB },
          };
        }
        const pA = rng.pick([0.1, 0.2, 0.3]);
        const pB = rng.pick([0.4, 0.5, 0.6]);
        const qB = rng.pick([0.01, 0.02, 0.05]);
        const pfad1 = round(pA * pB, 3);
        const pfad2 = round((1 - pA) * qB, 3);
        const pBereignis = round(pfad1 + pfad2, 3);
        const vereinigung = round(pA + pfad2, 3);
        return {
          prompt:
            "Ein Werkstück kann fehlerhaft sein (A). Die Endkontrolle meldet einen Ausschuss (B). Berechne die Wahrscheinlichkeit, dass die Endkontrolle ausschuss meldet, und die Wahrscheinlichkeit, dass das Werkstück fehlerhaft ist oder die Endkontrolle ausschuss meldet.",
          given: [
            `P(A) = ${fmt(pA)} (Werkstück fehlerhaft).`,
            `P(B | A) = ${fmt(pB)}, P(B | Ā) = ${fmt(qB)}.`,
          ],
          fields: [
            numberField("P(B) =", pBereignis, "", probDigits(pBereignis)),
            numberField("P(A oder B) =", vereinigung, "", probDigits(vereinigung), {
              slips: [
                { value: round(pA + pBereignis, 3), hint: "Die Überschneidung P(A ∧ B) steckt schon in P(B). Zähle die Pfade des Ereignisses, nicht die Wahrscheinlichkeiten." },
              ],
            }),
          ],
          steps: [
            "Tipp: Das Ereignis B hat zwei Pfade, das Ereignis A oder B hat drei.",
            `P(A ∧ B) = ${fmt(pA, 3)} · ${fmt(pB, 3)} = ${fmt(pfad1, 3)}, P(¬A ∧ B) = ${fmt(round(1 - pA, 3), 3)} · ${fmt(qB, 3)} = ${fmt(pfad2, 3)}.`,
            `P(B) = ${fmt(pfad1, 3)} + ${fmt(pfad2, 3)} = ${fmt(pBereignis, 3)}.`,
            `P(A oder B) = ${fmt(pA, 3)} + ${fmt(pfad2, 3)} = ${fmt(vereinigung, 3)}.`,
            `<strong>P(B) = ${fmt(pBereignis, 3)}, P(A oder B) = ${fmt(vereinigung, 3)}</strong>`,
          ],
          meta: { pA, pB, qB },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du rechnest Pfade im Baum und addierst sie zu Ereignissen.",
};
// ─── 6.6 Vierfeldertafel ────────────────────────────────────────────────────

const vierfeldertafel: Lesson = {
  id: "w6-vierfeldertafel",
  stageId: STAGE_ID,
  stepNumber: 6,
  title: "Die Vierfeldertafel",
  subtitle: "Zwei Ereignisse in einer Tabelle: Häufigkeiten und Wahrscheinlichkeiten",
  tracks: ["NT"],
  lehrplan: `${LEHRPLAN}: Vierfeldertafel, absolute und relative Häufigkeiten sowie Wahrscheinlichkeiten der Verknüpfungen`,
  whyItMatters:
    "Eine Vierfeldertafel fasst zwei Fragen in einer Tabelle zusammen: Wer ist in welcher Gruppe, und wer in beiden? Aus ihr liest du jede Verknüpfung ab, und aus den Randsummen ergänzt du fehlende Angaben, ohne eine einzige Tabelle zu bauen.",
  explanationHtml: `
    <p>Die <strong>Vierfeldertafel</strong> stellt zwei Ereignisse A und B und ihre Gegenereignisse gegenüber. Sie hat vier Felder: <strong>A und B</strong>, <strong>A und B̄</strong>, <strong>Ā und B</strong> und <strong>Ā und B̄</strong>. Trägt man die <strong>absoluten Häufigkeiten</strong> ein, zeigen die <strong>Ränder</strong> die Summen: Die Randzeile zu A nennt, wie viele Ergebnisse zu A gehören, die Randspalte zu B, wie viele zu B gehören.</p>
    <p>Aus den Rändern lassen sich die fehlenden Felder ergänzen: Das Feld A und B̄ ist die Randzeile zu A minus dem Feld A und B, das Feld Ā und B̄ der Gesamtzahl minus den drei anderen Feldern. Jede Zelle wird also <strong>subtrahiert</strong>, nicht geschätzt.</p>
    <p>Die <strong>relative Häufigkeit</strong> einer Zelle ist ihre Anzahl geteilt durch die Gesamtzahl der Versuche: h = Anzahl : n. Da alle Versuche gleich wahrscheinlich sind, ist die relative Häufigkeit zugleich die <strong>Wahrscheinlichkeit</strong> des Ereignisses. Aus der Tabelle liest du deshalb P(A ∩ B), P(A), P(B), P(Ā) und P(A ∪ B) direkt ab: Für die Vereinigung werden die drei Felder mit A oder B addiert, oder du rechnest P(A) + P(B) − P(A ∩ B).</p>
    <div class="example">Eine Werkhalle prüft 200 Geräte. 120 Geräte kommen aus Maschine M (Ereignis B), die übrigen 80 aus Maschine N. Fehlerhaft (Ereignis A) sind 30 Geräte, davon 20 aus M und 10 aus N. Die Tabelle: A und B = 20, A und B̄ = 30 − 20 = 10, Ā und B = 120 − 20 = 100, Ā und B̄ = 200 − 20 − 10 − 100 = 70. Daraus folgen P(A) = 30 : 200 = 0,15, P(A ∩ B) = 20 : 200 = 0,1 und P(A ∪ B) = 130 : 200 = 0,65.</div>
    <div class="merke"><strong>Merke:</strong> In der Vierfeldertafel ergänzt man ein Feld durch <strong>Subtraktion</strong> aus den Rändern. Die relative Häufigkeit ist Anzahl : n und damit die Wahrscheinlichkeit des Ereignisses. Für die Vereinigung gilt P(A ∪ B) = P(A) + P(B) − P(A ∩ B).</div>
  `,
  formulas: [
    {
      name: "Vierfeldertafel",
      html: "A und B, A und B̄, Ā und B, Ā und B̄",
      quantities: "die vier Felder einer Tabelle mit zwei Ereignissen",
    },
    {
      name: "Randsummen",
      html: "P(A) = P(A ∩ B) + P(A ∩ B̄),  P(B) = P(A ∩ B) + P(Ā ∩ B)",
      quantities: "die Randzeile und die Randspalte",
    },
    { name: "Relative Häufigkeit", html: "h = Anzahl : n", quantities: "die Wahrscheinlichkeit des Ereignisses" },
    {
      name: "Vereinigung aus der Tafel",
      html: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
      quantities: "oder: die drei Felder mit A oder B addieren",
    },
  ],
  quiz: {
    question: "Wie ergänzt man ein fehlendes Feld der Vierfeldertafel?",
    options: [
      "Man zieht die andere Zelle der Zeile oder der Spalte von der Randsumme ab.",
      "Man halbiert die Randsumme, weil die Tafel vier Felder hat.",
      "Man nimmt die größte Zahl der Tabelle als Ersatz.",
    ],
    correctIndex: 0,
    explanation:
      "Die Ränder sind Summen: Die Randzeile zu A enthält die Felder A und B sowie A und B̄. Fehlt eines, zieht man das bekannte Feld von der Randsumme ab.",
  },
  lab: {
    kind: "four-field",
    title: "Labor: Vierfeldertafel aufbauen",
    intro:
      "Stelle die vier Felder der Tabelle ein. Siehst du, wie sich die Randsummen und die Wahrscheinlichkeiten der Verknüpfungen verändern, wenn sich eine Zelle ändert.",
    params: [
      { type: "range", key: "n", label: "Anzahl der Versuche", unit: "", min: 20, max: 500, step: 10, value: 100, digits: 0 },
      { type: "range", key: "ab", label: "A und B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 15, digits: 0 },
      { type: "range", key: "an", label: "A und B̄: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 25, digits: 0 },
      { type: "range", key: "nb", label: "Ā und B: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 20, digits: 0 },
      { type: "range", key: "nn", label: "Ā und B̄: Anteil", unit: "%", min: 0, max: 100, step: 1, value: 40, digits: 0 },
    ],
    readouts: [
      { key: "summe", label: "Summe der vier Anteile", digits: 0, compute: (v) => vierfelderModel(v).summe },
      { key: "ha", label: "A ∩ B: absolute Häufigkeit", digits: 0, compute: (v) => vierfelderModel(v).haAB },
      { key: "pa", label: "P(A)", digits: 3, compute: (v) => vierfelderModel(v).pA },
      { key: "pb", label: "P(B)", digits: 3, compute: (v) => vierfelderModel(v).pB },
      { key: "pab", label: "P(A ∩ B)", emphasis: true, digits: 3, compute: (v) => vierfelderModel(v).pAB },
      { key: "punion", label: "P(A ∪ B)", digits: 3, compute: (v) => vierfelderModel(v).pVereinigung },
      { key: "pnichta", label: "P(Ā)", digits: 3, compute: (v) => vierfelderModel(v).pNichtA },
      {
        key: "hinweis",
        label: "Prüfung der Tafel",
        compute: (v) => {
          const t = vierfelderModel(v);
          if (t.vollstaendig) return "Die Tafel ist vollständig: die vier Anteile ergeben 100 %.";
          if (t.summe < 100) return `Die Anteile ergeben nur ${fmt(t.summe, 0)} %: es fehlen Versuche.`;
          return `Die Anteile ergeben ${fmt(t.summe, 0)} %: eine Tafel muss genau 100 % ergeben.`;
        },
      },
    ],
    goals: [
      {
        id: "pab-20",
        text: "Die Tafel soll vollständig sein und P(A ∩ B) = 0,2 ergeben.",
        check: (v) => {
          const t = vierfelderModel(v);
          return t.vollstaendig && Math.abs(t.pAB - 0.2) < 1e-9;
        },
      },
      {
        id: "ha-30",
        text: "Die absolute Häufigkeit von A ∩ B soll 30 Versuche betragen.",
        check: (v) => Math.abs(vierfelderModel(v).haAB - 30) < 1e-9,
      },
      {
        id: "randsummen",
        text: "Die Tafel soll vollständig sein und P(A) = 0,5 sowie P(B) = 0,6 ergeben.",
        check: (v) => {
          const t = vierfelderModel(v);
          return t.vollstaendig && Math.abs(t.pA - 0.5) < 1e-9 && Math.abs(t.pB - 0.6) < 1e-9;
        },
      },
    ],
  },
  exercises: [
    {
      id: "tafel-randsummen",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const [pA, pB, pAB] = rng.pick(VERKNETZUNGEN);
          const nurA = round(pA - pAB, 3);
          const nurB = round(pB - pAB, 3);
          return {
            prompt:
              "In einer Vierfeldertafel sind die Randzeilen und Randspalten eines Experiments gegeben. Ergänze die beiden fehlenden Felder.",
            given: [
              `P(A) = ${fmt(pA)} (Randzeile zu A).`,
              `P(B) = ${fmt(pB)} (Randspalte zu B).`,
              `P(A ∩ B) = ${fmt(pAB)} (das Feld A und B).`,
            ],
            formulaHint:
              "Ein Feld ist die Randsumme minus das andere Feld derselben Zeile oder Spalte: P(A ∩ B̄) = P(A) − P(A ∩ B).",
            fields: [
              numberField("P(A ∩ B̄) =", nurA, "", probDigits(nurA), {
                slips: [
                  { value: round(pA + pAB, 3), hint: "Du hast addiert. Ein Feld wird aus der Randsumme abgezogen, nicht dazu addiert." },
                  { value: round(1 - pA, 3), hint: "Das ist P(Ā) insgesamt, nicht das Feld A und B̄. Im Feld A und B̄ steckt nur der Teil ohne B." },
                ],
              }),
              numberField("P(Ā ∩ B) =", nurB, "", probDigits(nurB)),
            ],
            steps: [
              "Tipp: In der Randzeile zu A stehen die beiden Felder A und B sowie A und B̄.",
              `P(A ∩ B̄) = ${fmt(pA)} − ${fmt(pAB)} = ${fmt(nurA)}.`,
              `P(Ā ∩ B) = ${fmt(pB)} − ${fmt(pAB)} = ${fmt(nurB)}.`,
              `<strong>P(A ∩ B̄) = ${fmt(nurA)}, P(Ā ∩ B) = ${fmt(nurB)}</strong>`,
            ],
            meta: { pA, pB, pAB },
          };
        }
        const tabelle = rng.pick([
          { n: 30, a: 18, b: 12, s: 9 },
          { n: 40, a: 20, b: 15, s: 5 },
          { n: 25, a: 15, b: 10, s: 5 },
          { n: 50, a: 25, b: 20, s: 10 },
          { n: 60, a: 36, b: 24, s: 12 },
        ]);
        const nurB = tabelle.b - tabelle.s;
        const vereinigung = tabelle.a + tabelle.b - tabelle.s;
        const pVereinigung = round(vereinigung / tabelle.n, 3);
        return {
          prompt:
            "In einer Klasse wird gezählt, wer zur Fußballmannschaft (Ereignis A) gehört und wer einen Sportkurs (Ereignis B) besucht. Ergänze die Vierfeldertafel und gib die Wahrscheinlichkeit an, dass jemand in mindestens einer der beiden Gruppen ist.",
          given: [
            `Die Klasse hat ${tabelle.n} Schülerinnen und Schüler.`,
            `${tabelle.a} gehören zur Fußballmannschaft (A), ${tabelle.b} besuchen einen Sportkurs (B).`,
            `${tabelle.s} gehören zur Fußballmannschaft und besuchen einen Sportkurs.`,
          ],
          fields: [
            numberField("nur im Sportkurs (Ā ∩ B) =", nurB, "", 0),
            numberField("mindestens in einer Gruppe =", vereinigung, "", 0),
            numberField("P(A ∪ B) =", pVereinigung, "", probDigits(pVereinigung)),
          ],
          steps: [
            "Tipp: Ergänze zuerst die fehlenden Felder der Tabelle, dann teile durch die Gesamtzahl.",
            `Die Randspalte zu B enthält ${tabelle.b} Personen, davon sind ${tabelle.s} auch in der Mannschaft: also ${nurB} nur im Sportkurs.`,
            `In mindestens einer Gruppe sind ${tabelle.a} + ${tabelle.b} − ${tabelle.s} = ${vereinigung} Personen.`,
            `P(A ∪ B) = ${vereinigung} : ${tabelle.n} = ${fmt(pVereinigung)}.`,
            `<strong>${nurB} nur im Sportkurs, ${vereinigung} insgesamt, P(A ∪ B) = ${fmt(pVereinigung)}</strong>`,
          ],
          meta: { ...tabelle },
        };
      },
    },
    {
      id: "hf-zelle",
      make: (rng: Rng, level: DifficultyLevel): ExerciseTask => {
        if (level === 1) {
          const n = rng.pick([100, 200, 300, 400]);
          const h = rng.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]);
          const anzahl = Math.round(n * h);
          return {
            prompt:
              "In einer Vierfeldertafel ist die relative Häufigkeit eines Feldes gegeben. Berechne die zugehörige absolute Häufigkeit.",
            given: [
              `Das Experiment wurde ${n}-mal wiederholt.`,
              `Im Feld A und B steht die relative Häufigkeit ${fmt(h)}.`,
            ],
            formulaHint:
              "Absolute Häufigkeit = relative Häufigkeit · Anzahl der Versuche. Die relative Häufigkeit ist der Anteil.",
            fields: [
              numberField("Anzahl =", anzahl, "", 0, {
                slips: [
                  { value: Math.round(h), hint: "Das ist die Häufigkeit in Prozent. Teile die Versuche, nicht die Prozente." },
                  { value: Math.round(h * 1000), hint: "Du hast mit 1000 multipliziert. Gesucht ist der Anteil der Versuche." },
                ],
              }),
            ],
            steps: [
              "Tipp: Die relative Häufigkeit ist der Anteil der Versuche.",
              `${fmt(h)} · ${n} = ${anzahl}.`,
              `<strong>Anzahl = ${anzahl} Versuche</strong>`,
            ],
            meta: { n, h },
          };
        }
        const daten = rng.pick([
          { n: 500, a: 40, b: 120, ab: 25 },
          { n: 400, a: 60, b: 100, ab: 30 },
          { n: 300, a: 45, b: 90, ab: 15 },
          { n: 600, a: 90, b: 150, ab: 45 },
          { n: 250, a: 25, b: 80, ab: 10 },
        ]);
        const nurB = daten.b - daten.ab;
        const pA = round(daten.a / daten.n, 3);
        const pAB = round(daten.ab / daten.n, 3);
        return {
          prompt:
            "Eine Werkhalle prüft Geräte. Ein Gerät kann fehlerhaft sein (Ereignis A) und es kann aus Maschine M stammen (Ereignis B). Ergänze die Vierfeldertafel und berechne die gesuchten Wahrscheinlichkeiten.",
          given: [
            `Es werden ${daten.n} Geräte geprüft.`,
            `${daten.a} Geräte sind fehlerhaft (A), ${daten.b} kommen aus Maschine M (B).`,
            `${daten.ab} Geräte sind fehlerhaft und kommen aus Maschine M.`,
          ],
          fields: [
            numberField("aus M und fehlerfrei =", nurB, "", 0),
            numberField("P(A) =", pA, "", probDigits(pA)),
            numberField("P(A ∩ B) =", pAB, "", probDigits(pAB)),
          ],
          steps: [
            "Tipp: Die Randspalte zu B enthält auch die fehlerfreien Geräte aus M.",
            `Aus M und fehlerfrei sind ${daten.b} − ${daten.ab} = ${nurB} Geräte.`,
            `P(A) = ${daten.a} : ${daten.n} = ${fmt(pA)}.`,
            `P(A ∩ B) = ${daten.ab} : ${daten.n} = ${fmt(pAB)}.`,
            `<strong>${nurB} Geräte aus M und fehlerfrei, P(A) = ${fmt(pA)}, P(A ∩ B) = ${fmt(pAB)}</strong>`,
          ],
          meta: { ...daten },
        };
      },
    },
  ],
  requiredCorrect: 3,
  celebrationMessage: "Du liest Vierfeldertabellen, ergänzt sie aus den Rändern und liest die Wahrscheinlichkeiten ab.",
};

export const STAGE_WAHRSCHEINLICHKEIT: Stage = {
  id: STAGE_ID,
  stageNumber: 6,
  title: "Grundlagen der Wahrscheinlichkeitsrechnung",
  subtitle: "Zufallsexperimente, Ereignisse, Häufigkeiten, Laplace, Baumdiagramme, Vierfeldertafel",
  icon: "🎲",
  accent: "#ca8a04",
  badgeTitle: "Zufalls-Profi",
  lehrplanLabel: "LB 4 (ABU, G, S, W, GH, IW)",
  lessons: [
    zufallsexperiment,
    ereignisse,
    haeufigkeiten,
    laplace,
    baumdiagramm,
    vierfeldertafel,
  ],
};
