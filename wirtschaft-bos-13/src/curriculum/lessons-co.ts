import type { Lesson } from "../model/types";
import { lesson } from "./lesson";

/** Controlling (neu: BWL 13 LB 4, alt: BwR 13 LB 2). */
export const LESSONS_CO: Lesson[] = [
  lesson({
    id: "co-situationsanalyse",
    stage: "co",
    title: "Controlling und strategische Situationsanalyse",
    intro: "Controlling heißt steuern, nicht kontrollieren. Wer steuern will, muss zuerst wissen, wo er steht.",
    text: [
      "Controlling versorgt die Leitung mit Informationen, um Ziele zu planen, den Weg dorthin zu steuern und Abweichungen zu erklären. Operatives Controlling schaut auf das laufende Jahr: Kosten, Erlöse, Liquidität. Strategisches Controlling fragt langfristig: Haben wir die richtigen Produkte, Märkte und Fähigkeiten? Ausgangspunkt ist das Leitbild des Unternehmens, also sein Selbstverständnis und seine Ziele.",
      "Für die strategische Situationsanalyse gibt es drei Werkzeuge. Das Stärken-Schwächen-Profil bewertet das eigene Unternehmen bei mehreren Kriterien im Vergleich zum stärksten Konkurrenten. Die SWOT-Analyse verbindet Stärken und Schwächen mit Chancen und Risiken des Umfelds und leitet Strategien ab: Stärken nutzen, um Chancen zu ergreifen (SO), Schwächen abbauen, um Chancen nutzen zu können (WO), Stärken gegen Risiken einsetzen (ST), Schwächen und Risiken zugleich mindern (WT). Das Portfolio ordnet die Geschäftseinheiten nach Marktattraktivität und Wettbewerbsvorteil ein.",
    ],
    example:
      "Isarwerk AG: Stärke: dichtes Werkstattnetz. Schwäche: veralteter Onlineshop. Chance: Städte fördern Lastenräder. Risiko: Billigimporte. SO-Strategie: Städten Flotten mit Wartungsvertrag anbieten. WO: Onlineshop erneuern, um Privatkunden der wachsenden Nachfrage zu erreichen. ST: gegen Billigimporte mit 24-Stunden-Service werben.",
    takeaway:
      "Stärken und Schwächen liegen im Unternehmen, Chancen und Risiken in seinem Umfeld. Erst ihre Verknüpfung zu SO-, WO-, ST- und WT-Strategien macht aus der SWOT-Analyse ein Steuerungsinstrument.",
    sources: ["lp-bwl", "lp-bwr", "bpb"],
    quiz: [
      "Die Isarwerk AG nutzt ihr starkes Werkstattnetz, um sich gegen Billigimporte zu behaupten. Welche Strategie ist das?",
      "ST-Strategie",
      "WO-Strategie",
      "SO-Strategie",
      "Eine Stärke (strength) wird gegen ein Risiko (threat) eingesetzt.",
    ],
    sort: {
      instruction: "Welches Werkzeug der Situationsanalyse wird genutzt?",
      categories: ["Stärken-Schwächen-Profil", "SWOT-Analyse", "Portfolio"],
      cases: [
        ["Eine Linie zeigt die eigenen Noten, eine zweite die des größten Konkurrenten.", 0, "Es vergleicht Merkmale des Unternehmens."],
        ["Aus einer Förderung für Radwege und guter Technik wird eine Strategie abgeleitet.", 1, "Innen und außen werden verknüpft."],
        ["Kreise in neun Feldern zeigen Umsatz und Lage der Geschäftseinheiten.", 2, "Es ordnet mehrere Geschäftseinheiten."],
        ["Eine Schwäche und ein Risiko führen zu dem Plan, ein Produkt aufzugeben.", 1, "Das ist eine WT-Strategie."],
      ],
    },
    tasks: [
      [
        "Erkläre den Unterschied zwischen operativem und strategischem Controlling anhand von je einer typischen Frage und einer Kennzahl.",
        "Welcher Zeitraum wird betrachtet?",
        "Wer braucht die Antwort wofür?",
        "Operativ lautet eine Frage: „Halten wir in diesem Quartal das Budget der Fertigung ein?“ Dazu passt die Budgeterfüllung oder eine Kostenabweichung. Strategisch lautet sie: „Verlieren wir langfristig Kundschaft an neue Anbieter?“ Dazu passen der relative Marktanteil oder die Wiederbestellungsquote über mehrere Jahre. Operatives Controlling sichert das laufende Ergebnis, strategisches die Grundlage für künftige Ergebnisse.",
        "Beide Fragen passen zum Zeitraum.",
        "Je eine geeignete Kennzahl ist genannt.",
        "Der unterschiedliche Zweck ist erklärt.",
      ],
      [
        "Eine Buchhandlung in einer Kleinstadt hat treue Stammkunden und gute Beratung, aber keine Webseite. Online-Händler liefern über Nacht, gleichzeitig eröffnet eine neue Schule. Leite zwei verknüpfte Strategien ab und beurteile, welche zuerst umgesetzt werden sollte.",
        "Ordne zuerst Stärken, Schwächen, Chancen und Risiken zu.",
        "Welche Strategie bringt schnell Erlöse?",
        "Stärken: Beratung und Stammkundschaft; Schwäche: keine Webseite; Chance: neue Schule; Risiko: Online-Handel. SO-Strategie: Der Schule Klassensätze, Lesungen und Beratung anbieten. WO-Strategie: Eine einfache Bestellseite mit Abholung einrichten, damit Familien der neuen Schule auch abends bestellen. Ich würde mit der SO-Strategie beginnen, weil sie auf vorhandenen Stärken aufbaut und sofort Aufträge bringt. Aus diesen Einnahmen lässt sich die Bestellseite bezahlen, die auch gegen den Online-Handel hilft.",
        "Alle vier Felder sind richtig zugeordnet.",
        "Zwei Strategien verknüpfen innen und außen.",
        "Die Reihenfolge ist begründet.",
      ],
    ],
    diagram: {
      title: "Vom Befund zur Strategie",
      layout: "flow",
      parts: [
        ["Innen", "Stärken und Schwächen", "Vergleich mit Konkurrenz", "Das Stärken-Schwächen-Profil zeigt, wo das Unternehmen besser oder schlechter ist als andere."],
        ["Außen", "Chancen und Risiken", "Markt, Technik, Recht", "Das Umfeld lässt sich nicht bestimmen, aber beobachten."],
        ["Verknüpfen", "SO, WO, ST, WT", "Strategien ableiten", "Erst die Verbindung führt zu Entscheidungen. Eine Liste allein steuert nichts."],
      ],
    },
  }),
  lesson({
    id: "co-balanced-scorecard",
    stage: "co",
    title: "Aufbau der Balanced Scorecard",
    intro: "Wer nur auf den Gewinn schaut, sieht im Rückspiegel. Die Balanced Scorecard zeigt auch, was vor dir liegt.",
    text: [
      "Finanzkennzahlen beschreiben die Vergangenheit. Robert Kaplan und David Norton ergänzten sie deshalb um weitere Blickwinkel. Die Balanced Scorecard (BSC) betrachtet das Unternehmen aus vier Perspektiven: Finanzen (Was erwarten die Kapitalgeber?), Kunden (Wie sehen uns die Kundinnen und Kunden?), interne Prozesse (Worin müssen wir hervorragend sein?) sowie Mitarbeiterinnen und Mitarbeiter (Wie bleiben wir lern- und leistungsfähig?).",
      "Für jede Perspektive werden vier Bausteine festgelegt: ein strategisches Ziel, eine Kennzahl, die den Fortschritt misst, ein Zielwert mit Termin und operative Maßnahmen. Die Ziele stammen aus dem Leitbild und der Situationsanalyse. Wenige Ziele je Perspektive genügen, denn die BSC soll Orientierung geben und für alle verständlich sein. Ausgewogen (balanced) ist sie, weil sie finanzielle und nicht finanzielle, kurz- und langfristige, interne und externe Größen verbindet.",
    ],
    example:
      "Strategie: führender Anbieter von Lastenrädern für Betriebe. Kundenperspektive: Ziel „Betriebe langfristig binden“, Kennzahl Wiederbestellungsquote, Zielwert 45 % bis Ende nächsten Jahres (heute 32 %), Maßnahme: persönliche Ansprechperson und Ersatzrad innerhalb von 24 Stunden.",
    takeaway:
      "Balanced Scorecard = vier Perspektiven (Finanzen, Kunden, interne Prozesse, Mitarbeitende) mal vier Bausteine (strategisches Ziel, Kennzahl, Zielwert, operative Maßnahme).",
    sources: ["merkhilfe", "lp-bwl", "lp-bwr"],
    quiz: [
      "Welche Angabe ist ein Zielwert?",
      "Fehlerquote höchstens 2 % bis Jahresende",
      "Fehlerquote",
      "Qualitätsschulung für das Montageteam",
      "Der Zielwert sagt, welche Höhe die Kennzahl bis wann erreichen soll. Die Fehlerquote allein ist die Kennzahl, die Schulung die Maßnahme.",
    ],
    sort: {
      instruction: "Ordne der Perspektive der Balanced Scorecard zu.",
      categories: ["Finanzen", "Kunden", "Interne Prozesse", "Mitarbeitende"],
      cases: [
        ["Durchlaufzeit eines Auftrags auf sechs Tage senken", 2, "Der Ablauf im Unternehmen wird schneller."],
        ["Eigenkapitalquote auf 35 % erhöhen", 0, "Eine Kennzahl der Bilanzstruktur."],
        ["80 % der Beschäftigten bilden sich weiter", 3, "Es geht um Können und Entwicklung."],
        ["Anteil der Weiterempfehlungen verdoppeln", 1, "Er zeigt die Zufriedenheit der Kundschaft."],
      ],
    },
    tasks: [
      [
        "Entwirf für eine Schülerfirma, die Pausenbrote verkauft, eine Balanced Scorecard mit je einem Ziel, einer Kennzahl und einem Zielwert pro Perspektive.",
        "Überlege zuerst, was die Schülerfirma langfristig erreichen will.",
        "Achte darauf, dass die Kennzahl wirklich das Ziel misst.",
        "Strategie: beliebteste gesunde Pause der Schule. Finanzen: Kosten decken; Kennzahl Wirtschaftlichkeit; Zielwert mindestens 1,1. Kunden: Stammkunden gewinnen; Kennzahl Wiederbestellungsquote; Zielwert 50 %. Interne Prozesse: weniger wegwerfen; Kennzahl Anteil nicht verkaufter Brote; Zielwert höchstens 5 %. Mitarbeitende: alle können jede Aufgabe übernehmen; Kennzahl Anteil der Mitglieder mit Hygieneschulung; Zielwert 100 % bis zu den Herbstferien.",
        "Alle vier Perspektiven sind belegt.",
        "Kennzahl und Ziel passen jeweils zusammen.",
        "Die Zielwerte sind messbar.",
      ],
      [
        "Ein Unternehmen hat eine Scorecard mit 48 Kennzahlen aufgebaut. Nach einem Jahr schaut niemand mehr hinein. Analysiere mögliche Ursachen und schlage Verbesserungen vor.",
        "Was soll eine Scorecard leisten?",
        "Wer wurde beteiligt, und was folgt aus den Zahlen?",
        "48 Kennzahlen überfordern, niemand erkennt die Strategie dahinter. Wahrscheinlich wurden vorhandene Daten gesammelt, statt von den Zielen auszugehen. Vielleicht fehlen Verantwortliche, oder Abweichungen hatten nie Folgen. Ich würde auf zwei bis vier Ziele je Perspektive kürzen, für jede Kennzahl eine verantwortliche Person benennen und die Ergebnisse jeden Monat kurz besprechen. Die Beschäftigten sollten bei der Auswahl mitreden, damit sie die Ziele verstehen und beeinflussen können.",
        "Mindestens zwei Ursachen sind plausibel erklärt.",
        "Der Bezug zur Strategie ist hergestellt.",
        "Die Vorschläge sind konkret.",
      ],
    ],
    diagram: {
      title: "Ein Ziel durch die Scorecard verfolgen",
      layout: "flow",
      parts: [
        ["Strategisches Ziel", "Betriebe binden", "aus Leitbild und SWOT", "Das Ziel sagt, was erreicht werden soll."],
        ["Kennzahl und Zielwert", "32 % → 45 %", "Wiederbestellungsquote", "Die Kennzahl macht das Ziel messbar, der Zielwert legt Höhe und Termin fest."],
        ["Operative Maßnahme", "Ersatzrad in 24 Stunden", "Verantwortung, Budget", "Die Maßnahme sagt, wer was tut, damit der Zielwert erreicht wird."],
      ],
    },
    lab: "bsc",
  }),
  lesson({
    id: "co-messgroessen",
    stage: "co",
    title: "Messgrößen der vier Perspektiven kritisch nutzen",
    intro: "Was gemessen wird, wird beachtet. Deshalb ist die falsche Kennzahl schlimmer als keine.",
    text: [
      "Für jede Perspektive gibt es typische Kennzahlen. Finanzen: Eigenkapitalquote, Liquiditätsgrade, Rentabilitäten. Kunden: Wiederbestellungsquote (Stammkunden / gesamte Kundenzahl), Reklamationsquote (Reklamationen / Aufträge), Weiterempfehlungsquote, relativer Marktanteil, Marktwachstum, Neukundenanteil, Interaktionsquote in sozialen Medien, Preiselastizität. Interne Prozesse: Fehlerquote (Ausschuss / Produktionsmenge), Produktivität, Durchlaufzeit, Budgeterfüllung, Recyclingquote, CO₂-Einsparquote, Anteil erneuerbarer Energien am Stromverbrauch. Mitarbeitende: Fluktuationsrate (Abgänge / (Anfangsbestand + Zugänge)), Krankheitsquote, Weiterbildungsquote, Altersstrukturquote, Teilzeitquote.",
      "Prüfe jede Kennzahl mit drei Fragen. Misst sie wirklich das Ziel? Eine hohe Weiterbildungsquote beweist nicht, dass jemand mehr kann. Lässt sie sich beeinflussen? Das Marktwachstum liegt nicht in der Hand eines Teams. Setzt sie falsche Anreize? Wer nur an der Reklamationsquote gemessen wird, macht das Reklamieren vielleicht schwerer, statt die Qualität zu verbessern. Gute Scorecards kombinieren deshalb Kennzahlen, die sich gegenseitig kontrollieren.",
    ],
    example:
      "640 Stammkunden von 1.600 Kunden: Wiederbestellungsquote 40 %. 27 Reklamationen bei 900 Aufträgen: Reklamationsquote 3 %. 18 Abgänge, Anfangsbestand 340, Zugänge 20: Fluktuationsrate = 18 / 360 = 5 %.",
    takeaway:
      "Eine Kennzahl taugt, wenn sie das Ziel wirklich misst, beeinflussbar ist und keine falschen Anreize setzt. Quoten immer mit der richtigen Bezugsgröße berechnen.",
    sources: ["merkhilfe", "lp-bwl", "lp-bwr"],
    quiz: [
      "Im Jahr gab es 12 Abgänge. Am Anfang arbeiteten 190 Menschen im Betrieb, 50 kamen neu dazu. Wie hoch ist die Fluktuationsrate nach der Merkhilfe?",
      "5 %",
      "6,32 %",
      "24 %",
      "12 / (190 + 50) = 5 %. Bezugsgröße ist der Anfangsbestand plus Zugänge.",
    ],
    sort: {
      instruction: "Welche Schwäche hat die Kennzahl als Messgröße für das Ziel?",
      categories: ["Misst das Ziel nicht", "Kaum beeinflussbar", "Setzt einen falschen Anreiz"],
      cases: [
        ["Ziel „gute Beratung“, gemessen an der Zahl der Anrufe je Stunde", 2, "Wer schnell auflegt, steht gut da."],
        ["Ziel „motiviertes Verkaufsteam“, gemessen am Marktwachstum", 1, "Das Wachstum des Marktes hängt nicht vom Team ab."],
        ["Ziel „Klimaschutz“, gemessen an der Zahl der Pressemitteilungen", 0, "Mitteilungen sparen kein CO₂."],
        ["Ziel „wenig Ausschuss“, gemessen an der Meldung von Fehlern durch die Beschäftigten", 2, "Wer Fehler verschweigt, verbessert die Zahl."],
      ],
    },
    tasks: [
      [
        "Wähle zwei Kennzahlen, die gemeinsam zeigen, ob ein Kundendienst gut arbeitet, und erkläre, warum eine allein nicht genügt.",
        "Kombiniere Tempo und Qualität.",
        "Wie könnte man eine Kennzahl schönen?",
        "Ich wähle die durchschnittliche Bearbeitungszeit und die Weiterempfehlungsquote. Die Bearbeitungszeit zeigt das Tempo. Allein könnte sie dazu führen, dass Anliegen schnell abgehakt werden, ohne gelöst zu sein. Die Weiterempfehlungsquote zeigt, ob die Kundschaft zufrieden ist. Sinken beide, stimmt etwas mit der Qualität nicht. Zusammen kontrollieren sie einander.",
        "Zwei passende Kennzahlen sind gewählt.",
        "Eine mögliche Verfälschung ist erklärt.",
        "Die gegenseitige Kontrolle ist begründet.",
      ],
      [
        "Die Isarwerk AG will Prämien an die Krankheitsquote knüpfen: Teams mit wenigen Fehltagen erhalten Geld. Diskutiere diesen Vorschlag.",
        "Was misst die Krankheitsquote, was nicht?",
        "Welche Folgen hätte die Prämie für kranke Beschäftigte?",
        "Für den Vorschlag spricht, dass Fehltage Kosten verursachen und die Kennzahl leicht zu messen ist. Dagegen spricht, dass niemand über eine Krankheit frei entscheiden kann. Beschäftigte könnten krank zur Arbeit kommen, andere anstecken und mehr Fehler machen; im Team entstünde Druck auf chronisch Kranke. Die Kennzahl misst nicht die Ursache, etwa Belastung oder Betriebsklima. Ich lehne die Prämie ab. Sinnvoller ist, die Quote je Abteilung zu beobachten, Ursachen zu suchen und in Ergonomie und Schichtplanung zu investieren.",
        "Pro und Kontra sind genannt.",
        "Der falsche Anreiz ist erklärt.",
        "Eine bessere Nutzung der Kennzahl ist vorgeschlagen.",
      ],
    ],
    diagram: {
      title: "Drei Prüffragen für jede Kennzahl",
      layout: "cards",
      parts: [
        ["Passt sie zum Ziel?", "Gültigkeit", "misst, was sie soll", "Eine Kennzahl ist nur ein Stellvertreter für das Ziel. Prüfe, ob er taugt."],
        ["Ist sie beeinflussbar?", "Verantwortung", "Maßnahmen wirken", "Ein Team kann nur für Größen einstehen, die es verändern kann."],
        ["Was löst sie aus?", "Anreiz", "erwünschtes Verhalten", "Überlege, wie man die Zahl verbessern könnte, ohne das Ziel zu erreichen."],
      ],
    },
    practice: "bsc",
  }),
  lesson({
    id: "co-ursache-wirkung",
    stage: "co",
    title: "Ursache-Wirkungs-Ketten",
    intro: "Wie wird aus einer Schulung ein höherer Gewinn? Nur wenn jedes Glied der Kette hält.",
    text: [
      "Die vier Perspektiven stehen nicht nebeneinander, sie wirken aufeinander. Eine typische Kette beginnt bei den Mitarbeitenden: Qualifizierte, motivierte Beschäftigte verbessern die internen Prozesse. Bessere Prozesse führen zu Qualität und pünktlicher Lieferung. Zufriedene Kundschaft bestellt wieder und empfiehlt weiter. Das steigert Umsatz und Rentabilität. Die Finanzen sind damit das Ergebnis, die anderen Perspektiven die Treiber.",
      "Beim Aufstellen einer Kette hilft die Wenn-dann-Form: „Wenn die Weiterbildungsquote steigt, dann sinkt die Fehlerquote.“ Jede Verbindung ist eine Annahme und muss mit Daten geprüft werden. Wirkungen brauchen Zeit, verstärken oder behindern sich. Es gibt auch Rückwirkungen: Höhere Gewinne ermöglichen neue Investitionen in Beschäftigte, Sparprogramme können das Gegenteil bewirken. Frühindikatoren wie die Weiterbildungsquote zeigen Veränderungen früh an, Spätindikatoren wie die Eigenkapitalrentabilität erst am Ende.",
    ],
    example:
      "Weiterbildungsquote 30 % → 60 % (Mitarbeitende) → Fehlerquote 5 % → 2 % (Prozesse) → Reklamationsquote 4 % → 1,5 %, Wiederbestellungsquote 32 % → 45 % (Kunden) → mehr Umsatz, weniger Nacharbeit → Eigenkapitalrentabilität 8 % → 12 % (Finanzen).",
    takeaway:
      "In der typischen Kette treiben Mitarbeitende und Prozesse den Kundennutzen und dieser die Finanzen. Jede Verbindung ist eine prüfbare Annahme, und Wirkungen kommen zeitversetzt.",
    sources: ["lp-bwl", "lp-bwr", "merkhilfe"],
    quiz: [
      "Welche Kennzahl ist ein Spätindikator?",
      "Eigenkapitalrentabilität",
      "Weiterbildungsquote",
      "Durchlaufzeit",
      "Sie steht am Ende der Kette und zeigt das Ergebnis früherer Entscheidungen.",
    ],
    sort: {
      instruction: "An welcher Stelle der Kette steht das Glied?",
      categories: ["Mitarbeitende", "Interne Prozesse", "Kunden", "Finanzen"],
      cases: [
        ["Das Montageteam beherrscht die neue Bremsentechnik.", 0, "Können der Beschäftigten ist der Anfang."],
        ["Nacharbeit fällt seltener an.", 1, "Der Ablauf wird besser."],
        ["Werkstätten empfehlen die Marke weiter.", 2, "Zufriedenheit zeigt sich in Empfehlungen."],
        ["Der Gesamtkapitalumschlag steigt.", 3, "Eine Finanzkennzahl am Ende der Kette."],
      ],
    },
    tasks: [
      [
        "Stelle für ein Krankenhaus eine Ursache-Wirkungs-Kette mit mindestens vier Gliedern auf. Nenne zu jedem Glied eine Kennzahl.",
        "Beginne bei den Pflegekräften.",
        "Formuliere jede Verbindung als Wenn-dann-Satz.",
        "Wenn das Krankenhaus Dienstpläne verlässlicher macht, sinkt die Fluktuationsrate der Pflegekräfte (Mitarbeitende). Dann arbeiten eingespielte Teams zusammen, und die Zahl der Medikationsfehler je 1.000 Gaben sinkt (Prozesse). Dadurch steigt die Weiterempfehlungsquote der Patientinnen und Patienten (Kunden). Schließlich bleiben weniger Betten leer, die Auslastung und das Ergebnis verbessern sich (Finanzen).",
        "Vier Perspektiven sind in sinnvoller Reihenfolge verbunden.",
        "Zu jedem Glied gehört eine Kennzahl.",
        "Die Verbindungen sind als Wirkungen formuliert.",
      ],
      [
        "Nach zwei Jahren ist die Weiterbildungsquote auf 65 % gestiegen, die Fehlerquote aber unverändert. Untersuche, was das für die Scorecard bedeutet.",
        "Welche Verbindung hat nicht gehalten?",
        "Welche anderen Ursachen könnten Fehler haben?",
        "Die Annahme „mehr Weiterbildung senkt die Fehlerquote“ hat sich bisher nicht bestätigt. Vielleicht passen die Kurse nicht zum Arbeitsplatz, oder die Wirkung braucht mehr Zeit. Möglich ist auch, dass Fehler von schlechtem Material, alten Maschinen oder Zeitdruck kommen. Das Unternehmen sollte die Fehler nach Ursache auswerten. Je nach Ergebnis ändert es die Schulungsinhalte oder ersetzt die Kennzahl, zum Beispiel durch den Anteil bestandener Praxisprüfungen. Die Scorecard ist kein Beweis, sondern eine Sammlung von Annahmen, die laufend geprüft werden.",
        "Die nicht bestätigte Verbindung ist benannt.",
        "Mehrere alternative Ursachen sind geprüft.",
        "Eine Anpassung der Scorecard ist vorgeschlagen.",
      ],
    ],
    diagram: {
      title: "Von den Mitarbeitenden zum Ergebnis und zurück",
      layout: "cycle",
      parts: [
        ["Mitarbeitende und Prozesse", "Können senkt Fehler", "Frühindikatoren", "Hier beginnt die Kette. Veränderungen sind früh sichtbar."],
        ["Kunden", "Zufriedenheit bindet", "Wiederbestellung, Empfehlung", "Qualität und Pünktlichkeit wirken auf Treue und Empfehlungen."],
        ["Finanzen", "Ergebnis ermöglicht Neues", "Spätindikatoren", "Höhere Gewinne finanzieren neue Investitionen in Beschäftigte und Prozesse."],
      ],
    },
  }),
  lesson({
    id: "co-kostenrechnung-strategisch",
    stage: "co",
    plans: ["neu"],
    title: "Grenzen der klassischen Kostenrechnung",
    intro: "„Was wird das Produkt kosten?“ ist die alte Frage. Die neue lautet: „Was darf es kosten?“",
    text: [
      "Die Vollkostenrechnung verteilt alle Kosten auf die Erzeugnisse und schlägt einen Gewinn auf. So entsteht ein Preis aus der Sicht des Betriebs. Auf Käufermärkten bestimmt aber die Kundschaft, was sie bezahlt. Die Teilkostenrechnung hilft bei kurzfristigen Entscheidungen, etwa über Zusatzaufträge, betrachtet aber die Fixkosten als gegeben. Beide setzen ein, wenn das Produkt schon entwickelt ist. Dann liegt jedoch der größte Teil der späteren Kosten durch Konstruktion, Material und Verfahren bereits fest.",
      "Zugleich ändern sich die Bedingungen. Von außen: Globalisierung bringt neue Konkurrenten und schwankende Beschaffungspreise, Produkte veralten schneller, die Kundschaft verlangt Varianten. Von innen: Automatisierung, Digitalisierung und KI ersetzen Handarbeit; dadurch wächst der Anteil der Gemein- und Fixkosten. Zuschläge auf immer kleinere Fertigungslöhne werden sehr hoch und ungenau. Flexibilisierung und kleine Serien verursachen Kosten für Planung und Umrüsten, die ein pauschaler Zuschlag nicht richtig zuordnet. Deshalb braucht es eine strategisch ausgerichtete Kostenrechnung wie die Zielkostenrechnung, die früh und vom Markt her ansetzt.",
    ],
    example:
      "Früher: 40 € Fertigungslohn und 60 € Fertigungsgemeinkosten, Zuschlagssatz 150 %. Nach der Automatisierung: 5 € Lohn und 95 € Gemeinkosten, Zuschlagssatz 1.900 %. Ein Fehler von nur 1 € beim Lohn verändert die Kalkulation nun um 20 € statt um 2,50 €.",
    takeaway:
      "Klassische Verfahren rechnen spät, von innen und mit pauschalen Zuschlägen. Automatisierung, KI und globaler Wettbewerb verlangen eine Kostenrechnung, die früh und vom Marktpreis aus steuert.",
    sources: ["lp-bwl", "bpb"],
    quiz: [
      "Warum wird die Zuschlagskalkulation durch Automatisierung ungenau?",
      "Die Lohnbasis schrumpft, während die Gemeinkosten wachsen.",
      "Es gibt keine Materialkosten mehr.",
      "Maschinen verursachen keine Gemeinkosten.",
      "Der Zuschlagssatz wird riesig. Schon kleine Fehler bei den Fertigungslöhnen verzerren die Selbstkosten stark.",
    ],
    sort: {
      instruction: "Kommt die Veränderung von außen oder aus dem Unternehmen?",
      categories: ["Unternehmensextern", "Unternehmensintern"],
      cases: [
        ["Ein Anbieter aus Übersee tritt mit niedrigeren Preisen auf.", 0, "Globalisierung verändert den Markt."],
        ["Roboter übernehmen das Schweißen.", 1, "Die eigene Fertigung wird automatisiert."],
        ["Die Kundschaft erwartet individuelle Farben und schnelle Lieferung.", 0, "Wünsche des Marktes."],
        ["Eine KI plant die Reihenfolge der Aufträge.", 1, "Ein interner Ablauf wird digitalisiert."],
        ["Gleitzeit und kleine Losgrößen werden eingeführt.", 1, "Das Unternehmen organisiert sich flexibler."],
      ],
    },
    tasks: [
      [
        "Erkläre, warum es sinnvoll ist, Kosten schon während der Entwicklung eines Produkts zu steuern.",
        "Welche Entscheidungen fallen in der Konstruktion?",
        "Was kostet eine Änderung nach dem Serienstart?",
        "In der Konstruktion wird festgelegt, welche Werkstoffe, wie viele Teile und welche Fertigungsverfahren nötig sind. Damit stehen die meisten späteren Kosten fest, obwohl noch wenig Geld ausgegeben wurde. Eine Änderung auf dem Bildschirm kostet wenig. Nach dem Serienstart müssten Werkzeuge, Lieferverträge und Schulungen geändert werden. Wer erst in der Fertigung spart, kann nur noch kleine Beträge bewegen.",
        "Kostenfestlegung und Kostenentstehung sind unterschieden.",
        "Beispiele für Konstruktionsentscheidungen sind genannt.",
        "Die Kosten später Änderungen sind erklärt.",
      ],
      [
        "Eine Möbelfirma kalkuliert mit Vollkosten plus 10 % Gewinn einen Stuhl zu 189 €. Vergleichbare Stühle kosten im Handel 149 €. Beurteile das Vorgehen und erläutere Alternativen.",
        "Was passiert, wenn sie 189 € verlangt?",
        "Reicht es, kurzfristig bis zur Preisuntergrenze zu gehen?",
        "Für 189 € wird die Firma kaum Käufer finden, die Vollkostenrechnung führt also in die Irre. Mit der Teilkostenrechnung könnte sie prüfen, ob 149 € wenigstens die variablen Kosten decken. Das hilft kurzfristig, deckt auf Dauer aber die Fixkosten und den Gewinn nicht. Langfristig sollte sie vom Marktpreis ausgehen: 149 € minus Zielgewinn ergeben die erlaubten Kosten. Dann wird der Stuhl umkonstruiert, zum Beispiel mit weniger Teilen, oder die Firma bietet etwas, wofür die Kundschaft mehr zahlt.",
        "Die Schwäche der Vollkostenrechnung ist erkannt.",
        "Nutzen und Grenze der Teilkostenrechnung sind genannt.",
        "Die Zielkostenidee ist richtig beschrieben.",
      ],
    ],
    diagram: {
      title: "Zwei Richtungen der Kalkulation",
      layout: "flow",
      parts: [
        ["Klassisch", "Kosten + Gewinn = Preis", "von innen nach außen", "Der Preis ergibt sich aus den eigenen Kosten. Ob ihn jemand zahlt, zeigt sich erst am Markt."],
        ["Wandel", "mehr Fixkosten, mehr Konkurrenz", "KI, Automatisierung, Globalisierung", "Zuschlagssätze werden ungenau, und der Markt setzt den Preis."],
        ["Strategisch", "Preis − Gewinn = erlaubte Kosten", "von außen nach innen", "Der Markt gibt vor, was das Produkt kosten darf. Gesteuert wird schon in der Entwicklung."],
      ],
    },
  }),
  lesson({
    id: "co-zielkosten",
    stage: "co",
    plans: ["neu"],
    title: "Zielpreis, Zielkosten und Ziellücke",
    intro: "Der Markt gibt den Preis vor. Alles andere ist Rückwärtsrechnen.",
    text: [
      "Die Zielkostenrechnung (Target Costing) beginnt mit dem Zielpreis: Was ist die Kundschaft bereit zu zahlen? Das ermittelt die Marktforschung durch Befragungen, Testverkäufe oder Vergleich mit Konkurrenzprodukten. Davon wird der Zielgewinn (target profit) abgezogen. Übrig bleiben die vom Markt erlaubten Kosten (allowable costs). Dem stehen die Prognosekosten (drifting costs) gegenüber, die mit heutiger Technik und Planung entstehen würden. Die Differenz heißt Ziellücke (target gap).",
      "Die Zielkosten (target costs) legt das Unternehmen zwischen erlaubten Kosten und Prognosekosten fest. Bei hartem Wettbewerb entsprechen sie den erlaubten Kosten. Es gibt mehrere Ansätze: Market into Company leitet die Zielkosten aus dem Marktpreis ab und gilt als Reinform. Out of Competitor orientiert sich an den Kosten der Konkurrenz; damit holt man auf, überholt aber nicht. Out of Company geht von den eigenen Fähigkeiten und Erfahrungen aus und prüft, was technisch machbar ist; der Blick auf den Markt fehlt dabei zunächst.",
    ],
    example:
      "Zielpreis eines Lastenrads 2.400 € netto, Zielgewinn 15 % = 360 €, erlaubte Kosten 2.040 €. Die Prognosekosten betragen 2.300 €. Ziellücke = 260 €, das sind 11,3 % der Prognosekosten. Das Entwicklungsteam muss diese Summe einsparen oder den Nutzen so erhöhen, dass ein höherer Preis möglich wird.",
    takeaway:
      "Zielpreis − Zielgewinn = erlaubte Kosten. Prognosekosten − erlaubte Kosten = Ziellücke. Ansätze: market-into-company, out-of-competitor, out-of-company.",
    sources: ["lp-bwl", "bpb"],
    quiz: [
      "Ein Hersteller zerlegt das Produkt der Konkurrenz und setzt deren geschätzte Kosten als Ziel. Welcher Ansatz ist das?",
      "Out of Competitor",
      "Market into Company",
      "Out of Company",
      "Maßstab ist der Konkurrent. Mehr als gleichziehen lässt sich mit diesem Ansatz allein nicht.",
    ],
    sort: {
      instruction: "Welcher Begriff der Zielkostenrechnung passt?",
      categories: ["Zielpreis", "Erlaubte Kosten", "Prognosekosten", "Ziellücke"],
      cases: [
        ["Eine Befragung zeigt: 2.400 € werden akzeptiert.", 0, "Das Ergebnis der Marktforschung."],
        ["2.400 € minus 360 € Gewinn", 1, "So viel darf das Rad höchstens kosten."],
        ["Mit heutiger Konstruktion würde das Rad 2.300 € kosten.", 2, "Auch drifting costs genannt."],
        ["260 € müssen noch eingespart werden.", 3, "Prognosekosten minus erlaubte Kosten."],
      ],
    },
    tasks: [
      [
        "Beschreibe die vier Schritte von der Marktforschung bis zur Ziellücke an einem selbst gewählten Produkt mit Zahlen.",
        "Starte mit einem realistischen Preis.",
        "Wie viel Prozent vom Preis soll der Gewinn sein?",
        "Produkt: Trinkflasche. Die Marktforschung ergibt 20 € Zielpreis netto. Das Unternehmen will 20 % Gewinn, also 4 €. Erlaubte Kosten: 20 − 4 = 16 €. Nach heutiger Planung kostet die Flasche 18,50 €. Die Ziellücke beträgt 2,50 €. Das Team prüft nun, ob ein einfacherer Verschluss oder eine größere Bestellmenge die Kosten senkt.",
        "Alle vier Größen kommen vor.",
        "Die Rechnung ist richtig.",
        "Ein Weg zum Schließen der Lücke ist genannt.",
      ],
      [
        "Vergleiche Market into Company und Out of Company. Beurteile, wann der zweite Ansatz trotzdem sinnvoll sein kann.",
        "Wovon geht der jeweilige Ansatz aus?",
        "Denke an völlig neue Produkte.",
        "Market into Company geht vom Marktpreis aus und zwingt das Unternehmen, sich nach der Zahlungsbereitschaft zu richten. Out of Company geht von den eigenen technischen und organisatorischen Möglichkeiten aus. Der erste Ansatz ist marktnah, braucht aber verlässliche Daten. Der zweite birgt die Gefahr, am Markt vorbei zu planen. Sinnvoll kann er sein, wenn ein Produkt so neu ist, dass niemand einen Preis nennen kann, oder wenn das Unternehmen eine besondere Technik beherrscht. Dann sollte das Ergebnis aber früh mit möglichen Kunden getestet werden.",
        "Beide Ausgangspunkte sind richtig beschrieben.",
        "Je eine Stärke und Schwäche ist genannt.",
        "Ein passender Anwendungsfall ist begründet.",
      ],
    ],
    diagram: {
      title: "Vom Zielpreis zur Ziellücke",
      layout: "bars",
      weights: [100, 85, 96],
      parts: [
        ["Zielpreis", "2.400 €", "aus der Marktforschung", "So viel zahlt die Kundschaft. Davon gehen 360 € Zielgewinn ab."],
        ["Erlaubte Kosten", "2.040 €", "Zielpreis − Zielgewinn", "Allowable costs: die Obergrenze, die der Markt setzt."],
        ["Prognosekosten", "2.300 €", "Ziellücke 260 €", "Drifting costs: was das Produkt nach heutigem Stand kosten würde."],
      ],
    },
    lab: "zielkosten",
    practice: "zielkosten",
  }),
  lesson({
    id: "co-zielkostenindex",
    stage: "co",
    plans: ["neu"],
    title: "Zielkostenindex: Nutzen und Kosten vergleichen",
    intro: "Der Akku verursacht die Hälfte der Kosten. Ist er der Kundschaft auch die Hälfte wert?",
    text: [
      "Die Gesamtsumme der Zielkosten muss auf die Teile des Produkts verteilt werden. Grundlage ist der Nutzen. Zuerst gewichtet die Kundschaft die Funktionen, zum Beispiel Reichweite 40 %, Komfort 35 %, Design 25 %. Dann schätzen Fachleute in einer Funktionen-Komponenten-Matrix, wie viel jede Komponente zu jeder Funktion beiträgt. Gewicht mal Beitrag, summiert über alle Funktionen, ergibt den Nutzenanteil der Komponente.",
      "Der Zielkostenindex teilt diesen Nutzenanteil durch den Kostenanteil der Komponente. Liegt er unter 1, ist die Komponente gemessen am Nutzen zu teuer: Kosten senken durch andere Werkstoffe, weniger Teile, neue Lieferer oder Normteile. Liegt er über 1, ist sie günstig; hier kann sich eine Wertsteigerung lohnen, also mehr Qualität oder Funktion. Im Zielkostenkontrolldiagramm sind Nutzen- und Kostenanteile eingetragen, dazu eine Zielzone um die Gerade mit dem Index 1. Kleine Abweichungen bei unwichtigen Teilen werden dort eher hingenommen als bei wichtigen. Du musst das Diagramm lesen, nicht zeichnen können.",
    ],
    example:
      "Der Akku trägt 80 % zur Reichweite, 20 % zum Komfort und 10 % zum Design bei. Nutzenanteil = 0,40 · 80 + 0,35 · 20 + 0,25 · 10 = 32 + 7 + 2,5 = 41,5 %. Kostenanteil 52 %. Zielkostenindex = 41,5 / 52 = 0,80. Bei 2.040 € Zielkosten dürfte der Akku 41,5 %, also 846,60 € kosten.",
    takeaway:
      "Zielkostenindex = Nutzenanteil / Kostenanteil. Unter 1: Kosten senken. Über 1: günstig, Wertsteigerung prüfen. Nahe 1: in der Zielzone.",
    sources: ["lp-bwl", "bpb"],
    quiz: [
      "Eine Klingel hat 3 % Nutzenanteil und 1 % Kostenanteil. Was folgt?",
      "Der Index ist 3: Eine bessere Klingel könnte sich lohnen.",
      "Der Index ist 0,33: Die Klingel ist zu teuer.",
      "Die Klingel sollte gestrichen werden.",
      "3 / 1 = 3, also deutlich über 1. Die Komponente ist gemessen am Nutzen sehr günstig.",
    ],
    sort: {
      instruction: "Kostensenkung oder Wertsteigerung?",
      categories: ["Kostensenkung", "Wertsteigerung"],
      cases: [
        ["Geschraubte Halterung durch eine Steckverbindung ersetzen", 0, "Weniger Teile und Montagezeit."],
        ["Display mit Navigation statt einfacher Anzeige", 1, "Die Komponente bietet mehr Nutzen."],
        ["Gleicher Motor für drei Modelle", 0, "Größere Mengen senken den Einkaufspreis."],
        ["Sattel mit Federung bei gleichem Preis des Rads", 1, "Der Nutzen einer günstigen Komponente steigt."],
      ],
    },
    tasks: [
      [
        "Erkläre, was ein Zielkostenindex von 0,8 bedeutet, und nenne drei Maßnahmen.",
        "Welcher Anteil ist größer?",
        "Man kann den Zähler oder den Nenner verändern.",
        "Der Nutzenanteil beträgt nur 80 % des Kostenanteils; die Komponente verbraucht mehr vom Budget, als sie der Kundschaft wert ist. Erstens kann man günstigere Werkstoffe oder Normteile einsetzen, zweitens das Teil einfacher konstruieren, damit die Montage schneller geht. Drittens kann man den Nutzen erhöhen, etwa durch eine zusätzliche Funktion, die die Kundschaft schätzt. Alle drei bringen den Index näher an 1.",
        "Der Index ist richtig gedeutet.",
        "Drei Maßnahmen sind genannt.",
        "Wirkung auf Zähler oder Nenner ist erkennbar.",
      ],
      [
        "Beim Bremssystem eines E-Bikes ergibt sich ein Index von 0,6. Das Controlling fordert billigere Bremsen. Beurteile die Forderung.",
        "Warum ist Bremsen in Befragungen oft niedrig gewichtet?",
        "Welche Grenzen hat die Methode?",
        "Rechnerisch ist die Komponente zu teuer. Sicherheit wird in Befragungen aber oft kaum genannt, weil sie als selbstverständlich gilt. Ein niedriger Nutzenanteil heißt also nicht, dass schlechte Bremsen akzeptiert würden. Außerdem gelten Normen, und Unfälle führen zu Haftung und Rufschaden. Ich würde nicht bei der Qualität sparen, sondern prüfen, ob dieselbe Leistung günstiger beschafft werden kann, etwa mit einheitlichen Bremsen für alle Modelle. Der Index gibt einen Hinweis, entscheidet aber nicht allein.",
        "Das rechnerische Ergebnis ist richtig gedeutet.",
        "Die Grenze der Kundenbefragung ist erklärt.",
        "Eine verantwortbare Alternative ist genannt.",
      ],
    ],
    diagram: {
      title: "Der Akku im Vergleich",
      layout: "bars",
      weights: [41.5, 52, 10.5],
      parts: [
        ["Nutzenanteil", "41,5 %", "Gewichte · Beiträge", "So viel trägt der Akku zum gesamten Nutzen des Rads bei."],
        ["Kostenanteil", "52 %", "Anteil an den Gesamtkosten", "So viel der Kosten verursacht der Akku."],
        ["Überhang der Kosten", "10,5 Prozentpunkte", "Index 41,5 / 52 = 0,80", "Der Zielkostenindex liegt unter 1: Der Akku ist gemessen am Nutzen zu teuer."],
      ],
    },
    lab: "zielkostenindex",
    practice: "zielkostenindex",
  }),
  lesson({
    id: "co-matrix-nachhaltig",
    stage: "co",
    plans: ["neu"],
    title: "Funktionen-Komponenten-Matrix und Verantwortung",
    intro: "Die Matrix sieht objektiv aus. Aber wer entscheidet, welche Funktionen überhaupt drinstehen?",
    text: [
      "Die Funktionen-Komponenten-Matrix verbindet die Wünsche der Kundschaft mit der Technik. In den Spalten stehen Funktionen mit Gewichten, in den Zeilen Komponenten. Jede Zelle zeigt, wie viel eine Komponente zu einer Funktion beiträgt; jede Spalte ergibt 100 %. Das Ergebnis wirkt genau, beruht aber auf Entscheidungen: Wer wurde befragt? Welche Funktionen kommen vor? Wie schätzt das Team die Beiträge?",
      "Was nicht in der Matrix steht, gilt als wertlos und wird wegen der Kosten leicht gestrichen. Reparierbarkeit, Recycling, faire Arbeitsbedingungen bei Lieferern oder ein geringer Energieverbrauch tauchen in Befragungen oft nicht auf. Verantwortliche Unternehmen nehmen sie deshalb bewusst auf: als eigene Funktion mit Gewicht, als Mindestanforderung, die nicht verrechnet wird, oder durch eine Befragung, die auch spätere Nutzer und Werkstätten einschließt. Das kann die Kosten erhöhen, aber auch Reklamationen senken, die Marke stärken und künftige Vorschriften vorwegnehmen.",
    ],
    example:
      "Ohne Nachhaltigkeit hat der verschraubte Akkukasten 2 % Nutzenanteil bei 4 % Kosten, Index 0,5. Ein verklebter Kasten wäre billiger. Nimmt das Team „Reparierbarkeit“ mit 10 % Gewicht auf und kürzt die übrigen Gewichte auf zusammen 90 %, trägt der Kasten davon 50 % bei: 0,9 · 2 + 0,1 · 50 = 6,8 % Nutzenanteil, Index 1,7. Jetzt lohnt sich die Verschraubung.",
    takeaway:
      "Die Matrix bildet nur ab, was man hineinschreibt. Nachhaltige Unternehmensführung nimmt Reparierbarkeit, Umwelt und Arbeitsbedingungen als Funktion oder als feste Mindestanforderung auf.",
    sources: ["lp-bwl", "esg", "csrd"],
    quiz: [
      "Warum ist es riskant, Reparierbarkeit nicht in die Matrix aufzunehmen?",
      "Komponenten, die dafür sorgen, erscheinen zu teuer und werden gestrichen.",
      "Die Spalten ergeben dann nicht mehr 100 %.",
      "Der Zielpreis muss dann neu berechnet werden.",
      "Ohne Funktion gibt es keinen Nutzenanteil. Der Index fällt niedrig aus, obwohl das Teil wichtig ist.",
    ],
    sort: {
      instruction: "Wie wird das Anliegen am besten berücksichtigt?",
      categories: ["Als gewichtete Funktion", "Als feste Mindestanforderung"],
      cases: [
        ["Kein Einsatz von Kinderarbeit bei Lieferern", 1, "Darüber wird nicht verhandelt."],
        ["Besonders leises Fahren", 0, "Mehr oder weniger davon ist möglich und hat seinen Preis."],
        ["Einhaltung der Norm für Bremsen", 1, "Sicherheit ist Voraussetzung für den Verkauf."],
        ["Hoher Anteil recycelter Werkstoffe im Design", 0, "Ein Merkmal, das abgestuft werden kann."],
      ],
    },
    tasks: [
      [
        "Nenne drei Stellen, an denen Menschen das Ergebnis einer Funktionen-Komponenten-Matrix beeinflussen, und erkläre jeweils die Wirkung.",
        "Denke an Befragung, Funktionen und Schätzung.",
        "Wer gewinnt oder verliert dabei?",
        "Erstens wählt jemand die Befragten aus. Befragt man nur Neukunden, fehlen Erfahrungen mit der Haltbarkeit. Zweitens legt das Team die Liste der Funktionen fest. Was fehlt, bekommt keinen Nutzen. Drittens schätzen Fachleute die Beiträge der Komponenten; eine Abteilung könnte ihre eigene Komponente zu wichtig einschätzen. Jede dieser Entscheidungen verschiebt Nutzenanteile und damit die Frage, wo gespart wird.",
        "Drei verschiedene Stellen sind genannt.",
        "Die Wirkung auf Nutzenanteile ist erklärt.",
        "Ein mögliches Eigeninteresse ist erkannt.",
      ],
      [
        "Im Team streiten Vertrieb und Einkauf: Der Vertrieb will nur Funktionen aufnehmen, die Kunden nennen. Der Einkauf will faire Lieferketten berücksichtigen, obwohl sie 25 € je Rad kosten. Moderiere den Streit und schlage eine Lösung vor.",
        "Was spricht für jede Position?",
        "Welche Pflichten gibt es unabhängig von Kundenwünschen?",
        "Der Vertrieb hat recht, dass die Zielkostenrechnung vom Markt ausgeht und jedes Extra den Preis belastet. Der Einkauf hat recht, dass Kunden nicht alles wissen und das Unternehmen für seine Lieferkette Verantwortung trägt. Meine Lösung: Menschenrechte und Arbeitsschutz gelten als Mindestanforderung und werden nicht gegen Komfort aufgerechnet. Die 25 € werden vorab vom Budget abgezogen und offen ausgewiesen. Zusätzlich testet der Vertrieb, ob ein Teil der Kundschaft für nachgewiesene Fairness mehr bezahlt. So bleibt die Rechnung ehrlich, und beide Seiten behalten ihr Anliegen.",
        "Beide Positionen sind fair dargestellt.",
        "Mindestanforderungen und Funktionen sind getrennt.",
        "Die Lösung zeigt, wie die Kosten behandelt werden.",
      ],
    ],
    diagram: {
      title: "Wo Verantwortung in die Matrix kommt",
      layout: "cards",
      parts: [
        ["Befragung", "Wen fragen wir?", "auch Werkstätten und Nutzer", "Wer nur Käufer vor dem Kauf befragt, erfährt wenig über Haltbarkeit und Reparatur."],
        ["Funktionen", "Was zählt?", "z. B. Reparierbarkeit 10 %", "Nachhaltigkeit bekommt ein eigenes Gewicht und damit Einfluss auf das Ergebnis."],
        ["Mindestanforderung", "Was ist nicht verhandelbar?", "Sicherheit, Menschenrechte", "Diese Punkte werden vorab erfüllt und nicht gegen andere Funktionen aufgerechnet."],
      ],
    },
  }),
  lesson({
    id: "co-plankosten",
    stage: "co",
    plans: ["alt"],
    title: "Flexible Plankostenrechnung auf Vollkostenbasis",
    intro: "Die Kostenstelle hat 50.000 € verbraucht, geplant waren genauso viele. Alles in Ordnung? Nicht unbedingt.",
    text: [
      "Vor Beginn der Periode plant das Controlling für jede Kostenstelle eine Beschäftigung und die dazugehörigen Kosten. Plankosten = Fixkosten + variable Stückkosten · Planbeschäftigung. Auf Vollkostenbasis verteilt man sie auf die geplante Leistung: Plankostenverrechnungssatz = Plankosten / Planbeschäftigung. Mit diesem Satz werden die Erzeugnisse belastet. Die verrechneten Plankosten betragen also Verrechnungssatz · Istbeschäftigung.",
      "Die tatsächliche Beschäftigung weicht meist vom Plan ab. Flexibel heißt die Rechnung, weil sie den Plan an die Istbeschäftigung anpasst: Sollkosten = Fixkosten + variable Stückkosten · Istbeschäftigung. Das sind die Kosten, die bei wirtschaftlichem Arbeiten entstehen dürften. Der Unterschied zu den verrechneten Plankosten entsteht durch die Fixkosten: Der Verrechnungssatz tut so, als wären sie variabel. Nur bei der Planbeschäftigung stimmen beide Größen überein.",
    ],
    example:
      "Fixkosten 30.000 €, variable Kosten 20 € je Stunde, Planbeschäftigung 1.000 Stunden. Plankosten = 50.000 €, Verrechnungssatz = 50 € je Stunde. Istbeschäftigung 900 Stunden: verrechnete Plankosten 45.000 €, Sollkosten 30.000 + 18.000 = 48.000 €.",
    takeaway:
      "Sollkosten = Fixkosten + variable Kosten bei Istbeschäftigung. Verrechnete Plankosten = Plankostenverrechnungssatz · Istbeschäftigung. Beide sind nur bei Planbeschäftigung gleich.",
    sources: ["merkhilfe", "lp-bwr"],
    quiz: [
      "Warum liegen die verrechneten Plankosten bei Unterbeschäftigung unter den Sollkosten?",
      "Der Verrechnungssatz verteilt die Fixkosten auf die geplanten, nicht auf die tatsächlichen Stunden.",
      "Die variablen Kosten steigen bei Unterbeschäftigung.",
      "Die Istkosten werden nicht berücksichtigt.",
      "Bei weniger Stunden wird ein Teil der Fixkosten nicht verrechnet. Er fehlt in den verrechneten Plankosten, nicht aber in den Sollkosten.",
    ],
    sort: {
      instruction: "Welche Kostengröße ist gemeint?",
      categories: ["Plankosten", "Sollkosten", "Verrechnete Plankosten", "Istkosten"],
      cases: [
        ["50 € je Stunde mal 900 geleistete Stunden", 2, "Verrechnungssatz mal Istbeschäftigung."],
        ["Summe der gebuchten Belege des Monats", 3, "Die Kosten, die wirklich angefallen sind."],
        ["30.000 € fix plus 20 € mal 1.000 geplante Stunden", 0, "Planbeschäftigung eingesetzt."],
        ["30.000 € fix plus 20 € mal 900 geleistete Stunden", 1, "Die Vorgabe für die tatsächliche Beschäftigung."],
      ],
    },
    tasks: [
      [
        "Erkläre den Unterschied zwischen Plankosten und Sollkosten und warum man beide braucht.",
        "Welche Beschäftigung wird jeweils eingesetzt?",
        "Womit darf man die Istkosten fair vergleichen?",
        "Plankosten gelten für die geplante Beschäftigung. Sie dienen der Planung und zur Berechnung des Verrechnungssatzes. Sollkosten gelten für die tatsächliche Beschäftigung. Sie zeigen, was die Kostenstelle bei dieser Leistung hätte verbrauchen dürfen. Vergleicht man Istkosten mit Plankosten, wirft man der Kostenstelle vor, dass mehr oder weniger gearbeitet wurde. Fair ist nur der Vergleich mit den Sollkosten.",
        "Beide Begriffe sind richtig abgegrenzt.",
        "Der jeweilige Zweck ist genannt.",
        "Der faire Vergleich ist begründet.",
      ],
      [
        "Eine Kostenstelle hat statt 1.000 nur 700 Stunden gearbeitet und 46.000 € verbraucht (Daten wie im Beispiel). Der Meister sagt: „Wir liegen 4.000 € unter Plan.“ Prüfe seine Aussage.",
        "Berechne die Sollkosten für 700 Stunden.",
        "Was bedeutet der Unterschied zu den Istkosten?",
        "Es stimmt, dass 46.000 € unter den Plankosten von 50.000 € liegen. Für 700 Stunden dürften aber nur 30.000 + 14.000 = 44.000 € anfallen. Die Kostenstelle hat also 2.000 € zu viel verbraucht. Die scheinbare Ersparnis kommt nur daher, dass weniger gearbeitet wurde. Der Meister sollte erklären, wodurch der Mehrverbrauch entstand, etwa durch Ausschuss oder Leerlauf.",
        "Die Sollkosten sind richtig berechnet.",
        "Der Mehrverbrauch ist erkannt.",
        "Die Aussage ist klar widerlegt.",
      ],
    ],
    diagram: {
      title: "Sollkosten und verrechnete Plankosten",
      layout: "chart",
      shape: "cross",
      xAxis: "Beschäftigung",
      yAxis: "Kosten",
      parts: [
        ["Sollkosten", "30.000 + 20·x", "beginnen bei den Fixkosten", "Sie zeigen die erlaubten Kosten für jede Beschäftigung."],
        ["Planbeschäftigung", "1.000 Stunden", "50.000 €", "Nur hier sind Sollkosten und verrechnete Plankosten gleich."],
        ["Verrechnete Plankosten", "50·x", "beginnen im Ursprung", "Sie behandeln die Fixkosten so, als wären sie variabel."],
      ],
    },
    lab: "plankosten",
    practice: "plankosten",
  }),
  lesson({
    id: "co-abweichungen",
    stage: "co",
    plans: ["alt"],
    title: "Abweichungen erklären und Verantwortung klären",
    intro: "Eine Abweichung ist noch kein Vorwurf. Erst die Ursache zeigt, wer handeln muss.",
    text: [
      "Die Gesamtabweichung ist die Differenz zwischen verrechneten Plankosten und Istkosten. Sie hat zwei Teile. Beschäftigungsabweichung = verrechnete Plankosten − Sollkosten. Ist sie negativ, wurden Fixkosten nicht vollständig verrechnet, weil weniger gearbeitet wurde als geplant: Es entstehen Leerkosten. Ist sie positiv, wurde mehr verrechnet als nötig. Verbrauchsabweichung = Sollkosten − Istkosten. Negativ bedeutet: mehr verbraucht als erlaubt. Ein negatives Vorzeichen ist nach der Merkhilfe also immer ungünstig.",
      "Die Verantwortung ist verschieden. Für die Beschäftigung kann eine Fertigungsstelle meist nichts; hier sind Vertrieb, Geschäftsleitung oder die Konjunktur gefragt. Für den Verbrauch ist die Leitung der Kostenstelle zuständig, etwa bei Ausschuss, Leerlauf oder Energieverschwendung. Preisänderungen werden vorher herausgerechnet, indem man mit festen Planpreisen rechnet, sonst würde man der Fertigung teures Material anlasten. In der Gesamtbetrachtung zeichnest du Geraden über der Beschäftigung, in der Stückbetrachtung teilst du durch die Beschäftigung: Der Verrechnungssatz ist dann eine waagrechte Linie, die Sollkosten je Stunde eine fallende Kurve.",
    ],
    example:
      "Verrechnete Plankosten 45.000 €, Sollkosten 48.000 €, Istkosten 50.000 €. Beschäftigungsabweichung = −3.000 € (10 % weniger Stunden lassen 10 % der 30.000 € Fixkosten unverrechnet). Verbrauchsabweichung = −2.000 €. Gesamtabweichung = −5.000 €. Je Stunde: 50,00 € verrechnet, 53,33 € Soll, 55,56 € Ist.",
    takeaway:
      "Gesamtabweichung = Beschäftigungsabweichung + Verbrauchsabweichung. Negativ heißt ungünstig. Für den Verbrauch ist die Kostenstelle verantwortlich, für die Beschäftigung meist nicht.",
    sources: ["merkhilfe", "lp-bwr"],
    quiz: [
      "Verrechnete Plankosten 60.000 €, Sollkosten 57.000 €, Istkosten 59.000 €. Was ist passiert?",
      "Die Beschäftigung war höher als geplant, aber es wurde zu viel verbraucht.",
      "Die Kostenstelle hat wirtschaftlich gearbeitet, denn die Gesamtabweichung ist positiv.",
      "Die Beschäftigung war niedriger als geplant.",
      "Beschäftigungsabweichung + 3.000 €, Verbrauchsabweichung −2.000 €. Die gute Auslastung verdeckt den Mehrverbrauch.",
    ],
    sort: {
      instruction: "Wer sollte die Abweichung zuerst erklären?",
      categories: ["Leitung der Kostenstelle", "Andere Stelle oder Umfeld"],
      cases: [
        ["Doppelt so viel Ausschuss wie üblich", 0, "Der Verbrauch entsteht in der Kostenstelle."],
        ["Ein Großkunde storniert, die Maschinen stehen still", 1, "Die Beschäftigung liegt außerhalb ihres Einflusses."],
        ["Druckluft entweicht seit Wochen durch ein Leck", 0, "Vermeidbare Verschwendung."],
        ["Der Einkauf zahlt 15 % mehr für Stahl", 1, "Preisabweichungen verantwortet der Einkauf oder der Markt."],
        ["Maschinen laufen in Pausen unnötig weiter", 0, "Leerlauf ist beeinflussbar."],
      ],
    },
    tasks: [
      [
        "Skizziere in Worten das Diagramm der Gesamtbetrachtung und beschreibe, wo du die beiden Abweichungen abliest.",
        "Wo beginnen die Geraden, wo schneiden sie sich?",
        "Bei welcher Beschäftigung liest du ab?",
        "Auf der waagrechten Achse steht die Beschäftigung, auf der senkrechten stehen die Kosten. Die Sollkostengerade beginnt bei den Fixkosten, die Gerade der verrechneten Plankosten im Ursprung. Sie schneiden sich bei der Planbeschäftigung. Bei der Istbeschäftigung zeichne ich eine senkrechte Linie. Der Abstand der beiden Geraden auf dieser Linie ist die Beschäftigungsabweichung. Der Punkt der Istkosten liegt auf derselben Linie; sein Abstand zur Sollkostengeraden ist die Verbrauchsabweichung.",
        "Beide Geraden sind mit Startpunkt beschrieben.",
        "Der Schnittpunkt ist richtig genannt.",
        "Beide Abweichungen sind richtig verortet.",
      ],
      [
        "Zwei Kostenstellen melden je −8.000 € Gesamtabweichung. Stelle A: Beschäftigung −8.000 €, Verbrauch 0 €. Stelle B: Beschäftigung + 2.000 €, Verbrauch −10.000 €. Vergleiche und schlage für jede Stelle das passende Vorgehen vor.",
        "Welche Stelle arbeitet wirtschaftlich?",
        "Wer ist jeweils der richtige Ansprechpartner?",
        "Die gleiche Summe hat verschiedene Ursachen. Stelle A hat genau so viel verbraucht wie erlaubt, es fehlten Aufträge. Hier ist die Leitung der Kostenstelle nicht verantwortlich; Vertrieb und Geschäftsleitung müssen klären, ob der Rückgang dauerhaft ist und ob Kapazität abgebaut oder anders genutzt wird. Stelle B war gut ausgelastet, hat aber 10.000 € zu viel verbraucht. Dort spreche ich mit der Leitung der Kostenstelle, lasse Ausschuss, Energie und Überstunden prüfen und vereinbare Maßnahmen. Ohne Aufteilung hätte man A zu Unrecht kritisiert und das Problem in B unterschätzt.",
        "Beide Ursachen sind richtig gedeutet.",
        "Verantwortliche sind passend benannt.",
        "Für jede Stelle folgt ein eigenes Vorgehen.",
      ],
    ],
    diagram: {
      title: "Die Gesamtabweichung zerlegen",
      layout: "bars",
      weights: [60, 40, 100],
      parts: [
        ["Beschäftigungsabweichung", "−3.000 €", "45.000 − 48.000", "Unverrechnete Fixkosten, weil 100 Stunden fehlen. Nicht von der Kostenstelle verursacht."],
        ["Verbrauchsabweichung", "−2.000 €", "48.000 − 50.000", "Mehrverbrauch gegenüber der Vorgabe. Die Kostenstelle muss ihn erklären."],
        ["Gesamtabweichung", "−5.000 €", "45.000 − 50.000", "Summe beider Teile. Allein sagt sie nichts über die Ursache."],
      ],
    },
    lab: "plankosten",
    practice: "plankosten",
  }),
];

/** Personal (nur alt: BwR 13 LB 4). */
export const LESSONS_PE: Lesson[] = [
  lesson({
    id: "pe-motivation",
    stage: "pe",
    plans: ["alt"],
    title: "Motivationstheorien und Menschenbilder",
    intro: "Mehr Geld macht zufriedener. Aber macht es auch dauerhaft motivierter?",
    text: [
      "Inhaltstheorien fragen, was Menschen motiviert. Frederick Herzberg unterscheidet in seiner Zweifaktorentheorie Hygienefaktoren und Motivatoren. Hygienefaktoren wie Bezahlung, Arbeitsbedingungen, Führungsstil oder Sicherheit verhindern Unzufriedenheit, wenn sie stimmen, erzeugen aber keine dauerhafte Zufriedenheit. Motivatoren wie Leistungserlebnisse, Anerkennung, Verantwortung und interessante Arbeit schaffen Zufriedenheit. Prozesstheorien fragen, wie Motivation entsteht. Nach der Zielsetzungstheorie von Edwin Locke und Gary Latham führen anspruchsvolle und genaue Ziele zu mehr Leistung als die Aufforderung „Gib dein Bestes“, sofern die Person das Ziel akzeptiert, es erreichen kann und Rückmeldung erhält.",
      "Wie Vorgesetzte führen, hängt auch von ihrem Menschenbild ab. Douglas McGregor beschrieb zwei Gegensätze. Theorie X: Der Mensch arbeitet ungern, scheut Verantwortung und muss kontrolliert werden. Theorie Y: Der Mensch will etwas leisten, übernimmt Verantwortung und steuert sich selbst, wenn er hinter den Zielen steht. Menschenbilder können sich selbst bestätigen: Wer alles kontrolliert, erzieht zu Dienst nach Vorschrift. Theorien sind Modelle. Was wirkt, hängt von Person, Aufgabe und den Möglichkeiten des Unternehmens ab.",
    ],
    example:
      "In der Montage kündigen viele. Die Isarwerk AG stellt zuerst Hygienefaktoren richtig: Der Schichtplan steht vier Wochen vorher fest, die Halle wird leiser. Dann ergänzt sie Motivatoren: Teams verantworten ein ganzes Rad und vereinbaren das Ziel „Fehlerquote in drei Monaten von 5 % auf 3 %“ mit wöchentlicher Rückmeldung.",
    takeaway:
      "Hygienefaktoren verhindern Unzufriedenheit, Motivatoren schaffen Zufriedenheit. Genaue, anspruchsvolle, akzeptierte Ziele mit Rückmeldung steigern die Leistung.",
    sources: ["lp-bwr", "bpb"],
    quiz: [
      "Was bewirkt nach Herzberg eine bessere Bezahlung vor allem?",
      "Sie baut Unzufriedenheit ab, schafft aber keine dauerhafte Zufriedenheit.",
      "Sie ist der stärkste Motivator.",
      "Sie hat keinen Einfluss auf die Beschäftigten.",
      "Das Gehalt zählt überwiegend zu den Hygienefaktoren. Fehlt es an fairer Bezahlung, entsteht Ärger; stimmt sie, gewöhnt man sich daran.",
    ],
    sort: {
      instruction: "Hygienefaktor oder Motivator nach Herzberg?",
      categories: ["Hygienefaktor", "Motivator"],
      cases: [
        ["Pünktliche Gehaltszahlung", 0, "Fehlt sie, entsteht Unzufriedenheit."],
        ["Lob der Kundschaft für ein gelungenes Projekt", 1, "Anerkennung gehört zum Inhalt der Arbeit."],
        ["Sauberer Pausenraum", 0, "Eine Arbeitsbedingung."],
        ["Eigenverantwortung für ein Budget", 1, "Verantwortung wirkt motivierend."],
        ["Sicherer Arbeitsplatz", 0, "Er verhindert Sorgen, begeistert aber nicht dauerhaft."],
      ],
    },
    tasks: [
      [
        "Formuliere das Ziel „Bitte alle etwas sorgfältiger arbeiten“ nach der Zielsetzungstheorie um und erkläre deine Änderungen.",
        "Wie wird das Ziel messbar?",
        "Was braucht das Team, um es zu akzeptieren?",
        "Neues Ziel: „Unser Team senkt die Zahl der Nacharbeiten bis 30. Juni von 24 auf höchstens 12 im Monat.“ Das Ziel ist genau, denn Zahl und Termin stehen fest, und es ist anspruchsvoll, aber erreichbar. Das Team hat es mit festgelegt, deshalb steht es dahinter. Jeden Montag hängt der aktuelle Stand aus, so erhalten alle Rückmeldung. Nach Locke und Latham steigert das die Leistung stärker als ein allgemeiner Appell.",
        "Das Ziel ist genau und messbar.",
        "Akzeptanz und Rückmeldung sind enthalten.",
        "Der Bezug zur Theorie ist erklärt.",
      ],
      [
        "Ein Versandzentrum überwacht Beschäftigte sekundengenau mit Scannern und zahlt Prämien für Tempo. Analysiere das Menschenbild und beurteile die Wirkung mit zwei Theorien.",
        "Welche Annahmen über Menschen stecken dahinter?",
        "Was sagen Herzberg und die Zielsetzungstheorie?",
        "Dahinter steht Theorie X: Man traut den Beschäftigten nicht zu, selbst verantwortlich zu arbeiten. Nach Herzberg ist die Prämie ein Hygienefaktor; sie wirkt kurz, Anerkennung und Verantwortung fehlen. Die Überwachung verschlechtert sogar einen Hygienefaktor, die Arbeitsbedingungen. Nach der Zielsetzungstheorie sind die Tempoziele zwar genau, aber kaum akzeptiert, und sie lenken von Qualität und Sicherheit ab. Kurzfristig steigt das Tempo, langfristig drohen Fehler, Krankheit und Kündigungen. Besser wären gemeinsam vereinbarte Teamziele, die auch Qualität enthalten.",
        "Theorie X ist richtig zugeordnet und belegt.",
        "Beide Theorien sind angewandt.",
        "Kurz- und langfristige Wirkung sind unterschieden.",
      ],
    ],
    diagram: {
      title: "Drei Blicke auf Motivation",
      layout: "cards",
      parts: [
        ["Herzberg", "Hygienefaktoren, Motivatoren", "Was motiviert?", "Gute Bedingungen verhindern Ärger. Zufriedenheit entsteht durch die Arbeit selbst."],
        ["Locke und Latham", "genaue, anspruchsvolle Ziele", "Wie entsteht Leistung?", "Ziele wirken, wenn sie akzeptiert sind und Rückmeldung gegeben wird."],
        ["McGregor", "Theorie X und Y", "Wie sehen wir Menschen?", "Das Menschenbild prägt die Führung und bestätigt sich oft selbst."],
      ],
    },
  }),
  lesson({
    id: "pe-fuehrung",
    stage: "pe",
    plans: ["alt"],
    title: "Führungsstile und Managementtechniken",
    intro: "Befehlen, beraten, vereinbaren, vertrauen: Führung lässt sich auf viele Arten gestalten.",
    text: [
      "Eindimensionale Modelle ordnen Führungsstile danach, wie stark Beschäftigte mitentscheiden. Beim autoritären Stil entscheidet die Führungskraft allein, beim kooperativen werden Beschäftigte einbezogen. Autoritär geht es schnell und klar, etwa in Notfällen, es bremst aber Ideen und Eigeninitiative. Kooperativ braucht Zeit, nutzt dafür das Wissen aller. Zweidimensionale Modelle trennen Aufgabenorientierung und Personenorientierung. Robert Blake und Jane Mouton stellen beide im Verhaltensgitter auf Skalen von 1 bis 9 dar; der Stil 9.9 verbindet hohe Leistung mit hoher Rücksicht auf Menschen und gilt ihnen als Ideal.",
      "Managementtechniken regeln, wie Aufgaben verteilt werden. Management by Exception: Beschäftigte arbeiten in festgelegten Grenzen selbstständig, die Führungskraft greift nur in Ausnahmefällen ein. Management by Delegation: Aufgaben werden mit den nötigen Befugnissen und der Verantwortung dauerhaft übertragen. Management by Objectives: Führungskraft und Beschäftigte vereinbaren Ziele, der Weg bleibt frei, am Ende wird gemeinsam geprüft. Welches Leitungskonzept passt, hängt von Aufgabe, Reife des Teams, Zeitdruck und Unternehmenskultur ab.",
    ],
    example:
      "Im Entwicklungsteam der Isarwerk AG vereinbart die Leiterin: „Prototyp bis 1. Oktober, höchstens 22 kg.“ Den Weg bestimmt das Team (Management by Objectives, Stil nahe 9.9). In der Lackiererei dürfen Beschäftigte Bestellungen bis 2.000 € selbst auslösen, darüber entscheidet die Meisterin (Management by Exception).",
    takeaway:
      "Autoritär und kooperativ beschreiben den Grad der Mitbestimmung, das Verhaltensgitter Aufgaben- und Menschenorientierung. MbE, MbD und MbO regeln, wer was entscheidet.",
    sources: ["lp-bwr", "bpb"],
    quiz: [
      "Eine Chefin überträgt einem Mitarbeiter dauerhaft die Reklamationen samt Entscheidungsbefugnis. Welche Technik ist das?",
      "Management by Delegation",
      "Management by Exception",
      "Management by Objectives",
      "Aufgabe, Befugnis und Verantwortung gehen gemeinsam über. Bei MbO stünde ein vereinbartes Ziel im Mittelpunkt, bei MbE die Grenze für Ausnahmen.",
    ],
    sort: {
      instruction: "Welche Managementtechnik erkennst du?",
      categories: ["Management by Exception", "Management by Delegation", "Management by Objectives"],
      cases: [
        ["Rabatte bis 5 % gibt der Verkauf selbst, darüber fragt er die Leitung.", 0, "Eingreifen nur jenseits der Grenze."],
        ["Das Team soll bis Dezember 15 neue Händler gewinnen und plant selbst, wie.", 2, "Ein vereinbartes Ziel, freier Weg."],
        ["Die Ausbilderin verantwortet Auswahl und Betreuung der Auszubildenden vollständig.", 1, "Ein dauerhaft übertragener Bereich."],
        ["Im Jahresgespräch werden drei messbare Ziele festgelegt.", 2, "Typisch für Zielvereinbarungen."],
      ],
    },
    tasks: [
      [
        "Vergleiche den autoritären und den kooperativen Führungsstil in drei Situationen: Brandalarm, Entwicklung eines neuen Modells, Einarbeitung eines Auszubildenden.",
        "Wie viel Zeit ist da, wie viel Wissen hat das Team?",
        "Gibt es einen Stil, der immer passt?",
        "Beim Brandalarm braucht es klare, schnelle Anweisungen, autoritäre Führung ist richtig. Bei der Entwicklung zählt das Wissen vieler; kooperative Führung fördert Ideen und Einsatz. Bei der Einarbeitung braucht der Auszubildende zuerst genaue Anleitung und mit wachsender Erfahrung mehr Freiraum. Kein Stil passt immer. Entscheidend sind Zeitdruck, Wissen und Verantwortungsbereitschaft des Teams.",
        "Alle drei Situationen sind begründet zugeordnet.",
        "Kriterien für die Wahl sind genannt.",
        "Die Abhängigkeit von der Situation ist erkannt.",
      ],
      [
        "Ein Familienunternehmen wurde 30 Jahre vom Gründer allein geführt. Die Tochter übernimmt und will Management by Objectives einführen. Erläutere Chancen und Schwierigkeiten und entwirf einen ersten Schritt.",
        "Was sind die Beschäftigten gewohnt?",
        "Wie passt die Technik zur Unternehmenskultur?",
        "Chancen: Beschäftigte bringen ihr Wissen ein, die Tochter wird entlastet, und klare Ziele machen Leistung sichtbar. Schwierigkeiten: Viele sind gewohnt, Anweisungen zu bekommen, und könnten unsicher sein oder Ziele als Druck empfinden. Der Vater greift vielleicht weiter ein. Als ersten Schritt würde ich in einer Abteilung beginnen, deren Meisterin dafür offen ist. Dort werden zwei einfache Ziele gemeinsam vereinbart, die nötigen Befugnisse übertragen und nach drei Monaten ausgewertet. Gelingt es, überzeugt das Beispiel die anderen.",
        "Chancen und Schwierigkeiten sind ausgewogen.",
        "Die Unternehmenskultur ist berücksichtigt.",
        "Der erste Schritt ist konkret.",
      ],
    ],
    diagram: {
      title: "Wer entscheidet was?",
      layout: "cards",
      parts: [
        ["MbE: Ausnahme", "Grenzen festlegen", "Eingriff nur im Sonderfall", "Entlastet die Leitung. Nachteil: Sie hört vor allem von Problemen."],
        ["MbD: Delegation", "Bereich übertragen", "Aufgabe + Befugnis + Verantwortung", "Fördert Selbstständigkeit. Ohne echte Befugnis wird daraus nur Arbeit abladen."],
        ["MbO: Ziele", "Ziel vereinbaren", "Weg frei, Ergebnis prüfen", "Motiviert, wenn Ziele gemeinsam vereinbart und erreichbar sind."],
      ],
    },
    lab: "fuehrung",
  }),
  lesson({
    id: "pe-personalentwicklung",
    stage: "pe",
    plans: ["alt"],
    title: "Personalentwicklung planen",
    intro: "Die neue Anlage kommt in sechs Monaten. Wer kann sie dann bedienen?",
    text: [
      "Personalentwicklung (PE) vergleicht, was Beschäftigte können, mit dem, was jetzt und in Zukunft gebraucht wird. Sie fördert fachliche Kompetenz (Wissen und Fertigkeiten), methodische Kompetenz (Probleme lösen, Arbeit organisieren) und soziale Kompetenz (zusammenarbeiten, Konflikte lösen). Wege sind die Ausbildung, die Fortbildung und Weiterbildung, mit der Beschäftigte ihr Können erhalten, anpassen oder für einen Aufstieg erweitern, und die Umschulung für einen neuen Beruf.",
      "Die Instrumente ordnet man nach der Nähe zum Arbeitsplatz. Into the job: Hinführung zu einer Tätigkeit, etwa Ausbildung oder Traineeprogramm. On the job: Lernen am Arbeitsplatz, zum Beispiel Einweisung oder Job Rotation. Near the job: nahe am Arbeitsplatz, etwa Qualitätszirkel. Off the job: außerhalb, zum Beispiel Seminare oder Fernlehrgänge. Along the job: Begleitung der Laufbahn, etwa Mentoring oder Karriereplanung. Out of the job: Vorbereitung auf den Ausstieg, zum Beispiel Altersteilzeit oder Beratung. Ein gutes Konzept verbindet Bedarf, Ziel, Maßnahme, Termin, Kosten und Erfolgskontrolle und macht Lernen zum Dauerzustand.",
    ],
    example:
      "Bedarf: sechs Personen für die Roboterschweißanlage, vorhanden ist eine. Maßnahmen: zwei Tage Herstellerseminar (off the job), vier Wochen begleitetes Arbeiten an der Testanlage (on the job), monatlicher Erfahrungsaustausch (near the job). Ziel: In fünf Monaten bestehen fünf weitere Personen die Praxisprüfung.",
    takeaway:
      "Personalentwicklung schließt die Lücke zwischen vorhandenen und benötigten Kompetenzen. Die sechs Instrumente reichen vom Einstieg (into) über on, near, off und along bis zum Ausstieg (out of the job).",
    sources: ["lp-bwr", "bbig1"],
    quiz: [
      "Eine erfahrene Kollegin begleitet eine Nachwuchskraft über zwei Jahre und berät sie bei der Karriere. Welches Instrument ist das?",
      "PE along the job",
      "PE off the job",
      "PE into the job",
      "Mentoring begleitet die berufliche Laufbahn. Es ist weder eine einmalige Schulung noch der erste Einstieg in eine Tätigkeit.",
    ],
    sort: {
      instruction: "Ordne die Maßnahme der Nähe zum Arbeitsplatz zu.",
      categories: ["Into the job", "On the job", "Near the job", "Off the job", "Out of the job"],
      cases: [
        ["Duale Ausbildung zur Industriekauffrau", 0, "Sie führt in den Beruf hinein."],
        ["Job Rotation durch drei Abteilungen", 1, "Gelernt wird bei der Arbeit selbst."],
        ["Qualitätszirkel nach der Schicht", 2, "Räumlich und inhaltlich nah am Arbeitsplatz."],
        ["Wochenseminar bei der IHK", 3, "Lernen außerhalb des Betriebs."],
        ["Beratung zum Übergang in den Ruhestand", 4, "Sie bereitet den Ausstieg vor."],
      ],
    },
    tasks: [
      [
        "Nenne für jede der drei Kompetenzarten ein Beispiel aus einem Beruf, den du kennst, und eine passende Fördermaßnahme.",
        "Was muss man wissen, wie muss man vorgehen, wie mit anderen umgehen?",
        "Wähle unterschiedliche Instrumente.",
        "Beruf: Erzieherin. Fachlich: Sie kennt die Entwicklung von Kleinkindern; gefördert durch ein Seminar (off the job). Methodisch: Sie plant einen Wochenablauf und dokumentiert Beobachtungen; gefördert durch Einweisung in die neue Software am Arbeitsplatz (on the job). Sozial: Sie führt schwierige Elterngespräche; gefördert durch Fallbesprechungen im Team (near the job).",
        "Alle drei Kompetenzarten sind richtig belegt.",
        "Die Maßnahmen passen zur Kompetenz.",
        "Verschiedene Instrumente sind genannt.",
      ],
      [
        "Entwirf für einen Pflegedienst mit 40 Beschäftigten, der digitale Dokumentation einführt und in fünf Jahren zwölf Ruheständler hat, ein Konzept zur Personalentwicklung.",
        "Welcher Bedarf entsteht kurzfristig, welcher langfristig?",
        "Wie stellst du fest, ob das Konzept wirkt?",
        "Kurzfristig müssen alle die neue Software beherrschen. Vier Beschäftigte besuchen eine Schulung des Anbieters (off the job) und weisen danach ihre Teams am Gerät ein (on the job). Nach drei Monaten wird geprüft, wie viele Einträge vollständig sind. Langfristig braucht der Dienst Nachwuchs: drei Ausbildungsplätze je Jahr (into the job), Mentoring durch Erfahrene (along the job) und Altersteilzeit mit fester Übergabezeit (out of the job), damit Wissen nicht verloren geht. Jährliche Gespräche halten fest, was jede Person als Nächstes lernen möchte. So wird Lernen dauerhaft.",
        "Kurz- und langfristiger Bedarf sind erkannt.",
        "Mindestens drei Instrumente sind sinnvoll kombiniert.",
        "Eine Erfolgskontrolle ist vorgesehen.",
      ],
    ],
    diagram: {
      title: "Von der Lücke zum Lernen",
      layout: "flow",
      parts: [
        ["Bedarf ermitteln", "5 Personen fehlen", "Soll-Ist-Vergleich", "Welche Fähigkeiten braucht das Unternehmen heute und in Zukunft, welche sind da?"],
        ["Maßnahmen wählen", "Seminar + Testanlage", "into, on, near, off, along, out of", "Die Instrumente werden passend zu Ziel, Person und Kosten kombiniert."],
        ["Erfolg prüfen", "Praxisprüfung", "in fünf Monaten", "Erst die Anwendung am Arbeitsplatz zeigt, ob die Maßnahme gewirkt hat."],
      ],
    },
  }),
];
