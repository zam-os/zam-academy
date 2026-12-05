import { check, compare, decide, file, place, sequence, sort, term, timeline, write } from "./lesson-parts";

/** Adapted from Wirtschaft und Recht 9 LB 2 (WWG), which teaches the same contents. */
export const BUSINESS = place({ andere: "3" }, [
  {
    id: "geschaeftsidee",
    sourceIds: [],
    title: "Geschäftsidee, Zielgruppe und Marktchancen",
    intro: "Welche Menschen brauchen deine Fahrradwerkstatt und warum?",
    paragraphs: [
      "Eine **Geschäftsidee** beschreibt, für wen du welches Problem löst. Das Geschäftsmodell erklärt zusätzlich, wie du die Leistung organisierst und mit welchen Einnahmen du Kosten deckst. Unterscheide Annahmen über Nachfrage von Belegen aus Befragung, Beobachtung oder einem Testangebot.",
      "Beispiel: Viele Schülerinnen und Schüler kommen mit dem Rad. Eine kurze Befragung zeigt, dass sie vor allem Hilfe bei platten Reifen wünschen. Die Schülerfirma Radklar testet deshalb einen Schlauchwechsel nach Unterrichtsschluss. Sie vergleicht Öffnungszeiten, Preise und Wartezeiten mit anderen Angeboten im Viertel.",
    ],
    terms: [
      term("Zielgruppe", "Menschen, deren Bedarf das Angebot erfüllen soll."),
      term("Nutzenversprechen", "Was sich für diese Menschen durch das Angebot verbessert."),
    ],
    visual: sequence(
      "Eine Idee testen",
      "Bedarf beobachten",
      "Zielgruppe eingrenzen",
      "Angebot testen",
      "Rückmeldungen auswerten",
    ),
    takeaway:
      "Eine Marktchance begründest du mit einem Bedarf, einem passenden Angebot und nachvollziehbaren Belegen.",
    quiz: check(
      "Was ist der beste erste Hinweis auf Nachfrage nach dem Reparaturangebot?",
      "Viele Befragte nennen platte Reifen als Problem und buchen Probetermine.",
      ["Das Team findet sein Logo schön.", "Jede Person an der Schule besitzt ein Rad."],
      "Problemnennung und Buchung sind konkrete Signale, bleiben aber eine Stichprobe.",
    ),
    workshop: sort(
      "Beleg oder Vermutung?",
      "Ordne zu, was ihr tatsächlich erhoben habt.",
      ["Beleg", "Vermutung"],
      [
        ["Zwölf Personen haben sich in die Testliste eingetragen.", 0, "Die Einträge wurden gezählt."],
        [
          "Alle Pendler werden unseren Preis akzeptieren.",
          1,
          "Die Zahlungsbereitschaft wurde noch nicht geprüft.",
        ],
        [
          "Der nächste Laden schließt laut ausgehängtem Plan um 15 Uhr.",
          0,
          "Die Öffnungszeit ist beobachtbar.",
        ],
      ],
      "Belege stützen eine Entscheidung, garantieren aber keinen künftigen Absatz.",
    ),
    casework: file(
      "Luftpumpe oder Reparatur?",
      "Im Test nutzt fast jede Besucherin die kostenlose Pumpe, aber mehrere buchen zusätzlich einen bezahlten Schlauchwechsel.",
      [
        decide(
          "Woraus plant das Team direkt Einnahmen?",
          "Aus gebuchten Schlauchwechseln",
          "Aus jeder Nutzung der kostenlosen Pumpe",
          "Kostenlose Leistung kann Kunden anziehen, bringt selbst aber keinen Umsatz.",
        ),
        decide(
          "Was sollte das Team als Nächstes erheben?",
          "Zahl bezahlter Aufträge und Materialkosten",
          "Die Lieblingsfarbe des Teams",
          "Aufträge und Kosten zeigen, ob das Angebot unter den gewählten Bedingungen tragfähig ist.",
        ),
      ],
      "Ein Testangebot verbindet eine Annahme mit einer messbaren Beobachtung.",
    ),
    tasks: {
      1: write(
        "Formuliere Zielgruppe, Problem und Nutzenversprechen für Radklar.",
        ["Wer kommt mit dem Rad?", "Was erspart ein schneller Service?"],
        "Radklar hilft Jugendlichen, die mit dem Fahrrad zur Schule fahren. Bei einem Platten können sie vor Ort nach dem Unterricht einen Schlauch wechseln lassen und wieder nach Hause fahren.",
        ["Zielgruppe", "Konkretes Problem", "Passender Nutzen"],
      ),
      2: write(
        "Deine Klasse plant einen Verleih für Fahrradpumpen. Entwickle einen Test mit messbarem Erfolgskriterium und nenne eine Grenze.",
        ["Lege einen Zeitraum fest.", "Was lässt sich zählen?"],
        "Wir verleihen zwei Pumpen eine Woche lang kostenlos und zählen Ausleihen. Zehn Ausleihen sprechen für Bedarf. Der Test zeigt noch nicht, ob jemand einen Preis zahlen würde.",
        ["Zeitlich begrenzter Test", "Messbares Kriterium", "Grenze"],
      ),
    },
  },
  {
    id: "kernprozess",
    sourceIds: [],
    title: "Kernprozess und Organisation der Leistung",
    intro: "Verfolge einen Auftrag vom platten Reifen bis zur Übergabe.",
    paragraphs: [
      "Der **Kernprozess** erzeugt den Nutzen für die Kundschaft. Bei Radklar reicht er von der Auftragsannahme über den Schlauchwechsel bis zur geprüften Übergabe. Unterstützende Abläufe wie Werkzeugpflege und Buchführung sorgen dafür, dass der Kernprozess funktioniert.",
      "Beispiel: Eine Person prüft das Rad und dokumentiert den Auftrag, eine zweite wechselt den Schlauch, eine dritte prüft den Reifendruck und gibt das Rad zurück. Wenn fünf Räder gleichzeitig auf einen Montageständer warten, begrenzt dieser Engpass den gesamten Durchsatz.",
    ],
    terms: [
      term(
        "Kernprozess",
        "Zusammenhängende Arbeitsschritte, die unmittelbar den Kundennutzen erzeugen.",
      ),
      term("Engpass", "Der knappe Schritt, der die Leistung des ganzen Ablaufs begrenzt."),
    ],
    visual: sequence(
      "Der Weg eines Reparaturauftrags",
      "Annehmen und prüfen",
      "Reparieren",
      "Funktion kontrollieren",
      "Übergeben",
    ),
    takeaway:
      "Zeichne den Weg des Kundenauftrags, bevor du Aufgaben verteilst oder einen Engpass behebst.",
    quiz: check(
      "Welcher Schritt gehört unmittelbar zum Kernprozess einer Reparatur?",
      "Einen defekten Schlauch wechseln",
      ["Den Monatsabschluss erstellen", "Ein Teamfoto aussuchen"],
      "Der Schlauchwechsel löst das Problem der Kundin direkt.",
    ),
    workshop: timeline("Der Reparaturablauf", [
      ["Rad entgegennehmen und Defekt erfassen", "Der Auftrag muss klar sein."],
      ["Passenden Schlauch einsetzen", "Hier entsteht der direkte Nutzen."],
      ["Reifendruck und Funktion prüfen", "Der Austausch wird überprüft."],
      ["Rad und Beleg an die Kundin übergeben", "Die Kundin erhält die fertige Leistung."],
    ]),
    casework: file(
      "Warteschlange",
      "Annahme und Kontrolle haben freie Plätze, doch vor dem einzigen Reparaturplatz stapeln sich die Räder.",
      [
        decide(
          "Wo liegt der Engpass?",
          "Am Reparaturplatz",
          "Bei der leeren Annahme",
          "Vor dem begrenzenden Schritt sammelt sich Arbeit.",
        ),
        decide(
          "Was testet das Team?",
          "Einen zweiten Reparaturplatz zu Stoßzeiten",
          "Noch mehr Personal bei der leeren Annahme",
          "Mehr Kapazität am Engpass kann den Durchsatz erhöhen.",
        ),
      ],
      "Prüfe nach der Änderung, ob mehr Räder fertig werden oder sich der Engpass verschiebt.",
    ),
    tasks: {
      1: write(
        "Skizziere mit vier Schritten den Ablauf für einen Bremsencheck und nenne eine unterstützende Aufgabe.",
        ["Beginne mit dem Auftrag.", "Wo wird das Ergebnis geprüft?"],
        "Auftrag annehmen, Bremse prüfen und einstellen, Funktion testen, Rad zurückgeben. Werkzeugpflege unterstützt diese Arbeit.",
        ["Vier geordnete Schritte", "Qualitätskontrolle", "Unterstützende Aufgabe"],
      ),
      2: write(
        "Die Werkstatt repariert sechs Räder pro Stunde, kann aber nur vier Räder pro Stunde geprüft übergeben. Schlage eine sinnvolle Änderung und eine Messgröße vor.",
        ["Welche Kapazität begrenzt den Ablauf?", "Was zählt als fertig?"],
        "Die Prüfung und Übergabe begrenzen den Durchsatz auf vier Räder pro Stunde. Wir besetzen die Prüfung zusätzlich und zählen pro Stunde vollständig geprüfte und übergebene Räder.",
        ["Engpass erkannt", "Änderung am Engpass", "Passende Messgröße"],
      ),
    },
  },
  {
    id: "standort-marketing",
    sourceIds: [],
    title: "Standort und Marketing entscheiden",
    intro: "Entscheide, wo Radklar gut erreichbar ist und wie die Zielgruppe davon erfährt.",
    paragraphs: [
      "Wähle Standortkriterien passend zur Idee: Laufkundschaft, Wege, Kosten, Platz und Sicherheit können unterschiedlich wiegen. Ein günstiger Standort spart Miete. Schlechte Erreichbarkeit kann gleichzeitig Aufträge kosten.",
      "Marketing verbindet **Leistung, Preis, Vertriebsweg und Kommunikation**. Beispiel: Ein klarer Festpreis für einen Standardwechsel, eine Werkstatt am Schulhof und ein Aushang am Fahrradständer passen zu Schülerinnen und Schülern. Eine zweite Anzeige in einem Elternbrief erreicht dagegen eher die Eltern.",
    ],
    terms: [
      term("Standortfaktor", "Ein Kriterium, das für oder gegen einen Ort spricht."),
      term(
        "Marketingmaßnahme",
        "Gezielte Gestaltung von Leistung, Preis, Vertrieb oder Kommunikation.",
      ),
    ],
    visual: compare(
      "Standorte abwägen",
      "Schulhof · kurze Wege, begrenzte Öffnungszeiten",
      "Werkraum · wettergeschützt, weiter von der Zielgruppe",
    ),
    takeaway: "Begründe Ort und Marketing mit Zielgruppe und beobachtbaren Kriterien.",
    quiz: check(
      "Welches Kriterium passt am direktesten zum Ziel kurze Wege für Schüler?",
      "Entfernung zu den Fahrradständern",
      ["Lieblingsfarbe der Teamleitung", "Anzahl der Fenster im Rathaus"],
      "Der Weg vom Rad zur Werkstatt beeinflusst, ob Schülerinnen und Schüler den Service nutzen.",
    ),
    workshop: sort(
      "Marketing im Alltag",
      "Ordne zu, was Radklar jeweils verändert.",
      ["Leistung", "Preis", "Vertriebsweg", "Kommunikation"],
      [
        ["Wir bieten auch einen Bremsencheck.", 0, "Das Angebot verändert sich."],
        ["Der Standardwechsel kostet pauschal 18 €.", 1, "Der Tarif wird festgelegt."],
        ["Aufträge können direkt in der Schule abgegeben werden.", 2, "Das ist der Weg zur Leistung."],
        ["Ein Aushang nennt Ort und Öffnungszeiten.", 3, "Die Zielgruppe wird informiert."],
      ],
      "Die vier Entscheidungen sollten zueinander und zur Zielgruppe passen.",
    ),
    casework: file(
      "Zwei Standorte",
      "Der Hof liegt am Eingang, hat aber keinen Regenschutz. Ein Raum neben den Fahrradständern ist überdacht und kostet mehr.",
      [
        decide(
          "Was spricht bei häufigem Regen für den Raum?",
          "Verlässlicher Betrieb auch bei Regen",
          "Automatisch höhere Gewinne",
          "Der Schutz ermöglicht mehr Öffnungstage. Kostendeckung bleibt zu prüfen.",
        ),
        decide(
          "Wie erfährt die Zielgruppe zuverlässig vom Ortswechsel?",
          "Ein Wegweiser direkt am bisherigen Standort",
          "Ein Eintrag nur im privaten Teamchat",
          "Der Wegweiser erreicht die Kundschaft am richtigen Ort.",
        ),
      ],
      "Ein guter Vorschlag benennt Vorteile, Kosten und eine passende Information der Zielgruppe.",
    ),
    tasks: {
      1: write(
        "Nenne zwei sinnvolle Kriterien für den Standort einer Fahrradwerkstatt an deiner Schule.",
        ["Denke an den Weg mit defektem Rad.", "Kann das Team bei Regen dort arbeiten?"],
        "Der Ort soll von den Fahrradständern leicht erreichbar sein und einen sicheren, überdachten Arbeitsplatz bieten.",
        ["Zwei verschiedene Kriterien", "Bezug zur Kundschaft", "Bezug zum Betrieb"],
      ),
      2: write(
        "Vergleiche einen kostenlosen unüberdachten Hof und einen kostenpflichtigen Werkraum mit guter Lage. Entscheide und schlage eine Werbemaßnahme vor.",
        ["Nenne deine Annahme zur Nutzung.", "Wie erreicht die Werbung genau diese Menschen?"],
        "Bei regelmäßigem Betrieb ist mir der wetterfeste Raum trotz Miete lieber, sofern die erwarteten Aufträge die Kosten decken. Ein Aushang bei den Fahrradständern erklärt Preis, Weg und Öffnungszeiten.",
        ["Zielgruppe berücksichtigt", "Zielkonflikt begründet", "Passende Werbemaßnahme"],
      ),
    },
  },
  {
    id: "preiskalkulation",
    sourceIds: [],
    title: "Einen Reparaturpreis kalkulieren",
    intro: "Berechne, was eine Reparatur im Schnitt kostet, und prüfe deinen Preis.",
    paragraphs: [
      "Im vereinfachten Modell ohne Steuern verteilst du **Fixkosten** wie die Standmiete auf die erwartete Auftragszahl. Hinzu kommen **variable Kosten** je Auftrag, etwa ein Schlauch. Ein Gewinnzuschlag oder Zielgewinn braucht einen Preis über diesen berechneten Stückkosten. Prüfe, ob die Zielgruppe den Preis voraussichtlich zahlt.",
      "Beispiel: Bei 80 € Fixkosten pro Woche, 20 erwarteten Reparaturen und 10 € Material je Reparatur kosten die Aufträge im Schnitt 14 €. Bei 18 € je Auftrag bleiben erwartete 4 € je Reparatur beziehungsweise 80 € insgesamt. Bei nur zehn Aufträgen steigen die Stückkosten auf 18 €.",
    ],
    terms: [
      term("Stückkosten", "Fixkosten : Menge + variable Kosten je Stück."),
      term("Erwarteter Gewinn", "Umsatz − Gesamtkosten."),
    ],
    visual: sequence(
      "Vom Aufwand zum Preis",
      "Fixkosten auf Aufträge verteilen",
      "Variable Kosten je Auftrag addieren",
      "Preis am Bedarf und am Gewinnziel prüfen",
    ),
    takeaway: "Ein Preis, der bei 20 Aufträgen reicht, kann bei zehn Aufträgen zu niedrig sein.",
    quiz: check(
      "Was passiert mit den Stückkosten, wenn bei gleichen Fixkosten weniger Aufträge zustande kommen?",
      "Sie steigen.",
      ["Sie sinken immer.", "Sie bleiben zwingend gleich."],
      "Die unveränderten Fixkosten verteilen sich auf weniger Aufträge.",
    ),
    workshop: sort(
      "Fix oder variabel?",
      "Betrachte eine Woche mit unterschiedlich vielen Aufträgen.",
      ["Fixkosten", "Variable Kosten"],
      [
        ["Feste wöchentliche Miete", 0, "Sie fällt unabhängig von der Auftragszahl an."],
        ["Je Auftrag genau ein Schlauch", 1, "Der Materialverbrauch folgt der Auftragszahl."],
        ["Pauschale für das Werkzeug pro Woche", 0, "Die vereinbarte Pauschale bleibt gleich."],
      ],
      "Die Einordnung bezieht sich auf den gewählten Zeitraum und Kostenverlauf.",
    ),
    casework: file(
      "Weniger Aufträge",
      "Die Werkstatt zahlt 80 € Miete je Woche, verbraucht je Auftrag Material für 10 € und verlangt 18 €. Sie schafft zehn Aufträge.",
      [
        decide(
          "Wie hoch sind die Gesamtkosten?",
          "180 €",
          "100 €",
          "80 € Fixkosten plus 10 · 10 € Material.",
        ),
        decide(
          "Wie hoch ist das Ergebnis?",
          "0 €",
          "80 € Gewinn",
          "180 € Umsatz entsprechen 180 € Kosten.",
        ),
      ],
      "Bei zehn Aufträgen deckt der Preis in diesem Modell genau die Kosten.",
    ),
    tasks: {
      1: write(
        "Berechne bei 120 € Fixkosten, 30 Aufträgen und je 8 € Material den Stückpreis zur Kostendeckung.",
        ["Teile die Fixkosten durch 30.", "Addiere 8 €."],
        "120 € : 30 = 4 € Fixkosten je Auftrag. Plus 8 € Material ergibt das 12 € je Auftrag.",
        ["Fixkostenanteil", "Material berücksichtigt", "Kostendeckender Preis"],
      ),
      2: write(
        "Du verlangst 15 € bei 120 € Fixkosten und 8 € Material je Auftrag. Vergleiche das Ergebnis bei 30 und bei 15 Aufträgen.",
        ["Berechne Umsatz und Gesamtkosten getrennt.", "Erkläre die Wirkung auf das Ergebnis."],
        "Bei 30 Aufträgen: 450 € Umsatz − 360 € Kosten = 90 € Gewinn. Bei 15 Aufträgen: 225 € Umsatz − 240 € Kosten = 15 € Verlust. Die Fixkosten bleiben gleich.",
        ["Ergebnis bei 30 Aufträgen", "Ergebnis bei 15 Aufträgen", "Fixkostenwirkung"],
      ),
    },
    lab: "preis",
    practice: "preis",
  },
  {
    id: "kapitalbedarf",
    sourceIds: [],
    title: "Kapitalbedarf und Finanzierung",
    intro: "Plane, wie viel Geld Radklar vor der ersten Reparatur braucht und woher es kommt.",
    paragraphs: [
      "Zum **Kapitalbedarf** gehören langlebige Anschaffungen, erste Vorräte und eine Reserve für Zahlungen, bevor genug Geld eingeht. Die Finanzierung bestimmt, woher die Mittel kommen. Eigene Einlagen sind Eigenkapital. Ein Bankkredit ist Fremdkapital, das zurückgezahlt werden muss und gewöhnlich Zinsen kostet.",
      "Beispiel: Werkzeug 480 €, Material 160 €, Reserve 160 €. Bedarf: 800 €. Bei 500 € Eigenkapital fehlen 300 €. Ein Kredit deckt diese Lücke, erzeugt aber spätere Zahlungsverpflichtungen. Gebrauchte Werkzeuge oder ein günstigerer Start können den Kapitalbedarf verringern.",
    ],
    terms: [
      term("Kapitalbedarf", "Geldbedarf für Anschaffungen, Vorräte und Zahlungsreserve."),
      term(
        "Finanzierungslücke",
        "Kapitalbedarf abzüglich bereits zugesagter Mittel, sofern noch Geld fehlt.",
      ),
    ],
    visual: compare(
      "Bedarf und Mittelherkunft",
      "Bedarf · Werkzeug, Material, Reserve",
      "Finanzierung · Eigenmittel und Kredit",
    ),
    takeaway: "Ermittle zuerst den Bedarf und prüfe dann die Finanzierung und die späteren Zahlungen.",
    quiz: check(
      "Was ist ein Bankkredit für die Werkstatt?",
      "Fremdkapital",
      ["Ein Umsatzerlös", "Ein Materialaufwand bei Auszahlung"],
      "Das Geld fließt zu, zugleich entsteht eine Rückzahlungspflicht.",
    ),
    workshop: sort(
      "Bedarf oder Finanzierung?",
      "Ordne jeden Posten seiner Rolle zu.",
      ["Kapitalbedarf", "Finanzierung"],
      [
        ["Anschaffung des Montageständers", 0, "Sie braucht Geld."],
        ["Einlagen der Gründer", 1, "Sie stellen eigene Mittel bereit."],
        ["Startreserve für Zahlungen", 0, "Bargeld auf Vorrat ist Teil des Bedarfs."],
        ["Kredit der Bank", 1, "Er stellt geliehene Mittel bereit."],
      ],
      "Jeder geplante Bedarf braucht eine verlässliche Finanzierung.",
    ),
    casework: file(
      "Zu wenig Startkapital",
      "Werkzeug kostet 400 €, Vorräte 120 € und die Reserve soll 80 € betragen. Das Team bringt 500 € ein.",
      [
        decide("Wie hoch ist die Lücke?", "100 €", "500 €", "600 € Bedarf minus 500 € Eigenmittel."),
        decide(
          "Was verändert ein bewilligter Kredit über 100 €?",
          "Er deckt die Lücke und muss später zurückgezahlt werden.",
          "Er senkt den Bedarf auf 500 €.",
          "Der Kredit ändert die Finanzierung, der Bedarf bleibt 600 €.",
        ),
      ],
      "Prüfe im Finanzierungsplan auch, wie die späteren Rückzahlungen geleistet werden.",
    ),
    tasks: {
      1: write(
        "Berechne Bedarf und Lücke bei 700 € Werkzeug, 100 € Vorrat, 200 € Reserve und 750 € Eigenmitteln.",
        ["Summiere alle drei Bedarfspositionen.", "Ziehe verfügbare Mittel ab."],
        "700 € + 100 € + 200 € = 1 000 € Bedarf. Mit 750 € Eigenmitteln fehlen 250 €.",
        ["Bedarf", "Eigenmittel", "Lücke"],
      ),
      2: write(
        "Bei 250 € Finanzierungslücke spart gebrauchtes Werkzeug 150 €. Vergleiche Restkredit und vollständige Kreditfinanzierung der Lücke.",
        ["Welche Lücke bleibt?", "Was könnte am gebrauchten Werkzeug nachteilig sein?"],
        "Mit gebrauchtem Werkzeug fehlen noch 100 €. Ein kleinerer Kredit senkt normalerweise Zins- und Rückzahlungsbelastung. Der Betrieb sollte Zustand und Lebensdauer des Werkzeugs prüfen.",
        ["Restlücke", "Folge für Finanzierung", "Konkretes Werkzeugrisiko"],
      ),
    },
    lab: "kapital",
    practice: "kapital",
  },
  {
    id: "rechtsform",
    sourceIds: ["bgb", "bgb", "gmbhg"],
    title: "Rechtsformen und Haftung abwägen",
    intro: "Vergleiche drei Modelle für die Organisation eines Betriebs.",
    paragraphs: [
      "Beim **Einzelunternehmen** entscheidet eine Person und haftet grundsätzlich persönlich. Bei einer **GbR** verfolgen mehrere Personen einen gemeinsamen Zweck. Bei einer rechtsfähigen GbR haften die Gesellschafter grundsätzlich auch persönlich für Gesellschaftsschulden (§ 721 BGB).",
      "Für Verbindlichkeiten einer eingetragenen **GmbH** haftet grundsätzlich das Gesellschaftsvermögen (§ 13 Abs. 2 GmbHG). Das gesetzliche Mindeststammkapital beträgt 25 000 € (§ 5 Abs. 1 GmbHG). Persönliche Pflichten, etwa aus einer separat übernommenen Bürgschaft, bleiben möglich.",
      "Beispiel: Eine Erwachsene möchte alleine eine kleine Werkstatt betreiben. Ein Einzelunternehmen bietet ihr alleinige Leitung, bringt aber grundsätzlich persönliche Haftung mit sich. Im Schulprojekt vergleichst du Rechtsformen an Modellen. Ein reales Schulunternehmen braucht eine von der Schule vereinbarte Organisation.",
    ],
    terms: [
      term(
        "Rechtsform",
        "Rechtliche Organisationsform, die etwa Leitung, Kapital und Haftung beeinflusst.",
      ),
      term("Haftung", "Einstehen für Verbindlichkeiten."),
    ],
    visual: compare(
      "Drei Entscheidungen zur Rechtsform",
      "Einzelunternehmen · eine Person, grundsätzlich persönliche Haftung",
      "GbR · gemeinsamer Zweck, grundsätzlich persönliche Haftung",
      "GmbH · Gesellschaftsvermögen haftet grundsätzlich, Gründungsaufwand höher",
    ),
    takeaway: "Vergleiche Anzahl der Gründer, Leitung, Haftung, Kapital und Aufwand.",
    quiz: check(
      "Was haftet grundsätzlich für die Verbindlichkeiten einer eingetragenen GmbH?",
      "Das Gesellschaftsvermögen",
      ["Immer das gesamte Privatvermögen aller Gesellschafter", "Grundsätzlich niemand"],
      "Die GmbH ist selbst Trägerin der Verbindlichkeiten.",
    ),
    workshop: sort(
      "Welche typische Eigenschaft gehört wohin?",
      "Ordne den jeweils charakteristischen Hinweis zu.",
      ["Einzelunternehmen", "GbR", "GmbH"],
      [
        [
          "Eine natürliche Person betreibt den Betrieb allein.",
          0,
          "Das ist die Organisationsidee des Einzelunternehmens.",
        ],
        [
          "Mehrere Personen schließen sich für einen gemeinsamen Zweck zusammen, ohne im Modell eine Kapitalgesellschaft zu gründen.",
          1,
          "Das beschreibt hier die GbR.",
        ],
        ["Gesetzliches Mindeststammkapital von 25 000 €.", 2, "Hier gilt das GmbH-Gesetz."],
      ],
      "Ob eine Form passt, hängt von den Zielen und Risiken ab.",
    ),
    casework: file(
      "Werkstatt zu zweit",
      "Zwei Erwachsene wollen gemeinsam einen Betrieb führen. Sie vergleichen eine GbR mit einer GmbH.",
      [
        decide(
          "Welche Form birgt im Grundmodell persönliche Haftung für Gesellschaftsschulden?",
          "Die GbR",
          "Nur die eingetragene GmbH",
          "Gesellschafter einer rechtsfähigen GbR haften grundsätzlich persönlich.",
        ),
        decide(
          "Was prüfen sie bei der GmbH zusätzlich?",
          "Stammkapital und Gründungsaufwand",
          "Nur die Farbe der Werkstatttür",
          "Die Haftungsregel ist ein Kriterium unter mehreren.",
        ),
      ],
      "Eine Entscheidung muss Haftungsrisiko, Aufwand und Finanzierung zusammen betrachten.",
    ),
    tasks: {
      1: write(
        "Vergleiche Einzelunternehmen und eingetragene GmbH beim Zugriff auf das Privatvermögen der Inhaber.",
        ["Wer schuldet im jeweiligen Modell?", "Was bedeutet grundsätzlich?"],
        "Die Inhaberin des Einzelunternehmens haftet grundsätzlich persönlich. Bei der eingetragenen GmbH haftet für die GmbH-Verbindlichkeiten grundsätzlich ihr Gesellschaftsvermögen.",
        ["Einzelunternehmen", "GmbH", "Haftungsgegenstand"],
      ),
      2: write(
        "Zwei Personen mit wenig Startkapital erwägen GbR oder GmbH. Begründe den Zielkonflikt, ohne eine universelle Empfehlung zu geben.",
        ["Welche Form braucht Mindeststammkapital?", "Was unterscheidet die persönliche Haftung?"],
        "Eine GbR kann beim Start weniger formalen Aufwand und keine gesetzliche Stammeinlage verlangen, bringt aber grundsätzlich persönliche Haftung. Die GmbH begrenzt den Zugriff grundsätzlich auf ihr Vermögen, verlangt jedoch Stammkapital und formale Gründung.",
        ["Zwei Formen verglichen", "Haftung richtig", "Kapital oder Aufwand eingeordnet"],
      ),
    },
  },
  {
    id: "projektmanagement",
    sourceIds: [],
    title: "Geschäftsmodell im Team planen und auswerten",
    intro: "Macht aus der Idee einen überprüfbaren Projektplan.",
    paragraphs: [
      "Setzt ein Ziel mit Ergebnis, Messgröße und Termin. Zerlegt es in Arbeitspakete (Strukturplanung), klärt Zuständigkeiten und ordnet die Schritte nach ihren Abhängigkeiten (Ablaufplanung). Ein gemeinsam gepflegtes digitales Aufgabenbrett zeigt Status und Fristen. Haltet Entscheidungen und Gründe kurz fest.",
      "Beispiel: Radklar will bis zum Schulfest einen vierstündigen Probebetrieb mit zehn geprüften Reparaturen durchführen. Vor dem Aushang müssen Ort und Preis feststehen. Nach dem Fest vergleicht ihr Ziel und Ergebnis, erklärt Abweichungen und stellt Idee, Zahlen und nächste Schritte mit Belegen vor.",
    ],
    terms: [
      term("Meilenstein", "Prüfbarer Zwischenstand zu einem Termin."),
      term("Evaluation", "Ergebnisse mit Zielen vergleichen und Verbesserungen ableiten."),
    ],
    visual: sequence(
      "Projekt von der Idee zur Auswertung",
      "Ziel definieren",
      "Aufgaben, Rollen und Fristen planen",
      "Ergebnisse festhalten und präsentieren",
      "Soll und Ist vergleichen",
    ),
    takeaway: "Ein guter Plan zeigt, wer was bis wann liefert und wie ihr Erfolg beurteilt.",
    quiz: check(
      "Welche Formulierung ist überprüfbar?",
      "Bis Freitag sind zehn Testtermine gebucht.",
      ["Wir werden bald bekannt.", "Wir machen alles professionell."],
      "Termin und Anzahl machen die Zielerreichung prüfbar.",
    ),
    workshop: timeline("Abhängigkeiten im Projekt", [
      ["Ort und Öffnungszeit mit der Schule abklären", "Andere Schritte hängen davon ab."],
      ["Ort und Öffnungszeit bekannt machen", "Jetzt können Menschen planen."],
      ["Probebetrieb durchführen und Aufträge dokumentieren", "So entstehen Daten zur Auswertung."],
      [
        "Soll und Ist vergleichen und Verbesserung präsentieren",
        "Das Team leitet den nächsten Schritt ab.",
      ],
    ]),
    casework: file(
      "Acht statt zehn",
      "Beim Schulfest sind acht von zehn geplanten Reparaturen abgeschlossen. Zwei Räder warteten noch auf die Endkontrolle.",
      [
        decide(
          "Wie vergleicht das Team Soll und Ist?",
          "Acht fertige Reparaturen, zwei unter Ziel",
          "Zehn Reparaturen, weil alle Räder angekommen sind",
          "Gezählt werden vollständig geprüfte Reparaturen.",
        ),
        decide(
          "Welche Entscheidung folgt aus den Daten?",
          "Endkontrolle früher personell verstärken und erneut messen",
          "Die Reparaturzahl ungeprüft auf zehn korrigieren",
          "Auswertung soll ein belegtes Problem beheben.",
        ),
      ],
      "Präsentiert Ziel, Ergebnis und nächste Verbesserung gemeinsam.",
    ),
    tasks: {
      1: write(
        "Plane im Team einen kleinen Testbetrieb mit drei Arbeitspaketen, Zuständigkeiten und Terminen.",
        ["Welche Arbeit kommt zuerst?", "Wo sammelt ihr Status und Entscheidungen?"],
        "Bis Montag klärt Mia Ort und Zeit. Bis Mittwoch organisiert Deniz Material. Am Freitag leitet Lin den Test und erfasst fertige Reparaturen. Das Aufgabenbrett hält Abhängigkeiten und Status fest.",
        ["Drei Pakete", "Zuständigkeiten und Termine", "Gemeinsame Dokumentation"],
      ),
      2: write(
        "Euer Projekt erreicht acht von zehn Reparaturen. Entwirf eine Kurzpräsentation mit einer datenbasierten Änderung und ihrer Erfolgsmessung.",
        ["Zeige die Abweichung.", "Erkläre, was ihr messen wollt."],
        "Wir zeigen Ziel zehn und Ergebnis acht, nennen die Warteschlange vor der Endkontrolle als Beobachtung und teilen dort beim nächsten Test eine zweite Person ein. Wir messen danach erneut die Zahl vollständig geprüfter Räder.",
        ["Soll und Ist", "Begründete Änderung", "Messung für den nächsten Test"],
      ),
    },
  },
  {
    id: "bilanzaufbau",
    sourceIds: ["hgb"],
    title: "Eine Bilanz aufbauen",
    intro: "In der Bilanz siehst du, was Radklar hat und wie es finanziert ist.",
    paragraphs: [
      "Die Bilanz zeigt die Lage **an einem Stichtag**. Auf der Aktivseite steht die Mittelverwendung. Das Anlagevermögen dient längerfristig, das Umlaufvermögen wird beispielsweise verbraucht oder ist kurzfristig verfügbar. Im vereinfachten Aufbau ordnest du von schwerer zu leichter liquidierbar, etwa Werkzeuge, Vorräte, Bankguthaben.",
      "Auf der Passivseite steht die Mittelherkunft. Eigenkapital und danach länger- und kurzfristiges Fremdkapital zeigen die Finanzierung nach zunehmender Fälligkeit. Beide Bilanzseiten haben dieselbe Summe.",
      "Beispiel: Werkzeuge 600 €, Material 150 € und Bankguthaben 250 € ergeben 1 000 € Aktiva. Bei einem Darlehen von 400 € stehen auf der Passivseite 600 € Eigenkapital und 400 € Fremdkapital.",
    ],
    terms: [
      term("Aktiva", "Vermögen und damit Verwendung der Mittel."),
      term("Passiva", "Eigenkapital und Fremdkapital als Herkunft der Mittel."),
      term("Eigenkapital", "Im Modell das Vermögen abzüglich der Schulden."),
    ],
    visual: compare(
      "Radklar am Stichtag",
      "Aktiva · 600 € Werkzeuge + 150 € Vorräte + 250 € Bank",
      "Passiva · 600 € Eigenkapital + 400 € Darlehen",
    ),
    takeaway:
      "Aktiva und Passiva zeigen dieselben Mittel aus zwei Blickwinkeln und haben die gleiche Summe.",
    quiz: check(
      "Wohin gehört ein Bankguthaben?",
      "Ins Umlaufvermögen auf der Aktivseite",
      ["Ins Eigenkapital auf der Passivseite", "Als langfristiges Darlehen zu den Passiva"],
      "Das Guthaben ist ein verfügbarer Vermögenswert.",
    ),
    workshop: sort(
      "Vier Felder der Bilanz",
      "Ordne die Posten der Werkstatt zu.",
      ["Anlagevermögen", "Umlaufvermögen", "Eigenkapital", "Fremdkapital"],
      [
        ["Langfristig genutztes Werkzeug", 0, "Das Werkzeug bleibt länger im Betrieb."],
        ["Schläuche auf Lager", 1, "Sie sollen verbraucht oder verkauft werden."],
        [
          "Rechnerischer Überschuss des Vermögens über die Schulden",
          2,
          "Das ist das Eigenkapital im vereinfachten Modell.",
        ],
        ["Darlehen mit fünf Jahren Laufzeit", 3, "Es besteht eine Rückzahlungspflicht."],
      ],
      "Eigen- und Fremdkapital finanzieren zusammen die Aktiva.",
    ),
    casework: file(
      "Werkzeuge und Vorräte",
      "Radklar besitzt Geräte für 500 €, Vorräte für 160 € und Bankguthaben von 240 €. Die Darlehensschuld beträgt 300 €.",
      [
        decide(
          "Wie hoch ist das Umlaufvermögen?",
          "400 €",
          "900 €",
          "160 € Vorräte plus 240 € Bankguthaben.",
        ),
        decide(
          "Wie hoch ist das Eigenkapital?",
          "600 €",
          "300 €",
          "900 € Vermögen minus 300 € Darlehen.",
        ),
      ],
      "Auf beiden Seiten stehen 900 €, jeweils unterschiedlich gegliedert.",
    ),
    tasks: {
      1: write(
        "Erstelle die Bilanz zu 500 € Werkzeug, 100 € Vorrat, 200 € Bank und 300 € Darlehen.",
        ["Ordne zuerst die Aktiva.", "Ermittle die fehlenden Passiva."],
        "Aktiva: Werkzeug 500 €, Vorrat 100 €, Bank 200 €. Passiva: Eigenkapital 500 €, Darlehen 300 €. Beide Summen sind 800 €.",
        ["Aktiva richtig gegliedert", "Eigenkapital berechnet", "Gleiche Bilanzsummen"],
      ),
      2: write(
        "Eine Werkstatt hat bei gleicher Bilanzsumme wie Radklar 100 € mehr langfristige Schulden und 100 € weniger Eigenkapital. Erkläre, was sich sicher ändert und was du über die Bank weißt.",
        ["Betrachte beide Bilanzseiten.", "Kannst du aus der Passivseite das Bankguthaben ablesen?"],
        "Die Finanzierung enthält mehr langfristiges Fremdkapital und weniger Eigenkapital. Aus diesen Angaben allein ergibt sich keine Änderung des Bankguthabens.",
        ["Finanzierung geändert", "Bilanzsumme gleich", "Keine unbegründete Guthabenaussage"],
      ),
    },
    lab: "bilanz",
    labGoals: ["verlaengerung"],
    practice: "bilanz",
  },
  {
    id: "bilanzveraenderungen",
    sourceIds: ["hgb"],
    title: "Vier Bilanzveränderungen unterscheiden",
    intro: "Wechsle Geschäftsvorfälle und beobachte, welche Bilanzseiten sich bewegen.",
    paragraphs: [
      "Betrachte zunächst erfolgsneutrale Vorgänge. Beim **Aktivtausch** wächst ein Aktivposten, ein anderer schrumpft um denselben Betrag. Beim **Passivtausch** betrifft das zwei Passivposten. Bei der **Bilanzverlängerung** steigen Aktiv- und Passivseite gleich stark. Bei der **Bilanzverkürzung** sinken beide gleich stark.",
      "Beispiel: Werkzeug für 100 € per Banküberweisung kaufen ist ein Aktivtausch. Eine kurzfristige Lieferantenschuld in ein langfristiges Darlehen umwandeln ist ein Passivtausch. Eine Darlehensauszahlung aufs Konto verlängert die Bilanz. Die Tilgung per Bank verkürzt sie. Wir betrachten jeden Vorgang für sich und lassen Zinsen und Steuern in diesen Beispielen weg.",
    ],
    terms: [
      term(
        "Bilanzsumme",
        "Summe einer Bilanzseite. Sie ändert sich bei der Verlängerung und Verkürzung.",
      ),
      term("Tilgung", "Rückzahlung des geschuldeten Kreditbetrags."),
    ],
    visual: compare(
      "Wirkung auf die Summen",
      "Tausch · innerhalb einer Seite, Summen bleiben gleich",
      "Verlängerung · beide Summen steigen",
      "Verkürzung · beide Summen sinken",
    ),
    takeaway: "Bestimme beide betroffenen Posten und ihre Änderungsrichtung.",
    quiz: check(
      "Welche Veränderung bewirkt die Auszahlung eines neuen Darlehens aufs Bankkonto?",
      "Bilanzverlängerung",
      ["Aktivtausch", "Bilanzverkürzung"],
      "Bankguthaben und Darlehensschuld nehmen zu.",
    ),
    workshop: sort(
      "Vier Vorgänge, vier Muster",
      "Wähle die Veränderungsart.",
      ["Aktivtausch", "Passivtausch", "Verlängerung", "Verkürzung"],
      [
        ["Werkzeug wird sofort per Bank bezahlt.", 0, "Werkzeug steigt und Bank sinkt."],
        [
          "Lieferantenschuld wird in Darlehensschuld umgewandelt.",
          1,
          "Eine Schuld ersetzt die andere.",
        ],
        ["Ein Darlehen wird auf das Bankkonto ausgezahlt.", 2, "Bankguthaben und Schuld steigen."],
        [
          "Ein Darlehen wird über das Bankkonto teilweise getilgt.",
          3,
          "Bankguthaben und Schuld sinken.",
        ],
      ],
      "Vom Kontonamen allein kannst du die Veränderungsart nicht ablesen.",
    ),
    casework: file(
      "Geld aufs Konto und wieder zurück",
      "Die Werkstatt bekommt 200 € Kredit aufs Bankkonto. Später tilgt sie 50 € ohne Zinsen.",
      [
        decide(
          "Wie verändert die Auszahlung die Bilanzsumme?",
          "Sie steigt um 200 €.",
          "Sie bleibt unverändert.",
          "Bank und Fremdkapital steigen um 200 €.",
        ),
        decide(
          "Wie verändert die Tilgung die Summe gegenüber dem Zustand direkt davor?",
          "Sie sinkt um 50 €.",
          "Sie sinkt um 100 €.",
          "Jede Seite sinkt um 50 €. Bilanzsumme ist die Summe einer Seite.",
        ),
      ],
      "Insgesamt ergibt sich gegenüber dem Ausgangspunkt eine Erhöhung um 150 €.",
    ),
    tasks: {
      1: write(
        "Ordne Werkzeugkauf per Bank und Darlehenstilgung per Bank ein. Nenne in jedem Fall die zwei Posten.",
        ["Welche Seite hat das Guthaben?", "Wo stehen Werkzeug und Darlehen?"],
        "Werkzeugkauf: Werkzeug steigt, Bank sinkt, also Aktivtausch. Tilgung: Darlehen und Bank sinken, also Bilanzverkürzung.",
        ["Zwei Posten je Vorgang", "Richtungen richtig", "Arten richtig"],
      ),
      2: write(
        "Die Werkstatt kauft Werkzeug für 200 € auf Rechnung. Ein paar Tage später bezahlt sie per Bank. Erkläre die zwei Bilanzänderungen und den Endzustand.",
        ["Prüfe Kauf und Zahlung getrennt.", "Welche zwei Aktivposten bleiben verändert?"],
        "Beim Kauf entstehen Werkzeugzugang und Verbindlichkeit, die Bilanz verlängert sich. Bei Zahlung sinken Bank und Verbindlichkeit, sie verkürzt sich. Insgesamt sind Werkzeug 200 € höher und Bank 200 € niedriger, bei gleicher Bilanzsumme wie am Anfang.",
        ["Verlängerung begründet", "Verkürzung begründet", "Endzustand richtig"],
      ),
    },
    lab: "bilanz",
    labGoals: ["aktivtausch", "passivtausch", "verkuerzung"],
  },
]);
