import { topic } from "./topic";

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
  "diagram": "bus",
  "experiments": [
    [
      "Übertrage die Auswahl der Zelle 12.",
      [
        "Datenbus",
        "Steuerbus",
        "Adressbus"
      ],
      [
        "Er trägt den Inhalt der Zelle",
        "Er überträgt das Lesesignal",
        "Er überträgt die Nummer der Zelle"
      ]
    ],
    [
      "Fordere einen Lesezugriff an.",
      [
        "Datenwert senden",
        "CPU trennen",
        "Lesesignal senden"
      ],
      [
        "Die Aktion fehlt",
        "Die CPU kann nichts anfordern",
        "Die Steuerleitung signalisiert einen Lesezugriff"
      ]
    ],
    [
      "Lass den empfangenen Befehl ausführen.",
      [
        "Adresse als Ergebnis ausgeben",
        "Wort direkt in Ausgabe kopieren",
        "Befehlswort decodieren und ausführen"
      ],
      [
        "Die Operation fehlt",
        "Das Wort wäre nur dargestellt",
        "Das Steuerwerk leitet die passende Operation ein"
      ]
    ]
  ],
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

export const zweierkomplement = topic({
  "id": "zweierkomplement",
  "title": "Zweierkomplement und Überlauf",
  "subtitle": "Dasselbe Bitmuster mit und ohne Vorzeichen lesen",
  "paragraphs": [
    "Bei n Bits hat das höchstwertige Bit im Zweierkomplement das Gewicht −2<sup>n−1</sup>; alle übrigen Gewichte sind positiv. Vier Bits geben den Bereich −8 bis 7. Für arithmetisches Negieren kehrst du die Bits um und addierst 1 mit fester Breite. Das Negieren des kleinsten Werts ist bei dieser Breite nicht darstellbar.",
    "Ein Übertrag aus der höchsten Stelle beschreibt den Übertrag der Bitaddition. Vorzeichenüberlauf liegt bei der Addition vor, wenn beide Operanden dasselbe Vorzeichen haben und das Ergebnis ein anderes. Beide Merkmale sind verschieden."
  ],
  "example": "<p>0101 (5) + 0100 (4) ergibt 1001. Vorzeichenlos ist das 9; im Zweierkomplement bedeutet es −8 + 1 = −7. Der beabsichtigte Wert 9 liegt außerhalb des Bereichs. Es gibt Vorzeichenüberlauf ohne herausfallenden Übertrag.</p>",
  "rule": "Lege Bitbreite und Interpretation vor der Rechnung fest; prüfe den Wertebereich getrennt vom Übertrag.",
  "terms": [
    [
      "Übertrag",
      "Bit, das links aus der festen Breite hinausfällt."
    ],
    [
      "Vorzeichenüberlauf",
      "Das mathematische Ergebnis passt nicht in den darstellbaren vorzeichenbehafteten Bereich."
    ]
  ],
  "quiz": [
    "Welchen Wert hat 1110 in 4-Bit-Zweierkomplement?",
    "−2",
    "14",
    "−6",
    "Die Summe der Gewichte lautet −8 + 4 + 2 = −2."
  ],
  "diagram": "bits",
  "experiments": [
    [
      "Erzeuge Überlauf ohne herausfallenden Übertrag.",
      [
        "0010 + 0001",
        "1111 + 0001",
        "0101 + 0100"
      ],
      [
        "2 + 1 bleibt im Bereich",
        "−1 + 1 hat nur einen Übertrag",
        "5 + 4 ergibt das Bitmuster für −7"
      ]
    ],
    [
      "Erzeuge Übertrag ohne Vorzeichenüberlauf.",
      [
        "0001 + 0010",
        "0100 + 0100",
        "1111 + 0001"
      ],
      [
        "Es entsteht weder Übertrag noch Überlauf",
        "Zwei positive Werte ergeben 1000",
        "−1 + 1 ergibt 0 mit Übertrag"
      ]
    ],
    [
      "Codiere −3.",
      [
        "0011",
        "1100",
        "1101"
      ],
      [
        "Die Bits codieren +3",
        "Nur die Bits wurden umgekehrt",
        "Nach der Umkehr wurde 1 addiert"
      ]
    ]
  ],
  "guided": [
    [
      "Was ist der größte vorzeichenbehaftete Wert bei vier Bits?",
      "7",
      "8",
      "15",
      "Die positiven Gewichte ergeben 4 + 2 + 1.",
      "Das Vorzeichenbit bleibt null."
    ],
    [
      "Was bedeutet 1000 bei vier Bits im Zweierkomplement?",
      "−8",
      "8",
      "−0",
      "Nur das Gewicht −8 ist gesetzt.",
      "Lies die höchstwertige Stelle als negatives Gewicht."
    ]
  ],
  "transfer": [
    [
      "1010 + 1011 ergibt mit vier Bits 0101. Was ist geschehen?",
      "Vorzeichenüberlauf mit Übertrag",
      "Gültige Summe von −6 und −5",
      "Vorzeichenüberlauf ohne Übertrag",
      "−11 ist zu klein. Die rohe Summe ergibt 1 0101.",
      "Prüfe Vorzeichen und fünftes Bit."
    ],
    [
      "Was passiert beim Negieren von 1000 mit vier Bits?",
      "Es entsteht wieder 1000; +8 ist nicht darstellbar.",
      "Es entsteht 0000.",
      "Es entsteht 0111; das entspricht +8.",
      "0111 plus 1 ergibt erneut 1000.",
      "Prüfe das asymmetrische Intervall."
    ]
  ]
});

export const gatter = topic({
  "id": "gatter",
  "title": "Logikgatter, DNF und Addierer",
  "subtitle": "Vom Schaltzustand zur Summen- und Übertragsleitung",
  "paragraphs": [
    "Ein idealisierter CMOS-Inverter verbindet bei niedrigem Eingang über den p-Kanal die Ausgabe mit der Versorgung. Bei hohem Eingang leitet der n-Kanal zur Masse. Ein NAND nutzt in der n-Kanal-Strecke zwei Transistoren in Serie und in der p-Kanal-Strecke zwei parallel. Nur zwei hohe Eingänge ziehen die Ausgabe auf 0.",
    "Eine disjunktive Normalform (DNF) bildet für jede 1-Zeile der Wahrheitstabelle eine UND-Klausel, die alle Eingänge enthält. Ein Eingang mit 0 wird darin negiert. Die Klauseln werden mit ODER verbunden. NOT entsteht durch NAND(a,a), AND durch Negation von NAND(a,b), OR aus NAND der negierten Eingänge. So reicht ein Gattertyp. Eine DNF kann sich algebraisch vereinfachen lassen.",
    "Beim Halbaddierer ist Summe <code>a XOR b</code>, Übertrag <code>a AND b</code>. Der Volladdierer berücksichtigt zusätzlich den Eingangsübertrag c: Summe <code>a XOR b XOR c</code>, Übertrag 1 bei mindestens zwei Einsen. Zwei Halbaddierer plus OR für ihre Überträge ergeben einen Volladdierer."
  ],
  "example": "<p>Für a,b,c = 1,0,1 erhältst du Summe 0 und Übertrag 1. Eine Alarmregel mit 1-Zeilen für a,b = 1,0 und 1,1 ergibt <code>(a AND NOT b) OR (a AND b)</code> und lässt sich zu <code>a</code> kürzen.</p>",
  "rule": "Die 1-Zeilen bestimmen die DNF. Beim Addierer zeigen Summe und Übertrag zwei verschiedene Stellen des Ergebnisses.",
  "terms": [
    [
      "NAND",
      "Negiertes UND."
    ],
    [
      "DNF",
      "ODER-Verknüpfung von UND-Termen."
    ]
  ],
  "quiz": [
    "Was liefert NAND(1, 1)?",
    "0",
    "1",
    "Das Ergebnis hängt vom letzten Eingang ab.",
    "Das UND ist 1 und seine Negation 0."
  ],
  "diagram": "bits",
  "experiments": [
    [
      "Erzeuge Summe 0, Übertrag 1 im Halbaddierer.",
      [
        "0 + 0",
        "0 + 1",
        "1 + 1"
      ],
      [
        "Summe 0, Übertrag 0",
        "Summe 1, Übertrag 0",
        "Binär 10: Summe 0, Übertrag 1"
      ]
    ],
    [
      "Berücksichtige beim Volladdierer einen früheren Übertrag.",
      [
        "a,b,c = 0,0,0",
        "a,b,c = 1,0,0",
        "a,b,c = 1,0,1"
      ],
      [
        "Es ergibt sich 00",
        "Es ergibt sich 01",
        "Es ergibt sich 10"
      ]
    ],
    [
      "Lass NAND als Inverter arbeiten.",
      [
        "a und 0",
        "a und Negation von a",
        "a an beide Eingänge"
      ],
      [
        "Ausgabe immer 1",
        "Ausgabe immer 1",
        "Ausgabe ist die Negation von a"
      ]
    ]
  ],
  "guided": [
    [
      "Welcher Term passt zur einzigen 1-Zeile a = 0, b = 1?",
      "NOT a AND b",
      "a AND NOT b",
      "NOT a OR b",
      "Der Term gilt genau für diese Zeile.",
      "Negiere Variablen mit Eingabewert 0."
    ],
    [
      "Wie verbindet man die Zeilenterme einer DNF?",
      "Mit OR",
      "Mit AND",
      "Mit XOR als genereller Definition",
      "Eine einzige zutreffende Zeile genügt.",
      "Lies das Wort „disjunktiv“."
    ]
  ],
  "transfer": [
    [
      "Pumpensteuerung: Betrieb bei 1,1 und 1,0, sonst aus. Welche vereinfachte Funktion gilt?",
      "a",
      "b",
      "a AND b",
      "Die Ausgangsgröße hängt nur vom ersten Eingang ab.",
      "Betrachte alle Zeilen mit a = 1."
    ],
    [
      "Ein Volladdierer erhält 1,1,1. Welche Ausgabe gehört dazu?",
      "Summe 1 und Übertrag 1",
      "Summe 1 und Übertrag 0",
      "Summe 0 und Übertrag 1",
      "Drei entspricht binär 11.",
      "Zähle die gesetzten Eingangsbits."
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
  "rule": "Ein bedingter Sprung koppelt Kontrollfluss an einen Status; indirekte Adressierung liest zunächst den Adresszeiger.",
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
  "diagram": "bus",
  "experiments": [
    [
      "Lade den direkt gespeicherten Wert 12.",
      [
        "LOAD [10]",
        "JMP 10",
        "LOAD 10"
      ],
      [
        "Der Wert an Adresse 12 wird geladen",
        "Der Befehlszähler wird geändert",
        "Akkumulator enthält Speicherwort 12"
      ]
    ],
    [
      "Beende die Schleife bei Anfangswert 0.",
      [
        "JMP START",
        "Erst SUB 11 ausführen",
        "JZ ENDE vor SUB"
      ],
      [
        "Unbedingter Sprung ignoriert das Flag",
        "Der Akkumulator wird vorher negativ",
        "Der Sprung geht sofort zu HALT"
      ]
    ],
    [
      "Verringere den Akkumulator von 3 auf 2.",
      [
        "ADD 11",
        "LOAD 11",
        "SUB 11"
      ],
      [
        "Der Akkumulator steigt auf 4",
        "Der Akkumulator wird direkt auf 1 gesetzt",
        "Das Speicherwort 1 wird abgezogen"
      ]
    ]
  ],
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
