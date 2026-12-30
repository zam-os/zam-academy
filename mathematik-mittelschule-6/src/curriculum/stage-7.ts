import { lab, makeLesson, makeStage, output as o, range as r, task } from "./builders";
import { goal } from "./extra-helpers";
import { numberField as num } from "./helpers";

const volumen = makeLesson(7, 1, null, {
  id: "gl-volumen-rueckwaerts",
  title: "7.1 Volumen rückwärts berechnen",
  subtitle: "Unbekannte Höhe durch Probieren und Umkehren finden",
  whyItMatters:
    "Wenn die Grundfläche einer Kiste feststeht, kannst du aus ihrem Volumen die nötige Höhe bestimmen.",
  explanationHtml: `<p>Bei einem Quader gilt V = a · b · h. Ein Buchstabe kann eine unbekannte Länge darstellen. Halte die beiden bekannten Längen fest und probiere für h geordnet verschiedene Werte.</p><div class="example">Eine Kiste hat a = 4 dm, b = 3 dm und V = 60 dm³. Bei h = 1 ist das Volumen 12, bei h = 2 sind es 24, bei h = 5 sind es 60 dm³. Rückwärts: 60 : (4 · 3) = 5. Die Höhe ist 5 dm. Probe: 4 · 3 · 5 = 60.</div><p>Ein Zahlenrätsel kann genauso aufgebaut sein: „Multipliziere meine Zahl zuerst mit 4, dann mit 3; du erhältst 60.“ Auch hier findest du 5 durch zwei Umkehraufgaben. Die Einheit kommt aus der Situation hinzu.</p><div class="merke"><strong>Merke:</strong> Gesuchte Höhe = Volumen : Grundflächeninhalt. Gleiche Einheiten herstellen und das Ergebnis in die Ausgangsformel einsetzen.</div>`,
  formulas: [
    {
      name: "Unbekannte Höhe",
      html: "h = V : (a · b)",
      quantities: "a, b und h Längen; V Volumen; Grundfläche a · b ist nicht 0.",
    },
  ],
  quiz: {
    question: "V = 48 cm³, a = 4 cm, b = 3 cm. Wie hoch ist der Quader?",
    options: ["4 cm", "41 cm", "4 cm³"],
    correctIndex: 0,
    explanation:
      "Grundfläche 4 · 3 = 12 cm². 48 : 12 = 4 cm. Probe: 4 · 3 · 4 = 48 cm³.",
  },
  lab: lab(
    "inverse-volume",
    "Die passende Höhe finden",
    "Suche durch Probieren die passende Höhe. Vergleiche Grundfläche und Volumen.",
    [
      r("a", "Länge", 1, 8, 2),
      r("b", "Breite", 1, 8, 2),
      r("h", "Höhenversuch", 1, 10, 2),
    ],
    [
      o("grund", "Grundfläche", (v) => v.a * v.b, "dm²", 0),
      o("volumen", "Volumen", (v) => v.a * v.b * v.h, "dm³", 0),
    ],
    [
      goal("sechzig", "Finde bei Länge 4 dm und Breite 3 dm die Höhe für 60 dm³.", {
        a: 4,
        b: 3,
        h: 5,
      }),
      goal(
        "achtundvierzig",
        "Finde bei Länge 4 dm und Breite 3 dm die Höhe für 48 dm³.",
        { a: 4, b: 3, h: 4 },
      ),
      goal("wuerfel", "Finde einen Würfel mit 27 dm³ Volumen.", {
        a: 3,
        b: 3,
        h: 3,
      }),
    ],
  ),
  exercises: [
    {
      id: "hoehe",
      guided: (rng) => {
        const a = rng.int(2, 8),
          b = rng.int(2, 7),
          h = a * b === 12 ? rng.pick([2, 3, 5, 6, 7, 8, 9]) : rng.int(2, 9),
          v = a * b * h;
        return task(
          `Ein Quader hat V = ${v} dm³, a = ${a} dm und b = ${b} dm. Bestimme die Höhe durch die Umkehraufgabe.`,
          [num("Höhe:", h, "dm", 0)],
          "1 l = 1 dm³. Teile das Volumen durch die Grundfläche.",
          `${a} · ${b} = ${a * b} dm²; ${v} : ${a * b} = ${h} dm.`,
          `${h} dm. Probe: ${a} · ${b} · ${h} = ${v}.`,
          { a, b, h, v },
        );
      },
    },
    {
      id: "raetsel",
      guided: (rng) => {
        const a = rng.int(2, 6),
          b = rng.int(2, 6),
          x = rng.int(2, 12),
          result = a * b * x;
        return task(
          `Eine Zahl wird mit ${a} und danach mit ${b} multipliziert. Das Ergebnis ist ${result}. Welche Zahl ist gesucht?`,
          [num("Gesuchte Zahl / Kante:", x, "", 0)],
          "Mache die beiden Multiplikationen durch Division rückgängig.",
          `${result} : ${b} = ${a * x}; ${a * x} : ${a} = ${x}. Probe: ${a} · ${b} · ${x} = ${result}.`,
          `Gesucht ist ${x}${"."}`,
          { a, b, x, result },
        );
      },
    },
  ],
});

export const STAGE = makeStage(
  7,
  "Zahlenrätsel und fehlende Quadermaße mit der Probe sichern",
  "#a16207",
  "x",
  [volumen],
);
