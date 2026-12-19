import { isExplorerFigure, renderExplorer } from "./explorers";
import {
  chinaOverviewMap,
  oceaniaOverviewMap,
  russiaOverviewMap,
  usaOverviewMap,
  worldTradeMap,
} from "./maps";
import {
  chinaPyramideVergleichSvg,
  continentalClimateSvg,
  dreieckUndPyramideSchema,
  globalisierungChancenRisikenSvg,
  usaMigrationDisparitaetenSvg,
} from "./models";

const figure = (title: string, body: string, caption: string) =>
  `<figure class="lesson-figure">${body}<figcaption><strong>${title}</strong> · ${caption}</figcaption></figure>`;

const staticScenes: Record<string, () => string> = {
  // LB 1
  "dreieck-pyramide-schema": () =>
    figure(
      "Dreiecksdiagramm der Wirtschaftssektoren lesen",
      dreieckUndPyramideSchema(),
      "Jede Dreiecksseite bildet eine 0-%-bis-100-%-Achse; der abgelesene Wert eines Punktes ergibt in der Summe stets 100 %.",
    ),

  // LB 2
  "global-vernetzung-karte": () =>
    figure(
      "Globale Seehandelskorridore und Drehkreuze",
      worldTradeMap(),
      "Über wenige Hauptrouten und Engpässe (Straße von Malakka, Suezkanal, Panamakanal) laufen riesige Containerströme zwischen Ostasien, Europa und Nordamerika.",
    ),
  "globalisierung-chancen-risiken": () =>
    figure(
      "Chancen und Risiken im regionalen Mittelstand (Orientierungsmodell)",
      globalisierungChancenRisikenSvg(),
      "Exportstarke bayerische Unternehmen profitieren von Weltmärkten, tragen aber zugleich Preisdruck und Lieferkettenrisiken.",
    ),

  // LB 3
  "usa-naturraum-karte": () =>
    figure(
      "USA: Großlandschaften, 100°-W-Trockengrenze und Luftmassen",
      usaOverviewMap(),
      "Nord-Süd-Gebirge schirmen den Westen gegen Pazifikfeuchte ab, lassen in der Mitte aber polare Kaltluft und feuchtwarme Golfluft ungebremst aufeinanderprallen.",
    ),
  "usa-migration-disparitaeten": () =>
    figure(
      "Bevölkerungsveränderung in ausgewählten US-Staaten",
      usaMigrationDisparitaetenSvg(),
      "Anhaltende Binnenmigration und Zuwanderung lassen Sun-Belt-Staaten stark wachsen, während alte Industriegebiete deutlich zurückbleiben.",
    ),

  // LB 4
  "russland-naturraum-karte": () =>
    figure(
      "Russland: Großlandschaften, Agrardreieck und Permafrostgrenze",
      russiaOverviewMap(),
      "Weiter nördlich als die USA gelegen: Weite Ebenen und reiche Lagerstätten stehen Permafrost und knappen Weltmeerzugängen gegenüber.",
    ),
  "kontinentalitaet-diagramm": () =>
    figure(
      "Zunehmende Kontinentalität von Westeuropa nach Sibirien",
      continentalClimateSvg(6, -8, -39, 17, 19, 19),
      "Mit der Entfernung vom Atlantik sinken die Januartemperaturen massiv ab, während die Julitemperaturen hoch bleiben – die Jahresamplitude steigt auf rund 58 K.",
    ),

  // LB 5
  "china-naturraum-karte": () =>
    figure(
      "China: Dreistufen-Relief und Hu-Huanyong-Linie",
      chinaOverviewMap(),
      "Östlich der Hu-Huanyong-Linie konzentrieren sich rund 94 % der Bevölkerung auf fruchtbaren Schwemmebenen und im Küstenraum.",
    ),
  "china-pyramide-vergleich": () =>
    figure(
      "Altersaufbau Chinas im demographischen Wandel",
      chinaPyramideVergleichSvg(),
      "Die schmale Jugendbasis und die starken mittleren Kohorten kündigen rasche Alterung und steigende Versorgungsbelastung an.",
    ),

  // LB 6
  "ozeanien-karte": () =>
    figure(
      "Australien und Ozeanien: Naturräume und Gefährdungszonen",
      oceaniaOverviewMap(),
      "Während Australiens Inneres stark unter Dürre und Hitze leidet, liegen viele Pazifikinseln flach am Meeresspiegel und am tektonischen Feuerring.",
    ),
};

export function renderFigure(id: string, explorerPart = 0): string {
  if (isExplorerFigure(id)) {
    return renderExplorer(id, explorerPart);
  }
  const fn = staticScenes[id];
  if (!fn) {
    throw new Error(`Unknown figure id: ${id}`);
  }
  return fn();
}

export { isExplorerFigure };
