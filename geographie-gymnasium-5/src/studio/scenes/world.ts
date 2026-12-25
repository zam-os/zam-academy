import { earth, lineOn, meridian, parallel } from "./globe";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, MAPS, placed, shapes, spotOn } from "./maps";
import { at, type Picture, when } from "./picture";
import { arrow, night, text } from "./props";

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
	["antarktis", "Antarktis", "Antarctica", "#f4f8fb", 40, -79],
];
export const worldViews: Picture = {
	label: "Links ein Globus mit Gradnetz, rechts dieselbe Erde als flache Weltkarte",
	art: `<rect width="800" height="400" fill="#e6eef6"/>${at(180, 200, earth(150, 20, 10))}${at(180, 200, `<path d="${[-60, -30, 0, 30, 60].map((lat) => lineOn(parallel(lat), 150, 20, 10)).join("")}${[-60, -30, 0, 30, 60, 90].map((lon) => lineOn(meridian(lon), 150, 20, 10)).join("")}" fill="none" stroke="#fff" stroke-width="2.500" opacity=".7"/>`)}${arrow(346, 200, 404, 200, INK, 9)}<g transform="translate(420 112) scale(.46)"><rect y="0" width="800" height="378" fill="#4f9fd0"/><path d="${everyLand}" fill="#79b765"/><path d="${shapes("world", "continents", (l) => l === "Antarctica")}" fill="#e5763a"/><path d="M0 187H800M0 120H800M0 253H800M0 53H800M0 320H800M133 0V378M267 0V378M400 0V378M533 0V378M667 0V378" stroke="#fff" stroke-width="5" opacity=".7"/></g>${label(180, 34, "Kugel", "#fffdf6", BLUE, 38)}${label(604, 68, "flache Karte", "#fffdf6", BROWN, 38)}${label(604, 344, "Antarktis: viel zu breit", "#fffdf6", "#a8420f", 35)}`,
};
/** Continents and names of the oceans, for tapping. */
export const oceans: Picture = {
	label: "Weltkarte mit sieben verschiedenfarbigen Kontinenten und blauen Meeren dazwischen",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${world.put(CONTINENTS.map(([, , layer, colour]) => land(shapes("world", "continents", (l) => l === layer), colour, "#4a4438", 0.9)).join(""))}
	${when("namen", `${label(92, 210, "Pazifik", "#fffdf6", BLUE, 38)}${label(320, 150, "Atlantik", "#fffdf6", BLUE, 38)}${label(590, 262, "Indischer Ozean", "#fffdf6", BLUE, 36)}`)}`,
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

/* ---------- 6 cold and dry ---------- */
export const PLACES: [name: string, time: string, celsius: number][][] = [
	[["Arktis", "Sommer", 5], ["Arktis", "Winter", -25]],
	[["Wüstenstadt", "Tag", 42], ["Wüstenstadt", "Nacht", 12]],
];
