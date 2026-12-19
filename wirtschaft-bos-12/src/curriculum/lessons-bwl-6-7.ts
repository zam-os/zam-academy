import type { Lesson } from "../model/types";

export const LESSONS_BWL_6_7: Lesson[] = [
  /* ---------------------------------------------------------------- BWL 3 */
  {
    id: "bw6-investitionsanlaesse",
    subject: "bwl",
    lb: 6,
    title: "Investitionsanlässe für das Anlagevermögen",
    intro: "Warum gibt ein Unternehmen hohe Summen für neue Maschinen aus? Der Anlass bestimmt Ziel und Risiko.",
    paragraphs: [
      "Unter einer Sachinvestition im Anlagevermögen versteht man die langfristige Umwandlung finanzieller Mittel in Betriebsmittel wie Maschinen, Anlagen oder Gebäude. Nach dem betrieblichen Anlass unterscheidet der Lehrplan drei Grundtypen: Bei einer Ersatzinvestition wird eine abgenutzte, störanfällige oder technisch überholte Anlage durch eine leistungsgleiche neue Maschine ersetzt – die bisherige Produktionskapazität bleibt erhalten. Bei einer Rationalisierungsinvestition steht nicht mehr Ausstoß im Vordergrund, sondern die Senkung der laufenden Kosten je Stück (z. B. durch Automatisierung, geringeren Energieverbrauch oder weniger Ausschuss).",
      "Eine Erweiterungsinvestition schafft dagegen zusätzliche Produktionskapazitäten, um wachsende Nachfrage zu bedienen oder neue Produktlinien aufzubauen. In der betrieblichen Praxis der fiktiven Isarwerk AG treten häufig Mischformen auf: Ersetzt ein neuer, sparsamerer Schweißroboter eine alte Handstation und steigert zugleich die mögliche Stückzahl, verbinden sich Ersatz-, Rationalisierungs- und Erweiterungswirkung. Dennoch bleibt die saubere Einordnung des Hauptanlasses wichtig, weil sie zeigt, ob das Hauptrisiko in der Absatzmenge (Erweiterung) oder in den Betriebskosten (Rationalisierung) liegt.",
    ],
    takeaway:
      "Ersatzinvestitionen erhalten die Kapazität, Rationalisierungsinvestitionen senken laufende Stückkosten und Erweiterungsinvestitionen vergrößern das Produktionspotenzial.",
    sourceIds: ["lp-bwl", "isb"],
    quiz: {
      question: "Welche Investitionsart liegt vor, wenn ein Unternehmen eine noch funktionierende Anlage durch eine energiesparendere Maschine gleicher Kapazität austauscht?",
      answer: "Rationalisierungsinvestition",
      wrong: [
        "Erweiterungsinvestition",
        "Reine Ersatzinvestition wegen Totalschadens",
      ],
      explanation:
        "Das Hauptziel ist die Senkung der laufenden Energie- und Stückkosten bei unveränderter Kapazität – das Kennzeichen einer Rationalisierungsinvestition.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Investitionsmaßnahme der Isarwerk AG dem passenden Investitionsanlass zu.",
      categories: ["Ersatzinvestition", "Rationalisierungsinvestition", "Erweiterungsinvestition"],
      entries: [
        {
          text: "Ein defekter Gabelstapler wird nach zehn Jahren durch ein baugleiches Modell ersetzt.",
          target: 0,
          feedback: "Die bestehende Transportkapazität wird unverändert wiederhergestellt.",
        },
        {
          text: "Eine neue Verpackungsstraße halbiert den Strom- und Folienverbrauch je Fahrrad bei gleicher Stückzahl.",
          target: 1,
          feedback: "Kosten- und Ressourceneinsparung je Stück kennzeichnen die Rationalisierung.",
        },
        {
          text: "Bau einer zweiten Montagelinie, um die Jahreskapazität von 10.000 auf 16.000 E-Bikes zu erhöhen.",
          target: 2,
          feedback: "Es werden gezielt neue Kapazitäten für zusätzliche Absatzmengen geschaffen.",
        },
        {
          text: "Austausch einer veralteten Lackierkabine nach einem irreparablen Brand durch eine gleich große Kabine.",
          target: 0,
          feedback: "Hier wird ausgefallene Kapazität eins zu eins wiederhergestellt.",
        },
      ],
      conclusion:
        "Die klare Bestimmung des Investitionsanlasses zeigt sofort, welche Kennzahlen und Risiken anschließend geprüft werden müssen.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG plant den Kauf einer automatisierten Rahmenpresse, die 30 Prozent weniger Strom verbraucht und zugleich die Stundenleistung verdoppelt. Ordne diese Maßnahme den Investitionsanlässen zu und erkläre die beiden Hauptziele.",
        hints: [
          "Erkenne die Mischform aus zwei Investitionsanlässen",
          "Ordne Stromersparnis und höhere Stundenleistung jeweils zu",
        ],
        model:
          "Es handelt sich um eine Mischform aus Rationalisierungs- und Erweiterungsinvestition. Die Stromersparnis von 30 Prozent senkt die variablen Stückkosten und verfolgt das Rationalisierungsziel (höhere Wirtschaftlichkeit und bessere Umweltbilanz). Die Verdopplung der Stundenleistung vergrößert die Produktionskapazität und dient dem Erweiterungsziel, um künftiges Marktwachstum abdecken zu können.",
        criteria: [
          "Mischform aus Rationalisierung und Erweiterung benennen",
          "Kosten-/Energieeinsparung korrekt der Rationalisierung zuordnen",
          "Kapazitätsausbau korrekt der Erweiterung zuordnen",
        ],
      },
      2: {
        prompt:
          "Begründe, warum eine Erweiterungsinvestition für ein Industrieunternehmen in der Regel ein höheres Absatz- und Beschäftigungsrisiko trägt als eine reine Rationalisierungsinvestition.",
        hints: [
          "Vergleiche die Abhängigkeit von zusätzlichen Kunden und Marktanteilen",
          "Betrachte die Wirkung zusätzlicher Fixkosten bei schwacher Konjunktur",
        ],
        model:
          "Eine Rationalisierungsinvestition rechnet sich bereits bei der bestehenden, bekannten Absatzmenge durch niedrigere laufende Kosten je Stück. Eine Erweiterungsinvestition dagegen erhöht die Fixkosten (Abschreibungen, Zinsen, ggf. Personal) und setzt voraus, dass die zusätzlichen Kapazitäten tatsächlich am Markt abgesetzt werden können. Bleibt die erhoffte Nachfragesteigerung aus, drücken die ungenutzten Fixkosten das Betriebsergebnis erheblich.",
        criteria: [
          "Unterschiedliche Abhängigkeit von zusätzlichem Absatz herausarbeiten",
          "Fixkostenrisiko bei Unterauslastung nach Erweiterung erklären",
          "Beide Investitionsanlässe klar gegeneinander abwägen",
        ],
      },
    },
  },
  {
    id: "bw6-investitionsrechnung",
    subject: "bwl",
    lb: 6,
    title: "Statische Investitionsrechnung und Scoring",
    intro: "Vier Kennzahlen beleuchten Kosten, Gewinn, Verzinsung und Risiko – und die Nutzwertanalyse ergänzt Qualität und ESG.",
    paragraphs: [
      "Statische Investitionsrechenverfahren arbeiten mit durchschnittlichen Jahreswerten und bauen auf zwei Grundgrößen auf: der kalkulatorischen Abschreibung (A₀ − R) / n und den kalkulatorischen Zinsen auf das durchschnittlich gebundene Kapital ((A₀ + R) / 2) · i. Der Kostenvergleich ermittelt die günstigste Anlage bei gleicher Leistung; der Gewinnvergleich bezieht unterschiedliche Verkaufserlöse ein. Die Rentabilitätsrechnung setzt den jährlichen Rückfluss vor Zinsen ins Verhältnis zum eingesetzten Durchschnittskapital: Rentabilität = (Gewinn + kalk. Zinsen) / Ø Kapital · 100. Die Amortisationsrechnung t_A = (A₀ − R) / (Gewinn + AfA) misst das Risiko, indem sie zeigt, nach wie vielen Jahren das eingesetzte Kapital zurückfließt.",
      "Beispiel der Isarwerk AG: Eine Anlage kostet 120.000 Euro (Restwert 20.000 Euro, Nutzungsdauer 5 Jahre, Zinssatz 6 Prozent). Daraus ergeben sich 20.000 Euro AfA/Jahr, 70.000 Euro Ø Kapital und 4.200 Euro kalkulatorische Zinsen/Jahr. Mit 8.000 Euro sonstigen Fixkosten und 15 Euro/Stück variablen Kosten liegen die Gesamtkosten bei 2.000 Stück bei 62.200 Euro; bei 45 Euro Verkaufspreis (90.000 Euro Erlös) beträgt der Gewinn 27.800 Euro, die Rentabilität (27.800 + 4.200) / 70.000 = 45,71 Prozent und die Amortisationsdauer 100.000 / 47.800 = 2,09 Jahre. Da statische Zahlen zeitliche Zahlungsunterschiede ausblenden, werden sie mit nicht quantifizierbaren Kriterien wie Qualität, Lieferbereitschaft sowie ESG-/ESRS-Faktoren in einer Nutzwertanalyse zusammengeführt.",
    ],
    takeaway:
      "Kosten-, Gewinn-, Rentabilitäts- und Amortisationsrechnung ergänzen einander bei der Investitionswahl; erst zusammen mit qualitativen und ESG-Kriterien im Scoring-Modell entsteht eine tragfähige Entscheidung.",
    sourceIds: ["lp-bwl", "esg", "csrd"],
    lab: "investition",
    practice: "investition",
    quiz: {
      question: "Welche Kennzahl berücksichtigt ausdrücklich, wie hoch das durchschnittlich gebundene Kapital einer Investition ist?",
      answer: "Die Rentabilitätsrechnung",
      wrong: [
        "Die reine Kostenvergleichsrechnung",
        "Die reine Gewinnvergleichsrechnung",
      ],
      explanation:
        "Erst die Rentabilitätsrechnung setzt Gewinn plus kalkulatorische Zinsen ins Verhältnis zum durchschnittlich gebundenen Kapital (A₀ + R) / 2.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Entscheidungsfrage dem passenden statischen Investitionsrechenverfahren zu.",
      categories: [
        "Kostenvergleichsrechnung",
        "Gewinnvergleichsrechnung",
        "Rentabilitätsrechnung",
        "Amortisationsrechnung",
      ],
      entries: [
        {
          text: "Zwei Maschinen fertigen das exakt gleiche Produkt in gleicher Menge – welche verursacht geringere Jahreskosten?",
          target: 0,
          feedback: "Bei identischen Erlösen reicht der Vergleich der Jahresgesamtkosten.",
        },
        {
          text: "Anlage B fertigt höhere Qualität und erzielt 5 Euro mehr Verkaufspreis je Stück als Anlage A.",
          target: 1,
          feedback: "Unterschiedliche Erlöse verlangen die Gewinnvergleichsrechnung.",
        },
        {
          text: "Anlage A kostet 80.000 Euro, Anlage B kostet 180.000 Euro – welche verzinst das eingesetzte Kapital besser?",
          target: 2,
          feedback: "Unterschiedlicher Kapitaleinsatz wird über die prozentuale Rentabilität vergleichbar.",
        },
        {
          text: "Die Technik veraltet voraussichtlich nach drei Jahren – welche Anlage holt ihr Kapital schneller zurück?",
          target: 3,
          feedback: "Die Amortisationsdauer bewertet das zeitliche Risiko der Kapitalrückgewinnung.",
        },
      ],
      conclusion:
        "Jedes der vier statischen Verfahren beantwortet eine eigene Teilfrage; zusammen ergeben sie ein vollständiges Zahlenbild.",
    },
    tasks: {
      1: {
        prompt:
          "Anlage A erzielt 18.000 Euro Gewinn bei 80.000 Euro Ø Kapital (Zinsen 4.800 Euro), Anlage B 22.000 Euro Gewinn bei 140.000 Euro Ø Kapital (Zinsen 8.400 Euro). Erkläre, warum Gewinnvergleich und Rentabilitätsrechnung zu verschiedenen Empfehlungen kommen.",
        hints: [
          "Berechne die Rentabilität (Gewinn + Zinsen) / Ø Kapital für beide Anlagen",
          "Erkläre den Einfluss des deutlich höheren Kapitaleinsatzes bei Anlage B",
        ],
        model:
          "Im Gewinnvergleich liegt Anlage B mit 22.000 Euro vor Anlage A mit 18.000 Euro. Bezogen auf das gebundene Kapital erzielt Anlage A jedoch (18.000 + 4.800) / 80.000 = 28,50 Prozent Rentabilität, Anlage B dagegen nur (22.000 + 8.400) / 140.000 = 21,71 Prozent. Anlage B bindet 60.000 Euro mehr Kapital für nur 4.000 Euro zusätzlichen Gewinn, weshalb Anlage A das Kapital effizienter einsetzt.",
        criteria: [
          "Rentabilität von Anlage A (28,50 Prozent) und Anlage B (21,71 Prozent) korrekt berechnen",
          "Widerspruch zwischen absolutem Gewinn und relativer Kapitalverzinsung erklären",
          "Aussagekraft der Rentabilitätsrechnung bei ungleichem Kapitaleinsatz begründen",
        ],
      },
      2: {
        prompt:
          "Anlage B hat eine etwas geringere Rentabilität als Anlage A, benötigt aber 40 Prozent weniger Energie, vermeidet gefährliche Lösungsmittel und hat eine kurze Amortisationszeit. Begründe, wie eine Nutzwertanalyse diese Zielkonflikte löst.",
        hints: [
          "Verbinde Rentabilität, Amortisationsrisiko und ESG-/ESRS-Kriterien",
          "Begründe eine transparente Gewichtung aus langfristiger Unternehmenssicht",
        ],
        model:
          "Die Nutzwertanalyse verhindert, dass eine einzelne Kennzahl alle anderen verdrängt. Neben der Rentabilität fließen das geringere Risiko (kurze Amortisation) sowie ökologische und soziale ESG-Kriterien (Energieeinsparung, Gesundheitsschutz ohne Lösungsmittel, geringere künftige CO₂- und Regulierungskosten) gewichtet ein. Dadurch kann Anlage B insgesamt den höheren Nutzwert erreichen und die langfristig tragfähigere Investition sein.",
        criteria: [
          "Rolle des Scoring-Modells bei Zielkonflikten klar darstellen",
          "Finanzielle (Rentabilität, Amortisation) und ESG-Kriterien sinnvoll verknüpfen",
          "Nachvollziehbare Gesamtbewertung ableiten",
        ],
      },
    },
  },
  {
    id: "bw6-investition-visualisieren",
    subject: "bwl",
    lb: 6,
    title: "Investitionen grafisch in der Gesamtbetrachtung prüfen",
    intro: "Welche Anlage günstiger ist, hängt oft gar nicht von der Maschine allein ab – sondern von deiner künftigen Auslastung.",
    paragraphs: [
      "Vergleicht ein Unternehmen zwei Investitionsalternativen mit unterschiedlichen Fixkosten (AfA, kalkulatorische Zinsen, sonstige Fixkosten) und unterschiedlichen variablen Stückkosten, reicht der Kostenvergleich bei einer einzigen Planmenge nicht aus. Erst die Gesamtbetrachtung über alle möglichen Auslastungsmengen macht sichtbar, wo sich die Gesamtkostenfunktionen K_A(x) = Kf_A + kv_A · x und K_B(x) = Kf_B + kv_B · x schneiden. Die kritische Auslastungsmenge lautet x_krit = (Kf_B − Kf_A) / (kv_A − kv_B).",
      "Beispiel der Isarwerk AG: Anlage A hat 32.000 Euro Fixkosten/Jahr und 18 Euro variable Stückkosten; die stärker automatisierte Anlage B hat 56.000 Euro Fixkosten/Jahr, aber nur 12 Euro variable Stückkosten. Die kritische Menge beträgt (56.000 − 32.000) / (18 − 12) = 4.000 Stück/Jahr (jeweils 104.000 Euro Jahreskosten). In der grafischen Darstellung – hier im Live-SVG-Labor und im Unterricht zusätzlich in einer Tabellenkalkulation – erkennt man sofort: Unter 4.000 Stück ist Anlage A überlegen, darüber spart Anlage B mit jedem Stück 6 Euro.",
    ],
    takeaway:
      "Die grafische Gesamtbetrachtung zweier Investitionsanlagen zeigt an der kritischen Auslastungsmenge x_krit = (Kf_B − Kf_A) / (kv_A − kv_B), wie empfindlich die Auswahl auf Absatzschwankungen reagiert.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "investvergleich",
    practice: "kritischemenge",
    quiz: {
      question: "Wann existiert beim Kostenvergleich zweier Anlagen überhaupt eine positive kritische Auslastungsmenge?",
      answer: "Wenn die Anlage mit den höheren Fixkosten gleichzeitig die niedrigeren variablen Stückkosten hat.",
      wrong: [
        "Wenn beide Anlagen identische variable Stückkosten haben.",
        "Wenn eine Anlage sowohl höhere Fixkosten als auch höhere variable Stückkosten hat.",
      ],
      explanation:
        "Nur wenn höhere Fixkosten durch niedrigere variable Stückkosten ausgeglichen werden können, schneiden sich die beiden Kostenfunktionen im positiven Mengenbereich.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Beurteile jede Entscheidungssituation anhand des grafischen Gesamtkostenvergleichs (x_krit = 4.000 Stück).",
      categories: ["Anlage A bevorzugen (niedrige Fixkosten)", "Anlage B bevorzugen (niedrige kv)", "Zusätzliche Risiko-/Absatzprüfung nötig"],
      entries: [
        {
          text: "Langfristige Abnahmeverträge sichern für die nächsten fünf Jahre stabil 5.500 Stück pro Jahr.",
          target: 1,
          feedback: "5.500 Stück liegen deutlich rechts von x_krit; Anlage B spart 9.000 Euro jährlich.",
        },
        {
          text: "Der Absatz bleibt dauerhaft im Nischenbereich von rund 2.400 Stück pro Jahr.",
          target: 0,
          feedback: "Weit links von x_krit ist die fixkostenärmere Anlage A klar günstiger.",
        },
        {
          text: "Die Absatzprognose schwankt unsicher zwischen 3.700 und 4.300 Stück pro Jahr.",
          target: 2,
          feedback: "Nahe am Schnittpunkt ist der Kostenunterschied klein; Flexibilität und Risiken geben den Ausschlag.",
        },
        {
          text: "Anlage A senkt durch ein Software-Update ihre variablen Kosten auf 12 Euro (wie Anlage B) bei weiter niedrigeren Fixkosten.",
          target: 0,
          feedback: "Dann liegen die Kosten von Anlage A bei jeder Auslastung unter denen von Anlage B.",
        },
      ],
      conclusion:
        "Grafische Kostenfunktionen machen Auslastungsrisiken sichtbar, die eine einzelne Zahl in der Tabelle verdeckt.",
    },
    tasks: {
      1: {
        prompt:
          "Für Anlage A (Kf = 32.000 Euro, kv = 18 Euro) und Anlage B (Kf = 56.000 Euro, kv = 12 Euro) liegt x_krit bei 4.000 Stück. Erkläre den Verlauf beider Geraden im Diagramm und begründe die Entscheidung bei einer Planmenge von 5.000 Stück.",
        hints: [
          "Nenne y-Achsenabschnitte und Steigungen beider Funktionen",
          "Berechne den konkreten jährlichen Kostenvorteil bei 5.000 Stück",
        ],
        model:
          "Die Gerade von Anlage A startet niedriger bei 32.000 Euro auf der y-Achse, steigt aber steiler mit 18 Euro je Stück. Anlage B startet höher bei 56.000 Euro, verläuft aber mit 12 Euro je Stück flacher. Bei 4.000 Stück schneiden sich beide bei 104.000 Euro. Bei 5.000 Stück kostet Anlage A 122.000 Euro und Anlage B 116.000 Euro; Anlage B spart also 6.000 Euro pro Jahr und ist rechnerisch vorzuziehen.",
        criteria: [
          "Achsenabschnitte und Steigungen beider Kostenfunktionen richtig beschreiben",
          "Schnittpunkt bei 4.000 Stück / 104.000 Euro benennen",
          "Kostenvorteil von 6.000 Euro bei 5.000 Stück korrekt herleiten",
        ],
      },
      2: {
        prompt:
          "Erläutere, warum die Visualisierung von Investitionsvergleichen mithilfe einer Software (z. B. Tabellenkalkulation oder Live-Diagramm) Entscheidungen der Geschäftsleitung verbessert und welche Datenfehler dennoch drohen.",
        hints: [
          "Nenne Was-wäre-wenn-Analysen (Sensitivität) und schnelle Verständlichkeit",
          "Nenne Unsicherheiten bei Absatz-, Energie- und Restwertannahmen",
        ],
        model:
          "Software-Diagramme machen sofort sichtbar, wie weit die geplante Auslastung vom kritischen Schnittpunkt entfernt liegt, und erlauben schnelle Sensitivitätsprüfungen bei steigenden Strompreisen, Löhnen oder Zinsen. Sie ersetzen aber keine kritische Datenprüfung: Beruhen Absatzprognosen, Restwerte oder Nutzungsdauern auf zu optimistischen Schätzungen, liefert selbst das sauberste Diagramm nur scheinbare Genauigkeit.",
        criteria: [
          "Nutzen von grafischer Darstellung und Sensitivitätsprüfung erklären",
          "Grenzen durch unsichere Eingangsannahmen (Absatz, Kosten, Restwert) benennen",
          "Ausgewogenes Urteil zur Rolle digitaler Hilfsmittel ziehen",
        ],
      },
    },
  },
  {
    id: "bw6-finanzierung",
    subject: "bwl",
    lb: 6,
    title: "Finanzierungsarten und finanzwirtschaftliche Ziele",
    intro: "Eigenkapital oder Kredit, von innen oder von außen – jede Finanzierung verändert Liquidität, Sicherheit, Rentabilität und Unabhängigkeit.",
    paragraphs: [
      "Finanzierungsarten werden nach zwei Kriterien geordnet: nach der Rechtsstellung der Kapitalgeber (Eigen- vs. Fremdfinanzierung) und nach der Kapitalherkunft (Außen- vs. Innenfinanzierung). Zur Außenfinanzierung zählen die Beteiligungsfinanzierung – im Lehrplan am Beispiel der ordentlichen Kapitalerhöhung einer AG (§§ 182, 186 AktG mit Bezugsverhältnis, Mischkurs und rechnerischem Wert des Bezugsrechts zum Schutz der Altaktionäre) – sowie die Kreditfinanzierung am Beispiel des Annuitätendarlehens (gleichbleibende Jahresrate mit sinkendem Zins- und steigendem Tilgungsanteil).",
      "Zur Innenfinanzierung zählen die offene Selbstfinanzierung (Einbehaltung von Gewinnen in Gewinnrücklagen als Eigenkapital), die Finanzierung aus Rückstellungen (z. B. Pensionsrückstellungen als langfristiges Fremdkapital bis zur späteren Auszahlung) sowie die Finanzierung aus sonstiger Vermögensumschichtung (z. B. Verkauf nicht betriebsnotwendiger Grundstücke oder Abbau hoher Vorräte). Jede Maßnahme wird an den vier finanzwirtschaftlichen Zielen gemessen: Rentabilität (im Lehrplan ausdrücklich ohne Leverage-Effekt), Liquidität, Sicherheit und Unabhängigkeit – wobei diese Ziele häufig im Konflikt stehen.",
    ],
    takeaway:
      "Finanzierungen unterscheiden sich nach Rechtsstellung (EK/FK) und Herkunft (Außen/Innen); jede Wahl muss im Spannungsfeld von Liquidität, Sicherheit, Rentabilität und Unabhängigkeit begründet werden.",
    sourceIds: ["lp-bwl", "aktg182", "aktg186", "hgb249"],
    lab: "annuitaet",
    practice: "finanzierung",
    quiz: {
      question: "Wie verändert sich beim Annuitätendarlehen im Zeitverlauf die Zusammensetzung der gleichbleibenden Jahresrate?",
      answer: "Der Zinsanteil sinkt, während der Tilgungsanteil im selben Umfang steigt.",
      wrong: [
        "Der Zinsanteil bleibt jedes Jahr gleich hoch und nur die Tilgung wächst.",
        "Der Tilgungsanteil sinkt von Jahr zu Jahr, weil die Restschuld fällt.",
      ],
      explanation:
        "Da die Restschuld durch jede Tilgung schrumpft, sinken die Zinsen; bei konstanter Annuität wächst dadurch der Tilgungsanteil entsprechend.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jede Finanzierungsmaßnahme ihrer systematischen Gruppe (Herkunft und Rechtsstellung) zu.",
      categories: [
        "Außenfinanzierung · Eigenkapital",
        "Außenfinanzierung · Fremdkapital",
        "Innenfinanzierung · Eigenkapital",
        "Innenfinanzierung · Fremdkapital / Vermögensumschichtung",
      ],
      entries: [
        {
          text: "Ordentliche Kapitalerhöhung der Isarwerk AG durch Ausgabe junger Aktien gegen Einlagen.",
          target: 0,
          feedback: "Beteiligungsfinanzierung bringt neues Eigenkapital von außen.",
        },
        {
          text: "Aufnahme eines langfristigen Annuitätendarlehens bei der Hausbank.",
          target: 1,
          feedback: "Kreditfinanzierung führt Fremdkapital von außen zu.",
        },
        {
          text: "Einstellung eines Teils des Jahresüberschusses in andere Gewinnrücklagen.",
          target: 2,
          feedback: "Offene Selbstfinanzierung bildet Eigenkapital aus eigener Kraft (innen).",
        },
        {
          text: "Bildung langfristiger Pensionsrückstellungen bzw. Verkauf eines nicht mehr benötigten Lagerplatzes.",
          target: 3,
          feedback: "Pensionsrückstellungen sind Fremdfinanzierung von innen; der Verkauf ist Finanzierung aus sonstiger Vermögensumschichtung.",
        },
      ],
      conclusion:
        "Die Systematik nach Herkunft und Rechtsstellung ordnet jede Kapitalquelle eindeutig ein.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG braucht 500.000 Euro für eine neue Produktionslinie und vergleicht ein Annuitätendarlehen mit einer ordentlichen Kapitalerhöhung. Vergleiche beide Optionen anhand der Ziele Liquidität, Sicherheit und Unabhängigkeit.",
        hints: [
          "Prüfe laufende Zins- und Tilgungszahlungen vs. zeitlich unbegrenzte Kapitalüberlassung",
          "Vergleiche Mitbestimmungsrechte neuer Aktionäre mit Kreditsicherheiten der Bank",
        ],
        model:
          "Das Annuitätendarlehen schont zunächst die Stimmrechtsanteile der bisherigen Eigentümer, verpflichtet aber vertraglich zu festen jährlichen Zins- und Tilgungszahlungen (belastet die Liquidität auch in schwachen Jahren) und verlangt meist Sicherheiten. Die Kapitalerhöhung stärkt Eigenkapitalquote und finanzielle Sicherheit, erfordert keine festen Rückzahlungen und schont die laufende Liquidität; allerdings erhalten neue Aktionäre Mitsprache- und Dividendenansprüche, sofern Altaktionäre ihr Bezugsrecht nicht vollständig ausüben.",
        criteria: [
          "Liquiditätswirkung beider Finanzierungen klar gegenüberstellen",
          "Auswirkung auf Sicherheit / Eigenkapitalbasis vergleichen",
          "Unabhängigkeit (Stimmrechte vs. Bankenauflagen/Sicherheiten) differenziert bewerten",
        ],
      },
      2: {
        prompt:
          "Erkläre am Beispiel einer ordentlichen Kapitalerhöhung (Bezugsverhältnis 4:1, alter Kurs 45 Euro, Ausgabekurs 35 Euro), welche Schutzfunktion das Bezugsrecht nach § 186 AktG für Altaktionäre hat.",
        hints: [
          "Berechne den rechnerischen Wert des Bezugsrechts und den Mischkurs",
          "Nenne sowohl den Stimmrechts- als auch den Vermögensschutz",
        ],
        model:
          "Der rechnerische Wert des Bezugsrechts beträgt (45 − 35) / (4 + 1) = 2,00 Euro, sodass der Mischkurs auf 43,00 Euro sinkt. Ohne Bezugsrecht würde jede alte Aktie 2,00 Euro Kurswert verlieren (Vermögensverwässerung) und der Stimmrechtsanteil der Altaktionäre schrumpfen. Mit dem Bezugsrecht können Altaktionäre entweder proportional junge Aktien zum günstigen Ausgabekurs beziehen und ihren Anteil halten, oder ihre Bezugsrechte für rechnerisch 2,00 Euro verkaufen und so den Kursrückgang finanziell ausgleichen.",
        criteria: [
          "Bezugsrecht (2,00 Euro) und Mischkurs (43,00 Euro) korrekt berechnen",
          "Stimmrechtsschutz (Verhinderung der Anteilsverwässerung) erklären",
          "Vermögensausgleich über Bezug oder Verkauf des Bezugsrechts erläutern",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------- BWL 4 */
  {
    id: "bw7-personalportfolio",
    subject: "bwl",
    lb: 7,
    title: "Personalportfolio und Menschenbild nach McGregor",
    intro: "Wer braucht gezielte Förderung, wer Anerkennung für verlässliche Leistung – und wie prägt das Menschenbild den Blick auf Menschen?",
    paragraphs: [
      "Mit dem Personalportfolio analysieren Unternehmen ihre Beschäftigten anhand zweier Dimensionen: aktuelle Leistung (waagerechte Achse) und künftiges Entwicklungspotenzial (senkrechte Achse). Daraus entstehen vier Felder mit klaren Normstrategien: Mitarbeitende mit hoher Leistung und hohem Potenzial (Stars) werden gezielt ausgebaut (Schlüsselaufgaben, Bindung). Beschäftigte mit noch geringerer Leistung, aber hohem Potenzial (Fragezeichen/Nachwuchs) werden aufgebaut (Einarbeitung, Qualifizierung). Leistungsstarke Kräfte mit begrenztem Aufstiegspotenzial (Arbeitspferde) fallen unter die Normstrategie ‚Ernten‘ – ihre stabile Leistung wird gesichert und wertgeschätzt. Bei anhaltend niedriger Leistung und geringem Potenzial (Problemfälle) steht ‚Abbauen‘ bzw. zunächst Ursachenklärung, Versetzung oder sozialverträgliche Trennung.",
      "Wie fair und wirksam ein Betrieb dieses Instrument einsetzt, hängt maßgeblich vom Menschenbild nach Douglas McGregor ab: Die Theorie X unterstellt, Menschen scheuten Arbeit und Verantwortung und müssten streng kontrolliert werden – dann verkommt das Portfolio schnell zu einem kalten Aussortierungswerkzeug. Die Theorie Y geht dagegen davon aus, dass Menschen unter passenden Bedingungen gern Verantwortung übernehmen, kreativ sind und sich entwickeln wollen. Erst auf Basis der Theorie Y entstehen faire Gespräche, realistische Förderpläne und gegenseitiges Vertrauen.",
    ],
    takeaway:
      "Das Personalportfolio verknüpft Leistung und Potenzial mit vier Normstrategien (Aufbauen, Ausbauen, Ernten, Abbauen); das Menschenbild nach McGregor (Theorie Y statt Theorie X) sichert dabei einen wertschätzenden Umgang.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "portfolio",
    quiz: {
      question: "Welche Normstrategie ordnet das Personalportfolio einer neuen Mitarbeiterin mit hohem Entwicklungspotenzial, aber noch ausbaufähiger aktueller Leistung zu?",
      answer: "Aufbauen (gezielte Einarbeitung und Qualifizierung)",
      wrong: [
        "Abbauen (Versetzung oder Trennung)",
        "Ernten (Status quo ohne Weiterentwicklung belassen)",
      ],
      explanation:
        "Hohes Potenzial bei noch niedriger Leistung kennzeichnet das Feld ‚Fragezeichen / Nachwuchskräfte‘ mit der Normstrategie Aufbauen.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jeden Praxisfall der passenden Normstrategie im Personalportfolio zu.",
      categories: ["Aufbauen", "Ausbauen", "Ernten", "Abbauen / Klären"],
      entries: [
        {
          text: "Eine frisch eingestellte Ingenieurin bringt starkes analytisches Potenzial mit, braucht aber noch Routine im Betriebsablauf.",
          target: 0,
          feedback: "Hohes Potenzial, noch aufzubauende Leistung → Normstrategie Aufbauen.",
        },
        {
          text: "Ein Projektleiter liefert seit Jahren Spitzenleistungen und zeigt hohes Potenzial für die Bereichsleitung.",
          target: 1,
          feedback: "Hohe Leistung und hohes Potenzial → Stars gezielt ausbauen und binden.",
        },
        {
          text: "Ein erfahrener CNC-Facharbeiter fertigt seit 20 Jahren hochpräzise, strebt aber keine neue Führungsrolle an.",
          target: 2,
          feedback: "Hohe Leistung, geringeres weiteres Aufstiegspotenzial → Leistung sichern, anerkennen (Ernten).",
        },
        {
          text: "Trotz mehrfacher Gespräche und Schulungsangebote bleiben Leistung und Entwicklungsperspektive im Aufgabenbereich dauerhaft unzureichend.",
          target: 3,
          feedback: "Geringe Leistung und geringes Potenzial → Ursachen klären, umsetzen oder sozialverträglich abbauen.",
        },
      ],
      conclusion:
        "Ein Personalportfolio dient der gezielten Förderung und fairen Perspektivplanung – niemals der pauschalen Abstempelung.",
    },
    tasks: {
      1: {
        prompt:
          "Ein Mitarbeiter der Isarwerk AG arbeitet seit 15 Jahren extrem zuverlässig in der Endkontrolle, lehnt aber eine Teamleitungsstelle ab. Ordne ihn im Personalportfolio ein, benenne die Normstrategie und formuliere zwei wertschätzende Maßnahmen.",
        hints: [
          "Bestimme Leistung (hoch) und Aufstiegspotenzial/-wunsch (niedrig)",
          "Erkläre, warum der Begriff ‚Ernten‘ im Betrieb nicht respektlos umgesetzt werden darf",
        ],
        model:
          "Der Mitarbeiter gehört ins Feld ‚Arbeitspferde / Leistungssicherer‘ (hohe Leistung, geringes weiteres Aufstiegspotenzial) mit der Normstrategie ‚Ernten‘. Das bedeutet nicht Ausnutzen, sondern Sichern und Wertschätzen seiner unverzichtbaren Erfahrung: Geeignete Maßnahmen sind regelmäßige Anerkennung, eine faire Vergütung, gezielte fachliche Auffrischung bei neuer Prüftechnik sowie die Rolle als Pate für Auszubildende.",
        criteria: [
          "Feld und Normstrategie (Ernten) korrekt begründen",
          "Wertschätzendes Verständnis statt Ausnutzung klarstellen",
          "Zwei konkrete, passende Maßnahmen nennen",
        ],
      },
      2: {
        prompt:
          "Kritisiere die Nutzung eines Personalportfolios aus Arbeitnehmerperspektive und begründe, wie eine Führungskraft mit Menschenbild nach Theorie Y diesen Risiken entgegenwirkt.",
        hints: [
          "Nenne Risiken wie subjektive Einschätzung, Stigmatisierung (‚Problemfall‘) und Demotivation",
          "Zeige konkrete Schritte nach McGregors Theorie Y (Dialog, Transparenz, Förderung)",
        ],
        model:
          "Aus Arbeitnehmerperspektive birgt das Portfolio die Gefahr subjektiver Bewertungen, starrer Schubladen (insbesondere der abwertenden Begriffe ‚Ernten‘ oder ‚Abbauen‘) und mangelnder Transparenz, was Vertrauen zerstört. Eine Führungskraft nach McGregors Theorie Y nutzt das Portfolio nicht als geheimes Urteil, sondern als Grundlage offener Entwicklungsgespräche: Kriterien werden transparent gemacht, Stärken und Hindernisse gemeinsam analysiert und konkrete Lernziele vereinbart – bevor je über Abbau gesprochen wird.",
        criteria: [
          "Gefahren von Subjektivität und Etikettierung klar benennen",
          "Menschenbild Theorie Y nach McGregor sachgerecht einbeziehen",
          "Konkrete transparente Gesprächs- und Förderpraxis skizzieren",
        ],
      },
    },
  },
  {
    id: "bw7-personalentwicklung",
    subject: "bwl",
    lb: 7,
    title: "Personalentwicklungskonzept erstellen",
    intro: "Technik und Märkte wandeln sich schneller als Berufe – gezielte Personalentwicklung schließt Fähigkeitslücken rechtzeitig.",
    paragraphs: [
      "Aufbauend auf dem Personalportfolio und dem künftigen Qualifikationsbedarf entwickelt ein Unternehmen ein Personalentwicklungskonzept (PE). Es verfolgt drei Kompetenzziele: Fachkompetenz (berufsspezifisches Wissen und Fertigkeiten), Methodenkompetenz (planvolles, analytisches Arbeiten, Problemlösen, digitale Tools) und Sozialkompetenz (Kommunikation, Teamfähigkeit, Konfliktlösung). Die zentralen Maßnahmenarten sind die Berufsausbildung (Erstqualifikation), die Fort- und Weiterbildung (Erhalt, Vertiefung oder Erweiterung im ausgeübten Beruf) sowie die Umschulung (Qualifizierung für ein völlig neues Tätigkeitsfeld bei Strukturwandel).",
      "Ein praxistaugliches PE-Konzept folgt einer klaren Struktur: Bedarfsanalyse (welche Lücken bestehen heute und in drei Jahren?), konkrete Kompetenzziele, Auswahl passender Maßnahmen (z. B. Coaching, E-Learning, Werkstatttraining, duales Studium), Zeit- und Budgetplan sowie Evaluation des Lernerfolgs im Arbeitsalltag. Im Unterricht wird dieses Konzept mit einer Präsentationssoftware adressatengerecht für Geschäftsleitung und Betriebsrat aufbereitet – hier trainierst du die fachliche Struktur und Argumentation.",
    ],
    takeaway:
      "Personalentwicklung stärkt Fach-, Methoden- und Sozialkompetenz durch Ausbildung, Fort-/Weiterbildung und Umschulung; ein überzeugendes Konzept verbindet Bedarfsanalyse, Maßnahmen, Budget und Erfolgskontrolle.",
    sourceIds: ["lp-bwl", "isb"],
    quiz: {
      question: "Welche PE-Maßnahme ist passend, wenn ein bisheriger Montagearbeiter aufgrund der Digitalisierung eine völlig neue Tätigkeit in der IT-Systembetreuung übernehmen soll?",
      answer: "Umschulung",
      wrong: [
        "Kurze Unterweisung zur Arbeitssicherheit",
        "Reine fachliche Fortbildung im bisherigen Montageverfahren",
      ],
      explanation:
        "Eine Umschulung befähigt Beschäftigte planmäßig für ein neues Berufsbild, wenn das bisherige Tätigkeitsfeld wegbricht.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jedes Lernziel der passenden Kompetenzart der Personalentwicklung zu.",
      categories: ["Fachkompetenz", "Methodenkompetenz", "Sozialkompetenz"],
      entries: [
        {
          text: "Sicherer Umgang mit den neuen HGB-Bewertungsvorschriften im Rechnungswesen.",
          target: 0,
          feedback: "Berufsspezifisches Fachwissen zählt zur Fachkompetenz.",
        },
        {
          text: "Strukturierte Durchführung einer Nutzwertanalyse und souveränes Zeitmanagement im Projekt.",
          target: 1,
          feedback: "Arbeitstechniken und Problemlöseverfahren gehören zur Methodenkompetenz.",
        },
        {
          text: "Wertschätzendes Feedback geben und Konflikte in heterogenen Teams konstruktiv lösen.",
          target: 2,
          feedback: "Kommunikation, Empathie und Zusammenarbeit bilden die Sozialkompetenz.",
        },
        {
          text: "Programmierung einer neuen CNC-Fräsmaschine nach technischer Zeichnung.",
          target: 0,
          feedback: "Spezifische technische Bedienkenntnisse sind Teil der Fachkompetenz.",
        },
      ],
      conclusion:
        "Gute Personalentwicklung fördert alle drei Kompetenzfelder im Gleichgewicht statt nur isoliertes Fachwissen.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG führt eine neue digitale Fertigungssteuerung ein; zwölf erfahrene Fachkräfte haben bislang kaum Erfahrung mit der Software. Skizziere ein kurzes PE-Konzept mit Kompetenzzielen, Maßnahme und Erfolgskontrolle.",
        hints: [
          "Benenne Fach- und Methodenkompetenz sowie die passende Maßnahmenart (Fort-/Weiterbildung)",
          "Beschreibe, wie der Transfer in den Arbeitsalltag überprüft wird",
        ],
        model:
          "Ziel des Konzepts ist der Aufbau von Fachkompetenz (Bedienung der Fertigungssteuerung) und Methodenkompetenz (eigenständige Fehleranalyse). Als Maßnahme der beruflichen Weiterbildung eignet sich eine Kombination aus zweitägigem Praxistraining an Testdaten, begleitet durch erfahrene interne Multiplikatoren direkt am Arbeitsplatz (Training on the Job). Der Erfolg wird nach vier Wochen anhand sinkender Eingabefehler und eines Feedbackgesprächs mit den zwölf Fachkräften überprüft.",
        criteria: [
          "Konkrete Kompetenzziele (Fach-/Methodenkompetenz) benennen",
          "Passende Weiterbildungsmaßnahme begründet auswählen",
          "Überprüfbare Erfolgskontrolle im Arbeitsalltag ergänzen",
        ],
      },
      2: {
        prompt:
          "Ein Abteilungsleiter lehnt Weiterbildungsbudgets ab mit der Begründung: ‚Wenn wir unsere Leute ausbilden, wechseln sie danach nur zur Konkurrenz.‘ Entwickle eine überzeugende Gegenargumentation für deine Präsentation vor der Geschäftsleitung.",
        hints: [
          "Stelle das Risiko der Abwanderung dem Risiko unqualifizierter Beschäftigter gegenüber",
          "Nenne Bindungswirkung, Produktivität und Arbeitgeberattraktivität",
        ],
        model:
          "Ohne Weiterbildung droht ein weit größeres Risiko: veraltete Prozesse, Qualitätsmängel, sinkende Wettbewerbsfähigkeit und hohe Kosten für externe Neubesetzungen am engen Fachkräftemarkt. Studien und Betriebserfahrung zeigen zudem, dass Perspektiven und Lernmöglichkeiten die Mitarbeiterbindung sogar stärken statt schwächen. Wer Personalentwicklung mit interessanten Aufgaben, fairen Bedingungen und ggf. vertraglichen Rückzahlungsklauseln bei sehr teuren Abschlüssen verbindet, sichert Produktivität und Fachkräfte langfristig.",
        criteria: [
          "Kosten fehlender Qualifizierung klar gegen Abwanderungsrisiko abwägen",
          "Bindungseffekt und Arbeitgeberattraktivität als Vorteil herausarbeiten",
          "Konkreten Vorschlag zur Risikobegrenzung nennen",
        ],
      },
    },
  },
  {
    id: "bw7-personaleinsatz",
    subject: "bwl",
    lb: 7,
    title: "Personaleinsatz und flexible Arbeitsmodelle",
    intro: "Wann, wo und wie gearbeitet wird, entscheidet über Produktivität, Gesundheit und Arbeitgeberattraktivität.",
    paragraphs: [
      "Eine zeitgemäße Personaleinsatzplanung verbindet betriebliche Anforderungen mit den Lebensrealitäten der Beschäftigten. Hinsichtlich der Arbeitszeit stehen Modelle wie Gleitzeit (flexible Lage innerhalb von Rahmen- und Kernzeiten), Teilzeit (reduzierte Wochenstunden) und Schichtarbeit (zeitlich versetzte Teams zur hohen Anlagenauslastung) zur Wahl. Hinsichtlich des Arbeitsorts gewinnt Homeoffice bzw. mobiles Arbeiten stark an Bedeutung – es spart Pendelzeit und Bürofläche, stellt aber neue Anforderungen an Datenschutz, Arbeitsschutz, Teamkommunikation und Abgrenzung von Freizeit.",
      "Zusätzlich beeinflussen arbeitsorganisatorische Gestaltungsformen die Motivation und Einsetzbarkeit im Alltag: Job-Rotation bedeutet planmäßigen Arbeitsplatzwechsel gegen Monotonie; Job-Enlargement erweitert das Aufgabenspektrum horizontal um gleichwertige Tätigkeiten; Job-Enrichment reichert die Stelle vertikal um anspruchsvollere Planungs- und Kontrollaufgaben an; teilautonome Arbeitsgruppen organisieren Aufgabenverteilung, Urlaubsvertretung und Qualitätsprüfung weitgehend selbstständig im Team.",
    ],
    takeaway:
      "Flexible Zeit- und Ortsmodelle sowie Job-Rotation, Job-Enlargement, Job-Enrichment und teilautonome Arbeitsgruppen müssen stets aus Unternehmer- und Arbeitnehmerperspektive abgewogen werden.",
    sourceIds: ["lp-bwl", "isb"],
    quiz: {
      question: "Worin besteht der Unterschied zwischen Job-Enlargement und Job-Enrichment?",
      answer: "Job-Enlargement ergänzt gleichwertige Aufgaben (horizontal), Job-Enrichment überträgt höherwertige Verantwortung (vertikal).",
      wrong: [
        "Job-Enlargement findet im Homeoffice statt, Job-Enrichment nur in Schichtarbeit.",
        "Job-Enlargement verkürzt die Arbeitszeit, Job-Enrichment verlängert sie.",
      ],
      explanation:
        "Enlargement verbreitert das Tätigkeitsspektrum auf demselben Anforderungsniveau; Enrichment steigert Entscheidungs- und Kontrollkompetenz.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jedes Beispiel der passenden Gestaltungsform des flexiblen Personaleinsatzes zu.",
      categories: ["Job-Rotation", "Job-Enlargement", "Job-Enrichment", "Teilautonome Arbeitsgruppe"],
      entries: [
        {
          text: "Montagekräfte wechseln alle zwei Wochen planmäßig zwischen Rahmenbau, Elektrik und Endmontage.",
          target: 0,
          feedback: "Systematischer Wechsel zwischen bestehenden Arbeitsplätzen ist Job-Rotation.",
        },
        {
          text: "Eine Sachbearbeiterin bearbeitet künftig nicht nur Eingangsrechnungen, sondern auch Lieferscheine und Mahnungen auf gleichem Niveau.",
          target: 1,
          feedback: "Horizontale Ausweitung um gleichwertige Tätigkeiten heißt Job-Enlargement.",
        },
        {
          text: "Ein Facharbeiter übernimmt zusätzlich die eigenverantwortliche Qualitätsfreigabe und Wartungsplanung seiner Anlage.",
          target: 2,
          feedback: "Vertikale Übertragung von Planungs- und Kontrollaufgaben ist Job-Enrichment.",
        },
        {
          text: "Ein sechsköpfiges Montageteam teilt seine Schichtpläne, Pausen und Werkzeugbestellungen eigenständig ein.",
          target: 3,
          feedback: "Gemeinsame Selbstorganisation einer Gruppe kennzeichnet teilautonome Arbeitsgruppen.",
        },
      ],
      conclusion:
        "Durchdachte Arbeitsgestaltung senkt einseitige Belastung, verbessert Vertretbarkeit und stärkt Eigenverantwortung.",
    },
    tasks: {
      1: {
        prompt:
          "Die Isarwerk AG erwägt für ihre kaufmännische Verwaltung ein hybrides Modell (zwei Tage Homeoffice pro Woche, Gleitzeit). Diskutiere je zwei Vorteile und Nachteile aus Unternehmens- und Beschäftigtensicht.",
        hints: [
          "Denke an Pendelzeit, Konzentration, Teamzusammenhalt und Datenschutz",
          "Trenne Unternehmer- und Arbeitnehmerperspektive sauber",
        ],
        model:
          "Aus Beschäftigtensicht sparen Homeoffice und Gleitzeit Pendelzeit und erleichtern die Vereinbarkeit von Beruf und Familie; Nachteile können soziale Isolation und ein Verschwimmen der Grenze zwischen Arbeit und Freizeit sein. Aus Unternehmenssicht steigen Arbeitgeberattraktivität, Zufriedenheit und teils die Produktivität bei konzentrierter Arbeit, und Bürofläche lässt sich sparen; dagegen wachsen der Aufwand für IT-Sicherheit, Datenschutz, digitale Führung und den Erhalt einer gemeinsamen Teamkultur.",
        criteria: [
          "Vor- und Nachteile aus Arbeitnehmerperspektive klar herausarbeiten",
          "Vor- und Nachteile aus Unternehmerperspektive gegenüberstellen",
          "Hybride Regelung als abgewogene Lösung einordnen",
        ],
      },
      2: {
        prompt:
          "In der Produktion der Isarwerk AG ist Homeoffice nicht möglich, während die Verwaltung mobil arbeitet. Entwirf ein faires Einsatzkonzept für die Fertigung (Zeitmodelle und Arbeitsgestaltung), damit kein ‚Zweiklassenbetrieb‘ entsteht.",
        hints: [
          "Nutze Zeitflexibilität (z. B. Arbeitszeitkonten, planbare Schichtwahl) und Gestaltungsformen (Rotation, teilautonome Gruppen)",
          "Begründe die Wirkung auf Motivation und Betriebsfrieden",
        ],
        model:
          "Da Fertigungsarbeit ortsgebunden ist, sollte die Isarwerk AG dort gezielt zeitliche und inhaltliche Spielräume schaffen: Teilautonome Arbeitsgruppen können Schicht- und Urlaubspläne im Rahmen der Produktionsziele selbst abstimmen, unterstützt durch Arbeitszeitkonten und verlässliche Früh-/Spätschicht-Wahlmöglichkeiten. Job-Rotation und Job-Enrichment (z. B. eigene Qualitätsprüfung) erhöhen Abwechslung und Anerkennung. So erfahren Produktionskräfte gleichwertige Wertschätzung wie Verwaltungsbeschäftigte im Homeoffice, was Motivation und Zusammenhalt stärkt.",
        criteria: [
          "Konkrete Zeit- und Gestaltungsmodelle für die Fertigung vorschlagen",
          "Gerechtigkeitsproblem gegenüber der Verwaltung ausdrücklich adressieren",
          "Wirkung auf Betriebsfrieden, Motivation und Produktivität begründen",
        ],
      },
    },
  },
  {
    id: "bw7-motivation",
    subject: "bwl",
    lb: 7,
    title: "Mitarbeitermotivation nach Locke und Latham",
    intro: "Warum ‚Gib einfach dein Bestes!‘ fast nie wirkt – und konkrete SMART-Ziele echte Energie freisetzen.",
    paragraphs: [
      "Die Zielsetzungstheorie von Edwin Locke und Gary Latham zeigt empirisch: Klare, anspruchsvolle Ziele führen zu deutlich höherer Leistung und Motivation als vage Aufforderungen wie ‚Streng dich an‘. Ziele steuern die Aufmerksamkeit auf das Wesentliche, mobilisieren Anstrengung, fördern Ausdauer und regen zur Suche nach besseren Strategien an. Damit diese Wirkung tatsächlich eintritt, müssen vier Voraussetzungen erfüllt sein: Zielakzeptanz (die Person trägt das Ziel mit), Selbstwirksamkeit bzw. passende Fähigkeiten, angemessene Aufgabenkomplexität und regelmäßige Rückmeldung (Feedback) über den Fortschritt.",
      "Für die betriebliche Praxis übersetzt die SMART-Formel diese Theorie in überprüfbare Zielvereinbarungen: Ein Ziel muss Spezifisch (eindeutig formuliert), Messbar (mit klarer Kennzahl), Attraktiv bzw. Akzeptiert (sinnvoll und mitgetragen), Realistisch (anspruchsvoll, aber erreichbar) und Terminiert (mit festem Enddatum) sein. Beispiel der Isarwerk AG: Statt ‚Weniger Ausschuss‘ lautet ein SMART-Ziel: ‚Die Ausschussquote in der Rahmenlackierung sinkt bis zum 30. September durch tägliche Sichtprüfung von 4 Prozent auf höchstens 2 Prozent.‘",
    ],
    takeaway:
      "Nach Locke und Latham motivieren spezifische, anspruchsvolle und akzeptierte Ziele in Verbindung mit regelmäßigem Feedback; die SMART-Kriterien machen Ziele klar und überprüfbar.",
    sourceIds: ["lp-bwl", "isb"],
    quiz: {
      question: "Welche Kombination steigert laut der Zielsetzungstheorie von Locke und Latham die Leistung am stärksten?",
      answer: "Spezifische, anspruchsvolle und akzeptierte Ziele mit zeitnahem Feedback",
      wrong: [
        "Möglichst vage, leicht erreichbare Ziele ohne jede Rückmeldung",
        "Unerreichbar hohe Ziele, die ohne Absprache vorgegeben werden",
      ],
      explanation:
        "Unklare oder zu leichte Ziele mobilisieren wenig Anstrengung; unerreichbare Ziele erzeugen Frustration statt Motivation.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Prüfe, welches SMART-Kriterium in der jeweiligen mangelhaften Zielformulierung vor allem fehlt.",
      categories: ["Spezifisch / Messbar fehlt", "Realistisch / Akzeptiert fehlt", "Terminiert fehlt"],
      entries: [
        {
          text: "‚Wir wollen im Kundenservice künftig einfach viel freundlicher und schneller werden.‘",
          target: 0,
          feedback: "Es fehlen konkrete Handlungen und eine messbare Kennzahl (z. B. Antwortzeit in Stunden).",
        },
        {
          text: "‚Die Reklamationsquote sinkt von 5 Prozent auf 2 Prozent durch eine neue Endkontrolle.‘",
          target: 2,
          feedback: "Inhalt und Kennzahl sind klar, aber es fehlt ein verbindlicher Zieltermin.",
        },
        {
          text: "‚Ohne zusätzliches Personal muss das Team bis Freitag den Jahresumsatz verdreifachen.‘",
          target: 1,
          feedback: "Das Ziel ist völlig unrealistisch und wird nicht akzeptiert – es demotiviert.",
        },
        {
          text: "‚Der Energieverbrauch in Halle 2 soll bald deutlich niedriger sein.‘",
          target: 0,
          feedback: "‚Deutlich niedriger‘ ist nicht messbar (und ‚bald‘ zudem nicht terminiert).",
        },
      ],
      conclusion:
        "Erst wenn alle fünf SMART-Kriterien erfüllt sind, können Mitarbeitende und Führungskräfte Fortschritte fair bewerten.",
    },
    tasks: {
      1: {
        prompt:
          "Die Teamleitung der Isarwerk AG sagt im Wochenmeeting: ‚Unser Versand muss endlich besser laufen!‘ Formuliere daraus ein vollständiges SMART-Ziel und prüfe jedes der fünf Kriterien kurz.",
        hints: [
          "Wähle eine konkrete Versandkennzahl (z. B. pünktliche Lieferungen in Prozent) und ein Datum",
          "Weise S, M, A, R und T ausdrücklich nach",
        ],
        model:
          "SMART-Ziel: ‚Bis zum 31. Oktober steigt der Anteil pünktlich innerhalb von 24 Stunden versandter Bestellungen im Team Versand von 88 Prozent auf mindestens 95 Prozent, unterstützt durch eine gemeinsam abgestimmte Pack-Checkliste.‘ Spezifisch: Versandpünktlichkeit mittels Checkliste; Messbar: 95 Prozent innerhalb von 24 Stunden; Attraktiv/Akzeptiert: gemeinsam erarbeitet und entlastet von Rückfragen; Realistisch: 7 Prozentpunkte Verbesserung sind anspruchsvoll, aber machbar; Terminiert: 31. Oktober.",
        criteria: [
          "Vollständiges, präzises Ziel aus dem vagen Satz formulieren",
          "Alle fünf SMART-Kriterien sauber am Beispiel belegen",
          "Realistische, motivierende Einbindung des Teams berücksichtigen",
        ],
      },
      2: {
        prompt:
          "Beurteile kritisch, welche Gefahren entstehen, wenn ein Unternehmen ausschließlich auf enge quantitative Zielvorgaben (z. B. Stückzahl pro Stunde) setzt, ohne auf Zusammenarbeit und Qualität zu achten.",
        hints: [
          "Denke an Scheuklappeneffekte (Tunnelblick), Qualitätsverlust und Stress",
          "Verbinde deine Kritik mit den Voraussetzungen von Locke und Latham",
        ],
        model:
          "Zu einseitige quantitative Ziele erzeugen einen Tunnelblick: Beschäftigte optimieren nur die gemessene Stückzahl, vernachlässigen aber Qualität, Arbeitssicherheit, Maschinenpflege und kollegiale Hilfe. Zudem steigt bei permanentem Leistungsdruck das Stress- und Burnout-Risiko, während intrinsische Motivation schwindet. Nach Locke und Latham wirken Ziele nur nachhaltig, wenn sie ausgewogen (Menge und Qualität), realistisch, gemeinsam vereinbart und von konstruktivem Feedback begleitet sind.",
        criteria: [
          "Fehlanreize wie Qualitätsverlust oder mangelnde Kollegialität benennen",
          "Belastung aus Arbeitnehmerperspektive kritisch reflektieren",
          "Lösung über ausgewogene Ziele und Feedback ableiten",
        ],
      },
    },
  },
  {
    id: "bw7-fuehrungsstile",
    subject: "bwl",
    lb: 7,
    title: "Führungsstile und Verhaltensgitter",
    intro: "Zwischen klaren Ansagen und echter Teamarbeit: Welches Führungsverhalten passt zu Situation und Unternehmenskultur?",
    paragraphs: [
      "Eindimensionale Führungsmodelle ordnen Führung nach dem Grad der Beteiligung der Beschäftigten ein: Beim autoritären Führungsstil entscheidet die Führungskraft allein und ordnet an; das ermöglicht schnelle Entscheidungen in Krisen, hemmt aber Eigeninitiative und Kreativität. Beim kooperativen Führungsstil werden Mitarbeitende in Planung und Entscheidung einbezogen; das stärkt Motivation, Verantwortungsbewusstsein und Entscheidungsqualität, erfordert aber mehr Abstimmungszeit und gegenseitiges Vertrauen.",
      "Das zweidimensionale Verhaltensgitter (Managerial Grid) nach Robert R. Blake und Jane Mouton bewertet Führungsverhalten gleichzeitig auf zwei Achsen von 1 bis 9: Sach- bzw. Leistungsorientierung (waagerecht) und Mitarbeiterorientierung (senkrecht). Fünf markante Stile stehen im Mittelpunkt: 1/1 Überlebensmanagement (kaum Führung), 9/1 Befehl-Gehorsam-Management (streng sachorientiert/autoritär), 1/9 Glacéhandschuh-Management (Harmonie ohne Zielkonsequenz), 5/5 Organisationsmanagement (vorsichtiger Kompromiss) und 9/9 Teammanagement (hohe Leistungsorientierung vereint mit hoher Wertschätzung). Welcher Stil dauerhaft gelingt, hängt entscheidend von der gelebten Unternehmenskultur ab.",
    ],
    takeaway:
      "Eindimensionale Stile (autoritär vs. kooperativ) und das zweidimensionale Verhaltensgitter nach Blake und Mouton (1/1 bis 9/9) zeigen, wie Sach- und Mitarbeiterorientierung im Einklang mit der Unternehmenskultur gestaltet werden.",
    sourceIds: ["lp-bwl", "isb"],
    lab: "verhaltensgitter",
    quiz: {
      question: "Welcher Stil im Verhaltensgitter nach Blake und Mouton verbindet höchste Sachorientierung mit höchster Mitarbeiterorientierung?",
      answer: "9/9 Teammanagement",
      wrong: [
        "9/1 Befehl-Gehorsam-Management",
        "1/9 Glacéhandschuh-Management",
      ],
      explanation:
        "Im Verhaltensgitter steht die erste Ziffer für Sachorientierung (9) und die zweite für Mitarbeiterorientierung (9) – zusammen das Teammanagement.",
    },
    workshop: {
      kind: "classify",
      title: "Fälle untersuchen",
      instruction: "Ordne jedes Führungsverhalten dem passenden Stil im Verhaltensgitter nach Blake und Mouton zu.",
      categories: ["1/1 Überleben", "9/1 Befehl-Gehorsam", "1/9 Glacéhandschuh", "9/9 Teammanagement"],
      entries: [
        {
          text: "Die Abteilungsleiterin setzt strenge Tagesquoten durch und lehnt Rückfragen des Teams als Zeitverschwendung ab.",
          target: 1,
          feedback: "Maximale Sachorientierung ohne Rücksicht auf die Menschen entspricht 9/1.",
        },
        {
          text: "Ein Vorgesetzter vermeidet jede Kritik an verpassten Terminen, weil er vor allem beliebt sein möchte.",
          target: 2,
          feedback: "Einseitige Harmonie auf Kosten der Sachziele ist 1/9 Glacéhandschuh-Management.",
        },
        {
          text: "Die Führungskraft erarbeitet ambitionierte Projektziele gemeinsam mit dem Team, klärt Hindernisse offen und feiert Erfolge zusammen.",
          target: 3,
          feedback: "Hohe Leistungsorientierung und hohe Mitarbeiterorientierung bilden 9/9 Teammanagement.",
        },
        {
          text: "Der Bereichsleiter verteilt kaum Aufgaben, gibt kein Feedback und überlässt Konflikte sich selbst.",
          target: 0,
          feedback: "Weder Sach- noch Mitarbeiterorientierung: 1/1 Überlebensmanagement.",
        },
      ],
      conclusion:
        "Das Verhaltensgitter macht sichtbar, dass Leistungsorientierung und Wertschätzung keine Gegensätze sein müssen.",
    },
    tasks: {
      1: {
        prompt:
          "Im Entwicklungsteam der Isarwerk AG herrscht eine offene, innovative Unternehmenskultur; dennoch führt ein neu eingestellter Projektleiter streng nach 9/1 (autoritär). Analysiere die absehbaren Folgen und empfiehl ein passendes Führungsverhalten.",
        hints: [
          "Prüfe den Konflikt zwischen 9/1-Stil und offener Unternehmenskultur",
          "Begründe die Vorteile von 9/9 Teammanagement für komplexe Entwicklungsaufgaben",
        ],
        model:
          "Ein strenger 9/1-Stil prallt massiv mit einer offenen Unternehmenskultur zusammen: Erfahrene Entwicklerinnen und Entwickler verlieren Motivation, halten eigene Verbesserungsideen zurück (Dienst nach Vorschrift), und die Fluktuation droht zu steigen. Für komplexe Innovationsarbeit ist Teammanagement (9/9) deutlich überlegen: Klare technische Ziele bleiben verbindlich, aber Lösungswege werden kooperativ erarbeitet, Feedback fließt beidseitig und Eigenverantwortung wird gestärkt.",
        criteria: [
          "Widerspruch zwischen 9/1-Führung und Unternehmenskultur aufzeigen",
          "Konkrete Folgen für Motivation, Kreativität und Zusammenarbeit benennen",
          "Empfehlung für 9/9 Teammanagement fachlich begründen",
        ],
      },
      2: {
        prompt:
          "Diskutiere die These: ‚Der kooperative 9/9-Führungsstil ist in absolut jeder betrieblichen Situation der einzig richtige.‘",
        hints: [
          "Bestätige die langfristige Überlegenheit von 9/9 im Normalbetrieb",
          "Nenne konkrete Ausnahmesituationen (z. B. akute Sicherheitskrise, sehr unerfahrene Neueinsteiger)",
        ],
        model:
          "Langfristig ist das Teammanagement (9/9) das stärkste Leitbild, weil es Leistung, Zufriedenheit und Eigenverantwortung verbindet. Dennoch greift die These zu absolut: In akuten Not- oder Gefahrensituationen (z. B. Maschinenbrand, drohender Datenverlust) bleibt keine Zeit für lange Gruppenabstimmungen – hier braucht es kurzfristig klare, eindeutige Anweisungen (autoritäre Elemente). Ebenso benötigen sehr unerfahrene Neueinsteiger anfangs engere Anleitung, bevor sie schrittweise in selbstständige 9/9-Teamarbeit hineinwachsen.",
        criteria: [
          "Langfristige Stärke von 9/9 Teammanagement anerkennen",
          "Begründete Ausnahmen (Krise, Einarbeitung) mit Beispiel darlegen",
          "Differenziertes Gesamturteil zur Situationsangemessenheit ziehen",
        ],
      },
    },
  },
];
