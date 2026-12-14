import type { LessonDiagram } from "./diagrams";

export const DIAGRAMS_BASE: Record<string, LessonDiagram> = {
  /* ---------------------------------------------------------------- BWL 1 */
  "bw1-funktionsbereiche": {
    title: "Funktionaler Aufbau eines Industriebetriebs (Beispiel: Isarwerk AG)",
    layout: "flow",
    parts: [
      {
        label: "Grundfunktionen",
        short: "Material · Produktion · Absatz",
        metric: "Wertschöpfungskette der Leistung",
        detail:
          "Materialwirtschaft beschafft Werkstoffe, die Produktion fertigt daraus Erzeugnisse, und der Absatz verkauft sie an Kunden. Diese drei Grundfunktionen tragen den unmittelbaren Leistungsprozess.",
      },
      {
        label: "Querschnittsfunktionen",
        short: "Finanzen · ReWe · Personal · Führung",
        metric: "Steuerung über alle Bereiche",
        detail:
          "Finanzwirtschaft, Rechnungswesen, Controlling, Personalwirtschaft und Unternehmensführung unterstützen, koordinieren und überwachen sämtliche Grundfunktionen.",
      },
      {
        label: "Organigramm & Struktur",
        short: "Aufgaben & Weisungswege",
        metric: "Leitungsebenen sichtbar machen",
        detail:
          "Das Organigramm zeigt Stellen, Abteilungen und Über-/Unterordnungen auf einen Blick. So klären Beschäftigte und Führungskräfte Zuständigkeiten ohne Reibungsverluste.",
      },
    ],
  },
  "bw1-produktionsfaktoren": {
    title: "Kombination betrieblicher Produktionsfaktoren zur Leistungserstellung",
    layout: "flow",
    parts: [
      {
        label: "Elementarfaktoren",
        short: "Arbeit · Betriebsmittel · Werkstoffe",
        metric: "RHB, Fremdbauteile, Maschinen",
        detail:
          "Ausführende Arbeit, Betriebsmittel (Maschinen, Gebäude) und Werkstoffe (Roh-, Hilfs-, Betriebsstoffe und Fremdbauteile) bilden die sachlichen und menschlichen Bausteine jeder Fertigung.",
      },
      {
        label: "Dispositiver Faktor",
        short: "Planen · Organisieren · Kontrollieren",
        metric: "Unternehmensführung steuert",
        detail:
          "Die Geschäftsleitung kombiniert die Elementarfaktoren planvoll über Materialwirtschaft, Produktion und Absatz hinweg, damit aus knappen Ressourcen marktfähige Produkte entstehen.",
      },
      {
        label: "Betriebliche Leistung",
        short: "Absatzfähige Erzeugnisse",
        metric: "Ergebnis des Zusammenwirkens",
        detail:
          "Erst wenn alle Funktionsbereiche sauber ineinandergreifen, entstehen Güter in der geforderten Qualität, Menge und Termintreue.",
      },
    ],
  },
  "bw1-ziele": {
    title: "Unternehmensziele, SMART-Kriterien und Nachhaltigkeitsbericht (ESRS)",
    layout: "matrix",
    xAxis: "Zieldimension",
    yAxis: "Messbarkeit & Berichtspflicht",
    parts: [
      {
        label: "Ökonomische Ziele",
        short: "Gewinn, Rentabilität, Marktanteil",
        metric: "Monetär & nicht monetär (SMART)",
        detail:
          "Ökonomische Ziele sichern den Bestand des Unternehmens: monetär (z. B. Gewinn, Umsatz, Liquidität) und nicht monetär (z. B. Qualität, Marktanteil, Kundenzufriedenheit), klar nach SMART formuliert.",
      },
      {
        label: "Ökologische & soziale Ziele",
        short: "CO₂ senken · gute Arbeitsbedingungen",
        metric: "ESG: Environmental, Social, Governance",
        detail:
          "Ökologische Ziele betreffen Energie, Emissionen und Ressourcen; soziale Ziele betreffen Arbeitssicherheit, Weiterbildung und faire Bezahlung.",
      },
      {
        label: "ESRS & doppelte Wesentlichkeit",
        short: "Wirkung nach außen & Risiko nach innen",
        metric: "CSRD-Nachhaltigkeitsbericht",
        detail:
          "Die ESRS verpflichten große Unternehmen zur doppelten Wesentlichkeitsanalyse: Berichtet wird sowohl über Auswirkungen des Betriebs auf Mensch und Umwelt als auch über finanzielle Nachhaltigkeitsrisiken.",
      },
    ],
  },
  "bw1-zielkonflikte": {
    title: "Zielbeziehungen: Harmonie, Konflikt und Indifferenz",
    layout: "matrix",
    xAxis: "Wirkung auf Ziel B",
    yAxis: "Entscheidungsbedarf",
    parts: [
      {
        label: "Zielharmonie",
        short: "Beide Ziele steigen gemeinsam",
        metric: "Gleichgerichtete Wirkung (+ / +)",
        detail:
          "Senkt eine energieeffiziente Maschine sowohl den Stromverbrauch als auch die Herstellkosten, fördern sich ökologisches und ökonomisches Ziel gegenseitig.",
      },
      {
        label: "Zielkonflikt",
        short: "Mehr von A mindert B",
        metric: "Abwägung & Priorität nötig (+ / −)",
        detail:
          "Steigern höhere Sicherheitsstandards kurzfristig die Kosten und drücken den Gewinn, muss die Unternehmensführung Kriterien offenlegen und eine begründete Priorität setzen.",
      },
      {
        label: "Zielindifferenz",
        short: "Keine gegenseitige Wirkung",
        metric: "Unabhängige Ziele (+ / 0)",
        detail:
          "Beeinflusst die Umsetzung eines Ziels (z. B. einheitliche Briefköpfe) ein anderes Ziel (z. B. Ausschussquote in der Montage) nicht, liegen neutrale Ziele vor.",
      },
    ],
  },

  /* ---------------------------------------------------------------- BWL 2 */
  "bw2-abc": {
    title: "ABC-Analyse nach Wertanteil und passendes Bereitstellungsprinzip",
    layout: "bars",
    weights: [70, 25, 5],
    parts: [
      {
        label: "A-Güter (hoher Wertanteil)",
        short: "70 % Wert",
        metric: "Eher fertigungssynchron (Just-in-Time)",
        detail:
          "Wenige teure Werkstoffe binden den Großteil des Kapitals. Eine fertigungssynchrone Beschaffung (Just-in-Time) spart Lagerkosten, erfordert aber hohe Lieferzuverlässigkeit.",
      },
      {
        label: "B-Güter (mittlerer Wertanteil)",
        short: "25 % Wert",
        metric: "Einzelfallprüfung (Mischform)",
        detail:
          "Bei B-Gütern wägt die Materialwirtschaft zwischen gebundenem Kapital und Lieferrisiko ab und kombiniert gezielte Bestellpunktverfahren mit Rahmenverträgen.",
      },
      {
        label: "C-Güter (geringer Wertanteil)",
        short: "5 % Wert",
        metric: "Vorratsbeschaffung sinnvoll",
        detail:
          "Kleinteile wie Schrauben oder Etiketten kosten wenig Kapitalbindung, verursachen aber bei Einzelbestellung hohen Aufwand. Vorratsbeschaffung sichert die Versorgung günstig ab.",
      },
    ],
  },
  "bw2-bezugskalkulation": {
    title: "Einfache Bezugskalkulation bis zum Einstandspreis (Beispiel: 10.000 €)",
    layout: "bars",
    weights: [90, 88, 90],
    parts: [
      {
        label: "Listeneinkaufspreis − 10 % Rabatt",
        short: "9.000,00 €",
        metric: "Zieleinkaufspreis",
        detail:
          "Der Liefererrabatt (z. B. Mengen- oder Treuerabatt) kürzt den Listenpreis sofort. Ergebnis ist der Zieleinkaufspreis als Rechnungspreis bei Zahlung innerhalb des Zahlungsziels.",
      },
      {
        label: "Zieleinkaufspreis − 2 % Skonto",
        short: "8.820,00 €",
        metric: "Bareinkaufspreis",
        detail:
          "Bei fristgerechter schneller Zahlung zieht das Unternehmen den Liefererskonto vom Zieleinkaufspreis ab und erhält den Bareinkaufspreis.",
      },
      {
        label: "Bareinkaufspreis + 200 € Bezug",
        short: "9.020,00 €",
        metric: "Einstandspreis",
        detail:
          "Fracht, Rollgeld und Transportversicherung gehören zu den Bezugskosten. Erst der Einstandspreis macht Angebote verschiedener Lieferanten vergleichbar.",
      },
    ],
  },
  "bw2-bestellmenge": {
    title: "Optimale Bestellmenge: Bestellkosten vs. Lagerhaltungskosten",
    layout: "chart",
    chartShape: "andler",
    xAxis: "Bestellmenge (Stück)",
    yAxis: "Kosten (€/Jahr)",
    parts: [
      {
        label: "Bestellkosten (sinkend)",
        short: "(Jahresbedarf / Menge) · Bestellkosten",
        metric: "Weniger Bestellungen → geringere Kosten",
        detail:
          "Je größer jede einzelne Bestellung ausfällt, desto seltener muss im Jahr bestellt werden. Die fixen Bestellkosten pro Jahr sinken hyperbolisch.",
      },
      {
        label: "Andler-Optimum (Minimum)",
        short: "Bestellkosten = Lagerkosten",
        metric: "√(200 · M · B / (p · l))",
        detail:
          "Im Schnittpunkt von Bestell- und Lagerhaltungskosten erreicht die Gesamtkostenkurve ihr Minimum. Hier kauft der Betrieb am wirtschaftlichsten auf Vorrat.",
      },
      {
        label: "Lagerhaltungskosten (steigend)",
        short: "(Menge / 2) · Einstand · Lagersatz",
        metric: "Höherer Bestand → mehr Kapitalbindung",
        detail:
          "Größere Bestellmengen erhöhen den durchschnittlichen Lagerbestand. Zinsen, Lagerraum, Versicherung und Schwund steigen proportional zur Bestellmenge.",
      },
    ],
  },
  "bw2-nutzwertanalyse": {
    title: "Lieferanten-Scoring mit Preis, Qualität und ESG-Kriterien (Gewichte)",
    layout: "bars",
    weights: [40, 35, 25],
    parts: [
      {
        label: "Preis (Gewichtung 40 %)",
        short: "40 %",
        metric: "Punkte · Gewicht / 100",
        detail:
          "Die Materialwirtschaft legt messbare Kriterien fest – einschließlich ESG-Anforderungen wie Umweltstandards und Arbeitsbedingungen – und verteilt genau 100 Prozent Gewicht.",
      },
      {
        label: "Qualität (Gewichtung 35 %)",
        short: "35 %",
        metric: "Teilnutzen je Lieferant (0–10 Pkt.)",
        detail:
          "Jeder Lieferant erhält je Kriterium Punkte auf einer einheitlichen Skala. Durch Multiplikation mit dem Gewicht entsteht der jeweilige Teilnutzen.",
      },
      {
        label: "Lieferzeit & ESG (Gewichtung 25 %)",
        short: "25 %",
        metric: "Gesamtnutzwert bestimmt Rangfolge",
        detail:
          "Die Summe der Teilnutzen liefert eine begründete Rangfolge. So kann ein etwas teurerer, aber zuverlässiger und nachhaltiger Lieferant nachvollziehbar den Zuschlag erhalten.",
      },
    ],
  },
  "bw2-lagerkennzahlen": {
    title: "Lagerkennzahlen: Bestand, Umschlag und Lagerdauer",
    layout: "flow",
    parts: [
      {
        label: "Ø Lagerbestand",
        short: "(Anfangs- + Endbestand) / 2",
        metric: "Kapitalbindung sichtbar machen",
        detail:
          "Der durchschnittliche Lagerbestand misst, wie viel Material im Jahresmittel im Lager liegt und damit Kapital sowie Lagerfläche bindet.",
      },
      {
        label: "Lagerumschlagshäufigkeit",
        short: "Jahresverbrauch / Ø Bestand",
        metric: "Wie oft wird das Lager geleert?",
        detail:
          "Ein höherer Lagerumschlag zeigt, dass Werkstoffe schneller verbraucht und weniger lange gebunden werden; das verbessert die Liquidität.",
      },
      {
        label: "Ø Lagerdauer",
        short: "(Ø Bestand · 360) / Verbrauch",
        metric: "Liegezeit je Werkstoff (= 360 / ungerundeter Umschlag)",
        detail:
          "Die durchschnittliche Lagerdauer nennt die Liegezeit in Tagen. Durch kürzere Bestellintervalle, Sicherheitsbestandsprüfung oder Just-in-Time lässt sie sich gezielt senken.",
      },
    ],
  },

  /* ---------------------------------------------------------------- BWL 3a */
  "bw3-bilanz": {
    title: "Bilanz einer Aktiengesellschaft nach § 266 HGB (Beispiel: 500.000 €)",
    layout: "bars",
    weights: [100, 40, 60],
    parts: [
      {
        label: "Aktiva · Mittelverwendung",
        short: "500.000 €",
        metric: "AV 300.000 € + UV 200.000 €",
        detail:
          "Die Aktivseite zeigt, worin das Kapital steckt: Anlagevermögen dient dauerhaft (Maschinen, Gebäude), Umlaufvermögen schlägt sich kurzfristig um (Vorräte, Forderungen, Bank).",
      },
      {
        label: "Passiva · Eigenkapital",
        short: "200.000 € (40 %)",
        metric: "Gez. Kapital, Rücklagen, JÜ",
        detail:
          "Das Eigenkapital stammt von den Aktionären oder aus einbehaltenen Gewinnen. Es haftet gegenüber Gläubigern und steht dem Unternehmen unbefristet zur Verfügung.",
      },
      {
        label: "Passiva · Rückst. & Verbindl.",
        short: "300.000 € (60 %)",
        metric: "Rückst. 50.000 € + Verbindl. 250.000 €",
        detail:
          "Die Passivseite ist nach zunehmender Fristigkeit gegliedert. Weil jeder Vermögenswert finanziert sein muss, gilt stets: Aktiva = Eigenkapital + Rückstellungen + Verbindlichkeiten.",
      },
    ],
  },
  "bw3-guv": {
    title: "GuV im Umsatzkostenverfahren (Beispiel: 1.000.000 € Umsatz)",
    layout: "bars",
    weights: [100, 53, 38],
    parts: [
      {
        label: "Bruttoergebnis vom Umsatz",
        short: "400.000 €",
        metric: "Umsatzerlöse − Herstellungskosten",
        detail:
          "Vom Umsatz werden zunächst die Herstellungskosten der verkauften Produkte abgezogen. Das Bruttoergebnis zeigt, wie viel Marge aus dem Kerngeschäft verbleibt.",
      },
      {
        label: "Betriebsergebnis",
        short: "210.000 €",
        metric: "− Vertrieb & Verwaltung +/− Sonstiges",
        detail:
          "Nach Abzug von Vertriebs- und allgemeinen Verwaltungskosten sowie Verrechnung sonstiger betrieblicher Erträge und Aufwendungen entsteht das operative Betriebsergebnis.",
      },
      {
        label: "Jahresüberschuss",
        short: "150.000 €",
        metric: "+/− Finanzergebnis − Steuern",
        detail:
          "Zinserträge, Zinsaufwendungen (Finanzergebnis) und Steuern vom Einkommen und Ertrag führen zum Jahresüberschuss oder Jahresfehlbetrag – der Schnittstelle zur Bilanz.",
      },
    ],
  },

  /* ---------------------------------------------------------------- BWL 4 */
  "bw4-abgrenzung": {
    title: "Externes vs. internes Rechnungswesen: Aufwand, Ertrag, Kosten, Leistung",
    layout: "matrix",
    xAxis: "Rechnungskreis",
    yAxis: "Zielsetzung",
    parts: [
      {
        label: "Neutraler Aufwand / Ertrag",
        short: "Nur in der GuV (extern)",
        metric: "Betriebsfremd, periodenfremd, außerordentlich",
        detail:
          "Spenden, Verluste aus Wertpapierverkäufen oder betriebsfremde Zinserträge gehen in das Gesamtergebnis (GuV) ein, bleiben aber aus der Betriebsergebnisrechnung heraus.",
      },
      {
        label: "Grundkosten & Grundleistungen",
        short: "In GuV und KLR identisch",
        metric: "Zweckaufwand = Grundkosten",
        detail:
          "Fertigungsmaterial, Fertigungslöhne und Umsatzerlöse fallen für den eigentlichen Betriebszweck an und erscheinen betragsgleich in beiden Rechnungskreisen.",
      },
      {
        label: "Kalkulatorische Kosten",
        short: "Anders- & Zusatzkosten (nur intern)",
        metric: "z. B. kalk. AfA (WBW) & kalk. Zinsen",
        detail:
          "Anderskosten (z. B. kalkulatorische Abschreibung vom Wiederbeschaffungswert) und Zusatzkosten (z. B. kalkulatorische Eigenkapitalzinsen) sorgen für realistische Selbstkosten.",
      },
    ],
  },
  "bw4-kostenarten": {
    title: "Kostenarten nach Zurechenbarkeit auf den Kostenträger (Anteil-Beispiel)",
    layout: "bars",
    weights: [50, 12, 38],
    parts: [
      {
        label: "Einzelkosten (EK)",
        short: "50 % · direkt",
        metric: "Fertigungsmaterial (FM) & -löhne (FL)",
        detail:
          "Einzelkosten lassen sich einem einzelnen Produkt unmittelbar anhand von Materialentnahmescheinen oder Lohnzetteln zuordnen.",
      },
      {
        label: "Sondereinzelkosten (SEK)",
        short: "12 % · Auftrag",
        metric: "SEKF (Spezialwerkzeug) & SEKV",
        detail:
          "Sondereinzelkosten der Fertigung oder des Vertriebs fallen nicht für jedes Stück, wohl aber direkt für einen bestimmten Kundenauftrag an.",
      },
      {
        label: "Gemeinkosten (GK)",
        short: "38 % · BAB",
        metric: "Miete, Gehälter, Energie, Verwaltung",
        detail:
          "Gemeinkosten entstehen für mehrere Kostenträger gemeinsam. Sie werden erst im Betriebsabrechnungsbogen auf Kostenstellen verteilt und über Zuschlagssätze verrechnet.",
      },
    ],
  },
  "bw4-bab": {
    title: "Betriebsabrechnungsbogen (BAB) und Gemeinkostenzuschlagssätze",
    layout: "flow",
    parts: [
      {
        label: "Verteilung über Schlüssel",
        short: "Fläche, kWh, Köpfe, Belege",
        metric: "Verursachungsgerechte Umlage",
        detail:
          "Primäre Gemeinkosten werden anhand sinnvoller Verteilungsschlüssel auf Hilfs- und Hauptkostenstellen (Material, Fertigung, Verwaltung, Vertrieb) umgelegt.",
      },
      {
        label: "Umlage der Hilfskostenstellen",
        short: "Mehrstufiger BAB (einfache Umlage)",
        metric: "Ohne gegenseitige Verrechnung",
        detail:
          "Im mehrstufigen BAB werden Hilfskostenstellen (z. B. Energieversorgung oder Werkstatt) vollständig auf die Hauptkostenstellen weiterbelastet.",
      },
      {
        label: "Zuschlagssätze berechnen",
        short: "GK / Bezugsgröße · 100",
        metric: "MGK/MEK · FGK/FEK · VwGK & VtGK/HK",
        detail:
          "Jede Hauptkostenstelle setzt ihre Gemeinkosten ins Verhältnis zur passenden Bezugsgröße. Diese Ist-Zuschlagssätze fließen in die Kalkulation ein.",
      },
    ],
  },
  "bw4-maschinenstundensatz": {
    title: "Maschinenstundensatz: Kostenbausteine (Beispiel: 28.600 € / 1.600 Std.)",
    layout: "bars",
    weights: [65, 35, 100],
    parts: [
      {
        label: "Kalk. AfA & kalk. Zinsen",
        short: "18.600 €",
        metric: "WBW / ND und (WBW / 2) · i",
        detail:
          "Die kalkulatorische Abschreibung rechnet vom Wiederbeschaffungswert (Substanzerhaltung); kalkulatorische Zinsen beziehen sich auf das durchschnittlich gebundene Kapital.",
      },
      {
        label: "Raum, Energie, Instandhaltung",
        short: "10.000 €",
        metric: "Laufende & sonstige fixe Kosten",
        detail:
          "Miete/Raumkosten, Strom, Wartung und sonstige fixe Maschinenkosten werden zur Jahressumme der maschinenabhängigen Fertigungsgemeinkosten addiert.",
      },
      {
        label: "Maschinenkosten / Laufstunden",
        short: "17,88 €/Std.",
        metric: "28.600 € / 1.600 Laufstunden",
        detail:
          "Teilt man die gesamten Maschinenkosten durch die planmäßigen Laufstunden, entsteht ein verursachungsgerechter Satz für automatisierte Fertigung statt pauschaler Lohnzuschläge.",
      },
    ],
  },
  "bw4-abweichungen": {
    title: "Normal- vs. Istkosten: Über- und Unterdeckung (Beispiel)",
    layout: "bars",
    weights: [91, 100, 9],
    parts: [
      {
        label: "Normalkosten (Vorkalkulation)",
        short: "20.000 €",
        metric: "Bezugsgröße · (Normalzuschlag / 100)",
        detail:
          "Für Angebote rechnet der Betrieb vorab mit Erfahrungswerten (Normalzuschlagssätzen), da die tatsächlichen Kosten der Periode erst am Ende feststehen.",
      },
      {
        label: "Istkosten (Nachkalkulation)",
        short: "22.000 €",
        metric: "Tatsächlich angefallene GK (BAB)",
        detail:
          "Nach Abschluss der Abrechnungsperiode liegen die tatsächlichen Gemeinkosten vor. Erst der Vergleich mit den Normalkosten zeigt die Kalkulationsgenauigkeit.",
      },
      {
        label: "Kostenunterdeckung (Ist > Normal)",
        short: "+2.000 €",
        metric: "+10 % Abweichung zur Vorkalkulation",
        detail:
          "Übersteigen die Istkosten die verrechneten Normalkosten, liegt eine Kostenunterdeckung vor (zu knapp kalkuliert); umgekehrt entsteht eine Kostenüberdeckung.",
      },
    ],
  },
  "bw4-erfolg": {
    title: "Kostenträgerzeitrechnung: Vorkalkulierter vs. tatsächlicher Erfolg",
    layout: "flow",
    parts: [
      {
        label: "Gesamtleistung & Erlöse",
        short: "Umsatzerlöse +/− Bestandsveränderung",
        metric: "Bewertete Produktionsleistung",
        detail:
          "Mehrbestände an fertigen oder unfertigen Erzeugnissen erhöhen die Gesamtleistung, Minderbestände mindern sie gegenüber den reinen Umsatzerlösen.",
      },
      {
        label: "Normalkosten- vs. Istkosten-Ergebnis",
        short: "Umsatzergebnis vs. Betriebsergebnis",
        metric: "Einfluss der Kostenabweichung",
        detail:
          "Das auf Normalkosten basierende Umsatzergebnis wird um Kostenüber- und -unterdeckungen korrigiert, um das tatsächliche Betriebsergebnis zu erhalten.",
      },
      {
        label: "Steuerungsimpuls",
        short: "Ursachen & Zuschläge prüfen",
        metric: "Kalkulation gezielt nachschärfen",
        detail:
          "Weicht das Betriebsergebnis deutlich vom vorkalkulierten Erfolg ab, prüft das Controlling Preise, Ausschuss, Auslastung und die künftigen Normalzuschläge.",
      },
    ],
  },
  "bw4-kalkulation": {
    title: "Vollständige Angebotskalkulation (Beispiel: Labor-Startwerte)",
    layout: "bars",
    weights: [63, 74, 100],
    parts: [
      {
        label: "Herstellkosten (HK)",
        short: "470,00 €",
        metric: "Material + Fertigung + SEKF",
        detail:
          "Materialkosten (MEK + MGK), Fertigungskosten (FEK + FGK) und Sondereinzelkosten der Fertigung ergeben die Herstellkosten je Stück.",
      },
      {
        label: "Selbstkosten (SK)",
        short: "550,50 €",
        metric: "+ VwGK, VtGK, SEKV (vor Gewinn)",
        detail:
          "Verwaltungs- und Vertriebsgemeinkosten sowie SEKV führen zu den Selbstkosten. Der Gewinnzuschlag darauf ergibt den Barverkaufspreis (660,60 €).",
      },
      {
        label: "Listenverkaufspreis",
        short: "748,98 €",
        metric: "+ 20 % Gewinn · Skonto & Rabatt i. H.",
        detail:
          "Kundenskonto und Kundenrabatt werden vom Kunden später vom Ziel- bzw. Listenpreis abgezogen und müssen daher in der Vorwärtskalkulation im Hundert aufgeschlagen werden.",
      },
    ],
  },

  /* ---------------------------------------------------------------- VWL 1 */
  "vw1-knappheit": {
    title: "Knappheit, ökonomisches Prinzip und Opportunitätskosten",
    layout: "matrix",
    xAxis: "Entscheidungsregel",
    yAxis: "Nachhaltigkeit & Verzicht",
    parts: [
      {
        label: "Knappheit & Opportunitätskosten",
        short: "Jede Wahl kostet die beste Alternative",
        metric: "Entgangener Nutzen der zweitbesten Option",
        detail:
          "Weil Bedürfnisse unbegrenzt, Ressourcen aber knapp sind, verlangt jede Entscheidung Verzicht. Opportunitätskosten beziffern genau den entgangenen Nutzen der besten nicht gewählten Option.",
      },
      {
        label: "Maximal- & Minimalprinzip",
        short: "Bestes Ergebnis oder kleinster Einsatz",
        metric: "Homo oeconomicus als Modell",
        detail:
          "Das Maximalprinzip erzielt mit festem Einsatz das größte Ergebnis; das Minimalprinzip erreicht ein festes Ziel mit kleinstmöglichem Einsatz.",
      },
      {
        label: "Ökonomisch · ökologisch · sozial",
        short: "Nachhaltigkeit bei Knappheit",
        metric: "Kosten-Nutzen-Analyse erweitern",
        detail:
          "Verantwortungsvolles Wirtschaften prüft neben dem kurzfristigen Geldertrag auch ökologische Folgen und soziale Wirkungen auf gegenwärtige und künftige Generationen.",
      },
    ],
  },
  "vw1-konsum": {
    title: "Reflektierte Konsumentscheidungen: Präferenzen, Budget und Grenzen",
    layout: "flow",
    parts: [
      {
        label: "Präferenzen & Budget",
        short: "Wünsche treffen auf Einkommen",
        metric: "Abwägen statt Impulskauf",
        detail:
          "Haushalte wählen zwischen vielen Gütern bei begrenztem Einkommen. Eigene Präferenzen, Qualität, Haltbarkeit und Folgekosten lenken eine bewusste Auswahl.",
      },
      {
        label: "Grenzen des Homo oeconomicus",
        short: "Werbung, Gewohnheit, Zeitdruck",
        metric: "Reale Entscheidungen sind begrenzt rational",
        detail:
          "In der Praxis verfügen Verbraucher nicht über vollständige Information und lassen sich von Marken, Rabattankern oder sozialen Trends beeinflussen.",
      },
      {
        label: "Reflektierter Konsum",
        short: "Nutzen, Kosten & Nachhaltigkeit prüfen",
        metric: "Langfristige Folgen bedenken",
        detail:
          "Wer Kaufentscheidungen hinterfragt, vergleicht Alternativen, erkennt Opportunitätskosten und berücksichtigt ökologische sowie soziale Herkunftsbedingungen.",
      },
    ],
  },
  "vw1-arbeitsteilung": {
    title: "Arbeitsteilung: Produktivitätsgewinn versus Abhängigkeit",
    layout: "matrix",
    xAxis: "Wirkung auf Wirtschaftssubjekte",
    yAxis: "Chancen vs. Risiken",
    parts: [
      {
        label: "Chancen & Produktivität",
        short: "Spezialisierung senkt Stückkosten",
        metric: "Lerneffekte · Zeitgewinn · Wohlstand",
        detail:
          "Betriebliche, volkswirtschaftliche und internationale Arbeitsteilung nutzt Spezialisierungsvorteile, steigert die Ausbringung und ermöglicht vielfältigere Güter zu niedrigeren Preisen.",
      },
      {
        label: "Risiken für Beschäftigte",
        short: "Monotonie & Strukturwandel",
        metric: "Weiterbildung gegen Einseitigkeit",
        detail:
          "Stark zerlegte Tätigkeiten können einseitig werden und bei technischem Wandel schneller wegfallen; Qualifizierung und flexible Einsatzfähigkeit wirken dem entgegen.",
      },
      {
        label: "Wechselseitige Abhängigkeit",
        short: "Lieferketten & Koordination",
        metric: "Störung an einem Glied trifft alle",
        detail:
          "Je stärker Unternehmen und Staaten arbeitsteilig verflochten sind, desto anfälliger werden Lieferketten gegenüber Ausfällen – Diversifizierung schafft Resilienz.",
      },
    ],
  },
  "vw1-wirtschaftsordnungen": {
    title: "Idealtypen und Soziale Marktwirtschaft im Vergleich",
    layout: "matrix",
    xAxis: "Koordination & Eigentum",
    yAxis: "Rolle des Staates",
    parts: [
      {
        label: "Freie Marktwirtschaft",
        short: "Preise steuern · Privateigentum",
        metric: "Hohe Freiheit, aber kaum sozialer Schutz",
        detail:
          "Planung erfolgt dezentral über Märkte und Preise. Ohne staatliche Regeln drohen jedoch Monopole, Umweltbelastungen und scharfe soziale Ungleichheit.",
      },
      {
        label: "Zentralverwaltungswirtschaft",
        short: "Staatlicher Plan · Gemeineigentum",
        metric: "Informations- & Anreizprobleme",
        detail:
          "Eine zentrale Behörde legt Mengen und Preise fest. Fehlende Leistungsanreize, starre Pläne und Informationsmängel führen häufig zu Versorgungslücken.",
      },
      {
        label: "Soziale Marktwirtschaft",
        short: "Wettbewerb + sozialer Ausgleich",
        metric: "Leitbild der Bundesrepublik Deutschland",
        detail:
          "Sie verbindet Marktfreiheit und Leistungswettbewerb mit Wettbewerbspolitik, Sozialversicherungen, Arbeitsrecht und Umweltregeln.",
      },
    ],
  },

  /* ---------------------------------------------------------------- VWL 2 */
  "vw2-nachfrage": {
    title: "Nachfragegesetz, Bestimmungsfaktoren und Elastizitäten",
    layout: "chart",
    chartShape: "marketEq",
    xAxis: "Nachgefragte Menge Q",
    yAxis: "Preis P (€)",
    parts: [
      {
        label: "Bewegung auf der Kurve",
        short: "Preis steigt → Menge sinkt",
        metric: "Qd = a − b · P (ceteris paribus)",
        detail:
          "Ändert sich allein der Preis des Gutes, wandert der Punkt entlang der fallenden Nachfragekurve. Die Preiselastizität misst, wie stark die Menge prozentual reagiert.",
      },
      {
        label: "Verschiebung der Nachfrage",
        short: "Einkommen · Präferenzen · andere Güter",
        metric: "Substitutions- & Komplementärgüter",
        detail:
          "Steigt das Einkommen (bei superioren Gütern) oder verteuert sich ein Substitutionsgut, verschiebt sich die gesamte Nachfragekurve nach rechts.",
      },
      {
        label: "Einkommenselastizität",
        short: "Superior (> 0) vs. inferior (< 0)",
        metric: "ΔQ % / ΔEinkommen %",
        detail:
          "Bei superioren Gütern steigt die Nachfrage mit dem Einkommen; bei inferioren Gütern weichen Haushalte bei höherem Einkommen auf hochwertigere Alternativen aus.",
      },
    ],
  },
  "vw2-angebot": {
    title: "Angebotsverhalten und Preiselastizität des Angebots",
    layout: "flow",
    parts: [
      {
        label: "Gesetz des Angebots",
        short: "Höherer Preis → größere Menge",
        metric: "Qs = −c + d · P (steigend)",
        detail:
          "Bei höheren Marktpreisen lohnt sich zusätzliche Produktion auch zu steigenden Grenzkosten; mehr Anbieter treten in den Markt ein.",
      },
      {
        label: "Verschiebung des Angebots",
        short: "Kosten · Technik · Steuern",
        metric: "Kostensenkung schiebt Kurve nach rechts",
        detail:
          "Sinkende Energie- oder Materialkosten sowie technischer Fortschritt vergrößern das Angebot bei jedem Preis; steigende Kosten verengen es nach links.",
      },
      {
        label: "Angebotselastizität",
        short: "Kurzfristig starr · langfristig elastisch",
        metric: "Kapazitäten & Lager entscheiden",
        detail:
          "Kurzfristig begrenzen Maschinen und Erntezeiten die Mengenreaktion (unelastisch). Langfristig können Unternehmen Kapazitäten ausbauen (elastisch).",
      },
    ],
  },
  "vw2-markt": {
    title: "Vollkommener Markt: Prämissen und Marktgleichgewicht",
    layout: "chart",
    chartShape: "marketEq",
    xAxis: "Menge Q (Stück)",
    yAxis: "Preis P (€)",
    parts: [
      {
        label: "Prämissen des Modells",
        short: "Homogen · transparent · keine Präferenzen",
        metric: "Idealtypischer Vergleichsmaßstab",
        detail:
          "Der vollkommene Markt setzt gleichartige Güter, volle Markttransparenz, unendlich schnelle Anpassung und fehlende persönliche, räumliche oder zeitliche Präferenzen voraus.",
      },
      {
        label: "Marktgleichgewicht (P* / Q*)",
        short: "Qd(P*) = Qs(P*) — Markt geräumt",
        metric: "Maximale umgesetzte Menge",
        detail:
          "Im Schnittpunkt von Angebots- und Nachfragekurve stimmen geplante Kauf- und Verkaufsmengen genau überein; kein Marktteilnehmer bleibt unversorgt.",
      },
      {
        label: "Kontrast zur Realität",
        short: "Marken, Standort, Suchkosten",
        metric: "Abweichungen erklären reale Preise",
        detail:
          "Reale Märkte weichen durch Werbung, Beratung, Lieferzeiten und unvollständige Information ab. Gerade dieser Vergleich macht das Modell als Analysewerkzeug wertvoll.",
      },
    ],
  },
  "vw2-preiswirkungen": {
    title: "Funktionen des Gleichgewichtspreises und Marktrenten",
    layout: "chart",
    chartShape: "marketEq",
    xAxis: "Menge Q (Stück)",
    yAxis: "Preis P (€)",
    parts: [
      {
        label: "Konsumentenrente (KR)",
        short: "Dreieck über P* unter Nachfrage",
        metric: "Zahlungsbereitschaft minus Marktpreis",
        detail:
          "Nachfrager, die mehr als den Gleichgewichtspreis gezahlt hätten, erzielen eine Ersparnis: die Konsumentenrente. Sie misst den Wohlfahrtsvorteil der Käufer.",
      },
      {
        label: "Produzentenrente (PR)",
        short: "Dreieck unter P* über Angebot",
        metric: "Marktpreis minus Mindestpreis",
        detail:
          "Anbieter, die auch günstiger hätten liefern können, erhalten den höheren Gleichgewichtspreis. Die Differenz summiert sich zur Produzentenrente.",
      },
      {
        label: "Käufer- vs. Verkäufermarkt",
        short: "Angebots- oder Nachfrageüberhang",
        metric: "Preise signalisieren & lenken",
        detail:
          "Überwiegt das Angebot (Käufermarkt), haben Kunden Verhandlungsmacht und Preise sinken; überwiegt die Nachfrage (Verkäufermarkt), steigen die Preise.",
      },
    ],
  },

  /* ---------------------------------------------------------------- VWL 3 */
  "vw3-polypol": {
    title: "Unvollkommenes Polypol: Präferenzen und Preisspielraum",
    layout: "flow",
    parts: [
      {
        label: "Aufhebung von Prämissen",
        short: "Standort, Beratung, Marke, Qualität",
        metric: "Kundenbindungen entstehen",
        detail:
          "Anders als im vollkommenen Polypol sind Güter und Anbieter für Käufer nicht austauschbar. Service, Nähe oder Image binden einen festen Kundenstamm.",
      },
      {
        label: "Monopolistischer Bereich",
        short: "Begrenzter eigener Preisspielraum Δ",
        metric: "Preiserhöhung verliert nicht sofort alle",
        detail:
          "Innerhalb seines Preisspielraums kann ein Anbieter den Preis leicht anheben, ohne sofort den gesamten Absatz an Konkurrenten zu verlieren.",
      },
      {
        label: "Grenze des Spielraums",
        short: "Abwandern zur Konkurrenz",
        metric: "Zu hoher Preis bricht Kundenbindung",
        detail:
          "Übersteigt der Aufschlag die Zahlungsbereitschaft der Stammkunden, wechseln sie trotz Präferenz zur Konkurrenz; die Nachfrage bricht stark ein.",
      },
    ],
  },
  "vw3-marktformen": {
    title: "Marktformen und Marktmacht: Polypol, Oligopol, Monopol",
    layout: "matrix",
    xAxis: "Anzahl der Anbieter",
    yAxis: "Preissetzungsmacht",
    parts: [
      {
        label: "Polypol (viele Anbieter)",
        short: "Geringe Einzelmacht",
        metric: "Hoher Wettbewerbsdruck",
        detail:
          "Viele kleine Anbieter stehen vielen Nachfragern gegenüber. Einzelne Betriebe müssen sich stark am Marktpreis orientieren.",
      },
      {
        label: "Oligopol (wenige Große)",
        short: "Strategische Wechselwirkung",
        metric: "Preiskampf oder Preisstarrheit",
        detail:
          "Wenige große Anbieter (z. B. Mobilfunk, Kraftstoff) beobachten sich genau. Preissenkungen lösen leicht Reaktionen der Rivalen aus; Absprachen sind verboten.",
      },
      {
        label: "Monopol (ein Anbieter)",
        short: "Hohe Marktmacht & Preisdifferenzierung",
        metric: "Höherer Preis, geringere Menge",
        detail:
          "Der Monopolist setzt Preis oder Menge entlang der Marktnachfrage fest und kann durch Preisdifferenzierung (z. B. nach Kundengruppen oder Zeiten) zusätzliche Rente abschöpfen.",
      },
    ],
  },
  "vw3-staatseingriffe": {
    title: "Marktkonforme vs. marktkonträre Staatseingriffe in die Preisbildung",
    layout: "chart",
    chartShape: "marketEq",
    xAxis: "Menge Q (Stück)",
    yAxis: "Preis P (€)",
    parts: [
      {
        label: "Marktkonforme Eingriffe",
        short: "Steuern & Subventionen",
        metric: "Marktmechanik bleibt erhalten",
        detail:
          "Steuern und Subventionen verschieben Angebots- oder Nachfragekurve, lassen aber einen neuen räumenden Gleichgewichtspreis ohne Mengenrationierung zu.",
      },
      {
        label: "Höchstpreis (unter P*)",
        short: "Nachfrageüberhang = Mangel",
        metric: "Marktkonträr · z. B. Mietdeckel",
        detail:
          "Ein staatlicher Höchstpreis unter dem Gleichgewicht schützt kurzfristig Zahlende, verringert aber das Angebot und erzeugt Warteschlangen oder Schwarzmärkte.",
      },
      {
        label: "Mindestpreis (über P*)",
        short: "Angebotsüberhang = Überschuss",
        metric: "Marktkonträr · Aufkauf nötig",
        detail:
          "Ein Mindestpreis über dem Gleichgewicht stützt Anbietererlöse, senkt aber die Nachfrage. Der entstehende Überschuss bleibt ohne staatliche Abnahme unverkauft.",
      },
    ],
  },
  "vw3-wettbewerbspolitik": {
    title: "Wettbewerbspolitik: Schutz von Märkten und Verbrauchern (§ 1 GWB)",
    layout: "flow",
    parts: [
      {
        label: "Kartellverbot (§ 1 GWB)",
        short: "Keine Preis- oder Gebietsabsprachen",
        metric: "Bundeskartellamt & EU-Kommission",
        detail:
          "Geheime Preis-, Mengen- oder Gebietsabsprachen schalten Wettbewerb aus und schädigen Verbraucher; sie sind verboten und werden mit hohen Bußgeldern geahndet.",
      },
      {
        label: "Fusions- & Missbrauchskontrolle",
        short: "Marktbeherrschung begrenzen",
        metric: "Offene Märkte sichern",
        detail:
          "Große Zusammenschlüsse werden geprüft, bevor ein Monopol entsteht. Marktbeherrschende Unternehmen dürfen ihre Stellung nicht zu missbräuchlichen Preisen oder Knebelverträgen nutzen.",
      },
      {
        label: "Nutzen für die Gesellschaft",
        short: "Innovation, faire Preise, Auswahl",
        metric: "Pfeiler der Sozialen Marktwirtschaft",
        detail:
          "Funktionierender Wettbewerb zwingt zu Effizienz und Innovation, schützt Kunden vor Übermacht und verteilt Chancen gerechter im Markt.",
      },
    ],
  },
};
