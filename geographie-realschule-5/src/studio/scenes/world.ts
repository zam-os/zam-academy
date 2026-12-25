// Lernbereich 3: the earth on flat maps, the grid, scale, height and
// direction, voyages of exploration, and life in the cold and the dry.
import { figure } from "../people";
import { earth, lineOn, meridian, parallel } from "./globe";
import { BLUE, BROWN, GREEN, INK, label, RED, speech } from "./ink";
import { land, MAPS, placed, shapes, spotOn } from "./maps";
import { at, type Picture, when } from "./picture";
import { arrow, night, sun, text, thermometer } from "./props";

const K = MAPS.world.proj.k;
const world = placed("world", 0, 11, 1);
export const onWorld = (lon: number, lat: number): [number, number] => world.on(lon, lat);
const everyLand = shapes("world", "continents");

/* ---------- 1 the world, turned round ---------- */
export const CONTINENTS: [id: string, name: string, layer: string, colour: string, lon: number, lat: number][] = [
	["nord", "Nordamerika", "North America", "#5fa85c", -102, 47],
	["sued", "Südamerika", "South America", "#e58f4a", -60, -12],
	["europa", "Europa", "Europe", "#5b8fd6", 22, 53],
	["afrika", "Afrika", "Africa", "#e6b93e", 20, 6],
	["asien", "Asien", "Asia", "#d9647a", 92, 50],
	["austral", "Australien", "Oceania", "#9a72c9", 134, -25],
	["antarktis", "Antarktika", "Antarctica", "#f4f8fb", 40, -79],
];
/** All continents once; every view shows them again from another middle. */
const colours = `<g id="world-all">${CONTINENTS.map(([, , layer, colour]) => land(shapes("world", "continents", (l) => l === layer), colour, "#4a4438", 0.9)).join("")}</g>`;
/** Longitude in the middle of the map for each stop. */
export const MIDDLES = [10, 180, -90];
/** Where a place stands in the view with this middle, north or south up. */
export const viewAt = (middle: number, south: boolean, lon: number, lat: number): [number, number] => {
	const x = ((((lon - MIDDLES[middle] + 540) % 360) + 360) % 360) * K;
	const [, y] = world.on(0, lat);
	return south ? [Math.round(800 - x), 400 - y] : [Math.round(x), y];
};
const views = MIDDLES.map((middle, i) => {
	const shift = Math.round(400 - (middle + 180) * K);
	const copies = [shift - 800, shift, shift + 800]
		.filter((x) => x < 800 && x > -800)
		.map((x) => `<use href="#world-all" x="${x}" y="11"/>`)
		.join("");
	return [0, 1]
		.map((south) => {
			const [x, y] = viewAt(i, south === 1, 11, 49);
			return when(
				`c${i}+o${south}`,
				`<g ${south ? 'transform="rotate(180 400 200)"' : ""}>${copies}</g><circle cx="${x}" cy="${y}" r="11" fill="${RED}" stroke="#fff" stroke-width="4"/>`,
			);
		})
		.join("");
}).join("");
export const worldViews: Picture = {
	label: "Weltkarte mit sieben farbigen Kontinenten; ein roter Punkt zeigt Bayern, die Mitte und der obere Rand lassen sich wechseln",
	art: `<rect width="800" height="400" fill="#bfe0f0"/><defs>${colours}</defs>${views}<path d="M0 198H800" stroke="${RED}" stroke-width="3" stroke-dasharray="12 8" opacity=".7"/>
	${when("o0", `${arrow(300, 74, 300, 12, INK, 8)}${label(410, 40, "Norden", "#fffdf6", INK, 36)}`)}${when("o1", `${arrow(300, 74, 300, 12, INK, 8)}${label(406, 40, "Süden", "#fffdf6", INK, 36)}`)}
	${when("kugel", `<rect width="800" height="400" fill="#e6eef6"/>${at(180, 200, earth(150, 20, 10))}${at(180, 200, `<path d="${[-60, -30, 0, 30, 60].map((lat) => lineOn(parallel(lat), 150, 20, 10)).join("")}${[-60, -30, 0, 30, 60, 90].map((lon) => lineOn(meridian(lon), 150, 20, 10)).join("")}" fill="none" stroke="#fff" stroke-width="2.500" opacity=".7"/>`)}${arrow(346, 200, 404, 200, INK, 9)}<g transform="translate(420 112) scale(.46)"><rect y="0" width="800" height="378" fill="#4f9fd0"/><path d="${everyLand}" fill="#79b765"/><path d="${shapes("world", "continents", (l) => l === "Antarctica")}" fill="#e5763a"/><path d="M0 187H800M0 120H800M0 253H800M0 53H800M0 320H800M133 0V378M267 0V378M400 0V378M533 0V378M667 0V378" stroke="#fff" stroke-width="5" opacity=".7"/></g>${label(180, 34, "Kugel", "#fffdf6", BLUE, 38)}${label(604, 68, "flache Karte", "#fffdf6", BROWN, 38)}${label(604, 344, "Antarktika: viel zu breit", "#fffdf6", "#a8420f", 35)}`)}`,
};
/** Continents and names of the oceans, for tapping. */
export const oceans: Picture = {
	label: "Weltkarte mit sieben verschiedenfarbigen Kontinenten und blauen Meeren dazwischen, noch ohne Namen",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${world.put(CONTINENTS.map(([, , layer, colour]) => land(shapes("world", "continents", (l) => l === layer), colour, "#4a4438", 0.9)).join(""))}`,
};
/** Greenland keeps its true size while it moves to the equator. */
const GREEN_LAT = [72, 55, 36, 18, 2];
const GREEN_LON = [-40, -36, -24, -4, 22];
const ringOf = (d: string): [number, number][][] =>
	d.split("M").filter(Boolean).map((ring) =>
		[...ring.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]): [number, number] => [Number(x) / K - 180, 84 - Number(y) / K]),
	);
const greenAt = (step: number): string => {
	const rad = Math.PI / 180;
	return ringOf(shapes("world", "greenland"))
		.map((ring) => {
			const points = ring.map(([lon, lat]) => {
				const to = lat - 72 + GREEN_LAT[step];
				// The same width in kilometres takes fewer degrees near the equator.
				const wide = ((lon + 40) * Math.cos(Math.min(lat, 83) * rad)) / Math.cos(Math.min(Math.abs(to), 83) * rad);
				const [x, y] = spotOn("world", GREEN_LON[step] + wide, to);
				return `${x.toFixed(1)} ${(y + 11).toFixed(1)}`;
			});
			return `M${points.join("L")}Z`;
		})
		.join("");
};
export const greenland: Picture = {
	label: "Flache Weltkarte, auf der sich das orange Grönland von oben nach Afrika schieben lässt und dabei schrumpft",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${world.put(`${land(everyLand, "#e4dcc4", "#a89c80", 0.8)}${land(shapes("world", "continents", (l) => l === "Africa"), "#e6b93e", "#7d5a14", 1.2)}`)}<path d="M0 198H800" stroke="${RED}" stroke-width="3" stroke-dasharray="12 8"/>${GREEN_LAT.map((_, i) => when(`g${i}`, `<path d="${greenAt(i)}" fill="#e5763a" stroke="#8f3f14" stroke-width="3" stroke-linejoin="round"/>`)).join("")}${when("g0 g1 g2 g3", `${label(430, 336, "Afrika", "#fffdf6", BROWN, 38)}${label(120, 150, "Grönland", "#fffdf6", "#a8420f", 38)}`)}${when("g4", label(400, 336, "Afrika ist 14-mal so groß!", "#fffdf6", "#a8420f", 38))}`,
};

/* ---------- 2 the grid ---------- */
export const LATS = [-34, 0, 30, 48];
export const LONS = [-78.5, 0, 11.5, 31, 151];
export const CITIES: [name: string, lat: number, lon: number][] = [
	["Sydney", 0, 4],
	["Quito", 1, 0],
	["Kairo", 2, 3],
	["München", 3, 2],
];
export const degrees = (value: number, plus: string, minus: string): string =>
	`${String(Math.abs(value)).replace(".", ",")}°${value > 0 ? ` ${plus}` : value < 0 ? ` ${minus}` : ""}`;
const lines = Array.from({ length: 11 }, (_, i) => `M${world.on(-150 + i * 30, 0)[0]} 11V389`).join("") + [-60, -30, 30, 60].map((lat) => `M0 ${world.on(0, lat)[1]}H800`).join("");
export const grid: Picture = {
	label: "Weltkarte mit Gradnetz; eine blaue waagerechte Linie zeigt die Breite, eine violette senkrechte die Länge",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${world.put(land(everyLand, "#cfe0ac", "#8a9a68", 0.9))}<path d="${lines}" stroke="#5f7f98" stroke-width="1.500" opacity=".6"/><path d="M0 198H800" stroke="${RED}" stroke-width="3" stroke-dasharray="12 8"/><path d="M400 11V389" stroke="#7446a8" stroke-width="3" stroke-dasharray="12 8"/>
	${LATS.map((lat, i) => when(`b${i}`, `<path d="M0 ${world.on(0, lat)[1]}H800" stroke="${BLUE}" stroke-width="9"/>${label(80, world.on(0, lat)[1], degrees(lat, "N", "S"), "#fffdf6", BLUE, 38)}`)).join("")}
	${LONS.map((lon, i) => when(`l${i}`, `<path d="M${world.on(lon, 0)[0]} 11V389" stroke="#7446a8" stroke-width="9"/>${label(world.on(lon, 0)[0], 364, degrees(lon, "O", "W"), "#fffdf6", "#7446a8", 38)}`)).join("")}
	${LATS.flatMap((lat, b) => LONS.map((lon, l) => {
		const [x, y] = world.on(lon, lat);
		const city = CITIES.find(([, cb, cl]) => cb === b && cl === l);
		return when(`b${b}+l${l}`, `<circle cx="${x}" cy="${y}" r="17" fill="${city ? RED : "#fffdf6"}" stroke="${city ? "#fff" : INK}" stroke-width="5"/>${city ? label(x + (x > 500 ? -130 : 140), y - 48, city[0], "#ffe08a", INK, 40) : ""}`);
	})).join("")}`,
};
const G = 158;
export const gridGlobe: Picture = {
	label: "Eine Erdkugel mit Gradnetz: Breitenkreise laufen waagerecht, Meridiane von Pol zu Pol",
	art: `${night("#101a3f", "#2b3a78")}<g transform="translate(330 204)">${earth(G, 20, 24)}<g fill="none" stroke="#fff" stroke-width="2.500" opacity=".75"><path d="${[-60, -30, 30, 60].map((lat) => lineOn(parallel(lat), G, 20, 24)).join("")}"/><path d="${[-60, -30, 30, 60, 90].map((lon) => lineOn(meridian(lon), G, 20, 24)).join("")}"/></g><path d="${lineOn(parallel(0), G, 20, 24)}" fill="none" stroke="#ff6a5a" stroke-width="9"/><path d="${lineOn(meridian(0), G, 20, 24)}" fill="none" stroke="#c39af0" stroke-width="9"/><circle cx="0" cy="${Math.round(-G * Math.cos((24 * Math.PI) / 180))}" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/></g>
	${when("breite", `${label(646, 262, "Äquator 0°", "#fffdf6", RED, 38)}<path d="M536 262L478 236" stroke="#ff6a5a" stroke-width="5"/>${label(140, 40, "Nordpol 90°", "#fffdf6", INK, 38)}<path d="M268 48L318 58" stroke="#fff" stroke-width="5"/>`)}
	${when("laenge", `${label(120, 330, "Nullmeridian", "#fffdf6", "#7446a8", 38)}<path d="M214 312L278 250" stroke="#c39af0" stroke-width="5"/>${label(650, 90, "nach Osten →", "#fffdf6", INK, 36)}${label(116, 90, "← nach Westen", "#fffdf6", INK, 36)}`)}`,
};

/* ---------- 3 scale ---------- */
export const SCALES = [25000, 50000];
/** Metres in reality for a length on the map in centimetres. */
export const metres = (cm: number, scale: number): number => (cm * scale) / 100;
export const distanceText = (m: number): string =>
	m < 1000 ? `${m} m` : `${String(m / 1000).replace(".", ",")} km`;
const CM = 78;
const X0 = 88;
const dwelling = '<path d="M-14 12V-6H14V12Z" fill="#c9a88a"/><path d="M-19-5L0-20 19-5Z" fill="#b5473a"/>';
export const ruler: Picture = {
	label: "Ein Lineal liegt auf einer Karte zwischen zwei Orten; darunter stehen der Maßstab und die Strecke in Wirklichkeit",
	art: `<rect width="800" height="400" fill="#cbb08a"/><rect x="24" y="18" width="752" height="236" rx="8" fill="#eef3d6"/><clipPath id="sheet"><rect x="24" y="18" width="752" height="236" rx="8"/></clipPath><g clip-path="url(#sheet)"><path d="M24 190C200 230 420 150 776 210V260H24Z" fill="#cfe3b0"/><path d="M500 10C560 70 660 60 790 90V0H500Z" fill="#a8d08c"/><path d="M24 96C240 60 420 130 776 120" stroke="#5aa9d6" stroke-width="14" fill="none"/><path d="M24 150C300 130 500 190 776 160" stroke="#e0b04a" stroke-width="7" fill="none"/></g>${at(X0, 170, dwelling, 1.3)}${at(X0 - 26, 196, dwelling)}
	${Array.from({ length: 8 }, (_, i) => when(`w${i}`, `<path d="M${X0} 216H${X0 + (i + 1) * CM}" stroke="${RED}" stroke-width="12" stroke-linecap="round"/><circle cx="${X0}" cy="216" r="13" fill="${RED}"/>${at(X0 + (i + 1) * CM, 216, `<path d="M0 0C-20-26-22-52 0-54 22-52 20-26 0 0Z" fill="${RED}"/><circle cy="-36" r="8" fill="#fff"/>`)}`)).join("")}
	<g transform="translate(${X0 - 20} 238)"><rect width="664" height="62" rx="6" fill="#ffe08a" stroke="#a87a1c" stroke-width="3"/>${Array.from({ length: 81 }, (_, i) => `<path d="M${(20 + (i * CM) / 10).toFixed(1)} 0V${i % 10 ? (i % 5 ? 10 : 15) : 22}" stroke="#5c4632" stroke-width="${i % 10 ? 2 : 4}"/>`).join("")}${Array.from({ length: 9 }, (_, i) => at(20 + i * CM, 42, text(String(i), 35))).join("")}</g>
	${SCALES.map((scale, m) => when(`m${m}`, label(190, 352, `1 : ${scale / 1000} 000`, "#fffdf6", BLUE, 40))).join("")}
	${SCALES.flatMap((scale, m) => Array.from({ length: 8 }, (_, i) => when(`m${m}+w${i}`, label(600, 352, distanceText(metres(i + 1, scale)), "#ffe08a", RED, 46)))).join("")}${arrow(330, 352, 450, 352, INK, 8)}`,
};
const street = (scale: number): string =>
	`<path d="M-200 30C-80 10 60 60 200 20" stroke="#fff" stroke-width="${22 * scale}" fill="none"/><path d="M-30-160C-10-60 20 60-10 170" stroke="#fff" stroke-width="${18 * scale}" fill="none"/>`;
const frame = (x: number, i: number, inside: string): string =>
	`<g transform="translate(${x} 76)"><clipPath id="sc${i}"><rect width="360" height="250" rx="10"/></clipPath><g clip-path="url(#sc${i})">${inside}</g><rect width="360" height="250" rx="10" fill="none" stroke="#fffdf6" stroke-width="7"/></g>`;
const blocks = (s: number): string =>
	[[-120, -40], [-80, -50], [-130, -90], [50, -60], [100, -40], [70, -100], [-90, 80], [-140, 90], [60, 100], [120, 80], [-60, 110]]
		.map(([x, y]) => `<rect x="${x * s - 14 * s}" y="${y * s - 10 * s}" width="${28 * s}" height="${20 * s}" fill="#c98a6a"/>`)
		.join("");
export const scales: Picture = {
	label: "Zwei gleich große Karten: links wenige Häuser ganz groß, rechts das ganze Dorf mit Umgebung klein; die Luftlinie ist gerade, der Weg gewunden",
	art: `<rect width="800" height="400" fill="#33415c"/>${when("0", `${frame(24, 0, `<rect width="360" height="250" fill="#eef3d6"/><g transform="translate(180 125)">${street(1.2)}${blocks(1.5)}<path d="M150-130C120-60 170 40 140 140" stroke="#5aa9d6" stroke-width="26" fill="none"/></g>`)}${frame(416, 1, `<rect width="360" height="250" fill="#eef3d6"/><path d="M0 0H360V70C260 40 120 100 0 60Z" fill="#a8d08c"/><g transform="translate(180 140)">${street(0.5)}${blocks(0.7)}<path d="M74-150C60-60 86 60 70 160" stroke="#5aa9d6" stroke-width="13" fill="none"/></g><rect x="104" y="80" width="152" height="112" fill="none" stroke="${RED}" stroke-width="5"/>`)}${label(204, 38, "1 : 25 000", "#fffdf6", BLUE, 38)}${label(596, 38, "1 : 50 000", "#fffdf6", BLUE, 38)}${label(204, 362, "mehr Einzelheiten", "#fffdf6", GREEN, 36)}${label(596, 362, "größeres Gebiet", "#fffdf6", GREEN, 36)}`)}
	${when("weg", `<rect width="800" height="400" fill="#dfeab8"/><path d="M0 90C200 40 420 130 800 60V0H0Z" fill="#a8d08c"/><path d="M400 0C360 120 460 260 400 400" stroke="#5aa9d6" stroke-width="30" fill="none"/><path d="M110 270C150 150 230 330 300 210S420 120 470 210 560 330 610 230 660 160 690 200" stroke="#e0a02e" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M110 270L690 200" stroke="${RED}" stroke-width="7" stroke-dasharray="18 12"/>${at(110, 270, dwelling, 2.2)}${at(690, 200, dwelling, 2.2)}${label(190, 368, "Weg: länger", "#fffdf6", BROWN, 38)}${label(590, 368, "Luftlinie: gerade", "#fffdf6", RED, 38)}`)}`,
};

/* ---------- 4 height and direction ---------- */
/** Half the width of the hill for each stop: the narrower, the steeper. */
export const WIDTHS = [168, 128, 88, 52];
const LEVELS = [0, 1, 2, 3, 4];
const [FOOT, STEP] = [322, 52];
/** The slope runs straight, so equal heights give equal gaps on the map. */
const gap = (width: number, level: number): number => 26 + (width * (4 - level)) / 4;
export const contour: Picture = {
	label: "Links ein Berg von der Seite mit waagerechten Linien in gleichen Höhenabständen, rechts derselbe Berg von oben mit Höhenlinien",
	art: `<rect width="400" height="400" fill="#cfe8f4"/><rect x="400" width="400" height="400" fill="#e4ecc4"/><rect y="${FOOT}" width="400" height="78" fill="#8cc073"/>
	${WIDTHS.map((w, i) => when(`${i}`, `<path d="M${200 - gap(w, 0)} ${FOOT}L${200 - gap(w, 4)} ${FOOT - 4 * STEP}Q200 ${FOOT - 4 * STEP - 26} ${200 + gap(w, 4)} ${FOOT - 4 * STEP}L${200 + gap(w, 0)} ${FOOT}Z" fill="#9a7a4e"/><path d="M200 ${FOOT - 4 * STEP - 13}L${200 + gap(w, 4)} ${FOOT - 4 * STEP}L${200 + gap(w, 0)} ${FOOT}H200Z" fill="#7d6038"/>${LEVELS.map((n) => `<path d="M${200 - gap(w, n)} ${FOOT - n * STEP}H${200 + gap(w, n)}" stroke="#fffdf6" stroke-width="5"/>`).join("")}${LEVELS.map((n) => `<ellipse cx="600" cy="200" rx="${gap(w, n)}" ry="${gap(w, n) * 0.82}" fill="${["#d8d49a", "#d3bf7f", "#c9a566", "#b58a4e", "#9a7240"][n]}" stroke="#6b4a26" stroke-width="4"/>`).join("")}`)).join("")}
	<path d="M400 0V400" stroke="#fffdf6" stroke-width="8"/>${label(110, 36, "von der Seite", "#fffdf6", INK, 36)}${label(690, 36, "von oben", "#fffdf6", INK, 36)}${when("0", label(600, 366, "Linien weit: flach", "#fffdf6", GREEN, 36))}${when("3", label(600, 366, "Linien eng: steil", "#fffdf6", RED, 36))}${label(60, 366, "0 m", "#fffdf6", BROWN, 36)}${label(330, 108, "400 m", "#fffdf6", BROWN, 36)}`,
};
/** High and flat beside low and steep: height is not slope. */
export const plateau: Picture = {
	label: "Links eine hohe, oben ganz flache Hochebene, rechts daneben ein niedriger, aber steiler Hügel",
	art: `<rect width="800" height="400" fill="#cfe8f4"/>${sun(730, 60, 30)}<path d="M0 124H330C370 130 380 300 420 330H0Z" fill="#9a7a4e"/><path d="M0 124H330C340 126 346 134 350 146H0Z" fill="#79a85c"/><path d="M350 146C370 200 384 304 420 330H300Z" fill="#7d6038"/><path d="M520 330L574 214Q590 196 606 214L660 330Z" fill="#9a7a4e"/><path d="M590 204Q600 204 606 214L660 330H590Z" fill="#7d6038"/><path d="M0 330H800V400H0Z" fill="#8cc073"/>${at(120, 124, dwelling, 1.6)}${at(210, 124, dwelling, 1.6)}${label(170, 66, "800 m hoch und flach", "#fffdf6", GREEN, 36)}${label(590, 166, "500 m hoch und steil", "#fffdf6", RED, 36)}`,
};
const park = '<ellipse rx="66" ry="46" fill="#8cc073"/><g fill="#4c873a"><circle cx="-28" cy="-8" r="16"/><circle cx="6" cy="-20" r="17"/><circle cx="30" cy="4" r="15"/><circle cx="-6" cy="16" r="16"/></g>';
const rails = `<rect x="-58" y="-24" width="116" height="48" rx="6" fill="#2f5fa8"/>${text("Bahnhof", 36, "#fff").replace("<text", '<text textLength="104" lengthAdjust="spacingAndGlyphs"')}`;
const chapel = '<path d="M-30 30V-8H30V30Z" fill="#fff5e0"/><path d="M-38-6L0-30 38-6Z" fill="#b5473a"/><path d="M-9-24V-52H9V-24" fill="#fff5e0"/><path d="M-14-50L0-76 14-50Z" fill="#5f7078"/>';
const schoolhouse = '<path d="M-44 28V-14H44V28Z" fill="#f2dfc2"/><path d="M-52-12L-30-36H30L52-12Z" fill="#b5473a"/><g fill="#5f86a4"><rect x="-34" y="-4" width="14" height="14"/><rect x="-12" y="-4" width="14" height="14"/><rect x="20" y="-4" width="14" height="14"/></g><path d="M0-36V-62H24V-48H0" fill="#e0a92e" stroke="#5c4632" stroke-width="3"/>';
const pond = '<ellipse rx="70" ry="42" fill="#4f9fd0"/><path d="M-36-4q12-9 24 0t24 0M-20 14q12-9 24 0t24 0" stroke="#fff" stroke-width="4" fill="none"/>';
/** Middle of each thing on the plan, north is up. */
export const PLAN: Record<string, [number, number]> = { kirche: [330, 84], bahn: [330, 200], schule: [330, 326], see: [130, 200], park: [540, 200] };
export const plan: Picture = {
	label: "Plan eines kleinen Ortes: in der Mitte der Bahnhof, darüber eine Kirche, darunter die Schule, links ein See, rechts ein Park; der Nordpfeil zeigt nach oben",
	art: `<rect width="800" height="400" fill="#eaf0cc"/><path d="M330 0V400M0 200H680" stroke="#fffdf6" stroke-width="24"/><path d="M0 246H680" stroke="${INK}" stroke-width="6" stroke-dasharray="16 9"/>${at(...PLAN.kirche, chapel)}${at(...PLAN.bahn, rails)}${at(...PLAN.schule, schoolhouse)}${at(...PLAN.see, pond)}${at(...PLAN.park, park)}<rect x="676" width="124" height="400" fill="#fffdf6"/>${at(738, 110, `<path d="M0-76L26 12 0-8-26 12Z" fill="${RED}"/>${at(0, 48, text("N", 46))}`)}`,
};
/** The same plan as a sheet of paper that can be turned under the compass. */
export const turning: Picture = {
	label: "Ein Kompass mit fester Nordrichtung nach oben und daneben ein Kartenblatt, das sich drehen lässt",
	art: `<rect width="800" height="400" fill="#b98555"/><path d="M0 100H800M0 230H800M0 340H800" stroke="#a5713f" stroke-width="4"/>${[0, 1, 2, 3].map((i) => when(`d${i}`, at(250, 200, `<rect x="-168" y="-168" width="336" height="336" rx="6" fill="#eaf0cc" stroke="#fffdf6" stroke-width="9"/><path d="M-168 20H168M20-168V168" stroke="#fffdf6" stroke-width="20"/><ellipse cx="-104" cy="92" rx="48" ry="34" fill="#4f9fd0"/><circle cx="96" cy="96" r="42" fill="#79b765"/>${at(-84, -72, schoolhouse, 0.9)}${at(112, -88, `<path d="M0-52L20 12 0-4-20 12Z" fill="${RED}"/>${at(0, 38, text("N", 40))}`)}`, 1, [180, 270, 0, 90][i]))).join("")}
	${at(620, 200, `<circle r="132" fill="#fffdf6" stroke="#6b4a2a" stroke-width="14"/><path d="M0-86L22 0H-22Z" fill="${RED}"/><path d="M0 86L22 0H-22Z" fill="#8a94a0"/><circle r="9" fill="${INK}"/>${at(0, -106, text("N", 36, RED))}${at(106, 0, text("O", 36))}${at(0, 106, text("S", 36))}${at(-104, 0, text("W", 36))}`)}${when("d2", label(620, 366, "passt!", "#fffdf6", GREEN, 40))}`,
};

/* ---------- 5 voyages ---------- */
const floe = (x: number, y: number, s: number): string => at(x, y, '<path d="M-60 0L-34-16 20-20 62-4 40 12-40 14Z" fill="#fff"/><path d="M-60 0L-40 14 40 12 62-4 58 8 38 24-40 26-60 10Z" fill="#a9cfe4"/>', s);
const sailer = `<path d="M-130 0H136L104 62H-96Z" fill="#7d4f2c"/><path d="M-122 18H122M-112 38H114" stroke="#5c3a1e" stroke-width="5"/><path d="M-70 0V-190M10 0V-214M84 0V-170" stroke="#5c3a1e" stroke-width="9"/><path d="M-112-170H-30C-20-140-20-110-30-84H-112C-100-112-100-140-112-170ZM-34-196H54C66-160 66-122 54-92H-34C-22-124-22-162-34-196ZM52-152H118C128-128 128-104 118-82H52C62-104 62-128 52-152Z" fill="#fff5e0" stroke="#c9b48a" stroke-width="4"/><path d="M136 0L190-40" stroke="#5c3a1e" stroke-width="8"/>`;
const breaker = `<path d="M-150-6H156L112 62H-116Z" fill="#c23a2b"/><path d="M-150-6H156L148 8H-144Z" fill="#fff"/><path d="M-96-6V-76H52V-6Z" fill="#fffdf6"/><path d="M-70-76V-122H26V-76Z" fill="#fffdf6"/><path d="M-60-112H18V-92H-60Z" fill="#33668f"/><g fill="#33668f"><circle cx="-74" cy="-40" r="9"/><circle cx="-40" cy="-40" r="9"/><circle cx="-6" cy="-40" r="9"/><circle cx="28" cy="-40" r="9"/></g><path d="M-20-122V-176" stroke="#5b6472" stroke-width="7"/><path d="M-46-172A30 30 0 0 1 6-172Z" fill="#e0a92e"/><path d="M70-6V-40H112V-6Z" fill="#e0a92e"/>`;
const sod = '<path d="M-64 0C-60-56 60-56 64 0Z" fill="#8a7a52"/><path d="M-64 0C-60-56 60-56 64 0" fill="none" stroke="#6b5d3c" stroke-width="6"/><path d="M-14 0V-30H14V0Z" fill="#3c2f22"/>';
const cabin = (colour: string): string => `<path d="M-42 0V-46H42V0Z" fill="${colour}"/><path d="M-50-44L0-78 50-44Z" fill="#4a4f5c"/><rect x="-28" y="-34" width="18" height="18" fill="#ffe9a8"/><rect x="10" y="-34" width="18" height="18" fill="#ffe9a8"/><path d="M-36 0V12M36 0V12" stroke="#5c4632" stroke-width="7"/>`;
export const voyage: Picture = {
	label: "Eine arktische Küste: links ein Schiff im Eis, rechts eine Siedlung mit Menschen am Ufer; je nach Einstellung früher oder heute",
	art: `<defs><linearGradient id="cold" x2="0" y2="1"><stop stop-color="#8fbfe0"/><stop offset="1" stop-color="#f3e7dc"/></linearGradient></defs><rect width="800" height="400" fill="url(#cold)"/><path d="M380 230L470 110 540 180 620 70 720 190 800 130V260H380Z" fill="#a9b8c8"/><path d="M470 110l-26 34 22-4 16 12 20-10ZM620 70l-36 54 26-8 18 16 22-18 18 8ZM800 130l-24 18 24 8Z" fill="#fff"/><path d="M0 236H800V400H0Z" fill="#4a93bd"/><path d="M430 250C520 226 680 232 800 226V400H480C500 360 400 330 430 250Z" fill="#c9c2a4"/><path d="M430 250C520 226 680 232 800 226V262C690 262 560 262 440 292Z" fill="#eef4f8"/>${floe(70, 300, 0.9)}${floe(330, 370, 1)}${floe(130, 378, 1.2)}${floe(376, 262, 0.6)}
	${when("z0", at(210, 268, sailer, 0.9))}${when("z1", at(206, 272, breaker, 0.92))}
	${when("z0", `${at(690, 300, sod)}${at(560, 288, sod, 0.7)}${at(500, 372, '<path d="M-70 0C-40 18 40 18 70 0 40-10-40-10-70 0Z" fill="#a8764a" stroke="#6b4226" stroke-width="4"/>')}`)}${when("z1", `${at(700, 292, cabin("#c23a2b"))}${at(600, 282, cabin("#2f6db5"), 0.85)}${at(770, 330, cabin("#e0a92e"), 0.9)}${at(516, 372, '<path d="M-56-6H40L60-22H70" stroke="#33415c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-44-10V-34H14L30-10Z" fill="#c23a2b"/>')}`)}
	${at(626, 390, figure("nivi"), 0.62)}
	${when("b0", `<path d="M0 0H800V400H0Z M210 34A190 176 0 1 0 210 386 190 176 0 1 0 210 34Z" fill="#0d1a30" opacity=".5" fill-rule="evenodd"/>${when("z0", speech(560, 70, "Wir sind die Ersten!", -170, 90, "#fffdf6", 38))}${when("z1", speech(560, 70, "Wir messen das Eis.", -170, 90, "#fffdf6", 38))}`)}
	${when("b1", `<path d="M0 0H800V400H0Z M640 110A170 146 0 1 0 640 402 170 146 0 1 0 640 110Z" fill="#0d1a30" opacity=".5" fill-rule="evenodd"/>${speech(330, 70, "Wir wohnen schon lange hier.", 220, 150, "#fffdf6", 38)}`)}
	${when("z0", label(90, 366, "früher", "#ffe08a", INK, 38))}${when("z1", label(90, 366, "heute", "#ffe08a", INK, 38))}`,
};

/* ---------- 6 cold and dry ---------- */
export const PLACES: [name: string, time: string, celsius: number][][] = [
	[["Arktis", "Sommer", 5], ["Arktis", "Winter", -25]],
	[["Wüstenstadt", "Tag", 42], ["Wüstenstadt", "Nacht", 12]],
];
const ARCTIC = [
	`<rect width="800" height="400" fill="#bfe0ee"/>${sun(706, 120, 34)}<path d="M0 230L120 150 220 214 340 120 470 220 600 150 800 230V300H0Z" fill="#8f9aa6"/><path d="M340 120l-40 34 26-4 20 14 26-14ZM600 150l-30 20 24 0 16 12 22-10Z" fill="#fff"/><path d="M0 262Q300 232 800 256V400H0Z" fill="#9aa86a"/><path d="M0 330C200 300 420 330 520 400H0Z" fill="#4a93bd"/>${floe(120, 366, 0.7)}`,
	`${night("#0a1030", "#24356e")}<g class="waves" fill="none" stroke-linecap="round" opacity=".75"><path d="M40 110C160 40 260 150 400 80S640 40 760 100" stroke="#5fe0a8" stroke-width="22"/><path d="M80 150C200 90 300 180 430 120S650 90 780 140" stroke="#8fd0ff" stroke-width="11"/></g><path d="M0 230L120 150 220 214 340 120 470 220 600 150 800 230V300H0Z" fill="#5f6f96"/><path d="M0 262Q300 232 800 256V400H0Z" fill="#e4edf6"/><path d="M0 330C200 300 420 330 520 400H0Z" fill="#c3d6e8"/>`,
];
const village = `${at(330, 300, cabin("#c23a2b"), 1.2)}${at(470, 290, cabin("#2f6db5"), 1.1)}${at(590, 304, cabin("#e0a92e"), 1.2)}${at(690, 366, '<path d="M-56-6H40L60-22H70" stroke="#33415c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-44-10V-34H14L30-10Z" fill="#2f8f8b"/>', 1.1)}`;
const palm = '<path d="M0 0C6-40 2-80-10-116" stroke="#8a5a2b" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-10-116C-60-136-70-96-68-78-52-102-30-108-10-116 28-132 52-104 54-82 34-106 12-112-10-116-22-92-40-82-46-64-22-78-8-96-10-116-4-90 14-80 26-62 22-88 8-104-10-116Z" fill="#3f8a4a"/>';
const DESERT = [
	`<rect width="800" height="400" fill="#bfe3f2"/>${sun(190, 80, 38)}<path d="M0 250L150 200 240 230 360 190 520 236 680 196 800 236V400H0Z" fill="#d6a86c"/><path d="M0 290Q400 260 800 292V400H0Z" fill="#ecca8e"/>`,
	`${night("#0d1436", "#3a3f78")}<path d="M190 70a38 38 0 1 0 34 58 32 32 0 0 1-34-58Z" fill="#fff0b0"/><path d="M0 250L150 200 240 230 360 190 520 236 680 196 800 236V400H0Z" fill="#6b5a5c"/><path d="M0 290Q400 260 800 292V400H0Z" fill="#8f7a6a"/>`,
];
const town = (lamp: string): string =>
	`<path d="M270 340V210H390V340Z" fill="#f2dfc0"/><path d="M390 340V170H500V340Z" fill="#e6c89c"/><path d="M500 340V230H640V340Z" fill="#f6ead2"/><path d="M262 210H398V200H262ZM382 170H508V160H382ZM492 230H648V220H492Z" fill="#c9a470"/><g fill="${lamp}"><path d="M292 236h18v26h-18ZM340 236h18v26h-18ZM412 196h16v26h-16ZM456 196h16v26h-16ZM412 246h16v26h-16ZM526 256h18v24h-18ZM590 256h18v24h-18Z"/></g><path d="M440 340V296a14 14 0 0 1 28 0V340Z" fill="#6b4226"/><path d="M300 200V182H344V200ZM306 182L338 160H350L344 182Z" fill="#2f5fa8"/><path d="M548 220a22 22 0 0 1 44 0Z" fill="#fff" stroke="#c9a470" stroke-width="3"/><path d="M640 262L760 284 758 296 640 280Z" fill="#c8553d"/><path d="M640 262L700 274V286L640 276Z" fill="#fffdf6"/><path d="M756 288V348" stroke="#8a5a2b" stroke-width="7"/>${at(226, 356, palm, 1)}${at(160, 372, palm, 0.8)}`;
export const lands: Picture = {
	label: "Zwei Lebensräume zum Umschalten: eine arktische Siedlung mit bunten Holzhäusern und eine Wüstenstadt mit hellen Häusern, dicken Wänden und Schattendach; ein Thermometer zeigt die Temperatur",
	art: `${when("r0+t0", ARCTIC[0])}${when("r0+t1", ARCTIC[1])}${when("r0", `${village}${at(200, 330, figure("nivi"), 0.85)}`)}${when("r1+t0", `${DESERT[0]}${town("#7d5a3a")}`)}${when("r1+t1", `${DESERT[1]}${town("#ffd76a")}`)}${when("r1", at(700, 372, figure("salma"), 0.85))}
	${PLACES.map((row, r) => row.map(([, time, celsius], t) => when(`r${r}+t${t}`, `<rect x="16" y="14" width="98" height="250" rx="16" fill="#fffdf6" opacity=".94"/>${at(65, 230, thermometer(196, Math.round(60 + (celsius + 30) * 1.55), celsius > 0 ? "#d2423a" : "#3f7fc0"))}${label(440, 40, `${time}: etwa ${celsius < 0 ? "−" : ""}${Math.abs(celsius)} °C`, "#fffdf6", celsius > 0 ? RED : BLUE, 40)}`)).join("")).join("")}`,
};
