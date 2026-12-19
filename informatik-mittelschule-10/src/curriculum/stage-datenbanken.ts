import type { SqlJsStatic } from "sql.js";
import { createDatabaseLabs } from "../lab/database-labs";
import type { Stage } from "../model/types";
import { cases, cc, explain, lesson, MODULE_TITLE, textField } from "./helpers";

const STAGE_ID = "stage-1-datenbanken";

export function createDatabaseStage(sqlite: SqlJsStatic): Stage {
  const labs = createDatabaseLabs(sqlite);
  return {
    id: STAGE_ID,
    stageNumber: 1,
    title: MODULE_TITLE,
    subtitle: "Von der Liste bis zur eigenen Bücherei-Auskunft",
    accent: "#0f766e",
    badgeTitle: "Bücherei-Auskunft",
    lehrplanLabel: "Inf10 LB 1",
    module: "1",
    lessons: [
      lesson(STAGE_ID, "1", 1, {
        id: "ms10-datenbank",
        title: "Wozu eine Datenbank?",
        subtitle: "Bücher, Personen und Ausleihen im Überblick",
        why: "Eine Bücherei muss auch Bücher finden können, die noch nie ausgeliehen wurden.",
        figureId: "bestand",
        html: explain([
          "Eine Datenbank speichert zusammengehörige Daten nach einer festgelegten Struktur. Die Zeile beschreibt einen Datensatz, zum Beispiel ein Buch. Die Spalten haben feste Bedeutungen, etwa ID, Titel und Kategorie.",
          "Zum Datenbanksystem gehören die Datenbank und das Datenbankmanagementsystem (DBMS). Das DBMS verwaltet die Daten und führt Abfragen aus. Eine Bücherei fragt nach offenen Ausleihen, ein Lager nach Artikeln, die nachbestellt werden müssen.",
          "Aus M9 kennst du Tabellen mit Zeilen und Spalten. In der Bücherei bilden Bücher, Personen und Ausleihen getrennte Bestände. Erst die Ausleih-ID bezeichnet einen bestimmten Vorgang.",
        ], "In der langen Ausleihliste steht „Stadt aus Papier“ zweimal. Im Buchbestand steht es einmal unter der Buch-ID 1. Beide Ausleihen verweisen auf diese ID. „Sterne über Bayern“ steht im Buchbestand, obwohl es in der Ausleihliste fehlt.", "Speichere Dinge und Vorgänge in passenden Tabellen. Abfragen bringen die Informationen für eine bestimmte Frage zusammen."),
        rule: "Eine Abfrage liefert einen Ausschnitt aus strukturiert gespeicherten Daten.",
        terms: [
          ["Datensatz", "Eine Zeile pro Buch oder Ausleihe.", "Die Spalten beschreiben verschiedene Merkmale dieser Zeile."],
          ["Datenbanksystem", "Datenbank + DBMS", "Die Datenbank enthält die Daten, das DBMS verwaltet und durchsucht sie."],
        ],
        quiz: ["Wo suchst du ein Buch, das noch nie ausgeliehen wurde?", "Im Buchbestand", "Nur in der Ausleihliste", "Im Personenregister", "Im Buchbestand stehen alle erfassten Bücher. Die Ausleihliste enthält nur Vorgänge."],
        lab: labs.overview,
        exercises: [
          cases("bestand", [
            cc("Du willst Bücher einer Kategorie finden. Welche Spalte prüfst du?", "Kategorie", ["Personen-ID", "Ausleih-ID"], "Die Kategorie beschreibt jedes Buch.", "Ordne die Frage dem Buchbestand zu."),
            cc("Welche Zeile steht für einen Vorgang?", "Ausleihe 103", ["Buch 2", "Person 2"], "Die Ausleihe verknüpft zwei Bestände zu einem einzelnen Vorgang.", "Ein Vorgang kann sich wiederholen."),
          ], [
            cc("Eine Bücherei beschafft ein neues Buch. Wo erfasst sie es zuerst?", "Im Buchbestand", ["Als offene Ausleihe", "Im Personenregister"], "Das Buch ist unabhängig von seiner ersten Ausleihe erfasst.", "Überlege, ob ein Ausleihvorgang bereits stattfindet."),
            cc("Die Werkstatt will auch unbenutzte Werkzeuge im Bestand sehen. Welche Daten braucht sie?", "Einen vollständigen Werkzeugbestand", ["Nur die Liste vergangener Ausgaben", "Nur die Namen der Ausleihenden"], "Ein Werkzeug bleibt im Bestand, auch wenn es noch keinen Ausgabevorgang gab.", "Vergleiche Bestand und Vorgänge."),
          ]),
          cases("einsatz", [
            cc("Was führt eine Abfrage aus?", "Das DBMS", ["Die Tabellenüberschrift", "Die Buch-ID"], "Das DBMS sucht anhand der gespeicherten Struktur nach passenden Daten.", "Unterscheide gespeicherte Daten und verwaltende Software."),
            cc("Was bildet eine Tabellenzeile im Personenregister ab?", "Eine Person", ["Alle Personen mit demselben Namen", "Ein Merkmal aller Personen"], "Eine Zeile ist ein Datensatz, eine Spalte ist ein Merkmal.", "Lies die Tabelle von links nach rechts."),
          ], [
            cc("Eine Bücherei ändert einen Buchtitel und möchte überall denselben Titel lesen. Was hilft?", "Den Titel im Buchbestand einmal ändern", ["Jede alte Ausleihe mit einem neuen Titel überschreiben", "Die Buch-ID durch den neuen Titel ersetzen"], "Die Ausleihen bleiben über die unveränderte ID mit dem Buch verbunden.", "Verfolge, an welcher Stelle der Titel gespeichert ist."),
            cc("Ein Lager will wissen, welche Artikel nachzubestellen sind. Was muss eine Abfrage prüfen?", "Den Bestand jedes Artikels im Vergleich zu seiner Mindestmenge", ["Die Anzahl der Buchstaben im Artikelnamen", "Die Anzahl aller gespeicherten Lieferanten"], "Der Vergleich zeigt für jeden Artikel, ob der Vorrat zu klein ist.", "Welche Merkmale beantworten die Frage direkt?"),
          ]),
        ],
      }),
      lesson(STAGE_ID, "1", 2, {
        id: "ms10-er-modell",
        title: "Ein ER-Diagramm zeichnen",
        subtitle: "Entitäten, Attribute und Beziehungen modellieren",
        why: "Ein Diagramm macht sichtbar, welche Dinge du getrennt erfasst und wie sie zusammengehören.",
        figureId: "beziehung",
        html: explain([
          "Im Entity-Relationship-Diagramm (ER-Diagramm) stehen Kästen für Entitätstypen, etwa BUCH oder PERSON. Ein einzelnes Buch ist eine Entität dieses Typs. Titel und Kategorie sind Attribute, also Merkmale.",
          "Eine Beziehung verbindet Entitätstypen. Die Kardinalität 1 : n bedeutet hier: Ein Buch kann über die Zeit mehreren Ausleihen zugeordnet sein. Jede einzelne Ausleihe gehört genau zu einem Buch. Ein Buch kann auch noch gar keine Ausleihe haben (0 bis viele).",
          "Ein Buch kann nacheinander von mehreren Personen ausgeliehen werden, und eine Person kann mehrere Bücher ausleihen. Die AUSLEIHE erfasst jeden Vorgang mit einer eigenen ID und verbindet die beiden Seiten über zwei 1 : n-Beziehungen.",
        ], "Buch 1 „Stadt aus Papier“ steht in den Ausleihen 101 und 102. Im Diagramm steht BUCH an der 1-Seite und AUSLEIHE an der n-Seite. Umgekehrt gehört jede dieser Ausleihen genau zu Buch 1.", "Lies jede Beziehung in beide Richtungen. Überprüfe an einem Beispiel, ob ein Datensatz einmal oder mehrfach vorkommen kann."),
        rule: "Bei 1 : n kann ein Datensatz der 1-Seite mit vielen Datensätzen der n-Seite verbunden sein.",
        terms: [
          ["Entitätstyp", "BUCH", "Der Typ beschreibt gleichartige Dinge. Ein einzelnes Buch ist ein Exemplar des Typs."],
          ["Attribut", "titel", "Ein Merkmal, das du zu einem Buch speicherst."],
          ["Kardinalität", "BUCH 1 → n AUSLEIHE", "Jede Ausleihe hat hier genau ein Buch. Ein Buch kann 0 bis viele Ausleihen haben."],
        ],
        quiz: ["Welche Beziehung passt von PERSON zu AUSLEIHE?", "1 : n", "Immer 1 : 1", "n : m für Person und einen einzelnen Ausleihvorgang", "Eine Person kann mehrere Ausleihen haben. Jede Ausleihe gehört genau zu einer Person."],
        lab: labs.relations,
        exercises: [
          cases("struktur", [
            cc("Was ist „Kategorie“ im Kasten BUCH?", "Ein Attribut", ["Ein Entitätstyp", "Eine Beziehung"], "Die Kategorie ist ein Merkmal des Buchs.", "Prüfe, ob die Angabe ein Ding beschreibt."),
            cc("Was ist „Spuren im Wald“ im Modell zum Buchbestand?", "Der Titel einer konkreten Entität", ["Der Name des Entitätstyps", "Die Kardinalität einer Beziehung"], "Das Buch ist konkret, sein Titel ist ein bestimmter Attributwert.", "Unterscheide den Kasten BUCH und eine Zeile im Bestand."),
          ], [
            cc("Eine Person kann mehrere Geräte ausleihen. Jede Ausgabe gilt für genau eine Person. Welches Diagramm passt?", "PERSON 1 → n AUSGABE", ["PERSON 1 → 1 AUSGABE", "PERSON n → 1 AUSGABE"], "Die Wiederholungen liegen bei den Ausgaben.", "Lies die Beziehung in beiden Richtungen."),
            cc("Ein Kurs hat mehrere Anmeldungen, jede Anmeldung genau einen Kurs. Wohin gehört das Anmeldedatum?", "Zur ANMELDUNG", ["Zum KURS", "Zur Kardinalität"], "Zwei Anmeldungen eines Kurses können verschiedene Daten haben.", "Finde den Vorgang, dessen Datum gemeint ist."),
          ]),
          cases("zuordnung", [
            cc("Buch 1 hat zwei Ausleihen. Welche Kardinalität von BUCH zu AUSLEIHE wird dadurch ausgeschlossen?", "1 : 1", ["1 : n", "0 bis viele Ausleihen zu einem Buch"], "Zwei Ausleihen widersprechen genau einer möglichen Ausleihe pro Buch.", "Vergleiche das Beispiel mit der Zahl an der Ausleihseite."),
            cc("Was bedeutet die 1 auf der Buchseite in BUCH 1 → n AUSLEIHE?", "Ein Buch pro Ausleihe", ["Eine Ausleihe pro Buch", "Ein Buch in der ganzen Datenbank"], "Die 1 beschreibt die mögliche Anzahl der Bücher aus Sicht der einzelnen Ausleihe.", "Beginne beim Datensatz auf der anderen Seite."),
          ], [
            cc("Eine Person und ein Buch können mehrfach miteinander verbunden sein, etwa nach erneuter Ausleihe. Was identifiziert den einzelnen Vorgang?", "Eine eigene Ausleih-ID", ["Nur die Personen-ID", "Nur die Buch-ID"], "Eine eigene ID unterscheidet auch Ausleihen mit demselben Buch und derselben Person.", "Stelle dir dieselbe Ausleihe in zwei verschiedenen Wochen vor."),
            cc("Schülerinnen und Schüler können mehrere AGs besuchen. Jede AG hat mehrere Teilnehmende. Was vermittelt zwischen PERSON und AG?", "Eine Teilnahme als eigener Datensatz", ["Der Vorname der Person", "Eine einzige feste AG-Spalte pro Schule"], "Eine Teilnahme verknüpft jeweils genau eine Person mit einer AG.", "Übertrage das Modell der Ausleihe."),
          ]),
        ],
      }),
      lesson(STAGE_ID, "1", 3, {
        id: "ms10-relational",
        title: "Tabellen mit Schlüsseln verknüpfen",
        subtitle: "Daten im DBMS eintragen und prüfen",
        why: "Eine Ausleihe darf nur auf Bücher und Personen verweisen, die wirklich erfasst sind.",
        figureId: "schluessel",
        html: explain([
          "In der relationalen Datenbank wird aus einem Entitätstyp hier eine Tabelle. Jedes Attribut bekommt eine Spalte. Wähle Datentypen passend zum Inhalt, zum Beispiel Ganzzahl für eine ID und Text für einen Titel.",
          "Der Primärschlüssel kennzeichnet jede Zeile eindeutig. In AUSLEIHE ist das <code>ausleihe_id</code>. Der Fremdschlüssel <code>buch_id</code> verweist auf den Primärschlüssel in BUCH. Derselbe Fremdschlüsselwert darf in mehreren Ausleihen stehen.",
          "SQLite ist das DBMS in dieser Werkstatt. Die Tabellen haben Primär- und Fremdschlüsselregeln. Bei eingeschalteter Fremdschlüsselprüfung lehnt SQLite einen Verweis auf eine unbekannte Buch- oder Personen-ID ab.",
        ], "Verknüpfe die Spalten mit BUCH und PERSON. Wenn du dann die freie Ausleih-ID 106, Buch-ID 4 und Personen-ID 3 einträgst, speichert SQLite die Ausleihe für „Sterne über Bayern“ und Jo. Mit Buch-ID 99 lehnt es den Eintrag ab, denn im Buchbestand gibt es keine 99.", "Der Primärschlüssel identifiziert die eigene Zeile. Der Fremdschlüssel stellt die Verbindung zu einer Zeile in der Zieltabelle her."),
        rule: "Verweise auf vorhandene Schlüsselwerte. Vergib jeden Primärschlüsselwert in seiner Tabelle nur einmal.",
        terms: [
          ["Primärschlüssel", "<code>ausleihe_id</code>", "Eindeutige Kennung einer Ausleihe."],
          ["Fremdschlüssel", "<code>ausleihe.buch_id → buch.buch_id</code>", "Die Ausleihe verweist auf ein vorhandenes Buch."],
          ["DBMS", "SQLite", "Prüft die festgelegten Regeln und führt Schreib- und Lesevorgänge aus."],
        ],
        quiz: ["Welche Aussage über Schlüssel in AUSLEIHE stimmt?", "Die Buch-ID darf bei verschiedenen Ausleihen gleich sein.", "Die Ausleih-ID darf sich nach der Rückgabe wiederholen.", "Die Buch-ID muss mit der Personen-ID übereinstimmen.", "Ein Buch kann mehrfach ausgeliehen werden. Die Ausleih-ID bezeichnet jeden Vorgang eindeutig, und die Personen-ID verweist unabhängig davon auf die ausleihende Person."],
        lab: labs.insertion,
        exercises: [
          cases("schluessel", [
            cc("Welcher Primärschlüssel passt zur Tabelle BUCH?", "buch_id", ["ausleihe_id", "kategorie"], "Die Buch-ID wird pro Buch nur einmal vergeben.", "Ein Wert des Primärschlüssels darf nicht mehrere Buchzeilen meinen."),
            cc("Ausleihe 101 nennt Buch 1. Wo liegt der Fremdschlüssel?", "In der Spalte buch_id der Tabelle AUSLEIHE", ["In der Spalte titel der Tabelle BUCH", "In der Spalte ausleihe_id der Tabelle AUSLEIHE"], "AUSLEIHE speichert die Buch-ID als Verweis.", "Suche die verweisende Tabelle."),
          ], [
            cc("Zwei Bücher verschiedener Autorinnen heißen gleich. Welcher Primärschlüssel bleibt eindeutig?", "Eine eigene Buch-ID", ["Der Titel", "Die Kategorie"], "Gleiche Titel ergeben mit eigenen IDs keine Verwechslung.", "Prüfe, ob der Wert doppelt vorkommen kann."),
            cc("Eine Person meldet ein Sportgerät zurück. Was gehört beim Speichern als Verweis zur Gerätetabelle?", "Die vorhandene Geräte-ID", ["Eine frei erfundene Geräte-ID", "Die Zeilennummer aus einem Ausdruck"], "Der Fremdschlüssel verweist auf einen vorhandenen Primärschlüssel.", "Suche eine bleibende Kennung."),
          ]),
          cases("pruefen", [
            cc("Ausleihe 101 existiert bereits. Was passiert bei einem zweiten Eintrag mit derselben Ausleih-ID?", "Das DBMS lehnt ihn wegen des Primärschlüssels ab.", ["Das DBMS ergänzt immer eine weitere Zeile.", "Das DBMS ändert automatisch die Buch-ID."], "Auch bei unterschiedlichen Büchern muss die Ausleih-ID eindeutig bleiben.", "Prüfe zuerst die ID der Ausleihe."),
            cc("Buch-ID 99 fehlt. Welche Regel stoppt den Eintrag in AUSLEIHE?", "Die Fremdschlüsselregel", ["Die Sortierung nach Titel", "Die Kategorie des Buchs"], "Die Regel verlangt einen vorhandenen Schlüssel in BUCH.", "Der Wert steht in einer verweisenden Spalte."),
          ], [
            cc("Buch 1 wird nach der Rückgabe erneut ausgeliehen. Welche Kombination ist zulässig?", "Eine freie Ausleih-ID mit Buch-ID 1", ["Die alte Ausleih-ID nochmals einfügen", "Eine unbekannte Buch-ID mit alter Ausleih-ID"], "Eine freie ID bezeichnet den neuen Vorgang, Buch 1 bleibt dasselbe Buch.", "Identität des Vorgangs und des Buchs getrennt betrachten."),
            cc("Eine Geräte-ID soll aus dem Bestand gelöscht werden, eine Ausgabe verweist noch darauf. Weshalb warnt das DBMS?", "Die Ausgabe hätte danach keinen gültigen Geräteverweis.", ["Die Ausgabe würde ihre eigene ID verdoppeln.", "Die Ausgabe würde dadurch zur Tabellenüberschrift."], "Ohne passende Zielzeile wäre der Fremdschlüssel ungültig.", "Verfolge die Verbindung von der Ausgabe zum Gerät."),
          ]),
        ],
      }),
      lesson(STAGE_ID, "1", 4, {
        id: "ms10-abfragen",
        title: "Abfragen über mehrere Tabellen",
        subtitle: "Tabellen verbinden und Bedingungen kombinieren",
        why: "Den Status einer Ausleihe und die Kategorie des Buchs findest du in verschiedenen Tabellen.",
        figureId: "abfrage",
        html: explain([
          "Eine Abfrage wählt die benötigten Spalten und Zeilen. In SQL nennt <code>SELECT</code> die Spalten, <code>FROM</code> die Ausgangstabelle und <code>WHERE</code> die Bedingung für die Zeilen. Ein Abfrage-Assistent kann diese SQL-Anweisung aus deinen Einstellungen erzeugen.",
          "Mit <code>JOIN buch AS b ON a.buch_id = b.buch_id</code> ordnest du jeder Zeile aus <code>ausleihe AS a</code> das passende Buch zu. Die Kurzbezeichner <code>a</code> und <code>b</code> geben an, aus welcher Tabelle eine Spalte stammt.",
          "Mit UND (<code>AND</code>) muss eine Zeile beide Bedingungen erfüllen. Mit ODER (<code>OR</code>) reicht mindestens eine Bedingung, auch beide zusammen sind erlaubt.",
        ], "Gesucht sind offene Sachbuch-Ausleihen. Verknüpfe AUSLEIHE und BUCH über die Buch-ID. Filtere dann nach Kategorie „Sachbuch“ UND Status „offen“. Im Bestand der Werkstatt bleibt Ausleihe 103 für „Spuren im Wald“ übrig.", "Verbinde zuerst die passenden Zeilen über ihre Schlüssel. Filtere mit UND für beide Bedingungen oder mit ODER für mindestens eine."),
        rule: "JOIN verknüpft passende Zeilen. WHERE legt fest, welche davon als Treffer erscheinen.",
        terms: [
          ["Projektion", "<code>SELECT b.titel, a.status</code>", "Gibt nur die gewählten Spalten aus."],
          ["Verknüpfung", "<code>ON a.buch_id = b.buch_id</code>", "Ordnet die Ausleihe dem passenden Buch zu."],
          ["Filter", "<code>WHERE b.kategorie = 'Sachbuch' AND a.status = 'offen'</code>", "Beide Bedingungen müssen erfüllt sein."],
        ],
        quiz: ["Welche Bedingung lässt auch einen offenen Roman zu?", "Kategorie = Sachbuch ODER Status = offen", "Kategorie = Sachbuch UND Status = offen", "Kategorie = Sachbuch", "ODER reicht bei mindestens einer passenden Bedingung. Für den Roman trifft der Status „offen“ zu."],
        lab: labs.queries,
        exercises: [
          cases("bedingung", [
            cc("Eine Ausleihe ist offen, das Buch ist ein Roman. Erfüllt sie „Sachbuch UND offen“?", "Nein, nur der Status passt.", ["Ja, ein Treffer bei einer Bedingung genügt.", "Ja, die Kategorie wird bei UND ausgeblendet."], "UND verlangt beide passenden Werte.", "Prüfe Kategorie und Status einzeln."),
            cc("Welche SQL-Klausel filtert Zeilen?", "WHERE", ["SELECT", "FROM"], "WHERE bestimmt anhand einer Bedingung, welche Zeilen erscheinen.", "Unterscheide das Wählen von Spalten und Zeilen."),
          ], [
            cc("Eine Übersicht soll offene Ausleihen und alle Sachbuch-Ausleihen anzeigen. Welcher Filter passt?", "Status = offen ODER Kategorie = Sachbuch", ["Status = offen UND Kategorie = Sachbuch", "Status = zurück UND Kategorie = Sachbuch"], "Jede offene Ausleihe und jedes ausgeliehene Sachbuch soll vorkommen.", "Ein zurückgegebenes Sachbuch soll mitgezählt werden."),
            cc("Ausleihen 101 und 102 betreffen beide Buch 1. Weshalb kann der Titel in einer Abfrage zweimal erscheinen?", "Das Ergebnis enthält eine Zeile pro passender Ausleihe.", ["Ein Primärschlüssel lässt immer doppelte Bücher zu.", "JOIN verdoppelt jeden Titel genau einmal."], "Die beiden Vorgänge haben unterschiedliche Ausleih-IDs.", "Frage, was eine Ergebniszeile beschreibt."),
          ]),
          {
            id: "join",
            make(rng, level) {
              const scenario = level === 1
                ? rng.pick([
                    { source: "AUSLEIHE", sourceAlias: "a", wrongKey: "ausleihe_id", target: "BUCH", targetAlias: "b", key: "buch_id",
                      prompt: "Ergänze die ON-Bedingung für AUSLEIHE und BUCH." },
                    { source: "AUSLEIHE", sourceAlias: "a", wrongKey: "ausleihe_id", target: "PERSON", targetAlias: "p", key: "person_id",
                      prompt: "Ergänze die ON-Bedingung für AUSLEIHE und PERSON." },
                  ])
                : rng.pick([
                    { source: "AUSGABE", sourceAlias: "a", wrongKey: "ausgabe_id", target: "GERAET", targetAlias: "g", key: "geraet_id",
                      prompt: "Die Sportausgabe soll bei jedem Ausgabevorgang die Gerätebezeichnung anzeigen. Welche ON-Bedingung ordnet das Gerät zu?" },
                    { source: "ANMELDUNG", sourceAlias: "a", wrongKey: "anmeldung_id", target: "KURS", targetAlias: "k", key: "kurs_id",
                      prompt: "Ein Kursbüro möchte den Kurstitel zur Anmeldung anzeigen. Welche ON-Bedingung verbindet die beiden Tabellen?" },
                  ]);
              const { source, sourceAlias, wrongKey, target, targetAlias, key, prompt } = scenario;
              const forward = `${sourceAlias}.${key} = ${targetAlias}.${key}`;
              const reverse = `${targetAlias}.${key} = ${sourceAlias}.${key}`;
              const hint = `Vergleiche den Fremdschlüssel in ${source} mit dem Primärschlüssel in ${target}.`;
              return {
                prompt,
                given: [`<code>${source} AS ${sourceAlias}</code> enthält die Spalten <code>${wrongKey}</code> und <code>${key}</code>.`,
                  `<code>${target} AS ${targetAlias}</code> hat den Primärschlüssel <code>${key}</code>.`],
                formulaHint: level === 1 ? hint : undefined,
                fields: [textField("ON", [forward, reverse, `ON ${forward}`, `ON ${reverse}`], "Tabellenkürzel.Spalte = …", {
                  slips: [{ value: `${sourceAlias}.${wrongKey} = ${targetAlias}.${key}`, hint: "Diese ID identifiziert den Vorgang. Verbinde die beiden Spalten mit derselben Bedeutung." }],
                })],
                steps: [hint, `Setze die beiden Schlüsselspalten gleich. <strong><code>ON ${forward}</code></strong>`],
              };
            },
          },
        ],
      }),
      lesson(STAGE_ID, "1", 5, {
        id: "ms10-formular",
        title: "Formulare für flexible Abfragen",
        subtitle: "Eingaben an Abfrageparameter binden",
        why: "Mit einer Suchmaske können auch andere Personen die Datenbank gezielt abfragen.",
        figureId: "formular",
        html: explain([
          "Ein Formular gibt der Eingabe eine verständliche Oberfläche. Ein Auswahlfeld bietet passende Werte, etwa „Roman“ oder „Sachbuch“. Du kannst einem Feld eine Bedingung in einer Abfrage zuordnen.",
          "Ein Parameter ist ein Platzhalter für einen Wert. In <code>WHERE b.kategorie = $kategorie</code> bindet die Anwendung den ausgewählten Kategorienamen an <code>$kategorie</code>. Bei einem anderen Namen bleibt der Platzhalter gleich. Die Werkstatt lässt bei „Alle“ die Bedingung für dieses Feld weg.",
          "Beim Absenden werden die aktuellen Werte gelesen. Das DBMS führt die Abfrage mit diesen Werten aus. Du kannst dieselbe Suchmaske anschließend für einen anderen Suchauftrag verwenden.",
        ], "Baue die Felder Kategorie und Status ein. Wähle „Sachbuch“ und „zurück“. Die Abfrage bindet diese beiden Werte an ihre Parameter und liefert in dieser Werkstatt Ausleihe 105 „Spuren im Wald“.", "Ein Formular liefert Eingabewerte. Die Abfrage legt fest, an welcher Stelle diese Werte verwendet werden."),
        rule: "Ein Abfrageparameter bekommt seinen Wert beim Ausführen der Abfrage.",
        terms: [
          ["Formularfeld", "Kategorie", "Beschriftete Eingabe für den Suchwert."],
          ["Parameter", "<code>$kategorie</code>", "Platzhalter im SQL-Befehl. Beim Absenden wird der Parameterwert gebunden."],
          ["Standardwert", "Alle", "In dieser Werkstatt wird für das Feld kein Filter gesetzt."],
        ],
        quiz: ["Was ändert sich beim Wechsel von „Roman“ zu „Sachbuch“ im selben Kategorienfeld?", "Der an den Parameter gebundene Wert", "Der Name der Datenbank", "Die Buch-ID jedes Treffers", "Der Platzhalter bleibt derselbe. Die Abfrage erhält einen anderen Kategorienamen als Wert."],
        lab: labs.forms,
        exercises: [
          cases("eingabe", [
            cc("Welcher Teil nimmt die Auswahl „offen“ entgegen?", "Das Formularfeld Status", ["Die Spaltenüberschrift Titel", "Der Primärschlüssel"], "Der Status wird beim Absenden als Filterwert gelesen.", "Unterscheide Eingabe und Ausgabe."),
            cc("Wofür steht <code>$kategorie</code> in der Abfrage?", "Für einen beim Ausführen gebundenen Wert", ["Für die Tabelle BUCH", "Für die Ausleih-ID jeder Zeile"], "Der Parameter trägt je nach Eingabe einen anderen Kategorienamen.", "Achte auf den Unterschied zwischen Platzhalter und Spalte."),
          ], [
            cc("Die Auskunft soll für zwei Nutzer nacheinander verschiedene Kategorien anzeigen. Was kann gleich bleiben?", "Die Abfrage mit dem Kategorienparameter", ["Der gewählte Kategorienwert", "Die Treffermenge in jedem Fall"], "Nur die Belegung des Parameters muss sich zwischen den Suchvorgängen ändern.", "Überlege, welcher Teil die Suchregel beschreibt."),
            cc("Eine Sportausgabe soll nach Geräteart und Rückgabestatus filtern. Welche Formularfelder planst du?", "Geräteart und Rückgabestatus", ["Geräte-ID und Farbe", "Nur die Anzahl aller Ausgaben"], "Für beide Bedingungen braucht die Form eine passende Eingabe.", "Leite die Felder aus den gewünschten Bedingungen ab."),
          ]),
          cases("absenden", [
            cc("Du wählst Kategorie „Alle“ und Status „offen“. Welche Bedingung wird gesetzt?", "Nur Status = offen", ["Kategorie = 'Alle' UND Status = offen", "Keine Bedingung"], "„Alle“ bedeutet in diesem Formular, die Kategorie nicht einzuschränken.", "Betrachte beide Felder getrennt."),
            cc("Wann übernimmt diese Suchmaske die aktuellen Werte für die Ausführung?", "Beim Absenden", ["Beim Anlegen der Datenbank", "Beim Löschen des Buchbestands"], "Die App liest dann die beiden ausgewählten Werte.", "Folge der Kette von Eingabe zu Abfrage."),
          ], [
            cc("Eine Suchmaske steht zweimal auf „Alle“. Weshalb kann sie alle Ausleihen liefern?", "Sie lässt beide Filterbedingungen weg.", ["Sie sucht nach einem Buch mit der Kategorie Alle.", "Sie setzt beide Werte auf die Ausleih-ID 101."], "Bei „Alle“ wird in dieser Suchmaske für diese Eingabe keine Bedingung erzeugt.", "Deute die besondere Auswahl „Alle“."),
            cc("Die Suchmaske soll auch neue Buchkategorien anbieten. Welche Änderung betrifft die Eingabe?", "Die neuen Kategorien als Auswahlwerte aufnehmen", ["Den Primärschlüssel der Ausleihe umbenennen", "Eine zweite Personen-ID einführen"], "Der Kategorienparameter kann diese neuen Werte übernehmen.", "Was kann die lernende Person im Formular auswählen?"),
          ]),
        ],
      }),
      lesson(STAGE_ID, "1", 6, {
        id: "ms10-vergleich",
        title: "Datenbank oder Tabellenkalkulation?",
        subtitle: "Die Speicherform nach der Aufgabe auswählen",
        why: "Eine kleine Auswertung braucht ein anderes Werkzeug als die dauerhafte Verwaltung vieler Ausleihen.",
        figureId: "vergleich",
        html: explain([
          "Eine Tabellenkalkulation arbeitet mit Zellen. Du kannst Werte direkt eingeben, mit Formeln rechnen, eine Liste filtern und aus den Ergebnissen ein Diagramm machen. Das kennst du aus M9.",
          "Ein relationales DBMS kann getrennte Tabellen über Schlüssel verknüpfen und ihre Regeln prüfen. Abfragen können zum Beispiel Ausleihen anhand der Kategorie des Buchs auswählen. Eine Tabelle kann ebenfalls filtern, aber ein Filter auf einer einzelnen Liste verbindet keine getrennten Bestände.",
          "Begründe die Entscheidung mit dem konkreten Auftrag. Wichtige Fragen sind: Muss ich schnell rechnen und zeichnen? Gibt es wiederkehrende Vorgänge mit Verweisen auf mehrere Bestände?",
        ], "Für die Klassensprecherwahl genügt eine Tabelle mit Namen und Stimmenzahlen. Eine Summe über die Stimmenspalte und ein Diagramm passen zu diesem Auftrag. In der Schülerbücherei werden Bücher, Personen und wiederholte Ausleihen verbunden. Hier hilft ein relationales DBMS.", "Wähle die Speicherform nach der Aufgabe, den Beziehungen und den gewünschten Auswertungen."),
        rule: "Für Formeln und Diagramme eignet sich oft eine Tabellenkalkulation. Für wiederkehrende verknüpfte Vorgänge hilft eine relationale Datenbank.",
        terms: [
          ["Tabellenkalkulation", "Zellformel · Listenfilter · Diagramm", "Für Rechnungen und Darstellungen auf einer Liste."],
          ["Relationales DBMS", "Schlüssel · Regeln · verknüpfte Abfrage", "Für strukturierte, zusammengehörige Bestände und wiederholte Abfragen."],
        ],
        quiz: ["Was spricht bei der Bücherei besonders für ein relationales DBMS?", "Ausleihen verweisen dauerhaft auf Bücher und Personen.", "Eine Diagrammfarbe muss geändert werden.", "Jede Kategorie steht in genau einer Excel-Zelle.", "Schlüssel und verknüpfte Abfragen unterstützen die wiederkehrenden Vorgänge mit denselben Beständen."],
        lab: labs.comparison,
        exercises: [
          cases("werkzeug", [
            cc("Du willst für eine Stichprobe Summen und ein Diagramm erzeugen. Welches Werkzeug liegt nahe?", "Eine Tabellenkalkulation", ["Nur ein Dateiordner", "Ein relationales DBMS mit drei verknüpften Tabellen"], "Eine Liste mit Formel und Diagramm genügt.", "Zähle die Bestände, die du verbinden musst."),
            cc("Was kann ein DBMS in der Ausleihtabelle prüfen?", "Ob die referenzierte Buch-ID vorhanden ist", ["Ob jedes Buch der Klasse gefällt", "Welche Diagrammfarbe die Klasse mag"], "Die Fremdschlüsselregel vergleicht den Verweis mit dem Buchbestand.", "Suche nach einer überprüfbaren Datenregel."),
          ], [
            cc("Eine Fundstelle verwaltet Gegenstände und wiederholte Übergaben an verschiedene Personen. Wofür spricht die Struktur?", "Für eine relationale Datenbank mit getrennten Beständen", ["Für ein einziges Diagramm", "Für eine Papierliste ohne Kennungen"], "Schlüssel verbinden Übergaben dauerhaft mit Gegenständen und Personen.", "Unterscheide Dinge und Vorgänge."),
            cc("Eine Klasse möchte für ein Projekt zwei Einnahmenlisten summieren und die Summen vergleichen. Was ist ein einfacher erster Schritt?", "Die Listen in einer Tabellenkalkulation summieren und vergleichen", ["Alle Werte als Bilder speichern", "Für jede Summe einen eigenen Datenbankserver aufsetzen"], "Die Aufgabe verlangt vor allem Rechnung und Darstellung.", "Welche Aktion bestimmt den Auftrag?"),
          ]),
          cases("entscheidung", [
            cc("Welche Funktion ist bei einer einfachen Tabellenkalkulation typisch?", "Eine Zellformel zur Summe", ["Ein Fremdschlüssel für jeden Listenfilter", "Eine SQL-Verknüpfung für jede Zelländerung"], "Eine Formel kann die Summe von Zellwerten automatisch berechnen.", "Denke an die Übungen aus M9."),
            cc("Welche Frage verlangt in der Bücherei eine verknüpfte Abfrage?", "Welche offenen Ausleihen betreffen Sachbücher?", ["Wie viele Zeilen hat der Buchbestand?", "Welche Titel stehen im Buchbestand?"], "Status und Kategorie liegen in verschiedenen Tabellen.", "Suche eine Frage, deren Merkmale in verschiedenen Tabellen stehen."),
          ], [
            cc("Eine Lehrkraft will eine einmalige Liste nach Datum sortieren. Was reicht aus?", "Eine Tabellenkalkulation mit Sortierung", ["Ein mehrtabelliges DBMS allein wegen der Sortierung", "Ein ER-Diagramm ohne Liste"], "Die Sortierung kann direkt auf den Einträgen der Liste erfolgen.", "Unterscheide Sortieren und Verknüpfen."),
            cc("Namen werden in einer langen Ausgabeliste wiederholt und unterschiedlich geschrieben. Welche Struktur hilft?", "Eine Personentabelle und ein Verweis pro Ausgabe", ["Eine Kopie der Ausgabeliste pro Person", "Eine neue Spalte für jede Schreibweise"], "Der Name steht einmal in der Personentabelle, die Ausgabe verweist per ID darauf.", "Finde eine Möglichkeit, dieselbe Angabe an einer Stelle zu pflegen."),
          ]),
        ],
      }),
      lesson(STAGE_ID, "1", 7, {
        id: "ms10-anwendung",
        title: "Eine Bücherei-Auskunft bauen",
        subtitle: "Eingabe, Datenbankabfrage und Ausgabe verbinden",
        why: "Andere können offene Ausleihen finden, ohne direkt in den Tabellen arbeiten zu müssen.",
        figureId: "anwendung",
        html: explain([
          "Aus M9 kennst du Anwendungen mit Eingabe und Ausgabe. Dazwischen liegt die Verarbeitung. In der Bücherei übernimmt eine Abfrage einen Teil davon.",
          "Baue die Anwendung in drei Schritten. Lies beim Absenden den Kategorienwert. Verknüpfe die Daten aus BUCH und AUSLEIHE und binde den Wert an den Kategorienparameter. Gib die Treffer als Tabelle aus oder zähle die Zeilen für eine Kurzansicht.",
          "Teste mit mehreren Eingaben. Wenn die Kategorie im Formular wechselt und das Ergebnis gleich bleibt, prüfe, ob die Anwendung den neuen Wert an die Abfrage weitergibt. Ist der Ausleihstatus nicht verfügbar, überprüfe die Datenquelle.",
        ], "Wähle „Roman“. Die App zeigt „Stadt aus Papier“ und „Roboter in der Pause“ als offene Ausleihen. Wähle danach „Sachbuch“. Nun bleibt nur „Spuren im Wald“. In der Ansicht „Alle“ liefert die Kurzansicht drei offene Ausleihen.", "Prüfe Eingabe, Verarbeitung und Ausgabe als zusammenhängende Kette. Teste mindestens zwei Eingaben mit unterschiedlichen erwarteten Treffern."),
        rule: "Eingabe lesen → mit gebundenen Werten abfragen → Ergebnis ausgeben.",
        terms: [
          ["Eingabe", "Kategorie aus dem Formular", "Der gewählte Wert gelangt beim Start zur Abfrage."],
          ["Verarbeitung", "JOIN + Filter", "Das DBMS liefert die Zeilen, die zur Suche passen."],
          ["Ausgabe", "Trefferliste oder Anzahl", "Die App stellt die Ergebnisse passend zum Auftrag dar."],
        ],
        quiz: ["Wo suchst du zuerst, wenn die Kategorie wechselt, die Abfrage aber stets alle offenen Ausleihen liefert?", "Bei der Übergabe des Kategorienwerts an die Abfrage", "Bei der Farbe der Ergebnisanzeige", "Bei der Schriftgröße des Formularfelds", "Die Abfrage muss den aktuellen Kategorienwert erhalten und verwenden."],
        lab: labs.application,
        exercises: [
          cases("bausteine", [
            cc("Welcher Baustein verbindet BUCH und AUSLEIHE?", "Die Abfrage", ["Das Kategorienfeld allein", "Die Ergebnisüberschrift"], "Der JOIN führt die Verknüpfung beim Abfragen aus.", "Ordne den Schritt der Verarbeitung zu."),
            cc("Welcher Baustein gehört zur Ausgabe?", "Eine Trefferliste", ["Die Kategorie-Auswahl", "Die Bindung eines Werts an $kategorie"], "Die Trefferliste stellt das Ergebnis dar.", "Unterscheide Eingabe und Ergebnis."),
          ], [
            cc("Eine Auskunft soll offene Sportgeräte-Ausgaben pro Klasse zeigen. Welche Verarbeitung passt?", "Ausgaben mit Klassen verbinden und nach Klasse und offen filtern", ["Die Klassenliste ohne Ausgaben anzeigen", "Die Anzahl aller Geräte unabhängig von der Klasse ausgeben"], "Die Anfrage braucht einen Klassenparameter und den Status der Ausgabe.", "Wende die drei Bausteine auf Sportgeräte an."),
            cc("Die Bücherei meldet „kein Status verfügbar“. Welche Datenquelle fehlt wahrscheinlich?", "AUSLEIHE", ["Ein zweites Formularfeld für den Titel", "Der Fußtext der Trefferliste"], "Der Status gehört zum Ausleihvorgang und steht in AUSLEIHE.", "Verfolge das Merkmal bis zur Tabelle."),
          ]),
          cases("testlauf", [
            cc("Welche Prüfung zeigt, ob die Kategorie die Ausgabe beeinflusst?", "Roman und Sachbuch nacheinander ausführen und die erwarteten Titel vergleichen", ["Zweimal Roman wählen und nur die Farbe vergleichen", "Nur den Namen der App kontrollieren"], "Unterschiedliche Fälle prüfen den Weg des Parameters bis zum Ergebnis.", "Variiere genau die Eingabe, die du prüfen willst."),
            cc("Welche Ausgabe passt, wenn nur die Zahl offener Ausleihen gefragt ist?", "Die Anzahl der passenden Zeilen", ["Alle Buchtitel aus dem Bestand", "Die größte Ausleih-ID"], "Jede passende Zeile beschreibt einen offenen Vorgang.", "Zähle Treffer statt Kennungen."),
          ], [
            cc("Ein Test mit „Sachbuch“ liefert Ausleihe 103 und Ausleihe 105. Beide sind Sachbücher, aber 105 ist zurück. Welcher Filter fehlt?", "Status = offen", ["Kategorie = Sachbuch", "Buch-ID ist vorhanden"], "Die Ausgabe enthält noch einen Vorgang, der die geforderte Statusbedingung verletzt.", "Vergleiche beide Ergebniszeilen mit dem Auftrag."),
            cc("Eine neue Buchkategorie hat noch keine Ausleihen. Was soll ein Test für diese Kategorie erwarten?", "Eine leere Liste oder die Anzahl 0", ["Alle offenen Ausleihen aus anderen Kategorien", "Den zuletzt angezeigten Treffer"], "Ein erfolgreicher Suchlauf kann null passende Zeilen liefern.", "Unterscheide eine leere Trefferliste und einen fehlgeschlagenen Lauf."),
          ]),
        ],
      }),
    ],
  };
}
