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
import { choiceField, exactNumber as number } from "./helpers";

export const exponential = (b: number, a: number, x: number) => b * a ** x;
export const logarithm = (base: number, value: number) =>
  Math.log(value) / Math.log(base);

const model = (goalList: LabGoal[]): LabDefinition => ({
  kind: "growth",
  title: "Lineares und exponentielles Modell im Vergleich",
  intro:
    "Ziehe den Punkt am Graphen oder ändere Basis und Startwert. Die gestrichelte Gerade stimmt bei x = 0 und x = 1 mit der Exponentialkurve überein.",
  params: [
    range("x", "Zeit x", -3, 5, 1, 0.25),
    range("a", "Basis a", 0.5, 2, 1.5, 0.05),
    range("b", "Startwert b", -4, 4, 2, 1),
  ],
  readouts: [
    {
      key: "f",
      label: "Exponentiell",
      digits: 2,
      emphasis: true,
      compute: ({ a, b, x }) => exponential(b, a, x),
    },
    {
      key: "l",
      label: "Linear",
      digits: 2,
      compute: ({ a, b, x }) => b + b * (a - 1) * x,
    },
    {
      key: "diff",
      label: "Änderung in der nächsten Zeiteinheit",
      digits: 2,
      compute: ({ a, b, x }) => exponential(b, a, x) * (a - 1),
    },
  ],
  goals: goalList,
});

const power = formula(
  "Exponentialfunktion",
  "f(x) = b · a<sup>x</sup>",
  "b = Anfangswert, a > 0 = Faktor je Zeiteinheit",
);
const log = formula(
  "Logarithmus",
  "log<sub>a</sub>(u) = z ⇔ a<sup>z</sup> = u",
  "a > 0, a ≠ 1, u > 0",
);
export const GROWTH = [
  lesson(
    "wachstumsvergleich",
    "Linear oder exponentiell?",
    "Konstante Differenz und konstanter Faktor",
    "An einer Wertetabelle erkennst du, ob eine feste Menge oder ein fester Prozentsatz hinzukommt.",
    "Bei linearem Wachstum kommt in gleichen Zeitabschnitten dieselbe Menge hinzu. Bei exponentieller Zunahme multiplizierst du jedes Mal mit demselben Faktor a > 1. Bei exponentieller Abnahme eines positiven Bestands liegt a zwischen 0 und 1. Eine Änderung um p % entspricht dem Faktor 1 ± p : 100.",
    "Ein Guthaben steigt von 100 € auf 110 € und dann auf 121 €. Die Differenzen 10 € und 11 € sind verschieden, der Quotient ist jeweils 1,1. Ein linearer Zuwachs um 10 € pro Schritt ergäbe im dritten Eintrag 120 €.",
    "Vergleiche bei gleichen Zeitabständen aufeinanderfolgende Differenzen und Quotienten.",
    [
      power,
      formula(
        "Lineares Modell",
        "g(x) = b + m · x",
        "m = fester Zuwachs je Schritt",
      ),
    ],
    Q(
      "Welche Messreihe zeigt exponentielle Abnahme?",
      "80, 40, 20, 10",
      "80, 60, 40, 20",
      "80, 60, 45, 35",
      "Jedes Glied der ersten Reihe ist halb so groß wie sein Vorgänger.",
    ),
    model(
      goals(
        ["Lass beide Modelle bei x = 0 zusammentreffen.", ({ x }) => x === 0],
        [
          "Stelle eine Abnahme um 25 % pro Schritt ein.",
          ({ a, b }) => a === 0.75 && b > 0,
        ],
        [
          "Zeige, dass bei Verdopplung der Exponentialwert bei x = 3 größer als der lineare Wert ist.",
          ({ a, b, x }) => a === 2 && b > 0 && x === 3,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const start = 10 * rng.int(4, 12);
        const percent = rng.pick([10, 20, 30]);
        const factor = 1 + percent / 100;
        const answer =
          level === 1
            ? exponential(start, factor, 2)
            : exponential(start, factor, 3) - start;
        return practice(
          level,
          `Berechne den Bestand nach zwei Schritten. Start: ${start}, Zunahme: ${percent} % je Schritt.`,
          `Eine Plattform startet mit ${start} Anmeldungen. Der Gesamtbestand steigt drei Monate lang monatlich um ${percent} %. Um wie viele Anmeldungen ist er insgesamt gewachsen? Runde auf ganze Anmeldungen.`,
          [
            number(
              "Gesucht =",
              answer,
              "",
              level === 1 ? 2 : 0,
              [
                level === 1
                  ? start * (1 + 2 * (factor - 1))
                  : 3 * start * (factor - 1),
                "Die Zunahme bezieht sich bei jedem Schritt auf den aktuellen Bestand. Multipliziere bei jedem Schritt mit dem Faktor.",
              ],
              ...(level === 2
                ? [
                    [
                      Math.round(exponential(start, factor, 3)),
                      "Das ist der Endbestand. Für den Zuwachs ziehst du den Anfangsbestand ab.",
                    ] as [number, string],
                  ]
                : []),
            ),
          ],
          "Wandle die prozentuale Zunahme in einen Faktor um; ziehe für den Zuwachs den Startwert ab.",
          `Der Faktor beträgt ${fmt(factor)}. Nach ${level === 1 ? "zwei" : "drei"} Schritten hast du ihn entsprechend oft multipliziert.`,
          fmt(answer, level === 1 ? 2 : 0),
        );
      },
      (rng, level) => {
        const start = 20 * rng.int(4, 10);
        const factor = rng.pick([0.5, 0.75, 0.8]);
        const next = start * factor;
        const after = next * factor;
        return practice(
          level,
          `Die Werte ${start}, ${fmt(next)} und ${fmt(after)} folgen aufeinander. Bestimme den gemeinsamen Faktor.`,
          `Ein Messwert sinkt von ${start} auf ${fmt(next)} und dann auf ${fmt(after)}. Bestimme den prozentualen Rückgang pro Schritt und wähle das passende Modell.`,
          level === 1
            ? [
                number("a =", factor, "", 2, [
                  1 / factor,
                  "Teile den späteren Wert durch den früheren. Bei einer Abnahme ist der Faktor kleiner als eins.",
                ]),
              ]
            : [
                number("Rückgang =", 100 * (1 - factor), "%", 2, [
                  100 * factor,
                  "Das ist der verbleibende Anteil. Der Rückgang ist der fehlende Anteil bis 100 %.",
                ]),
                choiceField(
                  "Modell",
                  ["Exponentiell", "Linear", "Konstant"],
                  0,
                  {
                    Linear:
                      "Vergleiche die beiden absoluten Rückgänge. Bei einem linearen Modell müssten sie gleich sein.",
                    Konstant:
                      "Ein konstantes Modell hätte bei allen drei Messungen denselben Wert.",
                  },
                ),
              ],
          "Bilde den Quotienten aus dem späteren und dem früheren Wert.",
          `Die aufeinanderfolgenden Quotienten sind gleich: ${fmt(next)} : ${start} = ${fmt(factor)}.`,
          level === 1
            ? `a = ${fmt(factor)}`
            : `Exponentiell; Rückgang um ${fmt(100 * (1 - factor))} %.`,
        );
      },
    ),
  ),
  lesson(
    "exponentialgraph",
    "Der Graph von b · aˣ",
    "Achsenabschnitt, Monotonie und Asymptote",
    "Du liest aus einem Funktionsgraphen ab, ob sich ein Wert von null entfernt oder null annähert.",
    "Für a > 0 gilt a<sup>x</sup> > 0 und a<sup>0</sup> = 1. Der Graph schneidet die y-Achse in (0 | b). Bei b > 0 steigt er für a > 1 und fällt für 0 < a < 1. Ein negatives b spiegelt ihn an der x-Achse und kehrt die Monotonie um. Für a ≠ 1 und b ≠ 0 ist y = 0 eine waagrechte Asymptote, bei a > 1 nach links und bei a < 1 nach rechts. Bei a = 1 ist die Funktion konstant b, bei b = 0 konstant null.",
    "f(x) = −2 · 2<sup>x</sup> geht durch (0 | −2) und (1 | −4). Der Graph fällt und nähert sich nach links von unten der x-Achse.",
    "Der Startwert legt Achsenabschnitt und Vorzeichen fest. Die Basis bestimmt, in welcher Richtung die Potenz größer wird.",
    [power],
    Q(
      "Wie verläuft f(x) = −3 · 0,5ˣ?",
      "Steigend, Annäherung an null von unten nach rechts",
      "Fallend, Annäherung an null nach rechts",
      "Steigend und mit einer Nullstelle",
      "Die positive Potenz fällt; der negative Vorfaktor spiegelt sie.",
    ),
    model(
      goals(
        [
          "Erzeuge einen fallenden Graphen unterhalb der x-Achse.",
          ({ b, a }) => b < 0 && a > 1,
        ],
        [
          "Stelle einen positiven konstanten Graphen ein.",
          ({ b, a }) => b > 0 && a === 1,
        ],
        [
          "Stelle eine positive Exponentialkurve ein, die sich nach rechts null nähert.",
          ({ b, a }) => b > 0 && a < 1,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const b = rng.sign() * rng.int(2, 9);
        const a = rng.pick([0.5, 2, 3]);
        const rising = b > 0 === a > 1;
        const term = `${fmt(b)} · ${fmt(a)}<sup>x</sup>`;
        return practice(
          level,
          `Gib zu f(x) = ${term} den y-Achsenabschnitt und den Verlauf an.`,
          `Ein Graph enthält (0 | ${fmt(b)}) und (1 | ${fmt(b * a)}). Am linken oder rechten Rand nähert er sich y = 0. Bestimme die Basis und den Verlauf.`,
          [
            number(level === 1 ? "f(0) =" : "a =", level === 1 ? b : a, "", 2, [
              level === 1 ? b * a : b - b * a,
              level === 1
                ? "Das ist der Wert bei x = 1. Für den Achsenabschnitt setzt du x = 0 ein."
                : "Der Exponentialfaktor ist ein Quotient. Teile f(1) durch f(0).",
            ]),
            choiceField(
              "Verlauf",
              ["Steigend", "Fallend", "Konstant"],
              rising ? 0 : 1,
              {
                [rising ? "Fallend" : "Steigend"]:
                  b < 0
                    ? "Der negative Vorfaktor spiegelt die Potenzkurve und kehrt ihre Richtung um."
                    : "Vergleiche die Höhe bei x = 0 mit der bei x = 1. Der Startwert ist positiv.",
                Konstant:
                  "Bei diesen Parametern sind die Werte bei x = 0 und x = 1 verschieden.",
              },
            ),
          ],
          "Rechne mit a⁰ = 1 und a¹ = a. Prüfe danach, wie das Vorzeichen von b wirkt.",
          `f(0) = ${fmt(b)}; a = f(1) : f(0) = ${fmt(a)}.`,
          `${rising ? "Steigend" : "Fallend"}; ${level === 1 ? `f(0) = ${fmt(b)}` : `a = ${fmt(a)}`}.`,
        );
      },
      (rng, level) => {
        const a = rng.pick([0.5, 2, 3]);
        const b = -rng.int(2, 8);
        return practice(
          level,
          `Berechne f(−1) für f(x) = ${fmt(b)} · ${fmt(a)}<sup>x</sup>.`,
          `Eine Exponentialkurve trifft die y-Achse bei ${fmt(b)} und hat bei x = −1 den Wert ${fmt(b / a, 4)} (gegebenenfalls gerundet). Welche Basis aus 0,5, 2 und 3 passt?`,
          [
            number(
              level === 1 ? "f(−1) =" : "a =",
              level === 1 ? b / a : a,
              "",
              2,
              [
                level === 1 ? b * a : 1 / a,
                "Bei x = −1 steht der Kehrwert der Basis. Es gilt f(−1) = b : a.",
              ],
            ),
          ],
          "Der Exponent −1 bildet den Kehrwert der Basis.",
          `f(−1) = b : a; hier ist das ${fmt(b)} : ${fmt(a)}.`,
          level === 1 ? fmt(b / a) : fmt(a),
        );
      },
    ),
  ),
  lesson(
    "logarithmus",
    "Logarithmus und Exponentialgleichung",
    "Den gesuchten Exponenten bestimmen",
    "Mit Logarithmen findest du heraus, wie oft eine feste Vervielfachung nötig ist.",
    "log<sub>a</sub>(u) ist die Zahl, mit der du a potenzierst, um u zu erhalten. Die Basis a ist positiv und ungleich 1, das Argument u ist positiv. Einfache Werte erkennst du an bekannten Potenzen. Am Rechner kannst du ln(u) : ln(a) einsetzen. Mit der Regel log<sub>a</sub>(u<sup>z</sup>) = z · log<sub>a</sub>(u) holst du einen unbekannten Exponenten aus der Potenz.",
    "3 · 2<sup>x</sup> = 18. Teile erst durch 3 und logarithmiere: x = log<sub>2</sub>(6) = ln(6) : ln(2) ≈ 2,58. Die Lösung liegt zwischen 2 und 3, denn 4 < 6 < 8.",
    "Isoliere zuerst die Potenz, sammle dann den Exponenten mit einem Logarithmus ein.",
    [
      log,
      formula(
        "Potenzregel",
        "log<sub>b</sub>(u<sup>z</sup>) = z · log<sub>b</sub>(u)",
        "b > 0, b ≠ 1, u > 0",
      ),
    ],
    Q(
      "Was ist log₂(1 : 8)?",
      "−3",
      "3",
      "1 : 3",
      "Aus 2³ = 8 folgt 2⁻³ = 1 : 8.",
    ),
    model(
      goals(
        [
          "Bestätige am Graphen log₂(8) = 3: b = 1 und f(3) = 8.",
          ({ a, b, x }) => a === 2 && b === 1 && x === 3,
        ],
        [
          "Bestätige log₂(0,5) = −1 mit b = 1.",
          ({ a, b, x }) => a === 2 && b === 1 && x === -1,
        ],
        [
          "Bestätige log₀,₅(4) = −2 mit b = 1.",
          ({ a, b, x }) => a === 0.5 && b === 1 && x === -2,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const a = rng.int(2, 5);
        const x = rng.pick([-3, -2, -1, 2, 3]);
        const b = rng.int(2, 6);
        const u = a ** x;
        const exact = x < 0 ? `1 : ${a ** -x}` : String(u);
        return practice(
          level,
          `Berechne den Logarithmus log<sub>${a}</sub>(${exact}).`,
          `Zwei Kurven treffen sich, wenn ${b} · ${a}<sup>x</sup> = ${x < 0 ? `${b} : ${a ** -x}` : fmt(b * u)}. Bestimme die x-Koordinate.`,
          [
            number("x =", x, "", 0, [
              -x,
              "Beim Kehrwert einer Potenz dreht sich das Vorzeichen des Exponenten um. Prüfe, ob das Argument kleiner oder größer als eins ist.",
            ]),
          ],
          "Schreibe das Argument als Potenz der Basis.",
          `${exact} = ${a}<sup>${fmt(x)}</sup>. Beim Schnitt teilst du zuerst durch ${b}.`,
          fmt(x),
        );
      },
      (rng, level) => {
        const a = rng.int(2, 5);
        const u = a ** 2 + rng.int(1, a);
        const exponent = logarithm(a, u);
        return practice(
          level,
          `Löse ${a}<sup>x</sup> = ${u} mit dem Taschenrechner und runde auf zwei Nachkommastellen.`,
          `Ein Skalierungsfaktor ${a} wirkt je Zeiteinheit. Nach welcher Zeit ist das ${u}-Fache erreicht, wenn der Prozess auch zwischen ganzen Zeitschritten dem Modell folgt?`,
          [
            number("x =", exponent, "", 2, [
              1 / exponent,
              "Die Logarithmen stehen vertauscht. Der Logarithmus der Basis gehört in den Nenner.",
            ]),
          ],
          "Nutze ln(Zielwert) : ln(Basis) nach dem Teilen durch den Startwert.",
          `x = ln(${u}) : ln(${a}).`,
          fmt(exponent),
        );
      },
    ),
  ),
  lesson(
    "schwellenzeit",
    "Schwellen bei Wachstum und Zerfall",
    "Rechnerische und graphische Modelle vergleichen",
    "Bei einer Halbwertszeit oder einer Kapazitätsgrenze kannst du den passenden Zeitpunkt abschätzen.",
    "Wähle einen Startwert und eine Zeiteinheit. Bei einer Halbwertszeit H gilt B(t) = B(0) · 0,5<sup>t : H</sup>. Eine Schwelle liest du als Schnitt des Graphen mit einer waagrechten Linie ab. Berechne die Zeit anschließend mit einem Logarithmus. Prüfe, ob die reale Situation einen konstanten Faktor hergibt und ob du eine kontinuierliche Zeit oder nur ganze Messschritte angeben sollst.",
    "Ein Signal startet bei 80 Einheiten und halbiert sich alle 4 Stunden. Nach 4, 8 und 12 Stunden liegt es bei 40, 20 und 10 Einheiten. Der Graph schneidet die Schwelle B = 10 also bei t = 12 h. Misst ein Sensor zusätzlich 10 Einheiten konstanten Hintergrund, zeigt er zu denselben Zeiten 50, 30 und 20 Einheiten. Dieser Messwert nähert sich 10 von oben an.",
    "Unterscheide Modellergebnis, Messzeitpunkte und Grenzen der Modellannahmen.",
    [
      formula(
        "Halbwertszeit",
        "B(t) = B(0) · 0,5<sup>t : H</sup>",
        "H = Halbwertszeit, t in derselben Einheit",
      ),
      log,
    ],
    Q(
      "Ein Bestand halbiert sich alle 5 Tage. Wann liegt er bei einem Viertel?",
      "Nach 10 Tagen",
      "Nach 2,5 Tagen",
      "Nach 20 Tagen",
      "Zwei Halbierungen ergeben ein Viertel.",
    ),
    model(
      goals(
        [
          "Stelle b = 4 ein und zeige den halbierten Bestand nach einer Einheit.",
          ({ a, b, x }) => a === 0.5 && b === 4 && x === 1,
        ],
        [
          "Finde den Schnitt mit y = 1 nach zwei Halbierungen.",
          ({ a, b, x }) => a === 0.5 && b === 4 && x === 2,
        ],
        [
          "Vergleiche eine langsamere Abnahme: b = 4, a = 0,75, x = 2.",
          ({ a, b, x }) => a === 0.75 && b === 4 && x === 2,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const half = rng.int(3, 9);
        const ratio = rng.pick([0.125, 0.25]);
        const start = 80;
        return practice(
          level,
          `Berechne die Zeit, bis ein Bestand mit Halbwertszeit ${half} h auf ${fmt(ratio * 100)} % fällt.`,
          `Ein Sensor zeigt anfangs ${start + 10} Einheiten, davon 10 Einheiten dauerhaften Hintergrund. Das übrige Signal halbiert sich je ${half} h. Wann zeigt der Sensor ${fmt(start * ratio + 10)} Einheiten?`,
          [
            number(
              "t =",
              half * logarithm(0.5, ratio),
              "h",
              2,
              [
                logarithm(0.5, ratio),
                "Das ist die Anzahl der Halbierungen. Jede Halbierung dauert mehrere Stunden.",
              ],
              ...(level === 2
                ? [
                    [
                      half *
                        logarithm(0.5, (start * ratio + 10) / (start + 10)),
                      "Die angezeigten Werte enthalten Hintergrund. Ziehe ihn vor dem Teilen von beiden Werten ab.",
                    ] as [number, string],
                  ]
                : []),
            ),
          ],
          "Ziehe beim Sensorsignal den Hintergrund ab, bevor du den Quotienten bildest.",
          `Der abklingende Anteil beträgt ${fmt(ratio * 100)} % des anfänglichen Signals; t = ${half} · log₀,₅(${fmt(ratio, 3)}).`,
          `${fmt(half * logarithm(0.5, ratio))} h`,
        );
      },
      (rng, level) => {
        const start = rng.int(3, 8) * 100;
        const factor = rng.pick([1.1, 1.2, 1.25]);
        const time = logarithm(factor, 2);
        return practice(
          level,
          `Wann verdoppelt sich ${start} bei einem Faktor von ${fmt(factor)} pro Monat rechnerisch?`,
          `Ein Lager startet bei ${start} Stück. Das Modell multipliziert den Bestand je Monat mit ${fmt(factor)}. Nach wie vielen ganzen Monaten liegt die Monatsprognose erstmals bei mindestens ${2 * start} Stück?`,
          [
            number(
              "Monate =",
              level === 1 ? time : Math.ceil(time),
              "",
              level === 1 ? 2 : 0,
              [
                level === 1 ? Math.ceil(time) : Math.floor(time),
                level === 1
                  ? "Das ist der nächste ganze Monat. Gesucht ist der Zeitpunkt im kontinuierlichen Modell."
                  : "Am früheren Monatsende ist die Schwelle noch nicht erreicht. Prüfe auch das darauffolgende Monatsende.",
              ],
            ),
          ],
          "Teile die Schwelle durch den Startwert. Bei ganzen Messschritten prüfe die nächste ganze Zahl.",
          `${fmt(factor)}<sup>t</sup> = 2 liefert t ≈ ${fmt(time)}.`,
          level === 1
            ? fmt(time)
            : `Im ${Math.ceil(time)}. Monat wird die Grenze erstmals erreicht oder überschritten.`,
        );
      },
    ),
  ),
];
