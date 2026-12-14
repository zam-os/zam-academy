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
  comparison: {
    question:
      "Wie viele Vergleiche braucht die lineare Suche in einer Liste mit sechs Elementen im angegebenen Fall im Mittel?",
    hint: "Nummeriere die Plätze ab eins und berücksichtige die Trefferverteilung.",
    pairs: [
      ["Immer der erste Platz", "1", "Der erste Vergleich genügt."],
      ["Immer der letzte Platz", "6", "Alle Plätze werden geprüft."],
      ["Alle sechs Plätze gleich wahrscheinlich", "3,5", "Die Summe 21 verteilt sich auf sechs Plätze."],
      [
        "Erster oder dritter Platz gleich wahrscheinlich",
        "2",
        "Die Vergleichszahlen 1 und 3 haben den Mittelwert 2.",
      ],
    ],
  },
  guided: [
    [
      "Wie hoch ist der Mittelwert bei fünf gleich wahrscheinlichen Trefferpositionen?",
      "3",
      ["2,5", "Die erste Position kostet bereits einen Vergleich."],
      ["5", "Der letzte Platz beschreibt nur den teuersten Treffer."],
      "Die Positionen 1 bis 5 summieren sich zu 15.",
      "Teile durch fünf.",
    ],
    [
      "Was ändert sich bei doppelter Länge im besten Trefferfall?",
      "Nichts",
      ["Doppelte Kosten", "Im besten Fall brichst du vor allen weiteren Plätzen ab."],
      ["Halbe Kosten", "Schon eine einzige Prüfung ist die Untergrenze."],
      "Der erste Eintrag genügt.",
      "Betrachte den frühesten Treffer.",
    ],
  ],
  transfer: [
    [
      "Bei vier Einträgen liegt der Treffer zu gleichen Teilen an Position 1 oder 4. Wie hoch ist der Erwartungswert?",
      "2,5",
      ["2", "Die beiden Trefferpositionen liegen drei Plätze auseinander."],
      ["4", "Beide Positionen tragen zum Erwartungswert bei."],
      "Die anderen Positionen haben Wahrscheinlichkeit null.",
      "Bilde das Mittel der beiden möglichen Kosten.",
    ],
    [
      "Zwei Messungen derselben Suche dauern verschieden lang. Welche Untersuchung trennt Modell und Geräteeffekt?",
      "Vergleiche mitzählen und Laufzeiten wiederholt messen",
      ["Nur den schnellsten Wert melden", "Ein einzelner Extremwert zeigt die Streuung nicht."],
      [
        "Die Listenlänge bei jedem Test ändern",
        "Eine wechselnde Länge verändert auch den Rechenaufwand.",
      ],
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
  comparison: {
    question: "Wie viele Belegungen erlauben die unabhängigen Schalter?",
    hint: "Multipliziere die Anzahlen der möglichen Zustände.",
    pairs: [
      ["Zwei binäre Schalter", "4", "Jeder der beiden Schalter verdoppelt die Zahl."],
      ["Drei binäre Schalter", "8", "Drei Verdopplungen ergeben acht."],
      ["Zwei Schalter mit je drei Zuständen", "9", "Beide Schalter bieten jeweils drei Möglichkeiten."],
      [
        "Ein binärer Schalter und einer mit drei Zuständen",
        "6",
        "Jeder der zwei ersten Zustände lässt drei zweite zu.",
      ],
    ],
  },
  guided: [
    [
      "Wie viele Halbierungen führen von 32 zu 1?",
      "5",
      ["4", "Nach vier Halbierungen ist noch mehr als ein Element übrig."],
      ["16", "Wiederhole das Halbieren auch nach dem ersten Schritt."],
      "Die Folge ist 16, 8, 4, 2, 1.",
      "Zähle Übergänge.",
    ],
    [
      "Wie viele Belegungen haben vier binäre Schalter?",
      "16",
      ["8", "Hast du auch den vierten Schalter berücksichtigt?"],
      ["24", "Es geht um Belegungen, nicht um Reihenfolgen."],
      "Viermal zwei Möglichkeiten werden kombiniert.",
      "Beginne mit einer leeren Belegung.",
    ],
  ],
  transfer: [
    [
      "Ein Prüfgerät schafft doppelt so viele Tests pro Sekunde. Was passiert bei vollständiger Prüfung mit einer zusätzlichen binären Stelle?",
      "Die Zeit bleibt gleich.",
      ["Sie halbiert sich.", "Auch die Zahl der Möglichkeiten steigt."],
      ["Sie vervierfacht sich.", "Die höhere Prüfrate verkürzt die Zeit pro Belegung."],
      "Doppelte Menge und doppelte Rate gleichen sich aus.",
      "Teile Anzahl durch Rate.",
    ],
    [
      "Eine Suche halbiert eine sortierte Liste bis zu einem Eintrag. Wie ändert sich die Schrittzahl von 64 auf 128?",
      "Ein Schritt mehr",
      ["Doppelt so viele Schritte", "Wie oft musst du halbieren, bis du wieder bei 64 bist?"],
      ["64 Schritte mehr", "Der erste Schritt entfernt schon 64 Kandidaten."],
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
  comparison: {
    question: "Welche Schlussfolgerung erlaubt die Beobachtung zu einem Programm und seiner Eingabe?",
    hint: "Unterscheide ein beobachtetes Ende, einen Beweis und eine bloße Zeitgrenze.",
    pairs: [
      [
        "Ein HALT wurde nach 70 Schritten ausgeführt.",
        "Dieser Lauf hält.",
        "Der Halt wurde direkt beobachtet.",
      ],
      [
        "Der Test endet nach 70 Schritten mitten in der Rechnung.",
        "Das weitere Verhalten ist noch offen.",
        "Das Zeitlimit sagt nichts über Schritt 71 aus.",
      ],
      [
        "Ein Programm springt als einzige Aktion immer wieder zu sich selbst.",
        "Der unveränderte Sprung wiederholt sich endlos.",
        "Es gibt keinen Ausgang aus der Schleife.",
      ],
      [
        "H sagt für D(D) Halt voraus und D startet deshalb eine Endlosschleife.",
        "Die angenommene universelle Vorhersage widerspricht dem Lauf.",
        "D kehrt hier genau die Prognose über sich selbst um.",
      ],
    ],
  },
  guided: [
    [
      "Was tut D bei der Prognose Nein?",
      "Hält sofort",
      [
        "Startet die Schleife",
        "Nein bedeutet, dass H eine Endlosschleife vorhersagt. D kehrt die Prognose um.",
      ],
      ["Fragt H erneut", "D wertet die Antwort genau einmal aus."],
      "D kehrt die Vorhersage um.",
      "Nein bedeutet vorhergesagte Endlosschleife.",
    ],
    [
      "Welche Eingabe erzeugt den Widerspruch für D?",
      "Der Text von D",
      ["Die Zahl null", "Gesucht ist eine Eingabe, die das Gegenprogramm selbst beschreibt."],
      ["Ein leeres Band", "Das leere Band enthält hier keinen Programmtext von D."],
      "Vorhersage und Umkehrung betreffen dann denselben Lauf.",
      "Vergleiche beide Programmnamen.",
    ],
  ],
  transfer: [
    [
      "Ein Test stoppt nach einer Million Schritten. Was weißt du bei Zeitüberschreitung?",
      "Bis dahin kein Halt",
      ["Eine Endlosschleife ist bewiesen", "Eine längere endliche Rechnung ist ebenfalls möglich."],
      ["Die Eingabe ist ungültig", "Ein Zeitlimit prüft keine Eingabeform."],
      "Ein späterer Halt bleibt möglich.",
      "Denke an einen längeren Countdown.",
    ],
    [
      "Eine Sprache erlaubt nur endliche Folgen einfacher Rechenschritte ohne Schleifen oder Aufrufe. Widerspricht ihr Haltetest dem Beweis?",
      "Nein, die Klasse ist eingeschränkt.",
      ["Ja, jeder Haltetest ist unmöglich.", "Einzelne Programmklassen können immer terminieren."],
      [
        "Ja, sobald Texte als Eingabe dienen.",
        "Ein Text als Eingabe genügt nicht für die Konstruktion von D.",
      ],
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
  comparison: {
    question: "Wie lautet die Binärzahl nach einem Inkrement?",
    hint: "Verfolge den Übertrag von rechts nach links.",
    pairs: [
      ["110", "111", "Die Endnull wird sofort zur Eins."],
      ["101", "110", "Die End-Eins wird null und die Null davor wird eins."],
      ["111", "1000", "Der Übertrag braucht eine neue Stelle."],
      ["1011", "1100", "Zwei abschließende Einsen geben den Übertrag weiter."],
    ],
  },
  guided: [
    [
      "Was ist der Nachfolger von 100?",
      "101",
      ["110", "Bei der Endnull gibt es keinen Übertrag nach links."],
      ["1000", "Die Zahl braucht noch keine zusätzliche Stelle."],
      "Die rechte Null nimmt den Übertrag auf.",
      "Beginne rechts.",
    ],
    [
      "Wann muss das Band links eine neue 1 aufnehmen?",
      "Bei lauter Einsen",
      ["Bei jeder geraden Zahl", "Bei einer geraden Zahl endet der Übertrag sofort."],
      ["Bei einer Endnull", "Die Endnull kann die neue Eins direkt aufnehmen."],
      "Es gibt keine Null im Wort, die den Übertrag beendet.",
      "Teste 11.",
    ],
  ],
  transfer: [
    [
      "Eine Maschine bricht beim ersten Leerzeichen links ohne Schreiben ab. Welcher Test zeigt den Fehler?",
      "11",
      ["10", "Die letzte Null nimmt den Übertrag auf."],
      ["101", "Hier stoppt der Übertrag schon an der mittleren Stelle."],
      "Nur bei 11 erreicht der Übertrag den linken Rand.",
      "Suche eine nötige neue Stelle.",
    ],
    [
      "Zwei Modelle simulieren sich gegenseitig. Was folgt daraus?",
      "Gleiche berechenbare Funktionen",
      ["Gleiche Laufzeit", "Die Simulation eines Schrittes kann mehrere Schritte kosten."],
      ["Ein allgemeiner Haltetest", "Auch zwei gleich mächtige Modelle unterliegen denselben Grenzen."],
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
  comparison: {
    question:
      "Wie viele Schlüsselvergleiche macht Bubblesort beim aufsteigenden Sortieren mit frühem Abbruch und verkürztem Durchgang?",
    hint: "Zähle jeden geprüften Nachbarn mit, auch wenn kein Tausch nötig ist.",
    pairs: [
      ["1, 2, 3", "2", "Der erste Durchgang findet bei zwei Paaren keinen Fehlstand."],
      ["1, 2, 3, 4", "3", "Drei Nachbarpaare bestätigen die Ordnung."],
      ["2, 1, 3, 4", "5", "Nach drei Vergleichen mit einem Tausch folgen zwei ohne Tausch."],
      ["4, 3, 2, 1", "6", "Die fallende Reihe erfordert drei, zwei und einen Vergleich."],
    ],
  },
  guided: [
    [
      "Wie viele Vergleiche macht die optimierte Variante auf vier bereits sortierten Werten?",
      "3",
      ["6", "Die Abbruchprüfung erkennt bereits die erste tauschfreie Runde."],
      ["0", "Auch eine sortierte Liste muss zunächst geprüft werden."],
      "Drei Nachbarpaare bestätigen die Ordnung.",
      "Zähle Lücken.",
    ],
    [
      "Wie viele Halbierungsebenen führen bei acht Werten zu Einzellisten?",
      "3",
      ["4", "Zähle die Teilungen, nicht die Startliste."],
      ["8", "Pro Ebene werden mehrere Teilprobleme parallel betrachtet."],
      "Acht wird zu vier, zwei und eins.",
      "Zähle Teilungsschritte.",
    ],
  ],
  transfer: [
    [
      "Ein Verfahren benötigt 4n² + 7n Schritte. Welche der Schranken ist am engsten?",
      "O(n²)",
      ["O(n³)", "Diese obere Schranke passt, ist aber gröber als nötig."],
      ["O(n)", "Der quadratische Term wächst schneller als jedes feste Vielfache von n."],
      "Ab n = 1 genügen 11n², ein linearer Faktor reicht nicht.",
      "Suche den dominierenden Term.",
    ],
    [
      "Weshalb beweist quadratischer Aufwand von Bubblesort keine quadratische Untergrenze für Sortieren?",
      "Mergesort liefert eine bessere obere Schranke.",
      [
        "Alle Algorithmen vergleichen gleich oft.",
        "Vergleiche die Messwerte für unterschiedliche Verfahren.",
      ],
      ["O bezeichnet die exakte Zeit.", "Die O-Notation lässt konstante Faktoren offen."],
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
  comparison: {
    question:
      "Welchen höchsten Wert erreichst du mit A (Gewicht 3, Wert 5), B und C (je Gewicht 2, Wert 3)?",
    hint: "Jeden Gegenstand darfst du höchstens einmal nehmen.",
    pairs: [
      ["Kapazität 2", "3", "Ein leichter Gegenstand passt hinein."],
      ["Kapazität 3", "5", "A ist mehr wert als ein einzelner leichter Gegenstand."],
      ["Kapazität 4", "6", "B und C passen zusammen genau hinein."],
      ["Kapazität 5", "8", "A lässt noch Platz für B oder C."],
    ],
  },
  guided: [
    [
      "Wie viele Teilmengen haben drei Gegenstände?",
      "8",
      ["6", "Zähle auch die leere und die volle Auswahl mit."],
      ["3", "Mehrere Gegenstände dürfen zusammen ausgewählt werden."],
      "Auch die leere Menge zählt.",
      "Jeder Gegenstand hat zwei Möglichkeiten.",
    ],
    [
      "Welche Wahl erreicht bei Kapazität 4 den Wert 6?",
      "B und C",
      ["A und B", "Prüfe das Gesamtgewicht von A und B."],
      ["A allein", "Vergleiche den Wert von A mit der Summe der beiden leichten Stücke."],
      "Zusammen wiegen B und C genau 4.",
      "Prüfe zuerst die Grenze.",
    ],
  ],
  transfer: [
    [
      "Zwei gleich schwere Gegenstände passen nur einzeln. Was genügt bei positiven Werten?",
      "Den wertvolleren nehmen",
      ["Immer beide wählen", "Die Gewichtsschranke lässt nur ein Stück zu."],
      ["Den billigeren nehmen", "Das Ziel ist ein möglichst großer Gesamtwert."],
      "Es gibt nur zwei nichtleere zulässige Möglichkeiten.",
      "Vergleiche alle zulässigen Teilmengen.",
    ],
    [
      "Eine Tour besucht alle Orte und ist bisher kürzer als eine andere. Welcher Vergleich fehlt vor der Entscheidung?",
      "Die jeweilige Rückfahrt",
      ["Die Zahl der bereits besuchten Orte", "Beide Touren haben bereits alle Orte besucht."],
      ["Nur die erste Kante", "Auch die letzte Strecke gehört zu einer Rundreise."],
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
  comparison: {
    question: "Wie viele Kanten hat der zugehörige SAT-Graph?",
    hint: "Prüfe nur Paare aus verschiedenen Klauseln und streiche Widersprüche.",
    pairs: [
      ["(x) ∧ (¬x)", "0", "Das einzige Paar widerspricht sich."],
      ["(x) ∧ (y)", "1", "Die zwei verschiedenen Variablen sind verträglich."],
      ["(x ∨ y) ∧ (¬x ∨ z)", "3", "Von vier Paaren entfällt das Paar x und ¬x."],
      ["(x ∨ y) ∧ (z ∨ w)", "4", "Alle vier Paare über die Klauselgrenze sind möglich."],
    ],
  },
  guided: [
    [
      "Warum fehlen Kanten innerhalb einer Klausel?",
      "Höchstens ein Vertreter je Klausel",
      ["Alle Literale darin sind falsch", "Eine Klausel kann mehrere wahre Literale enthalten."],
      [
        "Sie haben immer dieselbe Variable",
        "Auch unterschiedliche Variablen können in derselben Klausel stehen.",
      ],
      "Zwei Vertreter derselben Klausel würden eine andere verdrängen.",
      "Zähle vertretene Klauseln.",
    ],
    [
      "Welches Paar widerspricht sich?",
      "x und ¬x",
      ["x und y", "Verschiedene Variablen können beide wahr sein."],
      ["¬x und ¬y", "Setze beide Variablen auf falsch und prüfe die negierten Literale."],
      "Eine Variable kann nicht zugleich wahr und falsch sein.",
      "Suche dieselbe Variable.",
    ],
  ],
  transfer: [
    [
      "Wie sieht der Graph zu (x) ∧ (¬x) aus?",
      "Zwei isolierte Knoten",
      ["Zwei verbundene Knoten", "Die beiden Knoten verlangen entgegengesetzte Wahrheitswerte."],
      ["Ein einzelner Knoten", "Jedes Vorkommen erhält einen eigenen Knoten."],
      "Beide Vorkommen werden getrennt angelegt, die Kante fehlt.",
      "Teste die Verträglichkeit.",
    ],
    [
      "Ein schneller Clique-Entscheider steht bereit. Wie hilft die Reduktion bei SAT in Klauselform?",
      "Graph bauen und nach der passenden Clique fragen",
      [
        "SAT für jede Kante erneut lösen",
        "Die Reduktion soll gerade den verfügbaren Clique-Entscheider nutzen.",
      ],
      ["Nur die Variablenzahl prüfen", "Die Variablenzahl verrät nichts über Widersprüche."],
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
  comparison: {
    question: "Wie viele verschiedene Knotenpaare überprüfst du für diesen Cliquenbeleg?",
    hint: "Jedes ungeordnete Paar zählt nur einmal.",
    pairs: [
      ["Zwei Knoten", "1", "Nur die Verbindung zwischen den zwei Knoten zählt."],
      ["Drei Knoten", "3", "Zum ersten Paar kommen zwei Verbindungen hinzu."],
      ["Fünf Knoten", "10", "Vier plus drei plus zwei plus eins ergibt zehn."],
      ["Sechs Knoten", "15", "Der sechste Knoten bringt fünf weitere Paare hinzu."],
    ],
  },
  guided: [
    [
      "Wie viele verschiedene Paare prüfst du in einer Vierergruppe?",
      "6",
      ["4", "Jeder Knoten kann mit mehreren anderen verbunden sein."],
      ["12", "Du hast beide Richtungen derselben Kante gezählt."],
      "Jedes ungeordnete Paar zählt einmal.",
      "Zähle 3 + 2 + 1.",
    ],
    [
      "Was zeigt eine fehlende Kante in der vorgeschlagenen Gruppe?",
      "Dieser Beleg scheitert.",
      ["Der Graph hat keine Clique dieser Größe.", "Ein anderer Kandidat könnte den Test bestehen."],
      [
        "Das Problem ist unentscheidbar.",
        "Ein zurückgewiesener Beleg sagt nichts über die Entscheidbarkeit aus.",
      ],
      "Andere Gruppen bleiben möglich.",
      "Unterscheide Kandidat und Instanz.",
    ],
  ],
  transfer: [
    [
      "Eine Rundreise soll höchstens 50 kosten. Was muss der Prüfer neben der Summe kontrollieren?",
      "Gültige Kanten, vollständigen Besuch genau einmal und Rückkehr",
      [
        "Dass alle anderen Reisen teurer sind",
        "Für die Kostenobergrenze ist kein Optimalitätsbeweis nötig.",
      ],
      ["Nur die Zahl der Kanten", "Auch eine Tour mit passender Kantenzahl kann Orte auslassen."],
      "Für die Ja-Antwort reicht eine zulässige Reise im Budget.",
      "Eine optimale Reise ist nicht verlangt.",
    ],
    [
      "Ein Algorithmus braucht n hoch 80 Schritte. Welche Aussage passt?",
      "Polynomial, eventuell unpraktisch",
      ["Exponentiell in n", "Der Exponent 80 ist fest, die Basis n wächst."],
      ["Kein Algorithmus", "Hoher Zeitbedarf schließt ein endliches Verfahren nicht aus."],
      "Der Exponent bleibt konstant.",
      "Unterscheide feste und variable Exponenten.",
    ],
  ],
  lab: models.np,
});
