export const EDITORIAL_DATE = "7. Dezember 2026";
/** Die beiden profilbildenden Wirtschaftsfächer der Ausbildungsrichtung W. */
export const CURRICULUM_URLS = {
  bwl: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/betriebswirtschaftslehre",
  vwl: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/volkswirtschaftslehre",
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
    title: "Unternehmen und Ziele",
    subtitle: "Industriebetrieb, Produktionsfaktoren, Unternehmensziele",
    hours: 12,
  },
  {
    subject: "bwl",
    lb: 2,
    title: "Material beschaffen",
    subtitle: "ABC-Analyse, Bezugskalkulation, Bestellmenge, Lieferanten, Lager",
    hours: 22,
  },
  {
    subject: "bwl",
    lb: 3,
    title: "Bilanz und GuV analysieren",
    subtitle: "Rechnungskreise, Bilanz, GuV, Umsatzsteuer",
    hours: 22,
  },
  {
    subject: "bwl",
    lb: 4,
    title: "Vollkostenrechnung",
    subtitle: "Kostenarten, BAB, Maschinenkosten, Kalkulation, Erfolg",
    hours: 28,
  },
  {
    subject: "vwl",
    lb: 1,
    title: "Ökonomisches Denken",
    subtitle: "Knappheit, Konsum, Arbeitsteilung, Wirtschaftsordnungen",
    hours: 10,
  },
  {
    subject: "vwl",
    lb: 2,
    title: "Vollkommener Markt",
    subtitle: "Nachfrage, Angebot, Gleichgewicht, Preiswirkungen",
    hours: 18,
  },
  {
    subject: "vwl",
    lb: 3,
    title: "Unvollkommener Markt",
    subtitle: "Polypol, Monopol, Oligopol, Staatseingriffe, Wettbewerbspolitik",
    hours: 28,
  },
];
export const SOURCES = [
  {
    id: "lp-bwl",
    label: "LehrplanPLUS · BWL 11 (W), gültig ab Schuljahr 2026/27",
    url: CURRICULUM_URLS.bwl,
  },
  {
    id: "lp-vwl",
    label: "LehrplanPLUS · VWL 11 (W)",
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
    id: "hgb242",
    label: "§ 242 HGB · Buchführungspflicht",
    url: "https://www.gesetze-im-internet.de/hgb/__242.html",
  },
  {
    id: "hgb266",
    label: "§ 266 HGB · Gliederung der Bilanz",
    url: "https://www.gesetze-im-internet.de/hgb/__266.html",
  },
  {
    id: "hgb275",
    label: "§ 275 HGB · Gliederung der Gewinn- und Verlustrechnung",
    url: "https://www.gesetze-im-internet.de/hgb/__275.html",
  },
  {
    id: "ustg1",
    label: "§ 1 UStG · Steuerbare Umsätze",
    url: "https://www.gesetze-im-internet.de/ustg_1980/__1.html",
  },
  {
    id: "ustg15",
    label: "§ 15 UStG · Vorsteuerabzug",
    url: "https://www.gesetze-im-internet.de/ustg_1980/__15.html",
  },
  {
    id: "gwb1",
    label: "§ 1 GWB · Kartellverbot",
    url: "https://www.gesetze-im-internet.de/gwb/__1.html",
  },
  {
    id: "destatis",
    label: "Statistisches Bundesamt · Startseite (für eigene Recherche)",
    url: "https://www.destatis.de/DE/Home/_inhalt.html",
  },
];
