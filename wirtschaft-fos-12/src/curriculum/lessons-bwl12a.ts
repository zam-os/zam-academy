import type { Lesson } from "../model/types";

export const LESSONS_BWL_1_2: Lesson[] = [
  /* ---------------------------------------------------------------- BWL 1 */
  {
    id: "bw1-bewertungsmassstaebe",
    subject: "bwl",
    lb: 1,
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
    id: "bw1-bilanzbewertung",
    subject: "bwl",
    lb: 1,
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
    id: "bw1-ergebnisverwendung",
    subject: "bwl",
    lb: 1,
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
    id: "bw1-rechnungslegung",
    subject: "bwl",
    lb: 1,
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
  {
    id: "bw2-kostenverhalten",
    subject: "bwl",
    lb: 2,
    title: "Kostenverhalten und Kostenaufspaltung",
    intro: "Nicht alle Kosten wachsen mit der Produktion – genau dieser Unterschied steuert kluge Betriebsentscheidungen.",
    paragraphs: [
      "In Abhängigkeit von der Beschäftigung (Ausbringungsmenge x) werden Gesamtkosten in fixe Kosten (Kf) und variable Kosten (Kv) unterteilt. Fixkosten wie Hallenmiete, Zeitabschreibungen oder Grundgehälter bleiben innerhalb einer Kapazitätsgrenze konstant; je Stück sinken sie mit steigender Menge (Fixkostendegression). Proportionale variable Kosten wie Fertigungsmaterial steigen gleichmäßig mit jedem zusätzlich produzierten Stück (Kv = kv · x), sodass die variablen Stückkosten kv konstant bleiben.",
      "Liegen im Betrieb nur Gesamtkosten aus zwei verschiedenen Beschäftigungsmonaten vor, spaltet das Differenzenquotientenverfahren die Kosten rechnerisch auf: kv = (K₂ − K₁) / (x₂ − x₁). Beispiel der Isarwerk AG: Bei 1.000 Stück entstehen 65.000 Euro Gesamtkosten, bei 1.600 Stück sind es 80.000 Euro. Daraus ergeben sich kv = (80.000 − 65.000) / (1.600 − 1.000) = 25 Euro je Stück und Fixkosten Kf = 65.000 − 25 · 1.000 = 40.000 Euro. Die Gesamtkostenfunktion lautet K(x) = 40.000 + 25 · x.",
    ],
    takeaway:
      "Mit dem Differenzenquotienten kv = (K₂ − K₁) / (x₂ − x₁) und Kf = K₁ − kv · x₁ lassen sich Gesamtkosten sauber in variable und fixe Bestandteile zerlegen.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "kostenfunktion",
    practice: "kostenaufloesung",
    quiz: {
      question: "Wie verändern sich die fixen Stückkosten (kf = Kf / x), wenn die Produktionsmenge innerhalb der Kapazitätsgrenze steigt?",
      answer: "Sie sinken, weil sich die gleichbleibenden Fixkosten auf mehr Stück verteilen.",
      wrong: [
        "Sie bleiben konstant, weil die Fixkosten sich nicht ändern.",
        "Sie steigen proportional zur Produktionsmenge.",
      ],
      explanation:
        "Das ist der Effekt der Fixkostendegression: Kf bleibt konstant, daher wird Kf / x mit steigender Menge x kleiner.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Kostenart ihrem Verhalten bei steigender Produktionsmenge innerhalb der bestehenden Kapazität zu.",
      categories: ["Fixe Kosten (Kf)", "Proportionale variable Kosten (Kv)"],
      entries: [
        {
          text: "Monatliche Pacht für die Montagehalle.",
          target: 0,
          feedback: "Die Hallenpacht fällt unabhängig von der produzierten Stückzahl an.",
        },
        {
          text: "Aluminiumrahmen, die in jedem gefertigten E-Bike verbaut werden.",
          target: 1,
          feedback: "Fertigungsmaterial steigt direkt proportional mit jedem produzierten Stück.",
        },
        {
          text: "Lineare Zeitabschreibung der Lackieranlage.",
          target: 0,
          feedback: "Zeitabschreibungen sind beschäftigungsunabhängige Fixkosten.",
        },
        {
          text: "Verpackungskartons je ausgeliefertem Fahrrad.",
          target: 1,
          feedback: "Jedes versandte Stück benötigt einen Karton – klassische variable Kosten.",
        },
      ],
      conclusion:
        "Die Trennung in Fixkosten und variable Kosten ist das Fundament der gesamten Teilkostenrechnung.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG hat Fixkosten von 40.000 Euro und variable Stückkosten von 25 Euro. Erkläre, warum die gesamten Stückkosten bei 1.000 Stück (65 Euro) deutlich höher sind als bei 2.000 Stück (45 Euro).",
        hints: [
          "Berechne fixe Stückkosten für beide Mengen",
          "Verwende den Fachbegriff Fixkostendegression",
        ],
        model:
          "Die variablen Stückkosten bleiben bei beiden Mengen konstant bei 25 Euro je Stück. Die Fixkosten von 40.000 Euro verteilen sich bei 1.000 Stück auf 40 Euro je Stück, bei 2.000 Stück aber nur noch auf 20 Euro je Stück. Durch diese Fixkostendegression sinken die gesamten Stückkosten von 65 Euro auf 45 Euro, obwohl sich an Material- und Fertigungspreisen nichts geändert hat.",
        criteria: [
          "Konstanz der variablen Stückkosten nennen",
          "Fixe Stückkosten bei 1.000 und 2.000 Stück korrekt vergleichen",
          "Fixkostendegression klar erklären",
        ],
      },
      2: {
        prompt:
          "Erläutere, welche Voraussetzungen erfüllt sein müssen, damit der Differenzenquotient aus zwei Monatswerten eine verlässliche Kostenfunktion liefert – und wann er falsche Ergebnisse produziert.",
        hints: [
          "Denke an Kapazitätsgrenzen (sprungfixe Kosten) und Preisänderungen",
          "Prüfe die Annahme linearer variabler Kosten",
        ],
        model:
          "Der Differenzenquotient setzt voraus, dass zwischen beiden Beobachtungsmonaten dieselbe Kapazitätsstufe gilt, die Einkaufspreise und Lohnsätze unverändert bleiben und die variablen Kosten proportional zur Menge verlaufen. Entstehen dagegen bei höherer Auslastung sprungfixe Kosten (etwa eine zusätzliche Schichtleitung oder gemietete Maschine) oder steigen Rohstoffpreise, vermischt die Differenz Mengen- und Struktur- bzw. Preiseffekte und verzerrt sowohl kv als auch Kf.",
        criteria: [
          "Bedingung konstanter Kapazität ohne Sprungfixkosten nennen",
          "Konstanz von Faktorpreisen und Produktmix erwähnen",
          "Folge einer Verletzung der Annahmen klar bewerten",
        ],
      },
    },
  },
  {
    id: "bw2-vkr-tkr",
    subject: "bwl",
    lb: 2,
    title: "Voll- und Teilkostenrechnung im Vergleich",
    intro: "Warum eine scheinbar verlustbringende Produktlinie trotzdem Geld in die Kasse spülen kann.",
    paragraphs: [
      "Die aus Jahrgangsstufe 11 bekannte Vollkostenrechnung (VKR) schlägt sämtliche Kosten – also Einzel- und Gemeinkosten einschließlich aller Fixkosten – auf die einzelnen Kostenträger um. Das ist langfristig unverzichtbar, weil ein Unternehmen auf Dauer alle Kosten über seine Verkaufspreise decken muss. Für kurzfristige Entscheidungen hat die VKR jedoch einen entscheidenden Schwachpunkt: Durch die Fixkostenproportionalisierung rechnet sie fixe Kosten in scheinbare Stückkosten um, obwohl diese Fixkosten bei geringerer Stückzahl gar nicht wegfallen.",
      "Die Teilkostenrechnung (TKR) löst dieses Problem, indem sie streng zwischen variablen und fixen Kosten trennt. Jedem Produkt werden zunächst nur die variablen Kosten zugeordnet; der verbleibende Deckungsbeitrag (p − kv) zeigt, wie viel jedes verkaufte Stück zur Deckung des gemeinsamen Fixkostenblocks beiträgt. Beide Systeme ersetzen einander nicht, sondern ergänzen sich: Die VKR sichert die langfristige Preis- und Bestandsbewertung, die TKR liefert verlässliche Daten für kurzfristige Preis-, Zusatzauftrags- und Sortimentsentscheidungen.",
    ],
    takeaway:
      "Die Vollkostenrechnung dient der langfristigen Kostendeckung, verzerrt aber durch Fixkostenproportionalisierung kurzfristige Entscheidungen; hier liefert die Teilkostenrechnung über Deckungsbeiträge das richtige Signal.",
    sourceIds: ["lp-bwl", "isb"],
    quiz: {
      question: "Worin liegt die Hauptgefahr der Vollkostenrechnung bei kurzfristigen Sortimentsentscheidungen?",
      answer: "Sie proportionalisiert Fixkosten auf einzelne Stückzahlen, obwohl diese Fixkosten bei Produktstreichung oft weiter anfallen.",
      wrong: [
        "Sie berücksichtigt keine variablen Materialkosten in der Kalkulation.",
        "Sie darf in Deutschland gesetzlich nur von Handelsbetrieben genutzt werden.",
      ],
      explanation:
        "Wenn ein Produkt nach Vollkosten Verlust ausweist, aber einen positiven Deckungsbeitrag liefert, verschlechtert seine sofortige Streichung das Gesamtergebnis.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Entscheide, welches Kostenrechnungsverfahren für die jeweilige Fragestellung geeignet ist.",
      categories: ["Teilkostenrechnung (kurzfristige Steuerung)", "Vollkostenrechnung (langfristige Deckung)"],
      entries: [
        {
          text: "Prüfen, ob bei freien Kapazitäten ein einmaliger Sonderauftrag unter den vollen Selbstkosten angenommen werden sollte.",
          target: 0,
          feedback: "Hier zählt allein, ob der Preis die variablen Kosten übersteigt und einen Deckungsbeitrag liefert.",
        },
        {
          text: "Kalkulation eines regulären Listenverkaufspreises, der dauerhaft alle Kosten inklusive Verwaltung und Gewinn decken muss.",
          target: 1,
          feedback: "Langfristig müssen sämtliche fixen und variablen Kosten über den Preis gedeckt werden.",
        },
        {
          text: "Ermittlung der Gewinnschwellenmenge bei schwankender Auftragslage.",
          target: 0,
          feedback: "Die Break-even-Analyse erfordert die Trennung in Fixkosten und Stückdeckungsbeitrag.",
        },
        {
          text: "Berechnung der Herstellkosten für die Bewertung fertiger Erzeugnisse im Jahresabschluss.",
          target: 1,
          feedback: "Handels- und steuerrechtliche Bestandsbewertungen verlangen Vollkostenbestandteile.",
        },
      ],
      conclusion:
        "Voll- und Teilkostenrechnung beantworten unterschiedliche Fragen: langfristige Kostendeckung versus kurzfristige Entscheidungssteuerung.",
    },
    tasks: {
      1: {
        prompt:
          "Ein Produkt der Isarwerk AG erzielt 50 Euro Preis bei 32 Euro variablen Stückkosten und 24 Euro zugerechneten Fixkosten je Stück (Vollkosten 56 Euro). Der Vertrieb will es wegen ‚6 Euro Verlust je Stück‘ sofort streichen. Erkläre anhand der Teilkostenrechnung, warum das kurzfristig falsch wäre.",
        hints: [
          "Berechne den Stückdeckungsbeitrag des Produkts",
          "Erkläre, was mit den 24 Euro Fixkosten je Stück nach einer Streichung passiert",
        ],
        model:
          "Das Produkt erzielt einen positiven Stückdeckungsbeitrag von 50 Euro − 32 Euro = 18 Euro je Stück. Die 24 Euro Fixkosten stammen aus der Vollkostenrechnung (Fixkostenproportionalisierung) und fallen kurzfristig auch dann weiter an, wenn das Produkt aus dem Sortiment genommen wird. Bei einer Streichung würde dem Unternehmen jeder Stückdeckungsbeitrag von 18 Euro fehlen, sodass das Gesamtergebnis sofort sinken würde.",
        criteria: [
          "Stückdeckungsbeitrag von 18 Euro korrekt berechnen",
          "Weiterlaufen der Fixkosten als Kernargument anführen",
          "Negative Wirkung einer sofortigen Streichung auf das Gesamtergebnis erklären",
        ],
      },
      2: {
        prompt:
          "Warum darf sich ein Unternehmen trotz der Stärken der Teilkostenrechnung niemals dauerhaft allein an der kurzfristigen Preisuntergrenze orientieren?",
        hints: [
          "Betrachte die Deckung des gesamten Fixkostenblocks über mehrere Jahre",
          "Vergleiche kurzfristige Überbrückung mit langfristiger Existenzsicherung",
        ],
        model:
          "Wer dauerhaft nur die variablen Kosten (kurzfristige Preisuntergrenze) erlöst, erwirtschaftet keinen Deckungsbeitrag für Mieten, Abschreibungen, Gehälter und Kapitalverzinsung. Zwar lassen sich kurzfristige Auftragslöcher so überbrücken, langfristig zehrt das Unternehmen aber sein Eigenkapital auf, kann abgenutzte Maschinen nicht ersetzen und rutscht in die Insolvenz. Deshalb muss die Teilkostenrechnung stets durch die langfristige Vollkostensicht ergänzt werden.",
        criteria: [
          "Fehlende Fixkostendeckung bei dauerhaften Niedrigpreisen herausstellen",
          "Folgen für Ersatzinvestitionen, Eigenkapital und Bestand benennen",
          "Zusammenspiel von VKR und TKR schlüssig zusammenfassen",
        ],
      },
    },
  },
  {
    id: "bw2-breakeven",
    subject: "bwl",
    lb: 2,
    title: "Deckungsbeitrag und Break-even-Analyse",
    intro: "Ab welchem verkauften Stück schreibt ein Betrieb keine roten Zahlen mehr?",
    paragraphs: [
      "Im Einproduktunternehmen zeigt der Stückdeckungsbeitrag db = p − kv, wie viel Euro jedes verkaufte Stück zur Deckung der Fixkosten beiträgt. Die Gewinnschwellenmenge (Break-even-Point) ist erreicht, sobald der Gesamtdeckungsbeitrag exakt die Fixkosten deckt: x_BEP = Kf / db. Multipliziert man diese Menge mit dem Verkaufspreis, erhält man den Gewinnschwellenumsatz U_BEP = x_BEP · p. In der grafischen Gesamtbetrachtung ist der Break-even-Point der Schnittpunkt zwischen der Erlösgeraden E(x) = p · x und der Gesamtkostengeraden K(x) = Kf + kv · x.",
      "Beispiel der Isarwerk AG: Bei einem Verkaufspreis von 60 Euro, variablen Stückkosten von 35 Euro (db = 25 Euro) und Fixkosten von 50.000 Euro liegt die Gewinnschwelle bei x_BEP = 50.000 / 25 = 2.000 Stück (Gewinnschwellenumsatz 120.000 Euro). Jede Veränderung der Einflussgrößen verschiebt diesen Punkt sofort: Steigt der Preis oder sinken die variablen Kosten, wächst db und die Gewinnschwelle sinkt; steigen dagegen die Fixkosten (etwa durch eine neue Maschine), wandert die Gewinnschwelle nach rechts. Im interaktiven Labor prüfst du diese Sensitivität direkt grafisch – im Unterricht lässt sich dieselbe Kurve auch in einer Tabellenkalkulationssoftware abbilden.",
    ],
    takeaway:
      "Die Gewinnschwellenmenge x_BEP = Kf / (p − kv) markiert den Übergang von der Verlust- in die Gewinnzone; höhere Preise und niedrigere variable Kosten senken sie, höhere Fixkosten erhöhen sie.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "breakeven",
    practice: "breakeven",
    quiz: {
      question: "Wie verändert sich die Gewinnschwellenmenge, wenn die variablen Stückkosten sinken und Preis sowie Fixkosten konstant bleiben?",
      answer: "Sie sinkt, weil der Stückdeckungsbeitrag steigt.",
      wrong: [
        "Sie steigt, weil die Erlösgerade flacher wird.",
        "Sie bleibt unverändert, weil nur Fixkosten den Break-even beeinflussen.",
      ],
      explanation:
        "Bei niedrigeren variablen Stückkosten wächst db = p − kv, sodass weniger Stück nötig sind, um die Fixkosten Kf zu decken.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Veränderung ihrer Wirkung auf die Gewinnschwellenmenge (x_BEP) zu.",
      categories: ["Gewinnschwellenmenge sinkt (günstiger)", "Gewinnschwellenmenge steigt (riskanter)"],
      entries: [
        {
          text: "Ein neuer Lieferant senkt die Materialkosten je Stück um 3 Euro.",
          target: 0,
          feedback: "Geringere kv erhöhen den Stückdeckungsbeitrag und senken x_BEP.",
        },
        {
          text: "Die monatliche Miete für die Produktionshalle steigt um 5.000 Euro.",
          target: 1,
          feedback: "Höhere Fixkosten erfordern mehr Deckungsbeiträge bis zur Kostendeckung.",
        },
        {
          text: "Wegen starker Nachfrage kann der Nettoverkaufspreis um 4 Euro angehoben werden.",
          target: 0,
          feedback: "Ein höherer Preis steigert db und verkleinert die Gewinnschwellenmenge.",
        },
        {
          text: "Ein Preiskampf zwingt das Unternehmen zu 5 Prozent Rabatt auf den Listenpreis.",
          target: 1,
          feedback: "Sinkende Erlöse je Stück drücken db und erhöhen die benötigte Absatzmenge.",
        },
      ],
      conclusion:
        "Schon kleine Änderungen bei Preis, variablen Kosten oder Fixkosten verschieben die Gewinnschwelle spürbar.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG verkauft ein Produkt für 60 Euro (kv = 35 Euro, Kf = 50.000 Euro) und setzt aktuell 2.500 Stück ab. Erkläre die wirtschaftliche Bedeutung des Sicherheitsabstands von 20 Prozent.",
        hints: [
          "Vergleiche Ist-Absatz (2.500 Stück) mit der Gewinnschwelle (2.000 Stück)",
          "Erkläre, was ein Rückgang um mehr als 20 Prozent auslösen würde",
        ],
        model:
          "Bei x_BEP = 2.000 Stück liegt der aktuelle Absatz von 2.500 Stück um 500 Stück bzw. 20 Prozent über der Gewinnschwelle. Dieser Sicherheitsabstand zeigt, wie stark die Verkaufsmenge einbrechen darf, bevor das Unternehmen in die Verlustzone gerät. Je größer der Sicherheitsabstand ist, desto robuster ist der Betrieb gegen Konjunktur- oder Nachfrageschwankungen.",
        criteria: [
          "Abstand von 500 Stück bzw. 20 Prozent korrekt auf x_BEP beziehen",
          "Bedeutung als Risikopuffer vor Verlusten erklären",
          "Folge eines stärkeren Absatzrückgangs benennen",
        ],
      },
      2: {
        prompt:
          "Eine neue Fertigungsanlage erhöht die monatlichen Fixkosten von 50.000 Euro auf 66.000 Euro, senkt aber kv von 35 Euro auf 27 Euro (Preis bleibt 60 Euro). Beurteile rechnerisch und wirtschaftlich, wie sich das Risiko-Rendite-Profil ändert.",
        hints: [
          "Berechne alte und neue Gewinnschwellenmenge",
          "Vergleiche die Gewinne bei schwachem und bei hohem Absatz",
        ],
        model:
          "Vorher lag x_BEP bei 50.000 / 25 = 2.000 Stück; nach der Investition steigt db auf 33 Euro und x_BEP liegt bei 66.000 / 33 = 2.000 Stück – die Gewinnschwelle bleibt also gleich. Oberhalb von 2.000 Stück verdient das Unternehmen dank 33 Euro statt 25 Euro Stückdeckungsbeitrag deutlich schneller Gewinn. Unterhalb von 2.000 Stück fallen die Verluste wegen der höheren Fixkosten (66.000 statt 50.000 Euro) jedoch stärker aus: Gewinnchance und Verlustrisiko steigen gleichzeitig.",
        criteria: [
          "Neuen Stückdeckungsbeitrag (33 Euro) und neue x_BEP (2.000 Stück) korrekt berechnen",
          "Höhere Gewinnchancen oberhalb der Gewinnschwelle erklären",
          "Höheres Verlustrisiko bei Unterauslastung wegen steigender Fixkosten bewerten",
        ],
      },
    },
  },
  {
    id: "bw2-zusatzauftrag",
    subject: "bwl",
    lb: 2,
    title: "Zusatzaufträge und Preisuntergrenzen",
    intro: "Darf man einen Auftrag annehmen, der unter den regulären Selbstkosten liegt?",
    paragraphs: [
      "Geht bei freien Produktionskapazitäten ein einmaliger Zusatzauftrag ein, zeigt die Teilkostenrechnung die kurzfristige Preisuntergrenze (PUG_kurz): Sie entspricht den variablen Stückkosten kv zuzüglich eventueller auftragsbedingter Zusatzfixkosten je Zusatzstück (Kf_zusatz / x_zusatz). Liegt der gebotene Preis darüber, erwirtschaftet der Auftrag einen positiven zusätzlichen Deckungsbeitrag und verbessert das Betriebsergebnis unmittelbar. Die langfristige Preisuntergrenze (PUG_lang = kv + Kf / x_normal) deckt dagegen alle vollen Stückkosten und bleibt Maßstab für das reguläre Geschäft.",
      "Rechnerische Vorteilhaftigkeit allein reicht jedoch für eine verantwortliche Entscheidung nicht aus. Neben der freien Kapazität müssen kritische Nebenwirkungen geprüft werden: Erfahren Stammkunden von einem deutlich niedrigeren Sonderpreis, fordern sie Preisnachlässe und beschädigen das reguläre Preisniveau. Auch die Belastung der Beschäftigten (etwa durch Sonderschichten oder Termindruck), Qualitätsrisiken und das Markenimage müssen aus Unternehmer- und Arbeitnehmerperspektive mit abgewogen werden.",
    ],
    takeaway:
      "Bei freier Kapazität verbessert ein Zusatzauftrag ab einem Preis über der kurzfristigen Preisuntergrenze (kv + anteilige Zusatzfixkosten) das Ergebnis; Stammkundenwirkung, Preisverfall und Arbeitsbelastung müssen dennoch kritisch geprüft werden.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "preisuntergrenze",
    practice: "zusatzauftrag",
    quiz: {
      question: "Wann verbessert ein Zusatzauftrag bei freier Kapazität (ohne Zusatzfixkosten) kurzfristig das Betriebsergebnis?",
      answer: "Sobald der gebotene Preis über den variablen Stückkosten (kurzfristige Preisuntergrenze) liegt.",
      wrong: [
        "Erst wenn der gebotene Preis über den vollen Selbstkosten liegt.",
        "Immer, solange der Umsatz des Unternehmens steigt.",
      ],
      explanation:
        "Da die regulären Fixkosten ohnehin anfallen, trägt jeder Euro oberhalb von kv direkt zum Betriebsergebnis bei.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Bewerte jede Situation im Rahmen einer Zusatzauftragsprüfung.",
      categories: ["Spricht für Annahme", "Spricht gegen Annahme / kritisches Risiko"],
      entries: [
        {
          text: "Freie Kapazität von 500 Stück vorhanden; Auftrag über 400 Stück liegt 12 Euro über kv ohne Zusatzfixkosten.",
          target: 0,
          feedback: "Der Auftrag bringt 4.800 Euro zusätzlichen Deckungsbeitrag ohne reguläre Kunden zu verdrängen.",
        },
        {
          text: "Der Großkunde will die Ware unter demselben Markennamen im selben Absatzgebiet billiger verkaufen als bisherige Stammhändler.",
          target: 1,
          feedback: "Es drohen Preisverfall und der Verlust lukrativer Stammkunden.",
        },
        {
          text: "Die Kapazität ist bereits zu 100 Prozent ausgelastet; der Zusatzauftrag würde reguläre Aufträge mit höherem DB verdrängen.",
          target: 1,
          feedback: "Bei Vollbeschäftigung müssten Opportunitätskosten berücksichtigt werden – Verdrängung besserer Aufträge senkt den Gewinn.",
        },
        {
          text: "Die Lieferung erfolgt unter eigenem Handelsnamen in ein neues Exportland, sodass der Heimatmarkt unberührt bleibt.",
          target: 0,
          feedback: "Markttrennung schützt das reguläre Preisniveau und sichert Auslastung sowie Arbeitsplätze.",
        },
      ],
      conclusion:
        "Die Entscheidung über Zusatzaufträge verbindet Deckungsbeitragsrechnung, Kapazitätsprüfung und Markt- sowie Personalfolgen.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG fertigt regulär 1.500 Stück (Kapazität 2.000 Stück, kv = 30 Euro, Kf = 45.000 Euro). Ein Sonderkunde bietet 42 Euro für 400 Stück. Begründe die Entscheidung rechnerisch und nenne ein qualitatives Kriterium.",
        hints: [
          "Prüfe Kapazität, kurzfristige und langfristige Preisuntergrenze sowie ΔG",
          "Nenne eine mögliche Nebenwirkung im Markt oder Betrieb",
        ],
        model:
          "Die freie Kapazität beträgt 500 Stück und reicht für die 400 Zusatzstücke aus. Obwohl der Preis von 42 Euro unter der langfristigen Preisuntergrenze von 60 Euro (30 + 45.000/1.500) liegt, übersteigt er die kurzfristige Preisuntergrenze von 30 Euro um 12 Euro je Stück. Der Auftrag steigert das Betriebsergebnis um 400 · 12 Euro = 4.800 Euro. Qualitativ muss jedoch sichergestellt werden, dass Stammkunden den Sonderpreis nicht als dauerhaften Rabatt einfordern.",
        criteria: [
          "Freie Kapazität und PUG_kurz (30 Euro) vs. PUG_lang (60 Euro) korrekt bestimmen",
          "Erfolgszuwachs von 4.800 Euro berechnen",
          "Mindestens ein qualitatives Kriterium nachvollziehbar abwägen",
        ],
      },
      2: {
        prompt:
          "Ein Zusatzauftrag würde 6.000 Euro zusätzlichen Deckungsbeitrag bringen, erfordert aber Wochenendarbeit über drei Wochen und droht, die Beziehung zum wichtigsten Stammkunden zu belasten. Diskutiere das Für und Wider aus Unternehmer- und Arbeitnehmerperspektive.",
        hints: [
          "Stelle kurzfristigen Gewinn langfristigen Markt- und Personalfolgen gegenüber",
          "Triff am Ende ein klar begründetes Urteil",
        ],
        model:
          "Aus kurzfristiger Unternehmersicht locken 6.000 Euro Ergebniszuwachs. Langfristig überwiegen jedoch erhebliche Risiken: Verärgert der niedrigere Preis den wichtigsten Stammkunden, übersteigen verlorene reguläre Deckungsbeiträge die 6.000 Euro schnell. Aus Arbeitnehmerperspektive führt kurzfristige Wochenendarbeit zu höherer Belastung, möglichen Zuschlägen und sinkender Zufriedenheit. Nur wenn Überstundenzuschläge den DB nicht aufzehren, die Beschäftigten zustimmen und der Markt sauber getrennt wird, ist eine Annahme vertretbar – sonst sollte der Auftrag abgelehnt werden.",
        criteria: [
          "Kurzfristigen Deckungsbeitrag und langfristige Kundenrisiken abwägen",
          "Arbeitnehmerperspektive (Belastung, Zuschläge, Zustimmung) einbeziehen",
          "Klare, begründete Empfehlung formulieren",
        ],
      },
    },
  },
  {
    id: "bw2-make-or-buy-menge",
    subject: "bwl",
    lb: 2,
    title: "Eigenfertigung oder Fremdbezug: kritische Menge",
    intro: "Selbst herstellen oder fertig zukaufen? Die Bedarfsmenge entscheidet über den Kostenvorteil.",
    paragraphs: [
      "Bei der Entscheidung zwischen Eigenfertigung (Make) und Fremdbezug (Buy) stehen zwei unterschiedliche Kostenstrukturen gegenüber: Der Fremdbezug verursacht keine eigenen Fertigungsfixkosten, sondern reine Beschaffungskosten je Stück (K_F(x) = p_F · x). Die Eigenfertigung benötigt dagegen Maschinen, Raum oder Personal mit festen Kosten Kf, produziert dann aber zu niedrigeren variablen Stückkosten kv (K_E(x) = Kf + kv · x). Voraussetzung für eine Schnittstelle ist, dass p_F über kv liegt.",
      "Die kritische Menge x_krit markiert den genauen Schnittpunkt beider Gesamtkostenfunktionen: x_krit = Kf / (p_F − kv). Beispiel der Isarwerk AG: Ein Zulieferer verlangt 42 Euro je Gehäuse; eigene Fertigung kostet 36.000 Euro Fixkosten pro Jahr plus 24 Euro variable Stückkosten. Damit gilt x_krit = 36.000 / (42 − 24) = 2.000 Stück (Gesamtkosten jeweils 84.000 Euro). Liegt der Jahresbedarf unter 2.000 Stück, ist Fremdbezug günstiger; oberhalb von 2.000 Stück spart jedes selbst gefertigte Stück 18 Euro gegenüber dem Zukauf.",
    ],
    takeaway:
      "Die kritische Menge x_krit = Kf_Eigen / (p_Fremd − kv_Eigen) trennt beide Bereiche: Unterhalb ist Fremdbezug günstiger, oberhalb zahlt sich die Eigenfertigung durch niedrigere variable Stückkosten aus.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "makeorbuy",
    practice: "makeorbuy",
    quiz: {
      question: "Welche Alternative ist rechnerisch günstiger, wenn der geplante Jahresbedarf über der kritischen Menge liegt (und p_Fremd > kv_Eigen)?",
      answer: "Eigenfertigung, weil der variable Kostenvorteil je Stück die Fixkosten mehr als ausgleicht.",
      wrong: [
        "Fremdbezug, weil dabei keine Fixkosten anfallen.",
        "Beide Alternativen sind oberhalb der kritischen Menge immer gleich teuer.",
      ],
      explanation:
        "Ab x > x_krit liegt die flachere Gesamtkostengerade der Eigenfertigung unterhalb der steileren Fremdbezugsgeraden.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jeden Parameter seinem Einfluss auf die kritische Menge zwischen Eigenfertigung und Fremdbezug zu.",
      categories: ["Kritische Menge sinkt (Eigenfertigung lohnt früher)", "Kritische Menge steigt (Fremdbezug bleibt länger günstiger)"],
      entries: [
        {
          text: "Der Zulieferer erhöht den Fremdbezugspreis p_F um 4 Euro je Stück.",
          target: 0,
          feedback: "Die Differenz (p_F − kv) wird größer, sodass die Fixkosten schneller eingespielt sind.",
        },
        {
          text: "Die neue Maschine für die Eigenfertigung verursacht höhere jährliche Fixkosten Kf.",
          target: 1,
          feedback: "Höhere Fixkosten müssen auf mehr Stück verteilt werden; x_krit steigt.",
        },
        {
          text: "Durch geringeren Ausschuss sinken die variablen Eigenfertigungskosten kv.",
          target: 0,
          feedback: "Ein größerer Kostenvorteil je Stück verschiebt den Schnittpunkt nach links.",
        },
        {
          text: "Der Zulieferer gewährt einen dauerhaften Mengenrabatt auf p_F.",
          target: 1,
          feedback: "Ein günstigerer Fremdbezugspreis verkleinert den Vorteil der Eigenfertigung.",
        },
      ],
      conclusion:
        "Die grafische Gesamtbetrachtung zeigt sofort, ab welcher Stückzahl eigene Kapazitäten wirtschaftlich werden.",
    },
    tasks: {
      1: {
        prompt:
          "Bei der Isarwerk AG liegt die kritische Menge für Fahrradgehäuse bei 2.000 Stück (Kf = 36.000 Euro, kv = 24 Euro, p_F = 42 Euro). Berechne den Kostenunterschied bei 2.500 Stück Bedarf und erkläre das Ergebnis anhand der Grafik.",
        hints: [
          "Berechne K_Eigen(2.500) und K_Fremd(2.500)",
          "Verknüpfe den Vorteil von 9.000 Euro mit den 500 Stück oberhalb von x_krit",
        ],
        model:
          "Bei 2.500 Stück kostet Eigenfertigung 36.000 + 24 · 2.500 = 96.000 Euro, Fremdbezug dagegen 42 · 2.500 = 105.000 Euro. Eigenfertigung spart 9.000 Euro im Jahr. In der Gesamtkostengrafik liegt 2.500 Stück rechts vom Schnittpunkt (2.000 Stück), wo die Eigenfertigungsgerade unterhalb der Fremdbezugsgeraden verläuft – jedes der 500 zusätzlichen Stücke spart 18 Euro.",
        criteria: [
          "Beide Gesamtkosten (96.000 Euro vs. 105.000 Euro) korrekt berechnen",
          "Kostenvorteil von 9.000 Euro benennen",
          "Lage rechts vom Schnittpunkt im Gesamtkostenvergleich erklären",
        ],
      },
      2: {
        prompt:
          "Der prognostizierte Jahresbedarf schwankt stark zwischen 1.600 und 2.400 Stück (x_krit = 2.000 Stück). Beurteile, warum die rein statische Berechnung an einem Mittelwert zu kurz greift.",
        hints: [
          "Vergleiche das Fixkostenrisiko bei 1.600 Stück mit der Ersparnis bei 2.400 Stück",
          "Bedenke Flexibilität bei Nachfragerückgängen",
        ],
        model:
          "Bei 2.400 Stück spart Eigenfertigung 7.200 Euro, bei einem Einbruch auf 1.600 Stück verliert sie jedoch ebenso 7.200 Euro, weil die Fixkosten von 36.000 Euro auch bei schwacher Auslastung weiterlaufen. Fremdbezug passt sich dagegen flexibel an Nachfrageschwankungen an und bindet kein Kapital in Maschinen. Bei unsicherer Nachfrage sollte daher die Risikotragfähigkeit geprüft oder ein Mischkonzept (Basisbedarf eigen, Spitzen fremd) erwogen werden.",
        criteria: [
          "Kostenwirkung bei Unter- und Überauslastung beziffern",
          "Fixkostenbindung der Eigenfertigung gegen Flexibilität des Fremdbezugs abwägen",
          "Praxisnahe Konsequenz (z. B. Risikoabwägung oder Mischstrategie) ableiten",
        ],
      },
    },
  },
  {
    id: "bw2-make-or-buy-nutzwert",
    subject: "bwl",
    lb: 2,
    title: "Make-or-Buy mit Nutzwertanalyse und ESG",
    intro: "Die billigste Option ist nicht automatisch die beste – Qualität, Liefertreue und Nachhaltigkeit zählen mit.",
    paragraphs: [
      "Die Nutzwertanalyse (Scoring-Modell) macht quantitative und qualitative Kriterien gemeinsam entscheidbar. Zuerst werden relevante Kriterien festgelegt und mit Prozentgewichten versehen, deren Summe stets 100 Prozent ergibt. Anschließend erhält jede Alternative (Eigenfertigung und Fremdbezug) je Kriterium eine Punktzahl, meist auf einer Skala von 0 bis 10. Der gewichtete Teilnutzwert (Punkte · Gewicht / 100) wird je Alternative zum Gesamtnutzwert addiert.",
      "Neben Kosten, Qualität, Lieferbereitschaft und Erhalt von eigenem Know-how verlangt der Lehrplan ausdrücklich die Berücksichtigung von ESG- und ESRS-Kriterien – etwa Umweltverschmutzung, Transportemissionen, Energieverbrauch und Arbeitsbedingungen entlang der Lieferkette. Auch wenn ein externer Anbieter in Übersee rechnerisch 5 Prozent billiger ist, können lange Lieferwege, unsichere Arbeitsstandards und Qualitätsrisiken den Gesamtnutzwert deutlich drücken und begründet für Eigenfertigung sprechen.",
    ],
    takeaway:
      "Die Nutzwertanalyse verbindet den Kostenvergleich transparent mit qualitativen und ESG-/ESRS-Kriterien; Gewichte (Summe 100 Prozent) und Punktvergabe müssen stets fachlich begründet werden.",
    sourceIds: ["lp-bwl", "esg", "csrd"],
    lab: "nutzwert",
    practice: "nutzwert",
    quiz: {
      question: "Welche Schwäche der Nutzwertanalyse muss bei einer Make-or-Buy-Entscheidung kritisch reflektiert werden?",
      answer: "Gewichte und Punktzahlen enthalten subjektive Einschätzungen und können das Ergebnis steuern.",
      wrong: [
        "Qualitative Kriterien wie Lieferbereitschaft lassen sich darin überhaupt nicht erfassen.",
        "Die Summe der Kriteriengewichte darf beliebig über 100 Prozent liegen.",
      ],
      explanation:
        "Das Scoring-Modell macht Werturteile zwar transparent, bleibt aber von nachvollziehbar begründeten Gewichten und Punkteskalen abhängig.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jedes Make-or-Buy-Kriterium der passenden Kategorie zu.",
      categories: ["Quantitatives Kostenkriterium", "Qualitatives Betriebs-/Marktkriterium", "ESG- / ESRS-Nachhaltigkeitskriterium"],
      entries: [
        {
          text: "Jährliche Gesamtkosten bei geplantem Bedarf laut Kostenvergleich.",
          target: 0,
          feedback: "Rechnerische Gesamtkosten bilden den quantitativen Ausgangspunkt.",
        },
        {
          text: "Schutz von eigenem Entwicklungs-Know-how und schnelle Reaktionszeit bei Änderungen.",
          target: 1,
          feedback: "Know-how-Schutz und Lieferbereitschaft sind klassische qualitative Kriterien.",
        },
        {
          text: "Einhaltung sicherer Arbeitsbedingungen und fairer Löhne beim Vorlieferanten.",
          target: 2,
          feedback: "Arbeitsbedingungen gehören zur sozialen Dimension (Social) der ESG-/ESRS-Kriterien.",
        },
        {
          text: "Vermeidung von Umweltverschmutzung und langen Seetransport-Emissionen.",
          target: 2,
          feedback: "Emissionen und Umweltschutz zählen zur ökologischen Dimension (Environmental).",
        },
      ],
      conclusion:
        "Erst die Kombination aus Kostenrechnung, Betriebssicherheit und ESG-Verantwortung führt zu tragfähigen Entscheidungen.",
    },
    tasks: {
      1: {
        prompt:
          "Im Scoring-Modell der Isarwerk AG liegt Fremdbezug bei den Kosten vorn (8 vs. 6 Punkte, Gewicht 40 Prozent), aber Eigenfertigung führt bei Qualität (8 vs. 6 Punkte, Gewicht 35 Prozent) und ESG (9 vs. 5 Punkte, Gewicht 25 Prozent). Berechne beide Nutzwerte und formuliere eine begründete Empfehlung.",
        hints: [
          "Multipliziere jede Punktzahl mit dem zugehörigen Prozentgewicht",
          "Begründe das Gesamturteil anhand der Teilnutzwerte",
        ],
        model:
          "Eigenfertigung erreicht 6 · 0,40 + 8 · 0,35 + 9 · 0,25 = 2,40 + 2,80 + 2,25 = 7,45 Punkte. Fremdbezug erreicht 8 · 0,40 + 6 · 0,35 + 5 · 0,25 = 3,20 + 2,10 + 1,25 = 6,55 Punkte. Trotz des Kostennachteils ist Eigenfertigung mit 0,90 Punkten Vorsprung klar vorzuziehen, weil höhere Produktqualität und deutlich bessere Umwelt- und Arbeitsstandards das Gesamtrisiko senken.",
        criteria: [
          "Beide Nutzwerte (7,45 vs. 6,55) richtig berechnen",
          "Wirkung von Qualität und ESG auf das Gesamtergebnis erklären",
          "Eindeutige Entscheidung für Eigenfertigung begründen",
        ],
      },
      2: {
        prompt:
          "Ein Einkaufsleiter wendet ein, ESG-Kriterien hätten im Scoring-Modell nichts verloren, weil sie ‚subjektiv‘ seien und nur die Kosten zählten. Nimm begründet Stellung.",
        hints: [
          "Prüfe finanzielle Risiken (ESRS Outside-in), Lieferkettenstörungen und Reputation",
          "Gehe ehrlich auf das Problem der Subjektivität ein und zeige, wie man es begrenzt",
        ],
        model:
          "ESG-Kriterien sind keineswegs bloße Moralfragen, sondern betreffen handfeste Unternehmensrisiken: Verstöße gegen Umwelt- oder Arbeitsstandards beim Zulieferer führen zu Lieferabbrüchen, Bußgeldern, Kundenverlust und schlechteren Kreditkonditionen. Zwar bergen Punktebewertungen stets einen subjektiven Spielraum; dieser lässt sich aber durch messbare Indikatoren (z. B. CO₂-Ausstoß je Teil, zertifizierte Sozialstandards) und transparente Gewichtung im Team sauber begrenzen.",
        criteria: [
          "Ökonomische Relevanz von ESG-Risiken (Lieferkette, Reputation, Regulierung) darlegen",
          "Einwand der Subjektivität sachlich aufgreifen",
          "Konkrete Methode zur Objektivierung (messbare Indikatoren) vorschlagen",
        ],
      },
    },
  },
  {
    id: "bw2-mehrstufiger-db",
    subject: "bwl",
    lb: 2,
    title: "Mehrstufige Deckungsbeitragsrechnung",
    intro: "Wenn Fixkosten in Schichten sichtbar werden, zeigt sich genau, welches Produkt gefördert oder eingestellt werden muss.",
    paragraphs: [
      "Die einstufige Deckungsbeitragsrechnung zieht alle Fixkosten als einen einzigen Block ab. Die mehrstufige Deckungsbeitragsrechnung (Fixkostendeckungsrechnung) spaltet diesen Block nach der Zurechenbarkeit auf: Vom Deckungsbeitrag I (Umsatz minus variable Kosten) eines Produkts werden zuerst die direkt zurechenbaren Erzeugnisfixkosten (z. B. produktspezifische Lizenz oder Spezialmaschine) abgezogen. Das Ergebnis ist der Deckungsbeitrag II (DB II). Danach folgen Produktgruppen- bzw. Bereichsfixkosten (DB III) und schließlich die nicht weiter aufteilbaren Unternehmensfixkosten bis zum Betriebsergebnis.",
      "Diese Stufenlogik verhindert Fehlentscheidungen bei Förderung und Einstellung von Produkten: Ein Produkt mit negativem DB I vernichtet mit jedem verkauften Stück Geld und sollte sofort gestoppt oder im Preis bzw. bei den variablen Kosten saniert werden. Ein Produkt mit positivem DB I, aber negativem DB II deckt nicht einmal seine eigenen Erzeugnisfixkosten – lassen sich diese Fixkosten bei Einstellung abbauen, verbessert die Eliminierung das Betriebsergebnis. Produkte mit starkem DB II verdienen dagegen gezielte Förderung.",
    ],
    takeaway:
      "Die mehrstufige Deckungsbeitragsrechnung zerlegt Fixkosten in Erzeugnis-, Bereichs- und Unternehmensfixkosten; ein negativer DB II zeigt, dass ein Produkt seine eigenen abbaubaren Fixkosten nicht trägt.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "mehrstufigdb",
    practice: "mehrstufigdb",
    quiz: {
      question: "Was signalisiert ein positiver DB I bei gleichzeitig negativem DB II eines einzelnen Produkts?",
      answer: "Das Produkt deckt seine variablen Kosten, trägt aber seine eigenen Erzeugnisfixkosten nicht vollständig.",
      wrong: [
        "Das Produkt erzielt bereits einen Netto-Überschuss nach allen Unternehmensfixkosten.",
        "Das Produkt verursacht höhere variable Stückkosten als seinen Verkaufspreis.",
      ],
      explanation:
        "DB I > 0 bedeutet p > kv; erst der Abzug der Erzeugnisfixkosten führt zu DB II < 0 – ein Prüfsignal für Sanierung oder Einstellung.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Fixkostenposition der richtigen Stufe in der mehrstufigen Deckungsbeitragsrechnung zu.",
      categories: ["Erzeugnisfixkosten (vor DB II)", "Produktgruppen-/Bereichsfixkosten (vor DB III)", "Unternehmensfixkosten (vor Betriebsergebnis)"],
      entries: [
        {
          text: "Jahreslizenz für das patentierte Rahmenprofil eines einzelnen Fahrradmodells.",
          target: 0,
          feedback: "Die Lizenz fällt nur für dieses eine Erzeugnis an.",
        },
        {
          text: "Gehalt der Werkstattleitung für die gesamte Produktgruppe E-Bikes.",
          target: 1,
          feedback: "Sie betrifft mehrere Produkte einer Gruppe, aber nicht das ganze Unternehmen.",
        },
        {
          text: "Gehälter von Vorstand, Rechtsabteilung und zentraler Buchhaltung.",
          target: 2,
          feedback: "Allgemeine Verwaltungskosten lassen sich nur dem Gesamtunternehmen zurechnen.",
        },
        {
          text: "Spezialwerkzeug, das ausschließlich für den Gepäckträger ‚Alpin‘ genutzt wird.",
          target: 0,
          feedback: "Eindeutig einem einzelnen Produkt zurechenbare Fixkosten.",
        },
      ],
      conclusion:
        "Je genauer Fixkosten den Verursachungsebenen zugeordnet werden, desto treffsicherer wird die Sortimentssteuerung.",
    },
    tasks: {
      1: {
        prompt:
          "Produkt 2 der Isarwerk AG erzielt 12.000 Euro DB I, verursacht aber 15.000 Euro Erzeugnisfixkosten (DB II = −3.000 Euro). Erkläre, unter welcher Bedingung die Einstellung von Produkt 2 das Betriebsergebnis tatsächlich um 3.000 Euro verbessert.",
        hints: [
          "Prüfe die Abbaubarkeit der Erzeugnisfixkosten",
          "Denke an eventuelle Verbundeffekte im Sortiment",
        ],
        model:
          "Die Einstellung verbessert das Betriebsergebnis nur dann um 3.000 Euro, wenn die 15.000 Euro Erzeugnisfixkosten tatsächlich kurzfristig abgebaut werden können (z. B. Kündigung eines Miet- oder Lizenzvertrags). Bleiben die 15.000 Euro dagegen weiter bestehen, verliert das Unternehmen sogar die 12.000 Euro aus DB I. Zudem muss geprüft werden, ob Produkt 2 Kunden anzieht, die zugleich margenstarke Produkte kaufen (Sortimentsverbund).",
        criteria: [
          "Abbaubarkeit der Erzeugnisfixkosten als zentrale Bedingung nennen",
          "Folge bei nicht abbaubaren Fixkosten (−12.000 Euro) erklären",
          "Sortimentsverbund bzw. Kundenbindung als Nebenaspekt berücksichtigen",
        ],
      },
      2: {
        prompt:
          "Ein Produkt hat einen negativen DB II von −2.000 Euro, ist aber das einzige Einstiegsmodell für junge Kunden, die später hochpreisige Räder kaufen. Entwickle zwei Alternativen zur sofortigen Einstellung und bewerte sie.",
        hints: [
          "Setze an Preis, variablen Kosten oder Erzeugnisfixkosten an",
          "Berücksichtige den langfristigen Kundenwert (Cross-Selling)",
        ],
        model:
          "Statt das Einstiegsmodell sofort zu streichen, kann die Isarwerk AG erstens durch moderat höhere Preise oder günstigere Bauteile (niedrigere kv) den DB I um mindestens 2.000 Euro steigern und zweitens prüfen, ob produktgebundene Fixkosten (z. B. eigene Werbekampagne oder Spezialwerkzeug) gesenkt werden können. Bleibt kurzfristig dennoch ein leicht negativer DB II, kann das Produkt als strategisches Einstiegsmodell tragbar sein, solange messbare Folgekäufe bei margenstarken Rädern den Fehlbetrag deutlich überkompensieren.",
        criteria: [
          "Konkrete Hebel bei DB I und Erzeugnisfixkosten aufzeigen",
          "Strategische Rolle als Einstiegsmodell wirtschaftlich abwägen",
          "Bedingung für eine Fortführung klar formulieren",
        ],
      },
    },
  },
];
