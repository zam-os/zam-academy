export interface FormulaGroup {
  stage: string;
  subject: "bwl" | "vwl";
  lb: number;
  entries: Array<{ term: string; formulas: string[]; note: string }>;
}

export const FORMULA_GROUPS: FormulaGroup[] = [
  {
    stage: "BWL 1 · Unternehmen und Ziele",
    subject: "bwl",
    lb: 1,
    entries: [
      {
        term: "Produktionsfaktoren (Gutenberg)",
        formulas: [
          "Elementarfaktoren: ausführende Arbeit, Betriebsmittel, Werkstoffe (RHB + Fremdbauteile)",
          "Dispositiver Faktor: Unternehmensführung (Planen, Organisieren, Kontrollieren)",
        ],
        note: "Grundfunktionen (Material, Produktion, Absatz) und Querschnittsfunktionen wirken im Organigramm zusammen.",
      },
      {
        term: "Unternehmensziele, SMART & ESRS",
        formulas: [
          "SMART: Spezifisch | Messbar | Attraktiv | Realistisch | Terminiert",
          "Zielbeziehungen: Harmonie (+/+), Konflikt (+/−), Indifferenz (+/0)",
        ],
        note: "Nachhaltigkeitsberichterstattung (ESRS) verlangt die doppelte Wesentlichkeitsanalyse (Wirkung & Risiko).",
      },
    ],
  },
  {
    stage: "BWL 2 · Material beschaffen",
    subject: "bwl",
    lb: 2,
    entries: [
      {
        term: "Einfache Bezugskalkulation",
        formulas: [
          "Zieleinkaufspreis = Listeneinkaufspreis − Rabatt",
          "Bareinkaufspreis = Zieleinkaufspreis − Skonto",
          "Einstandspreis = Bareinkaufspreis + Bezugskosten",
        ],
        note: "Der Einstandspreis macht Lieferantenangebote vergleichbar.",
      },
      {
        term: "Optimale Bestellmenge (Andler) & Nutzwert",
        formulas: [
          "x_opt = √((200 · Jahresbedarf · Bestellkosten) / (Einstandspreis · Lagerhaltungssatz))",
          "Nutzwert = Σ (Punkte · Gewicht in % / 100)",
        ],
        note: "Im Optimum sind Bestell- und Lagerhaltungskosten pro Jahr gleich groß.",
      },
      {
        term: "Lagerkennzahlen (360 Tage)",
        formulas: [
          "Ø Lagerbestand = (Anfangsbestand + Endbestand) / 2",
          "Lagerumschlag = Jahresverbrauch / Ø Lagerbestand",
          "Ø Lagerdauer = (Ø Lagerbestand · 360) / Jahresverbrauch (= 360 / ungerundeter Umschlag)",
        ],
        note: "Höherer Umschlag und kürzere Lagerdauer senken die Kapitalbindung.",
      },
    ],
  },
  {
    stage: "BWL 3 · Jahresabschluss und Bewertung",
    subject: "bwl",
    lb: 3,
    entries: [
      {
        term: "Bilanzgleichung & GuV im Umsatzkostenverfahren",
        formulas: [
          "Summe Aktiva (AV + UV) = Summe Passiva (EK + FK)",
          "Bruttoergebnis = Umsatzerlöse − Herstellungskosten",
          "Jahresüberschuss = Betriebsergebnis +/− Finanzergebnis − Steuern",
        ],
        note: "Aktivseite grob nach zunehmender Liquidität, Passivseite nach zunehmender Fristigkeit (§§ 266, 275 HGB).",
      },
      {
        term: "Anschaffungskosten & lineare AfA (§§ 255, 253 HGB)",
        formulas: [
          "AK = Anschaffungspreis (netto) − Rabatt − Skonto + Anschaffungsnebenkosten",
          "Zeitanteilige AfA = (AK / Nutzungsdauer) · (Monate / 12)",
        ],
        note: "Ohne abziehbare Vorsteuer; ohne nachträgliche Anschaffungskosten; inklusive Anschaffungsmonat.",
      },
      {
        term: "Durchschnittswertverfahren (RHB) & Pensionsrückstellung",
        formulas: [
          "Ø Preis = Gesamtwert (AB + Zugänge) / Gesamtmenge",
          "Bilanzansatz RHB = Endbestand · min(Ø Preis; Marktpreis)",
        ],
        note: "RHB: strenges Niederstwertprinzip (§ 253 Abs. 4 HGB). Pensionsrückstellungen: abgezinster Erfüllungsbetrag (§ 253 Abs. 1–2 HGB).",
      },
      {
        term: "Ergebnisverwendung der AG (§§ 150, 58 AktG)",
        formulas: [
          "Gesetzliche Rücklage = 5 % · (JÜ − Verlustvortrag) bis 10 % des Grundkapitals",
          "Andere Gewinnrücklagen (Vorstand/AR) ≤ 50 % des verbleibenden JÜ",
        ],
        note: "Eigenkapital sinkt erst durch die Dividendenausschüttung (vollständige Verwendung).",
      },
    ],
  },
  {
    stage: "BWL 4 · Vollkostenrechnung",
    subject: "bwl",
    lb: 4,
    entries: [
      {
        term: "BAB-Zuschlagssätze & Maschinenstundensatz",
        formulas: [
          "Zuschlagssatz = (Gemeinkosten / Bezugsgröße) · 100",
          "Kalk. AfA = WBW / ND",
          "Kalk. Zinsen = (WBW / 2) · i",
          "Maschinenstundensatz = Summe Maschinenkosten / Laufstunden",
        ],
        note: "Bezugsgrößen: MGK/MEK, FGK/FEK, VwGK und VtGK jeweils auf Herstellkosten.",
      },
      {
        term: "Kostenabweichung & Angebotskalkulation",
        formulas: [
          "Sollgemeinkosten = Bezugsgröße · (Zuschlagssatz / 100)",
          "Abweichung = Istgemeinkosten − Normalgemeinkosten",
          "Zielpreis = Barverkaufspreis · 100 / (100 − Skonto)",
          "Listenverkaufspreis = Zielpreis · 100 / (100 − Rabatt)",
        ],
        note: "Ist > Normal = Unterdeckung; Skonto und Rabatt werden vorwärts im Hundert aufgeschlagen.",
      },
    ],
  },
  {
    stage: "BWL 5 · Teilkostenrechnung",
    subject: "bwl",
    lb: 5,
    entries: [
      {
        term: "Kostenaufspaltung & Break-even",
        formulas: [
          "kv = (K₂ − K₁) / (x₂ − x₁)",
          "Kf = K₁ − kv · x₁",
          "db = p − kv",
          "x_BEP = Kf / db",
        ],
        note: "An der Gewinnschwelle x_BEP deckt der Gesamtdeckungsbeitrag exakt die Fixkosten.",
      },
      {
        term: "Preisuntergrenzen & Make-or-Buy",
        formulas: [
          "PUG_kurz = kv (+ Kf_zusatz / x_zusatz)",
          "PUG_lang = kv + Kf / x_normal",
          "x_krit = Kf_Eigen / (p_Fremd − kv_Eigen)",
        ],
        note: "Zusatzauftrag kurzfristig annehmen bei freier Kapazität und Preis > PUG_kurz; Eigenfertigung lohnt ab x > x_krit.",
      },
      {
        term: "Mehrstufiger Deckungsbeitrag",
        formulas: [
          "DB I = Umsatz − variable Kosten",
          "DB II = DB I − Erzeugnisfixkosten",
          "DB III = Σ DB II − Bereichsfixkosten",
          "Betriebsergebnis = DB III − Unternehmensfixkosten",
        ],
        note: "Ein negativer DB II signalisiert Prüfbedarf bei Preis, Kosten oder Elimination.",
      },
    ],
  },
  {
    stage: "BWL 6 · Investition und Finanzierung",
    subject: "bwl",
    lb: 6,
    entries: [
      {
        term: "Statische Investitionsrechnung",
        formulas: [
          "AfA = (A₀ − R) / n",
          "Ø Kapital = (A₀ + R) / 2",
          "Rentabilität = ((Gewinn + kalk. Zinsen) / Ø Kapital) · 100",
          "t_A = (A₀ − R) / (Gewinn + AfA)",
        ],
        note: "Gesamtkapitalrentabilität der Investition vor Zinsen; kritische Menge x_krit = (Kf_B − Kf_A) / (kv_A − kv_B).",
      },
      {
        term: "Annuitätendarlehen & Kapitalerhöhung (AG)",
        formulas: [
          "Zinsen_t = Restschuld_(t−1) · i",
          "Tilgung_t = Annuität − Zinsen_t",
          "Bezugsrecht B = (K_a − K_n) / (m/n + 1)",
          "Mischkurs K_m = K_a − B",
        ],
        note: "Beim Annuitätendarlehen sinken Zinsen und steigen Tilgungen; m/n = alte / junge Aktien.",
      },
    ],
  },
  {
    stage: "BWL 7 · Personal führen und entwickeln",
    subject: "bwl",
    lb: 7,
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
    stage: "VWL 1 · Ökonomisches Denken",
    subject: "vwl",
    lb: 1,
    entries: [
      {
        term: "Opportunitätskosten & ökonomisches Prinzip",
        formulas: [
          "Opportunitätskosten = Nutzen der besten nicht gewählten Alternative",
          "Maximalprinzip (fester Einsatz) vs. Minimalprinzip (festes Ziel)",
        ],
        note: "Soziale Marktwirtschaft verbindet Wettbewerb mit sozialem Ausgleich und Nachhaltigkeit.",
      },
    ],
  },
  {
    stage: "VWL 2 · Vollkommener Markt",
    subject: "vwl",
    lb: 2,
    entries: [
      {
        term: "Elastizitäten",
        formulas: [
          "Preiselastizität ε = ΔQ (%) / ΔP (%)",
          "Einkommenselastizität = ΔQ (%) / ΔY (%)",
        ],
        note: "Einkommenselastizität > 0: superiores Gut; < 0: inferiores Gut.",
      },
      {
        term: "Marktgleichgewicht & Renten",
        formulas: [
          "Qd = a − b · P und Qs = −c + d · P",
          "P* = (a + c) / (b + d)",
          "KR = 0,5 · Q* · (P_max − P*)",
          "PR = 0,5 · Q* · (P* − P_min)",
        ],
        note: "Im Gleichgewicht ist der Markt geräumt und die Summe aus KR und PR maximal.",
      },
    ],
  },
  {
    stage: "VWL 3 · Unvollkommener Markt",
    subject: "vwl",
    lb: 3,
    entries: [
      {
        term: "Staatliche Preisgrenzen & Wettbewerb",
        formulas: [
          "Höchstpreis (P < P*) → Nachfrageüberhang (Mangel)",
          "Mindestpreis (P > P*) → Angebotsüberhang (Überschuss)",
        ],
        note: "Marktkonforme Eingriffe (Steuern, Subventionen) belassen die Preisbildung; § 1 GWB verbietet Kartelle.",
      },
    ],
  },
  {
    stage: "VWL 4 · Wirtschaftswachstum",
    subject: "vwl",
    lb: 4,
    entries: [
      {
        term: "BIP (Verwendungsrechnung), reales BIP & Wachstum",
        formulas: [
          "BIP = C + G + I + (X − M)",
          "BIP_real = (BIP_nominal / Preisindex) · 100",
          "Wachstumsrate g = ((BIP_t − BIP_(t−1)) / BIP_(t−1)) · 100",
        ],
        note: "Preisbereinigung trennt echtes Mengenwachstum von Preissteigerungen.",
      },
    ],
  },
  {
    stage: "VWL 5 · Einkommen und Vermögen",
    subject: "vwl",
    lb: 5,
    entries: [
      {
        term: "Lohnquote & Gini-Koeffizient",
        formulas: [
          "Lohnquote = (Arbeitnehmerentgelt / Volkseinkommen) · 100",
          "G = 1 − 2 · Fläche unter der Lorenz-Kurve",
        ],
        note: "0 = völlige Gleichheit; theoretische Obergrenze gegen 1 (bei 5 Quintilen max. 0,800).",
      },
    ],
  },
  {
    stage: "VWL 6 · Geldpolitik und Preisniveau",
    subject: "vwl",
    lb: 6,
    entries: [
      {
        term: "Geldschöpfung, VPI & Inflation",
        formulas: [
          "Multiplikator m = 1 / r",
          "Quantitätsgleichung: M · v = Y · P",
          "VPI = (Warenkorb_t / Warenkorb_Basis) · 100",
          "π = ((VPI_t − VPI_(t−1)) / VPI_(t−1)) · 100",
        ],
        note: "Realzins näherungsweise i_real ≈ i_nominal − π.",
      },
    ],
  },
  {
    stage: "VWL 7 · Internationale Verflechtungen",
    subject: "vwl",
    lb: 7,
    entries: [
      {
        term: "Ricardo (Opportunitätskosten) & Devisenmarkt",
        formulas: [
          "Opportunitätskosten Gut 1 = Arbeitszeit Gut 1 / Arbeitszeit Gut 2",
          "Exportpreis in USD = Preis_Euro · Kurs",
          "Importpreis in Euro = Preis_USD / Kurs",
        ],
        note: "Steigender Kurs (Mengennotierung USD/€) = Euro-Aufwertung (Exporte teurer, Importe billiger).",
      },
    ],
  },
];
