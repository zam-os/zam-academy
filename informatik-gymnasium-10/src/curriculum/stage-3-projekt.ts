import { bookingLab, projectQuery, projectSchema } from "../lab/booking-lab";
import { box, outcome, step, visualWorkshop } from "../lab/visual-workshop";
import type { Stage } from "../model/types";
import { cc, code, explain, lesson, practice } from "./helpers";

const id = "projekt";
const planRule =
  "Halte Ergebnis, Zuständigkeit, Reihenfolge und ein überprüfbares Abnahmekriterium fest.";
const modelRule =
  "Übersetze Anforderungen in Klassen, Beziehungen und Regeln, die du später gezielt testen kannst.";
const buildRule =
  "Lege zuerst die referenzierte Tabelle an und sichere Pflichtbeziehungen und Eindeutigkeit im Schema.";
const testRule =
  "Notiere Ausgangsdaten, Aktion, erwartetes und tatsächliches Ergebnis sowie die Folgerung für das Projekt.";

export const STAGE_PROJEKT: Stage = {
  id,
  stageNumber: 3,
  module: "3",
  accent: "#7c3aed",
  icon: "📋",
  title: "Projekt Raumbuchung",
  subtitle: "Planen, modellieren, umsetzen, testen und dokumentieren",
  badgeTitle: "Ein Projekt entwickeln",
  lehrplanLabel: "Inf10 LB 3 · ca. 12 Std.",
  lessons: [
    lesson(id, "3", 13, {
      id: "inf10-projekt-planen",
      title: "Projekt im Team planen",
      subtitle: "Aufgaben, Abhängigkeiten und Abnahme",
      why: "Mit einer klaren Abnahme weiß das Team vor dem ersten SQL-Befehl, woran es die fertige Buchung erkennt.",
      rule: planRule,
      terms: [
        [
          "Abnahmekriterium",
          "Raum und Zeitfenster sind gemeinsam eindeutig.",
          "Eine beobachtbare Bedingung, die das Ergebnis erfüllen muss.",
        ],
        [
          "Abhängigkeit",
          "Modell → Schema → Integrationstest",
          "Ein Arbeitsschritt braucht ein Ergebnis aus einem früheren Schritt.",
        ],
      ],
      html: explain(
        [
          "Euer Auftrag: Zwei Lernräume lassen sich für feste Zeitfenster buchen. Ein Raum darf im selben Zeitfenster nur einmal gebucht sein, verschiedene Räume dürfen gleichzeitig belegt sein. Eine Abfrage zeigt die Räume mit Buchungen für eine gewählte Uhrzeit. Für die Beispiele genügt ein einzelner Projekttag.",
          "Klärt im Team, was fertig sein soll. Teilt größere Vorhaben in kleine Aufgaben mit Verantwortlichen, Termin und Ergebnis. Ein Modell liefert Namen und Beziehungen für die SQL-Umsetzung. Während jemand das Schema schreibt, kann eine andere Person die Testfälle formulieren. Am Ende führt ihr die Ergebnisse zusammen.",
        ],
        "<p>Lin modelliert Raum und Buchung, Yusuf erstellt die Tabellen und Jo entwickelt Testfälle. Abnahmekriterium: Die erste Buchung für Atelier um 10 Uhr gelingt, eine zweite für denselben Raum und dieselbe Uhrzeit wird abgelehnt. Eine Buchung für Studio um 10 Uhr gelingt.</p>",
        planRule,
      ),
      quiz: [
        "Welche Formulierung ist direkt überprüfbar?",
        "Die zweite Buchung für denselben Raum und Termin wird abgelehnt.",
        "Die Datenbank soll gut sein.",
        "Die App benutzt moderne Technik.",
        "Die überprüfbare Bedingung enthält eine konkrete Aktion und das erwartete Ergebnis.",
      ],
      lab: visualWorkshop(
        "projekt-plan",
        "Projektplan zusammensetzen",
        "Ordne Ziel, Reihenfolge und Zuständigkeit für das Beispielprojekt.",
        [
          step(
            "Ein messbares Ziel festlegen",
            "Was nehmen Team und Auftraggeber ab?",
            box("Auftrag", "Raum zeitweise nutzbar"),
            box("Abnahme", "Erfolg beobachtbar"),
            "Anforderung → Prüfung",
            [
              outcome(
                "Eine zweite gleiche Buchung scheitert.",
                "Diese Regel kannst du mit zwei Eingaben testen.",
                box("Kriterium", "Raum 1 um 10:00 darf nur einmal vorkommen."),
              ),
              outcome(
                "Alles wird modern.",
                "Für modern fehlt ein beobachtbares Ergebnis.",
              ),
              outcome(
                "Es gibt keine Rückfragen.",
                "Das sagt nichts über das Systemverhalten.",
              ),
            ],
            0,
          ),
          step(
            "Reihenfolge der Ergebnisse festlegen",
            "Was braucht die SQL-Umsetzung als Grundlage?",
            box("Modell", "Klassen und Beziehungen"),
            box("Umsetzung", "Tabellen und Schlüssel"),
            "Abhängigkeit",
            [
              outcome(
                "Nur die Ergebnisfarbe",
                "Eine Farbe liefert keine Tabellenstruktur.",
              ),
              outcome(
                "Ein abgestimmtes Datenmodell",
                "So arbeiten alle mit denselben Namen und Beziehungen.",
                box("Reihenfolge", "Modell → Schema → Integrationstest"),
              ),
              outcome(
                "Den abgeschlossenen Integrationstest",
                "Der Test der Umsetzung braucht das Schema und Beispieldaten.",
              ),
            ],
            1,
          ),
          step(
            "Arbeit im Team abstimmen",
            "Welche Aufgaben kann das Team gleichzeitig bearbeiten?",
            box("Modell ist abgestimmt", "Regel: keine Doppelbuchung"),
            box("Nächste Aufgaben", "Schema · Testfälle"),
            "Arbeitsteilung mit gemeinsamen Kriterien",
            [
              outcome(
                "Zwei verschiedene Modelle ohne Abstimmung",
                "Widersprüchliche Modelle erschweren die Zusammenführung.",
              ),
              outcome(
                "Nur einen gemeinsamen Klick auf Start",
                "Das teilt keine Arbeit auf.",
              ),
              outcome(
                "SQL schreiben und Testfälle ausarbeiten",
                "Beide Aufgaben können auf demselben Modell aufbauen.",
                box("Zuständigkeiten", "Yusuf → Schema · Jo → Testfälle"),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "projektplan",
        [
          cc(
            "Was gehört in eine konkrete Aufgabe?",
            "Verantwortliche Person, Ergebnis und Termin",
            [
              "Nur die Überschrift Projekt",
              "Nur eine Liste beliebter Programme",
            ],
            "Das Team kann die Erledigung an Ergebnis und Termin erkennen.",
            "Frage: Wer liefert was bis wann?",
          ),
          cc(
            "Welche Aufgabe braucht die fertige SQL-Abfrage?",
            "Abfrage mit Beispieldaten ausführen",
            ["Anforderung notieren", "Räume im Modell identifizieren"],
            "Der Ausführungstest kann erst nach der Umsetzung laufen.",
            "Verfolge die benötigte Eingabe.",
          ),
        ],
        [
          cc(
            "Ein Spielteam baut Punkteanzeige und Auswertung. Wann können beide parallel arbeiten?",
            "Wenn Format und Bedeutung der Punktedaten vorher abgestimmt sind",
            [
              "Erst wenn beide alles fertig haben",
              "Wenn jedes Teil ein zufälliges Format benutzt",
            ],
            "Eine abgestimmte Schnittstelle trennt die Arbeiten.",
            "Prüfe, welche Übergabe die Teile miteinander verbindet.",
          ),
          cc(
            "Die Schulbibliothek möchte Reservierungen. Was ist ein Kriterium für die Reihenfolge?",
            "Bei zwei Anfragen für dasselbe Buch bekommt die frühere den ersten Platz.",
            ["Die Reihenfolge soll gut sein.", "Die Gestaltung gefällt allen."],
            "Zwei Anfragen bilden einen prüfbaren Fall mit eindeutigem Soll.",
            "Formuliere Eingabe und erwartetes Verhalten.",
          ),
        ],
      ),
    }),
    lesson(id, "3", 14, {
      id: "inf10-projekt-modell",
      title: "Das Buchungsmodell entwerfen",
      subtitle: "Objekte und fachliche Regeln aus dem Auftrag ableiten",
      why: "Ein passendes Modell erklärt, warum Atelier um 10 Uhr und Studio um 10 Uhr parallel gebucht sein können.",
      rule: modelRule,
      terms: [
        [
          "Klassen",
          "Raum und Buchung",
          "Ein Raum existiert auch ohne Buchungen; eine Buchung verweist auf einen Raum.",
        ],
        [
          "Fachregel",
          "Paar aus Raum und Zeitfenster eindeutig",
          "Das Klassendiagramm braucht zur Kardinalität diese zusätzliche Regel.",
        ],
      ],
      html: explain(
        [
          "Lies den Auftrag als Sammlung konkreter Fälle. Räume existieren unabhängig von Buchungen. Jede Buchung kennt genau einen Raum und ein Zeitfenster. Der Raum kennt im Modell null oder viele Buchungen. Diese Beziehung ähnelt Mitglied und Ausleihe aus Lernbereich 1.",
          "Kardinalität allein verhindert keine Überbuchung. Ergänze deshalb die Regel, dass das Paar (Raum, Zeitfenster) nur einmal vorkommen darf. Weder der Raum allein noch die Uhrzeit allein ist eindeutig. Der vereinfachte Auftrag behandelt feste Startzeiten innerhalb eines Tages. Buchungen mit beliebiger Dauer würden noch Überlappungen berücksichtigen.",
        ],
        "<p>Raum 1 (Atelier) hat die Buchung B11 für 10 Uhr. Raum 2 (Studio) hat zunächst keine Buchung. B12 für Studio um 10 Uhr ist zulässig; ein zweiter Eintrag für Atelier um 10 Uhr widerspricht der Zusatzregel.</p>",
        modelRule,
      ),
      quiz: [
        "Welche Regel ergänzt die Kardinalität Raum 1 — 0..* Buchung?",
        "Jedes Paar aus Raum und Zeitfenster kommt nur einmal vor.",
        "Jede Uhrzeit ist global eindeutig.",
        "Jeder Raum darf nur einmal vorkommen.",
        "Die Kombination verbietet Doppelbuchungen und lässt andere Räume oder andere Zeitfenster zu.",
      ],
      lab: visualWorkshop(
        "projekt-modell",
        "Anforderungen ins Modell übersetzen",
        "Prüfe Beziehungen und Eindeutigkeit an drei Modellausschnitten.",
        [
          step(
            "Klassen bestimmen",
            "Welche Klassen braucht der Modellkern?",
            box("Auftrag", "Räume existieren vorab"),
            box("Vorgang", "Ein Raum für einen Slot"),
            "Objekte mit eigenen Eigenschaften",
            [
              outcome(
                "Nur Uhrzeit",
                "Eine Uhrzeit allein bezeichnet weder Raum noch Vorgang.",
              ),
              outcome(
                "Raum und Buchung",
                "Beide haben eigene Eigenschaften und werden verknüpft.",
                box("Klassendiagramm", "Raum 1 — 0..* Buchung"),
              ),
              outcome(
                "Nur Abfrage",
                "Eine Abfrage ist hier eine Operation, keine Fachklasse.",
              ),
            ],
            1,
          ),
          step(
            "Leeren Raum erlauben",
            "Wie viele Buchungen darf Raum 2 am Anfang haben?",
            box("Studio", "Raum 2"),
            box("Buchung", "Noch keine für Raum 2"),
            "Raum → mögliche Buchungen",
            [
              outcome(
                "Mindestens eine",
                "Damit wäre der leere Raum unzulässig.",
              ),
              outcome("Genau zwei", "Das Modell sieht keine feste Anzahl vor."),
              outcome(
                "Null oder mehr",
                "Ein Raum ohne Buchung bleibt als Raum erhalten.",
                box("Erlaubter Zustand", "Studio existiert und ist noch frei."),
              ),
            ],
            2,
          ),
          step(
            "Doppelte Paare verhindern",
            "Welche Regel lässt Studio um 10 Uhr weiterhin zu?",
            box("Bestehend", "Atelier · 10:00"),
            box("Geplant", "Studio · 10:00"),
            "Zeitfenster gleich, Räume verschieden",
            [
              outcome(
                "Kombination aus Raum und Slot eindeutig",
                "Die beiden Kombinationen sind verschieden.",
                box("Zulässig", "Atelier 10:00 und Studio 10:00."),
              ),
              outcome(
                "Slot allein eindeutig",
                "Dann wären parallele Buchungen verschiedener Räume verboten.",
              ),
              outcome(
                "Raum allein eindeutig",
                "Dann könnte jeder Raum nur einmal pro Tag gebucht werden.",
              ),
            ],
            0,
          ),
        ],
      ),
      exercises: practice(
        "projektmodell",
        [
          cc(
            "Welche Eigenschaft gehört zum Vorgang Buchung?",
            "Zeitfenster",
            ["Raumgröße", "Anzahl aller Räume"],
            "Der Slot benennt die Zeit dieses Vorgangs.",
            "Frage, was sich mit einer weiteren Buchung desselben Raums ändert.",
          ),
          cc(
            "Wie viele Räume gehören zu einer einzelnen Buchung?",
            "Genau einer",
            ["Null oder beliebig viele", "Mindestens zwei"],
            "Eine Buchung bezeichnet im Beispiel genau einen Raum.",
            "Lies die Beziehung vom Buchungsobjekt aus.",
          ),
        ],
        [
          cc(
            "Der Auftrag umfasst jetzt mehrere Tage. Wie passt du die Eindeutigkeit an?",
            "Raum, Datum und Zeitfenster bilden gemeinsam das eindeutige Tripel.",
            [
              "Uhrzeit bleibt global eindeutig.",
              "Raum und Uhrzeit bleiben ohne Datum eindeutig.",
            ],
            "Derselbe Raum kann an verschiedenen Tagen zur selben Uhrzeit belegt sein.",
            "Vergleiche Montag 10 Uhr und Dienstag 10 Uhr.",
          ),
          cc(
            "Dauer und Beginn dürfen frei gewählt werden. Was braucht das Modell zusätzlich?",
            "Eine Regel gegen sich überlappende Intervalle pro Raum",
            ["Nur eindeutige Startzeiten", "Nur eindeutige Endzeiten"],
            "10–12 Uhr und 11–13 Uhr überlappen sich trotz verschiedener Start- und Endzeiten.",
            "Teste einen Fall mit verschiedenen Startzeiten im selben Raum.",
          ),
        ],
      ),
    }),
    lesson(id, "3", 15, {
      id: "inf10-projekt-umsetzen",
      title: "Tabellen und Abfrage umsetzen",
      subtitle: "Ein SQLite-Schema mit Testdaten für das Projekt",
      why: "Die Datenbank kann falsche Raumverweise und doppelte Belegungen an der Quelle abweisen.",
      rule: buildRule,
      terms: [
        [
          "Fremdschlüssel",
          "REFERENCES Raum(id)",
          "Bei aktivierter Prüfung muss die referenzierte Raumnummer existieren.",
        ],
        [
          "Zusammengesetzte Eindeutigkeit",
          "UNIQUE (raumId, slot)",
          "Kein Raum darf zweimal dasselbe Zeitfenster besitzen.",
        ],
      ],
      html: explain(
        [
          "Übersetze Raum und Buchung in Tabellen. Ein INTEGER-Schlüssel dient der Zuordnung, TEXT speichert den Raumnamen und in diesem Modell auch den Slot. Die Regeln stehen im Schema: NOT NULL verlangt einen Wert, REFERENCES verweist auf einen Raum, UNIQUE schützt das Paar.",
          "Führe das Schema in einer neuen SQLite-Datenbank aus. PRAGMA foreign_keys = ON aktiviert die Fremdschlüsselprüfung für diese Verbindung. Teilt im Team Schema und Abfrage auf, verwendet dabei dieselben Spaltennamen und führt anschließend beide Teile zusammen.",
        ],
        `<pre>${code(projectSchema)}</pre><p>Diese Abfrage zeigt die um 10 Uhr gebuchten Räume:</p><pre>${code(projectQuery)}</pre><p>Mit den Beispieldaten liefert sie Atelier · 10:00.</p>`,
        buildRule,
      ),
      quiz: [
        "Welche Definition erlaubt parallele Buchungen zweier Räume?",
        "UNIQUE (raumId, slot)",
        "UNIQUE (slot)",
        "UNIQUE (raumId)",
        "Mit der Kombination kann derselbe Slot in verschiedenen Räumen auftreten.",
      ],
      lab: visualWorkshop(
        "projekt-sql",
        "SQL-Bausteine einsetzen",
        "Setze Verweis, Eindeutigkeit und Ergebnisabfrage in das Schema ein.",
        [
          step(
            "Fremdschlüssel setzen",
            "Welche Spalte verweist auf Raum.id?",
            box("Raum", "PK id"),
            box("Buchung", "PK id", "raumId", "slot"),
            "Buchung gehört zu Raum",
            [
              outcome("Buchung.id", "Das ist die Kennung des Vorgangs."),
              outcome(
                "Buchung.raumId",
                "Die Raumnummer verbindet die Tabellen.",
                box("SQL", "raumId INTEGER NOT NULL REFERENCES Raum(id)"),
              ),
              outcome("Buchung.slot", "Der Slot gibt die Uhrzeit an."),
            ],
            1,
          ),
          step(
            "Paar absichern",
            "Welche Bedingung verwendest du im Schema?",
            box("Atelier", "10:00"),
            box("Studio", "10:00"),
            "Beide Räume dürfen denselben Slot haben",
            [
              outcome(
                "UNIQUE (raumId, slot)",
                "Das vollständige Paar darf sich nicht wiederholen.",
                box("SQLite akzeptiert beide", "(1, 10:00) und (2, 10:00)"),
              ),
              outcome(
                "UNIQUE (slot)",
                "Studio dürfte heute um 10 Uhr nicht gleichzeitig gebucht werden.",
              ),
              outcome(
                "UNIQUE (raumId)",
                "Atelier dürfte zu keiner anderen Uhrzeit gebucht werden.",
              ),
            ],
            0,
          ),
          step(
            "Zeiten in der Abfrage filtern",
            "Wo steht die gewünschte Uhrzeit?",
            box("JOIN", "Raum.id = Buchung.raumId"),
            box("Ergebnis", "nur um 10 Uhr"),
            "Verknüpfen, dann auswählen",
            [
              outcome("Nur im SELECT", "SELECT wählt hier Ausgabespalten."),
              outcome(
                "Im Tabellennamen",
                "Der Tabellenname benennt die Datenquelle.",
              ),
              outcome(
                "WHERE Buchung.slot = '10:00'",
                "WHERE filtert die verbundenen Zeilen.",
                box("Ergebnis", "Atelier · 10:00"),
              ),
            ],
            2,
          ),
        ],
      ),
      exercises: practice(
        "projektsql",
        [
          cc(
            "Welche Tabelle legst du für das Beispiel zuerst an?",
            "Raum",
            [
              "Buchung mit erfundener Raumkennung",
              "Die Ergebnistabelle der Abfrage",
            ],
            "Raum ist die referenzierte Tabelle und wird zuerst mit Daten befüllt.",
            "Bestimme die Seite, auf die der Fremdschlüssel zeigt.",
          ),
          cc(
            "Wo prüft SQLite, dass ein Pflichtfeld einen Wert hat?",
            "Mit NOT NULL",
            ["Mit SELECT", "Mit JOIN"],
            "NOT NULL verbietet einen fehlenden Wert.",
            "Suche nach einer Spaltenbedingung.",
          ),
        ],
        [
          cc(
            "Die Abfrage zeigt alle Zeiten. Wie bekommst du nur Buchungen des Studios um 11 Uhr?",
            "WHERE Raum.name = 'Studio' AND Buchung.slot = '11:00'",
            [
              "WHERE Raum.name = 'Studio' OR Buchung.slot = '11:00'",
              "SELECT '11:00' ohne WHERE",
            ],
            "Beide Kriterien müssen dieselbe Ergebniszeile treffen.",
            "Formuliere die Filterbedingung nach dem JOIN.",
          ),
          cc(
            "Ein neuer Raum wird gelöscht, während Buchungen auf ihn zeigen. Welche Regel erkennt das Problem?",
            "Der Fremdschlüssel mit aktivierter Prüfung",
            ["Der Texttyp des Slots", "Die Projektüberschrift"],
            "Der Verweis darf nicht ins Leere zeigen.",
            "Bestimme, welche Regel zwei Tabellen verbindet.",
          ),
        ],
      ),
    }),
    lesson(id, "3", 16, {
      id: "inf10-projekt-test",
      title: "Testen und dokumentieren",
      subtitle: "Erwartung und Beobachtung nachvollziehbar machen",
      why: "Mit einem reproduzierbaren Test kann eine andere Person denselben Fehler finden und die Korrektur überprüfen.",
      rule: testRule,
      terms: [
        [
          "Testfall",
          "Ausgangslage → Eingabe → Soll → Ist",
          "Legt fest, wie eine bestimmte Anforderung überprüft wird.",
        ],
        [
          "Projektdokumentation",
          "Modell, Einrichtung, Regeln, Tests",
          "Hilft dem Team, das Ergebnis zu verstehen und weiterzubearbeiten.",
        ],
      ],
      html: explain(
        [
          "Ein Test beginnt mit bekannten Daten und einer Erwartung. Ein Erfolgsfall allein prüft keine Fehlerbehandlung. Teste eine zulässige Buchung, die doppelte Buchung desselben Raums und Slots und den Verweis auf einen unbekannten Raum. Kontrolliere beim Fehlschlag auch, dass keine zusätzliche Buchungszeile entstanden ist.",
          "Schreibt für die Übergabe euer Ziel, Modell, Voraussetzungen, SQL-Befehle und Testprotokoll auf. Dokumentiert auch offene Entscheidungen und Einschränkungen, etwa den einzelnen Projekttag. Ein anderes Team kann mit diesen Angaben das Schema aufbauen, die Abfrage ausführen und Soll und Ist nachprüfen.",
        ],
        `<p>Ausgangsdaten: Atelier um 10 Uhr ist belegt. Testeingabe: ${code("INSERT INTO Buchung VALUES (12, 1, '10:00');")} Soll: Eindeutigkeitsfehler, Bestandszeile bleibt unverändert. Im SQLite-Beispiel wird der Versuch mit UNIQUE abgefangen. Notiere im eigenen Protokoll die tatsächliche Meldung deines Datenbanksystems.</p><strong>Vorlage für dein Testprotokoll</strong><dl class="test-record"><dt>Ausgangslage</dt><dd>Raum 1 hat um 10 Uhr Buchung 11.</dd><dt>Versuch</dt><dd>Raum 1 um 10 Uhr erneut buchen.</dd><dt>Soll</dt><dd>Ablehnung. Buchung 11 bleibt als einzige Zeile.</dd><dt>Ist und Folgerung</dt><dd>Trage die tatsächliche Meldung und den geprüften Bestand ein.</dd></dl>`,
        testRule,
      ),
      quiz: [
        "Welche Zusatzprüfung gehört zum abgewiesenen Versuch?",
        "Die vorhandene Buchung bleibt erhalten und keine doppelte Zeile kommt dazu.",
        "Alle Buchungen fehlen danach.",
        "Der Test zählt allein wegen der Fehlermeldung als Fehler.",
        "Eine erwartete Ablehnung ist ein bestandenes Testergebnis, wenn auch der Datenbestand korrekt bleibt.",
      ],
      lab: bookingLab,
      exercises: practice(
        "projekttest",
        [
          cc(
            "Welche Eingabe deckt den Fremdschlüsselfall ab?",
            "Eine Buchung für einen unbekannten Raum",
            [
              "Eine zulässige Buchung für Studio",
              "Die Anzeige der Tabelle Raum",
            ],
            "Die Raumnummer im Fremdschlüssel fehlt in der Zieltabelle.",
            "Teste einen Verweis ohne Partner.",
          ),
          cc(
            "Welche Angaben machen den Test reproduzierbar?",
            "Ausgangsdaten, Eingabe, Soll und Ist",
            ["Nur die Uhrzeit des Tests", "Nur die Bewertung klappt"],
            "Die Angaben reichen, um denselben Fall auszuführen und zu beurteilen.",
            "Überlege, was ein anderes Team tatsächlich eingeben muss.",
          ),
        ],
        [
          cc(
            "Die Datenbank lehnt eine Doppelbuchung ab, löscht aber dabei die erste Buchung. Wie fällt die Abnahme aus?",
            "Der Test fällt durch, weil der Bestand beschädigt wurde.",
            [
              "Der Test besteht wegen der Ablehnung.",
              "Der Test wird ohne Prüfung als freiwillig gewertet.",
            ],
            "Die Bestandszeile sollte unverändert bleiben.",
            "Prüfe Rückmeldung und Zustand getrennt.",
          ),
          cc(
            "Ein anderes Team kann euer Schema ausführen, aber die Prüfung unbekannter Räume schlägt fehl. Welche Voraussetzung dokumentierst du?",
            "PRAGMA foreign_keys = ON für jede SQLite-Verbindung",
            ["Nur die verwendete Schrift", "Nur den Namen der ZIP-Datei"],
            "SQLite muss Fremdschlüssel in der verwendeten Verbindung prüfen.",
            "Welche Verbindungseinstellung gehört zur Einrichtung?",
          ),
        ],
      ),
    }),
  ],
};
