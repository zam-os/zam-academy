export interface FormulaGroup {
  stage: string;
  subject: "bwl" | "vwl";
  lb: number;
  entries: Array<{ term: string; formula: string; note: string }>;
}

export const FORMULA_GROUPS: FormulaGroup[] = [
  {
    stage: "BWL 1 · Jahresabschluss und Bewertung",
    subject: "bwl",
    lb: 1,
    entries: [
      {
        term: "Anschaffungskosten (§ 255 Abs. 1 HGB)",
        formula: "AK = Anschaffungspreis (netto) − Rabatt − Skonto + Anschaffungsnebenkosten",
        note: "Ohne Umsatzsteuer bei Vorsteuerabzug; ohne nachträgliche Anschaffungskosten.",
      },
      {
        term: "Lineare Abschreibung (zeitanteilig)",
        formula: "Jahres-AfA = AK / Nutzungsdauer · Zeitanteilig = Jahres-AfA · (Monate / 12)",
        note: "Nutzungsmonate inklusive Anschaffungsmonat.",
      },
      {
        term: "Durchschnittswertverfahren (RHB)",
        formula: "Ø Preis = Gesamtwert (AB + Zugänge) / Gesamtmenge · Vergleich mit Marktpreis",
        note: "Strenges Niederstwertprinzip im Umlaufvermögen (§ 253 Abs. 4 HGB).",
      },
      {
        term: "Gesetzliche Rücklage (§ 150 Abs. 2 AktG)",
        formula: "5 % von (Jahresüberschuss − Verlustvortrag), bis (ges. RL + Kapital-RL) = 10 % GK",
        note: "Andere Gewinnrücklagen durch Vorstand/AR höchstens 50 % des verbleibenden JÜ (§ 58 Abs. 2 AktG).",
      },
    ],
  },
  {
    stage: "BWL 2 · Teilkostenrechnung",
    subject: "bwl",
    lb: 2,
    entries: [
      {
        term: "Kostenaufspaltung (Differenzenquotient)",
        formula: "kv = (K₂ − K₁) / (x₂ − x₁) · Kf = K₁ − kv · x₁",
        note: "Gesamtkostenfunktion: K(x) = Kf + kv · x.",
      },
      {
        term: "Stückdeckungsbeitrag und Break-even",
        formula: "db = p − kv · x_BEP = Kf / db · U_BEP = x_BEP · p",
        note: "Gewinn: G(x) = db · x − Kf.",
      },
      {
        term: "Preisuntergrenzen (Zusatzauftrag)",
        formula: "PUG_kurz = kv (+ Kf_zusatz / x_zusatz) · PUG_lang = kv + Kf / x_normal",
        note: "Annahme kurzfristig nur bei freier Kapazität und Preis > PUG_kurz.",
      },
      {
        term: "Kritische Menge (Make-or-Buy)",
        formula: "x_krit = Kf_Eigen / (p_Fremd − kv_Eigen)",
        note: "Für x > x_krit ist Eigenfertigung günstiger, für x < x_krit Fremdbezug.",
      },
      {
        term: "Mehrstufiger Deckungsbeitrag",
        formula: "Umsatz − Kv = DB I · DB I − Erzeugnisfixkosten = DB II · Σ DB II − Bereichsfixkosten = DB III",
        note: "DB III − Unternehmensfixkosten = Betriebsergebnis.",
      },
    ],
  },
  {
    stage: "BWL 3 · Investition und Finanzierung",
    subject: "bwl",
    lb: 3,
    entries: [
      {
        term: "Kalkulatorische Abschreibung & Zinsen",
        formula: "AfA = (A₀ − R) / n · Ø Kapital = (A₀ + R) / 2 · Zinsen = Ø Kapital · i",
        note: "Grundbausteine aller statischen Investitionsrechenverfahren.",
      },
      {
        term: "Rentabilität & Amortisationsdauer",
        formula: "Rentabilität = (Gewinn + kalk. Zinsen) / Ø Kapital · 100 · t_A = (A₀ − R) / (Gewinn + AfA)",
        note: "Gesamtkapitalrentabilität der Investition vor Zinsen; Amortisation in Jahren.",
      },
      {
        term: "Kritische Auslastungsmenge (2 Anlagen)",
        formula: "x_krit = (Kf_B − Kf_A) / (kv_A − kv_B)",
        note: "Schnittpunkt der Gesamtkostenfunktionen beider Investitionsalternativen.",
      },
      {
        term: "Annuitätendarlehen",
        formula: "Zinsen_t = Restschuld_(t−1) · i · Tilgung_t = Annuität − Zinsen_t",
        note: "Gleichbleibende Jahresrate: Zinsanteil sinkt, Tilgungsanteil steigt.",
      },
      {
        term: "Ordentliche Kapitalerhöhung (AG)",
        formula: "Bezugsrecht B = (K_a − K_n) / (m/n + 1) · Mischkurs K_m = K_a − B",
        note: "m/n = alte Aktien / junge Aktien; Emissionserlös = junge Aktien · Ausgabekurs K_n.",
      },
    ],
  },
  {
    stage: "BWL 4 · Personal führen und entwickeln",
    subject: "bwl",
    lb: 4,
    entries: [
      {
        term: "Personalportfolio (4 Normstrategien)",
        formula: "Hoch/Hoch: Ausbauen · Niedrig/Hoch: Aufbauen · Hoch/Niedrig: Ernten · Niedrig/Niedrig: Abbauen",
        note: "Achsen: aktuelle Leistung (waagerecht) und Entwicklungspotenzial (senkrecht).",
      },
      {
        term: "SMART-Zielformulierung & Locke/Latham",
        formula: "Spezifisch · Messbar · Attraktiv/Akzeptiert · Realistisch · Terminiert",
        note: "Klare, herausfordernde Ziele mit Rückmeldung steigern Leistung und Motivation.",
      },
      {
        term: "Verhaltensgitter (Blake & Mouton)",
        formula: "1/1 Überleben · 9/1 Befehl-Gehorsam · 1/9 Glacéhandschuh · 5/5 Organisation · 9/9 Team",
        note: "Erste Ziffer = Sachorientierung (1–9), zweite Ziffer = Mitarbeiterorientierung (1–9).",
      },
    ],
  },
  {
    stage: "VWL 1 · Wirtschaftswachstum",
    subject: "vwl",
    lb: 1,
    entries: [
      {
        term: "BIP nach Verwendungsrechnung",
        formula: "BIP = C (privater Konsum) + G (Staatskonsum) + I (Investitionen) + (X − M)",
        note: "Außenbeitrag = Exporte X − Importe M.",
      },
      {
        term: "Reales BIP & Wachstumsrate",
        formula: "BIP_real = (BIP_nominal / Preisindex) · 100 · g = ((BIP_t − BIP_(t−1)) / BIP_(t−1)) · 100",
        note: "Preisbereinigung trennt Mengenwachstum von Preissteigerungen.",
      },
    ],
  },
  {
    stage: "VWL 2 · Einkommen und Vermögen",
    subject: "vwl",
    lb: 2,
    entries: [
      {
        term: "Lohnquote und Gewinnquote",
        formula: "Lohnquote = (Arbeitnehmerentgelt / Volkseinkommen) · 100 · Gewinnquote = 100 % − Lohnquote",
        note: "Kennzahlen der funktionellen Primärverteilung.",
      },
      {
        term: "Gini-Koeffizient (aus Lorenz-Kurve)",
        formula: "G = 1 − 2 · Fläche unter der Lorenz-Kurve (0 = völlige Gleichheit, 1 = maximale Ungleichheit)",
        note: "Berechnung über kumulierte Einkommensanteile gleicher Bevölkerungsgruppen.",
      },
    ],
  },
  {
    stage: "VWL 3 · Geldpolitik und Preisniveau",
    subject: "vwl",
    lb: 3,
    entries: [
      {
        term: "Geldschöpfungsmultiplikator & Quantitätsgleichung",
        formula: "m = 1 / r · max. zusätzliches Buchgeld = Überschussreserve / r · M · v = Y · P",
        note: "Mindestreservesatz r als Dezimalzahl (z. B. 10 % → r = 0,10).",
      },
      {
        term: "Verbraucherpreisindex & Inflationsrate",
        formula: "VPI = (Warenkorb_t / Warenkorb_Basis) · 100 · π = ((VPI_t − VPI_(t−1)) / VPI_(t−1)) · 100",
        note: "Realzins näherungsweise: i_real ≈ i_nominal − π.",
      },
    ],
  },
  {
    stage: "VWL 4 · Internationale Verflechtungen",
    subject: "vwl",
    lb: 4,
    entries: [
      {
        term: "Opportunitätskosten (Ricardo)",
        formula: "Opportunitätskosten von Gut 1 = Arbeitszeit Gut 1 / Arbeitszeit Gut 2",
        note: "Jedes Land spezialisiert sich auf das Gut mit den geringeren Opportunitätskosten.",
      },
      {
        term: "Devisenmarkt (Mengennotierung USD/Euro)",
        formula: "Exportpreis in USD = Preis_Euro · Kurs · Importpreis in Euro = Preis_USD / Kurs",
        note: "Steigender Kurs (z. B. 1,05 → 1,15 USD/€) = Aufwertung des Euro (Exporte teurer, Importe billiger).",
      },
    ],
  },
];
