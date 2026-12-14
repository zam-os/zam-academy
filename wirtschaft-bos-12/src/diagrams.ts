import { esc } from "./workshop";
import { stepIconSvg } from "./icons";
import { DIAGRAMS_BASE } from "./diagrams-base";

export interface DiagramPart {
  label: string;
  short: string;
  detail: string;
  metric?: string;
}

export interface LessonDiagram {
  title: string;
  layout: "bars" | "chart" | "matrix" | "flow";
  chartShape?: "cross" | "lorenz" | "wave" | "supplyDemand" | "marketEq" | "andler";
  /** Optional custom numeric weights (0–100) for proportional bar layouts. */
  weights?: [number, number, number];
  /** Optional axis labels for chart/matrix layouts. */
  xAxis?: string;
  yAxis?: string;
  parts: [DiagramPart, DiagramPart, DiagramPart];
}

export const LESSON_DIAGRAMS: Record<string, LessonDiagram> = {
  ...DIAGRAMS_BASE,
  /* ---------------------------------------------------------------- BWL 1 */
  "bw3-bewertungsmassstaebe": {
    title: "Anschaffungskosten-Staffel nach § 255 Abs. 1 HGB (Beispiel: Fräsmaschine)",
    layout: "bars",
    weights: [86, 14, 100],
    parts: [
      {
        label: "Barpreis (netto)",
        short: "88.200 €",
        metric: "100.000 € − 10 % Rabatt − 2 % Skonto",
        detail:
          "Ausgangspunkt ist der Netto-Kaufpreis. Anschaffungspreisminderungen wie Rabatt und Skonto kürzen die Basis zwingend; abziehbare Vorsteuer gehört nicht zu den Anschaffungskosten.",
      },
      {
        label: "Anschaffungsnebenkosten",
        short: "+ 14.300 €",
        metric: "Fracht, Fundament, Montage",
        detail:
          "Alle einzeln zurechenbaren Kosten, um die Maschine in den betriebsbereiten Zustand zu versetzen (Fracht, Transportversicherung, Fundament, Montage), erhöhen die Anschaffungskosten.",
      },
      {
        label: "Anschaffungskosten (AK)",
        short: "102.500 €",
        metric: "Obergrenze der Bewertung (§ 253 HGB)",
        detail:
          "Die Summe von 102.500 € ist der Zugangs- und Höchstwert in der Bilanz sowie die Grundlage für die spätere planmäßige Abschreibung. Nachträgliche AK bleiben laut Lehrplan außen vor.",
      },
    ],
  },
  "bw3-bilanzbewertung": {
    title: "Bewertungsregeln nach HGB: Vorsichts-, Imparitäts- und Niederstwertprinzip",
    layout: "matrix",
    xAxis: "Vermögensart (AV vs. UV)",
    yAxis: "Strenge der Abwertung",
    parts: [
      {
        label: "Abnutzbares Sach-AV",
        short: "Plan-AfA + dauerhafte Minderung",
        metric: "§ 253 Abs. 3 HGB (ohne Wertaufholung)",
        detail:
          "Maschinen werden planmäßig linear abgeschrieben. Nur bei voraussichtlich dauerhafter Wertminderung folgt eine außerplanmäßige Abschreibung (gemildertes Niederstwertprinzip).",
      },
      {
        label: "Finanzanlagen (Wertpapiere)",
        short: "Dauerhaft abwerten, später aufholen",
        metric: "§ 253 Abs. 3 & 5 HGB (max. AK)",
        detail:
          "Bei dauerhaftem Kursverlust muss abgeschrieben werden; bei vorübergehendem Verlust besteht ein Wahlrecht. Entfällt der Grund später, greift das Wertaufholungsgebot bis maximal zu den AK.",
      },
      {
        label: "RHB & Pensionsrückstellungen",
        short: "Durchschnitt + strenges NWP / Rückstellung",
        metric: "§ 253 Abs. 4 & § 249 HGB",
        detail:
          "Roh-, Hilfs- und Betriebsstoffe werden mit dem gewogenen Durchschnittspreis bewertet und bei niedrigerem Marktpreis zwingend abgewertet. Pensionsrückstellungen sichern ungewisse Verbindlichkeiten ab.",
      },
    ],
  },
  "bw3-ergebnisverwendung": {
    title: "Verwendung des Jahresüberschusses einer AG (Beispiel: 400.000 € JÜ)",
    layout: "bars",
    weights: [5, 45, 50],
    parts: [
      {
        label: "Gesetzliche Rücklage (§ 150 AktG)",
        short: "20.000 € (5 %)",
        metric: "Pflicht bis 10 % des Grundkapitals",
        detail:
          "5 % des um einen Verlustvortrag geminderten Jahresüberschusses fließen in die gesetzliche Rücklage, bis gesetzliche Rücklage und Kapitalrücklage zusammen 10 % des Grundkapitals erreichen.",
      },
      {
        label: "Andere Gewinnrücklagen (§ 58 AktG)",
        short: "180.000 € (45 %)",
        metric: "Vorstand/AR bis 50 % des Rest-JÜ",
        detail:
          "Vorstand und Aufsichtsrat stärken die offene Selbstfinanzierung und Haftungsbasis der AG, indem sie bis zur Hälfte des verbleibenden Jahresüberschusses in andere Gewinnrücklagen einstellen.",
      },
      {
        label: "Bilanzgewinn → Dividende & Vortrag",
        short: "200.000 € (50 %)",
        metric: "Hauptversammlung beschließt Ausschüttung",
        detail:
          "Erst die tatsächliche Dividendenausschüttung mindert das Eigenkapital und die Liquidität; die reine Rücklageneinstellung (teilweise Verwendung) verändert die Höhe des Eigenkapitals nicht.",
      },
    ],
  },
  "bw3-rechnungslegung": {
    title: "Bausteine der Rechnungslegung und doppelte Wesentlichkeit (ESRS)",
    layout: "flow",
    parts: [
      {
        label: "Bilanz & GuV",
        short: "Zahlenwerk (§ 242 HGB)",
        metric: "Vermögens-, Finanz- & Ertragslage",
        detail:
          "Bilanz (Stichtagsbestände) und GuV (Periodenerfolg) bilden den rechnerischen Kern des Jahresabschlusses für Gläubiger, Aktionäre, Finanzamt und Unternehmensleitung.",
      },
      {
        label: "Anhang & Lagebericht",
        short: "Erläuterung & Ausblick (§§ 264, 289 HGB)",
        metric: "Bewertungsmethoden, Chancen & Risiken",
        detail:
          "Der Anhang erläutert Bilanz- und GuV-Posten sowie Bewertungsmethoden; der Lagebericht ergänzt den Geschäftsverlauf, Risiken und die künftige Entwicklung.",
      },
      {
        label: "ESG & ESRS-Nachhaltigkeit",
        short: "Doppelte Wesentlichkeit",
        metric: "Inside-out & Outside-in",
        detail:
          "Nach CSRD/ESRS berichten Unternehmen sowohl über ihre Auswirkungen auf Umwelt und Gesellschaft (Inside-out) als auch über finanzielle Nachhaltigkeitsrisiken für das Unternehmen (Outside-in).",
      },
    ],
  },

  /* ---------------------------------------------------------------- BWL 2 */
  "bw5-kostenverhalten": {
    title: "Gesamtkostenfunktion K(x) = Kf + kv · x und Stückkostenverlauf",
    layout: "chart",
    xAxis: "Ausbringungsmenge x (Stück)",
    yAxis: "Kosten K (Euro)",
    parts: [
      {
        label: "Fixkosten Kf",
        short: "40.000 € (konstant)",
        metric: "Miete, Zeit-AfA, Grundgehälter",
        detail:
          "Fixkosten bleiben innerhalb einer Kapazitätsgrenze unabhängig von der produzierten Menge konstant. Je mehr Stück gefertigt werden, desto geringer werden die Fixkosten je Stück (Fixkostendegression).",
      },
      {
        label: "Variable Kosten Kv = kv · x",
        short: "25 € je Stück",
        metric: "Material, Fertigungslöhne, Energie",
        detail:
          "Proportionale variable Kosten steigen gleichmäßig mit der Beschäftigung. Über zwei Beschäftigungspunkte isoliert der Differenzenquotient kv = (K₂ − K₁) / (x₂ − x₁) die variablen Stückkosten.",
      },
      {
        label: "Gesamtkosten K(x)",
        short: "K(x) = 40.000 + 25 · x",
        metric: "Schnittpunkt y-Achse = Kf",
        detail:
          "Die Gesamtkostenkurve startet auf der y-Achse bei den Fixkosten und steigt mit der Steigung kv. Erst diese Aufspaltung macht kurzfristige Entscheidungen mit der Teilkostenrechnung möglich.",
      },
    ],
  },
  "bw5-vkr-tkr": {
    title: "Vollkostenrechnung vs. Teilkostenrechnung im Entscheidungsvergleich",
    layout: "matrix",
    xAxis: "Zeithorizont (kurzfristig vs. langfristig)",
    yAxis: "Umgang mit Fixkosten",
    parts: [
      {
        label: "Vollkostenrechnung (VKR)",
        short: "Verrechnet alle Kosten auf Stück",
        metric: "Fixkostenproportionalisierung",
        detail:
          "Die VKR teilt Fixkosten durch die Planmenge und schlägt sie auf jedes Stück auf. Für langfristige Preiskalkulation (volle Kostendeckung) unverzichtbar, bei Beschäftigungsänderungen aber fehleranfällig.",
      },
      {
        label: "Teilkostenrechnung (TKR)",
        short: "Trennt streng in Kf und kv",
        metric: "Deckungsbeitrag db = p − kv",
        detail:
          "Die TKR weist jedem Produkt nur seine variablen Kosten zu. Fixkosten bleiben als Block sichtbar. So zeigt der Deckungsbeitrag klar, was jedes Stück zur Fixkostendeckung beiträgt.",
      },
      {
        label: "Typische Fehlentscheidung vermeiden",
        short: "Kein Produkt voreilig streichen",
        metric: "Positiver DB deckt Fixkosten mit",
        detail:
          "Streicht man ein Produkt wegen eines VKR-Verlusts trotz positivem Deckungsbeitrag, fallen die Fixkosten oft weiter an – das Gesamtergebnis verschlechtert sich statt sich zu verbessern.",
      },
    ],
  },
  "bw5-breakeven": {
    title: "Break-even-Analyse: Verlustzone, Gewinnschwelle und Gewinnzone",
    layout: "chart",
    xAxis: "Absatzmenge x (Stück)",
    yAxis: "Erlös E(x) & Kosten K(x)",
    parts: [
      {
        label: "Verlustzone (x < x_BEP)",
        short: "Gesamt-DB < Fixkosten",
        metric: "Beispiel: p = 60 €, kv = 35 €, Kf = 50.000 €",
        detail:
          "Solange die Absatzmenge unter der Gewinnschwellenmenge liegt, reichen die erzielten Stückdeckungsbeiträge (25 €) nicht aus, um die Fixkosten von 50.000 € vollständig zu decken.",
      },
      {
        label: "Gewinnschwelle (Break-even)",
        short: "x_BEP = 2.000 Stück",
        metric: "U_BEP = 120.000 € · G = 0 €",
        detail:
          "Am Schnittpunkt von Erlösgerade E(x) und Gesamtkostengerade K(x) gilt E(x) = K(x) bzw. db · x = Kf. Ab dem 2.001. Stück erwirtschaftet jedes verkaufte Stück 25 € Gewinn.",
      },
      {
        label: "Einflussgrößen & Gewinnzone",
        short: "Steigt p oder sinkt kv → x_BEP sinkt",
        metric: "Höhere Kf verschieben x_BEP nach rechts",
        detail:
          "Ein höherer Verkaufspreis oder niedrigere variable Stückkosten vergrößern den Stückdeckungsbeitrag und senken die Gewinnschwelle. Steigende Fixkosten erhöhen das Beschäftigungsrisiko.",
      },
    ],
  },
  "bw5-zusatzauftrag": {
    title: "Entscheidungsbaum für Zusatzaufträge: Kapazität & Preisuntergrenzen",
    layout: "flow",
    parts: [
      {
        label: "1. Freie Kapazität prüfen",
        short: "Kapazität − Normalmenge",
        metric: "Ohne Verdrängung regulärer Kunden",
        detail:
          "Zuerst wird geprüft, ob freie Maschinen- und Personalkapazitäten ausreichen. Ist die Kapazität ausgelastet, müssten deckungsbeitragsschwächere Aufträge verdrängt oder Überstunden bezahlt werden.",
      },
      {
        label: "2. Kurzfristige Preisuntergrenze",
        short: "PUG_kurz = kv (+ Kf_zusatz / x)",
        metric: "Langfristige PUG = volle Stückkosten",
        detail:
          "Bei freier Kapazität verbessert jeder Auftragspreis oberhalb der variablen Stückkosten (plus eventueller Zusatzfixkosten) das Betriebsergebnis – langfristig müssen jedoch alle Kosten gedeckt sein.",
      },
      {
        label: "3. Kritische Folgewirkungen",
        short: "Preisverfall & Arbeitsbelastung",
        metric: "Stammkunden, Image, Team",
        detail:
          "Ein niedriger Sonderpreis kann Stammkunden verärgern, das Preisniveau im Markt drücken oder Beschäftigte durch Sonderschichten belasten. Rechnerischer Gewinn und qualitative Folgen gehören zusammen.",
      },
    ],
  },
  "bw5-make-or-buy-menge": {
    title: "Eigenfertigung vs. Fremdbezug: Gesamtkostenvergleich & kritische Menge",
    layout: "chart",
    xAxis: "Bedarfsmenge x (Stück/Jahr)",
    yAxis: "Gesamtkosten (Euro)",
    parts: [
      {
        label: "Fremdbezug K_F(x) = p_F · x",
        short: "Startet bei 0 € (keine Fixkosten)",
        metric: "Beispiel: 42 € je Stück",
        detail:
          "Beim Zukauf entstehen keine eigenen Fertigungsfixkosten; die Gerade startet im Ursprung, steigt aber steiler an. Bei kleinen Mengen unterhalb der kritischen Menge ist Fremdbezug günstiger.",
      },
      {
        label: "Kritische Menge x_krit",
        short: "x_krit = Kf / (p_F − kv)",
        metric: "36.000 / (42 − 24) = 2.000 Stück",
        detail:
          "Genau bei der kritischen Menge schneiden sich beide Kostenfunktionen: Eigenfertigung und Fremdbezug kosten gleich viel (im Beispiel 84.000 €). Jedes weitere Stück spart 18 € bei Eigenfertigung.",
      },
      {
        label: "Eigenfertigung K_E(x) = Kf + kv · x",
        short: "Flachere Steigung ab Kf",
        metric: "36.000 € + 24 € · x",
        detail:
          "Ab einem Jahresbedarf über 2.000 Stück überwiegt der variable Kostenvorteil je Stück die zusätzlichen Fixkosten. Eigenfertigung lohnt sich rechnerisch bei hohen, stabilen Bedarfsmengen.",
      },
    ],
  },
  "bw5-make-or-buy-nutzwert": {
    title: "Nutzwertanalyse (Scoring-Modell) für Make-or-Buy mit ESG-Kriterien",
    layout: "bars",
    weights: [40, 35, 25],
    parts: [
      {
        label: "Wirtschaftliche Kriterien",
        short: "40 % Gewicht",
        metric: "Kosten, Preisstabilität, Kapitalbindung",
        detail:
          "Das rechnerische Ergebnis aus dem Kostenvergleich fließt als wichtiges, aber nicht einziges Kriterium in das Scoring-Modell ein. Die Summe aller Gewichte beträgt immer 100 %.",
      },
      {
        label: "Qualität & Lieferbereitschaft",
        short: "35 % Gewicht",
        metric: "Know-how, Termintreue, Unabhängigkeit",
        detail:
          "Nicht quantifizierbare Risiken wie Lieferengpässe, Qualitätskontrolle oder der Verlust eigenen Fertigungs-Know-hows werden über nachvollziehbare Punktwerte (0–10) vergleichbar gemacht.",
      },
      {
        label: "ESG- und ESRS-Kriterien",
        short: "25 % Gewicht",
        metric: "Emissionen, Arbeitsbedingungen, Governance",
        detail:
          "Umweltbelastung (z. B. Transportwege, Energieverbrauch), faire Arbeitsbedingungen in der Lieferkette und transparente Unternehmensführung sichern nachhaltige Make-or-Buy-Entscheidungen ab.",
      },
    ],
  },
  "bw5-mehrstufiger-db": {
    title: "Mehrstufige Deckungsbeitragsrechnung: Fixkostenschichten sichtbar machen",
    layout: "bars",
    weights: [100, 68, 36],
    parts: [
      {
        label: "Deckungsbeitrag I (DB I)",
        short: "Umsatz − variable Kosten",
        metric: "Produktbeitrag vor Produktfixkosten",
        detail:
          "DB I zeigt, ob ein Produkt überhaupt seine variablen Kosten deckt. Ist bereits DB I negativ, schadet jedes verkaufte Stück unmittelbar dem Unternehmensergebnis.",
      },
      {
        label: "Deckungsbeitrag II (DB II)",
        short: "DB I − Erzeugnisfixkosten",
        metric: "Entscheidung über Produkt-Elimination",
        detail:
          "Erzeugnisfixkosten (z. B. produktgebundene Lizenz oder Spezialmaschine) fallen weg, wenn ein Produkt eingestellt wird. Ein negativer DB II signalisiert Handlungsbedarf bei Preis, Kosten oder Streichung.",
      },
      {
        label: "DB III & Betriebsergebnis",
        short: "− Bereichs- & Unternehmensfixkosten",
        metric: "Gesamterfolg des Unternehmens",
        detail:
          "Erst nach Abzug der Produktgruppen-/Bereichsfixkosten (DB III) und der nicht weiter aufspaltbaren Unternehmensfixkosten (z. B. Vorstand, Verwaltung) zeigt sich das gesamte Betriebsergebnis.",
      },
    ],
  },

  /* ---------------------------------------------------------------- BWL 3 */
  "bw6-investitionsanlaesse": {
    title: "Drei Investitionsanlässe für das Anlagevermögen im Überblick",
    layout: "flow",
    parts: [
      {
        label: "Ersatzinvestition",
        short: "Kapazität erhalten",
        metric: "Abgenutzte Anlage ersetzen",
        detail:
          "Eine alte, störanfällige oder technisch überholte Maschine wird durch eine leistungsgleiche neue Anlage ersetzt. Die Produktionskapazität bleibt im Kern unverändert.",
      },
      {
        label: "Rationalisierungsinvestition",
        short: "Stückkosten senken",
        metric: "Effizienz, Automatisierung, Energie",
        detail:
          "Ziel ist nicht mehr Ausstoß, sondern geringerer Einsatz von Arbeitszeit, Material oder Energie je Stück. Die Wirtschaftlichkeit verbessert sich durch niedrigere laufende Kosten.",
      },
      {
        label: "Erweiterungsinvestition",
        short: "Kapazität ausbauen",
        metric: "Wachstum & neue Produkte",
        detail:
          "Zusätzliche Anlagen schaffen höhere Produktionskapazitäten, um steigende Nachfrage zu bedienen oder neue Geschäftsfelder zu erschließen. Oft steigen dabei Fixkosten und Finanzierungsbedarf.",
      },
    ],
  },
  "bw6-investitionsrechnung": {
    title: "Vier statische Investitionsrechenverfahren plus qualitative Kriterien",
    layout: "matrix",
    xAxis: "Zielgröße (Kosten/Gewinn vs. Rendite/Risiko)",
    yAxis: "Rechnerische Basis",
    parts: [
      {
        label: "Kosten- & Gewinnvergleich",
        short: "Absoluter Jahresvergleich (€/Jahr)",
        metric: "AfA + kalk. Zinsen + Betriebskosten",
        detail:
          "Der Kostenvergleich wählt die kostengünstigste Anlage bei gleicher Leistung; der Gewinnvergleich berücksichtigt zusätzlich unterschiedliche Erlöse. Beide ignorieren jedoch den Kapitaleinsatz.",
      },
      {
        label: "Rentabilitätsrechnung",
        short: "Verzinsung des Ø Kapitals (%)",
        metric: "(Gewinn + kalk. Zinsen) / Ø Kapital · 100",
        detail:
          "Die Rentabilitätsrechnung setzt den jährlichen Erfolg ins Verhältnis zum durchschnittlich gebundenen Kapital (A₀ + R) / 2 und macht verschieden teure Investitionen vergleichbar.",
      },
      {
        label: "Amortisation & ESG-Scoring",
        short: "Rückflusszeit (Jahre) & Qualität",
        metric: "(A₀ − R) / (Gewinn + AfA) + ESG",
        detail:
          "Die Amortisationsdauer misst das Risiko (wie schnell fließt das Kapital zurück?). Die Nutzwertanalyse verbindet alle Kennzahlen mit Qualität, Lieferbereitschaft und ESG-/ESRS-Kriterien.",
      },
    ],
  },
  "bw6-investition-visualisieren": {
    title: "Gesamtbetrachtung zweier Anlagen: Kostenfunktionen & kritische Auslastung",
    layout: "chart",
    xAxis: "Auslastung x (Stück/Jahr)",
    yAxis: "Jahresgesamtkosten K(x)",
    parts: [
      {
        label: "Anlage A (niedrige Fixkosten)",
        short: "Günstiger bei geringer Auslastung",
        metric: "K_A(x) = 32.000 + 18 · x",
        detail:
          "Eine weniger automatisierte Anlage bindet weniger Kapital und hat niedrigere Fixkosten, verursacht aber höhere variable Kosten je gefertigtem Stück.",
      },
      {
        label: "Kritische Auslastungsmenge",
        short: "x_krit = (Kf_B − Kf_A) / (kv_A − kv_B)",
        metric: "(56.000 − 32.000) / (18 − 12) = 4.000 Stück",
        detail:
          "Am Schnittpunkt verursachen beide Anlagen exakt dieselben Jahreskosten (104.000 €). Die grafische Darstellung zeigt sofort, wie sensibel die Entscheidung auf Nachfrageschwankungen reagiert.",
      },
      {
        label: "Anlage B (niedrige kv)",
        short: "Günstiger ab x > 4.000 Stück",
        metric: "K_B(x) = 56.000 + 12 · x",
        detail:
          "Hohe Fixkosten lohnen sich erst bei ausreichend hoher, stabiler Auslastung. Droht ein Nachfragerückgang unter 4.000 Stück, steigt das Kostenrisiko von Anlage B stark an.",
      },
    ],
  },
  "bw6-finanzierung": {
    title: "Systematik der Finanzierungsarten & finanzwirtschaftliches Zielsystem",
    layout: "matrix",
    xAxis: "Kapitalherkunft (Außen vs. Innen)",
    yAxis: "Rechtsstellung (EK vs. FK)",
    parts: [
      {
        label: "Außenfinanzierung: Beteiligung & Kredit",
        short: "Kapitalerhöhung AG vs. Annuitätendarlehen",
        metric: "EK stärkt Unabhängigkeit · FK kostet Zins",
        detail:
          "Bei der ordentlichen Kapitalerhöhung (§ 182 AktG) fließt neues Eigenkapital zu; das Bezugsrecht (§ 186 AktG) schützt Altaktionäre. Das Annuitätendarlehen liefert Fremdkapital mit gleichbleibender Jahresrate.",
      },
      {
        label: "Innenfinanzierung: Gewinne & Vermögen",
        short: "Selbstfinanzierung, Rückstellungen, Umschichtung",
        metric: "Ohne neue externe Kapitalgeber",
        detail:
          "Offene Selbstfinanzierung (Gewinnrücklagen), Finanzierung aus Pensionsrückstellungen (Fremdkapital von innen) und sonstige Vermögensumschichtung (z. B. Verkauf nicht benötigter Anlagen) stärken die Liquidität.",
      },
      {
        label: "Zielkonflikte im Zielviereck",
        short: "Liquidität · Sicherheit · Rentabilität · Unabhängigkeit",
        metric: "Kein Leverage-Effekt laut Lehrplan",
        detail:
          "Hohe Liquidität und Eigenkapital-Sicherheit mindern oft die Rentabilität; neue Kredite wahren zunächst Stimmrechte, erhöhen aber feste Zins- und Tilgungslasten sowie Sicherheitenforderungen.",
      },
    ],
  },

  /* ---------------------------------------------------------------- BWL 4 */
  "bw7-personalportfolio": {
    title: "Personalportfolio (Leistung × Potenzial) & Menschenbilder nach McGregor",
    layout: "matrix",
    xAxis: "Aktuelle Leistung (niedrig → hoch)",
    yAxis: "Entwicklungspotenzial (niedrig → hoch)",
    parts: [
      {
        label: "Ausbauen & Aufbauen (hohes Potenzial)",
        short: "Stars & Fragezeichen",
        metric: "Fördern, binden, gezielt qualifizieren",
        detail:
          "Mitarbeitende mit hohem Potenzial werden bei hoher Leistung gezielt ausgebaut (Schlüsselaufgaben, Bindung) und bei noch niedriger Leistung systematisch aufgebaut (Einarbeitung, Training).",
      },
      {
        label: "Ernten & Abbauen (geringes Potenzial)",
        short: "Arbeitspferde & Defizitkräfte",
        metric: "Leistung sichern vs. klären/umsetzen",
        detail:
          "Leistungsstarke Kräfte mit begrenztem Aufstiegspotenzial sichern den Alltag („Ernten“ heißt wertschätzen und stabilisieren). Bei dauerhaften Defiziten folgen Klärung, Umschulung oder Abbau.",
      },
      {
        label: "Menschenbild: Theorie X und Theorie Y",
        short: "Kontrolle vs. Vertrauen (McGregor)",
        metric: "Prägt den Umgang mit dem Portfolio",
        detail:
          "Theorie X unterstellt Arbeitsunlust und setzt auf Druck und Kontrolle. Theorie Y geht von Leistungsbereitschaft und Eigenverantwortung aus – die Grundlage moderner Personalentwicklung.",
      },
    ],
  },
  "bw7-personalentwicklung": {
    title: "Personalentwicklungskonzept: Kompetenzziele & Maßnahmenarten",
    layout: "flow",
    parts: [
      {
        label: "1. Bedarf & Kompetenzziele",
        short: "Fach-, Methoden- & Sozialkompetenz",
        metric: "Soll-Ist-Abgleich aus dem Portfolio",
        detail:
          "Personalentwicklung schließt bestehende und künftige Fähigkeitslücken in drei Dimensionen: Fachwissen (z. B. ERP-System), Methoden (Projektarbeit) und Sozialkompetenz (Teamkommunikation).",
      },
      {
        label: "2. Maßnahmen auswählen",
        short: "Ausbildung · Fort-/Weiterbildung · Umschulung",
        metric: "Passend zu Zielgruppe und Budget",
        detail:
          "Ausbildung qualifiziert Berufseinsteiger, Fort- und Weiterbildung vertieft oder erweitert Kompetenzen im Beruf, und Umschulung befähigt für ein ganz neues Tätigkeitsfeld bei Strukturwandel.",
      },
      {
        label: "3. Konzept präsentieren & prüfen",
        short: "Ziele, Zeitplan, Kosten, Erfolgskontrolle",
        metric: "Klar strukturiert für Leitung & Betriebsrat",
        detail:
          "Ein tragfähiges PE-Konzept verbindet klare Ziele, Zeit- und Kostenplan sowie Erfolgsmessung – und überzeugt in der Präsentation sowohl Unternehmensleitung als auch Beschäftigte.",
      },
    ],
  },
  "bw7-personaleinsatz": {
    title: "Flexibler Personaleinsatz: Arbeitszeit, Arbeitsort & Arbeitsgestaltung",
    layout: "flow",
    parts: [
      {
        label: "Zeitflexibilität",
        short: "Gleitzeit · Teilzeit · Schichtarbeit",
        metric: "Vereinbarkeit & Maschinenlaufzeit",
        detail:
          "Gleitzeit und Teilzeit fördern Vereinbarkeit von Beruf und Familie; Schichtarbeit nutzt teure Anlagen besser aus, belastet aber Gesundheit und Sozialleben der Beschäftigten.",
      },
      {
        label: "Ortsflexibilität",
        short: "Homeoffice & mobiles Arbeiten",
        metric: "Pendelzeit sparen vs. Teamkontakt",
        detail:
          "Homeoffice steigert Zufriedenheit und spart Bürofläche sowie Pendelwege, erfordert aber klare Erreichbarkeitsregeln, Datenschutz, digitale Führung und bewusste Pflege des Teamzusammenhalts.",
      },
      {
        label: "Aufgaben- & Teamgestaltung",
        short: "Rotation · Enlargement · Enrichment · Gruppen",
        metric: "Abwechslung & Verantwortung",
        detail:
          "Job-Rotation wechselt Arbeitsplätze, Job-Enlargement erweitert gleichwertige Aufgaben, Job-Enrichment überträgt höherwertige Verantwortung, und teilautonome Arbeitsgruppen steuern Abläufe gemeinsam.",
      },
    ],
  },
  "bw7-motivation": {
    title: "Zielsetzungstheorie (Locke & Latham) und SMART-Ziele in der Praxis",
    layout: "flow",
    parts: [
      {
        label: "Klare, anspruchsvolle Ziele",
        short: "Spezifisch & herausfordernd",
        metric: "Stärker als ‚Gib dein Bestes‘",
        detail:
          "Nach Edwin Locke und Gary Latham führen konkrete, anspruchsvolle Ziele zu höherer Leistung als vage Appelle – vorausgesetzt, die Person akzeptiert das Ziel und verfügt über die nötigen Fähigkeiten.",
      },
      {
        label: "SMART-Formel anwenden",
        short: "S · M · A · R · T",
        metric: "Spezifisch, Messbar, Attraktiv, Realistisch, Terminiert",
        detail:
          "Die fünf SMART-Kriterien übersetzen die Theorie in überprüfbare Zielvereinbarungen: klarer Inhalt, messbare Kennzahl, Akzeptanz, Erreichbarkeit und fester Termin.",
      },
      {
        label: "Rückmeldung & Bindung",
        short: "Feedback steuert den Fortschritt",
        metric: "Selbstwirksamkeit stärken",
        detail:
          "Ohne zeitnahes Feedback wissen Beschäftigte nicht, wo sie stehen. Regelmäßige Rückmeldung und Beteiligung an der Zielvereinbarung sichern Zielbindung (Commitment) und Motivation.",
      },
    ],
  },
  "bw7-fuehrungsstile": {
    title: "Eindimensionale Führungsstile & Verhaltensgitter (Blake & Mouton)",
    layout: "matrix",
    xAxis: "Sachorientierung (1–9)",
    yAxis: "Mitarbeiterorientierung (1–9)",
    parts: [
      {
        label: "Eindimensional: Autoritär vs. Kooperativ",
        short: "Alleinentscheidung vs. Beteiligung",
        metric: "Tempo in Krisen vs. Motivation im Alltag",
        detail:
          "Der autoritäre Stil entscheidet schnell und eindeutig, hemmt aber Eigeninitiative. Der kooperative Stil beteiligt Beschäftigte, fördert Motivation und Qualität, braucht aber mehr Abstimmungszeit.",
      },
      {
        label: "Extreme im Gitter (1/1 · 9/1 · 1/9)",
        short: "Überleben · Befehl-Gehorsam · Glacéhandschuh",
        metric: "Einseitige Orientierung birgt Risiken",
        detail:
          "1/1 vermeidet Führung ganz, 9/1 setzt einseitig auf Leistung ohne Rücksicht auf Menschen, und 1/9 pflegt harmonische Stimmung auf Kosten klarer Ergebnisse.",
      },
      {
        label: "Balance & Ideal (5/5 und 9/9)",
        short: "Organisations- vs. Teammanagement",
        metric: "Unternehmenskultur entscheidet mit",
        detail:
          "5/5 sucht den vorsichtigen Kompromiss. Das Teammanagement (9/9) verbindet hohe Sach- und Mitarbeiterorientierung über gemeinsame Ziele und Vertrauen – getragen von einer offenen Unternehmenskultur.",
      },
    ],
  },

  /* ---------------------------------------------------------------- VWL 1 */
  "vw4-konjunktur": {
    title: "Konjunkturzyklus und drei Gruppen von Konjunkturindikatoren",
    layout: "chart",
    chartShape: "wave",
    xAxis: "Zeit t (Jahre)",
    yAxis: "Auslastung / reales BIP",
    parts: [
      {
        label: "Frühindikatoren (vorlaufend)",
        short: "Auftragseingang, ifo-Geschäftsklima",
        metric: "Kündigen Wendepunkte an",
        detail:
          "Frühindikatoren reagieren vor dem eigentlichen Umschwung des BIP – etwa Auftragseingänge in der Industrie, Baugenehmigungen oder Unternehmensbefragungen zu Geschäftserwartungen.",
      },
      {
        label: "Präsenzindikatoren (gleichlaufend)",
        short: "Reales BIP, Industrieproduktion",
        metric: "Zeigen die aktuelle Phase",
        detail:
          "Präsenzindikatoren bilden die laufende wirtschaftliche Aktivität ab: Aufschwung, Boom (Hochkonjunktur), Abschwung (Rezession) oder Depression (Tiefphase).",
      },
      {
        label: "Spätindikatoren (nachlaufend)",
        short: "Arbeitslosenquote, Preisniveau",
        metric: "Reagieren zeitverzögert",
        detail:
          "Betriebe entlassen oder stellen wegen Kündigungsfristen und Einarbeitungskosten erst verzögert ein. Deshalb steigen oder sinken Arbeitslosigkeit und Löhne oft erst nach dem konjunkturellen Wendepunkt.",
      },
    ],
  },
  "vw4-bip": {
    title: "Verwendungsrechnung des BIP: Y = C + G + I + (X − M) & Preisbereinigung",
    layout: "bars",
    weights: [52, 22, 26],
    parts: [
      {
        label: "Privater Konsum (C) & Staat (G)",
        short: "Binnennachfrage als Anker",
        metric: "Haushalte + öffentliche Leistungen",
        detail:
          "Privater Konsum (C) und staatliche Konsumausgaben (G) tragen den größten Teil der gesamtwirtschaftlichen Verwendung. Hinzu kommen Bruttoinvestitionen (I) von Unternehmen und Staat.",
      },
      {
        label: "Außenbeitrag (X − M)",
        short: "Exporte minus Importe",
        metric: "Exportnation Deutschland",
        detail:
          "Übersteigen die Exporte (X) die Importe (M), entsteht ein positiver Außenbeitrag. Die hohe Exportverflechtung schafft Chancen, macht die Konjunktur aber anfällig für globale Krisen.",
      },
      {
        label: "Nominales vs. reales BIP & Grenzen",
        short: "Preisbereinigt + ökologische Folgen",
        metric: "BIP_real = BIP_nom / Index · 100",
        detail:
          "Nur das reale (preisbereinigte) BIP misst echtes Mengenwachstum. Rein quantitatives Wachstum stößt an ökologische Grenzen (Ressourcen, Klima) – qualitatives Wachstum rückt Nachhaltigkeit in den Fokus.",
      },
    ],
  },
  "vw4-wohlstand": {
    title: "Warum das BIP allein keinen Wohlstand misst – alternative Ansätze",
    layout: "flow",
    parts: [
      {
        label: "Blinde Flecken des BIP",
        short: "Keine Verteilung, keine Care-Arbeit",
        metric: "Unfälle & Staus erhöhen sogar das BIP",
        detail:
          "Das BIP zählt nur marktlich bezahlte Leistungen. Ehrenamt, Haus- und Pflegearbeit sowie Freizeit fehlen; Umweltschäden und deren Reparatur erhöhen das BIP sogar, statt es zu mindern.",
      },
      {
        label: "Mehrdimensionale Indizes",
        short: "HDI · OECD Better Life · Weltbank",
        metric: "Bildung, Gesundheit, Umwelt, Einkommen",
        detail:
          "Alternative Wohlstandsmaße wie der Human Development Index (HDI), der OECD Better Life Index oder Nachhaltigkeitsindikatoren der Weltbank ergänzen Einkommen um Gesundheit, Bildung und Umweltqualität.",
      },
      {
        label: "Glücksforschung & eigenes Leitbild",
        short: "Lebenszufriedenheit & Sinn",
        metric: "Abnehmender Zusatznutzen hohen Einkommens",
        detail:
          "Die Glücksforschung zeigt: Sobald Grundbedürfnisse gedeckt sind, zählen soziale Beziehungen, Gesundheit, Sicherheit und Selbstbestimmung oft stärker für Zufriedenheit als weiteres Einkommen.",
      },
    ],
  },

  /* ---------------------------------------------------------------- VWL 2 */
  "vw5-gerechtigkeit": {
    title: "Drei Leitbilder einer gerechten Einkommens- und Vermögensverteilung",
    layout: "flow",
    parts: [
      {
        label: "Leistungsprinzip",
        short: "Einkommen nach Marktergebnis",
        metric: "Hoher Leistungsanreiz, aber Ungleichheit",
        detail:
          "Jeder erhält, was seine Leistung am Markt wert ist. Das setzt starke Anreize für Einsatz und Innovation, lässt aber Menschen ohne Markteinkommen (z. B. Krankheit, Pflege) ungeschützt.",
      },
      {
        label: "Bedarfsprinzip",
        short: "Absicherung nach Lebensbedarf",
        metric: "Soziale Sicherung & Existenzminimum",
        detail:
          "Ressourcen werden so verteilt, dass elementare Bedürfnisse (Wohnen, Gesundheit, Bildung, Familie) gedeckt sind. Es sichert Menschenwürde, erfordert aber Finanzierung durch Steuern und Beiträge.",
      },
      {
        label: "Gleichheitsprinzip",
        short: "Gleiche Anteile oder gleiche Chancen",
        metric: "Ergebnis- vs. Startchancengleichheit",
        detail:
          "Strikte Ergebnisgleichheit schwächt Leistungsanreize. In der Sozialen Marktwirtschaft steht daher vor allem Chancengleichheit (z. B. Zugang zu Bildung) kombiniert mit sozialem Ausgleich im Mittelpunkt.",
      },
    ],
  },
  "vw5-verteilungsmessung": {
    title: "Primär- vs. Sekundärverteilung: Lohnquote, Lorenz-Kurve und Gini",
    layout: "chart",
    chartShape: "lorenz",
    xAxis: "Kumulierter Anteil der Haushalte (%)",
    yAxis: "Kumulierter Einkommensanteil (%)",
    parts: [
      {
        label: "Primärverteilung & Lohnquote",
        short: "Markteinkommen vor Staat",
        metric: "Lohnquote = Arbeitnehmerentgelt / Volkseinkommen",
        detail:
          "Die Primärverteilung entsteht direkt am Markt aus Löhnen, Gewinnen und Vermögenseinkommen. Sie ist deutlich ungleicher als die Sekundärverteilung nach Steuern und Sozialtransfers.",
      },
      {
        label: "Lorenz-Kurve & Gleichverteilung",
        short: "Abstand zur 45°-Diagonale",
        metric: "Je bauchiger, desto ungleicher",
        detail:
          "Die 45°-Linie steht für völlige Gleichheit (20 % der Haushalte erhalten 20 % des Einkommens). Je weiter die Lorenz-Kurve nach unten durchhängt, desto stärker konzentrieren sich Einkommen oder Vermögen.",
      },
      {
        label: "Gini-Koeffizient (0 bis 1)",
        short: "G = Fläche A / (A + B) = 1 − 2·Fläche unter Kurve",
        metric: "0 = Gleichheit · 1 = maximale Ungleichheit",
        detail:
          "Der Gini-Koeffizient verdichtet die Lorenz-Kurve in einer Zahl zwischen 0 und 1. So lassen sich Primär- und Sekundärverteilung sowie Länder und Zeitpunkte systematisch vergleichen.",
      },
    ],
  },
  "vw5-umverteilung": {
    title: "Instrumente und Grenzen staatlicher Umverteilung im Spannungsfeld",
    layout: "bars",
    weights: [38, 32, 30],
    parts: [
      {
        label: "Steuer- & Sozialsystem",
        short: "Progressiver Tarif + Transfers",
        metric: "Leistungsfähigkeits- & Solidarprinzip",
        detail:
          "Höhere Einkommen zahlen prozentual mehr Einkommensteuer (Progression), während Sozialversicherungen und Transfers (z. B. Kindergeld, Wohngeld, Bürgergeld) niedrige Einkommen stützen.",
      },
      {
        label: "Effizienz & Leistungsanreize",
        short: "Abgabenlast & Transferentzug",
        metric: "Spannungsfeld Gerechtigkeit vs. Anreiz",
        detail:
          "Steigen Grenzsteuersätze oder fallen Transfers bei Mehrverdienst rasch weg, sinkt der Anreiz für Mehrarbeit oder Investitionen. Zudem droht Ausweichen in Schwarzarbeit.",
      },
      {
        label: "Finanzierbarkeit & Standortwettbewerb",
        short: "Demografie & internationaler Wettbewerb",
        metric: "Nachhaltige Staatsfinanzen sichern",
        detail:
          "Alternde Bevölkerung, hohe Staatsausgaben und internationale Mobilität von Kapital und Fachkräften setzen der Umverteilung Grenzen – Sozialpolitik braucht eine starke wirtschaftliche Basis.",
      },
    ],
  },

  /* ---------------------------------------------------------------- VWL 3 */
  "vw6-geldschoepfung": {
    title: "Geldschöpfung der Geschäftsbanken & Quantitätsgleichung (M · v = Y · P)",
    layout: "bars",
    weights: [100, 90, 81],
    parts: [
      {
        label: "Zentralbankgeld & Mindestreserve",
        short: "EZB steuert Basis & Reservesatz r",
        metric: "Beispiel: 1.000 € Einlage, r = 10 % → 100 € MR",
        detail:
          "Nur die Zentralbank schafft Zentralbankgeld (Bargeld und Bankguthaben bei der EZB). Geschäftsbanken müssen den Mindestreservesatz r bei der EZB hinterlegen; der Rest ist Überschussreserve.",
      },
      {
        label: "Multiple Buchgeldschöpfung",
        short: "Kreditvergabe schafft Giralgeld",
        metric: "Multiplikator m = 1 / r (hier 10)",
        detail:
          "Vergeben Banken Kredite aus der Überschussreserve und fließen die Beträge wieder als Einlagen zurück, entsteht über mehrere Runden ein Vielfaches an Buchgeld – begrenzt durch r, Bargeldabfluss und Kreditnachfrage.",
      },
      {
        label: "Quantitätsgleichung M · v = Y · P",
        short: "Geldmenge vs. Gütermenge → Preisniveau",
        metric: "Wächst M schneller als Y, droht Inflation",
        detail:
          "Steigt die Geldmenge M bei konstanter Umlaufgeschwindigkeit v stärker als das reale Güterangebot Y, erhöht sich das Preisniveau P (Inflation). Bleibt M hinter Y zurück, droht Deflation.",
      },
    ],
  },
  "vw6-geldwert": {
    title: "Warenkorb, Verbraucherpreisindex (VPI) und Folgen von Inflation & Deflation",
    layout: "flow",
    parts: [
      {
        label: "Warenkorb & VPI",
        short: "VPI = (Wert_t / Wert_Basis) · 100",
        metric: "Inflationsrate = prozentuale VPI-Änderung",
        detail:
          "Das Statistische Bundesamt misst die Preisentwicklung anhand eines repräsentativen Warenkorbs mit Ausgabengewichten. Die Inflationsrate gibt die Veränderung des VPI gegenüber dem Vorjahr in Prozent an.",
      },
      {
        label: "Folgen von Inflation (Geldentwertung)",
        short: "Kaufkraft sinkt · Sparer verlieren",
        metric: "Realzins ≈ Nominalzins − Inflationsrate",
        detail:
          "Liegt der Sparzins unter der Inflationsrate, schrumpft die reale Kaufkraft von Guthaben. Schuldner mit festen Nominalzinsen werden entlastet, während Haushalte mit fixen Einkommen Kaufkraft einbüßen.",
      },
      {
        label: "Folgen von Deflation (Preisverfall)",
        short: "Kaufzurückhaltung → Abwärtsspirale",
        metric: "Historische Krisen als Warnung",
        detail:
          "Fallen Preise auf breiter Front, verschieben Haushalte und Firmen Käufe in Erwartung noch niedrigerer Preise. Umsätze brechen ein, Gewinne und Beschäftigung sinken, und reale Schuldenlasten steigen.",
      },
    ],
  },
  "vw6-ezb-politik": {
    title: "Geldpolitische Instrumente der EZB: Ursache-Wirkungskette & Grenzen",
    layout: "flow",
    parts: [
      {
        label: "1. Instrumente der EZB",
        short: "Leitzins · Fazilitäten · Mindestreserve",
        metric: "Ziel: Preisstabilität (2 % mittelfristig)",
        detail:
          "Über Hauptrefinanzierungsgeschäfte (Leitzins), Einlage- und Spitzenrefinanzierungsfazilität sowie Mindestreserven steuert die EZB die Finanzierungsbedingungen der Geschäftsbanken im Euroraum.",
      },
      {
        label: "2. Expansiv vs. Restriktiv",
        short: "Zins ↓ bei Flaute · Zins ↑ bei Inflation",
        metric: "Wirkt über Kredite, Investitionen, Konsum",
        detail:
          "Niedrigere Zinsen verbilligen Kredite und regen Investitionen und Konsum an (expansiv). Höhere Zinsen bremsen Kreditnachfrage und Preisauftrieb, dämpfen aber kurzfristig auch die Konjunktur (restriktiv).",
      },
      {
        label: "3. Grenzen & Zielkonflikte",
        short: "Zeitverzögerung & ein Zins für alle",
        metric: "Angebotsschocks, Erwartungen, Heterogenität",
        detail:
          "Geldpolitik wirkt erst nach Monaten, kann Energie- oder Lieferkettenschocks nicht direkt beheben und muss mit einem einheitlichen Leitzins sehr unterschiedliche Euro-Länder steuern.",
      },
    ],
  },

  /* ---------------------------------------------------------------- VWL 4 */
  "vw7-globalisierung": {
    title: "Außenhandelsmotive (absolute & komparative Vorteile) und Globalisierung",
    layout: "flow",
    parts: [
      {
        label: "Absolute & komparative Vorteile",
        short: "Smith & Ricardo (Opportunitätskosten)",
        metric: "Handel lohnt selbst ohne absoluten Vorteil",
        detail:
          "Auch wenn ein Land beide Güter schneller herstellt, steigert Spezialisierung auf das Gut mit den geringeren Opportunitätskosten die gemeinsame Gesamtproduktion beider Länder.",
      },
      {
        label: "Chancen der Globalisierung",
        short: "Wachstum, Vielfalt, niedrigere Preise",
        metric: "Exportstärke & internationale Arbeitsteilung",
        detail:
          "Offene Märkte eröffnen deutschen Unternehmen globale Absatzmärkte, senken Produktionskosten durch Spezialisierung und erweitern das Warenangebot sowie technologischen Austausch.",
      },
      {
        label: "Risiken & Ungleichgewichte",
        short: "Lieferketten, Standortdruck, Klima",
        metric: "Abhängigkeiten & Sozial-/Umweltstandards",
        detail:
          "Störanfällige globale Lieferketten, ungleichgewichtige Handelsbilanzen, Druck auf Löhne und Umweltstandards sowie hohe Transportemissionen erfordern verantwortungsvolle globale Regeln.",
      },
    ],
  },
  "vw7-devisenmarkt": {
    title: "Devisenmarkt (Mengennotierung USD/Euro) und Wechselkurswirkungen",
    layout: "chart",
    chartShape: "supplyDemand",
    xAxis: "Menge an Euro (Mrd. €)",
    yAxis: "Wechselkurs e (USD je 1 €)",
    parts: [
      {
        label: "Angebot & Nachfrage nach Euro",
        short: "Exporte → Nachfrage · Importe → Angebot",
        metric: "Gleichgewichtskurs im Polypol",
        detail:
          "US-Käufer europäischer Exporte und Investoren fragen Euro nach; europäische Importeure und Reisende in die USA bieten Euro an. Der flexible Wechselkurs gleicht Angebot und Nachfrage aus.",
      },
      {
        label: "Aufwertung des Euro (e steigt)",
        short: "z. B. 1,05 → 1,15 USD/€",
        metric: "Importe billiger · Exporte in USA teurer",
        detail:
          "Erhält man mehr Dollar pro Euro, verbilligen sich US-Importe und USA-Reisen für Europäer. Gleichzeitig werden europäische Exportgüter in Dollar teurer, was den Absatz im Ausland dämpfen kann.",
      },
      {
        label: "Abwertung des Euro (e sinkt)",
        short: "z. B. 1,15 → 1,05 USD/€",
        metric: "Exporte wettbewerbsfähiger · Importe teurer",
        detail:
          "Sinkt der Euro-Kurs, werden europäische Produkte für US-Kunden günstiger (Exportimpuls). Dagegen verteuern sich Rohstoff- und Energieimporte in Dollar, was die Inflation antreiben kann.",
      },
    ],
  },
  "vw7-aussenwirtschaftspolitik": {
    title: "Freihandel vs. Protektionismus und internationale Organisationen",
    layout: "flow",
    parts: [
      {
        label: "Protektionistische Instrumente",
        short: "Zölle · Kontingente · nichttarifäre Hürden",
        metric: "Schutz junger Branchen vs. höhere Preise",
        detail:
          "Zölle verteuern Importe, Kontingente begrenzen Mengen, und strenge Normen wirken als nichttarifäre Handelshemmnisse. Sie schützen kurzfristig heimische Anbieter, bergen aber Gefahr von Gegenmaßnahmen.",
      },
      {
        label: "Multilaterale Regeln (WTO & IWF)",
        short: "Zollabbau · Streitschlichtung · Stabilität",
        metric: "Regelbasierter Welthandel",
        detail:
          "Die WTO setzt auf Meistbegünstigung, Zollabbau und Konfliktlösung im Welthandel; der IWF überwacht Währungsstabilität und vergibt bei Zahlungsbilanzkrisen Kredite an Mitgliedstaaten.",
      },
      {
        label: "Europäische Währungsunion (EWWU)",
        short: "Binnenmarkt & gemeinsame Währung",
        metric: "Kein Wechselkursrisiko im Euroraum",
        detail:
          "Binnenmarkt und Euro beseitigen Zölle und Wechselkursschwankungen zwischen Mitgliedstaaten, erfordern aber enge wirtschaftspolitische Abstimmung und gemeinsame Stabilitätsregeln.",
      },
    ],
  },
};

function wrapLines(text: string, maxChars: number, maxLines = 2): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  // If text still had remaining words, trim gracefully with ellipsis on last line
  const joined = lines.join(" ");
  if (joined.length < text.length && lines.length === maxLines) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > maxChars - 1 ? `${last.slice(0, maxChars - 1)}…` : `${last}…`;
  }
  return lines;
}

function svgTextLines(
  x: number,
  y: number,
  text: string,
  maxChars: number,
  lineHeight: number,
  attrs: string,
  maxLines = 2,
): string {
  const lines = wrapLines(text, maxChars, maxLines);
  return `<text x="${x}" y="${y}" ${attrs}>${lines
    .map((line, idx) => `<tspan x="${x}" dy="${idx === 0 ? 0 : lineHeight}">${esc(line)}</tspan>`)
    .join("")}</text>`;
}

function renderDiagramSvg(d: LessonDiagram): string {
  const [p0, p1, p2] = d.parts;
  const partAttr = (i: number) =>
    `class="diagram-part${i === 0 ? " is-active" : ""}" data-svg-part="${i}" tabindex="0" role="button" aria-label="${esc(d.parts[i].label)}"`;

  if (d.layout === "bars") {
    const [w0, w1, w2] = d.weights ?? [40, 35, 25];
    const maxW = Math.max(w0, w1, w2, 1);
    const barW = (w: number) => Math.max(36, Math.round((w / maxW) * 230));
    const ys = [36, 94, 152];
    const opacities = ["0.34", "0.56", "0.84"];
    return `<svg class="lesson-svg" viewBox="0 0 680 212" role="img" aria-label="${esc(d.title)}">
      <rect x="0" y="0" width="680" height="212" rx="10" fill="var(--soft)" stroke="var(--soft-line)"/>
      ${[p0, p1, p2]
        .map((p, i) => {
          const y = ys[i];
          const w = barW([w0, w1, w2][i]);
          return `<g ${partAttr(i)}>
            <rect class="part-box" x="18" y="${y - 10}" width="644" height="48" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/>
            <text x="32" y="${y + 10}" font-size="12" font-weight="700" fill="var(--green)">${esc(p.label)}</text>
            <text x="32" y="${y + 27}" font-size="10.5" fill="var(--muted)">${esc(p.metric ?? "")}</text>
            <rect x="304" y="${y}" width="230" height="24" rx="5" fill="var(--bar-track)"/>
            <rect x="304" y="${y}" width="${w}" height="24" rx="5" fill="var(--stage-accent)" fill-opacity="${opacities[i]}"/>
            <text x="646" y="${y + 16}" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">${esc(p.short)}</text>
          </g>`;
        })
        .join("")}
    </svg>`;
  }

  if (d.layout === "chart") {
    const shape = d.chartShape ?? "cross";
    let plotInner = "";
    if (shape === "lorenz") {
      plotInner = `
        <g ${partAttr(0)}>
          <line x1="26" y1="152" x2="296" y2="22" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.8"/>
          <text x="150" y="72" font-size="10" font-weight="700" fill="var(--muted)">Gleichverteilung (45°)</text>
        </g>
        <g ${partAttr(1)}>
          <path class="part-box" d="M26,152 Q188,148 296,22 L296,22 Z" fill="var(--stage-accent)" fill-opacity="0.18" stroke="none"/>
          <path d="M26,152 Q188,148 296,22" fill="none" stroke="var(--stage-accent)" stroke-width="2.8"/>
          <text x="195" y="136" font-size="10.5" font-weight="700" fill="var(--stage-accent)">Lorenz-Kurve</text>
        </g>
        <g ${partAttr(2)}>
          <circle class="part-box" cx="192" cy="96" r="13" fill="var(--surface)" stroke="var(--stage-accent)" stroke-width="1.8"/>
          <text x="192" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green)">Gini</text>
        </g>`;
    } else if (shape === "wave") {
      plotInner = `
        <line x1="26" y1="112" x2="296" y2="66" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="1.5"/>
        <text x="292" y="60" text-anchor="end" font-size="9.5" fill="var(--muted)">Trend</text>
        <g ${partAttr(0)}>
          <path d="M26,126 C55,126 75,68 112,56" fill="none" stroke="var(--accent)" stroke-width="2.8"/>
          <circle class="part-box" cx="72" cy="92" r="9" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>
          <text x="72" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">1</text>
        </g>
        <g ${partAttr(1)}>
          <path d="M112,56 C148,44 176,124 216,118" fill="none" stroke="var(--stage-accent)" stroke-width="2.8"/>
          <circle class="part-box" cx="136" cy="54" r="9" fill="var(--surface)" stroke="var(--stage-accent)" stroke-width="1.8"/>
          <text x="136" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green)">2</text>
        </g>
        <g ${partAttr(2)}>
          <path d="M216,118 C248,112 270,56 296,42" fill="none" stroke="var(--focus)" stroke-width="2.8"/>
          <circle class="part-box" cx="226" cy="116" r="9" fill="var(--surface)" stroke="var(--focus)" stroke-width="1.8"/>
          <text x="226" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="var(--focus)">3</text>
        </g>`;
    } else if (shape === "supplyDemand") {
      plotInner = `
        <g ${partAttr(0)}>
          <line x1="36" y1="30" x2="290" y2="140" stroke="var(--accent)" stroke-width="2.5"/>
          <line x1="36" y1="138" x2="290" y2="30" stroke="var(--stage-accent)" stroke-width="2.5"/>
          <circle class="part-box" cx="163" cy="84" r="10" fill="var(--surface)" stroke="var(--stage-accent)" stroke-width="2"/>
          <circle cx="163" cy="84" r="3.5" fill="var(--stage-accent)"/>
          <text x="288" y="25" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--stage-accent)">Angebot</text>
          <text x="288" y="148" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent)">Nachfrage</text>
        </g>
        <g ${partAttr(1)}>
          <line x1="163" y1="70" x2="163" y2="44" stroke="var(--accent)" stroke-width="2"/>
          <text x="163" y="39" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">2 · Aufwertung ↑</text>
        </g>
        <g ${partAttr(2)}>
          <line x1="163" y1="98" x2="163" y2="124" stroke="var(--focus)" stroke-width="2"/>
          <text x="163" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="var(--focus)">3 · Abwertung ↓</text>
        </g>`;
    } else if (shape === "marketEq") {
      plotInner = `
        <g ${partAttr(0)}>
          <polygon points="36,30 163,84 36,84" fill="var(--accent)" fill-opacity="0.14"/>
          <line x1="36" y1="30" x2="290" y2="140" stroke="var(--accent)" stroke-width="2.5"/>
          <text x="288" y="148" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent)">Nachfrage</text>
        </g>
        <g ${partAttr(1)}>
          <polygon points="36,138 163,84 36,84" fill="var(--stage-accent)" fill-opacity="0.14"/>
          <line x1="36" y1="138" x2="290" y2="30" stroke="var(--stage-accent)" stroke-width="2.5"/>
          <circle class="part-box" cx="163" cy="84" r="10" fill="var(--surface)" stroke="var(--stage-accent)" stroke-width="2"/>
          <circle cx="163" cy="84" r="3.5" fill="var(--stage-accent)"/>
          <text x="288" y="25" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--stage-accent)">Angebot</text>
        </g>
        <g ${partAttr(2)}>
          <line x1="26" y1="84" x2="163" y2="84" stroke="var(--focus)" stroke-dasharray="4 3" stroke-width="1.5"/>
          <line x1="163" y1="84" x2="163" y2="152" stroke="var(--focus)" stroke-dasharray="4 3" stroke-width="1.5"/>
          <text x="178" y="75" font-size="10" font-weight="700" fill="var(--green)">P* / Q*</text>
        </g>`;
    } else if (shape === "andler") {
      plotInner = `
        <g ${partAttr(0)}>
          <path d="M36,24 Q72,112 292,144" fill="none" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="2.2"/>
          <text x="42" y="42" font-size="9.5" font-weight="700" fill="var(--muted)">1 · Bestellkosten ↓</text>
        </g>
        <g ${partAttr(1)}>
          <path d="M40,22 Q115,92 152,82 Q215,66 292,38" fill="none" stroke="var(--stage-accent)" stroke-width="2.6"/>
          <circle class="part-box" cx="152" cy="82" r="10" fill="var(--surface)" stroke="var(--stage-accent)" stroke-width="2"/>
          <circle cx="152" cy="82" r="3.5" fill="var(--stage-accent)"/>
          <line x1="152" y1="82" x2="152" y2="152" stroke="var(--stage-accent)" stroke-dasharray="3 3" stroke-width="1.4"/>
          <text x="152" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="var(--green)">2 · Optimum</text>
        </g>
        <g ${partAttr(2)}>
          <line x1="26" y1="152" x2="292" y2="62" stroke="var(--accent)" stroke-width="2.3"/>
          <text x="290" y="54" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent)">3 · Lagerkosten ↑</text>
        </g>`;
    } else {
      plotInner = `
        <g ${partAttr(0)}>
          <polygon class="part-box" points="26,152 162,84 26,112" fill="var(--stage-accent)" fill-opacity="0.14" stroke="var(--stage-accent)" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="26" y1="112" x2="296" y2="48" stroke="var(--stage-accent)" stroke-width="2.4"/>
          <text x="36" y="102" font-size="10.5" font-weight="700" fill="var(--stage-accent)">1</text>
        </g>
        <g ${partAttr(1)}>
          <circle class="part-box" cx="162" cy="80" r="13" fill="var(--surface)" fill-opacity="0.92" stroke="var(--stage-accent)" stroke-width="2"/>
          <circle cx="162" cy="80" r="4" fill="var(--stage-accent)"/>
          <line x1="162" y1="80" x2="162" y2="152" stroke="var(--stage-accent)" stroke-dasharray="4 3" stroke-width="1.3"/>
          <text x="162" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--green)">2 · Schnittpunkt</text>
        </g>
        <g ${partAttr(2)}>
          <polygon class="part-box" points="162,80 296,18 296,48" fill="var(--accent)" fill-opacity="0.18" stroke="var(--accent)" stroke-dasharray="3 3" stroke-width="1"/>
          <line x1="26" y1="152" x2="296" y2="18" stroke="var(--accent)" stroke-width="2.4"/>
          <text x="278" y="36" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent)">3</text>
        </g>`;
    }
    return `<svg class="lesson-svg" viewBox="0 0 680 218" role="img" aria-label="${esc(d.title)}">
      <rect x="0" y="0" width="680" height="218" rx="10" fill="var(--soft)" stroke="var(--soft-line)"/>
      <g transform="translate(24, 18)">
        <line x1="26" y1="152" x2="310" y2="152" stroke="var(--muted)" stroke-width="1.5"/>
        <line x1="26" y1="152" x2="26" y2="14" stroke="var(--muted)" stroke-width="1.5"/>
        <text x="308" y="172" text-anchor="end" font-size="10.5" fill="var(--muted)">${esc(d.xAxis ?? "Menge / Zeit")}</text>
        <text x="30" y="11" font-size="10.5" fill="var(--muted)">${esc(d.yAxis ?? "Wert")}</text>
        ${plotInner}
      </g>
      ${[p0, p1, p2]
        .map((p, i) => {
          const y = 18 + i * 62;
          return `<g ${partAttr(i)}>
            <rect class="part-box" x="356" y="${y}" width="306" height="54" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="1.2"/>
            <circle cx="376" cy="${y + 27}" r="11" fill="var(--stage-accent)" fill-opacity="${i === 1 ? "0.85" : "0.22"}"/>
            <text x="376" y="${y + 31}" text-anchor="middle" font-size="11" font-weight="700" fill="${i === 1 ? "var(--on-accent)" : "var(--green)"}">${i + 1}</text>
            <text x="396" y="${y + 22}" font-size="11.5" font-weight="700" fill="var(--green)">${esc(p.label)}</text>
            <text x="396" y="${y + 39}" font-size="10.5" fill="var(--muted)">${esc(p.short)}</text>
          </g>`;
        })
        .join("")}
    </svg>`;
  }

  if (d.layout === "matrix") {
    return `<svg class="lesson-svg" viewBox="0 0 680 226" role="img" aria-label="${esc(d.title)}">
      <rect x="0" y="0" width="680" height="226" rx="10" fill="var(--soft)" stroke="var(--soft-line)"/>
      <text x="24" y="24" font-size="10.5" font-weight="700" fill="var(--muted)">↕ ${esc(d.yAxis ?? "Dimension A")}   ·   ↔ ${esc(d.xAxis ?? "Dimension B")}</text>
      ${[p0, p1, p2]
        .map((p, i) => {
          const x = 20 + i * 218;
          const opacities = ["0.18", "0.30", "0.42"];
          return `<g ${partAttr(i)}>
            <rect class="part-box" x="${x}" y="36" width="204" height="172" rx="9" fill="var(--surface)" stroke="var(--line)" stroke-width="1.3"/>
            <rect x="${x}" y="36" width="204" height="40" rx="9" fill="var(--stage-accent)" fill-opacity="${opacities[i]}"/>
            ${svgTextLines(x + 12, 52, `${i + 1} · ${p.label}`, 24, 14, 'font-size="11" font-weight="700" fill="var(--green)"', 2)}
            ${svgTextLines(x + 12, 98, p.short, 25, 15, 'font-size="11.5" font-weight="700" fill="var(--ink)"', 2)}
            ${svgTextLines(x + 12, 138, p.metric ?? "", 28, 14, 'font-size="10" fill="var(--muted)"', 2)}
            <text x="${x + 12}" y="192" font-size="10" font-weight="700" fill="var(--stage-accent)">Klicken für Erklärung →</text>
          </g>`;
        })
        .join("")}
    </svg>`;
  }

  // Default: "flow" — 3 connected process cards with arrows
  return `<svg class="lesson-svg" viewBox="0 0 680 220" role="img" aria-label="${esc(d.title)}">
    <rect x="0" y="0" width="680" height="220" rx="10" fill="var(--soft)" stroke="var(--soft-line)"/>
    <defs>
      <marker id="wb12-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 1 L8 5 L0 9 z" fill="var(--stage-accent)"/>
      </marker>
    </defs>
    <line x1="216" y1="110" x2="236" y2="110" stroke="var(--stage-accent)" stroke-width="2" marker-end="url(#wb12-arrow)"/>
    <line x1="442" y1="110" x2="462" y2="110" stroke="var(--stage-accent)" stroke-width="2" marker-end="url(#wb12-arrow)"/>
    ${[p0, p1, p2]
      .map((p, i) => {
        const x = 18 + i * 226;
        return `<g ${partAttr(i)}>
          <rect class="part-box" x="${x}" y="20" width="194" height="180" rx="9" fill="var(--surface)" stroke="var(--line)" stroke-width="1.3"/>
          <circle cx="${x + 22}" cy="44" r="12" fill="var(--stage-accent)" fill-opacity="${0.22 + i * 0.25}"/>
          <text x="${x + 22}" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="${i === 2 ? "var(--on-accent)" : "var(--green)"}">${i + 1}</text>
          ${svgTextLines(x + 40, 41, p.label, 19, 13, 'font-size="11" font-weight="700" fill="var(--green)"', 2)}
          ${svgTextLines(x + 14, 88, p.short, 24, 15, 'font-size="11.5" font-weight="700" fill="var(--ink)"', 2)}
          ${svgTextLines(x + 14, 128, p.metric ?? "", 27, 13, 'font-size="10" fill="var(--muted)"', 2)}
          <line x1="${x + 14}" y1="164" x2="${x + 180}" y2="164" stroke="var(--soft-line)" stroke-width="1"/>
          <text x="${x + 14}" y="184" font-size="10" font-weight="700" fill="var(--stage-accent)">Teil ${i + 1} erkunden</text>
        </g>`;
      })
      .join("")}
  </svg>`;
}

export function diagramHtml(lessonId: string): string {
  const d = LESSON_DIAGRAMS[lessonId];
  if (!d) return "";
  return `<section class="panel diagram-panel" aria-label="Interaktives Schaubild">
    <div class="eyebrow">${stepIconSvg("diagram")} Schaubild · Kernzusammenhang erkunden</div>
    <h3>${esc(d.title)}</h3>
    ${renderDiagramSvg(d)}
    <div class="diagram-tabs" role="tablist" aria-label="Teile des Schaubilds">
      ${d.parts
        .map(
          (p, i) =>
            `<button type="button" class="diagram-tab${i === 0 ? " is-active" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" data-diagram-tab="${i}">${i + 1}. ${esc(p.label)}</button>`,
        )
        .join("")}
    </div>
    <div id="diagram-detail" class="diagram-detail" aria-live="polite">
      <strong>${esc(d.parts[0].label)} (${esc(d.parts[0].short)}):</strong> ${esc(d.parts[0].detail)}
    </div>
  </section>`;
}

export function bindDiagram(lessonId: string) {
  const d = LESSON_DIAGRAMS[lessonId];
  if (!d) return;
  const detail = document.querySelector<HTMLElement>("#diagram-detail");
  if (!detail) return;
  const selectPart = (idx: number) => {
    const part = d.parts[idx];
    if (!part) return;
    document.querySelectorAll<HTMLElement>("[data-diagram-tab]").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === idx);
      btn.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    document.querySelectorAll<SVGElement>("[data-svg-part]").forEach((g) => {
      const pIdx = Number(g.getAttribute("data-svg-part"));
      g.classList.toggle("is-active", pIdx === idx);
    });
    detail.innerHTML = `<strong>${esc(part.label)} (${esc(part.short)}):</strong> ${esc(part.detail)}`;
  };
  document.querySelectorAll<HTMLElement>("[data-diagram-tab]").forEach((btn) => {
    btn.addEventListener("click", () => selectPart(Number(btn.dataset.diagramTab ?? 0)));
  });
  document.querySelectorAll<SVGElement>("[data-svg-part]").forEach((g) => {
    g.addEventListener("click", () => selectPart(Number(g.getAttribute("data-svg-part") ?? 0)));
    g.addEventListener("keydown", (e) => {
      const ke = e as KeyboardEvent;
      if (ke.key === "Enter" || ke.key === " ") {
        ke.preventDefault();
        selectPart(Number(g.getAttribute("data-svg-part") ?? 0));
      }
    });
  });
}
