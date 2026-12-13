import type { Source, Stage } from "../model/types";

export const CURRICULUM_URLS = {"gA": "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geschichte/grundlegend", "eA": "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geschichte/erhoeht"};

export const STAGES: Stage[] = [
  {"lb": "1.1", "title": "Die historische Entwicklung des israelisch-palästinensischen Konflikts", "shortTitle": "Israel und Palästina", "icon": "◩", "hours": {"gA": 8, "eA": 10}},
  {"lb": "1.2", "title": "USA, Russland und China im 20. und 21. Jh.", "shortTitle": "USA, Russland und China", "icon": "◎", "hours": {"gA": 16, "eA": 24}},
  {"lb": "1.3", "title": "Vertiefungsmodul: Internationale Konfliktfelder im Nahen und Mittleren Osten", "shortTitle": "Naher und Mittlerer Osten", "icon": "◇", "hours": {"eA": 14}},
  {"lb": "2.1", "title": "Historische Grundlagen moderner demokratischer Staatsordnungen", "shortTitle": "Wer darf mitentscheiden?", "icon": "§", "hours": {"gA": 8, "eA": 14}},
  {"lb": "2.2", "title": "Von nationalistischer Konfrontation zu europäischer Integration vom 19. bis zum beginnenden 21. Jh.", "shortTitle": "Nation und europäische Einigung", "icon": "✧", "hours": {"gA": 10, "eA": 22}},
];

export const SOURCES: Source[] = [
  {"id": "afgh", "label": "US-Außenministerium · Sowjetische Intervention in Afghanistan (englisch)", "url": "https://history.state.gov/milestones/1977-1980/soviet-invasion-afghanistan"},
  {"id": "arab", "label": "bpb · Regionale Konflikte im arabischen Raum", "url": "https://www.bpb.de/themen/kriege-konflikte/dossier-kriege-konflikte/264714/arabischer-raum-regionale-konflikte-aus-historischer-perspektive/"},
  {"id": "asia", "label": "Weißes Haus · Obamas Rede in Canberra (englisch)", "url": "https://obamawhitehouse.archives.gov/the-press-office/2011/11/17/remarks-president-obama-australian-parliament"},
  {"id": "balfour", "label": "Yale Law School · Balfour-Erklärung (englisch)", "url": "https://avalon.law.yale.edu/20th_century/balfour.asp"},
  {"id": "border", "label": "bpb · Deutsch-polnischer Grenzvertrag", "url": "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/215326/vor-30-jahren-deutsch-polnischer-grenzvertrag/"},
  {"id": "china49", "label": "Wikipedia · Geschichte der Volksrepublik China", "url": "https://de.wikipedia.org/wiki/Geschichte_der_Volksrepublik_China"},
  {"id": "crimea", "label": "Wikipedia · UN-Resolution zur territorialen Integrität der Ukraine", "url": "https://de.wikipedia.org/wiki/Resolution_68/262_der_UN-Generalversammlung"},
  {"id": "dem", "label": "bpb · Vielfalt demokratischer Selbstregierung", "url": "https://www.bpb.de/shop/zeitschriften/izpb/demokratie-2025/559050/die-vielfalt-demokratischer-selbstregierung/"},
  {"id": "eastchina", "label": "bpb · Naher Osten", "url": "https://www.bpb.de/shop/zeitschriften/apuz/naher-osten-2024/"},
  {"id": "eu", "label": "Europäische Union · Geschichte der EU", "url": "https://european-union.europa.eu/principles-countries-history/history-eu_de"},
  {"id": "frank", "label": "LeMO · Erster Weltkrieg", "url": "https://www.dhm.de/lemo/kapitel/erster-weltkrieg"},
  {"id": "gg", "label": "Grundgesetz · Artikel 20", "url": "https://www.gesetze-im-internet.de/gg/art_20.html"},
  {"id": "ghetto", "label": "US Holocaust Memorial Museum · Warschau", "url": "https://encyclopedia.ushmm.org/content/de/article/warsaw"},
  {"id": "gold", "label": "Wikipedia · Goldene Bulle", "url": "https://de.wikipedia.org/wiki/Goldene_Bulle"},
  {"id": "hrr", "label": "Wikipedia · Heiliges Römisches Reich", "url": "https://de.wikipedia.org/wiki/Heiliges_Römisches_Reich"},
  {"id": "imperium", "label": "Wikipedia · Römische Provinz", "url": "https://de.wikipedia.org/wiki/Römische_Provinz"},
  {"id": "ind", "label": "US-Nationalarchiv · Unabhängigkeitserklärung (englisch)", "url": "https://www.archives.gov/founding-docs/declaration-transcript"},
  {"id": "iran", "label": "Wikipedia · Islamische Revolution", "url": "https://de.wikipedia.org/wiki/Islamische_Revolution"},
  {"id": "israel", "label": "US-Außenministerium · Gründung Israels (englisch)", "url": "https://history.state.gov/milestones/1945-1952/creation-israel"},
  {"id": "libnews", "label": "UN News · Beschluss zu Libyen (englisch)", "url": "https://news.un.org/en/story/2011/03/369382"},
  {"id": "mandate", "label": "Yale Law School · Palästinamandat (englisch)", "url": "https://avalon.law.yale.edu/20th_century/palmanda.asp"},
  {"id": "mao", "label": "bpb · China", "url": "https://www.bpb.de/themen/asien/china/"},
  {"id": "marshall", "label": "US-Außenministerium · Marshallplan (englisch)", "url": "https://history.state.gov/milestones/1945-1952/marshall-plan"},
  {"id": "nato", "label": "NATO · Mitglieder und Beitritte (englisch)", "url": "https://www.nato.int/cps/en/natohq/topics_52044.htm"},
  {"id": "nato49", "label": "NATO · Vertrag von 1949 (englisch)", "url": "https://www.nato.int/cps/en/natohq/official_texts_17120.htm"},
  {"id": "nixon", "label": "US-Außenministerium · Annäherung an China (englisch)", "url": "https://history.state.gov/milestones/1969-1976/rapprochement-china"},
  {"id": "oslo", "label": "US-Außenministerium · Friedensprozess von Oslo (englisch)", "url": "https://history.state.gov/milestones/1993-2000/oslo"},
  {"id": "oslotext", "label": "Yale Law School · Prinzipienerklärung von Oslo (englisch)", "url": "https://avalon.law.yale.edu/20th_century/isrplo.asp"},
  {"id": "pal", "label": "UNO · Geschichte der Palästinafrage (englisch)", "url": "https://www.un.org/unispal/en/history"},
  {"id": "pol", "label": "bpb · Polen", "url": "https://www.bpb.de/themen/europa/polen/"},
  {"id": "poland", "label": "US Holocaust Memorial Museum · Polnische Opfer", "url": "https://encyclopedia.ushmm.org/content/de/article/polish-victims"},
  {"id": "polis", "label": "Wikipedia · Attische Demokratie", "url": "https://de.wikipedia.org/wiki/Attische_Demokratie"},
  {"id": "rail", "label": "Wikipedia · Neue Seidenstraße", "url": "https://de.wikipedia.org/wiki/Neue_Seidenstraße"},
  {"id": "reichs", "label": "LeMO · Kaiserreich", "url": "https://www.dhm.de/lemo/kapitel/kaiserreich"},
  {"id": "revolution", "label": "LeMO · Vormärz und Revolution", "url": "https://www.dhm.de/lemo/kapitel/vormaerz-und-revolution"},
  {"id": "rights", "label": "Yale Law School · Erklärung der Menschen- und Bürgerrechte (englisch)", "url": "https://avalon.law.yale.edu/18th_century/rightsof.asp"},
  {"id": "roman", "label": "Wikipedia · Römisches Recht", "url": "https://de.wikipedia.org/wiki/Römisches_Recht"},
  {"id": "schuman", "label": "Europäische Union · Schuman-Erklärung", "url": "https://european-union.europa.eu/principles-countries-history/history-eu/1945-59/schuman-declaration-may-1950_de"},
  {"id": "st", "label": "Wikipedia · Stalinismus", "url": "https://de.wikipedia.org/wiki/Stalinismus"},
  {"id": "suez", "label": "US-Außenministerium · Suezkrise (englisch)", "url": "https://history.state.gov/milestones/1953-1960/suez"},
  {"id": "sykes", "label": "Yale Law School · Sykes-Picot-Abkommen (englisch)", "url": "https://avalon.law.yale.edu/20th_century/sykes.asp"},
  {"id": "syria", "label": "UN News · Abstimmung zu Syrien (englisch)", "url": "https://news.un.org/en/story/2011/10/390412"},
  {"id": "truman", "label": "Yale Law School · Trumans Rede von 1947 (englisch)", "url": "https://avalon.law.yale.edu/20th_century/trudoc.asp"},
  {"id": "usa", "label": "US-Außenministerium · Truman-Doktrin (englisch)", "url": "https://history.state.gov/milestones/1945-1952/truman-doctrine"},
  {"id": "ussr", "label": "US-Außenministerium · Zerfall der Sowjetunion (englisch)", "url": "https://history.state.gov/milestones/1989-1992/collapse-soviet-union"},
  {"id": "warsaw", "label": "Wikipedia · Kniefall von Warschau", "url": "https://de.wikipedia.org/wiki/Kniefall_von_Warschau"},
  {"id": "wto", "label": "WTO · China (englisch)", "url": "https://www.wto.org/english/thewto_e/countries_e/china_e.htm"},
  {"id": "zionism", "label": "Wikipedia · Zionismus", "url": "https://de.wikipedia.org/wiki/Zionismus"},
];

export function sourceUrl(id: string): string {
  return SOURCES.find((source) => source.id === id)!.url;
}
