/**
 * Map figures drawn from src/data/maps.json (Natural Earth, public domain).
 * Everything is local: no tile server, no external request.
 */
import data from "../data/maps.json";
import { arrow, dot, f1, label, labels, marker, panel, part, svg } from "./draw";

interface Projection {
  lonMin: number;
  latMax: number;
  k: number;
  c: number;
  width: number;
  height: number;
}
interface Shape {
  id: string;
  d: string;
}
interface MapData {
  proj: Projection;
  layers: Record<string, Shape[]>;
}
export const MAPS = data as unknown as Record<
  "world" | "europe" | "germany" | "bavaria",
  MapData
>;

export function at(map: MapData, lon: number, lat: number): [number, number] {
  const p = map.proj;
  return [(lon - p.lonMin) * p.k * p.c, (p.latMax - lat) * p.k];
}

const paths = (shapes: Shape[] | undefined, cls: (s: Shape) => string) =>
  (shapes ?? []).map((s) => `<path class="${cls(s)}" d="${s.d}"/>`).join("");

const sea = (m: MapData, h = m.proj.height) =>
  `<rect class="sea" width="${m.proj.width}" height="${h}"/>`;

const rivers = (m: MapData) => paths(m.layers.rivers, () => "river");
const lakes = (m: MapData) => paths(m.layers.lakes, () => "lake");

const EU_CORE = new Set(["DEU", "FRA", "ITA", "BEL", "NLD", "LUX"]);
const EU_WEST = new Set(["DNK", "IRL", "GRC", "ESP", "PRT", "AUT", "SWE", "FIN"]);
const EU_EAST = new Set([
  "POL",
  "CZE",
  "SVK",
  "HUN",
  "SVN",
  "EST",
  "LVA",
  "LTU",
  "MLT",
  "CYP",
  "ROU",
  "BGR",
  "HRV",
]);

export const KLIMA_MARKERS: Array<[number, number, number]> = [
  [-40, 72, 1],
  [172, -10, 2],
  [12, 15, 3],
  [90, 22, 4],
  // 5 & 6 sit inside the zoomed Europe/Bavaria Pacific inset
];

export const GEDENKSTAETTEN_MARKERS: Array<[number, number, number]> = [
  [11.43, 48.26, 1], // Dachau
  [12.35, 49.73, 2], // Flossenbürg
];

export function euEntwicklungKarte(): string {
  const m = MAPS.europe;
  const h = m.proj.height + 68;
  const countryClass = (id: string) => {
    if (EU_CORE.has(id)) return "land eu-core";
    if (EU_WEST.has(id)) return "land eu-west";
    if (EU_EAST.has(id)) return "land eu-east";
    if (id === "GBR") return "land eu-brexit";
    return "land neighbour";
  };
  const land = paths(m.layers.countries, (s) => countryClass(s.id));
  const cities: Array<[number, number, string, "start" | "middle" | "end", number, number]> = [
    [4.35, 50.85, "Brüssel", "end", -8, -6],
    [7.75, 48.58, "Straßburg", "start", 7, 13],
    [13.4, 52.52, "Berlin", "start", 7, -5],
    [2.35, 48.85, "Paris", "end", -7, 13],
    [12.49, 41.9, "Rom", "start", 7, 4],
    [21.01, 52.23, "Warschau", "start", 7, 4],
  ];
  const cityMarks = cities
    .map(([lon, lat, name, anchor, dx, dy]) => {
      const [x, y] = at(m, lon, lat);
      return `${dot(x, y)}${label(x + dx, y + dy, name, "lbl tiny", anchor)}`;
    })
    .join("");
  const ly = m.proj.height + 8;
  const legend = `
    <rect x="0" y="${m.proj.height}" width="${m.proj.width}" height="68" fill="var(--f-panel)"/>
    <line x1="0" y1="${m.proj.height}" x2="${m.proj.width}" y2="${m.proj.height}" stroke="var(--line)"/>
    ${part(
      "eu-1951",
      "Gründerstaaten 1951/1957 (EGKS & EWG)",
      "Belgien, die Bundesrepublik Deutschland, Frankreich, Italien, Luxemburg und die Niederlande gründeten 1951 die Montanunion (EGKS) und 1957 die EWG zur Friedenssicherung.",
      `<rect class="box-blue" x="14" y="${ly}" width="164" height="52" rx="8"/><rect class="eu-core" x="24" y="${ly + 12}" width="14" height="14" rx="3"/>${labels(46, ly + 22, "Gründerstaaten (6)\n1951/1957", "lbl tiny", "start", 14)}`,
    )}
    ${part(
      "eu-west",
      "Erweiterungen 1973–1995 (West, Süd, Nord)",
      "1973 traten Irland, Dänemark und das Vereinigte Königreich bei. Es folgten Griechenland (1981), Spanien und Portugal (1986) sowie Österreich, Schweden und Finnland (1995). Bernstein markiert das Vereinigte Königreich wegen seines späteren Austritts.",
      `<rect class="box-blue" x="190" y="${ly}" width="168" height="52" rx="8"/><rect class="eu-west" x="200" y="${ly + 12}" width="14" height="14" rx="3"/>${labels(222, ly + 22, "West / Süd / Nord\n1973–1995", "lbl tiny", "start", 14)}`,
    )}
    ${part(
      "eu-east",
      "Beitritte von 2004 bis 2013",
      "Grün markiert die Beitritte dieser Jahre. 2004 kamen zehn Länder hinzu, darunter Polen, Malta und Zypern. Rumänien und Bulgarien folgten 2007, Kroatien 2013.",
      `<rect class="box-green" x="370" y="${ly}" width="166" height="52" rx="8"/><rect class="eu-east" x="380" y="${ly + 12}" width="14" height="14" rx="3"/>${labels(402, ly + 22, "Beitritte\n2004 / 2007 / 2013", "lbl tiny", "start", 14)}`,
    )}
    ${part(
      "eu-brexit",
      "Vereinigtes Königreich: Beitritt 1973, Brexit 2020",
      "Das Vereinigte Königreich trat 1973 bei und verließ als bislang einziges Mitgliedsland nach einem Referendum zum Jahr 2020 die EU.",
      `<rect class="box-amber" x="548" y="${ly}" width="158" height="52" rx="8"/><rect class="eu-brexit" x="558" y="${ly + 12}" width="14" height="14" rx="3"/>${labels(580, ly + 22, "Vereinigtes Königreich\nBrexit 2020", "lbl tiny", "start", 14)}`,
    )}
  `;
  const body = `${sea(m)}<g class="eu-countries">${land}</g>${cityMarks}${legend}`;
  return svg(
    m.proj.width,
    h,
    "Europakarte zur Entwicklung der Europäischen Union mit den sechs Gründerstaaten 1951/1957, den Erweiterungen bis 1995, den Beitritten 2004–2013 und dem Vereinigten Königreich nach dem Brexit 2020",
    body,
  );
}

export function globalisierungWeltkarte(): string {
  const m = MAPS.world;
  const h = m.proj.height + 64;
  const land = paths(m.layers.continents, (s) =>
    s.id === "Europe" ? "land ct-europe" : "land",
  );
  const [hx, hy] = at(m, 10, 52); // Hamburg / Mitteleuropa
  const [nyx, nyy] = at(m, -74, 41); // New York
  const [shx, shy] = at(m, 121, 31); // Shanghai
  const [spx, spy] = at(m, -47, -23); // Südamerika
  const routes = `
    <path class="trade-route" d="M${f1(hx)} ${f1(hy)} Q${f1((hx + nyx) / 2)} ${f1(hy - 22)} ${f1(nyx)} ${f1(nyy)}"/>
    <path class="trade-route" d="M${f1(hx)} ${f1(hy)} Q${f1((hx + shx) / 2)} ${f1(hy + 22)} ${f1(shx)} ${f1(shy)}"/>
    <path class="trade-route" d="M${f1(hx)} ${f1(hy)} Q${f1((hx + spx) / 2 + 12)} ${f1((hy + spy) / 2)} ${f1(spx)} ${f1(spy)}"/>
    <path class="trade-route" d="M${f1(shx)} ${f1(shy)} Q${f1(shx + 55)} ${f1(shy + 10)} 798 ${f1(shy + 6)}"/>
    <path class="trade-route" d="M2 ${f1(nyy + 20)} Q${f1(nyx - 45)} ${f1(nyy + 8)} ${f1(nyx)} ${f1(nyy)}"/>
  `;
  const hubs = `
    ${dot(hx, hy, "city")}${label(hx + 8, hy - 8, "Europa (DE)", "lbl tiny strong", "start")}
    ${dot(nyx, nyy, "city")}${label(nyx - 8, nyy - 8, "Nordamerika", "lbl tiny strong", "end")}
    ${dot(shx, shy, "city")}${label(shx + 8, shy - 6, "Ostasien", "lbl tiny strong", "start")}
    ${dot(spx, spy, "city")}${label(spx + 8, spy + 12, "Südamerika", "lbl tiny strong", "start")}
  `;
  const ly = m.proj.height + 6;
  const bar = `
    <rect x="0" y="${m.proj.height}" width="${m.proj.width}" height="64" fill="var(--f-panel)"/>
    <line x1="0" y1="${m.proj.height}" x2="${m.proj.width}" y2="${m.proj.height}" stroke="var(--line)"/>
    ${part(
      "glob-handel",
      "Wirtschaft & Containerhandel",
      "Standardisierte Container, Häfen und sinkende Transportkosten ermöglichen globale Arbeitsteilung von der Entwicklung bis zur Montage.",
      `<rect class="box-blue" x="14" y="${ly}" width="184" height="50" rx="8"/>${labels(106, ly + 22, "Waren & Container\nGlobale Arbeitsteilung", "lbl tiny", "middle", 15)}`,
    )}
    ${part(
      "glob-daten",
      "Kommunikation & Daten",
      "Seekabel und digitale Netze verbinden Forschung, Dienstleistungen und soziale Netzwerke weltweit in Sekundenbruchteilen.",
      `<rect class="box-purple" x="210" y="${ly}" width="184" height="50" rx="8"/>${labels(302, ly + 22, "Daten & Kultur\nAustausch in Echtzeit", "lbl tiny", "middle", 15)}`,
    )}
    ${part(
      "glob-chance",
      "Chancen der Vernetzung",
      "Breites Warenangebot, Wissens- und Medizinaustausch sowie Exportarbeitsplätze schaffen neue wirtschaftliche Möglichkeiten.",
      `<rect class="box-green" x="406" y="${ly}" width="184" height="50" rx="8"/>${labels(498, ly + 22, "Chancen\nWohlstand & Austausch", "lbl tiny", "middle", 15)}`,
    )}
    ${part(
      "glob-risiko",
      "Risiken & Abhängigkeiten",
      "Störungen auf Seewegen, Lohndruck in Niedriglohnländern und steigender CO₂-Ausstoß durch weite Transporte zeigen Kehrseiten.",
      `<rect class="box-red" x="602" y="${ly}" width="184" height="50" rx="8"/>${labels(694, ly + 22, "Risiken\nAbhängigkeit & Umwelt", "lbl tiny", "middle", 15)}`,
    )}
  `;
  const body = `${sea(m)}${land}${routes}${hubs}${bar}`;
  return svg(
    m.proj.width,
    h,
    "Weltkarte mit vereinfachten Handels- und Datenrouten zwischen Europa, Nordamerika, Ostasien und Südamerika sowie vier wählbaren Themenfeldern der Globalisierung",
    body,
  );
}

export function bayernGlobalKette(): string {
  const m = MAPS.bavaria;
  const h = m.proj.height + 80;
  const countries = paths(m.layers.countries, () => "land neighbour");
  const states = paths(m.layers.states, (s) =>
    s.id === "Bayern" ? "land home" : "land state",
  );
  const cities: Array<[number, number, string, "start" | "end", number, number]> = [
    [11.58, 48.14, "München", "start", 7, 4],
    [11.08, 49.45, "Nürnberg", "start", 7, 4],
    [10.9, 48.37, "Augsburg", "end", -7, 4],
    [12.1, 49.02, "Regensburg", "start", 7, 4],
    [9.95, 49.79, "Würzburg", "end", -7, 4],
  ];
  const cityMarks = cities
    .map(([lon, lat, name, anchor, dx, dy]) => {
      const [x, y] = at(m, lon, lat);
      return `${dot(x, y)}${label(x + dx, y + dy, name, "lbl tiny", anchor)}`;
    })
    .join("");
  const ly = m.proj.height + 8;
  const chain = `
    <rect x="0" y="${m.proj.height}" width="${m.proj.width}" height="80" fill="var(--f-panel)"/>
    <line x1="0" y1="${m.proj.height}" x2="${m.proj.width}" y2="${m.proj.height}" stroke="var(--line)"/>
    ${part(
      "kette-vorprodukt",
      "1. Weltweite Vorprodukte (Import)",
      "Halbleiter aus Asien, Spezialmetalle und Zulieferteile aus der EU werden per Schiff, Bahn oder Lkw nach Bayern geliefert.",
      `<rect class="box-amber" x="10" y="${ly}" width="132" height="62" rx="8"/>${labels(76, ly + 22, "Vorprodukte\nAsien & EU", "lbl tiny strong", "middle", 16)}`,
    )}
    ${arrow(144, ly + 31, 162, ly + 31, "arrow")}
    ${part(
      "kette-bayern",
      "2. Entwicklung & Montage in Bayern",
      "Fachkräfte aus dualer Ausbildung und Forschung entwickeln und montieren Maschinen, Antriebe und Medizintechnik im Betrieb vor Ort.",
      `<rect class="box-blue" x="164" y="${ly}" width="132" height="62" rx="8"/>${labels(230, ly + 22, "Bayern\nFachkräfte & Bau", "lbl tiny strong", "middle", 16)}`,
    )}
    ${arrow(298, ly + 31, 316, ly + 31, "arrow")}
    ${part(
      "kette-export",
      "3. Weltweiter Export (Absatz)",
      "Fertige Anlagen gehen in den EU-Binnenmarkt, die USA und nach Asien – das sichert regionale Arbeitsplätze, macht aber anfällig für Zölle.",
      `<rect class="box-green" x="318" y="${ly}" width="132" height="62" rx="8"/>${labels(384, ly + 22, "Export weltweit\nEU · USA · Asien", "lbl tiny strong", "middle", 16)}`,
    )}
  `;
  const body = `${sea(m)}${countries}${states}${lakes(m)}${rivers(m)}${cityMarks}${chain}`;
  return svg(
    m.proj.width,
    h,
    "Karte von Bayern mit Flüssen, Städten und interaktiver dreiteiliger Wertschöpfungskette von weltweiten Vorprodukten über bayerische Betriebe bis zum Export",
    body,
  );
}

export function klimafolgenWeltkarte(): string {
  const m = MAPS.world;
  const land = paths(m.layers.continents, (s) =>
    s.id === "Europe" ? "land ct-europe" : "land",
  );
  const globalPoints: Array<[number, number, number, string, string]> = [
    [-40, 72, 1, "Arktis & Eisschilde", "Schmelzwasser vom grönländischen Eisschild gelangt ins Meer und hebt den Meeresspiegel. Schmelzendes schwimmendes Meereis trägt dazu kaum bei."],
    [172, -10, 2, "Pazifik-Inselstaaten", "Steigende Ozeane und Sturmfluten bedrohen flache Atolle und Trinkwasserbrunnen."],
    [12, 15, 3, "Sahel & Trockenräume", "Längere Dürrephasen lassen Ernten ausfallen und verschärfen Wassermangel."],
    [90, 22, 4, "Küsten Südasiens", "Höhere Meeresspiegel und stärkere Regenfälle bei Wirbelstürmen vergrößern die Überflutungsgefahr in Flussdeltas."],
  ];
  const worldMarkers = globalPoints
    .map(([lon, lat, n, title, info]) => {
      const [x, y] = at(m, lon, lat);
      return part(`klima-${n}`, `Nummer ${n}: ${title}`, info, marker(x, y, n));
    })
    .join("");
  // Bavaria inset in empty South Pacific (x: 16..206, y: 205..336)
  const b = MAPS.bavaria;
  const bStates = paths(b.layers.states, (s) =>
    s.id === "Bayern" ? "land home" : "land state",
  );
  const [alpenX, alpenY] = at(b, 11.0, 47.42);
  const [frankenX, frankenY] = at(b, 11.2, 49.75);
  const scale = 0.22;
  const tx = 58;
  const ty = 228;
  const inset = `
    <rect x="14" y="200" width="194" height="140" rx="10" fill="var(--f-panel)" stroke="var(--accent)" stroke-width="1.8"/>
    ${label(111, 217, "Ausschnitt Bayern · klicke 1–6", "lbl tiny strong")}
    <g transform="translate(${tx}, ${ty}) scale(${scale})">
      ${bStates}
    </g>
    ${part(
      "klima-5",
      "Nummer 5: Bayerische Alpen & Zugspitze",
      "Alpengletscher schwinden rasch, Schneesicherheit sinkt, und im Gebirge drohen mehr Felsstürze durch auftauenden Permafrost.",
      marker(tx + alpenX * scale, ty + alpenY * scale, 5),
    )}
    ${part(
      "klima-6",
      "Nummer 6: Wälder & Flüsse in Bayern",
      "Trockenstress begünstigt Borkenkäfer in Fichtenwäldern; Starkregen lässt Flüsse und Bäche schneller über die Ufer treten.",
      marker(tx + frankenX * scale, ty + frankenY * scale, 6),
    )}
  `;
  const body = `${sea(m)}${land}${worldMarkers}${inset}`;
  return svg(
    m.proj.width,
    m.proj.height,
    "Weltkarte der Klimawandelfolgen mit einem Ausschnitt für Bayern: 1 Arktis, 2 Pazifik-Inseln, 3 Sahel, 4 Südasien, 5 Bayerische Alpen, 6 Wälder und Flüsse in Bayern",
    body,
  );
}

export function gedenkstaettenBayernKarte(): string {
  const m = MAPS.bavaria;
  const h = m.proj.height + 56;
  const countries = paths(m.layers.countries, () => "land neighbour");
  const states = paths(m.layers.states, (s) =>
    s.id === "Bayern" ? "land home" : "land state",
  );
  const refCities: Array<[number, number, string, "start" | "end", number, number]> = [
    [11.58, 48.14, "München", "start", 7, 13],
    [11.08, 49.45, "Nürnberg", "end", -8, 4],
    [12.1, 49.02, "Regensburg", "start", 8, 5],
    [10.9, 48.37, "Augsburg", "end", -8, 4],
  ];
  const cityMarks = refCities
    .map(([lon, lat, name, anchor, dx, dy]) => {
      const [x, y] = at(m, lon, lat);
      return `${dot(x, y)}${label(x + dx, y + dy, name, "lbl tiny", anchor)}`;
    })
    .join("");
  const [dx, dy] = at(m, 11.43, 48.26);
  const [fx, fy] = at(m, 12.35, 49.73);
  const memorials = `
    ${part(
      "kz-dachau",
      "Nummer 1: KZ-Gedenkstätte Dachau",
      "Im März 1933 als erstes dauerhaftes Konzentrationslager errichtet. Heute Ort des Gedenkens, der Dokumentation und historisch-politischen Bildung.",
      `${marker(dx - 3, dy - 3, 1)}${label(dx + 14, dy - 8, "Dachau", "lbl small strong", "start")}`,
    )}
    ${part(
      "kz-flossenbuerg",
      "Nummer 2: KZ-Gedenkstätte Flossenbürg",
      "1938 in der Oberpfalz errichtet (Granitsteinbruch, rund 100 000 Häftlinge aus über 40 Nationen, über 80 Außenlager). Bewahrt Erinnerungen und erforscht Schicksale.",
      `${marker(fx, fy, 2)}${label(fx + 15, fy + 4, "Flossenbürg", "lbl small strong", "start")}`,
    )}
  `;
  const ly = m.proj.height + 6;
  const bar = `
    <rect x="0" y="${m.proj.height}" width="${m.proj.width}" height="56" fill="var(--f-panel)"/>
    <line x1="0" y1="${m.proj.height}" x2="${m.proj.width}" y2="${m.proj.height}" stroke="var(--line)"/>
    ${part(
      "funktion-gedenken",
      "Aufgaben: Gedenken & Dokumentation",
      "Gedenkstätten bewahren Namen, Akten und Überreste der Opfer und bieten einen würdigen Raum der Trauer.",
      `<rect class="box-amber" x="10" y="${ly}" width="214" height="44" rx="8"/>${labels(117, ly + 19, "Gedenken & Dokumentieren\nOpfer bewahren", "lbl tiny", "middle", 14)}`,
    )}
    ${part(
      "funktion-bildung",
      "Aufgaben: Bildung & Mahnung",
      "Außerschulische Lernorte zeigen Jugendlichen, wie Demokratie zerbrach und warum Menschenrechte heute Schutz brauchen.",
      `<rect class="box-blue" x="236" y="${ly}" width="214" height="44" rx="8"/>${labels(343, ly + 19, "Bildung & Mahnung\nExkursionen vorbereiten", "lbl tiny", "middle", 14)}`,
    )}
  `;
  const body = `${sea(m)}${countries}${states}${lakes(m)}${rivers(m)}${cityMarks}${memorials}${bar}`;
  return svg(
    m.proj.width,
    h,
    "Karte von Bayern mit der Lage der KZ-Gedenkstätten Dachau (1) und Flossenbürg (2) sowie Orientierungsstädten",
    body,
  );
}

const DDR_STATES = new Set([
  "Brandenburg",
  "Mecklenburg-Vorpommern",
  "Sachsen",
  "Sachsen-Anhalt",
  "Thüringen",
  "Berlin",
]);

export function ddrDeutschlandKarte(): string {
  const m = MAPS.germany;
  const h = m.proj.height + 64;
  const countries = paths(m.layers.countries, () => "land neighbour");
  const states = paths(m.layers.states, (s) =>
    DDR_STATES.has(s.id) ? "land ddr-land" : "land brd-land",
  );
  const cities: Array<[number, number, string, "start" | "end", number, number]> = [
    [13.4, 52.52, "Berlin (geteilt bis 1989)", "end", -8, -6],
    [12.37, 51.34, "Leipzig", "end", -8, 4],
    [13.74, 51.05, "Dresden", "start", 7, 13],
    [7.1, 50.74, "Bonn (Regierungssitz BRD)", "start", 8, -4],
    [11.58, 48.14, "München", "start", 7, 4],
  ];
  const cityMarks = cities
    .map(([lon, lat, name, anchor, dx, dy]) => {
      const [x, y] = at(m, lon, lat);
      return `${dot(x, y)}${label(x + dx, y + dy, name, "lbl tiny", anchor)}`;
    })
    .join("");
  // Simplified sketch of the 1949–1990 inner-German border along Mecklenburg/Elbe/Harz/Thüringen/Franken
  const borderPts: Array<[number, number]> = [
    [10.8, 53.95],
    [10.72, 53.45],
    [11.0, 53.18],
    [10.95, 52.5],
    [10.62, 51.78],
    [9.9, 51.35],
    [10.0, 50.55],
    [11.3, 50.32],
    [12.1, 50.3],
  ];
  const borderPath =
    "M" +
    borderPts
      .map(([lon, lat]) => {
        const [x, y] = at(m, lon, lat);
        return `${f1(x)} ${f1(y)}`;
      })
      .join("L");
  const ly = m.proj.height + 6;
  const bar = `
    <rect x="0" y="${m.proj.height}" width="${m.proj.width}" height="64" fill="var(--f-panel)"/>
    <line x1="0" y1="${m.proj.height}" x2="${m.proj.width}" y2="${m.proj.height}" stroke="var(--line)"/>
    ${part(
      "brd-bereich",
      "Bundesrepublik Deutschland (West, 1949–1990)",
      "Demokratischer Bundesstaat mit Sozialer Marktwirtschaft und Regierungssitz Bonn; West-Berlin war politisch eng angebunden.",
      `<rect class="box-blue" x="10" y="${ly}" width="194" height="50" rx="8"/><rect class="brd-land" x="18" y="${ly + 12}" width="12" height="12" rx="2"/>${labels(38, ly + 21, "BRD (bis 1990)\nDemokratie & Marktwirtschaft", "lbl tiny", "start", 14)}`,
    )}
    ${part(
      "ddr-bereich",
      "Deutsche Demokratische Republik (Ost, 1949–1990)",
      "Gebiet der späteren fünf östlichen Bundesländer plus Ost-Berlin; geprägt von Planwirtschaft, SED-Diktatur und Grenzsicherung ab 1961.",
      `<rect class="box-amber" x="216" y="${ly}" width="194" height="50" rx="8"/><rect class="ddr-land" x="224" y="${ly + 12}" width="12" height="12" rx="2"/>${labels(244, ly + 21, "DDR (1949–1990)\nPlanwirtschaft & SED", "lbl tiny", "start", 14)}`,
    )}
  `;
  const body = `${sea(m)}${countries}${states}${lakes(m)}${rivers(m)}<path class="inner-border" d="${borderPath}"/>${cityMarks}${panel(10, 10, 200, 34, "panel-bg")}${label(110, 31, "Vereinfachte Grenze 1949–1990", "lbl tiny")}${bar}`;
  return svg(
    m.proj.width,
    h,
    "Deutschlandkarte zur Teilung 1949–1990 mit Bundesrepublik (West), DDR (Ost, heutige fünf östliche Länder) und vereinfachter innerdeutscher Grenzlinie sowie Berlin, Leipzig, Dresden und Bonn",
    body,
  );
}
