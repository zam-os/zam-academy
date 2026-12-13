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
    [-74, 40.7, "New York"], [-68, -23.5, "Atacama"], [7.4, 9.1, "Nigeria", "left", 19],
    [13.4, 52.5, "Berlin"], [32.5, 15.6, "Sudan"], [115, -8, "Bali"], [139.7, 35.7, "Tokio"],
  ]);
}

export const LESSON_MAPS: Record<string, { title: string; caption: string; extent: Extent; sites: Location[] }> = {
  fernreisen: {
    title: "Bali im indonesischen Archipel", caption: "Die Insel liegt östlich von Java. Der Punkt bei Denpasar markiert den Süden Balis.",
    extent: [98,-16,132,3], sites: [[106.8,-6.2,"Jakarta"],[115.2,-8.65,"Denpasar","right",19],[119.4,-5.1,"Makassar"]],
  },
  reisewandel: {
    title: "Von der Küste in die Alpen", caption: "Reiseziele auf Sylt und im Werdenfelser Land haben unterschiedliche Saisonverläufe.",
    extent: [2,45,19,56], sites:[[8.31,54.9,"Sylt"],[11.1,47.5,"Garmisch-Partenkirchen","left",19]],
  },
  lithium: {
    title: "Salzseen der zentralen Anden", caption: "Der Salar de Atacama liegt im Norden Chiles, der Salar de Uyuni weiter östlich in Bolivien.",
    extent: [-83,-30,-54,-14], sites:[[-68.3,-23.5,"Salar de Atacama","left",20],[-67.5,-20.2,"Salar de Uyuni"],[-70.4,-23.6,"Antofagasta","left"]],
  },
  pipeline: {
    title: "Südlicher Gaskorridor", caption: "Orientierungspunkte von Ost nach West. Die Punkte zeigen die Region des Korridors, keine genaue Leitungstrasse.",
    extent:[6,31,57,51],sites:[[49.9,40.4,"Baku","left",20],[44.8,41.7,"Tiflis"],[32.6,39.2,"Anatolien","left",20],[20,40.6,"Albanien"],[18,40.3,"Apulien","left",20]],
  },
  konzern: {
    title: "Kupfergürtel im südlichen Afrika", caption: "Der Bergbauraum reicht vom Südosten der DR Kongo bis nach Sambia.",
    extent:[8,-22,39,-2],sites:[[15.3,-4.3,"Kinshasa"],[25.47,-10.7,"Kolwezi","left"],[27.5,-13,"Sambia","right",20]],
  },
  flucht: {
    title: "Binnenvertreibung und Grenzübertritt", caption: "Darfur grenzt an den Tschad. Die Punkte dienen der Orientierung und zeigen keine Zahl oder Route von Geflüchteten.",
    extent:[5,4,48,26],sites:[[18,15,"Tschad","left"],[24.9,13.6,"Darfur","right",20],[32.5,15.6,"Khartum"]],
  },
  politik: {
    title: "Ukraine und Nachbarstaaten", caption: "Polen liegt westlich der Ukraine. Verwaltungsgrenzen zeigen hier keine militärische Kontrolle.",
    extent:[10,42,45,57],sites:[[21,52.2,"Warschau","left"],[30.5,50.45,"Kyjiw"],[28.8,47,"Chișinău","left",20]],
  },
  binnen: {
    title: "Berlin und Brandenburg", caption: "Berlin ist ein eigenes Bundesland und von Brandenburg umgeben. Potsdam ist die Landeshauptstadt Brandenburgs.",
    extent:[9,50,18,55],sites:[[13.4,52.52,"Berlin"],[13.06,52.4,"Potsdam","left",19]],
  },
  mega: {
    title: "Lagos am Golf von Guinea", caption: "Die Küstenlage setzt tiefe Stadtteile zusätzlich zu Starkregen auch marinen Einflüssen aus.",
    extent:[-6,1,16,14],sites:[[3.4,6.45,"Lagos"],[7.5,9.1,"Abuja"],[1,3,"Golf von Guinea"]],
  },
  global: {
    title: "Standorte globaler Dienstleistungen", caption: "Die Karte lokalisiert drei Knoten des Finanzsystems. Ihre Bedeutung ergibt sich aus den Beziehungen zwischen ihnen.",
    extent:[-100,-12,158,73],sites:[[-74,40.7,"New York"],[-0.1,51.5,"London"],[139.7,35.7,"Tokio","left",20]],
  },
  quartier: {
    title: "Freiburg im Breisgau", caption: "Die Stadt liegt am Rand des Schwarzwalds östlich der Oberrheinebene.",
    extent:[4,46,12,50],sites:[[7.85,48,"Freiburg"],[7.59,47.56,"Basel","left",18],[7.75,48.58,"Straßburg","left"]],
  },
};
