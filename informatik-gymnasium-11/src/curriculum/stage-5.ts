import { explorer, trial } from "../lab/explorer";
import { cc } from "./helpers";
import { topic } from "./topic";

export const projects = [
  topic({
    id: "projekt-modell", title: "Campuswege modellieren", subtitle: "Ein Routenprojekt mit überprüfbaren Anforderungen",
    why: "Ein gut gewähltes Graphmodell erlaubt dir, dieselben Wege aus unterschiedlichen Perspektiven zu bewerten.",
    paragraphs: [
      "Entwirf eine Navigation für Eingang E, Aula A und Hof H. Lege in einer Skizze Richtung, Dauer und Zugänglichkeit jeder Kante fest. Entscheide vor der Implementierung, was im Modus stufenfrei als Verbindung gilt.",
      "Die Anforderung lautet: Zeige den schnellsten erreichbaren stufenfreien Weg. Entferne dafür Treppenkanten vor der Suche. Nutze anschließend Dijkstra mit Minuten als Gewichten. Für eine Projektarbeit arbeitest du am eigenen Schulplan, dokumentierst Annahmen und klärst widersprüchliche Angaben im Team.",
    ],
    example: "<p>E–A über die Treppe dauert 2 min. E–H dauert 4 min und H–A 3 min, beide stufenfrei. Die schnellste freie Route ist E–H–A mit 7 min. Eine zusätzliche barrierefreie Kante E–A mit 5 min würde die Wahl ändern.</p>",
    rule: "Wandle zwingende Anforderungen zuerst in zulässige Kanten um. Vergleiche dann die Gewichte.",
    terms: [["Anforderung", "Überprüfbare Eigenschaft der Lösung", "Für unzulässige Kanten gibt es keine Zeitbewertung."]],
    quiz: ["Wann entfernst du Treppenkanten?", "Vor der Suche für den stufenfreien Modus", "Erst nach Auswahl des Endergebnisses", "Nie", "Der kürzeste zulässige Weg kann sich vom kürzesten Gesamtweg unterscheiden."],
    lab: explorer("projekt-modell", "Den Campusplan vorbereiten", "Änderung", [
      trial("Plane einen stufenfreien Weg", ["Alle Kanten", "Nur stufenfreie Kanten"], "Treppe 2 min; über Hof 7 min", "Dijkstra im gewählten Netz", ["Die Treppe wird ausgewählt.", "Der Weg über H dauert 7 min."], 1),
      trial("Plane für eine Einbahnpassage", ["E ↔ H", "E → H"], "Passage nur vom Eingang zum Hof", "Kantenrichtung eintragen", ["Der Rückweg wäre erlaubt.", "Der Graph enthält nur die zugelassene Richtung."], 1),
      trial("Wähle eine passende Kostenangabe", ["Kantenzahl", "Minuten"], "Gesucht ist der schnellste erlaubte Weg.", "Gewicht pro Verbindung", ["Jede Kante würde gleich zählen.", "Alle Teilzeiten können addiert werden."], 1),
    ]),
    variants: {
      guided: [
        cc("Stufenfrei E–H = 3 min und H–A = 5 min. Wie lange dauert der Weg?", "8 min", ["5 min", "15 min"], "Beide Teilzeiten werden addiert.", "Berücksichtige jede Kante der Route."),
        cc("Ein Tor erlaubt den Weg von A zum Ausgang E, aber keine Rückkehr. Welche Kante passt?", "A → E", ["E → A", "A ↔ E"], "Der Pfeil folgt der erlaubten Richtung.", "Beginne beim Ort vor dem Tor."),
      ],
      transfer: [
        cc("Weg 1 dauert 4 min mit Treppe, Weg 2 dauert 9 min ohne Treppe. Was zeigt der stufenfreie Modus?", "Weg 2 mit 9 min", ["Weg 1 mit 4 min", "Keinen Weg"], "Die Treppe schließt Weg 1 aus.", "Prüfe zuerst die Zulässigkeit der Kanten."),
        cc("Eine neue Rampe schafft einen weiteren zulässigen Weg in derselben Zeit. Was muss die App ohne Zusatzregel garantieren?", "Eine zulässige Route mit minimaler Zeit.", ["Immer die Route mit der neuen Rampe.", "Immer die alphabetisch erste Route."], "Das Ziel verlangt eine minimale Zeit und erlaubt bei Gleichstand mehrere Wege.", "Lies nur die festgelegten Anforderungen."),
      ],
    },
    guided: [
      cc("E–H dauert 4 min, H–A 3 min. Wie lange dauert der Gesamtweg?", "7 min", ["4 min", "12 min"], "Du addierst beide Teilzeiten.", "Folge dem Weg vom Start zum Ziel."),
      cc("Eine Passage ist nur von H nach A erlaubt. Welche Kante passt?", "H → A", ["A → H", "A ↔ H"], "Der Pfeil folgt der erlaubten Richtung.", "Notiere zuerst den Start."),
    ],
    transfer: [
      cc("Die kürzeste Gesamtstrecke hat Stufen. Die Alternative ist stufenfrei. Wann muss das Programm umplanen?", "Sobald der stufenfreie Modus aktiv ist", ["Erst bei Ankunft an der Treppe", "Nur wenn beide Wege gleich lang sind"], "Die zulässige Teilmenge entsteht vor der Wegwahl.", "Unterscheide harte Anforderungen und Kosten."),
      cc("Zwei Alternativen sind gleich schnell. Was sollte die Dokumentation festhalten?", "Welche Regel für gleich gute Wege gilt", ["Dass gleiche Zeiten unmöglich sind", "Nur die Anzahl an Programmdateien"], "Gleiche Kosten können verschiedene korrekte Wege ergeben.", "Beschreibe, was Nutzende dann sehen."),
    ],
  }),
  topic({
    id: "projekt-test", title: "Campusnavigation prüfen und erklären", subtitle: "Normalfall, Sperrung und unerreichbares Ziel",
    why: "Wenn du das erwartete Ergebnis vorher aufschreibst, kannst du Fehler von plausiblen Alternativen unterscheiden.",
    paragraphs: [
      "Prüfe die Anforderung mit klaren Testdaten. Für E–H = 4 und H–A = 3 erwarte 7 min, solange beide Übergänge freigegeben sind. Wenn H–A gesperrt ist und keine weitere passende Kante existiert, erwarte eine verständliche Meldung ohne Route.",
      "Teste außerdem Start = Ziel mit Distanz 0 und zwei gleich langen zulässigen Wegen. Halte in der Dokumentation fest, welche Wege gesperrt wurden und welche Ergebnisse korrekt sind. Vergleiche im Team die Ausgabe mit einem vorher berechneten Sollwert.",
    ],
    example: "<p>Du sperrst H–A. Wird trotzdem E–H–A angezeigt, prüfe die Filterung der Kanten. Wird sofort keine Route angezeigt, aktiviere danach die direkte stufenfreie Rampe E–A und erwarte ihre Zeit von 5 min.</p>",
    rule: "Teste auch fehlende Routen, Start gleich Ziel und gleich gute Alternativen.",
    terms: [["Grenzfall", "Eingabe an einem besonderen Rand des Modells", "Ein einzelner Normalfall deckt keine Fehlermeldungen ab."]],
    quiz: ["Was erwartest du bei Start = Ziel?", "Eine Route ohne Kante mit Distanz 0", "Immer eine Fehlermeldung", "Eine zufällige Rundroute", "Du bist schon am Ziel."],
    lab: explorer("projekt-test", "Testplan für Campuswege", "Testkonfiguration", [
      trial("Mach das Ziel unerreichbar", ["Alle Rampen frei", "Einzigen Zugang sperren"], "E–H–A ist die einzige erlaubte Route.", "Fehlerfall testen", ["Die Route bleibt erreichbar.", "Das Modell meldet: kein zulässiger Weg."], 1),
      trial("Teste Start gleich Ziel", ["E → A", "E → E"], "Start E", "Distanz vergleichen", ["Der Weg kostet wie modelliert Zeit.", "Der Weg ist leer, Distanz 0."], 1),
      trial("Melde die Ursache verständlich", ["Systemfehler 0", "Kein stufenfreier Weg zur Aula"], "Aula unerreichbar im gewählten Modus", "Rückmeldung", ["Die Meldung erklärt das Problem nicht.", "Die Meldung benennt Ziel und Bedingung."], 1),
    ]),
    variants: {
      guided: [
        cc("Start A und Ziel A sind identisch. Welche Wegzeit erwartest du?", "0 min", ["1 min", "Immer einen Fehler"], "Es ist keine Kante nötig.", "Betrachte den kürzesten zulässigen Weg."),
        cc("Vor dem Test erwartest du 8 min. Die App meldet 7 min. Was vergleichst du zuerst?", "Gewichte und zulässige Kanten im benutzten Modell.", ["Nur die Bildschirmhelligkeit.", "Nur die Reihenfolge der Dateien."], "Die Zeit folgt aus den Kanten des Testfalls.", "Nutze dieselbe Eingabekarte wie in der Erwartung."),
      ],
      transfer: [
        cc("Der einzige stufenfreie Übergang wird gesperrt. Welche Meldung eignet sich?", "Kein stufenfreier Weg zum gewählten Ziel.", ["Der Weg kostet 0 min.", "Immer nur Fehlercode 0."], "Die Meldung erklärt den konkreten Grund für die fehlende Route.", "Unterscheide Unerreichbarkeit von Start gleich Ziel."),
        cc("Eine Kollegin möchte den Test morgen wiederholen. Was braucht sie?", "Den Graphen, die Sperrungen, Start und Ziel sowie die erwartete Ausgabe.", ["Nur den Namen der App.", "Nur die heute benötigte Laufzeit."], "Mit denselben Eingaben und Sollwerten ist der Vergleich reproduzierbar.", "Schreibe die vollständige Testeingabe und Erwartung auf."),
      ],
    },
    guided: [
      cc("Wenn die einzige zulässige Verbindung gesperrt ist, was erwartest du?", "Keinen zulässigen Weg", ["Die gesperrte Route", "Immer einen Weg mit 0 min"], "Die Suche findet keine Kantenfolge zum Ziel.", "Prüfe die Erreichbarkeit."),
      cc("Wann legst du den Sollwert eines Tests fest?", "Vor dem Lauf", ["Erst nach dem Ablesen der Ausgabe", "Gar nicht"], "Ein vorher festgelegter Wert erlaubt einen unabhängigen Vergleich.", "Trenne Erwartung und Beobachtung."),
    ],
    transfer: [
      cc("Zwei gleich gute Wege haben 7 min, der Test akzeptiert aber nur einen ohne entsprechende Anforderung. Was korrigierst du?", "Der Test muss beide akzeptieren.", ["Das Modell muss einen Weg auf 8 min setzen.", "Die Sperrdaten müssen ignoriert werden."], "Ein Test darf keine nicht verlangte Auswahlregel einführen.", "Lies die ursprüngliche Anforderung."),
      cc("Eine Rampe wurde gestern gesperrt. Was dokumentierst du zur Wiederholbarkeit?", "Eingabekarte, Sperrung und erwartete Route", ["Nur die Uhrzeit des Tests", "Nur den Namen des Browsers"], "Mit diesen Angaben kann jemand unter denselben Bedingungen prüfen.", "Nenne Daten, Änderung und Sollwert."),
    ],
  }),
];
