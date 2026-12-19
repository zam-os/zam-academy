import { fmt, frac } from "../exercises/format";
import {
  DIE_EVENTS,
  FREQUENCY_STEPS,
  dieEvent,
  dieOutcomes,
  numberSet,
  simulatedFrequency,
} from "../lab/views-probability";
import type { ChoiceParam, LabValues, Lesson } from "../model/types";
import { choiceField, numberField } from "./helpers";

const common = {
  stageId: "stage-5-daten-zufall",
  tracks: ["I", "II_III"] as Lesson["tracks"],
  lehrplan: "M9 LB 8 (I) · M9 LB 7 (II/III): Daten und Zufall",
  requiredCorrect: 3,
};
const dice: ChoiceParam = {
  type: "choice", key: "sides", label: "Fairer Würfel",
  options: [6, 8].map((value) => ({ value, label: `${value} Seiten` })), value: 6,
};
const percentage = (share: number) => `${fmt(100 * share, 1)} %`;

const outcomes: Lesson = {
  ...common,
  id: "dz-6-ergebnisraum",
  stepNumber: 1,
  title: "5.1 Ergebnisraum und Gegenereignis",
  subtitle: "Welche Ergebnisse gehören zu welchem Ereignis?",
  whyItMatters: "Wenn du zuerst alle möglichen Ergebnisse aufschreibst, kannst du erkennen, welche davon zu einer Spielregel passen.",
  explanationHtml: `
    <p>Bei einem Wurf ist die gewürfelte Augenzahl ein <strong>Ergebnis</strong>. Der <strong>Ergebnisraum Ω</strong> ist die Menge aller möglichen Ergebnisse. Bei einem normalen Würfel ist Ω = {1; 2; 3; 4; 5; 6}.</p>
    <div class="example">Das <strong>Ereignis</strong> E „gerade Augenzahl“ ist die Teilmenge {2; 4; 6}. Das <strong>Gegenereignis</strong> Ē „keine gerade Augenzahl“ enthält genau die übrigen Ergebnisse, also {1; 3; 5}. Bei einem fairen Würfel sind beide Ereignisse gleich wahrscheinlich: jeweils 3 von 6.</div>
    <p>Auch die leere Menge ∅ ist ein Ereignis. Sie tritt nie ein. Das Ereignis Ω tritt immer ein.</p>
    <div class="merke"><strong>Merke:</strong> E und Ē haben kein gemeinsames Ergebnis. Zusammen ergeben sie Ω. Deshalb gilt P(Ē) = 1 − P(E).</div>
  `,
  formulas: [
    { name: "Gegenereignis", html: "Ē = Ω ∖ E", quantities: "Alle Ergebnisse aus Ω, die nicht zu E gehören" },
    { name: "Wahrscheinlichkeit des Gegenereignisses", html: "P(Ē) = 1 − P(E)", quantities: "E und Ē schließen sich aus und ergänzen sich zu Ω" },
  ],
  quiz: {
    question: "E bedeutet „eine Zahl kleiner als 3“. Was ist bei einem normalen Würfel das Gegenereignis?",
    options: ["{3; 4; 5; 6}", "{4; 5; 6}", "{1; 2; 3}"],
    correctIndex: 0,
    explanation: "E = {1; 2}. Auch die 3 ist nicht kleiner als 3 und gehört deshalb zu Ē.",
  },
  lab: {
    kind: "outcomes",
    title: "Labor: Ergebnisse markieren",
    intro: "Wähle ein Ereignis und wechsle zur Gegenansicht. Jedes Feld steht für eine mögliche Augenzahl.",
    params: [
      dice,
      { type: "choice", key: "event", label: "Ereignis E", options: DIE_EVENTS.map(({ label }, value) => ({ label, value })), value: 0 },
      { type: "choice", key: "complement", label: "Markiert ist", options: [{ value: 0, label: "Ereignis E" }, { value: 1, label: "Gegenereignis Ē" }], value: 0 },
    ],
    readouts: [
      { key: "space", label: "Ergebnisraum Ω", compute: (v) => numberSet(dieOutcomes(v.sides)) },
      { key: "subset", label: "Markierte Teilmenge", emphasis: true, compute: (v) => numberSet(dieEvent(v)) },
      { key: "probability", label: "Wahrscheinlichkeit", compute: (v) => percentage(dieEvent(v).length / v.sides) },
    ],
    goals: [
      { id: "einzeln", text: "Markiere nur die Sechs.", check: (v) => v.event === 1 && v.complement === 0 },
      { id: "uebrig", text: "Markiere beim Würfel mit acht Seiten alle Ergebnisse außer der Sechs.", check: (v) => v.sides === 8 && v.event === 1 && v.complement === 1 },
      { id: "grenze", text: "Markiere das Gegenereignis zu „Augenzahl größer als 2“.", check: (v) => v.event === 2 && v.complement === 1 },
    ],
  },
  exercises: [
    {
      id: "menge",
      make: (rng, level) => {
        const sides = rng.pick([6, 8, 10, 12]);
        const limit = rng.int(2, sides - 2);
        const all = dieOutcomes(sides);
        const lower = numberSet(all.slice(0, limit - 1));
        const upper = numberSet(all.slice(limit - 1));
        const withoutBoundary = numberSet(all.slice(limit));
        if (level === 1) {
          return {
            prompt: `Ein Würfel trägt die Zahlen von 1 bis ${sides}. Gib den Ergebnisraum und das Ereignis E „Augenzahl kleiner als ${limit}“ an.`,
            given: [`${sides} Seiten`],
            formulaHint: "Ω enthält alle Zahlen auf dem Würfel. Für E gilt die strenge Grenze.",
            fields: [choiceField("Ω", [numberSet(all), withoutBoundary, lower], 0), choiceField("E", [upper, lower, numberSet(all.slice(0, limit))], 1)],
            steps: [`Alle ${sides} Augenzahlen bilden Ω.`, `Die ${limit} selbst zählt nicht mit. <strong>Ω = ${numberSet(all)}, E = ${lower}</strong>`],
          };
        }
        return {
          prompt: `Bei einem Spiel mit ${sides} gleich großen, von 1 bis ${sides} nummerierten Glücksradfeldern gewinnst du mit einer Zahl kleiner als ${limit}. Bei welchen Zahlen verlierst du, und wie wahrscheinlich ist das?`,
          given: ["Jede Zahl steht genau einmal auf dem Rad."],
          fields: [choiceField("Verlust", [withoutBoundary, lower, upper], 2), numberField("P(Verlust) =", (sides - limit + 1) / sides, "", 4)],
          steps: [`Schon bei ${limit} verlierst du. Das ergibt ${sides - limit + 1} gleich wahrscheinliche Verlustfelder.`, `<strong>${upper}; P(Verlust) = ${sides - limit + 1}/${sides}</strong>`],
        };
      },
    },
    {
      id: "gegenereignis-einstufig",
      make: (rng, level) => {
        const total = rng.pick([10, 20, 25, 50]);
        const wins = rng.int(2, Math.floor(total / 2));
        const remaining = total - wins;
        return {
          prompt: level === 1
            ? `In einer Trommel liegen ${total} gleichartige Lose, davon ${wins} Gewinnlose. Du ziehst ein Los. Gib das Gegenereignis zu „ein Gewinnlos“ und seine Wahrscheinlichkeit an.`
            : `In einem Spiel ziehst du blind eines von ${total} Losen. Davon sind ${wins} Gewinne. Darf die Spielleitung behaupten, dass du mit mindestens 75 % Wahrscheinlichkeit eine Niete ziehst?`,
          given: [`${wins} Gewinne unter ${total} Losen`],
          formulaHint: "Alle Lose ohne Gewinn gehören zum Gegenereignis.",
          fields: [
            level === 1 ? choiceField("Gegenereignis", ["ein anderes Gewinnlos", "eine Niete", "irgendein Los"], 1)
              : choiceField("Mindestens 75 %?", ["ja", "nein"], remaining * 4 >= total * 3 ? 0 : 1),
            numberField("P(Niete) =", remaining / total, "", 4),
          ],
          steps: [`Es gibt ${total} − ${wins} = ${remaining} Nieten.`, `<strong>P(Niete) = ${remaining}/${total} = ${percentage(remaining / total)}</strong>`],
        };
      },
    },
  ],
  celebrationMessage: "Du bildest den Ergebnisraum und findest zu einem Ereignis sein Gegenereignis.",
};

const laplace: Lesson = {
  ...common,
  id: "dz-7-laplace",
  stepNumber: 2,
  title: "5.2 Laplace-Wahrscheinlichkeit",
  subtitle: "Wann darfst du günstige Ergebnisse zählen?",
  whyItMatters: "Nur weil ein Los gewinnt oder verliert, sind Gewinn und Verlust noch lange nicht gleich wahrscheinlich.",
  explanationHtml: `
    <p>Ein <strong>Laplace-Experiment</strong> hat endlich viele mögliche Ergebnisse, die alle gleich wahrscheinlich sind. Dann gilt P(E) = ${frac("|E|", "|Ω|")}: Anzahl der für E günstigen Ergebnisse geteilt durch die Anzahl aller möglichen Ergebnisse.</p>
    <div class="example">Ein fairer Würfel zeigt mit Wahrscheinlichkeit ${frac(1, 6)} eine Sechs. Es gibt ein günstiges und fünf ungünstige Ergebnisse. „Eins zu fünf“ beschreibt hier das Verhältnis günstig zu ungünstig; der Nenner der Wahrscheinlichkeit ist 6.</div>
    <p>In einer Urne liegen drei rote und zwei blaue gleichartige Kugeln. Beim blinden Ziehen ist jede einzelne Kugel gleich wahrscheinlich. Die beiden Farben sind es nicht. Für Rot gilt P(Rot) = ${frac(3, 5)}, nicht ${frac(1, 2)}. Bei einem unterschiedlich breiten Glücksrad reicht es ebenfalls nicht, die Farben zu zählen.</p>
    <div class="merke"><strong>Merke:</strong> Prüfe zuerst, ob deine einzelnen Ergebnisse gleich wahrscheinlich sind. Beim Zählen teilst du dann durch alle Ergebnisse, nicht nur durch die ungünstigen.</div>
  `,
  formulas: [{ name: "Laplace-Wahrscheinlichkeit", html: `P(E) = ${frac("|E|", "|Ω|")}`, quantities: "Nur für endlich viele gleich wahrscheinliche Ergebnisse" }],
  quiz: {
    question: "Ein Glücksrad besteht aus einem breiten und einem halb so breiten Feld. Ist jedes Feld gleich wahrscheinlich?",
    options: ["Ja, denn es gibt genau zwei Felder.", "Nein, das breitere Feld ist wahrscheinlicher.", "Nein, das schmalere Feld ist wahrscheinlicher."],
    correctIndex: 1,
    explanation: "Die gleich wahrscheinlichen Ergebnisse müssen gleich große Abschnitte sein. Das breite Feld nimmt zwei solcher Abschnitte ein.",
  },
  lab: {
    kind: "laplace",
    title: "Labor: Kugeln zählen",
    intro: "Stelle die Urne ein. Vergleiche die Chance, eine bestimmte Nummer zu ziehen, mit den Wahrscheinlichkeiten der beiden Farben.",
    params: [
      { type: "range", key: "rot", label: "Rote Kugeln", unit: "", min: 1, max: 8, step: 1, value: 3 },
      { type: "range", key: "blau", label: "Blaue Kugeln", unit: "", min: 1, max: 8, step: 1, value: 2 },
    ],
    readouts: [
      { key: "number", label: "P(eine bestimmte Nummer)", compute: (v) => `1/${v.rot + v.blau}` },
      { key: "red", label: "P(Rot)", emphasis: true, compute: (v) => percentage(v.rot / (v.rot + v.blau)) },
      { key: "blue", label: "P(Blau)", compute: (v) => percentage(v.blau / (v.rot + v.blau)) },
    ],
    goals: [
      { id: "halb", text: "Mache beide Farben gleich wahrscheinlich.", check: (v) => v.rot === v.blau },
      { id: "drittel", text: "Stelle die Urne so ein, dass P(Rot) genau ein Drittel ist.", check: (v) => 2 * v.rot === v.blau },
      { id: "viertel", text: "Finde eine Urne mit P(Rot) = 75 % und insgesamt acht Kugeln.", check: (v) => v.rot === 6 && v.blau === 2 },
    ],
  },
  exercises: [
    {
      id: "laplace-zaehlen",
      make: (rng, level) => {
        const total = rng.pick([10, 12, 16, 20]);
        const wins = rng.int(2, total / 2 - 1);
        const losses = total - wins;
        return {
          prompt: level === 1
            ? `Du ziehst blind aus ${total} gleichartigen Losen. ${wins} davon gewinnen. Berechne die Gewinnwahrscheinlichkeit.`
            : `An einer Losbude steht: „Auf ${wins} Gewinnlose kommen ${losses} Nieten.“ Ein Los wird blind gezogen. Gib die Gewinnwahrscheinlichkeit als Bruch oder Dezimalzahl an.`,
          given: [`${wins} Gewinne`, level === 1 ? `${total} Lose` : `${losses} Nieten`],
          formulaHint: "Günstige Ergebnisse : alle Ergebnisse",
          fields: [numberField("P(Gewinn) =", wins / total, "", 4, {
            slips: [{ value: wins / losses, hint: "Teile durch alle Lose, nicht nur durch die Nieten." }],
          })],
          steps: [`${wins} + ${losses} = ${total} gleich wahrscheinliche Lose.`, `<strong>P(Gewinn) = ${wins}/${total}</strong>`],
        };
      },
    },
    {
      id: "gleiche-ergebnisse",
      make: (rng, level) => {
        const red = rng.int(2, 6);
        const blue = red + rng.int(1, 5);
        const total = red + blue;
        const sectors = rng.pick([3, 4, 5, 6]);
        const angle = 360 / sectors;
        return {
          prompt: level === 1
            ? `Ein faires Glücksrad hat ${red} rote und ${blue} blaue Felder gleicher Größe. Ist jede Farbe gleich wahrscheinlich? Berechne P(Rot).`
            : `Bei einem Glücksrad misst das rote Feld ${angle}°. Das blaue Feld nimmt den ganzen Rest ein. Welche Ergebnisse darfst du als gleich wahrscheinlich zählen? Berechne P(Rot).`,
          given: level === 1 ? [`${total} gleich große Felder`] : ["Der ganze Kreis misst 360°."],
          formulaHint: "Zähle gleich große Felder, nicht die Farben.",
          fields: level === 1
            ? [choiceField("Farben gleich wahrscheinlich?", ["ja", "nein"], 1), numberField("P(Rot) =", red / total, "", 4)]
            : [choiceField("Gleich wahrscheinliche Ergebnisse", ["die beiden Farben", `${sectors} gleich große Kreissektoren zu je ${angle}°`, "zwei Kreishälften, eine je Farbe"], 1), numberField("P(Rot) =", 1 / sectors, "", 4)],
          steps: level === 1
            ? [`Blau belegt mehr Felder als Rot.`, `<strong>P(Rot) = ${red}/${total}</strong>`]
            : [`Rot belegt einen von ${sectors} gleich großen Sektoren, Blau die übrigen.`, `<strong>P(Rot) = 1/${sectors}</strong>`],
        };
      },
    },
  ],
  celebrationMessage: "Du erkennst gleich wahrscheinliche Ergebnisse und berechnest Laplace-Wahrscheinlichkeiten.",
};

const currentTrials = (v: LabValues) => FREQUENCY_STEPS[v.batch - 1] ?? 0;

const frequency: Lesson = {
  ...common,
  id: "dz-8-grosse-zahlen",
  stepNumber: 3,
  title: "5.3 Das empirische Gesetz der großen Zahlen",
  subtitle: "Schätzen, würfeln und mit dem Modell vergleichen",
  whyItMatters: "Eine kurze Versuchsreihe kann stark schwanken. Mehr Versuche geben dir meist eine bessere Grundlage, um eine Wahrscheinlichkeit zu schätzen.",
  explanationHtml: `
    <p>Die <strong>absolute Häufigkeit</strong> zählt, wie oft E beobachtet wurde. Die <strong>relative Häufigkeit</strong> teilt diese Anzahl durch die Zahl der Versuche. Bei vielen unabhängigen Wiederholungen unter gleichen Bedingungen stabilisiert sich die relative Häufigkeit meist in der Nähe der Wahrscheinlichkeit. Das beobachtest du als <strong>empirisches Gesetz der großen Zahlen</strong>.</p>
    <div class="example">Du erwartest bei einem fairen Würfel ungefähr jede sechste Augenzahl als Sechs, also rund 16,7 %. In einer Reihe aus 20 Würfen fallen 2 Sechsen: 10 %. In einer längeren Reihe aus 600 Würfen fallen 102 Sechsen: 17 %. Die Abstände zum berechneten Wert sind rund 6,7 und 0,3 Prozentpunkte.</div>
    <p>Eine lange Reihe muss nicht genau bei 16,7 % landen. Der Abstand kann zwischendurch wachsen. Bei einem unbekannten Modell, etwa einem Reißnagel auf Spitze oder Seite, kannst du mit Wiederholungen schätzen; die beiden Lagen müssen nicht gleich wahrscheinlich sein.</p>
    <div class="merke"><strong>Merke:</strong> Die Wahrscheinlichkeit beschreibt das Modell. Die relative Häufigkeit ist ein Messwert, der sich von Versuch zu Versuch ändern kann.</div>
  `,
  formulas: [{ name: "Relative Häufigkeit", html: `h(E) = ${frac("Anzahl Treffer", "Anzahl Versuche")}`, quantities: "Gemessener Anteil in einer Versuchsreihe" }],
  quiz: {
    question: "Was kann in einer längeren Reihe fairer Würfe passieren?",
    options: ["Die relative Häufigkeit muss bei jedem Wurf näher an 1/6 liegen.", "Die relative Häufigkeit schwankt weiter und liegt meist in der Nähe von 1/6.", "Nach fünf Würfen ohne Sechs ist die Sechs beim nächsten Wurf wahrscheinlicher."],
    correctIndex: 1,
    explanation: "Die einzelnen Würfe bleiben unabhängig. Die Häufigkeit stabilisiert sich typischerweise erst über viele Versuche.",
  },
  lab: {
    kind: "frequency",
    title: "Labor: Wie oft fällt eine Sechs?",
    intro: "Schätze, wie viel Prozent der Würfe eine Sechs ergeben. Setze deine Schätzung und erweitere dieselbe Versuchsreihe von 10 bis 10 000 Würfen. Vergleiche die Abstände der Messpunkte zur berechneten Linie.",
    params: [
      dice,
      { type: "range", key: "estimate", label: "Meine Schätzung", unit: "%", min: 0, max: 100, step: 1, value: 25, showIf: (v) => !v.estimated },
      { type: "state", key: "estimated", value: 0, resetOnChange: true },
      { type: "state", key: "batch", value: 0, resetOnChange: true },
      { type: "state", key: "hits", value: 0, resetOnChange: true },
      { type: "state", key: "seed", value: 1069 },
      ...FREQUENCY_STEPS.map((count) => ({ type: "state" as const, key: `hits${count}`, value: 0, resetOnChange: true })),
    ],
    readouts: [
      { key: "estimate", label: "Schätzung", compute: (v) => v.estimated ? percentage(v.estimate / 100) : "noch offen" },
      { key: "theory", label: "Berechnet nach Laplace", compute: (v) => v.estimated ? percentage(1 / v.sides) : "nach deiner Schätzung" },
      { key: "observed", label: "Relative Häufigkeit", emphasis: true, compute: (v) => v.batch ? `${v.hits} von ${fmt(currentTrials(v), 0)} (${percentage(v.hits / currentTrials(v))})` : "noch kein Wurf" },
      { key: "distance", label: "Abstand zur berechneten Wahrscheinlichkeit", compute: (v) => v.batch ? `${fmt(Math.abs(v.hits / currentTrials(v) - 1 / v.sides) * 100, 1)} Prozentpunkte` : "noch kein Messwert" },
    ],
    actions: [
      { id: "schaetzen", label: "Schätzung festhalten", available: (v) => !v.estimated, apply: (v) => ({ ...v, estimated: 1 }) },
      { id: "wuerfeln", label: "Versuchsreihe erweitern", available: (v) => Boolean(v.estimated) && v.batch < FREQUENCY_STEPS.length, apply: simulatedFrequency },
    ],
    goals: [
      { id: "schaetzung", text: "Halte deine Schätzung fest und vergleiche sie mit dem berechneten Wert.", check: (v) => v.estimated === 1 },
      { id: "kurz", text: "Würfle 10-mal und lies den Abstand zur berechneten Wahrscheinlichkeit ab.", check: (v) => currentTrials(v) >= 10 },
      { id: "lang", text: "Erweitere die Reihe auf 10 000 Würfe. Vergleiche den letzten Messpunkt mit dem ersten.", check: (v) => currentTrials(v) === 10_000 },
    ],
  },
  exercises: [
    {
      id: "haeufigkeit",
      make: (rng, level) => {
        const trials = level === 1 ? rng.pick([20, 50, 100]) : rng.pick([200, 400, 800]);
        const hits = rng.int(Math.floor(trials * 0.1), Math.floor(trials * 0.25));
        const relative = hits / trials;
        return {
          prompt: level === 1
            ? `Bei ${trials} Würfen erscheint ${hits}-mal eine Sechs. Bestimme die relative Häufigkeit.`
            : `Bei ${trials} Würfen mit einem fairen Würfel erscheint ${hits}-mal eine Sechs. Bestimme den gemessenen Anteil als Schätzung für P(Sechs). Wie viele Prozentpunkte liegt er vom berechneten Wert entfernt?`,
          given: [`${hits} Sechsen bei ${trials} Würfen`],
          formulaHint: "Trefferzahl : Versuchszahl",
          fields: [
            numberField("Gemessener Anteil =", relative, "", 4),
            ...(level === 2 ? [numberField("Abstand =", Math.abs(relative - 1 / 6) * 100, "Prozentpunkte", 2)] : []),
          ],
          steps: [`Teile die ${hits} Treffer durch ${trials} Würfe.`,
            level === 1
              ? `<strong>h(Sechs) = ${hits}/${trials} = ${percentage(relative)}</strong>`
              : `<strong>h(Sechs) ≈ ${percentage(relative)}; Abstand zu 1/6 ≈ ${fmt(Math.abs(relative - 1 / 6) * 100, 2)} Prozentpunkte.</strong>`],
        };
      },
    },
    {
      id: "beurteilen",
      make: (rng, level) => {
        const small = rng.pick([10, 20, 30]);
        const large = 100 * small;
        const few = small / 5;
        const many = large / 4;
        return {
          prompt: level === 1
            ? `Ein Glücksrad zeigt nach ${small} Drehungen ${few}-mal Rot, nach insgesamt ${large} Drehungen ${many}-mal Rot. Welche Messreihe eignet sich besser, um P(Rot) zu schätzen, und warum?`
            : `Ein Glücksrad hat vier gleich große Felder, eins davon ist rot. Zwei Gruppen messen Rot: Gruppe A ${few}-mal bei ${small} Drehungen, Gruppe B ${many}-mal bei ${large} Drehungen. Was lässt sich aus dem Vergleich mit dem Modell schließen?`,
          given: [`kurze Reihe: ${few} von ${small}`, `lange Reihe: ${many} von ${large}`],
          formulaHint: "Eine größere Reihe schwankt typischerweise weniger.",
          fields: [level === 1
            ? choiceField("Bessere Schätzung", ["die kurze Reihe, weil sie weniger Treffer hat", "die lange Reihe, weil einzelne Treffer weniger Gewicht haben", "beide gleich, weil dasselbe Glücksrad verwendet wurde"], 1)
            : choiceField("Schlussfolgerung", ["Schon die Abweichung von Gruppe A widerlegt das Modell.", "Jede lange Reihe muss genau 25 % ergeben.", "Beide Messwerte sind mit 25 % vereinbar. Die kurze Reihe kann stärker abweichen."], 2)],
          steps: [`Die kurze Reihe ergibt ${percentage(few / small)}. Die lange Reihe ergibt ${percentage(many / large)}.`,
            level === 1
              ? "<strong>Die lange Reihe bietet hier die bessere Schätzung.</strong>"
              : "<strong>Das Modell ergibt 25 %. Eine Abweichung in der kurzen Reihe ist plausibel.</strong>"],
        };
      },
    },
  ],
  celebrationMessage: "Du vergleichst eine gemessene relative Häufigkeit mit einer berechneten Wahrscheinlichkeit.",
};

export const PROBABILITY_LESSONS = [outcomes, laplace, frequency];
