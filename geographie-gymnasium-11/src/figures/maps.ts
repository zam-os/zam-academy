/**
 * Local vector maps from Natural Earth (src/data/maps.json, public domain).
 * Every position uses the exact projection stored in maps.json.
 */
import mapData from "../data/maps.json";
import { arrow, dot, f1, label, labels, svg } from "./draw";

interface Projection {
  lonMin: number;
  lonMax: number;
  latMin: number;
  latMax: number;
  c: number;
  k: number;
  width: number;
  height: number;
}
interface CountryShape {
  id: string;
  continent: string;
  d: string;
}
interface RegionData {
  proj: Projection;
  countries: CountryShape[];
}

const DATA = mapData as unknown as Record<
  "world" | "usa" | "russia" | "china" | "oceania",
  RegionData
>;

function xy(proj: Projection, lon: number, lat: number): [number, number] {
  const adjLon = proj.lonMax > 180 && lon < 0 ? lon + 360 : lon;
  return [(adjLon - proj.lonMin) * proj.k * proj.c, (proj.latMax - lat) * proj.k];
}

function renderRegionMap(
  region: keyof typeof DATA,
  title: string,
  overlay = "",
  highlightIds: readonly string[] = [],
  countryClass?: (c: CountryShape) => string,
  showNorth = true,
): string {
  const { proj, countries } = DATA[region];
  const clipId = `clip-${region}-${title.length}`;
  const paths = countries
    .map((c) => {
      const cls = countryClass
        ? countryClass(c)
        : highlightIds.includes(c.id)
          ? "geo-country geo-selected"
          : "geo-country";
      return `<path class="${cls}" d="${c.d}" fill-rule="evenodd"/>`;
    })
    .join("");
  const north = showNorth
    ? label(proj.width - 24, 24, "N", "lbl strong") +
      arrow(proj.width - 24, 50, proj.width - 24, 31)
    : "";
  return svg(
    proj.width,
    proj.height,
    title,
    `<defs><clipPath id="${clipId}"><rect width="${proj.width}" height="${proj.height}"/></clipPath></defs>` +
      `<g clip-path="url(#${clipId})"><rect class="sea" width="${proj.width}" height="${proj.height}"/>${paths}${overlay}${north}</g>`,
  );
}

export function worldHeroMap(): string {
  const { proj } = DATA.world;
  const eqY = xy(proj, 0, 0)[1];
  const [ux, uy] = xy(proj, -98, 39);
  const [rx, ry] = xy(proj, 88, 62);
  const [cx, cy] = xy(proj, 105, 35);
  const [ax, ay] = xy(proj, 134, -25);
  const [ox, oy] = xy(proj, 178, -18);

  const routes =
    `<path class="geo-route" d="M${f1(ux)} ${f1(uy)} Q310 42 ${f1(cx)} ${f1(cy)}"/>` +
    `<path class="geo-route" d="M${f1(cx)} ${f1(cy)} Q${f1(cx + 15)} 120 ${f1(ax)} ${f1(ay)}"/>` +
    `<line class="geo-equator" x1="0" y1="${f1(eqY)}" x2="${proj.width}" y2="${f1(eqY)}"/>`;
  const markers =
    dot(ux, uy, "geo-focus-dot") +
    label(ux, uy - 10, "USA", "lbl small strong") +
    dot(rx, ry, "geo-focus-dot") +
    label(rx - 8, ry - 10, "Russland", "lbl small strong") +
    dot(cx, cy, "geo-focus-dot") +
    label(cx - 12, cy + 16, "China", "lbl small strong") +
    dot(ax, ay, "geo-focus-dot") +
    label(ax - 8, ay + 16, "Australien", "lbl small strong") +
    dot(ox, oy, "geo-focus-dot") +
    label(ox - 10, oy - 10, "Ozeanien", "lbl tiny strong", "end") +
    label(14, eqY - 5, "Äquator 0°", "lbl tiny", "start");

  return renderRegionMap(
    "world",
    "Weltkarte mit den Schwerpunktregionen USA, Russland, China, Australien und Ozeanien",
    routes + markers,
    ["USA", "RUS", "CHN", "AUS", "NZL", "FJI"],
  );
}

export function worldGeo11LayerMap(
  layer: "umrisse" | "handel" | "kartogramm" | "satellit",
): string {
  const { proj } = DATA.world;
  const eqY = xy(proj, 0, 0)[1];
  const polN = xy(proj, 0, 66.5)[1];

  if (layer === "umrisse") {
    const grid =
      `<line class="geo-equator" x1="0" y1="${f1(eqY)}" x2="${proj.width}" y2="${f1(eqY)}"/>` +
      `<line class="geo-tropic-line" x1="0" y1="${f1(polN)}" x2="${proj.width}" y2="${f1(polN)}"/>` +
      label(14, eqY - 5, "Äquator 0°", "lbl tiny", "start") +
      label(14, polN - 5, "Nördlicher Polarkreis 66,5° N", "lbl tiny", "start");
    return renderRegionMap("world", "Weltkarte mit Kontinenten, Äquator und Polarkreis", grid);
  }

  if (layer === "handel") {
    return worldTradeMap();
  }

  if (layer === "kartogramm") {
    const hubs: Array<[number, number, number, string]> = [
      [-95, 39, 24, "Nordamerika\n(ca. 14 % Welthandel)"],
      [10, 50, 30, "Europa\n(ca. 34 % Welthandel)"],
      [115, 34, 32, "Ostasien\n(ca. 32 % Welthandel)"],
      [134, -24, 10, "Australien\n(ca. 1,6 %)"],
      [60, 58, 11, "Russland\n(ca. 1,8 %)"],
    ];
    const overlay =
      hubs
        .map(([lon, lat, r, text]) => {
          const [x, y] = xy(proj, lon, lat);
          return `<circle class="geo-cartogram-circle" cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>${labels(x, y + r + 13, text, "lbl tiny strong", "middle", 12)}`;
        })
        .join("") +
      `<rect class="legend-panel" x="10" y="186" width="222" height="48" rx="8"/>` +
      labels(20, 204, "Kartogramm: Kreisfläche proportional\nzum Anteil am globalen Warenhandel", "lbl tiny", "start", 14);
    return renderRegionMap(
      "world",
      "Proportionales Kartogramm der Anteile am globalen Warenhandel",
      overlay,
      ["USA", "DEU", "FRA", "CHN", "JPN", "KOR", "AUS", "RUS"],
    );
  }

  // satellit
  const sites: Array<[number, number, string, "start" | "middle" | "end"]> = [
    [118, 63, "Jakutien: Taiga-Brände\n& Thermokarst", "middle"],
    [111, 31, "Jangtsekiang:\nStausee & Transfer", "end"],
    [146, -18, "Great Barrier Reef:\nBleiche & Sedimente", "end"],
  ];
  const overlay = sites
    .map(([lon, lat, text, anchor]) => {
      const [x, y] = xy(proj, lon, lat);
      const dx = anchor === "end" ? -16 : 0;
      const dy = anchor === "middle" ? -16 : 4;
      return `<circle class="geo-sat-ring" cx="${f1(x)}" cy="${f1(y)}" r="13"/>${dot(x, y, "geo-sat-dot")}${labels(x + dx, y + dy, text, "lbl tiny strong", anchor, 12)}`;
    })
    .join("");
  return renderRegionMap(
    "world",
    "Satelliten-Beobachtungsschwerpunkte in Sibirien, China und Nordostaustralien",
    overlay,
    ["RUS", "CHN", "AUS"],
  );
}

export function worldTradeMap(): string {
  const { proj } = DATA.world;
  const la = xy(proj, -118.2, 34.0);
  const pan = xy(proj, -79.9, 9.0);
  const ny = xy(proj, -74.0, 40.7);
  const rot = xy(proj, 4.5, 51.9);
  const suez = xy(proj, 32.5, 30.0);
  const sgp = xy(proj, 103.8, 1.3);
  const sha = xy(proj, 121.5, 31.2);

  const seaCorridors =
    `<path class="geo-route" d="M${f1(sha[0])} ${f1(sha[1])} Q470 110 ${f1(sgp[0])} ${f1(sgp[1])} Q430 132 ${f1(suez[0])} ${f1(suez[1])} Q345 64 ${f1(rot[0])} ${f1(rot[1])} Q270 54 ${f1(ny[0])} ${f1(ny[1])} Q220 96 ${f1(pan[0])} ${f1(pan[1])} Q142 118 ${f1(la[0])} ${f1(la[1])}"/>` +
    `<path class="geo-route" d="M${f1(sha[0])} ${f1(sha[1])} L640 82 M0 82 L${f1(la[0])} ${f1(la[1])}"/>`;
  const points =
    dot(la[0], la[1], "geo-focus-dot") +
    label(la[0] - 6, la[1] - 8, "Los Angeles", "lbl tiny strong", "end") +
    dot(pan[0], pan[1], "geo-tip-dot") +
    label(pan[0] + 7, pan[1] + 10, "Panamakanal", "lbl tiny strong", "start") +
    dot(rot[0], rot[1], "geo-focus-dot") +
    label(rot[0], rot[1] - 10, "Rotterdam", "lbl tiny strong") +
    dot(suez[0], suez[1], "geo-tip-dot") +
    label(suez[0] + 7, suez[1] + 5, "Suez", "lbl tiny strong", "start") +
    dot(sgp[0], sgp[1], "geo-focus-dot") +
    label(sgp[0] - 6, sgp[1] + 14, "Singapur", "lbl tiny strong", "end") +
    dot(sha[0], sha[1], "geo-focus-dot") +
    label(sha[0] + 7, sha[1] - 4, "Shanghai", "lbl tiny strong", "start");

  return renderRegionMap(
    "world",
    "Globale Seehandelskorridore, Engpässe und Container-Drehkreuze",
    seaCorridors + points,
    ["USA", "DEU", "NLD", "CHN", "SGP", "PAN", "EGY"],
  );
}

export function usaOverviewMap(): string {
  const { proj } = DATA.usa;
  const rockies = [
    xy(proj, -114, 48),
    xy(proj, -110, 44),
    xy(proj, -106, 39),
    xy(proj, -105, 34),
  ];
  const sierra = [xy(proj, -122, 46), xy(proj, -120, 40), xy(proj, -118, 35.5)];
  const appal = [xy(proj, -73, 43.5), xy(proj, -78, 39), xy(proj, -83, 35)];
  const miss = [xy(proj, -93, 45), xy(proj, -90.2, 38.6), xy(proj, -91, 33), xy(proj, -89.2, 29.1)];

  const [dryX, dryY1] = xy(proj, -100, 49);
  const [, dryY2] = xy(proj, -100, 26);
  const [cold1x, cold1y] = xy(proj, -96, 49);
  const [cold2x, cold2y] = xy(proj, -96, 38.5);
  const [warm1x, warm1y] = xy(proj, -92.5, 25);
  const [warm2x, warm2y] = xy(proj, -94, 34.5);
  const sv = xy(proj, -122.0, 37.4);
  const ny = xy(proj, -74.0, 40.7);

  const overlay =
    `<polyline class="geo-ridge" points="${rockies.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<polyline class="geo-ridge" points="${sierra.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<polyline class="geo-ridge" points="${appal.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<polyline class="river" points="${miss.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<line class="geo-obs-line" x1="${f1(dryX)}" y1="${f1(dryY1)}" x2="${f1(dryX)}" y2="${f1(dryY2)}"/>` +
    arrow(cold1x, cold1y, cold2x, cold2y, "geo-cold-arrow") +
    arrow(warm1x, warm1y, warm2x, warm2y, "geo-warm-arrow") +
    label(cold1x + 8, cold1y + 18, "Polare Kaltluft", "lbl tiny strong", "start") +
    label(warm1x + 8, warm1y - 8, "Feuchte Golfluft", "lbl tiny strong", "start") +
    label(xy(proj, -110, 44.5)[0], xy(proj, -110, 44.5)[1], "Rocky\nMountains", "lbl tiny strong", "start") +
    label(xy(proj, -116, 39)[0], xy(proj, -116, 39)[1], "Großes\nBecken", "lbl tiny") +
    label(xy(proj, -100, 31)[0], xy(proj, -100, 31)[1], "100° W\nTrockengrenze", "lbl tiny strong", "end") +
    label(xy(proj, -102, 38.5)[0], xy(proj, -102, 38.5)[1], "Great Plains", "lbl tiny strong") +
    label(xy(proj, -90.5, 36.2)[0], xy(proj, -90.5, 36.2)[1], "Mississippi", "lbl river-label", "end") +
    label(xy(proj, -78, 37)[0], xy(proj, -78, 37)[1], "Appalachen", "lbl tiny strong", "start") +
    dot(sv[0], sv[1], "geo-focus-dot") +
    label(sv[0] + 7, sv[1] + 4, "Silicon Valley", "lbl tiny strong", "start") +
    dot(ny[0], ny[1], "geo-focus-dot") +
    label(ny[0] - 8, ny[1] - 4, "New York", "lbl tiny strong", "end");

  return renderRegionMap(
    "usa",
    "Naturräumliche Gliederung der USA, Gebirge, 100°-W-Trockengrenze und Luftmassen",
    overlay,
    ["USA"],
  );
}

export function russiaOverviewMap(): string {
  const { proj } = DATA.russia;
  const ural = [xy(proj, 60, 68), xy(proj, 59, 60), xy(proj, 58, 52)];
  const agriPts = [xy(proj, 31, 59), xy(proj, 42, 46), xy(proj, 83, 55)];
  const permafrost = [xy(proj, 65, 66), xy(proj, 88, 61), xy(proj, 112, 53), xy(proj, 138, 54)];
  const msk = xy(proj, 37.6, 55.8);
  const wla = xy(proj, 131.9, 43.1);

  const overlay =
    `<polygon class="geo-agri-tri" points="${agriPts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<polyline class="geo-ridge" points="${ural.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<polyline class="geo-obs-line" points="${permafrost.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    label(xy(proj, 59, 62)[0] + 7, xy(proj, 59, 62)[1], "Ural", "lbl tiny strong", "start") +
    label(xy(proj, 74, 65.5)[0], xy(proj, 74, 65.5)[1], "Westsibirisches\nTiefland", "lbl tiny strong") +
    label(xy(proj, 107, 65.5)[0], xy(proj, 107, 65.5)[1], "Mittelsibirien", "lbl tiny strong") +
    label(xy(proj, 114, 50.0)[0], xy(proj, 114, 50.0)[1], "Südgrenze Permafrost", "lbl tiny strong") +
    label(xy(proj, 54, 53.5)[0], xy(proj, 54, 53.5)[1], "Agrardreieck", "lbl tiny strong") +
    dot(msk[0], msk[1], "geo-focus-dot") +
    label(msk[0], msk[1] - 9, "Moskau", "lbl tiny strong") +
    dot(wla[0], wla[1], "geo-focus-dot") +
    label(wla[0] - 8, wla[1] - 7, "Wladiwostok", "lbl tiny strong", "end");

  return renderRegionMap(
    "russia",
    "Russland: Großlandschaften, Agrardreieck und Permafrostgrenze",
    overlay,
    ["RUS"],
  );
}

export function chinaOverviewMap(): string {
  const { proj } = DATA.china;
  const huStart = xy(proj, 127.5, 50.2);
  const huEnd = xy(proj, 98.5, 25.0);
  const jang = [xy(proj, 97, 33), xy(proj, 106, 29.5), xy(proj, 114, 30.5), xy(proj, 121.5, 31.4)];
  const huang = [xy(proj, 101, 35), xy(proj, 108, 40.5), xy(proj, 113, 35), xy(proj, 119, 37.5)];
  const pek = xy(proj, 116.4, 39.9);
  const sha = xy(proj, 121.5, 31.2);
  const szx = xy(proj, 114.1, 22.5);

  const overlay =
    `<polyline class="river" points="${jang.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<polyline class="river" points="${huang.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<line class="geo-obs-line" x1="${f1(huStart[0])}" y1="${f1(huStart[1])}" x2="${f1(huEnd[0])}" y2="${f1(huEnd[1])}"/>` +
    label(xy(proj, 88, 32.5)[0], xy(proj, 88, 32.5)[1], "Hochland\nvon Tibet", "lbl tiny strong") +
    label(xy(proj, 83, 39.5)[0], xy(proj, 83, 39.5)[1], "Taklamakan", "lbl desert-label") +
    label(xy(proj, 99, 43.2)[0], xy(proj, 99, 43.2)[1], "Wüste Gobi", "lbl desert-label") +
    label(xy(proj, 121.5, 46.8)[0], xy(proj, 121.5, 46.8)[1], "Hu-Huanyong-Linie\n(94 % östlich)", "lbl tiny strong", "end") +
    label(xy(proj, 110, 30)[0], xy(proj, 110, 30)[1] + 14, "Jangtsekiang", "lbl river-label") +
    dot(pek[0], pek[1], "geo-focus-dot") +
    label(pek[0] - 8, pek[1] - 6, "Peking", "lbl tiny strong", "end") +
    dot(sha[0], sha[1], "geo-focus-dot") +
    label(sha[0] + 8, sha[1] + 4, "Shanghai", "lbl tiny strong", "start") +
    dot(szx[0], szx[1], "geo-focus-dot") +
    label(szx[0] + 8, szx[1] + 5, "Shenzhen", "lbl tiny strong", "start");

  return renderRegionMap(
    "china",
    "China: Dreistufen-Relief, Flüsse und Hu-Huanyong-Bevölkerungslinie",
    overlay,
    ["CHN"],
  );
}

export function oceaniaOverviewMap(): string {
  const { proj } = DATA.oceania;
  const gbr = [xy(proj, 143.5, -11), xy(proj, 146.5, -16), xy(proj, 150.5, -20.5), xy(proj, 152.2, -23.5)];
  const ring = [xy(proj, 148, -4), xy(proj, 160, -9), xy(proj, 168, -16), xy(proj, 178, -20), xy(proj, 178, -36)];
  const syd = xy(proj, 151.2, -33.9);
  const fji = xy(proj, 178.4, -18.1);
  const nzl = xy(proj, 174.8, -41.0);

  const overlay =
    `<polyline class="geo-reef-arc" points="${gbr.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    `<polyline class="geo-warm-track" points="${ring.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}"/>` +
    label(xy(proj, 133, -24.5)[0], xy(proj, 133, -24.5)[1], "Australien\n(Outback)", "lbl tiny strong") +
    label(xy(proj, 149, -15.5)[0] + 6, xy(proj, 149, -15.5)[1], "Great Barrier Reef", "lbl tiny strong", "start") +
    label(xy(proj, 164, -10.5)[0], xy(proj, 164, -10.5)[1], "Pazifischer Feuerring\n(Tsunamis / Tektonik)", "lbl tiny strong") +
    dot(syd[0], syd[1], "geo-focus-dot") +
    label(syd[0] + 7, syd[1] + 4, "Sydney", "lbl tiny strong", "start") +
    dot(fji[0], fji[1], "geo-tip-dot") +
    label(fji[0] + 6, fji[1] + 10, "Fidschi", "lbl tiny strong", "start") +
    dot(nzl[0], nzl[1], "geo-focus-dot") +
    label(nzl[0] - 8, nzl[1] + 5, "Neuseeland", "lbl tiny strong", "end");

  return renderRegionMap(
    "oceania",
    "Australien und Ozeanien: Great Barrier Reef, Outback, Feuerring und Inselstaaten",
    overlay,
    ["AUS", "NZL", "FJI", "PNG", "SLB", "VUT"],
  );
}
