import type { LabDefinition, LabValues } from "../model/types";
import { arrow, open, rect, text } from "./svg";

/*
 * Workshops of Lernbereich 2: a members' list of a sports club as the
 * example from the curriculum ("Mitgliederverzeichnis"), its table schema,
 * and SQL queries with select, from and where, also with linked conditions.
 */

export interface Member {
  MitgliedNr: number;
  Name: string;
  Vorname: string;
  Geburtsjahr: number;
  Ort: string;
  Sparte: string;
  Beitrag: number;
}

/** Table Mitglied; two members share a surname, so Name is no primary key. */
export const MEMBERS: Member[] = [
  { MitgliedNr: 1, Name: "Huber", Vorname: "Lena", Geburtsjahr: 2011, Ort: "Au", Sparte: "Tennis", Beitrag: 60 },
  { MitgliedNr: 2, Name: "Yilmaz", Vorname: "Can", Geburtsjahr: 2009, Ort: "Freising", Sparte: "Fußball", Beitrag: 48 },
  { MitgliedNr: 3, Name: "Schmid", Vorname: "Paul", Geburtsjahr: 2012, Ort: "Au", Sparte: "Fußball", Beitrag: 48 },
  { MitgliedNr: 4, Name: "Nowak", Vorname: "Mia", Geburtsjahr: 2008, Ort: "Moosburg", Sparte: "Tennis", Beitrag: 60 },
  { MitgliedNr: 5, Name: "Huber", Vorname: "Max", Geburtsjahr: 2010, Ort: "Freising", Sparte: "Turnen", Beitrag: 36 },
  { MitgliedNr: 6, Name: "Kaya", Vorname: "Elif", Geburtsjahr: 2011, Ort: "Moosburg", Sparte: "Fußball", Beitrag: 48 },
  { MitgliedNr: 7, Name: "Wagner", Vorname: "Ben", Geburtsjahr: 2007, Ort: "Au", Sparte: "Turnen", Beitrag: 36 },
  { MitgliedNr: 8, Name: "Fischer", Vorname: "Lea", Geburtsjahr: 2009, Ort: "Freising", Sparte: "Tennis", Beitrag: 60 },
];

export const COLUMNS: Array<keyof Member> = ["MitgliedNr", "Name", "Vorname", "Geburtsjahr", "Ort", "Sparte", "Beitrag"];

const SHORT: Record<keyof Member, string> = {
  MitgliedNr: "Nr",
  Name: "Name",
  Vorname: "Vorname",
  Geburtsjahr: "Jahr",
  Ort: "Ort",
  Sparte: "Sparte",
  Beitrag: "Beitrag",
};

const WIDTH: Record<keyof Member, number> = {
  MitgliedNr: 34,
  Name: 66,
  Vorname: 62,
  Geburtsjahr: 46,
  Ort: 74,
  Sparte: 66,
  Beitrag: 56,
};

export interface Condition {
  sql: string;
  test: (m: Member) => boolean;
}

/** Draws rows of the member table; `tone` colours a row, `columns` limits the columns shown. */
function memberTable(
  x: number,
  y: number,
  rows: Member[],
  columns: Array<keyof Member>,
  tone: (m: Member) => string,
  rowHeight = 22,
): string {
  let out = "";
  let cx = x;
  for (const column of columns) {
    out += rect(cx, y, WIDTH[column], rowHeight, "lab-shape");
    out += text(cx + 4, y + 15, SHORT[column], "lab-text-small lab-text-strong");
    cx += WIDTH[column];
  }
  rows.forEach((member, index) => {
    let rx = x;
    const ry = y + (index + 1) * rowHeight;
    for (const column of columns) {
      out += rect(rx, ry, WIDTH[column], rowHeight, tone(member));
      out += text(rx + 4, ry + 15, String(member[column]), "lab-text-small");
      rx += WIDTH[column];
    }
  });
  return out;
}

// ─── 6 · Vom Objekt zum Tabellenschema ────────────────────────────────────

export const KEY_CANDIDATES: Array<keyof Member> = ["Name", "Ort", "MitgliedNr"];
export const TYPES = ["Text (VARCHAR)", "Ganzzahl (INTEGER)", "Kommazahl (DECIMAL)", "Datum (DATE)", "Wahrheitswert (BOOLEAN)"] as const;

/** Schema attributes the learner types, with the type that fits. */
export const SCHEMA_FIELDS: Array<{ key: string; attribute: string; example: string; type: number }> = [
  { key: "tName", attribute: "Name", example: "Huber", type: 1 },
  { key: "tGeburt", attribute: "Geburtsdatum", example: "14.03.2011", type: 4 },
  { key: "tBeitrag", attribute: "Beitrag", example: "60,00", type: 3 },
  { key: "tJugend", attribute: "Jugendmitglied", example: "wahr", type: 5 },
];

export function isUnique(column: keyof Member): boolean {
  return new Set(MEMBERS.map((m) => m[column])).size === MEMBERS.length;
}

function typeName(index: number): string {
  return TYPES[index - 1].replace(/^.*\((.*)\)$/, "$1");
}

export function schemaLab(): LabDefinition {
  const key = (v: LabValues) => KEY_CANDIDATES[v.pk - 1];
  const typesRight = (v: LabValues, keys: string[]) =>
    SCHEMA_FIELDS.filter((f) => keys.includes(f.key)).every((f) => v[f.key] === f.type);
  /** All rows of the schema: fixed ones and the ones the learner types. */
  const schemaRows = (v: LabValues): Array<{ attribute: string; type: string; right: boolean }> => [
    { attribute: "MitgliedNr", type: "INTEGER", right: true },
    { attribute: "Name", type: typeName(v.tName), right: v.tName === 1 },
    { attribute: "Ort", type: "VARCHAR", right: true },
    ...SCHEMA_FIELDS.slice(1).map((f) => ({ attribute: f.attribute, type: typeName(v[f.key]), right: v[f.key] === f.type })),
  ];
  return {
    kind: "schema-werkstatt",
    title: "Vom Objekt zum Tabellenschema",
    intro:
      "Der Sportverein speichert jedes Mitglied als Objekt der Klasse MITGLIED. Lege den Primärschlüssel fest und wähle für jedes Attribut einen Datentyp.",
    params: [
      {
        key: "pk",
        type: "choice",
        label: "Primärschlüssel",
        options: KEY_CANDIDATES.map((label, index) => ({ value: index + 1, label })),
        value: 1,
      },
      ...SCHEMA_FIELDS.map((field) => ({
        key: field.key,
        type: "choice" as const,
        label: `Datentyp von ${field.attribute} (z. B. ${field.example})`,
        options: TYPES.map((label, index) => ({ value: index + 1, label })),
        value: 1,
      })),
    ],
    readouts: [
      {
        key: "schema",
        label: "Tabellenschema",
        compute: (v) =>
          `Mitglied(${schemaRows(v)
            .map((row) => `${row.attribute === key(v) ? "🔑 " : ""}${row.attribute}: ${row.type}`)
            .join(", ")})`,
      },
      {
        key: "eindeutig",
        label: "Primärschlüssel eindeutig?",
        emphasis: true,
        compute: (v) =>
          isUnique(key(v)) ? `ja, jeder Wert von ${key(v)} kommt nur einmal vor` : `nein, Werte von ${key(v)} kommen mehrfach vor`,
      },
    ],
    goals: [
      {
        id: "schluessel",
        text: "Wähle einen Primärschlüssel, der jeden Datensatz eindeutig kennzeichnet.",
        check: (v) => key(v) === "MitgliedNr",
      },
      {
        id: "typen",
        text: "Wähle für Geburtsdatum und Beitrag Datentypen, mit denen man sortieren und rechnen kann.",
        check: (v) => typesRight(v, ["tGeburt", "tBeitrag"]),
      },
      {
        id: "schema",
        text: "Vervollständige das Schema: Schlüssel und alle vier Datentypen passen.",
        check: (v) => key(v) === "MitgliedNr" && typesRight(v, SCHEMA_FIELDS.map((f) => f.key)),
      },
    ],
    view: {
      render(v) {
        let svg = open("Klassenkarte MITGLIED wird in ein Tabellenschema mit Primärschlüssel und Datentypen überführt.");
        svg += rect(20, 12, 170, 166, "lab-fill-c", 'rx="6"');
        svg += text(105, 34, "MITGLIED", "lab-text lab-text-strong", "middle");
        svg += `<line x1="20" y1="44" x2="190" y2="44" class="lab-axis" />`;
        ["mitgliedNr", "name", "ort", "geburtsdatum", "beitrag", "jugendmitglied"].forEach((attribute, index) => {
          svg += text(30, 64 + index * 20, attribute, "lab-text-small lab-code");
        });
        svg += arrow(196, 95, 248, 95, "lab-axis", 2);
        svg += text(222, 84, "überführen", "lab-text-small", "middle");
        svg += rect(254, 12, 250, 166, "lab-panel", 'rx="6"');
        svg += text(266, 34, "Tabellenschema Mitglied", "lab-text lab-text-strong");
        schemaRows(v).forEach((row, index) => {
          const y = 58 + index * 20;
          const isKey = row.attribute === key(v);
          svg += text(266, y, `${isKey ? "🔑 " : ""}${row.attribute}`, isKey ? "lab-text-small lab-text-strong" : "lab-text-small");
          svg += text(494, y, row.type, row.right ? "lab-text-small lab-text-ok" : "lab-text-small lab-text-bad", "end");
        });
        const column = key(v);
        const seen = new Map<string, number>();
        MEMBERS.forEach((m) => seen.set(String(m[column]), (seen.get(String(m[column])) ?? 0) + 1));
        svg += text(20, 198, `Datensätze, Schlüsselspalte ${column}:`, "lab-text-small");
        svg += memberTable(
          20,
          204,
          MEMBERS.slice(0, 5),
          ["MitgliedNr", "Name", "Vorname", "Ort"],
          (m) => ((seen.get(String(m[column])) ?? 0) > 1 ? "lab-fill-b" : "lab-cell"),
          20,
        );
        svg += text(
          280,
          240,
          isUnique(column) ? "✓ jeder Schlüsselwert kommt einmal vor" : "✗ doppelte Schlüsselwerte",
          isUnique(column) ? "lab-text lab-text-ok" : "lab-text lab-text-bad",
        );
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 7 · SELECT … FROM … WHERE ────────────────────────────────────────────

export const SELECTIONS: Array<{ sql: string; columns: Array<keyof Member> }> = [
  { sql: "*", columns: COLUMNS },
  { sql: "Name, Vorname", columns: ["Name", "Vorname"] },
  { sql: "Name, Ort", columns: ["Name", "Ort"] },
  { sql: "Vorname, Sparte", columns: ["Vorname", "Sparte"] },
];

export const FILTERS: Array<Condition | null> = [
  null,
  { sql: "Ort = 'Au'", test: (m) => m.Ort === "Au" },
  { sql: "Ort = 'Freising'", test: (m) => m.Ort === "Freising" },
  { sql: "Sparte = 'Tennis'", test: (m) => m.Sparte === "Tennis" },
  { sql: "Sparte = 'Fußball'", test: (m) => m.Sparte === "Fußball" },
  { sql: "Geburtsjahr >= 2010", test: (m) => m.Geburtsjahr >= 2010 },
  { sql: "Beitrag < 48", test: (m) => m.Beitrag < 48 },
];

export function querySql(sel: number, filter: number): string {
  const where = FILTERS[filter - 1];
  return `SELECT ${SELECTIONS[sel - 1].sql} FROM Mitglied${where ? ` WHERE ${where.sql}` : ""}`;
}

export function queryRows(filter: number): Member[] {
  const where = FILTERS[filter - 1];
  return MEMBERS.filter((m) => (where ? where.test(m) : true));
}

export function selectLab(): LabDefinition {
  return {
    kind: "sql-abfrage",
    title: "Abfragen an die Tabelle Mitglied",
    intro:
      "Stelle eine Abfrage aus SELECT, FROM und WHERE zusammen. Das Datenbanksystem liefert die Ergebnistabelle sofort.",
    params: [
      {
        key: "sel",
        type: "choice",
        label: "SELECT (Attribute)",
        options: SELECTIONS.map((s, index) => ({ value: index + 1, label: s.sql })),
        value: 1,
      },
      {
        key: "filter",
        type: "choice",
        label: "WHERE (Bedingung)",
        options: FILTERS.map((f, index) => ({ value: index + 1, label: f ? f.sql : "ohne WHERE" })),
        value: 1,
      },
    ],
    readouts: [
      { key: "sql", label: "Abfrage", compute: (v) => querySql(v.sel, v.filter) },
      {
        key: "groesse",
        label: "Ergebnistabelle",
        emphasis: true,
        compute: (v) => `${queryRows(v.filter).length} Zeilen × ${SELECTIONS[v.sel - 1].columns.length} Spalten`,
      },
    ],
    goals: [
      {
        id: "au",
        text: "Gib Name und Vorname aller Mitglieder aus Au aus.",
        check: (v) => v.sel === 2 && v.filter === 2,
      },
      {
        id: "tennis",
        text: "Gib alle Attribute der Mitglieder in der Sparte Tennis aus.",
        check: (v) => v.sel === 1 && v.filter === 4,
      },
      {
        id: "jung",
        text: "Gib Name und Ort aller Mitglieder aus, die 2010 oder später geboren sind.",
        check: (v) => v.sel === 3 && v.filter === 6,
      },
    ],
    view: {
      render(v) {
        let svg = open("Die Abfrage wählt Zeilen und Spalten der Tabelle Mitglied aus; rechts unten steht die Ergebnistabelle.");
        const where = FILTERS[v.filter - 1];
        const chosen = SELECTIONS[v.sel - 1].columns;
        svg += rect(14, 10, 492, 30, "lab-panel", 'rx="6"');
        svg += text(24, 30, querySql(v.sel, v.filter), "lab-text lab-code");
        svg += text(14, 58, "Tabelle Mitglied", "lab-text-small lab-text-strong");
        svg += memberTable(14, 64, MEMBERS, ["Name", "Vorname", "Geburtsjahr", "Ort", "Sparte"], (m) =>
          where && !where.test(m) ? "lab-ghost-cell" : "lab-fill-a",
          20,
        );
        const rows = queryRows(v.filter);
        const resultColumns = chosen.length > 3 ? (["MitgliedNr", "Name", "Vorname"] as Array<keyof Member>) : chosen;
        const x = 344;
        svg += arrow(330, 150, 342, 150, "lab-axis", 1.6);
        svg += text(x, 58, `Ergebnis: ${rows.length} Zeilen`, "lab-text-small lab-text-strong");
        svg += memberTable(x, 64, rows, resultColumns, () => "lab-fill-ok", 20);
        if (chosen.length > 3) svg += text(x, 64 + (rows.length + 1) * 20 + 16, `… und ${chosen.length - 3} weitere Spalten`, "lab-text-small");
        return `${svg}</svg>`;
      },
    },
  };
}

// ─── 8 · Verknüpfte Bedingungen ───────────────────────────────────────────

export const ATOMS: Condition[] = [
  { sql: "Ort = 'Au'", test: (m) => m.Ort === "Au" },
  { sql: "Ort = 'Freising'", test: (m) => m.Ort === "Freising" },
  { sql: "Sparte = 'Fußball'", test: (m) => m.Sparte === "Fußball" },
  { sql: "Geburtsjahr >= 2010", test: (m) => m.Geburtsjahr >= 2010 },
];

export function combined(v: LabValues): (m: Member) => boolean {
  const first = ATOMS[v.c1 - 1];
  const second = ATOMS[v.c2 - 1];
  const rhs = (m: Member) => (v.not2 === 2 ? !second.test(m) : second.test(m));
  return v.conn === 1 ? (m) => first.test(m) && rhs(m) : (m) => first.test(m) || rhs(m);
}

export function combinedSql(v: LabValues): string {
  return `${ATOMS[v.c1 - 1].sql} ${v.conn === 1 ? "AND" : "OR"} ${v.not2 === 2 ? "NOT " : ""}${ATOMS[v.c2 - 1].sql}`;
}

function resultIs(v: LabValues, numbers: number[]): boolean {
  const hit = MEMBERS.filter(combined(v)).map((m) => m.MitgliedNr);
  return hit.length === numbers.length && numbers.every((n) => hit.includes(n));
}

/** Expected results, from the data above. */
export const TARGETS = {
  fussballAu: MEMBERS.filter((m) => m.Sparte === "Fußball" && m.Ort === "Au").map((m) => m.MitgliedNr),
  auOderFreising: MEMBERS.filter((m) => m.Ort === "Au" || m.Ort === "Freising").map((m) => m.MitgliedNr),
  jungOhneFussball: MEMBERS.filter((m) => m.Geburtsjahr >= 2010 && m.Sparte !== "Fußball").map((m) => m.MitgliedNr),
};

export function conditionLab(): LabDefinition {
  const atomOptions = ATOMS.map((a, index) => ({ value: index + 1, label: a.sql }));
  return {
    kind: "bedingungen",
    title: "Bedingungen verknüpfen",
    intro:
      "Verknüpfe zwei Bedingungen mit AND oder OR und verneine die zweite bei Bedarf mit NOT. Die Tabelle zeigt für jeden Datensatz, welche Bedingung zutrifft.",
    params: [
      { key: "c1", type: "choice", label: "Bedingung 1", options: atomOptions, value: 1 },
      {
        key: "conn",
        type: "choice",
        label: "Verknüpfung",
        options: [
          { value: 1, label: "AND" },
          { value: 2, label: "OR" },
        ],
        value: 1,
      },
      {
        key: "not2",
        type: "choice",
        label: "Bedingung 2 verneinen?",
        options: [
          { value: 1, label: "nein" },
          { value: 2, label: "NOT" },
        ],
        value: 1,
      },
      { key: "c2", type: "choice", label: "Bedingung 2", options: atomOptions, value: 2 },
    ],
    readouts: [
      { key: "where", label: "WHERE", compute: (v) => combinedSql(v) },
      {
        key: "treffer",
        label: "Ergebnis",
        emphasis: true,
        compute: (v) => {
          const hit = MEMBERS.filter(combined(v));
          return hit.length ? hit.map((m) => `${m.Vorname} ${m.Name}`).join(", ") : "leere Ergebnistabelle";
        },
      },
    ],
    goals: [
      {
        id: "und",
        text: "Finde genau die Mitglieder, die in Au wohnen und Fußball spielen.",
        check: (v) => resultIs(v, TARGETS.fussballAu),
      },
      {
        id: "oder",
        text: "Finde alle Mitglieder, die in Au oder in Freising wohnen.",
        check: (v) => resultIs(v, TARGETS.auOderFreising),
      },
      {
        id: "nicht",
        text: "Finde alle, die 2010 oder später geboren sind und nicht Fußball spielen.",
        check: (v) => resultIs(v, TARGETS.jungOhneFussball),
      },
    ],
    view: {
      render(v) {
        let svg = open("Tabelle mit Spalten für Bedingung 1, Bedingung 2 und das verknüpfte Ergebnis je Datensatz.");
        const first = ATOMS[v.c1 - 1];
        const second = ATOMS[v.c2 - 1];
        const all = combined(v);
        svg += rect(14, 8, 492, 28, "lab-panel", 'rx="6"');
        svg += text(24, 27, `WHERE ${combinedSql(v)}`, "lab-text lab-code");
        const x0 = 14;
        const head = ["Mitglied", "Ort", "Sparte", "Jahr", "Bed. 1", v.not2 === 2 ? "NOT Bed. 2" : "Bed. 2", "Ergebnis"];
        const widths = [96, 70, 66, 46, 62, 84, 68];
        let x = x0;
        head.forEach((h, i) => {
          svg += rect(x, 44, widths[i], 24, "lab-shape");
          svg += text(x + 4, 60, h, "lab-text-small lab-text-strong");
          x += widths[i];
        });
        MEMBERS.forEach((m, r) => {
          const y = 68 + r * 30;
          const b1 = first.test(m);
          const b2raw = second.test(m);
          const b2 = v.not2 === 2 ? !b2raw : b2raw;
          const res = all(m);
          const cells: Array<[string, string]> = [
            [`${m.Vorname} ${m.Name}`, res ? "lab-fill-ok" : "lab-cell"],
            [m.Ort, "lab-cell"],
            [m.Sparte, "lab-cell"],
            [String(m.Geburtsjahr), "lab-cell"],
            [b1 ? "wahr" : "falsch", b1 ? "lab-fill-a" : "lab-cell"],
            [b2 ? "wahr" : "falsch", b2 ? "lab-fill-b" : "lab-cell"],
            [res ? "✓ dabei" : "–", res ? "lab-fill-ok" : "lab-cell"],
          ];
          let cx = x0;
          cells.forEach(([content, cls], i) => {
            svg += rect(cx, y, widths[i], 30, cls);
            svg += text(cx + 4, y + 19, content, "lab-text-small");
            cx += widths[i];
          });
        });
        return `${svg}</svg>`;
      },
    },
  };
}
