import { TRACKS, type ExerciseGenerator, type Stage } from "../model/types";
import { STAGE_ICONS } from "../ui/icons";
import {
  labArchitekturEr,
  labBerichteOptimierung,
  labFormulareNavigation,
  labListenAnomalien,
  labNormalformen,
  labSqlJoinAgg,
  labSqlSelect,
} from "../lab/labs-db";
import { buildLesson, cases, cc, explain, numberField, textField } from "./helpers";

const ALL_TRACKS = [...TRACKS.W, ...TRACKS.T];

// ─── Exercise Generators for Stages 1–3 ─────────────────────────────────────

const exRedundanzRechnen: ExerciseGenerator = {
  id: "redundanz-rechnen",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let kunden = 4;
    let bestellungen = 5;
    let felder = 3;
    for (let i = 0; i < 8; i++) {
      kunden = rng.int(3, 8);
      bestellungen = rng.int(4, 10);
      felder = level === 1 ? 2 : rng.int(3, 4);
      prompt =
        level === 1
          ? `In einer flachen Bestellliste stehen ${kunden} Kunden mit jeweils ${bestellungen} Bestellungen. Pro Zeile werden ${felder} Kundenfelder (Name, Ort) wiederholt. Wie viele redundante (zusätzliche) Feldwerte sparst du durch Auslagerung in eine eigene Tabelle Kunde?`
          : `Ein Großhandel führt eine einzige Excel-Liste mit ${kunden} Stammkunden und durchschnittlich ${bestellungen} Aufträgen pro Kunde. Jede Zeile speichert ${felder} Stammfelder (Firma, Straße, PLZ${felder === 4 ? ", Ort" : ""}). Berechne, wie viele überflüssige Feldwerte nach der Trennung in Kunde und Auftrag entfallen.`;
      if (prompt !== previousPrompt) break;
    }
    const flach = kunden * bestellungen * felder;
    const getrennt = kunden * felder;
    const gespart = flach - getrennt;
    return {
      prompt,
      given: [
        `Kunden: ${kunden}, Bestellungen pro Kunde: ${bestellungen}`,
        `Wiederholte Kundenfelder pro Zeile: ${felder}`,
      ],
      formulaHint: "Flache Zellen = Kunden · Bestellungen · Felder; getrennt = Kunden · Felder; Ersparnis = flach − getrennt.",
      fields: [
        numberField("Eingesparte Feldwerte =", gespart, "Werte", 0, {
          slips: [
            { value: flach, hint: "Das ist die Gesamtzahl in der flachen Liste – ziehe die einmaligen Werte in der Kundentabelle ab." },
            { value: getrennt, hint: "Das sind die verbleibenden Werte in der Kundentabelle – gefragt ist die Ersparnis." },
          ],
        }),
      ],
      steps: [
        `Flache Liste: ${kunden} · ${bestellungen} · ${felder} = ${flach} Kundenfeldwerte.`,
        `Getrennte Kundentabelle: ${kunden} · ${felder} = ${getrennt} Kundenfeldwerte.`,
        `Eingesparte redundante Werte: ${flach} − ${getrennt} = <strong>${gespart}</strong>.`,
      ],
    };
  },
};

const exSqlUmsatzRechnen: ExerciseGenerator = {
  id: "sql-umsatz-rechnen",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let m1 = 3;
    let p1 = 120;
    let m2 = 4;
    let p2 = 80;
    let schwelle = 300;
    for (let i = 0; i < 8; i++) {
      m1 = rng.int(2, 6);
      p1 = rng.int(4, 15) * 10;
      m2 = rng.int(2, 6);
      p2 = rng.int(5, 16) * 10;
      const u1 = m1 * p1;
      const u2 = m2 * p2;
      schwelle = Math.min(u1, u2) + 10;
      if (u1 === u2) continue;
      prompt =
        level === 1
          ? `Eine Abfrage liefert <code>SELECT SUM(Menge * Preis) FROM Position WHERE Menge * Preis &gt;= ${schwelle}</code>. Es liegen zwei Positionen vor: A (${m1} Stk. zu ${p1} €) und B (${m2} Stk. zu ${p2} €). Welchen Gesamtbetrag gibt die Abfrage aus?`
          : `Im Bestellsystem filtert eine Auswertung nach <code>WHERE Menge * Preis &gt;= ${schwelle}</code> und summiert anschließend alle passenden Positionen. Position A umfasst ${m1} Stück zu je ${p1} €, Position B umfasst ${m2} Stück zu je ${p2} €. Bestimme das Ergebnis der Abfrage.`;
      if (prompt !== previousPrompt) break;
    }
    const u1 = m1 * p1;
    const u2 = m2 * p2;
    const answer = (u1 >= schwelle ? u1 : 0) + (u2 >= schwelle ? u2 : 0);
    return {
      prompt,
      given: [
        `Position A: ${m1} · ${p1} € = ${u1} €`,
        `Position B: ${m2} · ${p2} € = ${u2} €`,
        `Bedingung: Umsatz >= ${schwelle} €`,
      ],
      formulaHint: "Prüfe zuerst für jede Zeile die WHERE-Bedingung, summiere dann nur die Treffer.",
      fields: [
        numberField("Ergebnis SUM =", answer, "€", 0, {
          slips: [
            { value: u1 + u2, hint: "Du hast beide Positionen summiert – eine erfüllt die WHERE-Bedingung nicht." },
          ],
        }),
      ],
      steps: [
        `Einzelumsätze: A = ${u1} €, B = ${u2} €.`,
        `Filter >= ${schwelle} €: ${u1 >= schwelle ? "Position A erfüllt die Bedingung" : "Position A fällt heraus"}, ${u2 >= schwelle ? "Position B erfüllt die Bedingung" : "Position B fällt heraus"}.`,
        `Ergebnis der Abfrage: <strong>${answer} €</strong>.`,
      ],
    };
  },
};

const exSqlSelectKeyword: ExerciseGenerator = {
  id: "sql-select-keyword",
  make(rng, level, previousPrompt) {
    const bank1 = [
      { p: "Mit welchem SQL-Schlüsselwort filterst du einzelne Zeilen vor einer Gruppierung?", a: ["WHERE"], h: "Zeilenfilter stehen direkt nach FROM." },
      { p: "Mit welchem SQL-Schlüsselwort wählst du Spalten in einer Abfrage aus?", a: ["SELECT"], h: "Jede lesende SQL-Abfrage beginnt mit diesem Wort." },
    ];
    const bank2 = [
      { p: "Mit welcher SQL-Klausel sortierst du das Abfrageergebnis auf- oder absteigend?", a: ["ORDER BY"], h: "Zwei englische Wörter für ‚ordnen nach‘." },
      { p: "Mit welchem SQL-Schlüsselwort sortierst du nach ORDER BY absteigend vom größten zum kleinsten Wert?", a: ["DESC"], h: "Abkürzung für ‚descending‘." },
    ];
    const pool = level === 1 ? bank1 : bank2;
    const pick = rng.pick(pool.filter((x) => x.p !== previousPrompt));
    return {
      prompt: pick.p,
      given: ["Standardisierte Abfragesprache SQL (Groß-/Kleinschreibung egal)"],
      formulaHint: pick.h,
      fields: [textField("SQL-Schlüsselwort =", pick.a, "z. B. SELECT")],
      steps: [pick.h, "Das gesuchte SQL-Schlüsselwort lautet:", `<strong>${pick.a[0]}</strong>`],
    };
  },
};

const exSqlJoinKeyword: ExerciseGenerator = {
  id: "sql-join-keyword",
  make(rng, level, previousPrompt) {
    const bank1 = [
      { p: "Mit welchem SQL-Schlüsselwort verknüpfst du Datensätze aus zwei Tabellen über Schlüssel?", a: ["JOIN", "INNER JOIN"], h: "Das englische Wort für ‚verbinden‘." },
      { p: "Mit welcher SQL-Klausel fasst du Datensätze mit gleichem Wert (z. B. Ort) zu Gruppen zusammen?", a: ["GROUP BY"], h: "Zwei englische Wörter für ‚gruppieren nach‘." },
    ];
    const bank2 = [
      { p: "Du gruppierst Bestellungen nach Ort und willst nur Orte mit mehr als 5 Bestellungen anzeigen. Welches SQL-Schlüsselwort filtert die Gruppen?", a: ["HAVING"], h: "WHERE filtert Zeilen, für Gruppen braucht SQL eine eigene Klausel." },
      { p: "Welches SQL-Schlüsselwort ändert bestehende Preise in einer Tabelle als Aktionsabfrage?", a: ["UPDATE"], h: "Nicht SELECT (lesen) und nicht INSERT (einfügen), sondern bestehende Zeilen aktualisieren." },
      { p: "Welche SQL-Aggregatfunktion berechnet den arithmetischen Mittelwert einer Spalte?", a: ["AVG", "AVG()"], h: "Abkürzung für das englische Wort ‚average‘." },
    ];
    const pool = level === 1 ? bank1 : bank2;
    const pick = rng.pick(pool.filter((x) => x.p !== previousPrompt));
    return {
      prompt: pick.p,
      given: ["Standardisierte Abfragesprache SQL (Groß-/Kleinschreibung egal)"],
      formulaHint: pick.h,
      fields: [textField("SQL-Schlüsselwort =", pick.a, "z. B. HAVING")],
      steps: [pick.h, "Das gesuchte SQL-Schlüsselwort lautet:", `<strong>${pick.a[0]}</strong>`],
    };
  },
};

const exRechnungBrutto: ExerciseGenerator = {
  id: "rechnung-brutto",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let p1 = 100;
    let p2 = 200;
    const fmt2 = (val: number) => val.toFixed(2).replace(".", ",");
    for (let i = 0; i < 8; i++) {
      p1 = rng.int(2, 8) * 50;
      p2 = rng.int(1, 6) * 50;
      prompt =
        level === 1
          ? `Ein Rechnungsbericht fasst zwei Positionen mit ${fmt2(p1)} € und ${fmt2(p2)} € netto im Gruppenfuß zusammen. Berechne den Bruttobetrag bei 19 % Umsatzsteuer.`
          : `Im Gruppenfuß eines Datenbankberichts stehen zwei Positionen (${fmt2(p1)} € und ${fmt2(p2)} € netto). Der Bericht berechnet darauf 19 % Umsatzsteuer. Welcher Bruttobetrag (auf Cent genau) wird ausgegeben?`;
      if (prompt !== previousPrompt) break;
    }
    const netto = p1 + p2;
    const ust = Math.round(netto * 0.19 * 100) / 100;
    const brutto = Math.round((netto + ust) * 100) / 100;
    return {
      prompt,
      given: [`Position 1: ${fmt2(p1)} €`, `Position 2: ${fmt2(p2)} €`, "Umsatzsteuer: 19 %"],
      formulaHint: "Netto = Pos 1 + Pos 2; Brutto = Netto · 1,19.",
      fields: [
        numberField("Bruttobetrag =", brutto, "€", 2, {
          absTolerance: 0.02,
          slips: [
            { value: netto, hint: "Das ist erst der Nettobetrag – addiere noch 19 % Umsatzsteuer." },
            { value: ust, hint: "Das ist nur die Umsatzsteuer – gefragt ist der Bruttobetrag." },
          ],
        }),
      ],
      steps: [
        `Nettosumme im Gruppenfuß: ${fmt2(p1)} € + ${fmt2(p2)} € = ${fmt2(netto)} €.`,
        `Umsatzsteuer (19 %): ${fmt2(netto)} € · 0,19 = ${fmt2(ust)} €.`,
        `Bruttobetrag: ${fmt2(netto)} € + ${fmt2(ust)} € = <strong>${fmt2(brutto)} €</strong>.`,
      ],
    };
  },
};

// ─── Stages 1–3 Definitions ─────────────────────────────────────────────────

export const STAGES_DB: Stage[] = [
  {
    id: "db-entwurf",
    stageNumber: 1,
    module: "1",
    title: "Entwicklung relationaler Datenbanken",
    subtitle: "Vom Datenchaos über das ER-Modell zur 3. Normalform",
    icon: STAGE_ICONS.dbEntwurf,
    badgeTitle: "Datenbank-Entwurf",
    hours: 16,
    lbByPath: { W: "1", T: "2" },
    compulsoryPaths: ["W"],
    lehrplanLabel: "ca. 16 Std. · Pflicht (W, IW, S, ABU, GH) · optional (T)",
    lessons: [
      buildLesson("db-entwurf", "1", 1, {
        id: "inf12-db-listen-anomalien",
        tracks: ALL_TRACKS,
        lbByPath: { W: "1", T: "2" },
        lehrplan: "Inf12 LB 1 (W, IW, S, ABU, GH · Pflicht) · LB 2 (T · optional): Entwicklung relationaler Datenbanken",
        title: "Listen, Redundanz und Anomalien",
        subtitle: "Warum flache Tabellen im Betrieb scheitern und relationale Datenbanken nötig sind",
        why: "In Unternehmen führen Kunden-, Artikel- und Bestelldaten in einer einzigen Tabellenkalkulation schnell zu widersprüchlichen Adressen und Datenverlust.",
        conceptDiagram: {
          title: "Drei Anomalien flacher Listen",
          caption: "Mehrfach gespeicherte Daten erzeugen drei typische Fehlerarten.",
          layout: "flow",
          parts: [
            {
              id: "aenderungsanomalie",
              shortLabel: "Änderungsanomalie",
              title: "Änderungsanomalie & Inkonsistenz",
              summary: "Wird eine mehrfach gespeicherte Information nur an einer Stelle geändert, widersprechen sich die Datensätze.",
              example: "Berger GmbH zieht nach Passau um, aber in Bestellung 103 steht weiter München.",
            },
            {
              id: "einfuegen",
              shortLabel: "Einfügeanomalie",
              title: "Einfügeanomalie",
              summary: "Ein neuer Datensatz lässt sich nicht erfassen, weil Pflichtfelder eines anderen Sachverhalts noch fehlen.",
              example: "Ein Neukunde kann ohne erste Bestellnummer nicht in die Bestellliste aufgenommen werden.",
            },
            {
              id: "loeschen",
              shortLabel: "Löschanomalie",
              title: "Löschanomalie",
              summary: "Beim Löschen eines Vorgangs gehen ungewollt auch Stammdaten verloren, die nur dort standen.",
              example: "Wird die einzige Bestellung der Linde AG storniert, verschwindet deren gesamte Anschrift.",
            },
          ],
        },
        html: explain(
          [
            "In einer tabellarischen Liste (z. B. einer Tabellenkalkulation) stehen oft Kunden-, Artikel- und Bestelldaten gemeinsam in jeder Zeile. Sobald ein Kunde mehrfach bestellt, werden Firmenname und Adresse wiederholt gespeichert. Diese überflüssige Mehrfachspeicherung heißt <strong>Redundanz</strong>.",
            "Redundanz kostet nicht nur Speicherplatz, sondern verursacht <strong>Datenbank-Anomalien</strong>: Bei einer <em>Änderungsanomalie</em> entsteht <strong>Inkonsistenz</strong> (widersprüchliche Einträge), bei einer <em>Einfügeanomalie</em> können neue Stammdaten ohne zugehörigen Vorgang nicht angelegt werden, und bei einer <em>Löschanomalie</em> gehen Stammdaten beim Löschen des letzten Vorgangs verloren.",
            "Eine <strong>relationale Datenbank</strong> löst dieses Problem, indem sie Daten nach Sachgebieten auf getrennte Tabellen (Relationen) verteilt und über Schlüssel verknüpft. Jede Stammangabe steht dann genau einmal.",
          ],
          "Bestellen 3 Kunden je 4-mal, enthält eine flache Liste mit Name und Ort 3 · 4 · 2 = 24 Adresszellen. Trennst du in <code>Kunde</code> und <code>Bestellung</code>, genügen 3 · 2 = 6 Adresszellen – eine Einsparung von 18 Zellen (75 %).",
          "Flache Listen erzeugen Redundanz, Inkonsistenz sowie Einfüge-, Änderungs- und Löschanomalien. Relationale Datenbanken trennen Daten thematisch in Tabellen und verknüpfen sie über Schlüssel.",
        ),
        rule: "Relationale Datenbanken vermeiden Redundanz, Inkonsistenz und Anomalien durch thematisch getrennte, über Schlüssel verknüpfte Tabellen.",
        terms: [
          ["Redundanz", "Mehrfachspeicherung derselben Information", "erhöht Pflegeaufwand und Fehlergefahr"],
          ["Inkonsistenz", "Widersprüchlicher Datenbestand", "Folge unvollständiger Änderungen bei Redundanz"],
          ["Anomalien", "Einfüge-, Änderungs- und Löschanomalie", "typische Defekte flacher Listen"],
        ],
        quiz: [
          "Die einzige Bestellung eines Stammkunden wird aus einer flachen Excel-Liste gelöscht, wodurch auch seine Adresse verloren geht. Welche Anomalie liegt vor?",
          "Löschanomalie",
          "Einfügeanomalie",
          "Änderungsanomalie",
          "Weil mit dem Löschen der Bestellung unbeabsichtigt auch die Kundenstammdaten verschwinden, handelt es sich um eine Löschanomalie.",
        ],
        lab: labListenAnomalien,
        exercises: [
          cases(
            "anomalien-erkennen",
            [
              cc("Ein Betrieb ändert die Telefonnummer eines Lieferanten in drei von vier Zeilen einer Liste; in der vierten bleibt die alte Nummer stehen.", "Änderungsanomalie (Inkonsistenz)", ["Einfügeanomalie", "Löschanomalie"], "Durch unvollständiges Aktualisieren redundanter Zeilen entstehen widersprüchliche Daten.", "Frage dich: Wurde hier geändert, neu angelegt oder gelöscht?"),
              cc("Ein neuer Artikel soll im System erfasst werden, aber die flache Tabelle verlangt zwingend eine ausgefüllte Bestellnummer.", "Einfügeanomalie", ["Löschanomalie", "Änderungsanomalie"], "Der Artikel kann ohne zugehörige Bestellung nicht gespeichert werden.", "Prüfe, welche Operation blockiert wird."),
            ],
            [
              cc("Nach der Stornierung des einzigen Kurses eines Dozenten existieren dessen Kontaktdaten in der Schulungsliste nicht mehr. Welche Ursache und Abhilfe treffen zu?", "Löschanomalie – Dozenten in eigener Tabelle über Schlüssel verknüpfen", ["Einfügeanomalie – mehr Pflichtfelder in der Liste anlegen", "Änderungsanomalie – die Tabelle alphabetisch sortieren"], "Durch die Trennung von Dozent und Kurs bleiben Dozentendaten unabhängig von Kursbuchungen erhalten.", "Welche Daten gingen verloren und wie trennst du sie strukturell?"),
              cc("In einer Vereinsliste steht die IBAN eines Mitglieds bei jeder Beitragszahlung erneut. Warum reicht bloßes Suchen-und-Ersetzen im Alltag nicht als saubere Lösung?", "Redundanz bleibt bestehen und neue Schreibfehler erzeugen sofort wieder Inkonsistenz", ["Weil Tabellenkalkulationen maximal 100 Zeilen speichern können", "Weil Primärschlüssel in Listen automatisch gelöscht werden"], "Nur die strukturelle Auslagerung in eine eigene Mitgliedertabelle beseitigt die Ursache der Redundanz.", "Unterscheide zwischen Symptom-Korrektur und struktureller Vermeidung."),
            ],
          ),
          exRedundanzRechnen,
        ],
      }),
      buildLesson("db-entwurf", "1", 2, {
        id: "inf12-db-architektur-er",
        tracks: ALL_TRACKS,
        lbByPath: { W: "1", T: "2" },
        lehrplan: "Inf12 LB 1 (W, IW, S, ABU, GH · Pflicht) · LB 2 (T · optional): Entwicklung relationaler Datenbanken",
        title: "Drei-Ebenen-Architektur und ER-Modell",
        subtitle: "Datenbankarchitektur, Anforderungsanalyse, ER-Diagramm und Abbildungsregeln",
        why: "Bevor eine einzige Tabelle in einer Datenbanksoftware entsteht, sorgen Anforderungsanalyse, Architekturverständnis und ein sauberes ER-Modell dafür, dass alle Benutzergruppen zuverlässig mit denselben Daten arbeiten.",
        conceptDiagram: {
          title: "Entwicklungsschritte zur relationalen Datenbank",
          caption: "Von der Anforderungsbeschreibung über das semantische Modell zum Tabellenschema.",
          layout: "layers",
          parts: [
            {
              id: "analyse",
              shortLabel: "Anforderungsanalyse & Sichten",
              title: "Externe Sichten & Datenanalyse",
              summary: "Anforderungen verschiedener Benutzergruppen (z. B. Verkauf, Lager) werden gesammelt und in groben Skizzen strukturiert.",
              example: "Vertrieb braucht Kundendaten und Bestellungen, das Lager braucht Artikelbestand und Lagerort.",
            },
            {
              id: "semantisch",
              shortLabel: "Semantisches Modell (ER)",
              title: "Entity-Relationship-Modell (ERM)",
              summary: "Entitätstypen (Rechtecke), Attribute (Ovale) und Beziehungen (Rauten) mit Kardinalitäten (1:1, 1:n, n:m) bilden den Realitätsausschnitt ab.",
              example: "Kunde (1) — erteilt — (n) Bestellung; Bestellung (n) — enthält — (m) Artikel.",
            },
            {
              id: "relational",
              shortLabel: "Relationales Modell (Tabellen)",
              title: "Abbildungsregeln ins Tabellenschema",
              summary: "Entitätstypen werden Tabellen; 1:n-Beziehungen wandern als Fremdschlüssel auf die n-Seite, n:m-Beziehungen erhalten eine eigene Beziehungstabelle.",
              example: "Bestellposition(BestNr, ArtNr, Menge) löst die n:m-Beziehung zwischen Bestellung und Artikel auf.",
            },
          ],
        },
        html: explain(
          [
            "Die klassische <strong>Drei-Ebenen-Datenbankarchitektur</strong> (ANSI-SPARC) trennt Benutzersichten von der Speicherung: Die <em>externe Ebene</em> stellt jeder Benutzergruppe passende Sichten (Views) bereit, die <em>konzeptionelle Ebene</em> beschreibt das logische Gesamtschema aller Tabellen und Beziehungen, und die <em>interne Ebene</em> regelt die physische Speicherung auf Datenträgern (Dateien, Indizes). So bleiben Anwendungen unabhängig von Speicheränderungen (Datenunabhängigkeit).",
            "Bei der <strong>Datenbankentwicklung</strong> analysierst du zuerst eine Anforderungsbeschreibung und verschaffst dir mit einer Grobskizze einen Überblick über den Datenbestand. Danach erstellst du ein <strong>semantisches Datenmodell</strong> als Entity-Relationship-Diagramm (ERM): Gegenstände werden zu <em>Entitätstypen</em>, ihre Eigenschaften zu <em>Attributen</em> und ihre Zusammenhänge zu <em>Beziehungen</em> mit Kardinalitäten (<code>1:1</code>, <code>1:n</code>, <code>n:m</code>).",
            "Anschließend überträgst du das ERM nach festen <strong>Abbildungsregeln</strong> in das <strong>relationale Modell</strong>: Jeder Entitätstyp wird eine Tabelle mit Primärschlüssel. Bei <code>1:n</code> wandert der Primärschlüssel der 1-Seite als Fremdschlüssel in die Tabelle der n-Seite. Bei <code>n:m</code> entsteht zwingend eine eigene <em>Beziehungstabelle</em> mit beiden Primärschlüsseln als Fremd- und (meist) zusammengesetztem Primärschlüssel.",
          ],
          "Eine Schule verwaltet <code>Schueler</code> und <code>Wahlkurs</code>. Jeder Schüler kann mehrere Wahlkurse besuchen, und jeder Wahlkurs hat mehrere Schüler (<code>n:m</code>). Die Abbildungsregel erzeugt drei Tabellen: <code>Schueler(SNr, Name)</code>, <code>Wahlkurs(WNr, Titel)</code> und <code>Belegung(SNr, WNr, Halbjahr)</code>.",
          "Die Drei-Ebenen-Architektur trennt Sichten (extern), Gesamtschema (konzeptionell) und Speicherung (intern). Im relationalen Modell wird 1:n über einen Fremdschlüssel auf der n-Seite und n:m über eine eigene Beziehungstabelle abgebildet.",
        ),
        rule: "1:n → Fremdschlüssel auf die n-Seite; n:m → eigene Beziehungstabelle; Drei-Ebenen-Architektur = extern, konzeptionell, intern.",
        terms: [
          ["Drei-Ebenen-Architektur", "Extern · Konzeptionell · Intern", "trennt Benutzersichten von Logik und physischer Speicherung"],
          ["Semantisches Modell (ERM)", "Entitätstyp, Attribut, Beziehung, Kardinalität", "grafischer Entwurf unabhängig vom konkreten DBMS"],
          ["Abbildungsregeln", "1:n → FK auf n-Seite; n:m → eigene Tabelle", "Überführung vom ERM ins relationale Modell"],
        ],
        quiz: [
          "Zwischen Kunde (1) und Bestellung (n) besteht eine 1:n-Beziehung. In welcher Tabelle steht der Fremdschlüssel?",
          "In der Tabelle Bestellung (n-Seite) als Verweis auf Kunde.KNr",
          "In der Tabelle Kunde (1-Seite) als Liste aller Bestellnummern",
          "Zwingend in einer zusätzlichen dritten Beziehungstabelle",
          "Bei einer 1:n-Beziehung wandert der Primärschlüssel der 1-Seite (Kunde.KNr) als Fremdschlüssel in die Tabelle der n-Seite (Bestellung).",
        ],
        lab: labArchitekturEr,
        exercises: [
          cases(
            "ebenen-zuordnen",
            [
              cc("Der Vertrieb darf nur Kundennamen und Bestellstatus sehen, nicht aber Gehaltsdaten der Mitarbeitenden. Welche Ebene der Datenbankarchitektur steuert solche Benutzersichten?", "Externe Ebene", ["Interne Ebene", "Konzeptionelle Ebene"], "Benutzergruppenspezifische Ausschnitte heißen Sichten (Views) und liegen auf der externen Ebene.", "Unterscheide Benutzersichten (extern), Gesamtschema (konzeptionell) und Speicherdateien (intern)."),
              cc("Ein Administrator legt einen B-Baum-Index auf der SSD an, um Abfragen zu beschleunigen, ohne Tabellen oder Sichten zu verändern. Welche Ebene betrifft das?", "Interne Ebene", ["Externe Ebene", "Konzeptionelle Ebene"], "Physische Speicherstrukturen und Indizes gehören zur internen Ebene.", "Wo wird festgelegt, wie Daten physisch auf dem Datenträger liegen?"),
            ],
            [
              cc("Ein Krankenhaus möchte, dass jede Ärztin beliebig viele Patientinnen behandelt und jede Patientin von mehreren Ärztinnen betreut werden kann – inklusive Behandlungsdatum. Wie viele Tabellen entstehen minimal im relationalen Modell?", "3 Tabellen (Ärztin, Patientin und Behandlung als Beziehungstabelle)", ["2 Tabellen mit Fremdschlüssel bei Patientin", "1 gemeinsame Tabelle mit Aufzählung aller Ärztinnen"], "Eine n:m-Beziehung mit eigenem Beziehungsattribut (Datum) erfordert eine eigene Beziehungstabelle.", "Bestimme zuerst die Kardinalität zwischen Ärztin und Patientin."),
              cc("In einer Werkstattsituation hat jedes Fahrzeug genau einen Besitzer, aber ein Besitzer kann mehrere Fahrzeuge besitzen. Wo liegt der Fremdschlüssel?", "BesitzerNr als Fremdschlüssel in der Tabelle Fahrzeug", ["FahrzeugNr als Fremdschlüssel in der Tabelle Besitzer", "In einer verpflichtenden dritten Zwischentabelle"], "Besitzer (1) zu Fahrzeug (n): Der Primärschlüssel der 1-Seite wandert auf die n-Seite (Fahrzeug).", "Bestimme 1-Seite und n-Seite der Beziehung."),
            ],
          ),
          cases(
            "entwicklungsschritte",
            [
              cc("In welcher Reihenfolge entsteht eine relationale Datenbank systematisch?", "Anforderungsanalyse → semantisches Modell (ERM) → relationales Modell → Implementierung", ["Implementierung → Anforderungsanalyse → ERM → relationales Modell", "Relationales Modell → physische Indizes → Anforderungsanalyse → ERM"], "Zuerst wird der Sachverhalt analysiert, dann konzeptionell (ERM) und relational modelliert und erst danach im DBMS umgesetzt.", "Erst verstehen, dann abstrahieren, dann in Tabellen übersetzen."),
              cc("Wozu dient eine Grobskizze direkt nach dem Lesen einer Anforderungsbeschreibung?", "Um rasch einen Überblick über beteiligte Datengruppen und ihre Verbindungen zu gewinnen", ["Um bereits SQL-Abfragen auf der Festplatte zu optimieren", "Um den Stromverbrauch des Servers zu berechnen"], "Skizzen helfen in der Analysephase, Entitäten und Beziehungen zu identifizieren, bevor Details festgelegt werden.", "Welches Ziel verfolgt die erste Analysephase?"),
            ],
            [
              cc("Ein Team modelliert eine Bibliothek: Mehrere Exemplare gehören zu genau einem Buchtitel, und jedes Exemplar kann im Laufe der Zeit mehrfach ausgeliehen werden. Welche Struktur bildet das sauber ab?", "Buchtitel (1:n) Exemplar und Ausleihe als Tabelle mit FK ExemplarNr und FK LeserNr", ["Eine einzige Tabelle Buch mit Spalten Leser1, Leser2, Leser3", "Buchtitel (1:1) Leser ohne Exemplartabelle"], "Exemplare hängen per 1:n am Buchtitel; Ausleihen verknüpfen Exemplar und Leser mit Ausleihdatum.", "Zerlege die Anforderungen in einzelne 1:n- und n:m-Beziehungen."),
              cc("Warum wird bei einer 1:n-Beziehung der Fremdschlüssel niemals als Kommaliste auf der 1-Seite gespeichert?", "Weil eine Kommaliste mehrere Werte in einer Zelle bündelt und damit gegen atomare Felder verstößt", ["Weil SQL keine Textfelder speichern kann", "Weil Primärschlüssel nur Zahlen sein dürfen"], "Kommalisten zerstören Abfragen, Indizes und die 1. Normalform; der FK auf der n-Seite speichert genau einen Wert pro Zeile.", "Denke an Atomarität und einfache Verknüpfbarkeit."),
            ],
          ),
        ],
      }),
      buildLesson("db-entwurf", "1", 3, {
        id: "inf12-db-normalformen",
        tracks: ALL_TRACKS,
        lbByPath: { W: "1", T: "2" },
        lehrplan: "Inf12 LB 1 (W, IW, S, ABU, GH · Pflicht) · LB 2 (T · optional): Entwicklung relationaler Datenbanken",
        title: "Normalformen 1–3 und Datenintegrität",
        subtitle: "Tabellen systematisch normalisieren und mit Integritätsbedingungen absichern",
        why: "Erst normalisierte Tabellen zusammen mit klaren Integritätsregeln garantieren, dass keine ungültigen Mengen, doppelten Schlüssel oder verwaisten Bestellungen in die Datenbank gelangen.",
        conceptDiagram: {
          title: "Die Normalformen 1NF bis 3NF",
          caption: "Jede Normalform baut auf der vorherigen auf und schließt eine weitere Fehlerklasse aus.",
          layout: "flow",
          parts: [
            {
              id: "nf1",
              shortLabel: "1. Normalform",
              title: "1. Normalform (Atomarität)",
              summary: "Jedes Attributfeld enthält genau einen unteilbaren (atomaren) Wert; es gibt keine Aufzählungslisten in einer Zelle.",
              example: "Statt „München, 80331“ oder „Switch, Kabel“ eigene Spalten PLZ, Ort und eine Zeile pro Artikel.",
            },
            {
              id: "nf2",
              shortLabel: "2. Normalform",
              title: "2. Normalform (Voll funktional abhängig)",
              summary: "1NF gilt und jedes Nicht-Schlüsselattribut hängt vollständig vom gesamten Primärschlüssel ab – nicht nur von einem Schlüsselteil.",
              example: "In (BestNr, ArtNr, ArtName) hängt ArtName nur von ArtNr ab → auslagern in Tabelle Artikel.",
            },
            {
              id: "nf3",
              shortLabel: "3. Normalform",
              title: "3. Normalform (Keine Transitivität)",
              summary: "2NF gilt und kein Nicht-Schlüsselattribut hängt indirekt (transitiv) über ein anderes Nicht-Schlüsselattribut vom Primärschlüssel ab.",
              example: "In Kunde(KNr, Name, PLZ, Ort) bestimmt PLZ den Ort → auslagern in Tabelle Ort(PLZ, Ort).",
            },
          ],
        },
        html: explain(
          [
            "Die <strong>Normalisierung</strong> prüft ein relationales Schema in drei aufeinander aufbauenden Stufen: In der <strong>1. Normalform (1NF)</strong> darf jede Zelle nur einen einzelnen, atomaren Wert enthalten. In der <strong>2. Normalform (2NF)</strong> muss zusätzlich jedes Nicht-Schlüsselattribut vom <em>gesamten</em> Primärschlüssel voll funktional abhängen (relevant bei zusammengesetzten Schlüsseln). In der <strong>3. Normalform (3NF)</strong> darf schließlich kein Nicht-Schlüsselattribut von einem anderen Nicht-Schlüsselattribut abhängen (keine transitive Abhängigkeit).",
            "Parallel dazu erhöhen <strong>Integritätsbedingungen</strong> die Zuverlässigkeit des Datenbestands: Die <em>Domänenintegrität</em> erzwingt gültige Datentypen und Wertebereiche (z. B. <code>Menge &gt; 0</code>). Die <em>Entitätsintegrität</em> stellt sicher, dass jeder Primärschlüssel eindeutig und niemals leer (<code>NOT NULL</code>) ist. Die <em>referenzielle Integrität</em> garantiert, dass jeder eingetragene Fremdschlüssel als Primärschlüssel in der Zieltabelle existiert.",
          ],
          "In <code>Bestellposition(<u>BestNr</u>, <u>ArtNr</u>, Menge, ArtName)</code> verletzt <code>ArtName</code> die 2NF, weil der Name nur von <code>ArtNr</code> abhängt. In <code>Kunde(<u>KNr</u>, Firma, PLZ, Ort)</code> verletzt <code>Ort</code> die 3NF, weil <code>KNr → PLZ → Ort</code> eine transitive Abhängigkeit bildet.",
          "1NF verlangt atomare Werte, 2NF beseitigt Teilabhängigkeiten von zusammengesetzten Schlüsseln, 3NF beseitigt transitive Abhängigkeiten. Domänen-, Entitäts- und referenzielle Integrität verhindern fehlerhafte Eingaben direkt im DBMS.",
        ),
        rule: "1NF: atomar · 2NF: keine Teilabhängigkeit · 3NF: keine transitive Abhängigkeit · Integrität: Domäne, Entität (PK), Referenz (FK).",
        terms: [
          ["Normalformen 1–3", "1NF (atomar) → 2NF (voll abhängig) → 3NF (nicht transitiv)", "schrittweise Beseitigung von Redundanz"],
          ["Entitätsintegrität", "PK ist eindeutig und NOT NULL", "identifiziert jeden Datensatz sicher"],
          ["Referenzielle Integrität", "Jeder FK verweist auf einen existierenden PK", "verhindert verwaiste Datensätze"],
        ],
        quiz: [
          "In der Tabelle Kunde(KNr, Firma, PLZ, Ort) mit dem Primärschlüssel KNr hängt Ort von PLZ ab. Welche Normalform ist dadurch verletzt?",
          "3. Normalform (transitive Abhängigkeit)",
          "1. Normalform (nicht-atomare Werte)",
          "Keine, die Tabelle befindet sich bereits in der 3. Normalform",
          "Alle Werte sind atomar (1NF) und der PK ist einteilig (2NF), aber KNr → PLZ → Ort ist eine transitive Abhängigkeit und verletzt die 3NF.",
        ],
        lab: labNormalformen,
        exercises: [
          cases(
            "normalform-bestimmen",
            [
              cc("In der Tabelle Kurs(KursNr, Titel, Teilnehmer) steht im Feld Teilnehmer „Anna, Ben, Clara“. Gegen welche Normalform verstößt die Tabelle bereits?", "1. Normalform", ["2. Normalform", "3. Normalform"], "Eine Zelle enthält eine Aufzählung mehrerer Werte statt eines atomaren Einzelwerts.", "Prüfe zuerst, ob alle Felder unteilbare Einzelwerte enthalten."),
              cc("In der Tabelle Note(SchuelerNr, FachNr, Note, FachBezeichnung) bilden (SchuelerNr, FachNr) den Primärschlüssel. Welche Normalform wird durch FachBezeichnung verletzt?", "2. Normalform", ["1. Normalform", "Keine, die Tabelle ist in 3NF"], "FachBezeichnung hängt nur vom Schlüsselteil FachNr ab (Teilabhängigkeit).", "Hängt das Attribut vom ganzen Schlüssel ab oder nur von einem Teil?"),
            ],
            [
              cc("In Artikel(ArtNr, Name, WarengruppeNr, WarengruppenName) ist ArtNr der Primärschlüssel. Welche Zerlegung führt sauber in die 3. Normalform?", "Artikel(ArtNr, Name, FK: WarengruppeNr) und Warengruppe(WarengruppeNr, WarengruppenName)", ["Artikel(ArtNr, Name) ohne Verbindung zur Warengruppe", "Alle vier Spalten zusammen zum Primärschlüssel erklären"], "WarengruppenName hängt transitiv über WarengruppeNr von ArtNr ab und wird in eine eigene Tabelle ausgelagert.", "Identifiziere die transitive Kette PK → B → C."),
              cc("Warum ist eine Tabelle in 1NF mit einteiligem Primärschlüssel automatisch bereits in der 2. Normalform?", "Weil ein einteiliger Schlüssel keine echten Teilschlüssel besitzt, von denen Attribute abhängen könnten", ["Weil 2NF nur für Textspalten gilt", "Weil einteilige Schlüssel automatisch jede transitive Abhängigkeit verhindern"], "Teilabhängigkeiten können nur bei zusammengesetzten Primärschlüsseln entstehen; transitive Abhängigkeiten (3NF) sind dennoch zu prüfen.", "Überlege, was eine Teilabhängigkeit überhaupt voraussetzt."),
            ],
          ),
          cases(
            "integritaet-waehlen",
            [
              cc("Ein Mitarbeiter will eine Bestellung mit der Kundennummer K999 speichern, doch K999 existiert in der Tabelle Kunde nicht. Welche Integritätsbedingung weist das ab?", "Referenzielle Integrität", ["Domänenintegrität", "Entitätsintegrität"], "Referenzielle Integrität verlangt, dass jeder Fremdschlüssel auf einen vorhandenen Primärschlüssel verweist.", "Hier geht es um einen Verweis zwischen zwei Tabellen."),
              cc("Im Feld Bestellmenge darf keine negative Zahl eingetragen werden (CHECK Menge > 0). Welche Integritätsart ist das?", "Domänenintegrität", ["Referenzielle Integrität", "Entitätsintegrität"], "Domänenintegrität prüft Datentyp und erlaubten Wertebereich einzelner Spalten.", "Welche Regel prüft Wertebereiche einzelner Attribute?"),
            ],
            [
              cc("Eine Tabelle erlaubt versehentlich zwei Kunden mit derselben Kundennummer K12 oder eine Zeile mit leerem Primärschlüssel. Welche Regel wurde nicht durchgesetzt?", "Entitätsintegrität", ["Domänenintegrität", "Referenzielle Integrität"], "Entitätsintegrität fordert Eindeutigkeit und NOT NULL für jeden Primärschlüssel.", "Welche Integritätsregel schützt den Primärschlüssel selbst?"),
              cc("Beim Löschen eines Kunden sollen zugehörige Rechnungen aus steuerrechtlichen Gründen nicht stillschweigend gelöscht werden. Welche Einstellung der referenziellen Integrität passt?", "Löschweitergabe sperren (RESTRICT / NO ACTION), solange noch Rechnungen verweisen", ["Referenzielle Integrität komplett abschalten", "Kundennummer in allen Rechnungen auf NULL oder einen Zufallswert setzen"], "RESTRICT schützt verknüpfte Belege zuverlässig vor versehentlichem Löschen.", "Wie verhindert das DBMS das Löschen eines noch referenzierten Datensatzes?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "db-sql",
    stageNumber: 2,
    module: "2",
    title: "Implementierung und Nutzung relationaler Datenbanken",
    subtitle: "Tabellen anlegen, Daten filtern, verknüpfen und auswerten",
    icon: STAGE_ICONS.dbSql,
    badgeTitle: "SQL & Abfragen",
    hours: 16,
    lbByPath: { W: "2", T: "3" },
    compulsoryPaths: ["W"],
    lehrplanLabel: "ca. 16 Std. · Pflicht (W, IW, S, ABU, GH) · optional (T)",
    lessons: [
      buildLesson("db-sql", "2", 1, {
        id: "inf12-sql-tabellen-select",
        tracks: ALL_TRACKS,
        lbByPath: { W: "2", T: "3" },
        lehrplan: "Inf12 LB 2 (W, IW, S, ABU, GH · Pflicht) · LB 3 (T · optional): Implementierung und Nutzung relationaler Datenbanken",
        title: "Tabellen anlegen und einfache Abfragen",
        subtitle: "Vom Modell in die Datenbanksoftware und gezielte SELECT-Abfragen mit Kriterien",
        why: "Erst wenn Tabellen, Datentypen, Beziehungen und SQL-Abfragen sauber implementiert sind, liefert eine Datenbank schnelle und verlässliche Antworten auf Alltagsfragen.",
        conceptDiagram: {
          title: "Aufbau einer einfachen SQL-Abfrage",
          caption: "Projektion (Spalten), Selektion (Zeilen) und Sortierung arbeiten zusammen.",
          layout: "flow",
          parts: [
            {
              id: "select",
              shortLabel: "SELECT (Projektion)",
              title: "Spalten & berechnete Felder wählen",
              summary: "SELECT legt fest, welche Attribute oder Formeln (z. B. Menge * Preis AS Umsatz) im Ergebnis erscheinen.",
              example: "SELECT BestNr, Kunde, Menge * Preis AS Umsatz",
            },
            {
              id: "where",
              shortLabel: "WHERE (Selektion)",
              title: "Zeilen mit Kriterien & Parametern filtern",
              summary: "WHERE filtert Datensätze anhand von Vergleichen (=, >=, LIKE), logischen Verknüpfungen (AND, OR) oder Parametern.",
              example: "WHERE Ort = 'München' AND Menge * Preis >= 300",
            },
            {
              id: "order",
              shortLabel: "ORDER BY (Sortierung)",
              title: "Ergebnisse ordnen",
              summary: "ORDER BY sortiert die Treffer aufsteigend (ASC) oder absteigend (DESC) nach einer oder mehreren Spalten.",
              example: "ORDER BY Umsatz DESC",
            },
          ],
        },
        html: explain(
          [
            "Um ein entworfenes Datenbankmodell in einer <strong>Datenbanksoftware</strong> (z. B. LibreOffice Base, SQLite oder Access) umzusetzen, legst du zuerst alle Tabellen mit passenden Datentypen (Ganzzahl, Dezimalzahl, Text, Datum), Primärschlüsseln und Beziehungen (Fremdschlüssel mit referenzieller Integrität) an. Erst danach werden Datensätze eingegeben – immer zuerst auf der 1-Seite (z. B. <code>Kunde</code>), dann auf der n-Seite (z. B. <code>Bestellung</code>).",
            "Mit einer standardisierten Abfragesprache (<strong>SQL</strong>) gewinnst du zielgerichtet Informationen: <code>SELECT</code> bestimmt die Spalten (Projektion), <code>FROM</code> nennt die Tabelle, <code>WHERE</code> filtert die Zeilen nach Kriterien oder Parametern (Selektion), und <code>ORDER BY</code> sortiert das Ergebnis (<code>ASC</code> aufsteigend, <code>DESC</code> absteigend).",
            "Du kannst direkt in <code>SELECT</code> Formeln wie <code>Menge * Preis AS Umsatz</code> berechnen und Bedingungen mit <code>AND</code> (beide gelten) oder <code>OR</code> (mindestens eine gilt) kombinieren.",
          ],
          "<pre>SELECT BestNr, Kunde, Menge * Preis AS Umsatz\nFROM Bestellung\nWHERE Ort = 'München' AND Menge * Preis &gt;= 300\nORDER BY Umsatz DESC;</pre>In der Werkstatt unten erfüllen aus den 6 Beispielbestellungen BestNr 101 (360 €) und 106 (360 €) beide Kriterien; BestNr 103 (96 €) fällt wegen des Mindestumsatzes heraus.",
          "Beim Implementieren zuerst 1-Seiten-Tabellen, Beziehungen und dann Daten anlegen. Einfache SQL-Abfragen folgen der Struktur SELECT … FROM … WHERE … ORDER BY ….",
        ),
        rule: "Implementierungsreihenfolge: erst Tabellen & Beziehungen, dann 1-Seiten-Daten, dann n-Seiten-Daten. Abfrage: SELECT – FROM – WHERE – ORDER BY.",
        terms: [
          ["Projektion (SELECT)", "Auswahl bestimmter Spalten oder Formeln", "blendet irrelevante Attribute aus"],
          ["Selektion (WHERE)", "Auswahl passender Zeilen nach Kriterien", "arbeitet mit =, <, >=, AND, OR, LIKE und Parametern"],
          ["Parameterabfrage", "Kriterium wird erst beim Ausführen abgefragt", "z. B. Ort als variable Benutzereingabe"],
        ],
        quiz: [
          "In welcher Reihenfolge müssen Datensätze bei aktiver referenzieller Integrität in Kunde (1) und Bestellung (n) eingegeben werden?",
          "Zuerst der Kunde in Kunde, danach seine Bestellungen in Bestellung",
          "Zuerst die Bestellungen in Bestellung, danach der Kunde in Kunde",
          "Die Reihenfolge spielt bei aktiver referenzieller Integrität keine Rolle",
          "Die referenzielle Integrität prüft beim Speichern einer Bestellung sofort, ob die angegebene Kundennummer bereits in Kunde existiert.",
        ],
        lab: labSqlSelect,
        exercises: [
          exSqlUmsatzRechnen,
          exSqlSelectKeyword,
        ],
      }),
      buildLesson("db-sql", "2", 2, {
        id: "inf12-sql-join-aggregation",
        tracks: ALL_TRACKS,
        lbByPath: { W: "2", T: "3" },
        lehrplan: "Inf12 LB 2 (W, IW, S, ABU, GH · Pflicht) · LB 3 (T · optional): Implementierung und Nutzung relationaler Datenbanken",
        title: "Komplexe Abfragen: Joins, Funktionen und Aktionen",
        subtitle: "Tabellen verknüpfen, Kennzahlen gruppieren und Daten mit Aktionsabfragen ändern",
        why: "Aussagekräftige Auswertungen wie ‚Umsatz pro Standort‘ oder ‚Preisanpassung einer Warengruppe‘ verknüpfen mehrere Tabellen und nutzen Aggregatfunktionen sowie Aktionsabfragen.",
        conceptDiagram: {
          title: "Bausteine komplexer SQL-Abfragen",
          caption: "Verknüpfung, Gruppierung und gezielte Änderung erweitern einfache Abfragen.",
          layout: "flow",
          parts: [
            {
              id: "join",
              shortLabel: "JOIN (Verknüpfung)",
              title: "Tabellen über Schlüssel verbinden",
              summary: "INNER JOIN führt Zeilen zweier Tabellen zusammen, wenn Fremd- und Primärschlüssel übereinstimmen.",
              example: "FROM Kunde k INNER JOIN Bestellung b ON k.KNr = b.KNr",
            },
            {
              id: "group",
              shortLabel: "GROUP BY & HAVING",
              title: "Aggregieren und Gruppen filtern",
              summary: "SUM, COUNT, AVG, MIN und MAX fassen Gruppen zusammen; HAVING filtert anschließend nach dem Gruppenergebnis.",
              example: "GROUP BY k.Ort HAVING SUM(p.Menge * a.Preis) >= 700",
            },
            {
              id: "action",
              shortLabel: "Aktionsabfragen",
              title: "INSERT, UPDATE und DELETE",
              summary: "Aktionsabfragen fügen Datensätze ein, ändern Werte gezielt oder löschen ausgewählte Zeilen (immer mit WHERE absichern!).",
              example: "UPDATE Artikel SET Preis = Preis * 1.10 WHERE Kategorie = 'Netzwerk'",
            },
          ],
        },
        html: explain(
          [
            "Weil normalisierte Datenbanken Informationen auf mehrere Tabellen aufteilen, kombiniert ein <strong>JOIN</strong> die zusammengehörigen Datensätze anhand von Primär- und Fremdschlüssel wieder – ohne Redundanz zu erzeugen. Fehlt die Verknüpfungsbedingung (<code>ON</code>), entsteht ein riesiges kartesisches Produkt aller Zeilenkombinationen.",
            "Für Kennzahlen nutzt du <strong>Aggregatfunktionen</strong> wie <code>COUNT(*)</code> (Anzahl), <code>SUM()</code> (Summe), <code>AVG()</code> (Durchschnitt), <code>MIN()</code> und <code>MAX()</code>. Mit <code>GROUP BY</code> bildest du Gruppen (z. B. nach Ort oder Kategorie). Wichtig für Klausuren: <code>WHERE</code> filtert einzelne Zeilen <em>vor</em> der Gruppierung, <code>HAVING</code> filtert die fertigen Gruppen <em>nach</em> der Aggregation.",
            "<strong>Aktionsabfragen</strong> verändern den Datenbestand dauerhaft: <code>INSERT INTO</code> fügt Zeilen ein, <code>UPDATE … SET … WHERE …</code> aktualisiert gezielt Werte, und <code>DELETE FROM … WHERE …</code> löscht Datensätze. Vor jeder Aktualisierungs- oder Löschabfrage prüfst du die <code>WHERE</code>-Bedingung am besten zuerst mit <code>SELECT</code>.",
          ],
          "<pre>SELECT k.Ort, COUNT(*) AS Anzahl,\n       SUM(p.Menge * a.Preis) AS Umsatz\nFROM Kunde k\nINNER JOIN Bestellung b ON k.KNr = b.KNr\nINNER JOIN Position p ON b.BestNr = p.BestNr\nINNER JOIN Artikel a ON p.ArtNr = a.ArtNr\nGROUP BY k.Ort\nHAVING SUM(p.Menge * a.Preis) &gt;= 700;</pre>Für München (360 € + 96 € + 360 € = 816 €) und Nürnberg (780 €) greift <code>HAVING &gt;= 700</code>; Augsburg (450 € + 180 € = 630 €) wird ausgeblendet.",
          "JOIN verbindet Tabellen über PK = FK; GROUP BY bildet Gruppen für SUM/COUNT/AVG; WHERE filtert Zeilen vorab, HAVING filtert Gruppen danach; UPDATE/DELETE immer mit WHERE absichern.",
        ),
        rule: "JOIN über PK = FK; WHERE filtert Einzelzeilen vor GROUP BY, HAVING filtert Aggregatgruppen danach; Aktionsabfragen (UPDATE/DELETE) stets mit WHERE.",
        terms: [
          ["INNER JOIN", "Verknüpfung über ON TabelleA.PK = TabelleB.FK", "liefert alle zueinander passenden Paare"],
          ["GROUP BY / HAVING", "Gruppierung und Filter auf Aggregatwerte", "HAVING steht immer nach GROUP BY"],
          ["Aktionsabfragen", "INSERT, UPDATE, DELETE", "verändern Tabelleninhalte direkt"],
        ],
        quiz: [
          "Worin liegt der Unterschied zwischen WHERE und HAVING in einer SQL-Abfrage mit GROUP BY?",
          "WHERE filtert einzelne Datensätze vor dem Gruppieren, HAVING filtert fertige Gruppen nach der Aggregation",
          "HAVING darf nur bei Textspalten verwendet werden, WHERE nur bei Zahlen",
          "Beide Klauseln sind austauschbar und liefern immer exakt dasselbe Ergebnis",
          "Einzelzeilenbedingungen gehören in WHERE; Bedingungen auf Aggregatfunktionen wie SUM(...) >= 700 gehören in HAVING.",
        ],
        lab: labSqlJoinAgg,
        exercises: [
          cases(
            "join-having-faelle",
            [
              cc("Du willst alle Kategorien anzeigen, deren durchschnittlicher Artikelpreis über 150 € liegt. Welche Klausel-Kombination ist korrekt?", "GROUP BY Kategorie HAVING AVG(Preis) > 150", ["WHERE AVG(Preis) > 150 GROUP BY Kategorie", "ORDER BY Kategorie WHERE AVG(Preis) > 150"], "Aggregatfunktionen wie AVG dürfen als Gruppenfilter nicht in WHERE stehen, sondern gehören in HAVING nach GROUP BY.", "Denke an die Ausführungsreihenfolge: WHERE → GROUP BY → HAVING."),
              cc("Bei einer Abfrage über 10 Kunden und 50 Bestellungen liefert das Ergebnis plötzlich 500 Zeilen. Was wurde wahrscheinlich vergessen?", "Die Verknüpfungsbedingung (JOIN … ON Kunde.KNr = Bestellung.KNr)", ["Das Schlüsselwort ORDER BY", "Eine SUM-Funktion im SELECT-Teil"], "Ohne JOIN-Bedingung entsteht das kartesische Produkt (10 · 50 = 500 Kombinationen).", "Rechne 10 · 50 – welches Phänomen erzeugt jede mögliche Paarung?"),
            ],
            [
              cc("Eine Mitarbeiterin führt versehentlich <code>UPDATE Artikel SET Preis = Preis * 1.05;</code> ohne WHERE-Klausel aus. Was passiert?", "Die Preise sämtlicher Artikel in der gesamten Tabelle werden um 5 % erhöht", ["Es entsteht ein Syntaxfehler und nichts wird geändert", "Es wird automatisch nur der erste Datensatz geändert"], "Ohne WHERE wirkt UPDATE auf jede Zeile der Tabelle – deshalb vorab immer mit SELECT prüfen.", "Auf welche Zeilen wirkt eine Aktionsabfrage ohne Filter?"),
              cc("Du willst für das Jahr 2026 den Umsatz pro Kunde berechnen, aber nur Kunden mit mehr als 2 Bestellungen ausgeben. Wo stehen Jahresfilter und Bestellanzahl-Filter?", "Jahr = 2026 in WHERE, COUNT(*) > 2 in HAVING nach GROUP BY KNr", ["Beide Bedingungen gemeinsam in WHERE", "Beide Bedingungen gemeinsam in HAVING ohne GROUP BY"], "Das Jahr ist ein Einzelzeilenmerkmal (WHERE), die Bestellanzahl pro Kunde ein Gruppenmerkmal (HAVING).", "Trenne Einzelzeilenkriterium von Gruppenkriterium."),
            ],
          ),
          exSqlJoinKeyword,
        ],
      }),
    ],
  },
  {
    id: "db-management",
    stageNumber: 3,
    module: "3",
    title: "Datenmanagement in relationalen Datenbanken",
    subtitle: "Ergonomische Formulare, Druckausgaben und Praxiseinsatz bewerten",
    icon: STAGE_ICONS.dbManagement,
    badgeTitle: "Datenmanagement",
    hours: 16,
    lbByPath: { W: "3", T: "4" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 16 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("db-management", "3", 1, {
        id: "inf12-db-formulare-navigation",
        tracks: ALL_TRACKS,
        lbByPath: { W: "3", T: "4" },
        lehrplan: "Inf12 LB 3 (W, IW, S, ABU, GH · optional) · LB 4 (T · optional): Datenmanagement in relationalen Datenbanken",
        title: "Ergonomische Formulare und Navigation",
        subtitle: "Benutzeroberflächen mit Haupt-/Unterformularen und sicherer Navigation planen",
        why: "Im Arbeitsalltag arbeiten Sachbearbeitende nicht direkt in rohen Tabellen oder SQL-Fenstern, sondern in übersichtlichen Formularen, die Eingabefehler von vornherein abfangen.",
        conceptDiagram: {
          title: "Aufbau einer benutzerfreundlichen Datenbankoberfläche",
          caption: "Navigation, Hauptformular und Unterformular greifen wie Zahnräder ineinander.",
          layout: "hub",
          parts: [
            {
              id: "nav",
              shortLabel: "Startnavigation",
              title: "Klare Navigation (Startformular)",
              summary: "Ein Übersichtsformular mit sprechenden Schaltflächen führt direkt zu Kunden, Bestellungen und Berichten, ohne technische Tabellennamen zu zeigen.",
              example: "Schaltflächen „Kunden verwalten“, „Neue Bestellung“, „Rechnung drucken“.",
            },
            {
              id: "haupt",
              shortLabel: "Hauptformular (1-Seite)",
              title: "Hauptformular mit Eingabehilfen",
              summary: "Zeigt genau einen Stammdatensatz mit sinnvoller Tab-Reihenfolge, Feldgruppierung und Kombinationsfeldern für Fremdschlüssel.",
              example: "Kundenmaske mit Auswahlliste für Zahlungsart statt nackter ID-Nummer.",
            },
            {
              id: "unter",
              shortLabel: "Unterformular (n-Seite)",
              title: "Verknüpftes Unterformular",
              summary: "Listet alle zugehörigen n-Seiten-Datensätze direkt im Kontext des aktuellen Hauptdatensatzes und setzt den Fremdschlüssel automatisch.",
              example: "Alle Bestellungen von Berger GmbH direkt unter den Kundenstammdaten.",
            },
          ],
        },
        html: explain(
          [
            "<strong>Formulare</strong> bilden die grafische Benutzeroberfläche für die tägliche Datenpflege (Eingeben, Suchen, Ändern). Sie stützen sich auf Tabellen oder vorbereitete Abfragen und blenden technische Details wie künstliche Schlüsselnummern weitgehend aus.",
            "Bei einer <code>1:n</code>-Beziehung (z. B. <code>Kunde</code> zu <code>Bestellung</code>) ist die Kombination aus <strong>Hauptformular</strong> (1-Seite) und eingebettetem <strong>Unterformular</strong> (n-Seite) ideal: Beim Blättern zum nächsten Kunden aktualisiert die Datenbanksoftware automatisch die zugehörigen Bestellungen und übernimmt bei neuen Positionen den richtigen Fremdschlüssel.",
            "Für gute <strong>Softwareergonomie</strong> sorgen logische Gruppierungen, eine nachvollziehbare Tabulator-Reihenfolge, <strong>Kombinationsfelder</strong> (Dropdowns mit Klartext statt ID-Zahlen), Pflichtfeld-Hinweise und eine zentrale <strong>Navigation</strong> über ein Startformular (Schaltflächen statt roher Objektliste).",
          ],
          "Statt in <code>tbl_Bestellung</code> die Kundennummer <code>K01</code> auswendig einzutippen, wählt die Sachbearbeiterin im Kombinationsfeld „Berger GmbH (München)“. Intern speichert das Formular den zugehörigen Fremdschlüssel <code>K01</code> – Tippfehler sind ausgeschlossen.",
          "Ergonomische Datenbankoberflächen nutzen Haupt-/Unterformulare für 1:n-Beziehungen, Kombinationsfelder für Fremdschlüssel und ein klares Startformular zur Navigation.",
        ),
        rule: "Haupt-/Unterformulare bilden 1:n-Beziehungen übersichtlich ab; Kombinationsfelder schützen vor Fremdschlüssel-Tippfehlern; Startformulare strukturieren die Navigation.",
        terms: [
          ["Haupt- und Unterformular", "1-Seite oben, verknüpfte n-Seite eingebettet", "synchronisiert Datensätze automatisch über PK = FK"],
          ["Kombinationsfeld", "Auswahlliste zeigt Klartext, speichert ID", "verhindert ungültige Fremdschlüssel"],
          ["Navigationsformular", "Zentrale Startseite mit Aktionsschaltflächen", "ersetzt die technische Tabellenansicht im Betrieb"],
        ],
        quiz: [
          "Warum ist ein Kombinationsfeld für die Artikelauswahl in einem Bestellformular einem freien Textfeld für ArtNr überlegen?",
          "Es zeigt verständlichen Klartext an und verhindert ungültige Fremdschlüssel-Tippfehler",
          "Es ersetzt die Primärschlüssel-Spalte in der Tabelle Artikel komplett",
          "Es verkleinert die Datenbankdatei um exakt 50 %",
          "Nutzer wählen den lesbaren Artikelnamen, während das Formular sicher den passenden Fremdschlüssel speichert.",
        ],
        lab: labFormulareNavigation,
        exercises: [
          cases(
            "formular-planung",
            [
              cc("In einer Vereinsdatenbank soll zu jedem Mitglied sofort die Liste aller ausgeliehenen Geräte angezeigt und gepflegt werden. Welche Formularstruktur passt?", "Hauptformular Mitglied mit verknüpftem Unterformular Ausleihe", ["Zwei völlig getrennte Tabellen ohne Verknüpfung", "Ein statischer Druckbericht statt eines Formulars"], "Haupt- und Unterformular bilden die 1:n-Beziehung direkt auf einem Bildschirm ab.", "Welcher Formulartyp verknüpft 1-Seite und n-Seite sichtbar?"),
              cc("Warum greift ein Formular oft auf eine Abfrage statt direkt auf eine einzelne Tabelle zu?", "Weil eine Abfrage Daten aus mehreren Tabellen verbinden, sortieren und berechnen kann", ["Weil Tabellen in Formularen grundsätzlich schreibgeschützt sind", "Weil Abfragen keine Primärschlüssel benötigen"], "Abfragen bereiten Daten (z. B. Artikelname + Einzelpreis · Menge) bereits passend für die Maske auf.", "Welchen Mehrwert bietet eine Abfrage als Grundlage?"),
            ],
            [
              cc("Beim Testen eines neuen Eingabeformulars springt der Cursor beim Drücken der Tab-Taste wirr zwischen Kopfzeile, Fußbereich und Mitte hin und her. Welcher Ergonomiemangel liegt vor?", "Unlogische Aktivierreihenfolge (Tab-Index) der Eingabefelder", ["Verletzung der 3. Normalform in der Tabelle", "Fehlende Verschlüsselung der Netzwerkverbindung"], "Eine saubere Tab-Reihenfolge von oben nach unten (bzw. links nach rechts) beschleunigt Tastatureingaben und senkt Ermüdung.", "Was steuert die Bewegung des Eingabefokus bei der Tab-Taste?"),
              cc("Ein kleines Unternehmen möchte, dass Praktikantinnen nur Bestellungen erfassen, aber versehentlich keine Tabellenstrukturen ändern können. Welche Maßnahme im Datenmanagement hilft direkt?", "Ein Startformular als Navigation einrichten und direkte Tabellenansichten ausblenden", ["Allen Nutzerinnen die SQL-Konsole als Startbildschirm öffnen", "Die Beziehungen zwischen den Tabellen entfernen"], "Eine geführte Formular-Navigation schützt Struktur und Daten vor Bedienfehlern.", "Wie führst du Endnutzer sicher durch eine Datenbankanwendung?"),
            ],
          ),
          cases(
            "navigation-ergonomie",
            [
              cc("Welche Information sollte eine Schaltfläche in der Datenbank-Navigation tragen?", "Eindeutige Handlungsbeschriftung wie „Neue Bestellung anlegen“", ["Technischer Objektname wie „frm_bst_02_neu“", "Nur eine Zahl ohne Erklärung"], "Klare Fachbegriffe machen die Anwendung selbsterklärend.", "Was versteht eine Anwenderin ohne IT-Handbuch sofort?"),
              cc("Welche Eingabeprüfung gehört direkt an ein Formularfeld für die Bestellmenge?", "Gültigkeitsregel (z. B. ganze Zahl >= 1) mit verständlicher Fehlermeldung", ["Freie Texteingabe ohne jede Prüfung", "Automatisches Überschreiben leerer Felder mit 999"], "Prüfregeln und klare Hinweise verhindern Fehlbuchungen noch vor dem Speichern.", "Wie reagiert ein ergonomisches Formular auf ungültige Werte?"),
            ],
            [
              cc("Ein Unterformular zeigt Bestellungen an, aber beim Wechsel zum nächsten Kunden bleiben immer dieselben Bestellungen stehen. Welche Eigenschaft fehlt?", "Die Verknüpfung zwischen Haupt- und Unterformular über KNr (Master-/Detail-Feld)", ["Die Sortierung nach Artikelname", "Ein farbiges Firmenlogo im Formularkopf"], "Ohne gesetzte Verknüpfungsfelder synchronisiert das Unterformular nicht mit dem aktuellen Hauptdatensatz.", "Wie weiß das Unterformular, welche Zeilen zum aktuellen Hauptdatensatz gehören?"),
              cc("In einer Schule arbeiten zwei Gruppen an Datenbankformularen und vergleichen ihre Entwürfe. Was kennzeichnet eine konstruktive Praxisbewertung?", "Kriteriengeleitetes Prüfen (Übersichtlichkeit, Fehlerschutz, Klickzahl) mit konkreten, wertschätzenden Verbesserungsvorschlägen", ["Reine Geschmacksurteile über Farben ohne Testaufgaben", "Ausschließlich die Anzahl der Tabellen zählen"], "Eine fachliche Rückmeldung stützt sich auf echte Arbeitsabläufe und benennt Stärken sowie konkrete Optimierungen.", "Welche Kriterien zählen beim Praxiseinsatz?"),
            ],
          ),
        ],
      }),
      buildLesson("db-management", "3", 2, {
        id: "inf12-db-berichte-optimierung",
        tracks: ALL_TRACKS,
        lbByPath: { W: "3", T: "4" },
        lehrplan: "Inf12 LB 3 (W, IW, S, ABU, GH · optional) · LB 4 (T · optional): Datenmanagement in relationalen Datenbanken",
        title: "Berichte, Druckausgaben und Praxisbewertung",
        subtitle: "Rechnungen und Auswertungen klar gliedern und Lösungen kriteriengeleitet optimieren",
        why: "Rechnungen, Lieferscheine und Umsatzberichte verlassen das Unternehmen als offizielle Dokumente – sie müssen übersichtlich, rechnerisch korrekt und ohne manuelle Nacharbeit druckbar sein.",
        conceptDiagram: {
          title: "Bereiche eines Datenbankberichts",
          caption: "Kopf, Detailbereich und Fuß strukturieren jede professionelle Druckausgabe.",
          layout: "layers",
          parts: [
            {
              id: "kopf",
              shortLabel: "Berichts- & Gruppenkopf",
              title: "Kopf- und Gruppenbereich",
              summary: "Enthält Dokumenttitel, Datum, Seitennummer sowie im Gruppenkopf gemeinsame Angaben (z. B. Kundenanschrift, Rechnungsnummer).",
              example: "Rechnung Nr. 2026-041 für Berger GmbH, München.",
            },
            {
              id: "detail",
              shortLabel: "Detailbereich",
              title: "Detailbereich (Einzelpositionen)",
              summary: "Wird für jede Zeile der zugrunde liegenden Abfrage wiederholt und zeigt Menge, Bezeichnung, Einzelpreis und Positionsbetrag.",
              example: "Pos 1: Switch 24P (360,00 €), Pos 2: Patchkabel (96,00 €).",
            },
            {
              id: "fuss",
              shortLabel: "Gruppen- & Berichtsfuß",
              title: "Summen- und Abschlussbereich",
              summary: "Berechnet automatisch Zwischen- und Gesamtsummen (Netto, USt, Brutto) über Aggregatfunktionen direkt aus den Detailzeilen.",
              example: "Netto 456,00 € + 19 % USt 86,64 € = Brutto 542,64 €.",
            },
          ],
        },
        html: explain(
          [
            "Während Formulare für die interaktive Dateneingabe gedacht sind, erzeugen <strong>Berichte</strong> (Reports) anwendungsorientierte <strong>Druckausgaben</strong> wie Rechnungen, Bestellübersichten oder Inventarlisten. Grundlage ist meist eine vorbereitete Abfrage, die Tabellen verknüpft und Positionswerte bereits berechnet.",
            "Ein übersichtlicher Bericht gliedert sich in klare Bereiche: <em>Berichtskopf</em> (Titel, Briefkopf), <em>Seitenkopf/-fuß</em> (Spaltenüberschriften, Seitenzahl), <em>Gruppenkopf</em> (z. B. je Kunde oder Rechnung), <em>Detailbereich</em> (die einzelnen Positionen) und <em>Gruppen-/Berichtsfuß</em> für berechnete Summen (Netto, Umsatzsteuer, Brutto).",
            "Im letzten Schritt optimierst du das <strong>Datenmanagement</strong> durch kritischen Vergleich: Prüfe erstellte Datenbanklösungen anhand echter Praxiskriterien – Korrektheit der Zahlen, Lesbarkeit ohne abgeschnittene Spalten, geringer Pflegeaufwand, Schutz vor Fehleingaben – und gib im Team klare, wertschätzende Rückmeldung.",
          ],
          "Eine Kundenrechnung für Berger GmbH basiert auf einer Abfrage mit zwei Positionen: 2 · 180,00 € = 360,00 € und 12 · 8,00 € = 96,00 €. Der Gruppenfuß bildet automatisch 456,00 € netto, 86,64 € Umsatzsteuer (19 %) und 542,64 € brutto.",
          "Berichte bereiten Abfragen druckfertig mit Kopf-, Detail- und Summenbereichen auf. Gute Lösungen werden anhand von Praxiskriterien geprüft, verglichen und gezielt optimiert.",
        ),
        rule: "Berichte trennen Berichts-/Gruppenkopf, Detailzeilen und Summenfuß; Grundlage sind verknüpfte Abfragen; Praxisbewertung prüft Korrektheit, Übersichtlichkeit und Wartbarkeit.",
        terms: [
          ["Bericht (Report)", "Formatierte Druckausgabe auf Abfragebasis", "für Rechnungen, Lieferscheine, Auswertungen"],
          ["Gruppierung im Bericht", "Zusammenfassen nach Kunde, Datum oder Kategorie", "verhindert Wiederholung von Kopfdaten je Zeile"],
          ["Praxiskriterien", "Korrektheit, Lesbarkeit, Fehlerschutz, Pflegeaufwand", "Maßstab für Vergleich und wertschätzendes Feedback"],
        ],
        quiz: [
          "In welchem Bereich eines Rechnungsberichts wird die Gesamtsumme aller Positionen eines Kunden berechnet?",
          "Im Gruppenfuß des Kunden (oder Berichtsfuß bei Einzelrechnung)",
          "Im Detailbereich in jeder einzelnen Positionszeile erneut",
          "Im Seitenkopf über den Spaltenüberschriften",
          "Aggregierte Summen stehen im Gruppenfuß direkt unterhalb der zugehörigen Detailzeilen.",
        ],
        lab: labBerichteOptimierung,
        exercises: [
          exRechnungBrutto,
          cases(
            "bericht-praxis",
            [
              cc("In einer gedruckten Umsatzliste taucht der Firmenname des Kunden in jeder der 15 Artikelzeilen erneut auf und Zahlen sind linksbündig statt rechtsbündig ausgerichtet. Wie optimierst du den Bericht?", "Nach Kunde gruppieren (Name einmal in den Gruppenkopf) und Beträge rechtsbündig mit einheitlicher Nachkommastelle formatieren", ["Alle Artikel in eine einzige Textzelle zusammenkopieren", "Den Bericht als unformatierte CSV-Rohdatei an den Kunden senden"], "Gruppierung schafft Übersicht, rechtsbündige Währungsformate erleichtern das Vergleichen von Beträgen.", "Wie gliederst du wiederkehrende Kopfdaten und Zahlenkolonnen sauber?"),
              cc("Warum sollte der Gesamtbetrag einer Rechnung im Bericht berechnet und nicht zusätzlich als fester Wert in der Tabelle gespeichert werden?", "Weil sich berechnete Summen bei Änderungen automatisch aktualisieren und keine Inkonsistenz entsteht", ["Weil Datenbanken keine Kommazahlen speichern können", "Weil Berichte keine Tabellenfelder lesen dürfen"], "Gespeicherte Summen veralten leicht, sobald eine Positionsmenge korrigiert wird.", "Denke an Redundanz und Aktualität."),
            ],
            [
              cc("Beim Vergleich zweier Schülerlösungen hat Lösung A zwar ein aufwendiges Design, zeigt aber in der Rechnung rohe Artikelnummern ohne Namen und falsche Summen; Lösung B ist schlicht, nutzt aber eine JOIN-Abfrage und korrekte Gruppenfüße. Wie fällt das Praxisurteil aus?", "Lösung B ist praxistauglicher, weil fachliche Korrektheit und Verständlichkeit Vorrang vor Dekoration haben; Lösung A sollte zuerst Datenquelle und Summen korrigieren", ["Lösung A ist besser, weil Farben im Kundenkontakt wichtiger sind als korrekte Beträge", "Beide Lösungen sind gleichwertig"], "Im Praxiseinsatz sind Datenkorrektheit und Lesbarkeit unverzichtbare Grundbedingungen.", "Gewichte fachliche Korrektheit gegenüber rein visueller Dekoration."),
              cc("Du gibst einer Mitschülerin Rückmeldung zu ihrem Datenbankbericht. Welche Formulierung ist fachlich hilfreich und wertschätzend?", "„Die Gruppierung nach Kunden ist sehr übersichtlich. Wenn du die Spalte Artikelname etwas verbreiterst und im Gruppenfuß =SUMME([Betrag]) ergänzt, sind alle Beträge vollständig lesbar.“", ["„Dein Bericht ist komplett unbrauchbar.“", "„Alles super!“, obwohl die Gesamtsumme fehlt"], "Wertschätzendes Feedback benennt Gelungenes und gibt konkrete, umsetzbare Hinweise für offene Mängel.", "Was macht konstruktive Kritik im Team aus?"),
            ],
          ),
        ],
      }),
    ],
  },
];
