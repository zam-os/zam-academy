// From antiquity to the Middle Ages: the end of the western empire, wanderings,
// the spread of Islam, the Franks and the emperor Charles.
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, type Placed, shapes, stream, type MapName } from "./maps";
import { at, type Picture, since, when } from "./picture";
import { cloud, indoor, outdoor, sun, table, text, tree } from "./props";
import { person } from "./research";
import { camel, church, coin, column, crown, font, horse, insula, many, mosque, openBook, palm, sack, scroll, temple, tent, wheat } from "./things";

type Point = [number, number];
const SEA = "#bfe0f0";
const SOIL = "#efe4c8";
/** Coloured lands on a map: rough outlines drawn by hand, cut at the coast. */
const lands = (id: string, map: Placed, x: number, y: number, scale: number, name: MapName, layer: string) => ({
	defs: `<defs><clipPath id="${id}"><path d="${shapes(name, layer)}" transform="translate(${x} ${y}) scale(${scale})"/></clipPath></defs>`,
	area: (parts: Point[][], fill: string): string =>
		`<g clip-path="url(#${id})">${parts.map((p) => `<path d="M${p.map(([lon, lat]) => map.on(lon, lat).join(" ")).join("L")}Z" fill="${fill}"/>`).join("")}</g>`,
});
const way = (map: Placed, stops: Point[], colour: string, width = 9): string => {
	const p = stops.map(([lon, lat]) => map.on(lon, lat));
	const [x1, y1] = p[p.length - 2];
	const [x2, y2] = p[p.length - 1];
	const turn = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
	const d = `M${p.map((q) => q.join(" ")).join("L")}`;
	return `<path d="${d}" fill="none" stroke="#fff" stroke-width="${width + 6}" stroke-linejoin="round" opacity=".7"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>${at(x2, y2, `<path d="M-22-17L4 0-22 17" stroke="${colour}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, 1, turn)}`;
};
const dot = (map: Placed, lon: number, lat: number, colour = INK, r = 9): string => at(...map.on(lon, lat), `<circle r="${r}" fill="${colour}" stroke="#fff" stroke-width="3.500"/>`);

/* ---------- the end of the western empire ---------- */
const PROPS = [["Kaiser", 160], ["Geld", 314], ["Grenze", 476], ["Einheit", 648]] as const;
/** Looks 0 to 4: one pillar after the other cracks, then the roof falls. */
export const fall: Picture = {
	label: "Ein Tempel mit vier beschrifteten Säulen trägt ein Dach mit der Aufschrift Westrom; nach und nach brechen die Säulen, am Ende fällt das Dach",
	art: `${when("0 1", outdoor("#a9d6ec", "#f3efda", "#b9c47e", "#a3b46a"))}${when("2 3", outdoor("#c9c4c0", "#ece2d0", "#b3b47c", "#9ea268"))}${when("4", outdoor("#8f8a9c", "#d9b48c", "#a09c70", "#8a875c"))}
	<path d="M80 372H720V352H80ZM104 352H696V336H104Z" fill="#d8cdb4"/>
	${PROPS.map(([name, x], i) => `${when([0, 1, 2, 3].filter((b) => b <= i).join(" "), `${at(x, 336, column("doric", 190))}${label(x, 240, name, "#fffdf6", INK, 35)}`)}${i === 3 ? "" : when([1, 2, 3].filter((b) => b > i).join(" "), `${at(x, 336, column("doric", 190))}<path d="M${x - 8} 150L${x + 12} 190 ${x - 14} 226M${x + 10} 262L${x - 12} 296 ${x + 8} 332" stroke="#2a2430" stroke-width="7" fill="none"/>${label(x, 240, name, "#fbe0d8", RED, 35)}`)}`).join("")}
	${when("0 1 2 3", `<path d="M96 146H704V118H96Z" fill="#fbf6ea"/><path d="M84 118L400 26 716 118Z" fill="#f3ead2" stroke="#d8cdb4" stroke-width="5"/>${at(400, 88, text("Westrom", 46, BROWN))}`)}
	${when("4", `<g transform="rotate(-9 300 330)"><path d="M60 318H560V290H60Z" fill="#e6dcc4"/><path d="M50 290L300 214 560 290Z" fill="#dcd0b2" stroke="#b9ae96" stroke-width="5"/>${at(306, 266, text("Westrom", 42, BROWN))}</g><path d="M600 336V262L616 254 634 268 652 256V336Z" fill="#e6dcc4"/><path d="M560 352L640 330 660 352ZM690 360L742 340 760 366Z" fill="#cfc4a6"/>${label(630, 60, "476 n. Chr.", "#fffdf6", RED, 46)}`)}`,
};
/** 476: a boy gives his cloak away. */
export const deposed: Picture = {
	label: "In einem Saal gibt ein Junge mit Kranz seine Krone an einen germanischen Heerführer; dahinter stehen Soldaten und Senatoren",
	art: `<rect width="800" height="400" fill="#e6d8bc"/>${many(6, (i) => `<path d="M${66 + i * 134} 0V280" stroke="#d2c19a" stroke-width="42"/>`)}<path d="M0 280H800V400H0Z" fill="#b9a478"/>${person("senator", 70, 384, 0.92, { mood: "worried" })}${person("consul", 160, 376, 0.92, { mood: "worried" })}${person("goth", 640, 380, 0.98)}${person("legionary", 740, 376, 0.94)}
	${person("augustus", 312, 388, 0.76, { mood: "worried", right: [46, -110, 82, -118], holds: `${at(96, -126, crown, 0.8)}` })}${person("goth", 512, 390, 1.2, { left: [-44, -106, -72, -92] })}${label(290, 46, "Romulus Augustulus", "#fffdf6", INK, 37)}${label(620, 46, "Odoaker", "#fffdf6", RED, 40)}`,
};
/** What went on after 476. */
export const remains: Picture = {
	label: "Was blieb: eine Kirche mit Bischof, eine lateinische Schriftrolle, ein Gesetzbuch und Bauern auf dem Feld eines großen Gutes",
	art: `${outdoor("#a9d6ec", "#f3efda", "#b5cc84", "#9cbf70")}${sun(60, 54, 28)}${at(140, 280, church, 1.5)}${person("pope", 266, 372, 0.92)}${at(424, 170, scroll(), 1.3)}<path d="M380 144H468V198H380Z" fill="#f6e7c1"/>${at(424, 170, text("LEX", 42, BROWN))}${at(424, 320, openBook(), 1.1)}<path d="M540 330C620 290 720 290 800 306V400H520Z" fill="#c9a35c"/>${[560, 600, 640, 680, 720, 760].map((x, i) => wheat(x, 372 - (i % 2) * 18, 40)).join("")}${person("farmer", 610, 392, 0.86)}${at(710, 250, '<path d="M-74 0V-62H74V0Z" fill="#f0e4c8"/><path d="M-86-62L0-104 86-62Z" fill="#b5563a"/><path d="M-50-14V-44M-20-14V-44M20-14V-44M50-14V-44" stroke="#8a5a32" stroke-width="13"/>')}
	${([["kirche", 130, 54, "Bischöfe"], ["sprache", 414, 54, "Latein, Recht"], ["land", 676, 54, "Grundbesitz"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}`,
};
/** The silver in a coin: looks 0 to 3; p0 or p1: the price of a loaf. */
export const silver: Picture = {
	label: "Eine römische Münze im Querschnitt: Der Anteil an Silber wird immer kleiner, der Anteil an Kupfer immer größer",
	art: `<rect width="800" height="400" fill="#efe4cc"/><path d="M0 330H800V400H0Z" fill="#c98a55"/>${at(200, 190, coin("augustus", "silver"), 1.9)}<circle cx="560" cy="180" r="122" fill="#c06a3a" stroke="#5b4636" stroke-width="7"/>${[["0", 360], ["1", 260], ["2", 150], ["3", 18]].map(([b, deg]) => {
		const a = ((Number(deg) - 90) * Math.PI) / 180;
		const big = Number(deg) > 180 ? 1 : 0;
		return when(String(b), Number(deg) === 360 ? '<circle cx="560" cy="180" r="118" fill="#dfe6ee"/>' : `<path d="M560 180V62A118 118 0 ${big} 1 ${(560 + 118 * Math.cos(a)).toFixed(1)} ${(180 + 118 * Math.sin(a)).toFixed(1)}Z" fill="#dfe6ee"/>`);
	}).join("")}${label(590, 360, "Silber und Kupfer", "#fffdf6", INK, 36)}${at(76, 366, '<path d="M-50 18C-60-22-30-32 0-32S60-22 50 18Z" fill="#b8763a"/><path d="M-26-18l10 18M-4-22l10 20M18-18l10 16" stroke="#8a5426" stroke-width="5" stroke-linecap="round"/>')}${when("p0", at(166, 362, coin("plain", "silver"), 0.4))}${when("p1", many(12, (i) => at(166 + (i % 6) * 38, 348 + Math.floor(i / 6) * 28, coin("plain", "silver"), 0.36)))}`,
};

/* ---------- wanderings and three worlds ---------- */
const W: [number, number, number] = [78, -60, 0.95];
const rm = placed("rome", ...W);
const mapBase = (map: Placed): string => `<rect width="800" height="400" fill="${SEA}"/>${map.put(land(shapes("rome", "countries"), SOIL, SOIL, 0.8))}`;
const old = lands("ch-land", rm, ...W, "rome", "countries");
const wm = placed("rome", 78, -26, 0.95);
const WAYS: [name: string, colour: string, stops: Point[], x: number, y: number][] = [
	["Hunnen", INK, [[49, 48.5], [38, 49], [30, 48], [21, 47]], 660, 60],
	["Westgoten", RED, [[27.5, 45], [23.4, 40.4], [18.6, 45], [13.4, 45.4], [12.6, 42.6], [8, 44.6], [1.5, 43.8], [-4, 40]], 180, 60],
	["Vandalen", "#7a3f98", [[18, 48.5], [8, 50.5], [2.5, 47.5], [-1.5, 43], [-5, 37.5], [-4.5, 35.3], [3, 35.8], [9.8, 36.2]], 560, 366],
	["Angeln und Sachsen", GREEN, [[9.5, 53.8], [5, 53.8], [-0.6, 52.4]], 560, 40],
	["Langobarden", BROWN, [[17, 48.8], [15.2, 46.6], [11, 45.2]], 600, 60],
];
/** Looks 1 to 5: one group; 6: all of them. */
export const wandering: Picture = {
	label: "Karte von Europa und dem Mittelmeer: Pfeile zeigen die Wege von Hunnen, Westgoten, Vandalen, Angeln und Sachsen und Langobarden",
	art: `${mapBase(wm)}${WAYS.map(([name, colour, stops, x, y], i) => `${when(`${i + 1} 6`, way(wm, stops, colour))}${when(String(i + 1), label(x, y, name, "#fffdf6", colour, 40))}`).join("")}${dot(wm, 12.5, 41.9)}${when("0", label(wm.on(12.5, 41.9)[0] - 58, wm.on(12.5, 41.9)[1] + 4, "Rom", "#fffdf6", RED, 36))}${when("0 6", label(600, 366, "um 375 bis 568", "#fffdf6", INK, 40))}`,
};
const BYZANTIUM: Point[][] = [
	[[25.8, 41], [29, 41.6], [36, 42.6], [41, 41.8], [40, 39], [37, 37.3], [32, 35.8], [27, 36], [26, 38.5]],
	[[19.3, 42], [23, 42.2], [28.3, 43], [29.6, 41], [27, 38], [28.5, 35.5], [23, 34.6], [19.3, 37.5]],
	[[12, 38.6], [12.6, 36.4], [15.6, 36.3], [17, 38], [18.9, 40.4], [16.8, 41.2], [15.4, 40], [15.2, 38.5]],
	[[8, 38.7], [10, 38.7], [10, 41.3], [8, 41.3]],
];
const CALIPHS: Point[][] = [
	[[-10, 36.6], [-9.4, 42], [-4, 42.4], [0, 42.7], [3.4, 42.5], [3.4, 41.4], [0.6, 38.6], [-1.4, 36.4], [-5.4, 35.7]],
	[[-10.8, 24], [-10.5, 30], [-6, 36], [-2, 35.4], [10, 37.7], [11.8, 34], [15.5, 32.9], [20, 33.2], [25, 32.2], [30, 31.8], [34.3, 31.6], [35.6, 36.6], [40, 37.6], [44, 40], [50.5, 39], [52, 20], [-10.8, 20]],
];
const LATINS: Point[][] = [
	[[-1.9, 43.4], [-1.5, 46], [-5, 48.4], [-1.6, 49.8], [1.6, 51], [4, 52.4], [7, 52.6], [9, 51.6], [12.5, 50], [13.6, 48.5], [13, 47], [14, 45.6], [12.4, 44.6], [14, 42.6], [15.4, 41.6], [13.4, 41], [9.5, 43.6], [7.3, 43.6], [3, 42.6]],
	[[-11, 50], [2.5, 51.2], [2, 56], [-11, 56.5]],
];
/** Around 750; the names one by one. */
export const threeWorlds: Picture = {
	label: "Karte des Mittelmeers um 750 mit drei Farben: das lateinisch-christliche Europa im Westen, das Byzantinische Reich im Osten, die islamische Welt im Süden",
	art: `${old.defs}${mapBase(rm)}${old.area(CALIPHS, "#4e9a78")}${old.area(BYZANTIUM, "#9a6ab8")}${old.area(LATINS, "#d9803a")}${dot(rm, 12.5, 41.9)}${dot(rm, 28.95, 41)}${dot(rm, 36.3, 33.5)}
	${when("west", label(210, 60, "lateinisch-christlich", "#fffdf6", BROWN, 36))}${when("ost", `${label(650, 60, "Byzanz", "#fffdf6", "#6f3f92", 42)}<path d="M640 82L${rm.on(30, 40.6).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}${when("sued", label(330, 366, "islamische Welt", "#fffdf6", GREEN, 38))}`,
};

/* ---------- Islam ---------- */
const O: [number, number, number] = [-1472, -249, 3.95];
const or = placed("world", ...O);
const east = lands("ch-east", or, ...O, "world", "continents");
const ARABIA: Point[] = [[34.4, 28.4], [36, 30], [39, 31.6], [44, 31], [48.4, 30.2], [51.8, 25], [56.6, 26.8], [60.4, 22.4], [55, 16.6], [45, 12.2], [42.6, 13], [41.6, 17.4], [38, 22.6]];
const NEAR: Point[] = [[19, 31], [25, 33], [31, 32.2], [34.4, 33], [35.6, 37], [41, 38.6], [44.6, 41], [49.8, 41.6], [50, 37.6], [54, 37.4], [61, 38], [62, 31], [61.6, 24.8], [57, 26.6], [52, 27], [48.4, 30.2], [39, 31.6], [34.4, 28.4], [36.4, 22], [25, 22], [19, 26]];
const FAR: Point[][] = [
	[[-10.6, 28], [-10.4, 31], [-6, 36], [-2, 35.4], [10, 37.8], [11.8, 34], [15.5, 33], [20, 33], [20, 26], [8, 30], [0, 31]],
	[[-10, 36.6], [-9.4, 42], [-4, 42.4], [0, 42.7], [3.4, 42.5], [3.4, 41.4], [0.6, 38.6], [-1.4, 36.4], [-5.4, 35.7]],
	[[54, 37.2], [58, 41.6], [66, 42], [71, 41.2], [70, 36], [68, 32], [72, 29.6], [70, 24], [61, 24.6], [62, 31]],
];
const ISLAM = "#4e9a78";
const TIMES = [["0", "622"], ["1", "632"], ["2", "661"], ["3", "um 750"]] as const;
export const spread: Picture = {
	label: "Karte von Spanien bis Indien: Zuerst sind nur Mekka und Medina eingetragen, dann wird Arabien grün, dann auch Ägypten und Persien, am Ende das Gebiet von Spanien bis zum Indus",
	art: `${east.defs}<rect width="800" height="400" fill="${SEA}"/>${or.put(land(shapes("world", "continents"), SOIL, "#d2c29d", 0.35))}${since(3, east.area(FAR, ISLAM))}${since(2, east.area([NEAR], ISLAM))}${since(1, east.area([ARABIA], ISLAM))}
	${dot(or, 39.8, 21.4, RED, 10)}${dot(or, 39.6, 24.5, BLUE, 10)}${when("0", `<path d="M${or.on(39.8, 21.4).join(" ")}C472 290 472 282 ${or.on(39.6, 24.5).join(" ")}" stroke="${INK}" stroke-width="5" stroke-dasharray="8 6" fill="none"/>${label(600, 340, "Mekka", "#fffdf6", RED, 40)}<path d="M538 334L${or.on(40.6, 21.3).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(290, 250, "Medina", "#fffdf6", BLUE, 40)}<path d="M362 254L${or.on(38.8, 24.5).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}
	${when("2", `${dot(or, 36.3, 33.5)}${label(270, 150, "Damaskus", "#fffdf6", INK, 36)}<path d="M362 164L${or.on(36.2, 34).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}${when("3", `${label(120, 60, "Spanien", "#fffdf6", GREEN, 37)}<path d="M112 82L${or.on(-4, 41).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(700, 366, "Indus", "#fffdf6", GREEN, 37)}<path d="M690 344L${or.on(68.4, 27).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}
	${TIMES.map(([i, name]) => when(i, label(170, 366, name, "#fffdf6", INK, 46))).join("")}`,
};
/** A trading town at the edge of the desert; no picture of the prophet. */
export const caravan: Picture = {
	label: "Eine Karawane mit Kamelen und Händlern zieht an Palmen vorbei zu einer Stadt in der Wüste",
	art: `<defs><linearGradient id="ch-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b26a"/><stop offset="1" stop-color="#fbe6bf"/></linearGradient></defs><rect width="800" height="400" fill="url(#ch-dusk)"/>${sun(690, 70, 34)}<path d="M0 262C140 214 290 230 420 262S680 280 800 232V400H0Z" fill="#e6c07e"/><path d="M0 330C200 290 420 330 800 306V400H0Z" fill="#d8ab64"/>
	${at(140, 262, '<path d="M-110 0V-54H-60V-84H-10V-46H40V-70H92V0Z" fill="#c9925a"/><path d="M-90-20h14M-46-56h14M8-24h14M58-44h14M-46-22h14M58-18h14" stroke="#7a4f2a" stroke-width="13"/>')}${at(262, 270, palm, 0.9)}${at(34, 276, palm, 0.7)}${[330, 480, 630].map((x) => at(x, 366, camel, 1.45)).join("")}${person("merchant", 752, 382, 0.96)}${person("trader", 246, 386, 0.8)}`,
};
const DUTIES: [string, number, string][] = [
	["Bekenntnis", 90, `<path d="M-46-40H46V22H4L-14 44-12 22H-46Z" fill="#fffdf6" stroke="${GREEN}" stroke-width="6"/><path d="M-28-18H28M-28 4H14" stroke="${GREEN}" stroke-width="7"/>`],
	["Gebet", 245, '<path d="M-44 40L-26-40H26L44 40Z" fill="#a83a32"/><path d="M-30 30L-18-28H18L30 30Z" fill="none" stroke="#ffd24a" stroke-width="5"/><path d="M-12 20V-2A12 14 0 0 1 12-2V20Z" fill="#ffd24a"/>'],
	["Almosen", 400, `<path d="M-46 22C-30 6 20 6 46-4 46 20 10 42-30 40Z" fill="#d79a68"/>${many(3, (i) => at(-20 + i * 20, -8 - (i % 2) * 18, coin("plain"), 0.3))}`],
	["Fasten", 555, '<path d="M-40 6H40C36 34 14 42 0 42S-36 34-40 6Z" fill="#4d86b8"/><path d="M8-46A22 22 0 1 0 26-14 26 26 0 0 1 8-46Z" fill="#e0a92e"/>'],
	["Pilgerfahrt", 710, '<path d="M-36 40V-36H36V40Z" fill="#2a2430"/><path d="M-36-18H36V-4H-36Z" fill="#e0a92e"/><path d="M6 40V8H24V40Z" fill="#c98f1e"/>'],
];
export const duties: Picture = {
	label: "Fünf Zeichen: eine Sprechblase, ein Gebetsteppich, eine Hand mit Münzen, eine leere Schale mit Mond und ein schwarzer Würfel",
	art: `<rect width="800" height="400" fill="#e4efe6"/><path d="M0 330H800V400H0Z" fill="#c4d9c8"/>${DUTIES.map(([, x, art], i) => `<circle cx="${x}" cy="${i % 2 ? 236 : 164}" r="70" fill="#fffdf6" stroke="#8fb79c" stroke-width="4"/>${at(x, i % 2 ? 236 : 164, art)}`).join("")}${DUTIES.map(([name, x], i) => when(`d${i + 1}`, label(Math.min(690, Math.max(118, x)), i % 2 ? 340 : 62, name, "#fffdf6", GREEN, 36))).join("")}`,
};
export const market: Picture = {
	label: "Ein Markt vor einer Moschee: Ein muslimischer Gelehrter, ein Rabbiner und eine Christin stehen zusammen an einem Stand",
	art: `${outdoor("#a9d6ec", "#f3efda", "#e6cf9c", "#d8b878")}${at(180, 266, mosque, 1.6)}${at(650, 262, church, 1.05)}${at(420, 270, palm, 1.1)}${person("scholar", 290, 384, 1.04, { mood: "talk" })}${person("rabbi", 402, 390, 1.04)}${person("christian", 512, 386, 1)}${at(660, 394, table(200, "#a8703c", 80))}${at(612, 316, sack, 0.7)}${at(664, 316, sack, 0.6)}${many(4, (i) => at(702 + (i % 2) * 24, 304 - Math.floor(i / 2) * 10, coin("plain"), 0.24))}${person("merchant", 744, 330, 0.8)}`,
};

/* ---------- the Franks ---------- */
const F: [number, number, number] = [60, -205, 2.5];
const fr = placed("rome", ...F);
const gaul = lands("ch-gaul", fr, ...F, "rome", "countries");
const CLOVIS: Point[][] = [
	[[2.4, 51.2], [4.6, 51.6], [5.2, 50.6], [4, 49.9], [2.6, 50.2]],
	[[-2, 48.7], [1.6, 51.2], [5.4, 51.8], [7, 51], [6.6, 49.6], [5.2, 48], [3, 47.2], [-1.6, 47]],
	[[-1.9, 43.4], [-2.2, 47.4], [-2, 48.8], [1.6, 51.2], [5.4, 52], [8.4, 51.4], [10.2, 49.8], [9.4, 48.2], [7.2, 47.6], [5, 47.4], [4, 45.4], [2.8, 43.6], [0.6, 42.8]],
];
export const clovisMap: Picture = {
	label: "Karte von Gallien: Das Gebiet des Königs Chlodwig ist erst klein im Norden, dann reicht es bis zur Loire, dann fast bis zu den Pyrenäen",
	art: `${gaul.defs}<rect width="800" height="400" fill="${SEA}"/>${fr.put(land(shapes("rome", "countries"), SOIL, SOIL, 0.8))}${when("0", gaul.area([CLOVIS[0]], "#4a7fd0"))}${when("1 2", gaul.area([CLOVIS[1]], "#4a7fd0"))}${when("3", gaul.area([CLOVIS[2]], "#4a7fd0"))}
	${dot(fr, 2.35, 48.86, RED)}${label(fr.on(2.35, 48.86)[0], fr.on(2.35, 48.86)[1] + 40, "Paris", "#fffdf6", INK, 36)}${when("2", `${at(fr.on(4.03, 49.25)[0] + 34, fr.on(4.03, 49.25)[1] - 6, font, 0.9)}${label(fr.on(4.03, 49.25)[0] + 130, fr.on(4.03, 49.25)[1] - 12, "Taufe", "#fffdf6", BLUE, 38)}`)}${when("3", `${dot(fr, 6.96, 50.94)}${label(fr.on(6.96, 50.94)[0] + 60, fr.on(6.96, 50.94)[1] - 26, "Köln", "#fffdf6", INK, 36)}`)}
	${(["um 482", "486: Sieg", "um 500", "511 n. Chr."] as const).map((name, i) => when(String(i), label(140, 360, name, "#fffdf6", [INK, RED, BLUE, INK][i], 44))).join("")}`,
};
export const baptism: Picture = {
	label: "In einer Kirche steht König Chlodwig neben einem Taufbecken, ein Bischof hebt die Hand; dahinter warten fränkische Krieger und Gallorömer",
	art: `${indoor("#e9dcc0", "#a88a62")}${many(5, (i) => `<path d="M${70 + i * 165} 296V120A44 44 0 0 1 ${158 + i * 165} 120" fill="none" stroke="#cbb88e" stroke-width="22"/>`)}${person("frank", 60, 384, 0.98)}${person("goth", 150, 388, 0.98)}${person("matron", 660, 386, 0.98)}${person("father", 750, 384, 0.98)}${at(410, 388, font, 1.9)}${person("clovis", 292, 390, 1.18, { mood: "happy" })}${person("pope", 532, 390, 1.16, { left: [-44, -112, -70, -128] })}
	${when("namen", `${label(270, 46, "Chlodwig", "#fffdf6", BLUE, 40)}${label(560, 46, "Bischof", "#fffdf6", RED, 40)}`)}`,
};
export const strands: Picture = {
	label: "Drei Bilder nebeneinander: Krieger schwören ihrem König Treue, ein Schreiber mit lateinischer Schriftrolle und Münzen, eine Kirche mit Mönch",
	art: `<path d="M0 0H262V400H0Z" fill="#dfe8d2"/><path d="M269 0H531V400H269Z" fill="#f3e2cc"/><path d="M538 0H800V400H538Z" fill="#dce6f2"/><path d="M0 330H262V400H0ZM269 330H531V400H269ZM538 330H800V400H538Z" fill="#c4b08a"/>${person("clovis", 78, 386, 0.98)}${person("frank", 186, 388, 0.94, { left: [-42, -110, -34, -150] })}${at(344, 180, scroll(), 1.1)}<path d="M306 158H382V204H306Z" fill="#f6e7c1"/>${at(344, 180, text("LEX", 38, BROWN))}${at(452, 190, coin("augustus"), 0.72)}${person("consul", 400, 390, 0.94)}${at(640, 300, church, 1.25)}${person("monk", 736, 390, 0.94)}
	${label(131, 44, "germanisch", "#fffdf6", GREEN, 36)}${label(400, 44, "römisch", "#fffdf6", RED, 40)}${label(669, 44, "christlich", "#fffdf6", BLUE, 40)}`,
};
const lm = placed("limes", -224, -171, 1.6);
const SEES: [id: string, name: string, lon: number, lat: number, x: number, y: number][] = [
	["reg", "Regensburg", 12.1, 49.02, 330, 50], ["pas", "Passau", 13.46, 48.57, 700, 130], ["fre", "Freising", 11.75, 48.4, 130, 180], ["sal", "Salzburg", 13.04, 47.8, 694, 270],
];
export const bishops: Picture = {
	label: "Karte von Bayern mit vier Punkten: Regensburg, Passau, Freising und Salzburg",
	art: `<rect width="800" height="400" fill="#dbe4d8"/><clipPath id="ch-by"><rect width="600" height="400"/></clipPath><g clip-path="url(#ch-by)">${lm.put(`${land(shapes("limes", "countries"), "#e4dcc8", "#e4dcc8", 1.5)}${land(shapes("limes", "states"), "#eee6d2", "#eee6d2", 1.5)}${land(shapes("limes", "states", (id) => id === "Bayern"), "#ffe39a", "#a87a1c", 2)}${land(shapes("limes", "lakes"), "#3f8fce")}${stream(shapes("limes", "rivers"), 5)}`)}</g>
	${SEES.map(([, , lon, lat]) => at(...lm.on(lon, lat), `<circle r="17" fill="#fffdf6" stroke="${BLUE}" stroke-width="4"/><path d="M0-10V10M-7-3H7" stroke="${BLUE}" stroke-width="4"/>`)).join("")}
	${SEES.map(([id, name, lon, lat, x, y]) => when(id, `<path d="M${x} ${y}L${lm.on(lon, lat).join(" ")}" stroke="${INK}" stroke-width="3"/>${at(...lm.on(lon, lat), `<circle r="17" fill="${BLUE}" stroke="#fff" stroke-width="4"/><path d="M0-10V10M-7-3H7" stroke="#fff" stroke-width="4"/>`)}${label(x, y, name, "#fffdf6", BLUE, 36)}`)).join("")}${when("739", label(130, 366, "739 n. Chr.", "#fffdf6", INK, 40))}`,
};

/* ---------- Charles ---------- */
export const coronation: Picture = {
	label: "Weihnachten 800 in der Peterskirche: Der Papst hält eine Krone über den knienden Karl, links stehen fränkische Krieger, rechts Römer, hinten ein Altar mit Kerzen",
	art: `<rect width="800" height="400" fill="#e8d6ae"/><path d="M0 0H800V40H0Z" fill="#a8703c"/>${many(8, (i) => `<path d="M${30 + i * 106} 40V290" stroke="#fbf3dd" stroke-width="26"/><path d="M${14 + i * 106} 40H${46 + i * 106}V54H${14 + i * 106}Z" fill="#e0a92e"/>`)}<path d="M290 290V130A110 110 0 0 1 510 130V290Z" fill="#c98f1e"/><path d="M308 290V134A92 92 0 0 1 492 134V290Z" fill="#7a3a32"/><path d="M0 290H800V400H0Z" fill="#b99a6a"/><path d="M200 300H600V312H200Z" fill="#8a2a26"/>
	${at(400, 294, `<path d="M-70 0V-50H70V0Z" fill="#fffdf6"/><path d="M-70-50H70V-40H-70Z" fill="#e0a92e"/><path d="M0-52V-104M-20-86H20" stroke="#e0a92e" stroke-width="9"/>${[-52, 52].map((x) => `<path d="M${x - 5}-50V-84H${x + 5}V-50Z" fill="#fff6df"/><path class="flame" d="M${x}-86C${x - 9}-96 ${x - 3}-108 ${x}-114 ${x + 3}-108 ${x + 9}-96 ${x}-86Z" fill="#f28a22"/>`).join("")}`)}
	${person("frank", 60, 386, 0.98)}${person("frank", 156, 378, 0.92)}${person("matron", 660, 380, 0.92)}${person("father", 750, 386, 0.98)}${person("charles", 350, 392, 1.02, { seated: true, bareheaded: true })}${person("pope", 500, 390, 1.12, { left: [-46, -132, -92, -176] })}${at(366, 178, crown, 0.86)}
	${([["papst", 640, 116, "Papst Leo III."], ["krone", 300, 124, "Krone"], ["karl", 270, 222, "Karl"], ["franken", 110, 172, "Franken"], ["roemer", 706, 176, "Römer"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}`,
};
const K: [number, number, number] = [60, -96, 1.55];
const kr = placed("rome", ...K);
const karl = lands("ch-karl", kr, ...K, "rome", "countries");
const REALM: Point[][] = [[[-1.9, 43.2], [-1.4, 46], [-2, 47.6], [-1.6, 48.8], [1.6, 51], [4, 52.8], [8, 54], [10.4, 54], [11.4, 52.6], [12.4, 50.6], [13.6, 48.8], [16.4, 48], [15.6, 46.4], [13.6, 45.4], [12.4, 44.4], [13.8, 42.6], [12.2, 41.4], [9.6, 43.6], [7.3, 43.5], [3.2, 42.4], [1, 41.4], [-0.6, 42.4]]];
/** Look pfalz: the journeys of the court. */
export const charlesMap: Picture = {
	label: "Karte des Reichs Karls des Großen von den Pyrenäen bis zur Elbe und bis Rom, mit Orten, zwischen denen der Hof reiste",
	art: `${karl.defs}<rect width="800" height="400" fill="${SEA}"/>${kr.put(land(shapes("rome", "countries"), SOIL, SOIL, 0.8))}${karl.area(REALM, "#e0a24a")}${dot(kr, 12.5, 41.9)}${label(kr.on(12.5, 41.9)[0] + 62, kr.on(12.5, 41.9)[1] + 6, "Rom", "#fffdf6", RED, 37)}${dot(kr, 6.08, 50.78, RED, 11)}${label(kr.on(6.08, 50.78)[0] - 86, kr.on(6.08, 50.78)[1] + 2, "Aachen", "#fffdf6", INK, 37)}
	${when("pfalz", `<path d="M${([[6.08, 50.78], [8.08, 49.97], [12.1, 49.02], [8.68, 50.11], [8.75, 51.72], [6.08, 50.78]] as Point[]).map(([lon, lat]) => kr.on(lon, lat).join(" ")).join("L")}" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="11 8"/>${([[8.08, 49.97], [12.1, 49.02], [8.75, 51.72]] as Point[]).map(([lon, lat]) => dot(kr, lon, lat, BLUE)).join("")}${at(690, 190, horse(), 0.95)}`)}${label(320, 33, "Nordsee", "#fffdf6", BLUE, 35)}`,
};
/** Look a or k: what the two emperors lean on; q0 to q3: which question. */
export const twoEmperors: Picture = {
	label: "Links Augustus, rechts Karl der Große; zwischen ihnen je nach Frage Soldaten und Geld, Rom und die Reise, Tempel und Kirche oder die Krone",
	art: `<path d="M0 0H396V400H0Z" fill="#f3e2cc"/><path d="M404 0H800V400H404Z" fill="#dce6f2"/><path d="M0 330H396V400H0ZM404 330H800V400H404Z" fill="#c4b08a"/>${person("augustus", 100, 388, 1.14)}${person("charles", 700, 388, 1.14)}
	${when("q0", `${person("legionary", 220, 384, 0.8)}${person("legionary", 296, 384, 0.8)}${at(350, 372, coin("augustus"), 0.62)}${person("frank", 480, 384, 0.8, { right: [40, -116, 34, -150] })}${person("frank", 574, 384, 0.8, { right: [40, -116, 34, -150] })}`)}
	${when("q1", `${at(228, 340, insula(4), 0.72)}${at(326, 340, insula(3), 0.72)}${at(476, 334, tent, 0.7)}${at(560, 386, horse(), 0.95)}`)}
	${when("q2", `${at(276, 340, temple(), 0.86)}${at(540, 350, church, 1.2)}`)}
	${when("q3", `${at(282, 250, '<path d="M-44-44L44 44M44-44L-44 44" stroke="#b8332a" stroke-width="13" stroke-linecap="round"/>')}${at(282, 250, crown, 0.9)}${person("pope", 520, 386, 0.94, { right: [44, -122, 62, -150] })}${at(592, 210, crown, 0.8)}`)}
	${label(110, 44, "Augustus", "#fffdf6", RED, 40)}${label(690, 44, "Karl", "#fffdf6", BLUE, 40)}`,
};
export const saxons: Picture = {
	label: "Ein fränkischer Krieger drängt sächsische Dorfbewohner zu einem Fluss, in dem ein Mönch mit einem Kreuz steht",
	art: `${outdoor("#b9c4cc", "#e6e2d2", "#9cb078", "#86a062")}${at(120, 60, cloud("#e3e6ea"), 1.1)}${at(690, 256, tree(), 1)}${at(60, 264, tree("#4f8a48"), 0.9)}<path d="M430 400C450 330 560 300 800 296V400Z" fill="#5a9fce"/><path d="M560 350q18-10 36 0t36 0" stroke="#cfe6f2" stroke-width="5" fill="none"/>${person("monk", 640, 384, 1.06, { left: [-42, -112, -52, -150], holds: '<path d="M-52-150V-206M-72-188H-32" stroke="#8a5a32" stroke-width="8"/>' })}${person("farmer", 400, 386, 0.98, { mood: "worried" })}${person("goth", 310, 388, 0.98, { mood: "angry" })}${person("frank", 170, 388, 1.1, { mood: "angry", right: [44, -112, 74, -118] })}`,
};
export const abbey: Picture = {
	label: "In einem Kloster schreibt ein Mönch, Kinder schauen auf ein großes Blatt mit Kleinbuchstaben",
	art: `${indoor("#e9dcc0", "#a88a62")}<path d="M70 80H330V250H70Z" fill="#f6e7c1" stroke="#b59a5a" stroke-width="6"/>${at(200, 140, text("abcdefg", 62, BROWN))}${at(200, 208, text("klar lesbar", 40, INK))}${at(610, 392, table(260, "#a8703c", 104))}${at(620, 292, openBook(), 0.9)}${person("monk", 470, 390, 1.04, { right: [44, -108, 74, -112] })}${person("slave", 270, 394, 0.8)}${person("father", 360, 394, 0.8)}`,
};

const cart = `<path d="M-90-58H80L70-20H-80Z" fill="#8a5a32"/><path d="M-90-58C-70-130 60-130 80-58Z" fill="#efe0bc" stroke="#cbb686" stroke-width="4"/>${[-50, 44].map((x) => `<circle cx="${x}" cy="-22" r="26" fill="#e6d2a0" stroke="#5c3d22" stroke-width="8"/><path d="M${x}-44V0M${x - 22}-22H${x + 22}" stroke="#5c3d22" stroke-width="5"/>`).join("")}<path d="M80-34H130" stroke="#5c3d22" stroke-width="8"/>`;
/** Mixed groups on the move, not a whole people. */
export const trek: Picture = {
	label: "Krieger, Frauen, Kinder und ein Planwagen mit Pferd ziehen gemeinsam über Land",
	art: `${outdoor("#b7d3e2", "#f0ead6", "#b9c78a", "#a3b873")}${at(660, 70, cloud("#ffffff"), 1.1)}${at(60, 262, tree(), 0.9)}${at(726, 258, tree("#4f8a48"), 0.8)}${at(236, 384, cart, 1.2)}${at(466, 384, horse(), 1.2)}${person("goth", 610, 386, 1.06)}${person("frank", 700, 380, 0.98)}${person("christian", 58, 388, 0.98)}${person("farmer", 356, 392, 0.6)}${person("celt", 546, 392, 0.7)}`,
};
const suitcase = '<path d="M-24 0V-40H24V0Z" fill="#3f7fb5"/><path d="M-11-40V-54H11V-40" stroke="#2a5a86" stroke-width="6" fill="none"/><path d="M-24-20H24" stroke="#2a5a86" stroke-width="5"/>';
/** People who come to a new country today. */
export const arrival: Picture = {
	label: "Ein Bahnhof heute: Eine Familie mit Koffern steht an einem Schalter, eine Frau gibt ihr ein Blatt",
	art: `<rect width="800" height="400" fill="#dfe9f0"/><path d="M0 0H800V54H0Z" fill="#6b7f92"/><path d="M0 320H800V400H0Z" fill="#b9c2ca"/><path d="M30 100H400V286H30Z" fill="#d2423a"/><path d="M56 128H138V206H56ZM162 128H244V206H162ZM268 128H350V206H268Z" fill="#dff0f8"/><path d="M30 236H400V250H30Z" fill="#fffdf6"/><path d="M20 286H410V300H20Z" fill="#4a5661"/><path d="M560 90H780V250H560Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="7"/>${at(670, 126, text("Anmeldung", 37))}${person("nurse", 672, 376, 1)}<path d="M556 284H786V390H556Z" fill="#8fa5b8"/><path d="M546 272H796V290H546Z" fill="#5b7288"/>${person("worker", 330, 388, 1.08)}${person("grandma", 440, 388, 0.96)}${person("pupil", 236, 390, 0.82)}${at(150, 388, suitcase, 1.2)}${at(514, 390, suitcase, 1)}`,
};
