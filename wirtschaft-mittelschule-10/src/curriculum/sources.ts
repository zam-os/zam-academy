import type { Track } from "../model/types";

export const EDITORIAL_DATE = "5. Dezember 2026";
export const CURRICULUM_URL_M =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/wib/mittlere-reife-klasse";

export interface StageSpec {
  lb: number;
  title: string;
  subtitle: string;
  tracks: Track[];
  hue: number;
}

/** One stage per Lernbereich, each with its own accent colour (hue for CSS tokens). */
export const STAGES: StageSpec[] = [
  {
    lb: 1,
    title: "Projekt",
    subtitle: "Schülerfirma und Planspiel nach der vollständigen Handlung, Leittextmethode selbständig",
    tracks: ["M"],
    hue: 168,
  },
  {
    lb: 2,
    title: "Berufsorientierung",
    subtitle: "Berufswahlprozess abschließen, Wege nach dem mittleren Schulabschluss, Existenzgründung, Bewerbung",
    tracks: ["M"],
    hue: 215,
  },
  {
    lb: 3,
    title: "Wirtschaft",
    subtitle: "Regionale Wirtschaft, Standortfaktoren, Strukturwandel, globale Verflechtungen, Innovation, GmbH und AG, Börse und Aktie",
    tracks: ["M"],
    hue: 282,
  },
  {
    lb: 4,
    title: "Recht",
    subtitle: "Bürgerliches und öffentliches Recht, Handlungsfreiheit, Gerichte und Vertragsfreiheit",
    tracks: ["M"],
    hue: 350,
  },
  {
    lb: 5,
    title: "Technik",
    subtitle: "Technische Innovation und wirtschaftliche Entwicklung",
    tracks: ["M"],
    hue: 128,
  },
];

const gii = (path: string) => `https://www.gesetze-im-internet.de/${path}.html`;
const bpb = (id: number, slug: string) =>
  `https://www.bpb.de/kurz-knapp/lexika/lexikon-der-wirtschaft/${id}/${slug}/`;

/** Every link was fetched on 5 December 2026 and its real page title read (see ../docs/wirtschaft-mittelschule-10-coverage.md). */
export const SOURCES = [
  { id: "lpm", label: "LehrplanPLUS · Wirtschaft und Beruf M10 (Mittlere-Reife-Klasse)", url: CURRICULUM_URL_M },
  { id: "lpm9", label: "LehrplanPLUS · Wirtschaft und Beruf M9 (Mittlere-Reife-Klasse)", url: "https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/wib/mittlere-reife-klasse" },
  { id: "profil", label: "LehrplanPLUS · Fachprofil Wirtschaft und Beruf an der Mittelschule", url: "https://www.lehrplanplus.bayern.de/fachprofil/mittelschule/wib" },
  { id: "mso", label: "BayMSO Anlage 1 · Stundentafel für die Mittelschule", url: "https://www.gesetze-bayern.de/Content/Document/BayMSO-ANL_1" },
  { id: "meinberuf", label: "meinBERUF · Bundesagentur für Arbeit", url: "https://www.arbeitsagentur.de/bildung" },
  { id: "baausbildung", label: "Ausbildung · Bundesagentur für Arbeit", url: "https://www.arbeitsagentur.de/bildung/ausbildung" },
  { id: "berufenet", label: "BERUFENET · Bundesagentur für Arbeit", url: "https://web.arbeitsagentur.de/berufenet/" },
  { id: "checku", label: "Check-U: Der Berufsorientierungstest · Bundesagentur für Arbeit", url: "https://www.arbeitsagentur.de/bildung/welche-ausbildung-welches-studium-passt" },
  { id: "beratung", label: "So hilft dir die Berufsberatung bei der Berufswahl · Bundesagentur für Arbeit", url: "https://www.arbeitsagentur.de/bildung/noch-planlos/hilfe-berufswahl" },
  { id: "bewerbung", label: "Bewerbung · Bundesagentur für Arbeit", url: "https://www.arbeitsagentur.de/bildung/bewerbung" },
  { id: "lehrstellenradar", label: "Lehrstellenradar der Handwerkskammern", url: "https://www.lehrstellen-radar.de/" },
  { id: "ihk", label: "Industrie- und Handelskammern (IHK)", url: "https://www.ihk.de/" },
  { id: "aufstieg", label: "Aufstiegs-BAföG · Förderung der Fortbildung", url: "https://www.aufstiegs-bafoeg.de/" },
  { id: "berufswahlpass", label: "Berufswahlpass und berufswahlapp · BMBFSFJ Bildungsketten", url: "https://www.berufswahlpass.de/" },
  { id: "fos", label: "Fachoberschule · Bayerisches Kultusministerium", url: "https://www.km.bayern.de/eltern/schularten/fachoberschule.html" },
  { id: "bos", label: "Berufsoberschule · Bayerisches Kultusministerium", url: "https://www.km.bayern.de/eltern/schularten/berufsoberschule.html" },
  { id: "fachschule", label: "Fachschule · Bayerisches Kultusministerium", url: "https://www.km.bayern.de/eltern/schularten/fachschule.html" },
  { id: "existenz", label: "Existenzgründungsportal des Bundes", url: "https://www.existenzgruender.de/" },
  { id: "bpbExistenz", label: "bpb · Lexikon der Wirtschaft: Existenzgründung", url: bpb(19308, "existenzgruendung") },
  { id: "bpbAktien", label: "bpb · Lexikon der Wirtschaft: Aktien", url: bpb(18568, "aktien") },
  { id: "bpbBoerse", label: "bpb · Lexikon der Wirtschaft: Börse", url: bpb(18982, "boerse") },
  { id: "bpbAG", label: "bpb · Lexikon der Wirtschaft: Aktiengesellschaft", url: bpb(18574, "aktiengesellschaft") },
  { id: "bpbGmbh", label: "bpb · Lexikon der Wirtschaft: GmbH", url: bpb(19536, "gmbh") },
  { id: "bpbKapital", label: "bpb · Lexikon der Wirtschaft: Kapitalgesellschaft", url: bpb(19936, "kapitalgesellschaft") },
  { id: "bpbPersonen", label: "bpb · Lexikon der Wirtschaft: Personengesellschaften", url: bpb(20278, "personengesellschaften") },
  { id: "bpbFormen", label: "bpb · Lexikon der Wirtschaft: Unternehmensformen", url: bpb(20921, "unternehmensformen") },
  { id: "bpbStandort", label: "bpb · Lexikon der Wirtschaft: Standort", url: bpb(20718, "standort") },
  { id: "bpbStruktur", label: "bpb · Lexikon der Wirtschaft: Strukturwandel", url: bpb(20784, "strukturwandel") },
  { id: "bpbStrukturpolitik", label: "bpb · Lexikon der Wirtschaft: Strukturpolitik", url: bpb(20783, "strukturpolitik") },
  { id: "bpbGlobal", label: "bpb · Lexikon der Wirtschaft: Globalisierung", url: bpb(19533, "globalisierung") },
  { id: "bpbAussenhandel", label: "bpb · Lexikon der Wirtschaft: Außenhandel", url: bpb(18746, "aussenhandel") },
  { id: "bpbKreislauf", label: "bpb · Lexikon der Wirtschaft: erweiterter Wirtschaftskreislauf", url: bpb(19245, "erweiterter-wirtschaftskreislauf") },
  { id: "bpbInnovation", label: "bpb · Lexikon der Wirtschaft: Innovation", url: bpb(19734, "innovation") },
  { id: "bpbWettbewerb", label: "bpb · Lexikon der Wirtschaft: Wettbewerb", url: bpb(21127, "wettbewerb") },
  { id: "bpbFortschritt", label: "bpb · Lexikon der Wirtschaft: technischer Fortschritt", url: bpb(20828, "technischer-fortschritt") },
  { id: "bpbDividende", label: "bpb · Lexikon der Wirtschaft: Dividende", url: bpb(19076, "dividende") },
  { id: "bpbDivRendite", label: "bpb · Lexikon der Wirtschaft: Dividendenrendite", url: bpb(19079, "dividendenrendite") },
  { id: "bpbFonds", label: "bpb · Lexikon der Wirtschaft: Aktienfonds", url: bpb(18573, "aktienfonds") },
  { id: "destatisAussenhandel", label: "Statistisches Bundesamt · Außenhandel", url: "https://www.destatis.de/DE/Themen/Wirtschaft/Aussenhandel/_inhalt.html" },
  { id: "deutscheboerse", label: "Deutsche Börse Group", url: "https://www.deutsche-boerse.com/" },
  { id: "gmbhg5", label: "GmbHG § 5 · Stammkapital (mindestens 25.000 Euro)", url: gii("gmbhg/__5") },
  { id: "aktg7", label: "AktG § 7 · Mindestnennbetrag des Grundkapitals (50.000 Euro)", url: gii("aktg/__7") },
  { id: "aktg8", label: "AktG § 8 · Form und Mindestbeträge der Aktien", url: gii("aktg/__8") },
  { id: "hgb105", label: "HGB § 105 · Offene Handelsgesellschaft (OHG)", url: gii("hgb/__105") },
  { id: "hgb161", label: "HGB § 161 · Kommanditgesellschaft (KG)", url: gii("hgb/__161") },
  { id: "bgb705", label: "BGB § 705 · Rechtsnatur der Gesellschaft (GbR)", url: gii("bgb/__705") },
  { id: "gewo1", label: "GewO § 1 · Grundsatz der Gewerbefreiheit", url: gii("gewo/__1") },
  { id: "gg2", label: "GG Art. 2 · Freie Entfaltung der Persönlichkeit, Handlungsfreiheit", url: gii("gg/art_2") },
  { id: "gg91a", label: "GG Art. 91a · Gemeinschaftsaufgabe regionale Wirtschaftsstruktur", url: gii("gg/art_91a") },
  { id: "bgb145", label: "BGB § 145 · Bindung an den Antrag", url: gii("bgb/__145") },
  { id: "bgb134", label: "BGB § 134 · Gesetzliches Verbot", url: gii("bgb/__134") },
  { id: "bgb138", label: "BGB § 138 · Sittenwidriges Rechtsgeschäft, Wucher", url: gii("bgb/__138") },
  { id: "zpo91", label: "ZPO § 91 · Grundsatz und Umfang der Kostenpflicht", url: gii("zpo/__91") },
  { id: "owig67", label: "OWiG § 67 · Einspruch gegen den Bußgeldbescheid (Form und Frist)", url: gii("owig_1968/__67") },
  { id: "owig68", label: "OWiG § 68 · Zuständiges Gericht (Amtsgericht)", url: gii("owig_1968/__68") },
  { id: "gkgAnl2", label: "GKG Anlage 2 · Gebührentabelle (Streitwert bis … Euro)", url: gii("gkg_2004/anlage_2") },
  { id: "gkgAnl1", label: "GKG Anlage 1 · Gebührenverzeichnis (KV 1100 Mahnverfahren, KV 1210 Verfahren)", url: gii("gkg_2004/anlage_1") },
];

export const FORMULAS: Array<{ lb: number; name: string; rule: string; lesson: string }> = [
  { lb: 1, name: "Vollständige Handlung (5 Phasen)", rule: "Projektinitiative → Projektplanung → Projektdurchführung → Projektpräsentation → Projektreflexion", lesson: "pr-schuelerfirma-handlung" },
  { lb: 1, name: "Soll-Ist-Vergleich (Gewinn)", rule: "Gewinn = Einnahmen − Ausgaben; Abweichung = Ist − Soll; Abweichung in % = Abweichung : Soll · 100", lesson: "pr-schuelerfirma-handlung" },
  { lb: 1, name: "Leittextmethode (6 Schritte)", rule: "Informieren → Planen → Entscheiden → Ausführen → Kontrollieren → Bewerten; eigene Leitfragen und Kontrollkriterien", lesson: "pr-leittext-selbstaendig" },
  { lb: 1, name: "Projektzeit mit Puffer", rule: "Gesamtzeit = Arbeitszeit · (1 + Puffer in % : 100); Wochen = Gesamtzeit : Projektstunden pro Woche (aufrunden)", lesson: "pr-leittext-selbstaendig" },
  { lb: 2, name: "Berufswahlportfolio", rule: "Interessen und Stärken · Praktikumsberichte · Beratungsnotizen · Bewerbungsunterlagen · Termine; Entscheidung und Plan B dokumentieren", lesson: "bo-berufswahlportfolio" },
  { lb: 2, name: "Wege nach dem mittleren Schulabschluss", rule: "Ausbildung (dual/schulisch) · FOS/BOS: 12. Klasse Fachhochschulreife, 13. Klasse fachgebundene Hochschulreife (+2. Fremdsprache allgemeine) · Fachschule (Techniker) · Aufstieg (Meister, Fachwirt)", lesson: "bo-wege-nach-mittlerem-abschluss" },
  { lb: 2, name: "Angebots-Nachfrage-Relation", rule: "ANR = Ausbildungsangebote : Nachfragende · 100 (unter 100: mehr Bewerbende als Plätze)", lesson: "bo-arbeitsmarkt-beratung" },
  { lb: 2, name: "Break-even der Gründung", rule: "Deckungsbeitrag = Preis − variable Kosten je Stück; Break-even = Fixkosten : Deckungsbeitrag (aufrunden); Gewinn = Menge · Deckungsbeitrag − Fixkosten", lesson: "bo-existenzgruendung" },
  { lb: 2, name: "Bewerbungsmappe", rule: "Anschreiben · Lebenslauf · Zeugnisse · Praktikumsbescheinigungen; online als eine PDF-Datei mit sprechendem Dateinamen", lesson: "bo-bewerbungsmappe" },
  { lb: 2, name: "Persönliche Wirkung im Gespräch", rule: "Kleidung · Gestik · Mimik · Sprache; inhaltliche und organisatorische Vorbereitung", lesson: "bo-vorstellungsgespraech" },
  { lb: 3, name: "Zusammenschau der Region", rule: "Branche · Rechtsform · Beschäftigte · Produkte · Ausbildungsangebote; Anteil = Beschäftigte einer Gruppe : alle · 100 %", lesson: "wi-region-unternehmen" },
  { lb: 3, name: "Standortfaktoren und Nutzwert", rule: "Hart: Verkehr, Flächen, Fachkräfte, Abgaben · weich: Image, Freizeit, Kultur; Nutzwert = Summe aus Punkte · Gewicht (Gewichte = 100 %)", lesson: "wi-standortfaktoren" },
  { lb: 3, name: "Strukturwandel (Sektoren)", rule: "Anteil = Erwerbstätige im Sektor : alle · 100 %; Wandel durch Technik, Globalisierung und Tertiarisierung", lesson: "wi-strukturwandel" },
  { lb: 3, name: "Standortsicherung", rule: "Gründungen = Fördersumme : Kosten je Gründung; Arbeitsplätze = Gründungen · Plätze je Gründung; Maßnahmen bewerten nach Kosten, Nutzen und Nachhaltigkeit", lesson: "wi-standortsicherung" },
  { lb: 3, name: "Exportquote", rule: "Exportquote = Exporte : Produktion · 100 %; Export-Einnahmen fließen ins Inland, Import-Ausgaben ins Ausland (erweiterter Wirtschaftskreislauf)", lesson: "wi-global-verflechtung" },
  { lb: 3, name: "Amortisation einer Innovation", rule: "Netto-Mehrerlös = Mehrerlös − Mehrkosten je Jahr; Amortisation = Entwicklungskosten : Netto-Mehrerlös (aufrunden)", lesson: "wi-innovation-wettbewerb" },
  { lb: 3, name: "Mindestkapital GmbH und AG", rule: "GmbH: Stammkapital ≥ 25.000 € (§ 5 GmbHG), Summe der Geschäftsanteile = Stammkapital · AG: Grundkapital ≥ 50.000 € (§ 7 AktG), Stückaktie ≥ 1 € (§ 8 AktG)", lesson: "wi-rechtsformen-gmbh-ag" },
  { lb: 3, name: "Aktienkauf und Dividende", rule: "Kaufkosten = Stückzahl · Kurs + Ordergebühr; Dividende = Stückzahl · Dividende je Aktie; Dividendenrendite = Dividende je Aktie : Kurs · 100 %", lesson: "wi-boerse-aktie" },
  { lb: 3, name: "Gesamtrendite einer Aktie", rule: "Gesamtrendite = (Kursgewinn + Dividenden) : Kaufkurs · 100 %; langfristiges Beobachten statt tägliches Erschrecken", lesson: "wi-boerse-aktie" },
  { lb: 3, name: "Chancen und Risiken streuen", rule: "Erwartete Rendite und schlechtes Jahr = Summe aus Anteil · Modellwert; Aktienfonds streuen über viele Unternehmen (magisches Dreieck aus WiB 9)", lesson: "wi-aktien-chancen-risiken" },
  { lb: 4, name: "Bürgerliches und öffentliches Recht", rule: "Bürgerliches Recht: Gleichgeordnete (BGB: Kauf, Miete, Familie, Erbe) · öffentliches Recht: Staat hoheitlich (Verwaltung, Strafrecht, Sozialrecht)", lesson: "re-buergerliches-oeffentliches-recht" },
  { lb: 4, name: "Handlungsfreiheit und Schranken", rule: "Art. 2 Abs. 1 GG: freie Entfaltung, soweit nicht Rechte anderer, verfassungsmäßige Ordnung oder Sittengesetz entgegenstehen", lesson: "re-handlungsfreiheit" },
  { lb: 4, name: "Gerichtskosten und Kostenpflicht", rule: "Klage: 3,0 · 1,0-Gebühr (KV 1210) · Mahnverfahren: 0,5, mind. 38 € (KV 1100); die unterliegende Partei trägt die Kosten (§ 91 ZPO)", lesson: "re-gerichte-rechtsdurchsetzung" },
  { lb: 4, name: "Vertragsfreiheit und Grenzen", rule: "Vertrag = Antrag + Annahme (§ 145 BGB: Bindung an den Antrag); Grenzen: § 134 (Verbot), § 138 (Sittenwidrigkeit, Wucher)", lesson: "re-vertragsfreiheit" },
  { lb: 4, name: "Kaufvertragssumme", rule: "Zwischensumme = Menge · Preis; Rabatt = Zwischensumme · Rabatt in % : 100; Gesamt = Zwischensumme − Rabatt + Versand", lesson: "re-vertragsfreiheit" },
  { lb: 5, name: "Produktivität und Stückkosten", rule: "Produktivität = Stück : Stunden; Stückkosten der Arbeit = Stundenlohn : Stück je Stunde; Zuwachs in % = (neu − alt) : alt · 100", lesson: "te-innovation-wirtschaft" },
  { lb: 5, name: "Automatisierung im Lernmodell", rule: "Wegfallende einfache Stellen werden durch neue Fachkraftstellen ersetzt; Weiterbildung entscheidet, wer sie besetzen kann", lesson: "te-innovation-wirtschaft" },
];
