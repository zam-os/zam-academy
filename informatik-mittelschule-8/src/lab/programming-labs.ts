import { arrow, label, panel, svg } from "../figures/draw";
import type { LabDefinition, LabValues } from "../model/types";
import { flow } from "./information-labs";
import { action, goal, readout, select, slider } from "./workbench";

const runState = { type: "state", key: "ran", value: 0, resetOnChange: true } as const;
const run = action("run", "Programm starten", (v) => ({ ...v, ran: 1 }));

const commands = ["Figur erstellen", "figur.gehe(2)", "figur.faerbeBlau()"];
type Figure = { position: number; blue: boolean };

export function runFigure(sequence: number[]) {
  let figure: Figure | undefined;
  let error = false;
  for (const command of sequence) {
    if (command === 0) figure = { position: 0, blue: false };
    else if (!figure) {
      error = true;
      break;
    } else if (command === 1) figure.position += 2;
    else if (command === 2) figure.blue = true;
  }
  return { figure, error };
}

const objectResult = (v: LabValues) => runFigure([v.first, v.second, v.third].slice(0, v.step));

export const objectLab: LabDefinition = {
  kind: "objects",
  title: "Eine Figur mit Methoden steuern",
  intro:
    "Stelle drei Bausteine zusammen. Gehe Schritt für Schritt durch deine Sequenz und beobachte die Eigenschaften der Figur.",
  params: [
    select("first", "Baustein 1", commands, 1),
    select("second", "Baustein 2", commands, 1),
    select("third", "Baustein 3", commands, 2),
    { type: "state", key: "step", value: 0, resetOnChange: true },
  ],
  actions: [action("step", "Nächste Anweisung", (v) => ({ ...v, step: Math.min(3, v.step + 1) }))],
  readouts: [
    readout("position", "Position", (v) => objectResult(v).figure?.position ?? "Keine Figur"),
    readout("colour", "Farbe", (v) => {
      const result = objectResult(v).figure;
      return result ? (result.blue ? "Blau" : "Orange") : "Keine Figur";
    }),
    readout("status", "Ausführung", (v) =>
      objectResult(v).error ? "Stopp: Die Figur fehlt." : `Schritt ${v.step} von 3`,
    ),
  ],
  goals: [
    goal(
      "order",
      "Starte einmal mit einem Methodenaufruf. Lies die Meldung.",
      (v) => objectResult(v).error,
    ),
    goal(
      "create",
      "Erstelle die Figur im ersten Schritt. Beobachte ihre Startposition.",
      (v) => v.step === 1 && v.first === 0,
    ),
    goal("move", "Erstelle sie, bewege sie auf Position 2 und färbe sie blau.", (v) => {
      const result = objectResult(v);
      return v.step === 3 && !result.error && result.figure?.position === 2 && result.figure.blue;
    }),
  ],
  view: {
    render: (v, r) => {
      const figure = objectResult(v).figure;
      return svg(
        606,
        184,
        `Ausführung: ${r.status}. Position: ${r.position}. Farbe: ${r.colour}.`,
        [
          ...[v.first, v.second, v.third].map(
            (command, i) =>
              panel(10 + i * 202, 12, 182, 38, v.step === i + 1 ? "fig-box-green" : "fig-panel") +
              label(101 + i * 202, 36, commands[command], "fig-lbl fig-mono"),
          ),
          ...Array.from(
            { length: 5 },
            (_, i) => panel(146 + i * 65, 81, 55, 55) + label(174 + i * 65, 157, String(i)),
          ),
          figure
            ? `<circle cx="${174 + figure.position * 65}" cy="108" r="18" class="${figure.blue ? "object-blue" : "object-orange"}"/>`
            : label(300, 68, "Noch keine Figur"),
        ].join(""),
      );
    },
  },
};

const examples = [
  { literal: "7", type: "Zahl", asg: "punkte ← 7" },
  { literal: "„7“", type: "Text", asg: "code ← „7“" },
  { literal: "wahr", type: "Wahrheitswert", asg: "bereit ← wahr" },
];
const TYPES = ["Zahl", "Text", "Wahrheitswert"];

export const variableLab: LabDefinition = {
  kind: "variables",
  title: "Variablen mit Werten füllen",
  intro:
    "Wähle zu jedem Beispiel den passenden Datentyp und starte die Zuweisung. Der Werkstatt-Code verwendet ← für eine Zuweisung.",
  params: [
    select(
      "example",
      "Zuweisung",
      examples.map((item) => item.asg),
    ),
    select("type", "Datentyp", TYPES, 1),
    runState,
  ],
  actions: [run],
  readouts: [
    readout("status", "Ergebnis", (v) =>
      !v.ran ? "Bereit" : v.example === v.type ? "Wert gespeichert" : "Datentyp passt nicht",
    ),
    readout("value", "Gespeicherter Wert", (v) =>
      v.ran && v.example === v.type ? examples[v.example].literal : "Leer",
    ),
  ],
  goals: [
    goal("number", "Speichere 7 als Zahl.", (v) => v.ran === 1 && v.example === 0 && v.type === 0),
    goal("string", "Speichere „7“ als Text.", (v) => v.ran === 1 && v.example === 1 && v.type === 1),
    goal(
      "boolean",
      "Speichere wahr als Wahrheitswert.",
      (v) => v.ran === 1 && v.example === 2 && v.type === 2,
    ),
  ],
  view: {
    render: (v, r) =>
      flow(
        "Variable mit Typ und Wert",
        [
          ["Anweisung", examples[v.example].asg, "blue"],
          ["Typ", TYPES[v.type], "violet"],
          ["Speicher", String(r.value), "teal"],
        ],
        v.ran ? 2 : 0,
      ),
  },
};

export function comparison(a: number, b: number, allowEquality: boolean): boolean {
  return allowEquality ? a >= b : a > b;
}

export const compareLab: LabDefinition = {
  kind: "compare",
  title: "Einen Größenvergleich programmieren",
  intro: "Baue die Bedingung für die Meldung. Gib zwei Punktzahlen ein und starte den Vergleich.",
  params: [
    slider("a", "Punktzahl A", 0, 10, 4),
    slider("b", "Punktzahl B", 0, 10, 6),
    select("operator", "Bedingung", ["A > B", "A ≥ B"]),
    runState,
  ],
  actions: [run],
  readouts: [
    readout("branch", "Bedingung", (v) =>
      !v.ran ? "Wartet" : comparison(v.a, v.b, v.operator === 1) ? "wahr" : "falsch",
    ),
    readout("output", "Ausgabe", (v) =>
      !v.ran
        ? "Noch keine"
        : comparison(v.a, v.b, v.operator === 1)
          ? "A erfüllt die Bedingung"
          : "A verfehlt die Bedingung",
    ),
  ],
  goals: [
    goal(
      "true",
      "Führe den Dann-Zweig mit A = 8, B = 6 und > aus.",
      (v) => v.ran === 1 && v.a === 8 && v.b === 6 && v.operator === 0,
    ),
    goal(
      "false",
      "Stelle beide Eingaben auf 6 und prüfe >.",
      (v) => v.ran === 1 && v.a === 6 && v.b === 6 && v.operator === 0,
    ),
    goal(
      "equals",
      "Finde ein Zeichen, das bei gleichen Werten den Dann-Zweig auslöst.",
      (v) => v.ran === 1 && v.a === v.b && v.operator === 1,
    ),
  ],
  view: {
    render: (v, r) => {
      const selected = r.branch === "wahr" ? 0 : r.branch === "falsch" ? 1 : -1;
      return svg(
        606,
        155,
        `A ist ${v.a}. B ist ${v.b}. ${r.output}.`,
        panel(193, 8, 220, 47, "fig-box-violet") +
          label(
            303,
            36,
            `A = ${v.a} · B = ${v.b} · ${v.operator ? "A ≥ B" : "A > B"}`,
            "fig-lbl fig-mono",
          ) +
          arrow(270, 56, 156, 95) +
          arrow(336, 56, 450, 95) +
          panel(33, 96, 246, 45, selected === 0 ? "fig-box-green" : "fig-panel") +
          panel(327, 96, 246, 45, selected === 1 ? "fig-box-amber" : "fig-panel") +
          label(156, 123, "Dann: Bedingung erfüllt") +
          label(450, 123, "Sonst: Bedingung verfehlt"),
      );
    },
  },
};

export function countLit(rows: number, cols: number, everySecond: boolean) {
  return rows * (everySecond ? Math.floor(cols / 2) : cols);
}

export const nestedLab: LabDefinition = {
  kind: "nesting",
  title: "Ein Lichtmuster zeichnen",
  intro:
    "Eine Schleife wechselt die Zeile, die innere geht die Spalten durch. Baue ein Muster und schalte eine Bedingung hinzu.",
  params: [
    slider("rows", "Zeilen (äußere Schleife)", 1, 4, 2),
    slider("cols", "Spalten (innere Schleife)", 1, 6, 3),
    select("even", "Lampe anschalten", ["In jeder Spalte", "Nur in Spalten mit gerader Nummer"]),
    runState,
  ],
  actions: [run],
  readouts: [
    readout("visits", "Besuchte Felder", (v) => (v.ran ? v.rows * v.cols : 0)),
    readout("lit", "Leuchtende Lampen", (v) => (v.ran ? countLit(v.rows, v.cols, v.even === 1) : 0)),
  ],
  goals: [
    goal(
      "all",
      "Lass in einem Feld mit 2 Zeilen und 3 Spalten alle 6 Lampen leuchten.",
      (v) => v.ran === 1 && v.rows === 2 && v.cols === 3 && v.even === 0,
    ),
    goal(
      "filter",
      "Besuche dieselben 6 Felder, lass aber nur 2 Lampen leuchten.",
      (v) => v.ran === 1 && v.rows === 2 && v.cols === 3 && v.even === 1,
    ),
    goal(
      "expand",
      "Zeige 6 leuchtende Lampen in 3 Zeilen mit jeweils 4 Spalten.",
      (v) => v.ran === 1 && v.rows === 3 && v.cols === 4 && v.even === 1,
    ),
  ],
  view: {
    render: (v, r) => {
      const lamps = Array.from({ length: v.rows }, (_, row) =>
        Array.from({ length: v.cols }, (_, col) => {
          const on = v.ran && (!v.even || (col + 1) % 2 === 0);
          const x = 340 + col * 38;
          const y = 31 + row * 37;
          return (
            panel(x - 15, y - 15, 30, 30, on ? "fig-box-green" : "fig-panel") +
            label(x, y + 5, on ? "●" : "○")
          );
        }).join(""),
      ).join("");
      return svg(
        606,
        170,
        `Lichtmuster: ${v.rows} Zeilen, ${v.cols} Spalten, ${r.lit} Lampen an.`,
        panel(9, 12, 300, 143, "fig-box-violet") +
          label(22, 39, `Wiederhole für ${v.rows} Zeilen`, "fig-lbl fig-mono", "start") +
          label(43, 68, `Wiederhole für ${v.cols} Spalten`, "fig-lbl fig-mono", "start") +
          label(
            64,
            97,
            v.even ? "Falls Spaltennummer gerade" : "Schalte Lampe an",
            "fig-lbl fig-mono",
            "start",
          ) +
          (v.even ? label(85, 125, "Schalte Lampe an", "fig-lbl fig-mono", "start") : "") +
          lamps,
      );
    },
  },
};

const TESTS = [
  { input: "9", expected: "Weiter üben" },
  { input: "10", expected: "Ziel erreicht" },
  { input: "11", expected: "Ziel erreicht" },
  { input: "abc", expected: "Bitte Zahl eingeben" },
];

export function gameOutput(input: string, boundaryFix: boolean, inputFix: boolean): string {
  const score = Number(input);
  if (inputFix && (input.trim() === "" || !Number.isFinite(score))) return "Bitte Zahl eingeben";
  return comparison(score, 10, boundaryFix) ? "Ziel erreicht" : "Weiter üben";
}

export const debugLab: LabDefinition = {
  kind: "debug",
  title: "Ein Punktespiel mit Testfällen verbessern",
  intro:
    "Ab 10 Punkten soll das Ziel erreicht sein. Ungültige Eingaben brauchen einen Hinweis. Führe die Tests aus und verbessere die Programmblöcke.",
  params: [
    select("boundary", "Grenze für das Ziel", ["Punkte > 10", "Punkte ≥ 10"]),
    select("validation", "Ungültige Eingabe", ["Direkt vergleichen", "Eingabe vorher prüfen"]),
    runState,
  ],
  actions: [action("run", "Alle Tests ausführen", run.apply)],
  readouts: [
    readout("passed", "Bestanden", (v) =>
      v.ran
        ? TESTS.filter((item) => gameOutput(item.input, !!v.boundary, !!v.validation) === item.expected)
            .length
        : "Noch nicht getestet",
    ),
  ],
  goals: [
    goal(
      "baseline",
      "Führe die vier Tests zunächst mit dem fehlerhaften Programm aus.",
      (v) => v.ran === 1 && v.boundary === 0 && v.validation === 0,
    ),
    goal(
      "edge",
      "Korrigiere den Grenzfall 10 und prüfe erneut.",
      (v) => v.ran === 1 && v.boundary === 1 && v.validation === 0,
    ),
    goal(
      "invalid",
      "Repariere auch die Eingabeprüfung und bringe alle vier Tests zum Bestehen.",
      (v) => v.ran === 1 && v.boundary === 1 && v.validation === 1,
    ),
  ],
  view: {
    render: (v) =>
      svg(
        606,
        203,
        "Testtabelle mit Eingabe, Soll, Ist und Status",
        [
          label(49, 29, "Eingabe"),
          label(194, 29, "Soll"),
          label(390, 29, "Ist"),
          label(551, 29, "Status"),
        ].join("") +
          TESTS.map((item, i) => {
            const y = 40 + i * 38;
            const actual = v.ran ? gameOutput(item.input, !!v.boundary, !!v.validation) : "Wartet";
            const passed = actual === item.expected;
            return (
              panel(10, y, 586, 34, !v.ran ? "fig-panel" : passed ? "fig-box-green" : "fig-box-red") +
              label(49, y + 22, item.input) +
              label(194, y + 22, item.expected) +
              label(390, y + 22, actual) +
              label(551, y + 22, v.ran ? (passed ? "OK" : "Fehler") : "–")
            );
          }).join(""),
      ),
  },
};
