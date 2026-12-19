import {
  arrow,
  checkLine,
  clockIcon,
  coins,
  type ConceptFigure,
  factory,
  gear,
  label,
  lines,
  miniBar,
  person,
  pill,
  sheetDoc,
  shield,
  triptych,
} from "./draw";

/** Full-width pill inside a panel. */
const P = (x0: number, y: number, text: string, cls = "v-pill", h = 30): string =>
  pill(x0 + 16, y, 192, h, text, cls, "micro");
/** Centered multi-line note inside a panel. */
const N = (x0: number, y: number, text: string): string => lines(x0 + 112, y, text, "micro");
const down = (x0: number, y: number): string => arrow(x0 + 112, y, x0 + 112, y + 14);

export const LB5_6_FIGURES: Record<string, ConceptFigure> = {
  "re-ausbildungsvertrag": {
    title: "Der Berufsausbildungsvertrag",
    question: "Was steht im Vertrag, und wann kann gekündigt werden?",
    alt: "Drei Felder: Mindestinhalte nach § 11 BBiG, Janas Vergütung 950 €, 1.030 € und 1.110 € zusammen 37.080 €, Kündigung in der Probezeit ohne Frist und danach nur mit Grund.",
    caption: "12 · 950 € + 12 · 1.030 € + 12 · 1.110 € = 37.080 €; Probezeit 1 bis 4 Monate (§ 20 BBiG).",
    parts: [
      { label: "Inhalt", note: "Ziel, Beginn und Dauer, tägliche Ausbildungszeit, Probezeit, Vergütung, Urlaub, Kündigung, Ausbildungsnachweis." },
      { label: "Vergütung", note: "Sie steigt jährlich: Jana erhält über drei Jahre 37.080 €." },
      { label: "Kündigung", note: "In der Probezeit jederzeit ohne Frist; danach der Betrieb nur aus wichtigem Grund, der Azubi mit vier Wochen Frist." },
    ],
    draw: () =>
      triptych([
        ["Vertrag", (x) => `${sheetDoc(x + 16, 58, 192, 150, "§ 11 BBiG", ["Ziel, Beginn, Dauer", "tägliche Ausbildungszeit", "Probezeit", "Vergütung, Urlaub", "Kündigung, Nachweis"])}${N(x, 232, "minderjährig: Eltern unterschreiben")}`],
        ["Vergütung", (x) => `${label(x + 20, 84, "1. Jahr", "micro", "start")}${miniBar(x + 70, 72, 90, 950, 1110, "v-blue", "950 €")}${label(x + 20, 116, "2. Jahr", "micro", "start")}${miniBar(x + 70, 104, 90, 1030, 1110, "v-blue", "1.030 €")}${label(x + 20, 148, "3. Jahr", "micro", "start")}${miniBar(x + 70, 136, 90, 1110, 1110, "v-blue", "1.110 €")}${P(x, 170, "zusammen 37.080 €", "v-green-fill", 28)}${N(x, 228, "steigt jährlich (§ 17)")}`],
        ["Kündigung", (x) => `${P(x, 62, "Probezeit 1–4 Monate", "v-gold-fill", 28)}${checkLine(x + 18, 118, "Oktober: ohne Frist", true)}${checkLine(x + 18, 150, "Februar: 4 Wochen + Grund", true)}${checkLine(x + 18, 182, "mündlich kündigen", false)}${N(x, 226, "immer schriftlich (§ 22)")}`],
      ]),
  },

  "re-rechte-pflichten-ausbildung": {
    title: "Rechte und Pflichten in der Ausbildung",
    question: "Was muss der Azubi, was muss der Betrieb?",
    alt: "Drei Felder: Pflichten des Azubis nach § 13 BBiG, Pflichten des Betriebs nach §§ 14 bis 17, Max' Fall mit ausbildungsfremden Aufgaben und dem Weg zur Ausbildungsberatung.",
    caption: "Autowaschen dient nicht dem Ausbildungszweck: Max spricht erst mit dem Ausbilder, dann mit der Kammer.",
    parts: [
      { label: "Pflichten des Azubis", note: "Lernen, Weisungen folgen, Berufsschule besuchen, schweigen, Ausbildungsnachweis führen." },
      { label: "Pflichten des Betriebs", note: "Ausbilden, Ausbildungsmittel kostenlos stellen, freistellen, Vergütung zahlen, Zeugnis ausstellen." },
      { label: "Konflikt lösen", note: "Max zeigt den Ausbildungsnachweis und wendet sich notfalls an die Ausbildungsberatung." },
    ],
    draw: () =>
      triptych([
        ["Azubi", (x) => `${P(x, 60, "lernen, sorgfältig arbeiten", "v-blue-fill", 26)}${P(x, 92, "Weisungen folgen", "v-blue-fill", 26)}${P(x, 124, "Berufsschule besuchen", "v-blue-fill", 26)}${P(x, 156, "schweigen", "v-blue-fill", 26)}${P(x, 188, "Ausbildungsnachweis", "v-blue-fill", 26)}${N(x, 236, "§ 13 BBiG")}`],
        ["Betrieb", (x) => `${P(x, 60, "alles Nötige ausbilden", "v-teal-fill", 26)}${P(x, 92, "Mittel kostenlos stellen", "v-teal-fill", 26)}${P(x, 124, "für Schule freistellen", "v-teal-fill", 26)}${P(x, 156, "Vergütung zahlen", "v-teal-fill", 26)}${P(x, 188, "Zeugnis ausstellen", "v-teal-fill", 26)}${N(x, 236, "§§ 14–17 BBiG")}`],
        ["Max' Fall", (x) => `${checkLine(x + 18, 80, "Chefauto waschen", false)}${checkLine(x + 18, 108, "nur Lager aufräumen", false)}${P(x, 124, "1. Gespräch mit Ausbilder", "v-gold-fill", 28)}${P(x, 160, "2. Ausbildungsberatung", "v-green-fill", 28)}${N(x, 218, "Nachweis zeigt,\nwas er wirklich tut")}`],
      ]),
  },

  "re-jugendarbeitsschutz-ausbildung": {
    title: "Jugendarbeitsschutz in der Ausbildung",
    question: "Ist Lenas Wochenplan in der Bäckerei erlaubt?",
    alt: "Drei Felder: Grenzen des JArbSchG, Lenas Woche mit Berufsschultag 8 Stunden und vier Tagen 5 bis 14 Uhr mit 1 Stunde Pause gleich 40 Stunden, Urlaub 27 Werktage mit 16 Jahren.",
    caption: "4 · 8 Std. + 8 Std. Berufsschule = 40 Std. an fünf Tagen; Beginn 5 Uhr ist in der Bäckerei ab 16 Jahren erlaubt.",
    parts: [
      { label: "Grenzen", note: "8 Std. täglich, 40 Std. wöchentlich, 6 bis 20 Uhr, Pausen, 12 Std. Freizeit, Fünf-Tage-Woche." },
      { label: "Lenas Woche", note: "Ein Berufsschultag zählt 8 Std., dazu vier Tage zu je 8 Std.: 40 Std., der Plan ist zulässig." },
      { label: "Urlaub", note: "30, 27 oder 25 Werktage je nach Alter zu Jahresbeginn; Lena war 16 und hat 27 Werktage." },
    ],
    draw: () =>
      triptych([
        ["Grenzen", (x) => `${shield(x + 112, 84, 0.9, "v-green")}${P(x, 118, "8 Std. am Tag, 40 pro Woche", "v-green-fill", 26)}${P(x, 148, "6–20 Uhr (Bäckerei ab 5)", "v-gold-fill", 26)}${P(x, 178, "über 6 Std.: 60 Min. Pause", "v-teal-fill", 26)}${P(x, 208, "12 Std. Freizeit", "v-blue-fill", 26)}`],
        ["Lenas Woche", (x) => `${clockIcon(x + 112, 84, 20)}${P(x, 114, "Di: Berufsschule = 8 Std.", "v-purple-fill", 28)}${P(x, 148, "4 Tage: 5–14 Uhr − 1 Std.", "v-soft-fill", 28)}${P(x, 182, "4 · 8 + 8 = 40 Std.", "v-green-fill", 28)}${N(x, 234, "zulässig; ab 4 Uhr erst mit 17")}`],
        ["Urlaub", (x) => `${label(x + 20, 84, "unter 16", "micro", "start")}${miniBar(x + 80, 72, 90, 30, 30, "v-blue", "30")}${label(x + 20, 116, "unter 17", "micro", "start")}${miniBar(x + 80, 104, 90, 27, 30, "v-green", "27")}${label(x + 20, 148, "unter 18", "micro", "start")}${miniBar(x + 80, 136, 90, 25, 30, "v-blue", "25")}${N(x, 192, "Werktage, Alter am\n1. Januar (§ 19)")}${N(x, 234, "Erstuntersuchung (§ 32)")}`],
      ]),
  },

  "re-geldgeschaefte-rechtlich": {
    title: "Geldgeschäfte rechtlich planen",
    question: "Welche Geldgeschäfte darfst du mit 16 allein abschließen?",
    alt: "Drei Felder: Stufen der Geschäftsfähigkeit unter 7, 7 bis 17 und ab 18 Jahren, Kontenvergleich mit Bank B 142,80 € im Jahr, Handyvertrag braucht Eltern, Prepaid vom Taschengeld nicht.",
    caption: "12 · 4,90 € + 12 · 30 · 0,20 € + 12 € = 142,80 € im Jahr bei Bank B; Bank A kostet Azubis 0 €.",
    parts: [
      { label: "Geschäftsfähigkeit", note: "Unter 7 geschäftsunfähig, 7 bis 17 beschränkt geschäftsfähig, ab 18 voll geschäftsfähig." },
      { label: "Konto vergleichen", note: "Bank B kostet 142,80 € im Jahr; Kai wählt Bank A, seine Eltern unterschreiben mit." },
      { label: "Verträge", note: "Handyvertrag nur mit Eltern, Prepaid vom Taschengeld wirksam (§ 110), Kredit zusätzlich mit Familiengericht." },
    ],
    draw: () =>
      triptych([
        ["Alter", (x) => `${P(x, 62, "unter 7: geschäftsunfähig", "v-coral-fill", 28)}${P(x, 100, "7–17: beschränkt", "v-gold-fill", 28)}${P(x, 138, "ab 18: voll", "v-green-fill", 28)}${N(x, 196, "§§ 2, 104, 106 BGB;\nBasiskonto: § 31 ZKG")}`],
        ["Kontenvergleich", (x) => `${coins(x + 112, 80, 0.8)}${P(x, 110, "B: 12 · 4,90 € = 58,80 €", "v-soft-fill", 28)}${P(x, 144, "+ 360 · 0,20 € = 72 €", "v-soft-fill", 28)}${P(x, 178, "+ Karte 12 € = 142,80 €", "v-coral-fill", 28)}${N(x, 232, "A: 0 € für Azubis")}`],
        ["Kai, 16", (x) => `${person(x + 112, 88, "v-blue")}${checkLine(x + 18, 128, "Konto mit Eltern", true)}${checkLine(x + 18, 156, "Prepaid vom Taschengeld", true)}${checkLine(x + 18, 184, "Handyvertrag allein", false)}${checkLine(x + 18, 212, "Kredit allein", false)}`],
      ]),
  },

  "re-onlinegeschaefte-sicherheit": {
    title: "Sicher online kaufen und bezahlen",
    question: "Wie schützt du dich beim Onlinekauf und beim Onlinebanking?",
    alt: "Drei Felder: Widerrufsrecht 14 Tage ab Erhalt der Ware, Fake-Shop-Warnzeichen, Onlinebanking mit zwei Faktoren, nie PIN oder TAN weitergeben, Sperr-Notruf 116 116.",
    caption: "Sneaker am 3. März erhalten, Widerruf am 10. März: innerhalb von 14 Tagen.",
    parts: [
      { label: "Widerruf", note: "Bei Unternehmen meist 14 Tage ohne Grund, bei Waren ab Erhalt (§§ 312g, 355, 356 BGB)." },
      { label: "Fake-Shops und Phishing", note: "Kein Impressum, Dumpingpreise, nur Vorkasse; Banken fragen nie per SMS oder Mail nach Daten." },
      { label: "Onlinebanking", note: "Zwei-Faktor-Freigabe, PIN und TAN geheim, Karte sofort über 116 116 sperren." },
    ],
    draw: () =>
      triptych([
        ["Widerruf", (x) => `${P(x, 66, "Ware erhalten: 3. März", "v-blue-fill")}${down(x, 100)}${P(x, 118, "Widerruf: 10. März", "v-green-fill")}${N(x, 176, "14 Tage ohne Grund\nab Erhalt der Ware")}${N(x, 228, "„zahlungspflichtig bestellen“")}`],
        ["Warnzeichen", (x) => `${checkLine(x + 18, 80, "kein Impressum", false)}${checkLine(x + 18, 110, "unrealistisch billig", false)}${checkLine(x + 18, 140, "nur Vorkasse", false)}${checkLine(x + 18, 170, "SMS mit Link: Daten bestätigen", false)}${N(x, 214, "Banking-App direkt öffnen,\nnie den Link")}`],
        ["Banking", (x) => `${shield(x + 112, 86, 0.9, "v-blue")}${P(x, 122, "zwei Faktoren: Passwort + App", "v-blue-fill", 28)}${P(x, 156, "PIN und TAN nie weitergeben", "v-gold-fill", 28)}${P(x, 190, "Sperr-Notruf 116 116", "v-coral-fill", 28)}${N(x, 240, "grob fahrlässig: meist volle Haftung")}`],
      ]),
  },

  "te-technikeinsatz-vergleichen": {
    title: "Technische Verfahren vergleichen: Rolle oder Sprühgerät?",
    question: "Ab welcher Fläche lohnt sich das Farbsprühgerät?",
    alt: "Drei Felder: Vergleichskriterien Zeit, Kosten, Qualität, Sicherheit und Umwelt, bei 40 m² spart das Sprühgerät 1 Stunde für 52,20 € mehr, bei 80 m² 4 Stunden für 59,40 € mehr, Kauf lohnt ab 7 Miettagen.",
    caption: "40 m²: Rolle 4 Std. und 24 €, Sprühgerät 3 Std. und 76,20 €; Kauf ab 299 : 45 ≈ 6,64, also ab 7 Tagen (Lernmodell).",
    parts: [
      { label: "Kriterien", note: "Zeitbedarf mit Vorbereitung, Kosten, Qualität, Sicherheit und Können, Umweltfolgen." },
      { label: "Menge entscheidet", note: "Bei 40 m² spart das Gerät 1 Stunde für 52,20 € mehr, bei 80 m² 4 Stunden für 59,40 € mehr." },
      { label: "Mieten oder kaufen", note: "Kaufpreis durch Tagesmiete: 299 : 45 ≈ 6,64, Kauf lohnt ab 7 Miettagen." },
    ],
    draw: () =>
      triptych([
        ["Kriterien", (x) => `${P(x, 60, "Zeit inkl. Abkleben", "v-blue-fill", 26)}${P(x, 92, "Kosten: Gerät, Farbe", "v-gold-fill", 26)}${P(x, 124, "Qualität", "v-teal-fill", 26)}${P(x, 156, "Sicherheit, Können", "v-green-fill", 26)}${P(x, 188, "Umwelt: Farbnebel", "v-orange-fill", 26)}`],
        ["Fläche", (x) => `${label(x + 20, 80, "40 m²: Rolle | Gerät", "micro", "start")}${miniBar(x + 20, 88, 120, 4, 8, "v-blue", "4 | 3 Std.")}${label(x + 20, 132, "80 m²: Rolle | Gerät", "micro", "start")}${miniBar(x + 20, 140, 120, 8, 8, "v-blue", "8 | 4 Std.")}${N(x, 192, "Vorbereitung frisst\nden Vorteil kleiner Flächen")}`],
        ["Mieten?", (x) => `${gear(x + 112, 86, 20, "v-purple")}${P(x, 120, "Miete 45 € pro Tag", "v-soft-fill", 28)}${P(x, 154, "Kauf 299 €", "v-soft-fill", 28)}${P(x, 188, "299 : 45 ≈ 6,64 → 7 Tage", "v-green-fill", 28)}`],
      ]),
  },

  "te-grenzen-machbarkeit": {
    title: "Grenzen der Machbarkeit bewerten",
    question: "Woran scheitert der Technikeinsatz, und welcher Kompromiss hilft?",
    alt: "Drei Felder: sechs Grenzen der Machbarkeit, Bewertung der CNC-Fräse mit Zeit knapp, Kosten 80 € über 50 € Budget, kein Können, Kompromiss Stichsäge und Rückwand vom Betrieb für 15 €.",
    caption: "Statt 80 € und sechs Wochen Wartezeit: Stichsäge unter Aufsicht und Zuschnitt der Rückwand für 15 € in zwei Wochen.",
    parts: [
      { label: "Sechs Grenzen", note: "Zeit, Kosten, Können, Sicherheit und Vorschriften, Ausstattung, Umwelt." },
      { label: "Bewerten", note: "CNC-Fräse beim Partnerbetrieb: Zeit knapp, 80 € über dem Budget von 50 €, kein eigenes Können." },
      { label: "Kompromiss", note: "Stichsäge unter Aufsicht, nur die Rückwand vom Betrieb: 15 €, nach zwei Wochen fertig." },
    ],
    draw: () =>
      triptych([
        ["Grenzen", (x) => `${P(x, 60, "Zeit", "v-blue-fill", 26)}${P(x, 92, "Kosten", "v-gold-fill", 26)}${P(x, 124, "Können", "v-teal-fill", 26)}${P(x, 156, "Sicherheit, Vorschriften", "v-coral-fill", 26)}${P(x, 188, "Ausstattung", "v-purple-fill", 26)}${P(x, 220, "Umwelt", "v-green-fill", 26)}`],
        ["CNC-Fräse", (x) => `${factory(x + 112, 90, 0.7)}${checkLine(x + 18, 140, "Zeit: 6 von 8 Wochen", false)}${checkLine(x + 18, 168, "Kosten: 80 € > 50 €", false)}${checkLine(x + 18, 196, "Können: fehlt", false)}${checkLine(x + 18, 224, "Sicherheit: Betrieb fräst", true)}`],
        ["Kompromiss", (x) => `${P(x, 66, "Stichsäge unter Aufsicht", "v-teal-fill")}${P(x, 104, "Rückwand vom Betrieb", "v-blue-fill")}${down(x, 138)}${P(x, 156, "15 €, nach 2 Wochen", "v-green-fill")}${N(x, 216, "gewichten statt\nnur aufzählen")}`],
      ]),
  },

  "te-qualitaetskontrolle-testverfahren": {
    title: "Qualitätskontrolle mit Sollwert, Toleranz und Stichprobe",
    question: "Wie sichert ein Unternehmen gleichbleibende Qualität?",
    alt: "Drei Felder: Sollwert 500 g mit Toleranz plus minus 5 g, Stichprobe mit 8 von 20 außerhalb gleich 40 % Ausschuss und nach dem Nachstellen 1 von 20 gleich 5 %, Testinstitut gegenüber Schultest.",
    caption: "8 : 20 · 100 % = 40 % Ausschuss; nach dem Nachstellen auf 500 g 1 : 20 · 100 % = 5 % (Lernmodell).",
    parts: [
      { label: "Sollwert und Toleranz", note: "500 g Füllmenge mit ± 5 g: Packungen zwischen 495 g und 505 g sind in Ordnung." },
      { label: "Stichprobe", note: "Bei 496 g und großer Streuung 40 % Ausschuss, nach Nachstellen und Wartung 5 %." },
      { label: "Profi oder Schule", note: "Institute nutzen Prüfprogramme, Prüfstände und viele Wiederholungen; Schultests bleiben einfacher." },
    ],
    draw: () =>
      triptych([
        ["Toleranz", (x) => `<rect x="${x + 30}" y="96" width="164" height="40" rx="4" class="v-soft-fill"/><rect x="${x + 72}" y="96" width="80" height="40" rx="4" class="v-green"/>${label(x + 72, 152, "495 g", "micro")}${label(x + 112, 120, "500 g", "micro")}${label(x + 152, 152, "505 g", "micro")}${N(x, 192, "Sollwert ± 5 g;\naußerhalb = Ausschuss")}`],
        ["Stichprobe", (x) => `${label(x + 20, 84, "496 g, große Streuung", "micro", "start")}${miniBar(x + 20, 92, 130, 40, 50, "v-coral", "40 %")}${label(x + 20, 140, "500 g, nach Wartung", "micro", "start")}${miniBar(x + 20, 148, 130, 5, 50, "v-green", "5 %")}${N(x, 204, "fehlerhaft : geprüft\n· 100 %")}`],
        ["Testverfahren", (x) => `${P(x, 62, "Institut: Prüfprogramm", "v-blue-fill", 28)}${P(x, 96, "Prüfstand, Labor", "v-blue-fill", 28)}${P(x, 130, "viele Wiederholungen", "v-blue-fill", 28)}${P(x, 176, "Schule: 3 Produkte, 1 Messung", "v-gold-fill", 28)}${N(x, 232, "gleiches Prinzip")}`],
      ]),
  },
};
