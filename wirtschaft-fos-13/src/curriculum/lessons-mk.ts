import type { Lesson } from "../model/types";
import { lesson } from "./lesson";

/** Marketing (nur neu: BWL 13 LB 2). */
export const LESSONS_MK: Lesson[] = [
  lesson({
    id: "mk-planungsebenen",
    stage: "mk",
    plans: ["neu"],
    title: "Strategisches und operatives Marketing",
    intro: "Wohin wollen wir in fünf Jahren, und was tun wir nächste Woche? Marketing braucht beide Antworten.",
    text: [
      "Marketing heißt, ein Unternehmen vom Markt her zu führen. Auf der strategischen Ebene entscheidet die Leitung langfristig: Auf welchen Märkten wollen wir tätig sein? Womit sind wir besser als andere? Welche strategischen Geschäftseinheiten (SGE) bauen wir aus, welche geben wir auf? Eine SGE ist ein Produkt-Markt-Bereich mit eigenen Kunden, eigenen Konkurrenten und eigener Strategie, etwa „E-Lastenräder für Betriebe“.",
      "Die operative Ebene setzt die Strategie in den nächsten Monaten um, und zwar mit Produkt-, Kontrahierungs-, Distributions- und Kommunikationspolitik. Dazwischen liegt oft eine taktische Planung mit Jahresbudgets und Zielgruppen. Strategische Entscheidungen binden viel Geld und lassen sich schwer zurücknehmen. Wer nur operativ handelt, verkauft vielleicht heute mit Rabatten gut, verpasst aber, dass sich die Wünsche der Kundschaft, die Technik oder die Regeln ändern. Deshalb bestimmt das strategische Marketing den künftigen Erfolg, das operative den gegenwärtigen.",
    ],
    example:
      "Strategisch: Die Isarwerk AG will in fünf Jahren die führende Marke für E-Lastenräder in Süddeutschland sein. Operativ: Sie bringt im Frühjahr ein Modell mit größerem Akku heraus, bietet Betrieben eine Monatsrate an, verkauft über 40 Fachhändler und wirbt auf Handwerksmessen.",
    takeaway:
      "Strategisches Marketing legt langfristig Märkte, Geschäftseinheiten und Wettbewerbsvorteile fest. Operatives Marketing setzt das kurzfristig mit den vier Instrumenten des Marketing-Mix um.",
    sources: ["lp-bwl", "bpb"],
    quiz: [
      "Welche Entscheidung gehört zum strategischen Marketing?",
      "Das Geschäft mit Rennrädern aufgeben und in Lastenräder investieren",
      "Den Preis eines Auslaufmodells um 10 % senken",
      "Eine Anzeige für das Frühlingsfest schalten",
      "Die Entscheidung legt langfristig fest, auf welchem Markt das Unternehmen tätig ist, und bindet viele Mittel.",
    ],
    sort: {
      instruction: "Welcher Planungsebene ordnest du die Entscheidung zu?",
      categories: ["Strategisch", "Operativ"],
      cases: [
        ["Einstieg in den österreichischen Markt", 0, "Ein neuer Markt bindet das Unternehmen für Jahre."],
        ["Newsletter zum Schulanfang", 1, "Eine einzelne, kurzfristige Maßnahme."],
        ["Positionierung als günstigster Anbieter", 0, "Die Grundausrichtung im Wettbewerb."],
        ["Skonto von 2 % im November", 1, "Ein Instrument der Kontrahierungspolitik auf kurze Zeit."],
        ["Aufteilung des Unternehmens in drei Geschäftseinheiten", 0, "Die Grundlage der Strategie."],
      ],
    },
    tasks: [
      [
        "Begründe, warum gute Verkaufszahlen in diesem Jahr nicht beweisen, dass das Marketing eines Unternehmens erfolgreich ist.",
        "Womit kann man kurzfristig viel verkaufen?",
        "Was muss sich langfristig entwickeln?",
        "Hohe Verkaufszahlen können aus starken Rabatten oder einer einmaligen Aktion stammen. Das ist operativer Erfolg. Ob das Unternehmen auch in fünf Jahren verkauft, hängt davon ab, ob es auf wachsenden Märkten ist, einen Vorteil gegenüber der Konkurrenz hat und seine Produkte erneuert. Fehlt diese strategische Grundlage, zehren Rabatte den Gewinn auf, und die Konkurrenz zieht vorbei.",
        "Kurzfristige Ursachen sind genannt.",
        "Die strategische Sicht ist erklärt.",
        "Die Schlussfolgerung ist begründet.",
      ],
      [
        "Ein traditionsreicher Hersteller von Autositzheizungen für Verbrenner hat volle Auftragsbücher. Erläutere, welche strategischen Fragen er jetzt beantworten muss und was passiert, wenn er sich nur um das Tagesgeschäft kümmert.",
        "Wie entwickelt sich sein Markt in den nächsten Jahren?",
        "Welche Geschäftseinheiten könnten seine Stärken nutzen?",
        "Er muss klären, wie sich der Antriebswechsel auf sein Produkt auswirkt, welche Kunden in Zukunft Sitzheizungen brauchen und ob sein Können auch für andere Anwendungen taugt, etwa für E-Autos, Rollstühle oder E-Bike-Sättel. Dann entscheidet er, welche Geschäftseinheiten wachsen und welche auslaufen sollen. Kümmert er sich nur um die aktuellen Aufträge, merkt er die sinkende Nachfrage erst, wenn die Konkurrenz neue Kunden schon gebunden hat. Dann fehlen Zeit und Geld für den Umbau.",
        "Mindestens zwei strategische Fragen sind formuliert.",
        "Eine mögliche Geschäftseinheit ist aus Stärken abgeleitet.",
        "Die Folgen fehlender Strategie sind beschrieben.",
      ],
    ],
    diagram: {
      title: "Vom Ziel zur Maßnahme",
      layout: "flow",
      parts: [
        ["Strategische Ebene", "3 bis 10 Jahre", "Märkte, SGE, Wettbewerbsvorteil", "Die Unternehmensleitung legt fest, wo und womit das Unternehmen gewinnen will."],
        ["Taktische Ebene", "etwa ein Jahr", "Zielgruppen, Budgets", "Aus der Strategie werden Jahresziele und Budgets für jede Geschäftseinheit."],
        ["Operative Ebene", "Wochen bis Monate", "Marketing-Mix", "Produkt-, Preis-, Vertriebs- und Werbemaßnahmen setzen die Ziele um."],
      ],
    },
  }),
  lesson({
    id: "mk-erfolgsfaktoren",
    stage: "mk",
    plans: ["neu"],
    title: "Marktattraktivität und Wettbewerbsvorteil",
    intro: "Ein guter Markt nützt wenig, wenn andere dort besser sind. Und der beste Anbieter verdient wenig auf einem sterbenden Markt.",
    text: [
      "Der Erfolg einer Geschäftseinheit hängt von zwei Fragen ab. Die Marktattraktivität fragt: Lohnt sich dieser Markt? Einflussfaktoren sind Marktgröße, Marktwachstum, Zahl und Stärke der Wettbewerber, Spielräume bei den Preisen und gesetzliche Regeln. Auch ESG-Kriterien (Umwelt, Soziales, Unternehmensführung) zählen dazu: Die europäischen Berichtsstandards ESRS verlangen von berichtspflichtigen Unternehmen Angaben zur Nachhaltigkeit. Das kann Märkte für sparsame Produkte öffnen und andere unattraktiver machen. Das einzelne Unternehmen kann die Marktattraktivität kaum beeinflussen.",
      "Der Wettbewerbsvorteil fragt: Sind wir auf diesem Markt besser als andere? Er hängt vom eigenen Unternehmen ab: relativer Marktanteil, Wachstumsraten der SGE, Rentabilität, Kostenvorteile, Qualifikation der Beschäftigten. Der relative Marktanteil vergleicht den eigenen Marktanteil mit dem des stärksten Konkurrenten. Über 1 ist man Marktführer. Wer viel verkauft, sammelt Erfahrung und kann oft günstiger produzieren.",
    ],
    example:
      "Die Isarwerk AG hält bei E-Lastenrädern 18 % Marktanteil, der stärkste Konkurrent 24 %. Relativer Marktanteil = 18 / 24 = 0,75. Bei Kinderrädern sind es 30 % gegen 20 %, also 1,5. Der Lastenradmarkt wächst im Beispiel um 14 % im Jahr, der Kinderradmarkt gar nicht: attraktiver Markt mit Rückstand, unattraktiver Markt mit Vorsprung.",
    takeaway:
      "Marktattraktivität beschreibt den Markt und ist kaum beeinflussbar. Der Wettbewerbsvorteil beschreibt die eigene Stärke im Vergleich zum stärksten Konkurrenten und lässt sich gestalten.",
    sources: ["lp-bwl", "esg", "csrd"],
    quiz: [
      "Welche Größe gehört zum Wettbewerbsvorteil und nicht zur Marktattraktivität?",
      "Der relative Marktanteil",
      "Das Marktwachstum",
      "Die Zahl der Konkurrenten",
      "Der relative Marktanteil vergleicht das eigene Unternehmen mit dem stärksten Konkurrenten. Wachstum und Zahl der Anbieter beschreiben den Markt.",
    ],
    sort: {
      instruction: "Ordne die Einflussfaktoren zu.",
      categories: ["Marktattraktivität", "Wettbewerbsvorteil"],
      cases: [
        ["Strengere Abgasregeln machen Lastenräder für Lieferdienste interessant.", 0, "Eine gesetzliche Regel verändert den ganzen Markt."],
        ["Die eigene Werkstatt baut Akkus 12 % günstiger als die Konkurrenz.", 1, "Ein Kostenvorteil des Unternehmens."],
        ["Vier starke Konzerne liefern sich einen Preiskampf.", 0, "Zahl und Stärke der Wettbewerber prägen den Markt."],
        ["Alle Beschäftigten im Service sind zertifiziert.", 1, "Qualifikation ist eine eigene Stärke."],
        ["Kundinnen und Kunden zahlen für Qualität gern mehr.", 0, "Es gibt Preisspielraum auf dem Markt."],
      ],
    },
    tasks: [
      [
        "Beschreibe, wie sich eine neue gesetzliche Pflicht zu reparierbaren Akkus auf die Marktattraktivität und auf den Wettbewerbsvorteil eines Herstellers auswirken kann.",
        "Wer muss die Regel einhalten, und was kostet das?",
        "Wer ist im Vorteil, wenn er schon vorbereitet ist?",
        "Die Pflicht trifft alle Anbieter. Der Markt kann unattraktiver werden, weil Entwicklung und Nachweise Geld kosten; er kann aber auch wachsen, wenn haltbare Räder mehr Vertrauen schaffen. Ein Hersteller, dessen Akkus bereits zerlegbar sind, hat einen Wettbewerbsvorteil: Er muss nicht umbauen und kann sofort liefern, während andere ihre Konstruktion ändern. Dieselbe Regel kann also den Markt belasten und einzelnen Anbietern nützen.",
        "Beide Größen sind getrennt behandelt.",
        "Die Wirkung auf den Markt ist begründet.",
        "Der Vorteil des vorbereiteten Anbieters ist erklärt.",
      ],
      [
        "Ein Unternehmen hat auf einem schrumpfenden Markt einen relativen Marktanteil von 2,4. Beurteile seine Lage.",
        "Was bedeutet der Wert 2,4?",
        "Wie sieht die Zukunft des Marktes aus, und was folgt für das Geld, das hier verdient wird?",
        "Das Unternehmen ist klarer Marktführer: Sein Marktanteil ist 2,4-mal so groß wie der des stärksten Konkurrenten. Wahrscheinlich hat es Kosten- und Erfahrungsvorteile und verdient zurzeit gut. Da der Markt schrumpft, lohnen sich große Investitionen dort aber kaum. Sinnvoll ist, die Gewinne abzuschöpfen und in eine Geschäftseinheit auf einem wachsenden Markt zu stecken. Steigen Konkurrenten aus, kann der Marktführer den Rest des Marktes noch lange bedienen.",
        "Der relative Marktanteil ist richtig gedeutet.",
        "Gegenwärtige Stärke und künftige Schwäche sind getrennt.",
        "Eine passende Folgerung ist begründet.",
      ],
    ],
    diagram: {
      title: "Zwei Fragen an jede Geschäftseinheit",
      layout: "cards",
      parts: [
        ["Marktattraktivität", "Lohnt sich der Markt?", "Größe, Wachstum, Regeln, ESG", "Faktoren von außen. Das einzelne Unternehmen muss sich darauf einstellen."],
        ["Wettbewerbsvorteil", "Sind wir besser?", "Kosten, Qualifikation, Rentabilität", "Faktoren von innen. Sie lassen sich durch Investitionen und gute Führung verändern."],
        ["Relativer Marktanteil", "18 % / 24 % = 0,75", "eigener / stärkster Konkurrent", "Unter 1 ist ein anderer Marktführer, über 1 man selbst."],
      ],
    },
  }),
  lesson({
    id: "mk-scoring",
    stage: "mk",
    plans: ["neu"],
    title: "Von der SWOT-Analyse zum Scoring-Modell und Portfolio",
    intro: "Aus vielen Eindrücken werden zwei Zahlen und ein Punkt auf der Landkarte der Geschäftseinheiten.",
    text: [
      "Die SWOT-Analyse sammelt Stärken und Schwächen des Unternehmens sowie Chancen und Risiken des Marktes. Ein Scoring-Modell macht daraus vergleichbare Zahlen: Du wählst Kriterien, gewichtest sie so, dass die Gewichte zusammen 100 % ergeben, vergibst Punkte (hier 0 bis 10) und multiplizierst. Chancen und Risiken führen zu Kriterien der Marktattraktivität, Stärken und Schwächen zu Kriterien des Wettbewerbsvorteils. So entstehen je SGE zwei Punktwerte.",
      "Im Marktattraktivität-/Wettbewerbsvorteil-Portfolio trägst du den Wettbewerbsvorteil nach rechts und die Marktattraktivität nach oben auf. Jede SGE ist ein Punkt oder ein Kreis, dessen Größe den Umsatz zeigt. Eine Tabellenkalkulation hilft: Verknüpfe Gewichte, Punkte und Summe mit Formeln, dann siehst du sofort, wie empfindlich das Ergebnis auf andere Gewichte reagiert. Punkte und Gewichte sind Urteile von Menschen. Sie sollten im Team begründet und dokumentiert werden.",
    ],
    example:
      "SGE E-Lastenräder, Marktattraktivität: Wachstum 40 % · 9 Punkte + Größe 35 % · 6 + ESG-Chancen 25 % · 8 = 3,6 + 2,1 + 2,0 = 7,7. Wettbewerbsvorteil: relativer Marktanteil 50 % · 5 + Kosten 30 % · 4 + Qualifikation 20 % · 8 = 2,5 + 1,2 + 1,6 = 5,3. Der Punkt liegt oben in der Mitte des Portfolios.",
    takeaway:
      "Scoring: Kriterien wählen, gewichten (Summe 100 %), bewerten, gewichtete Punkte addieren. Chancen und Risiken führen zur Marktattraktivität, Stärken und Schwächen zum Wettbewerbsvorteil.",
    sources: ["lp-bwl", "esg", "csrd"],
    quiz: [
      "Das Gewicht des Kriteriums Marktwachstum wird erhöht. Was muss dann geschehen?",
      "Mindestens ein anderes Gewicht muss sinken.",
      "Alle Punkte müssen neu vergeben werden.",
      "Der Punktwert muss steigen.",
      "Die Gewichte ergeben zusammen 100 %. Ob der Punktwert steigt oder sinkt, hängt davon ab, ob das Wachstum besser bewertet ist als die anderen Kriterien.",
    ],
    sort: {
      instruction: "Ordne den Befund der Isarwerk AG in die SWOT-Analyse ein.",
      categories: ["Stärke", "Schwäche", "Chance", "Risiko"],
      cases: [
        ["Städte bauen Radwege aus.", 2, "Eine günstige Entwicklung von außen."],
        ["Der Onlineshop ist veraltet.", 1, "Ein Nachteil im eigenen Unternehmen."],
        ["Das Werkstattnetz ist dichter als das der Konkurrenz.", 0, "Ein eigener Vorteil."],
        ["Ein Konzern aus dem Ausland kündigt Billigmodelle an.", 3, "Eine Bedrohung von außen."],
        ["Die Entwicklungsabteilung hält mehrere Patente.", 0, "Ein eigener Vorteil."],
      ],
    },
    tasks: [
      [
        "Erkläre, wie du aus der SWOT-Analyse eines Fahrradherstellers Kriterien für ein Scoring-Modell gewinnst. Nenne je zwei Kriterien für beide Achsen.",
        "Was kommt von außen, was von innen?",
        "Wie legst du die Gewichte fest?",
        "Ich übersetze Chancen und Risiken in Kriterien der Marktattraktivität, zum Beispiel Marktwachstum durch neue Radwege und Stärke der Konkurrenz durch Billiganbieter. Aus Stärken und Schwächen werden Kriterien des Wettbewerbsvorteils, etwa Dichte des Werkstattnetzes und Qualität des Onlineshops. Dann gewichte ich nach Bedeutung für den Erfolg, sodass jede Achse 100 % ergibt, und halte die Begründung fest.",
        "Die Zuordnung außen und innen stimmt.",
        "Je Achse sind zwei Kriterien genannt.",
        "Das Vorgehen beim Gewichten ist beschrieben.",
      ],
      [
        "Die Leiterin der SGE Rennräder schlägt vor, das Gewicht der Qualifikation von 20 % auf 60 % zu erhöhen, weil ihr Team dort 10 Punkte hat. Beurteile den Vorschlag.",
        "Welches Interesse hat sie?",
        "Wie lassen sich Gewichte objektiver festlegen?",
        "Der Vorschlag verschiebt das Ergebnis zugunsten ihrer eigenen SGE. Gewichte sollen aber ausdrücken, wie wichtig ein Kriterium für den Erfolg ist, nicht, wo man gut abschneidet. 60 % würden Marktanteil und Kosten fast bedeutungslos machen. Besser ist es, die Gewichte festzulegen, bevor Punkte vergeben werden, gemeinsam mit anderen Bereichen und für alle SGE gleich. Zusätzlich zeigt eine Rechnung mit verschiedenen Gewichten, ob sich die Position im Portfolio überhaupt ändert.",
        "Der Interessenkonflikt ist erkannt.",
        "Die Aufgabe der Gewichte ist erklärt.",
        "Ein besseres Verfahren ist vorgeschlagen.",
      ],
    ],
    diagram: {
      title: "Vom Befund zum Punkt im Portfolio",
      layout: "flow",
      parts: [
        ["SWOT", "sammeln", "innen und außen", "Stärken und Schwächen des Unternehmens, Chancen und Risiken des Marktes."],
        ["Scoring", "bewerten", "Gewicht · Punkte", "Jede Achse bekommt gewichtete Kriterien. Das Ergebnis ist ein Punktwert je SGE und Achse."],
        ["Portfolio", "einordnen", "7,7 / 5,3", "Beide Punktwerte bestimmen die Lage der SGE. Daraus folgt die Normstrategie."],
      ],
    },
    lab: "portfolio",
    practice: "portfolio",
  }),
  lesson({
    id: "mk-normstrategien",
    stage: "mk",
    plans: ["neu"],
    title: "Normstrategien für Geschäftseinheiten",
    intro: "Nicht jede Geschäftseinheit kann wachsen. Das Portfolio hilft, das knappe Geld zu verteilen.",
    text: [
      "Das Portfolio hat neun Felder und drei Zonen. In der Zone mit hoher Attraktivität und hohem Vorteil gelten Investitions- und Wachstumsstrategien: Marktanteile ausbauen, Kapazität schaffen, Vorsprung sichern. In der Diagonale gelten selektive Strategien: genau prüfen, ob man gezielt investiert, die Stellung hält oder sich auf eine Nische konzentriert. In der Zone mit geringer Attraktivität und geringem Vorteil gelten Abschöpfungs- und Desinvestitionsstrategien: noch Geld verdienen, nicht mehr viel investieren, verkaufen oder schließen.",
      "Wichtig ist der Blick auf das ganze Unternehmen. Einheiten, die Geld abwerfen, finanzieren Einheiten, die Geld brauchen. Ein Unternehmen nur aus Wachstumsfeldern hätte zu wenig Liquidität, eines nur aus Abschöpfungsfeldern keine Zukunft. Ein ausgewogenes Portfolio verteilt auch das Risiko. Die Normstrategie ist ein Vorschlag. Dagegen können Gründe sprechen: Eine schwache SGE liefert vielleicht wichtige Teile für eine starke, oder eine Schließung kostet viele Arbeitsplätze.",
    ],
    example:
      "Die Isarwerk AG hat drei SGE: E-Lastenräder (oben Mitte) → wachsen und investieren. Kinderräder (unten rechts) → selektiv: Stellung halten, wenig investieren, Überschüsse abführen. Damenräder aus Stahl (unten links) → abschöpfen und auslaufen lassen. Die Überschüsse der Kinderräder finanzieren die Lastenräder.",
    takeaway:
      "Hohe Attraktivität und hoher Vorteil: investieren und wachsen. Mittlere Lage: selektiv entscheiden. Geringe Attraktivität und geringer Vorteil: abschöpfen oder desinvestieren. Maßgeblich ist das ausgewogene Gesamtportfolio.",
    sources: ["lp-bwl", "bpb"],
    quiz: [
      "Eine SGE hat geringe Marktattraktivität und einen geringen Wettbewerbsvorteil. Welche Normstrategie passt?",
      "Abschöpfen oder desinvestieren",
      "Stark investieren, um aufzuholen",
      "Marktanteil um jeden Preis ausbauen",
      "Der Markt lohnt sich kaum, und andere sind stärker. Zusätzliches Geld wäre in einer anderen Einheit besser angelegt.",
    ],
    sort: {
      instruction: "Welche Strategiegruppe verfolgt die Maßnahme?",
      categories: ["Investition und Wachstum", "Selektiv", "Abschöpfung und Desinvestition"],
      cases: [
        ["Neue Montagehalle für E-Lastenräder bauen", 0, "Kapazität für einen wachsenden Markt."],
        ["Ersatzteile teurer verkaufen und die Entwicklung einstellen", 2, "Geld entnehmen, nicht mehr erneuern."],
        ["Nur die Nische „Räder für Kindergärten“ gezielt fördern", 1, "Auswahl eines lohnenden Teils."],
        ["Die Marke an einen Konkurrenten verkaufen", 2, "Das ist Desinvestition."],
        ["Einen kleineren Konkurrenten im Wachstumsmarkt übernehmen", 0, "Der Marktanteil wird ausgebaut."],
      ],
    },
    tasks: [
      [
        "Erkläre, warum ein Unternehmen nicht alle Geschäftseinheiten gleichzeitig ausbauen sollte.",
        "Woher kommt das Geld für Investitionen?",
        "Was geschieht, wenn Mittel gleichmäßig verteilt werden?",
        "Geld, Personal und Aufmerksamkeit der Leitung sind knapp. Verteilt man sie gleichmäßig, bekommt die aussichtsreiche Einheit zu wenig, um Marktführer zu werden, und die schwache Einheit verbraucht Mittel ohne Aussicht auf Erfolg. Einheiten mit stabiler Stellung auf reifen Märkten sollten Überschüsse liefern, die in wachsende Einheiten fließen. So bleibt das Unternehmen zahlungsfähig und sichert seine Zukunft.",
        "Die Knappheit der Mittel ist genannt.",
        "Die Finanzierung zwischen den Einheiten ist erklärt.",
        "Die Folge einer gleichmäßigen Verteilung ist beschrieben.",
      ],
      [
        "Für die SGE „Damenräder aus Stahl“ schlägt das Portfolio Desinvestition vor. Dort arbeiten 45 Menschen, und das Werk fertigt auch Rahmen für die Lastenräder. Beurteile, ob die Normstrategie umgesetzt werden sollte.",
        "Welche Verbindungen zwischen den Einheiten bestehen?",
        "Welche sozialen Folgen und Alternativen gibt es?",
        "Die Lage im Portfolio spricht für den Ausstieg, weil Markt und Stellung schwach sind. Eine sofortige Schließung wäre aber falsch: Das Werk liefert Rahmen für die wichtigste Einheit, und 45 Arbeitsplätze sowie Fachwissen gingen verloren. Ich würde die Produktion der Stahlräder schrittweise auslaufen lassen und das Werk auf Rahmen für Lastenräder umstellen. Beschäftigte können umgeschult werden. So folgt das Unternehmen der Normstrategie, ohne ihre Nebenfolgen zu übersehen.",
        "Die Normstrategie ist richtig begründet.",
        "Verflechtungen und soziale Folgen sind einbezogen.",
        "Eine eigene, differenzierte Lösung liegt vor.",
      ],
    ],
    diagram: {
      title: "Neun Felder, drei Zonen",
      layout: "grid",
      xAxis: "Wettbewerbsvorteil",
      yAxis: "Marktattraktivität",
      parts: [
        ["Wachstumszone", "investieren", "oben rechts", "Hohe Attraktivität trifft auf eigene Stärke. Hier entsteht der künftige Erfolg, hier wird Geld gebraucht."],
        ["Selektive Zone", "auswählen", "Diagonale", "Entweder Stellung halten und Überschüsse nutzen oder gezielt aufholen. Beides gleichzeitig überfordert die Mittel."],
        ["Abschöpfungszone", "ernten oder aussteigen", "unten links", "Kein neues Geld mehr hineinstecken. Überschüsse entnehmen, verkaufen oder auslaufen lassen."],
      ],
    },
    lab: "portfolio",
  }),
  lesson({
    id: "mk-marketingkonzept",
    stage: "mk",
    plans: ["neu"],
    title: "Ein Marketingkonzept mit vier Instrumenten",
    intro: "Aus der Strategie wird ein Plan: Was bieten wir an, zu welchen Bedingungen, wo und wie reden wir darüber?",
    text: [
      "Der Marketing-Mix kombiniert vier Instrumente. Die Produktpolitik gestaltet Qualität, Varianten, Service und Verpackung. Die Kontrahierungspolitik regelt Preis, Rabatt, Skonto, Liefer- und Zahlungsbedingungen. Die Distributionspolitik legt fest, wie die Ware zur Kundschaft kommt: direkt, über Händler, online. Die Kommunikationspolitik umfasst Werbung, Verkaufsförderung, Öffentlichkeitsarbeit und persönlichen Verkauf.",
      "Ein Konzept ist mehr als eine Liste. Es folgt einer Reihenfolge: Ausgangslage aus dem Portfolio, Ziel (messbar und mit Termin), Zielgruppe, Maßnahmen aus allen vier Instrumenten, Budget, Kontrolle. Die Instrumente müssen zueinander passen. Ein hoher Preis verlangt Qualität, beratende Händler und eine glaubwürdige Kommunikation. Passt ein Baustein nicht, verliert das ganze Konzept an Wirkung. Im Unterricht entwickelt ihr euer Konzept gemeinsam und präsentiert es vor einer Zielgruppe, etwa einer gedachten Geschäftsleitung.",
    ],
    example:
      "SGE E-Lastenräder, Wachstumsstrategie. Ziel: 2.000 verkaufte Räder in zwölf Monaten statt 1.400. Zielgruppe: Handwerksbetriebe in Städten. Produkt: Koffermodul und 24-Stunden-Reparatur. Kontrahierung: Monatsrate inklusive Wartung. Distribution: Probefahrten bei 40 Fachhändlern. Kommunikation: Videos von Betrieben, die umgestiegen sind. Kontrolle: Verkäufe und Probefahrten je Monat.",
    takeaway:
      "Ein Marketingkonzept verbindet Ausgangslage, messbares Ziel, Zielgruppe, vier aufeinander abgestimmte Instrumente, Budget und Kontrolle. Die Maßnahmen folgen der Normstrategie.",
    sources: ["lp-bwl", "bpb"],
    quiz: [
      "Zu welchem Instrument gehört ein Zahlungsziel von 60 Tagen?",
      "Kontrahierungspolitik",
      "Distributionspolitik",
      "Produktpolitik",
      "Die Kontrahierungspolitik umfasst alle Vertragsbedingungen, also neben dem Preis auch Rabatte, Skonto, Lieferung und Zahlung.",
    ],
    sort: {
      instruction: "Welchem Instrument gehört die Maßnahme an?",
      categories: ["Produktpolitik", "Kontrahierungspolitik", "Distributionspolitik", "Kommunikationspolitik"],
      cases: [
        ["Fünf Jahre Garantie auf den Akku", 0, "Eine Leistung, die zum Produkt gehört."],
        ["Mengenrabatt ab zehn Rädern", 1, "Eine Vertragsbedingung."],
        ["Auslieferung über ein Netz regionaler Lager", 2, "Der Weg der Ware zur Kundschaft."],
        ["Stand auf der Handwerksmesse", 3, "Information und Werbung."],
        ["Verkauf nur über zertifizierte Werkstätten", 2, "Die Wahl des Absatzwegs."],
      ],
    },
    tasks: [
      [
        "Entwirf für eine Geschäftseinheit deiner Wahl je eine Maßnahme aus allen vier Instrumenten und zeige, dass sie zueinander passen.",
        "Lege zuerst Zielgruppe und Ziel fest.",
        "Prüfe Preis, Qualität und Absatzweg auf Widersprüche.",
        "SGE: reparierte Gebrauchträder für Studierende; Ziel: 300 Verkäufe in einem Semester. Produkt: geprüfte Räder mit einem Jahr Garantie. Kontrahierung: fester Preis von 180 € mit Rückkauf für 80 €. Distribution: Verkauf auf dem Campus am Semesterbeginn. Kommunikation: Aushänge und Beiträge der Fachschaften. Alles passt zusammen, denn die Zielgruppe hat wenig Geld, ist am Campus erreichbar und braucht die Sicherheit einer Garantie.",
        "Ziel und Zielgruppe sind festgelegt.",
        "Alle vier Instrumente sind richtig zugeordnet.",
        "Die Abstimmung untereinander ist begründet.",
      ],
      [
        "Ein Anbieter hochwertiger Rennräder (4.500 €) will schneller wachsen und plant: 30 % Dauerrabatt, Verkauf im Lebensmitteldiscount, Werbung mit „Profiqualität“. Prüfe das Konzept und schlage Änderungen vor.",
        "Welche Bausteine widersprechen sich?",
        "Was bedeutet das für Marge und Markenbild?",
        "Die Bausteine passen nicht zusammen. Profiqualität und 4.500 € verlangen Beratung, Anpassung und Service; ein Discounter bietet das nicht. Ein Dauerrabatt von 30 % zerstört das Bild einer hochwertigen Marke und den größten Teil der Spanne. Ich würde den Preis halten, statt des Rabatts eine Vermessung und eine kostenlose Erstinspektion anbieten, den Absatz über ausgewählte Fachhändler und Testtage ausbauen und mit Vereinen werben. Das Wachstum ist langsamer, aber glaubwürdig und rentabel.",
        "Mindestens zwei Widersprüche sind erläutert.",
        "Wirkungen auf Marge und Image sind genannt.",
        "Die Alternative umfasst mehrere Instrumente.",
      ],
    ],
    diagram: {
      title: "Wie ein Konzept entsteht",
      layout: "flow",
      parts: [
        ["Ausgangslage und Ziel", "1.400 → 2.000 Räder", "Portfolio, Zielgruppe, Termin", "Ohne messbares Ziel lässt sich der Erfolg nicht prüfen."],
        ["Vier Instrumente", "aufeinander abgestimmt", "Produkt, Vertrag, Weg, Wort", "Alle Maßnahmen wenden sich an dieselbe Zielgruppe und stützen dieselbe Botschaft."],
        ["Budget und Kontrolle", "monatlich prüfen", "Soll-Ist-Vergleich", "Weicht das Ergebnis ab, werden Maßnahmen angepasst."],
      ],
    },
  }),
  lesson({
    id: "mk-verantwortung",
    stage: "mk",
    plans: ["neu"],
    title: "Folgen des Marketings für Mensch, Umwelt und Gesellschaft",
    intro: "Werbung verändert, was Menschen wollen. Dafür tragen Unternehmen Verantwortung.",
    text: [
      "Marketing nützt vielen: Es informiert über Angebote, finanziert Medien, schafft Arbeitsplätze und kann gute Ideen bekannt machen. Es kann aber auch schaden. Einzelne geraten durch Ratenkäufe und künstlichen Zeitdruck in Schulden, junge Menschen vergleichen sich mit bearbeiteten Bildern, Daten werden gesammelt, ohne dass es auffällt. Für die Umwelt zählt, ob Produkte lange halten oder ob ständig neue Modelle den Verbrauch antreiben.",
      "Um Folgen zu diskutieren, hilft der Blick aus mehreren Perspektiven: Konsumentin, Beschäftigter, Unternehmen, Staat. Was für den einen ein Vorteil ist, kann für andere eine Last sein. Grenzen setzt das Recht: Irreführende und aggressive Werbung ist nach dem UWG verboten. Eine Umweltaussage über die Zukunft wie „bis 2040 klimaneutral“ ist gegenüber Verbrauchern irreführend, wenn kein überprüfbarer Umsetzungsplan dahintersteht. Viele Fragen bleiben aber moralisch: Was ist erlaubt und trotzdem nicht in Ordnung?",
    ],
    example:
      "Eine Modekette bringt jede Woche eine neue Kollektion. Konsumentin: große Auswahl, niedrige Preise, aber Kaufdruck. Beschäftigte in der Näherei: Arbeit, aber hoher Zeitdruck. Unternehmen: hoher Umsatz, Risiko für den Ruf. Gesellschaft: mehr Abfall und Wasserverbrauch. Eine Alternative: weniger Kollektionen, Reparaturservice, Angaben zur Haltbarkeit.",
    takeaway:
      "Beurteile Marketing nach Folgen für den Einzelnen, die Umwelt und die Gesellschaft, aus mehreren Perspektiven. Recht setzt die Mindestgrenze, Verantwortung beginnt früher.",
    sources: ["uwg5", "esg", "vz"],
    quiz: [
      "Ein Händler wirbt mit „Ab 2035 klimaneutral“, hat aber keinen Plan veröffentlicht. Wie ist das nach § 5 UWG einzuordnen?",
      "Als irreführende Umweltaussage über die künftige Umweltleistung",
      "Als erlaubte Meinungsäußerung",
      "Als zulässig, weil das Jahr in der Zukunft liegt",
      "§ 5 Abs. 3 Nr. 4 UWG verlangt klare, öffentlich einsehbare und überprüfbare Verpflichtungen mit einem realistischen Umsetzungsplan.",
    ],
    sort: {
      instruction: "Auf wen wirkt die Folge zuerst?",
      categories: ["Einzelne Person", "Umwelt", "Gesellschaft"],
      cases: [
        ["Ein Jugendlicher verschuldet sich durch Ratenkäufe.", 0, "Die unmittelbare Folge trifft ihn selbst."],
        ["Kurzlebige Geräte erhöhen die Menge an Elektroschrott.", 1, "Rohstoffe gehen verloren, Schadstoffe fallen an."],
        ["Werbung zeigt Berufe nur mit einem Geschlecht und verfestigt Rollenbilder.", 2, "Das prägt Vorstellungen vieler Menschen."],
        ["Werbeeinnahmen finanzieren eine kostenlose Nachrichtenseite.", 2, "Viele erhalten Zugang zu Information."],
        ["Eine Kampagne für Mehrwegbecher senkt den Müll.", 1, "Auch positive Umweltfolgen sind möglich."],
      ],
    },
    tasks: [
      [
        "Beschreibe eine Werbung, die dich selbst schon zu einem Kauf bewegt hat. Untersuche, mit welchem Mittel sie gewirkt hat und ob du das heute gut findest.",
        "War es Information, Gefühl, Zeitdruck oder ein Vorbild?",
        "Hättest du das Produkt ohne die Werbung gekauft?",
        "Ein Onlineshop zeigte mir „Nur noch 2 Stück, 14 Personen sehen sich das gerade an“. Ich kaufte die Schuhe sofort, obwohl ich noch vergleichen wollte. Gewirkt hat künstliche Knappheit: Ich hatte Angst, etwas zu verpassen. Heute finde ich das fragwürdig, weil ich nicht prüfen konnte, ob die Angabe stimmt. Ich lege Artikel jetzt einen Tag in die Merkliste und entscheide dann.",
        "Das eingesetzte Mittel ist benannt.",
        "Die Wirkung auf die eigene Entscheidung ist beschrieben.",
        "Es folgt eine begründete eigene Bewertung.",
      ],
      [
        "Diskutiere, ob Werbung für stark zuckerhaltige Lebensmittel, die sich an Kinder richtet, verboten werden sollte. Nimm mindestens drei Perspektiven ein.",
        "Denke an Kinder und Eltern, Hersteller, Beschäftigte, Staat und Krankenkassen.",
        "Gibt es mildere Mittel als ein Verbot?",
        "Aus Sicht der Kinder spricht viel für ein Verbot, denn sie können Werbung schlecht durchschauen. Eltern würden entlastet. Der Staat und die Krankenkassen haben ein Interesse an weniger ernährungsbedingten Krankheiten. Hersteller verlieren Umsatz und berufen sich auf ihre unternehmerische Freiheit; Beschäftigte in Werbung und Produktion könnten betroffen sein. Mildere Mittel wären Sendezeitgrenzen oder klare Kennzeichnung. Ich halte ein Verbot für Werbung, die sich gezielt an Kinder richtet, für angemessen, weil der Schutz der Schwächeren hier schwerer wiegt und Werbung für Erwachsene möglich bleibt.",
        "Drei Perspektiven sind sachlich dargestellt.",
        "Eine mildere Alternative ist geprüft.",
        "Das Urteil wägt Freiheit und Schutz ab.",
      ],
    ],
    diagram: {
      title: "Drei Ebenen der Wirkung",
      layout: "cards",
      parts: [
        ["Einzelne Person", "Information oder Druck", "Kaufverhalten, Selbstbild, Daten", "Werbung kann beim Vergleichen helfen oder gezielt Schwächen ausnutzen."],
        ["Umwelt", "Haltbarkeit oder Abfall", "Rohstoffe, Energie, Müll", "Marketing kann Reparatur und Mehrweg fördern oder ständig neuen Verbrauch erzeugen."],
        ["Gesellschaft", "Vorbilder und Regeln", "Medien, Rollenbilder, Recht", "Werbung finanziert Medien und prägt Vorstellungen. Das Recht setzt Grenzen."],
      ],
    },
  }),
];
