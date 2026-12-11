import { topic } from "./topic";

export const matrix = topic({
  "id": "matrix",
  "title": "Graph und Adjazenzmatrix",
  "subtitle": "Verbindungen zwischen Orten modellieren",
  "paragraphs": [
    "Knoten stehen für Orte, Kanten für direkte Verbindungen. In einem gerichteten Graphen haben Kanten eine Richtung. Ein gerichteter Graph ist stark zusammenhängend, wenn jedes Paar sich gegenseitig erreichen kann, und schwach zusammenhängend, wenn der Graph ohne Richtungen zusammenhängend ist. Eine Rückkehr entlang gerichteter Kanten zu einem Startknoten bildet einen Zyklus.",
    "Eine Adjazenzmatrix verwendet Quellknoten als Zeilen und Ziele als Spalten. Für einen ungewichteten Graphen zeigen 1 und 0 Vorhandensein und Fehlen an. Bei Gewichten kann 0 ein gültiges Gewicht sein, also ist ein separates Merkmal für fehlende Kanten sinnvoll."
  ],
  "example": "<pre><code>boolean[][] kante = new boolean[3][3];\nkante[0][1] = true; // A → B\nkante[1][2] = true; // B → C</code></pre><p>A erreicht C über B, obwohl der direkte Eintrag A,C falsch ist. C erreicht A in diesem Modell nicht; der Graph ist schwach zusammenhängend und azyklisch.</p>",
  "rule": "Eine Matrixzelle beschreibt eine Kante. Erreichbarkeit kann sich erst aus mehreren Kanten ergeben.",
  "terms": [
    [
      "Pfad",
      "Folge von Knoten mit Kanten zwischen aufeinanderfolgenden Knoten."
    ],
    [
      "Adjazenzmatrix",
      "Quadratische Tabelle direkter Kanten."
    ]
  ],
  "quiz": [
    "Welche Zelle steht für B → C?",
    "Zeile B, Spalte C",
    "Zeile C, Spalte B",
    "Zeile B, Spalte B",
    "Die Quelle bestimmt die Zeile und das Ziel die Spalte."
  ],
  "diagram": "graph",
  "experiments": [
    [
      "Stelle eine gerichtete Kante A → B ein.",
      [
        "Nur B,A",
        "Beide Zellen",
        "Nur A,B"
      ],
      [
        "Die Richtung ist umgekehrt",
        "Hin- und Rückrichtung sind vorhanden",
        "Nur A erreicht B direkt"
      ]
    ],
    [
      "Erzeuge aus A → B → C einen Zyklus.",
      [
        "A → C ergänzen",
        "B → C entfernen",
        "C → A ergänzen"
      ],
      [
        "Die Pfeile führen weiter nur vorwärts",
        "Der Pfad wird kürzer",
        "A → B → C → A kehrt zum Start zurück"
      ]
    ],
    [
      "Erhalte die Unterscheidung zwischen Gewicht 0 und keiner Kante.",
      [
        "Immer 0 für beides",
        "Gewicht entfernen",
        "Kantenflag plus Gewicht"
      ],
      [
        "Die Fälle bleiben ununterscheidbar",
        "Das Modell verliert Gewichte",
        "Auch eine Nullkante bleibt eindeutig"
      ]
    ]
  ],
  "guided": [
    [
      "A → B und B → C. Welche neue Kante macht den Graphen stark zusammenhängend?",
      "C → A",
      "A → C",
      "Eine Schleife an A",
      "Danach führt ein gerichteter Zyklus durch alle drei Knoten.",
      "Suche eine Rückrichtung."
    ],
    [
      "Wie sieht eine ungewichtete Adjazenzmatrix für einen ungerichteten Graphen aus?",
      "Symmetrisch",
      "Immer diagonal",
      "Immer leer oberhalb der Diagonale",
      "Die Richtung spielt bei einer ungerichteten Kante keine Rolle.",
      "Vergleiche A,B und B,A."
    ]
  ],
  "transfer": [
    [
      "Zwei Orte sind ausschließlich durch einen Weg mit drei Kanten verbunden. Muss ihre Matrixzelle 1 sein?",
      "Nein, es gibt keine direkte Kante.",
      "Ja, jede Erreichbarkeit ergibt 1.",
      "Ja, sobald beide im Graphen liegen.",
      "Die Adjazenzmatrix repräsentiert einzelne Kanten.",
      "Trenne Pfad und Kante."
    ],
    [
      "Ein Einbahnnetz ist schwach zusammenhängend. Was folgt daraus?",
      "Ohne Pfeilrichtungen gibt es zwischen allen Orten Wege.",
      "Alle Ziele sind in jeder Richtung erreichbar.",
      "Es gibt keine Zyklen.",
      "Die Definition ignoriert Richtungen im zugrunde liegenden ungerichteten Graphen.",
      "Der Zusatz „schwach“ ist entscheidend."
    ]
  ]
});

export const tiefensuche = topic({
  "id": "tiefensuche",
  "title": "Tiefensuche im Graphen",
  "subtitle": "Erreichbare Knoten in die Tiefe verfolgen",
  "paragraphs": [
    "Tiefensuche markiert einen Knoten beim ersten Besuch und folgt einem unbesuchten Nachbarn möglichst tief. Danach kehrt sie zurück und prüft weitere Nachbarn. Ohne Markierung kann ein Zyklus unendlich viele Aufrufe verursachen.",
    "Die Reihenfolge hängt von der Nachbarreihenfolge ab. Filtere Ergebnisse bei Bedarf getrennt vom Besuch: Wenn nur grüne Orte ausgegeben werden, kann ein grauer Ort trotzdem als Zwischenstation nötig sein. Ein Aufruf erreicht nur die vom Start aus zugänglichen Knoten."
  ],
  "example": "<pre><code>void dfs(int v) {\n  besucht[v] = true;\n  if (gruen[v]) ausgeben(v);\n  for (int w = 0; w &lt; kante.length; w++)\n    if (kante[v][w] &amp;&amp; !besucht[w]) dfs(w);\n}</code></pre><p>Mit A → B, A → C, B → D, D → A und alphabetischer Reihenfolge ist die Besuchsliste A, B, D, C.</p>",
  "rule": "Markiere vor dem Weitergehen. Halte die Besuchslogik vom Ausgabefilter getrennt.",
  "terms": [
    [
      "Backtracking",
      "Zu einem früheren Entscheidungspunkt zurückgehen, um offene Alternativen zu prüfen."
    ],
    [
      "Besuchsmarkierung",
      "Verhindert erneute rekursive Aufrufe für schon besuchte Knoten."
    ]
  ],
  "quiz": [
    "Wann markiert DFS einen Knoten?",
    "Beim ersten Betreten",
    "Erst nach allen Nachbarn",
    "Nur beim Auftreten eines Fehlers",
    "Auch Rückkanten innerhalb einer laufenden Suche müssen erkannt werden."
  ],
  "diagram": "graph",
  "experiments": [
    [
      "Besuche D vor C im Beispiel.",
      [
        "Bei C beginnen",
        "C vor B wählen",
        "B vor C wählen"
      ],
      [
        "Der Start ist nicht A",
        "Der C-Zweig kommt zuerst",
        "Der B-Zweig führt vor C zu D"
      ]
    ],
    [
      "Brich den Kreis A → B → D → A beim Wiedersehen von A ab.",
      [
        "Markierung nach Rückkehr",
        "Keine Markierung",
        "Markierung beim Betreten"
      ],
      [
        "Die Rückkehr erfolgt im Kreis nie",
        "Aufrufe wiederholen sich",
        "A ist beim Rückweg schon markiert"
      ]
    ],
    [
      "Finde grüne Ziele hinter grauen Durchgangsknoten.",
      [
        "Graue Knoten überspringen",
        "Nur Start prüfen",
        "Alle erreichbaren Knoten prüfen"
      ],
      [
        "Verbindungen über Grau fallen weg",
        "Der Suchraum bleibt zu klein",
        "Nur die Ausgabe ist gefiltert"
      ]
    ]
  ],
  "guided": [
    [
      "Welche Liste gehört zur Beispielsuche bei C als erstem Nachbarn von A?",
      "A, C, B, D",
      "A, B, D, C",
      "C, A, B, D",
      "Der Start bleibt A; der C-Zweig wird zuerst erledigt.",
      "Lies die Nachbarreihenfolge."
    ],
    [
      "Muss DFS von A einen unerreichbaren Knoten E markieren?",
      "Nein",
      "Ja",
      "Nur weil E alphabetisch später steht",
      "Der Aufruf folgt existierenden Kanten.",
      "Prüfe, ob es einen Weg ab A gibt."
    ]
  ],
  "transfer": [
    [
      "Zwei verschiedene Wege führen zu D. Wie verhinderst du eine doppelte Ausgabe?",
      "Vor dem Aufruf besucht prüfen",
      "D aus der Matrix löschen",
      "Nur nach der Ausgabe den Vorgänger markieren",
      "Das Ziel wird beim ersten Betreten markiert.",
      "Entscheide am Zielknoten."
    ],
    [
      "Was muss ein Programm für die Tiefensuche im ganzen unzusammenhängenden Graphen tun?",
      "An jedem noch unbesuchten Knoten eine neue Suche starten.",
      "Immer wieder am selben Start beginnen.",
      "Nur die Nachbarn des ersten Knotens zählen.",
      "Jeder neue Start deckt einen bislang offenen Teil ab.",
      "Überprüfe nach der ersten Suche das Besuchsfeld."
    ]
  ]
});

export const dijkstra = topic({
  "id": "dijkstra",
  "title": "Kürzeste Wege mit Dijkstra",
  "subtitle": "Vorläufige Distanzen verbessern",
  "paragraphs": [
    "Dijkstra startet mit Distanz 0 am Start und unendlich anderswo. Wähle den offenen Knoten mit kleinster vorläufiger Distanz und bestätige ihn. Für jede ausgehende Kante prüfe, ob seine Distanz plus Kantengewicht einen Nachbarn günstiger erreicht. Aktualisiere Distanz und Vorgänger gemeinsam.",
    "Nichtnegative Kantengewichte sichern, dass ein bestätigter Wert durch später erreichte Knoten nicht mehr verbessert werden kann. Unerreichbare Knoten bleiben auf unendlich. Vorgänger erlauben, den gefundenen Pfad rückwärts zu rekonstruieren."
  ],
  "example": "<p>A → B kostet 7, A → C kostet 2, C → B kostet 3. Erst schätzt A die Distanz zu B auf 7. Nach Auswahl von C wird B auf 5 verbessert; der Pfad ist A → C → B.</p>",
  "rule": "Der nächste Knoten hat die kleinste offene Gesamtdistanz. Relaxieren verbessert eine vorläufige Distanz.",
  "terms": [
    [
      "Relaxierung",
      "D[u] + Gewicht mit D[v] vergleichen und bei Verbesserung übernehmen."
    ],
    [
      "Vorgänger",
      "Letzter Knoten vor dem Ziel auf dem aktuell besten Pfad."
    ]
  ],
  "quiz": [
    "Welcher Knoten wird im Beispiel nach A bestätigt?",
    "C",
    "B",
    "Keiner, weil B noch offen ist",
    "C hat Distanz 2 und B vorläufig 7."
  ],
  "diagram": "graph",
  "experiments": [
    [
      "Verbessere B von 7 auf 5.",
      [
        "C → B kostet 6",
        "C → B kostet 5",
        "C → B kostet 3"
      ],
      [
        "Die Summe 8 wäre schlechter",
        "Die Summe 7 bietet keine Verbesserung",
        "Die Summe 2 + 3 ergibt 5"
      ]
    ],
    [
      "Rekonstruiere den verbesserten Pfad.",
      [
        "B hat Vorgänger A",
        "B ohne Vorgänger",
        "B hat Vorgänger C, C hat A"
      ],
      [
        "Es bliebe die teurere Direktkante",
        "Der Pfad ginge verloren",
        "Rückwärts B, C, A ergibt A, C, B"
      ]
    ],
    [
      "Wähle den nächsten bestätigten Knoten korrekt.",
      [
        "Knoten mit größtem offenen Wert",
        "Lexikalisch kleinster Knoten",
        "Knoten mit kleinstem offenen Wert"
      ],
      [
        "Ein zu teurer Weg würde festgeschrieben",
        "Namen sagen nichts über Entfernung",
        "Der Minimalwert wird zuerst festgeschrieben"
      ]
    ]
  ],
  "guided": [
    [
      "C hat Distanz 4 und C → D kostet 2. Welchen Kandidaten prüfst du für D?",
      "6",
      "2",
      "4",
      "Die Kante verlängert den ganzen Weg bis C.",
      "Addiere Distanz und Gewicht."
    ],
    [
      "Was bleibt für einen unerreichbaren Knoten stehen?",
      "Unendlich",
      "Null",
      "Das Gewicht der längsten Kante",
      "Es gibt keinen endlichen Kandidaten.",
      "Der Start ist der einzige voreingestellte endliche Knoten."
    ]
  ],
  "transfer": [
    [
      "A → B = 2, A → C = 5, C → B = −9. Warum scheitert die übliche Festlegung?",
      "B wird zu früh bei 2 festgeschrieben.",
      "C ist wegen −9 unerreichbar.",
      "Die Graphmatrix muss symmetrisch sein.",
      "Der spätere Weg über C kostet insgesamt −4.",
      "Prüfe die Voraussetzung der Gewichte."
    ],
    [
      "Eine Route hat zwei Kanten mit Kosten 4 und 4, eine andere drei mit 1, 2 und 2. Welche ist günstiger?",
      "Die zweite Route mit Kosten 5",
      "Die erste Route mit Kosten 8",
      "Gleich teuer",
      "Die Summe ist wichtiger als die Zahl der Kanten.",
      "Addiere die Kosten pro Route."
    ]
  ]
});
