// The Nile: its map, its year, its ships, fields and the dam of today.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes, stream } from "./maps";
import { at, move, type Picture, when } from "./picture";
import { sun, text } from "./props";

const eg = placed("egypt", 200, 10, 1);
const nile = shapes("egypt", "rivers");
const DELTA: [number, number][] = [[31.25, 30.05], [30.35, 30.75], [29.95, 31.25], [30.6, 31.5], [31.25, 31.6], [31.85, 31.5], [32.3, 31.28], [31.9, 30.85]];
const delta = `M${DELTA.map(([lon, lat]) => eg.on(lon, lat).map((n) => n.toFixed(0)).join(" ")).join("L")}Z`;
const place = (lon: number, lat: number, name: string, x: number, y: number, colour = INK): string => {
	const [px, py] = eg.on(lon, lat);
	return `<path d="M${x} ${y}L${px} ${py}" stroke="${INK}" stroke-width="3"/><circle cx="${px}" cy="${py}" r="8" fill="${RED}" stroke="#fff" stroke-width="3"/>${label(x, y, name, "#fffdf6", colour, 36)}`;
};
export const nileMap: Picture = {
	label: "Karte von Ägypten: Der Nil fließt von Süden nach Norden durch die Wüste und mündet mit einem breiten Delta ins Mittelmeer",
	art: `<rect width="800" height="400" fill="#8fc7e4"/><clipPath id="eg-frame"><rect x="200" y="10" width="380" height="380"/></clipPath><path d="M0 60H200V400H0ZM580 0H800V400H580Z" fill="#f0dcae"/><g clip-path="url(#eg-frame)">${eg.put(`${land(shapes("egypt", "countries"), "#f0dcae", "#c9a566", 2)}${stream(nile, 26, "#7fb35f", 'opacity=".9"')}`)}<path d="${delta}" fill="#7fb35f"/>${eg.put(stream(nile, 7, "#2f6db5"))}<path d="M${eg.on(31.25, 30.05).join(" ")}L${eg.on(30.5, 31.45).join(" ")}M${eg.on(31.25, 30.05).join(" ")}L${eg.on(31.8, 31.48).join(" ")}" stroke="#2f6db5" stroke-width="6"/>${when("damm", eg.put(land(shapes("egypt", "lakes"), "#2f6db5")))}</g>
	${label(130, 34, "Mittelmeer", "#fffdf6", BLUE, 36)}${when("0", `${label(110, 250, "Wüste", "#fffdf6", BROWN, 40)}${label(690, 250, "Wüste", "#fffdf6", BROWN, 40)}`)}
	${when("lauf", `${at(...eg.on(31.4, 27.6), `<path d="M56 60L30-30M14-14L28-34 46-20" stroke="${RED}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}${label(660, 150, "nach Norden", "#fffdf6", RED, 38)}`)}
	${when("delta", `<path d="M660 90L${eg.on(31.5, 31.0).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(660, 90, "Nildelta", "#fffdf6", GREEN, 38)}`)}${when("gruen", `<path d="M120 170L${eg.on(30.9, 27.7).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(120, 170, "Fruchtland", "#fffdf6", GREEN, 36)}`)}
	${when("orte", place(31.24, 30.04, "Kairo", 108, 110) + place(32.9, 24.09, "Assuan", 690, 330))}${when("damm", `<path d="M120 330L${eg.on(32.2, 22.9).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(126, 330, "Stausee", "#fffdf6", BLUE, 36)}`)}`,
};

/* ---------- a year on the river ---------- */
const WATER = [336, 312, 276, 330, 334, 336];
const hut = '<path d="M-34 0V-40H34V0Z" fill="#c99a5e"/><path d="M-38-40H38V-48H-38Z" fill="#a87a44"/><path d="M-10 0V-24H8V0Z" fill="#5c3d22"/>';
const palm = '<path d="M0 0C6-40 2-70-6-96" stroke="#8a5a2b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-6-96C-46-114-56-82-54-68-40-86-24-90-6-96 24-112 46-88 48-70 30-90 12-94-6-96-14-76-30-68-34-54-16-66-6-80-6-96 0-74 14-66 22-52 20-74 8-86-6-96Z" fill="#3f8a4a"/>';
const grain = (x: number, y: number, h = 40): string =>
	`<path d="M${x} ${y}V${y - h}" stroke="#c99a2e" stroke-width="4"/><path d="M${x} ${y - h - 20}c-9 8-9 18 0 24 9-6 9-16 0-24Z" fill="#e8b93c"/>`;
export const nileYear: Picture = {
	label: "Blick auf das Niltal: in der Mitte der Fluss, daneben die Felder, dahinter Wüste und Pyramiden; das Wasser steigt und sinkt",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(70, 60, 28)}<path d="M0 210C160 180 300 214 460 196S700 186 800 206V400H0Z" fill="#e9c884"/><path d="M470 200L540 104 612 200ZM580 202L640 124 700 202Z" fill="#dcb060"/><path d="M540 104L612 200H556ZM640 124L700 202H652Z" fill="#bf8f3a"/>
	<path d="M0 262C130 246 200 252 300 300H500C600 252 700 246 800 262V400H0Z" fill="#a8793f"/>${when("3", '<path d="M0 262C130 246 200 252 300 300H500C600 252 700 246 800 262V292C700 276 610 280 520 326H280C190 280 100 276 0 292Z" fill="#4a3222"/>')}${when("4", '<path d="M0 262C130 246 200 252 300 300H500C600 252 700 246 800 262V292C700 276 610 280 520 326H280C190 280 100 276 0 292Z" fill="#5c4028"/>')}${when("0 1", '<g stroke="#7d5628" stroke-width="4" fill="none"><path d="M60 276l18 14 22-8M150 272l16 16 24-4M620 280l20 12 20-10M720 272l14 16 24-6"/></g>')}
	${WATER.map((y, i) => when(String(i), i === 2 ? `<path d="M0 ${y}H800V400H0Z" fill="#3f8fce"/><path d="M40 300q24-12 48 0t48 0 48 0M560 306q24-12 48 0t48 0 48 0M300 330q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/>` : `<path d="M${(300 - (336 - y) * 1.6).toFixed(0)} ${y}H${(500 + (336 - y) * 1.6).toFixed(0)}L540 400H260Z" fill="#3f8fce"/><path d="M330 ${y + 26}q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/>`)).join("")}
	${at(60, 236, hut)}${at(130, 238, hut, 0.8)}${at(200, 240, palm, 0.9)}${at(740, 238, palm)}
	${when("4", `<g fill="#6fae57">${[30, 80, 130, 180, 230, 570, 620, 670, 720, 770].map((x, i) => `<path d="M${x} ${286 + (i % 2) * 8}q-7-16-12-17 10-2 13 7 3-10 12-9-6 5-9 19Z"/>`).join("")}</g>${at(650, 352, figure("peasant", { right: [44, -96, 52, -74], holds: '<path d="M44-78H68L62-54H50Z" fill="#b08050"/>' }), 0.72)}`)}${when("5", `${Array.from({ length: 18 }, (_, i) => grain(20 + (i % 9) * 27, 306 + Math.floor(i / 9) * 22)).join("")}${Array.from({ length: 18 }, (_, i) => grain(570 + (i % 9) * 26, 306 + Math.floor(i / 9) * 22)).join("")}${at(520, 372, figure("peasant", { right: [46, -100, 54, -84], holds: '<path d="M54-84C80-96 88-70 70-60" stroke="#8a94a0" stroke-width="7" fill="none"/>' }), 0.72)}`)}
	${["Trockenzeit", "Der Nil steigt", "Überschwemmung", "Schlamm bleibt", "Aussaat", "Ernte"].map((name, i) => when(String(i), label(430, 44, name, "#fffdf6", [BROWN, BLUE, BLUE, BROWN, GREEN, BROWN][i], 44))).join("")}`,
};
/** Look s0/s1: sail down or up, r0/r1: to the north or to the south. */
export const sailing: Picture = {
	label: "Ein ägyptisches Schiff auf dem Nil; ein blauer Pfeil zeigt die Strömung nach Norden, ein grauer Pfeil den Wind nach Süden",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(730, 60, 28)}<path d="M0 214C200 190 500 204 800 188V300H0Z" fill="#e9c884"/>${at(690, 214, palm, 0.9)}${at(180, 226, hut)}<path d="M0 236H800V400H0Z" fill="#3f8fce"/><path d="M40 380q24-12 48 0t48 0 48 0M560 384q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/>
	${label(92, 44, "Norden", "#fffdf6", BLUE, 38)}${label(560, 44, "Süden", "#fffdf6", RED, 38)}
	<path d="M330 366H186M206 348L182 366 206 384" stroke="#0f3f73" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(440, 366, "Strömung", "#fffdf6", BLUE, 36)}<path d="M180 118H300M282 102L304 118 282 134" stroke="#5b6472" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(104, 118, "Wind", "#fffdf6", INK, 36)}
	${move("s0+r0:300,316 s1+r0:420,316 s0+r1:400,316 s1+r1:580,316", `<path d="M-120-44C-100 6 90 6 128-54L104-40H-96Z" fill="#a8693c"/><path d="M-96-40H104L98-26H-92Z" fill="#c98a55"/><path d="M0-40V-190" stroke="#6b4a2a" stroke-width="9"/>${when("s1", '<path d="M-6-184H70C96-140 96-104 70-70H-6C16-110 16-146-6-184Z" fill="#fffaf0" stroke="#cfc3a8" stroke-width="4"/>')}${when("s0", '<path d="M-54-176H60V-162H-54Z" fill="#fffaf0" stroke="#cfc3a8" stroke-width="4"/>')}<path d="M-80-42V-78H-38V-42Z" fill="#cfc4b0" stroke="#a89c80" stroke-width="4"/>${at(72, -36, figure("peasant", {}), 0.5)}`)}`,
};
/** Fields after the flood (0), measuring (1), new borders (2). */
export const fields: Picture = {
	label: "Felder am Nil von oben: Zwei Menschen spannen ein Seil mit Knoten, dann haben die Felder neue Grenzen; rechts hebt ein Schaduf Wasser",
	art: `<rect width="800" height="400" fill="#6b4a2e"/><path d="M0 0H560V64C400 84 200 50 0 74Z" fill="#3f8fce"/><path d="M40 34q24-12 48 0t48 0 48 0M300 38q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/><g fill="#54391f" opacity=".7"><ellipse cx="120" cy="180" rx="70" ry="18"/><ellipse cx="330" cy="270" rx="90" ry="20"/><ellipse cx="460" cy="150" rx="60" ry="14"/><ellipse cx="180" cy="350" rx="80" ry="16"/></g>
	${when("2", '<path d="M20 104H270V240H20Z" fill="#7fb35f"/><path d="M290 104H540V240H290Z" fill="#e0b83e"/><path d="M20 260H270V390H20Z" fill="#e0b83e"/><path d="M290 260H540V390H290Z" fill="#7fb35f"/>')}
	${when("1 2", `<path d="M30 250H530" stroke="#fffaf0" stroke-width="7"/><g fill="#8a5a2b">${[30, 155, 280, 405, 530].map((x) => `<circle cx="${x}" cy="250" r="11"/>`).join("")}</g>${at(90, 330, figure("scribe", { right: [44, -96, 40, -78] }), 0.62)}${at(480, 330, figure("peasant", { left: [-44, -96, -40, -78] }), 0.62)}`)}
	<path d="M560 0H800V400H560Z" fill="#cfe8f4"/><path d="M560 330H640V400H560Z" fill="#3f8fce"/><path d="M640 236H800V400H640Z" fill="#a8793f"/><path d="M640 236H800V250H640Z" fill="#7fb35f"/>${at(700, 236, '<path d="M0 0V-96" stroke="#6b4a2a" stroke-width="10"/><path d="M-106-70L62-118" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><circle cx="62" cy="-112" r="19" fill="#7a5236"/><path d="M-104-70V70" stroke="#c9a566" stroke-width="4"/><path d="M-120 68H-88L-94 104H-114Z" fill="#b5683c"/>')}${label(682, 34, "Schaduf", "#fffdf6", BROWN, 36)}`,
};
export const calendar: Picture = {
	label: "Ein ägyptischer Kalender: zwölf Kästchen mit je 30 Tagen und fünf einzelne Tage",
	art: `<rect width="800" height="400" fill="#f1e2bd"/><rect x="40" y="30" width="560" height="340" rx="10" fill="#fff6df" stroke="#c9a566" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => at(112 + (i % 4) * 138, 90 + Math.floor(i / 4) * 110, `<rect x="-56" y="-42" width="112" height="84" rx="8" fill="${["#8fc7e4", "#9fce86", "#f0c56a"][Math.floor(i / 4)]}"/>${text("30", 50)}`)).join("")}${Array.from({ length: 5 }, (_, i) => at(700, 60 + i * 62, `<circle r="26" fill="${RED}"/>${text("1", 40, "#fff")}`)).join("")}${label(700, 364, "+ 5 Tage", "#fffdf6", RED, 36)}`,
};

/* ---------- then and now ---------- */
export const dam: Picture = {
	label: "Schnitt durch das Niltal: links der Süden, rechts der Norden; früher frei fließend, heute mit Staudamm, Stausee und Turbine",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(90, 54, 28)}<path d="M0 230C260 226 300 250 420 300L800 316V400H0Z" fill="#c99a5e"/>
	${when("z0", `${when("m0", '<path d="M0 214C260 212 300 236 420 286L800 302V324L420 312C300 260 260 236 0 240Z" fill="#3f8fce"/>')}${when("m1", '<path d="M0 194C260 192 300 216 420 262L800 268V324L420 312C300 260 260 236 0 240Z" fill="#3f8fce"/><path d="M500 292H790" stroke="#4a3222" stroke-width="14"/><path d="M470 280q20-10 40 0t40 0 40 0 40 0 40 0" stroke="#bfe1f0" stroke-width="6" fill="none"/>')}`)}
	${when("z1", `<path d="M0 120H372V270C300 244 260 236 0 240Z" fill="#3f8fce"/><path d="M0 240C260 236 300 244 372 270V284C300 262 260 250 0 254Z" fill="#4a3222"/><path d="M364 92H410L462 330H352Z" fill="#aab3c0"/><path d="M364 92H410V106H364Z" fill="#77808e"/><path d="M440 292L800 306V324L450 312Z" fill="#3f8fce"/>${at(412, 262, `<circle r="26" fill="#fffdf6" stroke="#5b6472" stroke-width="5"/><g class="turning"><path d="M0 0L-6-20H6ZM0 0L20-6V6ZM0 0L6 20H-6ZM0 0L-20 6V-6Z" fill="${BLUE}"/></g>`)}<path d="M420 236L500 130H790" stroke="#5c4632" stroke-width="4" fill="none"/>${at(600, 160, '<path d="M0-40L-18-6H-2L-8 24 18-14H2L12-40Z" fill="#ffc94d" stroke="#b9770e" stroke-width="3"/>')}`)}
	${when("z0+m0", '<g stroke="#9c7a3a" stroke-width="5" fill="none"><path d="M560 300v-20M620 302v-20M680 304v-20M740 306v-20"/></g>')}${when("z1", `<g fill="#6fae57">${Array.from({ length: 9 }, (_, i) => `<path d="M${490 + i * 36} 300q-9-24-16-25 13-2 17 10 4-14 16-12-8 6-12 27Z"/>`).join("")}</g>${at(724, 296, `<path d="M-30 0V-52C-14-60 14-60 30-52V0Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="4"/><path d="M-30-40H30V-22H-30Z" fill="${GREEN}"/>`)}`)}
	${when("z0", `${label(400, 40, "früher", "#fffdf6", BROWN, 44)}`)}${when("z1", `${label(560, 40, "heute", "#fffdf6", BLUE, 44)}${label(180, 170, "Stausee", "#fffdf6", BLUE, 38)}${label(210, 300, "Schlamm bleibt hier", "#fffdf6", BROWN, 35)}`)}${when("z0+m1", label(620, 220, "Flut mit Schlamm", "#fffdf6", BROWN, 36))}
	${label(96, 372, "Süden", "#fffdf6", INK, 35)}${label(706, 372, "Norden", "#fffdf6", INK, 35)}`,
};
