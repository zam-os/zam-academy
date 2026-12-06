import { decisionMatrix, measurementSeries } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const ARBEITEN = reactionStage(
  "arbeiten",
  1,
  "Wie Chemiker denken und arbeiten",
  "Gefahrstoffe, Erkenntnisweg, Darstellungsformen, Quellen und Entscheidungen",
  "#0f766e",
  "⚗",
  "C11 LB 1 (NTG): Wie Chemiker denken und arbeiten",
  1,
  "Methodenprofi",
);

reactionLesson(ARBEITEN, {
  id: "gefahrstoffe-entsorgung",
  title: "Gefahrstoffe recherchieren, sicher arbeiten, richtig entsorgen",
  why: "Bevor du Lebensmittel analysierst oder ASS herstellst, klärst du, welche Gefahren von den Chemikalien ausgehen und wohin die Reste gehören.",
  explanation: [
    "Gefahrstoffe sind nach dem GHS gekennzeichnet: Ein Piktogramm zeigt die Art der Gefahr, das Signalwort („Gefahr“ oder „Achtung“) ihre Schwere. H-Sätze beschreiben die Gefahren, P-Sätze die Sicherheitshinweise. Die Einstufung hängt von der Konzentration ab: Verdünnte Lösungen sind oft schwächer oder gar nicht eingestuft.",
    "Vor einem Versuch recherchierst du in einer Gefahrstoffdatenbank oder im Sicherheitsdatenblatt. Daraus leitest du Schutzmaßnahmen ab: Schutzbrille, Handschuhe, Arbeiten im Abzug, keine offenen Flammen. Die Lehrkraft prüft in ihrer Gefährdungsbeurteilung, ob und wie der Versuch in der Schule erlaubt ist, und unterweist dich.",
    "Reste gehören getrennt in Sammelbehälter: organische Lösemittel, schwermetallhaltige Lösungen (zum Beispiel Kupfer aus der Fehling-Probe) und Säuren oder Laugen nach Anweisung. Gewässergefährdende Stoffe (GHS09) dürfen nie in den Ausguss. So schützt du dich, andere und die Umwelt; dieselben Regeln gelten in Laboren der Arbeitswelt.",
  ],
  example: "Für eine Dünnschichtchromatographie brauchst du ein Fließmittel mit Ethanol. Das Piktogramm GHS02 zeigt: entzündbar. Also bleibt der Brenner aus, die Kammer bleibt geschlossen, und die Reste kommen in den Sammelbehälter für organische Lösemittel.",
  rule: "Erst recherchieren (Piktogramm, Signalwort, H- und P-Sätze), dann Schutzmaßnahmen festlegen, am Ende getrennt entsorgen.",
  terms: [
    ["GHS-Piktogramm", "GHS02 Flamme · GHS05 Ätzwirkung · GHS07 Ausrufezeichen · GHS09 Umwelt", "Art der Gefahr auf einen Blick"],
    ["H- und P-Sätze", "Hazard Statements · Precautionary Statements", "Gefahrenhinweise und Sicherheitshinweise"],
    ["Entsorgung", "Lösemittel · Schwermetalle · Säuren und Laugen getrennt", "nie Gewässergefährdendes in den Ausguss"],
  ],
  scenes: [
    ["Entzündbar", "Ethanol (GHS02)", "Schutzmaßnahme", "Keine Flamme", q("Welche Maßnahme folgt aus GHS02?", "Zündquellen fernhalten und das Gefäß geschlossen halten.", "Nur Handschuhe tragen.", "Die Reste in den Ausguss gießen.", "GHS02 warnt vor entzündbaren Flüssigkeiten und Dämpfen.", "Wovor warnt die Flamme?")],
    ["Ätzend", "Fehling II (GHS05)", "Schutzmaßnahme", "Brille, Handschuhe", q("Warum ist die Schutzbrille bei Fehling-Lösung II unverzichtbar?", "Die stark alkalische Lösung kann die Augen schwer schädigen.", "Weil sie entzündbar ist.", "Weil sie radioaktiv ist.", "GHS05 kennzeichnet Stoffe, die Haut und Augen verätzen.", "Lauge und Augen vertragen sich nicht.")],
    ["Umweltgefährlich", "Kupferreste (GHS09)", "Entsorgung", "Sammelbehälter", q("Wohin gehören die kupferhaltigen Reste der Fehling-Probe?", "In den Sammelbehälter für Schwermetalle.", "Verdünnt in den Ausguss.", "In den Restmüll.", "Kupfer-Ionen schädigen Wasserorganismen.", "Was zeigt GHS09?")],
  ],
  check: q("Ein Etikett zeigt GHS05 und das Signalwort „Gefahr“. Was liest du daraus ab?", "Der Stoff kann schwere Verätzungen verursachen; du brauchst Brille und Handschuhe.", "Der Stoff ist ungefährlich, weil kein Totenkopf abgebildet ist.", "Der Stoff ist nur in großen Mengen gefährlich, deshalb reicht Vorsicht beim Wiegen.", "GHS05 steht für Ätzwirkung, „Gefahr“ für die schwerere Gefahrenkategorie.", "Lies Piktogramm und Signalwort zusammen."),
  transfer: [
    q("Du willst eine im Internet gefundene Versuchsanleitung zur ASS-Synthese nutzen. Was tust du zuerst?", "Für jeden Stoff die Gefahrstoffdaten recherchieren und die Lehrkraft die Gefährdungsbeurteilung prüfen lassen.", "Den Versuch sofort nachkochen, weil er im Internet steht.", "Nur die Mengen halbieren, dann ist er sicher.", "Erst die Gefährdungsbeurteilung zeigt, ob und wie der Versuch in der Schule erlaubt ist.", "Wer entscheidet über Schulversuche?"),
    q("Warum steht auf einer verdünnten Natronlauge manchmal ein anderes Piktogramm als auf der konzentrierten?", "Die Einstufung hängt von der Konzentration ab.", "Verdünnte Lösungen werden nie gekennzeichnet.", "Der Hersteller darf das Piktogramm frei wählen.", "Mit sinkender Konzentration sinkt die Gefahr, die Kennzeichnung passt sich an.", "Vergleiche die Gefahr bei viel und wenig gelöstem Stoff."),
  ],
  lab: makeLab("gefahrstoffe-c11"),
});

reactionLesson(ARBEITEN, {
  id: "erkenntnisweg-messfehler",
  title: "Hypothesen prüfen, Messfehler erkennen, Daten auswerten",
  why: "Ob ein Saft wirklich weniger Vitamin C enthält, nachdem er offen stand, zeigt erst eine geplante, ausgewertete und kritisch geprüfte Messreihe.",
  explanation: [
    "Der naturwissenschaftliche Erkenntnisweg führt von einer Fragestellung über eine theoriebasierte Hypothese zur Planung, Durchführung und Auswertung einer Untersuchung. Du veränderst nur eine Variable und hältst alle anderen konstant. Am Ende stützen die Daten die Hypothese oder widerlegen (falsifizieren) sie.",
    "Messfehler haben verschiedene Ursachen: Ungenauigkeit der Messgeräte, Ablesefehler (zum Beispiel schräges Ablesen an der Bürette) oder der Versuchsaufbau. Zufällige Fehler streuen in beide Richtungen; Wiederholen und Mitteln verringert ihren Einfluss. Systematische Fehler verschieben alle Werte in dieselbe Richtung; Mitteln hilft dagegen nicht.",
    "Daten sind valide, wenn sie wirklich das messen, was die Frage verlangt. Bei digitaler Messwerterfassung und bei Daten aus dem Internet prüfst du Messbereich, Kalibrierung, Herkunft und Plausibilität. In einer Tabellenkalkulation berechnest du Mittelwerte und stellst Messreihen grafisch dar, um Trends zu erkennen.",
  ],
  example: "Hypothese: Offen gelagerter Orangensaft enthält weniger Vitamin C, weil Ascorbinsäure mit Luftsauerstoff reagiert. Plan: frischen und drei Tage offenen Saft gleich titrieren, je fünf Wiederholungen. Ergebnis: 10,2 mL gegenüber 7,4 mL Iod-Lösung. Die Daten stützen die Hypothese.",
  rule: "Zufällige Fehler streuen und werden durch Wiederholen kleiner; systematische Fehler verschieben alle Werte gleich und müssen an der Ursache beseitigt werden.",
  terms: [
    ["Hypothese", "Wenn …, dann …, weil …", "prüfbare, theoriebasierte Vermutung"],
    ["Zufälliger Fehler", "Streuung in beide Richtungen", "Mittelwert aus Wiederholungen"],
    ["Systematischer Fehler", "Verschiebung in eine Richtung", "Ursache finden: Ablesen, Kalibrierung, Aufbau"],
  ],
  scenes: [
    ["Hypothese", "Frage zum Saft", "begründete Vermutung", "Wenn …, dann …", q("Welche Aussage ist eine prüfbare Hypothese?", "Wenn Saft offen steht, sinkt sein Vitamin-C-Gehalt, weil Ascorbinsäure oxidiert wird.", "Orangensaft schmeckt gut.", "Vitamin C ist wichtig.", "Eine Hypothese sagt einen messbaren Zusammenhang voraus und begründet ihn.", "Suche einen messbaren Wenn-dann-Zusammenhang.")],
    ["Zufälliger Fehler", "Werte streuen", "Wiederholen", "Mittelwert", q("Was verringert den Einfluss zufälliger Messfehler?", "Mehrere Messungen und ihr Mittelwert.", "Eine einzige, besonders sorgfältige Messung.", "Das Weglassen aller unpassenden Werte ohne Begründung.", "Zufällige Abweichungen gleichen sich im Mittel teilweise aus.", "Wie verhalten sich Abweichungen in beide Richtungen?")],
    ["Systematischer Fehler", "Ablesen von oben", "Ursache beheben", "Augenhöhe", q("Alle Gruppen lesen zu große Volumina ab. Was hilft?", "Auf Augenhöhe ablesen, also die Ursache beheben.", "Mehr Messungen mitteln.", "Den größten Wert streichen.", "Ein systematischer Fehler verschiebt jeden Wert gleich; Mitteln ändert daran nichts.", "Verschiebt der Fehler alle Werte in dieselbe Richtung?")],
  ],
  check: q("Ein digitaler pH-Sensor zeigt bei pH-7-Pufferlösung den Wert 7,6. Was folgt daraus?", "Er misst systematisch falsch und muss kalibriert werden.", "Der Puffer ist verdorben, die Messung stimmt.", "Die Abweichung ist zufällig und verschwindet beim Mitteln.", "Eine Abweichung bei einer Lösung mit bekanntem Wert deutet auf einen Gerätefehler hin.", "Was ist der Sinn einer Lösung mit bekanntem pH-Wert?"),
  transfer: [
    q("Eine Webseite eines Saftherstellers nennt „bis zu 100 % mehr Vitamin C“. Wie bewertest du die Validität?", "Kritisch: Bezugsgröße, Messmethode und Interessen des Herstellers sind unklar.", "Sehr hoch, weil eine Prozentzahl genannt ist.", "Sehr hoch, weil es eine Firmenseite ist.", "Ohne Vergleichswert und Methode lässt sich die Angabe nicht prüfen.", "Mehr als was? Gemessen wie? Von wem?"),
    q("Eine Messreihe widerspricht deiner Hypothese, obwohl sauber gemessen wurde. Was bedeutet das?", "Die Hypothese ist falsifiziert und muss verworfen oder verändert werden.", "Die Messwerte sind falsch, weil sie nicht passen.", "Man misst so lange, bis die Hypothese passt.", "Gültige Daten, die einer Hypothese widersprechen, widerlegen sie.", "Wozu dient eine Messung beim Prüfen einer Hypothese?"),
  ],
  lab: makeLab("messreihe"),
  practice: measurementSeries,
});

reactionLesson(ARBEITEN, {
  id: "modelle-darstellungen",
  title: "Modelle und Darstellungsformen wechseln",
  why: "Ein Zuckermolekül sieht als Summenformel, Fischer-Projektion, Haworth-Projektion und 3D-Modell ganz verschieden aus; jede Form zeigt etwas anderes.",
  explanation: [
    "Modelle sind vereinfachte Darstellungen. Materielle Modelle (Molekülbaukasten) und ideelle Modelle (Formeln, Computersimulationen) betonen bestimmte Eigenschaften und lassen andere weg. Ein Modell ist nie „falsch“ oder „richtig“, sondern für eine Frage mehr oder weniger geeignet; wenn es eine Beobachtung nicht erklärt, wird es erweitert.",
    "Die Summenformel C₆H₁₂O₆ zeigt nur die Zusammensetzung. Die Fischer-Projektion zeigt die räumliche Anordnung an jedem Stereozentrum der offenen Kette; die Haworth-Projektion zeigt den Ring und die Lage der OH-Gruppen oberhalb oder unterhalb. 3D-Modelle und Simulationen zeigen Bindungswinkel, Molekülform und wie ein Wirkstoff in die Tasche eines Enzyms passt.",
    "Für die Kommunikation wählst du die Form nach Sache, Adressat und Situation: Eine Reaktionsgleichung für die Laborgruppe, ein Diagramm für eine Präsentation, Alltagssprache für einen Beipackzettel. Beim Wechsel der Darstellungsform darf sich der fachliche Inhalt nicht verändern.",
  ],
  example: "Eine Tabellenzeile mit Messwerten der Mutarotation wird zum Diagramm: Der Drehwinkel sinkt von +112 auf +52,7. Das Diagramm zeigt den Trend und das Gleichgewicht sofort, die Tabelle zeigt die genauen Werte.",
  rule: "Jede Darstellungsform zeigt einen Ausschnitt: Wähle sie nach der Frage und dem Adressaten und nenne die Grenzen des Modells.",
  terms: [
    ["Fischer-Projektion", "senkrecht: nach hinten · waagrecht: nach vorne", "offene Kette, Stereozentren"],
    ["Haworth-Projektion", "Ring als Fläche, Gruppen oben oder unten", "Ringform von Zuckern"],
    ["3D-Modell, Simulation", "Kugelstab, Kalotte, Computer", "Molekülform, Wechselwirkung mit Rezeptoren"],
  ],
  scenes: [
    ["Zusammensetzung", "Glucose", "Summenformel", "C₆H₁₂O₆", q("Was zeigt die Summenformel nicht?", "Wie die Atome verknüpft und räumlich angeordnet sind.", "Welche Elemente enthalten sind.", "Wie viele Atome jedes Elements vorkommen.", "Glucose und Fructose haben dieselbe Summenformel, aber verschiedene Strukturen.", "Vergleiche Glucose und Fructose.")],
    ["Räumlicher Bau", "Offene Kette", "Fischer-Projektion", "OH links oder rechts", q("Wofür eignet sich die Fischer-Projektion besonders?", "Um die Konfiguration an jedem Stereozentrum der Kette zu zeigen.", "Um den Ring eines Zuckers zu zeigen.", "Um Bindungswinkel exakt abzulesen.", "Sie bildet jedes Stereozentrum als Kreuz mit festgelegter Raumrichtung ab.", "Was bedeuten waagrechte und senkrechte Striche?")],
    ["Wirkort", "Wirkstoff + Enzym", "3D-Simulation", "Passform sichtbar", q("Warum nutzt die Pharmazie 3D-Modelle von Wirkstoff und Enzym?", "Sie zeigen, ob die Form des Wirkstoffs in die Bindungstasche passt.", "Sie ersetzen jede Messung im Labor.", "Sie zeigen nur die Summenformel größer an.", "Die Wirkung hängt von der räumlichen Passung und den Wechselwirkungen ab.", "Denke an Schlüssel und Schloss.")],
  ],
  check: q("Du erklärst Grundschülern, warum Zucker süß schmeckt und Stärke nicht. Welche Darstellung passt?", "Ein Bild mit kleinen Zuckerbausteinen und langen Ketten aus vielen Bausteinen, ohne Formeln.", "Die Haworth-Projektion von Amylose mit allen Atomen.", "Eine Tabelle mit spezifischen Drehwinkeln.", "Die Darstellungsform richtet sich nach dem Adressaten; der Inhalt bleibt fachlich korrekt.", "Wer liest deine Darstellung?"),
  transfer: [
    q("Ein Kugelstabmodell zeigt Atome als Kugeln mit Stäben. Welche Grenze hat es?", "Es zeigt keine Elektronenverteilung und keine echten Atomgrößen.", "Es zeigt gar keine Bindungen.", "Es ist für die Chemie unbrauchbar.", "Jedes Modell vereinfacht; beim Kugelstabmodell fehlen Größe und Ladungsverteilung.", "Was sind Atome nicht: harte Kugeln?"),
    q("Wann ist ein Liniendiagramm einer Tabelle überlegen?", "Wenn ein Trend über eine Größe wie die Zeit sichtbar werden soll.", "Wenn jeder einzelne Messwert exakt nachgelesen werden muss.", "Immer, weil Diagramme genauer sind.", "Diagramme zeigen Verläufe, Tabellen zeigen genaue Werte.", "Was willst du zeigen: Verlauf oder Einzelwert?"),
  ],
});

reactionLesson(ARBEITEN, {
  id: "quellen-entscheidungen",
  title: "Quellen bewerten und begründet entscheiden",
  why: "Ernährungstipps und Werbung für Medikamente widersprechen sich oft; mit Kriterien und Fachwissen triffst du eine begründete eigene Entscheidung.",
  explanation: [
    "Quellen schätzt du kriteriengeleitet ein: Wer ist der Autor, welche Fachkompetenz und welche Interessen hat er? Wie aktuell ist die Information, werden Belege und Studien genannt, stimmt sie mit anderen seriösen Quellen überein? Schulbuch, Fachliteratur und Seiten öffentlicher Einrichtungen sind meist verlässlicher als Werbung oder Einzelmeinungen. Auch Diagramme können durch Achsen und Auswahl der Daten Meinungen beeinflussen.",
    "Eine Entscheidung (etwa bei der Lebensmittelauswahl oder der Verwendung eines Arzneimittels) triffst du systematisch: Kriterien erkennen, priorisieren und gewichten, Handlungsoptionen formulieren und vergleichen, dann entscheiden und die Entscheidung reflektieren. Eine Bewertungsmatrix macht die Gewichtung sichtbar.",
    "Naturwissenschaftliches Wissen entwickelt sich weiter und wird von Gesellschaft, Technik, Wirtschaft und Umwelt beeinflusst: Ernährungsempfehlungen ändern sich mit neuen Studien, Forschung wird gefördert, wo Bedarf oder Gewinn erwartet wird. Wer das weiß, kann Empfehlungen einordnen, statt ihnen blind zu folgen.",
  ],
  example: "Zwei Pausenbrote werden nach Gesundheit, Umwelt und Kosten bewertet. Zählt die Gesundheit dreifach, gewinnt das Vollkornbrot deutlich. Zählen nur die Kosten, kann das Croissant vorne liegen. Die Matrix macht sichtbar, dass die Entscheidung von der Gewichtung abhängt.",
  rule: "Quellen nach Autor, Interesse, Aktualität und Belegen prüfen; entscheiden mit offengelegten, gewichteten Kriterien und die Entscheidung reflektieren.",
  terms: [
    ["Quellenkriterien", "Autor · Interesse · Aktualität · Belege · Übereinstimmung", "Glaubwürdigkeit einschätzen"],
    ["Bewertungsmatrix", "Summe = Σ Punkte · Gewicht", "Optionen vergleichbar machen"],
    ["Entscheidungsweg", "Kriterien → Optionen → Abwägen → Entscheiden → Reflektieren", "systematisch und begründet"],
  ],
  scenes: [
    ["Quelle prüfen", "Werbeseite", "Kriterien", "Interesse erkennbar", q("Was spricht gegen eine Werbeseite als einzige Quelle für die Wirkung eines Mittels?", "Der Anbieter hat ein Verkaufsinteresse.", "Werbung ist immer gelogen.", "Werbeseiten sind nie aktuell.", "Interessen beeinflussen Auswahl und Darstellung der Informationen.", "Wer profitiert von der Aussage?")],
    ["Gewichten", "Drei Kriterien", "Gewichte festlegen", "Rangfolge", q("Warum gewichtet man Kriterien?", "Weil nicht jedes Kriterium für die Entscheidung gleich wichtig ist.", "Damit das gewünschte Ergebnis herauskommt.", "Weil die Matrix sonst nicht rechnet.", "Die Gewichtung legt offen, welche Werte die Entscheidung leiten.", "Ist dir Gesundheit so wichtig wie der Preis?")],
    ["Reflektieren", "Entscheidung", "Rückblick", "Bestätigt oder geändert", q("Was gehört zur Reflexion einer Entscheidung?", "Prüfen, ob Kriterien, Gewichtung und Informationen tragfähig waren.", "Die Entscheidung auf keinen Fall mehr ändern.", "Nur das Ergebnis aufschreiben.", "Reflexion fragt, ob die Entscheidung unter neuen Informationen noch richtig ist.", "Was würdest du beim nächsten Mal anders machen?")],
  ],
  check: q("Zwei Quellen widersprechen sich zum Zuckerkonsum. Was ist der beste nächste Schritt?", "Herkunft, Belege und Aktualität beider Quellen prüfen und eine dritte, unabhängige Quelle heranziehen.", "Der Quelle glauben, die besser zur eigenen Meinung passt.", "Die Quelle mit der größeren Reichweite übernehmen.", "Widersprüche klärst du über Qualität und Belege, nicht über Vorlieben.", "Welche Quelle ist besser belegt?"),
  transfer: [
    q("Ein Diagramm zur „Explosion“ des Zuckerkonsums beginnt die y-Achse nicht bei null. Was bewirkt das?", "Kleine Unterschiede wirken übertrieben groß.", "Das Diagramm wird genauer.", "Nichts, die Achse ist egal.", "Eine abgeschnittene Achse kann die Wahrnehmung der Daten beeinflussen.", "Vergleiche die Balkenhöhen mit den Zahlen."),
    q("Warum ändern sich Ernährungsempfehlungen im Lauf der Jahrzehnte?", "Neue Studien und Methoden erweitern das Wissen, und gesellschaftliche Fragen wie Nachhaltigkeit kommen hinzu.", "Weil Wissenschaft beliebig ist.", "Weil sich der menschliche Körper jedes Jahr ändert.", "Wissenschaftliches Wissen ist vorläufig und wird mit neuen Belegen überarbeitet.", "Was passiert mit Wissen, wenn neue Daten kommen?"),
  ],
  lab: makeLab("bewertungsmatrix"),
  practice: decisionMatrix,
});
