import {
  arrow,
  checkLine,
  coins,
  type ConceptFigure,
  factory,
  label,
  lines,
  miniBar,
  person,
  pill,
  shield,
  stall,
  triptych,
} from "./draw";

/** Full-width pill inside a panel. */
const P = (x0: number, y: number, text: string, cls = "v-pill", h = 30): string =>
  pill(x0 + 16, y, 192, h, text, cls, "micro");
/** Centered multi-line note inside a panel. */
const N = (x0: number, y: number, text: string): string => lines(x0 + 112, y, text, "micro");
const down = (x0: number, y: number): string => arrow(x0 + 112, y, x0 + 112, y + 14);

export const LB4_FIGURES: Record<string, ConceptFigure> = {
  "wi-verwaltung-erkundung": {
    title: "Verwaltung: planen, organisieren, kontrollieren",
    question: "Wie hält die Verwaltung einen Betrieb auf Kurs?",
    alt: "Drei Felder: Planung mit 12.000 € Materialkosten, Organisation mit Organigramm und Zuständigkeiten, Kontrolle mit 13.080 € Ist, 1.080 € oder 9 % über Plan.",
    caption: "Soll-Ist-Vergleich: 1.080 : 12.000 · 100 % = 9 % über Plan; Ursache: höherer Holzpreis.",
    parts: [
      { label: "Planung", note: "Die Inhaberin plant für das Quartal 12.000 € Materialkosten." },
      { label: "Organisation", note: "Organigramm, Zuständigkeiten und Abläufe regeln, wer was wann macht." },
      { label: "Kontrolle", note: "13.080 € statt 12.000 €: 9 % über Plan; neue Preise und ein Festpreis mit dem Lieferanten folgen." },
    ],
    draw: () =>
      triptych([
        ["Planung", (x) => `${factory(x + 112, 96, 0.8)}${P(x, 132, "Ziel: Material 12.000 €", "v-blue-fill")}${P(x, 170, "Umsatz, Kosten, Personal", "v-soft-fill")}${N(x, 230, "Schreinerei, 14 Beschäftigte")}`],
        ["Organisation", (x) => `${pill(x + 72, 62, 80, 26, "Inhaberin", "v-gold-fill", "micro")}${arrow(x + 112, 88, x + 60, 108)}${arrow(x + 112, 88, x + 164, 108)}${pill(x + 16, 110, 88, 26, "Werkstatt", "v-teal-fill", "micro")}${pill(x + 120, 110, 88, 26, "Büro", "v-blue-fill", "micro")}${N(x, 172, "wer macht was wann?\nZuständigkeiten, Abläufe")}`],
        ["Kontrolle", (x) => `${label(x + 20, 80, "Soll", "micro", "start")}${miniBar(x + 56, 68, 110, 12000, 13080, "v-blue", "12.000 €")}${label(x + 20, 112, "Ist", "micro", "start")}${miniBar(x + 56, 100, 110, 13080, 13080, "v-coral", "13.080 €")}${P(x, 132, "+ 1.080 € = 9 % über Plan", "v-gold-fill", 28)}${P(x, 168, "neue Preise, Festpreis", "v-green-fill", 28)}${N(x, 226, "Abweichung → neuer Plan")}`],
      ]),
  },

  "wi-personalwirtschaft": {
    title: "Personal planen, beschaffen und bezahlen",
    question: "Wie viele Beschäftigte braucht der Betrieb, und was kosten sie?",
    alt: "Drei Felder: Aufgaben der Personalwirtschaft, Bedarf 2.880 Stunden durch 144 Stunden gleich 20 Personen bei 17 Beschäftigten, Kosten 2.800 € mal 1,21 gleich 3.388 € je Person und 67.760 € für 20 Personen.",
    caption: "160 Std. · 0,9 = 144 Std.; 2.880 : 144 = 20 Personen; 20 · 3.388 € = 67.760 € im Monat (Lernmodell).",
    parts: [
      { label: "Aufgaben", note: "Bedarf planen, beschaffen, auswählen, einsetzen, entwickeln und freisetzen." },
      { label: "Personalbedarf", note: "Nach Urlaub und Krankheit bleiben 144 Stunden je Person: 20 Personen nötig, 3 fehlen." },
      { label: "Personalkosten", note: "Bruttolohn plus 21 % Arbeitgeberanteil: 3.388 € je Fachkraft, 67.760 € für 20 Personen." },
    ],
    draw: () =>
      triptych([
        ["Aufgaben", (x) => `${P(x, 60, "Bedarf planen", "v-blue-fill", 26)}${P(x, 92, "beschaffen", "v-teal-fill", 26)}${P(x, 124, "auswählen", "v-gold-fill", 26)}${P(x, 156, "einsetzen", "v-orange-fill", 26)}${P(x, 188, "entwickeln", "v-green-fill", 26)}${P(x, 220, "freisetzen", "v-soft-fill", 26)}`],
        ["Bedarf", (x) => `${P(x, 66, "160 · 0,9 = 144 Std.", "v-soft-fill")}${down(x, 100)}${P(x, 118, "2.880 : 144 = 20 Personen", "v-blue-fill")}${down(x, 152)}${P(x, 170, "17 da → 3 fehlen", "v-coral-fill")}${N(x, 230, "Lernmodell")}`],
        ["Kosten", (x) => `${coins(x + 112, 82, 0.9)}${P(x, 118, "2.800 € · 1,21 = 3.388 €", "v-gold-fill")}${down(x, 152)}${P(x, 170, "20 · 3.388 € = 67.760 €", "v-green-fill")}${N(x, 230, "pro Monat")}`],
      ]),
  },

  "wi-soziale-oekologische-verantwortung": {
    title: "Soziale und ökologische Verantwortung",
    question: "Wie kann ein Betrieb Verantwortung übernehmen, und lohnt sich das?",
    alt: "Drei Felder: soziale Verantwortung mit Ausbildung, Arbeitsschutz und Ticketzuschuss, ökologische Verantwortung mit LED-Umrüstung, Ersparnis 3.400 kWh gleich 1.020 € im Jahr, Nutzen für Ruf und Bewerbungen.",
    caption: "40 · (58 W − 24 W) · 2.500 h = 3.400 kWh; 3.400 · 0,30 € = 1.020 € im Jahr.",
    parts: [
      { label: "Sozial", note: "Ausbilden, Arbeitsschutz, faire Bezahlung, Familie und Beruf, Engagement in der Region." },
      { label: "Ökologisch", note: "Die Bäckerei spart mit LED-Leuchten 3.400 kWh, also 1.020 € im Jahr." },
      { label: "Nutzen", note: "Geringere Kosten, zufriedene Beschäftigte und mehr Bewerbungen." },
    ],
    draw: () =>
      triptych([
        ["Sozial", (x) => `${person(x + 112, 92, "v-teal")}${P(x, 118, "Ausbildung, Arbeitsschutz", "v-teal-fill", 28)}${P(x, 152, "Zuschuss Deutschlandticket", "v-blue-fill", 28)}${P(x, 186, "Brot an die Tafel", "v-gold-fill", 28)}`],
        ["Ökologisch", (x) => `${P(x, 62, "40 Röhren: 58 W → 24 W", "v-soft-fill", 28)}${down(x, 92)}${P(x, 110, "40 · 34 W · 2.500 h", "v-green-fill", 28)}${down(x, 140)}${P(x, 158, "= 3.400 kWh", "v-green-fill", 28)}${P(x, 196, "· 0,30 € = 1.020 € im Jahr", "v-gold-fill", 28)}`],
        ["Nutzen", (x) => `${checkLine(x + 18, 84, "Energiekosten sinken", true)}${checkLine(x + 18, 116, "Beschäftigte zufrieden", true)}${checkLine(x + 18, 148, "mehr Bewerbungen", true)}${N(x, 200, "kostet zuerst Geld,\nzahlt sich oft aus")}`],
      ]),
  },

  "wi-geldinstitute": {
    title: "Was Geldinstitute leisten und wovon sie leben",
    question: "Wie verbinden Banken Sparer und Kreditnehmer?",
    alt: "Drei Felder: vier Dienstleistungen, Geldkreislauf von Sparern über die Bank zu Kreditnehmern, Zinsüberschuss 480.000 € minus 150.000 € gleich 330.000 €.",
    caption: "8.000.000 € · 6 % = 480.000 €; 10.000.000 € · 1,5 % = 150.000 €; Zinsüberschuss 330.000 € (Modellzahlen).",
    parts: [
      { label: "Dienstleistungen", note: "Zahlungsverkehr, Geldanlage, Kredite sowie Beratung und Vermittlung." },
      { label: "Vermittlung", note: "Sparer legen Geld an, die Bank verleiht es an Unternehmen und Haushalte." },
      { label: "Zinsüberschuss", note: "480.000 € Kreditzinsen minus 150.000 € Sparzinsen ergeben 330.000 €." },
    ],
    draw: () =>
      triptych([
        ["Leistungen", (x) => `${P(x, 62, "Zahlungsverkehr", "v-blue-fill", 28)}${P(x, 96, "Geldanlage", "v-green-fill", 28)}${P(x, 130, "Kredite", "v-orange-fill", 28)}${P(x, 164, "Beratung, Vermittlung", "v-teal-fill", 28)}${N(x, 222, "Sparkasse, Volksbank,\nPrivat- und Direktbank")}`],
        ["Kreislauf", (x) => `${person(x + 40, 96, "v-green")}${arrow(x + 58, 88, x + 92, 88)}${factory(x + 112, 96, 0.5)}${arrow(x + 132, 88, x + 166, 88)}${person(x + 184, 96, "v-orange")}${label(x + 40, 124, "Sparer", "micro")}${label(x + 112, 124, "Bank", "micro")}${label(x + 184, 124, "Kredite", "micro")}${P(x, 144, "Einlagen zu 1,5 %", "v-green-fill", 28)}${P(x, 180, "Kredite zu 6 %", "v-orange-fill", 28)}`],
        ["Überschuss", (x) => `${P(x, 66, "Zinseinnahmen 480.000 €", "v-orange-fill")}${P(x, 104, "− Zinsausgaben 150.000 €", "v-green-fill")}${down(x, 138)}${P(x, 156, "= 330.000 €", "v-gold-fill")}${N(x, 216, "davon Personal, IT,\nGebäude, Ausfälle")}`],
      ]),
  },

  "wi-bargeldloser-zahlungsverkehr": {
    title: "Bargeldlos zahlen und den Kontostand im Blick",
    question: "Wie entsteht dein neuer Kontostand, und was kostet ein Minus?",
    alt: "Drei Felder: vier Zahlungsverfahren, Pauls Monat von 120 € über 980 € Gutschrift und Belastungen zu 35 €, Dispo bei −65 € kostet etwa 0,65 € im Monat.",
    caption: "120 € + 980 € − 300 € − 25 € − 50 € − 690 € = 35 €; bei −65 € und 12 % Dispozins etwa 0,65 € pro Monat.",
    parts: [
      { label: "Verfahren", note: "Überweisung, Dauerauftrag, SEPA-Lastschrift und Kartenzahlung; Lastschriften acht Wochen zurückholbar." },
      { label: "Kontostand", note: "Alter Stand plus Gutschriften minus Belastungen: Paul hat am Monatsende 35 €." },
      { label: "Dispo", note: "100 € mehr Kartenzahlung ergeben −65 €; jeder Monat im Minus kostet Dispozinsen." },
    ],
    draw: () =>
      triptych([
        ["Verfahren", (x) => `${P(x, 62, "Überweisung (auch Echtzeit)", "v-blue-fill", 28)}${P(x, 96, "Dauerauftrag: Miete", "v-teal-fill", 28)}${P(x, 130, "Lastschrift: 8 Wochen zurück", "v-gold-fill", 28)}${P(x, 164, "Karte, Smartphone", "v-purple-fill", 28)}${N(x, 222, "§ 675x BGB")}`],
        ["Pauls Monat", (x) => `${label(x + 20, 76, "Start", "micro", "start")}${label(x + 204, 76, "120 €", "micro", "end")}${label(x + 20, 98, "+ Vergütung", "micro", "start")}${label(x + 204, 98, "980 €", "micro", "end")}${label(x + 20, 120, "− Miete", "micro", "start")}${label(x + 204, 120, "300 €", "micro", "end")}${label(x + 20, 142, "− Handy, Sparrate", "micro", "start")}${label(x + 204, 142, "75 €", "micro", "end")}${label(x + 20, 164, "− Karte", "micro", "start")}${label(x + 204, 164, "690 €", "micro", "end")}${P(x, 180, "neuer Stand: 35 €", "v-green-fill", 28)}`],
        ["Dispo", (x) => `${P(x, 66, "100 € mehr mit Karte", "v-soft-fill")}${down(x, 100)}${P(x, 118, "Kontostand −65 €", "v-coral-fill")}${down(x, 152)}${P(x, 170, "65 € · 12 % : 12 ≈ 0,65 €", "v-gold-fill")}${N(x, 230, "pro Monat, nur für Engpässe")}`],
      ]),
  },

  "wi-geldanlagen": {
    title: "Geld anlegen: Sicherheit, Rentabilität, Liquidität",
    question: "Warum gibt es keine Geldanlage, die alles am besten kann?",
    alt: "Drei Felder: magisches Dreieck der Geldanlage, Senas Festgeld 2.000 € zu 2,5 % über drei Jahre auf 2.153,78 €, Aktienfonds mit Chance 6 % und Verlust 25 % im schlechten Jahr, Mischung als Lösung.",
    caption: "2.000 € → 2.050 € → 2.101,25 € → 2.153,78 € mit Zinseszins; im Fonds könnten aus 2.000 € in einem schlechten Jahr 1.500 € werden.",
    parts: [
      { label: "Drei Ziele", note: "Sicherheit, Rentabilität und Liquidität lassen sich nicht zugleich am besten erreichen." },
      { label: "Zinseszins", note: "2.000 € zu 2,5 % wachsen in drei Jahren auf 2.153,78 €." },
      { label: "Streuen", note: "Notgroschen auf Tagesgeld, Großteil fest angelegt, kleiner Teil im breit gestreuten Fonds." },
    ],
    draw: () =>
      triptych([
        ["Drei Ziele", (x) => `<polygon points="${x + 112},64 ${x + 44},180 ${x + 180},180" class="v-paper"/>${pill(x + 62, 56, 100, 24, "Sicherheit", "v-green-fill", "micro")}${pill(x + 8, 178, 100, 24, "Rentabilität", "v-orange-fill", "micro")}${pill(x + 116, 178, 100, 24, "Liquidität", "v-blue-fill", "micro")}${N(x, 136, "nie alle drei\nzugleich")}${N(x, 232, "Einlagen bis 100.000 € gesichert")}`],
        ["Festgeld", (x) => `${label(x + 20, 84, "Jahr 1", "micro", "start")}${miniBar(x + 66, 72, 90, 2050, 2160, "v-green", "2.050 €")}${label(x + 20, 116, "Jahr 2", "micro", "start")}${miniBar(x + 66, 104, 90, 2101.25, 2160, "v-green", "2.101,25 €")}${label(x + 20, 148, "Jahr 3", "micro", "start")}${miniBar(x + 66, 136, 90, 2153.78, 2160, "v-green", "2.153,78 €")}${N(x, 196, "2.000 € zu 2,5 %,\nZinsen bleiben angelegt")}`],
        ["Mischung", (x) => `${P(x, 62, "Fonds: im Schnitt 6 %", "v-orange-fill", 28)}${P(x, 96, "schlechtes Jahr: −25 %", "v-coral-fill", 28)}${down(x, 128)}${P(x, 146, "Notgroschen: Tagesgeld", "v-blue-fill", 28)}${P(x, 180, "Großteil: Festgeld", "v-green-fill", 28)}${P(x, 214, "kleiner Teil: Fonds", "v-gold-fill", 28)}`],
      ]),
  },

  "wi-kredite": {
    title: "Kredite vergleichen: Zins, Rate, Gesamtkosten",
    question: "Welches Kreditangebot passt zu Tims Budget?",
    alt: "Drei Felder: Angebot A 4,9 % über 36 Monate mit 89,63 € Rate und 226,68 € Kosten, Angebot B 12,9 % mit 99,92 € Rate und 597,12 € Kosten, Dispo 500 € für 30 Tage zu 12 % kostet 5 €.",
    caption: "A kostet 226,68 €, B 597,12 €; B über 12 Monate kostet 201,84 €, aber 266,82 € Rate übersteigt das Budget.",
    parts: [
      { label: "Angebot A", note: "4,9 % effektiv, 36 Monate: 89,63 € Rate und 226,68 € Kosten." },
      { label: "Angebot B", note: "12,9 % effektiv, 36 Monate: 99,92 € Rate und 597,12 € Kosten." },
      { label: "Dispo und Hilfe", note: "500 € für 30 Tage zu 12 % kosten 5 €; Schuldnerberatung hilft kostenlos." },
    ],
    draw: () =>
      triptych([
        ["Angebot A", (x) => `${coins(x + 112, 80, 0.9)}${P(x, 114, "4,9 % effektiv, 36 Monate", "v-green-fill")}${P(x, 152, "Rate 89,63 €", "v-blue-fill")}${P(x, 190, "Kosten 226,68 €", "v-gold-fill")}`],
        ["Angebot B", (x) => `${P(x, 62, "12,9 % effektiv, 36 Monate", "v-coral-fill", 28)}${P(x, 96, "Rate 99,92 €, Kosten 597,12 €", "v-soft-fill", 28)}${P(x, 140, "12,9 % effektiv, 12 Monate", "v-coral-fill", 28)}${P(x, 174, "Rate 266,82 €: zu hoch", "v-soft-fill", 28)}${N(x, 230, "§ 16 PAngV: effektiver Jahreszins")}`],
        ["Dispo", (x) => `${shield(x + 112, 88, 0.9, "v-gold")}${P(x, 124, "500 · 12 · 30 : 36.000 = 5 €", "v-gold-fill")}${N(x, 182, "nur kurze Engpässe;\nRate muss dauerhaft passen")}${N(x, 230, "Schuldnerberatung: kostenlos")}`],
      ]),
  },

  "wi-soziale-marktwirtschaft": {
    title: "Soziale Marktwirtschaft und magisches Viereck",
    question: "Wie verbindet die soziale Marktwirtschaft Freiheit und Ausgleich?",
    alt: "Drei Felder: Markt mit Privateigentum, Vertragsfreiheit und Wettbewerb, sozialer Ausgleich mit Sozialversicherung, Mindestlohn und Grundsicherung, magisches Viereck nach § 1 StabG.",
    caption: "Der Paketdienst setzt frei Preise fest, zahlt aber mindestens 13,90 € und darf keine Preise absprechen.",
    parts: [
      { label: "Markt", note: "Privateigentum, Vertragsfreiheit, freie Berufswahl und Wettbewerb steuern Preise und Angebot." },
      { label: "Rahmen und Ausgleich", note: "Kartellamt, Schutzgesetze, Sozialversicherungen, Mindestlohn, Grundsicherung." },
      { label: "Magisches Viereck", note: "Beschäftigung, Preisstabilität, Wachstum und außenwirtschaftliches Gleichgewicht (§ 1 StabG)." },
    ],
    draw: () =>
      triptych([
        ["Markt", (x) => `${stall(x + 112, 88, 0.9)}${P(x, 118, "Privateigentum", "v-blue-fill", 28)}${P(x, 152, "Vertragsfreiheit", "v-teal-fill", 28)}${P(x, 186, "Wettbewerb", "v-orange-fill", 28)}`],
        ["Ausgleich", (x) => `${shield(x + 112, 86, 0.9, "v-green")}${P(x, 122, "Sozialversicherung", "v-green-fill", 28)}${P(x, 156, "Mindestlohn 13,90 €", "v-gold-fill", 28)}${P(x, 190, "Kartellamt, Grundsicherung", "v-soft-fill", 28)}`],
        ["Viereck", (x) => `<rect x="${x + 52}" y="96" width="120" height="96" rx="6" class="v-paper"/>${pill(x + 46, 70, 132, 24, "Beschäftigung", "v-blue-fill", "micro")}${pill(x + 46, 180, 132, 24, "Preisstabilität", "v-gold-fill", "micro")}${pill(x + 8, 132, 92, 24, "Wachstum", "v-green-fill", "micro")}${pill(x + 124, 132, 92, 24, "Außenhandel", "v-purple-fill", "micro")}${N(x, 230, "§ 1 StabG")}`],
      ]),
  },

  "wi-arbeitsmarkt": {
    title: "Arbeitsmarkt und Arbeitslosengeld",
    question: "Was tut die Agentur für Arbeit, und wie viel Arbeitslosengeld gibt es?",
    alt: "Drei Felder: Angebot und Nachfrage auf dem Arbeitsmarkt, Arbeitslosengeld 60 % oder mit Kind 67 % von 1.500 € gleich 900 € oder 1.005 €, Weiterbildung zur Fachkraft.",
    caption: "1.500 € · 0,67 = 1.005 € mit Kind; 1.500 € · 0,6 = 900 € ohne Kind (§ 149 SGB III).",
    parts: [
      { label: "Arbeitsmarkt", note: "Beschäftigte bieten Arbeit an, Betriebe fragen sie nach; die Agentur vermittelt und berät." },
      { label: "Arbeitslosengeld", note: "60 % des Leistungsentgelts, mit Kind 67 %; arbeitsuchend melden spätestens drei Monate vorher." },
      { label: "Weiterbildung", note: "Herr Kaya wird Fachkraft für Lagerlogistik, weil dort mehr Stellen gemeldet sind." },
    ],
    draw: () =>
      triptych([
        ["Markt", (x) => `${person(x + 56, 96, "v-blue")}${arrow(x + 76, 88, x + 140, 88)}${factory(x + 170, 96, 0.6)}${label(x + 56, 124, "Arbeit anbieten", "micro")}${label(x + 170, 124, "nachfragen", "micro")}${P(x, 144, "Agentur: vermitteln, beraten", "v-teal-fill", 28)}${P(x, 180, "3 Monate vorher melden", "v-gold-fill", 28)}`],
        ["Arbeitslosengeld", (x) => `${P(x, 66, "Leistungsentgelt 1.500 €", "v-soft-fill")}${down(x, 100)}${P(x, 118, "mit Kind: · 0,67 = 1.005 €", "v-green-fill")}${P(x, 156, "ohne Kind: · 0,6 = 900 €", "v-blue-fill")}${N(x, 216, "§ 149 SGB III;\nsonst Grundsicherungsgeld")}`],
        ["Weiterbildung", (x) => `${P(x, 66, "Helfer: wenige Stellen", "v-coral-fill")}${down(x, 100)}${P(x, 118, "Weiterbildung", "v-teal-fill")}${down(x, 152)}${P(x, 170, "Fachkraft Lagerlogistik", "v-green-fill")}${N(x, 230, "mehr gemeldete Stellen")}`],
      ]),
  },

  "wi-soziale-sicherung": {
    title: "Fünf Säulen und der Generationenvertrag",
    question: "Warum hängt die Rente davon ab, wie viele Menschen arbeiten?",
    alt: "Drei Felder: fünf Säulen der Sozialversicherung, Umlageverfahren mit 21,6 Milliarden € aus Beiträgen auf 102 Milliarden € Lohnsumme, Beitragssatz 21,18 % bei 30 und 19,85 % bei 32 Millionen Beschäftigten.",
    caption: "21,6 : 102 · 100 % ≈ 21,18 %; mit 32 Millionen Beschäftigten etwa 19,85 % (Lernmodell).",
    parts: [
      { label: "Fünf Säulen", note: "Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung." },
      { label: "Umlageverfahren", note: "Heutige Beiträge plus Bundeszuschuss zahlen die heutigen Renten." },
      { label: "Beitragssatz", note: "Mehr Beschäftigte senken den nötigen Satz von 21,18 % auf 19,85 %." },
    ],
    draw: () =>
      triptych([
        ["Säulen", (x) => `${["Kranken", "Pflege", "Rente", "Arbeitslos.", "Unfall"].map((t, i) => `<rect x="${x + 22 + i * 38}" y="88" width="28" height="100" rx="3" class="v-blue"/>${label(x + 36 + i * 38, 206, t, "micro")}`).join("")}<rect x="${x + 14}" y="74" width="196" height="12" rx="3" class="v-gold"/>${N(x, 236, "Unfall zahlt der Arbeitgeber")}`],
        ["Umlage", (x) => `${person(x + 56, 96, "v-blue")}${arrow(x + 76, 88, x + 148, 88)}${person(x + 168, 96, "v-purple")}${label(x + 56, 124, "Beschäftigte", "micro")}${label(x + 168, 124, "Rentner", "micro")}${P(x, 140, "Renten: 28,8 Mrd. €", "v-soft-fill", 28)}${P(x, 174, "¾ aus Beiträgen: 21,6 Mrd. €", "v-gold-fill", 28)}${N(x, 230, "Lernmodell")}`],
        ["Beitragssatz", (x) => `${label(x + 20, 84, "30 Mio. Beschäftigte", "micro", "start")}${miniBar(x + 20, 92, 130, 21.18, 25, "v-coral", "21,18 %")}${label(x + 20, 140, "32 Mio. Beschäftigte", "micro", "start")}${miniBar(x + 20, 148, 130, 19.85, 25, "v-green", "19,85 %")}${N(x, 206, "hohe Beschäftigung\nstützt die Rente")}`],
      ]),
  },

  "wi-wachstum-konjunktur": {
    title: "Wachstum und Konjunkturzyklus",
    question: "Wie misst man Wachstum, und wie verläuft die Konjunktur?",
    alt: "Drei Felder: BIP als Wert aller Waren und Dienstleistungen, Wachstumsrate 2 % und danach −1 %, Konjunkturwelle mit Aufschwung, Hochkonjunktur, Abschwung und Tiefstand.",
    caption: "(4.080 − 4.000) : 4.000 · 100 % = 2 %; (4.039,2 − 4.080) : 4.080 · 100 % = −1 % (Modellzahlen).",
    parts: [
      { label: "BIP", note: "Wert aller Waren und Dienstleistungen, die in einem Jahr im Inland hergestellt werden." },
      { label: "Wachstumsrate", note: "Von 4.000 auf 4.080 Milliarden €: 2 %; danach auf 4.039,2 Milliarden €: −1 %." },
      { label: "Konjunkturzyklus", note: "Aufschwung, Hochkonjunktur, Abschwung, Tiefstand; im Aufschwung mehr Ausbildungsplätze." },
    ],
    draw: () =>
      triptych([
        ["BIP", (x) => `${factory(x + 70, 96, 0.7)}${person(x + 160, 104, "v-teal")}${P(x, 136, "Waren + Dienstleistungen", "v-blue-fill")}${P(x, 174, "in einem Jahr, im Inland", "v-soft-fill")}`],
        ["Rate", (x) => `${P(x, 62, "4.000 → 4.080 Mrd. €", "v-soft-fill", 28)}${P(x, 96, "80 : 4.000 · 100 % = 2 %", "v-green-fill", 28)}${P(x, 140, "4.080 → 4.039,2 Mrd. €", "v-soft-fill", 28)}${P(x, 174, "−40,8 : 4.080 · 100 % = −1 %", "v-coral-fill", 28)}${N(x, 230, "Modellzahlen")}`],
        ["Zyklus", (x) => `<path d="M${x + 20} 150 Q${x + 66} 50 ${x + 112} 120 T${x + 204} 110" class="v-accent-stroke" fill="none"/>${label(x + 40, 110, "Aufschwung", "micro")}${label(x + 70, 70, "Hoch", "micro")}${label(x + 120, 106, "Abschwung", "micro")}${label(x + 158, 170, "Tiefstand", "micro")}${N(x, 210, "Staat steuert gegen:\nInvestitionen, Kurzarbeitergeld")}`],
      ]),
  },

  "wi-preisstabilitaet": {
    title: "Preisstabilität und Kaufkraft",
    question: "Was bedeutet Inflation für dein Erspartes?",
    alt: "Drei Felder: Verbraucherpreisindex von 120,0 auf 123,6 gleich 3 % Inflation, Leas 1.000 € mit 0,5 % Zinsen werden 1.025,25 €, real nur 884,39 €, EZB-Ziel 2 %.",
    caption: "(123,6 − 120,0) : 120,0 · 100 % = 3 %; 1.025,25 € nach 5 Jahren sind in heutigen Preisen nur etwa 884,39 €.",
    parts: [
      { label: "Inflationsrate", note: "Der VPI steigt von 120,0 auf 123,6 Punkte: 3 % Inflation." },
      { label: "Kaufkraft", note: "Leas 1.000 € wachsen nominal auf 1.025,25 €, real verlieren sie gut 115 € Kaufkraft." },
      { label: "EZB", note: "Die Europäische Zentralbank strebt mittelfristig 2 % an und steuert über die Leitzinsen." },
    ],
    draw: () =>
      triptych([
        ["VPI", (x) => `${P(x, 66, "Warenkorb: VPI 120,0", "v-soft-fill")}${down(x, 100)}${P(x, 118, "ein Jahr später: 123,6", "v-gold-fill")}${down(x, 152)}${P(x, 170, "3,6 : 120 · 100 % = 3 %", "v-coral-fill")}${N(x, 230, "Statistisches Bundesamt")}`],
        ["Kaufkraft", (x) => `${label(x + 20, 84, "heute", "micro", "start")}${miniBar(x + 70, 72, 90, 1000, 1030, "v-blue", "1.000 €")}${label(x + 20, 116, "nominal", "micro", "start")}${miniBar(x + 70, 104, 90, 1025.25, 1030, "v-green", "1.025,25 €")}${label(x + 20, 148, "real", "micro", "start")}${miniBar(x + 70, 136, 90, 884.39, 1030, "v-coral", "884,39 €")}${N(x, 196, "5 Jahre, 0,5 % Zinsen,\n3 % Inflation")}`],
        ["EZB", (x) => `${coins(x + 112, 82, 0.9)}${P(x, 118, "Ziel: mittelfristig 2 %", "v-blue-fill")}${P(x, 156, "Werkzeug: Leitzinsen", "v-teal-fill")}${N(x, 216, "Zinsen ≥ Inflation\nerhalten Kaufkraft")}`],
      ]),
  },
};

