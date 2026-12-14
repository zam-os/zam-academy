import { topic } from "./topic";

export const klassen = topic({
  "id": "klassen",
  "title": "Klassen, Objekte und Methoden",
  "subtitle": "Vom konkreten Fahrrad zur Klasse",
  "paragraphs": [
    "Eine Klasse gibt gemeinsamen Aufbau und Verhalten vor. Im Klassendiagramm stehen Klassenname, Attribute mit Typ und Methoden mit Signatur. Im Objektdiagramm stehen konkrete Attributwerte: <code>rad7 : Leihrad</code> mit <code>frei = true</code>. Zwei Räder derselben Klasse haben getrennte Zustände.",
    "Ein Konstruktor setzt einen gültigen Anfangszustand. Ein privates Attribut schützt die Kapselung: <code>istFrei()</code> liest es, <code>ausleihen()</code> ändert es nach einer Prüfung. Parameter erhalten Übergabewerte. Lokale Variablen gelten nur in ihrem Block. Ein Rückgabewert geht an den Aufrufer."
  ],
  "example": "<pre><code>class Leihrad {\n  private boolean frei = true;\n  boolean ausleihen() {\n    if (!frei) return false;\n    frei = false;\n    return true;\n  }\n}</code></pre><p>Zwei Aufrufe am selben Objekt liefern erst <code>true</code>, dann <code>false</code>. Ein zweites Objekt bleibt frei.</p>",
  "rule": "Eine Klasse beschreibt; jedes Objekt hält seinen eigenen Zustand. Methoden setzen die Regeln für Zustandsänderungen durch.",
  "terms": [
    [
      "Konstruktor",
      "Initialisiert ein neues Objekt."
    ],
    [
      "Signatur",
      "Name und Parametertypen kennzeichnen in Java eine Methode."
    ]
  ],
  "quiz": [
    "Ein Leihrad ist bereits ausgeliehen. Was liefert der nächste Aufruf?",
    "false",
    "true",
    "ein neues Leihrad",
    "Der erste Aufruf hat frei bereits auf false gesetzt."
  ],
  "diagram": "objects",
  "experiments": [
    [
      "Erzeuge zwei getrennte Zustände.",
      [
        "Ein Leihrad",
        "Zweimal dieselbe Referenz",
        "Zwei neue Leihräder"
      ],
      [
        "Ein Objektzustand",
        "Beide Namen führen zum selben Zustand",
        "Jedes Rad besitzt ein eigenes Attribut frei"
      ]
    ],
    [
      "Verhindere eine zweite Ausleihe.",
      [
        "frei direkt setzen",
        "Nur Status anzeigen",
        "Methode prüft frei"
      ],
      [
        "Die Prüfung wird umgangen",
        "Der Zustand bleibt unverändert",
        "Die zweite Ausleihe liefert false"
      ]
    ],
    [
      "Gib einen Wert an den Aufrufer zurück.",
      [
        "Lokale Variable wählen",
        "Parameter deklarieren",
        "return ausführen"
      ],
      [
        "Die Variable bleibt im Methodenblock",
        "Der Wert fließt in die Methode hinein",
        "Der Wert fließt zum Aufrufer"
      ]
    ]
  ],
  "guided": [
    [
      "Was zeigt rad7 : Leihrad im Objektdiagramm?",
      "Eine konkrete Instanz",
      "Alle Leihräder",
      "Eine Methodensignatur",
      "rad7 nennt das konkrete Objekt.",
      "Lies den Namen links vom Doppelpunkt."
    ],
    [
      "Was hält den Belegungsstatus zwischen Aufrufen fest?",
      "Ein Attribut",
      "Eine lokale Variable",
      "Ein Rückgabetyp",
      "Ein Attribut gehört zum Objektzustand.",
      "Der Zustand muss nach Methodenende bestehen."
    ]
  ],
  "transfer": [
    [
      "Jemand kann den Belegungsstatus öffentlich umschreiben. Welcher Umbau schützt die Regel?",
      "Privates Attribut und geprüfte Methode",
      "Attribut umbenennen",
      "Alle Methoden entfernen",
      "Die Prüfung kontrolliert jede beabsichtigte Änderung.",
      "Entscheide, wo der Schreibzugriff erlaubt ist."
    ],
    [
      "Zwei Variablen zeigen auf ein Rad. Eine ruft ausleihen auf. Was sieht die andere?",
      "Dasselbe belegte Rad",
      "Ein unabhängiges freies Rad",
      "Einen geänderten Klassennamen",
      "Beide Referenzen führen zu derselben Instanz.",
      "Zähle die erzeugten Objekte."
    ]
  ]
});

export const referenzen = topic({
  "id": "referenzen",
  "title": "Referenzen und Beziehungen",
  "subtitle": "Ein Team verwaltet mehrere Leihräder",
  "paragraphs": [
    "Eine Assoziation beschreibt mögliche Verbindungen zwischen Klassen. <code>Team 1 — 0..* Leihrad</code> erlaubt einer Mannschaft null bis viele Räder; in diesem Modell gehört jedes Rad genau einem Team. Das Objektdiagramm zeigt tatsächliche Verbindungen.",
    "Ein Feld wie <code>Leihrad[] raeder = new Leihrad[4]</code> hält vier Referenzplätze mit den Indizes 0 bis 3. Zu Beginn sind sie <code>null</code>. Die Feldlänge ist etwas anderes als die Zahl der zugewiesenen Räder. Nachrichten zwischen Instanzen sind Methodenaufrufe und lassen sich als Pfeile im Sequenzdiagramm lesen."
  ],
  "example": "<pre><code>raeder[0] = new Leihrad();\nif (raeder[0] != null) raeder[0].ausleihen();</code></pre><p>Das Team sendet die Nachricht an das Rad an Index 0. Die anderen drei Plätze bleiben unbesetzt.</p>",
  "rule": "Eine Referenz verbindet Objekte. Ein Array stellt feste, nullbasierte Plätze für Referenzen bereit.",
  "terms": [
    [
      "Kardinalität",
      "Gibt an, wie viele Objekte an einer Beziehung teilnehmen dürfen."
    ],
    [
      "Lifeline",
      "Senkrechte Zeitlinie eines Beteiligten im Sequenzdiagramm."
    ]
  ],
  "quiz": [
    "Welche Indizes hat ein Array der Länge 4?",
    "0 bis 3",
    "1 bis 4",
    "0 bis 4",
    "Bei Index 0 beginnt die Zählung; Index 3 ist der letzte Platz."
  ],
  "diagram": "objects",
  "experiments": [
    [
      "Belege einen gültigen letzten Platz.",
      [
        "Index 4",
        "Index 5",
        "Index 3"
      ],
      [
        "Außerhalb des Felds",
        "Außerhalb des Felds",
        "Das vierte Feld nimmt die Referenz auf"
      ]
    ],
    [
      "Sende einen Aufruf an ein existierendes Rad.",
      [
        "Leeren Platz aufrufen",
        "Array selbst aufrufen",
        "Besetzten Platz aufrufen"
      ],
      [
        "Keine adressierte Instanz",
        "Das Array hat keine Ausleihmethode",
        "Das Rad bearbeitet die Nachricht"
      ]
    ],
    [
      "Modelliere höchstens einen zugewiesenen Stellplatz.",
      [
        "1..*",
        "0..*",
        "0..1"
      ],
      [
        "Mindestens einer ist nötig",
        "Mehrere wären möglich",
        "Keiner oder ein Stellplatz sind erlaubt"
      ]
    ]
  ],
  "guided": [
    [
      "Was enthält ein noch leerer Platz in Leihrad[]?",
      "null",
      "Ein neues Leihrad",
      "Die Zahl 0",
      "Ein Referenzplatz enthält noch keine Zieladresse.",
      "Unterscheide Feld und Instanz."
    ],
    [
      "Wo beginnt im Sequenzdiagramm der Aufrufpfeil?",
      "Beim aufrufenden Objekt",
      "Immer beim Empfänger",
      "Beim Klassennamen",
      "Der Sender stößt die Nachricht an.",
      "Lies die Richtung der Nachricht."
    ]
  ],
  "transfer": [
    [
      "Ein Fahrzeug soll genau einem Depot zugeordnet sein. Welche Angabe steht am Depot-Ende?",
      "1",
      "0..1",
      "1..*",
      "Für jedes Fahrzeug gibt es genau ein zugehöriges Depot.",
      "Lies die Multiplizität aus Sicht eines Fahrzeugs."
    ],
    [
      "Feldlänge 5, Elemente an Index 0 und 4. Wie viele Referenzen sind gesetzt?",
      "2",
      "4",
      "5",
      "Nur belegte Plätze zählen.",
      "Suche nach Werten ungleich null."
    ]
  ]
});

export const vererbung = topic({
  "id": "vererbung",
  "title": "Vererbung und Polymorphismus",
  "subtitle": "Mitgliedsbeiträge nach Sparte berechnen",
  "paragraphs": [
    "Eine Unterklasse ist ein Spezialfall der Oberklasse. Sie übernimmt zugängliches Verhalten, kann es erweitern und Methoden mit gleicher Signatur überschreiben. Ein Pfeil mit leerem Dreieck weist im Klassendiagramm von der Unterklasse zur Oberklasse.",
    "Polymorphismus erlaubt, verschiedene Unterklassen über denselben Obertyp zu behandeln. Welche überschreibende Instanzmethode läuft, entscheidet der tatsächliche Objekttyp. Ein „hat ein“ beschreibt eine Beziehung über Referenz, kein Vererbungsverhältnis."
  ],
  "example": "<pre><code>class Mitglied {\n  int beitrag() { return 40; }\n}\nclass Jugendmitglied extends Mitglied {\n  @Override int beitrag() { return 20; }\n}\nMitglied m = new Jugendmitglied();</code></pre><p><code>m.beitrag()</code> ergibt 20. Der deklarierte Typ bestimmt, welche Methoden der Aufruf sehen darf.</p>",
  "rule": "Vererbung steht für „ist ein“. Bei einem überschriebenen Methodenaufruf entscheidet der Objekttyp.",
  "terms": [
    [
      "Überschreiben",
      "Eine Unterklasse liefert eine neue Implementierung derselben Instanzmethode."
    ],
    [
      "Generalisierung",
      "Gemeinsame Eigenschaften wandern in die Oberklasse."
    ]
  ],
  "quiz": [
    "Was ergibt m.beitrag() für ein Jugendmitglied im Beispiel?",
    "20",
    "40",
    "Der Aufruf ist verboten.",
    "Der tatsächliche Objekttyp bringt die überschreibende Methode mit."
  ],
  "diagram": "objects",
  "experiments": [
    [
      "Zeige einen ermäßigten Beitrag.",
      [
        "Mitglied erzeugen",
        "Mitglied nur deklarieren",
        "Jugendmitglied erzeugen"
      ],
      [
        "Der Betrag beträgt 40",
        "Es fehlt ein Objekt",
        "Die Methode liefert 20"
      ]
    ],
    [
      "Stelle den Obertyp im Klassendiagramm richtig dar.",
      [
        "Pfeil zum Spezialfall",
        "Kein Pfeil",
        "Dreieck zu Mitglied"
      ],
      [
        "Die Hierarchie ist umgedreht",
        "Die Vererbung bleibt unsichtbar",
        "Das Dreieck weist zur Oberklasse"
      ]
    ],
    [
      "Modelliere ein Team mit Rädern.",
      [
        "Team erbt von Rad",
        "Rad erbt von Team",
        "Team hält Rad-Referenzen"
      ],
      [
        "Ein Team ist kein Rad",
        "Ein Rad ist kein Team",
        "Die Referenz zeigt die passende Beziehung"
      ]
    ]
  ],
  "guided": [
    [
      "Ist ein Rennrad ein Spezialfall von Fahrrad?",
      "Ja, Vererbung kann passen.",
      "Nein, ein Rennrad enthält ein Fahrrad.",
      "Nur wenn beide dieselbe Instanz sind.",
      "Ein Rennrad erfüllt die Rolle Fahrrad.",
      "Lies die Aussage „ist ein“."
    ],
    [
      "Was bleibt beim Überschreiben gleich?",
      "Methodenname und Parametertypen",
      "Der Methodenrumpf",
      "Jeder Rückgabewert",
      "Die Implementierung kann sich ändern.",
      "Betrachte die Signatur."
    ]
  ],
  "transfer": [
    [
      "Mitglied[] enthält ein normales und ein Jugendmitglied. Wie berechnest du die Summe?",
      "Je Element beitrag() aufrufen und addieren",
      "Jedes Element als Jugendmitglied behandeln",
      "Zweimal 40 addieren",
      "Dieselbe Nachricht nutzt je nach Objekt die richtige Methode.",
      "Verwende den gemeinsamen Obertyp."
    ],
    [
      "Eine Methode beitrag(int monate) kommt hinzu. Welche Aussage passt?",
      "Andere Parameter ergeben eine Überladung.",
      "Sie überschreibt beitrag().",
      "Die alte Methode verschwindet.",
      "Unterschiedliche Parametertypen oder -anzahl ändern die Signatur.",
      "Vergleiche die Sprache der Aufrufe."
    ]
  ]
});

export const rekursion = topic({
  "id": "rekursion",
  "title": "Rekursive Aufrufe und Abbruch",
  "subtitle": "Euklids Algorithmus bis zum Basisfall verfolgen",
  "paragraphs": [
    "Bei Rekursion löst dieselbe Methode ein kleineres Teilproblem. Der Basisfall gibt ohne weiteren Aufruf zurück. Beim Aufruf landen Parameter und Rücksprungstelle auf dem Aufrufstapel. Sobald ein Aufruf fertig ist, läuft der vorherige weiter.",
    "Der euklidische Algorithmus auf nichtnegativen Zahlen mit mindestens einem positiven Wert nutzt <code>ggT(a,b) = ggT(b,a % b)</code> bei <code>b &gt; 0</code>. Der Rest ist kleiner als b. Iterativ kann eine Schleife dasselbe Wertepaar aktualisieren und spart hier den zusätzlichen Aufrufstapel."
  ],
  "example": "<pre><code>int ggt(int a, int b) {\n  if (b == 0) return a;\n  return ggt(b, a % b);\n}</code></pre><p>(18, 12) → (12, 6) → (6, 0). Der letzte Aufruf liefert 6. Dieser Wert wandert zurück bis zum ersten Aufruf.</p>",
  "rule": "Ein erreichbarer Basisfall und ein Fortschrittsmaß erklären, warum eine Rekursion endet.",
  "terms": [
    [
      "Basisfall",
      "Liefert ein Ergebnis ohne weiteren rekursiven Aufruf."
    ],
    [
      "Aufrufstapel",
      "Merkt offene Aufrufe samt Rücksprungstellen."
    ]
  ],
  "quiz": [
    "Was liefert ggt(9, 0)?",
    "9",
    "0",
    "Ein erneuter Aufruf",
    "Der Basisfall gibt den ersten Parameter zurück."
  ],
  "diagram": "stack",
  "experiments": [
    [
      "Stoppe direkt beim Basisfall.",
      [
        "(18, 12)",
        "(12, 6)",
        "(6, 0)"
      ],
      [
        "Drei Aufrufe bis zur Rückgabe",
        "Zwei Aufrufe bis zur Rückgabe",
        "Ein Aufruf liefert unmittelbar 6"
      ]
    ],
    [
      "Erkenne einen Fortschritt zur Null.",
      [
        "Zweites Argument wiederverwenden",
        "Erstes Argument als zweites",
        "Rest als zweites Argument"
      ],
      [
        "Das zweite Argument bleibt gleich",
        "Die Folge nähert sich nicht sicher null",
        "Der Rest ist kleiner als der Divisor"
      ]
    ],
    [
      "Gib das Ergebnis ohne zusätzlichen Aufrufstapel aus.",
      [
        "Rekursiv weiter aufrufen",
        "Aufruf merken",
        "Werte in einer Schleife aktualisieren"
      ],
      [
        "Offene Aufrufe sammeln sich",
        "Der Stapel bleibt Bestandteil des Ablaufs",
        "Dasselbe Wertepaar passt in zwei Variablen"
      ]
    ]
  ],
  "guided": [
    [
      "Welcher Aufruf folgt auf ggt(28, 12)?",
      "ggt(12, 4)",
      "ggt(12, 2)",
      "ggt(4, 12)",
      "28 geteilt durch 12 hat Rest 4.",
      "Erst den Divisor, dann den Rest weitergeben."
    ],
    [
      "Was bleibt bei Wechsel zur Schleife gleich?",
      "Die Folge der Wertepaare",
      "Die Tiefe des Aufrufstapels",
      "Die Schreibweise der Methode",
      "Die Aktualisierung verwendet weiter denselben Rest.",
      "Vergleiche den Rechenschritt."
    ]
  ],
  "transfer": [
    [
      "ggt ruft versehentlich ggt(a, b) auf. Was fehlt?",
      "Ein Schritt in Richtung des Basisfalls",
      "Ein größerer erster Wert",
      "Eine zweite Rückgabe",
      "Das Paar bleibt unverändert.",
      "Wird der zweite Parameter kleiner?"
    ],
    [
      "Welchen Wert liefert ggt(21, 15)?",
      "3",
      "6",
      "15",
      "Die Reste sind 6, 3 und 0.",
      "Verfolge die Paare bis zum Basisfall."
    ]
  ]
});

export const verzweigung = topic({
  "id": "verzweigung",
  "title": "Verzweigte Rekursion",
  "subtitle": "Teilprobleme und Aufrufbaum am Beispiel Hanoi",
  "paragraphs": [
    "Eine linear rekursive Methode erzeugt je offenem Aufruf höchstens einen weiteren rekursiven Aufruf. Bei verzweigter Rekursion können mehrere Aufrufe entstehen. Der Aufrufbaum zeigt alle Teilprobleme; der Aufrufstapel zeigt jeweils nur den aktuellen Pfad.",
    "Bei Hanoi verschiebst du n Scheiben von A nach C über B: n − 1 Scheiben nach B, größte Scheibe nach C, n − 1 von B nach C. Bei n = 0 passiert nichts. So wird nie eine größere Scheibe auf eine kleinere gelegt."
  ],
  "example": "<pre><code>void hanoi(int n, char von, char nach, char frei) {\n  if (n == 0) return;\n  hanoi(n-1, von, frei, nach);\n  druckeZug(von, nach);\n  hanoi(n-1, frei, nach, von);\n}</code></pre><p>Für zwei Scheiben: A → B, A → C, B → C. Der mittlere Zug bewegt die größere Scheibe.</p>",
  "rule": "Der Basisfall begrenzt die Tiefe. Die Zahl der Aufrufe kann trotzdem stark wachsen.",
  "terms": [
    [
      "Aufrufbaum",
      "Ein Knoten pro Aufruf, Kanten zu rekursiven Teilaufrufen."
    ],
    [
      "Rekurrenz",
      "T(n) = 2 · T(n − 1) + 1 und T(0) = 0 zählen die Hanoi-Züge."
    ]
  ],
  "quiz": [
    "Wann darf im Hanoi-Plan die größte Scheibe direkt zum Ziel?",
    "Nach dem ersten Teilproblem",
    "Vor dem ersten Teilproblem",
    "Erst nach beiden Teilproblemen",
    "Die kleineren Scheiben müssen vorher von der größten entfernt sein."
  ],
  "diagram": "tree",
  "experiments": [
    [
      "Finde einen Aufruf ohne Zug.",
      [
        "2 Scheiben",
        "1 Scheibe",
        "0 Scheiben"
      ],
      [
        "3 Züge werden ausgegeben",
        "1 Zug wird ausgegeben",
        "Der Basisfall kehrt zurück"
      ]
    ],
    [
      "Erzeuge genau drei Züge.",
      [
        "3 Scheiben",
        "1 Scheibe",
        "2 Scheiben"
      ],
      [
        "7 Züge werden ausgegeben",
        "Nur 1 Zug wird ausgegeben",
        "1 + 1 + 1 ergibt 3 Züge"
      ]
    ],
    [
      "Verdopple von zwei auf vier Teilaufrufe der nächsten Ebene.",
      [
        "Anzahl n beibehalten",
        "Einen Aufruf streichen",
        "Beide Zweige weiter verfolgen"
      ],
      [
        "Das Teilproblem schrumpft nicht",
        "Die Ebene bleibt lückenhaft",
        "Jeder der zwei Aufrufe hat zwei Kinder"
      ]
    ]
  ],
  "guided": [
    [
      "Wie viele Hanoi-Züge braucht n = 3?",
      "7",
      "6",
      "9",
      "Mit zwei Scheiben sind es je drei Züge plus der mittlere Zug.",
      "Verwende 2 · 3 + 1."
    ],
    [
      "Was zeigt der Stapel während des ersten Teilaufrufs?",
      "Den aktuell offenen Pfad",
      "Schon alle späteren Rückgaben",
      "Nur die Endausgabe",
      "Der zweite Zweig ist zu diesem Zeitpunkt noch nicht offen.",
      "Trenne Ablauf und Gesamtheit."
    ]
  ],
  "transfer": [
    [
      "T(4) = 15. Welche Zugzahl sagt dasselbe Modell für n = 5 voraus?",
      "31",
      "30",
      "16",
      "Erst 15, dann 1, dann wieder 15.",
      "Zähle die Bewegung der größten Scheibe mit."
    ],
    [
      "Ein Programm ruft rekursiv zweimal mit n − 2 auf und stoppt nur bei n = 0. Welcher Eingang zeigt den Fehler?",
      "n = 3",
      "n = 4",
      "n = 0",
      "Die Folge 3, 1, −1 erreicht 0 nie.",
      "Prüfe, welche Zahlenfolge entsteht."
    ]
  ]
});
