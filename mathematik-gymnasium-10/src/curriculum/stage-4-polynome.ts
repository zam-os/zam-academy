import { fmt } from "../exercises/format";
import type { LabDefinition, LabGoal } from "../model/types";
import {
  Q,
  exercises,
  formula,
  goals,
  lesson,
  practice,
  range,
} from "./builders";
import { choiceField, exactNumber, type NumericalSlip } from "./helpers";

export const factored = (
  x: number,
  a: number,
  r: number,
  s: number,
  m: number,
  n: number,
) => a * (x - r) ** m * (x - s) ** n;
export const mixed = (x: number, q: number, l: number, d: number) =>
  x ** 3 + q * x ** 2 + l * x + d;

const endDirection = (direction: -1 | 1, degree: number, a: number) =>
  direction ** degree * a > 0 ? "+∞" : "−∞";

const factorLab = (tasks: LabGoal[]): LabDefinition => ({
  kind: "factor",
  title: "Graph, Faktoren und Vorzeichen",
  intro:
    "Ziehe die linke oder rechte Nullstelle entlang der Achse oder ändere ihre Vielfachheiten. Lass sie zusammenfallen und prüfe, ob der Graph dann die Achse durchquert.",
  params: [
    range("r", "Erste Nullstelle r", -3, 0, -2),
    range("s", "Zweite Nullstelle s", 0, 3, 1),
    range("m", "Vielfachheit bei r", 1, 3, 1),
    range("n", "Vielfachheit bei s", 1, 3, 1),
    {
      type: "choice",
      key: "a",
      label: "Leitkoeffizient",
      value: 1,
      options: [
        { value: 1, label: "+1" },
        { value: -1, label: "−1" },
        { value: 2, label: "+2" },
        { value: -2, label: "−2" },
      ],
    },
  ],
  readouts: [
    {
      key: "degree",
      label: "Grad",
      emphasis: true,
      compute: ({ m, n }) => m + n,
    },
    {
      key: "intercept",
      label: "y-Achsenabschnitt",
      compute: ({ a, r, s, m, n }) => factored(0, a, r, s, m, n),
    },
    {
      key: "ends",
      label: "Links / rechts",
      compute: ({ a, m, n }) =>
        `${endDirection(-1, m + n, a)} / ${endDirection(1, m + n, a)}`,
    },
    {
      key: "r",
      label: "Verhalten bei r",
      compute: ({ r, s, m, n }) =>
        (r === s ? m + n : m) % 2
          ? "Schnitt mit der x-Achse"
          : "Berührung der x-Achse",
    },
    {
      key: "s",
      label: "Verhalten bei s",
      compute: ({ r, s, m, n }) =>
        (r === s ? m + n : n) % 2
          ? "Schnitt mit der x-Achse"
          : "Berührung der x-Achse",
    },
  ],
  goals: tasks,
});

const symLab: LabDefinition = {
  kind: "symmetry",
  title: "Beim Spiegeln vergleichen",
  intro:
    "Ziehe x und vergleiche f(x) mit f(−x). Die gestrichelte Kurve zeigt den an der y-Achse gespiegelten Graphen.",
  params: [
    range("x", "Vergleichsstelle x", 0, 3, 1, 0.1),
    range("q", "Faktor von x²", -3, 3, 2),
    range("l", "Faktor von x", -3, 3, 1),
    range("d", "Konstante", -3, 3, 1),
  ],
  readouts: [
    {
      key: "fx",
      label: "f(x)",
      digits: 2,
      compute: ({ x, q, l, d }) => mixed(x, q, l, d),
    },
    {
      key: "flip",
      label: "f(−x)",
      digits: 2,
      compute: ({ x, q, l, d }) => mixed(-x, q, l, d),
    },
    {
      key: "sum",
      label: "f(x) + f(−x)",
      digits: 2,
      emphasis: true,
      compute: ({ x, q, l, d }) => mixed(x, q, l, d) + mixed(-x, q, l, d),
    },
  ],
  goals: goals(
    [
      "Entferne x²-Term und Konstante. Prüfe bei x = 2 das passende Punktepaar.",
      ({ q, d, x }) => q === 0 && d === 0 && x === 2,
    ],
    [
      "Widerlege Punktsymmetrie schon bei x = 0 mit einer positiven Konstante.",
      ({ x, d }) => x === 0 && d > 0,
    ],
    [
      "Prüfe bei x = 2 mit q = 2, l = 0 und d = 0, dass beide Symmetrien scheitern.",
      ({ x, q, l, d }) => x === 2 && q === 2 && l === 0 && d === 0,
    ],
  ),
};

const leading = formula(
  "Leitglied",
  "f(x) = a<sub>n</sub> · x<sup>n</sup> + … + a<sub>0</sub>",
  "n = Grad, aₙ ≠ 0; das Leitglied bestimmt das Verhalten für große |x|",
);
const multiplicity = formula(
  "Vielfachheit",
  "f(x) = (x − r)<sup>k</sup> · g(x), g(r) ≠ 0",
  "Gerades k: Berührung, ungerades k: Vorzeichenwechsel",
);
const sym = formula(
  "Symmetrieprüfung",
  "f(−x) = f(x) oder f(−x) = −f(x)",
  "Erste Gleichung: y-Achse. Zweite Gleichung: Koordinatenursprung. Jeweils für alle x prüfen.",
);
const value = (label: string, answer: number, ...slips: NumericalSlip[]) =>
  exactNumber(label, answer, "", 0, ...slips);

export const POLYNOMIALS = [
  lesson(
    "grad-und-endverhalten",
    "Grad und Verhalten im Unendlichen",
    "Leitglied und Graphenränder verbinden",
    "Der Grad verrät, wie sich die beiden Enden eines Polynomgraphen verhalten.",
    "Eine ganzrationale Funktion ist eine Summe von Potenzen mit nicht negativen ganzzahligen Exponenten. Die größte tatsächlich vorkommende Potenz ist der Grad. Für große |x| beherrscht das Leitglied mit seinem Vorzeichen den Verlauf. Bei geradem Grad weisen beide Enden in dieselbe Richtung, bei ungeradem in entgegengesetzte Richtungen. In Produktform addierst du die Grade der Faktoren und multiplizierst ihre Leitkoeffizienten.",
    "f(x) = −2 · (x − 1)² · (x + 3) hat Grad 3 und Leitkoeffizient −2. Daher strebt der Graph links nach +∞ und rechts nach −∞. Zwei entgegengesetzte Enden zeigen einen ungeraden Grad, legen aber keine bestimmte Gradzahl fest. <strong>Vom Graphen zum Term:</strong> Ein Graph berührt bei x = 1 die x-Achse, schneidet sie bei x = −2 und hat f(0) = 4. Ein Term kleinsten möglichen Grades ist a · (x − 1)² · (x + 2). Aus f(0) = 2a folgt a = 2. Stelle im Labor beide Nullstellen und ihre Vielfachheiten ein und vergleiche den y-Achsenabschnitt.",
    "Bestimme das Leitglied zuerst. Achte links zusätzlich darauf, ob der Grad gerade oder ungerade ist.",
    [leading],
    Q(
      "Welche Endrichtungen hat −x⁴ + 8x²?",
      "Links −∞ und rechts −∞",
      "Links +∞ und rechts −∞",
      "Links +∞ und rechts +∞",
      "Das negative Leitglied −x⁴ bleibt auf beiden Seiten negativ.",
    ),
    factorLab(
      goals(
        [
          "Erzeuge Grad 3 mit positivem Leitkoeffizienten.",
          ({ m, n, a }) => m + n === 3 && a > 0,
        ],
        [
          "Beide Enden sollen nach unten gehen.",
          ({ m, n, a }) => (m + n) % 2 === 0 && a < 0,
        ],
        [
          "Erzeuge den Graphen kleinsten Grades mit Schnitt bei −2, Berührung bei 1 und y-Achsenabschnitt 4.",
          ({ r, s, m, n, a }) =>
            r === -2 && s === 1 && m === 1 && n === 2 && a === 2,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const m = rng.int(1, 4),
          n = rng.int(1, 3),
          a = rng.sign() * rng.int(2, 6);
        return practice(
          level,
          `Welchen Grad hat f(x) = ${fmt(a)} · x<sup>${m + n}</sup> + 4x − 1?`,
          `Ein Graph hat Term ${fmt(a)} · (x − 1)${m === 1 ? "" : `<sup>${m}</sup>`} · (x + 2)${n === 1 ? "" : `<sup>${n}</sup>`}. Gib seinen Grad an und entscheide, wohin er rechts strebt.`,
          [
            value("Grad =", m + n, [
              level === 1 ? 1 : Math.max(m, n),
              level === 1
                ? "Der lineare Term hat nicht den höchsten Exponenten. Vergleiche alle Potenzen."
                : "Beim Multiplizieren der Faktoren addierst du die Exponenten der Leitglieder.",
            ]),
            ...(level === 1
              ? []
              : [
                  choiceField("Rechts", ["+∞", "−∞"], a > 0 ? 0 : 1, {
                    [a > 0 ? "−∞" : "+∞"]:
                      "Rechts ist x positiv. Das Vorzeichen des Leitkoeffizienten bestimmt die Endrichtung.",
                  }),
                ]),
          ],
          "Multipliziere in Produktform die jeweils höchsten Potenzen. Rechts ist x positiv.",
          `Das Leitglied ist ${fmt(a)} · x<sup>${m + n}</sup>.`,
          `Grad ${m + n}${level === 1 ? "" : `; rechts ${endDirection(1, m + n, a)}`}.`,
        );
      },
      (rng, level) => {
        const degree = rng.int(2, 7),
          sign = rng.sign();
        const left = endDirection(-1, degree, sign),
          right = endDirection(1, degree, sign);
        return practice(
          level,
          `Bestimme die linke Endrichtung für ${fmt(sign * 2)} · x<sup>${degree}</sup> + 3x.`,
          `Der Graph eines Polynoms geht links nach ${left} und rechts nach ${right}. Welche Information über den Grad folgt daraus?`,
          [
            level === 1
              ? choiceField("Links", ["+∞", "−∞"], left === "+∞" ? 0 : 1, {
                  [left === "+∞" ? "−∞" : "+∞"]:
                    degree % 2
                      ? "Links ist x negativ. Eine ungerade Potenz ist dort ebenfalls negativ."
                      : "Eine gerade Potenz ist auch links positiv. Verwende dann das Vorzeichen des Leitkoeffizienten.",
                })
              : choiceField(
                  "Grad",
                  ["Gerade", "Ungerade", "Immer genau 2"],
                  degree % 2,
                  {
                    [degree % 2 ? "Gerade" : "Ungerade"]:
                      degree % 2
                        ? "Die Enden zeigen in entgegengesetzte Richtungen. Das Leitglied muss beim Vorzeichenwechsel von x sein Vorzeichen ändern."
                        : "Die Enden zeigen in dieselbe Richtung. Das Leitglied behält sein Vorzeichen.",
                    "Immer genau 2":
                      "Die Enden verraten nur, ob der Grad gerade oder ungerade ist. Verschiedene Grade können dieselben Endrichtungen haben.",
                  },
                ),
          ],
          "Links ist x negativ. Gleiche Endrichtungen hängen mit einer geraden Potenz zusammen.",
          `Die Endrichtungen sind ${left} und ${right}.`,
          level === 1
            ? left
            : `Der Grad ist ${degree % 2 ? "ungerade" : "gerade"}.`,
        );
      },
    ),
  ),
  lesson(
    "nullstellen",
    "Nullstellen und Vielfachheit",
    "Faktorisieren, substituieren und skizzieren",
    "Aus Nullstellen und ihrem Verhalten entsteht eine Skizze, die du mit dem Plotter im Labor prüfen kannst.",
    "Setze f(x) gleich null und zerlege in Faktoren. Ein Produkt ist null, sobald ein Faktor null ist. Ein Linearfaktor, der k-mal vorkommt, gibt der Nullstelle Vielfachheit k. Bei geradem k berührt der Graph die Achse, bei ungeradem k wechselt er die Seite. In einer biquadratischen Gleichung ersetze x² durch z ≥ 0. Löse quadratisch und setze für positives z beide Vorzeichen der Wurzel ein; für z = 0 ergibt sich nur x = 0.",
    "x⁴ − 5x² + 4 = 0 führt zu z² − 5z + 4 = (z − 1)(z − 4) = 0. Damit erhältst du x = −2, −1, 1 und 2. Alle vier Nullstellen sind einfach. Der Grad ist gerade, der Leitkoeffizient positiv, also gehen beide Enden nach oben. An jeder der vier einfachen Nullstellen wechselt das Vorzeichen. Von rechts nach links ergeben sich die Abschnitte positiv, negativ, positiv, negativ und positiv.",
    "Aus Grad, Leitkoeffizient, Nullstellen und Vielfachheiten skizzierst du die wesentlichen Graphenmerkmale.",
    [
      multiplicity,
      formula(
        "Biquadratisch lösen",
        "x⁴ + p · x² + q = 0 ⇒ z² + p · z + q = 0 mit z = x²",
        "Negative z liefern keine reellen x",
      ),
    ],
    Q(
      "Wie verhält sich (x − 2)² · (x + 1) bei x = 2?",
      "Der Graph berührt die x-Achse.",
      "Der Graph wechselt dort das Vorzeichen.",
      "x = 2 ist keine Nullstelle.",
      "Der Faktor (x − 2) tritt zweimal auf und ändert sein Vorzeichen als Quadrat nicht.",
    ),
    factorLab(
      goals(
        [
          "Erzeuge eine Berührung bei r und einen Vorzeichenwechsel bei s.",
          ({ r, s, m, n }) => r !== s && m === 2 && n === 1,
        ],
        [
          "Lass zwei einfache Nullstellen zu einer doppelten bei x = 0 zusammenfallen.",
          ({ r, s, m, n }) => r === 0 && s === 0 && m === 1 && n === 1,
        ],
        [
          "Erzeuge eine dreifache und eine doppelte Nullstelle an unterschiedlichen x-Stellen.",
          ({ r, s, m, n }) => r !== s && m === 3 && n === 2,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const r = rng.int(1, 5),
          s = r + rng.int(1, 3);
        return practice(
          level,
          `Gib die größere positive Nullstelle von (x² − ${r * r}) · (x² − ${s * s}) an.`,
          `Ein Graph hat Term x⁴ − ${r * r + s * s}x² + ${r * r * s * s}. Bestimme die kleinere und die größere positive Nullstelle und die Zahl aller reellen Nullstellen. Skizziere danach den Verlauf anhand der Nullstellen und des Leitglieds.`,
          level === 1
            ? [
                value("Größere =", s, [
                  s * s,
                  "Das ist der größere Wert für z. Für x ziehst du daraus die Wurzel.",
                ]),
              ]
            : [
                value("Kleinere =", r, [
                  r * r,
                  "Das ist der kleinere Wert für z. Für x ziehst du daraus die Wurzel.",
                ]),
                value("Größere =", s, [
                  s * s,
                  "Das ist der größere Wert für z. Für x ziehst du daraus die Wurzel.",
                ]),
                value("Anzahl =", 4, [
                  2,
                  "Jede positive Lösung für z ergibt zwei Werte für x, einen positiven und einen negativen.",
                ]),
              ],
          "Setze z = x². Jede positive Lösung für z ergibt zwei Lösungen für x.",
          `Die Gleichung für z faktorisiert zu (z − ${r * r})(z − ${s * s}) = 0.`,
          level === 1
            ? String(s)
            : `Positive Nullstellen ${r} und ${s}; insgesamt vier.`,
        );
      },
      (rng, level) => {
        const r = rng.int(1, 5),
          s = rng.int(2, 7),
          m = rng.int(2, 4);
        return practice(
          level,
          `Welche Vielfachheit hat die Nullstelle ${r} in (x − ${r})<sup>${m}</sup> · (x + ${s})?`,
          `Bei x = ${r} wechselt ein Graph des Terms (x − ${r})<sup>${m}</sup> · (x + ${s}) eventuell das Vorzeichen. Wähle das Verhalten und bestimme die andere Nullstelle.`,
          level === 1
            ? [
                value("Vielfachheit =", m, [
                  m + 1,
                  "Das ist der Gesamtgrad. Setze x an der gefragten Nullstelle ein: Nur der Faktor, der dort null wird, zählt für ihre Vielfachheit.",
                ]),
              ]
            : [
                choiceField(
                  "Bei der positiven Nullstelle",
                  ["Berührung", "Vorzeichenwechsel"],
                  m % 2,
                  {
                    [m % 2 ? "Berührung" : "Vorzeichenwechsel"]:
                      m % 2
                        ? "Der Faktor hat eine ungerade Potenz. Er wechselt sein Vorzeichen an der Nullstelle."
                        : "Die gerade Potenz behält ihr Vorzeichen auf beiden Seiten der Nullstelle.",
                  },
                ),
                value("Andere Nullstelle =", -s, [
                  s,
                  "Setze den zweiten Faktor x + s gleich null und löse mit dem Gegenzeichen.",
                ]),
              ],
          "Jeder Faktor liefert seine eigene Nullstelle; die Parität der Vielfachheit bestimmt das Vorzeichenverhalten.",
          `x − ${r} kommt ${m}-mal vor und x + ${s} einmal.`,
          level === 1
            ? String(m)
            : `${m % 2 ? "Vorzeichenwechsel" : "Berührung"} bei ${r}; weitere Nullstelle bei ${fmt(-s)}.`,
        );
      },
    ),
  ),
  lesson(
    "symmetrie",
    "Achsensymmetrie und Punktsymmetrie",
    "Potenzen und Vergleichswerte kontrollieren",
    "Mit Symmetrie musst du beim Zeichnen nur eine Hälfte des Graphen bestimmen.",
    "Setze −x ein und vergleiche. Haben alle vorkommenden Potenzen gerade Exponenten, einschließlich der Konstante x⁰, gilt f(−x) = f(x). Der Graph ist zur y-Achse symmetrisch. Haben alle vorkommenden Potenzen ungerade Exponenten, gilt f(−x) = −f(x), also Punktsymmetrie zum Ursprung. Gemischte gerade und ungerade Potenzen mit von null verschiedenen Koeffizienten erlauben keine dieser beiden Symmetrien. Die Nullfunktion erfüllt beide Bedingungen.",
    "Für f(x) = x³ − 2x ist f(−x) = −x³ + 2x = −f(x). Bei g(x) = x⁴ + 3 bleibt g(−x) = x⁴ + 3 gleich. Ein einziges Gegenbeispiel wie h(−1) ≠ −h(1) genügt zum Widerlegen, ein passendes Zahlenpaar reicht zum Beweisen nicht aus.",
    "Prüfe die Gleichung für alle x. Ein einzelner Testwert kann eine Symmetrie widerlegen.",
    [sym],
    Q(
      "Welche Symmetrie hat f(x) = x³ − 4x + 2 bezüglich y-Achse oder Ursprung?",
      "Keine von beiden",
      "Zur y-Achse",
      "Zum Ursprung",
      "Die ungeraden Potenzen und die Konstante sind gemischt; f(0) = 2 schließt Ursprungssymmetrie aus.",
    ),
    symLab,
    exercises(
      (rng, level) => {
        const a = rng.int(2, 7),
          mode = rng.int(0, 2);
        const term = [`x⁴ + ${a}x²`, `x³ − ${a}x`, `x³ − ${a}x + 1`][mode];
        const atMinusOne = [1 + a, a - 1, a][mode];
        const symmetry = [
          "Achsensymmetrie",
          "Punktsymmetrie",
          "Keine der beiden",
        ][mode];
        return practice(
          level,
          `Ordne den Term f(x) = ${term} einer Symmetrie zu.`,
          `Beim Skizzieren von f(x) = ${term} möchte eine Gruppe die rechte Hälfte spiegeln. Welche der beiden Symmetrien erlaubt der Term und welchen Wert hat f(−1)?`,
          [
            choiceField(
              "Symmetrie",
              ["y-Achse", "Ursprung", "Keine von beiden"],
              mode,
              {
                "y-Achse":
                  "Beim Einsetzen von −x ändern sich die ungeraden Terme. Prüfe, ob welche vorkommen.",
                Ursprung:
                  "Für Ursprungssymmetrie müssen alle vorkommenden Exponenten ungerade sein. Die Konstante zählt als gerader Exponent.",
                "Keine von beiden":
                  "Alle vorkommenden Exponenten haben dieselbe Parität. Vergleiche f(−x) mit f(x) und −f(x).",
              },
            ),
            ...(level === 1
              ? []
              : [
                  value("f(−1) =", atMinusOne, [
                    mode === 0 ? 1 - a : 1 - a + (mode === 2 ? 1 : 0),
                    "Setze −1 mit Klammern ein. Gerade Potenzen ergeben eins, ungerade Potenzen minus eins.",
                  ]),
                ]),
          ],
          "Gerade Exponenten behalten beim Einsetzen von −x ihr Vorzeichen. Ungerade wechseln es.",
          `Setze −x in ${term} ein und vergleiche mit f(x) und −f(x).`,
          level === 1 ? symmetry : `${symmetry}; f(−1) = ${atMinusOne}.`,
        );
      },
      (rng, level) => {
        const d = rng.int(2, 7),
          a = rng.int(2, 6);
        return practice(
          level,
          `Welchen Wert hat f(0) bei f(x) = ${a}x³ + ${d}?`,
          `Ein Polynom f(x) = ${a}x³ + d soll zum Ursprung punktsymmetrisch sein. Eine Messung ergibt f(0) = ${d}. Um welchen vorzeichenbehafteten Betrag musst du den Graphen senkrecht verschieben, damit es passt?`,
          [
            value(
              level === 1 ? "f(0) =" : "Verschiebung =",
              level === 1 ? d : -d,
              [
                level === 1 ? 0 : d,
                level === 1
                  ? "Bei x = 0 fällt der Potenzterm weg, aber der konstante Summand bleibt."
                  : "Der konstante Summand ist positiv. Verschiebe den Graphen nach unten, damit er durch den Ursprung geht.",
              ],
            ),
          ],
          "Der Ursprung muss bei Punktsymmetrie zu sich selbst passen: f(0) = −f(0).",
          `Der konstante Summand ist ${d}; für Punktsymmetrie muss er null werden.`,
          fmt(level === 1 ? d : -d),
        );
      },
    ),
  ),
];
