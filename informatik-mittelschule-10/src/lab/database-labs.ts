import type { QueryExecResult, SqlJsStatic } from "sql.js";
import { filterLoans, loanSchema, openLibrary, readLibrary, tryLoan, type GenreIndex, type StatusIndex } from "../db/library";
import { esc } from "../exercises/format";
import type { LabDefinition, LabValues, StateParam } from "../model/types";
import { action, goal, panel, readout, select } from "./workbench";

function table(title: string, result: QueryExecResult): string {
  return `<div class="db-table-wrap"><table class="db-table">
    <caption>${esc(title)}</caption>
    <thead><tr>${result.columns.map((name) => `<th scope="col">${esc(name)}</th>`).join("")}</tr></thead>
    <tbody>${result.values.map((row) => `<tr>${row.map((value) => `<td>${esc(String(value))}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>${result.values.length ? "" : '<p class="db-empty">Keine Treffer.</p>'}</div>`;
}

function flow(parts: Array<[string, string, boolean]>): string {
  return `<ol class="db-flow">${parts.map(([title, detail, selected]) => `<li>${panel(title, detail, selected)}</li>`).join("")}</ol>`;
}

function code(sql: string): string {
  return `<pre class="db-sql"><code>${esc(sql)}</code></pre>`;
}

const submitted: StateParam = { key: "submitted", type: "state", value: 0, resetOnChange: true };
const run = (label: string) => action("run", label, (values) => ({ ...values, submitted: 1 }));
const genre = () => select("genre", "Kategorie", ["Alle", "Roman", "Sachbuch"]);
const status = () => select("status", "Status", ["Alle", "offen", "zurück"]);
const genreOf = (values: LabValues) => values.genre as GenreIndex;
const statusOf = (values: LabValues) => values.status as StatusIndex;

export function createDatabaseLabs(sqlite: SqlJsStatic) {
  const db = openLibrary(sqlite);
  const books = readLibrary(db, "books");
  const people = readLibrary(db, "people");
  const loans = readLibrary(db, "loans");
  const report = readLibrary(db, "report");

  const overview: LabDefinition = {
    kind: "overview",
    title: "Eine Liste, mehrere Tabellen",
    intro: "Öffne die Ansichten der Schülerbücherei. Suche die mehrfach genannten Titel und finde das Buch, zu dem es noch keine Ausleihe gibt.",
    params: [select("view", "Ansicht", ["Ausleihliste", "Buchbestand", "Personenregister", "Ausleihtabelle"])],
    readouts: [],
    goals: [
      goal("bestand", "Finde „Sterne über Bayern“ im vollständigen Buchbestand.", (v) => v.view === 1),
      goal("personen", "Öffne das Personenregister, in dem Mina nur einmal eingetragen ist.", (v) => v.view === 2),
      goal("verweise", "Finde die Ansicht, in der Ausleihen nur die IDs der Bücher und Personen speichern.", (v) => v.view === 3),
    ],
    view: {
      render: (v) => {
        switch (v.view) {
          case 1: return table("Buchbestand", books);
          case 2: return table("Personenregister", people);
          case 3: return table("Ausleihtabelle", loans);
          default: return table("Ausleihliste mit ausgeschriebenen Namen und Titeln", report);
        }
      },
    },
  };

  const cardinalities = ["?", "1 : 1", "1 : n", "n : m"];
  const relations: LabDefinition = {
    kind: "relations",
    title: "Beziehungen zeichnen",
    intro: "Jede Ausleihe gehört genau zu einem Buch und einer Person. Nutze die Beispieldaten, um beide Beziehungen zu beschriften.",
    params: [
      select("books", "Buch zu Ausleihe", ["Wähle …", ...cardinalities.slice(1)]),
      select("people", "Person zu Ausleihe", ["Wähle …", ...cardinalities.slice(1)]),
      submitted,
    ],
    actions: [run("Modell prüfen")],
    readouts: [
      readout("books", "Buch → Ausleihe", (v) => cardinalities[v.books]),
      readout("people", "Person → Ausleihe", (v) => cardinalities[v.people]),
    ],
    goals: [
      goal("buch", "Beschrifte Buch → Ausleihe passend zu den Einträgen 101 und 102.", (v) => v.submitted === 1 && v.books === 2),
      goal("person", "Beschrifte Person → Ausleihe passend zu Minas Einträgen 101 und 104.", (v) => v.submitted === 1 && v.people === 2),
      goal("modell", "Prüfe das Modell mit beiden richtigen Beziehungen.", (v) => v.submitted === 1 && v.books === 2 && v.people === 2),
    ],
    view: { render: (v) => `<div class="db-relations">
      <div>${panel("BUCH", "buch_id · titel · kategorie")}<span>${cardinalities[v.books]} →</span></div>
      <div>${panel("PERSON", "person_id · name")}<span>${cardinalities[v.people]} →</span></div>
      <div class="db-relation-target">${panel("AUSLEIHE", "ausleihe_id · buch_id · person_id · status", true)}</div>
      </div>${v.submitted ? `<p class="db-feedback">${v.books === 2 && v.people === 2 ? "Das Modell passt zu beiden Beziehungen." : "Prüfe die Ausleihen: Die Buch-ID 1 kommt zweimal vor, ebenso die Personen-ID 1."}</p>` : ""}${table("Beispieldaten zum Diagramm", loans)}` },
  };

  const insertion: LabDefinition = {
    kind: "insertion",
    title: "Eine Ausleihe eintragen",
    intro: "Wähle die Ziele der beiden Fremdschlüssel. SQLite legt die Tabelle nach deiner Auswahl an und prüft dann den neuen Eintrag. Jeder Versuch startet mit demselben Bestand.",
    params: [
      select("bookTarget", "Zieltabelle für buch_id", ["Wähle …", "BUCH", "PERSON"]),
      select("personTarget", "Zieltabelle für person_id", ["Wähle …", "BUCH", "PERSON"]),
      select("id", "Ausleih-ID", ["101 (belegt)", "106 (frei)"]),
      select("book", "Buch-ID", ["1 · Stadt aus Papier", "2 · Spuren im Wald", "3 · Roboter in der Pause", "4 · Sterne über Bayern", "99 · unbekannt"]),
      select("person", "Personen-ID", ["1 · Mina", "2 · Cem", "3 · Jo", "99 · unbekannt"]),
      submitted,
    ],
    actions: [run("Tabelle anlegen und Ausleihe eintragen")],
    readouts: [],
    goals: [
      goal("doppelt", "Lass das DBMS eine bereits vergebene Ausleih-ID ablehnen.", (v) => v.submitted === 1 && v.bookTarget === 1 && v.personTarget === 2 && v.id === 0 && v.book !== 4 && v.person !== 3),
      goal("unbekannt", "Lass das DBMS bei freier Ausleih-ID einen unbekannten Verweis ablehnen.", (v) => v.submitted === 1 && v.bookTarget === 1 && v.personTarget === 2 && v.id === 1 && (v.book === 4 || v.person === 3)),
      goal("korrekt", "Trage Ausleihe 106 für „Sterne über Bayern“ und Jo ein.", (v) => v.submitted === 1 && v.bookTarget === 1 && v.personTarget === 2 && v.id === 1 && v.book === 3 && v.person === 2),
    ],
    view: {
      render: (v) => {
        if (!v.submitted) return table("Aktuelle Ausleihen", loans);
        if (!v.bookTarget || !v.personTarget) {
          return '<p class="db-feedback" role="status">Wähle zuerst beide Zieltabellen.</p>';
        }
        const schema = loanSchema(v.bookTarget === 1 ? "book" : "person", v.personTarget === 1 ? "book" : "person");
        const result = tryLoan(sqlite, v.id ? 106 : 101, v.book === 4 ? 99 : v.book + 1, v.person === 3 ? 99 : v.person + 1, schema);
        const validModel = v.bookTarget === 1 && v.personTarget === 2;
        const feedback = {
          inserted: "Eingetragen. Der neue Datensatz steht unten in der Tabelle.",
          duplicate: "Abgelehnt. Der Primärschlüssel der Ausleihe ist schon vergeben.",
          "missing-reference": "Abgelehnt. Mindestens ein Fremdschlüssel verweist auf keinen vorhandenen Datensatz.",
        };
        const status = validModel
          ? feedback[result.outcome]
          : "Das Modell passt noch nicht. Wähle die Zieltabelle nach der Bedeutung der ID.";
        const explanation = !validModel && result.outcome === "inserted"
          ? '<p class="db-feedback">Im Testmodell findet SQLite die Nummern in den gewählten Tabellen. Dieselbe Nummer kann dort zu einem anderen Datensatz gehören.</p>'
          : "";
        const resultTitle = validModel ? "Ausleihen nach dem Versuch" : "Ausleihen im Testmodell";
        return `<p class="db-feedback" role="status">${status}</p>${explanation}
          ${table(resultTitle, result.result)}
          <details class="db-details"><summary>Erzeugtes Tabellenschema ansehen</summary>${code(schema)}</details>`;
      },
    },
  };

  const queries: LabDefinition = {
    kind: "queries",
    title: "Treffer mit UND und ODER vergleichen",
    intro: "Wähle Bedingungen und vergleiche die Zeilen. Die Aufgabe bezieht sich auf Ausleihen, also kann ein Buchtitel mehr als einmal vorkommen.",
    params: [genre(), status(), select("operator", "Verknüpfung", ["UND", "ODER"])],
    readouts: [],
    goals: [
      goal("offen", "Zeige alle offenen Ausleihen aus allen Kategorien.", (v) => v.genre === 0 && v.status === 1),
      goal("und", "Zeige nur Ausleihen, die Sachbuch und offen zugleich sind.", (v) => v.genre === 2 && v.status === 1 && v.operator === 0),
      goal("oder", "Zeige Ausleihen, die mindestens eine der beiden Bedingungen Sachbuch oder offen erfüllen.", (v) => v.genre === 2 && v.status === 1 && v.operator === 1),
    ],
    view: {
      render: (v) => {
        const { sql, bindings, result } = filterLoans(db, { genre: genreOf(v), status: statusOf(v), operator: v.operator ? "OR" : "AND" });
        return `${table("Treffer aus Buch und Ausleihe", result)}
          <details class="db-details"><summary>SQL und Parameter ansehen</summary>${code(sql)}${parameterLabels(bindings)}</details>`;
      },
    },
  };

  const forms: LabDefinition = {
    kind: "forms",
    title: "Eine Suchmaske zusammenstellen",
    intro: "Entscheide, welche Felder in dein Formular kommen. Wähle Werte und schicke das Formular ab. „Alle“ lässt die jeweilige Bedingung weg.",
    params: [
      select("fields", "Felder im Formular", ["Keine", "Nur Kategorie", "Nur Status", "Kategorie und Status"]),
      { ...genre(), showIf: (v) => v.fields === 1 || v.fields === 3 },
      { ...status(), showIf: (v) => v.fields >= 2 },
      submitted,
    ],
    actions: [run("Formular absenden")],
    readouts: [],
    goals: [
      goal("kategorie", "Baue ein Formular nur mit Kategorie und suche damit Ausleihen für Romane.", (v) => v.submitted === 1 && v.fields === 1 && v.genre === 1),
      goal("beide", "Baue beide Felder ein und suche zurückgegebene Sachbücher.", (v) => v.submitted === 1 && v.fields === 3 && v.genre === 2 && v.status === 2),
      goal("einzeln", "Teste beide Felder mit „Roman“ und „zurück“ und finde den einzelnen Treffer.", (v) => v.submitted === 1 && v.fields === 3 && v.genre === 1 && v.status === 2),
    ],
    view: {
      render: (v) => {
        const layout = flow([
          ["Formular", ["Keine Felder", "Kategorie", "Status", "Kategorie und Status"][v.fields], v.fields > 0],
          ["Abfrage", "Feldwerte als Parameter", v.submitted === 1],
          ["Ausgabe", "Passende Ausleihen", v.submitted === 1],
        ]);
        if (!v.submitted) return layout;
        const { sql, bindings, result } = filterLoans(db, {
          genre: v.fields === 1 || v.fields === 3 ? genreOf(v) : 0,
          status: v.fields >= 2 ? statusOf(v) : 0,
        });
        return `${layout}${parameterLabels(bindings)}${table("Formularergebnis", result)}
          <details class="db-details"><summary>Erzeugte SQL-Abfrage ansehen</summary>${code(sql)}</details>`;
      },
    },
  };

  const toolCases = [
    { name: "Bücherei", task: "Bücher, Personen und Ausleihen dauerhaft verknüpfen.", answer: 2, reason: "Die Ausleihen verweisen auf Bücher und Personen. Schlüssel und Abfragen helfen, die getrennten Tabellen konsistent zu halten." },
    { name: "Klassenumfrage", task: "Stimmen einer einzelnen Umfrage addieren und als Diagramm zeigen.", answer: 1, reason: "Eine Liste genügt. Die Tabellenkalkulation berechnet Summen und erzeugt das Diagramm direkt." },
    { name: "Sportgeräte", task: "In mehreren Klassen Geräte ausgeben und nach offenen Rückgaben suchen.", answer: 2, reason: "Geräte, Klassen und Ausgaben sind eigene Bestände. Eine Abfrage kann sie verbinden und nach dem Status filtern." },
  ];
  const comparison: LabDefinition = {
    kind: "comparison",
    title: "Das passende Werkzeug wählen",
    intro: "Wähle für jeden Fall ein Werkzeug und prüfe deine Entscheidung. Achte besonders auf Berechnungen und auf Beziehungen zwischen Datenbeständen.",
    params: [
      select("case", "Fall", toolCases.map((entry) => entry.name)),
      select("tool", "Werkzeug", ["Wähle …", "Tabellenkalkulation", "Relationale Datenbank"]),
      submitted,
    ],
    actions: [run("Entscheidung prüfen")],
    readouts: [],
    goals: toolCases.map((entry, index) => goal(`fall-${index + 1}`, `Wähle das passende Werkzeug für den Fall „${entry.name}“.`, (v) => v.submitted === 1 && v.case === index && v.tool === entry.answer)),
    view: {
      render: (v) => {
        const entry = toolCases[v.case];
        return `<p class="db-feedback"><strong>${esc(entry.name)}</strong> · ${esc(entry.task)}</p>
          ${flow([
            ["Tabellenkalkulation", "Zellformeln · Diagramm · Filter für Listen", v.tool === 1],
            ["Relationale Datenbank", "Schlüssel · Regeln · Abfragen über Tabellen", v.tool === 2],
          ])}${v.submitted ? `<p class="db-feedback" role="status">${v.tool === entry.answer ? "Passend. " + esc(entry.reason) : "Überlege, ob du vor allem mit Zellen rechnen oder mehrere zusammengehörige Tabellen abfragen willst."}</p>` : ""}`;
      },
    },
  };

  const fixedCategory = select("genre", "Formularwert Kategorie", ["Alle", "Roman", "Sachbuch"]);
  const application: LabDefinition = {
    kind: "application",
    title: "Eine Auskunft bauen",
    intro: "Baue eine App, die offene Ausleihen nach Kategorie anzeigt. Wähle Datenquelle, Filter und Ausgabe. Starte die App mit unterschiedlichen Eingaben.",
    params: [
      select("source", "Datenquelle", ["Wähle …", "Nur Buch", "Buch und Ausleihe verknüpfen"]),
      select("filter", "Abfrage", ["Wähle …", "Nur offene Ausleihen", "Kategorie aus Formular UND offen"]),
      select("output", "Ausgabe", ["Wähle …", "Trefferliste mit Titel und Status", "Nur Anzahl der Treffer"]),
      fixedCategory,
      submitted,
    ],
    actions: [run("App ausführen")],
    readouts: [],
    goals: [
      goal("liste", "Baue die Trefferliste und teste die Eingabe „Roman“.", (v) => appReady(v) && v.output === 1 && v.genre === 1),
      goal("wechsel", "Führe dieselbe Trefferliste mit der Eingabe „Sachbuch“ aus.", (v) => appReady(v) && v.output === 1 && v.genre === 2),
      goal("anzahl", "Gib für „Alle“ nur die Anzahl der offenen Ausleihen aus.", (v) => appReady(v) && v.output === 2 && v.genre === 0),
    ],
    view: {
      render: (v) => {
        const layout = flow([
          ["Eingabe", fixedCategory.options[v.genre].label, true],
          ["Verarbeitung", v.source === 2 ? "Buch + Ausleihe" : "Datenquelle prüfen", v.source === 2],
          ["Ausgabe", ["Ausgabe wählen", "Trefferliste", "Anzahl"][v.output], v.output > 0],
        ]);
        if (!v.submitted) return layout;
        if (!v.source || !v.filter || !v.output) return layout + '<p class="db-feedback">Ergänze die drei Bausteine.</p>';
        if (v.source !== 2) return layout + '<p class="db-feedback">Die Buchtabelle hat keinen Ausleihstatus. Verbinde Buch und Ausleihe über die Buch-ID.</p>';
        const { result } = filterLoans(db, { genre: v.filter === 2 ? genreOf(v) : 0, status: 1 });
        const feedback = v.filter === 1 ? '<p class="db-feedback">Die App verwendet den Formularwert noch nicht. Wechsle die Kategorie und prüfe das Ergebnis.</p>' : "";
        const output = v.output === 1 ? table("Ausgabe der App", result) : `<p class="db-feedback" role="status"><strong>${result.values.length}</strong> offene Ausleihen</p>`;
        return layout + feedback + output;
      },
    },
  };

  return { overview, relations, insertion, queries, forms, comparison, application };
}

function appReady(v: LabValues): boolean {
  return v.submitted === 1 && v.source === 2 && v.filter === 2;
}

function parameterLabels(bindings: Record<string, string>): string {
  const entries = Object.entries(bindings).map(([name, value]) => `<code>${esc(name)}</code> = ${esc(value)}`);
  return `<p class="db-feedback">${entries.length ? entries.join(" · ") : "Keine Filterparameter für diese Auswahl."}</p>`;
}
