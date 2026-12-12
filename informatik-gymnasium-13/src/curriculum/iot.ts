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
  guided: [
    [
      "Welche Auswirkung hat 20 °C bei Einschalten ab 22 °C?",
      "Aus",
      "An",
      "Immer Fehler",
      "20 liegt unter 22.",
      "Vergleiche Messung und Grenze.",
    ],
    [
      "Was ergänzt die lokale Messschleife um Vernetzung?",
      "Übermittlung an einen Server",
      "Eine weitere lokale LED",
      "Ein größeres Gehäuse",
      "Ein anderer Rechner kann den Messwert verarbeiten.",
      "Suche den Datenaustausch.",
    ],
  ],
  transfer: [
    [
      "Der Messwert pendelt zwischen 23 und 24 °C. Welche Regel vermeidet ständiges Umschalten?",
      "Ab 24 an, erst unter 22 aus",
      "Bei 24 an, darunter aus",
      "Bei jedem Messwert umschalten",
      "Zwei Grenzen lassen dazwischen den vorigen Zustand bestehen.",
      "Denke an einen Bereich mit unverändertem Zustand.",
    ],
    [
      "Ein Sensor meldet einen Fehlercode. Wie bewahrst du den Verlauf vor erfundenen Temperaturen?",
      "Fehler separat markieren",
      "Code als Temperatur übernehmen",
      "Letzten Wert als neue Messung speichern",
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
  guided: [
    [
      "Wer prüft vor der Speicherung den Datentyp?",
      "Server",
      "Nur die Anzeige",
      "Nur der Sensor",
      "Die empfangende Anwendung muss ungültige Daten ablehnen.",
      "Betrachte den Eingang der Datenbank.",
    ],
    [
      "Welcher Test prüft Persistenz?",
      "Nach dem Neustart erneut lesen",
      "Vor dem Senden messen",
      "Eine LED einschalten",
      "Der Eintrag soll einen Prozessneustart überstehen.",
      "Löse den Speicherinhalt vom laufenden Prozess.",
    ],
  ],
  transfer: [
    [
      "Die Bestätigung geht verloren, dieselbe Messung kommt erneut. Wie vermeidest du doppelte Punkte bei höchstens einer Messung pro Gerät und Zeitpunkt?",
      "Gerät und Zeitpunkt als eindeutiges Paar prüfen",
      "Nur nach Temperatur unterscheiden",
      "Jede Nachricht doppelt schreiben",
      "Gleiche Temperaturen können zu verschiedenen Zeiten auftreten.",
      "Erkenne die einzelne Beobachtung.",
    ],
    [
      "Zwei Stationen melden zur gleichen Zeit in unterschiedlichen Einheiten. Was braucht der Vergleich?",
      "Vorher in eine gemeinsame Einheit umrechnen",
      "Die größeren Zahlen bevorzugen",
      "Alle Einheiten löschen",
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
    "<p>Der Lesedienst darf Messwerte sehen. Nur die Technik darf schalten. Vergleiche beide Rollen in der Simulation. Begründe, ob du zu Hause einen solchen Dienst einsetzen würdest. Berücksichtige Mitbewohner, Energiekosten, Wartung und den Ausfall des Dienstes.</p>",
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
  guided: [
    [
      "Was darf der Lesedienst im Modell?",
      "Messwerte abrufen",
      "Geräte schalten",
      "Konten freischalten",
      "Die Rolle dient der Anzeige.",
      "Prüfe den Namen der Rolle.",
    ],
    [
      "Was ist eine physische Maßnahme?",
      "Abschließbares Gehäuse",
      "Rollenkonzept",
      "Updateplan",
      "Das Gehäuse erschwert direkten Zugriff.",
      "Suche eine räumliche Barriere.",
    ],
  ],
  transfer: [
    [
      "Die Anzeige verbirgt den Schaltknopf. Warum prüft der Server zusätzlich Rechte?",
      "Eine Oberfläche erzwingt keine Berechtigung am Dienst.",
      "Weil Messwerte sonst verschwinden.",
      "Weil Verschlüsselung alle Rechte vergibt.",
      "Der Dienst entscheidet unabhängig von der Oberfläche.",
      "Wo wird die Aktion ausgeführt?",
    ],
    [
      "Eine Gemeinde braucht nur Wochenwerte vieler Häuser. Welche Veröffentlichung schont die Privatsphäre eher?",
      "Zusammengefasste Wochenwerte großer Gruppen",
      "Minutenwerte je Wohnung",
      "Namen neben Einzelkurven",
      "Weniger Details erschweren Rückschlüsse auf einzelne Haushalte.",
      "Prüfe den Zweck der Auswertung.",
    ],
  ],
  lab: models.schutz,
});
