// Pictures of the fifth stop, a day in Bordeaux: the school, the afternoon,
// the clock, tomorrow's plan and an invitation.
import { figure, head } from "../people";
import { BLUE, GREEN, glow, INK, label, line, plate, PURPLE, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { clock, cloud, house, indoor, openBook, outdoor, pencil, phone, shelf, table, text, thought, tree } from "./props";
import { bowl, bus, football, racket, tablet, tennisBall } from "./things";

/* ---------- the school with its open front ---------- */
/** Middle of each room, for taps in the picture. */
export const ROOMS = { salle: [288, 128], biblio: [612, 128], cantine: [222, 302], cour: [560, 306] } as const;
const room = (x: number, y: number, wall: string): string =>
	`<rect x="${x}" y="${y}" width="344" height="168" fill="${wall}"/><path d="M${x} ${y + 150}h344v18h-344Z" fill="#a9713f"/>`;
export const openSchool: Picture = {
	label:
		"Schule in Bordeaux, vorne offen: oben Klassenzimmer und Bibliothek, unten Mensa und Schulhof; in jedem Raum tun die Kinder etwas anderes",
	art: `<rect width="800" height="400" fill="#a9dbef"/><path d="M20 24L400-30 780 24Z" fill="#a94f43"/><rect x="36" y="20" width="728" height="372" fill="#fff8ec"/>${room(50, 34, "#e3efd8")}${room(406, 34, "#f6dfc0")}${room(50, 218, "#dcebf4")}<rect x="406" y="218" width="344" height="168" fill="#bfe3f2"/><path d="M406 356h344v30H406Z" fill="#8fbf74"/>
	${when("salle", glow(222, 128, 160, 74))}${when("biblio", glow(580, 128, 160, 74))}${when("cantine", glow(222, 310, 160, 74))}${when("cour", glow(580, 310, 160, 74))}
	<rect x="70" y="50" width="130" height="72" rx="5" fill="#2f5b4a" stroke="#8a5a34" stroke-width="6"/>${at(262, 184, figure("lina", { mood: "happy", glance: 3, right: [40, -104, 48, -84] }), 0.62)}${at(332, 184, table(100, "#c98a55", 56))}${at(334, 126, pencil(62), 1, -38)}
	${at(480, 184, shelf(120, 124, 2, 6))}${at(612, 184, figure("noe", { mood: "happy", left: [-34, -96, -14, -88], right: [34, -96, 14, -88] }), 0.64)}${at(612, 134, openBook(66))}
	${at(222, 368, table(250, "#c98a55", 56))}${at(150, 312, bowl("#e9874b"), 0.6)}${at(290, 312, bowl("#4f94bd"), 0.6)}${at(222, 368, figure("zoe", { mood: "happy", seated: true }), 0.66)}
	${at(700, 372, tree(), 0.68)}${at(520, 380, figure("leo", { mood: "happy", right: [46, -110, 60, -128] }), 0.66)}${at(600, 380, football, 0.9)}
	${when("salle", at(134, 86, text("écrire", 40, "#fff")))}${when("biblio", at(696, 62, plate(100, "lire", BLUE, "#fff")))}${when("cantine", at(222, 250, plate(170, "manger", BLUE, "#fff")))}${when("cour", at(560, 250, plate(130, "jouer", BLUE, "#fff")))}`,
};

/* ---------- taking things and taking the bus ---------- */
const crowd = [
	at(170, 392, figure("lina", { mood: "happy", right: [48, -110, 66, -104] }), 1.04),
	`${at(120, 392, figure("lina", { mood: "happy" }), 0.98)}${at(228, 392, figure("noe", { mood: "happy", right: [48, -110, 66, -104] }), 0.98)}`,
	`${at(120, 392, figure("zoe", { mood: "happy" }), 0.98)}${at(228, 392, figure("leo", { mood: "happy", right: [48, -110, 66, -104] }), 0.86)}`,
];
export const afternoon: Picture = {
	label:
		"Nachmittag in Bordeaux: links die gewählten Personen, rechts das, was sie nehmen: Ball, Bus oder Tablet",
	art: `${outdoor("#a9dbef", "#f4f8ea", "#c4dfae", "#d8c9a8")}${at(660, 60, cloud(), 0.8)}${at(420, 330, house("#f0d2a0", "#a94f43"), 0.9)}${at(730, 336, tree(), 0.9)}
	${crowd.map((art, i) => when(`a${i}`, art, "drop-in")).join("")}
	${when("b0", at(540, 390, football, 2.4), "drop-in")}${when("b1", at(550, 392, bus(), 1.36), "drop-in")}${when("b2", at(540, 386, tablet(`${at(-20, -40, racket, 0.4)}${at(26, -38, tennisBall)}`), 1.6), "drop-in")}
	${["prends", "prenons", "prennent"].map((form, i) => when(`a${i}`, label(200, 60, ["je ", "nous ", "ils "][i] + form, "#fffdf6", [BLUE, GREEN, RED][i], 48))).join("")}`,
};

/* ---------- the clock of the day ---------- */
const hourHand = (hour: number, quarter: number): string =>
	`<path d="M0 0V-74" stroke="#2c2435" stroke-width="13" stroke-linecap="round" transform="rotate(${hour * 30 + quarter * 7.5})"/>`;
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const DARK = [0, 1, 2, 3, 4, 5, 6, 20, 21, 22, 23].map((h) => `h${h}`).join(" ");
const LIGHT = HOURS.slice(7, 20).map((h) => `h${h}`).join(" ");
const wedge = (quarter: number): string => {
	const a = (quarter * Math.PI) / 2;
	const [x, y] = [Math.sin(a) * 112, -Math.cos(a) * 112];
	return `<path d="M0 0V-112A112 112 0 ${quarter > 2 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)}Z" fill="#ffd166" opacity=".6"/>`;
};
const scenes: [string, string][] = [
	["h7 h8 h9 h10 h11 h14 h15 h16", at(690, 374, house("#f0d2a0", "#a94f43"), 0.9)],
	["h12 h13 h19 h18", at(690, 360, bowl("#e9874b"), 1.4)],
	["h17", at(690, 372, football, 1.8)],
];
export const dayClock: Picture = {
	label:
		"Große Uhr, deren Zeiger der eingestellten Zeit folgen; daneben die Zeit in Ziffern und ein Himmel, der hell oder dunkel ist",
	art: `${when(LIGHT, '<rect width="800" height="400" fill="#bfe6f5"/><circle cx="716" cy="70" r="44" fill="#ffc94d"/>')}${when(DARK, '<rect width="800" height="400" fill="#1f2a55"/><circle cx="716" cy="70" r="40" fill="#fff0b8"/><circle cx="732" cy="58" r="34" fill="#1f2a55"/><g fill="#fff6cf"><circle cx="460" cy="40" r="3"/><circle cx="600" cy="80" r="3"/><circle cx="540" cy="120" r="2"/><circle cx="50" cy="60" r="3"/><circle cx="400" cy="30" r="2"/></g>')}
	<path d="M0 340H800V400H0Z" fill="#7a9a6a"/>
	<g transform="translate(212 196)"><circle r="172" fill="#5c4632"/><circle r="158" fill="#fff8e6"/>${[1, 2, 3].map((m) => when(`m${m}`, wedge(m))).join("")}${Array.from({ length: 12 }, (_, i) => {
		const a = ((i + 1) * Math.PI) / 6;
		return at(Number((Math.sin(a) * 130).toFixed(1)), Number((-Math.cos(a) * 130).toFixed(1)), text(String(i + 1), 40));
	}).join("")}${Array.from({ length: 12 }, (_, h) => [0, 1, 2, 3].map((m) => when(`h${h}+m${m} h${h + 12}+m${m}`, hourHand(h, m))).join("")).join("")}${[0, 1, 2, 3].map((m) => when(`m${m}`, `<path d="M0 0V-104" stroke="#a8323a" stroke-width="8" stroke-linecap="round" transform="rotate(${m * 90})"/>`)).join("")}<circle r="10" fill="#a8323a"/></g>
	<rect x="414" y="146" width="308" height="112" rx="18" fill="#2f2a3a"/>${HOURS.map((h) => when(`h${h}`, `<text x="542" y="228" text-anchor="end" font-size="84" font-weight="700" fill="#ffd166">${h}</text>`)).join("")}${[0, 1, 2, 3].map((m) => when(`m${m}`, line(`:${m ? m * 15 : "00"}`, 548, 228, "#ffd166", 84))).join("")}
	${scenes.map(([looks, art]) => when(looks, art)).join("")}`,
};

/* ---------- now and tomorrow ---------- */
const doing = [
	`${at(0, 0, racket, 0.8)}${at(48, -70, tennisBall)}`,
	at(0, -6, openBook(120)),
	at(0, 0, bus(), 0.62),
];
const plans = ["je joue", "je lis", "je prends le bus"];
const later = ["jouer", "lire", "prendre le bus"];
export const nowAndTomorrow: Picture = {
	label:
		"Links das Schild maintenant oder demain, in der Mitte Lina; was sie jetzt tut, ist bei ihr, was sie vorhat, steht in einer Gedankenblase",
	art: `${indoor("#e2eef2", "#b98f64")}
	${at(250, 394, figure("lina", { mood: "happy", glance: 4, right: [46, -106, 62, -96] }), 1.14)}
	${when("t0", at(176, 60, plate(312, "maintenant", BLUE, "#fff", 46)), "drop-in")}${when("t1", at(130, 60, plate(220, "demain", PURPLE, "#fff", 46)), "drop-in")}
	${doing.map((art, i) => when(`t0+a${i}`, `${at(460, 380, art, 1.5)}${label(560, 140, plans[i], "#fffdf6", BLUE, 50)}`, "drop-in")).join("")}
	${doing.map((art, i) => when(`t1+a${i}`, `${at(542, 180, thought(496, 272, -262, 30, ""))}${at(542, 284, art, 1.15)}${at(542, 94, text(`je vais ${later[i]}`, later[i].length > 9 ? 41 : 50, PURPLE))}`, "drop-in")).join("")}`,
};

/* ---------- an invitation and what belongs in it ---------- */
/** Lines of the message, for taps in the picture. */
export const LINES = { qui: [72, 66], quoi: [72, 134], quand: [72, 202], ou: [72, 270], pourquoi: [72, 338] } as const;
const message = (id: string, y: number, value: string, colour: string, icon: string): string =>
	`${when(id, `<rect x="146" y="${y - 31}" width="562" height="62" rx="12" fill="${colour}"/>${line(value, 160, y + 14, "#fff", 41)}${at(72, y, icon)}`)}${when(`!${id}`, `${line(value, 160, y + 14, INK, 41)}<circle cx="72" cy="${y}" r="26" fill="#fffdf6" stroke="${colour}" stroke-width="5"/>${at(72, y, text("?", 40, colour))}`)}`;
export const invitationCard: Picture = {
	label:
		"Noés Einladung an Lina auf einem großen Bildschirm, Zeile für Zeile: wen, was, wann, wo und warum",
	art: `<rect width="800" height="400" fill="#d5ebe9"/>${at(426, 480, phone(604, 472))}<rect x="134" y="26" width="584" height="350" rx="10" fill="#fffdf6"/>
	${message("qui", 66, "Salut, Lina !", BLUE, `<g transform="translate(0 4)"><circle r="32" fill="#fbe3bd"/>${at(0, 2, head("lina"), 0.8)}</g>`)}${message("quoi", 134, "Tu veux jouer au tennis", RED, at(0, 28, tennisBall, 1.8))}${message("quand", 202, "samedi à quinze heures", PURPLE, clock(3, 0, 29))}${message("ou", 270, "au parc ?", GREEN, at(0, 32, tree(), 0.3))}${message("pourquoi", 338, "Parce que c’est amusant !", "#8a5200", `<circle r="30" fill="#ffd166"/><path d="M-10-7v2M10-7v2M-13 8Q0 21 13 8" stroke="#5c4632" stroke-width="6" stroke-linecap="round" fill="none"/>`)}
	${at(762, 398, figure("noe", { mood: "happy", glance: -4 }), 0.84)}`,
};
