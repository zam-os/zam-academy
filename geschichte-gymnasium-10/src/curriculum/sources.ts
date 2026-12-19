import type { Source, Stage } from "../model/types";

export const CURRICULUM_URL = "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/geschichte";

export const STAGES: Stage[] = [
  { lb: 1, title: "Das geteilte Deutschland und die Wiedervereinigung", shortTitle: "Teilung und Wiedervereinigung", icon: "↔", hours: 17 },
  { lb: 2, title: "Europäische Integration und globalisierte Welt bis zum Beginn des 21. Jahrhunderts", shortTitle: "Europa und die Welt", icon: "◎", hours: 11 },
];

const lemo = "https://www.hdg.de/lemo/";
const archive = "https://www.bundesarchiv.de/themen-entdecken/online-entdecken/";
const eu = "https://european-union.europa.eu/principles-countries-history/";

export const SOURCES: Source[] = [
  ["curriculum", "ISB · LehrplanPLUS Geschichte 10 Gymnasium", CURRICULUM_URL],
  ["grundgesetz", "Grundgesetz · Art. 38: Wahlgrundsätze", "https://www.gesetze-im-internet.de/gg/art_38.html"],
  ["ddr-wahl", "LeMO · Stimmzettel zur Volkskammerwahl 1950", lemo + "bestand/objekt/druckgut-stimmzettel-volkskammerwahl.html"],
  ["teilung", "LeMO · Geteiltes Deutschland", lemo + "kapitel/geteiltes-deutschland"],
  ["aufstand", "Bundesarchiv · Volksaufstand", archive + "storys/volksaufstand/"],
  ["mauer", "Bundesarchiv · Bau der Berliner Mauer", archive + "dokumente-zur-zeitgeschichte/bau-der-berliner-mauer/"],
  ["wirtschaft", "LeMO · Wirtschaft und Gesellschaft im Westen", lemo + "kapitel/geteiltes-deutschland-gruenderjahre/wirtschaft-und-gesellschaft-im-westen.html"],
  ["anwerbung", "LeMO · Jahreschronik 1955: Anwerbeabkommen", lemo + "jahreschronik/1955.html"],
  ["staatsicherheit", "Bundesarchiv · Was war die Stasi?", archive + "staatssicherheit/was-war-die-stasi/"],
  ["vertreibung", "LeMO · Flucht und Vertreibung", lemo + "kapitel/nachkriegsjahre/alltag/flucht-und-vertreibung.html"],
  ["zentralrat", "Zentralrat der Juden in Deutschland · Geschichte", "https://www.zentralratderjuden.de/der-zentralrat/ueber-uns/geschichte/"],
  ["gemeinden", "LeMO · Erinnerung und Wiedergutmachung", lemo + "kapitel/geteiltes-deutschland-gruenderjahre/erinnerung-und-wiedergutmachung.html"],
  ["juedisch-ddr", "Jüdisches Museum Berlin · Jüdinnen und Juden in der DDR", "https://www.jmberlin.de/hintergrundartikel-geschichte-juedisch-in-der-ddr-annette-leo"],
  ["reformen", "LeMO · Sozialliberale Reformen", lemo + "kapitel/geteiltes-deutschland-modernisierung/bundesrepublik-im-wandel/sozialliberale-reformen.html"],
  ["wahlalter", "Bundestag · Machtwechsel und Vertrauensfrage", "https://www.bundestag.de/dokumente/textarchiv/wahlperiode-06-200090"],
  ["umbruch", "LeMO · Bundesrepublik im Umbruch", lemo + "kapitel/geteiltes-deutschland-krisenmanagement/bundesrepublik-im-umbruch.html"],
  ["cdu-plakat", "LeMO · CDU-Plakat „Keine Experimente!“", lemo + "bestand/objekt/plakat-konrad-adenauer.html"],
  ["sed-plakat", "LeMO · SED-Plakat „Fordert gesamtdeutsche Beratung!“", lemo + "bestand/objekt/plakat-gesamtdeutsche-beratung.html"],
  ["ostpolitik", "LeMO · Neue Ostpolitik", lemo + "kapitel/geteiltes-deutschland-modernisierung/neue-ostpolitik.html"],
  ["oktober", "Bundesarchiv · Oktober 1989: Berichte aus Leipzig", archive + "storys/die-stasi-im-jahr-1989/oktober-1989/"],
  ["einheit", "Bundestag · Der Weg zur deutschen Einheit", "https://www.bundestag.de/dokumente/textarchiv/wahlperioden-11-201814"],
  ["zweiplusvier", "Bundestag · Der Zwei-plus-Vier-Vertrag", "https://www.bundestag.de/dokumente/textarchiv/1990-09-12-zwei-plus-vier-vertrag-202422"],
  ["treuhand", "LeMO · Treuhand", lemo + "kapitel/deutsche-einheit/baustelle-deutsche-einheit/treuhand.html"],
  ["gedenken", "Bundesarchiv · Der Tag der deutschen Einheit", archive + "themenbeitraege/der-tag-der-deutschen-einheit/"],
  ["elysee", "Auswärtiges Amt · 60 Jahre deutsch-französische Freundschaft", "https://www.auswaertiges-amt.de/de/service/laender/frankreich-node/60-jahre-%C3%A9lys%C3%A9e-vertrag-2574486"],
  ["eu-vertraege", "EU · Gründungsverträge", eu + "principles-and-values/founding-agreements_de"],
  ["eu-erweiterung", "EU · Geschichte der EU 2000–2009", eu + "history-eu/2000-09_de"],
  ["uno", "UN · Charta der Vereinten Nationen (Englisch)", "https://www.un.org/en/about-us/un-charter/full-text"],
  ["golf", "UN · Sicherheitsratsresolution 678 (1990)", "https://digitallibrary.un.org/record/102245/files/S_RES_678%281990%29-EN.pdf"],
  ["kuwait", "UN Geospatial · Karte von Kuwait", "https://www.un.org/geospatial/content/kuwait"],
  ["china", "WTO · China und die WTO (Englisch)", "https://www.wto.org/english/thewto_E/countries_E/china_E.htm"],
  ["anschlaege", "UN · Sicherheitsratsresolution 1368 (2001)", "https://digitallibrary.un.org/record/448051/files/S_RES_1368%282001%29-EN.pdf"],
  ["nato", "NATO · Kollektive Verteidigung und Artikel 5 (Englisch)", "https://www.nato.int/en/what-we-do/introduction-to-nato/collective-defence-and-article-5"],
  ["kfor-mandat", "UN · Sicherheitsratsresolution 1244 (1999)", "https://digitallibrary.un.org/record/274488/files/S_RES_1244%281999%29-EN.pdf"],
  ["parlament", "Bundestag · Auslandseinsätze der Bundeswehr", "https://www.bundestag.de/webarchiv/Ausschuesse/ausschuesse18/a12/auslandseinsaetze/auslandseinsaetze-200026"],
  ["kosovo", "Bundestag · Zustimmung zum KFOR-Einsatz 1999", "https://www.bundestag.de/dokumente/textarchiv/1999-06-11-kfor-1005846"],
].map(([id, label, url]) => ({ id, label, url }));

export function sourceUrl(id: string): string {
  const source = SOURCES.find((entry) => entry.id === id);
  if (!source) throw new Error(`Unknown source: ${id}`);
  return source.url;
}
