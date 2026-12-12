import { topic } from "./topic";
import { models } from "../lab/models";

export const laufzeit = topic({
  id: "laufzeit",
  title: "Laufzeit messen und zählen",
  subtitle: "Trefferpositionen bei der linearen Suche vergleichen",
  paragraphs: [
    "Lege zuerst Eingabegröße und gezählte Operation fest. In einer Liste mit n Einträgen vergleicht die lineare Suche beim ersten Treffer einmal, beim letzten n-mal. Bei gleich wahrscheinlichen Trefferpositionen ist der Durchschnitt (n + 1) / 2. Ohne Treffer prüft sie alle n Einträge.",
    "Best Case, Average Case und Worst Case beziehen sich auf dieselbe Größe. Stoppe in der Werkstatt mehrere Messreihen. Vergleiche bei verdoppelter Länge die Zeit für dieselbe Zahl von Suchläufen. Auslastung, Optimierung und Auflösung der Uhr beeinflussen kurze Messungen.",
  ],
  example:
    "<p>Bei acht Plätzen beträgt die Summe der Vergleichszahlen 36, der Mittelwert also 4,5. Bei 16 sind es 8,5. Der schlechteste Fall verdoppelt sich von 8 auf 16.</p>",
  rule: "Ein Zählmodell erklärt die Abhängigkeit von der Eingabe. Zeiten beschreiben konkrete Läufe.",
  terms: [
    ["Worst Case", "Größter Aufwand unter den Eingaben einer Größe."],
    ["Average Case", "Erwarteter Aufwand unter einer angegebenen Verteilung."],
  ],
  quiz: [
    "Wie viele Vergleiche braucht ein Fehlschlag bei 12 Einträgen?",
    "12",
    "6",
    "1",
    "Ohne Treffer endet die Schleife erst hinter dem letzten Eintrag.",
  ],
  guided: [
    [
      "Wie hoch ist der Mittelwert bei fünf gleich wahrscheinlichen Trefferpositionen?",
      "3",
      "2,5",
      "5",
      "Die Positionen 1 bis 5 summieren sich zu 15.",
      "Teile durch fünf.",
    ],
    [
      "Was ändert sich bei doppelter Länge im besten Trefferfall?",
      "Nichts",
      "Doppelte Kosten",
      "Halbe Kosten",
      "Der erste Eintrag genügt.",
      "Betrachte den frühesten Treffer.",
    ],
  ],
  transfer: [
    [
      "Bei vier Einträgen liegt der Treffer zu gleichen Teilen an Position 1 oder 4. Wie hoch ist der Erwartungswert?",
      "2,5",
      "2",
      "4",
      "Die anderen Positionen haben Wahrscheinlichkeit null.",
      "Bilde das Mittel der beiden möglichen Kosten.",
    ],
    [
      "Zwei Messungen derselben Suche dauern verschieden lang. Welche Untersuchung trennt Modell und Geräteeffekt?",
      "Vergleiche mitzählen und Laufzeiten wiederholt messen",
      "Nur den schnellsten Wert melden",
      "Die Listenlänge bei jedem Test ändern",
      "Wiederholungen bei gleicher Eingabe zeigen die Streuung.",
      "Halte die Eingabe fest.",
    ],
  ],
  lab: models.laufzeit,
});

export const suchraum = topic({
  id: "suchraum",
  title: "Wie schnell wächst der Aufwand?",
  subtitle: "Halbieren, Paare bilden und alle Möglichkeiten prüfen",
  paragraphs: [
    "Ein Durchgang durch n Elemente kostet linear viele Schritte. Alle geordneten Paare einschließlich gleicher Elemente ergeben n², also quadratischen Aufwand. Beides ist polynomial. Halbierst du einen Suchbereich in jedem Schritt, genügen logarithmisch viele Schritte bis zur Größe eins.",
    "Bei n unabhängigen binären Entscheidungen gibt es 2<sup>n</sup> Belegungen. Brute Force prüft systematisch alle Möglichkeiten, im ungünstigsten Fall bis zur letzten. Ein großer gleichmäßig genutzter Schlüsselraum kann vollständiges Durchprobieren unpraktisch machen. Diese Rechnung allein belegt keine Sicherheit eines Verfahrens.",
  ],
  example:
    "<p>Acht Elemente ergeben 64 geordnete Paare. Durch Halbieren erreichst du über 4 und 2 nach drei Schritten 1. Acht Schalter erlauben dagegen 256 Belegungen, neun schon 512.</p>",
  rule: "Eine weitere binäre Stelle verdoppelt die Zahl der Belegungen.",
  terms: [
    [
      "Exponentiell",
      "Gleiche Zuwächse der Eingabe multiplizieren den Aufwand mit einem festen Faktor größer eins.",
    ],
    ["Logarithmisch", "Wiederholtes Teilen durch denselben Faktor bis zu einer festen Grenze."],
  ],
  quiz: [
    "Welcher Aufwand ergibt sich aus n vollständigen Durchgängen mit je n Schritten?",
    "Quadratisch",
    "Linear",
    "Logarithmisch",
    "Die beiden Durchlaufzahlen werden multipliziert.",
  ],
  guided: [
    [
      "Wie viele Halbierungen führen von 32 zu 1?",
      "5",
      "4",
      "16",
      "Die Folge ist 16, 8, 4, 2, 1.",
      "Zähle Übergänge.",
    ],
    [
      "Wie viele Belegungen haben vier binäre Schalter?",
      "16",
      "8",
      "24",
      "Viermal zwei Möglichkeiten werden kombiniert.",
      "Beginne mit einer leeren Belegung.",
    ],
  ],
  transfer: [
    [
      "Ein Prüfgerät schafft doppelt so viele Tests pro Sekunde. Was passiert bei vollständiger Prüfung mit einer zusätzlichen binären Stelle?",
      "Die Zeit bleibt gleich.",
      "Sie halbiert sich.",
      "Sie vervierfacht sich.",
      "Doppelte Menge und doppelte Rate gleichen sich aus.",
      "Teile Anzahl durch Rate.",
    ],
    [
      "Eine Suche halbiert eine sortierte Liste bis zu einem Eintrag. Wie ändert sich die Schrittzahl von 64 auf 128?",
      "Ein Schritt mehr",
      "Doppelt so viele Schritte",
      "64 Schritte mehr",
      "Die erste Halbierung bringt 128 auf 64.",
      "Schreibe die erste Halbierung auf.",
    ],
  ],
  lab: models.suchraum,
});

export const halten = topic({
  id: "halten",
  title: "Das Halteproblem",
  subtitle: "Eine vermeintlich perfekte Vorhersage widerlegen",
  paragraphs: [
    "Angenommen, H entscheidet für jeden Programmtext P und jede Eingabe x in endlicher Zeit korrekt, ob P auf x hält. Auch Programmtexte lassen sich als Eingabe codieren. Konstruiere D so, dass es H(P,P) fragt. Lautet die Antwort Ja, läuft D endlos. Bei Nein hält D sofort.",
    "Was passiert bei D mit seinem eigenen Text? H müsste auch diesen Fall entscheiden. Beide Antworten widersprechen dem Verhalten von D. Also kann ein solches H nicht existieren. Das ist eine Grenze der Berechenbarkeit, unabhängig von Rechenzeit und Speicher eines konkreten Geräts.",
  ],
  example:
    "<p>Sagt H für D(D) einen Halt voraus, startet D gerade die Endlosschleife. Sagt H endlos voraus, hält D. Für ein einzelnes Programm wie einen Countdown von 5 bis 0 kannst du den Halt dennoch beweisen.</p>",
  rule: "Das allgemeine Halteproblem ist unentscheidbar. Einzelne Fälle können entscheidbar sein.",
  terms: [
    ["Entscheider", "Algorithmus, der auf jeder zulässigen Eingabe mit korrektem Ja oder Nein endet."],
    ["Selbstanwendung", "Programm erhält den eigenen Text als Eingabe."],
  ],
  quiz: [
    "Welche Eigenschaft muss das angenommene H besitzen?",
    "Immer korrekt antworten und halten",
    "Nur haltende Programme erkennen",
    "Nur kleine Programme bearbeiten",
    "Nur ein universeller Entscheider erfüllt die Annahme.",
  ],
  guided: [
    [
      "Was tut D bei der Prognose Nein?",
      "Hält sofort",
      "Startet die Schleife",
      "Fragt H erneut",
      "D kehrt die Vorhersage um.",
      "Nein bedeutet vorhergesagte Endlosschleife.",
    ],
    [
      "Welche Eingabe erzeugt den Widerspruch für D?",
      "Der Text von D",
      "Die Zahl null",
      "Ein leeres Band",
      "Vorhersage und Umkehrung betreffen dann denselben Lauf.",
      "Vergleiche beide Programmnamen.",
    ],
  ],
  transfer: [
    [
      "Ein Test stoppt nach einer Million Schritten. Was weißt du bei Zeitüberschreitung?",
      "Bis dahin kein Halt",
      "Eine Endlosschleife ist bewiesen",
      "Die Eingabe ist ungültig",
      "Ein späterer Halt bleibt möglich.",
      "Denke an einen längeren Countdown.",
    ],
    [
      "Eine Sprache erlaubt nur endliche Folgen einfacher Rechenschritte ohne Schleifen oder Aufrufe. Widerspricht ihr Haltetest dem Beweis?",
      "Nein, die Klasse ist eingeschränkt.",
      "Ja, jeder Haltetest ist unmöglich.",
      "Ja, sobald Texte als Eingabe dienen.",
      "Der Beweis benötigt Programme wie D.",
      "Prüfe, ob D dort formulierbar ist.",
    ],
  ],
  lab: models.halten,
});

export const inkrement = topic({
  id: "inkrement",
  title: "Turing-Berechenbarkeit",
  subtitle: "Eine Binärzahl mit Übertrag erhöhen",
  paragraphs: [
    "Eine Funktion ist Turing-berechenbar, wenn eine Turingmaschine für jede Eingabe ihres Definitionsbereichs mit der codierten Ausgabe hält und außerhalb dieses Bereichs keinen Wert liefert. Ein Algorithmus beschreibt ein effektives Verfahren mit endlich vielen präzisen Regeln.",
    "Turingmaschinen und Registermaschinen mit unbegrenzten Ressourcen können einander simulieren. Die Church-Turing-These identifiziert die intuitive effektive Berechenbarkeit mit der formalen Turing-Berechenbarkeit. Die Übereinstimmung formaler Modelle stützt diese These.",
  ],
  example:
    "<p>Suche das erste Leerzeichen rechts vom Wort. Gehe nach links. Schreibe für jede 1 eine 0 und wandere weiter nach links. Ersetze die erste 0 oder das linke Leerzeichen durch 1 und halte. Aus 101 wird über 100 die 110. Bei 111 entsteht 1000.</p>",
  rule: "Ein Übertrag läuft durch die Folge abschließender Einsen bis zur ersten Null oder einer neuen Stelle.",
  terms: [
    ["Übertrag", "Weitergabe einer Einheit an die nächste höherwertige Stelle."],
    [
      "Church-Turing-These",
      "Jedes effektiv ausführbare Rechenverfahren lässt sich auf einer Turingmaschine realisieren.",
    ],
  ],
  quiz: [
    "Was schreibt der Übertragszustand über eine 1?",
    "0",
    "1",
    "Leerzeichen",
    "Der Übertrag wandert danach nach links.",
  ],
  guided: [
    [
      "Was ist der Nachfolger von 100?",
      "101",
      "110",
      "1000",
      "Die rechte Null nimmt den Übertrag auf.",
      "Beginne rechts.",
    ],
    [
      "Wann muss das Band links eine neue 1 aufnehmen?",
      "Bei lauter Einsen",
      "Bei jeder geraden Zahl",
      "Bei einer Endnull",
      "Es gibt keine Null im Wort, die den Übertrag beendet.",
      "Teste 11.",
    ],
  ],
  transfer: [
    [
      "Eine Maschine bricht beim ersten Leerzeichen links ohne Schreiben ab. Welcher Test zeigt den Fehler?",
      "11",
      "10",
      "101",
      "Nur bei 11 erreicht der Übertrag den linken Rand.",
      "Suche eine nötige neue Stelle.",
    ],
    [
      "Zwei Modelle simulieren sich gegenseitig. Was folgt daraus?",
      "Gleiche berechenbare Funktionen",
      "Gleiche Laufzeit",
      "Ein allgemeiner Haltetest",
      "Die Simulation kann viele zusätzliche Schritte kosten.",
      "Unterscheide Möglichkeit und Aufwand.",
    ],
  ],
  lab: models.inkrement,
});

export const sortieren = topic({
  id: "sortieren",
  title: "Bubblesort und Mergesort",
  subtitle: "Vergleichszahlen mit der O-Notation einordnen",
  paragraphs: [
    "Bubblesort tauscht benachbarte Werte in falscher Reihenfolge. Nach jedem Durchgang steht rechts ein weiteres Maximum fest. Ohne Tausch bricht unsere Variante früh ab. Mergesort teilt in Hälften, sortiert rekursiv und mischt durch Vergleich der jeweils vordersten Elemente.",
    "O(g(n)) beschränkt den Aufwand für alle hinreichend großen n nach oben durch ein konstantes Vielfaches von g(n). Bei Bubblesort sind im schlechtesten Fall n · (n − 1) / 2 Vergleiche nötig. Beim Mischen kostet jede der logarithmisch vielen Ebenen höchstens linearen Aufwand. Mergesort erreicht O(n log n) und nutzt hier Hilfslisten.",
  ],
  example:
    "<p>Für 3, 1, 4, 2 liefern die Hälften 1, 3 und 2, 4. Vergleiche erst 1 mit 2, dann 3 mit 2 und 3 mit 4. Hänge 4 an. Zusammen mit zwei Vergleichen innerhalb der Hälften sind es fünf. Implementiere beide Verfahren mit einem Vergleichszähler und prüfe auch gleiche Werte.</p>",
  rule: "Eine Obergrenze für einen Algorithmus liefert eine Obergrenze für das Problem. Andere Verfahren können schneller sein.",
  terms: [
    ["Divide and Conquer", "Zerlegen, Teilprobleme lösen, Ergebnisse kombinieren."],
    ["Landau-Symbol O", "Asymptotische obere Schranke bis auf einen konstanten Faktor."],
  ],
  quiz: [
    "Was steht nach einem vollständigen Bubblesort-Durchgang von links nach rechts fest?",
    "Ein Maximum ganz rechts",
    "Das Minimum links",
    "Die ganze Folge",
    "Ein größter Wert wandert bis ans Ende.",
  ],
  guided: [
    [
      "Wie viele Vergleiche macht die optimierte Variante auf vier bereits sortierten Werten?",
      "3",
      "6",
      "0",
      "Drei Nachbarpaare bestätigen die Ordnung.",
      "Zähle Lücken.",
    ],
    [
      "Wie viele Halbierungsebenen führen bei acht Werten zu Einzellisten?",
      "3",
      "4",
      "8",
      "Acht wird zu vier, zwei und eins.",
      "Zähle Teilungsschritte.",
    ],
  ],
  transfer: [
    [
      "Ein Verfahren benötigt 4n² + 7n Schritte. Welche der Schranken ist am engsten?",
      "O(n²)",
      "O(n³)",
      "O(n)",
      "Ab n = 1 genügen 11n², ein linearer Faktor reicht nicht.",
      "Suche den dominierenden Term.",
    ],
    [
      "Weshalb beweist quadratischer Aufwand von Bubblesort keine quadratische Untergrenze für Sortieren?",
      "Mergesort liefert eine bessere obere Schranke.",
      "Alle Algorithmen vergleichen gleich oft.",
      "O bezeichnet die exakte Zeit.",
      "Ein einzelnes langsames Verfahren beschränkt andere nicht.",
      "Vergleiche mit dem zweiten Verfahren.",
    ],
  ],
  lab: models.sortieren,
});

export const rucksack = topic({
  id: "rucksack",
  title: "Gierig oder vollständig suchen?",
  subtitle: "Ein Gegenbeispiel für die lokale Wahl finden",
  paragraphs: [
    "Beim 0/1-Rucksack darf jeder Gegenstand einmal und nur ganz mit. Maximiere den Wert unter der Gewichtsgrenze. Eine gierige Strategie wählt den größten Wert pro Gewicht zuerst und überspringt alles, was nicht mehr passt.",
    "Die vollständige Suche prüft alle Teilmengen und merkt sich die beste zulässige. Bei n Gegenständen gibt es 2<sup>n</sup> Teilmengen. Beim Handlungsreisendenproblem suchst du eine kürzeste Rundreise durch alle Orte. Als schnelle Näherung kannst du immer den nächsten unbesuchten Ort anfahren und am Ende zurückkehren. Die letzte Strecke kann teuer werden.",
  ],
  example:
    "<p>A wiegt 3 und bringt 5, B und C wiegen je 2 und bringen je 3. Bei Kapazität 4 gewinnt A den Dichtevergleich. Ein Platz bleibt frei. B und C zusammen bringen dagegen 6. Implementiere die vollständige Suche mit einer Bitfolge je Teilmenge und teste die Kapazitäten 3 bis 5.</p>",
  rule: "Eine lokal beste Wahl benötigt für globale Optimalität einen eigenen Beweis.",
  terms: [
    ["Greedy", "Wählt in jedem Schritt die momentan bevorzugte zulässige Fortsetzung."],
    ["Heuristik", "Praktische Strategie, deren Ergebnis vom Optimum abweichen kann."],
  ],
  quiz: ["Welche Dichte hat B?", "1,5", "3", "0,67", "Teile den Wert 3 durch das Gewicht 2."],
  guided: [
    [
      "Wie viele Teilmengen haben drei Gegenstände?",
      "8",
      "6",
      "3",
      "Auch die leere Menge zählt.",
      "Jeder Gegenstand hat zwei Möglichkeiten.",
    ],
    [
      "Welche Wahl erreicht bei Kapazität 4 den Wert 6?",
      "B und C",
      "A und B",
      "A allein",
      "Zusammen wiegen B und C genau 4.",
      "Prüfe zuerst die Grenze.",
    ],
  ],
  transfer: [
    [
      "Zwei gleich schwere Gegenstände passen nur einzeln. Was genügt bei positiven Werten?",
      "Den wertvolleren nehmen",
      "Immer beide wählen",
      "Den billigeren nehmen",
      "Es gibt nur zwei nichtleere zulässige Möglichkeiten.",
      "Vergleiche alle zulässigen Teilmengen.",
    ],
    [
      "Eine Tour besucht alle Orte und ist bisher kürzer als eine andere. Welcher Vergleich fehlt vor der Entscheidung?",
      "Die jeweilige Rückfahrt",
      "Die Zahl der bereits besuchten Orte",
      "Nur die erste Kante",
      "Gesucht ist eine geschlossene Reise.",
      "Zeichne den Weg zurück.",
    ],
  ],
  lab: models.rucksack,
});

export const clique = topic({
  id: "clique",
  title: "Von SAT zur Clique",
  subtitle: "Eine logische Frage in ein Graphproblem übersetzen",
  paragraphs: [
    "SAT fragt nach einer erfüllenden Belegung. Betrachte eine UND-Verknüpfung von Klauseln, die jeweils Literale mit ODER verbinden. Ein Literal ist eine Variable oder ihre Negation. Erzeuge für jedes Vorkommen einen Knoten. Verbinde Knoten verschiedener Klauseln, sofern sie einander nicht widersprechen.",
    "Eine Clique besteht aus paarweise verbundenen Knoten. Bei m Klauseln wählt eine m-Clique genau ein verträgliches Literal je Klausel. Setze diese Literale wahr und ergänze unbenutzte Variablen beliebig. Umgekehrt liefert jede erfüllende Belegung je ein wahres Literal und damit eine Clique. Der Graph entsteht mit höchstens quadratisch vielen Paarprüfungen in der Zahl der Vorkommen.",
  ],
  example:
    "<p>In (x ∨ y) ∧ (¬x ∨ z) fehlt die Kante zwischen x und ¬x. Wähle y und ¬x. Mit y wahr und x falsch sind beide Klauseln erfüllt, unabhängig von z. Die Werkstatt zeigt jeweils das ausgewählte Paar.</p>",
  rule: "Eine korrekte Reduktion erhält Ja und Nein in beiden Richtungen.",
  terms: [
    ["Literal", "Aussagevariable oder ihre Negation."],
    ["Clique", "Knotenmenge, in der jedes Paar durch eine Kante verbunden ist."],
  ],
  quiz: [
    "Wie groß soll die Clique für vier Klauseln sein?",
    "4",
    "2",
    "Zahl der Variablen",
    "Jede Klausel muss vertreten sein.",
  ],
  guided: [
    [
      "Warum fehlen Kanten innerhalb einer Klausel?",
      "Höchstens ein Vertreter je Klausel",
      "Alle Literale darin sind falsch",
      "Sie haben immer dieselbe Variable",
      "Zwei Vertreter derselben Klausel würden eine andere verdrängen.",
      "Zähle vertretene Klauseln.",
    ],
    [
      "Welches Paar widerspricht sich?",
      "x und ¬x",
      "x und y",
      "¬x und ¬y",
      "Eine Variable kann nicht zugleich wahr und falsch sein.",
      "Suche dieselbe Variable.",
    ],
  ],
  transfer: [
    [
      "Wie sieht der Graph zu (x) ∧ (¬x) aus?",
      "Zwei isolierte Knoten",
      "Zwei verbundene Knoten",
      "Ein einzelner Knoten",
      "Beide Vorkommen werden getrennt angelegt, die Kante fehlt.",
      "Teste die Verträglichkeit.",
    ],
    [
      "Ein schneller Clique-Entscheider steht bereit. Wie hilft die Reduktion bei SAT in Klauselform?",
      "Graph bauen und nach der passenden Clique fragen",
      "SAT für jede Kante erneut lösen",
      "Nur die Variablenzahl prüfen",
      "Die Konstruktion überträgt die Antwort zurück.",
      "Beachte die Richtung der Reduktion.",
    ],
  ],
  lab: models.clique,
});

export const np = topic({
  id: "np",
  title: "P und NP",
  subtitle: "Finden und Prüfen einer Lösung unterscheiden",
  paragraphs: [
    "P umfasst Entscheidungsprobleme, die deterministisch in polynomialer Zeit in der Eingabelänge lösbar sind. Für NP muss es für jede Ja-Instanz einen polynomial langen Beleg geben, den ein deterministischer Prüfer in polynomialer Zeit akzeptiert. Für Nein-Instanzen darf kein Beleg bestehen.",
    "P ist in NP enthalten, weil der Prüfer einfach selbst entscheiden kann. Ob beide Klassen gleich sind, ist offen. Ein effizienter allgemeiner Suchweg für schnell prüfbare Lösungen würde die Annahmen vieler Verschlüsselungsverfahren gefährden. Selbst ein polynomielles Verfahren kann bei großem Exponenten praktisch zu teuer sein.",
  ],
  example:
    "<p>Für eine Clique der Größe drei genügt eine Liste dreier verschiedener Knoten. Bei A, B, D prüfst du AB, AD und BD. Fehlt BD, scheitert dieser Beleg. Eine andere Dreiergruppe kann trotzdem passen.</p>",
  rule: "Schnelles Prüfen eines Ja-Belegs garantiert bisher kein allgemein schnelles Finden.",
  terms: [
    ["Zertifikat", "Beleg, den ein Prüfer für eine Ja-Instanz akzeptieren kann."],
    ["Eingabelänge", "Anzahl der Zeichen oder Bits der gewählten Codierung."],
  ],
  quiz: [
    "Welcher Zusammenhang ist bewiesen?",
    "P ist in NP enthalten.",
    "P und NP sind disjunkt.",
    "P ist echt kleiner als NP.",
    "Ein schneller Entscheider braucht keine zusätzliche Hilfe.",
  ],
  guided: [
    [
      "Wie viele verschiedene Paare prüfst du in einer Vierergruppe?",
      "6",
      "4",
      "12",
      "Jedes ungeordnete Paar zählt einmal.",
      "Zähle 3 + 2 + 1.",
    ],
    [
      "Was zeigt eine fehlende Kante in der vorgeschlagenen Gruppe?",
      "Dieser Beleg scheitert.",
      "Der Graph hat keine Clique dieser Größe.",
      "Das Problem ist unentscheidbar.",
      "Andere Gruppen bleiben möglich.",
      "Unterscheide Kandidat und Instanz.",
    ],
  ],
  transfer: [
    [
      "Eine Rundreise soll höchstens 50 kosten. Was muss der Prüfer neben der Summe kontrollieren?",
      "Gültige Kanten, vollständigen Besuch genau einmal und Rückkehr",
      "Dass alle anderen Reisen teurer sind",
      "Nur die Zahl der Kanten",
      "Für die Ja-Antwort reicht eine zulässige Reise im Budget.",
      "Eine optimale Reise ist nicht verlangt.",
    ],
    [
      "Ein Algorithmus braucht n hoch 80 Schritte. Welche Aussage passt?",
      "Polynomial, eventuell unpraktisch",
      "Exponentiell in n",
      "Kein Algorithmus",
      "Der Exponent bleibt konstant.",
      "Unterscheide feste und variable Exponenten.",
    ],
  ],
  lab: models.np,
});
