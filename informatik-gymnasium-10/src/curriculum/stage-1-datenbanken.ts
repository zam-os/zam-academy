import { box, outcome, step, visualWorkshop } from "../lab/visual-workshop";
import { queryLab } from "../lab/query-lab";
import type { Stage } from "../model/types";
import {
  cases,
  cc,
  code,
  explain,
  lesson,
  practice,
  shortAnswer,
  task,
  textField,
} from "./helpers";

const id = "datenbanken";
const modelRule =
  "Die Zahl am anderen Ende der Beziehung liest du pro Objekt auf deiner Startseite.";
const keyRule =
  "Bei 1:n verweist ein Fremdschlüssel auf der n-Seite auf den Schlüssel der 1-Seite; bei m:n kommt eine Zwischentabelle dazu.";
const joinRule =
  "ON legt die Zeilenpaare fest, WHERE filtert diese Paare, SELECT wählt die Ausgabespalten.";
const filterRule =
  "AND verlangt beide Bedingungen, OR mindestens eine, NOT kehrt eine Bedingung um.";
const anomalyRule =
  "Speichere eine fachliche Tatsache möglichst an einer Stelle und verknüpfe sie über Schlüssel.";
const linkedRule =
  "Bewerte einen konkreten Zweck, die dafür nötigen Daten und mögliche Folgen für die Betroffenen.";

export const STAGE_DATENBANKEN: Stage = {
  id,
  stageNumber: 1,
  module: "1",
  accent: "#2563eb",
  icon: "🗂️",
  title: "Relationale Datenbanken",
  subtitle: "Von der Bibliothek zur SQL-Abfrage",
  badgeTitle: "Daten modellieren",
  lehrplanLabel: "Inf10 LB 1 · ca. 17 Std.",
  lessons: [
    lesson(id, "1", 1, {
      id: "inf10-klassendiagramm",
      title: "Klassen und Kardinalitäten",
      subtitle: "Ein Datenmodell für die Bibliothek",
      why: "Wenn du die Regeln einer Bibliothek modellierst, kannst du später festlegen, welche Datensätze zusammengehören.",
      rule: modelRule,
      terms: [
        [
          "Klasse und Objekt",
          "Mitglied → ada:Mitglied",
          "Die Klasse beschreibt die gemeinsamen Eigenschaften; das Objekt ist ein einzelner Fall.",
        ],
        [
          "Kardinalität",
          "1 ↔ 0..*",
          "Anzahl möglicher Partnerobjekte pro Objekt am anderen Ende.",
        ],
      ],
      html: explain(
        [
          "Ein Datenbestand aus dem Alltag enthält einzelne Objekte: Ada ist ein Mitglied, Ausleihe 11 ist ein Vorgang. Eine Klasse fasst gleichartige Objekte zusammen. Attribute wie Name und Datum beschreiben ihre Eigenschaften. Eine Beziehung verbindet Objekte verschiedener oder gleicher Klassen.",
          "Im Klassendiagramm wirken Kardinalitäten wie Zählregeln: 1 steht für genau eins, 0..1 für höchstens eins, 0..* für beliebig viele einschließlich null. Frage bei jeder Linie in beide Richtungen. Vertauschte Enden verändern die Aussage.",
        ],
        "<p>Ein Mitglied kann keine, eine oder mehrere Ausleihen haben. Jede Ausleihe gehört genau einem Mitglied. An der Seite von Ausleihe steht 0..*, an der Seite von Mitglied steht 1. Ada mit zwei Ausleihen und Minh ohne Ausleihe passen beide ins Modell.</p>",
        modelRule,
      ),
      quiz: [
        "Wo steht 0..*, wenn ein Mitglied mehrere Ausleihen haben darf?",
        "An der Seite von Ausleihe",
        "An der Seite von Mitglied",
        "An beiden Seiten",
        "Du gehst von einem Mitglied aus und zählst die Ausleihen am gegenüberliegenden Ende.",
      ],
      lab: visualWorkshop(
        "klassendiagramm",
        "Bibliothek modellieren",
        "Stelle in jeder Ansicht den passenden Teil des Modells ein.",
        [
          step(
            "Objekt einer Klasse zuordnen",
            "Welche Klasse beschreibt Ada?",
            box("ada", "Name = Ada", "Mitgliedsnummer = 1"),
            box("Klassen", "Mitglied", "Medium", "Ausleihe"),
            "Objekt → Klasse",
            [
              outcome(
                "Medium",
                "Ein Medium hätte zum Beispiel Titel und Inventarnummer.",
              ),
              outcome(
                "Mitglied",
                "Ada ist ein Objekt der Klasse Mitglied.",
                box("ada:Mitglied", "Name = Ada · Mitgliedsnummer = 1"),
              ),
              outcome(
                "Ausleihe",
                "Eine Ausleihe beschreibt einen Vorgang mit Datum.",
              ),
            ],
            1,
          ),
          step(
            "Ausleihen zählen",
            "Welche Zahl steht bei Ausleihe?",
            box("Mitglied", "Ada: 2 Ausleihen", "Minh: keine"),
            box("Ausleihe", "#11, #13"),
            "Je Mitglied → mögliche Ausleihen",
            [
              outcome("1", "Minh dürfte ohne Ausleihe nicht vorkommen."),
              outcome(
                "1..*",
                "Das Modell würde mindestens eine Ausleihe verlangen.",
              ),
              outcome(
                "0..*",
                "Null, eine und mehrere Ausleihen sind erlaubt.",
                box(
                  "Mitglied 1 — 0..* Ausleihe",
                  "Ada und Minh passen zum Modell.",
                ),
              ),
            ],
            2,
            ["1", null],
          ),
          step(
            "Mitglieder zählen",
            "Welche Zahl steht bei Mitglied?",
            box("Ausleihe", "#11 → Ada"),
            box("Mitglied", "Ada", "Minh"),
            "Je Ausleihe → mögliche Mitglieder",
            [
              outcome(
                "1",
                "Genau ein Mitglied ist für diese Ausleihe eingetragen.",
                box(
                  "Mitglied 1 — 0..* Ausleihe",
                  "Die Seite Mitglied trägt die 1.",
                ),
              ),
              outcome("0..1", "Eine Ausleihe ohne Mitglied wäre erlaubt."),
              outcome(
                "0..*",
                "Eine Ausleihe könnte beliebig vielen Mitgliedern gehören.",
              ),
            ],
            0,
            ["0..*", null],
          ),
        ],
      ),
      exercises: practice(
        "kardinalitaet",
        [
          cc(
            "Ein Medium hat einen Titel. Wo gehört Titel hin?",
            "Attribut von Medium",
            ["Eigenes Objekt Mitglied", "Kardinalität"],
            "Der Titel ist eine Eigenschaft eines Mediums.",
            "Prüfe, ob Titel einen Gegenstand oder eine Eigenschaft bezeichnet.",
          ),
          cc(
            "Jede Reservierung gehört genau einer Person. Was steht am Ende Person?",
            "1",
            ["0..*", "0..1"],
            "Pro Reservierung ist eine Person verbindlich.",
            "Zähle von einer Reservierung aus.",
          ),
        ],
        [
          cc(
            "Ein Kurs ist vorläufig ohne Raum planbar. Ein Raum kann verschiedenen Kursen zugeordnet sein. Welche Zahl steht am Raumende?",
            "0..1",
            ["1", "0..*"],
            "Pro Kurs ist der Raum optional und höchstens einer vorgesehen.",
            "Lies die Regel aus Sicht eines Kurses.",
          ),
          cc(
            "Ein Team braucht mindestens eine Person und darf höchstens fünf haben. Wie kennzeichnest du das Personenende?",
            "1..5",
            ["0..5", "5"],
            "Die kleinste zulässige Zahl ist 1, die größte 5.",
            "Bewahre beide Grenzen der Regel.",
          ),
        ],
      ),
    }),
    lesson(id, "1", 2, {
      id: "inf10-fremdschluessel",
      title: "Vom Modell zum Datenbankschema",
      subtitle: "Primärschlüssel, Fremdschlüssel und Datentypen",
      why: "Ein Datenbanksystem kann anhand von Schlüsseln prüfen, ob eine Ausleihe zu einem vorhandenen Mitglied gehört.",
      rule: keyRule,
      terms: [
        [
          "Primärschlüssel",
          "Mitglied(id)",
          "Identifiziert jede Zeile eindeutig; kann aus mehreren Spalten bestehen.",
        ],
        [
          "Fremdschlüssel",
          "Ausleihe.mitgliedId → Mitglied.id",
          "Verweist auf eine Zeile in der Zieltabelle.",
        ],
      ],
      html: explain(
        [
          "Ein Tabellenschema legt Spalten, Datentypen und Schlüssel einer Tabelle fest. Die Gesamtheit der Tabellenschemata mit ihren Beziehungen bildet das Datenbankschema. In einem relationalen Datenbanksystem werden Tabellen angelegt und Regeln wie Primär- und Fremdschlüssel geprüft. Ein Name wird als Text gespeichert, eine ganzzahlige Nummer hier als INTEGER.",
          "Aus einer Klasse wird eine Tabelle. Bei einer 1:n-Beziehung speichert jeder Datensatz der n-Seite den Schlüssel seines Partners. Bei einer m:n-Beziehung beschreibt eine eigene Tabelle jedes Paar. Mit einem zusammengesetzten Primärschlüssel aus beiden Fremdschlüsseln kann dasselbe Paar nur einmal vorkommen.",
        ],
        `<p>Das Schema enthält <code>Mitglied(id, name)</code> und <code>Ausleihe(id, mitgliedId, medium)</code>. Der Ausschnitt ${code("mitgliedId INTEGER NOT NULL REFERENCES Mitglied(id)")} im CREATE TABLE erklärt die Pflichtbeziehung. Ist nur Mitglied 1 angelegt, wird Ausleihe 11 mit mitgliedId 1 akzeptiert und mit mitgliedId 8 bei aktivierter Fremdschlüsselprüfung abgelehnt.</p>`,
        keyRule,
      ),
      quiz: [
        "Wo steht der Fremdschlüssel bei Mitglied 1 — 0..* Ausleihe?",
        "In Ausleihe als mitgliedId",
        "In Mitglied als Liste aller Ausleihnummern",
        "In keiner der Tabellen",
        "Jede Ausleihe kann ihren einen Partner über dessen Mitgliedsnummer speichern.",
      ],
      lab: visualWorkshop(
        "fremdschluessel",
        "Schema-Werkstatt",
        "Prüfe drei Entscheidungen vom Modell bis zum Beispieldatensatz.",
        [
          step(
            "1:n-Beziehung abbilden",
            "Welche Spalte trägt den Verweis?",
            box("Mitglied", "PK id", "name"),
            box("Ausleihe", "PK id", "medium"),
            "Ein Mitglied, viele Ausleihen",
            [
              outcome(
                "Mitglied.ausleiheId",
                "In einer Spalte stünde nur eine Ausleihe pro Mitglied.",
              ),
              outcome(
                "Ausleihe.mitgliedId",
                "Jede Ausleihe verweist auf genau ein Mitglied.",
                box(
                  "FK Ausleihe.mitgliedId",
                  "11 → Mitglied 1, 13 → Mitglied 1",
                ),
              ),
              outcome("Mitglied.name", "Namen sind nicht zwingend eindeutig."),
            ],
            1,
          ),
          step(
            "Ungültigen Verweis erkennen",
            "Welche Nummer darf Ausleihe 11 speichern?",
            box("Mitglied.id", "1 Ada", "2 Can"),
            box("Ausleihe #11", "mitgliedId = ?"),
            "Pflicht-Fremdschlüssel",
            [
              outcome(
                "1",
                "Mitglied 1 existiert.",
                box("Einfügen gelingt", "Ausleihe #11 gehört Ada."),
              ),
              outcome("11", "11 bezeichnet die Ausleihe, kein Mitglied."),
              outcome(
                "8",
                "Der Verweis zeigt auf keine vorhandene Zeile.",
                box("Einfügen abgelehnt", "Mitglied 8 fehlt."),
              ),
            ],
            0,
          ),
          step(
            "m:n-Beziehung auflösen",
            "Wie speicherst du Kursteilnahmen?",
            box("Person", "PK personId"),
            box("Kurs", "PK kursId"),
            "Viele Personen ↔ viele Kurse",
            [
              outcome(
                "Kurs speichert nur eine personId",
                "Ein Kurs könnte nur eine Person haben.",
              ),
              outcome(
                "Person speichert nur eine kursId",
                "Eine Person könnte nur einen Kurs besuchen.",
              ),
              outcome(
                "Teilnahme(personId, kursId)",
                "Jede Teilnahme speichert ein Paar.",
                box(
                  "Teilnahme",
                  "Beide Spalten sind Fremdschlüssel.",
                  "Das Paar kann Primärschlüssel sein.",
                ),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "schema",
        [
          cc(
            "Welche Spalte ist als Primärschlüssel für Mitglieder geeignet?",
            "Eindeutige Mitgliedsnummer",
            ["Nachname", "Postleitzahl"],
            "Die Nummer identifiziert einen Datensatz eindeutig.",
            "Zwei Mitglieder dürfen denselben Nachnamen und Wohnort haben.",
          ),
          cc(
            "Welcher Typ passt zu einer Telefonnummer mit führender Null?",
            "Text",
            ["Ganzzahl", "Wahrheitswert"],
            "Die Telefonnummer ist eine Zeichenfolge; ihre Nullen müssen erhalten bleiben.",
            "Mit Telefonnummern wird nicht gerechnet.",
          ),
        ],
        [
          cc(
            "Jede Buchung gehört einem Raum, auch ein ungebuchter Raum wird angezeigt. Wo liegt der Fremdschlüssel?",
            "Buchung.raumId",
            ["Raum.buchungId", "Raum.name"],
            "Die Buchung ist auf der n-Seite und speichert ihren einen Raum.",
            "Prüfe, welche Seite höchstens einen Partner pro Objekt hat.",
          ),
          cc(
            "Ein Mitglied kann mehrere Teams besuchen und jedes Team hat viele Mitglieder. Wie verhinderst du eine doppelte Anmeldung zum selben Team?",
            "Das Paar Mitgliedsnummer und Teamnummer als Primärschlüssel der Anmeldung",
            [
              "Nur die Mitgliedsnummer als Schlüssel",
              "Nur die Teamnummer als Schlüssel",
            ],
            "Jeder der beiden Werte kann mehrfach vorkommen; die Kombination muss eindeutig sein.",
            "Zähle erlaubte Anmeldungen für ein Mitglied in verschiedenen Teams.",
          ),
        ],
      ),
    }),
    lesson(id, "1", 3, {
      id: "inf10-sql-join",
      title: "SQL-Abfragen mit JOIN",
      subtitle: "Zusammengehörige Zeilen aus zwei Tabellen",
      why: "Mitgliedername und Ausleihdatum stehen in verschiedenen Tabellen. Deine Abfrage kann beide gemeinsam anzeigen.",
      rule: joinRule,
      terms: [
        [
          "INNER JOIN",
          "JOIN … ON …",
          "Ergibt die Zeilenpaare, für die die Join-Bedingung wahr ist.",
        ],
        [
          "Spalten qualifizieren",
          "Mitglied.id",
          "Der Tabellenname vor dem Punkt klärt, welche id gemeint ist.",
        ],
      ],
      html: explain(
        [
          "Aus Informatik 9 kennst du SELECT, FROM und WHERE für eine Tabelle. Ein INNER JOIN kann zwei Tabellen verbinden: Für jedes Zeilenpaar wird die Bedingung nach ON geprüft, etwa die Gleichheit von Primär- und Fremdschlüssel. Ein Mitglied mit zwei Ausleihen erscheint so in zwei Paaren. Mitglieder ohne passende Ausleihe erscheinen in diesem Ergebnis nicht.",
          "Du führst die Regeln gedanklich in dieser Reihenfolge aus: Die Tabellen liefern Zeilenpaare, die WHERE-Bedingung lässt nur gewünschte Paare durch, SELECT wählt ihre Spalten. Dass beide Tabellen eine Spalte id besitzen, ist kein Grund, diese beiden Spalten zu vergleichen.",
        ],
        `<p>${code("SELECT Mitglied.name, Ausleihe.medium FROM Mitglied JOIN Ausleihe ON Mitglied.id = Ausleihe.mitgliedId WHERE Ausleihe.offen = 1;")}</p><p>Im Workshop liefert die Abfrage Ada · Atlas und Can · Comic. Die beiden abgeschlossenen Ausleihen werden ausgefiltert.</p>`,
        joinRule,
      ),
      quiz: [
        "Was zeigt ein INNER JOIN für Minh, der keine Ausleihe hat?",
        "Keine Ergebniszeile für Minh",
        "Eine Zeile mit allen Medien",
        "Genau eine Zeile mit leerem Medium",
        "Die ON-Bedingung braucht für Minh eine passende Ausleihe, damit ein Zeilenpaar entsteht.",
      ],
      lab: queryLab("sql-join", "join"),
      exercises: [
        shortAnswer(
          "join-bedingung",
          (rng) => {
            const [one, many, fk] = rng.pick([
              ["Raum", "Buchung", "raumId"],
              ["Kurs", "Termin", "kursId"],
              ["Team", "Spiel", "teamId"],
            ]);
            const answer = `${one}.id = ${many}.${fk}`;
            return task({
              prompt: `Gib die ON-Bedingung ein, um ${one} und ${many} über ihre Beziehung zu verbinden.`,
              given: [code(`${one}(id, name)`), code(`${many}(id, ${fk})`)],
              hint: "Vergleiche Primärschlüssel und passenden Fremdschlüssel.",
              steps: [
                "Beide Tabellen haben eine id; nur die zweite Tabelle enthält den Verweis.",
              ],
              result: code(answer),
              fields: [
                textField(
                  "ON",
                  [answer, `${many}.${fk} = ${one}.id`],
                  "Tabelle.Spalte = Tabelle.Spalte",
                  [
                    [
                      `${one}.id = ${many}.id`,
                      "Die zweite id ist die eigene Nummer. Verwende den Fremdschlüssel.",
                    ],
                  ],
                ),
              ],
            });
          },
          (rng) => {
            const [person, link] = rng.pick([
              ["Person", "Buchung"],
              ["Mitglied", "Ausleihe"],
            ]);
            const answer = `${link}.status = 'offen'`;
            return task({
              prompt: `Dein JOIN zwischen ${person} und ${link} stimmt bereits. Ergänze die WHERE-Bedingung, damit nur Vorgänge mit dem Statuswert 'offen' erscheinen.`,
              given: [code(`${link}(id, status)`)],
              hint: "Der Textwert steht in einfachen Anführungszeichen.",
              steps: [
                "ON ordnet die Partner zu. Die Auswahl der Vorgänge geschieht nach dem Verknüpfen.",
              ],
              result: code(answer),
              fields: [
                textField(
                  "WHERE",
                  [answer, "status = 'offen'"],
                  "Tabelle.Spalte = 'Wert'",
                  [],
                  true,
                ),
              ],
            });
          },
        ),
        cases(
          "join-auswerten",
          [
            cc(
              "Von Mitglied 1 gibt es zwei passende Ausleihen. Wie viele Paare entstehen?",
              "Zwei",
              ["Eins", "Keins"],
              "Jede passende Ausleihe ergibt mit Mitglied 1 ein eigenes Paar.",
              "Zähle Paare, keine Mitglieder.",
            ),
          ],
          [
            cc(
              "Buchung 4 verweist auf Raum 2 und Buchung 5 auch. Raum 3 ist frei. Welche Raumnummer siehst du im INNER JOIN Raum–Buchung?",
              "2 und nochmals 2",
              ["2 und 3", "Nur einmal 2"],
              "Raum 2 passt zu beiden Buchungen. Raum 3 hat keinen Partner.",
              "Erzeuge ein Paar pro passender Buchung.",
            ),
          ],
        ),
      ],
    }),
    lesson(id, "1", 4, {
      id: "inf10-sql-filter",
      title: "Bedingungen kombinieren",
      subtitle: "AND, OR und NOT auf verknüpften Tabellen",
      why: "Eine Suchanfrage kann Alternativen zulassen oder mehrere Eigenschaften gleichzeitig verlangen.",
      rule: filterRule,
      terms: [
        [
          "AND / OR",
          "A AND B / A OR B",
          "Beide beziehungsweise mindestens eine Bedingung ist wahr.",
        ],
        [
          "NOT und Klammern",
          "NOT (A OR B)",
          "Die Klammer legt den Bereich fest, dessen Ergebnis NOT umkehrt.",
        ],
      ],
      html: explain(
        [
          "In WHERE kannst du mehrere Aussagen über das verknüpfte Zeilenpaar verbinden. AND behält eine Zeile bei, wenn beide Aussagen stimmen. OR ist einschließend: Eine oder beide Aussagen dürfen stimmen. NOT kehrt bei unseren vollständig belegten Beispielwerten wahr und falsch um.",
          "Eine Klammer zeigt, welche Aussagen zuerst zusammen ausgewertet werden. Damit machst du zum Beispiel den Unterschied zwischen einer offenen Ausleihe mit einem gewünschten Titel und einem gewünschten Titel unabhängig vom Status sichtbar. Bedingungen können Spalten aus beiden Tabellen nutzen.",
        ],
        `<p>${code("WHERE Ausleihe.offen = 1 AND (Ausleihe.medium = 'Atlas' OR Mitglied.name = 'Can')")}</p><p>Ada · Atlas ist offen und erfüllt die erste Alternative. Can · Comic ist offen und erfüllt die zweite. Can · Atlas ist abgeschlossen und fällt trotz beider Alternativen weg.</p>`,
        filterRule,
      ),
      quiz: [
        "Welche Verknüpfung lässt auch eine Zeile durch, die beide Bedingungen erfüllt?",
        "OR",
        "NOT (A OR B)",
        "Nur genau eine von beiden",
        "SQL-OR ist einschließend: Es ist wahr, wenn eine oder beide Bedingungen wahr sind.",
      ],
      lab: queryLab("sql-filter", "filter"),
      exercises: practice(
        "logik",
        [
          cc(
            "Eine Ausleihe soll offen sein und zum Atlas gehören. Welcher Operator passt?",
            "AND",
            ["OR", "NOT"],
            "Beide Kriterien müssen gleichzeitig gelten.",
            "Teste einen abgeschlossenen Atlas als Gegenbeispiel.",
          ),
          cc(
            "Welche Bedingung wählt bei Status 0 oder 1 die abgeschlossenen Ausleihen?",
            "NOT (offen = 1)",
            ["offen = 1", "offen = 1 OR offen = 0"],
            "Nur die Zeilen mit Wert 0 bleiben übrig.",
            "Kehre die Aussage über offene Ausleihen um.",
          ),
        ],
        [
          cc(
            "Zeige alle Kinderkurse, die montags oder freitags stattfinden. Welche Logik passt?",
            "Kinderkurs AND (Montag OR Freitag)",
            [
              "(Kinderkurs AND Montag) OR Freitag",
              "Kinderkurs OR (Montag AND Freitag)",
            ],
            "Beide Wochentage müssen an die Anforderung Kinderkurs gebunden sein.",
            "Teste einen Erwachsenen-Freitagskurs.",
          ),
          cc(
            "Ein Export soll weder interne noch gesperrte Einträge enthalten. Welche Bedingung passt?",
            "NOT (intern OR gesperrt)",
            ["NOT (intern AND gesperrt)", "intern OR gesperrt"],
            "Bereits eine der beiden Eigenschaften schließt die Zeile aus.",
            "Eine ausschließlich interne Zeile muss auch wegfallen.",
          ),
        ],
      ),
    }),
    lesson(id, "1", 5, {
      id: "inf10-anomalien",
      title: "Redundanz und Anomalien",
      subtitle: "Widersprüche beim Ändern, Einfügen und Löschen",
      why: "Sobald dieselbe Adresse in mehreren Zeilen steckt, kann eine Änderung widersprüchliche Daten hinterlassen.",
      rule: anomalyRule,
      terms: [
        [
          "Redundanz",
          "Adresse von Ada in mehreren Ausleihzeilen",
          "Dieselbe fachliche Information ist mehrfach unabhängig gespeichert.",
        ],
        [
          "Konsistenz",
          "Eine aktuelle Adresse pro Mitglied",
          "Die gespeicherten Werte genügen den Regeln und widersprechen sich nicht.",
        ],
      ],
      html: explain(
        [
          "Eine zusammengeschobene Tabelle kann Mitgliedsname, aktuelle Adresse und Medium in jeder Ausleihzeile wiederholen. Die Wiederholung der Adresse ist Redundanz: Sie beschreibt stets dieselbe aktuelle Adresse. Die Mitgliedsnummer in mehreren Ausleihen kann dagegen ein sinnvoller Verweis auf dieselbe Mitgliedszeile sein.",
          "Änderungsanomalie: Wird nur eine Kopie einer Adresse aktualisiert, widersprechen sich die Kopien. Einfügeanomalie: Eine Person lässt sich erst mit einer Ausleihe speichern. Löschanomalie: Beim Löschen ihrer letzten Ausleihe geht auch ihre Mitgliedsadresse verloren.",
        ],
        "<p>Ada hat Atlas und Roman ausgeliehen. Stehen beide Ausleihen zusammen mit ihrer Adresse in einer Tabelle, kann ein Umzug in nur einer Zeile landen. Mit getrennten Tabellen Mitglied und Ausleihe änderst du die Adresse in genau einer Mitgliedszeile. Beide Ausleihen verweisen weiterhin dorthin.</p>",
        anomalyRule,
      ),
      quiz: [
        "Was passiert bei einer Löschanomalie?",
        "Mit einem Vorgang geht eine unabhängige Information verloren.",
        "Beim Anzeigen erscheinen zwei gleiche Spalten.",
        "Alle Fremdschlüssel werden automatisch neu vergeben.",
        "Ein Beispiel ist der Verlust der Mitgliedsdaten, wenn die letzte Ausleihe des Mitglieds gelöscht wird.",
      ],
      lab: visualWorkshop(
        "anomalien",
        "Daten ändern und Folgen sehen",
        "Die linke Ansicht zeigt das gemeinsame Schema, die rechte die getrennten Tabellen.",
        [
          step(
            "Umzug konsistent speichern",
            "Wo änderst du Adas Adresse zuverlässig?",
            box("Gemeinsame Tabelle", "#11 Ada · Altweg", "#13 Ada · Altweg"),
            box("Mitglied", "1 Ada · Altweg"),
            "Änderung einer fachlichen Tatsache",
            [
              outcome(
                "Nur die erste Ausleihzeile",
                "Die beiden Adressangaben widersprechen sich.",
                box("Inkonsistent", "#11: Neuweg · #13: Altweg"),
              ),
              outcome(
                "Die Mitgliedszeile",
                "Eine Adresse dient beiden Ausleihen.",
                box("Konsistent", "1 Ada · Neuweg"),
              ),
              outcome(
                "Die Ausleihnummer",
                "Eine neue Nummer korrigiert keine Adresse.",
              ),
            ],
            1,
          ),
          step(
            "Ein Mitglied ohne Ausleihe anlegen",
            "Wo legst du Minh an?",
            box("Gemeinsam", "Ausleihe erforderlich"),
            box("Getrennt", "Mitglied unabhängig"),
            "Einfügen",
            [
              outcome(
                "Mitglied",
                "Minh kann ohne Ausleihe gespeichert werden.",
                box("Mitglied", "3 Minh"),
              ),
              outcome(
                "Ausleihe mit erfundenem Medium",
                "Der neue Vorgang wäre fachlich falsch.",
              ),
              outcome(
                "Nur in der Ergebnisansicht",
                "Eine Abfrage legt keinen Datensatz an.",
              ),
            ],
            0,
          ),
          step(
            "Daten nach der Rückgabe erhalten",
            "Bei welchem Schema bleibt Ada ohne Ausleihe erhalten?",
            box("Gemeinsam", "#13 Ada · Altweg"),
            box("Getrennt", "Mitglied 1 Ada", "Ausleihe #13"),
            "Letzten Vorgang aus der Liste löschen",
            [
              outcome(
                "Gemeinsam",
                "Die letzte Zeile mit Adas Daten verschwindet.",
              ),
              outcome(
                "In keinem Schema",
                "Getrennt lässt sich nur der Vorgang löschen.",
              ),
              outcome(
                "Getrennt",
                "Ausleihe 13 geht, Mitglied 1 bleibt.",
                box("Verbleibender Datensatz", "Mitglied 1 Ada"),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "anomalien",
        [
          cc(
            "Der neue Raumname steht nur in einer von vier Buchungszeilen. Was liegt vor?",
            "Änderungsanomalie",
            ["Löschanomalie", "Korrekte Fremdschlüsselprüfung"],
            "Eine Änderung erreicht nur eine Kopie derselben Angabe.",
            "Welcher Vorgang erzeugt den Widerspruch?",
          ),
          cc(
            "Ohne Kauf lässt sich kein neuer Artikel anlegen. Was zeigt das?",
            "Einfügeanomalie",
            ["Änderungsanomalie", "Passenden Primärschlüssel"],
            "Eine unabhängige Information kann nicht allein eingetragen werden.",
            "Denke an den fehlenden Kaufdatensatz.",
          ),
        ],
        [
          cc(
            "Die Liga löscht ein abgesagtes Spiel. Dadurch verliert sie die einzige Zeile mit der Vereinsadresse. Welche Lösung hilft dauerhaft?",
            "Verein und Spiel in eigenen Tabellen über Schlüssel verbinden",
            [
              "Jede Adresse noch einmal in derselben Spielzeile ablegen",
              "Den Vereinsnamen zum Spielschlüssel erklären",
            ],
            "Beim Löschen des Spiels bleibt der Verein in seiner Tabelle erhalten.",
            "Verfolge, welcher Datensatz tatsächlich verschwinden soll.",
          ),
          cc(
            "Bestelltabelle enthält je Position den damals gezahlten Preis. Alte und neue Preise unterscheiden sich. Was folgt?",
            "Die historischen Preise sind eigenständige Tatsachen.",
            [
              "Es liegt zwingend eine Änderungsanomalie vor.",
              "Alle Zeiten müssen aktualisiert werden.",
            ],
            "Unterschiedliche Käufe dürfen zu unterschiedlichen Preisen stattgefunden haben.",
            "Unterscheide den aktuellen Preis vom Preis eines bestimmten Kaufs.",
          ),
        ],
      ),
    }),
    lesson(id, "1", 6, {
      id: "inf10-verknuepfte-daten",
      title: "Verknüpfte Daten bewerten",
      subtitle: "Nutzen, Risiken und Schutzmaßnahmen abwägen",
      why: "Erst durch die Verbindung von Daten können Rückschlüsse sichtbar werden, die in keiner Tabelle einzeln standen.",
      rule: linkedRule,
      terms: [
        [
          "Datenverknüpfung",
          "Nutzung + Ort + Zeitpunkt",
          "Zusammen können Angaben Muster über Personen oder Gruppen offenlegen.",
        ],
        [
          "Datensparsame Auswertung",
          "Aggregierte Belegung pro Raum",
          "Sie passt, wenn die Frage keine einzelnen Personen betrifft.",
        ],
      ],
      html: explain(
        [
          "Automatische Auswertung kann viele verknüpfte Datensätze schnell nach Mustern durchsuchen, etwa Raumbelegung und Auslastung. Derselbe Prozess kann Gewohnheiten einzelner Personen sichtbar machen. Auch ohne Namensspalte lassen sich Personen unter Umständen über seltene Kombinationen wiedererkennen.",
          "Prüfe zuerst den Zweck. Frage dann, welche Angaben dafür nötig sind, wer das Ergebnis sieht und wer von einem Fehler betroffen ist. Aus einem statistischen Zusammenhang folgt keine Ursache. Bei Entscheidungen über Personen kann menschliche Prüfung helfen; für allgemeine Planung genügen häufig zusammengefasste Daten.",
        ],
        "<p>Die Schule will wissen, wann Lernräume voll sind. Aus Raum und Zeit kann sie die Belegung pro Stunde zählen. Verknüpft sie stattdessen namentliche Buchungen mit Noten, entsteht ein aufschlussreiches Profil ohne Nutzen für diese Kapazitätsfrage. Die zusammengefasste Belegung pro Raum und Stunde liefert dieselben Auslastungszahlen und gibt weniger über einzelne Personen preis.</p>",
        linkedRule,
      ),
      quiz: [
        "Welche Ansicht genügt zum Planen von Raumkapazitäten?",
        "Anzahl der Buchungen je Raum und Stunde",
        "Namen, Noten und alle Buchungen",
        "Eine Liste aller Privatadressen",
        "Die Kapazitätsfrage betrifft die Anzahl der Buchungen pro Zeit und Raum; dafür sind Namen und Noten entbehrlich.",
      ],
      lab: visualWorkshop(
        "datenfolgen",
        "Daten für einen Zweck auswählen",
        "Vergleiche, welche Sicht die Frage beantwortet und welche Folgen sie hat.",
        [
          step(
            "Raumauslastung planen",
            "Welche Auswertung genügt der Planung?",
            box("Buchung", "Raum · Zeit · Person"),
            box("Ziel", "Engpässe finden"),
            "Auswahl der benötigten Daten",
            [
              outcome(
                "Anzahl je Raum und Stunde",
                "Die Planung braucht keine einzelnen Namen.",
                box("Kapazitätsbericht", "Raum A, 10 Uhr: 18 Buchungen"),
              ),
              outcome(
                "Lernprofile mit Namen",
                "Ein individuelles Profil ist für diesen Zweck unnötig.",
              ),
              outcome(
                "Nur die Zahl aller Personen",
                "So bleiben Ort und Zeitpunkt der Engpässe unbekannt.",
              ),
            ],
            0,
          ),
          step(
            "Wiedererkennung prüfen",
            "Was prüfst du vor einer Veröffentlichung?",
            box("Liste ohne Namen", "Zeit · Raum · Gruppe"),
            box("Zusatzwissen", "Kleine Gruppe"),
            "Seltene Kombinationen können auffallen",
            [
              outcome(
                "Nur die Schriftgröße",
                "Die Darstellung ändert die Identifizierbarkeit nicht.",
              ),
              outcome(
                "Seltene Kombinationen",
                "Kleine Kombinationen können eine Person erkennbar machen.",
                box(
                  "Vor Veröffentlichung",
                  "Kleine Gruppen zusammenfassen oder auslassen.",
                ),
              ),
              outcome(
                "Nur, ob Namen fehlen",
                "Auch ohne Namen können Kombinationen Personen verraten.",
              ),
            ],
            1,
          ),
          step(
            "Fehlentscheidung vermeiden",
            "Was folgt aus einem statistischen Zusammenhang?",
            box("Beobachtung", "Viele Termine ↔ mehr Meldungen"),
            box("Entscheidung", "Zugang einschränken?"),
            "Zusammenhang braucht Prüfung",
            [
              outcome(
                "Der Zusammenhang beweist die Schuld.",
                "Die Beobachtung kann andere Ursachen haben.",
              ),
              outcome(
                "Jede Meldung ist falsch.",
                "Die Daten allein tragen auch diese Aussage nicht.",
              ),
              outcome(
                "Ursachen und Einzelfall prüfen.",
                "Ein Muster ist ein Anlass zum Nachsehen.",
                box(
                  "Entscheidung vertagen",
                  "Datenqualität und andere Erklärungen prüfen.",
                ),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "datenfolgen",
        [
          cc(
            "Welche Folge hat die Verbindung von Standort und Uhrzeit über viele Tage?",
            "Routinen können erkennbar werden.",
            [
              "Alle Werte werden anonym.",
              "Alle Datensätze werden automatisch richtig.",
            ],
            "Die Abfolge kann regelmäßige Wege offenlegen.",
            "Betrachte die Angaben über mehrere Tage zusammen.",
          ),
          cc(
            "Welche Daten reichen zum Planen der Öffnungszeiten eines Lernraums?",
            "Belegung pro Zeitfenster",
            ["Namen und Noten", "Vollständige Bewegungsprofile"],
            "Für Öffnungszeiten zählt die Nachfrage pro Zeitfenster.",
            "Formuliere die zu entscheidende Frage.",
          ),
        ],
        [
          cc(
            "Eine Auswertung markiert viele Neuanmeldungen auf einmal als verdächtig. Was soll vor einer Sperre passieren?",
            "Datenqualität, andere Ursachen und den Einzelfall prüfen",
            [
              "Alle Markierten automatisch sperren",
              "Die Rohdaten öffentlich machen",
            ],
            "Auch ein Kursstart kann viele Anmeldungen verursachen.",
            "Trenne das erkannte Muster von der Erklärung.",
          ),
          cc(
            "Die Schule veröffentlicht Raumstatistiken für Gruppen mit je einer Person. Welche Anpassung senkt die Wiedererkennung?",
            "Kleine Gruppen zu hinreichend großen Gruppen zusammenfassen",
            [
              "Nur Namen entfernen und Einzelgruppen beibehalten",
              "Die Reihenfolge der Einzelgruppen ändern",
            ],
            "Größere Gruppen erschweren Rückschlüsse auf einzelne Personen.",
            "Überlege, was Mitschüler über ihre Gruppe bereits wissen.",
          ),
        ],
      ),
    }),
  ],
};
