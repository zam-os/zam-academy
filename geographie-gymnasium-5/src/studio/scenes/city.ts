// Lernbereich 5: how a town grew, what its quarters are for, who travels in
// and out each day, a city map, a survey and one street that is rebuilt.
import { figure } from "../people";
import { de, FRAME, onGermany } from "./home";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, shapes, stream } from "./maps";
import { at, type Picture, since, when } from "./picture";
import { arrow, house, night, sun, text, tree } from "./props";

const sky = (id: string, top = "#8fd0ee"): string => `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="#e9f5f8"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const auto = (colour: string): string => `<path d="M-26 0V-12L-14-24H10L22-12H28V0Z" fill="${colour}"/><path d="M-10-20H7L15-12H-16Z" fill="#dff0fa"/><circle cx="-14" r="7" fill="${INK}"/><circle cx="16" r="7" fill="${INK}"/>`;
const flats = (h: number, wall = "#e8dcc6", w = 62): string => `<path d="M${-w / 2} 0V${-h}H${w / 2}V0Z" fill="${wall}" stroke="#a99b80" stroke-width="2"/>${Array.from({ length: Math.floor((h - 14) / 26) }, (_, r) => Array.from({ length: Math.max(3, Math.floor(w / 24)) }, (_, c) => `<rect x="${-w / 2 + 8 + (c * (w - 14)) / Math.max(3, Math.floor(w / 24))}" y="${-h + 10 + r * 26}" width="11" height="14" fill="#5f86a4"/>`).join("")).join("")}`;
const factory = '<path d="M-60 0V-46L-36-62V-46L-12-62V-46L12-62V-46H60V0Z" fill="#8f7a6a"/><path d="M36-46V-100H52V-46Z" fill="#6b5a4c"/><path d="M-48-28h18v14h-18ZM-18-28H0v14h-18ZM12-28h18v14H12Z" fill="#f0c98a"/>';
const church = '<path d="M-12 0V-56H12V0Z" fill="#f4ecdc"/><path d="M-17-54L0-96 17-54Z" fill="#4f7a6c"/><path d="M12 0V-28H52V0Z" fill="#f4ecdc"/><path d="M8-26L18-44H46L56-26Z" fill="#a5483a"/>';
const hall = '<path d="M-34 0V-44H34V0Z" fill="#fff0b8"/><path d="M-40-42L-20-66H20L40-42Z" fill="#a5483a"/><path d="M-8-66V-92L0-104 8-92V-66Z" fill="#fff0b8" stroke="#a5483a" stroke-width="3"/><path d="M-8 0V-20H8V0ZM-28-34h12v12h-12ZM16-34h12v12H16Z" fill="#7d5638"/>';
const leaf = (s = 1): string => `<circle r="${17 * s}" fill="#4f9a4a"/><circle cx="${5 * s}" cy="${-5 * s}" r="${9 * s}" fill="#7fc06a"/>`;
const bus = (colour = "#e0a92e"): string => `<path d="M-60 0V-46H60V0Z" fill="${colour}"/><path d="M-52-38h22v16h-22ZM-24-38h22v16h-22ZM4-38h22v16H4ZM32-38h20v16H32Z" fill="#dff0fa"/><circle cx="-34" r="10" fill="${INK}"/><circle cx="34" r="10" fill="${INK}"/>`;
const bike = (colour = "#2f5fa8"): string => `<g fill="none" stroke="${INK}" stroke-width="4"><circle cx="-18" cy="-12" r="12"/><circle cx="18" cy="-12" r="12"/></g><path d="M-18-12L-6-32H12L18-12M-6-32L2-12-18-12M12-32L10-40H18" fill="none" stroke="${colour}" stroke-width="4"/><circle cx="-2" cy="-66" r="9" fill="#e0a983"/><path d="M-10-36L-4-56H6L14-42 10-38 2-46-2-34Z" fill="${colour}"/><path d="M-11-68A9 9 0 0 1 7-68Z" fill="#d2423a"/>`;

/* ---------- 1 crowded regions ---------- */
const CROWDS: [name: string, lon: number, lat: number, size: number, x: number, y: number][] = [
	["Rhein-Ruhr", 7.05, 51.4, 32, 116, 190],
	["Berlin", 13.4, 52.5, 25, 690, 130],
	["Hamburg", 10, 53.55, 20, 120, 70],
	["Rhein-Main", 8.6, 50.1, 21, 124, 270],
	["Nürnberg", 11, 49.5, 16, 690, 280],
	["München", 11.6, 48.15, 20, 690, 360],
];
export const CROWD_SPOTS = CROWDS.map(([name, lon, lat, size]): [string, number, number, number] => [name, ...onGermany(lon, lat), Math.max(size, 24)]);
export const crowded: Picture = {
	label: "Karte von Deutschland mit sechs roten Kreisen verschiedener Größe; der größte liegt ganz im Westen",
	art: `<rect width="800" height="400" fill="#dbe9f2"/>${FRAME("cde", de.put(`${land(shapes("germany", "countries"), "#e4dccb", "#b9ae98", 1)}${land(shapes("germany", "states"), "#f7f1da", "#cfc3a4", 1.5)}${land(shapes("germany", "states", (id) => id === "Bayern"), "#fbe3a6", "#a5842a", 2.5)}${stream(shapes("germany", "rivers"), 2)}`))}
	${CROWDS.map(([name, lon, lat, size, x, y], i) => {
		const [mx, my] = onGermany(lon, lat);
		return `<circle cx="${mx}" cy="${my}" r="${size}" fill="#d2423a" opacity=".42"/><circle cx="${mx}" cy="${my}" r="${size}" fill="none" stroke="${RED}" stroke-width="4"/>${when(`${i + 1} namen`, `<path d="M${x < 400 ? x + 80 : x - 80} ${y}L${mx} ${my}" stroke="${INK}" stroke-width="4"/>${label(x, y, name, "#fffdf6", INK, 36)}`)}${when(String(i + 1), `<circle cx="${mx}" cy="${my}" r="${size + 6}" fill="none" stroke="${INK}" stroke-width="5"/>`)}`;
	}).join("")}`,
};

/* ---------- 2 a town grows like the rings of a tree ---------- */
export const AGES = ["um 1150", "um 1400", "um 1880", "um 1970", "heute"];
const ring = (n: number, r: number, size: number, art: (i: number) => string, skip: (x: number, y: number) => boolean = () => false): string =>
	Array.from({ length: n }, (_, i) => {
		const turn = (i / n) * Math.PI * 2 + 0.2;
		const x = 400 + Math.cos(turn) * r * 1.5;
		const y = 210 + Math.sin(turn) * r * 0.78;
		return skip(x, y) ? "" : at(Math.round(x), Math.round(y), art(i), size);
	}).join("");
const wet = (x: number, y: number): boolean => Math.abs(y - (300 - (x - 100) * 0.03)) < 26;
export const growth: Picture = {
	label: "Eine Stadt am Fluss von schräg oben, die in fünf Zeiten Ring um Ring wächst: Brücke, Mauer mit Markt, Bahnhof und Fabriken, Wohnblöcke, Umland",
	art: `<rect width="800" height="400" fill="#b9d48a"/>${since(4, '<path d="M0 0H800V400H0Z" fill="#c3d39c"/>')}${since(3, '<ellipse cx="400" cy="206" rx="330" ry="176" fill="#d6d2b8"/>')}${since(2, '<ellipse cx="400" cy="206" rx="232" ry="130" fill="#dcc9ac"/>')}${since(1, '<ellipse cx="400" cy="206" rx="124" ry="78" fill="#ead9b6"/>')}
	<path d="M0 306Q200 290 400 296T800 280" stroke="#4f9fd0" stroke-width="36" fill="none"/><path d="M0 214Q200 226 400 206 440 240 440 330T470 400" stroke="#cdb48a" stroke-width="12" fill="none"/><path d="M420 276H462V318H420Z" fill="#a5713f"/><path d="M420 276H462M420 318H462" stroke="#6b4a2e" stroke-width="6"/>
	${when("0", `${at(372, 236, house(), 0.7)}${at(340, 218, house("#fff5e0", "#8a5a2b"), 0.7)}${at(490, 240, house("#f2dfc2", "#8a5a2b"), 0.7)}`)}
	${when("1", '<ellipse cx="400" cy="206" rx="124" ry="78" fill="none" stroke="#7d7466" stroke-width="13" stroke-dasharray="20 5"/>')}${since(2, '<ellipse cx="400" cy="206" rx="124" ry="78" fill="none" stroke="#f4f0e6" stroke-width="13"/>')}
	${since(1, `${at(388, 206, church, 0.8)}${ring(9, 58, 0.55, (i) => house(["#f2dfc2", "#fff5e0"][i % 2], ["#b5473a", "#8a5a2b"][i % 2]), wet)}`)}
	${since(2, `<path d="M0 116Q200 128 360 104T800 96" stroke="#5a636e" stroke-width="7" stroke-dasharray="4 5" fill="none"/>${at(470, 110, '<path d="M-44 0V-26H44V0Z" fill="#d9a06a"/><path d="M-16-26A16 16 0 0 1 16-26Z" fill="#d9a06a"/><circle cy="-24" r="8" fill="#fff" stroke="#2a2430" stroke-width="2"/>')}${at(250, 132, factory, 0.62)}${at(560, 140, factory, 0.62)}${[[222, 214], [250, 254], [570, 200], [580, 244], [540, 262], [290, 172]].map(([x, y]) => at(x, y, flats(40, "#d9b89a", 40), 1)).join("")}`)}
	${since(3, `${[[116, 170], [150, 214], [120, 254], [200, 80], [660, 170], [690, 226], [640, 70], [300, 66], [400, 58]].map(([x, y]) => at(x, y, flats(66, "#e6e9ee", 40), 1)).join("")}`)}
	${since(4, `${[[36, 60], [70, 90], [40, 124], [90, 40], [740, 50], [772, 90], [736, 124], [760, 200], [36, 350], [90, 366], [150, 350], [640, 350], [700, 370], [760, 346]].map(([x, y], i) => at(x, y, house(["#fff5e0", "#e8f0f6"][i % 2], ["#b5473a", "#6b7480"][i % 2]), 0.6)).join("")}<path d="M0 384H800" stroke="#8a94a0" stroke-width="12"/>${at(300, 384, auto("#b8332a"), 0.8)}${at(420, 384, auto("#2f5fa8"), 0.8)}`)}
	${AGES.map((name, i) => when(String(i), label(i > 2 ? 400 : 120, i > 2 ? 26 : 34, name, "#fff0b8", INK, 38))).join("")}`,
};

/* ---------- 3 every quarter has its job ---------- */
export const QUARTERS = { mitte: [400, 170], wohnen: [140, 250], gewerbe: [672, 250], gruen: [390, 330] } as Record<string, [number, number]>;
export const quarters: Picture = {
	label: "Eine Stadt mit vier farbigen Bereichen: in der Mitte hohe Häuser mit Rathaus, links Wohnhäuser, rechts Hallen an der Autobahn, unten ein Park mit Teich",
	art: `${sky("qu")}<path d="M0 130H800V400H0Z" fill="#c9d8a6"/><path d="M10 160H270V340H10Z" fill="#f7e59a"/><path d="M284 110H520V236H284Z" fill="#f3b9a6"/><path d="M534 160H790V330H534Z" fill="#c9cdd6"/><path d="M284 250H520V390H284Z" fill="#a4d38a"/><path d="M0 366H270M534 366H800" stroke="#7d8792" stroke-width="30"/><path d="M0 366H270M534 366H800" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/>
	${at(400, 226, hall, 1)}${at(320, 226, flats(120, "#dfe8f0", 60))}${at(480, 226, flats(104, "#f2e2c4", 60))}
	${at(52, 240, flats(74, "#fff5e0", 56))}${at(120, 240, flats(74, "#f2dfc2", 56))}${[[196, 236], [240, 256], [60, 320], [120, 326], [180, 322], [236, 326]].map(([x, y], i) => at(x, y, house(["#fff5e0", "#f2dfc2"][i % 2], ["#b5473a", "#8a5a2b"][i % 2]), 0.95)).join("")}
	${at(610, 250, factory, 1)}${at(720, 320, '<path d="M-60 0V-44H60V0Z" fill="#aab4c0"/><path d="M-66-44H66V-54H-66Z" fill="#6b7480"/><path d="M-46 0V-28H-18V0ZM-10 0V-28H18V0ZM26 0V-28H52V0Z" fill="#5a636e"/>')}${at(600, 366, '<path d="M-52-8V-48H18V-8Z" fill="#fff"/><path d="M22-8V-36H42L54-22V-8Z" fill="#d2423a"/><circle cx="-32" cy="-4" r="10" fill="#2a2430"/><circle cx="36" cy="-4" r="10" fill="#2a2430"/>')}${at(80, 366, auto("#2f5fa8"))}
	<ellipse cx="430" cy="350" rx="56" ry="20" fill="#4f9fd0"/>${[[306, 290], [340, 276], [486, 280], [316, 356]].map(([x, y]) => at(x, y, leaf())).join("")}
	${when("namen", `${label(400, 60, "Innenstadt", "#fffdf6", RED, 38)}${label(130, 126, "Wohnen", "#fffdf6", BROWN, 38)}${label(664, 126, "Gewerbe", "#fffdf6", INK, 38)}${label(400, 316, "Erholung", "#fffdf6", GREEN, 38)}`)}
	${when("m0", `${at(400, 236, '<path d="M-116 0V-84H116V0Z" fill="#2f5fa8"/>')}${at(400, 194, text("Möbel", 44, "#ffe08a"))}${[290, 340, 390, 440, 490].map((x, i) => at(x, 258, auto(["#b8332a", "#e0a92e", "#2f7a4a"][i % 3]))).join("")}${label(400, 60, "Stau!", "#fde6df", RED, 44)}`)}${when("m1", `${at(664, 336, '<path d="M-124 0V-100H124V0Z" fill="#2f5fa8"/>')}${at(664, 288, text("Möbel", 48, "#ffe08a"))}${label(664, 126, "genug Platz", "#e2f3dc", GREEN, 38)}`)}`,
};

/* ---------- 4 out of the town, into the green ---------- */
export const suburb: Picture = {
	label: "Links eine Stadt, rechts ein Dorf mit Feldern; das Dorf bekommt mit der Zeit Neubauten, ein Einkaufszentrum und viel Verkehr",
	art: `${sky("sb")}<path d="M0 260H800V400H0Z" fill="#c3d39c"/>${when("0 1", '<path d="M330 260H800V340H330Z" fill="#e3bd55"/>')}${when("2", '<path d="M330 260H480V340H330Z" fill="#e3bd55"/>')}
	${[[40, 170], [104, 210], [168, 150], [232, 190]].map(([x, h], i) => at(x, 300, flats(h, ["#e8dcc6", "#d9e2ea", "#f2dfc2", "#dfe8f0"][i], 58))).join("")}
	${at(690, 292, church, 0.9)}${[[600, 300], [646, 320], [748, 322]].map(([x, y]) => at(x, y, house(), 0.95)).join("")}
	${since(1, [[520, 296], [556, 324], [482, 322]].map(([x, y], i) => at(x, y, house(["#fff5e0", "#e8f0f6"][i % 2], "#6b7480"), 0.95)).join(""))}
	${since(2, [[466, 298], [440, 332], [600, 336], [700, 336], [780, 290]].map(([x, y], i) => at(x, y, house(["#e8f0f6", "#fff5e0"][i % 2], ["#6b7480", "#b5473a"][i % 2]), 0.95)).join(""))}
	${since(3, `${at(376, 304, '<path d="M-58 0V-52H58V0Z" fill="#c2573f"/>')}${at(376, 279, text("Markt", 38, "#fff"))}`)}
	<path d="M0 368H800" stroke="#7d8792" stroke-width="40"/>${when("0", `${at(400, 374, auto("#2f5fa8"))}${arrow(300, 90, 470, 90, RED, 10)}`)}${when("1", [260, 420, 560].map((x, i) => at(x, 374, auto(["#b8332a", "#2f5fa8", "#e0a92e"][i]))).join(""))}${when("2", [150, 230, 330, 440, 560, 690].map((x, i) => at(x, 374, auto(["#b8332a", "#2f5fa8", "#e0a92e"][i % 3]))).join(""))}${when("3", [40, 108, 176, 244, 312, 380, 448, 516, 584, 652, 720].map((x, i) => at(x, 374, auto(["#b8332a", "#2f5fa8", "#e0a92e", "#2f7a4a"][i % 4]))).join(""))}
	${label(140, 34, "Kernstadt", "#fffdf6", INK, 38)}${label(650, 34, "Umland", "#fffdf6", GREEN, 38)}${when("3", label(400, 130, "Stau", "#fde6df", RED, 40))}`,
};

/* ---------- 5 a day of coming and going ---------- */
export const CLOCK = ["5 Uhr", "7 Uhr", "12 Uhr", "17 Uhr", "22 Uhr"];
const crowd = (x: number, y: number, n: number): string => Array.from({ length: n }, (_, i) => at(x + i * (n > 10 ? 17 : 26), y, `<circle cy="-20" r="7" fill="${["#e0a983", "#8a5a3c", "#f2cda8"][i % 3]}"/><path d="M-8-12H8V8H-8Z" fill="${["#2f5fa8", "#b8332a", "#2f7a4a", "#7a4a9c"][i % 4]}"/>`)).join("");
export const commute: Picture = {
	label: "Links ein Dorf mit See, rechts eine Stadt mit Krankenhaus und Gymnasium, dazwischen Straße und Bahn; im Lauf des Tages wandern die Menschen hin und her",
	art: `${when("1 2 3 stadt umland", sky("co"))}${when("0 4", night("#141a3d", "#53609a"))}<path d="M0 250H800V400H0Z" fill="#b9d48a"/><path d="M500 250H800V400H500Z" fill="#d6d2b8"/>
	${at(60, 280, house())}${at(130, 270, house("#fff5e0", "#8a5a2b"))}${at(200, 284, house("#e8f0f6", "#6b7480"))}${at(270, 270, house())}<ellipse cx="70" cy="366" rx="60" ry="17" fill="#4f9fd0"/>${at(20, 326, leaf())}
	${at(560, 280, '<path d="M-44 0V-96H44V0Z" fill="#fff"/><path d="M-10-84H10V-74H20V-54H10V-44H-10V-54H-20V-74H-10Z" fill="#d2423a"/><path d="M-34-34h16v16h-16ZM18-34h16v16H18Z" fill="#5f86a4"/>')}${at(664, 280, '<path d="M-48 0V-70H48V0Z" fill="#f2dfc2"/><path d="M-54-68L0-96 54-68Z" fill="#b5473a"/><path d="M-38-54h14v16h-14ZM-7-54H7v16H-7ZM24-54h14v16H24ZM-7 0V-26H7V0Z" fill="#5f86a4"/>')}${at(754, 280, flats(150, "#d9e2ea", 60))}
	<path d="M150 350H800" stroke="#7d8792" stroke-width="24"/>
	${when("0 4", `${crowd(130, 326, 10)}${crowd(620, 326, 5)}`)}${when("1", `${crowd(110, 326, 3)}${crowd(620, 326, 6)}${at(330, 354, bus())}${at(420, 354, auto("#b8332a"))}${at(500, 354, auto("#2f5fa8"))}${arrow(300, 220, 470, 220, RED, 14)}`)}${when("2", `${crowd(110, 326, 2)}${crowd(540, 326, 15)}`)}${when("3", `${crowd(110, 326, 5)}${crowd(620, 326, 5)}${at(330, 354, auto("#2f5fa8"))}${at(420, 354, bus())}${at(520, 354, auto("#e0a92e"))}${arrow(470, 220, 300, 220, BLUE, 14)}`)}
	${CLOCK.map((t, i) => when(String(i), label(400, 34, t, "#fff0b8", INK, 40))).join("")}${label(120, 34, "Umland", "#fffdf6", GREEN, 36)}${label(680, 34, "Stadt", "#fffdf6", INK, 36)}
	${when("stadt", `${arrow(480, 220, 320, 220, RED, 14)}${label(630, 130, "Schule, Arzt, Arbeit", "#fffdf6", RED, 35)}`)}${when("umland", `${arrow(320, 220, 480, 220, GREEN, 14)}${label(190, 130, "Wohnen, Wasser", "#fffdf6", GREEN, 35)}${label(190, 188, "Essen, Erholung", "#fffdf6", GREEN, 35)}`)}`,
};
export const CITY_SPOTS = { klinik: [560, 230], schule: [664, 230], see: [70, 366], haus: [165, 262] } as Record<string, [number, number]>;

/* ---------- 6 a map with a grid ---------- */
export const COLUMNS = ["A", "B", "C", "D", "E"];
const gx = (c: number): number => 90 + c * 140;
const gy = (r: number): number => 46 + r * 88;
export const PLACES: [name: string, c: number, r: number][] = [["Museum", 1, 0], ["Rathaus", 2, 1], ["Stadtpark", 0, 3], ["Bahnhof", 4, 2]];
export const cityMap: Picture = {
	label: "Stadtplan mit Gitter: oben die Buchstaben A bis E, links die Zahlen 1 bis 4, darin Straßen, Fluss, Park und farbige Gebäude",
	art: `<rect width="800" height="400" fill="#fffdf6"/><rect x="90" y="46" width="700" height="352" fill="#efe6d3"/><path d="M90 310H230V398H90Z" fill="#a4d38a"/><path d="M90 280Q260 250 330 180T480 46" stroke="#6fb5de" stroke-width="26" fill="none"/><g stroke="#fff" stroke-width="20" fill="none"><path d="M90 90H790M90 178H790M160 46V310M300 46V398M440 178V398M580 46V398M720 46V398M230 352H790M440 266H790"/></g><path d="M440 266H720" stroke="#f3d27a" stroke-width="20"/>${COLUMNS.map((_, c) => [0, 1, 2, 3].map((r) => when(`c${c}+r${r}`, `<rect x="${gx(c)}" y="${gy(r)}" width="140" height="88" fill="#ffe36e"/>`)).join("")).join("")}
	${at(300, 90, '<rect x="-34" y="-26" width="68" height="52" fill="#7a4a9c"/><path d="M-22 14V-6H-12V14ZM-5 14V-6H5V14ZM12 14V-6H22V14ZM-28-8L0-22 28-8Z" fill="#fff"/>')}${at(440, 178, '<rect x="-34" y="-28" width="68" height="56" fill="#b8332a"/><path d="M0-20L6-6 20-6 9 4 13 18 0 9-13 18-9 4-20-6-6-6Z" fill="#fff"/>')}${at(720, 266, `<rect x="-40" y="-28" width="80" height="56" fill="#2f5fa8"/><path d="M-22-14H22V10H-22Z" fill="#fff"/><path d="M-16-8H-3V0H-16ZM3-8H16V0H3Z" fill="#2f5fa8"/><circle cx="-12" cy="16" r="5" fill="#fff"/><circle cx="12" cy="16" r="5" fill="#fff"/>`)}${[[130, 350], [190, 346], [160, 380]].map(([x, y]) => at(x, y, leaf(0.9))).join("")}
	<g stroke="#8a7a5a" stroke-width="3" opacity=".75">${[0, 1, 2, 3, 4, 5].map((c) => `<path d="M${gx(c)} 46V398"/>`).join("")}${[0, 1, 2, 3, 4].map((r) => `<path d="M90 ${gy(r)}H790"/>`).join("")}</g>${COLUMNS.map((c, i) => at(gx(i) + 70, 24, text(c, 38, BLUE))).join("")}${[1, 2, 3, 4].map((r, i) => at(48, gy(i) + 44, text(String(r), 38, BLUE))).join("")}
	${COLUMNS.map((_, c) => [0, 1, 2, 3].map((r) => when(`c${c}+r${r}`, `<rect x="${gx(c)}" y="${gy(r)}" width="140" height="88" fill="none" stroke="${RED}" stroke-width="9"/>`)).join("")).join("")}
	${when("weg", `<path d="M676 266H440V212" stroke="${RED}" stroke-width="9" stroke-dasharray="18 12" fill="none"/>${label(560, 310, "Bahnhofstraße", "#fffdf6", INK, 36)}${at(760, 90, `<path d="M0-34L14 10H-14Z" fill="${RED}"/>`)}${at(760, 124, text("N", 36))}`)}`,
};
export const lines: Picture = {
	label: "Netzplan mit einer roten, einer blauen und einer grünen Linie; an einem großen weißen Punkt in der Mitte kreuzen sich alle",
	art: `<rect width="800" height="400" fill="#fffdf6"/><g fill="none" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"><path d="M60 200H740" stroke="${RED}"/><path d="M160 60L320 200 480 340H700" stroke="${BLUE}" transform="translate(80 0)"/><path d="M640 60H520L400 200V350" stroke="#2f7a4a"/></g>${[[60, 200], [170, 200], [280, 200], [520, 200], [630, 200], [740, 200], [240, 60], [320, 130], [480, 270], [560, 340], [660, 340], [780, 340], [640, 60], [520, 60], [460, 130], [400, 276], [400, 350]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${INK}" stroke-width="5"/>`).join("")}<circle cx="400" cy="200" r="24" fill="#fff" stroke="${INK}" stroke-width="8"/>${label(224, 264, "umsteigen", "#fff0b8", INK, 36)}<path d="M322 252L378 214" stroke="${INK}" stroke-width="4"/>`,
};

/* ---------- 7 a survey of one street ---------- */
export const USES: [name: string, colour: string, ink: string][] = [["Wohnen", "#f5dd5c", INK], ["Laden", "#d9493f", "#fff"], ["Gastronomie", "#f09a3a", INK], ["Dienste", "#4d7fc4", "#fff"], ["leer", "#a9aeb6", INK]];
/** Ground floor and upper floor of six houses, as indexes into USES. */
export const FLOORS: [ground: number, upper: number][] = [[1, 0], [2, 0], [3, 3], [4, 0], [1, 3], [0, 0]];
const SIGNS = ["", "Brot", "Café", "Arzt", "", "Mode"];
const X = (i: number): number => 18 + i * 128;
export const survey: Picture = {
	label: "Eine Straße mit sechs zweistöckigen Häusern; jedes Geschoss bekommt eine eigene Farbe",
	art: `${sky("su5")}<path d="M0 330H800V400H0Z" fill="#c9c4b8"/>${FLOORS.map(([ground, upper], i) => `<path d="M${X(i) - 6} 96L${X(i) + 60} 44 ${X(i) + 126} 96Z" fill="${["#a5483a", "#8a5a2b"][i % 2]}"/><rect x="${X(i)}" y="96" width="120" height="234" fill="#fffdf6" stroke="${INK}" stroke-width="4"/>${when("farbe", `<rect x="${X(i)}" y="96" width="120" height="114" fill="${USES[upper][1]}" stroke="${INK}" stroke-width="4"/><rect x="${X(i)}" y="210" width="120" height="120" fill="${USES[ground][1]}" stroke="${INK}" stroke-width="4"/>`)}${since(i + 1, `<rect x="${X(i)}" y="96" width="120" height="114" fill="${USES[upper][1]}" stroke="${INK}" stroke-width="4"/><rect x="${X(i)}" y="210" width="120" height="120" fill="${USES[ground][1]}" stroke="${INK}" stroke-width="4"/>`)}<path d="M${X(i) + 14} 122h36v50h-36ZM${X(i) + 70} 122h36v50h-36Z" fill="#dff0fa" stroke="#5a636e" stroke-width="4"/>${upper === 0 ? `<path d="M${X(i) + 12} 176h40M${X(i) + 68} 176h40" stroke="#4f9a4a" stroke-width="10" stroke-linecap="round"/>` : ""}<path d="M${X(i) + 14} 262h${ground === 0 ? 36 : 54}v${ground === 0 ? 40 : 46}h-${ground === 0 ? 36 : 54}Z" fill="${ground === 4 ? "#6b6f78" : "#dff0fa"}" stroke="#5a636e" stroke-width="4"/><path d="M${X(i) + 78} 330V262h28V330Z" fill="#7d5638"/>${ground === 4 ? `<path d="M${X(i) + 16} 266l50 40M${X(i) + 66} 266l-50 40" stroke="#fff" stroke-width="5"/>` : ""}`).join("")}
	${FLOORS.map(([ground], i) => { const word = [SIGNS[1], SIGNS[2], SIGNS[3], "", SIGNS[5], ""][i]; return word && ground !== 4 ? `<rect x="${X(i) + 6}" y="216" width="108" height="40" rx="6" fill="#fffdf6"/>${at(X(i) + 60, 237, text(word, 36))}` : ""; }).join("")}
`,
};
export const legend: Picture = {
	label: "Farblegende einer Nutzungskartierung: Gelb, Rot, Orange, Blau und Grau mit ihren Bedeutungen",
	art: `<rect width="800" height="400" fill="#fffdf6"/>${[["Wohnen", 0], ["Einzelhandel: Läden", 1], ["Gastronomie: Cafés", 2], ["Dienste: Arzt, Bank", 3], ["Leerstand", 4]].map(([name, i]) => `<rect x="110" y="${26 + Number(i) * 72}" width="96" height="54" rx="8" fill="${USES[Number(i)][1]}" stroke="${INK}" stroke-width="4"/><text x="240" y="${54 + Number(i) * 72}" dominant-baseline="central" font-size="42" font-weight="700" fill="${INK}">${name}</text>`).join("")}`,
};
/** The street from the transfer task: 20 ground floors, counted. */
export const COUNTED: [string, number, number][] = [["Läden", 8, 1], ["Cafés", 3, 2], ["Dienste", 4, 3], ["Wohnen", 2, 0], ["leer", 3, 4]];
export const tally: Picture = {
	label: "Säulendiagramm mit fünf farbigen Säulen: 8 Läden, 3 Cafés, 4 Dienste, 2 Wohnungen und 3 leere Läden",
	art: `<rect width="800" height="400" fill="#fffdf6"/><path d="M50 30V330H780" fill="none" stroke="${INK}" stroke-width="5"/>${COUNTED.map(([name, n, use], i) => `<rect x="${84 + i * 140}" y="${330 - n * 33}" width="92" height="${n * 33}" fill="${USES[use][1]}" stroke="${INK}" stroke-width="4"/>${at(130 + i * 140, 330 - n * 33 - 26, text(String(n), 40))}${at(130 + i * 140, 364, text(name, 35))}`).join("")}`,
};

/* ---------- 8 one street, rebuilt ---------- */
export const street: Picture = {
	label: "Eine Straße zwischen zwei Häusern: voller Autos und Asphalt oder mit Bus, Rädern, Bäumen, grünem Dach und einem Platz mit Bänken",
	art: `${sky("sr")}${sun(400, 46, 28)}${at(110, 270, flats(200, "#f2dfc2", 170))}${at(690, 270, flats(180, "#e8e2ee", 170))}<path d="M0 270H800V400H0Z" fill="#d6d2c4"/><path d="M0 340H800" stroke="#6f7782" stroke-width="76"/>
	${when("v0", `<path d="M0 340H800" stroke="#fff" stroke-width="5" stroke-dasharray="26 20"/>${[60, 150, 240, 330, 420, 510, 600, 690, 770].map((x, i) => at(x, 334, auto(["#b8332a", "#2f5fa8", "#e0a92e"][i % 3]), 1.15)).join("")}${[110, 210, 310, 430, 540, 660].map((x, i) => at(x, 372, auto(["#2f7a4a", "#b8332a", "#7a4a9c"][i % 3]), 1.15)).join("")}`)}
	${when("v1", `<path d="M0 360H800" stroke="#c2573f" stroke-width="34"/><path d="M0 341H800" stroke="#fff" stroke-width="4"/>${at(260, 334, bus(), 1)}${at(470, 374, bike())}${at(600, 374, bike("#2f7a4a"))}${at(120, 374, bike("#7a4a9c"))}`)}
	${when("g1", `${[[250, 290], [560, 290]].map(([x, y]) => at(x, y, tree("#5f9f4a", 1.05))).join("")}<path d="M20 70q15-20 30 0t30 0 30 0 30 0 30 0 30 0V78H20Z" fill="#4f9a4a"/><path d="M600 90q15-20 30 0t30 0 30 0 30 0 30 0 30 0V98H600Z" fill="#4f9a4a"/><path d="M196 120Q180 190 196 268H184Q170 190 184 120Z" fill="#5f9f4a"/>`)}${when("g0", '<path d="M330 90q14-16 28 0t28 0M430 110q14-16 28 0t28 0" stroke="#e08a2e" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>')}
	${when("p0", `<path d="M330 236H480V286H330Z" fill="#9aa0a8"/>${at(370, 276, auto("#7d8792"), 0.9)}${at(436, 276, auto("#5a636e"), 0.9)}${at(405, 210, `<rect x="-22" y="-22" width="44" height="44" rx="6" fill="${BLUE}"/>${text("P", 36, "#fff")}`)}`)}
	${when("p1", `<path d="M320 286Q400 240 490 286Z" fill="#a4d38a"/><path d="M340 280H400M348 280V292M392 280V292M340 266H400" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><path d="M430 286L456 232 482 286M456 240H424L412 286" stroke="#d2423a" stroke-width="7" fill="none"/>${at(370, 280, figure("oma"), 0.32)}`)}`,
};
