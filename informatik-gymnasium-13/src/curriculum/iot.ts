import { topic } from "./topic";
import { models } from "../lab/models";

export const sensor = topic({
  id: "sensor",
  title: "Sensor, Steuerung und Aktor",
  subtitle: "Eine Lüftung für das Gewächshaus entwerfen",
  paragraphs: [
    "Im Internet der Dinge (IoT) tauschen vernetzte physische Gegenstände Messwerte oder Steuerinformationen aus. Ein Sensor erfasst eine physikalische Größe. Ein Mikrocontroller verarbeitet das Signal. Ein Aktor wirkt auf die Umgebung ein. Erst die Vernetzung macht eine lokale Steuerung zum Teil eines IoT-Systems.",
    "Plane für eine Physical-Computing-Plattform eine Messschleife. Lies die Temperatur, prüfe die Gültigkeit und vergleiche mit dem Grenzwert. Setze den Ausgang für eine Modell-LED, die den Lüfter vertritt. Übermittle gültige Werte an die Anzeige. Lege bei Messfehlern einen sicheren Zustand für das konkrete Modell fest.",
  ],
  example:
    "<p>Bei 24 °C gilt die Regel einschalten ab 24 °C bereits. Prüfe mit 23, 24 und 25 °C die Fälle darunter, gleich und darüber. Übertrage die Logik im Unterricht auf die Platine und protokolliere Soll und Ist. In der Werkstatt simulierst du gültige Messungen.</p>",
  rule: "Der Sensor misst, die Steuerung entscheidet und der Aktor verändert die Umgebung.",
  terms: [
    ["Aktor", "Bauteil, das ein Steuersignal in eine physische Wirkung umsetzt."],
    ["Schaltschwelle", "Wert, an dem die Steuerregel ihr Ergebnis wechselt."],
  ],
  quiz: [
    "Was ist im Gewächshaus der Aktor?",
    "Lüfter",
    "Temperaturfühler",
    "Messwert",
    "Der Lüfter bewegt die Luft.",
  ],
  comparison: {
    question:
      "Ab 24 °C schaltet der Lüfter ein, unter 22 °C aus. Wie entwickelt sich der anfangs ausgeschaltete Lüfter nach den beiden Messungen?",
    hint: "Im Zwischenbereich bleibt der vorherige Zustand erhalten.",
    pairs: [
      ["20 °C, dann 21 °C", "Aus → aus", "Beide Werte liegen unter der Ausschaltgrenze."],
      ["22 °C, dann 24 °C", "Aus → an", "Erst der zweite Wert erreicht die Einschaltgrenze."],
      ["25 °C, dann 23 °C", "An → an", "Der zweite Wert reicht nicht zum Ausschalten."],
      [
        "24 °C, dann 21 °C",
        "An → aus",
        "Die erste Messung erreicht die obere Grenze, die zweite unterschreitet die untere.",
      ],
    ],
  },
  guided: [
    [
      "Welche Auswirkung hat 20 °C bei Einschalten ab 22 °C?",
      "Aus",
      ["An", "Der Messwert liegt noch unter der Einschaltschwelle."],
      ["Immer Fehler", "Ein Wert unter der Schwelle kann eine gültige Messung sein."],
      "20 liegt unter 22.",
      "Vergleiche Messung und Grenze.",
    ],
    [
      "Was ergänzt die lokale Messschleife um Vernetzung?",
      "Übermittlung an einen Server",
      ["Eine weitere lokale LED", "Die zweite LED bleibt am selben Gerät."],
      ["Ein größeres Gehäuse", "Die Größe des Gehäuses schafft keine Datenverbindung."],
      "Ein anderer Rechner kann den Messwert verarbeiten.",
      "Suche den Datenaustausch.",
    ],
  ],
  transfer: [
    [
      "Der Messwert pendelt zwischen 23 und 24 °C. Welche Regel vermeidet ständiges Umschalten?",
      "Ab 24 an, erst unter 22 aus",
      ["Bei 24 an, darunter aus", "Bei 23 °C würde diese Regel sofort wieder ausschalten."],
      [
        "Bei jedem Messwert umschalten",
        "Die Ausgabe soll sich bei stabilen Messungen nicht ständig ändern.",
      ],
      "Zwei Grenzen lassen dazwischen den vorigen Zustand bestehen.",
      "Denke an einen Bereich mit unverändertem Zustand.",
    ],
    [
      "Ein Sensor meldet einen Fehlercode. Wie bewahrst du den Verlauf vor erfundenen Temperaturen?",
      "Fehler separat markieren",
      ["Code als Temperatur übernehmen", "Der Fehlercode ist kein physikalischer Messwert."],
      ["Letzten Wert als neue Messung speichern", "Ein früherer Wert belegt keine aktuelle Temperatur."],
      "Eine fehlende Beobachtung soll erkennbar bleiben.",
      "Trenne Status und Messwert.",
    ],
  ],
  lab: models.sensor,
});

export const server = topic({
  id: "server",
  title: "Vom Messwert zum Verlauf",
  subtitle: "Eine lokale Client-Server-Anwendung im Team planen",
  paragraphs: [
    "Der Client sendet eine Messung mit Gerätekennung, Zeitpunkt, Einheit und Wert an den Server im lokalen Netz. Vereinbart eine Nachricht, etwa JSON über HTTPS. Der Server prüft Felder und Datentypen, legt die Messung dauerhaft ab und bestätigt den Erfolg. Ein zweiter Client holt den Verlauf zur Anzeige.",
    "Teilt euch im Unterricht in Messstation, Server und Anzeige auf. Vereinbart vor dem Programmieren Beispielnachrichten und Fehlerantworten. Speichert eine Messung pro Gerät und Zeitpunkt in einer Tabelle. Vergleicht nach einem Neustart die Anzeige mit dem Messprotokoll und testet auch Wiederholungen derselben Nachricht.",
  ],
  example:
    "<p>Die Station meldet für 10 Uhr 24 °C. Nach dem bestätigten Schreiben kann die Anzeige diesen Punkt auch nach einem Serverneustart laden. In einer bloßen Liste im Arbeitsspeicher geht er beim Neustart verloren.</p>",
  rule: "Eine Erfolgsmeldung für dauerhafte Speicherung folgt erst auf das erfolgreiche Schreiben.",
  terms: [
    ["Client", "Fordert eine Leistung an."],
    ["Persistenz", "Daten bleiben über das Ende eines Programmlaufs hinaus erhalten."],
  ],
  quiz: [
    "Welche Aufgabe hat JSON im Beispiel?",
    "Felder und Werte strukturieren",
    "Daten dauerhaft speichern",
    "Geräte mit Strom versorgen",
    "JSON legt die Darstellung der Nachricht fest.",
  ],
  comparison: {
    question: "Wie viele verschiedene Messungen stehen nach dem Ablauf in der anfangs leeren Datenbank?",
    hint: "Pro Gerät und Zeitpunkt zählt nur ein Messwert, auch wenn dieselbe Nachricht mehrfach ankommt.",
    pairs: [
      ["Keine Nachricht erreicht den Server.", "0", "Ohne empfangene Nachricht entsteht kein Eintrag."],
      [
        "Station A meldet denselben Messpunkt dreimal.",
        "1",
        "Alle drei Nachrichten haben denselben Schlüssel.",
      ],
      [
        "A und B melden je einen Messpunkt um 10 Uhr.",
        "2",
        "Die Gerätekennung unterscheidet die beiden Messungen.",
      ],
      [
        "A meldet um 9 und 10 Uhr, B um 10 Uhr.",
        "3",
        "Alle drei Paare aus Gerät und Uhrzeit unterscheiden sich.",
      ],
    ],
  },
  guided: [
    [
      "Wer prüft vor der Speicherung den Datentyp?",
      "Server",
      ["Nur die Anzeige", "Die Anzeige liest den Wert erst nach der Ablage."],
      ["Nur der Sensor", "Auch beim Empfänger muss das Nachrichtenformat geprüft werden."],
      "Die empfangende Anwendung muss ungültige Daten ablehnen.",
      "Betrachte den Eingang der Datenbank.",
    ],
    [
      "Welcher Test prüft Persistenz?",
      "Nach dem Neustart erneut lesen",
      ["Vor dem Senden messen", "Eine Messung vor dem Senden prüft die Speicherung noch nicht."],
      [
        "Eine LED einschalten",
        "Eine leuchtende LED sagt nichts über den Datenbestand nach einem Neustart.",
      ],
      "Der Eintrag soll einen Prozessneustart überstehen.",
      "Löse den Speicherinhalt vom laufenden Prozess.",
    ],
  ],
  transfer: [
    [
      "Die Bestätigung geht verloren, dieselbe Messung kommt erneut. Wie vermeidest du doppelte Punkte bei höchstens einer Messung pro Gerät und Zeitpunkt?",
      "Gerät und Zeitpunkt als eindeutiges Paar prüfen",
      [
        "Nur nach Temperatur unterscheiden",
        "Gleiche Temperaturen können zu verschiedenen Zeiten auftreten.",
      ],
      ["Jede Nachricht doppelt schreiben", "Die erneute Nachricht beschreibt dieselbe Beobachtung."],
      "Gleiche Temperaturen können zu verschiedenen Zeiten auftreten.",
      "Erkenne die einzelne Beobachtung.",
    ],
    [
      "Zwei Stationen melden zur gleichen Zeit in unterschiedlichen Einheiten. Was braucht der Vergleich?",
      "Vorher in eine gemeinsame Einheit umrechnen",
      ["Die größeren Zahlen bevorzugen", "Die Zahl hängt von der verwendeten Skala ab."],
      ["Alle Einheiten löschen", "Ohne Einheiten geht die Bedeutung der Zahlen verloren."],
      "Erst dieselbe Skala erlaubt einen sinnvollen Vergleich.",
      "Prüfe die Bedeutung der Zahlen.",
    ],
  ],
  lab: models.server,
});

export const schutz = topic({
  id: "schutz",
  title: "Fernzugriff verantworten",
  subtitle: "Eine Anzeige für Gäste und Technik abgrenzen",
  paragraphs: [
    "Eine Fernanzeige kann unnötige Kontrollfahrten sparen. Zusätzliche Zugangswege erhöhen das Risiko unbefugter Einsicht und falscher Steuerbefehle. Zeitreihen aus einem Haushalt können Anwesenheit verraten. Prüfe, welche Daten wirklich gebraucht werden und wie lange.",
    "Für den Unterricht plant ihr eine von der Schule verwaltete, verschlüsselte Verbindung über einen freigegebenen Zugang. Prüft die Identität und begrenzt Rechte auf dem Server. Ordnet Rollen und regelmäßige Updates verbindlich zu, beschränkt Netzverbindungen per Firewall und schützt die Station vor physischem Zugriff. Testet nur im vorgesehenen Schulaufbau.",
  ],
  example:
    "<p>Der Lesedienst ruft die Temperatur ab und erhält 28 °C. Anschließend fordert er an, den Lüfter einzuschalten. Der Server prüft die Rolle und lehnt den Schaltauftrag ab, weil der Lesedienst nur lesen darf. Sendet die Technik denselben Auftrag, gibt der Server ihn frei. Vergleiche die beiden Antworten in der Simulation. Begründe, ob du zu Hause einen solchen Dienst einsetzen würdest. Berücksichtige Mitbewohner, Energiekosten, Wartung und den Ausfall des Dienstes.</p>",
  rule: "Freigaben orientieren sich an der Aufgabe. Eine funktionierende lokale Steuerung begrenzt die Folgen eines Netzausfalls.",
  terms: [
    ["Authentisierung", "Nachweis der eigenen Identität."],
    ["Autorisierung", "Prüfung der Berechtigung für eine Aktion."],
  ],
  quiz: [
    "Welche Maßnahme schützt die Übertragung vor Mitlesen?",
    "Verschlüsselung",
    "Ein Gehäuseschloss",
    "Ein größerer Speicher",
    "Der Inhalt wird für Unbefugte unlesbar übertragen.",
  ],
  comparison: {
    question: "Welche Maßnahme passt unmittelbar zum Ziel der Messstation?",
    hint: "Unterscheide den Schutz der Übertragung, der Bedienung, der Hardware und der gespeicherten Daten.",
    pairs: [
      [
        "Mitlesen auf dem Übertragungsweg erschweren",
        "Verbindung verschlüsseln",
        "Die Verschlüsselung schützt die übertragenen Inhalte.",
      ],
      [
        "Schalten nur für die Technik zulassen",
        "Rollenrechte am Server prüfen",
        "Über die gewünschte Aktion entscheidet die Berechtigung.",
      ],
      [
        "Direkten Griff auf die Platine verhindern",
        "Gehäuse verschließen",
        "Die Barriere begrenzt den physischen Zugriff.",
      ],
      [
        "Keine langen personenbezogenen Verläufe aufbewahren",
        "Alte Messwerte fristgerecht löschen",
        "Eine begrenzte Speicherdauer verkürzt den Verlauf.",
      ],
    ],
  },
  guided: [
    [
      "Was darf der Lesedienst im Modell?",
      "Messwerte abrufen",
      ["Geräte schalten", "Das Schalten verändert den Zustand des Geräts."],
      ["Konten freischalten", "Kontenverwaltung ist eine eigene Aufgabe."],
      "Die Rolle dient der Anzeige.",
      "Prüfe den Namen der Rolle.",
    ],
    [
      "Was ist eine physische Maßnahme?",
      "Abschließbares Gehäuse",
      ["Rollenkonzept", "Rollen steuern logische Berechtigungen."],
      ["Updateplan", "Ein Zeitplan verhindert keinen direkten Zugriff auf die Platine."],
      "Das Gehäuse erschwert direkten Zugriff.",
      "Suche eine räumliche Barriere.",
    ],
  ],
  transfer: [
    [
      "Die Anzeige verbirgt den Schaltknopf. Warum prüft der Server zusätzlich Rechte?",
      "Eine Oberfläche erzwingt keine Berechtigung am Dienst.",
      [
        "Weil Messwerte sonst verschwinden.",
        "Die Speicherung ist eine andere Aufgabe als die Rechteprüfung.",
      ],
      ["Weil Verschlüsselung alle Rechte vergibt.", "Vertraulichkeit bestimmt keine Rollenrechte."],
      "Der Dienst entscheidet unabhängig von der Oberfläche.",
      "Wo wird die Aktion ausgeführt?",
    ],
    [
      "Eine Gemeinde braucht nur Wochenwerte vieler Häuser. Welche Veröffentlichung schont die Privatsphäre eher?",
      "Zusammengefasste Wochenwerte großer Gruppen",
      ["Minutenwerte je Wohnung", "Feine Zeitreihen lassen eher auf Anwesenheit schließen."],
      ["Namen neben Einzelkurven", "Namen erlauben die Zuordnung zu einzelnen Personen."],
      "Weniger Details erschweren Rückschlüsse auf einzelne Haushalte.",
      "Prüfe den Zweck der Auswertung.",
    ],
  ],
  lab: models.schutz,
});
