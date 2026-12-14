import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { filterOrders, groupOrderRevenue, redundancyStats, SAMPLE_ORDERS } from "./computing";
import { arrow, cardBox, hBar, line, open, rect, text, wrapText } from "./svg";

// ─── Lab 1 · Listen, Redundanz und Anomalien ────────────────────────────────

export const labListenAnomalien: LabDefinition = {
  kind: "db-listen-anomalien",
  title: "Redundanz- und Anomalie-Simulator",
  intro: "Vergleiche eine flache Bestellliste mit getrennten Tabellen und teste, was beim Ändern, Einfügen oder Löschen passiert.",
  params: [
    {
      type: "choice",
      key: "aktion",
      label: "Datenbank-Operation",
      value: 0,
      options: [
        { value: 0, label: "Übersicht: Flache Liste" },
        { value: 1, label: "Ändern: Umzug von Berger GmbH" },
        { value: 2, label: "Einfügen: Neuer Kunde ohne Bestellung" },
        { value: 3, label: "Löschen: Einzige Bestellung von Linde AG" },
      ],
    },
    { type: "range", key: "bestellungen", label: "Bestellungen je Kunde", unit: "", min: 2, max: 10, step: 1, value: 4 },
    {
      type: "choice",
      key: "schema",
      label: "Speicherform",
      value: 0,
      options: [
        { value: 0, label: "Flache Tabelle (1 Liste)" },
        { value: 1, label: "Relational (Kunde + Bestellung)" },
      ],
    },
  ],
  readouts: [
    {
      key: "status",
      label: "Befund",
      emphasis: true,
      compute: (v) => {
        if (v.schema === 1) return "Keine Anomalie: Kundenstammdaten stehen einmalig in Kunde.";
        if (v.aktion === 1) return "Änderungsanomalie: Bleibt eine Zeile alt, entsteht Inkonsistenz.";
        if (v.aktion === 2) return "Einfügeanomalie: Ohne Bestellnummer lässt sich der Kunde nicht anlegen.";
        if (v.aktion === 3) return "Löschanomalie: Mit der Bestellung verschwindet auch die Kundenadresse.";
        return `Redundanz: ${redundancyStats(v.bestellungen, 3).savedPercent} % der Adressfelder sind doppelt.`;
      },
    },
    {
      key: "sparen",
      label: "Adresszellen (flach → relational)",
      compute: (v) => {
        const s = redundancyStats(v.bestellungen, 3);
        return `${s.flatAddressCells} → ${s.normalizedAddressCells} Zellen`;
      },
    },
  ],
  goals: [
    {
      id: "aenderungsanomalie",
      text: "Löse eine Änderungsanomalie in der flachen Liste aus",
      check: (v) => v.schema === 0 && v.aktion === 1,
    },
    {
      id: "loeschanomalie",
      text: "Beobachte die Löschanomalie bei der einzigen Bestellung von Linde AG",
      check: (v) => v.schema === 0 && v.aktion === 3,
    },
    {
      id: "redundanz-senken",
      text: "Wechsle auf das relationale Modell mit mindestens 8 Bestellungen je Kunde",
      check: (v) => v.schema === 1 && v.bestellungen >= 8,
    },
  ],
  witnesses: {
    aenderungsanomalie: { aktion: 1, bestellungen: 4, schema: 0 },
    loeschanomalie: { aktion: 3, bestellungen: 4, schema: 0 },
    "redundanz-senken": { aktion: 0, bestellungen: 8, schema: 1 },
  },
  view: {
    render(v) {
      const stats = redundancyStats(v.bestellungen, 3);
      const maxCells = 60;
      let out = open("Vergleich flache Liste und relationale Tabellen bei Redundanz und Anomalien");

      if (v.schema === 0) {
        out += rect(16, 14, 488, 174, "lab-fill-a", 'rx="10"');
        out += text(28, 36, "Flache Tabelle: BestellListe (3 Kunden)", "lab-text-small lab-text-strong");
        const cols = [28, 84, 198, 294, 412];
        const headers = ["BestNr", "Kunde", "Ort", "Artikel", "Status"];
        headers.forEach((h, i) => {
          out += text(cols[i], 58, h, "lab-text-small lab-text-strong");
        });
        out += line(24, 65, 496, 65, "lab-axis");
        const rows = [
          ["101", "Berger GmbH", v.aktion === 1 ? "Passau (neu)" : "München", "Switch 24P", v.aktion === 1 ? "geändert" : "ok"],
          ["103", "Berger GmbH", "München", "Patchkabel", v.aktion === 1 ? "ALT!" : "doppelt"],
          ["104", "Linde AG", "Nürnberg", "Monitor", v.aktion === 3 ? "GELÖSCHT" : "einmalig"],
          [v.aktion === 2 ? "NULL!" : "105", v.aktion === 2 ? "Neukunde KG" : "Kramer OHG", v.aktion === 2 ? "Regensburg" : "Augsburg", v.aktion === 2 ? "–" : "Switch 24P", v.aktion === 2 ? "BLOCKIERT" : "ok"],
        ];
        rows.forEach((row, rIdx) => {
          const y = 84 + rIdx * 24;
          const warn = (v.aktion === 1 && rIdx === 1) || (v.aktion === 2 && rIdx === 3) || (v.aktion === 3 && rIdx === 2);
          if (warn) out += rect(22, y - 15, 476, 21, "lab-fill-c", 'rx="4"');
          row.forEach((cell, cIdx) => {
            out += text(cols[cIdx], y, cell, warn && cIdx >= 2 ? "lab-text-small lab-text-strong" : "lab-text-small");
          });
        });
      } else {
        out += cardBox(16, 14, 224, 168, "Tabelle: Kunde (PK: KNr)", [
          "K01 | Berger GmbH | " + (v.aktion === 1 ? "Passau" : "München"),
          "K02 | Kramer OHG | Augsburg",
          "K03 | Linde AG | Nürnberg",
          v.aktion === 2 ? "K04 | Neukunde KG | Regensburg" : "→ Jeder Ort steht genau 1-mal",
        ], "lab-fill-ok");
        out += arrow(240, 96, 276, 96, "lab-axis");
        out += text(258, 86, "1 : n", "lab-text-small lab-text-strong", "middle");
        out += cardBox(278, 14, 226, 168, "Tabelle: Bestellung (FK: KNr)", [
          "101 | K01 | Switch 24P",
          "103 | K01 | Patchkabel",
          v.aktion === 3 ? "(104 gelöscht – K03 bleibt!)" : "104 | K03 | Monitor",
          "105 | K02 | Switch 24P",
        ], "lab-fill-a");
      }

      // Proportional redundancy bars at bottom
      out += rect(16, 202, 488, 124, "lab-fill-a", 'rx="10"');
      out += text(28, 224, `Maßstäblicher Vergleich der Adresszellen (${v.bestellungen} Bestellungen je Kunde):`, "lab-text-small lab-text-strong");
      out += hBar(28, 250, 464, 18, stats.flatAddressCells / maxCells, "Flache Liste", `${stats.flatAddressCells} Zellen`, "lab-fill-c");
      out += hBar(28, 294, 464, 18, stats.normalizedAddressCells / maxCells, "Relational getrennt", `${stats.normalizedAddressCells} Zellen (−${stats.savedPercent} %)`, "lab-fill-ok");
      return out + "</svg>";
    },
  },
};

// ─── Lab 2 · Drei-Ebenen-Architektur und ER-Modell ──────────────────────────

export const labArchitekturEr: LabDefinition = {
  kind: "db-architektur-er",
  title: "ER-Kardinalität und Abbildungsregeln-Labor",
  intro: "Stelle eine Beziehung zwischen zwei Entitätstypen ein und verfolge live, wie das semantische ER-Modell in das relationale Tabellenschema abgebildet wird.",
  params: [
    {
      type: "choice",
      key: "kardinalitaet",
      label: "Beziehungstyp (Kardinalität)",
      value: 0,
      options: [
        { value: 0, label: "1 : 1  (Schüler ↔ Ausweis)" },
        { value: 1, label: "1 : n  (Kunde ↔ Bestellung)" },
        { value: 2, label: "n : m  (Bestellung ↔ Artikel)" },
      ],
    },
    {
      type: "choice",
      key: "ebene",
      label: "Fokus in der 3-Ebenen-Architektur",
      value: 0,
      options: [
        { value: 0, label: "Externe Ebene (Benutzersichten)" },
        { value: 1, label: "Konzeptionelle Ebene (logisches Schema)" },
        { value: 2, label: "Interne Ebene (physische Speicherung)" },
      ],
    },
  ],
  readouts: [
    {
      key: "tabellen",
      label: "Anzahl relationaler Tabellen",
      emphasis: true,
      compute: (v) =>
        v.kardinalitaet === 2
          ? "3 Tabellen (inkl. Beziehungstabelle)"
          : v.kardinalitaet === 0
            ? "2 Tabellen (Fremdschlüssel mit UNIQUE) oder 1 Tabelle"
            : "2 Tabellen (Fremdschlüssel auf der n-Seite)",
    },
    {
      key: "regel",
      label: "Abbildungsregel",
      compute: (v) => {
        if (v.kardinalitaet === 0) return "Fremdschlüssel in eine der beiden Tabellen (oder Zusammenlegung).";
        if (v.kardinalitaet === 1) return "Primärschlüssel der 1-Seite wandert als Fremdschlüssel auf die n-Seite.";
        return "Eigene Beziehungstabelle mit beiden Primärschlüsseln als zusammengesetztem PK.";
      },
    },
  ],
  goals: [
    {
      id: "eins-zu-n",
      text: "Wähle eine 1 : n-Beziehung und prüfe die Fremdschlüssel-Platzierung",
      check: (v) => v.kardinalitaet === 1,
    },
    {
      id: "n-zu-m",
      text: "Bilde eine n : m-Beziehung mit eigener Beziehungstabelle ab",
      check: (v) => v.kardinalitaet === 2,
    },
    {
      id: "konzeptionell",
      text: "Fokussiere die konzeptionelle Ebene der Datenbankarchitektur",
      check: (v) => v.ebene === 1,
    },
  ],
  witnesses: {
    "eins-zu-n": { kardinalitaet: 1, ebene: 0 },
    "n-zu-m": { kardinalitaet: 2, ebene: 0 },
    konzeptionell: { kardinalitaet: 0, ebene: 1 },
  },
  view: {
    render(v) {
      let out = open("ER-Diagramm und Abbildung in relationale Tabellen plus Drei-Ebenen-Architektur");
      const pairs = [
        { left: "Schüler", right: "Ausweis", rel: "besitzt", cL: "1", cR: "1" },
        { left: "Kunde", right: "Bestellung", rel: "erteilt", cL: "1", cR: "n" },
        { left: "Bestellung", right: "Artikel", rel: "enthält", cL: "n", cR: "m" },
      ];
      const p = pairs[v.kardinalitaet];

      // Top: Semantic ER diagram
      out += text(20, 24, "1. Semantisches Modell (ER-Diagramm)", "lab-text-small lab-text-strong");
      out += rect(20, 34, 134, 42, "lab-fill-a", 'rx="6"');
      out += text(87, 60, p.left, "lab-text-small lab-text-strong", "middle");
      out += line(154, 55, 212, 55, "lab-axis");
      out += text(174, 48, p.cL, "lab-text-small lab-text-strong", "middle");
      // Diamond
      out += `<polygon points="260,30 308,55 260,80 212,55" class="lab-fill-c" />`;
      out += text(260, 59, p.rel, "lab-text-small lab-text-strong", "middle");
      out += line(308, 55, 366, 55, "lab-axis");
      out += text(344, 48, p.cR, "lab-text-small lab-text-strong", "middle");
      out += rect(366, 34, 134, 42, "lab-fill-a", 'rx="6"');
      out += text(433, 60, p.right, "lab-text-small lab-text-strong", "middle");

      // Arrow down
      out += arrow(260, 84, 260, 108, "lab-axis");

      // Middle: Relational mapping
      out += text(20, 118, "2. Relationales Modell (Tabellenschema)", "lab-text-small lab-text-strong");
      if (v.kardinalitaet === 0) {
        out += cardBox(20, 128, 224, 66, "Schueler", ["PK: SchuelerNr, Name", "Vorname, Klasse"], "lab-fill-ok");
        out += cardBox(276, 128, 224, 66, "Ausweis", ["PK: AusweisNr, GueltigBis", "FK: SchuelerNr (UNIQUE)"], "lab-fill-ok");
        out += arrow(276, 160, 244, 160, "lab-axis");
      } else if (v.kardinalitaet === 1) {
        out += cardBox(20, 128, 218, 66, "Kunde (1-Seite)", ["PK: KNr, Firmenname", "Ort"], "lab-fill-ok");
        out += cardBox(270, 128, 230, 66, "Bestellung (n-Seite)", ["PK: BestNr, Datum", "FK: KNr → Kunde.KNr"], "lab-fill-ok");
        out += arrow(270, 160, 238, 160, "lab-axis");
      } else {
        out += cardBox(16, 128, 140, 66, "Bestellung", ["PK: BestNr", "Datum"], "lab-fill-a");
        out += cardBox(172, 128, 176, 66, "Bestellposition", ["PK/FK: BestNr, ArtNr", "Menge"], "lab-fill-ok");
        out += cardBox(364, 128, 140, 66, "Artikel", ["PK: ArtNr", "Bezeichnung"], "lab-fill-a");
        out += arrow(172, 160, 156, 160, "lab-axis");
        out += arrow(348, 160, 364, 160, "lab-axis");
      }

      // Bottom: 3-level architecture bar
      out += text(20, 220, "3. Drei-Ebenen-Datenbankarchitektur (ANSI-SPARC)", "lab-text-small lab-text-strong");
      const levels = [
        { title: "Externe Ebene", desc: "Sichten für Vertrieb, Buchhaltung, Lager" },
        { title: "Konzeptionelle Ebene", desc: "Logisches Gesamtschema (Tabellen, Schlüssel)" },
        { title: "Interne Ebene", desc: "Dateien, Indizes, Speicherblöcke auf Datenträger" },
      ];
      levels.forEach((lv, i) => {
        const y = 230 + i * 34;
        const active = v.ebene === i;
        out += rect(20, y, 480, 28, active ? "lab-fill-ok" : "lab-fill-a", 'rx="6"');
        out += text(32, y + 18, `${lv.title}:`, active ? "lab-text-small lab-text-strong" : "lab-text-small");
        out += text(186, y + 18, lv.desc, "lab-text-small");
      });
      return out + "</svg>";
    },
  },
};

// ─── Lab 3 · Normalformen 1–3 und Integrität ────────────────────────────────

export const labNormalformen: LabDefinition = {
  kind: "db-normalformen",
  title: "Normalisierungs- und Integritäts-Prüfer",
  intro: "Durchlaufe die Normalisierungsschritte von der unnormalisierten Tabelle bis zur 3. Normalform und prüfe die zugehörige Integritätsbedingung.",
  params: [
    {
      type: "choice",
      key: "stufe",
      label: "Normalisierungsstufe",
      value: 0,
      options: [
        { value: 0, label: "0NF: Unnormalisiert (Mehrfachwerte)" },
        { value: 1, label: "1NF: Atomare Werte" },
        { value: 2, label: "2NF: Keine Teilabhängigkeit vom PK" },
        { value: 3, label: "3NF: Keine transitive Abhängigkeit" },
      ],
    },
    {
      type: "choice",
      key: "integritaet",
      label: "Integritätsprüfung",
      value: 0,
      options: [
        { value: 0, label: "Domänenintegrität (Datentyp / Wertebereich)" },
        { value: 1, label: "Entitätsintegrität (PK eindeutig & NOT NULL)" },
        { value: 2, label: "Referenzielle Integrität (FK existiert als PK)" },
      ],
    },
  ],
  readouts: [
    {
      key: "problem",
      label: "Verbleibende Schwachstelle",
      emphasis: true,
      compute: (v) => {
        if (v.stufe === 0) return "Nicht-atomare Zelle: „Switch, Kabel“ in einem Feld.";
        if (v.stufe === 1) return "Teilabhängigkeit: Artikelname hängt nur von ArtNr ab, nicht von (BestNr, ArtNr).";
        if (v.stufe === 2) return "Transitive Abhängigkeit: Ort hängt von PLZ ab, PLZ von KNr.";
        return "3NF erfüllt: Alle Nicht-Schlüsselattribute hängen direkt und vollständig vom PK ab.";
      },
    },
    {
      key: "schutz",
      label: "Aktive Schutzregel",
      compute: (v) => {
        if (v.integritaet === 0) return "Menge > 0 und gültiges Datum werden erzwungen.";
        if (v.integritaet === 1) return "Jeder Primärschlüssel ist eindeutig und darf nie NULL sein.";
        return "Keine Bestellung darf auf eine nicht existierende Kundennummer zeigen.";
      },
    },
  ],
  goals: [
    {
      id: "erreiche-2nf",
      text: "Beseitige die Teilabhängigkeit durch Zerlegung in die 2. Normalform",
      check: (v) => v.stufe === 2,
    },
    {
      id: "erreiche-3nf",
      text: "Beseitige die transitive Abhängigkeit (PLZ → Ort) in der 3. Normalform",
      check: (v) => v.stufe === 3,
    },
    {
      id: "ref-integritaet",
      text: "Prüfe die referenzielle Integrität für Fremdschlüssel",
      check: (v) => v.integritaet === 2,
    },
  ],
  witnesses: {
    "erreiche-2nf": { stufe: 2, integritaet: 0 },
    "erreiche-3nf": { stufe: 3, integritaet: 0 },
    "ref-integritaet": { stufe: 0, integritaet: 2 },
  },
  view: {
    render(v) {
      let out = open("Normalisierung von 0NF bis 3NF und Integritätsbedingungen");
      const titles = [
        "0NF: BestNr | ArtikelListe | Menge | KNr | PLZ | Ort",
        "1NF: PK(BestNr, ArtNr) | ArtName | Menge | KNr | PLZ | Ort",
        "2NF: Pos(BestNr, ArtNr, Menge) + Art(ArtNr, ArtName) + Kunde(KNr, PLZ, Ort)",
        "3NF: + Ort(PLZ, OrtName) ausgegliedert – keine transitive Abhängigkeit",
      ];
      // Progress strip
      ["0NF", "1NF", "2NF", "3NF"].forEach((lbl, idx) => {
        const x = 20 + idx * 124;
        const cls = idx === v.stufe ? "lab-fill-ok" : idx < v.stufe ? "lab-fill-a" : "lab-ghost-cell";
        out += rect(x, 14, 108, 30, cls, 'rx="6"');
        out += text(x + 54, 34, lbl, idx === v.stufe ? "lab-text-small lab-text-strong" : "lab-text-small", "middle");
        if (idx < 3) out += arrow(x + 108, 29, x + 124, 29, "lab-axis", 1.8);
      });

      out += cardBox(20, 58, 480, 128, titles[v.stufe],
        v.stufe === 0
          ? ["Zeile 1: 101 | 'Switch, Kabel' | '2, 12' | K01 | 80331 | München", "Verstoß: Mehrere Werte in einer Zelle (nicht atomar).", "Lösung: Eine Position pro Zeile, zusammengesetzter PK (BestNr, ArtNr)."]
          : v.stufe === 1
            ? ["Position: (101, A1) | Switch | 2 | K01 | 80331 | München", "Verstoß: ArtName hängt nur von ArtNr (Teil des PK) ab.", "Lösung: Tabelle Artikel(ArtNr, ArtName) auslagern."]
            : v.stufe === 2
              ? ["Kunde(KNr, Name, PLZ, Ort): K01 → 80331 → München", "Verstoß: Ort hängt transitiv über PLZ von KNr ab.", "Lösung: Tabelle Ort(PLZ, OrtName) auslagern."]
              : ["Position(BestNr, ArtNr, Menge) · Artikel(ArtNr, ArtName)", "Kunde(KNr, Name, FK: PLZ) · Ort(PLZ, OrtName)", "Ergebnis: Atomar, voll funktional abhängig, nicht transitiv."],
        v.stufe === 3 ? "lab-fill-ok" : "lab-fill-a",
      );

      // Integrity card at bottom
      const intDetails = [
        { title: "Domänenintegrität (Wertebereich)", line1: "CHECK (Menge > 0 AND Preis >= 0)", line2: "Weist z. B. Menge = −3 oder Text im Datumsfeld ab." },
        { title: "Entitätsintegrität (Primärschlüssel)", line1: "PRIMARY KEY (KNr) → eindeutig und NOT NULL", line2: "Verhindert doppelte Kundennummern und leere Schlüssel." },
        { title: "Referenzielle Integrität (Fremdschlüssel)", line1: "FOREIGN KEY (KNr) REFERENCES Kunde(KNr)", line2: "Verhindert Bestellungen für nicht existierende Kunden (z. B. K99)." },
      ];
      const info = intDetails[v.integritaet];
      out += cardBox(20, 202, 480, 118, `Integritätsbedingung: ${info.title}`, [
        info.line1,
        ...wrapText(info.line2, 56),
      ], "lab-fill-c");
      return out + "</svg>";
    },
  },
};

// ─── Lab 4 · Tabellen anlegen und einfache SQL-Abfragen ─────────────────────

export const labSqlSelect: LabDefinition = {
  kind: "db-sql-select",
  title: "Interaktives SQL-Abfrage-Labor (SELECT & WHERE)",
  intro: "Filtere die Tabelle Bestellungen über Ort, Mindestumsatz und Sortierung und beobachte die entstehende SQL-Abfrage sowie die Ergebnismenge live.",
  params: [
    {
      type: "choice",
      key: "ort",
      label: "Filter: Ort (Parameter)",
      value: 0,
      options: [
        { value: 0, label: "Alle Orte" },
        { value: 1, label: "München" },
        { value: 2, label: "Augsburg" },
        { value: 3, label: "Nürnberg" },
      ],
    },
    { type: "range", key: "minUmsatz", label: "Mindestumsatz (Menge · Preis)", unit: "€", min: 0, max: 500, step: 50, value: 0 },
    {
      type: "choice",
      key: "sort",
      label: "Sortierung (ORDER BY)",
      value: 0,
      options: [
        { value: 0, label: "BestNr aufsteigend (ASC)" },
        { value: 1, label: "Umsatz absteigend (DESC)" },
      ],
    },
  ],
  readouts: [
    {
      key: "treffer",
      label: "Gefundene Datensätze",
      emphasis: true,
      compute: (v) => {
        const orte = [undefined, "München", "Augsburg", "Nürnberg"];
        const rows = filterOrders(SAMPLE_ORDERS, { ort: orte[v.ort], minUmsatz: v.minUmsatz });
        return `${rows.length} von ${SAMPLE_ORDERS.length} Zeilen`;
      },
    },
    {
      key: "summe",
      label: "Gesamtumsatz der Auswahl",
      unit: "€",
      compute: (v) => {
        const orte = [undefined, "München", "Augsburg", "Nürnberg"];
        const rows = filterOrders(SAMPLE_ORDERS, { ort: orte[v.ort], minUmsatz: v.minUmsatz });
        return rows.reduce((acc, r) => acc + r.menge * r.preis, 0);
      },
    },
  ],
  goals: [
    {
      id: "ort-muenchen",
      text: "Filtere alle Bestellungen aus München",
      check: (v) => v.ort === 1,
    },
    {
      id: "umsatz-filter",
      text: "Schränke die Auswahl auf mindestens 350 € Umsatz pro Position ein",
      check: (v) => v.minUmsatz >= 350,
    },
    {
      id: "sort-desc",
      text: "Sortiere die Ergebnistabelle nach Umsatz absteigend (DESC)",
      check: (v) => v.sort === 1,
    },
  ],
  witnesses: {
    "ort-muenchen": { ort: 1, minUmsatz: 0, sort: 0 },
    "umsatz-filter": { ort: 0, minUmsatz: 350, sort: 0 },
    "sort-desc": { ort: 0, minUmsatz: 0, sort: 1 },
  },
  view: {
    render(v) {
      const orte = [undefined, "München", "Augsburg", "Nürnberg"];
      const filtered = filterOrders(SAMPLE_ORDERS, { ort: orte[v.ort], minUmsatz: v.minUmsatz });
      const rows = [...filtered].sort((a, b) =>
        v.sort === 1 ? b.menge * b.preis - a.menge * a.preis : a.id - b.id,
      );
      const clauses: string[] = [];
      if (orte[v.ort]) clauses.push(`Ort = '${orte[v.ort]}'`);
      if (v.minUmsatz > 0) clauses.push(`Menge * Preis >= ${v.minUmsatz}`);
      const wherePart = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "-- ohne WHERE-Filter";
      const orderPart = v.sort === 1 ? "ORDER BY Umsatz DESC;" : "ORDER BY BestNr ASC;";

      let out = open("SQL-Abfrage und gefilterte Ergebnistabelle");
      out += cardBox(16, 12, 488, 76, "Generierte SQL-Abfrage", [
        "SELECT BestNr, Kunde, Ort, Menge * Preis AS Umsatz FROM Bestellung",
        wherePart,
        orderPart,
      ], "lab-fill-c", "lab-text-small lab-text-strong");

      out += rect(16, 100, 488, 226, "lab-fill-a", 'rx="10"');
      const cols = [26, 78, 186, 276, 390];
      ["BestNr", "Kunde", "Ort", "Artikel", "Umsatz"].forEach((h, i) => {
        out += text(cols[i], 122, h, "lab-text-small lab-text-strong");
      });
      out += line(24, 130, 496, 130, "lab-axis");
      if (rows.length === 0) {
        out += text(260, 210, "Keine Datensätze erfüllen beide Kriterien.", "lab-text-small", "middle");
      } else {
        rows.forEach((r, idx) => {
          const y = 152 + idx * 27;
          if (idx % 2 === 1) out += rect(22, y - 16, 476, 23, "lab-ghost-cell", 'rx="4"');
          out += text(cols[0], y, String(r.id), "lab-text-small lab-code");
          out += text(cols[1], y, r.kunde, "lab-text-small");
          out += text(cols[2], y, r.ort, "lab-text-small");
          out += text(cols[3], y, r.artikel, "lab-text-small");
          out += text(486, y, `${fmt(r.menge * r.preis, 0)} €`, "lab-text-small lab-text-strong", "end");
        });
      }
      return out + "</svg>";
    },
  },
};

// ─── Lab 5 · Komplexe Abfragen, Joins, Gruppierung und Aktionen ─────────────

export const labSqlJoinAgg: LabDefinition = {
  kind: "db-sql-join-agg",
  title: "Join-, Aggregations- und Aktionsabfrage-Labor",
  intro: "Gruppiere verbundene Tabellen mit GROUP BY, prüfe HAVING-Schwellenwerte oder simuliere eine Preisanpassung per UPDATE-Aktionsabfrage.",
  params: [
    {
      type: "choice",
      key: "gruppierung",
      label: "Gruppieren nach (GROUP BY)",
      value: 0,
      options: [
        { value: 0, label: "Ort (Kunde JOIN Bestellung)" },
        { value: 1, label: "Kategorie (Artikel JOIN Position)" },
        { value: 2, label: "Kunde" },
      ],
    },
    { type: "range", key: "havingMin", label: "HAVING SUM(Umsatz) ≥", unit: "€", min: 0, max: 900, step: 100, value: 0 },
    { type: "range", key: "rabatt", label: "Aktionsabfrage UPDATE (Kategorie Netzwerk)", unit: "%", min: -20, max: 20, step: 5, value: 0 },
  ],
  readouts: [
    {
      key: "gruppen",
      label: "Sichtbare Gruppen nach HAVING",
      emphasis: true,
      compute: (v) => {
        const fields = ["ort", "kategorie", "kunde"] as const;
        const factor = 1 + v.rabatt / 100;
        const scaled = SAMPLE_ORDERS.map((r) =>
          r.kategorie === "Netzwerk"
            ? { ...r, preis: Math.round(r.preis * factor * 100) / 100 }
            : r,
        );
        const groups = groupOrderRevenue(scaled, fields[v.gruppierung]).filter((g) => g.total >= v.havingMin);
        return `${groups.length} Gruppe(n)`;
      },
    },
    {
      key: "topGruppe",
      label: "Umsatzstärkste Gruppe",
      compute: (v) => {
        const fields = ["ort", "kategorie", "kunde"] as const;
        const factor = 1 + v.rabatt / 100;
        const scaled = SAMPLE_ORDERS.map((r) =>
          r.kategorie === "Netzwerk"
            ? { ...r, preis: Math.round(r.preis * factor * 100) / 100 }
            : r,
        );
        const groups = groupOrderRevenue(scaled, fields[v.gruppierung]).filter((g) => g.total >= v.havingMin);
        if (!groups[0]) return "keine";
        const dec = Number.isInteger(groups[0].total) ? 0 : 2;
        return `${groups[0].group} (${fmt(groups[0].total, dec)} €)`;
      },
    },
  ],
  goals: [
    {
      id: "group-kategorie",
      text: "Gruppiere den Umsatz nach Artikelkategorie",
      check: (v) => v.gruppierung === 1,
    },
    {
      id: "having-filter",
      text: "Filtere Gruppen mit HAVING auf mindestens 700 € Gruppenumsatz",
      check: (v) => v.havingMin >= 700,
    },
    {
      id: "update-aktion",
      text: "Simuliere eine UPDATE-Preiserhöhung um 10 % für Kategorie 'Netzwerk'",
      check: (v) => v.rabatt === 10,
    },
  ],
  witnesses: {
    "group-kategorie": { gruppierung: 1, havingMin: 0, rabatt: 0 },
    "having-filter": { gruppierung: 0, havingMin: 700, rabatt: 0 },
    "update-aktion": { gruppierung: 0, havingMin: 0, rabatt: 10 },
  },
  view: {
    render(v) {
      const fields = ["ort", "kategorie", "kunde"] as const;
      const labels = ["Ort", "Kategorie", "Kunde"];
      const key = fields[v.gruppierung];
      const factor = 1 + v.rabatt / 100;
      const scaled = SAMPLE_ORDERS.map((r) =>
        r.kategorie === "Netzwerk"
          ? { ...r, preis: Math.round(r.preis * factor * 100) / 100 }
          : r,
      );
      const groups = groupOrderRevenue(scaled, key);
      const maxVal = Math.max(1000, ...groups.map((g) => g.total));

      let out = open("SQL JOIN, GROUP BY, HAVING und maßstäbliches Umsatz-Balkendiagramm");
      const updateNote =
        v.rabatt === 0
          ? "Keine UPDATE-Änderung aktiv."
          : `UPDATE Artikel SET Preis = Preis * ${factor.toFixed(2)} WHERE Kategorie = 'Netzwerk';`;
      out += cardBox(16, 12, 488, 76, "SQL mit JOIN, GROUP BY & HAVING", [
        `SELECT ${labels[v.gruppierung]}, COUNT(*), SUM(Menge * Preis) FROM ... JOIN ...`,
        `GROUP BY ${labels[v.gruppierung]}${v.havingMin > 0 ? ` HAVING SUM(Menge * Preis) >= ${v.havingMin}` : ""};`,
        updateNote,
      ], "lab-fill-c");

      out += rect(16, 102, 488, 224, "lab-fill-a", 'rx="10"');
      out += text(28, 124, `Gruppensummen nach ${labels[v.gruppierung]} (HAVING-Schwelle: ${fmt(v.havingMin, 0)} €)`, "lab-text-small lab-text-strong");
      groups.slice(0, 4).forEach((g, idx) => {
        const y = 152 + idx * 42;
        const passes = g.total >= v.havingMin;
        const totDec = Number.isInteger(g.total) ? 0 : 2;
        const avgDec = Number.isInteger(g.avg) ? 0 : 2;
        out += hBar(
          28,
          y,
          464,
          18,
          g.total / maxVal,
          `${g.group} (${g.count} Pos., Ø ${fmt(g.avg, avgDec)} €)`,
          `${fmt(g.total, totDec)} € ${passes ? "✓" : "(ausgefiltert)"}`,
          passes ? "lab-fill-ok" : "lab-ghost-cell",
        );
      });
      return out + "</svg>";
    },
  },
};

// ─── Lab 6 · Ergonomische Formulare und Navigation ──────────────────────────

export const labFormulareNavigation: LabDefinition = {
  kind: "db-formulare-navigation",
  title: "Formular- und Navigations-Entwerfer",
  intro: "Stelle Hauptformular, Unterformular und Eingabehilfen zusammen und prüfe, wie Bedienkomfort und Datensicherheit steigen.",
  params: [
    {
      type: "choice",
      key: "unterformular",
      label: "Bestellpositionen darstellen als",
      value: 0,
      options: [
        { value: 0, label: "Separate Tabelle (Fensterwechsel nötig)" },
        { value: 1, label: "Eingebettetes Unterformular (1 : n verknüpft)" },
      ],
    },
    {
      type: "choice",
      key: "eingabe",
      label: "Fremdschlüssel-Eingabe (Artikel / Kunde)",
      value: 0,
      options: [
        { value: 0, label: "Freies Textfeld für ID-Nummer" },
        { value: 1, label: "Kombinationsfeld (Auswahlliste mit Klartext)" },
      ],
    },
    {
      type: "choice",
      key: "navigation",
      label: "Datenbank-Navigation",
      value: 0,
      options: [
        { value: 0, label: "Rohe Objektliste für Endnutzer" },
        { value: 1, label: "Startformular mit klaren Aktionsschaltflächen" },
      ],
    },
  ],
  readouts: [
    {
      key: "punkte",
      label: "Ergonomie-Bewertung",
      emphasis: true,
      compute: (v) => {
        const score = (v.unterformular ? 35 : 10) + (v.eingabe ? 35 : 10) + (v.navigation ? 30 : 10);
        return `${score} von 100 Punkten`;
      },
    },
    {
      key: "risiko",
      label: "Fehlerrisiko bei Eingabe",
      compute: (v) =>
        v.eingabe === 1 && v.unterformular === 1
          ? "Niedrig (Klartext-Auswahl & feste 1 : n-Verknüpfung)"
          : v.eingabe === 1
            ? "Mittel (Klartext verhindert FK-Tippfehler, aber Fensterwechsel nötig)"
            : "Erhöht (Tippfehler bei Fremdschlüsseln möglich)",
    },
  ],
  goals: [
    {
      id: "haupt-unter",
      text: "Verknüpfe Haupt- und Unterformular für die 1 : n-Beziehung",
      check: (v) => v.unterformular === 1,
    },
    {
      id: "kombifeld",
      text: "Ersetze freie ID-Felder durch ein Kombinationsfeld mit Klartext",
      check: (v) => v.eingabe === 1,
    },
    {
      id: "volle-ergonomie",
      text: "Erreiche 100 von 100 Ergonomie-Punkten inkl. Startnavigation",
      check: (v) => v.unterformular === 1 && v.eingabe === 1 && v.navigation === 1,
    },
  ],
  witnesses: {
    "haupt-unter": { unterformular: 1, eingabe: 0, navigation: 0 },
    kombifeld: { unterformular: 0, eingabe: 1, navigation: 0 },
    "volle-ergonomie": { unterformular: 1, eingabe: 1, navigation: 1 },
  },
  view: {
    render(v) {
      const score = (v.unterformular ? 35 : 10) + (v.eingabe ? 35 : 10) + (v.navigation ? 30 : 10);
      let out = open("Mockup einer ergonomischen Datenbankoberfläche mit Haupt- und Unterformular");

      // Top navigation bar
      out += rect(16, 12, 488, 38, v.navigation === 1 ? "lab-fill-ok" : "lab-fill-c", 'rx="8"');
      out += text(28, 35, v.navigation === 1 ? "Navigation: [Kunden]  [Bestellungen]  [Berichte]  [Neuer Datensatz]" : "Objektliste: tbl_kd, tbl_best, qry_01, frm_neu (unübersichtlich)", "lab-text-small lab-text-strong");

      // Main form
      out += rect(16, 62, 488, 92, "lab-fill-a", 'rx="8"');
      out += text(28, 82, "Hauptformular: Kunde (Datensatz 1 von 4)", "lab-text-small lab-text-strong");
      out += text(28, 106, "KNr: K01    Firma: Berger GmbH    Ort: München", "lab-text-small");
      out += rect(28, 118, 310, 26, v.eingabe === 1 ? "lab-fill-ok" : "lab-fill-c", 'rx="5"');
      out += text(38, 135, v.eingabe === 1 ? "Zahlungsart: [ 30 Tage netto  ▾ ] (Auswahlliste)" : "Zahlungsart-ID: [  2  ] (Tippfehler möglich)", "lab-text-small");

      // Subform
      out += rect(16, 166, 488, 86, v.unterformular === 1 ? "lab-fill-ok" : "lab-ghost-cell", 'rx="8"');
      out += text(28, 186, v.unterformular === 1 ? "Unterformular: Bestellungen zu K01 (automatisch gefiltert)" : "Kein Unterformular – Nutzer muss tbl_Bestellung separat öffnen", "lab-text-small lab-text-strong");
      if (v.unterformular === 1) {
        out += text(28, 210, "101  |  Switch 24P   |  2 Stk.  |  360 €", "lab-text-small lab-code");
        out += text(28, 232, "103  |  Patchkabel   | 12 Stk.  |   96 €", "lab-text-small lab-code");
      }

      out += hBar(16, 286, 488, 22, score / 100, "Ergonomie & Fehlerschutz", `${score} / 100 Punkte`, score === 100 ? "lab-fill-ok" : "lab-fill-c");
      return out + "</svg>";
    },
  },
};

// ─── Lab 7 · Berichte, Druckausgaben und Praxisbewertung ────────────────────

export const labBerichteOptimierung: LabDefinition = {
  kind: "db-berichte-optimierung",
  title: "Rechnungsbericht- und Praxis-Konfigurator",
  intro: "Konfiguriere Datenquelle, Gruppierung und Summenfeld einer Druckausgabe (z. B. Kundenrechnung) und bewerte die Praxistauglichkeit.",
  params: [
    {
      type: "choice",
      key: "quelle",
      label: "Datenquelle des Berichts",
      value: 0,
      options: [
        { value: 0, label: "Rohe Tabelle ohne Berechnung" },
        { value: 1, label: "Abfrage mit JOIN & Positionsbetrag" },
      ],
    },
    {
      type: "choice",
      key: "gruppierung",
      label: "Gliederung im Bericht",
      value: 0,
      options: [
        { value: 0, label: "Flache Liste ohne Gruppierung" },
        { value: 1, label: "Gruppenkopf je Kunde + Seitenkopf" },
      ],
    },
    {
      type: "choice",
      key: "summen",
      label: "Abschlussbereich (Gruppenfuß)",
      value: 0,
      options: [
        { value: 0, label: "Ohne Summenbildung" },
        { value: 1, label: "Netto, 19 % USt und Brutto automatisch berechnet" },
      ],
    },
  ],
  readouts: [
    {
      key: "urteil",
      label: "Praxisbewertung",
      emphasis: true,
      compute: (v) => {
        const ok = v.quelle + v.gruppierung + v.summen;
        if (ok === 3) return "Praxistauglich: Klar gegliederte, fehlerfreie Kundenrechnung.";
        if (ok === 2) return "Fast fertig: Ein Baustein für den sicheren Praxiseinsatz fehlt noch.";
        return "Unvollständig: Nicht direkt als Kundenbeleg druckbar.";
      },
    },
    {
      key: "brutto",
      label: "Rechnungssumme Berger GmbH",
      compute: (v) => (v.summen === 1 && v.quelle === 1 ? "456,00 € netto → 542,64 € brutto" : "Manuelle Nachrechnung nötig"),
    },
  ],
  goals: [
    {
      id: "abfrage-quelle",
      text: "Wähle eine verknüpfte Abfrage als Datenquelle des Berichts",
      check: (v) => v.quelle === 1,
    },
    {
      id: "gruppenkopf",
      text: "Gliedere die Druckausgabe mit Gruppenkopf je Kunde",
      check: (v) => v.gruppierung === 1,
    },
    {
      id: "druckreif",
      text: "Erstelle eine vollständig druckreife Rechnung mit Netto, USt und Brutto",
      check: (v) => v.quelle === 1 && v.gruppierung === 1 && v.summen === 1,
    },
  ],
  witnesses: {
    "abfrage-quelle": { quelle: 1, gruppierung: 0, summen: 0 },
    gruppenkopf: { quelle: 0, gruppierung: 1, summen: 0 },
    druckreif: { quelle: 1, gruppierung: 1, summen: 1 },
  },
  view: {
    render(v) {
      let out = open("Druckvorschau eines Datenbankberichts mit Kopf, Detailbereich und Gruppenfuß");
      out += rect(26, 12, 468, 314, "lab-fill-a", 'rx="10"');
      // Report header
      out += rect(40, 24, 440, 40, v.gruppierung === 1 ? "lab-fill-ok" : "lab-ghost-cell", 'rx="6"');
      out += text(52, 42, v.gruppierung === 1 ? "BERICHTSKOPF · Rechnung Nr. 2026-041 · Seite 1/1" : "Ungegliederter Tabellenausdruck (kein Briefkopf)", "lab-text-small lab-text-strong");
      out += text(52, 58, v.gruppierung === 1 ? "Gruppenkopf Kunde: Berger GmbH, München (KNr K01)" : "Kunde wird in jeder Position wiederholt", "lab-text-small");

      // Detail section
      out += rect(40, 76, 440, 118, v.quelle === 1 ? "lab-fill-a" : "lab-fill-c", 'rx="6"');
      out += text(52, 96, "DETAILBEREICH (Datenquelle: " + (v.quelle === 1 ? "qry_Rechnungspositionen)" : "tbl_Bestellung ohne ArtName)"), "lab-text-small lab-text-strong");
      out += line(48, 104, 472, 104, "lab-axis");
      if (v.quelle === 1) {
        out += text(52, 126, "Pos 1  |  Switch 24P   |   2 Stk. · 180,00 €  =  360,00 €", "lab-text-small lab-code");
        out += text(52, 150, "Pos 2  |  Patchkabel   |  12 Stk. ·   8,00 €  =   96,00 €", "lab-text-small lab-code");
        out += text(52, 178, "Beide Beträge direkt aus der Abfrage berechnet.", "lab-text-small");
      } else {
        out += text(52, 126, "101  |  K01  |  A01  |  2  (kein Artikelname, keine Summe)", "lab-text-small lab-code");
        out += text(52, 150, "103  |  K01  |  A03  | 12  (Fremdschlüssel unverständlich)", "lab-text-small lab-code");
      }

      // Group footer
      out += rect(40, 206, 440, 106, v.summen === 1 && v.quelle === 1 ? "lab-fill-ok" : "lab-fill-c", 'rx="6"');
      out += text(52, 228, "GRUPPENFUSS (Aggregatfunktion =SUMME([Betrag]))", "lab-text-small lab-text-strong");
      if (v.summen === 1 && v.quelle === 1) {
        out += text(52, 252, "Nettobetrag:                                  456,00 €", "lab-text-small lab-code");
        out += text(52, 272, "Umsatzsteuer (19 %):                           86,64 €", "lab-text-small lab-code");
        out += text(52, 296, "Rechnungsbetrag (Brutto):                     542,64 €", "lab-text-small lab-text-strong lab-code");
      } else {
        out += text(52, 264, "Keine automatische Summierung — Fehlergefahr im Praxiseinsatz.", "lab-text-small");
      }
      return out + "</svg>";
    },
  },
};
