import type { Plan, StageId, Subject } from "../model/types";

export const EDITORIAL_DATE = "17. Dezember 2026";
/** BwR 13 gilt bis einschließlich 2027/28, BWL 13 ab 2028/29; VWL 13 gilt für beide. */
export const CURRICULUM_URLS = {
  alt: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/bwl-rechnungswesen",
  neu: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/betriebswirtschaftslehre",
  vwl: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/volkswirtschaftslehre",
};
export const PLANS: Plan[] = ["alt", "neu"];
export const planLabel = (plan: Plan) =>
  plan === "alt" ? "Lehrplan bis 2027/28 (BwR)" : "Lehrplan ab 2028/29 (BWL)";
export interface Stage {
  id: StageId;
  subject: Subject;
  title: string;
  subtitle: string;
  /** Lernbereich and hours per plan; a missing plan means the stage is not part of it. */
  lb: Partial<Record<Plan, number>>;
  hours: Partial<Record<Plan, number>>;
}
const vwl = (id: StageId, lb: number, hours: number, title: string, subtitle: string): Stage => ({
  id,
  subject: "vwl",
  title,
  subtitle,
  lb: { alt: lb, neu: lb },
  hours: { alt: hours, neu: hours },
});
export const STAGES: Stage[] = [
  {
    id: "ja",
    subject: "bwl",
    title: "Jahresabschluss und Finanzierung",
    subtitle: "Strukturbilanz, Kennzahlen, Leverage, Leasing, Factoring, Kapitalwert",
    lb: { alt: 1, neu: 1 },
    hours: { alt: 40, neu: 40 },
  },
  {
    id: "mk",
    subject: "bwl",
    title: "Marketing planen und steuern",
    subtitle: "Strategie, Scoring, Portfolio, Marketingkonzept",
    lb: { neu: 2 },
    hours: { neu: 25 },
  },
  {
    id: "pr",
    subject: "bwl",
    title: "Produktion und Kosten",
    subtitle: "Verbrauchsfunktion, Kosteneinflüsse, Anpassungsformen",
    lb: { alt: 3, neu: 3 },
    hours: { alt: 40, neu: 40 },
  },
  {
    id: "co",
    subject: "bwl",
    title: "Controlling",
    subtitle: "Situationsanalyse, Balanced Scorecard, Kostensteuerung",
    lb: { alt: 2, neu: 4 },
    hours: { alt: 40, neu: 35 },
  },
  {
    id: "pe",
    subject: "bwl",
    title: "Personal führen und entwickeln",
    subtitle: "Motivation, Führung, Personalentwicklung",
    lb: { alt: 4 },
    hours: { alt: 20 },
  },
  vwl("wp", 1, 12, "Wirtschafts- und Fiskalpolitik", "Ziele, Konzeptionen, Multiplikator, Staatsschulden"),
  vwl("am", 2, 18, "Arbeitsmarkt", "Messung, Ursachen, Maßnahmen, Tarifpolitik"),
  vwl("sp", 3, 14, "Strukturpolitik", "Strukturwandel, regionale und sektorale Politik"),
  vwl("wb", 4, 12, "Wettbewerbspolitik", "GWB, UWG, vier Rollen"),
  vwl("um", 5, 14, "Umweltpolitik", "Nachhaltiger Konsum, Instrumente, Abkommen"),
  vwl("ep", 6, 14, "Entwicklungspolitik", "Entwicklungsstand, Maßnahmen, Welthandel"),
];
export const stageById = (id: StageId): Stage => {
  const stage = STAGES.find((s) => s.id === id);
  if (!stage) throw new Error(`Unbekannter Lernbereich: ${id}`);
  return stage;
};
/** The stages of a plan in the order of its Lernbereiche. */
export const stagesFor = (plan: Plan, subject: Subject): Stage[] =>
  STAGES.filter((s) => s.subject === subject && s.lb[plan] !== undefined).sort(
    (a, b) => (a.lb[plan] ?? 0) - (b.lb[plan] ?? 0),
  );
/** "BwR 13 LB 2" or "BWL 13 LB 4". */
export const lbLabel = (stage: Stage, plan: Plan): string =>
  `${stage.subject === "vwl" ? "VWL" : plan === "alt" ? "BwR" : "BWL"} 13 LB ${stage.lb[plan]}`;
/** Both labels, for example "BwR 13 LB 1 (bis 2027/28) · BWL 13 LB 1 (ab 2028/29)". */
export function lehrplanLabel(id: StageId, plans: Plan[]): string {
  const stage = stageById(id);
  if (stage.subject === "vwl") return `${lbLabel(stage, "alt")}: ${stage.title}`;
  return `${plans.map((p) => `${lbLabel(stage, p)} (${p === "alt" ? "bis 2027/28" : "ab 2028/29"})`).join(" · ")}: ${stage.title}`;
}

const law = (path: string) => `https://www.gesetze-im-internet.de/${path}.html`;
export const SOURCES: Array<{ id: string; label: string; url: string }> = [
  { id: "lp-bwr", label: "LehrplanPLUS · BwR 13 BOS (W), gültig ab 2019/20", url: CURRICULUM_URLS.alt },
  { id: "lp-bwl", label: "LehrplanPLUS · BWL 13 BOS (W), gültig ab 2028/29", url: CURRICULUM_URLS.neu },
  { id: "lp-vwl", label: "LehrplanPLUS · VWL 13 BOS (W), gültig ab 2019/20", url: CURRICULUM_URLS.vwl },
  {
    id: "merkhilfe",
    label: "ISB · Merkhilfen und Gesetzesauszüge für BwR und IBV (zugelassenes Hilfsmittel)",
    url: "https://www.isb.bayern.de/schularten/berufliche-schulen/berufliche-oberschule/materialien/merkhilfe-und-gesetzestexte-fuer-die-faecher-bwr-und-ibv-an-der-beruflichen-oberschule/",
  },
  { id: "hgb266", label: "§ 266 HGB · Gliederung der Bilanz", url: law("hgb/__266") },
  { id: "hgb268", label: "§ 268 HGB · Vorschriften zu einzelnen Posten der Bilanz", url: law("hgb/__268") },
  { id: "hgb275", label: "§ 275 HGB · Gliederung der GuV", url: law("hgb/__275") },
  {
    id: "bundesbank-bilanz",
    label: "Deutsche Bundesbank · Statistiken zu Unternehmen und privaten Haushalten",
    url: "https://www.bundesbank.de/de/statistiken/unternehmen-und-private-haushalte",
  },
  { id: "unternehmensregister", label: "Unternehmensregister · Jahresabschlüsse recherchieren", url: "https://www.unternehmensregister.de/de" },
  { id: "leasingverband", label: "Bundesverband Deutscher Leasing-Unternehmen", url: "https://bdl.leasingverband.de/" },
  { id: "factoringverband", label: "Deutscher Factoring-Verband", url: "https://www.factoring.de/" },
  { id: "gutenberg", label: "Wikipedia · Gutenberg-Produktionsfunktion", url: "https://de.wikipedia.org/wiki/Gutenberg-Produktionsfunktion" },
  { id: "bpb", label: "bpb · Das Lexikon der Wirtschaft", url: "https://www.bpb.de/kurz-knapp/lexika/lexikon-der-wirtschaft/" },
  { id: "esg", label: "LehrplanPLUS · ESG-Lehrerinformation", url: "https://www.lehrplanplus.bayern.de/serviceinformation/l470192" },
  {
    id: "csrd",
    label: "Europäische Kommission · Corporate sustainability reporting (CSRD und ESRS, englisch)",
    url: "https://finance.ec.europa.eu/financial-markets/company-reporting-and-auditing/company-reporting/corporate-sustainability-reporting_en",
  },
  { id: "bbig1", label: "§ 1 BBiG · Ziele und Begriffe der Berufsbildung", url: law("bbig_2005/__1") },
  { id: "stabg1", label: "§ 1 StabG · Gesamtwirtschaftliches Gleichgewicht", url: law("stabg/__1") },
  { id: "gg9", label: "Artikel 9 GG · Koalitionsfreiheit", url: law("gg/art_9") },
  { id: "gg28", label: "Artikel 28 GG · Kommunale Selbstverwaltung", url: law("gg/art_28") },
  { id: "gg91a", label: "Artikel 91a GG · Gemeinschaftsaufgaben", url: law("gg/art_91a") },
  { id: "gg109", label: "Artikel 109 GG · Haushaltswirtschaft, Schuldenbremse", url: law("gg/art_109") },
  { id: "gg115", label: "Artikel 115 GG · Kreditaufnahme des Bundes", url: law("gg/art_115") },
  {
    id: "svr",
    label: "Sachverständigenrat zur Begutachtung der gesamtwirtschaftlichen Entwicklung",
    url: "https://www.sachverstaendigenrat-wirtschaft.de/",
  },
  {
    id: "bmf-finanzen",
    label: "Bundesfinanzministerium · Öffentliche Finanzen",
    url: "https://www.bundesfinanzministerium.de/Web/DE/Themen/Oeffentliche_Finanzen/oeffentliche_finanzen.html",
  },
  {
    id: "destatis-vgr",
    label: "Destatis · Volkswirtschaftliche Gesamtrechnungen",
    url: "https://www.destatis.de/DE/Themen/Wirtschaft/Volkswirtschaftliche-Gesamtrechnungen-Inlandsprodukt/_inhalt.html",
  },
  {
    id: "destatis-schulden",
    label: "Destatis · Schulden, Finanzvermögen",
    url: "https://www.destatis.de/DE/Themen/Staat/Oeffentliche-Finanzen/Schulden-Finanzvermoegen/_inhalt.html",
  },
  { id: "destatis-arbeit", label: "Destatis · Arbeitsmarkt", url: "https://www.destatis.de/DE/Themen/Arbeit/Arbeitsmarkt/_inhalt.html" },
  { id: "destatis-aussen", label: "Destatis · Außenhandel", url: "https://www.destatis.de/DE/Themen/Wirtschaft/Aussenhandel/_inhalt.html" },
  { id: "ba-statistik", label: "Statistik der Bundesagentur für Arbeit", url: "https://statistik.arbeitsagentur.de/" },
  { id: "iab", label: "Institut für Arbeitsmarkt- und Berufsforschung (IAB)", url: "https://iab.de/" },
  { id: "wsi", label: "WSI-Tarifarchiv der Hans-Böckler-Stiftung", url: "https://www.wsi.de/de/tarifarchiv-15262.htm" },
  { id: "sgb3-3", label: "§ 3 SGB III · Leistungen der Arbeitsförderung", url: law("sgb_3/__3") },
  { id: "sgb3-16", label: "§ 16 SGB III · Arbeitslose", url: law("sgb_3/__16") },
  {
    id: "landesentwicklung",
    label: "Bayerisches Wirtschaftsministerium · Landesentwicklung",
    url: "https://www.stmwi.bayern.de/landesentwicklung/ziele-und-aufgaben/",
  },
  {
    id: "grw",
    label: "Bundeswirtschaftsministerium · Wirtschaft in den Regionen stärken",
    url: "https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Dossier/regionalpolitik.html",
  },
  { id: "eu-regio", label: "Europäische Kommission · Regionalpolitik (Inforegio)", url: "https://ec.europa.eu/regional_policy/home_de" },
  {
    id: "eu-gap",
    label: "Europäische Kommission · Die GAP im Überblick",
    url: "https://agriculture.ec.europa.eu/common-agricultural-policy/cap-overview/cap-glance_de",
  },
  {
    id: "bmleh",
    label: "Bundeslandwirtschaftsministerium · EU-Agrarpolitik und Förderung",
    url: "https://www.bmleh.de/DE/themen/landwirtschaft/eu-agrarpolitik-und-foerderung/eu-agrarpolitik-und-foerderung_node.html",
  },
  { id: "gwb1", label: "§ 1 GWB · Kartellverbot", url: law("gwb/__1") },
  { id: "gwb18", label: "§ 18 GWB · Marktbeherrschung", url: law("gwb/__18") },
  { id: "gwb19", label: "§ 19 GWB · Missbrauch einer marktbeherrschenden Stellung", url: law("gwb/__19") },
  { id: "gwb35", label: "§ 35 GWB · Geltungsbereich der Zusammenschlusskontrolle", url: law("gwb/__35") },
  { id: "gwb36", label: "§ 36 GWB · Grundsätze für die Beurteilung von Zusammenschlüssen", url: law("gwb/__36") },
  { id: "gwb42", label: "§ 42 GWB · Ministererlaubnis", url: law("gwb/__42") },
  { id: "monopolkommission", label: "Monopolkommission", url: "https://www.monopolkommission.de/" },
  { id: "uwg3", label: "§ 3 UWG · Verbot unlauterer geschäftlicher Handlungen", url: law("uwg_2004/__3") },
  { id: "uwg5", label: "§ 5 UWG · Irreführende geschäftliche Handlungen", url: law("uwg_2004/__5") },
  { id: "uwg6", label: "§ 6 UWG · Vergleichende Werbung", url: law("uwg_2004/__6") },
  { id: "uwg7", label: "§ 7 UWG · Unzumutbare Belästigungen", url: law("uwg_2004/__7") },
  { id: "uwg8", label: "§ 8 UWG · Beseitigung und Unterlassung", url: law("uwg_2004/__8") },
  { id: "vz", label: "Verbraucherzentrale", url: "https://www.verbraucherzentrale.de/" },
  { id: "uba", label: "Umweltbundesamt", url: "https://www.umweltbundesamt.de/" },
  {
    id: "uba-kosten",
    label: "Umweltbundesamt · Gesellschaftliche Kosten von Umweltbelastungen",
    url: "https://www.umweltbundesamt.de/daten/umweltzustand-trends/umwelt-wirtschaft/gesellschaftliche-kosten-von-umweltbelastungen",
  },
  { id: "siegelklarheit", label: "Siegelklarheit · Portal der Bundesregierung", url: "https://www.siegelklarheit.de/" },
  { id: "dehst", label: "Deutsche Emissionshandelsstelle (DEHSt)", url: "https://www.dehst.de/" },
  {
    id: "eu-ets",
    label: "Europäische Kommission · EU Emissions Trading System (englisch)",
    url: "https://climate.ec.europa.eu/areas-action/carbon-markets/eu-emissions-trading-system-eu-ets_en",
  },
  {
    id: "unfccc-paris",
    label: "Umweltbundesamt · Übereinkommen von Paris",
    url: "https://www.umweltbundesamt.de/themen/klima-energie/internationale-klimapolitik/uebereinkommen-von-paris",
  },
  { id: "un-ozon", label: "Vereinte Nationen · The Montreal Protocol (englisch)", url: "https://ozone.unep.org/treaties/montreal-protocol" },
  { id: "bmukn", label: "Bundesumweltministerium (BMUKN)", url: "https://www.bundesumweltministerium.de/" },
  { id: "undp-hdi", label: "UNDP · Human Development Index (englisch)", url: "https://hdr.undp.org/data-center/human-development-index" },
  { id: "weltbank", label: "Weltbankgruppe (englisch)", url: "https://www.worldbank.org/ext/en/home" },
  { id: "bmz", label: "Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung (BMZ)", url: "https://www.bmz.de/de" },
  { id: "giz", label: "Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)", url: "https://www.giz.de/de" },
  { id: "un-sdg", label: "Vereinte Nationen · The 17 Goals (englisch)", url: "https://sdgs.un.org/goals" },
  { id: "wto", label: "Welthandelsorganisation WTO (englisch)", url: "https://www.wto.org/" },
  { id: "eu-handel", label: "Europäische Kommission · EU Trade (englisch)", url: "https://policy.trade.ec.europa.eu/index_en" },
];
