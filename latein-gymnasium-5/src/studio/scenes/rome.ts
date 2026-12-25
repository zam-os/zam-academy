// Rome's own prop store: places, buildings and the word stones that carry
// the grammar. Things stand on the origin unless their comment says so.
import { type Pose, type Who, figure } from "../people";
import { BROWN, INK, widthOf } from "./ink";
import { at, when } from "./picture";
import { outdoor, text } from "./props";

/* ---------- places ---------- */
/** A white city on low hills under a warm sky. */
export const rome = (sky = "#9fd3ea", low = "#fdf0d2"): string =>
	`${outdoor(sky, low, "#b9cf8f", "#d9c08a")}<g opacity=".75">${[
		[34, 292, 0.5],
		[166, 270, 0.44],
		[620, 276, 0.46],
		[748, 286, 0.52],
	]
		.map(([x, y, s]) => at(x, y, temple(150, 80), s))
		.join("")}</g>${[90, 236, 560, 690]
		.map((x, i) => at(x, 300 - (i % 2) * 8, cypress, 0.62))
		.join("")}`;
/** A paved square between two rows of columns. */
export const square = (sky = "#a9d8ec"): string =>
	`${outdoor(sky, "#fbeed0", "#c9b98d", "#e2cfa4")}<path d="M0 300H800V400H0Z" fill="#dcc59a"/><path d="M0 300H800M0 332H800M0 368H800M90 300L30 400M250 300L215 400M400 300V400M550 300L585 400M710 300L770 400" stroke="#b99f6f" stroke-width="3" opacity=".6"/>${[36, 110, 690, 764].map((x) => at(x, 302, column(170, 26))).join("")}<path d="M0 128H150V112H0ZM650 128H800V112H650Z" fill="#efe3c8"/>`;
/** A painted room: red panels above a tiled floor. */
export const villa = (panel = "#b5473a", wall = "#f0d9a8"): string =>
	`<rect width="800" height="400" fill="${wall}"/><path d="M40 60H250V270H40ZM295 60H505V270H295ZM550 60H760V270H550Z" fill="${panel}"/><path d="M52 72H238V258H52ZM307 72H493V258H307ZM562 72H748V258H562Z" fill="none" stroke="#f6e3b4" stroke-width="4"/><path d="M0 306H800V400H0Z" fill="#cdb48c"/><path d="M0 306H800" stroke="#7d5128" stroke-width="8"/><path d="M0 338H800M0 372H800M100 306L70 400M260 306L240 400M400 306V400M540 306L560 400M700 306L730 400" stroke="#a88d61" stroke-width="3" opacity=".7"/>`;
/** The building site: a wall that grows, with sand in front. */
export const site = (sky = "#a9d8ec"): string =>
	`${outdoor(sky, "#fbeed0", "#c9cf96", "#dcc18b")}<path d="M0 316H800V400H0Z" fill="#dcbf88"/><path d="M0 316H800" stroke="#b7955c" stroke-width="5"/>`;
/** Blue sea with a horizon. */
export const sea = (sky = "#a9dcef", water = "#3f93b8"): string =>
	`<rect width="800" height="400" fill="${sky}"/><path d="M0 220H800V400H0Z" fill="${water}"/><g stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5">${[
		[60, 260],
		[210, 300],
		[380, 262],
		[540, 312],
		[690, 270],
		[130, 352],
		[460, 360],
		[650, 356],
	]
		.map(([x, y]) => `<path d="M${x} ${y}q14-10 28 0t28 0" fill="none"/>`)
		.join("")}</g>`;

/* ---------- buildings ---------- */
export const column = (h = 120, w = 22, colour = "#f7efdc"): string =>
	`<path d="M${-w * 0.7} 0H${w * 0.7}V-9H${-w * 0.7}ZM${-w * 0.75} ${-h}H${w * 0.75}V${-h + 12}H${-w * 0.75}Z" fill="#e4d3ad"/><rect x="${-w / 2}" y="${-h + 11}" width="${w}" height="${h - 19}" fill="${colour}"/><path d="M${-w / 5} ${-h + 14}V-11M${w / 5} ${-h + 14}V-11" stroke="#cdb98d" stroke-width="2.500"/>`;
/** A temple with four to six columns; w and h are its size. */
export function temple(w = 200, h = 150, colour = "#f7efdc", roof = "#c8694a"): string {
	const n = Math.max(4, Math.round(w / 44));
	const base = h * 0.13;
	const gable = h * 0.26;
	const tall = h - base - gable;
	return `<path d="M${-w / 2 - 8} 0H${w / 2 + 8}V${-base / 2}H${w / 2}V${-base}H${-w / 2}V${-base / 2}H${-w / 2 - 8}Z" fill="#e0cda4"/><rect x="${-w / 2 + 12}" y="${-base - tall}" width="${w - 24}" height="${tall}" fill="#b99f6f"/>${Array.from({ length: n }, (_, i) => at(-w / 2 + 14 + (i * (w - 28)) / (n - 1), -base, column(tall, Math.min(18, w / 13), colour))).join("")}<path d="M${-w / 2 - 6} ${-base - tall}H${w / 2 + 6}L0 ${-h}Z" fill="${roof}"/><path d="M${-w / 2 + 14} ${-base - tall - 5}H${w / 2 - 14}L0 ${-h + 9}Z" fill="${colour}"/>`;
}
/** One round arch, open in the middle. */
export const archway = (w = 90, h = 120, colour = "#e2cda0"): string =>
	`<path d="M${-w / 2} 0V${-h}H${w / 2}V0H${w * 0.3}V${-h + w * 0.5}A${w * 0.3} ${w * 0.3} 0 0 0 ${-w * 0.3} ${-h + w * 0.5}V0Z" fill="${colour}"/><path d="M${-w * 0.3} ${-h + w * 0.5}A${w * 0.3} ${w * 0.3} 0 0 1 ${w * 0.3} ${-h + w * 0.5}" fill="none" stroke="#b99f6f" stroke-width="5"/><path d="M${-w / 2} ${-h + 5}H${w / 2}" stroke="#c9b17f" stroke-width="7"/>`;
export const cypress =
	`<path d="M0 0V-20" stroke="#6f4a2e" stroke-width="8"/><path d="M0-128C18-96 22-40 12-16H-12C-22-40-18-96 0-128Z" fill="#4c7f4b"/>`;
export const pine =
	`<path d="M0 0C4-40-4-70 0-96" stroke="#7d5638" stroke-width="11" fill="none"/><path d="M-70-96C-74-128-36-142 0-142S74-128 70-96C40-86-40-86-70-96Z" fill="#5d9150"/>`;
export const amphora = (colour = "#c8694a"): string =>
	`<path d="M-8-84H8V-70C30-58 26-20 6 0H-6C-26-20-30-58-8-70Z" fill="${colour}"/><path d="M-8-80C-28-78-30-60-20-52M8-80C28-78 30-60 20-52" fill="none" stroke="${colour}" stroke-width="6"/><path d="M-22-44H22" stroke="#7d3524" stroke-width="5"/>`;
/** An open scroll, middle at the origin. */
export const scroll = (w = 220, h = 130, inside = ""): string =>
	`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#f8ebc8"/><path d="M${-w / 2} ${-h / 2 - 12}V${h / 2 + 12}M${w / 2} ${-h / 2 - 12}V${h / 2 + 12}" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/><path d="M${-w / 2} ${-h / 2}V${h / 2}M${w / 2} ${-h / 2}V${h / 2}" stroke="#e8d3a0" stroke-width="22"/>${inside}`;
/** A wax tablet with two leaves, middle at the origin. */
export const tabula = (w = 150, h = 110, inside = ""): string =>
	`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="#9a6234"/><rect x="${-w / 2 + 11}" y="${-h / 2 + 11}" width="${w - 22}" height="${h - 22}" rx="3" fill="#4a3b2a"/>${inside}`;
export const stilus =
	`<path d="M0 0L-6-16-4-74H4L6-16Z" fill="#b9bfca"/><path d="M-9-74H9V-88H-9Z" fill="#8f96a3"/>`;
export const altar = (fire = true): string =>
	`<path d="M-40 0H40V-10H32V-62H40V-74H-40V-62H-32V-10H-40Z" fill="#efe3c8"/><path d="M-32-50H32" stroke="#c9b17f" stroke-width="4"/>${fire ? '<g class="flicker"><path d="M0-128C24-106 26-88 14-76H-14C-26-88-20-102-8-110-8-100-2-98 0-128Z" fill="#f08a2c"/><path d="M0-104C10-94 10-84 6-77H-6C-12-86-4-92 0-104Z" fill="#ffd95a"/></g>' : ""}`;
export const horse = (coat = "#9a5f38", mane = "#4a2f20"): string =>
	`<path d="M-52-44L-60 0M-36-44L-32 0M34-46L44-2M48-48L66-8" stroke="${coat}" stroke-width="11" stroke-linecap="round"/><path d="M-62-62C-66-88-30-92 4-88 30-90 44-104 54-128L76-140 80-126C96-118 104-106 104-98L92-90C82-94 76-96 72-92 70-70 58-52 36-44 6-36-40-34-56-44Z" fill="${coat}"/><path d="M50-128C38-116 32-104 26-90L40-92C48-104 58-118 66-134Z" fill="${mane}"/><path class="wag" d="M-60-70C-84-66-86-40-82-24" fill="none" stroke="${mane}" stroke-width="11" stroke-linecap="round"/><circle cx="80" cy="-116" r="3.500" fill="#1c1414"/>`;
export const eagle =
	`<path d="M0-64C-40-96-96-96-118-70-88-70-60-54-34-26H34C60-54 88-70 118-70 96-96 40-96 0-64Z" fill="#8a5a2b"/><path d="M-20-36C-22-66 22-66 20-36L10 6H-10Z" fill="#a8733c"/><circle cy="-66" r="17" fill="#f3e6c8"/><path d="M8-70L28-62 10-56Z" fill="#e0a13a"/><circle cx="6" cy="-70" r="3" fill="#1c1414"/>`;
export const roman = (value: string, x: number, y: number, size = 48, colour = BROWN): string =>
	at(x, y, text(value, size, colour));
export const boat = (sail = "#fffdf5"): string =>
	`<path d="M-84-22H84L62 14H-60Z" fill="#8a5a2b"/><path d="M-84-22C-98-34-98-48-88-54" fill="none" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M0-22V-150" stroke="#5c4632" stroke-width="7"/><path d="M-54-138H54C64-104 58-74 48-52H-48C-40-78-42-108-54-138Z" fill="${sail}"/><path d="M-60-8H64" stroke="#5c3a1c" stroke-width="4"/>`;

/* ---------- word stones ---------- */
export const CASE_COLOUR = {
	nom: "#2f5fa8",
	gen: "#2c7040",
	dat: "#74408f",
	acc: "#8a5200",
	abl: "#12696b",
	verb: "#b8332a",
	stem: "#5c4632",
} as const;
export type CaseColour = keyof typeof CASE_COLOUR;
const block = (x: number, w: number, h: number, fill: string): string =>
	`<rect x="${x}" y="${-h / 2 + 7}" width="${w}" height="${h}" rx="7" fill="#7a5a3a"/><rect x="${x}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="${fill}"/><path d="M${x + 6} ${-h / 2 + 6}H${x + w - 6}" stroke="#fff" stroke-width="3" opacity=".35"/>`;
const letters = (value: string, x: number, size: number, colour: string): string =>
	`<text x="${x}" y="2" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="700" fill="${colour}">${value}</text>`;
const wide = (value: string, size: number): number =>
	Math.max(size * 0.95, widthOf(value.normalize("NFC"), size) - size * 0.2);

/** One stone with a word, middle at the origin. */
export const slab = (
	value: string,
	fill = "#f7ecd6",
	colour = INK,
	size = 48,
): string => {
	const w = wide(value, size) + 16;
	return `${block(-w / 2, w, size * 1.6, fill)}${letters(value, 0, size, colour)}`;
};
export type Ending = [looks: string, ending: string, role: CaseColour];
/**
 * The key picture of the package: a word stone whose right side is open and
 * the ending stones that click into it, each in its looks. The joint stands
 * at x; an empty ending shows a gap.
 */
export function joint(
	x: number,
	y: number,
	stem: string,
	endings: Ending[],
	size = 56,
): string {
	const h = size * 1.6;
	const sw = wide(stem, size) + 8;
	return at(
		x,
		y,
		`${block(-sw, sw, h, "#f7ecd6")}${letters(stem, -sw / 2 + 2, size, INK)}${endings
			.map(([looks, ending, role]) => {
				const w = wide(ending, size) + 6;
				const stone = `${block(0, w, h, CASE_COLOUR[role])}${letters(ending, w / 2 - 1, size, "#fff")}`;
				return looks ? when(looks, stone, "snap") : stone;
			})
			.join("")}`,
	);
}
/** The open side of a word stone while no ending has clicked in. */
export const gap = (x: number, y: number, size = 56): string =>
	at(
		x,
		y,
		`<rect x="3" y="${-size * 0.8}" width="${size * 1.3}" height="${size * 1.6}" rx="7" fill="#fffdf5" opacity=".6"/><rect x="3" y="${-size * 0.8}" width="${size * 1.3}" height="${size * 1.6}" rx="7" fill="none" stroke="#6f5231" stroke-width="4" stroke-dasharray="9 7"/>`,
	);
/** A small sign with a case or a question above a figure. */
export const banner = (
	value: string,
	role: CaseColour,
	size = 38,
): string => {
	const w = widthOf(value, size) + 8;
	return `<rect x="${-w / 2}" y="${-size * 0.72}" width="${w}" height="${size * 1.44}" rx="${size * 0.5}" fill="${CASE_COLOUR[role]}"/>${text(value, size, "#fff")}`;
};

/* ---------- people and things in a scene ---------- */
/** A figure with its feet at x, y. */
export const person = (
	who: Who,
	x: number,
	y: number,
	scale = 1.2,
	pose: Pose = {},
): string => at(x, y, figure(who, pose), scale);
/** A part that drops into place when its look comes. */
export const pop = (looks: string, art: string): string =>
	when(looks, art, "drop-in");
/** Origin: the hand. */
export const sword =
	`<path d="M-4-14H4L3-74 0-84-3-74Z" fill="#d5dbe4" stroke="#8f96a3" stroke-width="1.500"/><path d="M-13-14H13" stroke="#c9a24a" stroke-width="6" stroke-linecap="round"/><path d="M0-12V10" stroke="#7d5128" stroke-width="7" stroke-linecap="round"/>`;
export const spear =
	`<path d="M0 70V-96" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M0-128L9-98H-9Z" fill="#b9bfca"/>`;
/** The long shield of a legionary, middle at the origin. */
export const shield = (colour = "#b8332a"): string =>
	`<path d="M-28-52Q0-62 28-52V52Q0 62-28 52Z" fill="${colour}" stroke="#c9a24a" stroke-width="5"/><circle r="11" fill="#c9a24a"/><path d="M0-44V-18M0 18V44M-20 0H-14M14 0H20" stroke="#ffd95a" stroke-width="5"/>`;
export const vexillum = (value = "S P Q R"): string =>
	`<path d="M0 0V-210" stroke="#7d5128" stroke-width="8"/><path d="M-62-190H62" stroke="#c9a24a" stroke-width="7"/><path d="M-56-186H56V-122L42-112 28-122 14-112 0-122-14-112-28-122-42-112-56-122Z" fill="#b8332a"/>${at(0, -152, text(value, 36, "#ffd95a"))}${at(0, -210, eagle, 0.28)}`;
export const present = (colour = "#b8332a"): string =>
	`<rect x="-30" y="-44" width="60" height="44" rx="4" fill="#f2c25a"/><path d="M0-44V0M-30-26H30" stroke="${colour}" stroke-width="8"/><path d="M0-44C-22-66-30-46 0-44 30-46 22-66 0-44Z" fill="${colour}"/>`;
export const crown = `<path d="M-30 0L-34-36-16-18 0-44 16-18 34-36 30 0Z" fill="#ffc53d" stroke="#a87d00" stroke-width="4" stroke-linejoin="round"/>`;
/** A sign with several lines, middle at the origin. */
export const sign = (
	rows: string[],
	size = 40,
	fill = "#fffdf6",
	colour: string = INK,
): string => {
	const w = Math.max(...rows.map((value) => widthOf(value, size))) + 10;
	const h = rows.length * size * 1.25 + 18;
	return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="#cfc3a8" stroke-width="3"/>${rows.map((value, i) => at(0, (i - (rows.length - 1) / 2) * size * 1.25, text(value, size, colour))).join("")}`;
};
/** Stones that lie flush side by side, middle at the origin. */
export const chain = (
	parts: [value: string, fill?: string][],
	size = 54,
): string => {
	const ws = parts.map(([value]) => wide(value, size) + 14);
	let x = -ws.reduce((a, b) => a + b, 0) / 2;
	return parts
		.map(([value, fill], i) => {
			const from = x;
			x += ws[i];
			return `${block(from, ws[i], size * 1.6, fill ?? "#f7ecd6")}${letters(value, from + ws[i] / 2, size, fill ? "#fff" : INK)}`;
		})
		.join("");
};
