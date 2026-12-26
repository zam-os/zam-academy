// Learning area 3.1 and 3.2: a crane that weighs, balls in bags and baskets,
// a term that shrinks line by line, helmets for 98 euros, a conveyor that runs
// backwards, and rolls for the class.
import { intTermSteps, MIXED_TERMS, PACK_SIZES } from "../../lab/data";
import type { LabView } from "../../lab/view";
import { multiplicativeEquation } from "../../models";
import { figure } from "../people";
import { axis, day, desk, placeOn, readOff, type Scale, squared, street, ticks } from "./city";
import {
	AMBER,
	arrow,
	BLUE,
	box,
	cross,
	dot,
	drawing,
	GREEN,
	grip,
	INK,
	line,
	PAPER,
	part,
	plate,
	r1,
	RED,
	rimmed,
	signed,
	stroke,
	text,
	tick,
	times,
	whole,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import { equationView, termTreeView } from "./s1b";

const FIRST = "#3f7fc0";
const SECOND = "#e08a3a";

/* ---------- 3.11 How heavy is one crate? ---------- */
const load = (inside: string): string =>
	times(4, (i) => at(214 + i * 124, 262, `${box(-54, -96, 108, 96, "#c98a4a", 6)}${stroke("M-54-76H54M-54-20H54", "#fff", 4, 'opacity=".35"')}${box(-38, -74, 76, 52, PAPER, 8)}${text(0, -48, inside, 44)}`));
const TRIES: [each: number, good: boolean, words: string][] = [
	[10, false, "zu wenig"],
	[15, true, "passt"],
	[20, false, "zu viel"],
];
export const cranePicture: Picture = {
	label: "Ein Kran hebt vier gleich schwere Kisten. Die Anzeige zeigt 60 kg.",
	art: `${day()}${street(330)}${line(400, 0, 400, 96, INK, 6)}${stroke("M400 96L160 160M400 96L640 160M160 160V262M640 160V262", INK, 5)}${box(140, 262, 520, 16, "#8a5a34", 4)}${box(296, 18, 208, 78, INK, 12)}${text(400, 58, "60 kg", 56, "#ffd75e")}${when("0", `${load("x")}${plate(400, 356, "4 · x = 60", AMBER, INK, 50)}`)}${TRIES.map(([each, good, words], i) => when(String(i + 1), `${load(String(each))}${plate(400, 356, `4 · ${each} = ${4 * each}: ${words}`, good ? "#bfe6c5" : "#ffe1dc", INK, 46)}${good ? tick(720, 150, 1.2) : cross(720, 150, 1.2)}`)).join("")}`,
};
const reach: Scale = { x0: 50, x1: 750, y: 242, min: -60, max: 60 };
const equationMul = equationView(multiplicativeEquation, reach, (form, a, left) => {
	const x = form === 1 ? left * a : form === 2 ? a / left : left / a;
	return Number.isFinite(x) ? x : 0;
});

/* ---------- 3.12 Bags and baskets ---------- */
const toy = (x: number, y: number, colour = "#3f7fc0", r = 25): string =>
	`${dot(x, y, r, colour)}<path d="M${x - r} ${y}Q${x} ${y - 14} ${x + r} ${y}" fill="none" stroke="#fff" stroke-width="5"/>${dot(x - r * 0.35, y - r * 0.5, r * 0.2, "#fff", 'opacity=".7"')}`;
const bag = (x: number, y: number): string =>
	`<path d="M${x - 58} ${y - 74}H${x + 58}L${x + 70} ${y + 70}H${x - 70}Z" fill="#e9d2a4" stroke="#a9804a" stroke-width="4"/>${toy(x - 28, y - 26, "#e08a3a", 23)}${toy(x + 28, y - 26, "#e08a3a", 23)}${toy(x - 28, y + 28, "#e08a3a", 23)}${toy(x + 28, y + 28, "#e08a3a", 23)}`;
const basket = (x: number, y: number): string =>
	`${toy(x - 50, y - 24, "#3f7fc0")}${toy(x, y - 24, "#3f7fc0")}${toy(x + 50, y - 24, "#e08a3a")}${toy(x - 25, y + 14, "#e08a3a")}${toy(x + 25, y + 14, "#e08a3a")}<path d="M${x - 84} ${y + 28}H${x + 84}L${x + 68} ${y + 74}H${x - 68}Z" fill="#b9824d" stroke="#7d5638" stroke-width="4"/>`;
export const ballPicture: Picture = {
	label: "Ein Marktstand mit Bällen: einmal 2 Bälle und 3 Tüten, einmal 4 gleiche Körbe",
	art: `${box(0, 0, 800, 400, "#cde7ee")}<path d="${times(10, (i) => `M${i * 80} 0h40v66q-20 18-40 0Z`)}" fill="#d2432f"/><path d="${times(10, (i) => `M${40 + i * 80} 0h40v66q-20 18-40 0Z`)}" fill="#fff"/>${box(0, 334, 800, 66, "#b9824d")}${box(0, 326, 800, 12, "#8a5a34")}${when("0", `${plate(220, 210, "2 + 3 · 4", PAPER, INK, 58)}${plate(580, 210, "(2 + 3) · 4", PAPER, INK, 58)}`)}${when("1", `${toy(70, 210)}${toy(70, 270)}${text(140, 240, "+", 60)}${times(3, (i) => bag(248 + i * 170, 236))}${plate(400, 116, "2 + 3 · 4 = 14", PAPER, INK, 46)}${text(400, 370, "zuletzt +: eine Summe", 48, "#fff")}`)}${when("2", `${times(4, (i) => basket(104 + i * 197, 240))}${plate(400, 116, "(2 + 3) · 4 = 20", PAPER, INK, 46)}${text(400, 370, "zuletzt ·: ein Produkt", 48, "#fff")}`)}`,
};

/* ---------- 3.13 A term that shrinks ---------- */
const next = (inside: string): string => `<tspan fill="#a8480c">${inside}</tspan>`;
const LINES: [rule: string, colour: string, term: string][] = [
	["", "", `7 − 2 · ${next("(5 − 8)")}²`],
	["Klammer", "#7446a8", `= 7 − 2 · ${next("(−3)²")}`],
	["Potenz", "#1d6f70", `= 7 − ${next("2 · 9")}`],
	["Punkt", "#2563a8", `= ${next("7 − 18")}`],
	["Strich", "#97382a", "= −11"],
];
export const linesPicture: Picture = {
	label: "Der Term 7 − 2 · (5 − 8)² wird Zeile für Zeile kürzer: Klammer, Potenz, Punkt, Strich",
	art: `${desk()}${squared(20, 8, 760, 384)}${LINES.map(([rule, colour, term], i) =>
		since(i, `${rule ? plate(146, 42 + i * 78, rule, colour, "#fff", 42, 216) : ""}${text(rule ? 292 : 330, 42 + i * 78, term, 52, i === 4 ? GREEN : INK, "start")}`),
	).join("")}`,
};
const mixed: LabView = {
	render: (v) => {
		const { text: term, steps, value } = intTermSteps(v.term, v.a, v.b, v.d);
		const strips = [term, `= ${steps[0]}`, `= ${steps[1]}`];
		const fills = ["#d5e6f8", "#fde3c8", value < 0 ? "#cfe0f5" : "#d3ecd6"];
		return drawing(
			`Rechnung in drei Schritten: ${term} = ${whole(value)}`,
			`${desk()}${squared(60, 12, 680, 376)}${strips.map((strip, i) => `${box(110, 40 + i * 112, 580, 94, fills[i], 12, `stroke="${INK}" stroke-opacity=".25" stroke-width="3"`)}${text(400, 87 + i * 112, strip, i === 2 ? 64 : 52)}`).join("")}`,
		);
	},
};

/* ---------- 3.14 Seven helmets ---------- */
const helmet = (x: number, y: number): string =>
	at(x, y, `<path d="M-40 0Q-40-46 0-46T40 0Z" fill="#f7b52c" stroke="#b87708" stroke-width="4"/>${stroke("M-14-42V-4M14-42V-4", "#b87708", 4)}${box(-50, -4, 100, 11, "#e09a12", 5)}`);
const HELMET_LINES = ["7 · 98 € = ?", "7 · 100 € = 700 €", "7 · 2 € = 14 €", "700 € − 14 € = 686 €"];
export const helmetPicture: Picture = {
	label: "Sieben Bauhelme zu je 98 Euro. Für jeden gibst du 100 Euro und bekommst 2 Euro zurück.",
	art: `${box(0, 0, 800, 400, "#e7dccb")}${box(0, 74, 800, 12, "#8a5a34")}${times(7, (i) => `${helmet(82 + i * 106, 66)}${plate(82 + i * 106, 114, "98 €", PAPER, INK, 36, 92)}`)}${since(1, times(7, (i) => `${box(36 + i * 106, 154, 92, 54, "#a9d3a8", 5, 'stroke="#3f7d4a" stroke-width="4"')}${text(82 + i * 106, 181, "100", 38, "#1f5a30")}`))}${since(2, times(7, (i) => `${dot(82 + i * 106, 258, 31, "#d9dde2", 'stroke="#b8902e" stroke-width="8"')}${text(82 + i * 106, 258, "2", 40)}`))}${HELMET_LINES.map((words, i) => when(String(i), plate(400, 352, words, i === 3 ? "#bfe6c5" : AMBER, INK, 48))).join("")}`,
};
/** Every unit of a is 17 high, so the edge follows the pointer. */
const [FLOOR, TALL] = [352, 17];
const distributive: LabView = {
	render: (v) => {
		const { a, b, c } = v;
		const minus = v.op === 1;
		const sign = minus ? "−" : "+";
		const unit = 640 / (minus ? b : b + c);
		const [w1, w2, h] = [b * unit, c * unit, a * TALL];
		const [x0, y0] = [420 - (minus ? w1 : w1 + w2) / 2, FLOOR - h];
		const value = a * (minus ? b - c : b + c);
		const x2 = minus ? x0 + w1 - w2 : x0 + w1;
		return drawing(
			`Distributivgesetz: ${a} · (${b} ${sign} ${c}) = ${whole(value)}, gezeigt als Rechteck ${minus ? "mit einem Streifen, der wegfällt" : "aus zwei Teilen"}`,
			`${box(0, 0, 800, 400, "#e7eef2")}${text(400, 36, `${a} · (${b} ${sign} ${c}) = ${whole(value)}`, 48)}${text(400, 92, `${a} · ${b} ${sign} ${a} · ${c} = ${whole(a * b)} ${sign} ${whole(a * c)}`, 44, GREEN)}${box(x0, y0, w1, h, FIRST)}${minus ? box(x2, y0, w2, h, "#ffe1dc", 0, `stroke="${RED}" stroke-width="4" stroke-dasharray="9 7"`) : box(x2, y0, w2, h, SECOND)}${rimmed(x0 - 36, FLOOR - h / 2, String(a), 40)}${rimmed(x0 + (minus ? w1 - w2 : w1) / 2, 378, minus ? `${b} − ${c}` : String(b), 38, BLUE)}${minus ? "" : rimmed(x2 + w2 / 2 + (w2 < 40 ? 8 : 0), 378, String(c), 38, "#a8480c")}${grip("a", x0 + w1 / 2, y0, "Höhe a des Rechtecks")}`,
		);
	},
	handles: { a: { y: "a", drag: (p) => ({ a: (FLOOR - p.y) / TALL }) } },
};

/* ---------- 3.15 The conveyor runs backwards ---------- */
const gate = (x: number, forward: string, back: string, on: string): string =>
	`${box(x - 68, 96, 136, 176, "#5a6b7c", 12)}${box(x - 46, 176, 92, 96, "#33414f", 8)}${plate(x, 136, forward, PAPER, INK, 46, 112)}${when(on, plate(x, 136, back, AMBER, INK, 46, 112))}`;
const parcel = (value: string): string =>
	`${box(-46, -84, 92, 84, "#d39a58", 6)}${box(-9, -84, 18, 84, "#f1d9ae")}${box(-36, -66, 72, 48, PAPER, 7)}${text(0, -42, value, 42)}`;
export const beltPicture: Picture = {
	label: "Ein Förderband mit zwei Maschinen: mal 3 und plus 5. Am Ende kommt 32 heraus.",
	art: `${box(0, 0, 800, 400, "#dfe8ee")}${box(0, 340, 800, 60, "#9aa7b3")}${box(20, 272, 760, 26, INK, 13)}${times(13, (i) => dot(44 + i * 59.3, 285, 9, "#8a94a0"))}${times(3, (i) => box(120 + i * 270, 298, 22, 60, "#5c6671"))}${gate(256, "· 3", ": 3", "2")}${gate(544, "+ 5", "− 5", "1")}${when("0 1", at(110, 272, `<g opacity=".55">${parcel("?")}</g>`))}${when("0", arrow(690, 160, 640, 160, RED, 9))}${move("0:690,272 1:400,272 2:110,272 3:690,272", `${when("0", parcel("32"))}${when("1", parcel("27"))}${when("2", parcel("9"))}${when("3", parcel("32"))}`)}${when("0", plate(400, 44, "Womit fing es an?", AMBER, INK, 48))}${when("1", plate(400, 44, "32 − 5 = 27", PAPER, INK, 48))}${when("2", plate(400, 44, "27 : 3 = 9", "#bfe6c5", INK, 48))}${when("3", plate(400, 44, "9 · 3 + 5 = 32", "#bfe6c5", INK, 48))}`,
};
const starts: Scale = { x0: 70, x1: 730, y: 322, min: -20, max: 20 };
const chain: LabView = {
	render: (v) => {
		const { x, a, b } = v;
		const back = v.dir === 1;
		const [middle, end] = [x * a, x * a + b];
		const stuck = back && a === 0;
		const plus = b < 0 ? `− ${-b}` : `+ ${b}`;
		const minus = b < 0 ? `+ ${-b}` : `− ${b}`;
		const station = (at: number, value: number, last: boolean) =>
			`${box(at - 74, 146, 148, 72, last ? "#bfe6c5" : PAPER, 10, `stroke="${INK}" stroke-opacity=".3" stroke-width="3"`)}${text(at, 182, whole(value), 50)}`;
		const way = (from: number, to: number, there: string, here: string) =>
			back
				? `${arrow(to - 84, 182, from + 84, 182, SECOND, 9)}${rimmed((from + to) / 2, 142, here, 42, "#a8480c")}`
				: `${arrow(from + 84, 182, to - 84, 182, FIRST, 9)}${rimmed((from + to) / 2, 142, there, 42, BLUE)}`;
		const line1 = stuck
			? "Durch 0 geht es nicht zurück!"
			: back
				? `(${whole(end)} ${minus}) : ${signed(a)} = ${whole(x)}`
				: `${whole(x)} · ${signed(a)} ${plus} = ${whole(end)}`;
		return drawing(
			`Rechenkette ${back ? "rückwärts" : "vorwärts"}: ${line1}`,
			`${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 88, stuck ? "#97382a" : "#33506b")}${text(400, 45, line1, 52, "#fff")}${station(100, x, back)}${station(400, middle, false)}${station(700, end, !back)}${way(100, 400, `· ${signed(a)}`, `: ${signed(a)}`)}${way(400, 700, plus, minus)}${rimmed(100, 244, "Start", 36)}${rimmed(700, 244, "Ziel", 36)}${axis(50, 762, starts.y, INK, 6)}${ticks(starts, 1, 5)}${times(5, (i) => rimmed(placeOn(starts, -20 + i * 10), starts.y + 48, whole(-20 + i * 10), 36))}${grip("x", placeOn(starts, x), starts.y, "Startzahl")}`,
		);
	},
	handles: { x: { x: "x", drag: (p) => ({ x: readOff(starts, p.x) }) } },
};

/* ---------- 3.16 Whole packs only ---------- */
const bun = (x: number, y: number, on: boolean, s = 1): string =>
	on
		? `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(9.5 * s)}" ry="${r1(8 * s)}" fill="#d98a3a" stroke="#8a4d16" stroke-width="2.5"/>`
		: `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(8.5 * s)}" ry="${r1(7 * s)}" fill="#fffdf6" stroke="#8a4d16" stroke-width="2.5" stroke-dasharray="4 4"/>`;
const pack = (x: number, y: number, size: number, used: number, s = 1): string =>
	`${box(x, y, 104 * s, 66 * s, "#f6dfb6", 8, 'stroke="#a8713f" stroke-width="4"')}${times(size, (i) => bun(x + (12 + ((i % (size / 2)) + 0.5) * (80 / (size / 2))) * s, y + (i < size / 2 ? 21 : 45) * s, i < used, s))}`;
const shopping: LabView = {
	render: (v) => {
		const need = v.k * v.s;
		const size = PACK_SIZES[v.pack];
		const packs = Math.ceil(need / size);
		const per = packs > 14 ? 7 : packs > 8 ? 7 : 4;
		const s = per === 7 ? 1 : 1.35;
		const [dx, dy] = [110 * s, 76 * s];
		const rows = Math.ceil(packs / per);
		const y0 = 214 - (rows * dy) / 2;
		return drawing(
			`${v.k} Kinder, je ${v.s} Brötchen: ${need} Brötchen in ${packs} ${packs === 1 ? "Packung" : "Packungen"} zu ${size}, ${packs * size - need} übrig`,
			`${box(0, 0, 800, 400, "#f7e9cf")}${times(10, (i) => `<path d="M${i * 80} 0h80v14q-40 26-80 0Z" fill="${i % 2 ? "#fff" : "#c2382a"}"/>`)}${plate(400, 62, `${v.k} · ${v.s} = ${need} Brötchen`, PAPER, INK, 46)}${times(packs, (i) => {
				const row = Math.floor(i / per);
				const inRow = Math.min(per, packs - row * per);
				return part(`p${i}`, pack(400 - (inRow * dx) / 2 + (i % per) * dx + 3, y0 + row * dy + 4, size, need - i * size, s));
			})}${plate(230, 362, `${packs} ${packs === 1 ? "Packung" : "Packungen"}`, "#d5e6f8", BLUE, 44)}${plate(580, 362, `${packs * size - need} übrig`, "#fde3c8", "#a8480c", 44)}`,
		);
	},
};
export const bakeryPicture: Picture = {
	label: "Eine Bäckertheke, 26 Kinder brauchen je 2 Brötchen",
	art: (look) => {
		const n = Number(look);
		return `${box(0, 0, 800, 400, "#f7e9cf")}${times(10, (i) => `<path d="M${i * 80} 0h80v14q-40 26-80 0Z" fill="${i % 2 ? "#fff" : "#c2382a"}"/>`)}${plate(400, 66, "26 · 2 = 52 Brötchen", PAPER, INK, 46)}${n ? times(n === 1 ? 5 : 6, (i) => pack(40 + i * 122, 150, 10, 52 - i * 10, 1.12)) : `${at(130, 380, figure("ida"), 1.2)}${at(260, 380, figure("lina"), 1.15)}${at(390, 380, figure("tom"), 1.2)}${times(4, (i) => pack(500 + (i % 2) * 136, 190 + Math.floor(i / 2) * 92, 10, 10, 1.2))}`}${n === 1 ? `${plate(400, 292, "50 Stück: 2 fehlen!", "#ffe1dc", RED, 46)}` : ""}${n === 2 ? plate(400, 292, "60 Stück: 8 bleiben übrig", "#d9efdd", GREEN, 46) : ""}`;
	},
};

export const VIEWS_3B: Record<string, LabView> = {
	"equation-mul": equationMul,
	"term-tree-mixed": termTreeView(MIXED_TERMS),
	"int-mixed": mixed,
	distributive,
	chain,
	shopping,
};
