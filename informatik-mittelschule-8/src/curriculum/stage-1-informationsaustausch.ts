import { bigDataLab, portalLab, privacyLab, searchLab } from "../lab/information-labs";
import type { Stage } from "../model/types";
import { cc, explain, lesson, practice } from "./helpers";

const id = "stage-1-informationsaustausch";

export const STAGE_INFORMATIONSAUSTAUSCH: Stage = {
  id,
  stageNumber: 1,
  title: "Digitaler Informationsaustausch",
  subtitle: "Portale verstehen, Entscheidungen begründen und Daten schützen",
  icon: "network",
  accent: "teal",
  badgeTitle: "Portale und Datenschutz",
  lehrplanLabel: "Inf8 LB 1",
  module: "1",
  lessons: [
    lesson(id, "1", 1, {
      id: "ms8-informationssysteme",
      title: "Wie ein Online-Portal antwortet",
      subtitle: "Browser, Dienst und Datenbestand",
      why: "Wenn du eine Aufgabe öffnest, arbeiten mehrere Teile eines Informationssystems zusammen.",
      figureId: "fig-portal",
      lab: portalLab,
      html: explain(
        [
          "Ein digitales <strong>Informationssystem</strong> erfasst, speichert und verarbeitet Daten. Die Oberfläche im Browser zeigt dir daraus passende Informationen.",
          "Der <strong>Browser</strong> sendet eine Anfrage. Die Software des Dienstes auf einem <strong>Server</strong> prüft sie, greift bei Bedarf auf gespeicherte Daten zu und schickt eine Antwort. Der Browser stellt sie dar.",
          "Eine Lernplattform kann anzeigen, welche Aufgaben zu deinem Kurs gehören. Ein Berufsportal verwendet deine Suchfilter, um passende Angebote aus seinem Datenbestand auszuwählen.",
        ],
        "Du öffnest im Kurs „Informatik“ die nächste Aufgabe. Der Dienst findet sie zu deinem Kurs und liefert Text und Material an deinen Browser.",
        "Anfrage → Verarbeitung im Dienst → Antwort im Browser.",
      ),
      rule: "Anfrage → Verarbeitung im Dienst → Antwort im Browser.",
      terms: [
        ["Anfrage", "Bitte um Daten oder eine Aktion", "Der Browser schickt sie an den Dienst."],
        ["Datenbestand", "Gespeicherte Daten", "Beispiel: Aufgaben und Zuordnung zu Kursen."],
      ],
      quiz: [
        "Wer sucht im Modell die passende Kursaufgabe heraus?",
        "Die Software auf dem Server",
        "Der Bildschirm",
        "Die Tastatur",
        "Der Dienst ordnet die Anfrage dem Kurs zu und lädt die passenden Daten.",
      ],
      exercises: practice(
        "portal",
        [
          cc(
            "Du tippst bei einer Lernplattform auf „Aufgabe öffnen“. Was ist der erste Schritt?",
            "Der Browser sendet eine Anfrage.",
            ["Die Antwort erscheint zuerst.", "Der Server druckt die Aufgabe."],
            "Durch den Klick weiß der Browser, welche Aktion er anfragen soll.",
            "Verfolge die Pfeile von links nach rechts.",
          ),
          cc(
            "Wo kann ein Portal hinterlegte Praktikumsangebote nachschlagen?",
            "Im Datenbestand",
            ["Nur auf dem Bildschirm", "In der Tastatur"],
            "Angebote werden gespeichert und bei Bedarf ausgewählt.",
            "Suche die Station, die Daten bereithält.",
          ),
          cc(
            "Was zeigt die Oberfläche nach erfolgreicher Suche an?",
            "Die Trefferliste",
            ["Die ungefilterte Datenbankdatei", "Nur die Felder der Anfrage"],
            "Die Trefferliste ist die aufbereitete Antwort.",
            "Unterscheide Suchwort und Ergebnis.",
          ),
        ],
        [
          cc(
            "Zwei Lernende öffnen denselben Menüpunkt und sehen unterschiedliche Aufgaben. Welche Erklärung passt?",
            "Der Dienst wählt Aufgaben anhand ihrer Kurszuordnung aus.",
            [
              "Der Bildschirm würfelt verschiedene Aufgaben.",
              "Beide Anfragen müssen dieselbe Kennung enthalten.",
            ],
            "Der Menüpunkt allein legt die Kurszuordnung nicht fest.",
            "Überlege, welche Daten serverseitig verfügbar sind.",
          ),
          cc(
            "Ein Berufsportal zeigt ein Angebot weiterhin mit abgelaufenem Datum. Welche Stelle solltest du zuerst prüfen?",
            "Den gespeicherten Eintrag und seine Aktualisierung",
            ["Die Lautstärke des Geräts", "Die Spracheinstellung der Tastatur"],
            "Auch ein korrekt angezeigter Eintrag kann veraltet sein.",
            "Trenne Darstellung und Inhalt.",
          ),
          cc(
            "Ein Dienst liefert die richtige Aufgabe, im Browser bleibt die Liste leer. Welche Spur passt zur Beobachtung?",
            "Die Darstellung der Antwort im Browser prüfen",
            ["Die Eingabefelder der Suche neu erfinden", "Die Aufgabe aus dem Datenbestand löschen"],
            "Die Antwort enthält bereits die Aufgabe.",
            "Gehe den Weg der Antwort ab.",
          ),
        ],
      ),
    }),
    lesson(id, "1", 2, {
      id: "ms8-berufsportal",
      title: "Treffer für eine Entscheidung nutzen",
      subtitle: "Filtern, prüfen und abwägen",
      why: "Du kannst Suchergebnisse eingrenzen und begründen, welches Angebot zu dir passt.",
      figureId: "fig-offers",
      lab: searchLab,
      html: explain(
        [
          "Formuliere zuerst, was du brauchst: zum Beispiel Werkstattarbeit im Umkreis von 5 km. Ein <strong>Filter</strong> blendet Einträge aus, die ein Kriterium nicht erfüllen.",
          "Vergleiche bei den Treffern Entfernung, Tätigkeit und Verlässlichkeit. Prüfe, von wem der Eintrag stammt und ob Termin und Kontakt stimmen. Die Reihenfolge der Treffer allein verrät nicht, welcher am besten passt.",
          "Auf einer Lernplattform kannst du ähnlich vorgehen: Wähle dein Thema, lies Aufgabenbeschreibung und Hilfen und prüfe, ob das Material zu deinem Lernziel passt.",
        ],
        "Das Modell zeigt für 5 km und Werkstattarbeit zwei Treffer. Nur die Fahrradwerkstatt ist bestätigt. Für eine verbindliche Planung prüfst du den Termin direkt beim Betrieb.",
        "Lege Kriterien fest, prüfe die Quelle und begründe deine Entscheidung mit den Trefferdaten.",
      ),
      rule: "Kriterien → Treffer → Quellenprüfung → Entscheidung.",
      terms: [
        ["Filter", "Schränkt die Treffer nach einem Kriterium ein", "Beispiel: höchstens 5 km."],
        [
          "Quellenprüfung",
          "Herkunft und Aktualität prüfen",
          "Beispiel: Termin beim Betrieb bestätigen.",
        ],
      ],
      quiz: [
        "Was prüfst du vor einer Bewerbung bei einem Treffer?",
        "Ob der Betrieb Angebot und Termin bestätigt",
        "Ob der Treffer an erster Stelle steht",
        "Ob die Anzeige ein großes Bild hat",
        "Eine Bestätigung vom Betrieb ist für die Planung aussagekräftiger als Reihenfolge oder Gestaltung.",
      ],
      exercises: practice(
        "angebote",
        [
          cc(
            "Welche Einstellung ist für höchstens 5 km passend?",
            "Entfernung ≤ 5 km",
            ["Entfernung > 5 km", "Entfernung = 8 km"],
            "5 km gehören beim Begriff „höchstens“ noch dazu.",
            "Suche eine Grenze nach oben.",
          ),
          cc(
            "Was bewirkt der Filter „nur Werkstatt“?",
            "Einträge ohne Werkstattarbeit verschwinden aus der Trefferliste.",
            ["Die Einträge werden aus dem Portal gelöscht.", "Jeder Treffer wird zum Werkstattangebot."],
            "Der Filter verändert die Anzeige, der Datenbestand bleibt bestehen.",
            "Unterscheide Trefferliste und Datenbestand.",
          ),
          cc(
            "Ein Angebot hat kein Datum. Wie klärst du, ob es noch gilt?",
            "Beim Betrieb nachfragen",
            ["Die Schrift vergrößern", "Den Radius ändern"],
            "Der Betrieb kann den aktuellen Stand bestätigen.",
            "Suche die Stelle, die das Angebot macht.",
          ),
        ],
        [
          cc(
            "Du willst im Umkreis von 5 km in einer bestätigten Werkstatt arbeiten. Fahrradwerkstatt: 4 km, bestätigt. Bibliothek: 2 km, bestätigt. Reparaturtreff: 3 km, unbestätigt. Was passt?",
            "Die Fahrradwerkstatt erfüllt alle Kriterien.",
            [
              "Die Bibliothek zählt wegen der kurzen Entfernung.",
              "Der Reparaturtreff zählt, weil er näher liegt.",
            ],
            "Entfernung, Tätigkeit und Status müssen zusammen passen.",
            "Prüfe jede Bedingung für jeden Treffereintrag.",
          ),
          cc(
            "Du willst auf einer Lernplattform Zellbezüge üben. Wo startest du?",
            "Beim Material zu Zelladressen und Kopieren von Formeln",
            [
              "Bei der beliebtesten Aufgabe zu Bilddateien",
              "Beim neuesten Beitrag ohne Aufgabenbeschreibung",
            ],
            "Inhalt und Lernziel stimmen beim ersten Treffer überein.",
            "Gehe vom Lernziel aus.",
          ),
          cc(
            "Nach Filtern findest du null Praktika, obwohl der Ort mehrere Betriebe hat. Was prüfst du zuerst?",
            "Ob die Kriterien zu eng sind oder Einträge fehlen",
            [
              "Ob damit bewiesen ist, dass niemand Praktika anbietet",
              "Ob alle Betriebe aus dem Ort weggezogen sind",
            ],
            "Die Anzahl zeigt Treffer im System unter den gewählten Bedingungen.",
            "Was war Voraussetzung für einen angezeigten Treffer?",
          ),
        ],
      ),
    }),
    lesson(id, "1", 3, {
      id: "ms8-datenschutz",
      title: "Was ein Dienst über dich erfährt",
      subtitle: "Datenschutzhinweise und Freigaben",
      why: "Du kannst prüfen, welche Daten für deine Aufgabe erforderlich sind und welche du freiwillig teilst.",
      figureId: "fig-privacy",
      lab: privacyLab,
      html: explain(
        [
          "<strong>Personenbezogene Daten</strong> lassen sich einer Person zuordnen, etwa Name oder ein mit dem Konto verknüpfter Standort. Daten können aus einem Formular, aus einer Berechtigung oder aus der Nutzung des Dienstes stammen.",
          "Im Datenschutzhinweis suchst du, welche Daten erhoben werden, wozu sie dienen, wer sie erhält und wie lange sie gespeichert werden. Prüfe zusätzlich, welche Freigaben du in den Einstellungen ändern kannst.",
          "Für den Zugang zu einem Kurs kann der Dienst eine Kurskennung benötigen. Für eine Suche nach Angeboten in der Nähe kannst du einen Ort eingeben oder den Standort freigeben. Personalisierte Werbung verfolgt einen anderen Zweck.",
        ],
        "Du willst im Modell nur den Kurs öffnen. Dazu genügt die Kurskennung. Standort und Werbeprofil bleiben ausgeschaltet.",
        "Prüfe Daten, Zweck und Empfänger. Teile nur, was du für deinen Zweck brauchst.",
      ),
      rule: "Daten, Zweck und Empfänger vor einer Freigabe prüfen.",
      terms: [
        ["Berechtigung", "Erlaubt Zugriff auf bestimmte Gerätedaten", "Beispiel: Standortzugriff."],
        [
          "Datenschutzhinweis",
          "Erklärt die Verarbeitung von Daten",
          "Suche Zweck, Empfänger und Speicherdauer.",
        ],
      ],
      quiz: [
        "Welcher Hinweis hilft direkt bei der Frage, wer Klickdaten erhält?",
        "Die Angaben zu Empfängern",
        "Die Liste der Schriftgrößen",
        "Der Name der Startseite",
        "Im Abschnitt zu Empfängern steht, wer Daten erhält oder zu welchen Gruppen Empfänger gehören.",
      ],
      exercises: practice(
        "freigaben",
        [
          cc(
            "Die App fragt nach Standort, du willst nur einen Kurs öffnen. Was passt?",
            "Standortzugriff ausgeschaltet lassen",
            ["Standort dauerhaft teilen", "Standort im Chat veröffentlichen"],
            "Der Kurszugang benötigt im Modell nur die Kennung.",
            "Überlege, welche Daten die Aktion wirklich braucht.",
          ),
          cc(
            "Wo steht im Hinweis, warum ein Feld erfasst wird?",
            "Bei den Zwecken der Verarbeitung",
            ["Bei der Bildschirmauflösung", "Bei der Gestaltung"],
            "Der Zweck beschreibt das Ziel der Verarbeitung.",
            "Suche die Antwort auf „Wofür?“",
          ),
          cc(
            "Ein Hinweis nennt einen externen Werbepartner. Welche Frage beantwortet das?",
            "Wer Daten erhalten kann",
            ["Wie sich eine Formel kopiert", "Welche Note die Plattform vergibt"],
            "Ein Werbepartner ist ein möglicher Empfänger.",
            "Suche die Antwort auf „An wen?“",
          ),
        ],
        [
          cc(
            "Angebote lassen sich per Ortssuche oder durch genauen GPS-Standort anzeigen. Du suchst nur in deinem Heimatort. Was reicht?",
            "Den Ortsnamen eingeben",
            ["Dauerhafte Standortfreigabe erteilen", "Den Browserverlauf veröffentlichen"],
            "Der ungefähre Ort genügt in diesem Fall für passende Ergebnisse.",
            "Vergleiche die Datenmenge bei gleichem Nutzen.",
          ),
          cc(
            "Die Plattform sagt: „Wir verwenden deine Klicks für personalisierte Anzeigen.“ Was kannst du daraus ablesen?",
            "Den Zweck der Klickauswertung",
            ["Die exakte Speicherdauer", "Die Namen aller Empfänger"],
            "Der Satz nennt den Zweck; Speicherdauer und Empfänger brauchen eigene Angaben.",
            "Welche Frage beantwortet der Satz tatsächlich?",
          ),
          cc(
            "Du brauchst eine Kurskennung; Werbung ist abschaltbar. Welche Einstellung passt zum reinen Kursbesuch?",
            "Kurskennung verwenden und Werbepersonalisierung ausschalten.",
            [
              "Beides freigeben, weil ein Login auch Werbung braucht.",
              "Werbung einschalten und die Kurskennung weglassen.",
            ],
            "Zugang und Werbung haben unterschiedliche Zwecke.",
            "Prüfe jede Freigabe einzeln.",
          ),
        ],
      ),
    }),
    lesson(id, "1", 4, {
      id: "ms8-big-data",
      title: "Wie aus Klicks Muster werden",
      subtitle: "Klickzahlen, Profile und ihre Grenzen",
      why: "Du kannst einschätzen, was Plattformen aus Nutzungsdaten ableiten können.",
      figureId: "fig-big-data",
      lab: bigDataLab,
      html: explain(
        [
          "Bei <strong>Big Data</strong> kommen große Mengen und oft viele Arten von Daten zusammen, die fortlaufend anfallen. Ein Portal kann etwa Suchbegriffe, Zeiten und Klicks auswerten.",
          "<strong>Zusammengefasste</strong> Klickzahlen zeigen, welche Themen oft aufgerufen werden. Ein <strong>Profil</strong> verbindet dagegen Beobachtungen zu einem Konto oder Gerät. Daraus kann ein Anbieter Interessen schätzen und Empfehlungen oder Werbung auswählen.",
          "Ein Klick kann auch Zufall sein. Wenn ein Profil falsch liegt oder Empfehlungen ähnliche Inhalte verstärken, kann die Auswahl einseitig werden. Bewerte Nutzen und Datenfreigabe gemeinsam.",
        ],
        "Nach drei Tagen liegen für Technik 12 Klicks vor, für Kreativ 14 und für Soziales 11. Die Summen zeigen die Beliebtheit der Themen im Modell, aber noch nicht, wer worauf geklickt hat.",
        "Zusammengefasste Daten zeigen Muster. Ein Profil betrifft einen Einzelnen und kann irren.",
      ),
      rule: "Gruppenstatistik und persönliches Profil erlauben verschiedene Aussagen.",
      terms: [
        ["Aggregation", "Einzeldaten zu Kennzahlen zusammenfassen", "Beispiel: Klicks je Thema zählen."],
        [
          "Profil",
          "Beobachtungen zu einem Konto oder Gerät bündeln",
          "Beispiel: geschätztes Interesse an Technik.",
        ],
      ],
      quiz: [
        "Was lässt sich aus „14 Klicks auf Kreativ-Angebote“ allein ablesen?",
        "Wie oft das Thema aufgerufen wurde",
        "Welche 14 Personen geklickt haben",
        "Dass alle Klicks absichtlich waren",
        "Die Summe zählt Aufrufe. Sie enthält weder Namen noch die Beweggründe der Personen.",
      ],
      exercises: practice(
        "klicks",
        [
          cc(
            "6 Klicks am ersten Tag, 2 am zweiten. Wie groß ist die Summe?",
            "8 Klicks",
            ["4 Klicks", "12 Klicks"],
            "Beide Tageszahlen gehen in die Summe ein.",
            "Addiere die Aufrufe beider Tage.",
          ),
          cc(
            "Was gehört eher zu einem Profil als zu einer Gruppensumme?",
            "Ein Konto klickte oft auf Technik.",
            ["Im Portal gab es 14 Klicks auf Kreativ.", "Alle Themen hatten zusammen 37 Klicks."],
            "Beim Profil bleiben Beobachtungen einem Konto zugeordnet.",
            "Achte darauf, ob von einer Person oder einer Gruppe die Rede ist.",
          ),
          cc(
            "Wofür kann ein Dienst Interessenprofile nutzen?",
            "Um Vorschläge auszuwählen",
            ["Um den Standort sicher zu löschen", "Um jede Vermutung zu beweisen"],
            "Die Vorschläge beruhen auf vermuteten Vorlieben.",
            "Denk an die Startseite eines Portals.",
          ),
        ],
        [
          cc(
            "Malik klickt für ein Referat auf mehrere Holzberufe. Das Portal empfiehlt ihm nur noch Werkstätten. Welche Erklärung passt?",
            "Das Profil kann einen Rechercheauftrag mit einem dauerhaften Interesse verwechseln.",
            [
              "Der Dienst kennt seinen Berufswunsch sicher.",
              "Eine Gruppensumme verrät immer seinen Namen.",
            ],
            "Aus Verhalten lässt sich eine Vermutung ableiten, aber keine Gewissheit über die Absicht.",
            "Was kann der Anbieter beobachten?",
          ),
          cc(
            "Das Portal will wissen, welches Thema im April am häufigsten geöffnet wurde. Welche Auswertung reicht dafür?",
            "Klickzahlen pro Thema für April",
            ["Eine Liste der Namen und Standorte", "Vollständige Einzelprofile"],
            "Für den Gruppenvergleich genügen Summen im gewünschten Zeitraum.",
            "Wähle die Daten, die zur Frage passen.",
          ),
          cc(
            "Eine Empfehlung passt gut. Welche Überlegung hilft dir bei der Entscheidung über eine freiwillige Freigabe?",
            "Welchen Nutzen bekomme ich und welche Daten gebe ich dafür ab?",
            [
              "Sind alle Empfehlungen automatisch neutral?",
              "Kann ein gutes Ergebnis die Freigabe unsichtbar machen?",
            ],
            "Eine gute Empfehlung kann einen Nutzen haben; den Datenbedarf prüfst du trotzdem.",
            "Vergleiche Zweck und Datenumfang.",
          ),
        ],
      ),
    }),
  ],
};
