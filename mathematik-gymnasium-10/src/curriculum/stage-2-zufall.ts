import { fmt } from "../exercises/format";
import { createRng } from "../exercises/rng";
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

export function urn(red: number, blue: number, replace: number) {
  const size = red + blue;
  return {
    red: red / size,
    redAfterRed: (red - (1 - replace)) / (size - (1 - replace)),
    redAfterBlue: red / (size - (1 - replace)),
  };
}

export function twoColors(red: number, blue: number, replace: number): number {
  const tree = urn(red, blue, replace);
  return tree.red * (1 - tree.redAfterRed) + (1 - tree.red) * tree.redAfterBlue;
}

export function simulation(mode: number, trials: number): number {
  const rng = createRng(17041);
  let hits = 0;
  for (let i = 0; i < trials; i++) {
    if (mode === 0 || mode === 1) {
      // The host always reveals a goat and offers the single alternative.
      const prize = rng.int(0, 2);
      const firstChoice = rng.int(0, 2);
      if ((prize === firstChoice) === (mode === 0)) hits++;
    } else if (mode === 2) {
      const letters = rng.shuffle([0, 1, 2, 3]);
      if (letters.every((letter, index) => letter !== index)) hits++;
    } else {
      const days = new Set(Array.from({ length: 23 }, () => rng.int(1, 365)));
      if (days.size < 23) hits++;
    }
  }
  return hits;
}

export function monteCarlo(trials: number) {
  const rng = createRng(30791);
  let hits = 0;
  const points: { x: number; y: number; hit: boolean }[] = [];
  for (let i = 0; i < trials; i++) {
    const x = rng.next();
    const y = rng.next();
    const hit = x * x + y * y <= 1;
    if (hit) hits++;
    if (i < 300) points.push({ x, y, hit });
  }
  return { hits, points };
}

export const quarterHeight = (x: number) => Math.sqrt(Math.max(0, 1 - x * x));

export function stripEstimate(strips: number): number {
  return (
    (4 *
      Array.from({ length: strips }, (_, index) =>
        quarterHeight((index + 0.5) / strips),
      ).reduce((sum, height) => sum + height, 0)) /
    strips
  );
}

const modes = [
  "Ziegenproblem: bleiben",
  "Ziegenproblem: wechseln",
  "Vier vertauschte Briefe",
  "Gleicher Geburtstag unter 23 Personen",
];
const runActions: LabDefinition["actions"] = [
  {
    id: "add-100",
    label: "+100 Versuche",
    apply: (v) => ({ ...v, n: Math.min(10000, v.n + 100) }),
  },
  {
    id: "add-1000",
    label: "+1 000 Versuche",
    apply: (v) => ({ ...v, n: Math.min(10000, v.n + 1000) }),
  },
  {
    id: "reset",
    label: "Versuche zurücksetzen",
    apply: (v) => ({ ...v, n: 0 }),
  },
];

const treeLab = (tasks: LabGoal[]): LabDefinition => ({
  kind: "tree",
  title: "Zweimal aus der Urne ziehen",
  intro:
    "Ziehe den Regler für die Anzahl roter Kugeln oder verwende die Eingaberegler. Vergleiche die zweite Verzweigung mit und ohne Zurücklegen.",
  params: [
    range("red", "Rote Kugeln", 1, 8, 3),
    range("blue", "Blaue Kugeln", 1, 8, 2),
    {
      type: "choice",
      key: "replace",
      label: "Ziehverfahren",
      value: 0,
      options: [
        { value: 0, label: "Ohne Zurücklegen" },
        { value: 1, label: "Mit Zurücklegen" },
      ],
    },
  ],
  readouts: [
    {
      key: "rr",
      label: "Rot und Rot",
      unit: "%",
      digits: 2,
      compute: ({ red, blue, replace }) => {
        const p = urn(red, blue, replace);
        return 100 * p.red * p.redAfterRed;
      },
    },
    {
      key: "mixed",
      label: "Zwei verschiedene Farben",
      unit: "%",
      digits: 2,
      emphasis: true,
      compute: ({ red, blue, replace }) => 100 * twoColors(red, blue, replace),
    },
  ],
  goals: tasks,
});

const simLab: LabDefinition = {
  kind: "simulation",
  title: "Viele Versuche, eine relative Häufigkeit",
  intro:
    "Beim Wechseln und Bleiben kannst du dieselbe Versuchsfolge vergleichen. Bei den Briefen zählt nur »kein Brief passt«. Im Geburtstagsmodell sind alle 365 Tage gleich wahrscheinlich und unabhängig.",
  params: [
    {
      type: "choice",
      key: "mode",
      label: "Experiment",
      value: 0,
      options: modes.map((label, value) => ({ value, label })),
    },
    { type: "state", key: "n", value: 0, resetOnChange: true },
  ],
  readouts: [
    { key: "total", label: "Versuche", compute: ({ n }) => n },
    {
      key: "hits",
      label: "Treffer",
      compute: ({ mode, n }) => simulation(mode, n),
    },
    {
      key: "rate",
      label: "Relative Häufigkeit",
      compute: ({ mode, n }) =>
        n
          ? `${fmt((100 * simulation(mode, n)) / n)} %`
          : "Starte eine Versuchsreihe",
    },
  ],
  goals: goals(
    [
      "Simuliere mindestens 1 000 Runden, in denen du bei deiner Tür bleibst.",
      ({ mode, n }) => mode === 0 && n >= 1000,
    ],
    [
      "Wechsle die Tür und simuliere mindestens 1 000 Runden.",
      ({ mode, n }) => mode === 1 && n >= 1000,
    ],
    [
      "Schätze die Trefferwahrscheinlichkeit für vier vertauschte Briefe mit mindestens 1 000 Versuchen.",
      ({ mode, n }) => mode === 2 && n >= 1000,
    ],
  ),
  actions: runActions,
};

const piLab: LabDefinition = {
  kind: "monte-carlo",
  title: "Zwei Näherungen für π",
  intro:
    "Jeder Punkt landet gleichverteilt im Einheitsquadrat. Links siehst du die ersten 300 Punkte, die Auswertung berücksichtigt alle Versuche. Rechts siehst du die deterministischen Streifen.",
  params: [
    range("strips", "Anzahl Streifen", 2, 40, 4),
    { type: "state", key: "n", value: 0 },
  ],
  readouts: [
    {
      key: "mc",
      label: "π aus Treffern",
      emphasis: true,
      compute: ({ n }) =>
        n ? fmt((4 * monteCarlo(n).hits) / n, 4) : "Starte eine Versuchsreihe",
    },
    {
      key: "strips",
      label: "π aus Streifen",
      digits: 4,
      compute: ({ strips }) => stripEstimate(strips),
    },
    {
      key: "hits",
      label: "Punkte im Viertelkreis",
      compute: ({ n }) => monteCarlo(n).hits,
    },
  ],
  goals: goals(
    ["Erzeuge mindestens 100 Zufallspunkte.", ({ n }) => n >= 100],
    [
      "Erhöhe die Auflösung auf mindestens 20 Streifen.",
      ({ strips }) => strips >= 20,
    ],
    [
      "Vergleiche bei mindestens 5 000 Punkten und 30 Streifen beide π-Schätzungen.",
      ({ n, strips }) => n >= 5000 && strips >= 30,
    ],
  ),
  actions: runActions,
};

const probability = (label: string, value: number, ...slips: NumericalSlip[]) =>
  exactNumber(
    label,
    100 * value,
    "%",
    2,
    ...slips.map(([answer, hint]): NumericalSlip => [100 * answer, hint]),
    [value, "Du hast den Dezimalanteil eingegeben. Wandle ihn in Prozent um."],
  );
const pathRule = formula(
  "Pfadregeln",
  "P(Pfad) = Produkt der Astwahrscheinlichkeiten; P(Ereignis) = Summe der passenden Pfade",
  "Prozentangaben vor der Rechnung in Anteile umwandeln",
);

export const CHANCE = [
  lesson(
    "baumdiagramm",
    "Baumdiagramme und Urnen",
    "Mehrere Zufallsschritte ordnen",
    "Ein Baumdiagramm zeigt, welches Ergebnis nach einem Zwischenschritt noch möglich ist.",
    "Zeichne pro Versuchsstufe eine Verzweigung; an jedem Knoten ergänzen sich die ausgehenden Wahrscheinlichkeiten zu 1. Mit Zurücklegen bleibt die Zusammensetzung gleich. Ohne Zurücklegen fehlt die gezogene Kugel, und beim nächsten Zug steht im Nenner eine Kugel weniger. Andere Situationen lassen sich als Urne modellieren, etwa Lose oder Buchstaben.",
    "In einer Urne liegen 3 rote und 2 blaue Kugeln. Der erste rote Ast hat Wahrscheinlichkeit 3 : 5. Nach Rot bleiben 2 rote von 4 Kugeln, nach Blau 3 rote von 4. Die Äste zur zweiten roten Kugel haben deshalb je nach Vorgeschichte unterschiedliche Beschriftungen.",
    "Beschrifte jeden Ast aus Sicht des Knotens, von dem er ausgeht.",
    [
      formula(
        "Astwahrscheinlichkeit",
        "P = günstige verbliebene Kugeln : alle verbliebenen Kugeln",
        "Jede verbliebene Kugel ist gleich wahrscheinlich",
      ),
    ],
    Q(
      "Welche Wahrscheinlichkeit hat Rot im zweiten Zug nach Blau, ohne Zurücklegen, bei 3 roten und 2 blauen Kugeln?",
      "3 : 4",
      "3 : 5",
      "2 : 4",
      "Es bleiben 3 rote Kugeln unter insgesamt 4.",
    ),
    treeLab(
      goals(
        [
          "Lege beim Startverhältnis nach dem Zug wieder zurück.",
          ({ replace }) => replace === 1,
        ],
        [
          "Entferne bis auf eine alle roten Kugeln und ziehe ohne Zurücklegen. Der Pfad Rot–Rot ist unmöglich.",
          ({ red, replace }) => red === 1 && replace === 0,
        ],
        [
          "Stelle gleich viele rote und blaue Kugeln ein und lege zurück.",
          ({ red, blue, replace }) => red === blue && replace === 1,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const red = rng.int(2, 7),
          blue = rng.int(2, 6);
        return practice(
          level,
          `In der Urne liegen ${red} rote und ${blue} blaue Kugeln. Beim ersten Zug fällt Rot. Wie wahrscheinlich ist Blau im zweiten Zug ohne Zurücklegen?`,
          `Eine Klasse hat ${red} Tickets für das Museum und ${blue} fürs Theater. Bei der Vergabe ohne Zurücklegen ging das erste Ticket ans Theater. Wie wahrscheinlich ist für die zweite Person ein Museumsticket?`,
          [
            probability(
              "Wahrscheinlichkeit =",
              (level === 1 ? blue : red) / (red + blue - 1),
              [
                (level === 1 ? blue : red) / (red + blue),
                "Das erste Los fehlt. Verringere den Nenner beim zweiten Zug um eins.",
              ],
            ),
          ],
          "Verändere zuerst den Vorrat entsprechend der ersten Ziehung.",
          `Es bleiben ${red + blue - 1} Lose, davon ${level === 1 ? blue : red} für das gefragte Ergebnis.`,
          `${fmt((100 * (level === 1 ? blue : red)) / (red + blue - 1))} %`,
        );
      },
      (rng, level) => {
        const red = rng.int(3, 8),
          blue = rng.int(2, 5);
        const p = urn(red, blue, 0);
        return practice(
          level,
          `Ziehe zweimal ohne Zurücklegen aus ${red} roten und ${blue} blauen Kugeln. Wie groß ist die Wahrscheinlichkeit des ersten roten Astes?`,
          `Aus ${red} gültigen und ${blue} ungültigen Gutscheinen wurde zuerst ein gültiger gezogen. Finde die Wahrscheinlichkeit für einen ungültigen beim nächsten Zug und ob sie gegenüber dem ersten Zug gestiegen ist.`,
          level === 1
            ? [
                probability("Erster roter Ast =", p.red, [
                  p.redAfterRed,
                  "Beim ersten Zug ist der Vorrat noch vollständig.",
                ]),
              ]
            : [
                probability("Nächster ungültiger =", 1 - p.redAfterRed, [
                  1 - p.red,
                  "Das ist der Anteil beim ersten Zug. Die gültige Karte wurde inzwischen entfernt.",
                ]),
                choiceField(
                  "Im Vergleich zum ersten Zug",
                  ["Gestiegen", "Gesunken", "Unverändert"],
                  0,
                  {
                    Gesunken:
                      "Es gibt weiterhin gleich viele ungültige Gutscheine und insgesamt ein Los weniger.",
                    Unverändert:
                      "Die erste Karte wurde entfernt: Der Nenner des Anteils ist kleiner geworden.",
                  },
                ),
              ],
          "Bei derselben Zahl günstiger Lose vergrößert ein kleinerer Nenner die Wahrscheinlichkeit.",
          level === 1
            ? `Erster Zug: ${red} von ${red + blue}.`
            : `Nach dem ersten Zug: ${blue} von ${red + blue - 1}.`,
          `${fmt(100 * (level === 1 ? p.red : 1 - p.redAfterRed))} %${level === 1 ? "" : "; gestiegen"}`,
        );
      },
    ),
  ),
  lesson(
    "pfadregeln",
    "Pfadregeln anwenden",
    "Entlang eines Pfades multiplizieren, über Pfade summieren",
    "Ein Ereignis wie »genau einmal Rot« kann sich auf verschiedene Weisen ergeben.",
    "Multipliziere die Astwahrscheinlichkeiten eines vollständigen Pfades. Das entspricht einem Anteil von einem Anteil. Gehören mehrere Pfade zum Ereignis, addierst du deren Wahrscheinlichkeiten. Verschiedene vollständige Pfade schließen einander aus. Für »mindestens einmal« kann das Gegenereignis »keinmal« schneller sein.",
    "Bei 3 roten und 2 blauen Kugeln ohne Zurücklegen ist P(Rot, Blau) = 3 : 5 · 2 : 4 = 0,3. P(Blau, Rot) = 2 : 5 · 3 : 4 = 0,3. Also hat »genau einmal Rot« die Wahrscheinlichkeit 0,6.",
    "Ein Pfad entspricht einem konkreten Ablauf, ein Ereignis kann mehrere Pfade umfassen.",
    [
      pathRule,
      formula(
        "Gegenereignis",
        "P(mindestens ein Treffer) = 1 − P(kein Treffer)",
        "Das Gegenereignis umfasst alle übrigen Pfade",
      ),
    ],
    Q(
      "Welche Pfade gehören zu »mindestens eine rote Kugel« bei zwei Zügen?",
      "RR, RB und BR",
      "Nur RB und BR",
      "Nur RR",
      "Alles außer BB enthält mindestens ein R.",
    ),
    treeLab(
      goals(
        [
          "Erreiche genau 50 % für zwei verschiedene Farben beim Ziehen mit Zurücklegen.",
          ({ red, blue, replace }) => red === blue && replace === 1,
        ],
        [
          "Erreiche 100 % für zwei verschiedene Farben beim Ziehen ohne Zurücklegen.",
          ({ red, blue, replace }) => red === 1 && blue === 1 && replace === 0,
        ],
        [
          "Erreiche genau 10 % für zweimal Rot: nimm 2 rote und 3 blaue Kugeln ohne Zurücklegen.",
          ({ red, blue, replace }) => red === 2 && blue === 3 && replace === 0,
        ],
      ),
    ),
    exercises(
      (rng, level) => {
        const red = rng.int(2, 7),
          blue = rng.int(2, 6);
        const p = urn(red, blue, 0);
        const answer =
          level === 1 ? p.red * p.redAfterRed : twoColors(red, blue, 0);
        return practice(
          level,
          `Eine Urne enthält ${red} rote und ${blue} blaue Kugeln. Berechne P(RR) beim Ziehen ohne Zurücklegen.`,
          `Für ein Tandem werden aus ${red} Personen der Klasse A und ${blue} der Klasse B zwei verschiedene Personen ausgelost. Wie wahrscheinlich sind sie aus verschiedenen Klassen?`,
          [
            probability(
              "P =",
              answer,
              level === 1
                ? [
                    p.red ** 2,
                    "Die erste rote Kugel fehlt beim zweiten Zug. Die beiden roten Äste haben verschiedene Anteile.",
                  ]
                : [
                    answer / 2,
                    "Das ist ein einzelner Pfad. Auch die umgekehrte Reihenfolge gehört zum Ereignis.",
                  ],
            ),
          ],
          "Multipliziere zuerst auf dem Pfad; addiere, falls beide Reihenfolgen passen.",
          level === 1
            ? `P(RR) = ${red} : ${red + blue} · ${red - 1} : ${red + blue - 1}.`
            : `P(AB) = ${red} : ${red + blue} · ${blue} : ${red + blue - 1}; P(BA) ist gleich groß.`,
          `${fmt(100 * answer)} %`,
        );
      },
      (rng, level) => {
        const sides = rng.int(4, 10);
        const answer =
          level === 1
            ? ((sides - 1) / sides) ** 2
            : 1 - ((sides - 1) / sides) ** 3;
        return practice(
          level,
          `Ein fairer ${sides}-seitiger Würfel wird zweimal geworfen. Berechne die Wahrscheinlichkeit, dass die höchste Augenzahl ausbleibt.`,
          `Du gewinnst, wenn bei drei Würfen mit einem fairen ${sides}-seitigen Würfel mindestens einmal die höchste Augenzahl fällt. Bestimme deine Gewinnchance.`,
          [
            probability("P =", answer, [
              1 - answer,
              "Das ist die Wahrscheinlichkeit des Gegenereignisses. Lies noch einmal, ob kein Treffer oder mindestens ein Treffer gesucht ist.",
            ]),
          ],
          "Bilde erst den Pfad »kein Treffer«. Beim Gewinn ist das das Gegenereignis.",
          `Die Wahrscheinlichkeit für eine kleinere Zahl ist ${sides - 1} : ${sides}; multipliziere sie pro Wurf einmal.`,
          `${fmt(100 * answer)} %`,
        );
      },
    ),
  ),
  lesson(
    "zufallssimulation",
    "Zufallsexperimente simulieren",
    "Treffer zählen und Modelle prüfen",
    "Mit vielen simulierten Versuchen kannst du eine Wahrscheinlichkeit schätzen, auch wenn der Baum unübersichtlich wäre.",
    "Lege zuerst Modell und Treffer fest. Beim Ziegenproblem wählst du eine von drei Türen; die Spielleitung kennt den Gewinn, öffnet immer eine andere Tür mit Ziege und bietet immer einen Wechsel an. Wechseln gewinnt genau dann, wenn deine erste Wahl falsch war. Bei vier Briefen ziehst du zufällige Anordnungen ohne Wiederholung und zählst die Anordnungen ohne passenden Umschlag. Im Geburtstagsmodell überprüfst du eine berechnete Wahrscheinlichkeit, indem du Paarungen unter 23 zufällig gezogenen Tagen zählst.",
    "Bei 1 000 simulierten Wechseln führten beispielsweise 663 zum Gewinn. Die Schätzung beträgt 66,3 %. Der theoretische Wert ist 2 : 3. Andere Versuchsreihen können etwas abweichen; eine größere Stichprobe schwankt typischerweise weniger.",
    "Relative Häufigkeit = Treffer : Versuche. Prüfe, ob die Regeln der Simulation zur Situation passen.",
    [
      formula(
        "Relative Häufigkeit",
        "h = Treffer : Versuche",
        "Die Versuche folgen jeweils denselben Modellregeln",
      ),
    ],
    Q(
      "Wann gewinnt Wechseln beim Ziegenproblem?",
      "Wenn die erste Wahl eine Ziege verdeckt",
      "Wenn die erste Wahl den Gewinn verdeckt",
      "Immer, sobald noch zwei Türen zu sind",
      "Die Spielleitung lässt bei falscher Erstwahl nur die Gewinntür als Wechselmöglichkeit übrig.",
    ),
    simLab,
    exercises(
      (rng, level) => {
        const n = 100 * rng.int(5, 15),
          hits = Math.round((n * 2) / 3) + rng.int(2, 9);
        return practice(
          level,
          `Bei ${n} Versuchen wird ${hits}-mal gewonnen. Berechne die relative Häufigkeit in Prozent.`,
          `Ein Wechselmodell liefert ${hits} Gewinne in ${n} Runden. Um wie viele Prozentpunkte liegt das Ergebnis über der theoretischen Wahrscheinlichkeit 2 : 3?`,
          [
            exactNumber(
              level === 1 ? "Häufigkeit =" : "Abstand =",
              100 * (hits / n - (level === 1 ? 0 : 2 / 3)),
              level === 1 ? "%" : "Prozentpunkte",
              2,
              [
                level === 1 ? hits / n : (100 * hits) / n,
                level === 1
                  ? "Das ist der Dezimalanteil. Für Prozent multiplizierst du mit 100."
                  : "Das ist die simulierte Trefferquote. Ziehe die theoretische Trefferquote in Prozent ab.",
              ],
            ),
          ],
          "Bilde erst Treffer : Versuche. Für Prozentpunkte subtrahierst du zwei Prozentwerte.",
          `Die simulierte Quote ist 100 · ${hits} : ${n} ≈ ${fmt((100 * hits) / n)} %.`,
          fmt(100 * (hits / n - (level === 1 ? 0 : 2 / 3))),
        );
      },
      (rng, level) => {
        const mode = rng.pick([2, 3]),
          n = rng.int(2, 9) * 100;
        const hits = simulation(mode, n);
        return practice(
          level,
          `${n} Wiederholungen von »${modes[mode]}« ergeben ${hits} Treffer. Schätze P in Prozent.`,
          `Du willst »${modes[mode]}« untersuchen. Modell A erlaubt beim Ziehen ${mode === 2 ? "jeden Umschlag nur einmal" : "gleiche Tage"}, Modell B ${mode === 2 ? "denselben Umschlag mehrfach" : "nur verschiedene Tage"}. Wähle das passende Modell und schätze P aus ${hits} Treffern in ${n} Durchläufen.`,
          level === 1
            ? [probability("Schätzung =", hits / n)]
            : [
                choiceField("Modell", ["A", "B"], 0, {
                  B:
                    mode === 2
                      ? "Jeder Umschlag wird genau einmal vergeben. Mehrfachbelegung passt nicht zum Experiment."
                      : "Mehrere Personen können denselben Geburtstag haben. Ohne Wiederholung könnte es keinen Treffer geben.",
                }),
                probability("Schätzung =", hits / n),
              ],
          "Prüfe, welche Wiederholung in der realen Situation möglich ist, und bilde den Trefferanteil.",
          `${hits} : ${n} ist die relative Häufigkeit; Modell A bildet das Experiment ab.`,
          `${fmt((100 * hits) / n)} %`,
        );
      },
    ),
  ),
  lesson(
    "monte-carlo",
    "π mit Zufall und Streifen schätzen",
    "Zwei Methoden zur Flächennäherung",
    "Ein Flächenverhältnis wird zur Trefferwahrscheinlichkeit, wenn du gleichverteilt Punkte wirfst.",
    "In einem Quadrat mit Seitenlänge 1 liegt ein Viertelkreis vom Radius 1. Ein zufälliger Punkt ist innen, wenn x² + y² ≤ 1. Der Flächenanteil ist π : 4. Darum schätzt 4 · Treffer : Versuche die Zahl π. Die Streifenmethode teilt das Quadrat gleichmäßig senkrecht auf und ersetzt jeden Kreisbogenabschnitt durch ein Rechteck mit mittlerer x-Position als Messstelle.",
    "Bei 785 Treffern aus 1 000 Punkten erhältst du 3,14. Zwei Streifen von der Breite 0,5 haben Höhen √(1 − 0,25²) und √(1 − 0,75²). Viermal ihre Gesamtfläche ergibt ungefähr 3,26. Mehr Streifen verfeinern die geometrische Näherung; mehr Zufallspunkte verringern typischerweise die Streuung.",
    "Zufallspunkte schätzen eine Fläche statistisch. Streifen nähern dieselbe Fläche mit Rechtecken an.",
    [
      formula(
        "Monte-Carlo-Schätzung",
        "π ≈ 4 · Treffer : Versuche",
        "Treffer: x² + y² ≤ 1",
      ),
      formula(
        "Streifenmethode",
        "π ≈ 4 · Breite · Summe der Streifenhöhen",
        "Höhe = √(1 − x²) am Streifenmittelpunkt",
      ),
    ],
    Q(
      "Warum wird der Trefferanteil mit 4 multipliziert?",
      "Der Trefferbereich ist nur ein Viertel des Einheitskreises.",
      "Das Quadrat hat vier Ecken.",
      "Vier Punkte ergeben eine Treffergruppe.",
      "Der ganze Einheitskreis hat die Fläche π; seine vier gleich großen Viertel füllen je einen Quadranten.",
    ),
    piLab,
    exercises(
      (rng, level) => {
        const n = rng.int(3, 12) * 100,
          hits = monteCarlo(n).hits;
        const estimate = (4 * hits) / n;
        return practice(
          level,
          `Im Einheitsquadrat treffen ${hits} von ${n} Punkten den Viertelkreis. Berechne die Schätzung für π.`,
          `Ein Protokoll meldet ${hits} Treffer unter ${n} Punkten. Wie groß ist die absolute Abweichung der π-Schätzung von π ≈ 3,14159? Runde auf drei Nachkommastellen.`,
          [
            exactNumber(
              "Wert =",
              level === 1 ? estimate : Math.abs(estimate - 3.14159),
              "",
              3,
              [
                level === 1 ? hits / n : estimate,
                level === 1
                  ? "Du hast den Viertelkreisanteil. Für die Schätzung der ganzen Kreisfläche multiplizierst du ihn mit vier."
                  : "Das ist die Schätzung für π. Vergleiche sie mit dem angegebenen Referenzwert.",
              ],
            ),
          ],
          "Bilde viermal den Trefferanteil; beim Abstand nimmst du den Betrag der Differenz.",
          `4 · (${hits} : ${n}) ≈ ${fmt(estimate, 4)}.`,
          fmt(level === 1 ? estimate : Math.abs(estimate - 3.14159), 3),
        );
      },
      (rng, level) => {
        const strips = rng.int(4, 12);
        const x = rng.int(2, 8) / 10;
        return practice(
          level,
          `Wie hoch ist das Rechteck, wenn sein Mittelpunkt bei x = ${fmt(x)} liegt?`,
          `Eine Streifennäherung teilt ein Einheitsquadrat in ${strips} Rechtecke. Wie groß ist der Beitrag des ersten Rechtecks zur Schätzung für π?`,
          [
            exactNumber(
              "Ergebnis =",
              level === 1
                ? quarterHeight(x)
                : (4 * quarterHeight(0.5 / strips)) / strips,
              "",
              3,
              [
                level === 1 ? 1 - x * x : quarterHeight(0.5 / strips) / strips,
                level === 1
                  ? "Das ist das Quadrat der Höhe. Ziehe daraus die Wurzel."
                  : "Das ist die Fläche des Streifens. Für seinen Beitrag zur Schätzung für π vervierfachst du sie.",
              ],
            ),
          ],
          "Lies die Höhe aus x² + y² = 1 ab. Bei der Fläche gehen Breite und der Faktor 4 ein.",
          level === 1
            ? `y = √(1 − ${fmt(x)}²).`
            : `Breite 1 : ${strips}, Mittelpunkt 1 : ${2 * strips}; multipliziere die Fläche mit 4.`,
          fmt(
            level === 1
              ? quarterHeight(x)
              : (4 * quarterHeight(0.5 / strips)) / strips,
            3,
          ),
        );
      },
    ),
  ),
];
