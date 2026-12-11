import type { Source, Stage } from "../model/types";

const base = "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/geschichte/";
export const CURRICULUM_URLS = { gA: base + "grundlegend", eA: base + "erhoeht" };

export const STAGES: Stage[] = [
  { lb: "1.1", title: "Die Herausbildung einer bürgerlichen Gesellschaft", shortTitle: "Revolution und Grundrechte", icon: "§", hours: { gA: 10, eA: 22 } },
  { lb: "1.2", title: "Modernisierung im Kaiserreich und in der Weimarer Republik", shortTitle: "Gesellschaft im Wandel", icon: "▥", hours: { gA: 18, eA: 26 } },
  { lb: "1.3", title: "Jüdisches Leben zwischen Emanzipation und Ausgrenzung", shortTitle: "Jüdisches Leben und Teilhabe", icon: "◇", hours: { eA: 8 } },
  { lb: "2.1", title: "Scheitern Weimars, NS-Diktatur und Völkermord", shortTitle: "Die Zerstörung der Demokratie", icon: "◈", hours: { gA: 13, eA: 21 } },
  { lb: "2.2", title: "Bundesrepublik Deutschland und Deutsche Demokratische Republik", shortTitle: "Zwei deutsche Staaten", icon: "◫", hours: { gA: 9, eA: 13 } },
  { lb: "2.3", title: "Die Bundesrepublik Deutschland seit 1990", shortTitle: "Das vereinte Deutschland", icon: "↗", hours: { gA: 6, eA: 11 } },
  { lb: "2.4", title: "Deutsche Demokratiegeschichte in der öffentlichen Erinnerung", shortTitle: "Demokratie erinnern", icon: "◉", hours: { eA: 11 } },
];

export const SOURCES: Source[] = [
  { id: "ga", label: "ISB · LehrplanPLUS Geschichte 12 (gA)", url: CURRICULUM_URLS.gA },
  { id: "ea", label: "ISB · LehrplanPLUS Geschichte 12 (eA)", url: CURRICULUM_URLS.eA },
  { id: "vormaerz", label: "LeMO · Vormärz und Revolution", url: "https://www.dhm.de/lemo/kapitel/vormaerz-und-revolution" },
  { id: "reaktion", label: "LeMO · Reaktionszeit", url: "https://www.dhm.de/lemo/kapitel/reaktionszeit" },
  { id: "paul", label: "Deutscher Bundestag · Gleichheit in der Frankfurter Reichsverfassung", url: "https://www.bundestag.de/parlament/grundgesetz/1849-gleichheit-641234" },
  { id: "frankreich", label: "Élysée · Erklärung der Menschen- und Bürgerrechte von 1789 (französisch)", url: "https://www.elysee.fr/la-presidence/la-declaration-des-droits-de-l-homme-et-du-citoyen" },
  { id: "bayern", label: "Historisches Lexikon Bayerns · Bayerische Verfassung von 1818", url: "https://www.historisches-lexikon-bayerns.de/Lexikon/Verfassung_des_K%C3%B6nigreichs_Bayern_%281818%29" },
  { id: "judenedikt", label: "Haus der Bayerischen Geschichte · Judenedikt von 1813", url: "https://hdbg.eu/juedisches_leben/quellen-19-jahrhundert/1813-bayerisches-judenedikt" },
  { id: "kaiser", label: "LeMO · Kaiserreich", url: "https://www.dhm.de/lemo/kapitel/kaiserreich" },
  { id: "weimar", label: "LeMO · Weimarer Republik", url: "https://www.dhm.de/lemo/kapitel/weimarer-republik" },
  { id: "wrv", label: "Wikisource · Weimarer Reichsverfassung", url: "https://de.wikisource.org/wiki/Verfassung_des_Deutschen_Reichs_(1919)" },
  { id: "ns", label: "LeMO · NS-Regime", url: "https://www.dhm.de/lemo/kapitel/ns-regime" },
  { id: "wels", label: "Deutscher Bundestag · 23. März 1933: Reichstag billigt Ermächtigungsgesetz", url: "https://www.bundestag.de/dokumente/textarchiv/1933-03-23-ermaechtigungsgesetz-938540" },
  { id: "krieg", label: "LeMO · Zweiter Weltkrieg", url: "https://www.dhm.de/lemo/kapitel/zweiter-weltkrieg" },
  { id: "shoa", label: "LeMO · Völkermord an den europäischen Juden", url: "https://www.dhm.de/lemo/kapitel/der-zweite-weltkrieg/voelkermord" },
  { id: "sinti", label: "Denkmal für die im Nationalsozialismus ermordeten Sinti und Roma Europas", url: "https://www.stiftung-denkmal.de/denkmaeler/denkmal-fuer-die-im-nationalsozialismus-ermordeten-sinti-und-roma-europas/" },
  { id: "widerstand", label: "Gedenkstätte Deutscher Widerstand · Dauerausstellung", url: "https://www.gdw-berlin.de/vertiefung/themen/" },
  { id: "gg", label: "Gesetze im Internet · Grundgesetz", url: "https://www.gesetze-im-internet.de/gg/" },
  { id: "teilung", label: "LeMO · Geteiltes Deutschland", url: "https://www.hdg.de/lemo/kapitel/geteiltes-deutschland" },
  { id: "deutsche-frage", label: "LeMO · Deutsche Frage", url: "https://www.hdg.de/lemo/kapitel/geteiltes-deutschland-gruenderjahre/deutsche-frage.html" },
  { id: "gastarbeiter", label: "LeMO · Gastarbeiter", url: "https://www.hdg.de/lemo/kapitel/geteiltes-deutschland-modernisierung/bundesrepublik-im-wandel/gastarbeiter" },
  { id: "studentenbewegung", label: "LeMO · Studentenbewegung und APO", url: "https://www.hdg.de/lemo/kapitel/geteiltes-deutschland-modernisierung/bundesrepublik-im-wandel/studentenbewegung-und-apo" },
  { id: "sozialliberale-reformen", label: "LeMO · Sozialliberale Reformen", url: "https://www.hdg.de/lemo/kapitel/geteiltes-deutschland-modernisierung/bundesrepublik-im-wandel/sozialliberale-reformen.html" },
  { id: "wahlalter", label: "Deutscher Bundestag · Wahlalter ab 18", url: "https://www.bundestag.de/dokumente/textarchiv/1972-06-09-wahlalter-897958" },
  { id: "novembergedenken", label: "bpb · Der 9. November in der deutschen Geschichte", url: "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/172172/der-9-november-in-der-deutschen-geschichte/" },
  { id: "revolution89", label: "LeMO · Deutsche Einheit", url: "https://www.hdg.de/lemo/kapitel/deutsche-einheit" },
  { id: "vertrag", label: "Gesetze im Internet · Einigungsvertrag, Artikel 1", url: "https://www.gesetze-im-internet.de/einigvtr/art_1.html" },
  { id: "nach1990", label: "LeMO · Globalisierung", url: "https://www.hdg.de/lemo/kapitel/globalisierung" },
  { id: "un1244", label: "Vereinte Nationen · Resolution 1244 (1999)", url: "https://docs.un.org/en/S/RES/1244(1999)" },
  { id: "un1386", label: "Vereinte Nationen · Resolution 1386 (2001)", url: "https://docs.un.org/en/S/RES/1386(2001)" },
  { id: "gedenken", label: "bpb · Geschichte und Erinnerung", url: "https://www.bpb.de/themen/geschichte/geschichte-und-erinnerung/" },
  { id: "mendelssohn", label: "GHDI · Moses Mendelssohn: Jerusalem (1783)", url: "https://germanhistorydocs.org/de/das-heilige-roemische-reich-1648-1815/ghdi%3Adocument-5367" },
  { id: "salomon", label: "Alice Salomon Archiv · Leben und Werk", url: "https://www.alice-salomon-archiv.de/alice-salomon/alice-salomon-leben-und-werk/" },
  { id: "stasi", label: "Bundesarchiv · Akteneinsicht für Privatpersonen", url: "https://www.bundesarchiv.de/im-archiv-recherchieren/stasi-unterlagen-einsehen/akteneinsicht-fuer-privatpersonen/" },
  { id: "agenda", label: "LeMO · Agenda 2010", url: "https://www.hdg.de/lemo/kapitel/globalisierung/debatten-und-reformen/agenda-2010.html" },
  { id: "nsu", label: "bpb · NSU-Komplex: Aufarbeitungsprozesse", url: "https://www.bpb.de/themen/rechtsextremismus/nsu-komplex/559285/aufarbeitungsprozesse/" },
  { id: "kosovo", label: "Deutscher Bundestag · Bundestagsentscheidung zum Kosovo-Konflikt", url: "https://www.bundestag.de/dokumente/textarchiv/1998-10-16-kriegseinsatz-kosovo-970602" },
  { id: "atom", label: "bpb · Atomausstieg und Laufzeitentscheidungen", url: "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/238451/atomausstieg-konzerne-muessen-entschaedigt-werden/" },
  { id: "erinnerung-ost", label: "bpb · Erinnerungskultur in der DDR", url: "https://www.bpb.de/themen/erinnerung/geschichte-und-erinnerung/39817/erinnerungskultur-in-der-ddr/?p=all" },
  { id: "weizsaecker", label: "Deutscher Bundestag · Weizsäckers Rede zum 8. Mai 1985", url: "https://www.bundestag.de/dokumente/textarchiv/2025/kw19-de-gedenkstunde-rede-weizsaecker-1062288" },
  { id: "feiertag", label: "Gesetze im Internet · Einigungsvertrag, Artikel 2", url: "https://www.gesetze-im-internet.de/einigvtr/art_2.html" },
];

export function sourceUrl(id: string): string {
  return SOURCES.find((source) => source.id === id)!.url;
}
