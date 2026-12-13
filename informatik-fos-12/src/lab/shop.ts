/*
 * The small shop database the SQL workshops and tasks query. The functions
 * evaluate exactly the queries the workshops can build, so every readout
 * and every task answer comes from the same data the learner sees.
 */

export interface Kunde { knr: string; name: string; ort: string }
export interface Artikel { anr: string; bezeichnung: string; kategorie: string; preis: number }
export interface Bestellung { bnr: number; knr: string; datum: string }
export interface Position { bnr: number; anr: string; menge: number }

export const KUNDEN: Kunde[] = [
  { knr: "K1", name: "Huber", ort: "Augsburg" },
  { knr: "K2", name: "Kaya", ort: "Ingolstadt" },
  { knr: "K3", name: "Weiß", ort: "Regensburg" },
  { knr: "K4", name: "Lenz", ort: "Ulm" },
  { knr: "K5", name: "Brandl", ort: "Augsburg" },
];

export const ARTIKEL: Artikel[] = [
  { anr: "A1", bezeichnung: "Maus", kategorie: "Eingabe", preis: 19.9 },
  { anr: "A2", bezeichnung: "Tastatur", kategorie: "Eingabe", preis: 39 },
  { anr: "A3", bezeichnung: "Headset", kategorie: "Audio", preis: 49.9 },
  { anr: "A4", bezeichnung: "Monitor", kategorie: "Anzeige", preis: 189 },
  { anr: "A5", bezeichnung: "Webcam", kategorie: "Video", preis: 59 },
  { anr: "A6", bezeichnung: "Lautsprecher", kategorie: "Audio", preis: 29.9 },
];

export const BESTELLUNGEN: Bestellung[] = [
  { bnr: 101, knr: "K1", datum: "2026-02-03" },
  { bnr: 102, knr: "K2", datum: "2026-02-05" },
  { bnr: 103, knr: "K1", datum: "2026-02-09" },
  { bnr: 104, knr: "K3", datum: "2026-02-12" },
  { bnr: 105, knr: "K5", datum: "2026-02-20" },
];

export const POSITIONEN: Position[] = [
  { bnr: 101, anr: "A1", menge: 1 },
  { bnr: 101, anr: "A2", menge: 1 },
  { bnr: 102, anr: "A3", menge: 2 },
  { bnr: 103, anr: "A4", menge: 1 },
  { bnr: 104, anr: "A1", menge: 3 },
  { bnr: 104, anr: "A6", menge: 2 },
  { bnr: 105, anr: "A5", menge: 1 },
];

/** A price in euros as the German shop writes it: "19,90". */
export function euro(value: number): string {
  return value.toFixed(2).replace(".", ",");
}

// ─── Einfache Abfragen auf Artikel ───────────────────────────────────────

export const SPALTEN = ["*", "Bezeichnung, Preis", "Bezeichnung"] as const;
export const BEDINGUNGEN = ["(keine)", "Preis < Grenze", "Kategorie = 'Audio'", "Bezeichnung LIKE 'M%'"] as const;
export const ORDNUNGEN = ["(keine)", "ORDER BY Preis", "ORDER BY Preis DESC"] as const;

export interface SelectQuery { spalten: number; bedingung: number; grenze: number; ordnung: number }

/** The artikel rows a SELECT on Artikel returns, in output order. */
export function selectArtikel(q: SelectQuery): Artikel[] {
  const rows = ARTIKEL.filter((a) => {
    if (q.bedingung === 1) return a.preis < q.grenze;
    if (q.bedingung === 2) return a.kategorie === "Audio";
    if (q.bedingung === 3) return a.bezeichnung.startsWith("M");
    return true;
  });
  if (q.ordnung === 1) return [...rows].sort((a, b) => a.preis - b.preis);
  if (q.ordnung === 2) return [...rows].sort((a, b) => b.preis - a.preis);
  return rows;
}

export function selectColumns(spalten: number): Array<keyof Artikel> {
  if (spalten === 1) return ["bezeichnung", "preis"];
  if (spalten === 2) return ["bezeichnung"];
  return ["anr", "bezeichnung", "kategorie", "preis"];
}

export function selectSql(q: SelectQuery): string[] {
  const where = q.bedingung === 1 ? `WHERE Preis < ${q.grenze}` : q.bedingung === 0 ? "" : `WHERE ${BEDINGUNGEN[q.bedingung]}`;
  return [`SELECT ${SPALTEN[q.spalten]}`, "FROM Artikel", where, q.ordnung ? ORDNUNGEN[q.ordnung] : ""].filter(Boolean);
}

// ─── Verbund Kunde und Bestellung ────────────────────────────────────────

export const VERBUNDE = ["FROM Kunde, Bestellung", "Kunde INNER JOIN Bestellung", "Kunde LEFT JOIN Bestellung"] as const;
export const VERBUND_FILTER = ["(keine)", "WHERE Kunde.Ort = 'Augsburg'", "WHERE Bestellung.BNr IS NULL"] as const;

export interface JoinRow { kunde: Kunde; bestellung: Bestellung | null }

/** The rows of the chosen join; `null` stands for the empty order columns of a LEFT JOIN. */
export function joinRows(verbund: number, filter: number): JoinRow[] {
  let rows: JoinRow[];
  if (verbund === 0) {
    rows = KUNDEN.flatMap((kunde) => BESTELLUNGEN.map((bestellung) => ({ kunde, bestellung })));
  } else {
    rows = KUNDEN.flatMap<JoinRow>((kunde) => {
      const own = BESTELLUNGEN.filter((b) => b.knr === kunde.knr).map((bestellung) => ({ kunde, bestellung }));
      return own.length || verbund === 1 ? own : [{ kunde, bestellung: null }];
    });
  }
  if (filter === 1) return rows.filter((row) => row.kunde.ort === "Augsburg");
  if (filter === 2) return rows.filter((row) => row.bestellung === null);
  return rows;
}

export function joinSql(verbund: number, filter: number): string[] {
  const lines = ["SELECT Kunde.Name, Bestellung.BNr"];
  lines.push(verbund === 0 ? "FROM Kunde, Bestellung" : `FROM ${VERBUNDE[verbund]}`);
  if (verbund > 0) lines.push("  ON Kunde.KNr = Bestellung.KNr");
  if (filter > 0) lines.push(VERBUND_FILTER[filter]);
  return lines;
}

// ─── Gruppieren und Aggregieren ──────────────────────────────────────────

export const FUNKTIONEN = ["COUNT(*)", "SUM(Menge)", "SUM(Menge * Preis)"] as const;
export const GRUPPEN = ["(keine)", "GROUP BY Kategorie", "GROUP BY BNr"] as const;

export interface GroupRow { key: string; value: number }

/** One aggregate per group over Position joined with Artikel; HAVING value ≥ `mindest` when `mindest` > 0. */
export function groupRows(funktion: number, gruppe: number, mindest: number): GroupRow[] {
  const joined = POSITIONEN.map((p) => ({ ...p, artikel: ARTIKEL.find((a) => a.anr === p.anr)! }));
  const keyOf = (row: (typeof joined)[number]) =>
    gruppe === 1 ? row.artikel.kategorie : gruppe === 2 ? String(row.bnr) : "alle";
  const groups = new Map<string, typeof joined>();
  for (const row of joined) groups.set(keyOf(row), [...(groups.get(keyOf(row)) ?? []), row]);
  const value = (rows: typeof joined) =>
    funktion === 0
      ? rows.length
      : funktion === 1
        ? rows.reduce((sum, r) => sum + r.menge, 0)
        : Math.round(rows.reduce((sum, r) => sum + r.menge * r.artikel.preis, 0) * 100) / 100;
  return [...groups.entries()]
    .map(([key, rows]) => ({ key, value: value(rows) }))
    .filter((row) => mindest <= 0 || row.value >= mindest);
}

export function groupSql(funktion: number, gruppe: number, mindest: number): string[] {
  const key = gruppe === 1 ? "Kategorie, " : gruppe === 2 ? "BNr, " : "";
  const lines = [`SELECT ${key}${FUNKTIONEN[funktion]} AS Wert`, "FROM Position INNER JOIN Artikel", "  ON Position.ANr = Artikel.ANr"];
  if (gruppe) lines.push(GRUPPEN[gruppe]);
  if (mindest > 0) lines.push(`HAVING ${FUNKTIONEN[funktion]} >= ${mindest}`);
  return lines;
}
