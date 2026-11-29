import { fmt } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { arrow, circle, clamp, handle, line, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 1: functions as data-processing boxes, data flow
 * diagrams with a Verteiler, cell references in a spreadsheet, the
 * conditional function WENN and tests of a spreadsheet model.
 *
 * Drawing conventions of every data flow diagram here: values sit in ovals,
 * functions in rectangles, arrows carry data, a filled dot is a Verteiler.
 */

/** An oval with a centred caption and value. */
function valueOval(cx: number, cy: number, caption: string, value: string, cls = "lab-fill-a"): string {
  return (
    `<ellipse cx="${cx}" cy="${cy}" rx="56" ry="24" class="${cls}" />` +
    text(cx, cy - 4, caption, "lab-text-small", "middle") +
    text(cx, cy + 13, value, "lab-text lab-text-strong", "middle")
  );
}

/** A function box with its name. */
function functionBox(x: number, y: number, w: number, h: number, name: string, cls = "lab-fill-c"): string {
  return rect(x, y, w, h, cls, 'rx="6"') + text(x + w / 2, y + h / 2 + 5, name, "lab-text lab-text-strong", "middle");
}

// ─── 1 · Funktionsmaschine ────────────────────────────────────────────────

export const FUNCTIONS = ["SUMME", "MITTELWERT", "MAX", "MIN"] as const;

export function applyFunction(index: number, args: number[]): number {
  switch (index) {
    case 1:
      return args.reduce((a, b) => a + b, 0);
    case 2:
      return args.reduce((a, b) => a + b, 0) / args.length;
    case 3:
      return Math.max(...args);
    default:
      return Math.min(...args);
  }
}

const BAR = { x0: 40, top: 70, height: 200, max: 10 };

export function functionLab(): LabDefinition {
  const args = (v: LabValues) => [v.a, v.b, v.c];
  const out = (v: LabValues) => applyFunction(v.fn, args(v));
  const barY = (value: number) => BAR.top + BAR.height - (value / BAR.max) * BAR.height;
  const fromY = (y: number) => Math.round(clamp(((BAR.top + BAR.height - y) / BAR.height) * BAR.max, 0, BAR.max));
  return {
    kind: "funktionsmaschine",
    title: "Funktionsmaschine mit drei Eingaben",
    intro:
      "Eine Funktion verarbeitet mehrere Eingaben zu genau einer Ausgabe. Ziehe die Säulen oder nutze die Regler und wähle die Funktion.",
    params: [
      {
        key: "fn",
        type: "choice",
        label: "Funktion",
        options: FUNCTIONS.map((name, index) => ({ value: index + 1, label: name })),
        value: 1,
      },
      { key: "a", type: "range", label: "Eingabe a", unit: "", min: 0, max: 10, step: 1, value: 3 },
      { key: "b", type: "range", label: "Eingabe b", unit: "", min: 0, max: 10, step: 1, value: 7 },
      { key: "c", type: "range", label: "Eingabe c", unit: "", min: 0, max: 10, step: 1, value: 2 },
    ],
    readouts: [
      {
        key: "formel",
        label: "Formel",
        compute: (v) => `=${FUNCTIONS[v.fn - 1]}(${v.a}; ${v.b}; ${v.c})`,
      },
      { key: "ausgabe", label: "Ausgabe", emphasis: true, compute: (v) => fmt(out(v), 2) },
    ],
    goals: [
      {
        id: "max",
        text: "Erzeuge mit MAX die Ausgabe 9, während Eingabe a nicht 9 ist.",
        check: (v) => v.fn === 3 && out(v) === 9 && v.a !== 9,
      },
      {
        id: "mittel",
        text: "Erreiche mit MITTELWERT genau 5, obwohl keine Eingabe den Wert 5 hat.",
        check: (v) => v.fn === 2 && out(v) === 5 && ![v.a, v.b, v.c].includes(5),
      },
      {
        id: "summe",
        text: "Erreiche mit SUMME die Ausgabe 20, wobei jede Eingabe größer als 5 ist.",
        check: (v) => v.fn === 1 && out(v) === 20 && Math.min(v.a, v.b, v.c) > 5,
      },
    ],
    view: {
      render(v) {
        let svg = open("Datenflussdiagramm: drei Eingaben fließen in eine Funktion, die eine Ausgabe liefert.");
        const keys = ["a", "b", "c"] as const;
        keys.forEach((key, i) => {
          const x = BAR.x0 + i * 52;
          const y = barY(v[key]);
          svg += rect(x, BAR.top, 34, BAR.height, "lab-shape", 'rx="4"');
          svg += rect(x, y, 34, BAR.top + BAR.height - y, ["lab-fill-a", "lab-fill-b", "lab-fill-ok"][i], 'rx="4"');
          svg += text(x + 17, BAR.top + BAR.height + 20, key, "lab-text lab-text-strong", "middle");
          svg += text(x + 17, y - 8, String(v[key]), "lab-text-small", "middle");
          svg += arrow(BAR.x0 + 150, 152 + i * 18, 250, 152 + i * 18, "lab-axis", 1.6);
          svg += text(BAR.x0 + 160, 147 + i * 18, key, "lab-text-small", "middle");
        });
        svg += text(BAR.x0 - 6, 46, "Eingaben", "lab-text-small");
        svg += functionBox(250, 140, 130, 60, FUNCTIONS[v.fn - 1]);
        svg += text(315, 128, "Funktion", "lab-text-small", "middle");
        svg += arrow(380, 170, 410, 170, "lab-axis", 2);
        svg += valueOval(462, 170, "Ausgabe", fmt(out(v), 2), "lab-fill-ok");
        keys.forEach((key, i) => {
          svg += handle(key, BAR.x0 + i * 52 + 17, barY(v[key]), `Eingabe ${key}`);
        });
        return `${svg}</svg>`;
      },
      handles: {
        a: { y: "a", drag: (p) => ({ a: fromY(p.y) }) },
        b: { y: "b", drag: (p) => ({ b: fromY(p.y) }) },
        c: { y: "c", drag: (p) => ({ c: fromY(p.y) }) },
      },
    },
  };
}

// ─── 2 · Verkettung mit Verteiler ─────────────────────────────────────────

export const WIRINGS = [
  "Anzahl über einen Verteiler an PRODUKT und Division",
  "Anzahl nur an PRODUKT",
  "Anzahl nur an die Division",
] as const;

/** Cost per person; null when a function misses an input. */
export function perPerson(v: LabValues): number | null {
  if (v.wiring !== 1) return null;
  return (v.bus + v.eintritt * v.anzahl) / v.anzahl;
}

export function chainLab(): LabDefinition {
  return {
    kind: "verkettung",
    title: "Klassenfahrt: Kosten pro Person",
    intro:
      "Busmiete und Eintritt sollen auf alle Mitfahrenden verteilt werden. Die Anzahl wird in zwei Funktionen gebraucht. Verbinde sie richtig und probiere Werte aus.",
    params: [
      {
        key: "wiring",
        type: "choice",
        label: "Datenfluss der Anzahl",
        options: WIRINGS.map((label, index) => ({ value: index + 1, label })),
        value: 2,
      },
      { key: "bus", type: "range", label: "Busmiete", unit: "€", min: 200, max: 600, step: 50, value: 400 },
      { key: "eintritt", type: "range", label: "Eintritt pro Person", unit: "€", min: 0, max: 20, step: 1, value: 8 },
      { key: "anzahl", type: "range", label: "Anzahl der Personen", unit: "", min: 10, max: 30, step: 1, value: 25 },
    ],
    readouts: [
      {
        key: "formel",
        label: "Formel",
        compute: (v) =>
          v.wiring === 1
            ? "=SUMME(B1; PRODUKT(B2; B3))/B3"
            : v.wiring === 2
              ? "Der Division fehlt der Divisor"
              : "PRODUKT fehlt ein Faktor",
      },
      {
        key: "proPerson",
        label: "Kosten pro Person",
        emphasis: true,
        compute: (v) => {
          const value = perPerson(v);
          return value === null ? "keine Ausgabe" : `${fmt(value, 2)} €`;
        },
      },
    ],
    goals: [
      {
        id: "verteiler",
        text: "Verbinde die Anzahl so, dass beide Funktionen alle Eingaben bekommen.",
        check: (v) => v.wiring === 1,
      },
      {
        id: "fuenfundzwanzig",
        text: "Finde Werte, bei denen jede Person genau 25 € bezahlt.",
        check: (v) => perPerson(v) !== null && Math.abs((perPerson(v) ?? 0) - 25) < 1e-9,
      },
      {
        id: "unter-zwanzig",
        text: "Zeige bei 10 € Eintritt und 200 € Busmiete, ab welcher Anzahl der Preis unter 20 € liegt.",
        check: (v) => v.eintritt === 10 && v.bus === 200 && (perPerson(v) ?? 99) < 20,
      },
    ],
    view: {
      render(v) {
        let svg = open("Datenflussdiagramm mit Verteiler: Die Anzahl fließt in PRODUKT und in die Division.");
        svg += valueOval(70, 50, "Busmiete", `${v.bus} €`);
        svg += valueOval(70, 150, "Eintritt", `${v.eintritt} €`);
        svg += valueOval(70, 270, "Anzahl", String(v.anzahl));
        svg += functionBox(180, 150, 90, 44, "PRODUKT");
        svg += functionBox(300, 70, 90, 44, "SUMME");
        svg += functionBox(380, 190, 100, 44, "Division /");
        // Busmiete → SUMME, Eintritt → PRODUKT, PRODUKT → SUMME, SUMME → Division
        svg += arrow(126, 50, 300, 84, "lab-axis", 1.6);
        svg += arrow(126, 160, 180, 168, "lab-axis", 1.6);
        svg += arrow(270, 166, 300, 102, "lab-axis", 1.6);
        svg += arrow(390, 98, 420, 190, "lab-axis", 1.6);
        const toProduct = v.wiring !== 3;
        const toQuotient = v.wiring !== 2;
        if (v.wiring === 1) {
          svg += line(126, 270, 206, 270, "lab-axis");
          svg += circle(206, 270, 6, "lab-point");
          svg += text(206, 296, "Verteiler", "lab-text-small", "middle");
        }
        const from = v.wiring === 1 ? { x: 206, y: 270 } : { x: 126, y: 270 };
        svg += arrow(from.x, from.y, 216, 196, toProduct ? "lab-axis" : "lab-dashed", 1.6);
        svg += arrow(from.x, from.y, 380, 222, toQuotient ? "lab-axis" : "lab-dashed", 1.6);
        if (!toProduct) svg += text(214, 222, "fehlt", "lab-text-bad", "middle");
        if (!toQuotient) svg += text(330, 262, "fehlt", "lab-text-bad", "middle");
        svg += arrow(430, 234, 430, 262, "lab-axis", 1.6);
        const value = perPerson(v);
        svg += valueOval(430, 296, "pro Person", value === null ? "?" : `${fmt(value, 2)} €`, value === null ? "lab-fill-b" : "lab-fill-ok");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 3 · Zellbezüge beim Kopieren ─────────────────────────────────────────

export const PRICES = [6, 9, 12, 15];
export const REF_VARIANTS = ["=B2*E1", "=B2*$E$1", "=$B$2*$E$1"] as const;

/** The formula variant after copying from row 2 to `row`. */
export function copiedFormula(variant: number, row: number): string {
  if (variant === 1) return `=B${row}*E${row - 1}`;
  if (variant === 2) return `=B${row}*$E$1`;
  return "=$B$2*$E$1";
}

/** The value in column C of `row` for the copied variant; E2 to E4 are empty and count as 0. */
export function copiedValue(variant: number, row: number, klasse: number): number {
  const price = (r: number) => PRICES[r - 2];
  if (variant === 1) return price(row) * (row === 2 ? klasse : 0);
  if (variant === 2) return price(row) * klasse;
  return price(2) * klasse;
}

const GRID = { x: 24, y: 52, col: [36, 116, 76, 118, 28, 76], row: 34 };

export function cellRefLab(): LabDefinition {
  const allRight = (v: LabValues) => {
    for (let row = 2; row <= 5; row++) {
      if (copiedValue(v.variant, row, v.klasse) !== PRICES[row - 2] * v.klasse) return false;
    }
    return v.rows === 4;
  };
  const colX = (index: number) => GRID.x + GRID.col.slice(0, index).reduce((a, b) => a + b, 0);
  const rowY = (row: number) => GRID.y + row * GRID.row;
  return {
    kind: "zellbezug",
    title: "Tabellenblatt: Eintritt für die ganze Klasse",
    intro:
      "In C2 steht eine Formel für die Gesamtkosten. Ziehe das Ausfüllkästchen nach unten, um sie zu kopieren, und beobachte, wie sich die Zellbezüge ändern.",
    params: [
      {
        key: "variant",
        type: "choice",
        label: "Formel in C2",
        options: REF_VARIANTS.map((label, index) => ({ value: index + 1, label })),
        value: 1,
      },
      { key: "rows", type: "range", label: "Ausgefüllte Zeilen (ab C2)", unit: "", min: 1, max: 4, step: 1, value: 1 },
      { key: "klasse", type: "range", label: "Klassengröße in E1", unit: "", min: 20, max: 30, step: 1, value: 28 },
    ],
    readouts: [
      ...[2, 3, 4, 5].map((row) => ({
        key: `c${row}`,
        label: `C${row}`,
        compute: (v: LabValues) =>
          row - 1 > v.rows
            ? "leer"
            : `${copiedFormula(v.variant, row)} → ${fmt(copiedValue(v.variant, row, v.klasse), 2)} €`,
      })),
      {
        key: "pruefung",
        label: "Prüfung",
        emphasis: true,
        compute: (v) => (allRight(v) ? "Alle vier Ergebnisse stimmen." : "Noch nicht alle Zeilen richtig."),
      },
    ],
    goals: [
      {
        id: "fehler",
        text: "Kopiere =B2*E1 mindestens bis C4 und finde heraus, warum dort 0 € steht.",
        check: (v) => v.variant === 1 && v.rows >= 3,
      },
      {
        id: "richtig",
        text: "Fülle C2 bis C5 so aus, dass alle vier Ergebnisse stimmen.",
        check: (v) => allRight(v),
      },
      {
        id: "aendern",
        text: "Ändere danach die Klassengröße in E1 auf 25: Alle Ergebnisse ziehen mit.",
        check: (v) => allRight(v) && v.klasse === 25,
      },
    ],
    view: {
      render(v) {
        let svg = open("Tabellenblatt mit den Spalten A bis E; die Formel in C2 wird nach unten kopiert.");
        const headers = ["", "A", "B", "C", "D", "E"];
        const body: string[][] = [
          ["1", "Angebot", "Eintritt", "Gesamt", "", String(v.klasse)],
          ["2", "Kletterhalle", "6 €", "", "", ""],
          ["3", "Museum", "9 €", "", "", ""],
          ["4", "Kino", "12 €", "", "", ""],
          ["5", "Freizeitpark", "15 €", "", "", ""],
        ];
        headers.forEach((h, c) => {
          svg += rect(colX(c), GRID.y, GRID.col[c], GRID.row, "lab-shape");
          svg += text(colX(c) + GRID.col[c] / 2, GRID.y + 22, h, "lab-text-small", "middle");
        });
        body.forEach((cells, r) => {
          const y = rowY(r + 1);
          cells.forEach((cell, c) => {
            let cls = c === 0 ? "lab-shape" : "lab-cell";
            let content = cell;
            const row = r + 1;
            if (c === 3 && row >= 2) {
              if (row - 1 <= v.rows) {
                const value = copiedValue(v.variant, row, v.klasse);
                const right = value === PRICES[row - 2] * v.klasse;
                cls = right ? "lab-fill-ok" : "lab-fill-b";
                content = `${fmt(value, 2)} €`;
              }
            }
            if (c === 5 && row === 1) cls = "lab-fill-a";
            svg += rect(colX(c), y, GRID.col[c], GRID.row, cls);
            svg += text(colX(c) + 6, y + 22, content, c === 5 && row === 1 ? "lab-text lab-text-strong" : "lab-text-small");
          });
        });
        svg += text(colX(5) - 20, GRID.y - 10, "E1: Klassengröße", "lab-text-small");
        const last = rowY(v.rows + 1);
        svg += rect(colX(3), rowY(2), GRID.col[3], last - rowY(2) + GRID.row, "lab-select", 'fill="none"');
        const shown = Math.min(v.rows + 1, 5);
        svg += text(GRID.x, rowY(6) + 26, `C${shown}: ${copiedFormula(v.variant, shown)}`, "lab-text lab-code");
        svg += handle("fill", colX(3) + GRID.col[3], last + GRID.row, "Ausfüllkästchen");
        return `${svg}</svg>`;
      },
      handles: {
        fill: {
          y: "rows",
          drag: (p) => ({ rows: Math.round(clamp((p.y - rowY(2)) / GRID.row, 1, 4)) }),
        },
      },
    },
  };
}

// ─── 4 · Bedingte Funktion WENN ───────────────────────────────────────────

export const OPERATORS = [">=", ">", "<"] as const;
export const SHIPPING = 4.9;

export function condition(op: number, value: number, limit: number): boolean {
  if (op === 1) return value >= limit;
  if (op === 2) return value > limit;
  return value < limit;
}

export function shipping(v: LabValues): number {
  return condition(v.op, v.wert, v.grenze) ? 0 : SHIPPING;
}

const LINE = { x0: 40, x1: 480, y: 200, max: 100 };

export function ifLab(): LabDefinition {
  const px = (value: number) => LINE.x0 + (value / LINE.max) * (LINE.x1 - LINE.x0);
  return {
    kind: "wenn-funktion",
    title: "Versandkosten mit WENN",
    intro:
      "Ein Shop verschickt ab einem Bestellwert kostenlos, sonst kostet der Versand 4,90 €. Ziehe den Bestellwert und prüfe die Bedingung genau an der Grenze.",
    params: [
      { key: "wert", type: "range", label: "Bestellwert in B2", unit: "€", min: 0, max: 100, step: 1, value: 20 },
      { key: "grenze", type: "range", label: "Grenze", unit: "€", min: 30, max: 70, step: 5, value: 50 },
      {
        key: "op",
        type: "choice",
        label: "Vergleichsoperator",
        options: OPERATORS.map((label, index) => ({ value: index + 1, label })),
        value: 1,
      },
    ],
    readouts: [
      {
        key: "formel",
        label: "Formel in C2",
        compute: (v) => `=WENN(B2${OPERATORS[v.op - 1]}${v.grenze}; 0; 4,9)`,
      },
      {
        key: "bedingung",
        label: "Bedingung",
        compute: (v) => (condition(v.op, v.wert, v.grenze) ? "wahr → Dann-Wert 0" : "falsch → Sonst-Wert 4,9"),
      },
      { key: "versand", label: "Versand", emphasis: true, compute: (v) => `${fmt(shipping(v), 2)} €` },
      { key: "gesamt", label: "Gesamtbetrag", compute: (v) => `${fmt(v.wert + shipping(v), 2)} €` },
    ],
    goals: [
      {
        id: "grenze",
        text: "Wähle >= und stelle den Bestellwert genau auf die Grenze: Der Versand ist kostenlos.",
        check: (v) => v.op === 1 && v.wert === v.grenze,
      },
      {
        id: "groesser",
        text: "Wähle > und prüfe denselben Grenzwert: Jetzt kostet der Versand.",
        check: (v) => v.op === 2 && v.wert === v.grenze,
      },
      {
        id: "paradox",
        text: "Finde mit >= einen Bestellwert unter der Grenze, bei dem der Gesamtbetrag über der Grenze liegt.",
        check: (v) => v.op === 1 && v.wert < v.grenze && v.wert + SHIPPING > v.grenze,
      },
    ],
    witnesses: {
      grenze: { wert: 50, grenze: 50, op: 1 },
      groesser: { wert: 50, grenze: 50, op: 2 },
      paradox: { wert: 47, grenze: 50, op: 1 },
    },
    view: {
      render(v) {
        let svg = open("Zahlenstrahl des Bestellwerts mit der Grenze und dem Ergebnis der WENN-Funktion.");
        const ok = condition(v.op, v.wert, v.grenze);
        svg += rect(LINE.x0, LINE.y - 14, px(v.grenze) - LINE.x0, 28, v.op === 3 ? "lab-fill-ok" : "lab-fill-b");
        svg += rect(px(v.grenze), LINE.y - 14, LINE.x1 - px(v.grenze), 28, v.op === 3 ? "lab-fill-b" : "lab-fill-ok");
        svg += arrow(LINE.x0, LINE.y, LINE.x1 + 10, LINE.y, "lab-axis", 1.4);
        for (let t = 0; t <= 100; t += 10) {
          svg += text(px(t), LINE.y + 32, String(t), "lab-text-tick", "middle");
        }
        svg += `<line x1="${px(v.grenze)}" y1="${LINE.y - 40}" x2="${px(v.grenze)}" y2="${LINE.y + 18}" class="lab-ok-stroke" />`;
        svg += text(px(v.grenze), LINE.y - 46, `Grenze ${v.grenze} €`, "lab-text-small", "middle");
        svg += text(LINE.x0, LINE.y + 56, "€", "lab-text-small");
        svg += rect(40, 40, 440, 64, ok ? "lab-fill-ok" : "lab-fill-b", 'rx="10"');
        svg += text(56, 66, `WENN(B2${OPERATORS[v.op - 1]}${v.grenze}; 0; 4,9)`, "lab-text lab-code");
        svg += text(56, 90, `B2 = ${v.wert}: Bedingung ${ok ? "wahr" : "falsch"} → Versand ${fmt(shipping(v), 2)} €`, "lab-text-small");
        svg += text(260, 290, `Gesamtbetrag: ${fmt(v.wert + shipping(v), 2)} €`, "lab-text lab-text-strong", "middle");
        svg += handle("wert", px(v.wert), LINE.y, "Bestellwert");
        return `${svg}</svg>`;
      },
      handles: {
        wert: { x: "wert", drag: (p) => ({ wert: Math.round(clamp(((p.x - LINE.x0) / (LINE.x1 - LINE.x0)) * LINE.max, 0, 100)) }) },
      },
    },
  };
}

// ─── 5 · Testen eines Tabellenmodells ─────────────────────────────────────

/** Price the specification asks for: under 6 free, 6 to 17 4 €, from 18 8 €. */
export function specPrice(age: number): number {
  if (age < 6) return 0;
  return age < 18 ? 4 : 8;
}

/** Price the spreadsheet computes; the faulty version uses <=18 instead of <18. */
export function modelPrice(age: number, fixed: boolean): number {
  if (age < 6) return 0;
  return (fixed ? age < 18 : age <= 18) ? 4 : 8;
}

export const MODEL_FORMULAS = ["=WENN(B1<6; 0; WENN(B1<=18; 4; 8))", "=WENN(B1<6; 0; WENN(B1<18; 4; 8))"] as const;

const AGE_LINE = { x0: 40, x1: 480, y: 250, max: 30 };

export function testLab(): LabDefinition {
  const px = (age: number) => AGE_LINE.x0 + (age / AGE_LINE.max) * (AGE_LINE.x1 - AGE_LINE.x0);
  const save = (v: LabValues): LabValues => {
    const next = { ...v };
    const fixed = v.formel === 2;
    if (v.alter < 6) next.kind = 1;
    else if (v.alter < 18) next.jugend = 1;
    else next.erwachsen = 1;
    if (v.alter === 6) next.g6 = 1;
    if (v.alter === 18) next.g18 = 1;
    if (v.alter === 18 && fixed) next.fix18 = 1;
    return next;
  };
  return {
    kind: "testfall",
    title: "Eintrittspreise testen",
    intro:
      "Vorgabe des Schwimmbads: unter 6 Jahren frei, von 6 bis 17 Jahren 4 €, ab 18 Jahren 8 €. Wähle Testeingaben für das Alter, speichere sie als Testfall und vergleiche Modell und Vorgabe.",
    params: [
      { key: "alter", type: "range", label: "Testeingabe Alter in B1", unit: "Jahre", min: 0, max: 30, step: 1, value: 10 },
      {
        key: "formel",
        type: "choice",
        label: "Formel im Modell",
        options: MODEL_FORMULAS.map((label, index) => ({ value: index + 1, label })),
        value: 1,
      },
      { key: "kind", type: "state", value: 0 },
      { key: "jugend", type: "state", value: 0 },
      { key: "erwachsen", type: "state", value: 0 },
      { key: "g6", type: "state", value: 0 },
      { key: "g18", type: "state", value: 0 },
      { key: "fix18", type: "state", value: 0 },
    ],
    readouts: [
      { key: "vorgabe", label: "Vorgabe", compute: (v) => `${specPrice(v.alter)} €` },
      { key: "modell", label: "Modell", compute: (v) => `${modelPrice(v.alter, v.formel === 2)} €` },
      {
        key: "urteil",
        label: "Testergebnis",
        emphasis: true,
        compute: (v) =>
          specPrice(v.alter) === modelPrice(v.alter, v.formel === 2) ? "stimmt überein" : "Fehler gefunden",
      },
      {
        key: "protokoll",
        label: "Gespeicherte Testfälle",
        compute: (v) =>
          [
            v.kind ? "Kind" : "",
            v.jugend ? "Jugend" : "",
            v.erwachsen ? "Erwachsen" : "",
            v.g6 ? "Grenze 6" : "",
            v.g18 ? "Grenze 18" : "",
          ]
            .filter(Boolean)
            .join(", ") || "noch keine",
      },
    ],
    actions: [{ id: "speichern", label: "Testfall speichern", apply: save }],
    goals: [
      {
        id: "bereiche",
        text: "Speichere aus jedem der drei Altersbereiche einen Testfall.",
        check: (v) => v.kind === 1 && v.jugend === 1 && v.erwachsen === 1,
      },
      {
        id: "grenzen",
        text: "Speichere die beiden Grenzwerte 6 und 18 als Testfälle.",
        check: (v) => v.g6 === 1 && v.g18 === 1,
      },
      {
        id: "korrigiert",
        text: "Korrigiere die Formel und bestätige die Korrektur mit einem Testfall für 18 Jahre.",
        check: (v) => v.fix18 === 1,
      },
    ],
    witnesses: {
      bereiche: { alter: 20, formel: 1, kind: 1, jugend: 1, erwachsen: 1, g6: 0, g18: 0, fix18: 0 },
      grenzen: { alter: 18, formel: 1, kind: 0, jugend: 0, erwachsen: 1, g6: 1, g18: 1, fix18: 0 },
      korrigiert: { alter: 18, formel: 2, kind: 0, jugend: 0, erwachsen: 1, g6: 0, g18: 1, fix18: 1 },
    },
    view: {
      render(v) {
        let svg = open("Altersachse mit den drei Preisbereichen der Vorgabe und dem Ergebnis des Modells.");
        const bands: Array<[number, number, string, string]> = [
          [0, 6, "lab-fill-ok", "frei"],
          [6, 18, "lab-fill-a", "4 €"],
          [18, 30, "lab-fill-c", "8 €"],
        ];
        svg += text(AGE_LINE.x0, AGE_LINE.y - 86, "Vorgabe", "lab-text-small");
        for (const [from, to, cls, label] of bands) {
          svg += rect(px(from), AGE_LINE.y - 76, px(to) - px(from), 28, cls);
          svg += text((px(from) + px(to)) / 2, AGE_LINE.y - 57, label, "lab-text-small", "middle");
        }
        svg += text(AGE_LINE.x0, AGE_LINE.y - 34, "Modell", "lab-text-small");
        const fixed = v.formel === 2;
        const cut = fixed ? 18 : 19;
        const modelBands: Array<[number, number, string, string]> = [
          [0, 6, "lab-fill-ok", "frei"],
          [6, cut, "lab-fill-a", "4 €"],
          [cut, 30, "lab-fill-c", "8 €"],
        ];
        for (const [from, to, cls, label] of modelBands) {
          svg += rect(px(from), AGE_LINE.y - 24, px(to) - px(from), 28, cls);
          svg += text((px(from) + px(to)) / 2, AGE_LINE.y - 5, label, "lab-text-small", "middle");
        }
        svg += arrow(AGE_LINE.x0, AGE_LINE.y + 16, AGE_LINE.x1 + 10, AGE_LINE.y + 16, "lab-axis", 1.4);
        for (let t = 0; t <= 30; t += 6) svg += text(px(t), AGE_LINE.y + 36, String(t), "lab-text-tick", "middle");
        svg += text(AGE_LINE.x1, AGE_LINE.y + 54, "Alter in Jahren", "lab-text-small", "end");
        const match = specPrice(v.alter) === modelPrice(v.alter, fixed);
        svg += rect(40, 36, 440, 70, match ? "lab-fill-ok" : "lab-fill-b", 'rx="10"');
        svg += text(56, 62, MODEL_FORMULAS[v.formel - 1], "lab-text lab-code");
        svg += text(
          56,
          88,
          `Alter ${v.alter}: Vorgabe ${specPrice(v.alter)} €, Modell ${modelPrice(v.alter, fixed)} € → ${match ? "stimmt" : "Fehler"}`,
          "lab-text-small",
        );
        svg += handle("alter", px(v.alter), AGE_LINE.y + 16, "Testeingabe Alter");
        return `${svg}</svg>`;
      },
      handles: {
        alter: {
          x: "alter",
          drag: (p) => ({ alter: Math.round(clamp(((p.x - AGE_LINE.x0) / (AGE_LINE.x1 - AGE_LINE.x0)) * AGE_LINE.max, 0, 30)) }),
        },
      },
    },
  };
}
