import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

/** WWG LB 4 only: the plan of the other Ausbildungsrichtungen has no Lernbereich on capital markets. */
export const CAPITAL = place({ WWG: "4" }, [
  {
    id: "kapitalmarkt-akteure",
    title: "Geld- und Kapitalmarkt: Banken, Börse, Crowdfunding",
    intro: "Deine Ersparnis liegt auf dem Konto, ein Start-up braucht Geld für eine neue Maschine. Wer bringt beide zusammen?",
    paragraphs: [
      "Auf Finanzmärkten treffen Menschen, die Geld übrig haben, auf solche, die Geld brauchen. Auf dem **Geldmarkt** wird Geld kurzfristig verliehen, meist bis zu einem Jahr, vor allem zwischen Banken und mit der Zentralbank. Auf dem **Kapitalmarkt** geht es um langfristige Finanzierung: Unternehmen und Staaten geben Aktien und Anleihen aus oder nehmen langfristige Kredite auf.",
      "**Kreditinstitute** wie Sparkassen, Genossenschafts- und Privatbanken nehmen Einlagen an und vergeben Kredite. Dabei erfüllen sie wichtige Aufgaben: Sie bündeln viele kleine Einlagen zu großen Krediten (**Losgrößentransformation**), machen aus kurzfristigen Einlagen langfristige Kredite (**Fristentransformation**) und verteilen das Risiko auf viele Kreditnehmer (**Risikotransformation**). Einlagen sind in der EU bis 100 000 € je Kunde und Bank gesetzlich gesichert. Die **Börse** ist ein organisierter Handelsplatz für Wertpapiere. Bei einem Börsengang verkauft ein Unternehmen neue Aktien und erhält Eigenkapital; danach handeln Anleger die Aktien untereinander, und der Kurs bildet sich aus Angebot und Nachfrage.",
      "**Crowdfunding-Plattformen** vermitteln Geld vieler Einzelner an Projekte und junge Unternehmen. Beim Crowdinvesting beteiligen sich Anleger mit kleinen Beträgen, beim Crowdlending verleihen sie Geld gegen Zinsen, beim belohnungsbasierten Crowdfunding erhalten sie ein Produkt oder ein Dankeschön. Beispiel: Ein Start-up aus Regensburg sammelt über eine Plattform 200 000 € von 800 Anlegern für eine Produktionsanlage, je durchschnittlich 250 €. Für junge Firmen ist das eine Chance, an Geld zu kommen, das Banken ihnen nicht leihen würden; für Anleger ist es riskant bis zum Totalverlust. Weitere Akteure sind Versicherungen, Investmentfonds und die Zentralbank; die BaFin und die Bundesbank beaufsichtigen den Markt.",
    ],
    terms: [
      term("Kapitalmarkt", "Markt für langfristige Finanzierung über Aktien, Anleihen und langfristige Kredite."),
      term("Fristentransformation", "Banken vergeben aus kurzfristigen Einlagen langfristige Kredite."),
      term("Crowdfunding", "Finanzierung eines Projekts oder Unternehmens durch viele Geldgeber über eine Internetplattform."),
    ],
    visual: sequence(
      "Wie Ersparnis zur Investition wird",
      "Haushalte sparen",
      "Banken, Börse oder Plattform sammeln das Geld",
      "Unternehmen erhalten Kredite oder Eigenkapital",
      "Sie investieren in Maschinen, Gebäude, Forschung",
      "Anleger erhalten Zinsen, Dividenden oder Kursgewinne",
    ),
    takeaway:
      "Geld- und Kapitalmarkt bringen Sparer und Investoren zusammen. Banken transformieren Losgrößen, Fristen und Risiken, die Börse handelt Wertpapiere, Crowdfunding-Plattformen vermitteln Geld vieler Kleinanleger. So wird Ersparnis zu Investition und Wachstum.",
    quiz: check(
      "Eine Bank vergibt aus vielen Sparguthaben einen Kredit über 30 Jahre für ein Haus. Welche Aufgabe erfüllt sie vor allem?",
      "Fristentransformation: Aus kurzfristigen Einlagen wird ein langfristiger Kredit.",
      ["Risikotransformation: Sie schließt jedes Risiko aus.", "Börsenhandel: Sie verkauft das Haus an der Börse."],
      "Sparer wollen ihr Geld oft jederzeit abheben, der Hauskäufer braucht es für Jahrzehnte.",
    ),
    workshop: sort(
      "Welcher Akteur?",
      "Ordne jeden Vorgang dem Akteur zu, der im Mittelpunkt steht.",
      ["Kreditinstitut", "Börse", "Crowdfunding-Plattform"],
      [
        ["Eine Handwerkerin erhält von ihrer Sparkasse einen Kredit für einen neuen Transporter.", 0, "Die Bank vergibt einen Kredit aus Einlagen."],
        ["Ein Anleger kauft Aktien eines Autobauers von einem anderen Anleger.", 1, "Wertpapiere werden auf dem Handelsplatz gehandelt."],
        ["500 Menschen finanzieren mit je 100 € ein Café und erhalten dafür einen Anteil am Gewinn.", 2, "Viele kleine Beträge über eine Plattform: Crowdinvesting."],
        ["Ein Unternehmen gibt beim Börsengang neue Aktien aus.", 1, "Es beschafft Eigenkapital über die Börse."],
        ["Eine Studentin legt ihr Erspartes auf ein Tagesgeldkonto.", 0, "Einlagen bei einer Bank."],
      ],
      "Alle drei Akteure lenken Ersparnis in Investitionen, aber mit unterschiedlichen Risiken.",
    ),
    casework: file(
      "Ein Start-up sucht Geld",
      "Ein Start-up aus Regensburg hat einen Prototyp für recycelbare Verpackungen gebaut. Für eine Produktionsanlage braucht es 200 000 €. Die Hausbank lehnt einen Kredit ab, weil Sicherheiten fehlen.",
      [
        decide(
          "Warum lehnt die Bank wahrscheinlich ab?",
          "Das Risiko ist ihr ohne Sicherheiten und Umsätze zu hoch.",
          "Banken dürfen Start-ups grundsätzlich kein Geld leihen.",
          "Banken verleihen das Geld ihrer Sparer und müssen Risiken begrenzen.",
        ),
        decide(
          "Welche Alternative passt?",
          "Crowdinvesting über eine Plattform, bei dem viele Anleger kleine Beträge geben",
          "Ein Börsengang noch in diesem Monat",
          "Für einen Börsengang ist das Unternehmen viel zu klein; Crowdfunding ist für junge Firmen gedacht.",
        ),
        decide(
          "Was sollten die Anleger bedenken?",
          "Sie können ihr Geld ganz verlieren, wenn das Start-up scheitert.",
          "Ihr Geld ist wie auf dem Sparkonto bis 100 000 € gesichert.",
          "Die Einlagensicherung gilt nur für Bankeinlagen, nicht für Beteiligungen.",
        ),
      ],
      "Crowdfunding schließt eine Finanzierungslücke, verlagert aber das Risiko auf viele Kleinanleger.",
    ),
    tasks: {
      1: write(
        "Erkläre die drei Transformationsaufgaben der Banken und ihre Bedeutung für die Wirtschaft.",
        ["Was wollen Sparer, was brauchen Kreditnehmer?", "Was hätte die Wirtschaft ohne Banken nicht?"],
        "Losgrößentransformation: Banken bündeln viele kleine Einlagen zu großen Krediten. Fristentransformation: Aus kurzfristigen Einlagen werden langfristige Kredite. Risikotransformation: Die Bank verteilt Kredite auf viele Schuldner, sodass ein Ausfall nicht einen einzelnen Sparer trifft. Ohne diese Aufgaben fänden Sparer und Investoren kaum zueinander, und viele Investitionen würden nicht finanziert.",
        ["Erklärt alle drei Transformationen", "Bezieht Sparer und Kreditnehmer ein", "Nennt die gesamtwirtschaftliche Bedeutung"],
      ),
      2: write(
        "Analysiere die Bedeutung von Crowdfunding-Plattformen für die Wirtschaft und beurteile, ob sie für Schülerinnen und Schüler eine geeignete Geldanlage sind.",
        ["Welche Lücke schließen sie?", "Welche Risiken tragen die Anleger?"],
        "Crowdfunding-Plattformen geben jungen Unternehmen Zugang zu Kapital, das Banken ohne Sicherheiten nicht verleihen. Sie fördern so Innovation und Gründungen und lassen Bürger an Projekten in ihrer Region teilhaben. Anleger tragen aber ein hohes Risiko bis zum Totalverlust, und Anteile lassen sich oft jahrelang nicht verkaufen. Für Schüler mit kleinem Vermögen eignen sie sich höchstens mit einem kleinen Betrag, den sie verlieren können, nicht als Hauptanlage.",
        ["Beschreibt die Finanzierungsfunktion", "Nennt Risiken und fehlende Liquidität", "Begründet ein Urteil für die eigene Lage"],
      ),
    },
    sourceIds: ["bafin", "einlagensicherung", "boerse", "bbk-aufsicht", "einsig"],
  },
  {
    id: "anlageentscheidungen",
    title: "Sparmotive und Kriterien der Geldanlage",
    intro: "1 000 € von Oma. Aufs Sparbuch, in Aktien oder in ein nachhaltiges Projekt?",
    paragraphs: [
      "Am Anfang jeder Anlageentscheidung steht die Frage nach dem **Sparmotiv**: Wofür spare ich? **Zwecksparen** dient einem bestimmten Ziel wie Führerschein, Auto oder Studium. Mit einer **Notreserve** sichert man sich gegen unerwartete Ausgaben ab, etwa eine kaputte Waschmaschine. **Altersvorsorge** soll das Einkommen im Ruhestand ergänzen. **Vermögensbildung** zielt darauf, langfristig Vermögen aufzubauen. Vom Motiv hängt ab, wie lange das Geld angelegt werden kann und wie viel Risiko tragbar ist.",
      "Jede Geldanlage beurteilt man an drei Kriterien. **Rentabilität**: Wie hoch ist der Ertrag, etwa Zinsen, Dividenden oder Kursgewinne? **Sicherheit**: Wie wahrscheinlich ist es, dass das Geld erhalten bleibt? **Liquidität**: Wie schnell und ohne Verlust komme ich an mein Geld? Die drei Ziele stehen im Konflikt; man spricht vom **magischen Dreieck der Geldanlage**. Tagesgeld ist sicher und liquide, bringt aber wenig Zinsen. Aktien versprechen langfristig mehr Rendite, schwanken aber stark. Beispiel: Wer sein Geld für den Führerschein in einem Jahr braucht, sollte es nicht in Aktien anlegen, auch wenn sie mehr versprechen; ein Kurssturz kurz vor der Prüfung wäre fatal.",
      "Als viertes Kriterium gewinnen **ethische Aspekte** an Bedeutung: Wie verdient das Unternehmen sein Geld, wie geht es mit Umwelt, Beschäftigten und Menschenrechten um? Nachhaltige Anlagen schließen etwa Waffen- oder Kohleunternehmen aus oder bevorzugen Firmen mit guten Umwelt- und Sozialstandards. Bezeichnungen wie „grün“ oder „nachhaltig“ sind aber nicht immer streng geprüft. Eine **reflektierte Anlageentscheidung** klärt also: Motiv und Anlagedauer, persönliche Risikobereitschaft, die Gewichtung der vier Kriterien, und sie verteilt das Geld auf mehrere Anlagen.",
    ],
    terms: [
      term("Magisches Dreieck der Geldanlage", "Zielkonflikt zwischen Rentabilität, Sicherheit und Liquidität; keine Anlage erfüllt alle drei optimal."),
      term("Liquidität", "Wie schnell und ohne Verlust eine Anlage in Bargeld oder Kontoguthaben umgewandelt werden kann."),
      term("Nachhaltige Geldanlage", "Anlage, die neben dem Ertrag ökologische, soziale und ethische Kriterien berücksichtigt."),
    ],
    visual: compare(
      "Vier Fragen vor jeder Anlage",
      "Rentabilität: Wie viel bringt sie?",
      "Sicherheit: Wie sicher ist mein Geld?",
      "Liquidität: Wie schnell komme ich heran?",
      "Ethik: Womit wird das Geld verdient?",
    ),
    takeaway:
      "Das Sparmotiv bestimmt Anlagedauer und tragbares Risiko. Rentabilität, Sicherheit und Liquidität bilden das magische Dreieck; ethische Aspekte kommen hinzu. Eine reflektierte Entscheidung gewichtet die Kriterien und streut das Geld.",
    quiz: check(
      "Warum heißt das Dreieck aus Rentabilität, Sicherheit und Liquidität „magisch“?",
      "Weil keine Anlage alle drei Ziele zugleich optimal erfüllt",
      ["Weil sich das Geld darin von selbst vermehrt", "Weil Banken die drei Ziele geheim halten"],
      "Mehr Rendite kostet in der Regel Sicherheit oder Liquidität; man muss abwägen.",
    ),
    workshop: sort(
      "Welches Sparmotiv?",
      "Ordne jede Person ihrem Sparmotiv zu.",
      ["Zwecksparen", "Notreserve", "Altersvorsorge", "Vermögensbildung"],
      [
        ["Tom legt jeden Monat 50 € zur Seite, um in zwei Jahren den Führerschein zu bezahlen.", 0, "Ein konkretes Ziel mit festem Zeitpunkt."],
        ["Aylin hält drei Nettogehälter auf dem Tagesgeldkonto für unerwartete Ausgaben.", 1, "Eine Reserve, die jederzeit verfügbar sein muss."],
        ["Herr Weber, 35, spart zusätzlich für die Zeit nach dem Berufsleben.", 2, "Ergänzung der gesetzlichen Rente."],
        ["Eine Familie legt langfristig Geld an, um irgendwann ein Haus zu kaufen oder zu vererben.", 3, "Aufbau eines Vermögens über viele Jahre."],
      ],
      "Je weiter das Ziel entfernt ist, desto mehr Schwankungen kann eine Anlage verkraften.",
    ),
    casework: file(
      "Lenas 1 000 €",
      "Lena, 17, bekommt 1 000 € geschenkt. 300 € will sie in einem Jahr für den Führerschein nutzen, den Rest möchte sie langfristig anlegen. Ihr ist wichtig, dass ihr Geld nicht in Kohlekraftwerke fließt.",
      [
        decide(
          "Wie sollte sie die 300 € für den Führerschein anlegen?",
          "Sicher und liquide, etwa auf einem Tagesgeldkonto",
          "In Aktien eines einzelnen jungen Unternehmens",
          "Für einen festen Termin in einem Jahr zählen Sicherheit und Liquidität mehr als Rendite.",
        ),
        decide(
          "Welche Anlage passt eher zum langfristigen Rest?",
          "Ein breit gestreuter Aktienfonds mit Nachhaltigkeitskriterien",
          "Bargeld unter der Matratze, weil es am liquidesten ist",
          "Langfristig können Schwankungen ausgesessen werden; Streuung und Nachhaltigkeit entsprechen ihren Kriterien.",
        ),
      ],
      "Lena teilt ihr Geld nach Motiven auf und gewichtet die Kriterien je Teil anders: Das ist eine reflektierte Anlageentscheidung.",
    ),
    tasks: {
      1: write(
        "Erkläre das magische Dreieck der Geldanlage an Tagesgeld und Aktien.",
        ["Wie schneidet jede Anlage bei den drei Kriterien ab?", "Warum gibt es keine perfekte Anlage?"],
        "Tagesgeld ist sehr sicher, weil die Einlagen gesichert sind, und sehr liquide, weil man jederzeit an das Geld kommt; die Rentabilität ist aber gering. Aktien bieten langfristig höhere Rendite, schwanken aber stark und sind daher weniger sicher; verkaufen kann man sie zwar schnell, aber vielleicht gerade mit Verlust. Keine Anlage erfüllt alle drei Ziele optimal; deshalb muss man abwägen.",
        ["Bewertet Tagesgeld an allen drei Kriterien", "Bewertet Aktien an allen drei Kriterien", "Erklärt den Zielkonflikt"],
      ),
      2: write(
        "Triff eine reflektierte Anlageentscheidung für 5 000 €, die du in fünf Jahren für ein Studium im Ausland brauchst. Begründe die Aufteilung mit Sparmotiv und allen vier Kriterien.",
        ["Wie lange ist das Geld gebunden, wie viel Risiko ist tragbar?", "Welche Rolle spielen ethische Aspekte für dich?"],
        "Das Motiv ist Zwecksparen mit festem Zeitpunkt in fünf Jahren. Deshalb hat Sicherheit hohen Vorrang. Ich lege 3 000 € als Festgeld oder in Bundeswertpapieren mit passender Laufzeit an: sicher, etwas besser verzinst als Tagesgeld. 1 000 € bleiben auf dem Tagesgeld, damit ich flexibel bleibe. 1 000 € investiere ich in einen breit gestreuten, nachhaltigen Aktienfonds für mehr Rendite; Verluste dort würden das Studium nicht gefährden. Ethisch ist mir wichtig, dass der Fonds Kohle und Waffen ausschließt.",
        ["Leitet die Aufteilung aus Motiv und Dauer ab", "Begründet mit Rentabilität, Sicherheit, Liquidität und Ethik", "Streut das Geld nachvollziehbar"],
      ),
    },
    lab: "dreieck",
    sourceIds: ["vz-anlegen", "bafin", "einlagensicherung"],
  },
  {
    id: "anlageformen",
    title: "Anlageformen im Vergleich: Konto, Anleihe, Aktie, Fonds",
    intro: "Tagesgeld, Bundesanleihe, Aktie, ETF: Was steckt dahinter, und wie viel bringt es?",
    paragraphs: [
      "**Kontoanlagen** wie Tagesgeld und Festgeld sind einfache Bankeinlagen. Tagesgeld ist täglich verfügbar, Festgeld für eine feste Zeit gebunden und dafür meist etwas besser verzinst. Beide sind bis 100 000 € je Kunde und Bank gesetzlich gesichert. Eine **Anleihe** ist ein verbrieftes Darlehen an einen Staat oder ein Unternehmen: Der Anleger erhält feste Zinsen und am Ende den Nennwert zurück. Bundeswertpapiere gelten als sehr sicher, Unternehmensanleihen bieten mehr Zinsen bei höherem Ausfallrisiko. Wer eine Anleihe unter 100 % kauft, gewinnt bis zur Rückzahlung zusätzlich Kurswert.",
      "Eine **Aktie** ist ein Anteil an einem Unternehmen. Aktionäre sind Miteigentümer, erhalten einen Teil des Gewinns als **Dividende** und profitieren von steigenden Kursen; sie tragen aber das Risiko von Kursverlusten bis zum Totalverlust. Die **Rendite** fasst Erträge und Kursveränderung zusammen: Beispiel: Du kaufst eine Aktie für 80 €, erhältst 2 € Dividende und verkaufst sie nach einem Jahr für 86 €. Dein Ertrag beträgt 6 € + 2 € = 8 €, die Rendite 8 : 80 = 10 %. Fällt der Kurs dagegen auf 70 €, beträgt der Ertrag 70 − 80 + 2 = −8 €, also −10 %.",
      "**Investmentfonds** bündeln das Geld vieler Anleger und investieren es in viele Wertpapiere; das streut das Risiko. Ein **ETF** ist ein börsengehandelter Fonds, der meist einen Index wie den DAX oder einen weltweiten Aktienindex nachbildet und geringe Kosten hat. Daneben gibt es Immobilien, Gold oder **Kryptowerte**; Letztere schwanken extrem und sind nicht durch eine Einlagensicherung geschützt. Wichtig bei allen Formen: Kosten und Steuern mindern die Rendite, und hohe versprochene Renditen sind fast immer mit hohen Risiken verbunden. Die Verbraucherzentralen und die BaFin warnen regelmäßig vor unseriösen Angeboten.",
    ],
    terms: [
      term("Anleihe", "Verbrieftes Darlehen an einen Staat oder ein Unternehmen mit festen Zinsen und Rückzahlung zum Nennwert."),
      term("Aktie", "Anteil am Eigenkapital eines Unternehmens; berechtigt zu Dividende und Stimmrecht."),
      term("ETF", "Börsengehandelter Fonds, der meist einen Aktienindex nachbildet und das Geld breit streut."),
    ],
    visual: compare(
      "Anlageformen und ihr typisches Profil",
      "Tagesgeld: sehr sicher, sehr liquide, wenig Ertrag",
      "Festgeld und Bundesanleihen: sicher, gebunden, etwas mehr Ertrag",
      "Aktien einzeln: hohe Chancen, hohe Schwankungen",
      "Breit gestreuter Fonds oder ETF: Chancen der Aktien, Risiko verteilt",
      "Kryptowerte: extreme Schwankungen, keine Einlagensicherung",
    ),
    takeaway:
      "Kontoanlagen sind sicher und liquide, Anleihen bringen feste Zinsen, Aktien Dividenden und Kurschancen bei hohem Risiko. Fonds und ETFs streuen das Risiko. Rendite = Ertrag : eingesetztes Kapital · 100; hohe Renditeversprechen bedeuten hohe Risiken.",
    quiz: check(
      "Was erwirbt man mit einer Aktie?",
      "Einen Anteil am Unternehmen mit Anspruch auf Dividende",
      ["Ein Darlehen an das Unternehmen mit festen Zinsen", "Ein gesichertes Guthaben bei einer Bank"],
      "Aktionäre sind Miteigentümer; Anleihegläubiger sind Kreditgeber mit festen Zinsen.",
    ),
    workshop: sort(
      "Welche Anlageform?",
      "Ordne jede Beschreibung zu.",
      ["Tagesgeld", "Anleihe", "Aktie", "ETF"],
      [
        ["Du leihst dem Bund Geld für zehn Jahre und erhältst jedes Jahr feste Zinsen.", 1, "Ein verbrieftes Darlehen an den Staat."],
        ["Du bist Miteigentümerin eines Sportartikelherstellers und darfst auf der Hauptversammlung abstimmen.", 2, "Eine Beteiligung am Eigenkapital."],
        ["Mit einem Kauf investierst du in die 40 Unternehmen des DAX.", 3, "Ein Indexfonds bildet den DAX nach."],
        ["Du kannst jederzeit über dein Geld verfügen, es ist gesetzlich gesichert.", 0, "Eine täglich verfügbare Bankeinlage."],
        ["Du erhältst am Ende der Laufzeit den Nennwert zurück.", 1, "Rückzahlung zum Nennwert ist typisch für Anleihen."],
      ],
      "Jede Form hat ihr eigenes Verhältnis von Ertrag, Sicherheit und Verfügbarkeit.",
    ),
    casework: file(
      "Ein verlockendes Angebot",
      "In einem Video verspricht ein Influencer: „Mit meinem Kryptofonds machst du garantiert 30 % Rendite im Monat, ganz ohne Risiko!“ Ein Mitschüler will 500 € investieren.",
      [
        decide(
          "Wie ist das Versprechen einzuschätzen?",
          "Unseriös: Hohe Renditen ohne Risiko gibt es nicht.",
          "Glaubwürdig, weil Kryptowerte immer steigen.",
          "Rendite und Risiko hängen zusammen; „garantiert“ und „ohne Risiko“ sind Warnsignale.",
        ),
        decide(
          "Was schützt der Einlagenschutz in diesem Fall?",
          "Nichts: Er gilt nur für Bankeinlagen, nicht für solche Angebote.",
          "Die ganzen 500 €, weil der Betrag unter 100 000 € liegt.",
          "Die gesetzliche Einlagensicherung deckt keine Kryptowerte und keine Fonds.",
        ),
      ],
      "Bei solchen Angeboten hilft ein Blick in die Warnungen der BaFin und der Verbraucherzentralen.",
    ),
    tasks: {
      1: write(
        "Berechne die Rendite: Kauf einer Aktie für 50 €, Dividende 1,50 €, Verkauf nach einem Jahr für 53 €. Erkläre, warum die Rendite einer Aktie unsicher ist.",
        ["Ertrag = Kursveränderung + Dividende", "Wovon hängen Kurs und Dividende ab?"],
        "Ertrag: 53 € − 50 € + 1,50 € = 4,50 €. Rendite: 4,50 : 50 · 100 = 9 %. Die Rendite ist unsicher, weil der Kurs von Angebot und Nachfrage an der Börse abhängt und die Dividende vom Gewinn des Unternehmens. Beides kann sinken; dann wird die Rendite klein oder negativ.",
        ["Berechnet den Ertrag richtig", "Berechnet die Rendite richtig", "Begründet die Unsicherheit"],
      ),
      2: write(
        "Vergleiche eine Bundesanleihe, eine einzelne Aktie und einen weltweit gestreuten ETF für das Ziel Altersvorsorge über 40 Jahre und treffe eine begründete Entscheidung.",
        ["Was zählt bei 40 Jahren Anlagedauer?", "Wie wirken Streuung und Kosten?"],
        "Die Bundesanleihe ist sehr sicher, bringt aber über Jahrzehnte nur eine geringe Rendite, die nach Inflation wenig übrig lässt. Eine einzelne Aktie kann viel bringen, aber auch wertlos werden; das ist für die Altersvorsorge zu riskant. Ein weltweit gestreuter ETF verbindet die Ertragschancen von Aktien mit breiter Streuung und geringen Kosten; Schwankungen gleichen sich über 40 Jahre eher aus. Ich wähle den ETF als Hauptbaustein und ergänze ihn kurz vor dem Ruhestand um sichere Anlagen.",
        ["Bewertet alle drei Formen", "Berücksichtigt Anlagedauer, Streuung und Kosten", "Trifft eine begründete Entscheidung"],
      ),
    },
    practice: "rendite",
    sourceIds: ["vz-anlegen", "bafin", "einlagensicherung", "boerse"],
  },
]);
