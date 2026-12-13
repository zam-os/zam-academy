import type { Lesson } from "../model/types";

export const LESSONS_BWL_3_BEWERTUNG: Lesson[] = [
  /* ---------------------------------------------------------------- BWL 1 */
  {
    id: "bw3-bewertungsmassstaebe",
    subject: "bwl",
    lb: 3,
    title: "Handelsrechtliche Bewertungsmaßstäbe",
    intro: "Bevor ein Vermögensgegenstand in der Bilanz steht, braucht er einen rechtssicheren Wertmaßstab.",
    paragraphs: [
      "Das Handelsgesetzbuch (§ 255 Abs. 1 HGB) legt fest, wie gekaufte Vermögensgegenstände beim Zugang bewertet werden: Ausgangspunkt ist der Netto-Anschaffungspreis. Anschaffungspreisminderungen wie Rabatt und Skonto werden abgezogen; Anschaffungsnebenkosten wie Fracht, Transportversicherung, Fundament und Montage werden hinzugerechnet, weil sie die Anlage in den betriebsbereiten Zustand versetzen. Die abziehbare Vorsteuer gehört bei vorsteuerabzugsberechtigten Unternehmen nicht zu den Anschaffungskosten; nachträgliche Anschaffungskosten bleiben im Lehrplan ausgeklammert.",
      "Beispiel der fiktiven Isarwerk AG: Eine Fräsmaschine kostet 100.000 Euro netto abzüglich 10 Prozent Rabatt (90.000 Euro Zieleinkaufspreis) und 2 Prozent Skonto (88.200 Euro Barpreis). Zuzüglich 14.300 Euro für Fracht, Fundament und Montage betragen die Anschaffungskosten genau 102.500 Euro. Für die spätere Folgebewertung am Bilanzstichtag werden diese Anschaffungskosten (bei abnutzbaren Anlagen nach planmäßiger Abschreibung die fortgeführten Anschaffungskosten) mit dem beizulegenden Wert oder dem Marktpreis verglichen.",
    ],
    takeaway:
      "Anschaffungskosten sind der Netto-Kaufpreis minus Rabatt und Skonto plus einzeln zurechenbare Anschaffungsnebenkosten; sie bilden die gesetzliche Obergrenze der Bilanzbewertung.",
    sourceIds: ["lp-bwl", "hgb255", "hgb253"],
    lab: "anschaffung",
    practice: "anschaffung",
    quiz: {
      question: "Welche Position erhöht die Anschaffungskosten einer neuen Maschine nach § 255 Abs. 1 HGB?",
      answer: "Netto-Montagekosten zur Herstellung der Betriebsbereitschaft",
      wrong: [
        "Abziehbare Vorsteuer auf den Maschinenkauf",
        "Gewährter Lieferantenrabatt auf den Listenpreis",
      ],
      explanation:
        "Einzeln zurechenbare Anschaffungsnebenkosten wie Montage erhöhen die Anschaffungskosten; Rabatte mindern sie und abziehbare Vorsteuer ist erfolgs- und bilanzwertneutral.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Position ihrer Wirkung auf die Anschaffungskosten einer technischen Anlage zu.",
      categories: ["Erhöht Anschaffungskosten", "Mindert Anschaffungskosten", "Kein Bestandteil der AK"],
      entries: [
        {
          text: "Spezialtransport und Montage der Fräsmaschine im Werk (netto).",
          target: 0,
          feedback: "Anschaffungsnebenkosten zur Herstellung der Betriebsbereitschaft erhöhen die AK.",
        },
        {
          text: "2 Prozent Skonto bei fristgerechter Überweisung.",
          target: 1,
          feedback: "Skonto ist eine Anschaffungspreisminderung und kürzt die AK zwingend.",
        },
        {
          text: "19 Prozent Umsatzsteuer auf der Eingangsrechnung eines vorsteuerabzugsberechtigten Betriebs.",
          target: 2,
          feedback: "Abziehbare Vorsteuer ist eine Forderung gegen das Finanzamt und kein Teil der AK.",
        },
        {
          text: "Laufende Wartungskosten im dritten Nutzungsjahr.",
          target: 2,
          feedback: "Spätere Wartung ist laufender Aufwand der Periode und kein Teil der Anschaffungskosten.",
        },
      ],
      conclusion:
        "Nur der geminderte Netto-Kaufpreis und die bis zur Betriebsbereitschaft nötigen Nebenkosten gehen in die Anschaffungskosten ein.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG erhält für eine Maschine eine Bruttorechnung über 119.000 Euro, zahlt mit 2 Prozent Skonto und bezahlt zusätzlich 4.000 Euro netto für das Fundament. Erkläre Schritt für Schritt, warum nicht 119.000 Euro als Anschaffungskosten angesetzt werden.",
        hints: [
          "Trenne Netto-Kaufpreis und abziehbare Vorsteuer",
          "Nenne die Wirkung von Skonto und Fundamentkosten nach § 255 Abs. 1 HGB",
        ],
        model:
          "Die 119.000 Euro enthalten 19 Prozent Umsatzsteuer; der Netto-Kaufpreis beträgt 100.000 Euro, da die Vorsteuer abziehbar ist und nicht zu den Anschaffungskosten zählt. Nach Abzug von 2 Prozent Skonto (2.000 Euro) bleiben 98.000 Euro Barpreis. Die 4.000 Euro für das Fundament sind Anschaffungsnebenkosten zur Herstellung der Betriebsbereitschaft, sodass die Anschaffungskosten 102.000 Euro betragen.",
        criteria: [
          "Netto-Kaufpreis ohne Vorsteuer korrekt herausstellen",
          "Skonto als Preisminderung abziehen",
          "Fundament als Anschaffungsnebenkosten begründet addieren",
        ],
      },
      2: {
        prompt:
          "Beurteile die Aussage eines Auszubildenden: ‚Wenn eine Maschine nach zwei Jahren am Markt 20.000 Euro teurer gehandelt wird als bei unserem Kauf, sollten wir sie in der Bilanz höher ansetzen, damit unser Eigenkapital stärker aussieht.‘",
        hints: [
          "Ziehe das Anschaffungskosten- und Vorsichtsprinzip heran",
          "Grenze Anschaffungskosten, Marktpreis und beizulegenden Wert voneinander ab",
        ],
        model:
          "Die Aussage verstößt gegen § 253 Abs. 1 HGB und das Vorsichtsprinzip: Anschaffungskosten (bei abnutzbaren Anlagen fortgeführt um planmäßige Abschreibungen) bilden die absolute Bewertungsobergrenze. Ein höherer Marktpreis stellt einen noch nicht realisierten Gewinn dar, der nach dem Realisationsprinzip nicht ausgewiesen werden darf. Gläubiger würden sonst über eine künstlich aufgeblähte Eigenkapitalbasis getäuscht.",
        criteria: [
          "Anschaffungskosten als gesetzliche Obergrenze benennen",
          "Vorsichts- und Realisationsprinzip sachgerecht anwenden",
          "Auswirkung auf Gläubigerschutz und Bilanzwahrheit bewerten",
        ],
      },
    },
  },
  {
    id: "bw3-bilanzbewertung",
    subject: "bwl",
    lb: 3,
    title: "Bilanzpositionen nach HGB bewerten",
    intro: "Am Bilanzstichtag schützt das Vorsichtsprinzip Gläubiger vor zu optimistischen Wertansätzen.",
    paragraphs: [
      "Die handelsrechtliche Bewertung folgt klaren Grundsätzen (§ 252 HGB): Unternehmensfortführung (Going-concern-Prinzip), Einzelbewertung sowie das Vorsichtsprinzip mit Imparitätsprinzip (vorhersehbare Verluste werden sofort erfasst, Gewinne erst bei Realisation). Daraus folgen je nach Bilanzposition unterschiedliche Regeln: Technische Anlagen werden planmäßig linear abgeschrieben und bei voraussichtlich dauerhafter Wertminderung zusätzlich außerplanmäßig abgeschrieben (gemildertes Niederstwertprinzip, im Lehrplan ohne Wertaufholung). Wertpapiere des Finanzanlagevermögens folgen ebenfalls dem gemilderten Niederstwertprinzip, verlangen aber bei späterer Kurserholung eine Wertaufholung bis höchstens zu den Anschaffungskosten (§ 253 Abs. 5 HGB).",
      "Im Umlaufvermögen (Roh-, Hilfs-, Betriebsstoffe und Fremdbauteile) gilt das strenge Niederstwertprinzip (§ 253 Abs. 4 HGB): Der Endbestand wird mit dem gewogenen Durchschnittswertverfahren ermittelt und zwingend mit dem niedrigeren Marktpreis angesetzt. Auf der Passivseite müssen für ungewisse künftige Verpflichtungen wie Betriebsrenten Pensionsrückstellungen (§ 249 HGB) gebildet werden; sie werden in Höhe des nach vernünftiger kaufmännischer Beurteilung notwendigen, abgezinsten Erfüllungsbetrags angesetzt (§ 253 Abs. 1 Satz 2 und Abs. 2 HGB, bei Pensionen mit dem durchschnittlichen Marktzinssatz der letzten zehn Geschäftsjahre). Wichtig für die Begriffsklärung: Eine Auszahlung verringert sofort den Zahlungsmittelbestand (Kasse/Bank), eine Ausgabe mindert dagegen das Geldvermögen bereits beim Zugang einer Verbindlichkeit bzw. Rückstellung – die Bildung einer Pensionsrückstellung ist daher eine Ausgabe ohne sofortige Auszahlung; die Auszahlung erfolgt erst bei der späteren Rentenzahlung und löst die Rückstellung auf.",
    ],
    takeaway:
      "Im Anlagevermögen gilt das gemilderte Niederstwertprinzip (bei Finanzanlagen mit Wertaufholungsgebot bis maximal AK), im Umlaufvermögen das strenge Niederstwertprinzip; Pensionsrückstellungen erfassen künftige Verpflichtungen nach dem Vorsichtsprinzip.",
    sourceIds: ["lp-bwl", "hgb252", "hgb253", "hgb249"],
    lab: "bewertung",
    practice: "bewertung",
    quiz: {
      question: "Wie sind Rohstoffe im Umlaufvermögen zu bewerten, wenn ihr Marktpreis am Stichtag unter dem gewogenen Durchschnittspreis liegt?",
      answer: "Sie müssen zwingend auf den niedrigeren Marktpreis abgewertet werden.",
      wrong: [
        "Sie dürfen nur abgewertet werden, wenn die Preissenkung dauerhaft ist.",
        "Sie bleiben stets beim Durchschnittspreis, weil sie noch nicht verkauft wurden.",
      ],
      explanation:
        "Im Umlaufvermögen gilt das strenge Niederstwertprinzip (§ 253 Abs. 4 HGB): Auch bei nur vorübergehend niedrigerem Marktpreis besteht Abwertungspflicht.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jeden Bewertungsfall der passenden HGB-Regel zu.",
      categories: [
        "Abwertungspflicht (Niederstwertprinzip)",
        "Wertaufholungsgebot (max. AK)",
        "Anschaffungskosten bleiben unverändert",
      ],
      entries: [
        {
          text: "Der Marktpreis eines Rohstoffs im Lager fällt am Bilanzstichtag unter den gewogenen Durchschnittspreis.",
          target: 0,
          feedback: "Im Umlaufvermögen greift das strenge Niederstwertprinzip ohne Ausnahme.",
        },
        {
          text: "Aktien im Finanzanlagevermögen (AK 80.000 Euro, Vorjahr dauerhaft auf 65.000 Euro abgeschrieben) steigen am Stichtag auf 92.000 Euro.",
          target: 1,
          feedback: "Zuschreibungspflicht nach § 253 Abs. 5 HGB, aber maximal bis zu den AK von 80.000 Euro.",
        },
        {
          text: "Eine Spezialmaschine verliert wegen einer kurzfristigen Branchenflaute vorübergehend an Marktwert.",
          target: 2,
          feedback: "Bei abnutzbarem Sachanlagevermögen besteht bei nur vorübergehender Wertminderung ein Abschreibungsverbot.",
        },
        {
          text: "Eine Maschine erleidet durch einen technischen Defekt eine dauerhafte Wertminderung unter den fortgeführten Buchwert.",
          target: 0,
          feedback: "Bei voraussichtlich dauerhafter Wertminderung schreibt § 253 Abs. 3 Satz 5 HGB eine außerplanmäßige Abschreibung vor.",
        },
      ],
      conclusion:
        "Die Unterscheidung zwischen Anlage- und Umlaufvermögen sowie zwischen dauerhafter und vorübergehender Wertminderung steuert jeden HGB-Bilanzansatz.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG hält Wertpapiere im Finanzanlagevermögen (AK 80.000 Euro, Vorjahresbuchwert 65.000 Euro). Am Bilanzstichtag liegt der Kurs bei 85.000 Euro. Begründe den neuen Bilanzansatz und grenze dabei Auszahlung und Ausgabe an einem kurzen Beispiel zur Pensionsrückstellung ab.",
        hints: [
          "Wende Wertaufholungsgebot und Anschaffungskostenobergrenze an",
          "Erkläre, warum die Bildung einer Pensionsrückstellung bereits eine Ausgabe (ohne Auszahlung) ist und mit welchem Betrag sie nach § 253 HGB bewertet wird",
        ],
        model:
          "Da der Grund für die frühere außerplanmäßige Abschreibung entfallen ist, schreibt § 253 Abs. 5 HGB eine Wertaufholung vor. Obergrenze bleiben jedoch die Anschaffungskosten von 80.000 Euro, sodass 15.000 Euro zugeschrieben werden und die 5.000 Euro darüber als unrealisierter Gewinn unberücksichtigt bleiben. Die Bildung einer Pensionsrückstellung (§ 249 HGB) ist das klassische Beispiel für eine Ausgabe ohne Auszahlung: Durch den Zugang der ungewissen Verbindlichkeit sinkt das Geldvermögen sofort (Ausgabe), während Kasse und Bank unberührt bleiben; sie wird zum abgezinsten Erfüllungsbetrag bewertet (§ 253 Abs. 1 Satz 2 und Abs. 2 HGB mit dem 10-Jahres-Durchschnittszins). Erst die spätere Rentenzahlung ist die Auszahlung und löst die Rückstellung auf.",
        criteria: [
          "Wertaufholung bis 80.000 Euro mit Obergrenze AK begründen",
          "Unrealisierte Gewinne oberhalb der AK ausschließen",
          "Pensionsrückstellung als Ausgabe ohne sofortige Auszahlung sowie Bewertung zum abgezinsten Erfüllungsbetrag erklären",
        ],
      },
      2: {
        prompt:
          "Ein Geschäftsführer schlägt vor, wegen einer erwarteten Gewinnwarnung auf die Bildung neuer Pensionsrückstellungen zu verzichten und das Rohstofflager trotz gesunkener Einkaufspreise zum höheren Durchschnittswert zu bilanzieren. Beurteile beide Vorschläge anhand der HGB-Bewertungsprinzipien.",
        hints: [
          "Prüfe das Imparitäts-, Vorsichts- und Vollständigkeitsprinzip",
          "Zeige die Konsequenzen für Jahresüberschuss und Gläubigerschutz",
        ],
        model:
          "Beide Vorschläge sind rechtswidrig. Das Weglassen von Pensionsrückstellungen verstößt gegen § 249 HGB sowie das Vorsichts- und Imparitätsprinzip, da erkennbare künftige Verpflichtungen wirtschaftlich bereits verursacht sind und passiviert werden müssen. Das Beibehalten eines höheren Durchschnittswerts bei gesunkenem Marktpreis verletzt das strenge Niederstwertprinzip (§ 253 Abs. 4 HGB). Zusammen würden beide Maßnahmen den Jahresüberschuss künstlich aufblähen und zu überhöhten Ausschüttungen zulasten der Gläubiger führen.",
        criteria: [
          "Passivierungspflicht für Pensionsrückstellungen nach HGB begründen",
          "Strenges Niederstwertprinzip im Umlaufvermögen korrekt anwenden",
          "Folgen für Gewinn, Ausschüttung und Gläubigerschutz bewerten",
        ],
      },
    },
  },
  {
    id: "bw3-ergebnisverwendung",
    subject: "bwl",
    lb: 3,
    title: "Ergebnisverwendung einer Aktiengesellschaft",
    intro: "Ein hoher Jahresüberschuss weckt gegensätzliche Wünsche: Aktionäre wollen Dividende, das Unternehmen Rücklagen.",
    paragraphs: [
      "Die Verwendung des Jahresüberschusses einer AG ist im Aktiengesetz streng geregelt. Zuerst wird ein möglicher Verlustvortrag ausgeglichen. Anschließend fließen nach § 150 Abs. 2 AktG 5 Prozent des bereinigten Jahresüberschusses in die gesetzliche Rücklage, bis gesetzliche Rücklage und Kapitalrücklage zusammen 10 Prozent des Grundkapitals erreichen. Vom verbleibenden Jahresüberschuss dürfen Vorstand und Aufsichtsrat nach § 58 Abs. 2 AktG bis zu 50 Prozent in andere Gewinnrücklagen einstellen, um das Unternehmen aus eigener Kraft zu stärken. Der danach verbleibende Bilanzgewinn steht der Hauptversammlung zur Entscheidung über Dividende (ohne zeitanteilige Dividende) und neuen Gewinnvortrag zur Verfügung.",
      "Beispiel der Isarwerk AG: Bei 1.000.000 Euro Grundkapital (100.000 Aktien), 20.000 Euro Kapitalrücklage, 60.000 Euro gesetzlicher Rücklage und 400.000 Euro Jahresüberschuss fehlen 20.000 Euro bis zur 10-Prozent-Grenze (100.000 Euro); genau diese 5 Prozent (20.000 Euro) gehen in die gesetzliche Rücklage. Stellt der Vorstand 180.000 Euro in andere Gewinnrücklagen ein, bleiben 200.000 Euro Bilanzgewinn. Wichtig für den Eigenkapitalausweis: Vor und nach teilweiser Ergebnisverwendung (Einstellung in Rücklagen) ist das gesamte Eigenkapital gleich hoch – es wird nur umgegliedert. Erst nach vollständiger Verwendung sinkt das Eigenkapital um die beschlossene Dividendenausschüttung.",
    ],
    takeaway:
      "Die gesetzliche Rücklage (§ 150 AktG) und andere Gewinnrücklagen (§ 58 AktG) stärken das Eigenkapital vor dem Ausschüttungsbeschluss; erst die Dividende verringert Eigenkapital und Liquidität.",
    sourceIds: ["lp-bwl", "aktg150", "aktg58", "hgb264"],
    lab: "ergebnisverwendung",
    practice: "ergebnisverwendung",
    quiz: {
      question: "Wie verändert sich das gesamte Eigenkapital einer AG durch die teilweise Ergebnisverwendung (Einstellung in Gewinnrücklagen)?",
      answer: "Das gesamte Eigenkapital bleibt gleich hoch und wird nur innerhalb des Eigenkapitals umgegliedert.",
      wrong: [
        "Das gesamte Eigenkapital sinkt um die Höhe der eingestellten Rücklagen.",
        "Das gesamte Eigenkapital steigt doppelt, weil Rücklagen und Bilanzgewinn addiert werden.",
      ],
      explanation:
        "Rücklagen und Bilanzgewinn sind beide Bestandteile des Eigenkapitals. Erst die Dividendenausschüttung bei vollständiger Verwendung senkt das Eigenkapital.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Forderung dem typischen Interesse der jeweiligen Anspruchsgruppe zu.",
      categories: ["Unternehmensleitung / Gläubiger (Thesaurierung)", "Aktionäre (Ausschüttung)", "Beschäftigte (Zukunftssicherung)"],
      entries: [
        {
          text: "Möglichst 50 Prozent des Restüberschusses in andere Gewinnrücklagen einstellen, um künftige Maschinen ohne Kredit zu finanzieren.",
          target: 0,
          feedback: "Hohe Rücklagen erhöhen die offene Selbstfinanzierung und Haftungsmasse.",
        },
        {
          text: "Eine stetige, attraktive Dividende je Aktie als laufende Verzinsung des eingesetzten Kapitals ausschütten.",
          target: 1,
          feedback: "Viele Anteilseigner erwarten eine direkte Beteiligung am Jahreserfolg.",
        },
        {
          text: "Ausreichend Mittel im Unternehmen halten, um moderne Arbeitsplätze und Weiterbildung auch in schwächeren Jahren abzusichern.",
          target: 2,
          feedback: "Beschäftigte profitieren von finanzieller Stabilität und Investitionen in den Standort.",
        },
        {
          text: "Die gesetzliche Rücklage zügig auf 10 Prozent des Grundkapitals auffüllen, um Verlustpuffer zu schaffen.",
          target: 0,
          feedback: "Die gesetzliche Rücklage dient vorrangig dem Gläubigerschutz.",
        },
      ],
      conclusion:
        "Ein guter Verwendungsvorschlag balanciert Selbstfinanzierung, Gläubigerschutz, Arbeitsplatzsicherheit und angemessene Dividende.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG erzielt 400.000 Euro Jahresüberschuss und plant im nächsten Jahr eine größere Modernisierung ihrer Fertigung. Entwickle einen begründeten Vorschlag zur Aufteilung in Rücklagen und Dividende.",
        hints: [
          "Berücksichtige zuerst die gesetzliche Rücklage (§ 150 AktG) und den Spielraum des Vorstands (§ 58 AktG)",
          "Wäge Investitionsbedarf und Erwartungen der Aktionäre ab",
        ],
        model:
          "Zuerst fließen 5 Prozent (20.000 Euro) in die gesetzliche Rücklage, bis die 10-Prozent-Marke erreicht ist. Vom Rest (380.000 Euro) sollten Vorstand und Aufsichtsrat den Spielraum von 50 Prozent (190.000 Euro) für andere Gewinnrücklagen nutzen, damit die geplante Modernisierung überwiegend aus eigenen Mitteln finanziert wird und die Verschuldung niedrig bleibt. Aus dem Bilanzgewinn von 190.000 Euro kann eine verlässliche Dividende (z. B. 150.000 Euro) ausgeschüttet und 40.000 Euro als Gewinnvortrag gepuffert werden – so bleiben Kapitalmarktvertrauen, Gläubigerschutz und Arbeitsplatzsicherheit im Gleichgewicht.",
        criteria: [
          "Gesetzliche Reihenfolge (§ 150 und § 58 AktG) richtig anwenden",
          "Konkreten Vorschlag für Rücklagen, Dividende und Vortrag formulieren",
          "Interessen von Unternehmen, Aktionären und Beschäftigten abwägen",
        ],
      },
      2: {
        prompt:
          "Auf der Hauptversammlung fordern kurzfristig orientierte Großaktionäre eine Vollausschüttung des gesamten Bilanzgewinns, während der Betriebsrat vor Liquiditätsengpässen warnt. Diskutiere beide Positionen und erkläre die Auswirkung auf den Eigenkapitalausweis.",
        hints: [
          "Unterscheide Eigenkapital nach teilweiser vs. vollständiger Ergebnisverwendung",
          "Prüfe Liquidität, Unabhängigkeit und Kapitalmarktsignal",
        ],
        model:
          "Nach teilweiser Ergebnisverwendung bleibt das gesamte Eigenkapital noch ungekürzt, weil lediglich eine Umgliederung in Rücklagen und Bilanzgewinn stattfindet. Eine Vollausschüttung des Bilanzgewinns senkt bei vollständiger Verwendung das Eigenkapital um die gesamte Dividende und führt gleichzeitig zu einem hohen Liquiditätsabfluss. Zwar befriedigt sie kurzfristige Renditewünsche der Aktionäre, schwächt aber Puffer gegen Konjunkturrisiken und zwingt das Unternehmen bei Investitionen in teurere Kredite – was Beschäftigte und langfristige Aktionäre gleichermaßen gefährdet. Ein maßvoller Gewinnvortrag oder eine moderate Dividende ist daher nachhaltiger.",
        criteria: [
          "Eigenkapitalwirkung vor, nach teilweiser und nach vollständiger Verwendung klar trennen",
          "Liquiditäts- und Finanzierungsfolgen einer Vollausschüttung herausarbeiten",
          "Interessenkonflikt verschiedener Anspruchsgruppen ausgewogen beurteilen",
        ],
      },
    },
  },
  {
    id: "bw3-rechnungslegung",
    subject: "bwl",
    lb: 3,
    title: "Bestandteile der Rechnungslegung und ESG",
    intro: "Zahlen allein erzählen nicht die ganze Geschichte eines Geschäftsjahres.",
    paragraphs: [
      "Der Jahresabschluss einer Kapitalgesellschaft besteht aus Bilanz, Gewinn- und Verlustrechnung sowie dem Anhang (§ 264 HGB); mittelgroße und große Kapitalgesellschaften erstellen zusätzlich einen Lagebericht (§ 289 HGB). Die Bilanz zeigt Vermögen und Kapital zu einem Stichtag, die GuV den Erfolg eines Zeitraums. Der Anhang erläutert Bilanzierungs- und Bewertungsmethoden sowie wesentliche Einzelposten, während der Lagebericht den Geschäftsverlauf, Chancen und Risiken sowie Prognosen für die Zukunft einordnet.",
      "Über den rein finanziellen Blick hinaus gewinnt die Nachhaltigkeitsberichterstattung nach den European Sustainability Reporting Standards (ESRS) im Rahmen der ESG-Kriterien (Environmental, Social, Governance) an Bedeutung. Kernprinzip ist die doppelte Wesentlichkeitsanalyse: Ein Unternehmen berichtet sowohl über seine Auswirkungen auf Umwelt und Gesellschaft (Inside-out, z. B. Emissionen oder Arbeitsbedingungen) als auch über Nachhaltigkeitsrisiken und -chancen, die das Unternehmen selbst finanziell treffen (Outside-in, z. B. CO₂-Preise oder Lieferkettenstörungen). So erhalten interne Adressaten (Geschäftsleitung, Beschäftigte) und externe Adressaten (Banken, Investoren, Kunden, Öffentlichkeit) ein vollständigeres Entscheidungsbild.",
    ],
    takeaway:
      "Bilanz, GuV, Anhang und Lagebericht ergänzen einander; durch ESG-Kriterien und die doppelte Wesentlichkeit der ESRS wird sichtbar, wie Unternehmen und Umwelt wechselseitig aufeinander wirken.",
    sourceIds: ["lp-bwl", "hgb264", "hgb289", "esg", "csrd"],
    quiz: {
      question: "Was bedeutet die doppelte Wesentlichkeitsanalyse nach den ESRS?",
      answer: "Sie prüft sowohl die Auswirkungen des Unternehmens auf Umwelt/Gesellschaft als auch finanzielle Nachhaltigkeitsrisiken für das Unternehmen.",
      wrong: [
        "Sie verlangt, dass jeder Jahresabschluss von zwei verschiedenen Wirtschaftsprüfern unterschrieben wird.",
        "Sie vergleicht lediglich den Vorjahresgewinn mit dem aktuellen Jahresüberschuss.",
      ],
      explanation:
        "Doppelte Wesentlichkeit verbindet die Inside-out-Perspektive (Wirkung nach außen) mit der Outside-in-Perspektive (finanzielle Wirkung auf das Unternehmen).",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Information dem Bestandteil der Rechnungslegung zu, in dem du sie gezielt suchst.",
      categories: ["Bilanz / GuV", "Anhang", "Lagebericht & Nachhaltigkeitsbericht (ESRS)"],
      entries: [
        {
          text: "Höhe der Umsatzerlöse und des Jahresüberschusses im abgelaufenen Geschäftsjahr.",
          target: 0,
          feedback: "Periodenerträge und Jahresüberschuss stehen in der Gewinn- und Verlustrechnung.",
        },
        {
          text: "Erläuterung, welche Abschreibungsmethode für technische Anlagen angewendet wurde.",
          target: 1,
          feedback: "Bilanzierungs- und Bewertungsmethoden werden im Anhang offengelegt.",
        },
        {
          text: "Einschätzung künftiger Absatzrisiken und erwarteter Umsatzentwicklung im kommenden Jahr.",
          target: 2,
          feedback: "Chancen-, Risiko- und Prognoseberichte gehören in den Lagebericht (§ 289 HGB).",
        },
        {
          text: "Offenlegung von Treibhausgasemissionen und finanziellen Risiken durch steigende CO₂-Kosten.",
          target: 2,
          feedback: "Beide Blickrichtungen der doppelten Wesentlichkeit gehören zur Nachhaltigkeitsberichterstattung im Lagebericht.",
        },
      ],
      conclusion:
        "Erst das Zusammenspiel von Zahlenwerk, Erläuterungen, Ausblick und Nachhaltigkeitsangaben ermöglicht fundierte Urteile.",
    },
    tasks: {
      1: {
        prompt:
          "Eine Bank prüft einen langfristigen Kreditantrag der Isarwerk AG. Erkläre, warum sie neben Bilanz und GuV unbedingt auch Anhang, Lagebericht und ESG-Angaben auswertet.",
        hints: [
          "Nenne die Grenzen von stichtags- und vergangenheitsbezogenen Zahlen",
          "Erkläre den Zusatzinformationswert von Anhang, Lagebericht und Outside-in-Risiken",
        ],
        model:
          "Bilanz und GuV zeigen nur vergangene Erfolge und Stichtagswerte. Der Anhang macht sichtbar, ob Bewertungsmethoden geändert wurden oder erhebliche Haftungsverhältnisse bestehen. Der Lagebericht liefert Einschätzungen zu künftigen Aufträgen und Risiken, aus denen der Kredit zurückgezahlt werden muss. ESG- und ESRS-Angaben zeigen zudem finanzielle Übergangs- und Klimarisiken (Outside-in), etwa steigende Energiekosten oder drohende Absatzverluste bei veralteten Produkten.",
        criteria: [
          "Aussagegrenzen von Bilanz und GuV benennen",
          "Rolle von Anhang und Lagebericht für die Kreditprüfung erklären",
          "ESG/doppelte Wesentlichkeit als Risikoinformation einbeziehen",
        ],
      },
      2: {
        prompt:
          "Vergleiche das Informationsinteresse eines Lieferanten, einer Mitarbeiterin und einer Umweltorganisation an der Rechnungslegung einer großen AG und beurteile, wo der Informationsgehalt an Grenzen stößt.",
        hints: [
          "Ordne jeder Adressatengruppe ihre zentrale Frage zu",
          "Nenne mindestens zwei Grenzen (z. B. Zeitverzögerung, Bewertungsspielräume, Prognoseunsicherheit)",
        ],
        model:
          "Ein Lieferant achtet vor allem auf Liquidität und Verschuldung in Bilanz und Lagebericht, um Zahlungsausfälle abzuschätzen. Eine Mitarbeiterin interessiert sich für Ertragskraft, Investitionen und soziale ESG-Kennzahlen (Arbeitsbedingungen, Weiterbildung) zur Arbeitsplatzsicherheit. Eine Umweltorganisation prüft die Inside-out-Wirkungen im Nachhaltigkeitsbericht (Emissionen, Ressourceneinsatz). Grenzen liegen in der zeitlichen Verzögerung der Veröffentlichung, in zulässigen Bewertungsspielräumen und darin, dass Zukunftsprognosen im Lagebericht naturgemäß unsicher bleiben.",
        criteria: [
          "Unterschiedliche Informationsziele der drei Adressaten präzise herausarbeiten",
          "Passende Bestandteile der Rechnungslegung zuordnen",
          "Mindestens zwei sachliche Grenzen der Aussagekraft kritisch bewerten",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- BWL 2 */
];
