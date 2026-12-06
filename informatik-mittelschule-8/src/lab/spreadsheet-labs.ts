import { label, panel, svg } from "../figures/draw";
import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { action, goal, readout, select, slider } from "./workbench";

const products = ["Saft", "Brot", "Obst"];
const startRows = [
  ["Saft", "4", "2", "8"],
  ["Brot", "3", "5", "15"],
  ["Obst", "6", "3", "18"],
];

function sheet(rows: string[][], active: string, formula: string, references: string[] = []) {
  const width = 128;
  const cells = [["Artikel", "Menge", "Preis in €", "Ergebnis"], ...rows]
    .map((row, i) => {
      const y = 76 + i * 35;
      return (
        label(34, y + 21, String(i + 1), "fig-lbl fig-strong") +
        row
          .map((value, j) => {
            const x = 60 + width * j;
            const addr = `${"ABCD"[j]}${i + 1}`;
            const colour =
              addr === active
                ? "fig-box-green"
                : references.includes(addr)
                  ? "fig-box-blue"
                  : "fig-panel";
            return panel(x, y, width - 4, 32, colour) + label(x + 62, y + 21, value || "·", "fig-lbl");
          })
          .join("")
      );
    })
    .join("");
  return svg(
    586,
    228,
    `Tabellenblatt. Aktive Zelle: ${active}. ${formula}`,
    panel(12, 9, 562, 32, "fig-box-teal") +
      label(26, 30, `${active}   |   ${formula}`, "fig-lbl fig-mono", "start") +
      [..."ABCD"].map((letter, j) => label(122 + width * j, 64, letter, "fig-lbl fig-strong")).join("") +
      cells,
  );
}

export const cellLab: LabDefinition = {
  kind: "cell",
  title: "Im Tabellenblatt navigieren",
  intro:
    "Wähle Spalte und Zeile. Vergleiche die markierte Zelle, ihre Adresse und den Inhalt in der Eingabezeile.",
  params: [select("col", "Spalte", ["A", "B", "C", "D"]), select("row", "Zeile", ["1", "2", "3", "4"])],
  readouts: [
    readout("address", "Zelladresse", (v) => `${"ABCD"[v.col]}${v.row + 1}`),
    readout(
      "value",
      "Angezeigter Inhalt",
      (v) => [["Artikel", "Menge", "Preis in €", "Ergebnis"], ...startRows][v.row][v.col],
    ),
  ],
  goals: [
    goal("qty", "Markiere die Menge für Saft (B2).", (v) => v.col === 1 && v.row === 1),
    goal("price", "Finde den Einzelpreis für Brot (C3).", (v) => v.col === 2 && v.row === 2),
    goal("result", "Markiere das Ergebnis für Obst (D4).", (v) => v.col === 3 && v.row === 3),
  ],
  view: {
    render: (v, r) =>
      sheet(
        startRows,
        String(r.address),
        v.row > 0 && v.col === 3 ? `=B${v.row + 1}*C${v.row + 1}` : String(r.value),
      ),
  },
};

const OPERATORS = ["+", "-", "*", "/"];
export function calculate(
  left: number,
  right: number,
  operator: number,
  add = 0,
  grouped = false,
): number {
  const a = grouped ? left + add : left;
  const b = [a + right, a - right, a * right, a / right][operator];
  return grouped ? b : b + add;
}

export const formulaLab: LabDefinition = {
  kind: "formula",
  title: "Eine Formel zusammenbauen",
  intro:
    "Verknüpfe B2 und C2. Die Tabelle zeigt das Ergebnis sofort und färbt die verwendeten Zellen blau.",
  params: [
    slider("left", "B2", 1, 12, 4),
    slider("right", "C2", 1, 8, 2),
    select("operator", "Rechenzeichen", [
      "+ addieren",
      "− subtrahieren",
      "* multiplizieren",
      "/ dividieren",
    ]),
    select("group", "Weitere Rechnung", ["Ohne Zusatz", "Ergebnis + 2", "B2 zuerst + 2 (mit Klammern)"]),
  ],
  readouts: [
    readout("formula", "Formel in D2", (v) =>
      v.group === 2
        ? `=(B2+2)${OPERATORS[v.operator]}C2`
        : `=B2${OPERATORS[v.operator]}C2${v.group === 1 ? "+2" : ""}`,
    ),
    readout("result", "D2", (v) =>
      fmt(calculate(v.left, v.right, v.operator, v.group ? 2 : 0, v.group === 2), 2),
    ),
  ],
  goals: [
    goal(
      "times",
      "Multipliziere 4 mit 2 und erhalte 8.",
      (v) => v.left === 4 && v.right === 2 && v.operator === 2 && v.group === 0,
    ),
    goal(
      "divide",
      "Teile 9 durch 3 und erhalte 3.",
      (v) => v.left === 9 && v.right === 3 && v.operator === 3 && v.group === 0,
    ),
    goal(
      "brackets",
      "Erzeuge mit = (B2 + 2) * C2 und den Startzahlen das Ergebnis 12.",
      (v) => v.left === 4 && v.right === 2 && v.operator === 2 && v.group === 2,
    ),
  ],
  view: {
    render: (v, r) =>
      sheet(
        [[products[0], String(v.left), String(v.right), String(r.result)], ...startRows.slice(1)],
        "D2",
        String(r.formula),
        ["B2", "C2"],
      ),
  },
};

const destination = select("target", "Kopierziel", [
  "D3 (eine Zeile tiefer)",
  "D4 (zwei Zeilen tiefer)",
]);
const copied = { type: "state", key: "copied", value: 0, resetOnChange: true } as const;
const copy = action("copy", "Formel nach unten kopieren", (v) => ({ ...v, copied: 1 }));

export function translatedFormula(row: number, fixed: boolean): string {
  return fixed ? `=B${row}*$C$2` : `=B${row}*C${row}`;
}

export const relativeLab: LabDefinition = {
  kind: "relative",
  title: "Formeln nach unten kopieren",
  intro:
    "Kopiere D2 auf eine andere Zeile und beobachte den Sprung der blau umrandeten Verweise. Ändere danach einen Preis.",
  params: [destination, slider("bread", "Preis für Brot in C3", 1, 8, 5, "€"), copied],
  actions: [copy],
  readouts: [
    readout("formula", "Formel", (v) => translatedFormula(v.copied ? v.target + 3 : 2, false)),
    readout("result", "Ergebnis", (v) => (v.copied ? (v.target === 0 ? 3 * v.bread : 18) : 8)),
  ],
  goals: [
    goal(
      "third",
      "Kopiere D2 nach D3 mit dem Startpreis 5 €.",
      (v) => v.copied === 1 && v.target === 0 && v.bread === 5,
    ),
    goal("fourth", "Kopiere D2 nach D4.", (v) => v.copied === 1 && v.target === 1),
    goal(
      "recalculate",
      "Setze Brot auf 4 € und kopiere nach D3. Prüfe das Ergebnis.",
      (v) => v.copied === 1 && v.target === 0 && v.bread === 4,
    ),
  ],
  view: {
    render: (v, r) => {
      const row = v.copied ? v.target + 3 : 2;
      const rows = startRows.map((entry, i) => [
        entry[0],
        entry[1],
        i === 1 ? String(v.bread) : entry[2],
        i === 0 ? "8" : i + 2 === row ? String(r.result) : "",
      ]);
      return sheet(rows, `D${row}`, String(r.formula), [`B${row}`, `C${row}`]);
    },
  },
};

export const absoluteLab: LabDefinition = {
  kind: "absolute",
  title: "Gemeinsamen Preis festhalten",
  intro:
    "Alle Produkte kosten im Modell gleich viel pro Stück. Halte C2 beim Kopieren fest und vergleiche mit dem relativen Bezug.",
  params: [
    destination,
    select("fix", "Bezug auf den Preis", ["C2 (relativ)", "$C$2 (absolut)"]),
    slider("price", "Gemeinsamer Preis in C2", 1, 8, 2, "€"),
    copied,
  ],
  actions: [copy],
  readouts: [
    readout("formula", "Formel", (v) => translatedFormula(v.copied ? v.target + 3 : 2, v.fix === 1)),
    readout("result", "Ergebnis", (v) => {
      const row = v.copied ? v.target + 3 : 2;
      if (row > 2 && !v.fix) return "0 € · Die bezogene Preiszelle ist leer";
      return `${Number(startRows[row - 2][1]) * v.price} €`;
    }),
  ],
  goals: [
    goal(
      "observe-zero",
      "Kopiere nach D3 ohne Dollarzeichen und finde den leeren Preisbezug.",
      (v) => v.copied === 1 && v.target === 0 && v.fix === 0,
    ),
    goal(
      "fixed",
      "Halte C2 fest und kopiere nach D3.",
      (v) => v.copied === 1 && v.target === 0 && v.fix === 1,
    ),
    goal(
      "fourth",
      "Halte C2 mit 4 € fest und berechne D4.",
      (v) => v.copied === 1 && v.target === 1 && v.fix === 1 && v.price === 4,
    ),
  ],
  view: {
    render: (v, r) => {
      const row = v.copied ? v.target + 3 : 2;
      const rows = startRows.map((entry, i) => [
        entry[0],
        entry[1],
        i === 0 ? String(v.price) : "",
        i === 0 ? String(4 * v.price) : i + 2 === row ? String(r.result).split(" ")[0] : "",
      ]);
      return sheet(rows, `D${row}`, String(r.formula), [`B${row}`, v.fix ? "C2" : `C${row}`]);
    },
  },
};
