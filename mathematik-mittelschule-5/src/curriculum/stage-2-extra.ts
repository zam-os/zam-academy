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

export const aenderungen = makeLesson(2, 3, null, {
  id: "gz-zustandsaenderungen",
  title: "2.3 Zustand und Änderung",
  subtitle: "Eine ganze Startzahl, ein natürlicher Änderungsbetrag",
  whyItMatters:
    "−3 °C beschreibt einen Zustand. „Es wird um 5 Grad wärmer“ beschreibt eine Änderung.",
  explanationHtml: `<p>Das <strong>Vorzeichen</strong> gehört zur Startzahl: −3 °C liegt unter dem Gefrierpunkt. Das <strong>Rechenzeichen</strong> beschreibt die Änderung. Wird es um 5 Grad wärmer, rechnest du −3 + 5; wird es 5 Grad kälter, rechnest du −3 − 5.</p><p>Markiere den Start auf der Zahlengeraden. Für Plus gehst du den positiven Änderungsbetrag nach rechts, für Minus nach links. Ein Pfeil verbindet Start und Ziel.</p><div class="example">Morgens −3 °C, dann 5 Grad wärmer: −3 + 5 = 2, also 2 °C. Danach 7 Grad kälter: 2 − 7 = −5, also −5 °C. Die Probe −5 + 7 = 2 führt zurück.</div><p>Formuliere selbst eine passende Geschichte und erkläre, warum der Pfeil in diese Richtung zeigt. Prüfe, ob dein Endwert zur Geschichte passt.</p><div class="merke"><strong>Merke:</strong> Ziel = Start + Änderung nach oben beziehungsweise Start − Änderung nach unten. Der Änderungsbetrag ist hier eine natürliche Zahl.</div>`,
  formulas: [
    {
      name: "Änderungen",
      html: "a + b oder a − b",
      quantities: "a ganze Zahl; b natürlicher Änderungsbetrag.",
    },
  ],
  quiz: {
    question: "Es sind −4 °C. Es wird um 6 Grad wärmer. Welche Rechnung passt?",
    options: ["−4 + 6 = 2", "4 + 6 = 10", "−4 − 6 = −10"],
    correctIndex: 0,
    explanation:
      "Der Start bleibt −4; wärmer bedeutet nach rechts, also plus 6.",
  },
  lab: lab(
    "int-add",
    "Start und Pfeil",
    "Ziehe den Startpunkt und wähle Richtung und Betrag. Der grüne Punkt zeigt den Endzustand.",
    [
      r("a", "Start", -15, 15, 2),
      r("b", "Änderungsbetrag", 1, 15, 3),
      c("op", "Änderung", ["wärmer / höher", "kälter / tiefer"]),
    ],
    [o("ziel", "Endzustand", (v) => v.a + (v.op === 0 ? v.b : -v.b))],
    [
      goal("uebernull", "Starte bei −3 und gehe 5 nach rechts.", {
        a: -3,
        b: 5,
        op: 0,
      }),
      goal("unternull", "Starte bei 2 und gehe 7 nach links.", {
        a: 2,
        b: 7,
        op: 1,
      }),
      goal("probe", "Mach die Probe: Starte bei −5 und gehe 7 nach rechts.", {
        a: -5,
        b: 7,
        op: 0,
      }),
    ],
  ),
  exercises: [
    {
      id: "temperatur",
      make: (rng, level) => {
        if (level === 2) {
          // The day is told forwards, the child walks it back.
          const morning = rng.int(-8, 6),
            one = rng.int(3, 11),
            two = one + rng.pick([-2, -1, 1, 2, 3]),
            up = rng.pick([true, false]);
          const noon = morning + (up ? one : -one),
            evening = noon + (up ? -two : two);
          const t = (value: number) => fmt(value, 0);
          return task(
            level,
            "",
            `Am Abend zeigt das Thermometer ${t(evening)} °C. Seit dem Morgen ist es erst um ${one} Grad ${up ? "wärmer" : "kälter"} und dann um ${two} Grad ${up ? "kälter" : "wärmer"} geworden. Welche Temperatur war am Morgen?`,
            [
              num("Temperatur:", morning, "°C", 0, {
                slips: [
                  {
                    value: evening + (up ? one - two : two - one),
                    hint: "Du hast vom Abend aus weitergerechnet. Gehe den Weg zurück: Aus wärmer wird kälter und umgekehrt.",
                  },
                ],
              }),
            ],
            "Beginne beim Abend und gehe rückwärts. Die letzte Änderung machst du zuerst rückgängig.",
            `Mittags: ${t(evening)} ${up ? "+" : "−"} ${two} = ${t(noon)}. Morgens: ${t(noon)} ${up ? "−" : "+"} ${one} = ${t(morning)}. Probe: ${t(morning)} ${up ? "+" : "−"} ${one} = ${t(noon)} und ${t(noon)} ${up ? "−" : "+"} ${two} = ${t(evening)}.`,
            `Am Morgen waren es ${t(morning)} °C.`,
            { evening, one, two, up: Number(up) },
          );
        }
        const start = rng.int(-12, 8),
          b = rng.int(2, 12),
          up = rng.pick([true, false]),
          answer = start + (up ? b : -b);
        return task(
          level,
          `Das Thermometer zeigt ${fmt(start, 0)} °C. Es wird ${b} Grad ${up ? "wärmer" : "kälter"}. Welche Temperatur zeigt es danach?`,
          "",
          [num("Temperatur:", answer, "°C", 0)],
          "Trage den Start ein. Wärmer: rechts. Kälter: links.",
          `${fmt(start, 0)} ${up ? "+" : "−"} ${b} = ${fmt(answer, 0)}.`,
          `Es sind ${fmt(answer, 0)} °C.`,
          { start, amount: b, up: Number(up), second: 0 },
        );
      },
    },
    {
      id: "hoehe",
      make: (rng, level) => {
        if (level === 2) {
          // The change is not given: it runs from below the ground to above it.
          const speed = rng.int(2, 4),
            seconds = rng.int(5, 12),
            way = speed * seconds,
            top = rng.int(2, Math.min(9, way - 3)),
            deep = way - top;
          return task(
            level,
            "",
            `Der Erdboden liegt bei 0 m. Ein Förderkorb steht im Schacht auf −${deep} m Höhe und fährt hinauf bis auf ${top} m Höhe. In jeder Sekunde schafft er ${speed} m. Wie viele Sekunden dauert die Fahrt?`,
            [
              num("Fahrzeit:", seconds, "s", 0, {
                slips: [
                  {
                    value: way,
                    hint: "So viele Meter fährt er. Wie viele Sekunden braucht er dafür?",
                  },
                  {
                    value: Math.abs(deep - top) / speed,
                    hint: "Der Weg geht über die 0 hinaus. Die Meter unter und über dem Erdboden werden addiert.",
                  },
                  {
                    value: deep / speed,
                    hint: "Damit ist er erst am Erdboden. Er fährt noch weiter hinauf.",
                  },
                ],
              }),
            ],
            "Wie viele Meter sind es bis zur 0, und wie viele kommen danach noch dazu?",
            `Bis zum Erdboden sind es ${deep} m, dann noch ${top} m: zusammen ${way} m. ${way} : ${speed} = ${seconds}.`,
            `Die Fahrt dauert ${seconds} s.`,
            { deep, top, speed },
          );
        }
        // A diver stays in the water.
        const start = -rng.int(6, 20),
          rise = rng.int(3, -start - 1),
          top = start + rise;
        return task(
          level,
          `Ein Taucher befindet sich ${-start} m unter dem Meeresspiegel und steigt ${rise} m auf. Auf welcher Höhe ist er danach?`,
          "",
          [num("Höhe:", top, "m", 0)],
          "Der Meeresspiegel ist 0. Unter Wasser ist die Höhe negativ.",
          `${fmt(start, 0)} + ${rise} = ${fmt(top, 0)}.`,
          `Höhe ${fmt(top, 0)} m.`,
          { start, rise },
        );
      },
    },
  ],
});
