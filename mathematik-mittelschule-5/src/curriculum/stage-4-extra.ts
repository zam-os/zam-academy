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
import { choiceField as pick, numberField as num } from "./helpers";

const units = ["mm²", "cm²", "dm²", "m²"];
export const einheiten = makeLesson(4, 4, null, {
  id: "fl-flaecheneinheiten",
  title: "4.4 Flächeneinheiten umrechnen",
  subtitle: "Quadratmillimeter bis Quadratmeter",
  whyItMatters:
    "Zwei Flächen kannst du erst vergleichen oder addieren, wenn sie in derselben Einheit stehen.",
  explanationHtml: `<p>Ein Flächeninhalt zählt Einheitsquadrate. Bei <strong>mm², cm², dm² und m²</strong> ist der Schritt zur Nachbareinheit immer der Faktor 100. Denn ein Quadrat von 1 dm Seitenlänge ist 10 cm lang und 10 cm breit: Darin liegen 100 Quadrate von 1 cm².</p><div class="example">3 m² = 300 dm². Umgekehrt sind 450 cm² = 4 dm² 50 cm². Für die Summe 2 dm² + 75 cm² rechnest du zuerst 2 dm² = 200 cm² und erhältst 275 cm².</div><p>Eine Briefmarke misst du eher in cm², ein Zimmer in m². Schätze zuerst: Ein Zimmer von 20 m² kann nicht nur 200 cm² groß sein.</p><div class="merke"><strong>Merke:</strong> Zur kleineren Nachbareinheit mal 100, zur größeren durch 100. Bei Längen sind es dagegen 10.</div>`,
  formulas: [
    {
      name: "Flächenstufen",
      html: "1 m² = 100 dm²; 1 dm² = 100 cm²; 1 cm² = 100 mm²",
      quantities: "Eine Stufe bedeutet zehn Reihen mit je zehn Quadraten.",
    },
  ],
  quiz: {
    question: "Wie viele cm² sind 3 dm²?",
    options: ["300 cm²", "30 cm²", "3.000 cm²"],
    correctIndex: 0,
    explanation: "Je dm² sind es 100 cm², also 3 · 100 = 300.",
  },
  lab: lab(
    "area-units-ms",
    "Hundert kleine Quadrate",
    "Wähle eine große Einheit und ihre kleine Nachbareinheit. Das Raster zeigt die Umrechnung eines Einheitsquadrats.",
    [
      r("amount", "Maßzahl", 1, 10, 1),
      c("unit", "Von", ["cm² nach mm²", "dm² nach cm²", "m² nach dm²"]),
    ],
    [
      o(
        "wert",
        "In der kleineren Einheit",
        (v) => `${v.amount * 100} ${units[v.unit]}`,
      ),
    ],
    [
      goal("cm", "Rechne 3 cm² in mm² um.", { amount: 3, unit: 0 }),
      goal("dm", "Rechne 5 dm² in cm² um.", { amount: 5, unit: 1 }),
      goal("m", "Rechne 2 m² in dm² um.", { amount: 2, unit: 2 }),
    ],
  ),
  exercises: [
    {
      id: "nachbar",
      make: (rng, level) => {
        if (level === 2) {
          const [big, small, whole, piece, name] = rng.pick([
              [
                "m²",
                "dm²",
                "Ein Stoff ist",
                "Tücher geschnitten, jedes",
                "Tücher",
              ],
              [
                "dm²",
                "cm²",
                "Ein Stück Karton ist",
                "Karten geschnitten, jede",
                "Karten",
              ],
              [
                "cm²",
                "mm²",
                "Ein Stück Folie ist",
                "Plättchen geschnitten, jedes",
                "Plättchen",
              ],
            ] as const),
            amount = rng.int(2, 9),
            each = rng.pick([4, 5, 10, 20, 25]),
            all = amount * 100;
          return task(
            level,
            "",
            `${whole} ${amount} ${big} groß. Daraus werden ohne Rest ${piece} ${each} ${small} groß. Wie viele ${name} sind das?`,
            [
              num(`${name}:`, all / each, "", 0, {
                slips: [
                  {
                    value: (amount * 10) / each,
                    hint: "Bei Flächen hat jede Stufe den Faktor 100, nicht 10.",
                  },
                  {
                    value: all,
                    hint: `So viele ${small} sind es zusammen. Teile noch durch die Größe von einem Stück.`,
                  },
                ],
              }),
            ],
            `Rechne zuerst die ganze Fläche in ${small} um. Wie oft passt dann ein Stück hinein?`,
            `${amount} ${big} = ${all} ${small}. ${all} : ${each} = ${all / each}.`,
            `Es sind ${all / each} ${name}.`,
            { amount, each },
          );
        }
        const k = rng.int(0, 2),
          amount = rng.int(2, 45);
        return task(
          level,
          `Rechne ${amount} ${units[k + 1]} in die kleine Nachbareinheit ${units[k]} um.`,
          "",
          [
            num("Fläche:", amount * 100, units[k], 0, {
              slips: [
                {
                  value: amount * 10,
                  hint: "Bei Flächen hat jede Stufe den Faktor 100, nicht 10.",
                },
              ],
            }),
          ],
          "Je Stufe zur kleineren Einheit mal 100.",
          `${amount} · 100 = ${fmt(amount * 100, 0)}.`,
          `${fmt(amount * 100, 0)} ${units[k]}.`,
          { amount, k },
        );
      },
    },
    {
      id: "grosse-einheit",
      make: (rng, level) => {
        if (level === 2) {
          // Three units side by side; the biggest number is not the biggest area.
          const k = rng.int(0, 1),
            [small, middle, big] = units.slice(k, k + 3),
            whole = rng.int(2, 8);
          const [one, two] = rng.shuffle([-40, -30, -20, -10, 10, 20, 30, 40]);
          const sizes = [whole * 100, whole * 100 + one, whole * 100 + two];
          const names = [
            `${whole} ${big}`,
            `${fmt(sizes[1], 0)} ${middle}`,
            `${fmt(sizes[2] * 100, 0)} ${small}`,
          ];
          const most = Math.max(...sizes),
            least = Math.min(...sizes);
          return task(
            level,
            "",
            `Drei ${k ? "Platten" : "Karten"} sind ${names[0]}, ${names[1]} und ${names[2]} groß. Welche ist am größten? Und um wie viele ${middle} ist sie größer als die kleinste?`,
            [
              pick("Am größten ist die mit", names, sizes.indexOf(most)),
              num("Unterschied:", most - least, middle, 0, {
                slips: [
                  {
                    value: most,
                    hint: "So groß ist die größte. Ziehe noch die kleinste davon ab.",
                  },
                ],
              }),
            ],
            `Rechne alle drei Flächen in ${middle} um. Jede Stufe hat den Faktor 100.`,
            `${names[0]} = ${fmt(sizes[0], 0)} ${middle} und ${names[2]} = ${fmt(sizes[2], 0)} ${middle}. ${fmt(most, 0)} − ${fmt(least, 0)} = ${most - least}.`,
            `Am größten ist die mit ${names[sizes.indexOf(most)]}, der Unterschied ist ${most - least} ${middle}.`,
            { most, least },
          );
        }
        const k = rng.int(0, 2),
          amount = rng.int(2, 40);
        return task(
          level,
          `Eine Fläche ist ${fmt(amount * 100, 0)} ${units[k]} groß. Gib ihren Inhalt in der großen Nachbareinheit ${units[k + 1]} an.`,
          "",
          [num("Fläche:", amount, units[k + 1], 0)],
          "Je Stufe zur größeren Einheit durch 100.",
          `${fmt(amount * 100, 0)} : 100 = ${amount}.`,
          `${amount} ${units[k + 1]}.`,
          { amount, k },
        );
      },
    },
  ],
});
