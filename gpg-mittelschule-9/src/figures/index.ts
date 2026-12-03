/**
 * Every drawing and map a lesson can show, by id. A lesson lists its ids in
 * `figures`; tests check that each id exists, is used, and renders an
 * accessible finite SVG without NaN or undefined.
 */
import { esc } from "../workshop";
import {
  bayernGlobalKette,
  ddrDeutschlandKarte,
  euEntwicklungKarte,
  gedenkstaettenBayernKarte,
  globalisierungWeltkarte,
  klimafolgenWeltkarte,
} from "./maps";
import {
  euKopenhagenerKriterien,
  euOrganeBinnenmarkt,
  klimaschutzEbenen,
  treibhauseffektSchema,
} from "./scenes-lb1";
import {
  alterspyramideFormen,
  einheitZeitstrahl,
  elfterSeptemberFolgenkette,
  erinnerungskulturAchse,
  freiheitSicherheitWaage,
  gesellschaftWandelPhasen,
  glasnostPerestroikaSchema,
} from "./scenes-lb2";
import {
  demokratieDiktaturSchema,
  politikzyklusAnalyse,
  sicherheitsarchitekturEuropa,
  terrorismusFormenDiagramm,
  unoOrganeSchema,
  wehrhafteDemokratieSchild,
  wirtschaftssystemeVergleich,
} from "./scenes-lb3";
import {
  integrationHuerdenWege,
  konfliktanalyseModell,
  migrationMehrebenen,
  pushPullMigration,
  sachurteilWerturteil,
  unterstuetzungsnetzRegion,
} from "./scenes-lb4";

export interface FigureDef {
  title: string;
  caption: string;
  draw: () => string;
}

export const FIGURES: Record<string, FigureDef> = {
  "eu-entwicklung-karte": {
    title: "Entwicklung der Europäischen Union",
    caption:
      "Kartengrundlage: Natural Earth (gemeinfrei). Klicke die vier Phasen unten an, um Details zu den Erweiterungswellen von 1951 bis heute (27 Mitgliedstaaten nach dem Brexit 2020) zu sehen.",
    draw: euEntwicklungKarte,
  },
  "eu-organe-binnenmarkt": {
    title: "EU-Organe und Binnenmarkt",
    caption:
      "Vereinfachte Übersicht des Zusammenspiels von Kommission, Parlament, Räten und EuGH sowie den vier Grundfreiheiten des Binnenmarktes. Klicke auf ein Feld für Erläuterungen.",
    draw: euOrganeBinnenmarkt,
  },
  "eu-kopenhagener-kriterien": {
    title: "Kopenhagener Beitrittskriterien",
    caption:
      "Die drei seit 1993 verbindlichen Bedingungen für EU-Beitrittskandidaten und die Prüfung der eigenen Aufnahmefähigkeit der Union.",
    draw: euKopenhagenerKriterien,
  },
  "globalisierung-weltkarte": {
    title: "Globale Vernetzung über Kontinente",
    caption:
      "Weltkarte nach Natural Earth (gemeinfrei) mit vereinfachten Handels- und Datenverbindungen. Klicke die vier Themenfelder an.",
    draw: globalisierungWeltkarte,
  },
  "bayern-global-kette": {
    title: "Bayern in globalen Wertschöpfungsketten",
    caption:
      "Kartengrundlage: Natural Earth (gemeinfrei). Vereinfachte Darstellung vom weltweiten Einkauf über Entwicklung in Bayern bis zum Export.",
    draw: bayernGlobalKette,
  },
  "treibhauseffekt-schema": {
    title: "Natürlicher und verstärkter Treibhauseffekt",
    caption:
      "Vereinfachtes Schema der Wärmestrahlung: Natürliche Gase sichern rund +15 °C im Mittel; zusätzliche Emissionen heizen das Klima weiter auf.",
    draw: treibhauseffektSchema,
  },
  "klimafolgen-weltkarte": {
    title: "Folgen des Klimawandels global und in Bayern",
    caption:
      "Weltkarte mit vergrößertem Bayern-Ausschnitt nach Natural Earth (gemeinfrei). Klicke die Nummern 1 bis 6 für regionale Folgen.",
    draw: klimafolgenWeltkarte,
  },
  "klimaschutz-ebenen": {
    title: "Klimaschutz von global bis lokal",
    caption:
      "Wie internationale Verträge, Gesetze in Staat und EU sowie eigene Taten in Gemeinde und Alltag ineinandergreifen.",
    draw: klimaschutzEbenen,
  },
  "gedenkstaetten-bayern-karte": {
    title: "NS-Gedenkstätten in Bayern",
    caption:
      "Kartengrundlage: Natural Earth (gemeinfrei). Lage der KZ-Gedenkstätten Dachau (1) und Flossenbürg (2) sowie Auswahl ihrer Funktionen.",
    draw: gedenkstaettenBayernKarte,
  },
  "erinnerungskultur-achse": {
    title: "Der 8. Mai 1945 im Wandel der Erinnerung",
    caption:
      "Interaktive Zeitachse von 1945 über Nachkriegsjahre und die Weizsäcker-Rede 1985 bis zur heutigen Erinnerungskultur.",
    draw: erinnerungskulturAchse,
  },
  "ddr-deutschland-karte": {
    title: "Geteiltes Deutschland (1949–1990)",
    caption:
      "Kartengrundlage: Natural Earth (gemeinfrei). Vereinfachte Darstellung von Bundesrepublik (West), DDR (Ost, heutige östliche Länder) und innerdeutscher Grenze.",
    draw: ddrDeutschlandKarte,
  },
  "glasnost-perestroika-schema": {
    title: "Glasnost und Perestroika in der UdSSR",
    caption:
      "Vereinfachtes Wirkungsschema von der Krise der Sowjetunion über Gorbatschows Reformen bis zum Signal für Bürgerbewegungen in der DDR.",
    draw: glasnostPerestroikaSchema,
  },
  "einheit-1989-1990-zeitstrahl": {
    title: "Friedliche Revolution und Deutsche Einheit",
    caption:
      "Die entscheidenden Schritte zwischen Herbst 1989 und dem 3. Oktober 1990 zum Durchklicken.",
    draw: einheitZeitstrahl,
  },
  "gesellschaft-wandel-phasen": {
    title: "Gesellschaftlicher Wandel seit 1949",
    caption:
      "Wichtige Phasen von Flucht und Vertreibung über Arbeitsanwerbung seit 1955 und Spätaussiedler bis zur heutigen Alters- und Zuwanderungsvielfalt.",
    draw: gesellschaftWandelPhasen,
  },
  "alterspyramide-formen": {
    title: "Pyramidenform und Urnenform im Vergleich",
    caption:
      "Vereinfachter Vergleich typischer Altersaufbauten: breite Kinderbasis links vs. schmale Basis und breite ältere Jahrgänge rechts.",
    draw: alterspyramideFormen,
  },
  "elfter-september-folgenkette": {
    title: "Der 11. September 2001 und seine Folgen",
    caption:
      "Von den Hintergründen über die Anschläge am 11. September 2001 und den NATO-Bündnisfall bis zu den Langzeitfolgen.",
    draw: elfterSeptemberFolgenkette,
  },
  "freiheit-sicherheit-waage": {
    title: "Freiheit und Sicherheit ausbalancieren",
    caption:
      "Demokratische Terrorismusbekämpfung sucht den Ausgleich zwischen Gefahrenabwehr und geschützten Grundrechten.",
    draw: freiheitSicherheitWaage,
  },
  "wirtschaftssysteme-vergleich": {
    title: "Soziale Marktwirtschaft vs. Planwirtschaft",
    caption:
      "Struktureller Vergleich von Eigentum, Preisbildung, Stärken und Schwächen in Bundesrepublik und DDR.",
    draw: wirtschaftssystemeVergleich,
  },
  "demokratie-diktatur-schema": {
    title: "Demokratie und SED-Diktatur im Vergleich",
    caption:
      "Gegenüberstellung von Wahlen, Medien und Grundrechten in beiden deutschen Staaten bis 1990.",
    draw: demokratieDiktaturSchema,
  },
  "terrorismus-formen-diagramm": {
    title: "Formen und Motive des Terrorismus",
    caption:
      "Übersicht über vier politisch oder ideologisch begründete Formen terroristischer Gewalt.",
    draw: terrorismusFormenDiagramm,
  },
  "wehrhafte-demokratie-schild": {
    title: "Antwort der wehrhaften Demokratie",
    caption:
      "Wie Rechtsstaat, Grundrechtsschutz und solidarische Zivilgesellschaft terroristischen Bedrohungen entgegentreten.",
    draw: wehrhafteDemokratieSchild,
  },
  "uno-organe-schema": {
    title: "Organe und Friedensinstrumente der UNO",
    caption:
      "Vereinfachtes Schema der wichtigsten Gremien und Friedensinstrumente der Vereinten Nationen.",
    draw: unoOrganeSchema,
  },
  "sicherheitsarchitektur-europa": {
    title: "NATO, OSZE, EU und Bundeswehr",
    caption:
      "Zusammenspiel regionaler Sicherheitsorganisationen und der deutschen Parlamentsarmee.",
    draw: sicherheitsarchitekturEuropa,
  },
  "politikzyklus-analyse": {
    title: "Politisches Ereignis in vier Schritten analysieren",
    caption:
      "Methodenwerkzeug (M-Zug): Fakten prüfen, Perspektiven vergleichen, Problemgehalt klären und Lösungen entwickeln.",
    draw: politikzyklusAnalyse,
  },
  "konfliktanalyse-modell": {
    title: "Systematische Konfliktanalyse",
    caption:
      "Vier Leitbausteine für deine eigene Recherche und Präsentation eines aktuellen gesellschaftlichen Konfliktes.",
    draw: konfliktanalyseModell,
  },
  "sachurteil-werturteil": {
    title: "Vom Sachurteil zum begründeten Werturteil",
    caption:
      "Drei aufeinander aufbauende Schritte für eine faire und überzeugende politische Bewertung.",
    draw: sachurteilWerturteil,
  },
  "push-pull-migration": {
    title: "Push- und Pull-Faktoren der Migration",
    caption:
      "Vereinfachtes Erklärungsmodell für Flucht und freiwillige Migration über Grenzen hinweg.",
    draw: pushPullMigration,
  },
  "migration-mehrebenen": {
    title: "Migrationspolitik von EU bis Kommune",
    caption:
      "Zuständigkeiten von europäischem Recht über Bundesverfahren (BAMF) bis zu Städten und Landkreisen in Bayern.",
    draw: migrationMehrebenen,
  },
  "integration-huerden-wege": {
    title: "Sprachliche und berufliche Herausforderungen",
    caption:
      "Typische Hürden beim Ankommen links und konkrete Ansätze zur Unterstützung rechts.",
    draw: integrationHuerdenWege,
  },
  "unterstuetzungsnetz-region": {
    title: "Unterstützungsmaßnahmen in der Region",
    caption:
      "Zusammenspiel von staatlichen Kursen, Fachberatung (JMD, Anerkennung), bayerischen Schulen und Ehrenamt vor Ort.",
    draw: unterstuetzungsnetzRegion,
  },
};

export function renderFigure(id: string): string {
  const figure = FIGURES[id];
  if (!figure) return "";
  const hasParts = figure.draw().includes("data-part=");
  return `<figure class="lesson-figure">${figure.draw()}${
    hasParts
      ? `<div class="figure-explorer" role="status">Klicke oder wähle per Tastatur (Tab + Enter) einen Bereich im Schaubild für Details.</div>`
      : ""
  }<figcaption><strong>${esc(figure.title)}${figure.title.endsWith(".") ? "" : "."}</strong> ${esc(figure.caption)}</figcaption></figure>`;
}
