import {
  arrow,
  checkLine,
  coins,
  type ConceptFigure,
  lines,
  person,
  pill,
  sheetDoc,
  triptych,
} from "./draw";

const P = (x0: number, y: number, text: string, cls = "v-pill", h = 30): string =>
  pill(x0 + 16, y, 192, h, text, cls, "micro");
const N = (x0: number, y: number, text: string): string => lines(x0 + 112, y, text, "micro");
const down = (x0: number, y: number): string => arrow(x0 + 112, y, x0 + 112, y + 14);

export const LB2_FIGURES: Record<string, ConceptFigure> = {
  "bo-berufswahlportfolio": {
    title: "Berufswahlportfolio: sammeln, aktuell halten, abschließen",
    question: "Wie verwaltest du deinen Berufswahlprozess abschließend?",
    alt: "Drei Felder: Inhalte des Portfolios, Zeitplan 8 Unterlagen mal 30 Minuten gleich 4 Stunden und 2 Wochen, Abschluss mit Entscheidung und Plan B.",
    caption: "8 · 30 Min. = 240 Min. = 4 Std.; 4 : 2 = 2 Wochen bei 3 Wochen Frist.",
    parts: [
      { label: "Inhalte", note: "Interessen, Praktikumsberichte, Beratungsnotizen, Bewerbungsunterlagen, Termine und Fristen." },
      { label: "Aktuell halten", note: "8 Unterlagen zu je 30 Minuten sind 4 Stunden; bei 2 Stunden pro Woche 2 Wochen." },
      { label: "Abschließen", note: "Entscheidung mit Begründung und Plan B dokumentieren und den Prozess der M10 beenden." },
    ],
    draw: () =>
      triptych([
        ["Portfolio", (x) => `${sheetDoc(x + 16, 60, 192, 120, "Berufswahlpass", ["Stärken & Interessen", "Praktikumsberichte", "Beratungsnotizen", "Bewerbungen & Termine"])}${N(x, 210, "Nachweise der\nBerufswahl")}`],
        ["Zeitplan", (x) => `${P(x, 66, "8 · 30 Min. = 240 Min.", "v-blue-fill")}${down(x, 100)}${P(x, 118, "= 4 Std. : 2 = 2 Wochen", "v-green-fill")}${N(x, 190, "3 Wochen Frist:\neine Woche Reserve")}`],
        ["Abschluss", (x) => `${checkLine(x + 18, 84, "Entscheidung begründet", true)}${checkLine(x + 18, 116, "Plan B festgelegt", true)}${checkLine(x + 18, 148, "Unterlagen geordnet", true)}${P(x, 176, "Prozess abgeschlossen", "v-teal-fill")}`],
      ]),
  },

  "bo-wege-nach-mittlerem-abschluss": {
    title: "Wege nach dem mittleren Schulabschluss",
    question: "Welcher Weg führt zu welchem Ziel, und wie lange dauert er?",
    alt: "Drei Felder: die Wege FOS, BOS, Fachschule und Ausbildung, Janas Vergleich Weg A 8 Jahre und Weg B 6 Jahre, Unterschied 2 Jahre.",
    caption: "Weg A: 3 + 2 + 3 = 8 Jahre; Weg B: 3 + 3 = 6 Jahre; Unterschied 2 Jahre.",
    parts: [
      { label: "Die Wege", note: "Ausbildung, FOS (direkt nach M10), BOS (nach Ausbildung), Fachschule zum Techniker. FOS/BOS: 12. Klasse Fachhochschulreife, 13. Klasse Hochschulreife." },
      { label: "Janas Vergleich", note: "Weg A Ausbildung + BOS + Studium = 8 Jahre; Weg B FOS + Studium = 6 Jahre." },
      { label: "Unterschied", note: "Der FOS-Weg ist 2 Jahre kürzer; der Ausbildungsweg bringt Erfahrung und Vergütung." },
    ],
    draw: () =>
      triptych([
        ["Wege", (x) => `${person(x + 112, 80, "v-orange")}${P(x, 116, "FOS · BOS · Fachschule", "v-blue-fill")}${P(x, 152, "duale Ausbildung", "v-teal-fill")}${P(x, 188, "Aufstieg: Meister, Techniker", "v-gold-fill")}`],
        ["Vergleich", (x) => `${P(x, 66, "A: 3 + 2 + 3 = 8 Jahre", "v-blue-fill")}${down(x, 100)}${P(x, 118, "B: 3 + 3 = 6 Jahre", "v-green-fill")}${N(x, 190, "beide führen\nzum Bachelor")}`],
        ["Unterschied", (x) => `${P(x, 80, "8 − 6 = 2 Jahre", "v-gold-fill")}${N(x, 140, "A: Berufserfahrung\nund Vergütung")}${N(x, 200, "B: kürzer bis\nzum Studium")}`],
      ]),
  },

  "bo-arbeitsmarkt-beratung": {
    title: "Ausbildungsmarkt und Beratungsangebote",
    question: "Wie findest du regional und überregional Chancen?",
    alt: "Drei Felder: Angebots-Nachfrage-Relation 95 im Lernmodell, Beratungsangebote Check-U, BERUFENET, Lehrstellenradar und Berufsberatung, überregionaler Markt mit ANR 120.",
    caption: "ANR = 1.900 : 2.000 · 100 = 95; Nachbarbezirk 1.200 : 1.000 · 100 = 120.",
    parts: [
      { label: "ANR", note: "Angebote je 100 Nachfragende; unter 100 ist der Markt angespannt (hier 95)." },
      { label: "Beratung", note: "Check-U erkundet Stärken, BERUFENET informiert, Lehrstellenradar zeigt Plätze, die Berufsberatung begleitet." },
      { label: "Überregional", note: "Ein Nachbarbezirk mit ANR 120 hat rechnerisch freie Plätze; Pendeln oder Umzug erweitert den Markt." },
    ],
    draw: () =>
      triptych([
        ["ANR", (x) => `${P(x, 66, "1.900 : 2.000 · 100", "v-blue-fill")}${down(x, 100)}${P(x, 118, "= 95 (angespannt)", "v-orange-fill")}${N(x, 190, "unter 100: mehr\nBewerbende als Plätze")}`],
        ["Beratung", (x) => `${P(x, 62, "Check-U: Stärken", "v-teal-fill")}${P(x, 98, "BERUFENET: Berufe", "v-blue-fill")}${P(x, 134, "Lehrstellenradar: Plätze", "v-gold-fill")}${P(x, 170, "Berufsberatung: Termin", "v-green-fill")}`],
        ["Überregional", (x) => `${P(x, 80, "1.200 : 1.000 · 100 = 120", "v-green-fill")}${N(x, 140, "freie Plätze im\nNachbarbezirk")}${N(x, 200, "Pendeln, Wohnen\nund Kosten bedenken")}`],
      ]),
  },

  "bo-existenzgruendung": {
    title: "Gründung: Deckungsbeitrag, Break-even, Gewinn",
    question: "Ab wann deckt eine Gründung ihre Kosten?",
    alt: "Drei Felder: Deckungsbeitrag 450 minus 300 gleich 150 €, Break-even 2.000 durch 150 gleich 14 Stück, Gewinn bei 20 Stück gleich 1.000 €.",
    caption: "450 − 300 = 150 €; 2.000 : 150 = 13,33 → 14 Stück; 20 · 150 − 2.000 = 1.000 €.",
    parts: [
      { label: "Deckungsbeitrag", note: "Preis 450 € minus variable Kosten 300 € = 150 € je Stück." },
      { label: "Break-even", note: "Fixkosten 2.000 € : 150 € = 13,33, aufgerundet 14 Stück im Monat." },
      { label: "Gewinn", note: "Bei 20 Stück: 20 · 150 − 2.000 = 1.000 € Gewinn vor Steuern; bei 10 Stück Verlust." },
    ],
    draw: () =>
      triptych([
        ["Deckungsbeitrag", (x) => `${coins(x + 112, 84, 0.9)}${P(x, 128, "450 − 300 = 150 €", "v-blue-fill")}${N(x, 190, "Preis minus\nvariable Kosten")}`],
        ["Break-even", (x) => `${P(x, 66, "2.000 : 150 = 13,33", "v-gold-fill")}${down(x, 100)}${P(x, 118, "aufrunden: 14 Stück", "v-orange-fill")}${N(x, 190, "ab hier sind die\nKosten gedeckt")}`],
        ["Gewinn", (x) => `${P(x, 66, "20 · 150 = 3.000 €", "v-blue-fill")}${down(x, 100)}${P(x, 118, "− 2.000 = 1.000 €", "v-green-fill")}${N(x, 190, "10 Stück: −500 €\nVerlust")}`],
      ]),
  },

  "bo-bewerbungsmappe": {
    title: "Bewerbungsmappe überarbeiten",
    question: "Was gehört in die Mappe, und wie planst du die Zeit?",
    alt: "Drei Felder: Bestandteile Anschreiben, Lebenslauf, Zeugnisse und Praktikumsbescheinigungen, Zeitplan 10 mal 75 Minuten gleich 12,5 Stunden und 5 Wochen, Online-Bewerbung als eine PDF.",
    caption: "10 · 75 Min. = 750 Min. = 12,5 Std.; 12,5 : 3 = 4,17, also 5 Wochen.",
    parts: [
      { label: "Bestandteile", note: "Anschreiben, tabellarischer Lebenslauf, Zeugnisse und Praktikumsbescheinigungen – vollständig." },
      { label: "Zeitplan", note: "10 Bewerbungen zu je 75 Minuten sind 12,5 Stunden; bei 3 Stunden pro Woche 5 Wochen." },
      { label: "Online", note: "Alles als eine PDF mit sprechendem Dateinamen, angemessener Größe und den Vorgaben des Portals." },
    ],
    draw: () =>
      triptych([
        ["Mappe", (x) => `${sheetDoc(x + 16, 60, 192, 120, "Bewerbungsmappe", ["Anschreiben (individuell)", "Lebenslauf (lückenlos)", "Zeugnisse", "Praktikumsnachweise"])}${N(x, 210, "überarbeiten:\nanpassen und prüfen")}`],
        ["Zeitplan", (x) => `${P(x, 66, "10 · 75 Min. = 750 Min.", "v-blue-fill")}${down(x, 100)}${P(x, 118, "= 12,5 Std. : 3 → 5 Wochen", "v-green-fill")}${N(x, 190, "vor dem Bewerbungs-\nschluss beginnen")}`],
        ["Online", (x) => `${checkLine(x + 18, 84, "eine PDF-Datei", true)}${checkLine(x + 18, 116, "sprechender Dateiname", true)}${checkLine(x + 18, 148, "Größe und Portalvorgaben", true)}${P(x, 176, "fehlerfrei gelesen", "v-teal-fill")}`],
      ]),
  },

  "bo-vorstellungsgespraech": {
    title: "Vorstellungsgespräch: Vorbereitung und Wirkung",
    question: "Wie bereitest du dich vor, und woran erkennst du deine Wirkung?",
    alt: "Drei Felder: inhaltliche und organisatorische Vorbereitung mit 20 Minuten Puffer, persönliche Wirkung durch Kleidung, Gestik, Mimik und Sprache, Nachbereitung mit Stärke und Verbesserung.",
    caption: "Recherche, Üben, Anfahrt mit 20 Min. Puffer; Wirkung durch Kleidung, Gestik, Mimik, Sprache.",
    parts: [
      { label: "Vorbereitung", note: "Betrieb recherchieren, Antworten üben, Anfahrt mit 20 Minuten Puffer, Kleidung und Mappe bereitlegen." },
      { label: "Wirkung", note: "Kleidung (angemessen), Gestik (aufrecht), Mimik (Blickkontakt), Sprache (deutlich, höflich)." },
      { label: "Nachbereitung", note: "Eigene Fragen stellen und danach notieren, was gut lief und was du üben willst." },
    ],
    draw: () =>
      triptych([
        ["Vorbereitung", (x) => `${person(x + 112, 80, "v-blue")}${P(x, 116, "Betrieb recherchieren", "v-blue-fill")}${P(x, 152, "Antworten üben", "v-teal-fill")}${P(x, 188, "Anfahrt + 20 Min. Puffer", "v-gold-fill")}`],
        ["Wirkung", (x) => `${checkLine(x + 18, 80, "Kleidung angemessen", true)}${checkLine(x + 18, 112, "Gestik aufrecht", true)}${checkLine(x + 18, 144, "Mimik Blickkontakt", true)}${checkLine(x + 18, 176, "Sprache deutlich", true)}`],
        ["Nachbereitung", (x) => `${P(x, 80, "eigene Fragen stellen", "v-green-fill")}${N(x, 140, "Stärke notieren")}${N(x, 190, "eine Verbesserung\nfestlegen und üben")}`],
      ]),
  },
};
