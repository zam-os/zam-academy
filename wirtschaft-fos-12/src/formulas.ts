export interface FormulaGroup {
  stage: string;
  subject: "bwl" | "vwl";
  lb: number;
  entries: Array<{ term: string; formulas: string[]; note: string }>;
}

export const FORMULA_GROUPS: FormulaGroup[] = [
  {
    stage: "BWL 1 · Jahresabschluss und Bewertung",
    subject: "bwl",
    lb: 1,
    entries: [
      {
        term: "Anschaffungskosten (§ 255 Abs. 1 HGB)",
        formulas: [
          "AK = Anschaffungspreis (netto) − Rabatt − Skonto + Anschaffungsnebenkosten",
        ],
        note: "Ohne Umsatzsteuer bei Vorsteuerabzug; ohne nachträgliche Anschaffungskosten.",
      },
      {
        term: "Lineare Abschreibung (zeitanteilig)",
        formulas: [
          "Jahres-AfA = AK / Nutzungsdauer",
          "Zeitanteilige AfA = Jahres-AfA · (Monate / 12)",
        ],
        note: "Nutzungsmonate inklusive Anschaffungsmonat.",
      },
      {
        term: "Durchschnittswertverfahren (RHB) & Pensionsrückstellung",
        formulas: [
          "Ø Preis = Gesamtwert (AB + Zugänge) / Gesamtmenge",
          "Bilanzansatz RHB = Endbestand · min(Ø Preis; Marktpreis)",
        ],
        note: "RHB: strenges Niederstwertprinzip (§ 253 Abs. 4 HGB). Pensionsrückstellungen: abgezinster Erfüllungsbetrag (§ 253 Abs. 1–2 HGB, 10-Jahres-Durchschnittszins).",
      },
      {
        term: "Gesetzliche Rücklage (§ 150 Abs. 2 AktG)",
        formulas: [
          "Pflichteinstellung = 5 % · (Jahresüberschuss − Verlustvortrag)",
          "Obergrenze: gesetzliche Rücklage + Kapitalrücklage = 10 % · Grundkapital",
        ],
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
        formulas: [
          "kv = (K₂ − K₁) / (x₂ − x₁)",
          "Kf = K₁ − kv · x₁",
          "K(x) = Kf + kv · x",
        ],
        note: "Zerlegung der Gesamtkosten in variable Stückkosten und Fixkostenblock.",
      },
      {
        term: "Stückdeckungsbeitrag und Break-even",
        formulas: [
          "db = p − kv",
          "x_BEP = Kf / db",
          "U_BEP = x_BEP · p",
          "G(x) = db · x − Kf",
        ],
        note: "An der Gewinnschwellenmenge x_BEP deckt der Gesamtdeckungsbeitrag exakt die Fixkosten.",
      },
      {
        term: "Preisuntergrenzen (Zusatzauftrag)",
        formulas: [
          "PUG_kurz = kv (+ Kf_zusatz / x_zusatz)",
          "PUG_lang = kv + Kf / x_normal",
        ],
        note: "Annahme kurzfristig nur bei freier Kapazität und Preis > PUG_kurz.",
      },
      {
        term: "Kritische Menge (Make-or-Buy)",
        formulas: ["x_krit = Kf_Eigen / (p_Fremd − kv_Eigen)"],
        note: "Für x > x_krit ist Eigenfertigung günstiger, für x < x_krit Fremdbezug.",
      },
      {
        term: "Mehrstufiger Deckungsbeitrag",
        formulas: [
          "DB I = Umsatz − variable Kosten",
          "DB II = DB I − Erzeugnisfixkosten",
          "DB III = Σ DB II − Bereichsfixkosten",
          "Betriebsergebnis = DB III − Unternehmensfixkosten",
        ],
        note: "Ein negativer DB II signalisiert Prüfbedarf bei Preis, Kosten oder Einstellung.",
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
        formulas: [
          "AfA = (A₀ − R) / n",
          "Ø Kapital = (A₀ + R) / 2",
          "Zinsen = Ø Kapital · i",
        ],
        note: "Grundbausteine aller statischen Investitionsrechenverfahren.",
      },
      {
        term: "Rentabilität & Amortisationsdauer",
        formulas: [
          "Rentabilität = ((Gewinn + kalk. Zinsen) / Ø Kapital) · 100",
          "t_A = (A₀ − R) / (Gewinn + AfA)",
        ],
        note: "Gesamtkapitalrentabilität der Investition vor Zinsen; Amortisation t_A in Jahren.",
      },
      {
        term: "Kritische Auslastungsmenge (2 Anlagen)",
        formulas: ["x_krit = (Kf_B − Kf_A) / (kv_A − kv_B)"],
        note: "Schnittpunkt der Gesamtkostenfunktionen beider Investitionsalternativen.",
      },
      {
        term: "Annuitätendarlehen",
        formulas: [
          "Zinsen_t = Restschuld_(t−1) · i",
          "Tilgung_t = Annuität − Zinsen_t",
        ],
        note: "Gleichbleibende Jahresrate: Zinsanteil sinkt, Tilgungsanteil steigt.",
      },
      {
        term: "Ordentliche Kapitalerhöhung (AG)",
        formulas: [
          "Bezugsrecht B = (K_a − K_n) / (m/n + 1)",
          "Mischkurs K_m = K_a − B",
        ],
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
        formulas: [
          "Hohe Leistung, hohes Potenzial → Ausbauen (Stars)",
          "Niedrige Leistung, hohes Potenzial → Aufbauen (Fragezeichen)",
          "Hohe Leistung, niedriges Potenzial → Ernten (Arbeitspferde)",
          "Niedrige Leistung, niedriges Potenzial → Abbauen (Defizitkräfte)",
        ],
        note: "Achsen: aktuelle Leistung (waagerecht) und Entwicklungspotenzial (senkrecht).",
      },
      {
        term: "SMART-Zielformulierung & Locke/Latham",
        formulas: ["Spezifisch | Messbar | Attraktiv/Akzeptiert | Realistisch | Terminiert"],
        note: "Klare, herausfordernde Ziele mit Rückmeldung steigern Leistung und Motivation.",
      },
      {
        term: "Verhaltensgitter (Blake & Mouton)",
        formulas: [
          "1/1 Überleben | 9/1 Befehl-Gehorsam | 1/9 Glacéhandschuh",
          "5/5 Organisation | 9/9 Teammanagement",
        ],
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
        formulas: ["BIP = C + G + I + (X − M)"],
        note: "Privater Konsum C, Staatskonsum G, Investitionen I und Außenbeitrag (Exporte X − Importe M).",
      },
      {
        term: "Reales BIP & Wachstumsrate",
        formulas: [
          "BIP_real = (BIP_nominal / Preisindex) · 100",
          "Wachstumsrate g = ((BIP_t − BIP_(t−1)) / BIP_(t−1)) · 100",
        ],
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
        formulas: [
          "Lohnquote = (Arbeitnehmerentgelt / Volkseinkommen) · 100",
          "Gewinnquote = 100 % − Lohnquote",
        ],
        note: "Kennzahlen der funktionellen Primärverteilung.",
      },
      {
        term: "Gini-Koeffizient (aus Lorenz-Kurve)",
        formulas: ["G = 1 − 2 · Fläche unter der Lorenz-Kurve"],
        note: "0 = völlige Gleichheit; theoretische Obergrenze gegen 1 (bei 5 gleich großen Quintilen max. 0,800).",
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
        formulas: [
          "Multiplikator m = 1 / r",
          "Max. zusätzliches Buchgeld = Überschussreserve / r",
          "Quantitätsgleichung: M · v = Y · P",
        ],
        note: "Mindestreservesatz r als Dezimalzahl (z. B. 10 % → r = 0,10).",
      },
      {
        term: "Verbraucherpreisindex & Inflationsrate",
        formulas: [
          "VPI = (Warenkorb_t / Warenkorb_Basis) · 100",
          "π = ((VPI_t − VPI_(t−1)) / VPI_(t−1)) · 100",
          "Realzins näherungsweise: i_real ≈ i_nominal − π",
        ],
        note: "Steigt die Inflationsrate über den Nominalzins, sinkt die reale Kaufkraft.",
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
        formulas: ["Opportunitätskosten Gut 1 = Arbeitszeit Gut 1 / Arbeitszeit Gut 2"],
        note: "Jedes Land spezialisiert sich auf das Gut mit den geringeren Opportunitätskosten.",
      },
      {
        term: "Devisenmarkt (Mengennotierung USD/Euro)",
        formulas: [
          "Exportpreis in USD = Preis_Euro · Kurs",
          "Importpreis in Euro = Preis_USD / Kurs",
        ],
        note: "Steigender Kurs (z. B. 1,05 → 1,15 USD/€) = Aufwertung des Euro (Exporte teurer, Importe billiger).",
      },
    ],
  },
];
