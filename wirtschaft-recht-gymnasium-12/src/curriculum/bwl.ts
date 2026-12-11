import { advanced, bwl, defineLesson as lesson } from "./lesson";

export const BWL = [
  lesson("unternehmensziele", {
    title: "Unternehmensziele und Stakeholder",
    places: bwl("1.1"),
    hook: "Eine Fahrradwerkstatt will wachsen und zugleich faire Arbeit und kurze Lieferwege sichern. Wie passen diese Ziele zusammen?",
    explanation: [
      "Ökonomische Ziele betreffen zum Beispiel Gewinn und Zahlungsfähigkeit. Ökologische Ziele betreffen Ressourcen und Emissionen, soziale Ziele Arbeitsbedingungen und ethische Ziele etwa den Verzicht auf ausbeuterische Lieferketten.",
      "Eigentümer, Beschäftigte, Kunden, Lieferanten und Anwohner sind Stakeholder. Zwei Ziele können sich unterstützen, behindern oder unabhängig sein. Die Beziehung hängt vom Zeitraum und von der konkreten Maßnahme ab.",
    ],
    example:
      "Eine energiesparende Anlage kostet heute Geld, senkt aber künftig Stromverbrauch und laufende Kosten. Investitionsausgabe und kurzfristige Liquidität stehen unter Druck, Klimaschutz und langfristige Wirtschaftlichkeit können sich ergänzen.",
    terms: [
      ["Zielkonflikt", "Die Verfolgung eines Ziels erschwert ein anderes."],
      ["Zielharmonie", "Eine Maßnahme trägt zugleich zu mehreren Zielen bei."],
    ],
    takeaway: "Benenne Stakeholder, Zielbeziehung und Zeitraum, bevor du eine Entscheidung bewertest.",
    diagram: [
      "Von der Maßnahme zum Urteil",
      "Betroffene bestimmen",
      "Ziele vergleichen",
      "Kurz- und Langfristfolgen abwägen",
    ],
    check: [
      "Wann liegt Zielharmonie vor?",
      "Wenn eine Maßnahme zwei Ziele zugleich fördert.",
      "Wenn Ziele von zwei Gruppen stammen.",
      "Wenn jedes Ziel einen eigenen Zeitraum hat.",
      "Entscheidend ist die Wirkung auf die Ziele.",
    ],
    sort: [
      ["Ökologisch", "Ausschuss und Materialverbrauch senken", "Weniger Ausschuss spart Ressourcen."],
      ["Sozial", "Planbare Schichtzeiten vereinbaren", "Das betrifft die Arbeitsbedingungen."],
      ["Ökonomisch", "Zahlungsfähigkeit sichern", "Fällige Rechnungen sollen bezahlt werden können."],
    ],
    case: [
      "Ein Lieferant legt seine Löhne offen, verlangt jedoch mehr als die Konkurrenz.",
      "Was ist in der Abwägung wichtig?",
      "Fairness und Mehrkosten über mehrere Zeiträume vergleichen.",
      "Den teuersten Anbieter als automatisch nachhaltig bewerten.",
      "Ausschließlich den heutigen Einkaufspreis für die Entscheidung verwenden.",
      "Ein höherer Preis belegt für sich weder faire Löhne noch niedrige Emissionen.",
    ],
    guided: [
      "Erkläre einen Zielkonflikt einer Bäckerei, die auch abends liefern möchte.",
      "Kundschaft gewinnt Flexibilität und der Betrieb zusätzlichen Umsatz. Beschäftigte wollen planbare Arbeitszeiten. Feste freiwillige Spätschichten können den Konflikt abmildern, verursachen aber Zuschläge.",
    ],
    transfer: [
      "Eine Möbelwerkstatt erwägt reparierbare Produkte. Beurteile die Entscheidung aus drei Perspektiven über zwei Zeiträume.",
      "Die Fertigung ist zunächst teurer. Kunden sparen später Ersatzkäufe, die Umwelt profitiert bei längerer Nutzung. Die Werkstatt kann längerfristig Serviceerlöse erzielen, wenn Nachfrage und Teileversorgung ausreichen.",
    ],
    cues: [
      "Benenne die beteiligten Gruppen und ihre Ziele.",
      "Kennzeichne Konflikt oder Harmonie und die jeweilige Ursache.",
      "Unterscheide kurz- und langfristige Folgen.",
    ],
  }),
  lesson("organisation", {
    title: "Organisation und Wertschöpfung",
    places: advanced("1.1"),
    hook: "Ein Onlineshop bekommt viele Bestellungen. Wer macht was, und warum dauert der Versand trotzdem zu lang?",
    explanation: [
      "Die Aufbauorganisation verteilt Aufgaben, Zuständigkeiten und Weisungsrechte. Die Ablauforganisation ordnet die Schritte eines Prozesses räumlich, zeitlich und sachlich. Ein Organigramm zeigt Zuständigkeiten, ein Prozessplan zeigt Übergaben.",
      "Beschaffung, Produktion und Absatz wirken an der Leistungserstellung mit. Investition und Finanzierung stellen Mittel bereit, die Unternehmensführung koordiniert Entscheidungen. Wertschöpfung ist der Wert der erstellten Leistung abzüglich bezogener Vorleistungen.",
    ],
    example:
      "Ein Betrieb verkauft individuell bedruckte Taschen für insgesamt 10 000 € und kauft Stoff und Druckfarbe für 4 000 € ein. Die vereinfachte Wertschöpfung beträgt 6 000 €. Fehlende Bestandsdaten zwischen Verkauf und Lager verzögern Aufträge.",
    terms: [
      ["Aufbauorganisation", "Wer ist wofür zuständig?"],
      ["Ablauforganisation", "Wann, wo und in welcher Reihenfolge wird gearbeitet?"],
    ],
    takeaway:
      "Ein Kernprozess läuft über Abteilungsgrenzen. Klare Übergaben verbinden Aufbau und Ablauf.",
    diagram: [
      "Kernprozess einer Bestellung",
      "Absatz erfasst den Auftrag",
      "Produktion meldet Fertigstellung",
      "Versand liefert und dokumentiert",
    ],
    check: [
      "Was zeigt ein Prozessplan?",
      "Die Reihenfolge und Übergabe von Arbeitsschritten.",
      "Nur die Weisungsbeziehungen.",
      "Nur den Wert des Eigenkapitals.",
      "Die Aufbauorganisation beantwortet dagegen die Frage nach Zuständigkeiten.",
    ],
    sort: [
      ["Beschaffung", "Angebote für Rohstoffe einholen", "Hier werden Vorleistungen organisiert."],
      ["Produktion", "Rohstoffe zu einem Produkt verarbeiten", "Das ist Teil der Leistungserstellung."],
      [
        "Absatz",
        "Kundengruppen auswählen und Bestellungen gewinnen",
        "Der Absatz bringt die Leistung zum Kunden.",
      ],
    ],
    case: [
      "Zwei Abteilungen buchen dieselbe Lieferung und der Bestand stimmt nicht mehr.",
      "Welche Änderung greift an der Ursache an?",
      "Eine verantwortliche Stelle und einen verbindlichen Buchungsschritt festlegen.",
      "Nur ein neues Organigramm ohne Buchungsregel erstellen.",
      "Beide Abteilungen sollen ihre Buchungen am Monatsende erneut eingeben.",
      "Zuständigkeit und Ablauf müssen zusammen angepasst werden.",
    ],
    guided: [
      "Skizziere einen Bestellprozess vom Auftrag bis zum Versand und benenne eine Übergabe.",
      "Der Vertrieb erfasst Menge und Termin, das Lager reserviert Teile, die Produktion meldet Fertigstellung, der Versand erhält Paket und Lieferdaten. An der ersten Übergabe braucht das Lager eine Bestandsprüfung.",
    ],
    transfer: [
      "Ein Betrieb möchte Reklamationen schneller lösen. Unterscheide Änderungen an Aufbau und Ablauf.",
      "Eine Servicestelle bekommt Entscheidungskompetenz für Standardfälle. Im Ablauf werden Fotos und Kaufbeleg einmal erfasst, die Technik prüft Sonderfälle und meldet das Ergebnis zurück. Eine Bearbeitungsfrist macht die Verbesserung messbar.",
    ],
    cues: [
      "Kennzeichne Ziele und Zuständigkeiten.",
      "Zeige Schritte und Übergaben in zeitlicher Folge.",
      "Begründe eine Konsequenz für Zeit, Fehler oder Wertschöpfung.",
    ],
  }),
  lesson("beschaffung", {
    title: "Beschaffung und Lieferketten",
    places: bwl("1.2"),
    hook: "Ein Hersteller braucht täglich Bauteile. Wie viel Bestand schützt ihn, und wann bindet er unnötig Geld?",
    explanation: [
      "Bei der Einzelbeschaffung bestellst du bei einem konkreten Bedarf. Just-in-time synchronisiert Anlieferung und Fertigung. Vorratsbeschaffung puffert Störungen, bindet aber Kapital und braucht Lagerfläche.",
      "Vergleiche Einkaufspreis, Lagerkosten, Lieferzeit, Ausfallrisiko und Qualität. Soziale, ökologische und ethische Standards prüfst du mit belastbaren Nachweisen, Rückverfolgbarkeit und einem Plan für festgestellte Verstöße. Ein Zertifikat kann ein Indiz sein.",
    ],
    example:
      "Eine Fahrradmontage hält Normschrauben auf Vorrat und bestellt Sonderrahmen einzeln. Für verlässlich verfügbare Serienbauteile kann eine taktgenaue Anlieferung Lagerkosten senken, sofern ein Ausfallplan bereitsteht.",
    terms: [
      [
        "Kapitalbindung",
        "Geld steckt in Beständen und steht vorübergehend für andere Zwecke nicht zur Verfügung.",
      ],
      ["Lieferkette", "Weg vom Rohstoff über Verarbeitung und Transport bis zur Abnahme."],
    ],
    takeaway: "Wähle die Beschaffungsart nach Bedarf, Ausfallrisiko und Standards der Lieferkette.",
    diagram: [
      "Drei Wege zur Beschaffung",
      "Einzelbeschaffung bei konkretem Bedarf",
      "Just-in-time passend zum Takt",
      "Vorrat als Puffer",
    ],
    layout: "comparison",
    check: [
      "Welcher Nachteil wächst typischerweise bei größerem Vorrat?",
      "Kapitalbindung und Lagerbedarf.",
      "Die Abhängigkeit von pünktlicher Anlieferung am selben Tag.",
      "Die Zahl der Bestellungen je Stück zwingend.",
      "Vorräte können Lieferverzögerungen puffern, verursachen aber Kosten.",
    ],
    sort: [
      [
        "Einzelbeschaffung",
        "Spezialmotor für einen bestätigten Sonderauftrag",
        "Ein einzelner Auftrag löst die Bestellung aus.",
      ],
      [
        "Just-in-time",
        "Sitze treffen zur richtigen Schicht direkt am Montageband ein",
        "Anlieferung und Montage sind abgestimmt.",
      ],
      [
        "Vorrat",
        "Schrauben für mehrere Produktionswochen lagern",
        "Der Bestand überbrückt mehrere Bedarfe.",
      ],
    ],
    case: [
      "Ein neuer Lieferant ist günstiger, legt aber keine Arbeitszeitnachweise vor.",
      "Wie gehst du vor?",
      "Nachweise und Abhilfemaßnahmen prüfen, bevor du dauerhaft wechselst.",
      "Aus dem günstigen Preis auf faire Arbeitszeiten schließen.",
      "Den Lieferanten allein nach Lieferzeit und Stückpreis beurteilen.",
      "Der Preis allein belegt keine Einhaltung sozialer Standards.",
    ],
    guided: [
      "Empfiehl für einen Betrieb mit schwankenden Lieferzeiten eine Beschaffungsart für Standardteile.",
      "Ein angemessener Sicherheitsbestand fängt verspätete Lieferungen ab. Seine Kosten sind gegen Stillstandskosten abzuwägen. Verkauf und Lager sollten Bedarf und Mindestbestand regelmäßig prüfen.",
    ],
    transfer: [
      "Eine Schuhmarke will Bestände senken und Überstunden beim Zulieferer vermeiden. Entscheide, wie sie bestellt.",
      "Verlässliche rollierende Bedarfsdaten und realistische Fristen reduzieren Eilaufträge. Ein kleiner Puffer für stark nachgefragte Größen schützt vor Lieferausfällen. Stichproben und Beschwerdekanäle helfen, Arbeitszeitstandards zu prüfen.",
    ],
    cues: [
      "Begründe die Wahl einer Beschaffungsart.",
      "Nenne einen Nachteil oder ein Lieferkettenrisiko.",
      "Gib ein konkretes Kriterium oder eine Gegenmaßnahme an.",
    ],
  }),
  lesson("produktion", {
    title: "Lean Production und flexible Fertigung",
    places: advanced("1.2"),
    hook: "Ein Betrieb möchte kürzere Lieferzeiten und mehr eigene Produktvarianten anbieten.",
    explanation: [
      "Rationalisierung verbessert das Verhältnis von Aufwand zu Leistung. Lean Production verringert Verschwendung, etwa Wartezeiten, unnötige Wege und Nacharbeit. Ein kürzerer Prozess spart erst dann Aufwand, wenn Qualität und Sicherheit erhalten bleiben.",
      "Individualisierung passt Produkte an Kundenwünsche an. Eine Smart Factory vernetzt Maschinen und Bestelldaten, um Varianten mit kürzeren Rüstzeiten zu fertigen. Vernetzung braucht zuverlässige Daten, Wartung und geschulte Beschäftigte.",
    ],
    example:
      "Eine Werkstatt verlegt die Qualitätskontrolle direkt an die Station, an der der Fehler entstehen kann. Statt 20 Minuten Endnacharbeit fällt nur eine kurze Korrektur pro betroffenem Teil an. Ein modularer Rahmen ermöglicht dabei mehrere Ausstattungen.",
    terms: [
      ["Durchlaufzeit", "Zeit vom Start bis zur Fertigstellung einschließlich Wartezeiten."],
      ["Rüstzeit", "Zeit zum Umstellen einer Anlage auf einen anderen Auftrag."],
    ],
    takeaway:
      "Vergleiche Prozessänderungen anhand von Flexibilität, Durchlaufzeit, Qualität und Kosten.",
    diagram: [
      "Werkstückfluss",
      "Material bereitstellen",
      "Bearbeiten und vor Ort prüfen",
      "Varianten montieren und versenden",
    ],
    check: [
      "Was entspricht Lean Production?",
      "Unnötige Wartezeiten und Nacharbeit an ihrer Ursache verringern.",
      "Jeden Puffer entfernen, auch wenn regelmäßig Teile fehlen.",
      "Mehr Varianten ohne Prozessänderung einführen.",
      "Lean prüft, welche Schritte aus Kundensicht Wert schaffen und welche Verschwendung verursachen.",
    ],
    sort: [
      [
        "Qualität",
        "Der Anteil fehlerfreier Teile steigt",
        "Das Ergebnis erfüllt häufiger die Anforderungen.",
      ],
      [
        "Durchlaufzeit",
        "Aufträge warten kürzer vor der Lackierung",
        "Wartezeit gehört zur Durchlaufzeit.",
      ],
      [
        "Flexibilität",
        "Vier Farben lassen sich kurzfristig wechseln",
        "Der Prozess kann leichter auf Varianten reagieren.",
      ],
    ],
    case: [
      "Eine Maschine läuft schneller, davor stauen sich Teile und danach bleibt die Endkontrolle der Engpass.",
      "Welche Messung zeigt den Erfolg für Kunden?",
      "Die Zeit des gesamten Auftrags bis zur Auslieferung.",
      "Nur die Taktzeit der schnelleren Maschine.",
      "Nur die Zahl der Teile vor der Endkontrolle messen.",
      "Die lokale Beschleunigung kann den Gesamtdurchsatz wegen des Engpasses unverändert lassen.",
    ],
    guided: [
      "Vergleiche die Verkürzung der Rüstzeit mit dem Abbau der Endkontrolle.",
      "Kürzeres Rüsten erleichtert kleine Serien; eine gestrichene Kontrolle spart zunächst Zeit, kann aber Fehlerkosten erhöhen. Eingebaute Prüfungen können beides verbessern.",
    ],
    transfer: [
      "Plane eine Betriebserkundung: Wie würdest du prüfen, ob eine digitale Fertigung Durchlaufzeit und Variantenflexibilität verbessert?",
      "Erfasse pro Ablauf Warte-, Rüst- und Bearbeitungszeiten bei vergleichbaren Aufträgen. Vergleiche Fehlerquote und Umrüstwege vor und nach Einführung und frage nach Schulungs- und Wartungskosten.",
    ],
    cues: [
      "Wähle vergleichbare Prozesse und Messgrößen.",
      "Erkläre zumindest einen Wirkungspfad.",
      "Prüfe ein Risiko für Qualität, Zeit, Flexibilität oder Kosten.",
    ],
  }),
  lesson("break-even", {
    title: "Break-even und maximaler Gewinn",
    places: bwl("1.2"),
    hook: "Ein Team entwickelt eine Trinkflasche. Wie viele Flaschen müssen verkauft werden, damit die Idee ihre Kosten deckt?",
    explanation: [
      "Bei konstantem Stückpreis p und variablen Stückkosten kᵥ gilt E = p · x und K = K𝒻 + kᵥ · x. Der Deckungsbeitrag je Stück ist p − kᵥ. Ist er positiv, liegt die rechnerische Gewinnschwelle bei K𝒻 : (p − kᵥ). Bei ganzen Stückzahlen rundest du für Kostendeckung auf.",
      "Der Gewinn E − K steigt bei positivem Deckungsbeitrag bis zur höchsten tatsächlich verkaufbaren Menge. Ändert sich der Preis, ändert sich die Steigung der Erlösgeraden. Geänderte Fixkosten verschieben die Kostengerade.",
    ],
    example:
      "Fixkosten 6 000 €, Preis 35 €, variable Kosten 15 €: Die Gewinnschwelle liegt bei 300 Stück. Bei 500 verkauften Stück beträgt der Gewinn 4 000 €. Sinkt der Preis auf 30 €, steigt die Gewinnschwelle auf 400 Stück.",
    terms: [
      ["Deckungsbeitrag je Stück", "Preis − variable Stückkosten."],
      ["Gewinn", "Erlös − Gesamtkosten."],
    ],
    advanced: {
      title: "Kurz- und langfristige Preisuntergrenze",
      paragraphs: [
        "Kurzfristig deckt ein Preis in Höhe der variablen Stückkosten im einfachen Modell die zusätzlichen variablen Kosten. Langfristig sind bei geplanter Menge auch die Fixkosten zu decken. Konjunktur, Konkurrenz und gesetzliche Auflagen können Preise, Kapazität oder Kosten verändern.",
        "Beispiel: Bei 6 000 € Fixkosten, 15 € variablen Stückkosten und geplantem Absatz von 400 Stück liegt die kurzfristige Preisuntergrenze bei 15 €. Die langfristige liegt bei 15 € + 6 000 € : 400 = 30 €.",
      ],
      terms: [
        { term: "Kurzfristige Preisuntergrenze", text: "Im Modell die variablen Kosten je Stück." },
        {
          term: "Langfristige Preisuntergrenze",
          text: "Variable Stückkosten + Fixkosten : geplante Absatzmenge.",
        },
      ],
    },
    takeaway: "Vergleiche die berechnete Gewinnschwelle mit Kapazität und realistischer Nachfrage.",
    diagram: [
      "Vom Stückpreis zum Gewinn",
      "Variable Stückkosten vom Preis abziehen",
      "Fixkosten durch Stückbeitrag teilen",
      "Schwelle mit erwarteter Absatzmenge vergleichen",
    ],
    check: [
      "Was passiert bei gleichem Preis, wenn die variablen Stückkosten steigen?",
      "Die Gewinnschwelle steigt, solange der Stückbeitrag positiv bleibt.",
      "Die Gewinnschwelle sinkt.",
      "Nur die Steigung der Erlösgeraden ändert sich.",
      "Der Stückbeitrag sinkt, daher sind mehr Stück zur Fixkostendeckung nötig.",
    ],
    sort: [
      [
        "Fixkosten",
        "Hallenmiete bei unveränderter Kapazität",
        "Diese Kosten fallen auch bei null Stück an.",
      ],
      [
        "Variable Stückkosten",
        "Material je hergestellter Flasche",
        "Die Gesamtsumme ändert sich mit der Menge.",
      ],
      ["Erlös", "Verkaufspreis mal verkaufte Menge", "So entsteht der Umsatz im Modell."],
    ],
    case: [
      "Der Stückbeitrag beträgt 8 €, Fixkosten 2 400 €, verkaufbar sind höchstens 250 Stück.",
      "Deckt das Vorhaben seine Kosten?",
      "Nein, es fehlen 400 € am maximal erreichbaren Absatz.",
      "Ja, ein positiver Deckungsbeitrag beweist Gewinn.",
      "Genau, weil der Gewinn auf null sinkt, sobald die Absatzgrenze erreicht ist.",
      "250 · 8 € = 2 000 €, also 400 € weniger als die Fixkosten.",
    ],
    guided: [
      "Berechne die Gewinnschwelle für 4 500 € Fixkosten, 25 € Preis und 10 € variable Stückkosten.",
      "Der Stückbeitrag ist 15 €. Die Gewinnschwelle liegt bei 4 500 € : 15 € = 300 Stück. Darunter ergibt sich Verlust.",
    ],
    transfer: [
      "Ein Betrieb kann höchstens 450 Stück verkaufen. Steigen bei 6 000 € Fixkosten und 35 € Preis die Stückkosten von 15 € auf 23 €, beurteile die Lage.",
      "Der neue Beitrag pro Stück ist 12 €, die neue Schwelle liegt bei 500 Stück. Bei der Absatzgrenze bleiben 600 € ungedeckt. Ein höherer Preis muss auch am Markt durchsetzbar sein.",
    ],
    cues: [
      "Bilde zuerst den Stückdeckungsbeitrag.",
      "Berechne Gewinnschwelle oder Gewinn mit Einheit.",
      "Beziehe Absatzgrenze oder Kostenänderung ins Urteil ein.",
    ],
    lab: "break-even",
    practice: "break-even",
  }),
  lesson("absatz-marktpotenzial", {
    title: "Absatz und Kundengruppen",
    places: bwl("1.2"),
    hook: "Ein Start-up bietet Reparatur-Abos an. Welche Kundschaft lässt sich erreichen und wie entscheidet sich ein Haushalt für ein Abo?",
    explanation: [
      "Marktvolumen ist der tatsächlich realisierte Absatz aller Anbieter in einem bestimmten Gebiet und Zeitraum. Der Marktanteil eines Betriebs ist sein Absatz geteilt durch das Marktvolumen.",
      "Kundengruppen unterscheiden sich in Bedarf, Zahlungsbereitschaft und Erreichbarkeit. Produkt, Preis, Vertriebsweg und Kommunikation sollen zur Gruppe passen. Transparente Bedingungen und zugängliche Vertriebswege können Kundennutzen und Absatz zugleich verbessern.",
    ],
    example:
      "In einer Stadt verkaufen alle Anbieter im Jahr 1 200 Reparatur-Abos. Auf einen Betrieb entfallen 180 Abschlüsse, also 15 %. Der Betrieb prüft eine telefonische Buchung, um Haushalte zu erreichen, die selten online bestellen.",
    terms: [
      ["Marktvolumen", "Tatsächlich realisierter Absatz aller Anbieter in einem bestimmten Markt."],
      ["Marktanteil", "Eigener Absatz : Marktvolumen · 100 %."],
    ],
    advanced: {
      title: "Marktpotenzial schätzen",
      paragraphs: [
        "Das Marktpotenzial schätzt den möglichen Absatz aller Anbieter unter bestimmten Bedingungen. Rechne eine geeignete Befragung auf das abgegrenzte Gebiet und den betrachteten Zeitraum hoch.",
        "Beispiel: In einer Stadt mit 20 000 erreichbaren Haushalten kommen laut einer Modellbefragung 15 % für je ein Abo infrage. Das ergibt ein Marktpotenzial von 3 000 Abos pro Jahr. 1 200 tatsächlich verkaufte Abos sind das Marktvolumen. Prüfe, ob die Befragten die erreichbaren Haushalte gut abbilden.",
      ],
      terms: [{ term: "Marktpotenzial", text: "Unter bestimmten Annahmen möglicher Gesamtabsatz." }],
    },
    takeaway: "Halte Gebiet, Zeitraum, Einheit und Annahmen fest, bevor du Absatzdaten vergleichst.",
    diagram: [
      "Kundschaft erreichen und Wirkung prüfen",
      "Bedarf der Kundengruppe ermitteln",
      "Vertriebsweg passend zum Bedarf wählen",
      "Eigene Abschlüsse und Marktvolumen vergleichen",
    ],
    check: [
      "Wodurch teilst du den eigenen Absatz für den Marktanteil?",
      "Durch den tatsächlichen Absatz aller Anbieter im selben Markt.",
      "Durch die Gesamtzahl der Haushalte.",
      "Durch die geplanten Verkäufe des Betriebs.",
      "Zähler und Nenner müssen sich auf denselben Markt und Zeitraum beziehen.",
    ],
    sort: [
      [
        "Vertriebsweg",
        "Interessierte können telefonisch buchen",
        "Der Betrieb ergänzt den Zugang zum Angebot.",
      ],
      ["Volumen", "Alle Anbieter verkaufen 1 200 Abos", "Das ist der realisierte Gesamtabsatz."],
      ["Eigener Absatz", "Ein Start-up verkauft 180 Abos", "Nur die Verkäufe dieses Betriebs zählen."],
    ],
    case: [
      "Online-Anzeigen erreichen besonders viele junge Menschen. Die Befragung besteht nur aus ihren Rückmeldungen.",
      "Was begrenzt die Hochrechnung?",
      "Die Stichprobe bildet andere Kundengruppen kaum ab.",
      "Eine große Reichweite beseitigt jede Auswahlverzerrung.",
      "Nur die Zahl der Rückmeldungen ist wichtig, ihre Zusammensetzung nicht.",
      "Reichweite und Repräsentativität der Antworten sind verschiedene Dinge.",
    ],
    guided: [
      "Von 500 in der Stadt verkauften Abos stammen 125 von deinem Betrieb. Berechne den Marktanteil.",
      "125 : 500 · 100 % = 25 %. Die Zahl bezieht sich auf den tatsächlichen Stadtmarkt im betrachteten Zeitraum.",
    ],
    transfer: [
      "Ein Betrieb verkauft nur online und will eine ältere Kundengruppe erreichen. Begründe zwei Änderungen und eine Erfolgsmessung.",
      "Eine telefonische Buchung senkt digitale Hürden, schriftliche Preisangaben klären Folgekosten. Vergleiche Abschlussquote und Beschwerden der Zielgruppe vor und nach dem Test.",
    ],
    cues: [
      "Grenze Markt oder Kundengruppe ab.",
      "Ordne Größe oder Vertriebsentscheidung richtig zu.",
      "Benenne eine Annahme oder schlage eine Erfolgsmessung vor.",
    ],
  }),
  lesson("abc-portfolio", {
    title: "ABC-Analyse und Marktportfolio",
    places: advanced("1.2"),
    hook: "Ein Unternehmen hat knappe Zeit für Hunderte Materialien und knappe Mittel für mehrere Produktlinien.",
    explanation: [
      "Die ABC-Analyse sortiert etwa Materialien nach Jahresverbrauchswert: Jahresmenge · Stückpreis. Kumulierte Wertanteile bestimmen die Einteilung. Wenige A-Positionen können einen großen Wertanteil haben. Die Grenzen sind frei begründet festzulegen.",
      "Das Marktwachstums-Marktanteils-Portfolio stellt Wachstum dem relativen Marktanteil gegenüber. Dieser ist der eigene Marktanteil geteilt durch den Anteil des stärksten Konkurrenten. Die vier Felder geben Hinweise auf Investition oder Rückzug. Risiken, Synergien und hohe Umstellungskosten können eine andere Entscheidung begründen.",
    ],
    example:
      "100 Motoren zu 60 € machen 6 000 € Verbrauchswert aus, 1 000 Klemmen zu 1 € nur 1 000 €. Ein Produkt mit 30 % Anteil gegenüber 20 % des stärksten Konkurrenten hat relativen Marktanteil 1,5. Bei hohem Wachstum liegt es im Feld Stars.",
    terms: [
      ["Cash Cows", "Hoher relativer Marktanteil bei niedrigem Marktwachstum."],
      ["Question Marks", "Niedriger relativer Anteil bei hohem Wachstum. Die Strategie ist offen."],
      ["Poor Dogs", "Niedriger relativer Anteil in einem wenig wachsenden Markt."],
    ],
    takeaway:
      "ABC priorisiert Positionen nach Verbrauchswert. Das Portfolio vergleicht strategische Marktpositionen.",
    diagram: [
      "Analyse nach Fragestellung",
      "ABC: Menge · Preis → Wertanteil",
      "Portfolio: relatives Gewicht und Wachstum → Feld",
    ],
    layout: "comparison",
    check: [
      "Warum können kleine Stückzahlen zur A-Gruppe gehören?",
      "Ein hoher Stückpreis kann zu hohem Jahresverbrauchswert führen.",
      "Die ersten Artikel im Alphabet sind A-Artikel.",
      "Die Gruppe folgt immer der höchsten Stückzahl.",
      "Der Verbrauchswert verbindet Menge und Preis.",
    ],
    sort: [
      [
        "Stars",
        "Hoher relativer Anteil in einem stark wachsenden Markt",
        "Wachstum und Anteil sind hoch.",
      ],
      ["Cash Cows", "Hoher relativer Anteil im reifen Markt", "Anteil hoch, Wachstum niedrig."],
      [
        "Question Marks",
        "Kleiner relativer Anteil in einem stark wachsenden Markt",
        "Wachstum hoch, Anteil niedrig.",
      ],
    ],
    case: [
      "Ein günstiger Dichtring gehört zur C-Gruppe, sein Fehlen stoppt aber die Fertigung.",
      "Welche Entscheidung folgt?",
      "Verfügbarkeit extra absichern, obwohl der Verbrauchswert gering ist.",
      "Den Artikel streichen, weil C immer unwichtig bedeutet.",
      "Die Position als A-Artikel einstufen, weil die ABC-Analyse technische Engpässe misst.",
      "Die ABC-Analyse misst Wertanteile, keine technische Kritikalität.",
    ],
    guided: [
      "Berechne die Verbrauchswerte von 50 Pumpen zu 80 € und 400 Kabeln zu 5 € und ordne sie nach Wert.",
      "Pumpen: 4 000 €, Kabel: 2 000 €. Pumpen stehen oben und machen zwei Drittel des gemeinsamen Verbrauchswerts aus.",
    ],
    transfer: [
      "Ein Produkt erreicht 10 % Marktanteil gegenüber 25 % des Marktführers in einem stark wachsenden Markt. Beurteile die Investition.",
      "Der relative Anteil ist 0,4. Als Question Mark braucht das Produkt einen Weg zu ausreichendem Anteil oder eine tragfähige Nische. Prüfe Investitionsbedarf, Differenzierung und Synergien vor der Entscheidung.",
    ],
    cues: [
      "Berechne die passende Analysegröße.",
      "Leite die Einordnung aus den Achsen oder Anteilen ab.",
      "Prüfe eine Grenze des Instruments für die Entscheidung.",
    ],
  }),
  lesson("jahresabschluss", {
    title: "Bilanz, GuV und Liquidität",
    places: advanced("1.3"),
    hook: "Eine Firma meldet Gewinn und hat dennoch Schwierigkeiten, laufende Rechnungen zu bezahlen.",
    explanation: [
      "Die Bilanz zeigt Vermögen und Kapital am Stichtag. Die GuV erfasst Erträge und Aufwendungen über eine Periode. Der Lagebericht, sofern vorgeschrieben, erläutert Geschäftsverlauf, Lage sowie Chancen und Risiken. Gewinn und Zahlung können zeitlich auseinanderfallen.",
      "Anlageintensität und Eigenkapitalquote setzen Anlagevermögen bzw. Eigenkapital zum Gesamtkapital in Beziehung. Deckungsgrad I setzt Eigenkapital, Deckungsgrad II Eigenkapital plus langfristiges Fremdkapital zum Anlagevermögen ins Verhältnis. Liquiditätsgrade I bis III vergleichen kurzfristiges Fremdkapital nacheinander mit Zahlungsmitteln, zusätzlich kurzfristigen Forderungen und schließlich dem gesamten Umlaufvermögen.",
    ],
    example:
      "Anlagevermögen 600 000 €, Umlaufvermögen 400 000 €, darin 50 000 € Zahlungsmittel und 150 000 € kurzfristige Forderungen. Eigenkapital 400 000 €, langfristige Schulden 350 000 €, kurzfristige 250 000 €. Deckungsgrad II = 125 %, Liquidität zweiten Grades = 80 %.",
    terms: [
      ["Eigenkapitalquote", "Eigenkapital : Gesamtkapital · 100 %."],
      ["Deckungsgrad II", "(Eigenkapital + langfristiges Fremdkapital) : Anlagevermögen · 100 %."],
      [
        "Liquidität zweiten Grades",
        "(Zahlungsmittel + kurzfristige Forderungen) : kurzfristiges Fremdkapital · 100 %.",
      ],
    ],
    takeaway:
      "Bilanzkennzahlen erklären Struktur und Fristen am Stichtag. Die GuV erklärt Erfolg über einen Zeitraum.",
    diagram: [
      "Drei Blicke auf dasselbe Unternehmen",
      "Bilanz: Vermögen und Finanzierung am Stichtag",
      "GuV: Erfolg im Zeitraum",
      "Lagebericht: Verlauf, Chancen und Risiken",
    ],
    layout: "comparison",
    check: [
      "Welche Größe kann trotz Jahresgewinn kurzfristig fehlen?",
      "Frei verfügbare Zahlungsmittel.",
      "Der Jahresüberschuss selbst.",
      "Aktiva und Passiva derselben Bilanzsumme.",
      "Forderungen können als Ertrag erfasst sein, bevor das Geld eingeht.",
    ],
    sort: [
      ["Bilanz", "Forderungen am 31. Dezember", "Eine Bestandsgröße zu einem Datum."],
      ["GuV", "Abschreibungsaufwand im Geschäftsjahr", "Eine Aufwandsgröße über eine Periode."],
      [
        "Lagebericht",
        "Erläuterung steigender Ausfallrisiken",
        "Der Bericht ordnet Risiken und Entwicklungen ein.",
      ],
    ],
    case: [
      "Die Liquidität zweiten Grades beträgt 110 %. Ein Großkunde zahlt voraussichtlich erst nach der Fälligkeit vieler Verbindlichkeiten.",
      "Ist das ein Warnsignal?",
      "Ja. Fristen und Einbringlichkeit der Forderungen bleiben zu prüfen.",
      "Nein. 110 % garantieren die pünktliche Zahlung.",
      "Die Eigenkapitalquote genügt, um die verspäteten Zahlungseingänge zu bewerten.",
      "Die Kennzahl allein enthält keinen Zahlungsplan.",
    ],
    guided: [
      "Berechne Anlageintensität und Eigenkapitalquote aus dem Beispiel.",
      "600 000 € : 1 000 000 € = 60 % Anlageintensität. 400 000 € : 1 000 000 € = 40 % Eigenkapitalquote.",
    ],
    transfer: [
      "Berechne die drei Liquiditätsgrade aus dem Beispiel in einer Tabellenkalkulation. Erkläre, weshalb ein hoher Grad III keine Zahlungsfähigkeit garantiert.",
      "Die Grade I, II und III ergeben 20 %, 80 % und 160 %. Das Umlaufvermögen enthält Bestände, die kurzfristig nur mit Zeitbedarf oder Preisnachlass veräußert werden können.",
    ],
    cues: [
      "Stelle die passende Bezugsgröße zusammen.",
      "Berechne und beschrifte das Verhältnis.",
      "Erkläre, welche Information für ein sicheres Urteil fehlt.",
    ],
  }),
  lesson("rentabilitaet", {
    title: "Rentabilität und Unternehmensvergleich",
    places: bwl("1.3"),
    hook: "Zwei Unternehmen verdienen gleich viel. Ist ihr wirtschaftlicher Erfolg gleich groß?",
    explanation: [
      "Die Umsatzrentabilität setzt den Gewinn zum Umsatz in Beziehung, die Eigenkapitalrentabilität zum eingesetzten Eigenkapital. Gib für Kapitalquoten an, ob du Stichtags- oder Durchschnittswerte verwendest. Vergleiche möglichst dieselben Definitionen und Zeiträume.",
    ],
    example:
      "Umsatz 500 000 €, Gewinn 25 000 €, durchschnittliches Eigenkapital 125 000 €. Umsatzrentabilität 5 %, Eigenkapitalrentabilität 20 %.",
    terms: [
      ["Umsatzrentabilität", "Gewinn : Umsatz · 100 %."],
      ["Eigenkapitalrentabilität", "Gewinn : Eigenkapital · 100 %."],
    ],
    advanced: {
      title: "Gesamtkapitalrentabilität, EBIT und Unternehmenswerte",
      paragraphs: [
        "Die Gesamtkapitalrentabilität setzt in der üblichen Schulformel Gewinn plus Fremdkapitalzinsen zum Gesamtkapital in Beziehung. EBIT ist das Ergebnis vor Zinsen und Ertragsteuern. Börsenwert ist bei einer börsennotierten Gesellschaft Aktienkurs mal Aktienzahl. Der Substanzwert orientiert sich am Wert der Vermögensgegenstände abzüglich Schulden.",
        "Beispiel: Bei 25 000 € Gewinn, 5 000 € Fremdkapitalzinsen und 250 000 € Gesamtkapital beträgt die Gesamtkapitalrentabilität (25 000 € + 5 000 €) : 250 000 € · 100 % = 12 %.",
      ],
      terms: [
        {
          term: "Gesamtkapitalrentabilität",
          text: "(Gewinn + Fremdkapitalzinsen) : Gesamtkapital · 100 %.",
        },
        { term: "EBIT", text: "Ergebnis vor Zinsen und Ertragsteuern." },
        { term: "Börsenwert", text: "Aktienkurs · Zahl der Aktien." },
        { term: "Substanzwert", text: "Wert der Vermögensgegenstände abzüglich Schulden." },
      ],
    },
    takeaway:
      "Umsatz- und Eigenkapitalrentabilität beantworten verschiedene Fragen. Sondereffekte, Branche und Verschuldung können einen Vergleich verzerren.",
    diagram: ["Eine Erfolgszahl, verschiedene Bezugsgrößen", "Je 100 € Umsatz", "Je 100 € Eigenkapital"],
    layout: "comparison",
    check: [
      "Was bedeuten 5 % Umsatzrentabilität?",
      "Auf 100 € Umsatz entfallen 5 € Gewinn.",
      "Auf 100 € Eigenkapital entfallen 5 € Gewinn.",
      "Der Umsatz ist gegenüber dem Vorjahr um 5 % gestiegen.",
      "Die Kennzahl setzt Gewinn und Umsatz derselben Periode ins Verhältnis.",
    ],
    sort: [
      [
        "Umsatzrentabilität",
        "Gewinn im Verhältnis zu Verkaufserlösen",
        "Die Bezugsgröße ist der Umsatz.",
      ],
      [
        "Eigenkapitalrentabilität",
        "Gewinn im Verhältnis zum eigenen Kapital",
        "Die Eigentümersicht ist der Bezugspunkt.",
      ],
      [
        "Sondereffekt",
        "Ein einmaliger Anlagenverkauf erhöht den Jahresgewinn",
        "Der Gewinn ist für Folgejahre nur eingeschränkt repräsentativ.",
      ],
    ],
    case: [
      "Ein Unternehmen verkauft ein Grundstück und meldet eine höhere Rentabilität.",
      "Was prüfst du vor dem Branchenvergleich?",
      "Den Einmaleffekt herausarbeiten und dieselbe Kennzahl vergleichen.",
      "Den Grundstücksverkauf als wiederkehrenden Umsatz ansetzen.",
      "Nur den Anlagenverkauf als Beleg für den Erfolg des laufenden Geschäfts heranziehen.",
      "Ein einmaliger Gewinn kann die nachhaltige Ertragskraft überzeichnen.",
    ],
    guided: [
      "Berechne Umsatz- und Eigenkapitalrentabilität bei 12 000 € Gewinn, 240 000 € Umsatz und 80 000 € Eigenkapital.",
      "Die Umsatzrentabilität beträgt 5 %. Die Eigenkapitalrentabilität beträgt 15 %. Beide Quoten verwenden denselben Gewinn und verschiedene Nenner.",
    ],
    transfer: [
      "A erzielt 8 % Umsatzrentabilität nach einem Anlagenverkauf, B 6 % ohne Sondereffekt. Bewerte die Aussage, A sei ertragsstärker.",
      "Der Vergleich zeigt höhere ausgewiesene Rentabilität für A. Für die operative Ertragskraft bereinige den Anlagenverkauf, prüfe vergleichbare Definitionen und betrachte mehrere Jahre derselben Branche.",
    ],
    cues: [
      "Benenne Zähler, Nenner und Periode.",
      "Deute die berechnete Quote in Worten.",
      "Prüfe einen Sondereffekt oder die Vergleichbarkeit.",
    ],
    lab: "kennzahlen",
    practice: "kennzahlen",
  }),
  lesson("investition", {
    title: "Investitionen statisch vergleichen",
    places: bwl("1.4"),
    hook: "Zwei Maschinen unterscheiden sich in Anschaffungspreis, laufenden Kosten und Nutzungsdauer.",
    explanation: [
      "Die Gewinnvergleichsrechnung stellt durchschnittliche Jahreserlöse und Jahreskosten je Alternative gegenüber. Zu den Kosten können Abschreibungen und kalkulatorische Zinsen gehören. Vergleichbare Auslastung und ein klarer Betrachtungszeitraum sind nötig.",
      "Bei konstantem jährlichem Netto-Rückfluss und ohne Restwert gilt einfache Amortisationsdauer = Anschaffungsauszahlung : Jahresrückfluss. Rückfluss ist zahlungsbezogen. Die Amortisationsdauer betrachtet weder Zahlungen danach noch den Zeitpunkt des Rückflusses innerhalb des vereinfachten Modells.",
    ],
    example:
      "Maschine A kostet 60 000 € und liefert jährlich 20 000 € Rückfluss: 3 Jahre. B kostet 80 000 € und liefert 32 000 €: 2,5 Jahre. Bei fünf Jahren Laufzeit, ohne Restwert und Zinsen, ergibt B mit 16 000 € Jahresabschreibung 16 000 € Jahresgewinn.",
    terms: [
      ["Gewinnvergleich", "Durchschnittlicher Jahreserlös minus durchschnittliche Jahreskosten."],
      ["Amortisation", "Zeit bis zur Rückgewinnung der Anschaffungsauszahlung."],
    ],
    takeaway:
      "Gewinnvergleich und Amortisation messen verschiedene Dinge. Prüfe Auslastung, Nutzungsdauer und nicht bezifferbare Auswirkungen.",
    diagram: [
      "Zwei statische Fragen",
      "Gewinnvergleich: welcher Jahresgewinn?",
      "Amortisation: wann ist der Kapitaleinsatz zurück?",
    ],
    layout: "comparison",
    check: [
      "Welcher Wert gehört für die statische Amortisation in den Nenner?",
      "Durchschnittlicher jährlicher Netto-Rückfluss.",
      "Der Preis pro hergestelltem Stück.",
      "Der Jahresgewinn unabhängig von Abschreibungen.",
      "Die Amortisation fragt nach Zahlen, die tatsächlich zurückfließen.",
    ],
    sort: [
      ["Auszahlung", "Maschine kostet bei Anschaffung 60 000 €", "Geld fließt zu Beginn ab."],
      [
        "Abschreibung",
        "Jährlicher Werteverzehr der Maschine",
        "Das ist Aufwand, ohne dass dadurch jedes Jahr Geld abfließt.",
      ],
      [
        "Rückfluss",
        "Einzahlungen abzüglich laufender Auszahlungen",
        "Hier zählt der Zahlungsüberschuss.",
      ],
    ],
    case: [
      "A amortisiert sich in 2 Jahren und läuft 3 Jahre. B amortisiert sich in 3 Jahren und läuft 8 Jahre.",
      "Was kannst du aus den Zahlen folgern?",
      "A bindet das eingesetzte Kapital laut Modell kürzer.",
      "A ist über ihre gesamte Laufzeit zwingend ertragreicher.",
      "Beide Anlagen erzielen denselben Gesamtrückfluss, weil sie sich amortisieren.",
      "Die Amortisation ignoriert die Zahlungsüberschüsse nach ihrer Schwelle.",
    ],
    guided: [
      "Eine Anlage kostet 54 000 € und bringt vier Jahre lang jährlich 18 000 € zurück. Berechne die Amortisationsdauer.",
      "54 000 € : 18 000 € = 3 Jahre. Bei konstanten Rückflüssen hat die Anlage nach drei Jahren die Anfangsauszahlung verdient.",
    ],
    transfer: [
      "A amortisiert sich kurz, B hat höhere Jahresgewinne, aber unsichere Auslastung. Formuliere ein bedingtes Urteil.",
      "Bei knapper Liquidität und unsicherer Nachfrage spricht eine kurze Kapitalbindung für A. Wenn die Auslastung von B abgesichert ist, kann der höhere Gewinn überwiegen. Prüfe die Differenz im ungünstigen Absatzfall.",
    ],
    cues: [
      "Trenne Zahlungen von Aufwendungen.",
      "Vergleiche mit der passenden statischen Kennzahl.",
      "Nenne eine Modellgrenze und ihre Folge für das Urteil.",
    ],
    lab: "investition",
    practice: "investition",
  }),
  lesson("kapitalwert", {
    title: "Kapitalwert und Investitionsrisiko",
    places: advanced("1.4"),
    hook: "Zwei Anlagen bringen dieselbe Gesamtsumme zurück. Eine zahlt früher, die andere später.",
    explanation: [
      "Die Kapitalwertmethode rechnet künftige Ein- und Auszahlungen auf heute um. Eine Zahlung Z zum Jahresende t hat bei Kalkulationszins i heute den Barwert Z : (1 + i)ᵗ. Der Kapitalwert ist die Summe der Barwerte einschließlich des negativen Anfangsbetrags.",
      "Ein positiver Kapitalwert bedeutet unter den Annahmen einen Mehrwert gegenüber der verlangten Verzinsung. Bei sich ausschließenden vergleichbaren Alternativen bevorzugst du den höheren Kapitalwert, sofern er positiv ist. Untersuche unsichere Rückflüsse und ökologische oder qualitative Folgen separat.",
    ],
    example:
      "Eine Anlage kostet 100 000 € und liefert nach zwei Jahren einmalig 121 000 €. Bei 10 % Kalkulationszins ist der Barwert 100 000 €, der Kapitalwert also 0 €. Derselbe Rückfluss nach einem Jahr ergäbe 110 000 € Barwert und 10 000 € Kapitalwert.",
    terms: [
      ["Barwert", "Zahlung im Jahr t : (1 + Kalkulationszins) hoch t."],
      [
        "Kapitalwert",
        "Summe der auf heute abgezinsten Nettozahlungen einschließlich Anfangsauszahlung.",
      ],
    ],
    takeaway: "Zeitpunkte verändern den Kapitalwert. Prüfe Rückflüsse und Zinsannahmen mit Szenarien.",
    diagram: [
      "Zahlungsreihe auf einen Zeitpunkt bringen",
      "Heute: Anschaffungsauszahlung",
      "Jahr 1: durch 1 + i teilen",
      "Jahr 2: durch (1 + i)² teilen",
    ],
    check: [
      "Was bedeutet Kapitalwert 0 € im Modell?",
      "Die Investition erreicht genau die verlangte Verzinsung.",
      "Es fließt überhaupt kein Geld zurück.",
      "Die Rückflüsse sind nominal genau gleich der Anschaffungsauszahlung.",
      "Abgezinste Rückflüsse decken die Anfangsauszahlung exakt.",
    ],
    sort: [
      ["Heute", "Anschaffung unmittelbar fällig", "Der Abzinsungsfaktor ist 1."],
      ["Jahr 1", "Zahlung nach einem Jahr", "Durch den Zinsfaktor einmal teilen."],
      ["Jahr 2", "Zahlung nach zwei Jahren", "Durch den Zinsfaktor zweimal teilen."],
    ],
    case: [
      "Der Kalkulationszins steigt. Die Anlage zahlt erst am Ende der Laufzeit einen positiven Rückfluss.",
      "Wie verändert sich der Kapitalwert?",
      "Er sinkt, weil der spätere Rückfluss stärker abgezinst wird.",
      "Er steigt, weil die Investition einen höheren Zins erhält.",
      "Er bleibt gleich, solange der nominale Rückfluss unverändert ist.",
      "Der Kalkulationszins ist hier Vergleichsmaßstab, keine zusätzliche Einzahlung.",
    ],
    guided: [
      "Berechne den Kapitalwert für 20 000 € Anfangsauszahlung und 22 000 € Rückfluss nach einem Jahr bei 10 %.",
      "22 000 € : 1,1 = 20 000 €. Nach Abzug von 20 000 € ist der Kapitalwert 0 €.",
    ],
    transfer: [
      "Eine Anlage kostet 18 000 €. Sie liefert je 11 000 € am Ende zweier Jahre. Berechne den Kapitalwert bei 10 % und prüfe eine spätere Zahlung.",
      "10 000 € + 9 090,91 € − 18 000 € = 1 090,91 €. Wandert der erste Rückfluss ins zweite Jahr, fällt der Kapitalwert auf rund 181,82 €. Die Investition ist empfindlich gegenüber Verzögerung.",
    ],
    cues: [
      "Ordne jeden Rückfluss seinem Zeitpunkt zu.",
      "Zinse die Zahlungen einzeln ab und ziehe die Anschaffung ab.",
      "Deute Vorzeichen und das Risiko einer veränderten Annahme.",
    ],
    lab: "kapitalwert",
    practice: "kapitalwert",
  }),
  lesson("finanzierung", {
    title: "Eigen- und Fremdfinanzierung",
    places: bwl("1.4"),
    hook: "Eine Werkstatt will eine zweite Halle. Sie kann eine neue Teilhaberin aufnehmen oder Kredit aufnehmen.",
    explanation: [
      "Eigenfinanzierung erhöht eigenes Kapital etwa durch Einlagen oder einbehaltene Gewinne. Beteiligte tragen Verlustrisiko und können Mitspracherechte erhalten. Fremdfinanzierung schafft eine Rückzahlungsverpflichtung und häufig feste Zins- und Tilgungszahlungen.",
      "Vergleiche Rentabilität, Liquidität, Sicherheit und Unabhängigkeit. Bei einem Bankkredit bleiben die Stimmrechte grundsätzlich bei den bisherigen Eigentümern. Die Bank kann Sicherheiten und vertragliche Auflagen verlangen. Zins und Tilgung belasten die Liquidität. Mehr Eigenkapital kann Verluste abfedern und Beteiligung an künftigen Gewinnen bedeuten.",
    ],
    example:
      "Ein Betrieb finanziert 80 000 € zu 5 % mit Kredit. Im ersten Jahr belastet ihn der Zins bei unverändert ausstehender Kreditsumme mit 4 000 €, hinzu kommt die vereinbarte Tilgung. Eine Beteiligung hat keine feste Tilgung, verändert aber die Eigentümerstruktur.",
    terms: [
      ["Tilgung", "Rückzahlung des geliehenen Kapitals."],
      ["Liquidität", "Fällige Zahlungsverpflichtungen termingerecht erfüllen können."],
    ],
    takeaway: "Prüfe Kosten und Zahlungsplan, Einflussrechte und das Risiko in schlechten Jahren.",
    diagram: [
      "Zwei Finanzierungswege",
      "Eigenkapital: Beteiligung am Risiko und am Erfolg",
      "Fremdkapital: Zins, Tilgung und Vertragsauflagen",
    ],
    layout: "comparison",
    check: [
      "Was belastet die Liquidität eines laufenden Tilgungskredits?",
      "Die Zinsen und die fällige Tilgung.",
      "Nur der Zins, weil Tilgung kein Aufwand ist.",
      "Die Tilgung erst nach Ablauf jedes möglichen Kredits.",
      "Auch die Tilgung ist ein Geldabfluss.",
    ],
    sort: [
      ["Eigenfinanzierung", "Neue Teilhaberin bringt eine Einlage ein", "Die Einlage ist Eigenkapital."],
      ["Fremdfinanzierung", "Bank gewährt einen Kredit", "Es besteht eine Rückzahlungsverpflichtung."],
      [
        "Liquiditätsplanung",
        "Zahlungstermine den erwarteten Einnahmen gegenüberstellen",
        "Entscheidend ist, wann Geld zu- oder abfließt.",
      ],
    ],
    case: [
      "Der Betrieb erwartet im Winter wenig Umsatz, muss aber monatliche Raten bedienen.",
      "Welche Prüfung ist besonders wichtig?",
      "Eine Liquiditätsvorschau auch bei niedrigen Einnahmen.",
      "Nur die Eigenkapitalrentabilität aus dem letzten Jahr.",
      "Die Summe der Vermögenswerte mit dem Anschaffungspreis der Halle vergleichen.",
      "Der Betrieb muss die Raten auch in der schwachen Saison zahlen können.",
    ],
    guided: [
      "Vergleiche je einen Vorteil und ein Risiko eines Bankkredits und einer Beteiligung.",
      "Beim Kredit bleiben Stimmrechte in der Regel erhalten, aber Zins und Tilgung sind fällig. Eine Beteiligung stärkt das Risikopolster, doch neue Teilhaber können Entscheidungen mitbestimmen.",
    ],
    transfer: [
      "Ein Betrieb mit hohen saisonalen Schwankungen will seine Kontrolle behalten. Schlage eine Finanzierung und eine Absicherung vor.",
      "Ein kleinerer Kredit kombiniert mit einbehaltenen Gewinnen erhält die Eigentümerstruktur. Verhandle einen saisonal passenden Zahlungsplan und prüfe, ob die niedrigsten erwarteten Einnahmen die Raten und laufenden Zahlungen decken.",
    ],
    cues: [
      "Benenne Kapitalart und Verpflichtungen.",
      "Wäge mindestens zwei finanzwirtschaftliche Ziele ab.",
      "Begründe das Urteil für den konkreten Zahlungs- und Risikoverlauf.",
    ],
  }),
  lesson("leverage", {
    title: "Leverage-Effekt und Verschuldungsrisiko",
    places: advanced("1.4"),
    hook: "Kann dieselbe Investition für Eigentümer rentabler werden, nur weil sie mehr Kredit einsetzen?",
    explanation: [
      "Im vereinfachten Modell ohne Steuern mit konstantem Fremdkapitalzins gilt: Eigenkapitalrentabilität = Gesamtkapitalrentabilität + (Gesamtkapitalrentabilität − Fremdkapitalzins) · Fremdkapital : Eigenkapital.",
      "Liegt die Gesamtkapitalrendite über dem Kreditzins, erhöht mehr Fremdkapital die Eigenkapitalrendite im Modell. Liegt sie darunter, wirkt der Hebel umgekehrt. In der Praxis können höhere Verschuldung, Zinsänderungen und feste Raten Liquidität und Sicherheit verschlechtern.",
    ],
    example:
      "Gesamtkapital 100 000 €, Eigen- und Fremdkapital je 50 000 €, Ertrag vor Zins 10 000 €, Zins 4 %: Nach 2 000 € Zins bleiben 8 000 €, also 16 % Eigenkapitalrendite. Bei 2 000 € Ertrag blieben 0 € Gewinn.",
    terms: [
      ["Verschuldungsgrad", "Fremdkapital : Eigenkapital."],
      ["Positiver Leverage", "Die Gesamtkapitalrendite ist höher als der Fremdkapitalzins."],
    ],
    takeaway:
      "Der Hebel verstärkt Chancen und Verluste. Prüfe zugleich Zahlungsfähigkeit und Zinsrisiko.",
    diagram: [
      "Vorzeichen des Hebels",
      "Rendite über Zins: Eigenkapitalrendite steigt",
      "Rendite gleich Zins: der Hebel ist neutral",
      "Rendite unter Zins: Eigenkapitalrendite sinkt",
    ],
    layout: "comparison",
    check: [
      "Wann ist der Hebel bei mehr Kredit im Schulmodell negativ?",
      "Wenn die Gesamtkapitalrendite unter dem Kreditzins liegt.",
      "Wenn ein Unternehmen Eigenkapital einsetzt.",
      "Wenn der Umsatz höher als die Kosten ist.",
      "Entscheidend ist die Renditedifferenz, gewichtet mit dem Verschuldungsgrad.",
    ],
    sort: [
      [
        "Positiv",
        "Gesamtkapitalrendite 9 %, Kreditzins 5 %",
        "Die Renditedifferenz beträgt +4 Prozentpunkte.",
      ],
      ["Neutral", "Rendite und Zins je 5 %", "Die Differenz ist null."],
      [
        "Negativ",
        "Gesamtkapitalrendite 3 %, Kreditzins 5 %",
        "Die Renditedifferenz beträgt −2 Prozentpunkte.",
      ],
    ],
    case: [
      "Ein Kredit hebt im Basisszenario die Eigenkapitalrendite. Die Einnahmen schwanken stark.",
      "Was gehört zur Entscheidung?",
      "Krisenszenario mit niedriger Rendite und fälliger Tilgung rechnen.",
      "Nur den positiven Hebel im Basisszenario berücksichtigen.",
      "Prüfen, ob ein höherer Kreditbetrag das Zinsrisiko automatisch senkt.",
      "Feste Zahlungen können bei niedrigen Erträgen das Risiko erhöhen.",
    ],
    guided: [
      "Berechne die Eigenkapitalrendite bei 8 % Gesamtkapitalrendite, 5 % Kreditzins und einem Verschuldungsgrad von 1.",
      "8 % + (8 % − 5 %) · 1 = 11 %. Die positive Differenz bringt drei Prozentpunkte zusätzlichen Ertrag je Eigenkapitaleinheit.",
    ],
    transfer: [
      "Werte denselben Verschuldungsgrad bei einer Rezession und 3 % Gesamtkapitalrendite aus. Empfiehl eine Absicherung.",
      "Die Eigenkapitalrendite beträgt 3 % + (3 % − 5 %) · 1 = 1 %. Weniger Kredit oder eine Reserve begrenzen Liquiditätsrisiken. Prüfe zusätzlich, wann in der Rezession Zahlungen fällig werden.",
    ],
    cues: [
      "Berechne die Renditedifferenz mit richtigem Vorzeichen.",
      "Berücksichtige den Verschuldungsgrad.",
      "Begründe einen Vorteil, ein Risiko oder eine passende Absicherung.",
    ],
    lab: "leverage",
  }),
  lesson("strategie", {
    title: "SWOT, Strategie und Management",
    places: advanced("1.5"),
    hook: "Eine kleine Firma kann günstiger produzieren oder sich mit einem besonders langlebigen Produkt abheben.",
    explanation: [
      "SWOT trennt interne Stärken und Schwächen von externen Chancen und Risiken. Daten und Wettbewerb entscheiden, ob ein Merkmal tatsächlich eine Stärke ist. Eine Kernkompetenz stiftet Kundennutzen, lässt sich auf mehrere Angebote anwenden und ist schwer zu imitieren.",
      "Bei Porter setzt Kostenführerschaft auf einen Kostenvorsprung, Differenzierung auf einen für Kunden erkennbaren Mehrwert, Fokussierung auf ein abgegrenztes Segment. Management plant Ziele, entscheidet, überträgt Aufgaben und kontrolliert Ergebnisse anhand vereinbarter Kriterien.",
    ],
    example:
      "Eine Werkstatt besitzt ein schwer imitierbares Reparaturnetz und beobachtet Nachfrage nach Langlebigkeit. Sie wählt Differenzierung, delegiert die Ersatzteilversorgung und prüft nach sechs Monaten Reparaturzeit und Wiederkaufsrate.",
    terms: [
      ["SWOT", "Strengths und Weaknesses intern, Opportunities und Threats extern."],
      ["Kernkompetenz", "Schwer kopierbare Fähigkeit, die in mehreren Angeboten Kundennutzen schafft."],
    ],
    takeaway: "Analyse, Strategiewahl und messbare Umsetzung sind unterschiedliche Schritte.",
    diagram: [
      "Management als Kreislauf",
      "Ziele planen",
      "Strategie entscheiden",
      "Aufgaben übertragen",
      "Ergebnisse kontrollieren und nachsteuern",
    ],
    check: [
      "Was ist in der SWOT eine externe Chance?",
      "Die Nachfrage nach Reparaturdiensten nimmt zu.",
      "Der Betrieb hat ein eigenes Servicenetz.",
      "Die interne Ersatzteilverwaltung ist fehleranfällig.",
      "Die Nachfrage ändert sich im Umfeld des Unternehmens.",
    ],
    sort: [
      ["Interne Stärke", "Eingespieltes Serviceteam", "Die Fähigkeit liegt im Unternehmen."],
      ["Interne Schwäche", "Lange eigene Lieferzeit", "Das Problem entsteht im Betrieb."],
      [
        "Externes Risiko",
        "Ein neuer Konkurrent drückt die Marktpreise",
        "Das Risiko stammt aus dem Umfeld.",
      ],
    ],
    case: [
      "Ein Betrieb kann einzigartige Sondergrößen für Bühnen herstellen. Der Massenmarkt hat hohe Preisempfindlichkeit.",
      "Welche Strategie passt zunächst?",
      "Fokussierung auf das Segment Bühnenbedarf.",
      "Kostenführerschaft im Massenmarkt ohne Kostenvorsprung.",
      "Das Sortiment im Massenmarkt verbreitern, um die Sonderanfertigungen auszugleichen.",
      "Die Fähigkeit bringt in einem klar abgegrenzten Segment einen erkennbaren Kundennutzen.",
    ],
    guided: [
      "Ordne ein eigenes Patent und neue gesetzliche Vorgaben in SWOT ein.",
      "Ein nutzbares Patent kann eine interne Stärke sein. Neue Vorgaben sind extern und können als Chance für passende Produkte oder als Risiko für alte Prozesse wirken.",
    ],
    transfer: [
      "Eine regionale Lebensmittelmarke hat treue Kundschaft, aber einen teuren Versand. Wähle eine Strategie samt Kontrollgröße.",
      "Ein Fokus auf regionale Abholung nutzt Bekanntheit und vermeidet hohe Versandkosten. Die Leitung könnte Wiederkaufsrate und Deckungsbeitrag pro Abholpunkt überwachen und schwache Standorte anpassen.",
    ],
    cues: [
      "Trenne interne Eigenschaften und externe Entwicklungen.",
      "Leite eine konkrete Strategie aus der Analyse ab.",
      "Nenne eine messbare Kontrolle mit Bezug zur Strategie.",
    ],
  }),
];
