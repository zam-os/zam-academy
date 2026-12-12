import { models } from "../lab/models";
import { topic } from "./topic";
import { registerLab } from "../lab/register";

export const vonNeumann = topic({
  "id": "von-neumann",
  "title": "Von-Neumann-Architektur",
  "subtitle": "Den Weg eines Befehls durch den Rechner verfolgen",
  "paragraphs": [
    "Die CPU enthält Steuerwerk und Rechenwerk. Der Speicher hält im Von-Neumann-Modell Programm und Daten. Ein- und Ausgabe verbinden das System mit seiner Umgebung. Adressbus, Datenbus und Steuerbus übertragen beispielsweise Speicheradresse, Befehlswort oder Daten sowie ein Lese- oder Schreibsignal.",
    "Der Befehlszähler nennt die Adresse des nächsten Befehls. Die CPU holt das Wort, decodiert seine Bedeutung und führt es aus. Moderne Rechner folgen weiterhin dem Prinzip des gespeicherten Programms und verwenden etwa getrennte Zwischenspeicher für Befehle und Daten sowie mehrere Rechenkerne."
  ],
  "example": "<p>Der Befehlszähler steht auf 12. Das Steuerwerk gibt Adresse 12 und „Lesen“ aus. Der Speicher liefert das Befehlswort über den Datenbus. Erst nach der Decodierung steht fest, ob zusätzlich ein Datenwert geladen werden muss.</p>",
  "rule": "Die Adresse wählt einen Ort, das Steuersignal die Aktion und der Datenbus trägt den Wert.",
  "terms": [
    [
      "Befehlszyklus",
      "Holen, decodieren, ausführen."
    ],
    [
      "Von-Neumann-Prinzip",
      "Programme und Daten werden im gemeinsamen adressierbaren Speicher gehalten."
    ]
  ],
  "quiz": [
    "Welcher Bus überträgt beim Holen des Befehls die Speicheradresse?",
    "Adressbus",
    "Datenbus",
    "Steuerbus",
    "Die Adresse bestimmt, welche Speicherzelle gelesen wird."
  ],
  lab: models.bus,
  "guided": [
    [
      "Wo werden Programm und Daten im Basismodell gehalten?",
      "Im gemeinsamen Speicher",
      "In der Ein- und Ausgabeeinheit",
      "Nur im Rechenwerk",
      "Das gespeicherte Programm ist das zentrale Prinzip.",
      "Unterscheide Speicherort und Ausführung."
    ],
    [
      "Welche Einheit berechnet eine Summe?",
      "Rechenwerk",
      "Adressteil des Busses",
      "Eingabegerät",
      "Das Rechenwerk führt die arithmetische Operation aus.",
      "Suche die Komponente für Arithmetik."
    ]
  ],
  "transfer": [
    [
      "Der nächste Befehl liegt an Adresse 31. Der Speicher liefert das Wort 7. Welche Information ist die Adresse?",
      "31",
      "7",
      "Der addierte Wert",
      "Die Adresse bezeichnet die Zelle, nicht deren Wort.",
      "Trenne Ort und Inhalt."
    ],
    [
      "Ein Rechner hat getrennte Befehls- und Datencaches vor einem gemeinsamen Hauptspeicher. Was bleibt im Hauptspeicher gleich?",
      "Das Prinzip des gemeinsamen Speichers",
      "Nur Daten dürfen im Speicher stehen.",
      "Das Programm muss im Eingabegerät liegen.",
      "Caches ändern den Zugriffspfad und die Geschwindigkeit.",
      "Unterscheide Speicherhierarchie und Grundmodell."
    ]
  ]
});

export const register = topic({
  "id": "register",
  "title": "Registermaschine und Assembly",
  "subtitle": "Befehlszähler, Akkumulator und Sprünge beobachten",
  "paragraphs": [
    "Das Befehlsregister hält den gerade ausgeführten Befehl. Der Befehlszähler zeigt nach dem Holen in diesem Modell auf den nächsten Befehl. Der Akkumulator trägt Zwischenergebnisse. Ein Statusregister hält hier das Null-Flag Z nach Lade- und Rechenoperationen. Ein Sprung kann den Befehlszähler überschreiben.",
    "<code>LOAD 10</code> liest direkt aus Speicherzelle 10. <code>LOAD [10]</code> liest indirekt: Der Inhalt der Zelle 10 gibt die Zieladresse. <code>SUB 11</code> zieht in diesem Modell den Inhalt der Zelle 11 ab, <code>JZ ENDE</code> springt bei gesetztem Null-Flag. <code>HALT</code> stoppt die Maschine."
  ],
  "example": "<pre><code>       LOAD 10\nSTART: JZ ENDE\n       SUB 11\n       JMP START\nENDE:  HALT</code></pre><p>Mit Speicher[10] = 3 und Speicher[11] = 1 zählt der Akkumulator 3, 2, 1, 0. JZ beendet bei 0 die Schleife auch dann, wenn der Startwert bereits 0 ist.</p>",
  "rule": "Ein bedingter Sprung wertet ein Statusmerkmal aus. Indirekte Adressierung liest zunächst den Adresszeiger.",
  "terms": [
    [
      "Akkumulator",
      "Arbeitsregister für Zwischenergebnisse."
    ],
    [
      "Befehlszähler",
      "Adresse des nächsten zu holenden Befehls."
    ]
  ],
  "quiz": [
    "Speicher[10] = 12 und Speicher[12] = 7. Was lädt LOAD [10]?",
    "7",
    "12",
    "10",
    "Zelle 10 liefert per indirekter Adressierung nur die Adresse 12."
  ],
  "lab": registerLab(),
  "guided": [
    [
      "Welches Register hält den geholten Befehl?",
      "Befehlsregister",
      "Statusregister",
      "Akkumulator",
      "Das Befehlsregister hält das aktuelle Maschinenwort.",
      "Das Null-Flag liegt an anderer Stelle."
    ],
    [
      "Was bewirkt JMP START?",
      "Der Befehlszähler erhält die Adresse von START.",
      "Der Akkumulator wird null.",
      "JMP wertet immer Z aus.",
      "JMP ist hier unbedingt.",
      "Verfolge den nächsten Holschritt."
    ]
  ],
  "transfer": [
    [
      "Bei Speicher[11] = 2 startet die Beispielschleife mit 3. Was fällt beim Test auf?",
      "Die Folge 3, 1, −1 erreicht im Zahlenmodell 0 nicht.",
      "Der Akkumulator endet bei 0.",
      "Bereits der erste JZ hält an.",
      "Die Schrittweite passt nicht zum Startwert.",
      "Notiere die ersten zwei Subtraktionen."
    ],
    [
      "Für welche Variante ist Speicher[10] als Adresse statt als Nutzwert gedacht?",
      "LOAD [10]",
      "LOAD 10",
      "SUB 11",
      "Die Klammern zeigen das zusätzliche Lesen über einen Zeiger.",
      "Trenne die erste und die zweite Speicherzelle."
    ]
  ]
});
