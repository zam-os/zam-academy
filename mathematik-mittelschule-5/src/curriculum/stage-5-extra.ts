import { fmt } from "../exercises/format";
import {
  choice as c,
  lab,
  makeLesson,
  output as o,
  range as r,
  task,
} from "./builders";
import { goal } from "./extra-helpers";
import { numberField as num } from "./helpers";

const fractions = ["¼", "½", "¾"];
const amounts = [250, 500, 750];
export const schreibweisen = makeLesson(5, 5, null, {
  id: "gr-alltagsbrueche",
  title: "5.5 Alltagsbrüche und Kommaschreibweise",
  subtitle: "Viertel, Halbe und Dreiviertel; Kommas bei Geld und Länge",
  whyItMatters:
    "Du liest ½ l im Rezept, ¾ h im Zeitplan und 1,05 m auf einem Maßband. Dafür brauchst du noch keine allgemeinen Bruchrechenregeln.",
  explanationHtml: `<p><strong>½</strong> ist die Hälfte, <strong>¼</strong> ein Viertel und <strong>¾</strong> sind drei Viertel eines Ganzen. Teile das Ganze in zwei oder vier gleich große Teile. ½ kg = 500 g, ¼ l = 250 ml und ¾ h = 45 min. 1 ½ l sind ein ganzer Liter und ein halber Liter, also 1.500 ml.</p><p>Bei <strong>Geldwerten und Längen</strong> nutzt du auch das Komma. 2,49 € sind 2 € 49 ct. 1,05 m sind 1 m 5 cm. Dabei stehen die Cent beziehungsweise Zentimeter auf zwei Stellen: 1,5 m = 1,50 m = 1 m 50 cm.</p><div class="example">3,75 m = 3 m 75 cm = 375 cm = 3 ¾ m. Eine halbe Stunde sind 30 min; eine Dreiviertelstunde sind 45 min.</div><div class="merke"><strong>Merke:</strong> Das Ganze legt fest, wie groß ein Viertel ist. Eine Viertelstunde hat 15 min, ein Viertelliter 250 ml.</div>`,
  formulas: [
    {
      name: "Feste Alltagsbrüche",
      html: "¼ h = 15 min; ½ h = 30 min; ¾ h = 45 min",
      quantities: "Eine Stunde hat 60 Minuten, ein Liter 1.000 Milliliter.",
    },
    {
      name: "Komma",
      html: "1,05 m = 105 cm; 2,49 € = 249 ct",
      quantities: "Geld und Länge: Stelle und Einheit beachten.",
    },
  ],
  quiz: {
    question: "Wie viele Minuten sind eine Dreiviertelstunde?",
    options: ["45 min", "75 min", "40 min"],
    correctIndex: 0,
    explanation:
      "Eine Stunde hat 60 Minuten. Ein Viertel sind 15, drei Viertel 45 Minuten.",
  },
  lab: lab(
    "everyday-parts",
    "Gleicher Anteil, andere Einheit",
    "Wähle Viertel, Hälfte oder Dreiviertel und das Ganze. Vergleiche die Werte.",
    [
      c("part", "Anteil", fractions),
      c("kind", "Ganzes", ["1 Liter", "1 Kilogramm", "1 Stunde"]),
      r("whole", "Zusätzliche Ganze", 0, 3, 0),
    ],
    [
      o(
        "wert",
        "In kleiner Einheit",
        (v) =>
          `${v.kind === 2 ? v.whole * 60 + (v.part + 1) * 15 : v.whole * 1000 + amounts[v.part]} ${v.kind === 2 ? "min" : v.kind === 1 ? "g" : "ml"}`,
      ),
    ],
    [
      goal("halb-liter", "Stelle einen halben Liter ein.", {
        part: 1,
        kind: 0,
        whole: 0,
      }),
      goal("dreiviertel", "Stelle eine Dreiviertelstunde ein.", {
        part: 2,
        kind: 2,
        whole: 0,
      }),
      goal("eineinhalb", "Stelle eineinhalb Kilogramm ein.", {
        part: 1,
        kind: 1,
        whole: 1,
      }),
    ],
  ),
  exercises: [
    {
      id: "anteile",
      make: (rng, level) => {
        if (level === 2) {
          // Counted in quarters: the whole is a mixed number, no part is left over.
          const [all, each] = rng.pick([
            [5, 1],
            [6, 1],
            [7, 1],
            [9, 1],
            [10, 1],
            [11, 1],
            [6, 2],
            [10, 2],
            [14, 2],
            [6, 3],
            [9, 3],
            [15, 3],
          ] as const);
          const k = rng.int(0, 2),
            big = ["l", "kg", "h"][k],
            small = ["ml", "g", "min"][k],
            unit = k === 2 ? 60 : 1000,
            name = ["Gläser", "Tüten", "Übungen"][k];
          const mixed = `${Math.floor(all / 4)}\u00a0${fractions[(all % 4) - 1]}\u00a0${big}`,
            part = `${fractions[each - 1]}\u00a0${big}`;
          const total = (all * unit) / 4,
            one = (each * unit) / 4;
          return task(
            level,
            "",
            [
              `In einem Krug sind ${mixed} Saft. In jedes Glas kommt genau ${part}. Wie viele Gläser kannst du füllen?`,
              `Du füllst ${mixed} Nüsse in Tüten. In jede Tüte kommt genau ${part}. Wie viele Tüten werden voll?`,
              `Ein Training dauert ${mixed}. Jede Übung dauert ${part}. Wie viele Übungen passen hinein?`,
            ][k],
            [
              num(`${name}:`, all / each, "", 0, {
                slips: [
                  {
                    value: all,
                    hint: `So viele Viertel sind es. ${each === 1 ? "" : `In ${part} stecken aber ${each} Viertel.`}`,
                  },
                ],
              }),
            ],
            `Rechne beide Angaben in ${small} um. Wie oft passt dann die kleine in die große?`,
            `${mixed} = ${fmt(total, 0)} ${small} und ${part} = ${fmt(one, 0)} ${small}. ${fmt(total, 0)} : ${fmt(one, 0)} = ${all / each}.`,
            `Es sind ${all / each} ${name}.`,
            { all, each, k },
          );
        }
        const p = rng.int(0, 2),
          k = rng.int(0, 2),
          big = ["l", "kg", "h"][k],
          small = ["ml", "g", "min"][k],
          unit = k === 2 ? 60 : 1000,
          value = (unit * (p + 1)) / 4;
        return task(
          level,
          `Schreibe ${fractions[p]} ${big} in der kleineren Einheit ${small}.`,
          "",
          [num("Betrag:", value, small, 0)],
          "Teile ein Ganzes in vier gleich große Teile.",
          `${fmt(unit, 0)} : 4 = ${unit / 4}. ${p ? `${p + 1} solche Teile ergeben ${((p + 1) * unit) / 4}.` : "Das ist ein Teil."}`,
          `${fmt(value, 0)} ${small}.`,
          { p, k, whole: 0 },
        );
      },
    },
    {
      id: "komma",
      make: (rng, level) => {
        if (level === 2) {
          // "2,4 m" and "2 m 4 cm" look alike, but 2,4 m are 2 m 40 cm.
          const whole = rng.int(1, 9),
            tenth = rng.int(1, 9);
          return task(
            level,
            "",
            `Auf einem Zettel steht ${whole},${tenth} m, auf einem anderen ${whole} m ${tenth} cm. Um wie viel ist die erste Länge größer? Antworte in cm.`,
            [
              num("Unterschied:", 9 * tenth, "cm", 0, {
                slips: [
                  {
                    value: 0,
                    hint: `Die Angaben sehen nur ähnlich aus. Schreibe ${whole},${tenth} m zuerst mit zwei Stellen nach dem Komma.`,
                  },
                ],
              }),
            ],
            `Ergänze bei ${whole},${tenth} m eine Null: Nach dem Komma stehen die Zentimeter auf zwei Stellen.`,
            `${whole},${tenth} m = ${whole},${tenth}0 m = ${whole} m ${tenth}0 cm. ${tenth}0 cm − ${tenth} cm = ${9 * tenth} cm.`,
            `Sie ist um ${9 * tenth} cm größer.`,
            { whole, tenth },
          );
        }
        const whole = rng.int(1, 8),
          small = rng.int(1, 99),
          money = rng.pick([true, false]),
          bigUnit = money ? "€" : "m",
          smallUnit = money ? "ct" : "cm",
          total = whole * 100 + small;
        return task(
          level,
          `Schreibe ${whole} ${bigUnit} ${small} ${smallUnit} mit Komma in ${bigUnit}.`,
          "",
          [num("Betrag:", total / 100, bigUnit, 2)],
          "Ein Euro hat 100 Cent, ein Meter 100 Zentimeter.",
          `${whole} · 100 + ${small} = ${total} ${smallUnit}. Die kleine Einheit steht auf zwei Nachkommastellen.`,
          `${fmt(total / 100, 2)} ${bigUnit}.`,
          { whole, small },
        );
      },
    },
  ],
});
