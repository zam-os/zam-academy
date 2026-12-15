import type { LabDefinition, LabValues } from "../model/types";
import { lines, table } from "./draw";
import { open, rect, text } from "./svg";
import {
  ARTIKEL,
  BEDINGUNGEN,
  FUNKTIONEN,
  GRUPPEN,
  ORDNUNGEN,
  SPALTEN,
  VERBUND_FILTER,
  VERBUNDE,
  euro,
  groupRows,
  groupSql,
  joinRows,
  joinSql,
  selectArtikel,
  selectColumns,
  selectSql,
  type Artikel,
} from "./shop";

/** A code panel with monospace lines. */
export function codePanel(x: number, y: number, w: number, code: string[]): string {
  return rect(x, y, w, code.length * 16 + 12, "lab-shape", 'rx="6"') + lines(x + 10, y + 19, code, "lab-text-small lab-code", 16);
}

const HEAD: Record<keyof Artikel, string> = { anr: "ANr", bezeichnung: "Bezeichnung", kategorie: "Kategorie", preis: "Preis" };
const WIDTH: Record<keyof Artikel, number> = { anr: 44, bezeichnung: 110, kategorie: 90, preis: 64 };

function cell(a: Artikel, key: keyof Artikel): string {
  return key === "preis" ? euro(a.preis) : String(a[key]);
}

// ─── Abfragen mit SELECT ─────────────────────────────────────────────────

function query(v: LabValues) {
  return { spalten: v.spalten, bedingung: v.bedingung, grenze: v.grenze, ordnung: v.ordnung };
}

export function selectLab(): LabDefinition {
  return {
    kind: "fi13-sql-abfragen",
    title: "Werkstatt: Abfragen auf die Tabelle Artikel",
    intro: "Stelle Spalten, Bedingung und Sortierung ein. Die Abfrage läuft sofort auf den sechs Artikeln des Shops.",
    params: [
      { type: "choice", key: "spalten", label: "SELECT", value: 0, options: SPALTEN.map((label, value) => ({ value, label })) },
      { type: "choice", key: "bedingung", label: "WHERE", value: 0, options: BEDINGUNGEN.map((label, value) => ({ value, label })) },
      { type: "range", key: "grenze", label: "Grenze", unit: "€", min: 10, max: 200, step: 10, value: 100, showIf: (v) => v.bedingung === 1 },
      { type: "choice", key: "ordnung", label: "ORDER BY", value: 0, options: ORDNUNGEN.map((label, value) => ({ value, label })) },
    ],
    readouts: [
      {
        key: "result",
        label: "Ergebnis",
        emphasis: true,
        compute: (v) => {
          const rows = selectArtikel(query(v));
          return rows.length ? `${rows.length} Datensätze: ${rows.map((a) => a.bezeichnung).join(", ")}` : "0 Datensätze";
        },
      },
    ],
    goals: [
      {
        id: "billig",
        text: "Zeige nur Bezeichnung und Preis aller Artikel unter 40 €, den billigsten zuerst.",
        check: (v) => v.spalten === 1 && v.ordnung === 1 && v.bedingung === 1 &&
          selectArtikel(query(v)).map((a) => a.anr).join() === "A1,A6,A2",
      },
      {
        id: "audio",
        text: "Liste alle Audio-Artikel mit allen Spalten.",
        check: (v) => v.spalten === 0 && v.bedingung === 2,
      },
      {
        id: "m",
        text: "Gib nur die Bezeichnungen der Artikel aus, die mit M beginnen.",
        check: (v) => v.spalten === 2 && v.bedingung === 3,
      },
    ],
    witnesses: {
      billig: { spalten: 1, bedingung: 1, grenze: 40, ordnung: 1 },
      audio: { bedingung: 2 },
      m: { spalten: 2, bedingung: 3 },
    },
    view: {
      render(v) {
        const q = query(v);
        const rows = selectArtikel(q);
        const cols = selectColumns(v.spalten);
        const sql = selectSql(q);
        let svg = open(`Abfrage ${sql.join(" ")}. Ergebnis: ${rows.length} Datensätze.`);
        svg += codePanel(16, 10, 488, sql);
        const top = 26 + sql.length * 16;
        const base = cols.map((c) => WIDTH[c]);
        const scale = Math.min(2, 488 / base.reduce((sum, w) => sum + w, 0));
        svg += table(16, top, `Ergebnis: ${rows.length} Datensätze`, cols.map((c) => HEAD[c]),
          rows.map((a) => cols.map((c) => cell(a, c))), { widths: base.map((w) => w * scale), hit: rows.map((_, i) => i), rowHeight: 21 });
        const hidden = ARTIKEL.filter((a) => !rows.includes(a)).map((a) => a.bezeichnung);
        if (hidden.length) svg += text(16, 330, `Herausgefiltert: ${hidden.join(", ")}`, "lab-text-small lab-text-muted");
        return svg + "</svg>";
      },
    },
  };
}

// ─── Verbund mit JOIN ────────────────────────────────────────────────────

export function joinLab(): LabDefinition {
  return {
    kind: "fi13-sql-join",
    title: "Werkstatt: Kunde und Bestellung verbinden",
    intro: "Wähle die Art des Verbunds und eine Bedingung. Zähle die Ergebniszeilen und prüfe, ob jede Bestellung den richtigen Kunden hat.",
    params: [
      { type: "choice", key: "verbund", label: "Verbund", value: 0, options: VERBUNDE.map((label, value) => ({ value, label })) },
      { type: "choice", key: "filter", label: "Bedingung", value: 0, options: VERBUND_FILTER.map((label, value) => ({ value, label })) },
    ],
    readouts: [
      {
        key: "result",
        label: "Ergebnis",
        emphasis: true,
        compute: (v) => {
          const rows = joinRows(v.verbund, v.filter);
          const wrong = rows.filter((r) => r.bestellung && r.bestellung.knr !== r.kunde.knr).length;
          return `${rows.length} Zeilen${wrong ? `, davon ${wrong} mit falschem Kunden` : ""}`;
        },
      },
    ],
    goals: [
      {
        id: "alle",
        text: "Erzeuge eine Liste aller Bestellungen mit Kundennamen, jede Bestellung genau einmal.",
        check: (v) => v.verbund === 1 && v.filter === 0,
      },
      {
        id: "augsburg",
        text: "Zeige nur die Bestellungen von Kunden aus Augsburg.",
        check: (v) => v.verbund > 0 && v.filter === 1,
      },
      {
        id: "nie",
        text: "Finde den Kunden, der noch nie bestellt hat.",
        check: (v) => v.verbund === 2 && v.filter === 2,
      },
    ],
    witnesses: {
      alle: { verbund: 1, filter: 0 },
      augsburg: { verbund: 1, filter: 1 },
      nie: { verbund: 2, filter: 2 },
    },
    view: {
      render(v) {
        const rows = joinRows(v.verbund, v.filter);
        const sql = joinSql(v.verbund, v.filter);
        let svg = open(`${sql.join(" ")}. ${rows.length} Ergebniszeilen.`);
        svg += codePanel(16, 10, 488, sql);
        const top = 26 + sql.length * 16;
        const shown = rows.slice(0, 7);
        svg += table(16, top, `Ergebnis: ${rows.length} Zeilen`, ["Kunde.KNr", "Name", "Bestellung.KNr", "BNr"],
          shown.map((r) => [r.kunde.knr, r.kunde.name, r.bestellung?.knr ?? "NULL", r.bestellung ? String(r.bestellung.bnr) : "NULL"]),
          {
            widths: [90, 110, 120, 80],
            bad: shown.flatMap((r, i) => (r.bestellung && r.bestellung.knr !== r.kunde.knr ? [[i, 2] as [number, number]] : [])),
            mark: shown.flatMap((r, i) => (r.bestellung ? [] : [[i, 2] as [number, number], [i, 3] as [number, number]])),
          });
        if (rows.length > shown.length) svg += text(16, 330, `… und ${rows.length - shown.length} weitere Zeilen`, "lab-text-small lab-text-muted");
        return svg + "</svg>";
      },
    },
  };
}

// ─── Gruppieren mit GROUP BY und HAVING ──────────────────────────────────

export function groupLab(): LabDefinition {
  return {
    kind: "fi13-sql-gruppen",
    title: "Werkstatt: Funktionen, Gruppen und HAVING",
    intro: "Die Abfrage verbindet Position mit Artikel. Wähle die Funktion, die Gruppierung und eine Mindestgrenze für HAVING (0 = ohne HAVING).",
    params: [
      { type: "choice", key: "funktion", label: "Funktion", value: 0, options: FUNKTIONEN.map((label, value) => ({ value, label })) },
      { type: "choice", key: "gruppe", label: "Gruppierung", value: 0, options: GRUPPEN.map((label, value) => ({ value, label })) },
      { type: "range", key: "mindest", label: "HAVING Wert ≥", unit: "", min: 0, max: 200, step: 1, value: 0 },
    ],
    readouts: [
      {
        key: "result",
        label: "Ergebnis",
        emphasis: true,
        compute: (v) => {
          const rows = groupRows(v.funktion, v.gruppe, v.mindest);
          const fmtValue = (x: number) => (v.funktion === 2 ? `${euro(x)} €` : String(x));
          return rows.length ? rows.map((r) => `${r.key}: ${fmtValue(r.value)}`).join(" · ") : "keine Gruppe erfüllt die Bedingung";
        },
      },
    ],
    goals: [
      {
        id: "umsatz",
        text: "Ermittle den Umsatz je Kategorie.",
        check: (v) => v.funktion === 2 && v.gruppe === 1 && v.mindest === 0,
      },
      {
        id: "positionen",
        text: "Zähle die Positionen je Bestellung.",
        check: (v) => v.funktion === 0 && v.gruppe === 2 && v.mindest === 0,
      },
      {
        id: "grosse",
        text: "Zeige nur die Bestellungen, in denen insgesamt mindestens 3 Stück bestellt wurden.",
        check: (v) => v.funktion === 1 && v.gruppe === 2 && v.mindest === 3,
      },
    ],
    witnesses: {
      umsatz: { funktion: 2, gruppe: 1, mindest: 0 },
      positionen: { funktion: 0, gruppe: 2, mindest: 0 },
      grosse: { funktion: 1, gruppe: 2, mindest: 3 },
    },
    view: {
      render(v) {
        const rows = groupRows(v.funktion, v.gruppe, v.mindest);
        const sql = groupSql(v.funktion, v.gruppe, v.mindest);
        let svg = open(`${sql.join(" ")}. ${rows.length} Ergebniszeilen.`);
        svg += codePanel(16, 10, 488, sql);
        const top = 26 + sql.length * 16;
        const max = Math.max(1, ...rows.map((r) => r.value));
        rows.forEach((r, i) => {
          const y = top + 6 + i * 26;
          const w = (r.value / max) * 300;
          svg += text(16, y + 16, r.key, "lab-text-small lab-text-strong");
          svg += rect(110, y + 2, w, 20, "lab-bar-a", 'rx="3"');
          svg += text(116 + w, y + 17, v.funktion === 2 ? `${euro(r.value)} €` : String(r.value), "lab-text-small");
        });
        if (!rows.length) svg += text(16, top + 24, "Keine Gruppe erfüllt die HAVING-Bedingung.", "lab-text-small");
        return svg + "</svg>";
      },
    },
  };
}
