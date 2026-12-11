/** Local public-domain Natural Earth outlines. Coordinates use the stored projection. */
import mapData from "../data/maps.json";
import { dot, f1, label } from "./draw";
import { esc } from "../workshop";

type Location = [longitude: number, latitude: number, label: string, side?: "left" | "right", offsetY?: number];
type Extent = [west: number, south: number, east: number, north: number];

const { proj, countries } = mapData;
const world: Extent = [proj.lonMin, proj.latMin, proj.lonMax, proj.latMax];
const land = countries.map(({ d }) => `<path class="geo-land" d="${d}"/>`).join("");

function xy(lon: number, lat: number): [number, number] {
  return [(lon - proj.lonMin) * proj.k * proj.c, (proj.latMax - lat) * proj.k];
}

export function geographicMap(title: string, extent: Extent, locations: Location[]): string {
  const [west, south, east, north] = extent;
  const [x, y] = xy(west, north);
  const [right, bottom] = xy(east, south);
  const width = right - x;
  const height = bottom - y;
  const scale = width / 620;
  const grid = [0, 23.44, -23.44, 66.56, -66.56]
    .filter((lat) => south < lat && lat < north)
    .map((lat) => {
      const [, gy] = xy(0, lat);
      return `<path class="geo-guide" d="M0 ${f1((gy-y)/scale)}H620"/>`;
    }).join("");
  const names = locations.map(([lon, lat, name, side, offsetY = -9]) => {
    const [px, py] = xy(lon, lat);
    const sx = (px - x) / scale;
    const sy = (py - y) / scale;
    const alignLeft = side ? side === "left" : sx > 475;
    return dot(sx, sy, "geo-focus-dot") +
      label(sx + (alignLeft ? -12 : 12), sy + offsetY, name, "geo-label", alignLeft ? "end" : "start");
  }).join("");
  const pictureHeight = height / scale;
  return `<svg class="figure-svg geo-atlas" viewBox="0 0 620 ${f1(pictureHeight)}" role="img" aria-label="${esc([title, ...locations.map((point) => point[2])].join(". "))}">
    <rect class="geo-sea" width="620" height="${f1(pictureHeight)}"/>
    <g transform="scale(${1/scale}) translate(${-x} ${-y})">${land}</g>
    ${grid}${names}</svg>`;
}

export function worldHeroMap(): string {
  return geographicMap("Raumbeispiele auf der Weltkarte", world, [
    [-41, 66, "Grönland"], [-58, -7, "Amazonas"], [12, 13, "Sahel"], [81, 23, "Indien"],
    [142, 38, "Japan"], [9, 47, "Alpen"],
  ]);
}

export const LESSON_MAPS: Record<string, { title: string; caption: string; extent: Extent; sites: Location[] }> = {
  "zirkulation": {
    title: "Südasien und der Indische Ozean", caption: "Die Westghats liegen an der Küste Indiens. Feuchte Sommerwinde erreichen diese Hänge vom Arabischen Meer.",
    extent: [46, -3, 109, 43],
    sites: [[73.7, 16, "Westghats"], [56, 12, "Arabisches Meer"], [88, 8, "Golf von Bengalen"]],
  },
  "sahel": {
    title: "Sahel zwischen Sahara und Savannen", caption: "Der Sahel zieht sich durch mehrere Staaten. Das Beispiel Niger liegt in seinem mittleren Teil.",
    extent: [-26, -1, 44, 36],
    sites: [[-8, 24, "Sahara"], [10, 15, "Niger"], [-12, 13, "Westlicher Sahel"]],
  },
  "polarraeume": {
    title: "Grönland, Arktis und angrenzende Meere", caption: "Grönlands Eisschild liegt auf Land. Meereis schwimmt auf dem Nordpolarmeer.",
    extent: [-103, 47, 45, 85],
    sites: [[-42, 69, "Grönland"], [-37, 79, "Nordpolarmeer"], [-21, 60, "Nordatlantik"]],
  },
  "europa-klima": {
    title: "Vom Atlantik in den europäischen Binnenraum", caption: "Der Atlantik wirkt direkt auf die Westküste. Alpen und Pyrenäen verändern die Anströmung regional.",
    extent: [-31, 29, 46, 67],
    sites: [[-22, 46, "Atlantik"], [9, 46, "Alpen"], [15, 35, "Mittelmeer"]],
  },
  "hochwasser": {
    title: "Lage des Ahrtals in Mitteleuropa", caption: "Das Ahrtal liegt westlich des Rheins. Die Übersicht dient der Orientierung und zeigt keine Überflutungsfläche.",
    extent: [2, 45, 16, 54],
    sites: [[7.14, 50.54, "Ahrtal", "left", 14], [6.9, 50.94, "Köln"], [8.68, 50.11, "Frankfurt"]],
  },
  "alpen-entstehung": {
    title: "Alpenbogen zwischen Frankreich und Österreich", caption: "Die Karte zeigt die Lage des Gebirges. Faltungen und Überschiebungen werden erst im geologischen Schnitt erkennbar.",
    extent: [1, 40, 20, 52],
    sites: [[6.86, 45.83, "Mont Blanc"], [12.69, 47.07, "Großglockner"], [9, 42, "Mittelmeer"]],
  },
  "japan-risiko": {
    title: "Tōhoku und das Epizentrum vom 11. März 2011", caption: "Das Epizentrum lag östlich der japanischen Hauptinsel Honshū. Die Karte zeigt die Lage und keine Ausdehnung der Bruchfläche.",
    extent: [121, 27, 154, 49],
    sites: [[140.87, 38.27, "Sendai", "left", 14], [142.37, 38.30, "Epizentrum"], [139.69, 35.69, "Tokio"]],
  },
};
