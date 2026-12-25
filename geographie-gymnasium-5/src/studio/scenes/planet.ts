// Lernbereich 2: down to the middle of the earth, its shield, a school day
// that protects it, from your home to the globe, directions and heights.
import { figure } from "../people";
import { earth } from "./globe";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, MAPS, placed, shapes, stream, upperRhine } from "./maps";
import { at, type Picture, when } from "./picture";
import { arrow, house, night, outdoor, phone, sun, text, tree } from "./props";
import { CONTINENTS, onWorld } from "./world";

/* ---------- 1 a journey to the middle ---------- */
const R = 390;
/** Radius of each boundary, true to scale: 6371, 3471 and 1221 km. */
const MANTLE = Math.round((R * 3471) / 6371);
const INNER = Math.round((R * 1221) / 6371);
const quarter = (r: number, fill: string): string =>
	`<path d="M0 400V${400 - r}A${r} ${r} 0 0 1 ${r} 400Z" fill="${fill}"/>`;
const ray = (r: number): [number, number] => [Math.round(r * 0.72), Math.round(400 - r * 0.694)];
export const SHELLS = { kruste: ray(385), mantel: ray(300), aussen: ray(140), innen: ray(34) };
const porthole = (inside: string): string =>
	`<clipPath id="port"><circle cx="596" cy="164" r="140"/></clipPath><g clip-path="url(#port)">${inside}</g><circle cx="596" cy="164" r="140" fill="none" stroke="#c9d2dc" stroke-width="14"/>`;
const waves = (colour: string, width: number, y0: number, gap: number): string =>
	Array.from({ length: 8 }, (_, i) => `<path d="M440 ${y0 + i * gap}q39-24 78 0t78 0 78 0 78 0" fill="none" stroke="${colour}" stroke-width="${width}"/>`).join("");
const STOPS: [place: string, name: string, view: string][] = [
	[SHELLS.kruste.join(), "Start: Erdoberfläche", `<rect x="440" width="320" height="320" fill="#a9d8ee"/><path d="M440 200Q596 160 760 200V320H440Z" fill="#7dbb68"/>${at(560, 206, house(), 1.3)}${at(664, 210, tree("#4c873a", 0.7), 0.6)}`],
	[ray(377).join(), "Kruste: festes Gestein", `<rect x="440" width="320" height="320" fill="#8a6a4e"/><path d="M440 70L560 90 640 60 760 84M440 160L540 150 660 176 760 156M440 246L580 256 700 232 760 244M560 90L540 150M640 60L660 176M580 256L600 164" stroke="#5f452f" stroke-width="6" fill="none"/><path d="M596 0V190" stroke="#c9d2dc" stroke-width="16"/><path d="M576 184H616L596 226Z" fill="#6d7884"/>`],
	[ray(300).join(), "Mantel: heiß und zäh", `<rect x="440" width="320" height="320" fill="#d9622a"/>${waves("#f08a3c", 16, 30, 44)}${arrow(520, 250, 520, 90, "#ffe0b0", 9)}${arrow(676, 90, 676, 250, "#ffe0b0", 9)}`],
	[ray(140).join(), "äußerer Kern: flüssig", `<rect x="440" width="320" height="320" fill="#f6a01e"/><g class="waves">${waves("#ffd863", 18, 20, 38)}</g>`],
	["0,400", "innerer Kern: fest", `<rect x="440" width="320" height="320" fill="#ffe27a"/><path d="M596 60L690 114V216L596 268 502 216V114Z" fill="#fff3c0" stroke="#e0a92e" stroke-width="7"/><path d="M596 60V268M502 114L690 216M690 114L502 216" stroke="#e0a92e" stroke-width="4"/>${arrow(596, 20, 596, 74, RED, 9)}${arrow(596, 308, 596, 254, RED, 9)}${arrow(452, 164, 506, 164, RED, 9)}${arrow(740, 164, 686, 164, RED, 9)}`],
];
const capsule = '<circle r="21" fill="#fffdf6" stroke="#33415c" stroke-width="6"/><circle r="9" fill="#5aa9d6"/><path d="M-12 19L-20 30M12 19L20 30" stroke="#33415c" stroke-width="6" stroke-linecap="round"/>';
export const DEPTHS = ["0 km", "12 km tief", "bis 2900 km", "bis 5150 km", "6371 km tief"];
const inside = `<rect width="800" height="400" fill="#1b2350"/><circle cx="0" cy="400" r="${R + 12}" fill="#8fd0f0" opacity=".35"/>${quarter(R, "#6b4a2e")}${quarter(R - 9, "#d9622a")}${quarter(MANTLE, "#f6a01e")}${quarter(INNER, "#fff0a8")}`;
export const descent: Picture = {
	label: "Ein Viertel der Erde im Schnitt: außen die dünne Kruste, darunter der dicke Mantel, dann der äußere und der innere Kern; eine Kapsel fährt zum Mittelpunkt",
	art: `${inside}<path d="M${ray(R).join(" ")}L0 400" stroke="#fff" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>
	${STOPS.map(([where, name, view], i) => when(String(i), `${porthole(view)}${at(i === 4 ? 26 : Number(where.split(",")[0]), i === 4 ? 372 : Number(where.split(",")[1]), capsule)}${label(596, 346, name, "#fffdf6", INK, 36)}${label(i < 3 ? 110 : 250, i < 3 ? 32 : 60, DEPTHS[i], "#ffe08a", INK, 38)}`)).join("")}
	${when("namen", `${label(610, 60, "Erdkruste", "#fffdf6", BROWN, 40)}${label(610, 160, "Erdmantel", "#fffdf6", "#b0431a", 40)}${label(610, 250, "äußerer Kern", "#fffdf6", BROWN, 40)}${label(610, 340, "innerer Kern", "#fffdf6", BROWN, 40)}<path d="M500 60L${SHELLS.kruste[0]} ${SHELLS.kruste[1]}M500 160L230 200M470 250L${SHELLS.aussen[0] + 10} ${SHELLS.aussen[1]}M470 340L${SHELLS.innen[0] + 14} ${SHELLS.innen[1]}" stroke="#ffe08a" stroke-width="4"/>`)}`,
};
/** The earth as a peach. */
export const peach: Picture = {
	label: "Ein aufgeschnittener Pfirsich neben der aufgeschnittenen Erde: Haut, Fruchtfleisch und Stein, Kruste, Mantel und Kern",
	art: `<rect width="800" height="400" fill="#eef4f8"/><circle cx="200" cy="180" r="140" fill="#d9705a"/><circle cx="200" cy="180" r="134" fill="#ffc36b"/><ellipse cx="200" cy="180" rx="58" ry="66" fill="#8a4a2e"/><path d="M180 140q14 30 0 76M214 136q14 36 2 82" stroke="#6b3720" stroke-width="6" fill="none"/>${at(200, 40, '<path d="M0 4Q30-34 74-14 46 20 0 4Z" fill="#5f9f4a"/>')}
	<circle cx="600" cy="180" r="140" fill="#6b4a2e"/><circle cx="600" cy="180" r="135" fill="#d9622a"/><circle cx="600" cy="180" r="76" fill="#f6a01e"/><circle cx="600" cy="180" r="27" fill="#fff0a8"/>${label(200, 358, "dünne Haut", "#fffdf6", RED, 40)}${label(600, 358, "dünne Kruste", "#fffdf6", BROWN, 40)}${at(400, 180, text("≈", 80, INK))}`,
};

/* ---------- 2 continents by size, land and water ---------- */
const flat = placed("world", 0, 11, 1);
export const SIZE_ORDER = ["asien", "afrika", "nord", "sued", "antarktis", "europa", "austral"];
export const bySize: Picture = {
	label: "Weltkarte; ein Kontinent leuchtet farbig, die übrigen sind grau",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${flat.put(land(shapes("world", "continents"), "#cfc9ba", "#a59d8a", 0.6))}
	${SIZE_ORDER.map((id, i) => {
		const [, name, layer, colour, lon, lat] = CONTINENTS.find(([key]) => key === id) ?? CONTINENTS[0];
		const [x, y] = onWorld(lon, lat);
		return when(`${i + 1}`, `${flat.put(land(shapes("world", "continents", (l) => l === layer), colour, "#4a4438", 0.9))}${label(id === "antarktis" ? 400 : x, id === "antarktis" ? 312 : y + (id === "europa" ? -30 : 84), `${i + 1}. ${name}`, "#fffdf6", INK, 38)}`);
	}).join("")}
	${when("0", label(400, 360, "Wer ist am größten?", "#fffdf6", INK, 40))}`,
};
/** Ten squares: seven of water, three of land. */
export const share: Picture = {
	label: "Zehn gleich große Felder: sieben sind blau wie Wasser, drei grün wie Land",
	art: `<rect width="800" height="400" fill="#eef4f8"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${104 + (i % 5) * 122}" y="${70 + Math.floor(i / 5) * 122}" width="112" height="112" rx="10" fill="${i < 7 ? "#4f9fd0" : "#79b765"}"/>${i < 7 ? `<path d="M${120 + (i % 5) * 122} ${128 + Math.floor(i / 5) * 122}q20-16 40 0t40 0" stroke="#dff0fa" stroke-width="6" fill="none"/>` : `<path d="M${118 + (i % 5) * 122} ${160 + Math.floor(i / 5) * 122}l26-46 18 26 14-18 22 38Z" fill="#4c873a"/>`}`).join("")}${label(240, 352, "Wasser: 70 %", "#dcebfb", BLUE, 38)}${label(580, 352, "Land: 30 %", "#e2f3dc", GREEN, 38)}`,
};

/* ---------- 3 what shields the earth ---------- */
export const shield: Picture = {
	label: "Von der Sonne links fliegen Teilchen zur Erde; das Magnetfeld lenkt sie außen herum",
	art: `${night("#0f1334", "#24306c")}<circle cx="-30" cy="200" r="130" fill="#ffc53d"/>
	<g fill="none" stroke="#8fd0f0" stroke-width="5" opacity=".8"><path d="M560 200C500 60 660 20 680 200S500 340 560 200"/><path d="M560 200C420 40 760-60 780 200S420 360 560 200"/></g>${at(560, 200, earth(66, 12, 20))}
	<g fill="none" stroke="#ffb35c" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"><path d="M130 150C300 140 380 120 440 60S560 10 700 14"/><path d="M130 200C280 200 360 190 400 130"/><path d="M130 250C300 260 380 280 440 340S560 390 700 386"/></g>
	${label(280, 50, "Teilchen", "#fffdf6", "#a04a10", 38)}${label(330, 352, "Magnetfeld", "#fffdf6", BLUE, 38)}`,
};

/* ---------- 4 one school day, three choices ---------- */
const car = (colour: string): string =>
	`<path d="M-62-14V-36H-40L-22-62H30L48-36H64V-14Z" fill="${colour}"/><path d="M-14-54H4V-38H-26ZM12-54H26L38-38H12Z" fill="#dff0fa"/><circle cx="-34" cy="-12" r="14" fill="#2f2a3a"/><circle cx="36" cy="-12" r="14" fill="#2f2a3a"/>`;
const bus = `<rect x="-92" y="-88" width="184" height="74" rx="10" fill="#e0a92e"/><path d="M-80-78h34v28h-34ZM-38-78H-4v28h-34ZM4-78h34v28H4ZM46-78h34v28H46Z" fill="#dff0fa"/><circle cx="-54" cy="-12" r="15" fill="#2f2a3a"/><circle cx="54" cy="-12" r="15" fill="#2f2a3a"/>`;
const bike = `<g fill="none" stroke="#33415c" stroke-width="6"><circle cx="-34" cy="-24" r="23"/><circle cx="36" cy="-24" r="23"/><path d="M-34-24L-14-62H22L36-24M-14-62L4-24H-34M4-24L22-62M22-62V-74H34" stroke="${RED}"/></g>`;
export const day: Picture = {
	label: "Ein Schultag: ein Fahrzeug auf der Straße vor der Schule, ein Pausenbrot auf dem Tisch und ein Klassenzimmer mit oder ohne Licht",
	art: `${outdoor()}<rect y="322" width="800" height="50" fill="#7d8792"/><path d="M0 347H800" stroke="#fff" stroke-width="5" stroke-dasharray="34 26"/>
	<path d="M470 300V130H760V300Z" fill="#f2d79a"/><path d="M450 134L615 70 780 134Z" fill="#b5473a"/>${at(615, 110, text("Schule", 36, "#fffdf6"))}${[0, 1, 2].map((i) => `<rect x="${494 + i * 90}" y="166" width="62" height="52" fill="#5f7f9c"/>`).join("")}
	${when("l0", [0, 1, 2].map((i) => `<rect x="${494 + i * 90}" y="166" width="62" height="52" fill="#ffe27a"/>`).join(""))}
	${when("w0", `${at(210, 362, car("#b8332a"))}<g fill="#8a8f98"><circle cx="122" cy="330" r="20"/><circle cx="92" cy="306" r="26"/><circle cx="56" cy="276" r="32"/></g>`)}${when("w1", at(210, 366, bus))}${when("w2", `${at(210, 366, bike)}${at(212, 338, figure("malin"), 0.6)}`)}
	<rect x="24" y="24" width="300" height="148" rx="12" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/>${when("p0", `${at(110, 100, '<path d="M-46-34L46-40 54 34-40 40Z" fill="#dff0fa" stroke="#7fb8dc" stroke-width="5"/><path d="M-26-10H30V20H-26Z" fill="#c08a4e"/>')}${at(246, 100, '<path d="M-26 44V-24L-14-42H14L26-24V44Z" fill="#a9d6ee" stroke="#3f8fce" stroke-width="5"/><rect x="-14" y="-56" width="28" height="14" fill="#3f8fce"/>')}`)}${when("p1", `${at(110, 104, '<rect x="-54" y="-32" width="108" height="64" rx="10" fill="#79b765" stroke="#2c7040" stroke-width="5"/><path d="M-54-8H54" stroke="#2c7040" stroke-width="5"/>')}${at(246, 100, '<path d="M-24 46V-26H24V46Z" fill="#8fa3b5" stroke="#4d5a66" stroke-width="5"/><rect x="-16" y="-48" width="32" height="22" rx="5" fill="#4d5a66"/>')}`)}`,
};

/* ---------- 5 from your home to the whole earth ---------- */
const by = placed("bavaria", 190, 2, 0.87);
const de = placed("germany", 236, 2, 0.752);
const EUROPE = { x: -2133, y: -173, scale: 6 };
const pin = `<path d="M0 0C-20-24-24-36-24-46a24 24 0 0 1 48 0c0 10-4 22-24 46Z" fill="${RED}" stroke="#fff" stroke-width="4"/><circle cy="-46" r="9" fill="#fff"/>`;
const europe = ((): string => {
	const K = MAPS.world.proj.k * EUROPE.scale;
	const on = (lon: number, lat: number): [number, number] => [Math.round((lon + 180) * K + EUROPE.x), Math.round((84 - lat) * K + EUROPE.y)];
	const [x, y] = on(12.1, 47.9);
	return `<rect width="800" height="400" fill="#a8d3ea"/><g transform="translate(${EUROPE.x} ${EUROPE.y}) scale(${EUROPE.scale})">${land(shapes("world", "continents"), "#d6cfb8", "#fff", 0.25)}${land(shapes("world", "continents", (l) => l === "Europe"), "#9cc98a", "#fff", 0.3)}</g>${at(x, y, pin)}`;
})();
export const LADDER = ["Rosenheim", "Landkreis", "Bayern", "Deutschland", "Europa", "Erde"];
export const ladder: Picture = {
	label: "Derselbe Ort auf sechs Karten, von einem Stadtplan bis zum Globus; eine rote Nadel zeigt Rosenheim",
	art: `${when(
		"0",
		`<rect width="800" height="400" fill="#eef0df"/><path d="M620 0C600 120 680 240 640 400H730C760 260 690 120 710 0Z" fill="#7fb8dc"/><g stroke="#fff" stroke-width="22" fill="none"><path d="M0 120H800M0 290H800M180 0V400M420 0V400M180 120L420 290"/></g><g fill="#d8a48a">${[[40, 30, 90, 60], [220, 30, 150, 60], [460, 30, 110, 60], [40, 160, 100, 90], [330, 150, 60, 60], [460, 160, 90, 90], [220, 240, 60, 30], [40, 330, 100, 50], [220, 330, 160, 50], [460, 330, 120, 50]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}</g>${at(300, 200, pin)}`,
	)}${when(
		"1",
		`<rect width="800" height="400" fill="#dcebc6"/><path d="M430 0C420 120 470 200 440 400" stroke="#4f9fd0" stroke-width="14" fill="none"/><ellipse cx="640" cy="130" rx="96" ry="56" fill="#6fb5de"/>${at(640, 134, text("Chiemsee", 36, "#17406b"))}<path d="M0 190C200 180 420 230 800 250M400 200L380 0M400 210L300 400" stroke="#e0a92e" stroke-width="9" fill="none"/><g fill="#a8b48f"><path d="M40 400L130 300 220 400ZM520 400L620 300 720 400ZM190 400L260 330 330 400Z"/></g>${[[150, 90], [230, 300], [560, 60], [600, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#77706a"/>`).join("")}${at(400, 206, pin)}`,
	)}${when("2", `<rect width="800" height="400" fill="#dfe8d8"/><clipPath id="lby"><rect x="190" y="2" width="400" height="396" rx="10"/></clipPath><g clip-path="url(#lby)"><rect x="190" width="400" height="400" fill="#e4dccb"/>${by.put(`${land(shapes("bavaria", "states"), "#eee7d8", "#b9ae98", 1.4)}${land(shapes("bavaria", "countries"), "#e4dccb", "#b9ae98", 1.4)}${land(shapes("bavaria", "states", (id) => id === "Bayern"), "#ffe3a3", "#a8740c", 3)}${stream(shapes("bavaria", "rivers"), 3)}`)}</g>${at(...by.on(12.13, 47.86), pin)}`)}${when(
		"3",
		`<rect width="800" height="400" fill="#dcebf3"/><clipPath id="lde"><rect x="236" y="2" width="316" height="396" rx="10"/></clipPath><g clip-path="url(#lde)"><rect x="236" width="316" height="400" fill="#a8d3ea"/>${de.put(`${land(shapes("germany", "countries"), "#e4dccb", "#b9ae98", 1.2)}${land(shapes("germany", "states"), "#cfe3b4", "#fff", 1.6)}${land(shapes("germany", "states", (id) => id === "Bayern"), "#ffe3a3", "#a8740c", 2.4)}${stream(shapes("germany", "rivers") + upperRhine, 2.4)}`)}</g>${at(...de.on(12.13, 47.86), pin)}`,
	)}${when("4", europe)}${when("5", `${night("#0f1334", "#2b3a78")}${at(400, 200, earth(180, 12, 24))}${at(400, 132, pin, 0.8)}`)}
	${LADDER.map((name, i) => when(String(i), label([400, 400, 690, 690, 400, 400][i], 364, name, "#fffdf6", INK, 42))).join("")}`,
};

/* ---------- 6 directions ---------- */
export const SUN_STOPS: [time: string, x: number, y: number][] = [["morgens", 70, 236], ["vormittags", 210, 130], ["mittags", 400, 74], ["nachmittags", 590, 130], ["abends", 730, 236]];
export const sunPath: Picture = {
	label: "Blick nach Süden: links ist Osten, rechts Westen; die Sonne wandert in einem Bogen von links über die Mitte nach rechts",
	art: `<rect width="800" height="400" fill="#a9d8ee"/><path d="M0 250Q400 220 800 250V400H0Z" fill="#8cc478"/><path d="M70 236C160 20 640 20 730 236" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>
	${SUN_STOPS.map(([time, x, y], i) => when(String(i), `${sun(x, y, 32)}<path d="M400 344L${Math.round(400 + (400 - x) * 0.34)} ${i === 2 ? 390 : 372}" stroke="#4c6b3e" stroke-width="14" stroke-linecap="round" opacity=".55"/>${label(400, 144, time, "#fff0b8", INK, 38)}`)).join("")}
	${at(400, 348, figure("kian"), 0.5)}${label(70, 300, "Osten", "#fffdf6", INK, 40)}${label(400, 203, "Süden", "#fffdf6", RED, 40)}${label(720, 300, "Westen", "#fffdf6", INK, 40)}`,
};
export const ROSE: [id: string, name: string, turn: number][] = [["N", "Norden", 0], ["NO", "Nordosten", 45], ["O", "Osten", 90], ["SO", "Südosten", 135], ["S", "Süden", 180], ["SW", "Südwesten", 225], ["W", "Westen", 270], ["NW", "Nordwesten", 315]];
export const roseAt = (turn: number, r = 158): [number, number] => [Math.round(400 + Math.sin((turn * Math.PI) / 180) * r), Math.round(200 - Math.cos((turn * Math.PI) / 180) * r)];
export const rose: Picture = {
	label: "Eine Windrose mit acht Spitzen; oben ist Norden markiert",
	art: `<rect width="800" height="400" fill="#efe6cf"/><circle cx="400" cy="200" r="122" fill="#fffdf6" stroke="#cfc3a8" stroke-width="5"/>${ROSE.map(([, , turn], i) => `<g transform="translate(400 200) rotate(${turn})"><path d="M0-${i % 2 ? 84 : 116}L18-18 0 0Z" fill="${i % 2 ? "#8fa3b5" : "#33415c"}"/><path d="M0-${i % 2 ? 84 : 116}L-18-18 0 0Z" fill="${i % 2 ? "#c9d4de" : "#f4f0e4"}" stroke="#33415c" stroke-width="2"/></g>`).join("")}
	${ROSE.map(([id, , turn]) => {
		const [x, y] = roseAt(turn);
		return id === "N" ? at(x, y - 4, text("N", 46, RED)) : `${when("namen", at(x, y, text(id, 42, INK)))}${when("0", `<circle cx="${x}" cy="${y}" r="24" fill="#fffdf6" stroke="#8a7a5a" stroke-width="4"/>`)}`;
	}).join("")}`,
};
export const TOWNS: [name: string, lon: number, lat: number, dx: number, dy: number][] = [["Ingolstadt", 11.42, 48.77, -122, -6], ["Passau", 13.45, 48.57, -30, -46], ["Garmisch", 11.1, 47.5, -112, 24], ["Augsburg", 10.9, 48.37, -112, 0], ["München", 11.58, 48.14, 92, 30]];
const near = placed("bavaria", -60, -330, 1.6);
export const onNear = (lon: number, lat: number): [number, number] => near.on(lon, lat);
export const fromMunich: Picture = {
	label: "Karte von Südbayern mit München in der Mitte; darum Ingolstadt, Passau, Garmisch-Partenkirchen und Augsburg",
	art: `<rect width="800" height="400" fill="#e4dccb"/>${near.put(`${land(shapes("bavaria", "states"), "#eee7d8", "#b9ae98", 1.4)}${land(shapes("bavaria", "states", (id) => id === "Bayern"), "#ffe9b8", "#a8740c", 2.4)}${stream(shapes("bavaria", "rivers"), 2.6)}`)}
	${TOWNS.map(([name, lon, lat, dx, dy]) => {
		const [x, y] = near.on(lon, lat);
		return `<circle cx="${x}" cy="${y}" r="${name === "München" ? 15 : 12}" fill="${name === "München" ? RED : INK}" stroke="#fff" stroke-width="4"/>${label(x + dx, y + dy, name, "#fffdf6", name === "München" ? RED : INK, 36)}`;
	}).join("")}${arrow(744, 96, 744, 34, INK, 8)}${at(744, 122, text("N", 40))}`,
};

/* ---------- 7 three ways to show a mountain ---------- */
const layers = (art: (rx: number, ry: number, i: number) => string): string =>
	Array.from({ length: 5 }, (_, i) => art(330 - i * 66, 170 - i * 34, i)).join("");
export const heights: Picture = {
	label: "Derselbe Berg von oben, dargestellt mit Höhenlinien, mit Höhenschichten oder mit Schummerung",
	art: `<rect width="800" height="400" fill="#eef0df"/>${when("0", `${layers((rx, ry, i) => `<ellipse cx="${400 + i * 14}" cy="200" rx="${rx}" ry="${ry}" fill="none" stroke="#a5713f" stroke-width="5"/>`)}${[["200", 120], ["400", 252]].map(([n, x]) => label(Number(x), 200, String(n), "#eef0df", BROWN, 36)).join("")}`)}
	${when("1", `<rect width="800" height="400" fill="#9ccf86"/>${layers((rx, ry, i) => `<ellipse cx="${400 + i * 14}" cy="200" rx="${rx}" ry="${ry}" fill="${["#cfe08e", "#f0e08e", "#dcb066", "#a5713f", "#ffffff"][i]}"/>`)}`)}
	${when("2", `<defs><linearGradient id="hs" x1=".1" y1=".1" x2=".9" y2=".9"><stop stop-color="#fdfcf4"/><stop offset=".45" stop-color="#d5d2c2"/><stop offset="1" stop-color="#6f6c62"/></linearGradient></defs>${layers((rx, ry, i) => `<ellipse cx="${400 + i * 14}" cy="200" rx="${rx}" ry="${ry}" fill="url(#hs)" opacity=".62"/>`)}${sun(70, 60, 26)}${arrow(120, 90, 196, 128, "#c98a1a", 9)}`)}
	${["Höhenlinien", "Höhenschichten", "Schummerung"].map((name, i) => when(String(i), label(400, 364, name, "#fffdf6", INK, 40))).join("")}`,
};
/** Two ways to one summit; the lines tell which one is steep. */
export const twoWays: Picture = {
	label: "Karte eines Berges mit Höhenlinien und zwei Wegen zum Gipfel: Weg A links quert eng liegende Linien, Weg B rechts weit auseinander liegende",
	art: `<rect width="800" height="400" fill="#eef4dc"/>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${430 - i * 42}" cy="200" rx="${352 - i * 62}" ry="${180 - i * 30}" fill="${["#e2ecc4", "#e8e3ae", "#e6d093", "#d9b678", "#c99a5c", "#b98048"][i]}" stroke="#8a5a2b" stroke-width="3"/>`).join("")}
	<path d="M60 232L212 200" stroke="${RED}" stroke-width="8" stroke-dasharray="16 10"/><path d="M752 250C660 260 560 180 440 220S300 190 226 202" stroke="${BLUE}" stroke-width="8" stroke-dasharray="16 10" fill="none"/>${at(220, 200, `<path d="M0-22L20 14H-20Z" fill="${INK}"/>`)}${label(70, 300, "Weg A", "#fffdf6", RED, 40)}${label(690, 320, "Weg B", "#fffdf6", BLUE, 40)}`,
};

/* ---------- 8 position by satellite ---------- */
export const PARK = { x0: 170, y0: 330, dx: 116, dy: 66, goal: [3, 2] as [number, number] };
/** Metres between the steps: 0,0001° north and east at the latitude of Munich. */
export const stepsAway = ([n, e]: number[]): number =>
	Math.round(Math.hypot((n - PARK.goal[0]) * 11.1, (e - PARK.goal[1]) * 7.4));
const you = `<circle r="26" fill="#3f8fce" opacity=".3"/><circle r="13" fill="${BLUE}" stroke="#fff" stroke-width="5"/>`;
export const cache: Picture = {
	label: "Ein Park von oben auf dem Bildschirm eines Handys; ein blauer Punkt zeigt, wo du stehst",
	art: `<rect width="800" height="400" fill="#2f2a3a"/><rect x="24" y="20" width="752" height="360" rx="14" fill="#cfe6b8"/><path d="M24 300C200 280 300 360 520 330S700 300 776 320" stroke="#f4efe0" stroke-width="22" fill="none"/><path d="M200 20C240 140 180 220 260 316" stroke="#f4efe0" stroke-width="18" fill="none"/><ellipse cx="640" cy="120" rx="96" ry="56" fill="#7fc0e4"/>${[[96, 96], [320, 80], [360, 130], [470, 70], [520, 240], [690, 240], [96, 220]].map(([x, y]) => `<g fill="#5f9f4a"><circle cx="${x}" cy="${y}" r="26"/><circle cx="${x + 20}" cy="${y + 12}" r="18"/></g>`).join("")}
	${Array.from({ length: 5 }, (_, n) => Array.from({ length: 5 }, (_, e) => when(`n${n}+e${e}`, at(PARK.x0 + e * PARK.dx, PARK.y0 - n * PARK.dy, you))).join("")).join("")}
	${when("n3+e2", at(PARK.x0 + 2 * PARK.dx + 34, PARK.y0 - 3 * PARK.dy - 10, '<rect x="-22" y="-14" width="44" height="30" rx="5" fill="#8a5a2b" stroke="#ffe08a" stroke-width="5"/><path d="M-22-2H22" stroke="#ffe08a" stroke-width="4"/>'))}`,
};
const satellite = `<g transform="rotate(-20)"><rect x="-16" y="-14" width="32" height="28" rx="5" fill="#e0a92e"/><path d="M-62-10H-18V10H-62ZM18-10H62V10H18Z" fill="#3f6fc0" stroke="#dfe8f2" stroke-width="3"/></g>`;
export const gps: Picture = {
	label: "Mehrere Satelliten senden Signale zu einem Handy am Boden",
	art: `${night("#141a3d", "#5a78b8")}<path d="M0 340Q400 290 800 340V400H0Z" fill="#6fae5a"/>${[[110, 90], [320, 56], [520, 64], [700, 110]].map(([x, y]) => `${at(x, y, satellite)}<path d="M${x} ${y + 26}L400 214" stroke="#ffe08a" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round"/>`).join("")}
	${at(400, 392, phone(110, 180, `<rect x="-46" y="-162" width="92" height="140" fill="#cfe6b8"/>${at(0, -92, you)}`))}${when("0", label(640, 340, "Hier bist du!", "#fffdf6", BLUE, 40))}
	${when("leer", `${at(400, 392, phone(110, 180, `<rect x="-46" y="-162" width="92" height="140" fill="#1b1826"/><rect x="-28" y="-106" width="50" height="28" rx="5" fill="none" stroke="#d2423a" stroke-width="6"/><rect x="23" y="-98" width="7" height="12" fill="#d2423a"/><rect x="-23" y="-101" width="9" height="18" fill="#d2423a"/>`))}${label(640, 340, "Akku leer", "#fde6df", RED, 40)}`)}`,
};
