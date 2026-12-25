// Lernbereich 5: Germany and Bavaria on the map, the cut from the coast to
// the Alps, two maps laid over each other, and two protected landscapes.
import { DISTRICTS, ILLER, LANDSCAPES } from "../../data/sketches";
import type { LonLat } from "../../data/sketches";
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, pathOf, placed, shapes, stream, upperRhine } from "./maps";
import { at, type Picture, when } from "./picture";
import { cloud, sun, text } from "./props";

/* ---------- 1 Germany ---------- */
const de = placed("germany", 250, 2, 0.752);
export const onGermany = (lon: number, lat: number): [number, number] => de.on(lon, lat);
const FRAME = (id: string, inside: string): string =>
	`<rect width="800" height="400" fill="#dcebf3"/><clipPath id="${id}"><rect x="250" y="2" width="316" height="396" rx="10"/></clipPath><g clip-path="url(#${id})"><rect x="250" width="316" height="400" fill="#a8d3ea"/>${inside}</g>`;
const SHADES = ["#b7d99a", "#f3d58a", "#e8b49a", "#c7c0e6", "#a9d6cf"];
/** Colours so that neighbours differ. */
const STATES: [name: string, shade: number, seat: string, lon: number, lat: number][] = [
	["Schleswig-Holstein", 1, "Kiel", 10.12, 54.32],
	["Mecklenburg-Vorpommern", 2, "Schwerin", 11.42, 53.63],
	["Hamburg", 3, "Hamburg", 9.99, 53.55],
	["Bremen", 3, "Bremen", 8.8, 53.08],
	["Niedersachsen", 0, "Hannover", 9.73, 52.37],
	["Berlin", 2, "Berlin", 13.4, 52.52],
	["Brandenburg", 4, "Potsdam", 13.06, 52.4],
	["Sachsen-Anhalt", 3, "Magdeburg", 11.63, 52.13],
	["Nordrhein-Westfalen", 1, "Düsseldorf", 6.78, 51.23],
	["Hessen", 2, "Wiesbaden", 8.24, 50.08],
	["Thüringen", 1, "Erfurt", 11.03, 50.98],
	["Sachsen", 2, "Dresden", 13.74, 51.05],
	["Rheinland-Pfalz", 4, "Mainz", 8.27, 50],
	["Saarland", 0, "Saarbrücken", 6.99, 49.23],
	["Baden-Württemberg", 0, "Stuttgart", 9.18, 48.78],
	["Bayern", 3, "München", 11.58, 48.14],
];
const state = (name: string): string => shapes("germany", "states", (id) => id === name);
const grey = land(shapes("germany", "countries"), "#e4dcc8", "#a89c80", 2);
const dot = (r: number, colour: string): string => `<circle r="${r}" fill="${colour}" stroke="#fff" stroke-width="3"/>`;
/** The journey from the federal capital to the capital of Bavaria. */
export const TRIP: [place: string, state: string, lon: number, lat: number][] = [
	["Berlin", "Berlin", 13.4, 52.52],
	["Halle", "Sachsen-Anhalt", 11.97, 51.48],
	["Erfurt", "Thüringen", 11.03, 50.98],
	["Nürnberg", "Bayern", 11.08, 49.45],
	["München", "Bayern", 11.58, 48.14],
];
const train = `<path d="M-24-13H14C24-13 30-4 32 8H-24Z" fill="#fffdf6" stroke="${INK}" stroke-width="4"/><path d="M-24-1H30L31 4H-24Z" fill="${RED}"/><path d="M-18-9H-8V-3H-18ZM-4-9H6V-3H-4Z" fill="#5f86a4"/>`;
const line = (points: LonLat[]): string => `M${points.map(([lon, lat]) => de.on(lon, lat).join(" ")).join("L")}`;
export const germany: Picture = {
	label: "Karte von Deutschland mit 16 verschiedenfarbigen Ländern, der Nordsee, der Ostsee und einer Zugfahrt von Berlin nach München",
	art: `${FRAME("de-f", de.put(`${grey}${STATES.map(([name, shade]) => land(state(name), SHADES[shade], "#fffdf6", 2.5)).join("")}${TRIP.map(([, name], i) => when(`${i}`, land(state(name), "#ffb02e", "#fffdf6", 3))).join("")}${when("natur", `${land(shapes("germany", "states"), "#cfe0ac")}${stream(shapes("germany", "rivers") + upperRhine, 6)}`)}`))}
	${when("0 1 2 3 4", `<path d="${line(TRIP.map(([, , lon, lat]) => [lon, lat]))}" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="4 9" stroke-linecap="round"/>${TRIP.map(([, , lon, lat]) => at(...de.on(lon, lat), dot(8, RED))).join("")}`)}
	${TRIP.map(([, , lon, lat], i) => when(`${i}`, at(de.on(lon, lat)[0], de.on(lon, lat)[1] - 16, train))).join("")}
	${when("0 1 2 3 4", `<path d="M200 60L290 62" stroke="${INK}" stroke-width="4"/>${label(120, 60, "Nordsee", "#fffdf6", BLUE, 38)}<path d="M608 40L478 34" stroke="${INK}" stroke-width="4"/>${label(680, 40, "Ostsee", "#fffdf6", BLUE, 38)}`)}
	${TRIP.map(([place, name], i) => when(`${i}`, `${label(676, 180, place, "#ffe08a", INK, 40)}${place === name ? "" : label(122, 330, name, "#ffb02e", INK, 36)}`)).join("")}
	${when("laender", `${STATES.map(([, , , lon, lat]) => at(...de.on(lon, lat), dot(6, INK))).join("")}${at(...de.on(13.4, 52.52), dot(10, RED))}<path d="M612 130L${de.on(13.4, 52.52).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(122, 200, "16 Länder", "#fffdf6", INK, 40)}${label(680, 130, "Berlin", "#fffdf6", RED, 38)}<path d="M604 310L500 320" stroke="${INK}" stroke-width="4"/>${label(680, 310, "Bayern", "#c7c0e6", INK, 38)}`)}
	${when("natur", `${label(122, 200, "Natur", "#fffdf6", GREEN, 40)}${label(680, 200, "ohne Grenzen", "#fffdf6", BLUE, 36)}`)}`,
};
/** The bare map with dots, for finding places. */
export const FIND: Record<string, LonLat> = { berlin: [13.4, 52.52], muenchen: [11.58, 48.14], hamburg: [9.99, 53.55], bayern: [11.9, 49.35], nordsee: [7, 54.3], ostsee: [12.6, 54.85] };
export const blank: Picture = {
	label: "Karte von Deutschland mit 16 Ländern und drei Punkten, noch ohne Namen",
	art: `${FRAME("de-b", de.put(`${grey}${STATES.map(([name, shade]) => land(state(name), SHADES[shade], "#fffdf6", 2.5)).join("")}`))}${(["berlin", "muenchen", "hamburg"] as const).map((id) => at(...de.on(...FIND[id]), dot(11, RED))).join("")}${at(130, 110, `<path d="M0-76L26 12 0-8-26 12Z" fill="${RED}"/>${at(0, 48, text("N", 46))}`)}`,
};

/* ---------- 2 Bavaria ---------- */
const by = placed("bavaria", 196, 4, 0.862);
export const onBavaria = (lon: number, lat: number): [number, number] => by.on(lon, lat);
const bayern = shapes("bavaria", "states", (id) => id === "Bayern");
const TINTS = ["#f3b7a0", "#f3d58a", "#b9dba0", "#c7c0e6", "#a9d6cf", "#a8cdec", "#eec3dc"];
/** A place inside each district for its name and for tapping. */
export const MIDDLE: Record<string, LonLat> = { ufr: [9.98, 50.03], ofr: [11.2, 50.02], mfr: [10.75, 49.36], opf: [12.05, 49.42], ndb: [12.75, 48.72], obb: [11.75, 47.95], schw: [10.45, 48.2] };
const zugspitze = '<path d="M-26 14L-6-16 4-4 14-18 32 14Z" fill="#7b8794"/><path d="M-6-16L-13-5-4-8 4-4ZM14-18L7-6 15-9 21-6Z" fill="#fff"/>';
const districts = DISTRICTS.map(([, , , , , ring], i) => `<path d="${pathOf("bavaria", ring, true)}" fill="${TINTS[i]}" stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"/>`).join("");
const around = `${land(shapes("bavaria", "countries"), "#e4dcc8", "#a89c80", 2)}${land(shapes("bavaria", "states"), "#eee6d2", "#b7ab90", 2)}`;
const byFrame = (id: string, inside: string): string =>
	`<rect width="800" height="400" fill="#dfe8d8"/><clipPath id="${id}"><rect x="196" y="4" width="396" height="392" rx="10"/></clipPath><g clip-path="url(#${id})">${by.put(`${around}<clipPath id="${id}-in"><path d="${bayern}"/></clipPath><g clip-path="url(#${id}-in)">${inside}</g><path d="${bayern}" fill="none" stroke="#a87a1c" stroke-width="4"/>`)}</g>`;
const WATERS: Record<string, string[]> = { donau: ["Donau", "Danube"], main: ["Main"], isar: ["Isar"], inn: ["Inn"], lech: ["Lech"] };
export const river = (id: string): string =>
	id === "iller" ? pathOf("bavaria", ILLER) : shapes("bavaria", "rivers", (r) => WATERS[id].includes(r));
export const bavaria: Picture = {
	label: "Karte von Bayern mit sieben verschiedenfarbigen Regierungsbezirken und ihren Regierungssitzen",
	art: `${byFrame("by-a", `${districts}${DISTRICTS.map(([, , , , , ring], i) => when(`${i + 1}`, `<path d="${pathOf("bavaria", ring, true)}" fill="#ffb02e" stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"/>`)).join("")}${land(shapes("bavaria", "lakes"), "#3f8fce")}${stream(shapes("bavaria", "rivers") + pathOf("bavaria", ILLER), 5, "#4f9fd0")}`)}
	${DISTRICTS.map(([, , , lon, lat]) => at(...by.on(lon, lat), dot(9, INK))).join("")}
	${DISTRICTS.map(([, name, seat, lon, lat], i) => {
		const [x, y] = by.on(lon, lat);
		const left = lon < 11;
		return when(`${i + 1}`, `<path d="M${left ? 116 : 690} ${y}H${x}" stroke="${INK}" stroke-width="4"/>${at(x, y, dot(12, RED))}${label(left ? 104 : 690, y, seat, "#fffdf6", RED, 35)}${label(left ? 116 : 670, y > 200 ? y - 66 : y + 66, name, "#ffb02e", INK, 35)}`);
	}).join("")}`,
};
/** The seven districts without words, and the rivers alone. */
export const seven: Picture = {
	label: "Karte von Bayern mit sieben verschiedenfarbigen Bezirken, noch ohne Namen",
	art: `${byFrame("by-b", `${districts}${stream(shapes("bavaria", "rivers"), 4, "#4f9fd0")}`)}${DISTRICTS.map(([, , , lon, lat]) => at(...by.on(lon, lat), dot(8, INK))).join("")}`,
};
const RIVER_NAMES: [id: string, name: string, x: number, y: number, lon: number, lat: number][] = [
	["main", "Main", 90, 60, 9.75, 49.78],
	["donau", "Donau", 700, 60, 12.7, 48.87],
	["iller", "Iller", 90, 330, 10.12, 48],
	["lech", "Lech", 90, 250, 10.88, 48.2],
	["isar", "Isar", 700, 180, 12.35, 48.6],
	["inn", "Inn", 700, 330, 12.3, 48.2],
];
export const rivers: Picture = {
	label: "Karte von Bayern mit blauen Flüssen, vier Städten und der Zugspitze",
	art: `${byFrame("by-c", `<rect width="800" height="800" fill="#ffe9b0"/><path d="${pathOf("bavaria", [[8, 51], [15, 51], [15, 46], [8, 46]], true)}" fill="#ffe9b0"/>${land(shapes("bavaria", "lakes"), "#3f8fce")}${stream(shapes("bavaria", "rivers") + pathOf("bavaria", ILLER), 8, "#2f7fc8")}`)}${at(...by.on(10.99, 47.42), zugspitze)}
	${([["Würzburg", 9.93, 49.79], ["Regensburg", 12.1, 49.02], ["München", 11.58, 48.14], ["Augsburg", 10.9, 48.37]] as const).map(([, lon, lat]) => at(...by.on(lon, lat), dot(9, INK))).join("")}
	${when("namen", RIVER_NAMES.map(([, name, x, y, lon, lat]) => `<path d="M${x} ${y}L${by.on(lon, lat).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(x, y, name, "#fffdf6", BLUE, 36)}`).join(""))}`,
};
/** Five levels, each inside the next. */
export const levels: Picture = {
	label: "Fünf ineinanderliegende Rahmen: Gemeinde, Landkreis, Regierungsbezirk, Bayern, Deutschland",
	art: `<rect width="800" height="400" fill="#e6eef6"/>${(
		[
			["Deutschland", 780, 380, "#c7c0e6"],
			["Bayern", 660, 312, "#a8cdec"],
			["Regierungsbezirk", 540, 244, "#b9dba0"],
			["Landkreis", 420, 176, "#f3d58a"],
			["Gemeinde", 300, 108, "#f3b7a0"],
		] as const
	)
		.map(([name, w, h, colour]) => `<rect x="${400 - w / 2}" y="${390 - h}" width="${w}" height="${h}" rx="20" fill="${colour}" stroke="#fffdf6" stroke-width="5"/>${at(400, 390 - h + 34, text(name, 38))}`)
		.join("")}${at(400, 374, '<path d="M-20 0V-22H20V0Z" fill="#fffdf6"/><path d="M-26-20L0-42 26-20Z" fill="#b5473a"/>', 0.9)}`,
};

/* ---------- 3 from the coast to the Alps ---------- */
const spruce = '<path d="M0-34L13 0H-13Z" fill="#2f6a34"/>';
const mill = (h: number): string =>
	`<path d="M-3 0L-1-${h}H1L3 0Z" fill="#fff"/><g fill="#fff"><path d="M0-${h}L4-${h + 36}-3-${h + 26}ZM0-${h}L32-${h - 16} 22-${h - 19}ZM0-${h}L-32-${h - 16}-20-${h - 12}Z"/></g>`;
export const STATIONS: [name: string, land: string, x: number, y: number][] = [
	["Hamburg", "Tiefland", 120, 316],
	["Harz", "Mittelgebirge", 292, 224],
	["München", "Alpenvorland", 560, 292],
	["Zugspitze", "Alpen", 712, 104],
];
const walker = at(0, 0, figure("malin"), 0.42);
export const relief: Picture = {
	label: "Schnitt durch Deutschland von der Nordsee links bis zu den Alpen rechts: flaches Land, bewaldete Berge mit Tälern, Hügel mit See, steile Schneegipfel",
	art: `<defs><linearGradient id="rel" x2="0" y2="1"><stop stop-color="#a8d6ee"/><stop offset="1" stop-color="#eaf5f8"/></linearGradient></defs><rect width="800" height="400" fill="url(#rel)"/>${sun(60, 60, 26)}${at(430, 66, cloud(), 0.8)}
	${([[0, 232], [232, 226], [458, 162], [620, 180]] as const).map(([x, w], i) => when(`${i}`, `<rect x="${x}" width="${w}" height="400" fill="#fff6c8" opacity=".6"/>`)).join("")}
	<path d="M592 330L650 170 676 206 712 104 748 190 772 160 800 210V340Z" fill="#8a94a4"/><path d="M650 170L636 208 652 200 662 212 676 206ZM712 104L690 164 706 156 718 172 732 160 742 176 748 190ZM772 160L760 180 776 184 800 210Z" fill="#fff"/>
	<path d="M210 330C240 270 262 226 300 224S344 262 366 246 402 200 430 226 456 300 480 330Z" fill="#5f8f4a"/>${[250, 344, 386, 414, 440].map((x, i) => at(x, [300, 276, 268, 236, 282][i], spruce, 1.1)).join("")}
	<path d="M456 330C480 300 500 296 524 306S566 284 592 300 610 316 624 330Z" fill="#9cc56f"/><path d="M0 312H40L62 296 92 318H232C330 330 480 322 620 324S760 318 800 314V400H0Z" fill="#8cc073"/><path d="M0 318H36V400H0Z" fill="#3f8fce"/>${at(176, 322, mill(66))}${at(214, 322, mill(50))}<ellipse cx="506" cy="336" rx="42" ry="8" fill="#3f8fce"/>
	${STATIONS.map(([place, name, x, y], i) => when(`${i}`, `${at(x, y, walker)}${label([130, 350, 540, 690][i], 366, name, "#fffdf6", [GREEN, "#7d4520", BROWN, "#33668f"][i], 38)}${label([130, 330, 500, 560][i], [150, 80, 150, 60][i], place, "#ffe08a", INK, 38)}`)).join("")}`,
};
const LAND_TINT = { tief: "#9fce86", mittel: "#d2b98a", vor: "#f3e08a", alpen: "#b9c4d8" } as const;
/** Points inside each landscape on the map of Germany. */
export const REGIONS: Record<string, LonLat> = { tief: [10.3, 52.95], mittel: [9.6, 50.6], vor: [11.9, 48.35], alpen: [10.95, 47.5] };
export const landscapes: Picture = {
	label: "Karte von Deutschland in vier Farben von Norden nach Süden: grün, braun, gelb und ganz unten ein schmaler grauer Streifen",
	art: `${FRAME("de-l", de.put(`${grey}<clipPath id="de-in"><path d="${shapes("germany", "states")}"/></clipPath><g clip-path="url(#de-in)">${LANDSCAPES.map(([id, , edge]) => `<path d="${pathOf("germany", [...edge, [16, 46.5], [5, 46.5]], true)}" fill="${LAND_TINT[id as keyof typeof LAND_TINT]}" stroke="#fffdf6" stroke-width="3"/>`).join("")}</g><path d="${shapes("germany", "states")}" fill="none"/>`))}
	${when("namen", `<path d="M206 90L${de.on(9, 53).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(120, 90, "Tiefland", "#9fce86", INK, 38)}<path d="M548 200L${de.on(10.8, 50.5).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(676, 200, "Mittelgebirge", "#e4cfa4", INK, 36)}<path d="M244 316L${de.on(10.4, 48.1).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(126, 316, "Alpenvorland", "#f3e08a", INK, 36)}<path d="M612 364L${de.on(11.2, 47.5).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(680, 364, "Alpen", "#d3dbe8", INK, 38)}`)}`,
};

/* ---------- 4 two maps, one country ---------- */
const flats = `<path d="M-20 12V-14H-8V12ZM-6 12V-26H7V12ZM9 12V-8H21V12Z" fill="${RED}" stroke="#fffdf6" stroke-width="2.500"/>`;
const wheat = '<circle r="21" fill="#ffd24a" stroke="#fffdf6" stroke-width="3"/><path d="M0 15V-13M0-5C-8-7-9-12-9-15-3-14 0-11 0-5ZM0-5C8-7 9-12 9-15 3-14 0-11 0-5ZM0 5C-8 3-9-2-9-5-3-4 0-1 0 5ZM0 5C8 3 9-2 9-5 3-4 0-1 0 5Z" fill="#8a5200" stroke="#8a5200" stroke-width="2.500"/>';
const cattle = '<circle r="21" fill="#79b765" stroke="#fffdf6" stroke-width="3"/><path d="M-9-10L-15-15M9-10L15-15" stroke="#2a2430" stroke-width="4" stroke-linecap="round"/><path d="M-10-11H10L7 9C5 15-5 15-7 9Z" fill="#fffdf6"/><path d="M-6 6H6V12H-6Z" fill="#e9a08c"/><circle cx="-4" cy="-3" r="2" fill="#2a2430"/><circle cx="4" cy="-3" r="2" fill="#2a2430"/>';
export const URBAN: [name: string, lon: number, lat: number][] = [["Ruhrgebiet", 7.2, 51.5], ["Hamburg", 9.99, 53.55], ["Berlin", 13.4, 52.52], ["Rhein-Main", 8.6, 50.1], ["Stuttgart", 9.18, 48.78], ["München", 11.58, 48.14]];
export const FARMED: [name: string, kind: "wheat" | "cattle", lon: number, lat: number][] = [["Magdeburger Börde", "wheat", 11.3, 52.05], ["Gäuboden", "wheat", 12.75, 48.85], ["Nordseeküste", "cattle", 8, 53.45], ["Allgäu", "cattle", 10.35, 47.72]];
const legend = (y: number, sign: string, words: string): string => `${at(620, y, sign)}${at(714, y, text(words, 35))}`;
export const themes: Picture = {
	label: "Karte von Deutschland mit zwei Themen zum Einschalten: rote Häuser für Stadtregionen, gelbe Ähren für Ackerbau und grüne Kühe für Viehweiden",
	art: `${FRAME("de-t", de.put(`${grey}${land(shapes("germany", "states"), "#f1ecdc", "#cfc6ae", 2)}${stream(shapes("germany", "rivers") + upperRhine, 3)}`))}<rect x="578" y="60" width="216" height="290" rx="14" fill="#fffdf6"/>${at(686, 104, text("Legende", 38))}
	${when("s1", `${URBAN.map(([, lon, lat]) => at(...de.on(lon, lat), flats)).join("")}${legend(156, flats, "Stadt").replace("714", "700")}`)}${when("l1", `${FARMED.map(([, kind, lon, lat]) => at(...de.on(lon, lat), kind === "wheat" ? wheat : cattle)).join("")}${legend(222, wheat, "Acker").replace("714", "704")}${legend(290, cattle, "Weide").replace("714", "704")}`)}
	${when("s1+l0", `<path d="M212 170L${de.on(6.7, 51.5).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(116, 170, "Ruhrgebiet", "#fffdf6", RED, 36)}<path d="M192 330L${de.on(11.2, 48.14).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(110, 330, "München", "#fffdf6", RED, 36)}`)}
	${when("s0+l1", `<path d="M232 160L${de.on(10.9, 52.1).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(122, 150, "Magdeburger", "#fffdf6", BROWN, 35)}${label(122, 206, "Börde", "#fffdf6", BROWN, 35)}<path d="M176 340L${de.on(9.95, 47.75).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(110, 340, "Allgäu", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- 5 protected landscapes ---------- */
const spruces = (n: number, colour: string, s: number): string =>
	Array.from({ length: n }, (_, i) => at(30 + ((i * 113) % 760), 236 + ((i * 37) % 40), `<path d="M-4 0V-14H4V0Z" fill="#6b4a2a"/><path d="M0-110L22-62H12L30-14H-30L-12-62H-22Z" fill="${colour}"/>`, s)).join("");
const dead = '<path d="M-5 0L-2-120 3-120 6 0Z" fill="#9a8f84"/><path d="M-1-92L-20-106M2-74L22-90M-2-56L-24-66M3-40L20-50" stroke="#9a8f84" stroke-width="5" stroke-linecap="round"/>';
const log = '<path d="M-110 0C-116-16-104-26-94-26H96C106-26 112-12 106 0Z" fill="#8a7460"/><ellipse cx="100" cy="-13" rx="12" ry="13" fill="#c9b49a"/><path d="M-80-18H40M-60-8H70" stroke="#6b5846" stroke-width="4"/><path d="M-70-26C-60-38-40-38-34-26ZM20-26C26-34 44-34 50-26Z" fill="#7fae5a"/>';
const sapling = '<path d="M-2 0V-8H2V0Z" fill="#6b4a2a"/><path d="M0-52L16-22H9L22-6H-22L-9-22H-16Z" fill="#5fa84c"/>';
const pecker = '<path d="M-12 0C-16-22-4-40 8-40 18-40 20-28 14-18L4 4Z" fill="#2a2430"/><path d="M-2-38C2-48 14-46 14-38Z" fill="#c23a2b"/><path d="M16-32L32-34 17-27Z" fill="#8a94a0"/><circle cx="10" cy="-32" r="3" fill="#fff"/><path d="M-6-18C-2-24 4-20 2-8Z" fill="#fff"/>';
const seal = '<path d="M-56 0C-60-24-20-34 14-26 34-22 44-36 58-34 72-32 74-16 62-10 50-2 30 0 10 0ZM-56 0L-78-14-70 4Z" fill="#7d8792"/><circle cx="60" cy="-25" r="3.500" fill="#1c1414"/><path d="M4-4L18 10 30-2Z" fill="#6b7480"/>';
const bird = '<path d="M-20-24C-14-38 12-36 20-24 12-12-10-12-20-24Z" fill="#fff"/><path d="M-20-24C-10-40 8-38 14-30 2-26-8-22-20-24Z" fill="#2a2430"/><circle cx="22" cy="-32" r="9" fill="#2a2430"/><path d="M30-32L54-28 30-27Z" fill="#e4572e"/><path d="M-4-14V0M6-14V0" stroke="#e4572e" stroke-width="4"/>';
const worm = '<path d="M-14 0q7-13 14 0t14 0M-8-6q7-13 14 0" stroke="#6b5136" stroke-width="6" fill="none" stroke-linecap="round"/>';
export const parks: Picture = {
	label: "Zwei Nationalparks zum Umschalten: ein Bergwald mit toten und jungen Bäumen und das Wattenmeer bei Ebbe oder Flut",
	art: `${when("g0", `<defs><linearGradient id="wo" x2="0" y2="1"><stop stop-color="#b5dcea"/><stop offset="1" stop-color="#eaf4ec"/></linearGradient></defs><rect width="800" height="400" fill="url(#wo)"/>${sun(90, 62, 28)}<path d="M0 220Q200 130 420 190T800 160V400H0Z" fill="#8fb39a"/><path d="M0 262Q300 226 800 256V400H0Z" fill="#6f9a5a"/>`)}
	${when("g0+t0", `${spruces(7, "#3f7a48", 0.9)}${[150, 330, 470, 620].map((x, i) => at(x, 300 + (i % 2) * 20, dead, 1.1)).join("")}${at(300, 366, log)}${at(560, 380, log, 0.8)}`)}
	${when("g0+t1", `${spruces(9, "#3f7a48", 0.9)}${at(150, 306, dead, 1)}${at(620, 320, dead, 0.9)}${at(163, 240, pecker)}${[60, 230, 320, 400, 480, 560, 700, 760].map((x, i) => at(x, 316 + ((i * 23) % 40), sapling, 1.5)).join("")}${at(300, 372, log)}${at(330, 350, sapling, 1)}`)}
	${when("g1", `<defs><linearGradient id="wa" x2="0" y2="1"><stop stop-color="#a9d3ea"/><stop offset="1" stop-color="#eef6f8"/></linearGradient></defs><rect width="800" height="400" fill="url(#wa)"/>${sun(90, 62, 28)}${at(330, 60, cloud(), 0.8)}`)}
	${when("g1+t0", `<path d="M0 176H800V206H0Z" fill="#4a93bd"/><path d="M0 198C200 186 500 206 800 194V400H0Z" fill="#b3a180"/><path d="M0 268C160 250 260 300 420 280S640 250 800 280V296C640 270 560 300 420 300S160 272 0 288Z" fill="#7fa9b8"/><path d="M60 330q22-9 44 0t44 0M330 350q22-9 44 0t44 0M560 340q22-9 44 0t44 0M200 380q22-9 44 0t44 0" stroke="#8f7e5e" stroke-width="5" fill="none"/>${at(620, 236, seal, 1.1)}${at(480, 226, seal, 0.7)}${at(180, 330, bird, 1.2)}${at(280, 350, bird)}${at(420, 372, worm, 1.2)}${at(680, 370, worm, 1.2)}`)}
	${when("g1+t1", `<path d="M0 176H800V400H0Z" fill="#4a93bd"/><path d="M40 226q30-13 60 0t60 0 60 0M380 260q30-13 60 0t60 0 60 0M120 330q30-13 60 0t60 0 60 0M520 350q30-13 60 0t60 0 60 0" stroke="#cdeaf6" stroke-width="6" fill="none"/>${at(250, 262, '<path d="M-24 6C-22-22 22-22 24 6Z" fill="#7d8792"/><circle cx="-8" cy="-6" r="3.500" fill="#1c1414"/><circle cx="8" cy="-6" r="3.500" fill="#1c1414"/><circle cy="0" r="4" fill="#3a4048"/>', 1.2)}${at(640, 200, '<path d="M-60 0H60L46 30H-44Z" fill="#fffdf6"/><path d="M-60 0H60L56 9H-57Z" fill="#c23a2b"/><path d="M-24 0V-24H20V0Z" fill="#33668f"/>', 0.9)}<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M520 90q14-14 26 0q12-14 26 0M600 60q12-12 22 0q10-12 22 0M460 120q12-12 22 0q10-12 22 0"/></g>`)}
	${when("g0", label(630, 40, "Bayerischer Wald", "#fffdf6", GREEN, 36))}${when("g1", label(660, 40, "Wattenmeer", "#fffdf6", BLUE, 36))}${when("g0+t0", label(170, 134, "Totholz", "#fffdf6", BROWN, 38))}${when("g0+t1", label(330, 134, "junger Wald", "#fffdf6", GREEN, 38))}${when("g1+t0", label(110, 160, "Ebbe", "#fffdf6", BROWN, 38))}${when("g1+t1", label(110, 160, "Flut", "#fffdf6", BLUE, 38))}`,
};
export const PARKS: Record<string, LonLat> = { wald: [13.35, 48.98], watt: [8.35, 54.05] };
export const parkMap: Picture = {
	label: "Karte von Deutschland mit zwei Markierungen: eine an der Nordseeküste, eine ganz im Osten Bayerns",
	art: `${FRAME("de-p", de.put(`${grey}${land(shapes("germany", "states"), "#d9e4bc", "#fffdf6", 2.5)}${land(state("Bayern"), "#f3e08a", "#fffdf6", 2.5)}`))}${at(...de.on(...PARKS.watt), `<circle r="17" fill="${BLUE}" stroke="#fff" stroke-width="4"/><path d="M-10 0q5-7 10 0t10 0" stroke="#fff" stroke-width="4" fill="none"/>`)}${at(...de.on(...PARKS.wald), `<circle r="17" fill="${GREEN}" stroke="#fff" stroke-width="4"/><path d="M0-11L9 8H-9Z" fill="#fff"/>`)}
	${when("namen", `<path d="M216 80L${de.on(7.9, 54).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(120, 80, "Wattenmeer", "#fffdf6", BLUE, 36)}<path d="M590 280L${de.on(13.7, 48.9).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(690, 250, "Bayerischer", "#fffdf6", GREEN, 35)}${label(690, 306, "Wald", "#fffdf6", GREEN, 35)}`)}`,
};
