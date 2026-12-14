import type { Source, Stage } from "../model/types";

export const CURRICULUM_URL =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/gpug-fosbos";

export const STAGES: Stage[] = [
  {
    id: "1",
    shortTitle: "Methodenkompetenzen",
    title: "Texte, visuelle Quellen, Karikaturen, Karten, Medienkritik und politische Reden",
    hoursLabel: "in alle Lernbereiche integriert",
    subtitle: "Eigenständig prüfen und argumentieren",
  },
  {
    id: "2",
    shortTitle: "Historische Epochen",
    title: "Lebenswirklichkeiten in einer historischen Epoche (Wahlmodule 2.1–2.7)",
    hoursLabel: "ein Wahlmodul · ca. 18 Stunden",
    subtitle: "Antike bis 19. Jahrhundert und Längsschnitt",
  },
  {
    id: "3.1",
    shortTitle: "Naher Osten",
    title: "Lebenswirklichkeiten im Nahen Osten",
    hoursLabel: "Pflichtbereich · ca. 18 Stunden",
    subtitle: "Wurzeln, Narrative, Weltpolitik und Frieden",
  },
  {
    id: "3.2",
    shortTitle: "Weltpolitische Dynamik",
    title: "Weltpolitische Dynamik als Bestimmungsfaktor für die Lebenswirklichkeit",
    hoursLabel: "mind. eine Weltregion · ca. 18 Stunden",
    subtitle: "Kompass und alle sechs Weltregionen",
  },
];

/** Every URL below was fetched and its page title verified on 14 December 2026. */
export const SOURCES: Source[] = [
  {
    id: "lp-gpug13",
    label: "LehrplanPLUS Bayern: Fachlehrplan GPuG 13 (FOS/BOS)",
    url: CURRICULUM_URL,
  },
  {
    id: "gg-1",
    label: "Grundgesetz Artikel 1: Menschenwürde und Grundrechtsbindung",
    url: "https://www.gesetze-im-internet.de/gg/art_1.html",
  },
  {
    id: "gg-5",
    label: "Grundgesetz Artikel 5: Meinungs-, Presse- und Kunstfreiheit",
    url: "https://www.gesetze-im-internet.de/gg/art_5.html",
  },
  {
    id: "gg-20",
    label: "Grundgesetz Artikel 20: Demokratischer und sozialer Bundesstaat",
    url: "https://www.gesetze-im-internet.de/gg/art_20.html",
  },
  {
    id: "gg-38",
    label: "Grundgesetz Artikel 38: Wahlrechtsgrundsätze",
    url: "https://www.gesetze-im-internet.de/gg/art_38.html",
  },
  {
    id: "bpb-medien",
    label: "bpb: Themenportal Medien und Journalismus",
    url: "https://www.bpb.de/themen/medien-journalismus/",
  },
  {
    id: "bpb-demokratie",
    label: "bpb Politiklexikon: Demokratie",
    url: "https://www.bpb.de/kurz-knapp/lexika/politiklexikon/17321/demokratie/",
  },
  {
    id: "bpb-demokratie-2025",
    label: "bpb IzpB: Die Vielfalt demokratischer Selbstregierung",
    url: "https://www.bpb.de/shop/zeitschriften/izpb/demokratie-2025/559050/die-vielfalt-demokratischer-selbstregierung/",
  },
  {
    id: "bpb-menschenrechte",
    label: "bpb: Themenportal Grund- und Menschenrechte",
    url: "https://www.bpb.de/themen/menschenrechte/",
  },
  {
    id: "bpb-globalisierung",
    label: "bpb: Themenportal Globalisierung",
    url: "https://www.bpb.de/themen/globalisierung/",
  },
  {
    id: "bpb-migration",
    label: "bpb: Themenportal Migration und Integration",
    url: "https://www.bpb.de/themen/migration-integration/",
  },
  {
    id: "bpb-klimawandel",
    label: "bpb: Themenportal Klimawandel",
    url: "https://www.bpb.de/themen/klimawandel/",
  },
  {
    id: "wiki-quellenkritik",
    label: "Überblick: Historische Quellenkritik",
    url: "https://de.wikipedia.org/wiki/Quellenkritik",
  },
  {
    id: "wiki-peer-review",
    label: "Überblick: Wissenschaftliches Peer-Review-Verfahren",
    url: "https://de.wikipedia.org/wiki/Peer-Review",
  },
  {
    id: "wiki-karikatur",
    label: "Überblick: Geschichte und Mittel der Karikatur",
    url: "https://de.wikipedia.org/wiki/Karikatur",
  },
  {
    id: "wiki-choropleth",
    label: "Überblick: Thematische Karten und Choroplethenkarten",
    url: "https://de.wikipedia.org/wiki/Choroplethenkarte",
  },
  {
    id: "wiki-rhetorik",
    label: "Überblick: Rhetorische Stilmittel in politischen Reden",
    url: "https://de.wikipedia.org/wiki/Rhetorisches_Stilmittel",
  },
  {
    id: "wiki-attische-dem",
    label: "Überblick: Attische Demokratie und Reformen",
    url: "https://de.wikipedia.org/wiki/Attische_Demokratie",
  },
  {
    id: "wiki-isonomie",
    label: "Überblick: Isonomie und Bürgerrecht in Athen",
    url: "https://de.wikipedia.org/wiki/Isonomie",
  },
  {
    id: "wiki-polis",
    label: "Überblick: Die griechische Polis",
    url: "https://de.wikipedia.org/wiki/Polis",
  },
  {
    id: "wiki-rom-republik",
    label: "Überblick: Verfassung der Römischen Republik",
    url: "https://de.wikipedia.org/wiki/R%C3%B6mische_Republik",
  },
  {
    id: "wiki-prinzipat",
    label: "Überblick: Herrschaftsordnung des Prinzipats",
    url: "https://de.wikipedia.org/wiki/Prinzipat",
  },
  {
    id: "wiki-pax-romana",
    label: "Überblick: Pax Romana im Imperium Romanum",
    url: "https://de.wikipedia.org/wiki/Pax_Romana",
  },
  {
    id: "wiki-roem-provinz",
    label: "Überblick: Römische Provinzen und Romanisierung",
    url: "https://de.wikipedia.org/wiki/R%C3%B6mische_Provinz",
  },
  {
    id: "wiki-roem-recht",
    label: "Überblick: Römisches Recht und europäische Tradition",
    url: "https://de.wikipedia.org/wiki/R%C3%B6misches_Recht",
  },
  {
    id: "wiki-hrr",
    label: "Überblick: Heiliges Römisches Reich",
    url: "https://de.wikipedia.org/wiki/Heiliges_R%C3%B6misches_Reich",
  },
  {
    id: "wiki-investitur",
    label: "Überblick: Investiturstreit zwischen Kaisertum und Papsttum",
    url: "https://de.wikipedia.org/wiki/Investiturstreit",
  },
  {
    id: "wiki-lehnswesen",
    label: "Überblick: Lehnswesen und mittelalterliche Gesellschaft",
    url: "https://de.wikipedia.org/wiki/Lehnswesen",
  },
  {
    id: "wiki-ma-stadt",
    label: "Überblick: Entwicklung der Stadt im Mittelalter",
    url: "https://de.wikipedia.org/wiki/Stadt",
  },
  {
    id: "wiki-goldene-bulle",
    label: "Überblick: Goldene Bulle von 1356",
    url: "https://de.wikipedia.org/wiki/Goldene_Bulle",
  },
  {
    id: "bpb-reformation",
    label: "bpb: Reformation – Luthers Thesen und die Folgen",
    url: "https://www.bpb.de/themen/kultur/reformation/",
  },
  {
    id: "wiki-renaissance",
    label: "Überblick: Renaissance und Humanismus",
    url: "https://de.wikipedia.org/wiki/Renaissance",
  },
  {
    id: "wiki-westf-friede",
    label: "Überblick: Westfälischer Friede 1648",
    url: "https://de.wikipedia.org/wiki/Westf%C3%A4lischer_Friede",
  },
  {
    id: "wiki-osmanisches-reich",
    label: "Überblick: Das Osmanische Reich und Europa",
    url: "https://de.wikipedia.org/wiki/Osmanisches_Reich",
  },
  {
    id: "avalon-rights",
    label: "Avalon Project: Erklärung der Menschen- und Bürgerrechte (1789)",
    url: "https://avalon.law.yale.edu/18th_century/rightsof.asp",
  },
  {
    id: "versailles-1789",
    label: "Château de Versailles: Einberufung der Generalstände 1789",
    url: "https://en.chateauversailles.fr/discover/history/key-dates/summoning-estates-general-1789",
  },
  {
    id: "wiki-aufklaerung",
    label: "Überblick: Zeitalter der Aufklärung",
    url: "https://de.wikipedia.org/wiki/Aufkl%C3%A4rung",
  },
  {
    id: "ghdi-mendelssohn",
    label: "GHDI: Moses Mendelssohn über religiöse Macht und Toleranz (1783)",
    url: "https://germanhistorydocs.org/de/das-heilige-roemische-reich-1648-1815/ghdi%3Adocument-5367",
  },
  {
    id: "hdbg-bayern-terr",
    label: "Haus der Bayerischen Geschichte: Territoriale Entwicklung Bayerns (PDF)",
    url: "https://archiv.hdbg.de/napoleon/pdf/Die_territoriale_Entwicklung_Bayerns.pdf",
  },
  {
    id: "hlb-konstitution-1808",
    label: "Historisches Lexikon Bayerns: Konstitution des Königreichs Bayern (1808)",
    url: "https://www.historisches-lexikon-bayerns.de/Lexikon/Konstitution_des_K%C3%B6nigreichs_Bayern_%281808%29",
  },
  {
    id: "hlb-verfassung-1818",
    label: "Historisches Lexikon Bayerns: Verfassung des Königreichs Bayern (1818)",
    url: "https://www.historisches-lexikon-bayerns.de/Lexikon/Verfassung_des_K%C3%B6nigreichs_Bayern_%281818%29",
  },
  {
    id: "hdbg-judenedikt-1813",
    label: "Haus der Bayerischen Geschichte: Bayerisches Judenedikt von 1813",
    url: "https://hdbg.eu/juedisches_leben/quellen-19-jahrhundert/1813-bayerisches-judenedikt",
  },
  {
    id: "bpb-1848",
    label: "bpb: Die Revolution von 1848/49",
    url: "https://www.bpb.de/themen/zeit-kulturgeschichte/revolution-1848-1849/",
  },
  {
    id: "bundestag-1848",
    label: "Deutscher Bundestag: Revolution und Frankfurter Nationalversammlung 1848/49",
    url: "https://www.bundestag.de/parlament/geschichte/parlamentarismus/1848/1848-199600",
  },
  {
    id: "hambacher-fest",
    label: "Stiftung Hambacher Schloss: Das Hambacher Fest 1832",
    url: "https://hambacher-schloss.de/entdecken/hambacher-fest/",
  },
  {
    id: "lemo-vormaerz",
    label: "LeMO (DHM): Vormärz und Revolution",
    url: "https://www.dhm.de/lemo/kapitel/vormaerz-und-revolution",
  },
  {
    id: "lemo-kaiserreich",
    label: "LeMO (DHM): Das Deutsche Kaiserreich",
    url: "https://www.dhm.de/lemo/kapitel/kaiserreich",
  },
  {
    id: "lemo-industrie",
    label: "LeMO (DHM): Industrie und Wirtschaft im Kaiserreich",
    url: "https://www.dhm.de/lemo/kapitel/kaiserreich/industrie",
  },
  {
    id: "lemo-sozialgesetze",
    label: "LeMO (DHM): Bismarcks Sozialgesetzgebung",
    url: "https://www.dhm.de/lemo/kapitel/kaiserreich/innenpolitik/sozialgesetze",
  },
  {
    id: "lemo-kolonial",
    label: "LeMO (DHM): Kolonialpolitik im Kaiserreich",
    url: "https://www.dhm.de/lemo/kapitel/kaiserreich/aussenpolitik/kolonialpolitik",
  },
  {
    id: "bpb-nahost-apuz",
    label: "bpb APuZ: Schwerpunkt Naher Osten (2024)",
    url: "https://www.bpb.de/shop/zeitschriften/apuz/naher-osten-2024/",
  },
  {
    id: "bpb-arab-konflikte",
    label: "bpb: Arabischer Raum – Regionale Konflikte aus historischer Perspektive",
    url: "https://www.bpb.de/themen/kriege-konflikte/dossier-kriege-konflikte/264714/arabischer-raum-regionale-konflikte-aus-historischer-perspektive/",
  },
  {
    id: "bpb-naher-osten",
    label: "bpb: Themenportal Naher und Mittlerer Osten",
    url: "https://www.bpb.de/themen/naher-mittlerer-osten/",
  },
  {
    id: "avalon-sykes",
    label: "Avalon Project: Sykes-Picot-Abkommen (1916)",
    url: "https://avalon.law.yale.edu/20th_century/sykes.asp",
  },
  {
    id: "avalon-balfour",
    label: "Avalon Project: Balfour-Deklaration (2. November 1917)",
    url: "https://avalon.law.yale.edu/20th_century/balfour.asp",
  },
  {
    id: "avalon-palmanda",
    label: "Avalon Project: Völkerbundsmandat für Palästina (1922)",
    url: "https://avalon.law.yale.edu/20th_century/palmanda.asp",
  },
  {
    id: "avalon-oslo",
    label: "Avalon Project: Israelisch-palästinensische Prinzipienerklärung (Oslo, 1993)",
    url: "https://avalon.law.yale.edu/20th_century/isrplo.asp",
  },
  {
    id: "state-israel-1948",
    label: "Office of the Historian (USA): Staatsgründung Israels 1948",
    url: "https://history.state.gov/milestones/1945-1952/creation-israel",
  },
  {
    id: "state-suez",
    label: "Office of the Historian (USA): Suezkrise 1956",
    url: "https://history.state.gov/milestones/1953-1960/suez",
  },
  {
    id: "state-oslo",
    label: "Office of the Historian (USA): Der Oslo-Friedensprozess",
    url: "https://history.state.gov/milestones/1993-2000/oslo",
  },
  {
    id: "un-charta",
    label: "UNRIC: Die Charta der Vereinten Nationen",
    url: "https://unric.org/de/die-charta-der-vereinten-nationen/",
  },
  {
    id: "un-sc",
    label: "Vereinte Nationen: Sicherheitsrat (Überblick)",
    url: "https://main.un.org/securitycouncil/en",
  },
  {
    id: "bpb-usa",
    label: "bpb: Themenportal USA",
    url: "https://www.bpb.de/themen/nordamerika/usa/",
  },
  {
    id: "state-truman",
    label: "Office of the Historian (USA): Truman-Doktrin (1947)",
    url: "https://history.state.gov/milestones/1945-1952/truman-doctrine",
  },
  {
    id: "archives-us-const",
    label: "U.S. National Archives: Verfassung der Vereinigten Staaten",
    url: "https://www.archives.gov/founding-docs/constitution-transcript",
  },
  {
    id: "bpb-polen",
    label: "bpb: Themenportal Polen und Osteuropa",
    url: "https://www.bpb.de/themen/europa/polen/",
  },
  {
    id: "eu-history",
    label: "Europäische Union: Geschichte und Erweiterung der EU",
    url: "https://european-union.europa.eu/principles-countries-history/history-eu_de",
  },
  {
    id: "state-ussr-collapse",
    label: "Office of the Historian (USA): Zerfall der Sowjetunion 1989–1991",
    url: "https://history.state.gov/milestones/1989-1992/collapse-soviet-union",
  },
  {
    id: "bpb-afrika",
    label: "bpb: Themenportal Afrika",
    url: "https://www.bpb.de/themen/afrika/",
  },
  {
    id: "bpb-asien",
    label: "bpb: Themenportal Asien",
    url: "https://www.bpb.de/themen/asien/",
  },
  {
    id: "bpb-china",
    label: "bpb: Themenportal China",
    url: "https://www.bpb.de/themen/asien/china/",
  },
  {
    id: "wiki-lateinamerika",
    label: "Überblick: Geschichte und Gesellschaft Lateinamerikas",
    url: "https://de.wikipedia.org/wiki/Lateinamerika",
  },
  {
    id: "wiki-osteuropa",
    label: "Überblick: Osteuropa im politischen Wandel",
    url: "https://de.wikipedia.org/wiki/Osteuropa",
  },
  {
    id: "wiki-arabische-welt",
    label: "Überblick: Staaten und Gesellschaften der Arabischen Welt",
    url: "https://de.wikipedia.org/wiki/Arabische_Welt",
  },
  {
    id: "wiki-tigerstaaten",
    label: "Überblick: Wirtschaftlicher Aufstieg der Tigerstaaten",
    url: "https://de.wikipedia.org/wiki/Tigerstaaten",
  },
  {
    id: "wiki-dekolonisierung",
    label: "Überblick: Dekolonisation Afrikas",
    url: "https://de.wikipedia.org/wiki/Dekolonisation_Afrikas",
  },
];

export function sourceUrl(id: string): string {
  const found = SOURCES.find((entry) => entry.id === id);
  if (!found) throw new Error(`Unknown source id: ${id}`);
  return found.url;
}
