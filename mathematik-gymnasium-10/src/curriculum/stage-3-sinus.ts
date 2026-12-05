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
  signed,
} from "./builders";
import { choiceField, exactNumber as numeric } from "./helpers";

export const radians = (degrees: number) => (degrees * Math.PI) / 180;
export const normalized = (degrees: number) => ((degrees % 360) + 360) % 360;
export const sine = (degrees: number) => Math.sin(radians(degrees));
export const cosine = (degrees: number) => Math.cos(radians(degrees));
export const wave = (x: number, a: number, b: number, c: number, d: number) =>
  a * sine(b * (x + c)) + d;

const angleRange = () => range("angle", "Winkel in Grad", -180, 540, 30, 5);
const circleLab = (tasks: LabGoal[]): LabDefinition => ({
  kind: "circle",
  title: "Einheitskreis und Winkelprojektion",
  intro:
    "Ziehe rechts den Winkelregler. Der Punkt am Einheitskreis verbindet die Drehung mit Kosinus (waagerecht) und Sinus (senkrecht). Das Bogenmaß ist die vorzeichenbehaftete Bogenlänge bei Radius 1.",
  params: [angleRange()],
  readouts: [
    {
      key: "angle",
      label: "Bogenmaß",
      unit: "rad",
      digits: 3,
      emphasis: true,
      compute: ({ angle }) => radians(angle),
    },
    {
      key: "positive",
      label: "Winkel in [0°; 360°)",
      unit: "°",
      compute: ({ angle }) => normalized(angle),
    },
    {
      key: "cos",
      label: "Kosinus",
      digits: 3,
      compute: ({ angle }) => cosine(angle),
    },
    {
      key: "sin",
      label: "Sinus",
      digits: 3,
      compute: ({ angle }) => sine(angle),
    },
  ],
  goals: tasks,
});

const waveLab = (compare: boolean, tasks: LabGoal[]): LabDefinition => ({
  kind: compare ? "sine-cosine" : "wave",
  title: compare
    ? "Sinus und Kosinus ablesen"
    : "Amplitude, Periode, Verschiebung",
  intro: compare
    ? "Ziehe den Sinuspunkt über den Graphen. Beide Kurven wiederholen sich nach 360° beziehungsweise 2π."
    : "Ziehe den Messpunkt und verändere a, b, c und d. Die Winkelachse ist in Grad beschriftet; c in Grad lässt sich in Bogenmaß umrechnen.",
  params: compare
    ? [angleRange()]
    : [
        angleRange(),
        range("a", "Faktor a", -3, 3, 1),
        range("b", "Faktor b", 0.5, 3, 1, 0.5),
        range("c", "Parameter c in Grad", -90, 90, 0, 15),
        range("d", "Mittellage d", -3, 3, 0),
      ],
  readouts: compare
    ? [
        {
          key: "sin",
          label: "Sinus",
          digits: 3,
          emphasis: true,
          compute: ({ angle }) => sine(angle),
        },
        {
          key: "cos",
          label: "Kosinus",
          digits: 3,
          compute: ({ angle }) => cosine(angle),
        },
        {
          key: "rad",
          label: "Bogenmaß",
          unit: "rad",
          digits: 3,
          compute: ({ angle }) => radians(angle),
        },
      ]
    : [
        {
          key: "f",
          label: "Funktionswert",
          digits: 3,
          emphasis: true,
          compute: ({ angle, a, b, c, d }) => wave(angle, a, b, c, d),
        },
        { key: "amp", label: "Amplitude", compute: ({ a }) => Math.abs(a) },
        {
          key: "period",
          label: "Kleinste positive Periode",
          compute: ({ a, b }) => (a === 0 ? "Konstant" : `${fmt(360 / b)}°`),
        },
        { key: "mid", label: "Mittellage", compute: ({ d }) => d },
      ],
  goals: tasks,
});

const conversion = formula(
  "Grad- und Bogenmaß",
  "x = α · π : 180°",
  "α im Gradmaß, x im Bogenmaß",
);
const point = formula(
  "Einheitskreispunkt",
  "P(x) = (cos x | sin x)",
  "x = Winkel im Bogenmaß",
);
const period = formula(
  "Allgemeine Sinusfunktion",
  "f(x) = a · sin(b · (x + c)) + d",
  "Amplitude |a|; bei a ≠ 0, b ≠ 0 Periode 2π : |b|; Mittellage d; Verschiebung um −c",
);
export const TRIG = [
  lesson(
    "bogenmass",
    "Bogenmaß am Einheitskreis",
    "Winkel als Länge eines Kreisbogens",
    "Im Bogenmaß ist eine Winkelfunktion eine Funktion reeller Zahlen.",
    "Auf dem Kreis mit Radius 1 misst das Bogenmaß die Bogenlänge ab der positiven x-Achse. Gegen den Uhrzeigersinn ist der Winkel positiv, im Uhrzeigersinn negativ. Der ganze Kreis hat Länge 2π, deshalb entsprechen 180° genau π. Auf einem Kreis mit Radius r ist die physische Bogenlänge das r-Fache des Betrags des Winkels im Bogenmaß.",
    "120° entsprechen 120 : 180 · π = 2π : 3. Auf einem Rad mit 30 cm Radius legt der Rand bei dieser Drehung 20π cm zurück.",
    "Multipliziere Grad mit π : 180, Radiant mit 180 : π. Für eine Bogenlänge multiplizierst du den Betrag des Winkels im Bogenmaß mit dem Radius.",
    [
      conversion,
      formula("Bogenlänge", "s = r · |x|", "x im Bogenmaß, r der Radius"),
    ],
    Q(
      "Welches Bogenmaß entspricht einer vollen Drehung von 360°?",
      "2π",
      "π",
      "π : 2",
      "Der Umfang des Einheitskreises ist 2π.",
    ),
    circleLab(
      goals(
        [
          "Drehe auf 90° und lies π : 2 als Näherungswert ab.",
          ({ angle }) => angle === 90,
        ],
        [
          "Stelle eine halbe Drehung entgegen dem Uhrzeigersinn ein.",
          ({ angle }) => angle === 180,
        ],
        [
          "Drehe eine Viertelrunde im Uhrzeigersinn.",
          ({ angle }) => angle === -90,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const alpha = rng.pick([30, 45, 60, 90, 120, 150, 225, 270]);
        const radius = rng.int(12, 35);
        return practice(
          level,
          `Rechne ${alpha}° ins Bogenmaß um. Runde auf drei Nachkommastellen.`,
          `Ein Rad mit ${radius} cm Radius dreht sich um ${alpha}°. Welche Strecke legt ein Punkt am Rand entlang des Kreisbogens zurück?`,
          [
            numeric(
              level === 1 ? "x =" : "s =",
              radians(alpha) * (level === 1 ? 1 : radius),
              level === 1 ? "rad" : "cm",
              level === 1 ? 3 : 2,
              [
                (alpha * (level === 1 ? 1 : radius)) / 180,
                "Der Quotient mit 180 gibt nur einen Anteil von π an. Multipliziere ihn mit π.",
              ],
              ...(level === 2
                ? [
                    [
                      radians(alpha),
                      "Das ist der Winkel im Bogenmaß. Multipliziere ihn für die Bogenlänge mit dem Radius.",
                    ] as [number, string],
                  ]
                : []),
            ),
          ],
          "Teile den Winkel in Grad durch 180 und multipliziere mit π; für die Bogenlänge kommt der Radius hinzu.",
          `Der Winkel beträgt ${alpha} : 180 · π${level === 1 ? "." : `, der Bogen ist ${radius}-mal so lang.`}`,
          fmt(radians(alpha) * (level === 1 ? 1 : radius), level === 1 ? 3 : 2),
        );
      },
      (rng, level) => {
        const factor = rng.pick([1, 2, 3, 4, 5]);
        const denom = rng.pick([3, 4, 6]);
        const answer = (180 * factor) / denom;
        return practice(
          level,
          `Rechne ${factor === 1 ? "" : factor}π : ${denom} ins Gradmaß um.`,
          `Ein Rotor dreht ${factor === 1 ? "" : factor}π : ${denom} im Uhrzeigersinn. Welcher vorzeichenbehaftete Winkel in Grad gehört dazu?`,
          [
            numeric("α =", level === 1 ? answer : -answer, "°", 0, [
              level === 1 ? 2 * answer : answer,
              level === 1
                ? "π Radiant entsprechen einer halben Drehung, also 180°."
                : "Bei einer Drehung im Uhrzeigersinn ist der Winkel negativ.",
            ]),
          ],
          "Eine Einheit π entspricht 180°; der Uhrzeigersinn gibt ein Minus.",
          `Rechne ${factor} · 180 : ${denom}.`,
          fmt(level === 1 ? answer : -answer, 0),
        );
      },
    ),
  ),
  lesson(
    "einheitskreis",
    "Sinus und Kosinus am Einheitskreis",
    "Vorzeichen, zweite Lösung und weitere Umläufe",
    "Ein Kreisbild zeigt, warum ein vorgegebener Sinus oder Kosinus häufig zwei Winkel hat.",
    "Der Kosinus ist die x-Koordinate, der Sinus die y-Koordinate des Kreispunkts. Sinus ist oberhalb der x-Achse positiv, Kosinus rechts der y-Achse. Für einen vorgegebenen Sinus ziehst du eine waagrechte Linie, für Kosinus eine senkrechte. Sie kann den Kreis zweimal, einmal oder gar nicht schneiden. Addiere oder subtrahiere volle Drehungen, um beliebige Winkel in [0; 2π) zu bringen. Bei der Spiegelung an der x-Achse kehrt sich das Vorzeichen des Sinus um, wobei null null bleibt. Der Kosinus bleibt gleich.",
    "sin α = 0,5 liefert in [0°; 360°) die Winkel 30° und 150°. Auch 390° landet bei 30° und hat deshalb den Wert 0,5. Bei −30° ergibt die Spiegelung den Wert −0,5.",
    "Hinter dem Sinus steht die Höhe. Hinter dem Kosinus steht die waagrechte Koordinate.",
    [
      point,
      formula(
        "Weitere Umläufe",
        "sin(x + 2π) = sin x, cos(x + 2π) = cos x",
        "Eine volle Drehung führt zum gleichen Punkt",
      ),
    ],
    Q(
      "Welche Vorzeichen hat P bei 210°?",
      "Kosinus und Sinus sind negativ.",
      "Nur Kosinus ist negativ.",
      "Nur Sinus ist negativ.",
      "210° liegt links unten im dritten Quadranten.",
    ),
    circleLab(
      goals(
        [
          "Finde denselben Sinus wie bei 30° im zweiten Quadranten.",
          ({ angle }) => angle === 150,
        ],
        [
          "Zeige denselben Kreispunkt wie bei 30° nach einem vollen Umlauf.",
          ({ angle }) => angle === 390,
        ],
        [
          "Spiegele den 30°-Punkt an der x-Achse mit einem negativen Winkel.",
          ({ angle }) => angle === -30,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const acute = rng.pick([30, 45, 60]);
        const oriented = 180 + acute + 360;
        return practice(
          level,
          `Welche Vorzeichen haben Sinus und Kosinus bei ${180 + acute}°?`,
          `Ein Zeiger ist um ${oriented}° gedreht. Gib den gleichwertigen Winkel in [0°; 360°) und beide Vorzeichen an.`,
          [
            ...(level === 1
              ? []
              : [
                  numeric("Winkel =", normalized(oriented), "°", 0, [
                    oriented,
                    "Gib den gleichwertigen Winkel innerhalb einer vollen Drehung an. Ziehe 360° ab.",
                  ]),
                ]),
            choiceField(
              "Vorzeichen (Kosinus, Sinus)",
              [
                "Beide negativ",
                "Nur Sinus negativ",
                "Nur Kosinus negativ",
                "Beide positiv",
              ],
              0,
              {
                "Nur Sinus negativ":
                  "Der Punkt liegt auch links der y-Achse. Seine waagrechte Koordinate ist negativ.",
                "Nur Kosinus negativ":
                  "Der Punkt liegt auch unter der x-Achse. Seine Höhe ist negativ.",
                "Beide positiv":
                  "Der Winkel liegt zwischen 180° und 270°. Schau im Einheitskreis links unten nach.",
              },
            ),
          ],
          "Ziehe volle Umdrehungen ab und entscheide, ob der Punkt links/rechts und oben/unten liegt.",
          `${oriented}° − 360° = ${180 + acute}° liegt im dritten Quadranten.`,
          level === 1
            ? "Beide Koordinaten sind negativ."
            : `Winkel ${180 + acute}°; beide Koordinaten sind negativ.`,
        );
      },
      (rng, level) => {
        const angle = rng.pick([30, 45, 60]);
        const isSine = rng.pick([true, false]);
        const f = isSine ? "sin" : "cos";
        const other = isSine ? 180 - angle : 360 - angle;
        return practice(
          level,
          `Gesucht ist der zweite Winkel in [0°; 360°) mit demselben ${isSine ? "Sinus" : "Kosinus"} wie ${angle}°.`,
          `Ein Zeiger hat zwei mögliche Positionen bei derselben ${isSine ? "Höhe" : "waagrechten Koordinate"}. Die erste Position ist ${angle}°. Nach der Spiegelung dreht er jeweils noch eine volle Runde weiter. Welchen Winkel über 360° erhältst du?`,
          [
            numeric("Winkel =", level === 1 ? other : other + 360, "°", 0, [
              isSine
                ? 360 - angle + (level === 1 ? 0 : 360)
                : 180 - angle + (level === 1 ? 0 : 360),
              isSine
                ? "Spiegle an der y-Achse. Dabei bleibt die Höhe gleich."
                : "Spiegle an der x-Achse. Dabei bleibt die waagrechte Koordinate gleich.",
            ]),
          ],
          "Spiegle bei gleichem Sinus an der y-Achse und bei gleichem Kosinus an der x-Achse.",
          `${f}(${angle}°) = ${f}(${other}°). Ein voller Umlauf addiert 360°.`,
          `${level === 1 ? other : other + 360}°`,
        );
      },
    ),
  ),
  lesson(
    "sinus-kosinus-graph",
    "Vom Kreis zur Sinus- und Kosinuskurve",
    "Periodizität und Verschiebung verstehen",
    "Graphen geben dir für jeden Winkel sofort eine Höhe oder waagrechte Position.",
    "Trage zu jeder Drehung den Sinus oder Kosinus gegen den Winkel auf. Sinus beginnt bei 0 und erreicht bei π : 2 den Wert 1. Kosinus beginnt bei 1. Nach 2π wiederholt sich jeweils der gesamte Ablauf, weil der Kreispunkt wieder derselbe ist. Der Kosinusgraph entsteht, wenn du den Sinusgraphen um π : 2 nach links verschiebst.",
    "Die Sinuswerte zu 0, π : 2, π, 3π : 2, 2π lauten 0, 1, 0, −1, 0. Die Kosinuswerte lauten 1, 0, −1, 0, 1. Die Punkte dazwischen bilden eine glatte Kurve.",
    "Einen Graphen skizzierst du mit Nullstellen, Hoch- und Tiefpunkten und den passenden Viertelperioden.",
    [
      formula(
        "Zusammenhang",
        "cos x = sin(x + π : 2)",
        "π : 2 entspricht einem Viertel der Periode",
      ),
    ],
    Q(
      "Wie entsteht der Kosinusgraph aus dem Sinusgraphen?",
      "Verschiebe um π : 2 nach links.",
      "Verschiebe um π : 2 nach oben.",
      "Spiegle an der x-Achse.",
      "Bei x = 0 nimmt der verschobene Sinus schon den Wert 1 an.",
    ),
    waveLab(
      true,
      goals(
        [
          "Verschiebe den Messpunkt zum ersten Sinusmaximum bei positivem Winkel.",
          ({ angle }) => angle === 90,
        ],
        [
          "Vergleiche bei 180° die Sinusnullstelle mit dem Kosinusminimum.",
          ({ angle }) => angle === 180,
        ],
        [
          "Finde das nächste positive Sinusmaximum nach 360°.",
          ({ angle }) => angle === 450,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const k = rng.int(1, 4);
        const points = [0, 1, 0, -1];
        const index = rng.int(0, 3);
        return practice(
          level,
          `Lies den Sinus bei ${index * 90}° aus den Viertelperioden ab.`,
          `Ein Rad fährt ${k} volle Umdrehungen und zusätzlich ${index * 90}°. Welche relative Höhe (Radius als Einheit) hat der Punkt?`,
          [
            numeric("Sinus =", points[index], "", 0, [
              points[(index + 1) % 4],
              "Das ist der Kosinuswert. Für den Sinus liest du die senkrechte Koordinate ab.",
            ]),
          ],
          "Reduziere um volle Umdrehungen und lies die Höhe des Kreispunkts ab.",
          `Nach ${index} Vierteldrehungen liegt der Sinus bei ${fmt(points[index])}.`,
          fmt(points[index]),
        );
      },
      (rng, level) => {
        const start = rng.pick([0, 90, 180, 270]);
        const answer = start + (level === 1 ? 90 : -90);
        return practice(
          level,
          `Ergänze cos(${start}°) = sin(α) mit α genau eine Vierteldrehung größer.`,
          `Eine Sinuskurve hat bei x = ${start}° eine markante Stelle. Wo liegt dieselbe Stelle nach der Verschiebung zur Kosinuskurve? Gib den verschobenen Winkel auch dann mit Vorzeichen an, wenn er negativ ist.`,
          [
            numeric("Winkel =", answer, "°", 0, [
              start + (level === 1 ? -90 : 90),
              level === 1
                ? "Gesucht ist das um die Viertelperiode größere Argument für den Sinus."
                : "Eine Verschiebung des Graphen nach links verringert die x-Koordinate um 90°.",
            ]),
          ],
          "Bei cos x = sin(x + 90°) ist das Argument rechts größer, die Kurve liegt nach links versetzt.",
          level === 1
            ? `Sinusargument = ${start}° + 90°.`
            : `Neue Position = ${start}° − 90°.`,
          `${fmt(answer)}°`,
        );
      },
    ),
  ),
  lesson(
    "sinus-parameter",
    "Sinusgraphen verändern und rekonstruieren",
    "Amplitude, Periode, Phase und Mittellage",
    "Aus Messwerten eines periodischen Vorgangs leitest du einen Funktionsterm ab.",
    "Bei f(x) = a · sin(b · (x + c)) + d ist |a| die Amplitude. Ist a negativ, spiegelt sich die Welle an der Mittellinie y = d. Für a und b ungleich 0 beträgt die Periode 2π : |b|. Ein positives c verschiebt den Graphen nach links. Zeichne erst die Mittellinie, dann Extremwerte und Mittelliniendurchgänge im Viertelperioden-Abstand. Für die Rückrichtung liest du d als Mittelwert von Minimum und Maximum ab und |a| als deren halben Abstand. Bei a, b > 0 hilft für c ein aufsteigender Mittelliniendurchgang.",
    "Ein Graph schwankt zwischen 1 und 5, mit Periode π und aufsteigendem Mittelliniendurchgang bei −π : 4. Daraus folgen d = 3, a = 2, b = 2 und c = π : 4. Also f(x) = 2 · sin(2 · (x + π : 4)) + 3. Ein um eine ganze Periode geänderter Phasenparameter beschreibt denselben Graphen. Skizziere diese Welle über eine Periode und prüfe im Labor die fünf Punkte vom aufsteigenden Mittelliniendurchgang bis zum nächsten.",
    "Amplitude und Mittellage stammen aus den Extremwerten. Periode und Lage eines markanten Punkts bestimmen Streckung und Verschiebung.",
    [
      period,
      formula(
        "Extremwerte",
        "Maximum = d + |a|, Minimum = d − |a|",
        "a, b ≠ 0",
      ),
    ],
    Q(
      "Wie verändert b = 2 die Periode gegenüber sin x?",
      "Sie wird halb so lang.",
      "Sie wird doppelt so lang.",
      "Sie bleibt gleich.",
      "Der Sinus durchläuft seine 2π im Argument schon bei einer Veränderung von x um π.",
    ),
    waveLab(
      false,
      goals(
        [
          "Erzeuge Amplitude 2 und Mittellage 1.",
          ({ a, d }) => Math.abs(a) === 2 && d === 1,
        ],
        [
          "Halbiere die Periode im Vergleich zur Grundwelle.",
          ({ a, b }) => a !== 0 && b === 2,
        ],
        [
          "Verschiebe den aufsteigenden Mittelliniendurchgang einer Welle mit positivem a auf −45°.",
          ({ a, c }) => a > 0 && c === 45,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const a = rng.int(2, 5),
          b = rng.pick([0.5, 1, 2, 3]),
          d = rng.int(2, 6);
        return practice(
          level,
          `Lies Amplitude und Mittellage von f(x) = ${a} · sin(${b === 1 ? "" : `${fmt(b)} · `}x)${signed(d)} ab.`,
          `Der tiefste Graphpunkt liegt bei y = ${fmt(d - a)}, der höchste bei y = ${d + a}. Benachbarte Hochpunkte haben Abstand ${fmt(360 / b)}°. Bestimme d und das positive b für den Sinusansatz.`,
          level === 1
            ? [
                numeric("Amplitude =", a, "", 2, [
                  2 * a,
                  "Die Amplitude ist die halbe Höhendifferenz zwischen Maximum und Minimum.",
                ]),
                numeric("d =", d, "", 2, [
                  d + a,
                  "Das ist das Maximum. Die Mittellinie liegt zwischen Maximum und Minimum.",
                ]),
              ]
            : [
                numeric("b =", b, "", 2, [
                  360 / b,
                  "Das ist die Periode in Grad. Teile 360° durch diese Periode, um b zu erhalten.",
                ]),
                numeric("d =", d, "", 2, [
                  d - a,
                  "Das ist das Minimum. Die Mittellinie liegt zwischen Minimum und Maximum.",
                ]),
              ],
          "Halbiere die Summe der Extremwerte für d. Im Gradmaß gilt b = 360° : Periode für b > 0.",
          `Minimum und Maximum liegen jeweils ${a} Einheiten von y = ${d} entfernt; die Periode beträgt ${fmt(360 / b)}°.`,
          level === 1
            ? `Amplitude ${a}; d = ${d}.`
            : `b = ${fmt(b)}; d = ${d}.`,
        );
      },
      (rng, level) => {
        const c = rng.pick([-60, -45, 15, 30, 45, 60]);
        const b = rng.pick([1, 2, 3]);
        const shift = -c;
        return practice(
          level,
          `Bestimme den Mittelliniendurchgang x = −c für sin(${b === 1 ? `x${signed(c)}°` : `${b} · (x${signed(c)}°)`}).`,
          `Bei x = ${fmt(shift)}° durchquert eine Welle mit positiven a und b die Mittellinie aufwärts. Die Periode ist ${360 / b}°. Gib b und einen passenden Wert c mit Betrag höchstens 60° an, sodass x + c an genau diesem Durchgang null ist.`,
          level === 1
            ? [
                numeric("x =", shift, "°", 0, [
                  c,
                  "Löse x + c = 0 nach x auf. Die Verschiebung hat das Gegenzeichen zu c.",
                ]),
              ]
            : [
                numeric("b =", b, "", 2, [
                  360 / b,
                  "Die Periode in Grad ist noch nicht der Streckfaktor. Bilde 360° geteilt durch die Periode.",
                ]),
                numeric("c =", c, "°", 0, [
                  shift,
                  "Der Durchgang liegt bei −c. Für den Parameter c kehrst du das Vorzeichen um.",
                ]),
              ],
          "Setze das Argument am gewünschten Durchgang gleich null.",
          `0 = x + c und b · Periode = 360°.`,
          level === 1 ? `x = ${fmt(shift)}°` : `b = ${b}; c = ${fmt(c)}°.`,
        );
      },
    ),
  ),
  lesson(
    "periodische-modelle",
    "Periodische Vorgänge modellieren",
    "Vom Riesenrad zum Funktionsterm",
    "Ein periodisches Modell verbindet Höhe und Zeit, sodass du Zeitpunkte und Zwischenwerte vorhersagen kannst.",
    "Lege Zeitnullpunkt, Periode und beobachtete Größe fest. Beim Riesenrad mit gleichförmiger Drehung entspricht der Radius der Amplitude, die Achsenhöhe der Mittellage. Startest du ganz oben, bietet sich Kosinus an. Die Winkelgeschwindigkeit beträgt 2π : T im Bogenmaß. Eine Schwelle kann pro Umlauf zweimal erreicht werden. Lies die Schnittpunkte graphisch ab und prüfe sie rechnerisch. Das Modell setzt gleichförmige Drehung und eine unveränderte Achsenhöhe voraus.",
    "Eine Gondel startet bei 18 m, hat ihre Achse bei 10 m und benötigt 40 s pro Runde. h(t) = 10 + 8 · cos(2π · t : 40). Auf Achsenhöhe ist sie nach 10 s und 30 s. Nach 20 s liegt sie bei 2 m.",
    "Bestimme Extremwerte, Periodendauer und Startlage. Entscheide, ob Sinus oder Kosinus den Startpunkt direkt trifft.",
    [
      period,
      formula(
        "Kosinusmodell ab Maximum",
        "h(t) = d + A · cos(2π · t : T)",
        "T = Umlaufzeit, A = Radius, d = Achsenhöhe",
      ),
    ],
    Q(
      "Ein Rad startet beim Maximum. Wann erreicht es erstmals die Mittellinie?",
      "Nach einem Viertel der Periode",
      "Nach einer halben Periode",
      "Nach drei Vierteln der Periode",
      "Der Kosinus erreicht bei π : 2 erstmals null.",
    ),
    waveLab(
      false,
      goals(
        [
          "Stelle für den Start am Maximum eines Sinusmodells b = 1, einen positiven Faktor a und c = 90° ein.",
          ({ a, b, c, angle }) => a > 0 && b === 1 && c === 90 && angle === 0,
        ],
        [
          "Lies bei c = 90° und b = 1 den Tiefpunkt derselben Bewegung nach halber Drehung ab.",
          ({ a, b, c, angle }) => a > 0 && b === 1 && c === 90 && angle === 180,
        ],
        [
          "Wähle die Mittellage 2, Amplitude 1 und den positiven Sinusstart auf der Mittellinie.",
          ({ a, d, c, angle }) => a === 1 && d === 2 && c === 0 && angle === 0,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const A = rng.int(4, 10),
          d = A + rng.int(3, 8),
          T = rng.int(5, 12) * 4;
        return practice(
          level,
          `Ein Riesenrad startet oben. Achsenhöhe ${d} m, Radius ${A} m, Umlaufzeit ${T} s. Berechne die Höhe nach einer halben Umdrehung.`,
          `Ein Riesenrad fährt von seinem höchsten Punkt (${d + A} m) in ${T} s einmal herum, unten ist die Gondel bei ${d - A} m. Wie hoch ist die Achse, und wann erreicht die Gondel sie zum zweiten Mal?`,
          level === 1
            ? [
                numeric("Höhe =", d - A, "m", 2, [
                  d,
                  "Nach einer halben Runde bist du am Tiefpunkt. Ziehe den Radius von der Achsenhöhe ab.",
                ]),
              ]
            : [
                numeric("Achsenhöhe =", d, "m"),
                numeric("Zweite Zeit =", (3 * T) / 4, "s", 2, [
                  T / 4,
                  "Nach einem Viertel der Runde erreicht die Gondel die Achsenhöhe zum ersten Mal. Gesucht ist der zweite Durchgang.",
                ]),
              ],
          "Kosinus startet bei 1, fällt nach einem Viertel auf null und erreicht nach einer halben Periode −1.",
          `Mittellage = (${d + A} + ${d - A}) : 2; der zweite Nulldurchgang liegt bei drei Vierteln der Periode.`,
          level === 1 ? `${d - A} m` : `${d} m, erneut nach ${(3 * T) / 4} s.`,
        );
      },
      (rng, level) => {
        const A = rng.int(4, 10),
          T = rng.int(2, 7) * 6,
          d = A + rng.int(2, 6);
        return practice(
          level,
          `Berechne h(${T / 6}) = ${d} + ${A} · cos(60°) für ein Radmodell. cos(60°) = 0,5.`,
          `Ein Rad mit Radius ${A} m und Achsenhöhe ${d} m startet oben und dreht in ${T} s einmal herum. Am Modell gilt cos(60°) = 0,5. Wann erreicht die Gondel beim Abstieg erstmals die Höhe ${fmt(d + A / 2)} m?`,
          [
            numeric(
              level === 1 ? "Höhe =" : "t =",
              level === 1 ? d + A / 2 : T / 6,
              level === 1 ? "m" : "s",
              2,
              [
                level === 1 ? A / 2 : (5 * T) / 6,
                level === 1
                  ? "Das ist die Höhe über der Achse. Addiere die Achsenhöhe, um die Höhe über dem Boden zu erhalten."
                  : "Das ist die spätere Durchfahrt beim Aufstieg. Gesucht ist die erste Durchfahrt beim Abstieg.",
              ],
            ),
          ],
          "Die Höhe über der Achse, geteilt durch den Radius, ergibt den Kosinuswert.",
          `Die relative Höhe 0,5 gehört beim Abstieg zum Winkel 60°, also zu einem Sechstel der Runde.`,
          level === 1 ? `${fmt(d + A / 2)} m` : `${T / 6} s`,
        );
      },
    ),
  ),
];
