import type { Stage, Track } from "../model/types";

export const CURRICULUM_URLS: Record<Track, string> = {
  WWG: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/wirtschaft-und-recht/wwg",
  andere: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/wirtschaft-und-recht/andere",
};
export const EDITORIAL_DATE = "07.12.2026";

/** How the app names each Fachlehrplan. */
export const TRACK_LABELS: Record<Track, string> = {
  WWG: "Wirtschaftswissenschaftliches Gymnasium (WWG)",
  andere: "Andere Ausbildungsrichtungen (HG, SG, NTG, MuG, SWG)",
};
export const TRACK_SHORT: Record<Track, string> = { WWG: "WWG", andere: "HG · SG · NTG · MuG · SWG" };

/**
 * The Lernbereiche of both plans, in the order of each plan; `accent` gives each its colour.
 * The other plan's LB 1 to LB 4 are WWG LB 1, 2, 3 and 6 word for word, so they keep those colours.
 */
export const STAGES: Stage[] = [
  {
    track: "WWG",
    lb: 1,
    title: "Die Wirtschaftsordnung als Handlungsrahmen",
    subtitle: "Preise, Marktversagen, Soziale Marktwirtschaft, Kreislauf und BIP",
    hours: 24,
    glyph: "🏛️",
    accent: 1,
  },
  {
    track: "WWG",
    lb: 2,
    title: "Recht als Handlungsrahmen",
    subtitle: "Gerechtigkeit, Rechtsstaat, Rechtsgebiete und Eigentum",
    hours: 12,
    glyph: "⚖️",
    accent: 2,
  },
  {
    track: "WWG",
    lb: 3,
    title: "Internationale wirtschaftliche Verflechtung",
    subtitle: "Freihandel, Zölle, Wechselkurse und die Europäische Union",
    hours: 12,
    glyph: "🌍",
    accent: 3,
  },
  {
    track: "WWG",
    lb: 4,
    title: "Kapitalmarkt und Geldanlage",
    subtitle: "Banken, Börse, Crowdfunding und reflektierte Anlageentscheidungen",
    hours: 10,
    glyph: "📊",
    accent: 4,
  },
  {
    track: "WWG",
    lb: 5,
    title: "Wirtschaftliches und rechtliches Handeln aus institutionenökonomischer Sicht",
    subtitle: "Institutionen, Transaktionskosten, Informationsasymmetrien und Spieltheorie",
    hours: 17,
    glyph: "♟️",
    accent: 5,
  },
  {
    track: "WWG",
    lb: 6,
    title: "Globale Zukunftstrends",
    subtitle: "Entwicklungen analysieren, Szenarien entwerfen, mitgestalten",
    hours: 6,
    glyph: "🔭",
    accent: 6,
  },
  {
    track: "WWG",
    lb: 7,
    title: "Profilbereich am WWG",
    subtitle: "Vertiefungen, ausgewählt von deiner Klasse",
    hours: null,
    glyph: "🎯",
    accent: 7,
  },
  {
    track: "andere",
    lb: 1,
    title: "Die Wirtschaftsordnung als Handlungsrahmen",
    subtitle: "Preise, Marktversagen, Soziale Marktwirtschaft, Kreislauf und BIP",
    hours: 24,
    glyph: "🏛️",
    accent: 1,
  },
  {
    track: "andere",
    lb: 2,
    title: "Recht als Handlungsrahmen",
    subtitle: "Gerechtigkeit, Rechtsstaat, Rechtsgebiete und Eigentum",
    hours: 12,
    glyph: "⚖️",
    accent: 2,
  },
  {
    track: "andere",
    lb: 3,
    title: "Internationale wirtschaftliche Verflechtung",
    subtitle: "Freihandel, Zölle, Wechselkurse und die Europäische Union",
    hours: 12,
    glyph: "🌍",
    accent: 3,
  },
  {
    track: "andere",
    lb: 4,
    title: "Globale Zukunftstrends",
    subtitle: "Entwicklungen analysieren, Szenarien entwerfen, mitgestalten",
    hours: 6,
    glyph: "🔭",
    accent: 6,
  },
];

/** The headings of the Fachlehrpläne, per unit. */
export const UNIT_TITLES: Record<Track, Record<string, string>> = {
  WWG: {
    "1": "Die Wirtschaftsordnung als Handlungsrahmen",
    "2": "Recht als Handlungsrahmen",
    "3": "Internationale wirtschaftliche Verflechtung",
    "4": "Kapitalmarkt und Geldanlage",
    "5": "Wirtschaftliches und rechtliches Handeln aus institutionenökonomischer Sicht",
    "6": "Globale Zukunftstrends",
    "7.1": "Die Wirtschaftsordnung als Handlungsrahmen (Vertiefung)",
    "7.2": "Recht als Handlungsrahmen (Vertiefung)",
    "7.3": "Internationale wirtschaftliche Verflechtung (Vertiefung)",
    "7.4": "Kapitalmarkt und Geldanlage (Vertiefung)",
    "7.5": "Wirtschaftliches und rechtliches Handeln aus institutionenökonomischer Sicht (Vertiefung)",
    "7.6": "Globale Zukunftstrends (Vertiefung)",
  },
  andere: {
    "1": "Die Wirtschaftsordnung als Handlungsrahmen",
    "2": "Recht als Handlungsrahmen",
    "3": "Internationale wirtschaftliche Verflechtung",
    "4": "Globale Zukunftstrends",
  },
};

/** Every link was opened once on 2026-12-07 and its page title read; the labels follow those titles. */
export const SOURCES = [
  { id: "lp-wwg", label: "LehrplanPLUS · Wirtschaft und Recht 11 (WWG)", url: CURRICULUM_URLS.WWG },
  {
    id: "lp-andere",
    label: "LehrplanPLUS · Wirtschaft und Recht 11 (HG, SG, NTG, MuG, SWG)",
    url: CURRICULUM_URLS.andere,
  },
  { id: "gg", label: "Grundgesetz", url: "https://www.gesetze-im-internet.de/gg/" },
  { id: "bgb", label: "Bürgerliches Gesetzbuch (BGB)", url: "https://www.gesetze-im-internet.de/bgb/" },
  { id: "estg", label: "Einkommensteuergesetz (EStG)", url: "https://www.gesetze-im-internet.de/estg/" },
  { id: "gwb", label: "Gesetz gegen Wettbewerbsbeschränkungen (GWB)", url: "https://www.gesetze-im-internet.de/gwb/" },
  { id: "stabg", label: "Stabilitäts- und Wachstumsgesetz (StabG)", url: "https://www.gesetze-im-internet.de/stabg/" },
  { id: "einsig", label: "Einlagensicherungsgesetz (EinSiG)", url: "https://www.gesetze-im-internet.de/einsig/" },
  {
    id: "baydschg",
    label: "Bayerisches Denkmalschutzgesetz (BayDSchG)",
    url: "https://www.gesetze-bayern.de/Content/Document/BayDSchG",
  },
  {
    id: "dsgvo",
    label: "EUR-Lex · Datenschutz-Grundverordnung (EU) 2016/679",
    url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679",
  },
  {
    id: "dsa",
    label: "EUR-Lex · Verordnung (EU) 2022/2065 über digitale Dienste",
    url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32022R2065",
  },
  {
    id: "ki-vo",
    label: "EUR-Lex · Verordnung (EU) 2024/1689 über künstliche Intelligenz",
    url: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1689",
  },
  {
    id: "destatis-vgr",
    label: "Statistisches Bundesamt · Volkswirtschaftliche Gesamtrechnung (VGR)",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen-Inlandsprodukt/_inhalt.html",
  },
  {
    id: "destatis-aussenhandel",
    label: "Statistisches Bundesamt · Aktuelle Daten zum deutschen Außenhandel",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Aussenhandel/_inhalt.html",
  },
  {
    id: "destatis-vpi",
    label: "Statistisches Bundesamt · Verbraucherpreisindex und Inflationsrate",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Verbraucherpreisindex/_inhalt.html",
  },
  {
    id: "destatis-erwerb",
    label: "Statistisches Bundesamt · Erwerbstätige in Deutschland",
    url: "https://www.destatis.de/DE/Themen/Arbeit/Arbeitsmarkt/Erwerbstaetigkeit/_inhalt.html",
  },
  { id: "bundeshaushalt", label: "Bundesfinanzministerium · Bundeshaushalt digital", url: "https://www.bundeshaushalt.de/" },
  { id: "steuerrechner", label: "Bundesfinanzministerium · Lohn- und Einkommensteuerrechner", url: "https://www.bmf-steuerrechner.de/" },
  { id: "bkarta", label: "Bundeskartellamt", url: "https://www.bundeskartellamt.de/DE/Home/home_node.html" },
  {
    id: "uba-kosten",
    label: "Umweltbundesamt · Gesellschaftliche Kosten von Umweltbelastungen",
    url: "https://www.umweltbundesamt.de/daten/umwelt-wirtschaft/gesellschaftliche-kosten-von-umweltbelastungen",
  },
  {
    id: "uba-klima",
    label: "Umweltbundesamt · Grundlagen des Klimawandels",
    url: "https://www.umweltbundesamt.de/themen/klima-energie/klimawandel",
  },
  { id: "dehst", label: "Deutsche Emissionshandelsstelle (DEHSt)", url: "https://www.dehst.de/" },
  { id: "drv", label: "Deutsche Rentenversicherung", url: "https://www.deutsche-rentenversicherung.de/" },
  { id: "bmas", label: "Bundesministerium für Arbeit und Soziales", url: "https://www.bmas.de/" },
  { id: "bpb-lexikon", label: "bpb · Das Lexikon der Wirtschaft", url: "https://www.bpb.de/kurz-knapp/lexika/lexikon-der-wirtschaft/" },
  { id: "ezb-euro", label: "Europäische Zentralbank · Unser Geld", url: "https://www.ecb.europa.eu/euro/intro/html/index.de.html" },
  {
    id: "ezb-ziel",
    label: "Europäische Zentralbank · Two per cent inflation target",
    url: "https://www.ecb.europa.eu/mopo/strategy/pricestab/html/index.de.html",
  },
  {
    id: "ezb-kurse",
    label: "Europäische Zentralbank · Euro foreign exchange reference rates",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.de.html",
  },
  { id: "bbk-kurse", label: "Deutsche Bundesbank · Wechselkurse", url: "https://www.bundesbank.de/de/statistiken/wechselkurse" },
  { id: "bbk-aufsicht", label: "Deutsche Bundesbank · Finanzaufsicht", url: "https://www.bundesbank.de/de/aufgaben/bankenaufsicht" },
  { id: "bbk-schule", label: "Deutsche Bundesbank · Schule und Bildung", url: "https://www.bundesbank.de/de/service/schule-und-bildung" },
  {
    id: "ep-binnenmarkt",
    label: "Europäisches Parlament · Der Binnenmarkt (Kurzdarstellungen)",
    url: "https://www.europarl.europa.eu/factsheets/de/section/189/der-binnenmarkt",
  },
  { id: "eures", label: "EURES · Europäisches Portal zur beruflichen Mobilität", url: "https://eures.europa.eu/index_de" },
  { id: "erasmus", label: "Erasmus+", url: "https://erasmus-plus.ec.europa.eu/de" },
  { id: "wto", label: "World Trade Organization", url: "https://www.wto.org/" },
  { id: "bafin", label: "BaFin · Verbraucherinnen und Verbraucher", url: "https://www.bafin.de/DE/Verbraucher/verbraucher_node.html" },
  { id: "einlagensicherung", label: "Entschädigungseinrichtung deutscher Banken", url: "https://www.einlagensicherung.de/" },
  {
    id: "vz-anlegen",
    label: "Verbraucherzentrale · Sparen und Anlegen",
    url: "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen",
  },
  { id: "boerse", label: "Börse Frankfurt", url: "https://www.boerse-frankfurt.de/" },
  { id: "esma", label: "European Securities and Markets Authority (ESMA)", url: "https://www.esma.europa.eu/" },
  { id: "bverfg", label: "Bundesverfassungsgericht", url: "https://www.bundesverfassungsgericht.de/" },
  { id: "curia", label: "Gerichtshof der Europäischen Union (curia)", url: "https://curia.europa.eu/jcms/jcms/j_6/de/" },
  { id: "justiz-bayern", label: "Justiz in Bayern · Gerichte und Behörden", url: "https://www.justiz.bayern.de/gerichte-und-behoerden/" },
  { id: "blfd", label: "Bayerisches Landesamt für Denkmalpflege", url: "https://www.blfd.bayern.de/" },
  { id: "gwoe", label: "Gemeinwohl-Ökonomie", url: "https://www.ecogood.org/de/" },
  { id: "worldbank", label: "World Bank Group", url: "https://www.worldbank.org/" },
  { id: "bmz", label: "Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung", url: "https://www.bmz.de/de" },
  { id: "lobbyregister", label: "Lobbyregister beim Deutschen Bundestag", url: "https://www.lobbyregister.bundestag.de/startseite" },
  {
    id: "nobel-2024",
    label: "NobelPrize.org · Wirtschaftsnobelpreis 2024",
    url: "https://www.nobelprize.org/prizes/economic-sciences/2024/summary/",
  },
  { id: "petitionen", label: "Deutscher Bundestag · Petitionsausschuss", url: "https://www.bundestag.de/petitionen" },
  { id: "wahlomat", label: "bpb · Wahl-O-Mat", url: "https://www.wahl-o-mat.de/" },
];
