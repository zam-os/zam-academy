export const EDITORIAL_DATE = "13. Dezember 2026";
/** Die beiden profilbildenden Wirtschaftsfächer der Ausbildungsrichtung W. */
export const CURRICULUM_URLS = {
  bwl: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/betriebswirtschaftslehre",
  vwl: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/volkswirtschaftslehre",
};
export interface Stage {
  subject: "bwl" | "vwl";
  lb: number;
  title: string;
  subtitle: string;
  hours: number;
}
export const STAGES: Stage[] = [
  {
    subject: "bwl",
    lb: 1,
    title: "Jahresabschluss und Bewertung",
    subtitle: "Anschaffungskosten, HGB-Bewertung, Ergebnisverwendung, Rechnungslegung",
    hours: 44,
  },
  {
    subject: "bwl",
    lb: 2,
    title: "Teilkostenrechnung",
    subtitle: "Kostenverhalten, Break-even, Zusatzauftrag, Make-or-Buy, mehrstufiger DB",
    hours: 32,
  },
  {
    subject: "bwl",
    lb: 3,
    title: "Investition und Finanzierung",
    subtitle: "Investitionsanlässe, statische Verfahren, kritische Menge, Finanzierung",
    hours: 32,
  },
  {
    subject: "bwl",
    lb: 4,
    title: "Personal führen und entwickeln",
    subtitle: "Personalportfolio, PE-Konzept, flexible Arbeit, Motivation, Führungsstile",
    hours: 32,
  },
  {
    subject: "vwl",
    lb: 1,
    title: "Wirtschaftswachstum",
    subtitle: "Konjunktur, BIP-Rechnung, Grenzen des Wachstums, Wohlstandsmessung",
    hours: 22,
  },
  {
    subject: "vwl",
    lb: 2,
    title: "Einkommen und Vermögen",
    subtitle: "Gerechtigkeitsleitbilder, Lorenz-Kurve und Gini, Umverteilung und Grenzen",
    hours: 16,
  },
  {
    subject: "vwl",
    lb: 3,
    title: "Geldpolitik und Preisniveau",
    subtitle: "Geldschöpfung, Inflation und Deflation, Instrumente der EZB",
    hours: 24,
  },
  {
    subject: "vwl",
    lb: 4,
    title: "Internationale Verflechtungen",
    subtitle: "Globalisierung, Kostenvorteile, Devisenmarkt, Außenwirtschaftspolitik",
    hours: 22,
  },
];
export const SOURCES = [
  {
    id: "lp-bwl",
    label: "LehrplanPLUS · BWL 12 (W), gültig ab Schuljahr 2027/28",
    url: CURRICULUM_URLS.bwl,
  },
  {
    id: "lp-vwl",
    label: "LehrplanPLUS · VWL 12 (W)",
    url: CURRICULUM_URLS.vwl,
  },
  {
    id: "isb",
    label: "ISB · Lehrplan Berufliche Oberschule (FOSBOS)",
    url: "https://www.isb.bayern.de/schularten/berufliche-schulen/berufliche-oberschule/lehrplan/",
  },
  {
    id: "esg",
    label: "LehrplanPLUS · ESG-Lehrerinformation (Umwelt, Soziales, Unternehmensführung)",
    url: "https://www.lehrplanplus.bayern.de/serviceinformation/l470192",
  },
  {
    id: "csrd",
    label: "Europäische Kommission · Corporate sustainability reporting (CSRD und ESRS)",
    url: "https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/company-reporting-and-auditing/company-reporting/corporate-sustainability-reporting_en",
  },
  {
    id: "hgb249",
    label: "§ 249 HGB · Rückstellungen",
    url: "https://www.gesetze-im-internet.de/hgb/__249.html",
  },
  {
    id: "hgb252",
    label: "§ 252 HGB · Allgemeine Bewertungsgrundsätze",
    url: "https://www.gesetze-im-internet.de/hgb/__252.html",
  },
  {
    id: "hgb253",
    label: "§ 253 HGB · Zugangs- und Folgebewertung",
    url: "https://www.gesetze-im-internet.de/hgb/__253.html",
  },
  {
    id: "hgb255",
    label: "§ 255 HGB · Bewertungsmaßstäbe (Anschaffungskosten)",
    url: "https://www.gesetze-im-internet.de/hgb/__255.html",
  },
  {
    id: "hgb264",
    label: "§ 264 HGB · Pflicht zur Aufstellung (Jahresabschluss und Lagebericht)",
    url: "https://www.gesetze-im-internet.de/hgb/__264.html",
  },
  {
    id: "hgb289",
    label: "§ 289 HGB · Inhalt des Lageberichts",
    url: "https://www.gesetze-im-internet.de/hgb/__289.html",
  },
  {
    id: "aktg58",
    label: "§ 58 AktG · Verwendung des Jahresüberschusses",
    url: "https://www.gesetze-im-internet.de/aktg/__58.html",
  },
  {
    id: "aktg150",
    label: "§ 150 AktG · Gesetzliche Rücklage",
    url: "https://www.gesetze-im-internet.de/aktg/__150.html",
  },
  {
    id: "aktg182",
    label: "§ 182 AktG · Ordentliche Kapitalerhöhung",
    url: "https://www.gesetze-im-internet.de/aktg/__182.html",
  },
  {
    id: "aktg186",
    label: "§ 186 AktG · Bezugsrecht",
    url: "https://www.gesetze-im-internet.de/aktg/__186.html",
  },
  {
    id: "destatis",
    label: "Statistisches Bundesamt · Startseite (für eigene Recherche)",
    url: "https://www.destatis.de/DE/Home/_inhalt.html",
  },
  {
    id: "destatis-vgr",
    label: "Statistisches Bundesamt · Volkswirtschaftliche Gesamtrechnungen (BIP)",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen-Inlandsprodukt/_inhalt.html",
  },
  {
    id: "destatis-einkommen",
    label: "Statistisches Bundesamt · Einkommen, Konsum und Lebensbedingungen",
    url: "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/_inhalt.html",
  },
  {
    id: "destatis-vpi",
    label: "Statistisches Bundesamt · Verbraucherpreisindex und Inflationsrate",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Preise/Verbraucherpreisindex/_inhalt.html",
  },
  {
    id: "destatis-aussen",
    label: "Statistisches Bundesamt · Außenhandel",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Aussenhandel/_inhalt.html",
  },
  {
    id: "bundesbank-geld",
    label: "Deutsche Bundesbank · Geldpolitik",
    url: "https://www.bundesbank.de/de/aufgaben/geldpolitik",
  },
  {
    id: "bundesbank-fx",
    label: "Deutsche Bundesbank · Wechselkurse",
    url: "https://www.bundesbank.de/de/statistiken/wechselkurse",
  },
  {
    id: "ezb",
    label: "Europäische Zentralbank · Geldpolitik und Märkte im Überblick",
    url: "https://www.ecb.europa.eu/mopo/html/index.de.html",
  },
  {
    id: "wto",
    label: "World Trade Organization (WTO) · Global Trade",
    url: "https://www.wto.org/",
  },
  {
    id: "bpb",
    label: "Bundeszentrale für politische Bildung · Lexikon der Wirtschaft",
    url: "https://www.bpb.de/kurz-knapp/lexika/lexikon-der-wirtschaft/",
  },
];
