// The world on maps and on a globe: continents, lines and climate zones.
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { globeLand, globeLine, land, placed, shapes } from "./maps";
import { at, type Picture, when } from "./picture";
import { grass, sun, text, tree } from "./props";

const world = placed("world", 0, 11, 1);
const everyLand = shapes("world", "continents");
const sea = `<rect width="800" height="400" fill="#bfe0f0"/>`;

/* ---------- continents ---------- */
/** id of a find, name, map layer, colour, place of the marker. */
export const CONTINENTS: [id: string, name: string, layer: string, colour: string, lon: number, lat: number][] = [
	["sued", "Südamerika", "South America", "#e58f4a", -60, -12],
	["afrika", "Afrika", "Africa", "#e6b93e", 20, 6],
	["asien", "Asien", "Asia", "#d9647a", 92, 50],
	["europa", "Europa", "Europe", "#5b8fd6", 22, 51],
	["austral", "Australien und Ozeanien", "Oceania", "#9a72c9", 134, -25],
	["nord", "Nordamerika", "North America", "#5fa85c", -102, 47],
	["antarktis", "Antarktis", "Antarctica", "#f4f8fb", 40, -79],
];
/** Middle of a continent in the picture. */
export const onWorld = (lon: number, lat: number): [number, number] => world.on(lon, lat);
const equator = world.on(0, 0)[1];
const ocean = (lon: number, lat: number, value: string, w = 35): string => {
	const [x, y] = world.on(lon, lat);
	return at(x, y, text(value, w, "#1f5a86", 'font-style="italic"'));
};
export const continents: Picture = {
	label: "Weltkarte mit den sieben Kontinenten in sieben Farben und dem Äquator",
	art: `${sea}${world.put(land(everyLand, "#e9e2cf", "#a89c80", 0.8))}
	<path d="M0 ${equator}H800" stroke="${RED}" stroke-width="3" stroke-dasharray="12 8"/>
	${when("0", `${ocean(-140, -30, "Pazifik")}${ocean(-43, 32, "Atlantik")}${ocean(76, -38, "Indischer Ozean")}`)}
	${CONTINENTS.map(([id, , layer, colour]) => when(id, world.put(land(shapes("world", "continents", (l) => l === layer), colour, "#4a4438", 1)))).join("")}
	${when("weg", `<path d="M${world.on(11, 49).join(" ")}Q${world.on(82, 52).join(" ")} ${world.on(134, -25).join(" ")}" fill="none" stroke="#2a2430" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>`)}
	${when("ziel", `${at(...world.on(11, 49), `<circle r="13" fill="${RED}" stroke="#fff" stroke-width="4"/>`)}`)}`,
};

/* ---------- the globe that turns ---------- */
/** Longitude in front, and what can be seen there. */
export const TURNS: [lon: number, name: string][] = [
	[12, "Afrika und Europa"],
	[78, "Asien"],
	[134, "Australien"],
	[200, "Pazifik"],
	[262, "Nordamerika"],
	[304, "Südamerika"],
];
const R = 168;
const ringOf = (lat: number): [number, number][] => Array.from({ length: 73 }, (_, i) => [i * 5, lat]);
const stand = `<path d="M286 62A190 190 0 0 0 512 344" fill="none" stroke="#8a5a2b" stroke-width="14"/><path d="M400 384V368" stroke="#8a5a2b" stroke-width="16"/><path d="M320 392H480" stroke="#8a5a2b" stroke-width="16" stroke-linecap="round"/>`;
const onGlobe = (lon: number, lat: number, turn: number): string => globeLine(turn, R, [[lon, lat]]).slice(1);
export const globe: Picture = {
	label: "Ein Globus auf einem Ständer, der sich drehen lässt",
	art: `<rect width="800" height="400" fill="#e6eef6"/><path d="M0 352H800V400H0Z" fill="#c9a97e"/>${stand}<g transform="translate(400 200)"><circle r="${R}" fill="#8fcbe6"/><circle r="${R}" fill="none" stroke="#5a8fb5" stroke-width="4"/>${TURNS.map(([lon], i) => {
		const [x, y] = onGlobe(10.5, 51, lon).split(" ");
		return when(
			`g${i}`,
			`<path d="${globeLand(lon, R)}" fill="#8cc074" stroke="#5c8c4a" stroke-width="1.500"/><path d="${globeLine(lon, R, ringOf(0))}" fill="none" stroke="#6f8aa0" stroke-width="3" stroke-dasharray="9 8"/>${when("l1", `<path d="${globeLine(lon, R, ringOf(0))}" fill="none" stroke="${RED}" stroke-width="9"/>`)}${when("l2", `<path d="${globeLine(lon, R, Array.from({ length: 35 }, (_, k): [number, number] => [0, -85 + k * 5]))}" fill="none" stroke="#7446a8" stroke-width="9"/>`)}${x ? `<circle cx="${x}" cy="${y}" r="9" fill="${RED}" stroke="#fff" stroke-width="4"/>` : ""}`,
		);
	}).join("")}<path d="M-60-140C-130-90-140 10-110 80" stroke="#fff" stroke-width="16" fill="none" opacity=".28" stroke-linecap="round"/></g>
	${when("g0", `<path d="M250 92H330L392 104" stroke="${INK}" stroke-width="4" fill="none"/>${label(136, 92, "Deutschland", "#fffdf6", RED, 36)}`)}
	${when("l1", label(690, 196, "Äquator", "#fffdf6", RED, 40))}${when("l2+g0 l2+g1 l2+g5", label(652, 250, "Nullmeridian", "#fffdf6", "#7446a8", 35))}${when("n", `${label(660, 70, "Nordpol", "#fffdf6", BLUE, 38)}${label(660, 330, "Südpol", "#fffdf6", BLUE, 38)}<path d="M574 66L424 40M584 330L420 356" stroke="${INK}" stroke-width="4"/>`)}`,
};
/** A flat map beside the globe: the regions near the poles grow too large. */
export const flatMap: Picture = {
	label: "Links ein Globus, rechts eine flache Weltkarte; auf der Karte ist die Antarktis zu einem breiten Streifen gezogen",
	art: `<rect width="800" height="400" fill="#e6eef6"/><g transform="translate(140 200)"><circle r="118" fill="#8fcbe6" stroke="#5a8fb5" stroke-width="4"/><path d="${globeLand(20, 118, -38)}" fill="#8cc074"/></g><g transform="translate(290 86)"><rect x="-6" y="-6" width="506" height="246" rx="4" fill="#fffdf6" stroke="#a89c80" stroke-width="4"/><g transform="scale(.6175)"><rect width="800" height="378" fill="#bfe0f0"/><path d="${everyLand}" fill="#8cc074"/><path d="${shapes("world", "continents", (l) => l === "Antarctica")}" fill="#e58f4a"/></g><path d="M124-6V240M247-6V240M370-6V240" stroke="#a89c80" stroke-width="2" opacity=".6"/></g>${label(140, 48, "rund", "#fffdf6", BLUE, 38)}${label(540, 40, "flach", "#fffdf6", BROWN, 38)}${label(540, 364, "Antarktis: viel zu breit", "#fffdf6", "#a8500f", 36)}`,
};
/** Four ways on the ground around a tree, north is up. */
export const compass: Picture = {
	label: "Ein Platz von oben: in der Mitte ein Kompass, oben ein Turm, rechts ein See, unten ein Zelt, links ein Wald",
	art: `<rect width="800" height="400" fill="#b9d99a"/><path d="M0 200H800M400 0V400" stroke="#e9dcb8" stroke-width="34"/>
	${at(400, 74, '<path d="M-26 30V-24H26V30Z" fill="#cfc4b0"/><path d="M-32-24H32V-38H18V-30H8V-38H-8V-30H-18V-38H-32Z" fill="#a99c86"/><path d="M-8 30V8A8 8 0 0 1 8 8V30Z" fill="#5c4632"/>', 1.35)}
	<ellipse cx="672" cy="200" rx="84" ry="54" fill="#4f9fd0"/><path d="M624 194q14-10 28 0t28 0M646 218q14-10 28 0t28 0" stroke="#fff" stroke-width="5" fill="none"/>
	${at(400, 372, '<path d="M-52 0L0-70 52 0Z" fill="#e58f4a"/><path d="M-14 0L0-44 14 0Z" fill="#6b4a2a"/>')}
	${at(100, 244, tree("#4c873a", 0.7))}${at(160, 262, tree("#5f9f4a", 0.75))}${at(60, 280, tree("#5f9f4a", 0.6))}
	<circle cx="400" cy="200" r="68" fill="#fffdf6" stroke="#8a5a2b" stroke-width="9"/><path d="M400 144L414 200H386Z" fill="${RED}"/><path d="M400 256L414 200H386Z" fill="#8a94a0"/>${when("0", at(400, 122, `<circle r="25" fill="${RED}"/>${text("N", 40, "#fff")}`))}
	${when("alle", `${at(400, 122, `<circle r="25" fill="${RED}"/>${text("N", 40, "#fff")}`)}${at(478, 200, `<circle r="25" fill="${INK}"/>${text("O", 40, "#fff")}`)}${at(400, 278, `<circle r="25" fill="${INK}"/>${text("S", 40, "#fff")}`)}${at(322, 200, `<circle r="25" fill="${INK}"/>${text("W", 40, "#fff")}`)}`)}`,
};

/* ---------- climate zones ---------- */
export const ZONES: [name: string, colour: string][] = [
	["Tropen", "#d9633a"],
	["Subtropen", "#eab04a"],
	["gemäßigte Zone", "#6fae57"],
	["polare Zone", "#a9cfe8"],
];
const LIMITS = [0, 23.5, 40, 66.5, 90];
const band = (zone: number, colour: string, extra = ""): string =>
	[1, -1]
		.map((side) => {
			const top = side > 0 ? LIMITS[zone + 1] : -LIMITS[zone];
			const bottom = side > 0 ? LIMITS[zone] : -LIMITS[zone + 1];
			const y1 = Math.max(0, (84 - top) * 2.22222);
			const y2 = Math.min(378, (84 - bottom) * 2.22222);
			return `<rect y="${y1.toFixed(1)}" width="800" height="${(y2 - y1).toFixed(1)}" fill="${colour}" ${extra}/>`;
		})
		.join("");
/** All zones on the map; the limits are straight lines, which is simplified. */
export const zoneMap: Picture = {
	label: "Weltkarte mit den Klimazonen als farbige Gürtel: rot am Äquator, dann gelb, grün und hellblau an den Polen",
	art: `<defs><clipPath id="land-only"><path d="${everyLand}"/></clipPath></defs>${sea}${world.put(`${ZONES.map(([, colour], i) => band(i, colour, 'opacity=".28"')).join("")}<g clip-path="url(#land-only)">${ZONES.map(([, colour], i) => band(i, colour)).join("")}</g>`)}<path d="M0 ${equator}H800" stroke="${RED}" stroke-width="4" stroke-dasharray="12 8"/>${when("de", `${at(...world.on(10.4, 51.2), `<circle r="10" fill="${RED}" stroke="#fff" stroke-width="4"/>`)}`)}${when("alle", ZONES.map(([name], i) => label([215, 250, 640, 140][i], [Math.round(equator + 22), 118, 76, 34][i], name, "#fffdf6", INK, 35)).join(""))}`,
};
/** Look a0 to a3: the place moves from the equator to the pole. */
const lat = [0, 32, 51, 80];
const beams = lat.map((value, i) => {
	const rad = (value * Math.PI) / 180;
	const [cx, cy, r] = [150, 210, 140];
	const spot: [number, number] = [cx + Math.cos(rad) * r, cy - Math.sin(rad) * r];
	const half = 15;
	const hit = (dy: number): [number, number] => {
		const y = Math.max(-r + 1, Math.min(r, -Math.sin(rad) * r + dy));
		return [cx + Math.sqrt(Math.max(0, r * r - y * y)), cy + y];
	};
	const [a, b] = [hit(-half), hit(half)];
	return when(
		`a${i}`,
		`<path d="M480 ${a[1].toFixed(0)}L${a[0].toFixed(0)} ${a[1].toFixed(0)}A${r} ${r} 0 0 1 ${b[0].toFixed(0)} ${b[1].toFixed(0)}L480 ${b[1].toFixed(0)}Z" fill="#ffd24a" opacity=".85"/><path d="M${a[0].toFixed(0)} ${a[1].toFixed(0)}A${r} ${r} 0 0 1 ${b[0].toFixed(0)} ${b[1].toFixed(0)}" fill="none" stroke="${RED}" stroke-width="13"/><circle cx="${spot[0].toFixed(0)}" cy="${spot[1].toFixed(0)}" r="5" fill="#fff"/>`,
	);
});
const palm = '<path d="M0 0C6-40 2-80-10-116" stroke="#8a5a2b" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-10-116C-60-136-70-96-68-78-52-102-30-108-10-116 28-132 52-104 54-82 34-106 12-112-10-116-22-92-40-82-46-64-22-78-8-96-10-116-4-90 14-80 26-62 22-88 8-104-10-116Z" fill="#3f8a4a"/>';
const scenes = [
	`<rect x="490" width="310" height="400" fill="#bfe6d6"/><path d="M490 300H800V400H490Z" fill="#3f7f3f"/>${at(560, 330, tree("#2f7a3a", 1.1))}${at(730, 340, tree("#2c6f34", 1.2))}${at(650, 372, tree("#3f8a4a", 0.95))}<path d="M520 60C560 40 620 44 640 66 680 50 740 60 770 84" stroke="#8aa0a8" stroke-width="26" fill="none" stroke-linecap="round"/><g stroke="#3f8fce" stroke-width="5" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => `<path d="M${512 + ((i * 71) % 280)} ${96 + ((i * 53) % 190)}l-6 22"/>`).join("")}</g>`,
	`<rect x="490" width="310" height="400" fill="#cfeaf6"/>${sun(730, 66, 34)}<path d="M490 300C560 262 640 300 700 272 740 256 780 268 800 280V400H490Z" fill="#ecca7e"/>${at(580, 350, palm)}${at(704, 372, palm, 0.8)}`,
	`<rect x="490" width="310" height="400" fill="#dcecf4"/><path d="M490 312Q640 290 800 312V400H490Z" fill="#8fbf6a"/>${at(592, 340, tree("#e58f2e", 1.05))}${at(728, 350, tree("#c8583a", 0.95))}${grass(630, 372)}${grass(654, 380)}<g fill="#e58f2e"><circle cx="600" cy="366" r="8"/><circle cx="520" cy="374" r="7"/><circle cx="740" cy="380" r="8"/></g>`,
	`<rect x="490" width="310" height="400" fill="#c3d6ea"/><path d="M490 270L560 200 610 250 680 176 760 260 800 230V400H490Z" fill="#fff"/><path d="M490 330Q640 300 800 330V400H490Z" fill="#e4eef6"/>${at(640, 366, '<ellipse cy="-30" rx="52" ry="26" fill="#fffdf6" stroke="#b9c6d2" stroke-width="3"/><circle cx="50" cy="-52" r="20" fill="#fffdf6" stroke="#b9c6d2" stroke-width="3"/><circle cx="60" cy="-54" r="3" fill="#2a2430"/><circle cx="69" cy="-48" r="4" fill="#2a2430"/><path d="M-32-10V0M-8-8V0M16-8V0M36-12V0" stroke="#e6e3da" stroke-width="13" stroke-linecap="round"/>')}`,
];
export const climate: Picture = {
	label: "Links die Erdkugel mit einem Bündel Sonnenstrahlen, rechts die Landschaft an der Stelle, die es trifft",
	art: `<rect width="490" height="400" fill="#27306a"/><circle cx="150" cy="210" r="140" fill="#4f9fd0"/><g transform="translate(150 210)"><path d="${globeLand(-50, 140, 0)}" fill="#8cc074"/></g><path d="M10 210H290" stroke="${RED}" stroke-width="4" stroke-dasharray="10 7"/>${beams.join("")}
	${scenes.map((art, i) => when(`a${i}`, art)).join("")}<path d="M490 0V400" stroke="#fffdf6" stroke-width="8"/>
	${ZONES.map(([name], i) => when(`a${i}`, label(646, 34, name, "#fffdf6", [RED, BROWN, GREEN, BLUE][i], 35))).join("")}${label(372, 372, "Sonnenstrahlen", "#fffdf6", BROWN, 35)}`,
};

/* ---------- reading a map ---------- */
/** Four columns A to D and four rows 1 to 4, each square 86 units wide. */
const G = 86;
const [GX, GY] = [66, 48];
export const square = (name: string): [number, number] => [
	GX + (name.charCodeAt(0) - 65 + 0.5) * G,
	GY + (Number(name[1]) - 0.5) * G,
];
const church = `<path d="M-6 26V-6H26V26Z" fill="#b8332a"/><path d="M-20 26V-14H-4V26Z" fill="#b8332a"/><path d="M-12-14V-32M-19-25H-5" stroke="#b8332a" stroke-width="5"/>`;
const school = `<path d="M-24 26V-4H20V26Z" fill="#7446a8"/><path d="M-30-4L-2-20 26-4Z" fill="#7446a8"/><path d="M22-4V-34" stroke="#2a2430" stroke-width="4"/><path d="M22-34H42V-22H22Z" fill="#e0a92e"/>`;
const station = `<rect x="-28" y="-18" width="56" height="38" rx="5" fill="#2f5fa8"/><path d="M-15-12H15V8H-15ZM-10-7V0H-2V-7ZM2-7V0H10V-7ZM-12 11L-18 17M12 11L18 17" fill="#fff" fill-rule="evenodd" stroke="#fff" stroke-width="2"/>`;
const homes = `<path d="M-30 14V-4H-8V14ZM6 24V6H28V24ZM2-8V-24H22V-8Z" fill="#6b5a4c"/>`;
const forest = `<g fill="#3f7f3f"><path d="M-22 12L-10-16 2 12ZM2 22L16-10 30 22ZM-10-12L2-36 14-12Z"/></g>`;
export const village: Picture = {
	label: "Karte des erfundenen Dorfes Lindenau mit Gitter: Spalten A bis D, Zeilen 1 bis 4; rechts die Legende",
	art: `<rect width="800" height="400" fill="#e6eef6"/><rect x="${GX}" y="${GY}" width="${4 * G}" height="${4 * G}" fill="#eef3d6"/>
	<path d="M${GX + 2.5 * G} ${GY}H${GX + 4 * G}V${GY + 1.9 * G}H${GX + 3 * G}Z" fill="#cfe3b0"/>
	<path d="M${GX + 40} ${GY}C${GX + 60} ${GY + 70} ${GX + 20} ${GY + 140} ${GX + 44} ${GY + 200}" stroke="#3f8fce" stroke-width="10" fill="none"/><ellipse cx="${GX + 44}" cy="${GY + 214}" rx="32" ry="26" fill="#3f8fce"/><path d="M${GX + 44} ${GY + 236}C${GX + 50} ${GY + 280} ${GX + 30} ${GY + 310} ${GX + 36} ${GY + 344}" stroke="#3f8fce" stroke-width="10" fill="none"/>
	<path d="M${GX} ${GY + 158}C${GX + 100} ${GY + 180} ${GX + 220} ${GY + 170} ${GX + 344} ${GY + 190}" stroke="#e0a92e" stroke-width="9" fill="none"/>
	<path d="M${GX + 100} ${GY + 344}C${GX + 160} ${GY + 270} ${GX + 220} ${GY + 330} ${GX + 306} ${GY + 306}" stroke="#2a2430" stroke-width="7" fill="none" stroke-dasharray="14 7"/>
	${Array.from({ length: 5 }, (_, i) => `<path d="M${GX + i * G} ${GY}V${GY + 4 * G}M${GX} ${GY + i * G}H${GX + 4 * G}" stroke="#7b8794" stroke-width="2.500"/>`).join("")}
	${["A", "B", "C", "D"].map((l, i) => at(GX + (i + 0.5) * G, 24, text(l, 36, BLUE))).join("")}${[1, 2, 3, 4].map((n, i) => at(36, GY + (i + 0.5) * G, text(String(n), 36, BLUE))).join("")}
	${at(...square("B1"), church)}${at(...square("C1"), school)}${at(...square("D4"), station)}${at(square("B2")[0], square("B2")[1] - 12, homes)}${at(square("C2")[0], square("C2")[1] - 12, homes)}${at(square("D2")[0], square("D2")[1] - 6, forest)}${at(square("D1")[0], square("D1")[1] + 6, forest)}
	${[["kirche", "B1"], ["schule", "C1"], ["bahn", "D4"], ["see", "A3"], ["wald", "D2"]].map(([look, name]) => when(look, `<rect x="${square(name)[0] - G / 2}" y="${square(name)[1] - G / 2}" width="${G}" height="${G}" fill="none" stroke="${RED}" stroke-width="7"/>`)).join("")}
	<g transform="translate(448 48)"><rect width="330" height="256" rx="10" fill="#fffdf6" stroke="#a89c80" stroke-width="4"/>${at(165, 32, text("Legende", 38))}${(
		[
			["kirche", church, "Kirche"],
			["schule", school, "Schule"],
			["bahn", station, "Bahnhof"],
			["see", '<ellipse rx="28" ry="18" fill="#3f8fce"/>', "See, Fluss"],
			["wald", forest, "Wald"],
		] as const
	)
		.map(([look, art, name], i) => {
			const y = 74 + i * 38;
			return `${at(44, y, art, 0.62)}${when(look, `<text x="86" y="${y}" dominant-baseline="central" font-size="36" font-weight="700" fill="${INK}">${name}</text>`)}${when(`!${look}`, `<path d="M90 ${y}h120" stroke="#cfc3a8" stroke-width="12" stroke-linecap="round"/>`)}`;
		})
		.join("")}</g>
	${at(748, 352, `<path d="M0-38L16 6 0-6-16 6Z" fill="${RED}"/>${at(0, 24, text("N", 35))}`)}
	<path d="M470 346H${470 + G}M470 334V358M${470 + G} 334V358" stroke="${INK}" stroke-width="5"/>${at(620, 346, text("500 m", 36))}`,
};
/** The way on the map in centimetres (w0 to w5) and the scale (m0, m1). */
export const ruler: Picture = {
	label: "Ein Lineal liegt auf einer Karte an einem Weg an; darunter steht die Länge in Wirklichkeit",
	art: `<rect width="800" height="400" fill="#cbb08a"/><rect x="40" y="30" width="720" height="230" rx="6" fill="#eef3d6"/><path d="M40 190C200 230 420 150 760 210V260H40Z" fill="#cfe3b0"/><path d="M40 96C240 60 420 120 760 70" stroke="#3f8fce" stroke-width="12" fill="none"/>${at(100, 150, homes, 1.1)}
	${[0, 1, 2, 3, 4, 5].map((i) => when(`w${i}`, `<path d="M130 214H${130 + (i + 1) * 100}" stroke="${RED}" stroke-width="13" stroke-linecap="round"/><circle cx="130" cy="214" r="14" fill="${RED}"/>${at(130 + (i + 1) * 100, 214, `<path d="M0 0C-20-26-22-52 0-54 22-52 20-26 0 0Z" fill="${RED}"/><circle cy="-36" r="8" fill="#fff"/>`)}`)).join("")}
	<g transform="translate(110 238)"><rect width="670" height="62" rx="6" fill="#ffe08a" stroke="#a87a1c" stroke-width="3"/>${Array.from({ length: 61 }, (_, i) => `<path d="M${20 + i * 10} 0V${i % 10 ? (i % 5 ? 10 : 15) : 22}" stroke="#5c4632" stroke-width="${i % 10 ? 2 : 4}"/>`).join("")}${Array.from({ length: 7 }, (_, i) => at(20 + i * 100, 42, text(String(i), 35))).join("")}</g>
	${[0, 1].map((m) => when(`m${m}`, label(210, 350, m ? "1 : 100 000" : "1 : 25 000", "#fffdf6", BLUE, 40))).join("")}
	${[0, 1].flatMap((m) => [0, 1, 2, 3, 4, 5].map((i) => when(`m${m}+w${i}`, label(600, 350, m ? `${i + 1} km` : (i + 1) * 250 < 1000 ? `${(i + 1) * 250} m` : `${String(((i + 1) * 250) / 1000).replace(".", ",")} km`, "#ffe08a", RED, 46)))).join("")}<path d="M352 350H440M422 336L442 350 422 364" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
};
