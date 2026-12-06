import type { Source, Stage } from "../model/types";

export const CURRICULUM_URL = "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/geschichte";

export const STAGES: Stage[] = [
  { lb: 1, title: "Geschichte erinnern", shortTitle: "Geschichte erinnern", icon: "◈", hours: 15 },
  { lb: 2, title: "Migration in Bayern von der Frühen Neuzeit bis zum 20. Jahrhundert", shortTitle: "Migration in Bayern", icon: "→", hours: 12 },
];

export const SOURCES: Source[] = [
  ["curriculum", "ISB · LehrplanPLUS Geschichte 11 Gymnasium", CURRICULUM_URL],
  ["geschichtskultur", "bpb · Geschichte und Erinnerung", "https://www.bpb.de/themen/geschichte/geschichte-und-erinnerung/"],
  ["anne-frank", "Anne Frank Haus · Wer ist Anne Frank?", "https://www.annefrank.org/de/anne-frank/wer-ist-anne-frank/"],
  ["kolonialismus", "DHM · Kolonialpolitik", "https://www.dhm.de/lemo/kapitel/kaiserreich/aussenpolitik/kolonialpolitik"],
  ["herero-nama", "DHM · Herero-Krieg 1904", "https://www.dhm.de/lemo/kapitel/kaiserreich/aussenpolitik/herero-krieg-1904"],
  ["holocaust", "USHMM · Einführung in den Holocaust", "https://encyclopedia.ushmm.org/content/de/article/introduction-to-the-holocaust"],
  ["stolpersteine", "Stolpersteine · Startseite", "https://www.stolpersteine.eu/"],
  ["holocaustleugnung", "Auschwitz-Birkenau · Holocaust denial", "https://www.auschwitz.org/en/history/holocaust-denial/"],
  ["ddr-zeitzeugen", "Zeitzeugenbüro · Start", "https://www.zeitzeugenbuero.de/"],
  ["ddr-bericht", "Bundesarchiv · Oktober 1989", "https://www.bundesarchiv.de/themen-entdecken/online-entdecken/storys/die-stasi-im-jahr-1989/oktober-1989/"],
  ["migration-bayern", "Haus der Bayerischen Geschichte · Portal Neuanfänge", "https://portale.hdbg.de/neuanfaenge/"],
  ["hlb-gastarbeiter", "Historisches Lexikon Bayerns · Gastarbeiter", "https://www.historisches-lexikon-bayerns.de/Lexikon/Gastarbeiter"],
  ["hlb-vertriebene", "Historisches Lexikon Bayerns · Flüchtlinge und Vertriebene", "https://www.historisches-lexikon-bayerns.de/Lexikon/Fl%C3%BCchtlinge_und_Vertriebene"],
  ["hugenotten", "Deutsche Hugenotten-Gesellschaft · Überblick", "https://www.hugenotten.de/hugenotten/geschichte.php"],
  ["erlangen", "Erlangen · Wikipedia", "https://de.wikipedia.org/wiki/Erlangen"],
  ["salzburger-exulanten", "Salzburger Exulanten · Wikipedia", "https://de.wikipedia.org/wiki/Salzburger_Exulanten"],
  ["auswanderung", "Deutsches Auswandererhaus · Durch Raum und Zeit", "https://www.dah-bremerhaven.de/auswanderung"],
  ["vertreibung", "LeMO · Flucht und Vertreibung", "https://www.hdg.de/lemo/kapitel/nachkriegsjahre/alltag/flucht-und-vertreibung"],
  ["arbeitsmigration", "LeMO · Jahreschronik 1955", "https://www.hdg.de/lemo/jahreschronik/1955.html"],
  ["migration-integration", "bpb · Migration und Integration", "https://www.bpb.de/themen/migration-integration/"],
].map(([id, label, url]) => ({ id, label, url }));

export function sourceUrl(id: string): string {
  const source = SOURCES.find((entry) => entry.id === id);
  if (!source) throw new Error(`Unknown source: ${id}`);
  return source.url;
}
