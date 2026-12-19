import {
  arrow,
  checkLine,
  coins,
  type ConceptFigure,
  factory,
  gear,
  lines,
  pill,
  triptych,
} from "./draw";

const P = (x0: number, y: number, text: string, cls = "v-pill", h = 30): string =>
  pill(x0 + 16, y, 192, h, text, cls, "micro");
const N = (x0: number, y: number, text: string): string => lines(x0 + 112, y, text, "micro");
const down = (x0: number, y: number): string => arrow(x0 + 112, y, x0 + 112, y + 14);

export const LB3_FIGURES: Record<string, ConceptFigure> = {
  "wi-region-unternehmen": {
    title: "Unternehmen der Region in der Zusammenschau",
    question: "Wovon lebt die Region, und wie abhängig ist sie?",
    alt: "Drei Felder: Merkmale der Zusammenschau, 4.000 Beschäftigte aus zwei Groß-, zehn mittleren und 200 kleinen Betrieben, Anteil der Großunternehmen 50 %.",
    caption: "2 · 1.000 + 10 · 100 + 200 · 5 = 4.000; Groß 2.000 : 4.000 · 100 = 50 %.",
    parts: [
      { label: "Merkmale", note: "Branche, Rechtsform, Beschäftigte, Produkte und Ausbildungsangebote plus Infrastruktur." },
      { label: "Beschäftigte", note: "2 Großunternehmen je 1.000, 10 mittlere je 100, 200 kleine je 5 ergeben 4.000 Beschäftigte." },
      { label: "Abhängigkeit", note: "Die Großunternehmen stellen 50 % der Arbeitsplätze – die Region hängt an wenigen Betrieben." },
    ],
    draw: () =>
      triptych([
        ["Zusammenschau", (x) => `${factory(x + 112, 84, 0.85)}${P(x, 128, "Branche · Rechtsform", "v-blue-fill")}${P(x, 164, "Beschäftigte · Produkte", "v-teal-fill")}${P(x, 200, "Ausbildung · Infrastruktur", "v-gold-fill")}`],
        ["Beschäftigte", (x) => `${P(x, 62, "2 · 1.000 = 2.000", "v-blue-fill")}${P(x, 98, "10 · 100 = 1.000", "v-teal-fill")}${P(x, 134, "200 · 5 = 1.000", "v-gold-fill")}${down(x, 168)}${P(x, 186, "= 4.000 Beschäftigte", "v-green-fill")}`],
        ["Anteil Groß", (x) => `${P(x, 80, "2.000 : 4.000 · 100", "v-blue-fill")}${down(x, 114)}${P(x, 132, "= 50 %", "v-orange-fill")}${N(x, 200, "die Hälfte hängt an\nzwei Betrieben")}`],
      ]),
  },

  "wi-standortfaktoren": {
    title: "Standortfaktoren: hart, weich und gewichtet",
    question: "Warum gewinnt je nach Gewichtung ein anderer Standort?",
    alt: "Drei Felder: harte und weiche Faktoren, Nutzwert A 4,2 und B 3,6 bei Gewichtung 40/30/20/10, bei anderer Gewichtung gewinnt B mit 4,6.",
    caption: "A: 5·0,4 + 5·0,3 + 2·0,2 + 3·0,1 = 4,2; B 3,6. Mit Flächenkosten 50 % gewinnt B 4,6.",
    parts: [
      { label: "Hart und weich", note: "Hart: Verkehr, Flächen, Fachkräfte, Abgaben. Weich: Image, Freizeit, Kultur, Wohnqualität." },
      { label: "Nutzwert", note: "Punkte mal Gewicht ergeben A 4,2 und B 3,6; bei dieser Gewichtung gewinnt die Stadt." },
      { label: "Andere Gewichtung", note: "Gewichtet ein Betrieb die Flächenkosten mit 50 %, gewinnt das Land mit 4,6 gegen 2,9." },
    ],
    draw: () =>
      triptych([
        ["Faktoren", (x) => `${P(x, 66, "hart: Verkehr, Flächen", "v-blue-fill")}${P(x, 102, "hart: Fachkräfte, Abgaben", "v-blue-fill")}${P(x, 138, "weich: Image, Freizeit", "v-teal-fill")}${P(x, 174, "weich: Kultur, Wohnen", "v-teal-fill")}`],
        ["Nutzwert", (x) => `${P(x, 66, "A: 4,2 Punkte", "v-green-fill")}${P(x, 102, "B: 3,6 Punkte", "v-blue-fill")}${N(x, 160, "Gewichtung\n40 / 30 / 20 / 10 %")}${N(x, 216, "A (Stadt) gewinnt")}`],
        ["Andere Sicht", (x) => `${P(x, 80, "Flächenkosten 50 %", "v-gold-fill")}${down(x, 114)}${P(x, 132, "B: 4,6 · A: 2,9", "v-green-fill")}${N(x, 200, "B (Land) gewinnt")}`],
      ]),
  },

  "wi-strukturwandel": {
    title: "Strukturwandel im Früher-Heute-Vergleich",
    question: "Welche Branchen schrumpfen, welche wachsen – und warum?",
    alt: "Drei Felder: Sektorenanteile heute 4, 26 und 70 %, vor 20 Jahren 8, 52 und 40 %, Industrie minus 26 und Dienstleistung plus 30 Prozentpunkte.",
    caption: "Heute 400/2.600/7.000 von 10.000 = 4/26/70 %; früher 800/5.200/4.000 = 8/52/40 %.",
    parts: [
      { label: "Heute", note: "Landwirtschaft 4 %, Industrie 26 %, Dienstleistung 70 % von 10.000 Beschäftigten." },
      { label: "Früher", note: "Vor 20 Jahren: Landwirtschaft 8 %, Industrie 52 %, Dienstleistung 40 % bei gleicher Gesamtzahl." },
      { label: "Wandel", note: "Industrie −26 Prozentpunkte, Dienstleistung +30; Gründe sind Technik, Globalisierung, Tertiarisierung." },
    ],
    draw: () =>
      triptych([
        ["Heute", (x) => `${P(x, 66, "Landwirtschaft 4 %", "v-green-fill")}${P(x, 102, "Industrie 26 %", "v-blue-fill")}${P(x, 138, "Dienstleistung 70 %", "v-teal-fill")}${N(x, 200, "10.000 Beschäftigte")}`],
        ["Früher", (x) => `${P(x, 66, "Landwirtschaft 8 %", "v-green-fill")}${P(x, 102, "Industrie 52 %", "v-blue-fill")}${P(x, 138, "Dienstleistung 40 %", "v-teal-fill")}${N(x, 200, "vor 20 Jahren")}`],
        ["Wandel", (x) => `${P(x, 80, "Industrie −26 Pp.", "v-orange-fill")}${P(x, 116, "Dienstleistung +30 Pp.", "v-green-fill")}${N(x, 180, "Technik, Globalisierung,\nTertiarisierung")}`],
      ]),
  },

  "wi-standortsicherung": {
    title: "Standortsicherung: Maßnahmen und Förderrechnung",
    question: "Was bringt eine Förderung, und wie bewertest du sie?",
    alt: "Drei Felder: Maßnahmen für harte und weiche Faktoren, Förderrechnung 2 Mio durch 50.000 gleich 40 Gründungen und 120 Arbeitsplätze, Anteil 5 % an 2.400 Arbeitslosen.",
    caption: "2.000.000 : 50.000 = 40 Gründungen; 40 · 3 = 120 Plätze; 120 : 2.400 · 100 = 5 %.",
    parts: [
      { label: "Maßnahmen", note: "Gründungen fördern, Arbeitsplätze sichern, harte und weiche Faktoren verbessern (Art. 91a GG)." },
      { label: "Förderrechnung", note: "2 Mio € : 50.000 € = 40 Gründungen; je 3 Plätze ergeben 120 Arbeitsplätze." },
      { label: "Bewertung", note: "120 Plätze sind 5 % der 2.400 Arbeitslosen; Kosten, Nutzen, Nachhaltigkeit und Mitnahmeeffekte prüfen." },
    ],
    draw: () =>
      triptych([
        ["Maßnahmen", (x) => `${P(x, 66, "Gründungen fördern", "v-blue-fill")}${P(x, 102, "Breitband und Verkehr", "v-teal-fill")}${P(x, 138, "Schulen und Image", "v-gold-fill")}${N(x, 200, "hart und weich\nverbessern")}`],
        ["Förderung", (x) => `${P(x, 66, "2 Mio : 50.000 = 40", "v-blue-fill")}${down(x, 100)}${P(x, 118, "40 · 3 = 120 Plätze", "v-green-fill")}${N(x, 190, "Gründungen und\nArbeitsplätze")}`],
        ["Bewertung", (x) => `${P(x, 80, "120 : 2.400 · 100 = 5 %", "v-gold-fill")}${N(x, 140, "Kosten · Nutzen\nNachhaltigkeit")}${N(x, 200, "Mitnahmeeffekte\nbedenken")}`],
      ]),
  },

  "wi-global-verflechtung": {
    title: "Die Region im globalen Markt",
    question: "Wie verbinden Exporte und Importe die Region mit der Welt?",
    alt: "Drei Felder: Export und Import von Waren und Dienstleistungen, Exportquote 20 durch 50 gleich 40 %, Wirtschaftskreislauf mit 20 Mio € Einnahmen ins Inland und 8 Mio € Ausgaben ins Ausland.",
    caption: "Exportquote 20 : 50 · 100 = 40 %; Export-Einnahmen 20 Mio € ins Inland, Import-Ausgaben 8 Mio € ins Ausland.",
    parts: [
      { label: "Export und Import", note: "Exporte verkaufen Waren und Dienstleistungen ins Ausland, Importe kaufen aus dem Ausland – auch Dienstleistungen zählen." },
      { label: "Exportquote", note: "20 Mio € Exporte : 50 Mio € Produktion · 100 = 40 %; der Betrieb ist exportabhängig." },
      { label: "Kreislauf", note: "Im erweiterten Wirtschaftskreislauf fließen die Einnahmen aus Exporten ins Inland, die Ausgaben für Importe ins Ausland." },
    ],
    draw: () =>
      triptych([
        ["Handel", (x) => `${P(x, 80, "Export: Ware ins Ausland", "v-blue-fill")}${P(x, 116, "Import: Ware aus dem Ausland", "v-orange-fill")}${N(x, 180, "Waren- und\nDienstleistungsstrom")}`],
        ["Exportquote", (x) => `${P(x, 66, "20 : 50 · 100", "v-blue-fill")}${down(x, 100)}${P(x, 118, "= 40 %", "v-gold-fill")}${N(x, 190, "Anteil der Produktion\nim Ausland")}`],
        ["Kreislauf", (x) => `${P(x, 80, "20 Mio € Einnahmen ins Inland", "v-green-fill")}${P(x, 116, "8 Mio € Ausgaben ins Ausland", "v-orange-fill")}${N(x, 180, "Geldstrom, nicht\nWarenstrom")}`],
      ]),
  },

  "wi-innovation-wettbewerb": {
    title: "Innovation sichert Wettbewerbsfähigkeit",
    question: "Wann amortisiert sich eine Innovation?",
    alt: "Drei Felder: Produkt- und Prozessinnovation, Netto-Mehrerlös 30.000 minus 10.000 gleich 20.000 €, Amortisation 60.000 durch 20.000 gleich 3 Jahre.",
    caption: "Netto 30.000 − 10.000 = 20.000 €; 60.000 : 20.000 = 3 Jahre Amortisation.",
    parts: [
      { label: "Innovationsarten", note: "Produktinnovation: neues oder verbessertes Produkt. Prozessinnovation: neues, günstigeres Verfahren." },
      { label: "Netto-Mehrerlös", note: "30.000 € Mehrerlös minus 10.000 € Mehrkosten = 20.000 € Netto pro Jahr." },
      { label: "Amortisation", note: "60.000 € Entwicklung : 20.000 € = 3 Jahre; danach sichert die Innovation die Wettbewerbsfähigkeit." },
    ],
    draw: () =>
      triptych([
        ["Arten", (x) => `${gear(x + 112, 84, 18, "v-blue")}${P(x, 128, "Produkt: neues Angebot", "v-teal-fill")}${P(x, 164, "Prozess: neues Verfahren", "v-gold-fill")}`],
        ["Netto", (x) => `${P(x, 66, "30.000 − 10.000", "v-blue-fill")}${down(x, 100)}${P(x, 118, "= 20.000 € je Jahr", "v-green-fill")}${N(x, 190, "Mehrerlös minus\nMehrkosten")}`],
        ["Amortisation", (x) => `${P(x, 80, "60.000 : 20.000", "v-gold-fill")}${down(x, 114)}${P(x, 132, "= 3 Jahre", "v-green-fill")}${N(x, 200, "danach Gewinn\nund Wettbewerb")}`],
      ]),
  },

  "wi-rechtsformen-gmbh-ag": {
    title: "Rechtsformen: GmbH und AG",
    question: "Wie haften die Rechtsformen, und wie viel Kapital brauchen sie?",
    alt: "Drei Felder: Personen- und Kapitalgesellschaften, GmbH 25.000 € Stammkapital und AG 50.000 € Grundkapital, Beispiel zwei Gründerinnen mit 60 und 40 %.",
    caption: "GmbH ≥ 25.000 € (§ 5 GmbHG), AG ≥ 50.000 € (§ 7 AktG); 15.000 + 10.000 = 25.000 €.",
    parts: [
      { label: "Haftung", note: "Personenunternehmen und Personengesellschaften haften unbeschränkt persönlich; Kapitalgesellschaften beschränkt auf das Gesellschaftsvermögen." },
      { label: "Mindestkapital", note: "GmbH: Stammkapital ≥ 25.000 € (§ 5 GmbHG). AG: Grundkapital ≥ 50.000 € (§ 7 AktG), Stückaktie ≥ 1 €." },
      { label: "Beispiel", note: "Zwei Gründerinnen: A 15.000 € (60 %), B 10.000 € (40 %); die Summe ergibt das Stammkapital." },
    ],
    draw: () =>
      triptych([
        ["Haftung", (x) => `${P(x, 66, "Einzelunternehmen, GbR", "v-orange-fill")}${P(x, 102, "OHG, KG: persönlich", "v-orange-fill")}${P(x, 138, "GmbH, AG: beschränkt", "v-green-fill")}${N(x, 200, "Schutz des\nPrivatvermögens")}`],
        ["Kapital", (x) => `${P(x, 80, "GmbH ≥ 25.000 €", "v-blue-fill")}${P(x, 116, "AG ≥ 50.000 €", "v-teal-fill")}${N(x, 180, "§ 5 GmbHG\n§ 7 AktG")}`],
        ["Beispiel", (x) => `${P(x, 66, "A: 15.000 € = 60 %", "v-blue-fill")}${P(x, 102, "B: 10.000 € = 40 %", "v-teal-fill")}${down(x, 136)}${P(x, 154, "Summe = 25.000 €", "v-green-fill")}`],
      ]),
  },

  "wi-boerse-aktie": {
    title: "Börse und Aktie: Kapital und Geldanlage",
    question: "Wie beschafft die AG Kapital, und wie erzielt der Anleger Rendite?",
    alt: "Drei Felder: Primär- und Sekundärmarkt, Aktienkauf 40 mal 25 gleich 1.000 € plus 10 € gleich 1.010 €, Dividende 48 € und Rendite 4,8 %.",
    caption: "40 · 25 = 1.000 € + 10 € = 1.010 €; 40 · 1,20 = 48 €; 1,20 : 25 · 100 = 4,8 %.",
    parts: [
      { label: "Börse", note: "Organisierter Markt; nur am Primärmarkt (Emission) bekommt die AG Kapital, am Sekundärmarkt handeln Anleger." },
      { label: "Kauf", note: "40 Aktien zu 25 € = 1.000 € Kurswert plus 10 € Ordergebühr = 1.010 € Kaufkosten." },
      { label: "Dividende", note: "1,20 € je Aktie · 40 = 48 € im Jahr; Dividendenrendite 1,20 : 25 · 100 = 4,8 %." },
    ],
    draw: () =>
      triptych([
        ["Börse", (x) => `${coins(x + 112, 84, 0.9)}${P(x, 128, "Primär: neue Aktien", "v-blue-fill")}${P(x, 164, "Sekundär: Anlegerhandel", "v-teal-fill")}${N(x, 210, "Kurs aus Angebot\nund Nachfrage")}`],
        ["Kauf", (x) => `${P(x, 66, "40 · 25 = 1.000 €", "v-blue-fill")}${down(x, 100)}${P(x, 118, "+ 10 € = 1.010 €", "v-green-fill")}${N(x, 190, "Kurswert plus\nOrdergebühr")}`],
        ["Dividende", (x) => `${P(x, 66, "40 · 1,20 = 48 €", "v-gold-fill")}${down(x, 100)}${P(x, 118, "1,20 : 25 · 100 = 4,8 %", "v-green-fill")}${N(x, 190, "Rendite plus\nKurschance")}`],
      ]),
  },

  "wi-aktien-chancen-risiken": {
    title: "Aktien: Chancen, Risiken und Streuung",
    question: "Wie senkt ein Mix das Risiko einer Einzelaktie?",
    alt: "Drei Felder: Chancen und Risiken der Aktie, erwartete Rendite des Mixes 4,6 %, schlechtes Jahr minus 12,7 % statt minus 35 %.",
    caption: "Mix 10/50/40: erwartet 0,1·8 + 0,5·6 + 0,4·2 = 4,6 %; schlechtes Jahr −12,7 %.",
    parts: [
      { label: "Chance und Risiko", note: "Chancen: Kursgewinn, Dividende, Inflationsschutz. Risiken: Kursverlust, Totalverlust, Schwankung." },
      { label: "Erwartete Rendite", note: "10 % Einzelaktie, 50 % Fonds, 40 % Tagesgeld ergeben erwartet 4,6 % (Modellwerte)." },
      { label: "Schlechtes Jahr", note: "Der Mix verliert höchstens 12,7 % statt 35 % einer reinen Einzelaktie – Streuung mindert das Risiko." },
    ],
    draw: () =>
      triptych([
        ["Abwägen", (x) => `${checkLine(x + 18, 80, "Chance: Dividende", true)}${checkLine(x + 18, 112, "Chance: Kursgewinn", true)}${checkLine(x + 18, 144, "Risiko: Kursverlust", false)}${checkLine(x + 18, 176, "Risiko: Totalverlust", false)}`],
        ["Erwartet", (x) => `${P(x, 66, "0,1·8 + 0,5·6 + 0,4·2", "v-blue-fill")}${down(x, 100)}${P(x, 118, "= 4,6 %", "v-green-fill")}${N(x, 190, "Modellwerte,\nkeine Prognose")}`],
        ["Schlechtes Jahr", (x) => `${P(x, 80, "Mix: −12,7 %", "v-gold-fill")}${P(x, 116, "Einzelaktie: −35 %", "v-coral-fill")}${N(x, 180, "Streuung und langer\nHorizont mindern")}`],
      ]),
  },
};
