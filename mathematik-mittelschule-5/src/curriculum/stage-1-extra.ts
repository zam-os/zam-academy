import { fmt } from "../exercises/format";
import {
  choice as c,
  keep,
  lab,
  makeLesson,
  output as o,
  range as r,
  task,
} from "./builders";
import { goal } from "./extra-helpers";
import { numberField as num } from "./helpers";

const n = (x: number) => fmt(x, 0);
export const folgen = makeLesson(1, 8, 1, {
  id: "nz-folgen",
  title: "1.8 Zahlenfolgen untersuchen",
  subtitle: "Gleiche Schritte erkennen und eigene Folgen bilden",
  whyItMatters:
    "Mit einer Regel beschreibst du viele Zahlen auf einmal. Prüfe die Regel an jedem Übergang.",
  explanationHtml: `<p>Bei einer Zahlenfolge stehen Zahlen in einer festen Reihenfolge. Prüfe, ob bei <strong>jedem Schritt dieselbe Zahl addiert oder subtrahiert</strong> wird. Manchmal wird jedes Mal mit derselben Zahl multipliziert. Sage deine Regel mit Worten und teste sie an allen gegebenen Übergängen.</p><div class="example">980, 995, 1.010, 1.025: Die Differenz ist immer 15. Danach kommen 1.040 und 1.055. Bei 3, 6, 12, 24 wird dagegen immer verdoppelt; danach kommt 48.</div><p>Denke dir selbst einen Startwert und eine Regel aus. Eine endliche Liste kann mehrere Fortsetzungen haben. In einer Aufgabe mit der Vorgabe „immer derselbe Summand“ muss deine Regel diese Vorgabe erfüllen.</p><div class="merke"><strong>Merke:</strong> Nicht nur den ersten Schritt prüfen. Eine passende Regel erklärt jeden vorgegebenen Übergang.</div>`,
  formulas: [
    {
      name: "Gleichbleibender Schritt",
      html: "nächste Zahl = jetzige Zahl + Schritt",
      quantities: "Bei rückwärts laufenden Folgen wird der Schritt abgezogen.",
    },
  ],
  quiz: {
    question:
      "Welche Zahl folgt bei immer demselben Summanden auf 980, 995, 1.010, 1.025?",
    options: ["1.040", "1.035", "2.050"],
    correctIndex: 0,
    explanation: "Jeder Übergang bedeutet + 15. Also 1.025 + 15 = 1.040.",
  },
  lab: lab(
    "sequence",
    "Eine Regel, fünf Zahlen",
    "Ändere Start, Schritt und Regel. Vergleiche die fünf Folgenglieder.",
    [
      r("start", "Startzahl", 2, 1000, 10),
      r("step", "Schritt oder Faktor", 2, 100, 3),
      c("mode", "Regel", ["addieren", "multiplizieren"]),
    ],
    [
      o("folge", "Folge", (v) =>
        Array.from({ length: 5 }, (_, i) =>
          n(v.mode === 0 ? v.start + i * v.step : v.start * v.step ** i),
        ).join("; "),
      ),
    ],
    [
      goal("fuenfzehn", "Erzeuge 980; 995; 1.010; 1.025; 1.040.", {
        start: 980,
        step: 15,
        mode: 0,
      }),
      goal("verdoppeln", "Erzeuge 3; 6; 12; 24; 48.", {
        start: 3,
        step: 2,
        mode: 1,
      }),
      goal(
        "hunderter",
        "Beginne bei 500 und zähle in Hunderterschritten weiter.",
        { start: 500, step: 100, mode: 0 },
      ),
    ],
  ),
  exercises: [
    {
      id: "schritte",
      make: (rng, level) => {
        if (level === 2) {
          // Two numbers are missing between the ends: two gaps, but three steps.
          const step = rng.int(2, 13) * 10,
            low = rng.int(40, 180) * 5,
            down = rng.pick([true, false]);
          const at = (i: number) => low + (down ? 3 - i : i) * step;
          const sign = down ? "−" : "+",
            all = 3 * step;
          return task(
            level,
            "",
            `Bei dieser Folge ${down ? "wird bei jedem Schritt dieselbe Zahl abgezogen" : "kommt bei jedem Schritt dieselbe Zahl dazu"}: ${keep(`${n(at(0))}; ?; ?; ${n(at(3))}`)}. Welche beiden Zahlen fehlen?`,
            [
              num("Erste Lücke:", at(1), "", 0, {
                slips: [
                  {
                    value: at(0) + (at(3) - at(0)) / 2,
                    hint: "Es sind zwei Lücken, aber drei Schritte. Teile den Unterschied durch 3.",
                  },
                ],
              }),
              num("Zweite Lücke:", at(2), "", 0),
            ],
            "Wie groß ist der Unterschied zwischen der ersten und der letzten Zahl? Auf wie viele Schritte verteilt er sich?",
            `Von ${n(at(0))} bis ${n(at(3))} sind es ${n(all)}. Das sind drei Schritte: ${n(all)} : 3 = ${n(step)}. ${n(at(0))} ${sign} ${n(step)} = ${n(at(1))} und ${n(at(1))} ${sign} ${n(step)} = ${n(at(2))}.`,
            `Es fehlen ${n(at(1))} und ${n(at(2))}.`,
            { from: at(0), to: at(3), step },
          );
        }
        const start = rng.int(100, 900),
          step = rng.int(2, 19) * 5,
          backwards = rng.pick([true, false]);
        const a = backwards ? start + 5 * step : start,
          direction = backwards ? -1 : 1,
          result = a + 4 * step * direction;
        return task(
          level,
          `Immer derselbe Schritt: ${[0, 1, 2, 3].map((i) => n(a + i * step * direction)).join("; ")}; … Welche Zahl folgt?`,
          "",
          [num("Zahl:", result, "", 0)],
          "Bestimme die Differenz zweier Nachbarn und prüfe sie nochmals.",
          `Jeder Schritt bedeutet ${backwards ? "−" : "+"} ${n(step)}. Vom Start aus brauchst du vier Schritte.`,
          `Die gesuchte Zahl ist ${n(result)}.`,
          { start: a, step, direction, steps: 4 },
        );
      },
    },
    {
      id: "faktor",
      make: (rng, level) => {
        const start = rng.int(2, 8),
          factor = rng.int(2, 4);
        if (level === 2) {
          // The number of the figure is one more than the number of steps.
          const figure = rng.int(
              9 - 2 * factor > 3 ? 5 : 4,
              [0, 0, 7, 6, 5][factor],
            ),
            points = start * factor ** (figure - 1);
          return task(
            level,
            "",
            `Ein Muster beginnt mit ${start} Punkten in der ersten Figur. Jede nächste Figur hat ${keep(`${factor}-mal`)} so viele Punkte wie die vorige. Die wievielte Figur hat ${n(points)} Punkte?`,
            [
              num("Figur Nummer:", figure, "", 0, {
                slips: [
                  {
                    value: figure - 1,
                    hint: "So oft hast du malgenommen. Die erste Figur mit dem Startwert zählt auch mit.",
                  },
                ],
              }),
            ],
            `Schreibe die Punkte jeder Figur der Reihe nach auf, bis du bei ${n(points)} bist. Zähle dann die Figuren.`,
            `${Array.from({ length: figure }, (_, i) => n(start * factor ** i)).join(" → ")}. Das sind ${figure} Figuren.`,
            `Es ist Figur Nummer ${figure}.`,
            { start, factor, figure },
          );
        }
        const count = 3,
          result = start * factor ** count;
        return task(
          level,
          `Die Folge wird immer mit derselben Zahl multipliziert: ${start}; ${start * factor}; ${start * factor * factor}; … Welche Zahl folgt?`,
          "",
          [num("Zahl:", result, "", 0)],
          "Womit wird jede Zahl multipliziert, damit die nächste herauskommt?",
          `${count} Schritte: ${Array.from({ length: count + 1 }, (_, i) => n(start * factor ** i)).join(" → ")}.`,
          `Die nächste Zahl ist ${n(result)}.`,
          { start, factor, steps: count },
        );
      },
    },
  ],
});

export const regeln = makeLesson(1, 9, 2, {
  id: "nz-rechenregeln",
  title: "1.9 Rechenregeln und Rechenvorteile",
  subtitle: "Klammern, Punkt vor Strich, Vertauschen und Verbinden",
  whyItMatters:
    "Die Reihenfolge verhindert Missverständnisse. Passendes Zusammenfassen macht Kopfrechnen leichter.",
  explanationHtml: `<p>Rechne zuerst <strong>Klammern</strong>, dann Multiplikation und Division, zuletzt Addition und Subtraktion. Gleichrangige Rechnungen bearbeitest du von links nach rechts.</p><p>Beim Addieren und Multiplizieren darfst du Zahlen vertauschen (Kommutativgesetz) und anders zusammenfassen (Assoziativgesetz). Das gilt nicht allgemein für Subtraktion und Division.</p><div class="example">2 + 3 · 4 = 2 + 12 = 14. Mit Klammer: (2 + 3) · 4 = 20. Ein Rechenvorteil: 25 + 37 + 75 = (25 + 75) + 37 = 137. Und 25 · 3 · 4 = (25 · 4) · 3 = 300.</div><div class="merke"><strong>Merke:</strong> Klammer vor Punkt vor Strich. Vertauschen und Verbinden helfen bei Plus und Mal, nicht beliebig bei Minus und Geteilt.</div>`,
  formulas: [
    {
      name: "Reihenfolge",
      html: "Klammer → Punkt → Strich",
      quantities: "Bei gleichem Rang von links nach rechts.",
    },
    {
      name: "Rechenvorteil",
      html: "a + b = b + a; (a + b) + c = a + (b + c)",
      quantities: "Beide Gesetze gelten auch für Multiplikation.",
    },
  ],
  quiz: {
    question: "Was ergibt 8 + 2 · 5?",
    options: ["18", "50", "40"],
    correctIndex: 0,
    explanation: "Zuerst 2 · 5 = 10, dann 8 + 10 = 18.",
  },
  lab: lab(
    "order",
    "Eine Klammer verändert den Wert",
    "Vergleiche dieselben drei Zahlen mit und ohne Klammer.",
    [
      r("a", "a", 1, 20, 3),
      r("b", "b", 1, 20, 4),
      r("c", "c", 2, 10, 2),
      c("mode", "Term", ["a + b · c", "(a + b) · c"]),
    ],
    [
      o("wert", "Termwert", (v) =>
        v.mode === 0 ? v.a + v.b * v.c : (v.a + v.b) * v.c,
      ),
    ],
    [
      goal("punkt", "Berechne 2 + 3 · 4 ohne Klammer.", {
        a: 2,
        b: 3,
        c: 4,
        mode: 0,
      }),
      goal("klammer", "Berechne (2 + 3) · 4.", { a: 2, b: 3, c: 4, mode: 1 }),
      goal("dreissig", "Stelle 10 + 5 · 4 ein: Der Wert ist 30.", {
        a: 10,
        b: 5,
        c: 4,
        mode: 0,
      }),
    ],
  ),
  exercises: [
    {
      id: "reihenfolge",
      make: (rng, level) => {
        const a = rng.int(2, 15),
          b = rng.int(2, 12);
        if (level === 2) {
          const times = rng.int(3, 9),
            first = (a + b) * times,
            second = a + b * times;
          return task(
            level,
            "",
            `Um wie viel ist der Wert von ${keep(`(${a} + ${b}) · ${times}`)} größer als der Wert von ${keep(`${a} + ${b} · ${times}`)}?`,
            [
              num("Unterschied:", first - second, "", 0, {
                slips: [
                  {
                    value: 0,
                    hint: "Die Klammer ändert die Reihenfolge. Ohne Klammer rechnest du zuerst Mal.",
                  },
                  {
                    value: first,
                    hint: "Das ist der Wert mit Klammer. Ziehe noch den Wert ohne Klammer ab.",
                  },
                  {
                    value: second,
                    hint: "Das ist der Wert ohne Klammer. Rechne auch den Term mit Klammer aus.",
                  },
                ],
              }),
            ],
            "Rechne beide Terme einzeln aus. Was kommt jeweils zuerst dran? Dann subtrahierst du.",
            `Mit Klammer: ${a + b} · ${times} = ${first}. Ohne Klammer: ${b} · ${times} = ${b * times} und ${a} + ${b * times} = ${second}. ${first} − ${second} = ${first - second}.`,
            `Er ist um ${first - second} größer.`,
            { a, b, c: times },
          );
        }
        const c0 = rng.int(2, 9),
          answer = a + b * c0;
        return task(
          level,
          `Berechne den Term ${a} + ${b} · ${c0}. Achte auf die Reihenfolge.`,
          "",
          [
            num("Ergebnis:", answer, "", 0, {
              slips: [
                {
                  value: (a + b) * c0,
                  hint: "Prüfe, ob die Klammer nur eine Zahl oder die ganze Summe vervielfacht.",
                },
              ],
            }),
          ],
          "Klammer zuerst, dann Mal, dann Plus.",
          `Zuerst ${b} · ${c0} = ${b * c0}. Dann ${a} dazu.`,
          `Das Ergebnis ist ${answer}.`,
          { a, b, c: c0 },
        );
      },
    },
    {
      id: "vorteil",
      make: (rng, level) => {
        if (level === 2) {
          // The round product hides in the first and the last number.
          const [shelves, lamps] = rng.pick([
              [2, 50],
              [4, 25],
              [5, 20],
              [4, 250],
              [8, 125],
            ] as const),
            boxes = rng.pick([13, 14, 17, 18, 19, 23, 24, 27, 29, 32, 36, 37]),
            round = shelves * lamps;
          return task(
            level,
            "",
            `In einer Halle stehen ${shelves} Regale mit je ${boxes} Kartons. In jedem Karton liegen ${lamps} Lampen. Wie viele Lampen sind das zusammen? Rechne geschickt im Kopf.`,
            [
              num("Lampen:", round * boxes, "", 0, {
                slips: [
                  {
                    value: boxes * lamps,
                    hint: `So viele Lampen liegen in einem Regal. Es sind ${shelves} Regale.`,
                  },
                  {
                    value: shelves * boxes,
                    hint: `So viele Kartons sind es. In jedem liegen ${lamps} Lampen.`,
                  },
                ],
              }),
            ],
            "Du multiplizierst drei Zahlen und darfst sie vertauschen. Welche zwei ergeben zusammen 100 oder 1.000?",
            `${shelves} · ${lamps} = ${n(round)}. Dann ${n(round)} · ${boxes} = ${n(round * boxes)}.`,
            `Es sind ${n(round * boxes)} Lampen.`,
            { shelves, boxes, lamps },
          );
        }
        const a = rng.int(15, 85),
          b = 100 - a,
          c0 = rng.int(13, 67),
          result = 100 + c0;
        return task(
          level,
          `Rechne geschickt im Kopf: ${a} + ${c0} + ${b}. Welche beiden Zahlen fasst du zuerst zusammen?`,
          "",
          [num("Gesamtzahl:", result, "", 0)],
          "Fasse die beiden Zahlen zusammen, die 100 ergeben.",
          `${a} + ${b} = 100. Dazu ${c0}.`,
          `Es sind ${n(result)}.`,
          { a, b, c: c0 },
        );
      },
    },
  ],
});
