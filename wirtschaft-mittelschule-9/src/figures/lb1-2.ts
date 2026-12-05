import {
  arrow,
  checkLine,
  type ConceptFigure,
  factory,
  gear,
  house,
  label,
  lines,
  miniBar,
  person,
  pill,
  sheetDoc,
  stall,
  triptych,
} from "./draw";

/** Full-width pill inside a panel. */
const P = (x0: number, y: number, text: string, cls = "v-pill", h = 30): string =>
  pill(x0 + 16, y, 192, h, text, cls, "micro");
/** Centered multi-line note inside a panel. */
const N = (x0: number, y: number, text: string): string => lines(x0 + 112, y, text, "micro");
const down = (x0: number, y: number): string => arrow(x0 + 112, y, x0 + 112, y + 14);

export const LB1_2_FIGURES: Record<string, ConceptFigure> = {
  "pr-projekt-wohnen": {
    title: "Ein Zimmer streichen: Fläche, Farbe, Eimer",
    question: "Wie viel Farbe braucht das Team, und was kostet sie?",
    alt: "Drei Felder: Wandfläche 37,5 m² minus 4 m² gleich 33,5 m², Farbmenge für zwei Anstriche 8,38 Liter, 2 Eimer zu je 34,90 € gleich 69,80 €.",
    caption: "2 · (4 m + 3,5 m) · 2,5 m − 4 m² = 33,5 m²; 67 m² : 8 ≈ 8,38 Liter; 2 Eimer kosten 69,80 €.",
    parts: [
      { label: "Wandfläche", note: "Umfang mal Raumhöhe ergibt 37,5 m²; Fenster und Tür (4 m²) werden abgezogen: 33,5 m²." },
      { label: "Farbmenge", note: "Zwei Anstriche ergeben 67 m²; bei 8 m² je Liter sind das etwa 8,38 Liter." },
      { label: "Eimer und Kosten", note: "8,38 : 5 = 1,68 Eimer; es wird auf 2 Eimer aufgerundet, die 69,80 € kosten." },
    ],
    draw: () =>
      triptych([
        ["Wandfläche", (x) => `${house(x + 112, 96, 1)}${P(x, 140, "2 · (4 + 3,5) · 2,5 = 37,5 m²", "v-blue-fill")}${P(x, 178, "− 4 m² Fenster und Tür", "v-soft-fill")}${N(x, 232, "= 33,5 m²")}`],
        ["Farbmenge", (x) => `${P(x, 66, "33,5 m² · 2 Anstriche", "v-teal-fill")}${down(x, 100)}${P(x, 118, "= 67 m²", "v-teal-fill")}${down(x, 152)}${P(x, 170, "67 : 8 ≈ 8,38 Liter", "v-gold-fill")}`],
        ["Eimer", (x) => `${P(x, 66, "8,38 : 5 = 1,68 Eimer", "v-soft-fill")}${down(x, 100)}${P(x, 118, "aufrunden: 2 Eimer", "v-orange-fill")}${down(x, 152)}${P(x, 170, "2 · 34,90 € = 69,80 €", "v-green-fill")}${N(x, 230, "nie abrunden")}`],
      ]),
  },

  "pr-leittext-selbstaendig": {
    title: "Leittextmethode selbständig: Leas Lampentest",
    question: "Was übernimmst du selbst, wenn du die Leittextmethode selbständig anwendest?",
    alt: "Drei Felder: eigene Leitfragen, Zeitplan mit 24 Stunden plus 25 % Puffer gleich 30 Stunden und 8 Wochen, Selbstkontrolle mit drei erfüllten Kriterien.",
    caption: "24 Std. · 1,25 = 30 Std.; 30 : 4 = 7,5, also 8 Wochen bei 9 verfügbaren Wochen.",
    parts: [
      { label: "Eigene Leitfragen", note: "Lea fragt selbst: Was soll am Ende vorliegen? Welche Informationen fehlen? Welches Material und welche Zeit brauche ich?" },
      { label: "Zeitplan mit Puffer", note: "6 + 14 + 4 = 24 Stunden Arbeit, mit 25 % Puffer 30 Stunden; bei 4 Projektstunden pro Woche 8 Wochen." },
      { label: "Selbst kontrollieren", note: "Vorher festgelegte Kriterien prüft Lea selbst, bevor sie bewertet und Verbesserungen notiert." },
    ],
    draw: () =>
      triptych([
        ["Leitfragen", (x) => `${sheetDoc(x + 16, 60, 192, 110, "Meine Leitfragen", ["Was soll vorliegen?", "Was fehlt mir noch?", "Welches Material?", "Wie viel Zeit?"])}${N(x, 200, "selbst formuliert,\nnicht vorgegeben")}`],
        ["Zeitplan", (x) => `${P(x, 66, "6 + 14 + 4 = 24 Std.", "v-blue-fill")}${down(x, 100)}${P(x, 118, "+ 25 % Puffer = 30 Std.", "v-gold-fill")}${down(x, 152)}${P(x, 170, "30 : 4 = 7,5 → 8 Wochen", "v-green-fill")}${N(x, 230, "9 Wochen Zeit: passt")}`],
        ["Kontrolle", (x) => `${checkLine(x + 18, 84, "gleiche Messbedingungen", true)}${checkLine(x + 18, 116, "3 Messungen je Lampe", true)}${checkLine(x + 18, 148, "Bericht bis Woche 8", true)}${P(x, 176, "dann bewerten", "v-teal-fill")}`],
      ]),
  },

  "pr-waren-testen": {
    title: "Kopfhörer testen: Kriterien, Gewichte, Urteil",
    question: "Wie entsteht ein nachvollziehbares Testurteil?",
    alt: "Drei Felder: vier Kriterien mit Gewichten 40, 20, 20 und 20 %, Gesamtpunkte A 3,8, B 3,6 und C 4,0, Testbericht mit Gewichtung und Grenzen.",
    caption: "C: 4 · 0,4 + 4 · 0,2 + 5 · 0,2 + 3 · 0,2 = 4,0 Punkte; mit anderen Gewichten kann B gewinnen.",
    parts: [
      { label: "Kriterien und Gewichte", note: "Klang 40 %, Akku 20 %, Verarbeitung 20 %, Preis 20 %; zusammen 100 %, vor dem Test festgelegt." },
      { label: "Gesamtpunkte", note: "Punkte mal Gewicht ergeben A 3,8, B 3,6 und C 4,0 Punkte; C ist Testsieger." },
      { label: "Testbericht", note: "Der Bericht nennt Bedingungen, Gewichtung, Ergebnis und Grenzen des Tests." },
    ],
    draw: () =>
      triptych([
        ["Gewichte", (x) => `${P(x, 62, "Klang 40 %", "v-blue-fill", 28)}${P(x, 96, "Akku 20 %", "v-teal-fill", 28)}${P(x, 130, "Verarbeitung 20 %", "v-gold-fill", 28)}${P(x, 164, "Preis 20 %", "v-orange-fill", 28)}${N(x, 222, "zusammen 100 %")}`],
        ["Punkte", (x) => `${label(x + 20, 84, "A", "small", "start")}${miniBar(x + 40, 72, 130, 3.8, 5, "v-blue", "3,8")}${label(x + 20, 118, "B", "small", "start")}${miniBar(x + 40, 106, 130, 3.6, 5, "v-blue", "3,6")}${label(x + 20, 152, "C", "small", "start")}${miniBar(x + 40, 140, 130, 4, 5, "v-green", "4,0")}${N(x, 200, "Punkte · Gewicht,\ndann addieren")}`],
        ["Bericht", (x) => `${sheetDoc(x + 16, 58, 192, 120, "Testbericht", ["Bedingungen: gleich", "Gewichtung offen", "Sieger: C (4,0)", "Grenze: 1 Stück je Modell"])}${N(x, 210, "nachvollziehbar\nstatt Bauchgefühl")}`],
      ]),
  },

  "pr-themenvorschlag": {
    title: "Ein eigener Themenvorschlag, der trägt",
    question: "Woran erkennst du, ob ein Projektthema geeignet ist?",
    alt: "Drei Felder: vier Kriterien eines guten Themas, Jonas' Pausenbrot-Vorschlag mit drei Fächern, 10 Wochen und 80 € Budget, eine Weltreise-Doku als ungeeigneter Vorschlag.",
    caption: "Ein Vorschlag nennt Ziel, Zielgruppe, Zeitplan, Kosten und den Beitrag der Wahlpflichtfächer.",
    parts: [
      { label: "Vier Kriterien", note: "Bezug zu den Wahlpflichtfächern, Nutzen für eine Zielgruppe, machbar in Zeit, Geld und Können, messbares Ergebnis." },
      { label: "Geeigneter Vorschlag", note: "Pausenbrot-Angebot: drei Fächer arbeiten zusammen, 10 Wochen, 80 € Budget, drei Verkaufstage mit Auswertung." },
      { label: "Ungeeigneter Vorschlag", note: "Eine Weltreise-Doku scheitert an Zeit, Kosten und dem Bezug zu den Wahlpflichtfächern." },
    ],
    draw: () =>
      triptych([
        ["Kriterien", (x) => `${P(x, 62, "Bezug zu den Fächern", "v-blue-fill", 28)}${P(x, 96, "Nutzen für eine Zielgruppe", "v-teal-fill", 28)}${P(x, 130, "machbar: Zeit, Geld, Können", "v-gold-fill", 28)}${P(x, 164, "messbares Ergebnis", "v-green-fill", 28)}`],
        ["Pausenbrot", (x) => `${stall(x + 112, 90, 0.9)}${checkLine(x + 18, 136, "3 Wahlpflichtfächer", true)}${checkLine(x + 18, 164, "10 Wochen · 80 €", true)}${checkLine(x + 18, 192, "3 Verkaufstage", true)}${checkLine(x + 18, 220, "Umsatz ausgewertet", true)}`],
        ["Weltreise-Doku", (x) => `${checkLine(x + 18, 84, "Zeit reicht nicht", false)}${checkLine(x + 18, 116, "Kosten zu hoch", false)}${checkLine(x + 18, 148, "kein Fachbezug", false)}${N(x, 200, "begeistert, aber\nnicht machbar")}`],
      ]),
  },

  "ar-tertiarisierung": {
    title: "Drei Sektoren und die Tertiarisierung",
    question: "In welchem Sektor arbeiten die meisten Menschen, und warum?",
    alt: "Drei Felder: primärer, sekundärer und tertiärer Sektor mit Beispielen, Modellgemeinde mit 5 %, 25 % und 70 %, Folgen für die Berufswahl.",
    caption: "4.200 : 6.000 · 100 % = 70 % im Dienstleistungssektor (Modellzahlen).",
    parts: [
      { label: "Drei Sektoren", note: "Primär: Urproduktion. Sekundär: Industrie, Handwerk, Bau. Tertiär: Dienstleistungen." },
      { label: "Anteile", note: "In der Modellgemeinde arbeiten 5 % primär, 25 % sekundär und 70 % tertiär." },
      { label: "Folgen", note: "Viele Ausbildungsplätze liegen in Dienstleistungen; auch Handwerksberufe brauchen mehr Beratung und IT." },
    ],
    draw: () =>
      triptych([
        ["Sektoren", (x) => `${P(x, 62, "primär: Landwirtschaft", "v-green-fill", 28)}${P(x, 100, "sekundär: Industrie, Bau", "v-orange-fill", 28)}${P(x, 138, "tertiär: Dienstleistungen", "v-blue-fill", 28)}${N(x, 200, "Anteil = Sektor : alle\n· 100 %")}`],
        ["Anteile", (x) => `${label(x + 20, 84, "primär", "micro", "start")}${miniBar(x + 78, 72, 100, 5, 70, "v-green", "5 %")}${label(x + 20, 118, "sekundär", "micro", "start")}${miniBar(x + 78, 106, 100, 25, 70, "v-orange", "25 %")}${label(x + 20, 152, "tertiär", "micro", "start")}${miniBar(x + 78, 140, 100, 70, 70, "v-blue", "70 %")}${N(x, 204, "4.200 von 6.000\n(Modellzahlen)")}`],
        ["Folgen", (x) => `${person(x + 112, 96, "v-blue")}${P(x, 124, "mehr Beratung und Service", "v-teal-fill")}${P(x, 162, "IT auch im Handwerk", "v-gold-fill")}${N(x, 222, "Kommunikation wird\nwichtiger")}`],
      ]),
  },

  "ar-globalisierung-technik": {
    title: "Globalisierung und neue Techniken",
    question: "Welche Arbeit fällt weg, welche entsteht neu?",
    alt: "Drei Felder: Globalisierung mit weltweitem Einkauf und Verkauf, neue Techniken mit Robotern und Software, Lernmodell mit 20 wegfallenden und 12 neuen Stellen.",
    caption: "Lernmodell: 40 % von 50 einfachen Stellen = 20 fallen weg; 20 : 10 · 6 = 12 neue Fachkraftstellen.",
    parts: [
      { label: "Globalisierung", note: "Betriebe kaufen weltweit ein, verkaufen in viele Länder und verlagern manche Fertigung." },
      { label: "Neue Techniken", note: "Roboter, Software und künstliche Intelligenz übernehmen vor allem gleichförmige Routinearbeit." },
      { label: "Folgen im Betrieb", note: "20 einfache Stellen fallen weg, 12 Fachkraftstellen entstehen; mit Weiterbildung werden sie intern besetzt." },
    ],
    draw: () =>
      triptych([
        ["Globalisierung", (x) => `${factory(x + 112, 96, 0.9)}${P(x, 130, "Einkauf weltweit", "v-blue-fill", 28)}${P(x, 164, "Verkauf in viele Länder", "v-teal-fill", 28)}${P(x, 198, "Fertigung verlagert", "v-orange-fill", 28)}`],
        ["Neue Technik", (x) => `${gear(x + 80, 96, 20, "v-blue")}${gear(x + 140, 110, 14, "v-purple")}${P(x, 146, "Roboter · Software · KI", "v-purple-fill")}${N(x, 208, "ersetzt Routine,\nbraucht Fachkräfte")}`],
        ["Lernmodell", (x) => `${P(x, 62, "20 einfache Stellen weg", "v-coral-fill", 28)}${P(x, 98, "12 neue Fachkraftstellen", "v-green-fill", 28)}${P(x, 134, "12 weitergebildet", "v-teal-fill", 28)}${P(x, 170, "8 orientieren sich neu", "v-gold-fill", 28)}`],
      ]),
  },

  "ar-mobilitaet-lebenslanges-lernen": {
    title: "Mobil, flexibel und immer am Lernen",
    question: "Was verlangt die Arbeitswelt von dir, und was kostet es dich?",
    alt: "Drei Felder: Mobilität mit 45 Minuten Fahrt pro Strecke gleich 7,5 Stunden pro Woche, Flexibilität mit Schichten und neuen Aufgaben, lebenslanges Lernen von der Ausbildung bis zum Meister.",
    caption: "2 · 45 Min. · 5 Tage = 450 Min. = 7,5 Std. Fahrzeit pro Woche.",
    parts: [
      { label: "Mobilität", note: "Emre pendelt 45 Minuten pro Strecke: an fünf Tagen 7,5 Stunden pro Woche." },
      { label: "Flexibilität", note: "Schichtarbeit, neue Aufgaben und neue Teams verlangen Anpassung." },
      { label: "Lebenslanges Lernen", note: "Nach der Ausbildung folgen Schulungen und Fortbildungen wie Meister oder Fachwirt." },
    ],
    draw: () =>
      triptych([
        ["Mobilität", (x) => `${person(x + 60, 96, "v-orange")}${arrow(x + 82, 90, x + 142, 90)}${factory(x + 172, 96, 0.6)}${P(x, 130, "45 Min. pro Strecke", "v-blue-fill")}${P(x, 168, "2 · 45 · 5 = 450 Min.", "v-soft-fill")}${N(x, 228, "= 7,5 Std. pro Woche")}`],
        ["Flexibilität", (x) => `${P(x, 66, "Früh- und Spätschicht", "v-gold-fill")}${P(x, 106, "neue Aufgaben", "v-teal-fill")}${P(x, 146, "neues Team", "v-purple-fill")}${N(x, 206, "sich einstellen,\nohne sich aufzugeben")}`],
        ["Weiterlernen", (x) => `${P(x, 62, "Ausbildung", "v-blue-fill", 28)}${down(x, 92)}${P(x, 108, "Schulung im Betrieb", "v-teal-fill", 28)}${down(x, 138)}${P(x, 154, "Meister · Fachwirt", "v-green-fill", 28)}${N(x, 214, "Aufstiegs-BAföG\nhilft beim Bezahlen")}`],
      ]),
  },

  "ar-beschaeftigungsverhaeltnisse": {
    title: "Beschäftigungsverhältnisse im Wandel",
    question: "Welche Beschäftigungsformen gibt es, und wo liegen ihre Grenzen?",
    alt: "Drei Felder: Formen vom Normalarbeitsverhältnis bis zur Selbständigkeit, Minijob-Grenze 603 € mit höchstens 43 Stunden zu 13,90 €, Zeitarbeit mit höchstens 18 Monaten beim selben Einsatzbetrieb.",
    caption: "13,90 € · 130 : 3 = 602,33 €, aufgerundet 603 €; 603 : 13,90 ≈ 43,38, also höchstens 43 Stunden.",
    parts: [
      { label: "Formen", note: "Normalarbeitsverhältnis, Teilzeit, Befristung, Minijob, Zeitarbeit und Selbständigkeit." },
      { label: "Minijob", note: "Die Grenze von 603 € hängt am Mindestlohn: 13,90 € · 130 : 3, aufgerundet; das sind höchstens 43 Stunden." },
      { label: "Zeitarbeit", note: "Angestellt bei der Verleihfirma, eingesetzt im Einsatzbetrieb, dort höchstens 18 Monate, grundsätzlich mit gleichen Bedingungen." },
    ],
    draw: () =>
      triptych([
        ["Formen", (x) => `${P(x, 60, "unbefristet, Vollzeit", "v-green-fill", 26)}${P(x, 92, "Teilzeit", "v-teal-fill", 26)}${P(x, 124, "befristet", "v-gold-fill", 26)}${P(x, 156, "Minijob", "v-orange-fill", 26)}${P(x, 188, "Zeitarbeit", "v-purple-fill", 26)}${P(x, 220, "selbständig", "v-blue-fill", 26)}`],
        ["Minijob", (x) => `${P(x, 66, "13,90 € · 130 : 3", "v-soft-fill")}${down(x, 100)}${P(x, 118, "= 602,33 € → 603 €", "v-orange-fill")}${down(x, 152)}${P(x, 170, "603 : 13,90 ≈ 43 Std.", "v-gold-fill")}${N(x, 230, "§ 8 Abs. 1a SGB IV")}`],
        ["Zeitarbeit", (x) => `${factory(x + 60, 96, 0.6)}${arrow(x + 90, 92, x + 136, 92)}${factory(x + 168, 96, 0.6)}${label(x + 60, 132, "Verleiher", "micro")}${label(x + 168, 132, "Einsatzbetrieb", "micro")}${P(x, 150, "höchstens 18 Monate", "v-purple-fill", 28)}${P(x, 186, "gleiche Bedingungen", "v-green-fill", 28)}${N(x, 238, "§§ 1, 8 AÜG")}`],
      ]),
  },

  "ar-arbeitslosigkeit-qualifikation": {
    title: "Arbeitslosigkeit und Qualifikation",
    question: "Welche Arten von Arbeitslosigkeit gibt es, und wogegen hilft Qualifikation?",
    alt: "Drei Felder: vier Arten der Arbeitslosigkeit, Modellquote 4 % und nach einer Werksschließung 6 %, Qualifikation als Schutz vor struktureller Arbeitslosigkeit.",
    caption: "1.200 : 30.000 · 100 % = 4 %; nach der Werksschließung 1.800 : 30.000 · 100 % = 6 % (Modellzahlen).",
    parts: [
      { label: "Arten", note: "Friktionell, saisonal, konjunkturell und strukturell." },
      { label: "Quote", note: "Arbeitslose durch Erwerbspersonen: 4 %, nach der Werksschließung 6 %." },
      { label: "Qualifikation", note: "Ein Berufsabschluss und Weiterbildung schützen vor allem vor struktureller Arbeitslosigkeit." },
    ],
    draw: () =>
      triptych([
        ["Arten", (x) => `${P(x, 62, "friktionell: Stellenwechsel", "v-teal-fill", 28)}${P(x, 96, "saisonal: Winter am Bau", "v-blue-fill", 28)}${P(x, 130, "konjunkturell: Krise", "v-gold-fill", 28)}${P(x, 164, "strukturell: Wandel", "v-coral-fill", 28)}`],
        ["Quote", (x) => `${P(x, 66, "1.200 : 30.000 = 4 %", "v-blue-fill")}${down(x, 100)}${P(x, 118, "Werk schließt: 600 Stellen", "v-soft-fill")}${down(x, 152)}${P(x, 170, "1.800 : 30.000 = 6 %", "v-coral-fill")}${N(x, 230, "Modellzahlen")}`],
        ["Schutz", (x) => `${person(x + 112, 96, "v-green")}${P(x, 124, "Berufsabschluss", "v-green-fill", 28)}${P(x, 160, "Weiterbildung", "v-teal-fill", 28)}${N(x, 218, "hilft gegen\nstrukturelle Arbeitslosigkeit")}`],
      ]),
  },
};
