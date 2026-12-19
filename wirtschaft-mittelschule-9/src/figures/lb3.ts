import {
  arrow,
  checkLine,
  clockIcon,
  type ConceptFigure,
  factory,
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

export const LB3_FIGURES: Record<string, ConceptFigure> = {
  "bo-berufswahlportfolio": {
    title: "Das Berufswahlportfolio: sammeln, datieren, überprüfen",
    question: "Wie hilft dir das Portfolio, deinen Berufswunsch zu prüfen?",
    alt: "Drei Felder: Inhalte des Portfolios, Dokumentieren mit Datum, Überprüfung von Nils im Oktober mit neuem Beratungstermin und zweitem Praktikum.",
    caption: "Nils' Portfolio liefert Belege statt Bauchgefühl: Test, Praktikum, Rückmeldung und nächste Schritte.",
    parts: [
      { label: "Sammeln", note: "Interessen, Testergebnisse, Praktikumsberichte, Beratungsnotizen, Berufssteckbriefe, Bewerbungen und Fristen." },
      { label: "Dokumentieren", note: "Was du getan und herausgefunden hast, hältst du regelmäßig mit Datum fest." },
      { label: "Überprüfen", note: "Nils prüft im Oktober: Der Wunsch passt, aber er ergänzt Beratung und ein zweites Praktikum." },
    ],
    draw: () =>
      triptych([
        ["Sammeln", (x) => `${sheetDoc(x + 16, 58, 192, 150, "Mein Portfolio", ["Ich über mich: Check-U", "Berufe: Praktikumsbericht", "Beratung: Notizen", "Steckbriefe", "Bewerbung und Fristen"])}`],
        ["Dokumentieren", (x) => `${P(x, 66, "8. Kl.: Wunsch Kfz-Mechatroniker", "v-blue-fill", 28)}${P(x, 102, "Check-U: Technik hoch", "v-teal-fill", 28)}${P(x, 138, "Praktikum: Diagnose schwer", "v-gold-fill", 28)}${N(x, 200, "immer mit Datum")}`],
        ["Überprüfen", (x) => `${person(x + 112, 92, "v-blue")}${P(x, 118, "Wunsch passt noch?", "v-soft-fill", 28)}${checkLine(x + 18, 176, "Termin Berufsberatung", true)}${checkLine(x + 18, 206, "2. Praktikum Landmaschinen", true)}`],
      ]),
  },

  "bo-berufsspezifische-taetigkeiten": {
    title: "Anforderungsprofil und eigenes Profil vergleichen",
    question: "Wie gut passt dein Profil zu den Anforderungen eines Berufs?",
    alt: "Drei Felder: drei Arten von Anforderungen, Ayşes Profil 5, 2, 5, 5 gegen das Profil Elektroniker 6, 3, 5, 5, Passung 90 % gegen 50 % bei der Medizinischen Fachangestellten.",
    caption: "Abstand 1 + 1 + 0 + 0 = 2 Punkte; 100 % − 2 : 20 · 100 % = 90 % Passung (Lernmodell).",
    parts: [
      { label: "Arten von Anforderungen", note: "Fachliche Fähigkeiten, persönliche Eigenschaften und soziale Fähigkeiten." },
      { label: "Merkmal für Merkmal", note: "Elektroniker: 6, 3, 5, 5; Ayşe: 5, 2, 5, 5; die Abstände ergeben zusammen 2 Punkte." },
      { label: "Passung", note: "Zum Elektroniker passen 90 %, zur Medizinischen Fachangestellten mit 10 Punkten Abstand nur 50 %." },
    ],
    draw: () =>
      triptych([
        ["Anforderungen", (x) => `${P(x, 66, "fachlich: Schaltpläne lesen", "v-blue-fill")}${P(x, 106, "persönlich: Sorgfalt", "v-gold-fill")}${P(x, 146, "sozial: Kunden beraten", "v-teal-fill")}${N(x, 206, "BERUFENET nennt sie\nfür jeden Beruf")}`],
        ["Vergleich", (x) => `${label(x + 20, 78, "Technik", "micro", "start")}${label(x + 140, 78, "6 | 5", "micro", "start")}${label(x + 20, 104, "Kommunikation", "micro", "start")}${label(x + 140, 104, "3 | 2", "micro", "start")}${label(x + 20, 130, "Sorgfalt", "micro", "start")}${label(x + 140, 130, "5 | 5", "micro", "start")}${label(x + 20, 156, "Rechnen", "micro", "start")}${label(x + 140, 156, "5 | 5", "micro", "start")}${P(x, 176, "Abstand: 1 + 1 + 0 + 0 = 2", "v-soft-fill", 28)}${N(x, 230, "Beruf | Ayşe")}`],
        ["Passung", (x) => `${label(x + 20, 84, "Elektroniker", "micro", "start")}${miniBar(x + 20, 92, 140, 90, 100, "v-green", "90 %")}${label(x + 20, 140, "Med. Fachangestellte", "micro", "start")}${miniBar(x + 20, 148, 140, 50, 100, "v-coral", "50 %")}${N(x, 206, "ersetzt kein Gespräch,\nzeigt Übungsbedarf")}`],
      ]),
  },

  "bo-aus-weiter-fortbildung": {
    title: "Ausbildung, Weiterbildung, Fortbildung, Umschulung",
    question: "Wie geht es nach der Ausbildung beruflich weiter?",
    alt: "Drei Felder: duale Ausbildung in Betrieb und Berufsschule, Weiterbildung mit Schulungen, Fortbildung zur Meisterin mit Aufstiegs-BAföG und Umschulung als Wechsel in einen anderen Beruf.",
    caption: "Lauras Weg: Ausbildung → Schulungen zu Wärmepumpen → Meisterin mit Aufstiegs-BAföG.",
    parts: [
      { label: "Ausbildung", note: "Meist dual im Betrieb und in der Berufsschule, zwei bis dreieinhalb Jahre." },
      { label: "Weiterbildung", note: "Kurse und Schulungen halten dich auf dem neuesten Stand." },
      { label: "Fortbildung und Umschulung", note: "Aufstiegsfortbildung zu Meister oder Fachwirt (§ 1 Abs. 4 Nr. 2 BBiG), Techniker an der Fachschule; Umschulung in einen anderen Beruf (§ 1 Abs. 5 BBiG)." },
    ],
    draw: () =>
      triptych([
        ["Ausbildung", (x) => `${factory(x + 70, 98, 0.7)}${person(x + 160, 104, "v-blue")}${P(x, 136, "Betrieb + Berufsschule", "v-blue-fill")}${P(x, 174, "2 bis 3,5 Jahre", "v-soft-fill")}${N(x, 232, "erster Berufsabschluss")}`],
        ["Weiterbildung", (x) => `${P(x, 66, "Schulung Wärmepumpen", "v-teal-fill")}${P(x, 104, "Kurs Photovoltaik", "v-teal-fill")}${P(x, 142, "neue Vorschriften", "v-teal-fill")}${N(x, 204, "auf dem Laufenden\nbleiben")}`],
        ["Fortbildung", (x) => `${P(x, 62, "Meister · Techniker · Fachwirt", "v-green-fill", 28)}${P(x, 96, "Aufstiegs-BAföG hilft", "v-gold-fill", 28)}${P(x, 130, "Studium ohne Abitur möglich", "v-soft-fill", 28)}${P(x, 176, "Umschulung: anderer Beruf", "v-purple-fill", 28)}${N(x, 232, "§ 1 Abs. 4 und 5 BBiG")}`],
      ]),
  },

  "bo-berufsentscheidung": {
    title: "Eine begründete Berufsentscheidung",
    question: "Wie kommst du von deinen Kriterien zu einer Entscheidung mit Plan B?",
    alt: "Drei Felder: Kriterien mit Gewichten 40, 30, 20 und 10 %, Nutzwerte Lagerlogistik 3,7 und Industriemechaniker 4,2, Entscheidung mit Plan B.",
    caption: "Industriemechaniker: 5 · 0,4 + 4 · 0,3 + 3 · 0,2 + 4 · 0,1 = 4,2; Lagerlogistik 3,7.",
    parts: [
      { label: "Kriterien gewichten", note: "Interesse 40 %, Passung 30 %, Plätze in der Nähe 20 %, Verdienst 10 %." },
      { label: "Nutzwert berechnen", note: "Punkte mal Gewicht, dann addieren: Lagerlogistik 3,7, Industriemechaniker 4,2." },
      { label: "Entscheiden mit Plan B", note: "Can bewirbt sich als Industriemechaniker; Plan B ist die Lagerlogistik mit mehr freien Plätzen." },
    ],
    draw: () =>
      triptych([
        ["Gewichte", (x) => `${P(x, 62, "Interesse 40 %", "v-blue-fill", 28)}${P(x, 96, "Passung 30 %", "v-teal-fill", 28)}${P(x, 130, "Plätze in der Nähe 20 %", "v-gold-fill", 28)}${P(x, 164, "Verdienst 10 %", "v-orange-fill", 28)}${N(x, 222, "zusammen 100 %")}`],
        ["Nutzwert", (x) => `${label(x + 20, 84, "Lagerlogistik", "micro", "start")}${miniBar(x + 20, 92, 140, 3.7, 5, "v-blue", "3,7")}${label(x + 20, 140, "Industriemechaniker", "micro", "start")}${miniBar(x + 20, 148, 140, 4.2, 5, "v-green", "4,2")}${N(x, 206, "Belege aus dem\nPortfolio")}`],
        ["Entscheidung", (x) => `${checkLine(x + 18, 84, "Industriemechaniker", true)}${P(x, 102, "5 Bewerbungen", "v-green-fill", 28)}${P(x, 150, "Plan B: Lagerlogistik", "v-gold-fill", 28)}${N(x, 210, "Bauchgefühl widerspricht?\nKriterien prüfen")}`],
      ]),
  },

  "bo-lebensplan-startposition": {
    title: "Lebensplan und persönliche Startposition",
    question: "Passt dein Berufswunsch zu dem Leben, das du führen willst?",
    alt: "Drei Felder: Miras Lebensplan mit Heimatregion, Familie und Teilzeit, ihre Startposition mit Abschluss, Noten und fehlendem Führerschein, Hindernisse und zwei Wege.",
    caption: "Mira verfolgt Mediengestalterin und Kauffrau für Marketingkommunikation gleichzeitig.",
    parts: [
      { label: "Lebensplanentwurf", note: "Wohnort, Familie, Freizeit, Einkommen und Arbeitszeiten in zehn bis fünfzehn Jahren." },
      { label: "Startposition", note: "Abschluss, Noten, Stärken, Mobilität und Unterstützung: Mira hat gute Noten, aber keinen Führerschein." },
      { label: "Hindernisse und Wege", note: "Wenige Plätze und weite Wege sind Hindernisse von außen; Mira verfolgt deshalb zwei Berufe." },
    ],
    draw: () =>
      triptych([
        ["Lebensplan", (x) => `${person(x + 112, 92, "v-purple")}${P(x, 118, "Heimatregion", "v-teal-fill", 28)}${P(x, 152, "Familie", "v-gold-fill", 28)}${P(x, 186, "später Teilzeit", "v-blue-fill", 28)}`],
        ["Startposition", (x) => `${checkLine(x + 18, 84, "mittlerer Abschluss in Sicht", true)}${checkLine(x + 18, 116, "Deutsch und Kunst gut", true)}${checkLine(x + 18, 148, "kein Führerschein", false)}${checkLine(x + 18, 180, "wenige Plätze in der Nähe", false)}`],
        ["Zwei Wege", (x) => `${P(x, 66, "Mediengestalterin (München)", "v-purple-fill")}${P(x, 106, "Kauffrau Marketing (Region)", "v-green-fill")}${N(x, 172, "beide Wege verfolgen,\nHindernisse angehen")}`],
      ]),
  },

  "bo-betriebspraktikum-reflexion": {
    title: "Betriebspraktikum: vorher, währenddessen, danach",
    question: "Wie machst du aus einer Praktikumswoche eine Entscheidungshilfe?",
    alt: "Drei Felder: Elifs Ziel vor dem Praktikum, Tagesprotokoll vom Dienstag in der Apotheke, Reflexion mit Rückmeldung der Betreuerin.",
    caption: "Sorgfalt sehr gut, Kundengespräch ausbaufähig: Elif bleibt bei ihrem Wunschberuf und übt das Gespräch.",
    parts: [
      { label: "Vorher: Ziele", note: "Elif will klären, ob ihr Kundenkontakt und genaues Arbeiten liegen." },
      { label: "Währenddessen: festhalten", note: "Täglich ein Protokoll mit Tätigkeiten und Eindrücken; Fotos nur mit Erlaubnis." },
      { label: "Danach: reflektieren", note: "Rückmeldung des Betriebs und eigene Eindrücke bestätigen oder ändern den Berufswunsch." },
    ],
    draw: () =>
      triptych([
        ["Vorher", (x) => `${P(x, 66, "Ziel: Kundenkontakt?", "v-blue-fill")}${P(x, 106, "Ziel: genaues Arbeiten?", "v-blue-fill")}${N(x, 170, "Fragen aufschreiben,\ndie du klären willst")}`],
        ["Protokoll", (x) => `${sheetDoc(x + 16, 58, 192, 130, "Dienstag", ["Rezepte sortiert", "Ware eingeräumt", "Salbe mischen gesehen", "Kundin zur Kasse begleitet"])}${N(x, 216, "jeden Tag festhalten")}`],
        ["Reflexion", (x) => `${checkLine(x + 18, 84, "Sorgfalt: sehr gut", true)}${checkLine(x + 18, 116, "Kundengespräch: ausbaufähig", false)}${P(x, 140, "Beruf passt: PKA", "v-green-fill", 28)}${P(x, 176, "Bericht als Plakat", "v-gold-fill", 28)}`],
      ]),
  },

  "bo-berufsberatung-informationen": {
    title: "Berufsberatung und weitere Informationsquellen",
    question: "Welche Quelle beantwortet welche Frage?",
    alt: "Drei Felder: Berufsberatung mit Portfolio, BERUFENET und Check-U, Lehrstellenbörse, Messe und Gespräch mit Azubis.",
    caption: "Luca bringt sein Portfolio zur Beratung und bekommt ein Praktikum im Systemhaus empfohlen.",
    parts: [
      { label: "Berufsberatung", note: "Kostenlos, mit Termin; das mitgebrachte Portfolio macht die Beratung persönlich." },
      { label: "Online-Quellen", note: "BERUFENET mit Steckbriefen, Check-U zur Selbsterkundung, Jobsuche und Lehrstellenbörsen." },
      { label: "Direkter Kontakt", note: "Messen, Tage der offenen Tür und Gespräche mit Azubis zeigen den Alltag im Betrieb." },
    ],
    draw: () =>
      triptych([
        ["Beratung", (x) => `${person(x + 70, 98, "v-blue")}${person(x + 154, 98, "v-teal")}${P(x, 124, "Termin vereinbaren", "v-blue-fill", 28)}${P(x, 160, "Portfolio mitbringen", "v-gold-fill", 28)}${N(x, 218, "kostenlos")}`],
        ["Online", (x) => `${P(x, 62, "BERUFENET: Steckbriefe", "v-blue-fill", 28)}${P(x, 96, "Check-U: Selbsterkundung", "v-teal-fill", 28)}${P(x, 130, "Jobsuche der Agentur", "v-gold-fill", 28)}${P(x, 164, "Lehrstellenbörse", "v-orange-fill", 28)}${N(x, 222, "verlässlich und vollständig")}`],
        ["Kontakt", (x) => `${stall(x + 112, 88, 0.9)}${P(x, 124, "Ausbildungsmesse", "v-purple-fill", 28)}${P(x, 160, "Tag der offenen Tür", "v-teal-fill", 28)}${P(x, 196, "Azubis fragen", "v-green-fill", 28)}`],
      ]),
  },

  "bo-bewerbungsmappe-ausbildung": {
    title: "Eine vollständige Bewerbung, rückwärts geplant",
    question: "Was gehört in die Bewerbung, und wann musst du anfangen?",
    alt: "Drei Felder: Bestandteile der Bewerbung, Online-Bewerbung als eine PDF-Datei, Rückwärtsplanung mit 8 Bewerbungen zu 2 Stunden gleich 16 Stunden und 4 Wochen.",
    caption: "8 · 2 Std. = 16 Std.; 16 : 4 Std. pro Woche = 4 Wochen vor der Frist am 31. Oktober 2026.",
    parts: [
      { label: "Bestandteile", note: "Anschreiben, tabellarischer Lebenslauf, die letzten beiden Zeugnisse, Praktikums- und weitere Nachweise." },
      { label: "Online", note: "Alles in einer PDF-Datei mit sinnvollem Namen und einer seriösen E-Mail-Adresse." },
      { label: "Rückwärts planen", note: "Für acht angepasste Anschreiben braucht Jana 16 Stunden, bei 4 Stunden pro Woche also 4 Wochen." },
    ],
    draw: () =>
      triptych([
        ["Mappe", (x) => `${sheetDoc(x + 16, 58, 192, 130, "Bewerbung", ["1 Anschreiben", "2 Lebenslauf", "3 letzte 2 Zeugnisse", "4 Praktikumsnachweise", "5 weitere Nachweise"])}${N(x, 216, "Anschreiben je Betrieb\nanpassen")}`],
        ["Online", (x) => `${P(x, 66, "eine PDF-Datei", "v-blue-fill")}${P(x, 106, "Bewerbung_Name_Beruf.pdf", "v-soft-fill")}${P(x, 146, "seriöse E-Mail-Adresse", "v-teal-fill")}${N(x, 210, "keine Partyfotos,\nkeine Originale")}`],
        ["Zeitplan", (x) => `${P(x, 62, "Frist: 31. Oktober 2026", "v-coral-fill", 28)}${P(x, 98, "8 · 2 Std. = 16 Std.", "v-soft-fill", 28)}${P(x, 134, "16 : 4 = 4 Wochen", "v-gold-fill", 28)}${P(x, 170, "Start Ende September", "v-green-fill", 28)}${N(x, 228, "Beginn: 1. September 2027")}`],
      ]),
  },

  "bo-vorstellungsgespraech": {
    title: "Das Vorstellungsgespräch vorbereiten und erproben",
    question: "Was entscheidet darüber, wie du im Gespräch wirkst?",
    alt: "Drei Felder: inhaltliche Vorbereitung, Organisation mit Anfahrt und Unterlagen, persönliche Wirkung mit Kleidung, Gestik, Mimik und Sprache im Rollenspiel.",
    caption: "Kims zweite Antwort nennt den Betrieb und das Praktikum; dazu aufrechte Haltung und Blickkontakt.",
    parts: [
      { label: "Inhalt", note: "Wissen über Betrieb und Beruf, Antworten auf typische Fragen und eigene Fragen." },
      { label: "Organisation", note: "Anfahrt mit Puffer, Name der Ansprechperson, Unterlagen und Notizblock." },
      { label: "Wirkung", note: "Kleidung, Gestik, Mimik und Sprache; im Rollenspiel beobachtet und verbessert." },
    ],
    draw: () =>
      triptych([
        ["Inhalt", (x) => `${P(x, 62, "Was macht der Betrieb?", "v-blue-fill", 28)}${P(x, 96, "Warum dieser Beruf?", "v-blue-fill", 28)}${P(x, 130, "Stärken und Schwächen", "v-teal-fill", 28)}${P(x, 164, "eigene Fragen", "v-gold-fill", 28)}`],
        ["Organisation", (x) => `${clockIcon(x + 112, 88, 22)}${P(x, 124, "Anfahrt mit Puffer", "v-soft-fill", 28)}${P(x, 160, "Ansprechperson kennen", "v-soft-fill", 28)}${P(x, 196, "Unterlagen und Block", "v-soft-fill", 28)}`],
        ["Wirkung", (x) => `${checkLine(x + 18, 80, "Kleidung: passend", true)}${checkLine(x + 18, 108, "Gestik: offen, ruhig", true)}${checkLine(x + 18, 136, "Mimik: Blickkontakt", true)}${checkLine(x + 18, 164, "Sprache: deutlich", true)}${checkLine(x + 18, 200, "„keine Ahnung, halt“", false)}`],
      ]),
  },

  "bo-regionaler-arbeitsmarkt": {
    title: "Der regionale Ausbildungsmarkt",
    question: "Wie viele Plätze kommen auf 100 Suchende, und was folgt daraus?",
    alt: "Drei Felder: Angebot und Nachfrage im Agenturbezirk mit ANR 95, Unterschiede nach Beruf mit ANR 50 bei Bankkaufleuten und ANR 200 im Lebensmittelhandwerk, mittlerer Schulabschluss öffnet zusätzliche Berufe.",
    caption: "ANR = 1.900 : 2.000 · 100 = 95 (Modellzahlen); unter 100 gibt es mehr Bewerbende als Plätze.",
    parts: [
      { label: "Angebot und Nachfrage", note: "1.900 Plätze für 2.000 Suchende ergeben eine ANR von 95." },
      { label: "Nach Beruf", note: "Bankkaufleute ANR 50, Lebensmittelhandwerk ANR 200: Die Chancen unterscheiden sich stark." },
      { label: "Mittlerer Schulabschluss", note: "Er öffnet zusätzliche Berufe und kann die Ausbildungszeit in manchen Berufen verkürzen." },
    ],
    draw: () =>
      triptych([
        ["Bezirk", (x) => `${P(x, 66, "1.900 Plätze", "v-blue-fill")}${P(x, 106, "2.000 Suchende", "v-orange-fill")}${down(x, 140)}${P(x, 158, "ANR = 95", "v-gold-fill")}${N(x, 218, "95 Plätze auf\n100 Suchende")}`],
        ["Nach Beruf", (x) => `${label(x + 20, 84, "Bankkaufleute", "micro", "start")}${miniBar(x + 20, 92, 140, 50, 200, "v-coral", "50")}${label(x + 20, 136, "Lebensmittelhandwerk", "micro", "start")}${miniBar(x + 20, 144, 140, 200, 200, "v-green", "200")}${N(x, 200, "flexibel sein\nerhöht die Chancen")}`],
        ["Abschluss", (x) => `${person(x + 112, 92, "v-green")}${P(x, 118, "kaufmännische Berufe", "v-blue-fill", 28)}${P(x, 152, "IT- und Gesundheitsberufe", "v-teal-fill", 28)}${P(x, 186, "teils kürzere Ausbildung", "v-gold-fill", 28)}`],
      ]),
  },
};
