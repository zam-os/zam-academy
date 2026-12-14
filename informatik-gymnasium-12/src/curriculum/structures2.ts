import { topic } from "./topic";

export const listen = topic({
  "id": "listen",
  "title": "Verkettete Liste und Rekursion",
  "subtitle": "Die Knoten einer Musikliste umhängen",
  "paragraphs": [
    "Jeder Knoten speichert ein Datenobjekt und eine Referenz auf seinen Nachfolger. Die Liste hält den Kopf. Ein leeres Ende kann durch null dargestellt werden. Das Datenobjekt kennt seine Position in der Liste nicht und kann in anderen Strukturen wiederverwendet werden.",
    "Zum rekursiven Einfügen an Index 0 entsteht ein neuer Kopf mit der bisherigen Restliste als Nachfolger. Für andere gültige Positionen wird der Nachfolger durch das Ergebnis des Teilaufrufs ersetzt. Löschen an Index 0 liefert den bisherigen Nachfolger. Suchen oder Verändern prüft erst den aktuellen Inhalt; zur Länge trägt jeder Knoten 1 bei. Der leere Rest hat Länge 0."
  ],
  "example": "<pre><code>Knoten entfernen(Knoten k, int index) {\n  if (k == null || index &lt; 0) throw new IndexOutOfBoundsException();\n  if (index == 0) return k.next;\n  k.next = entfernen(k.next, index-1);\n  return k;\n}</code></pre><p>A → B → C wird beim Entfernen von Index 1 zu A → C. Der Aufrufer speichert den zurückgegebenen Kopf.</p>",
  "rule": "Eine Änderung kann den Kopf der Teilkette ersetzen. Verbinde die Teilkette über ihren Rückgabewert wieder.",
  "terms": [
    [
      "Knoten",
      "Hält Datenreferenz und Nachfolger."
    ],
    [
      "Kopf",
      "Einstieg in die Kette."
    ]
  ],
  "quiz": [
    "Was wird beim Löschen an Index 0 zurückgegeben?",
    "Der bisherige Nachfolger",
    "Der bisherige Kopf",
    "Immer null",
    "Der Kopf fällt aus der Kette; bei einem einzigen Knoten ist sein Nachfolger null."
  ],
  "diagram": "links",
  "experiments": [
    [
      "Füge X zwischen A und B ein.",
      [
        "A → X",
        "X → A → B",
        "A → X → B"
      ],
      [
        "B ist nicht mehr erreichbar",
        "X steht am Anfang",
        "Die alte Restliste bleibt hinter X"
      ]
    ],
    [
      "Lösche das mittlere Element aus A → B → C.",
      [
        "Kopf = C",
        "B.next = C",
        "A.next = C"
      ],
      [
        "Auch A fällt weg",
        "B bleibt erreichbar",
        "A führt direkt zu C"
      ]
    ],
    [
      "Beende die Längenberechnung.",
      [
        "Wert des Knotens",
        "Erster Knoten",
        "Leere Teilliste"
      ],
      [
        "Inhalte bestimmen die Länge nicht",
        "Die Restkette fehlt",
        "Der rekursive Beitrag ist 0"
      ]
    ]
  ],
  "guided": [
    [
      "Was zeigt der Kopf einer leeren Liste mit null-Ende an?",
      "null",
      "Den zuletzt gelöschten Knoten",
      "Den Index 1",
      "null markiert die Abwesenheit eines Knotens.",
      "Wo beginnt die leere Kette?"
    ],
    [
      "Wie lang ist der Rest hinter A in A → B → C?",
      "2",
      "3",
      "1",
      "B und C liegen im Rest.",
      "Zähle ab Nachfolger B."
    ]
  ],
  "transfer": [
    [
      "X wird auf A → B an Index 2 eingefügt. Welche Kette entsteht?",
      "A → B → X",
      "A → X → B",
      "X → A → B",
      "Index 2 liegt unmittelbar nach B.",
      "Zähle ab null."
    ],
    [
      "Die Funktion liefert nach dem Löschen von A den Kopf B. Was passiert ohne Zuweisung an den Listenkopf?",
      "Die Liste zeigt weiterhin auf A.",
      "B wird automatisch Kopf.",
      "A und B werden vertauscht.",
      "Die alte Kopfreferenz bleibt bestehen.",
      "Ein Rückgabewert ändert den Aufrufer nicht von selbst."
    ]
  ]
});

export const kompositum = topic({
  "id": "kompositum",
  "title": "Kompositum und Sequenzdiagramm",
  "subtitle": "Ein einheitlicher Aufruf für Knoten und Abschluss",
  "paragraphs": [
    "Im Kompositum haben Datenknoten und Abschluss eine gemeinsame Schnittstelle <code>Listenteil</code>. Der Datenknoten enthält Nutzdaten und einen weiteren Listenteil. Der Abschluss besitzt keine Nutzdaten und liefert das Ergebnis des Basisfalls. Die Liste delegiert an den Kopf, ohne dessen konkrete Klasse abfragen zu müssen.",
    "Im Sequenzdiagramm laufen Lebenslinien nach unten. Aufrufpfeile laufen zum Empfänger, gestrichelte Antwortpfeile können Rückgabewerte zeigen. Die Aufrufe zur Längenbestimmung wandern zum Abschluss; beim Zurücklaufen addiert jeder Datenknoten 1."
  ],
  "example": "<pre><code>interface Listenteil { int laenge(); }\n// Datenknoten: return 1 + rest.laenge();\n// Abschluss: return 0;</code></pre><p>Für A → B → Abschluss: A fragt B, B fragt den Abschluss. Die Antworten in Gegenrichtung lauten 0, 1, 2.</p>",
  "rule": "Eine gemeinsame Schnittstelle ermöglicht Delegation. Der konkrete Listenteil kennt seinen eigenen Beitrag.",
  "terms": [
    [
      "Kompositum",
      "Einheitlicher Typ für rekursiv zusammengesetzte und elementare Teile."
    ],
    [
      "Delegation",
      "Ein Objekt überträgt einen Teil seiner Aufgabe an ein anderes."
    ]
  ],
  "quiz": [
    "Wer liefert im Modell 0 bei laenge()?",
    "Der Abschluss",
    "Immer der Kopf",
    "Jeder Datenknoten",
    "Nur der Abschluss enthält kein weiteres Element."
  ],
  "diagram": "links",
  "experiments": [
    [
      "Führe die Delegationskette vollständig aus.",
      [
        "Liste fragt nur A",
        "A fragt sich selbst",
        "A fragt B, B fragt Abschluss"
      ],
      [
        "Der Basisfall fehlt",
        "Der Aufruf schrumpft nicht",
        "Die Länge kann rückwärts entstehen"
      ]
    ],
    [
      "Begrenze den Basisfall auf den Abschluss.",
      [
        "Abschluss delegiert",
        "Abschluss liefert 1",
        "Abschluss liefert 0"
      ],
      [
        "Es gibt keinen Zielknoten",
        "Ein fiktiver Knoten wird mitgezählt",
        "Die leere Teilliste trägt nichts bei"
      ]
    ],
    [
      "Zeige die erste Antwort in richtigem Ablauf.",
      [
        "A antwortet vor B",
        "Liste antwortet zuerst",
        "Abschluss antwortet zuerst"
      ],
      [
        "A wartet noch auf B",
        "Die Liste wartet auf A",
        "Die tiefste Lebenslinie liefert zuerst zurück"
      ]
    ]
  ],
  "guided": [
    [
      "Welchen Typ kann das Nachfolgerfeld eines Datenknotens haben?",
      "Listenteil",
      "Nur Datenknoten",
      "Nur Abschluss",
      "Beide Sorten implementieren Listenteil.",
      "Wähle die gemeinsame Schnittstelle."
    ],
    [
      "Welche Antwort sendet B an A für A → B → Abschluss?",
      "1",
      "0",
      "2",
      "B nimmt die 0 und addiert sich selbst.",
      "Lies vom Ende zurück."
    ]
  ],
  "transfer": [
    [
      "Eine Suche erreicht den Abschluss, ohne einen Treffer gefunden zu haben. Was liefert dieser?",
      "false",
      "Den ersten Treffer der Liste",
      "Immer true",
      "Im leeren Rest gibt es keinen Treffer.",
      "Lege die Bedeutung des Basisfalls fest."
    ],
    [
      "Wie behandelst du im Aufrufer eine leere und eine nichtleere Liste einheitlich?",
      "laenge() an den gemeinsamen Listenteil senden",
      "Immer den zweiten Knoten ansprechen",
      "Die Klasse des Kopfes vor jedem Aufruf erraten",
      "Jeder konkrete Typ erfüllt denselben Vertrag.",
      "Nutze Polymorphismus."
    ]
  ]
});

export const stapelWarteschlange = topic({
  "id": "stapel-warteschlange",
  "title": "Stapel und Warteschlange",
  "subtitle": "Rückgängig, Druckaufträge und Zugriffsenden",
  "paragraphs": [
    "Beim Stapel liegen Einfügen und Entfernen am selben Ende. Es gilt LIFO: zuletzt hinein, zuerst heraus. Lege in einer verketteten Liste den Stapelkopf auf deren Kopf. <code>push</code> setzt einen neuen Kopf, <code>pop</code> ersetzt ihn durch seinen Nachfolger.",
    "Bei einer Warteschlange gilt FIFO: zuerst hinein, zuerst heraus. Mit Kopf- und Endreferenz hängt <code>enqueue</code> hinten an und <code>dequeue</code> nimmt vorne weg. Nach dem Entfernen des letzten Knotens sind beide Referenzen leer. Bei leerem Einstieg ist ein neuer Knoten gleichzeitig Kopf und Ende."
  ],
  "example": "<p>Nach A, B, C liefert der Stapel beim ersten Entfernen C. Die Warteschlange liefert A und enthält anschließend B, C. Beide brauchen mit passenden Referenzen für diese Operationen keine Suche nach einem Knoten.</p>",
  "rule": "LIFO passt zu einer Rückgängig-Funktion; FIFO verarbeitet Eingänge in zeitlicher Reihenfolge.",
  "terms": [
    [
      "LIFO",
      "Last in, first out."
    ],
    [
      "FIFO",
      "First in, first out."
    ]
  ],
  "quiz": [
    "Welchen Druckauftrag liefert eine FIFO-Warteschlange zuerst?",
    "Den ältesten wartenden Auftrag",
    "Den zuletzt eingetroffenen Auftrag",
    "Immer den kleinsten Auftrag",
    "FIFO richtet sich allein nach der Einfügereihenfolge."
  ],
  "diagram": "links",
  "experiments": [
    [
      "Entferne nach A, B, C zuerst C.",
      [
        "FIFO",
        "Zufällige Entnahme",
        "LIFO"
      ],
      [
        "A verlässt zuerst die Liste",
        "Die Reihenfolge ist offen",
        "C verlässt zuerst den Stapel"
      ]
    ],
    [
      "Entferne nach A, B, C zuerst A.",
      [
        "LIFO",
        "Alphabetisch umsortieren",
        "FIFO"
      ],
      [
        "C liegt oben",
        "Die Ausgangsreihenfolge kann verlorengehen",
        "A verlässt zuerst die Warteschlange"
      ]
    ],
    [
      "Hinterlasse nach der letzten Entnahme eine leere Warteschlange.",
      [
        "Nur Ende löschen",
        "Nur Kopf löschen",
        "Beide Referenzen löschen"
      ],
      [
        "Der Kopf zeigt auf einen alten Knoten",
        "Das Ende zeigt auf einen alten Knoten",
        "Kopf und Ende sind leer"
      ]
    ]
  ],
  "guided": [
    [
      "Welche Operation liest die Stapelspitze ohne Entnahme?",
      "peek",
      "pop",
      "enqueue",
      "peek liest den aktuellen Eintrag.",
      "Unterscheide Lesen und Entfernen."
    ],
    [
      "Wo fügt enqueue bei einer verketteten Warteschlange ein?",
      "Am Ende",
      "Am Kopf",
      "In der Mitte",
      "Der älteste Auftrag bleibt am Kopf.",
      "Folge der Eingangsreihenfolge."
    ]
  ],
  "transfer": [
    [
      "A und B warten; A wird bedient, dann kommt C. Welche Entnahmereihenfolge folgt?",
      "B, C",
      "C, B",
      "A, C",
      "A wurde bereits entfernt.",
      "Verfolge Kopf und Ende nach jedem Schritt."
    ],
    [
      "Ein Editor soll die letzte Änderung zuerst rückgängig machen. Welche Struktur verwaltet Änderungen passend?",
      "Stapel",
      "FIFO-Warteschlange",
      "Ungeordnete Menge",
      "Die zuletzt ausgeführte Änderung liegt oben.",
      "Vergleiche die Herkunft des nächsten Elements."
    ]
  ]
});

export const suchbaum = topic({
  "id": "suchbaum",
  "title": "Geordneter Binärbaum",
  "subtitle": "Einträge im Wörterbuch einfügen und finden",
  "paragraphs": [
    "Ein Binärbaum hat höchstens zwei Kinder je Knoten. Die Wurzel hat keinen Vorgänger, ein Blatt keine Kinder. Eine Kante verbindet Eltern- und Kindknoten. Ein Pfad ist eine Folge verbundener Knoten; hier zählt die Ebene der Wurzel ab 0 und die Höhe in Kanten.",
    "Bei eindeutigen Schlüsseln liegen im linken Teilbaum ausschließlich kleinere und rechts ausschließlich größere Schlüssel. Der Knoten hält eine Datenreferenz; ein Kompositum kann einen leeren Teilbaum und einen Knoten über denselben Typ darstellen."
  ],
  "example": "<pre><code>Knoten einfuegen(Knoten k, int x) {\n  if (k == null) return new Knoten(x);\n  if (x &lt; k.key) k.links = einfuegen(k.links, x);\n  if (x &gt; k.key) k.rechts = einfuegen(k.rechts, x);\n  return k;\n}</code></pre><p>Für 8 als Wurzel und 4 als linkes Kind landet 6 rechts von 4. Die Suche folgt denselben Entscheidungen; ein leerer Teilbaum bedeutet „fehlt“.</p>",
  "rule": "Die Suchordnung gilt für ganze Teilbäume. Einfügen ersetzt den passenden leeren Teilbaum durch einen Blattknoten.",
  "terms": [
    [
      "Höhe",
      "Längster Weg von der Wurzel zu einem Blatt, in Kanten gezählt."
    ],
    [
      "Suchschlüssel",
      "Vergleichbarer Wert, der die Position von Nutzdaten bestimmt."
    ]
  ],
  "quiz": [
    "Wo muss 6 relativ zur Wurzel 8 liegen?",
    "Im linken Teilbaum",
    "Im rechten Teilbaum",
    "Immer direkt an der Wurzel",
    "6 ist kleiner als 8; weitere Vergleiche bestimmen die genaue Position."
  ],
  "diagram": "tree",
  "experiments": [
    [
      "Finde 4 unter der Wurzel 8.",
      [
        "8 → 12",
        "8 stoppen",
        "8 → 4"
      ],
      [
        "Rechts liegen größere Schlüssel",
        "An der Wurzel steht 8",
        "Der linke Vergleich trifft 4"
      ]
    ],
    [
      "Füge 10 bei Wurzel 8 und rechtem Kind 12 ein.",
      [
        "Links von 8",
        "Rechts von 12",
        "Links von 12"
      ],
      [
        "10 ist größer als 8",
        "10 ist kleiner als 12",
        "Der Suchpfad folgt rechts und dann links"
      ]
    ],
    [
      "Schütze die Ordnung bei eindeutigem Schlüssel 8.",
      [
        "Zweites 8 links",
        "Zweites 8 rechts",
        "Vorhandenen Eintrag verwenden"
      ],
      [
        "Gleich ist nicht kleiner",
        "Gleich ist nicht größer",
        "Ein Schlüssel bezeichnet weiter einen Eintrag"
      ]
    ]
  ],
  "guided": [
    [
      "Wie hoch ist ein Baum mit Wurzel und einem Kind?",
      "1",
      "0",
      "2",
      "Der längste Pfad enthält eine Kante.",
      "Zähle Kanten statt Knoten."
    ],
    [
      "Worauf trifft eine erfolglose Suche zuletzt?",
      "Einen leeren Teilbaum",
      "Immer die Wurzel erneut",
      "Einen kleineren Blattwert als Beweis für einen Treffer",
      "An dieser Stelle fehlt das mögliche Kind.",
      "Verfolge die Suchentscheidung über das Blatt hinaus."
    ]
  ],
  "transfer": [
    [
      "Ein linkes Kind der Wurzel 10 ist 6. Darf 12 rechts unter 6 liegen?",
      "Nein, es liegt weiterhin links von 10.",
      "Ja, 12 liegt rechts von 6.",
      "Ja, wenn 12 ein Blatt ist.",
      "12 verstößt gegen die obere Schranke des linken Teilbaums.",
      "Prüfe auch die Vorfahren."
    ],
    [
      "Ein Wörterbuch-Eintrag hat Schlüssel „Linde“ und Erklärung. Was vergleicht die Suche?",
      "Den Schlüssel",
      "Die Erklärung",
      "Die Textlänge beider Felder",
      "Nach dem Schlüssel ist der Baum geordnet.",
      "Trenne Strukturvergleich und Inhalt."
    ]
  ]
});

export const traversierung = topic({
  "id": "traversierung",
  "title": "Traversierung und Baumform",
  "subtitle": "Suchkosten und Besuchsreihenfolge vergleichen",
  "paragraphs": [
    "Preorder besucht zuerst die Wurzel, Inorder zwischen linkem und rechtem Teilbaum, Postorder zuletzt. Die Regel gilt an jedem Knoten erneut. Inorder gibt bei einem binären Suchbaum mit eindeutigen Schlüsseln die Schlüssel sortiert aus.",
    "Ein vollständiger Binärbaum im hier benutzten Sinn hat gefüllte Ebenen bis auf die letzte, die von links belegt ist. Höhenbalanciert bedeutet, dass sich an jedem Knoten die Höhen der Teilbäume um höchstens 1 unterscheiden. Bei einem entarteten Baum gleicht eine ungünstige Suchfolge einer Liste. Die konkrete Zahl der Vergleiche hängt vom gesuchten Schlüssel und von der Form ab."
  ],
  "example": "<p>Wurzel 8, Kinder 4 und 12: Preorder 8, 4, 12. Inorder 4, 8, 12. Postorder 4, 12, 8. In der einseitigen Kette 4 → 8 → 12 braucht die Suche nach 12 drei statt zwei Schlüsselvergleiche.</p>",
  "rule": "Inorder liefert die Suchordnung. Die Form des Baums bestimmt seine möglichen Suchpfade.",
  "terms": [
    [
      "Traversierung",
      "Besuch aller Knoten nach einer vereinbarten Reihenfolge."
    ],
    [
      "Entarteter Baum",
      "Jeder Knoten hat höchstens ein Kind; die Struktur gleicht einer Kette."
    ]
  ],
  "quiz": [
    "Welche Traversierung gibt den Suchbaum aufsteigend aus?",
    "Inorder",
    "Preorder",
    "Postorder",
    "Der linke Teilbaum wird vor der Wurzel, der rechte danach ausgegeben."
  ],
  "diagram": "tree",
  "experiments": [
    [
      "Besuche die Wurzel zuerst.",
      [
        "Inorder",
        "Postorder",
        "Preorder"
      ],
      [
        "Die Wurzel folgt auf den linken Baum",
        "Die Wurzel kommt zuletzt",
        "Die Wurzel ist an erster Stelle"
      ]
    ],
    [
      "Gib bei 8 mit Kindern 4 und 12 aufsteigend aus.",
      [
        "Preorder",
        "Postorder",
        "Inorder"
      ],
      [
        "Die Folge beginnt mit 8",
        "8 erscheint am Ende",
        "Es erscheint 4, 8, 12"
      ]
    ],
    [
      "Vergleiche alle drei Schlüssel auf der Suche nach 12.",
      [
        "Direkter Treffer",
        "Balancierter Dreierbaum",
        "Kette 4 → 8 → 12"
      ],
      [
        "1 Vergleich reicht",
        "2 Vergleiche reichen",
        "3 Schlüssel werden verglichen"
      ]
    ]
  ],
  "guided": [
    [
      "Ausgabe für Postorder bei Wurzel X, links Y, rechts Z?",
      "Y, Z, X",
      "X, Y, Z",
      "Y, X, Z",
      "Die Wurzel kommt nach beiden Teilbäumen.",
      "Nutze links, rechts, Wurzel."
    ],
    [
      "Wie nennt man einen Baum, der nur eine Kette bildet?",
      "Entartet",
      "Vollständig",
      "Unverzweigt und immer höhenbalanciert",
      "Jeder Knoten hat höchstens ein Kind.",
      "Vergleiche die beiden Seiten an der Wurzel."
    ]
  ],
  "transfer": [
    [
      "7 Werte werden aufsteigend in einen zunächst leeren Suchbaum eingefügt. Wie viele Vergleiche braucht danach die Suche nach dem Maximum?",
      "7",
      "3",
      "1",
      "Jeder neue Wert hängt rechts am bisherigen Ende.",
      "Skizziere die Einfügefolge."
    ],
    [
      "Was ändert sich, wenn ein Index Schlüssel vergleicht, aber zusätzlich zu jedem Treffer eine Beschreibung ausgibt?",
      "Die Baumordnung bleibt gleich.",
      "Inorder ist nun immer rückwärts.",
      "Schlüssel müssen Beschreibungstexte sein.",
      "Die Ausgabe verwendet den Inhalt, die Ordnung weiter die Schlüssel.",
      "Trenne Suche und Verarbeitung des Treffers."
    ]
  ]
});

export const huffman = topic({
  "id": "huffman",
  "title": "Huffman-Baum und Präfixcode",
  "subtitle": "Häufige Zeichen mit kurzen Bitfolgen darstellen",
  "paragraphs": [
    "In einem Huffman-Baum liegen Zeichen an Blättern. Baue den Baum, indem du immer die beiden kleinsten Gewichte zu einem neuen Knoten mit ihrer Summe vereinigst. Bei gleichen Gewichten sind mehrere gültige Bäume möglich. Linke Kante 0 und rechte Kante 1 ergeben den Code eines Zeichens.",
    "Kein Blattcode ist der Anfang eines anderen Blattcodes. Beim Decodieren beginnst du nach jedem Blatt wieder an der Wurzel. Die Reihenfolge der Zeichen ist dabei ohne Suchbedeutung; Codes entstehen durch Gewicht und Pfad. Für reale Dateien zählen außerdem Aufwand und Größe der Metadaten."
  ],
  "example": "<p>A kommt 5-mal vor, B 2-mal, C 1-mal. Erst C und B zu Gewicht 3 verbinden, dann mit A zu 8. Mit A links und C links im anderen Teilbaum gilt A = 0, C = 10, B = 11. Die Folge 01110 decodiert zu A, B, C.</p>",
  "rule": "Zeichen an Blättern bilden einen Präfixcode. An einem Blatt endet genau ein Zeichen.",
  "terms": [
    [
      "Gewicht",
      "Anzahl der Vorkommen beziehungsweise Summe der Häufigkeiten."
    ],
    [
      "Präfixcode",
      "Kein ganzes Codewort beginnt ein anderes Codewort."
    ]
  ],
  "quiz": [
    "Welche Gewichte vereint der erste Schritt bei 5, 2 und 1?",
    "1 und 2",
    "1 und 5",
    "2 und 5",
    "Huffman vereint jeweils die beiden kleinsten Gewichte."
  ],
  "diagram": "tree",
  "experiments": [
    [
      "Erzeuge den ersten Teilknoten für 5, 2 und 1.",
      [
        "5 mit 2",
        "5 mit 1",
        "2 mit 1"
      ],
      [
        "Das Gewicht 1 bliebe übrig",
        "Das Gewicht 2 bliebe übrig",
        "Der Teilknoten hat Gewicht 3"
      ]
    ],
    [
      "Plane einen eindeutig decodierbaren Code.",
      [
        "A = 0, B = 01",
        "A = 1, B = 10",
        "A = 0, B = 10, C = 11"
      ],
      [
        "A beginnt den Code von B",
        "A beginnt den Code von B",
        "Alle Zeichen liegen auf getrennten Blattpfaden"
      ]
    ],
    [
      "Setze nach Ausgabe eines Zeichens korrekt fort.",
      [
        "Am Blatt bleiben",
        "Zum Elternknoten gehen",
        "Zur Wurzel zurückgehen"
      ],
      [
        "Dort gibt es keine Folgekante",
        "Das nächste Wort startet zu tief",
        "Der nächste Pfad beginnt an der Wurzel"
      ]
    ]
  ],
  "guided": [
    [
      "Welche Bits stehen im Beispiel für B?",
      "11",
      "10",
      "0",
      "Der Weg zu B führt zweimal nach rechts.",
      "Nutze die Kantenbeschriftung."
    ],
    [
      "Dürfen bei gleichen Gewichten unterschiedliche Huffman-Bäume entstehen?",
      "Ja",
      "Nein, es gibt immer nur einen.",
      "Nur bei verschieden langen Eingaben.",
      "Die Wahl bei Gleichstand kann variieren.",
      "Beide Auswahlmöglichkeiten können dasselbe Gewicht haben."
    ]
  ],
  "transfer": [
    [
      "A = 0, B = 10, C = 11. Was bedeutet 10110?",
      "B, C, A",
      "B, B, A",
      "C, B, A",
      "Die Blattpfade zerlegen die Folge in 10, 11 und 0.",
      "Gehe nach jedem Blatt zurück zur Wurzel."
    ],
    [
      "Was zerstört die Präfixeigenschaft?",
      "Ein Zeichen an einem inneren Knoten speichern",
      "Zwei Kanten mit 0 und 1 markieren",
      "Nach jedem Blatt zur Wurzel gehen",
      "Der innere Knoten beginnt die Codes seiner Nachfahren.",
      "Frage, ob ein Code vor dem nächsten Blatt endet."
    ]
  ]
});
