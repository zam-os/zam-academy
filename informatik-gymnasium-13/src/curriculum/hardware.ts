import { models } from "../lab/models";
import { topic } from "./topic";
import { registerLab } from "../lab/register";

export const vonNeumann = topic({
  id: "von-neumann",
  title: "Von-Neumann-Architektur",
  subtitle: "Den Weg eines Befehls durch den Rechner verfolgen",
  paragraphs: [
    "Die CPU enthält Steuerwerk und Rechenwerk. Der Speicher hält im Von-Neumann-Modell Programm und Daten. Ein- und Ausgabe verbinden das System mit seiner Umgebung. Adressbus, Datenbus und Steuerbus übertragen beispielsweise Speicheradresse, Befehlswort oder Daten sowie ein Lese- oder Schreibsignal.",
    "Der Befehlszähler nennt die Adresse des nächsten Befehls. Die CPU holt das Wort, decodiert seine Bedeutung und führt es aus. Moderne Rechner folgen weiterhin dem Prinzip des gespeicherten Programms und verwenden etwa getrennte Zwischenspeicher für Befehle und Daten sowie mehrere Rechenkerne.",
  ],
  example:
    "<p>Der Befehlszähler steht auf 12. Das Steuerwerk gibt Adresse 12 und „Lesen“ aus. Der Speicher liefert das Befehlswort über den Datenbus. Erst nach der Decodierung steht fest, ob zusätzlich ein Datenwert geladen werden muss.</p>",
  rule: "Die Adresse wählt einen Ort, das Steuersignal die Aktion und der Datenbus trägt den Wert.",
  terms: [
    ["Befehlszyklus", "Holen, decodieren, ausführen."],
    [
      "Von-Neumann-Prinzip",
      "Programme und Daten werden im gemeinsamen adressierbaren Speicher gehalten.",
    ],
  ],
  quiz: [
    "Welcher Bus überträgt beim Holen des Befehls die Speicheradresse?",
    "Adressbus",
    "Datenbus",
    "Steuerbus",
    "Die Adresse bestimmt, welche Speicherzelle gelesen wird.",
  ],
  lab: models.bus,
  comparison: {
    question: "Welche Komponente des Von-Neumann-Modells übernimmt die Aufgabe?",
    hint: "Trenne Speichern, Rechnen, Steuern und die Übertragung von Werten.",
    pairs: [
      ["Eine Differenz berechnen", "Rechenwerk", "Hier findet die arithmetische Operation statt."],
      ["Einen Befehl decodieren", "Steuerwerk", "Das Steuerwerk leitet die nötigen Signale ab."],
      [
        "Ein Datenwort zwischen Prozessor und Speicher übertragen",
        "Datenbus",
        "Das Wort selbst läuft über die Datenleitungen.",
      ],
      [
        "Befehle und Daten gemeinsam aufbewahren",
        "Hauptspeicher",
        "Beide Wortarten liegen im adressierbaren Speicher.",
      ],
    ],
  },
  guided: [
    [
      "Wo werden Programm und Daten im Basismodell gehalten?",
      "Im gemeinsamen Speicher",
      ["In der Ein- und Ausgabeeinheit", "Ein- und Ausgabe verbinden den Rechner mit seiner Umgebung."],
      ["Nur im Rechenwerk", "Das Rechenwerk führt Operationen aus."],
      "Das gespeicherte Programm ist das zentrale Prinzip.",
      "Unterscheide Speicherort und Ausführung.",
    ],
    [
      "Welche Einheit berechnet eine Summe?",
      "Rechenwerk",
      ["Adressteil des Busses", "Eine Adresse bestimmt den Speicherort."],
      ["Eingabegerät", "Das Eingabegerät liefert Daten zur Verarbeitung."],
      "Das Rechenwerk führt die arithmetische Operation aus.",
      "Suche die Komponente für Arithmetik.",
    ],
  ],
  transfer: [
    [
      "Der nächste Befehl liegt an Adresse 31. Der Speicher liefert das Wort 7. Welche Information ist die Adresse?",
      "31",
      ["7", "Das ist der Inhalt der Zelle."],
      ["Der addierte Wert", "Beim Holen eines Befehls ist noch keine Addition nötig."],
      "Die Adresse bezeichnet die Zelle, nicht deren Wort.",
      "Trenne Ort und Inhalt.",
    ],
    [
      "Ein Rechner hat getrennte Befehls- und Datencaches vor einem gemeinsamen Hauptspeicher. Was bleibt im Hauptspeicher gleich?",
      "Das Prinzip des gemeinsamen Speichers",
      [
        "Nur Daten dürfen im Speicher stehen.",
        "Die Caches ändern den Inhaltstyp des Hauptspeichers nicht.",
      ],
      [
        "Das Programm muss im Eingabegerät liegen.",
        "Die Eingabeeinheit muss das Programm nicht während des Laufs aufbewahren.",
      ],
      "Caches ändern den Zugriffspfad und die Geschwindigkeit.",
      "Unterscheide Speicherhierarchie und Grundmodell.",
    ],
  ],
});

export const register = topic({
  id: "register",
  title: "Registermaschine und Assembly",
  subtitle: "Befehlszähler, Akkumulator und Sprünge beobachten",
  paragraphs: [
    "Das Befehlsregister hält den gerade ausgeführten Befehl. Der Befehlszähler zeigt nach dem Holen in diesem Modell auf den nächsten Befehl. Der Akkumulator trägt Zwischenergebnisse. Ein Statusregister hält hier das Null-Flag Z nach Lade- und Rechenoperationen. Ein Sprung kann den Befehlszähler überschreiben.",
    "<code>LOAD 10</code> liest direkt aus Speicherzelle 10. <code>LOAD [10]</code> liest indirekt: Der Inhalt der Zelle 10 gibt die Zieladresse. <code>SUB 11</code> zieht in diesem Modell den Inhalt der Zelle 11 ab, <code>JZ ENDE</code> springt bei gesetztem Null-Flag. <code>HALT</code> stoppt die Maschine.",
  ],
  example:
    "<pre><code>       LOAD 10\nSTART: JZ ENDE\n       SUB 11\n       JMP START\nENDE:  HALT</code></pre><p>Mit Speicher[10] = 3 und Speicher[11] = 1 zählt der Akkumulator 3, 2, 1, 0. JZ beendet bei 0 die Schleife auch dann, wenn der Startwert bereits 0 ist.</p>",
  rule: "Ein bedingter Sprung wertet ein Statusmerkmal aus. Indirekte Adressierung liest zunächst den Adresszeiger.",
  terms: [
    ["Akkumulator", "Arbeitsregister für Zwischenergebnisse."],
    ["Befehlszähler", "Adresse des nächsten zu holenden Befehls."],
  ],
  quiz: [
    "Speicher[10] = 12 und Speicher[12] = 7. Was lädt LOAD [10]?",
    "7",
    "12",
    "10",
    "Zelle 10 liefert per indirekter Adressierung nur die Adresse 12.",
  ],
  lab: registerLab(),
  comparison: {
    question:
      "Was steht nach dem ersten Befehl im Akkumulator, wenn Zelle 10 den Wert 12, Zelle 12 den Wert 7 und Zelle 11 den Wert 1 enthält?",
    hint: "Der Akkumulator startet bei null. Beachte den Unterschied zwischen direkter und indirekter Adressierung.",
    pairs: [
      ["LOAD 10", "12", "Direktes Laden übernimmt den Inhalt der Zelle 10."],
      ["LOAD [10]", "7", "Zelle 10 verweist auf Zelle 12."],
      ["SUB 11", "−1", "Der Befehl zieht den Wert eins vom Startwert null ab."],
      ["ADD 11", "1", "Der Befehl addiert den Wert der Zelle 11 zu null."],
    ],
  },
  guided: [
    [
      "Welches Register hält den geholten Befehl?",
      "Befehlsregister",
      ["Statusregister", "Hier liegen Merkmale wie das Null-Flag."],
      ["Akkumulator", "Hier stehen Rechenergebnisse."],
      "Das Befehlsregister hält das aktuelle Maschinenwort.",
      "Das Null-Flag liegt an anderer Stelle.",
    ],
    [
      "Was bewirkt JMP START?",
      "Der Befehlszähler erhält die Adresse von START.",
      ["Der Akkumulator wird null.", "JMP verändert den Kontrollfluss und lässt den Rechenwert stehen."],
      ["JMP wertet immer Z aus.", "Vergleiche JMP mit dem bedingten JZ."],
      "JMP ist hier unbedingt.",
      "Verfolge den nächsten Holschritt.",
    ],
  ],
  transfer: [
    [
      "Bei Speicher[11] = 2 startet die Beispielschleife mit 3. Was fällt beim Test auf?",
      "Die Folge 3, 1, −1 erreicht im Zahlenmodell 0 nicht.",
      ["Der Akkumulator endet bei 0.", "Ziehe wiederholt zwei von einer ungeraden Zahl ab."],
      ["Bereits der erste JZ hält an.", "Der Anfangswert drei setzt das Null-Flag nicht."],
      "Die Schrittweite passt nicht zum Startwert.",
      "Notiere die ersten zwei Subtraktionen.",
    ],
    [
      "Für welche Variante ist Speicher[10] als Adresse statt als Nutzwert gedacht?",
      "LOAD [10]",
      ["LOAD 10", "Ohne Klammern ist der erste gelesene Wert bereits das Ergebnis."],
      ["SUB 11", "SUB verändert den Akkumulator durch eine Rechnung."],
      "Die Klammern zeigen das zusätzliche Lesen über einen Zeiger.",
      "Trenne die erste und die zweite Speicherzelle.",
    ],
  ],
});
