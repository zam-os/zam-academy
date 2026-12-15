import { topic } from "./topic";

export const betriebssystem = topic({
  "id": "betriebssystem",
  "title": "Betriebssystem, Systemaufrufe und Rechte",
  "subtitle": "Anwendungen greifen kontrolliert auf gemeinsame Ressourcen zu",
  "paragraphs": [
    "Ein Betriebssystem verwaltet Prozesse, Speicher, Geräte, Dateien und Benutzer. Im Schalenmodell nutzen Anwendungen im Benutzermodus Dienste über Schnittstellen; der Kernel besitzt im Kernelmodus privilegierten Zugriff. Ein Systemaufruf wechselt kontrolliert in Kernelcode, der die Rechte prüft.",
    "Authentifizierung prüft die Identität; Zugriffskontrolle prüft danach die Erlaubnis zur konkreten Aktion. Ein Mehrbenutzersystem trennt Dateien und Sitzungen verschiedener Benutzer. Ein Einzelbenutzersystem kann Anwendungen weiterhin voneinander trennen. Fehler im Kernel betreffen potenziell viele Prozesse; Updates und sparsame Vergabe von Rechten begrenzen Risiken."
  ],
  "example": "<p>Eine Anwendung will eine private Projektdatei eines anderen Schulkontos öffnen. Der Systemaufruf erreicht den Kernel. Bei fehlendem Leserecht verweigert dieser den Zugriff. Anmeldung im eigenen Konto allein genügt nicht.</p>",
  "rule": "Eine privilegierte Operation benötigt eine kontrollierte Schnittstelle und die passenden Rechte.",
  "terms": [
    [
      "Kernelmodus",
      "Betriebsmodus für privilegierten Code des Kernels."
    ],
    [
      "Authentifizierung",
      "Prüft, welche Identität hinter einer Anmeldung steht."
    ]
  ],
  "quiz": [
    "Wer entscheidet beim Öffnen einer geschützten Datei über den Zugriff?",
    "Die Zugriffskontrolle des Betriebssystems",
    "Die Dateiendung",
    "Der Anzeigename des Kontos",
    "Die Rechte werden an der Betriebssystemschnittstelle geprüft."
  ],
  "diagram": "layers",
  "experiments": [
    [
      "Gewähre Lesen ohne Schreiben.",
      [
        "Kein Zugriff",
        "Lesen und Schreiben",
        "Nur Lesen"
      ],
      [
        "Die App erhält keine Daten",
        "Die App könnte Daten verändern",
        "Öffnen ist erlaubt, Ändern verweigert"
      ]
    ],
    [
      "Trenne Benutzerdateien.",
      [
        "Alle als Administrator",
        "Gemeinsamer Schreibzugriff",
        "Getrennte Konten und Rechte"
      ],
      [
        "Privilegien sind zu groß",
        "Änderungen wären gegenseitig möglich",
        "Je Konto gelten getrennte Zugriffsvorgaben"
      ]
    ],
    [
      "Führe eine privilegierte Dateioperation kontrolliert aus.",
      [
        "Direkt Gerät bedienen",
        "ID in den Dateinamen schreiben",
        "Systemaufruf mit Rechteprüfung"
      ],
      [
        "Die Anwendung hat keinen direkten Gerätezugriff",
        "Eine Benennung prüft keine Rechte",
        "Der Kernel prüft und führt die Aktion aus"
      ]
    ]
  ],
  "guided": [
    [
      "Wofür ist die Speicherverwaltung zuständig?",
      "Speicherbereichen für Prozesse",
      "Druckaufträgen nach Papierfarbe",
      "Auswahl eines Dateinamens",
      "Das Betriebssystem weist Speicher zu und schützt ihn.",
      "Ordne jedem Dienst seine Ressource zu."
    ],
    [
      "Welcher Begriff beantwortet „Wer bist du?“?",
      "Authentifizierung",
      "Autorisierung",
      "Scheduling",
      "Die Identitätsprüfung kommt vor der Entscheidung über Rechte.",
      "Unterscheide Person und Handlung."
    ]
  ],
  "transfer": [
    [
      "Ein Programm benötigt nur Zugriff auf einen gewählten Ordner. Welche Freigabe passt?",
      "Rechte nur für den gewählten Ordner",
      "Administratorzugriff auf alle Dateien",
      "Systemschutz aufheben",
      "Kleinere Rechte begrenzen Folgen eines Programmfehlers.",
      "Beschränke Rechte auf den Bedarf."
    ],
    [
      "Ist der Kernel im Schalenmodell eine gewöhnliche Anwendungsschale?",
      "Nein, er stellt privilegierte Mechanismen bereit.",
      "Ja, jede App kann seinen Code direkt ausführen.",
      "Ja, er hat keine Betriebsrechte.",
      "Anwendungen erreichen Dienste über kontrollierte Schnittstellen.",
      "Überlege, welche Schale die Hardware verwaltet."
    ]
  ]
});

export const scheduling = topic({
  "id": "scheduling",
  "title": "Prozesszustände und Scheduling",
  "subtitle": "Die CPU-Zeit verteilen und Wartezeiten vergleichen",
  "paragraphs": [
    "Ein Prozess ist bereit, aktiv, blockiert oder beendet. Er wartet passiv, wenn er auf ein Ereignis blockiert. Aktives Warten prüft eine Bedingung immer wieder und beansprucht dabei CPU-Zeit. Der Scheduler wählt einen bereiten Prozess.",
    "First Come First Served (FCFS) nimmt zuerst eingetroffene Prozesse. Round-Robin wechselt nach einem Zeitquantum und hängt unterbrochene Prozesse hinten an. Nichtverdrängendes Shortest Job First (SJF) wählt die kürzeste bereitstehende Laufzeit. Prioritätsscheduling wählt nach Prioritäten; ohne Ausgleich können schwache Prioritäten lange warten."
  ],
  "example": "<p>A braucht 5 Zeiteinheiten, B 2 und C 1. Alle sind gleichzeitig bereit und zunächst in dieser Reihenfolge eingetragen. FCFS läuft AAAAA · BB · C. Bei Round-Robin mit Quantum 2 läuft AA · BB · C · AA · A. SJF läuft C · BB · AAAAA.</p>",
  "rule": "Vergleiche Strategien an der Reaktionszeit, Wartezeit, Fairness und dem Umschaltaufwand.",
  "terms": [
    [
      "Zeitquantum",
      "Maximale Dauer eines CPU-Abschnitts vor einer möglichen Verdrängung bei Round-Robin."
    ],
    [
      "Blockiert",
      "Wartet auf ein Ereignis und kann noch keine CPU nutzen."
    ]
  ],
  "quiz": [
    "Welche Strategie ordnet bereitstehende Aufträge nach kürzester Laufzeit?",
    "SJF",
    "FCFS",
    "Round-Robin",
    "SJF wählt den kürzesten bereiten Auftrag."
  ],
  "diagram": "timeline",
  "experiments": [
    [
      "Lass C als ersten Prozess laufen.",
      [
        "FCFS",
        "Round-Robin mit Quantum 2",
        "SJF"
      ],
      [
        "A ist zuerst an der Reihe",
        "A erhält erst zwei Einheiten",
        "C hat die kürzeste Laufzeit"
      ]
    ],
    [
      "Gib B CPU-Zeit, bevor A fertig ist.",
      [
        "FCFS",
        "A mit Vorrang bis zum Ende",
        "Round-Robin mit Quantum 2"
      ],
      [
        "B wartet bis Zeit 5",
        "B wartet bis Zeit 5",
        "B startet bereits bei Zeit 2"
      ]
    ],
    [
      "Warte auf eine Eingabe ohne CPU-Schleife.",
      [
        "Aktiv wiederholt abfragen",
        "CPU behalten",
        "Prozess blockieren"
      ],
      [
        "Die CPU läuft weiter für die Prüfung",
        "Andere Prozesse warten unnötig",
        "Das Eingabeereignis kann den Prozess aufwecken"
      ]
    ]
  ],
  "guided": [
    [
      "Wann startet B unter FCFS im Beispiel?",
      "Bei Zeit 5",
      "Bei Zeit 2",
      "Bei Zeit 0",
      "A läuft bis zu seiner Fertigstellung.",
      "Zähle die Länge des ersten Balkens."
    ],
    [
      "Was gilt für einen blockierten Prozess?",
      "Er wartet auf ein Ereignis.",
      "Er verbraucht sein Quantum zwingend.",
      "Er ist endgültig beendet.",
      "Blockiert und beendet sind getrennte Zustände.",
      "Unterscheide warten und fertig sein."
    ]
  ],
  "transfer": [
    [
      "In einem interaktiven System reagieren kurze Anfragen erst nach langen Jobs. Was hilft gezielt?",
      "Round-Robin mit passendem Quantum",
      "Längste zuerst",
      "FCFS unverändert lassen",
      "Kurze Anfragen erhalten früher einen CPU-Abschnitt.",
      "Achte auf Reaktionszeit und Umschaltaufwand."
    ],
    [
      "Durchgehend kommen neue Jobs höherer Priorität. Was kann niedrige Prioritäten vor Dauerwarten schützen?",
      "Mit der Wartezeit ansteigende Priorität",
      "Priorität weiter senken",
      "Blockierte Jobs stets aktiv laufen lassen",
      "Wartezeit kann nach und nach einen höheren Rang erzeugen.",
      "Denke an Fairness."
    ]
  ]
});

export const monitor = topic({
  "id": "monitor",
  "title": "Nebenläufigkeit und Monitor",
  "subtitle": "Verlorene Änderungen an einem Zähler verhindern",
  "paragraphs": [
    "Nebenläufige Threads kommen im selben Zeitraum voran; das geht auch durch abwechselnde Ausführung auf einem Kern. Ein Thread teilt sich Ressourcen eines Prozesses mit weiteren Threads. Lesen, Ändern und Schreiben eines gemeinsamen Zählers bilden zusammen einen kritischen Abschnitt.",
    "Ein Monitor kapselt Zustand und synchronisierte Operationen. In Java lässt <code>synchronized</code> pro gemeinsamem Sperrobjekt jeweils einen Thread in den geschützten Abschnitt. In einem Sequenzdiagramm zeigen wir je Thread eine Lebenslinie und markieren den geschützten Abschnitt; Warten auf Eintritt erscheint vor dem Abschnitt."
  ],
  "example": "<pre><code>class Zaehler {\n  private int zahl = 0;\n  synchronized void erhoehen() { zahl++; }\n}</code></pre><p>Ohne Sperre können beide Threads erst 0 lesen und danach je 1 schreiben. Mit demselben Monitor schließen sich die Zugriffe aus, und nach zwei Ausführungen steht 2.</p>",
  "rule": "Wechselseitiger Ausschluss schützt das gesamte Lesen–Ändern–Schreiben unter derselben Sperre.",
  "terms": [
    [
      "Kritischer Abschnitt",
      "Codestück mit gemeinsamer Ressource, dessen konkurrierende Ausführung die Korrektheit gefährdet."
    ],
    [
      "Monitor",
      "Kapselt gemeinsamen Zustand und koordiniert den Zugriff."
    ]
  ],
  "quiz": [
    "Welches Ergebnis deutet im Beispiel auf einen verlorenen Zugriff hin?",
    "1 nach zwei Erhöhungen",
    "2 nach zwei Erhöhungen",
    "0 vor beiden Aufrufen",
    "Beide Threads können denselben alten Wert gelesen haben."
  ],
  "diagram": "timeline",
  "experiments": [
    [
      "Erzeuge den beobachtbaren verlorenen Zugriff.",
      [
        "A beendet, dann B",
        "Beide mit Sperre",
        "A und B lesen zuerst 0"
      ],
      [
        "Das Ende ist 2",
        "Das Ende ist 2",
        "Beide schreiben 1"
      ]
    ],
    [
      "Stelle den Endwert 2 sicher.",
      [
        "Nur Schreiben sperren",
        "Verschiedene Sperren nutzen",
        "Gemeinsame Sperre um die ganze Operation"
      ],
      [
        "Beide können vorher 0 lesen",
        "Beide dürfen gleichzeitig eintreten",
        "Der zweite Thread liest 1"
      ]
    ],
    [
      "Zeige, welcher Thread auf Eintritt wartet.",
      [
        "Eine einzige Lebenslinie",
        "Wartezeit hinter Freigabe",
        "Zwei Lebenslinien mit Warteblock vor Eintritt"
      ],
      [
        "Threads sind nicht unterscheidbar",
        "Die Reihenfolge widerspricht der Sperre",
        "Beide Abläufe bleiben nachvollziehbar"
      ]
    ]
  ],
  "guided": [
    [
      "Welche Aktionen umfasst zahl++ im vereinfachten Modell?",
      "Lesen, erhöhen, schreiben",
      "Nur lesen",
      "Nur schreiben",
      "Die Operation lässt sich in einzelne Schritte zerlegen.",
      "Verfolge, wo der neue Wert herkommt."
    ],
    [
      "Benötigt Nebenläufigkeit zwei CPU-Kerne?",
      "Nein, auch zeitlich verschachtelte Ausführung genügt.",
      "Ja, sonst kann es keinen Wechsel geben.",
      "Ja, aber nur bei zwei Prozessen.",
      "Ein Scheduler kann zwischen Threads wechseln.",
      "Unterscheide parallel und nebenläufig."
    ]
  ],
  "transfer": [
    [
      "Ein Entwickler sperrt unabhängig in jedem Thread ein eigenes Objekt. Was folgt?",
      "Keine gemeinsame Ausschlusswirkung",
      "Garantierter Ausschluss",
      "Der gemeinsame Zustand verschwindet.",
      "Gegenseitiger Ausschluss braucht dieselbe Sperre.",
      "Prüfe, ob beide denselben Monitor nutzen."
    ],
    [
      "Ein Lagerstand darf beim Abbuchen nicht negativ werden. Was muss derselbe Monitor umfassen?",
      "Prüfung und Abbuchung gemeinsam",
      "Nur Ausgabe des Ergebnisses",
      "Nur Leseschritt vor der Prüfung",
      "Zwischen Prüfung und Änderung darf kein anderer Thread den Bestand verändern.",
      "Grenze die zusammengehörige Operation ab."
    ]
  ]
});

export const deadlock = topic({
  "id": "deadlock",
  "title": "Betriebsmittel, Coffman und Deadlock",
  "subtitle": "Kreisförmiges Warten im Zuteilungsgraph erkennen",
  "paragraphs": [
    "Ein Betriebsmittelzuteilungsgraph unterscheidet Prozess- und Ressourcenknoten. <code>Prozess → Ressource</code> bedeutet Anforderung; <code>Ressource → Prozess</code> bedeutet Zuteilung. Bei genau einer Instanz jeder Ressource signalisiert ein geschlossener Wartezyklus einen Deadlock. Bei mehreren Instanzen reicht ein Zyklus allein nicht als Nachweis.",
    "Coffmans vier notwendige Bedingungen sind exklusiver Zugriff, Halten und Warten, keine erzwungene Entziehung und zyklisches Warten. Legen alle Prozesse dieselbe Reihenfolge für Sperren fest, entsteht kein Wartezyklus. Beim Philosophenproblem gilt das etwa für feste Nummern aller Gabeln."
  ],
  "example": "<p>Druckauftrag A hält den Drucker und wartet auf den Scanner. B hält den Scanner und wartet auf den Drucker. Drucker → A → Scanner → B → Drucker bildet einen Zyklus. Im Modell mit genau einem Gerät je Typ kann niemand fortfahren.</p>",
  "rule": "Unterbrich mindestens eine Coffman-Bedingung. Eine feste globale Sperrreihenfolge verhindert zyklisches Warten.",
  "terms": [
    [
      "Halten und Warten",
      "Ein Prozess hält eine Ressource und fordert zugleich eine weitere."
    ],
    [
      "Keine erzwungene Entziehung",
      "Ein gehaltenes Betriebsmittel wird erst vom Besitzer freigegeben."
    ]
  ],
  "quiz": [
    "Welche Richtung zeigt eine noch offene Anforderung?",
    "Prozess → Ressource",
    "Ressource → Prozess",
    "Ressource → Ressource",
    "Der Prozess fordert die Ressource an."
  ],
  "diagram": "graph",
  "experiments": [
    [
      "Schließe den Wartezyklus im Beispiel.",
      [
        "B gibt Scanner frei",
        "A gibt Drucker frei",
        "A wartet auf Scanner, B auf Drucker"
      ],
      [
        "Die Scannerzuteilung verschwindet",
        "Die Druckerzuteilung verschwindet",
        "Beide halten ein Gerät und warten kreisförmig"
      ]
    ],
    [
      "Verhindere zyklisches Warten.",
      [
        "Immer in Gegenrichtung sperren",
        "Sperren nie freigeben",
        "Beide fordern Drucker vor Scanner"
      ],
      [
        "Der Kreis kann entstehen",
        "Ressourcen bleiben blockiert",
        "Niemand hält den Scanner und wartet auf den Drucker"
      ]
    ],
    [
      "Zeige eine Zuteilung des Scanners an B.",
      [
        "B → Scanner",
        "A → B",
        "Scanner → B"
      ],
      [
        "Der Pfeil zeigt eine Anforderung",
        "Die Ressource fehlt",
        "Die Ressource zeigt zum Besitzer"
      ]
    ]
  ],
  "guided": [
    [
      "Welche Coffman-Bedingung verletzt eine feste Sperrreihenfolge?",
      "Zyklisches Warten",
      "Exklusiver Zugriff",
      "Keine erzwungene Entziehung",
      "Eine Folge streng geordneter Anforderungen kann nicht zum Start zurückführen.",
      "Prüfe die Richtung der Reihenfolge."
    ],
    [
      "Was bedeutet ein Zyklus bei mehreren Instanzen je Ressourcentyp?",
      "Ein Deadlock ist möglich, aber nicht bewiesen.",
      "Jeder Zyklus beweist einen Deadlock.",
      "Der Graph enthält keine Anforderungen.",
      "Eine freie oder später frei werdende Instanz kann den Kreis auflösen.",
      "Achte auf die Modellannahme."
    ]
  ],
  "transfer": [
    [
      "Zwei Roboter brauchen Kamera und Kran. Welche Regel genügt gegen den betrachteten Sperrzyklus?",
      "Alle nehmen zuerst Kamera, dann Kran.",
      "Jeder nimmt erst die näher gelegene Ressource.",
      "Vor allem der schnellere Roboter darf beliebig sperren.",
      "Eine einheitliche Reihenfolge bricht zyklisches Warten.",
      "Die Regel muss für beide gelten."
    ],
    [
      "Warum ist Verhungern bei unfairer Sperrvergabe etwas anderes als ein Deadlock?",
      "Andere Prozesse können fortfahren, während einer ständig verliert.",
      "Alle Prozesse warten in einem festen Kreis.",
      "Es gibt nie eine freie Ressource.",
      "Ein dauerhaft übergangener Prozess kann warten, obwohl das System weiterarbeitet.",
      "Frage, wer weiterhin Fortschritt macht."
    ]
  ]
});

export const puffer = topic({
  "id": "puffer",
  "title": "Puffer und Semaphore",
  "subtitle": "Produktion und Verbrauch mit begrenzten Plätzen koordinieren",
  "paragraphs": [
    "Ein begrenzter Puffer braucht zwei Bedingungen: bei leerem Puffer wartet der Verbraucher, bei vollem Puffer der Erzeuger. Ein Monitor kann beide Bedingungen mit einer Warteschleife prüfen. Warten gibt die Monitorsperre vorübergehend frei; nach der Benachrichtigung prüft der Thread die Bedingung erneut.",
    "Auf erhöhtem Niveau kannst du dasselbe mit Zählsemaphoren für freie und belegte Plätze und einer separaten Sperre für den Pufferzustand modellieren. Erzeuger: freien Platz reservieren, unter Sperre einfügen, belegten Platz signalisieren. Verbraucher spiegelbildlich. Beim Leser-Schreiber-Problem können mehrere Leser gleichzeitig lesen; Schreiben braucht exklusiven Zugriff. Die Vergaberegel bestimmt Fairness."
  ],
  "example": "<pre><code>synchronized void legeRein(int x) throws InterruptedException {\n  while (voll()) wait();\n  einfuegen(x);\n  notifyAll();\n}</code></pre><p>Für die Entnahme nutzt dieselbe Instanz <code>while (leer()) wait()</code>, entnimmt und weckt Wartende anschließend ebenfalls.</p>",
  "rule": "Prüfe die Wartebedingung nach dem Aufwachen erneut. Warte nicht auf einen Platz, während du die Pufferänderung exklusiv sperrst.",
  "terms": [
    [
      "Zählsemaphor",
      "Koordiniert die Vergabe einer begrenzten Anzahl von Berechtigungen."
    ],
    [
      "Pufferinvariante",
      "Belegung liegt zwischen null und Kapazität."
    ]
  ],
  "quiz": [
    "Wann wartet der Verbraucher?",
    "Wenn der Puffer leer ist.",
    "Wenn der Puffer ein Element enthält.",
    "Immer bei Pufferkapazität größer 1.",
    "Ohne belegten Platz kann er nichts entfernen."
  ],
  "diagram": "timeline",
  "experiments": [
    [
      "Halte die Belegung bei Kapazität 2 im erlaubten Bereich.",
      [
        "Drittes Element sofort einfügen",
        "Pufferzustand ignorieren",
        "Bis zur Entnahme warten"
      ],
      [
        "Belegung würde 3",
        "Die Kapazität wäre ohne Schutz",
        "Ein freier Platz entsteht nach einer Entnahme"
      ]
    ],
    [
      "Ermögliche das Wecken eines wartenden Erzeugers.",
      [
        "Erzeuger hält Sperre fest",
        "Verbraucher prüft nur Größe",
        "Verbraucher entnimmt und weckt"
      ],
      [
        "Der Verbraucher kann nicht eintreten",
        "Kein neuer Platz entsteht",
        "Der Erzeuger kann die Bedingung neu prüfen"
      ]
    ],
    [
      "Vermeide paralleles Schreiben bei Leser-Schreiber.",
      [
        "Zwei Schreiber zugleich",
        "Leser und Schreiber gleichzeitig",
        "Schreiber exklusiv"
      ],
      [
        "Änderungen können einander stören",
        "Ein Leser kann einen Zwischenstand sehen",
        "Nur der Schreiber nutzt den Zustand"
      ]
    ]
  ],
  "guided": [
    [
      "Welche Bedingung prüft der Erzeuger vor dem Einfügen?",
      "Mindestens ein freier Platz",
      "Mindestens zwei belegte Plätze",
      "Die Warteschlange muss leer sein.",
      "Es genügt ein einziger freier Platz.",
      "Achte auf die Kapazität."
    ],
    [
      "Warum steht wait() im Beispiel in einer while-Schleife?",
      "Ein anderer Thread kann die Bedingung vor erneutem Eintritt ändern.",
      "Damit alle Werte zweimal gespeichert werden.",
      "Damit der Monitor dauerhaft blockiert bleibt.",
      "Aufwachen garantiert noch keinen freien Platz.",
      "Prüfe nach erneutem Erwerb der Sperre."
    ]
  ],
  "transfer": [
    [
      "Kapazität 3, zwei Felder belegt. Was melden die Zählsemaphore vor einer Reservierung?",
      "1 frei und 2 belegt",
      "2 frei und 1 belegt",
      "3 frei und 2 belegt",
      "Frei und belegt ergeben vor der Reservierung die Kapazität.",
      "Subtrahiere die Belegung von 3."
    ],
    [
      "Warum darf ein Verbraucher keinen freien Platz vor dem Entfernen signalisieren?",
      "Ein Erzeuger könnte scheinbar Platz reservieren, bevor dieser existiert.",
      "Es würden immer alle Elemente sortiert.",
      "Die Puffergröße müsste wachsen.",
      "Die Zählinformation muss zur Änderung passen.",
      "Verfolge die Reihenfolge von Änderung und Signal."
    ]
  ]
});
