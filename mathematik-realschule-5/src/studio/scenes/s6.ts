// Learning area 6: what the town was asked, how to sort the answers, and a
// poster that cheats.
import { CHART_KEYS, CHART_NAMES } from "../../lab/data";
import type { LabView } from "../../lab/view";
import { figure } from "../people";
import { bus, sky, squared } from "./city";
import {
	BLUE,
	box,
	dot,
	drawing,
	GREEN,
	grip,
	INK,
	line,
	PAPER,
	plate,
	r1,
	RED,
	rimmed,
	stroke,
	text,
	times,
} from "./ink";
import { at, move, type Picture, when } from "./picture";

const sheet = (): string =>
	`${box(0, 0, 800, 400, "#fffef9")}${squared(0, 0, 800, 400, 40)}`;

/* ---------- 6.1 One set of data, three pictures ---------- */
const TONES = ["#4c9fe0", "#f0953a", "#4fae6a", "#a77fd6", "#e0705a"];
/** Strokes in bundles of five. */
const tally = (count: number, x: number, y: number, s = 1): string =>
	stroke(
		times(count, (i) => {
			const left = x + Math.floor(i / 5) * 92 * s;
			return i % 5 === 4
				? `M${r1(left - 8 * s)} ${r1(y + 14 * s)}L${r1(left + 62 * s)} ${r1(y - 14 * s)}`
				: `M${r1(left + (i % 5) * 17 * s)} ${r1(y - 20 * s)}v${r1(40 * s)}`;
		}),
		INK,
		6,
	);
const [BASE, UNIT] = [326, 28];
const columnX = (i: number): number => 134 + i * 142;
const windows = (x: number, value: number): string =>
	times(value, (k) => `${box(x - 34, BASE - (k + 1) * UNIT + 8, 24, 13, "#fff6cf", 2)}${box(x + 10, BASE - (k + 1) * UNIT + 8, 24, 13, "#fff6cf", 2)}`);
const chart: LabView = {
	render: (v) => {
		const values = CHART_KEYS.map((key) => v[key]);
		const facts = CHART_NAMES.map((name, i) => `${name} ${values[i]}`).join(", ");
		const body = [
			() =>
				`${sheet()}${CHART_NAMES.map((name, i) => `${text(36, 44 + i * 78, name, 42, INK, "start")}${tally(values[i], 270, 44 + i * 78)}${text(744, 44 + i * 78, String(values[i]), 46, BLUE)}${i ? line(20, 5 + i * 78, 780, 5 + i * 78, "#c9d3db", 3) : ""}`).join("")}`,
			() =>
				`${sky("#bfe0f0", "#f7f6ea")}${times(6, (i) => `${line(58, BASE - i * 2 * UNIT, 790, BASE - i * 2 * UNIT, i ? "#a9bfcc" : INK, i ? 3 : 6)}${text(30, BASE - i * 2 * UNIT, String(i * 2), 36)}`)}${CHART_NAMES.map((name, i) => `${box(columnX(i) - 46, BASE - values[i] * UNIT, 92, values[i] * UNIT, TONES[i])}${windows(columnX(i), values[i])}${text(columnX(i), 372, name, 36)}${grip(CHART_KEYS[i], columnX(i), BASE - values[i] * UNIT, name)}`).join("")}`,
			() =>
				`${sky("#bfe0f0", "#f7f6ea")}${times(6, (i) => `${line(190 + i * 108, 14, 190 + i * 108, 346, i ? "#a9bfcc" : INK, i ? 3 : 6)}${text(190 + i * 108, 374, String(i * 2), 36)}`)}${CHART_NAMES.map((name, i) => `${text(176, 48 + i * 66, name, 36, INK, "end")}${box(190, 26 + i * 66, values[i] * 54, 46, TONES[i], 4)}${values[i] ? "" : text(212, 48 + i * 66, "0", 36)}`).join("")}`,
		][v.type]();
		return drawing(
			`${["Strichliste", "Säulendiagramm", "Balkendiagramm"][v.type]}: ${facts}`,
			body,
		);
	},
	handles: Object.fromEntries(
		CHART_KEYS.map((key) => [
			key,
			{ y: key, drag: (p: { x: number; y: number }) => ({ [key]: (BASE - p.y) / UNIT }) },
		]),
	),
};
const VOTES: [string, number][] = [
	["Sport", 5],
	["Kunst", 3],
	["Musik", 8],
];
export const surveyPicture: Picture = {
	label: "Eine Umfrage in der Klasse zum liebsten Fach",
	art: `${when("0", `${sky("#f3e6cf", "#f7f1e2")}${box(0, 352, 800, 48, "#b98d60")}${[["ida", "Musik!"], ["deniz", "Sport!"], ["lina", "Musik!"], ["tom", "Kunst!"]].map(([who, say], i) => `${at(110 + i * 193, 370, figure(who as "ida", { right: [34, -118, 40, -150] }), 1.25)}${plate(110 + i * 193, 76, say, PAPER, [TONES[2], TONES[0], TONES[2], "#a8480c"][i] === "#a8480c" ? "#a8480c" : i === 1 ? BLUE : GREEN, 42)}`).join("")}`)}${when("1", `${sheet()}${VOTES.map(([name, n], i) => `${text(60, 90 + i * 110, name, 50, INK, "start")}${tally(n, 330, 90 + i * 110, 1.35)}`).join("")}`)}${when("2", `${sheet()}${box(150, 40, 500, 320, "#fff", 6, `stroke="${INK}" stroke-width="5"`)}${VOTES.map(([name, n], i) => `${i ? line(150, 40 + i * 107, 650, 40 + i * 107, INK, 4) : ""}${text(190, 94 + i * 107, name, 50, INK, "start")}${text(560, 94 + i * 107, String(n), 56, BLUE)}`).join("")}${line(470, 40, 470, 360, INK, 4)}`)}${when("3", `${sky("#bfe0f0", "#f7f6ea")}${times(5, (i) => `${line(90, 340 - i * 68, 740, 340 - i * 68, i ? "#a9bfcc" : INK, i ? 3 : 6)}${text(52, 340 - i * 68, String(i * 2), 38)}`)}${VOTES.map(([name, n], i) => `${box(160 + i * 200, 340 - n * 34, 120, n * 34, TONES[i])}${times(n, (k) => `${box(176 + i * 200, 340 - k * 34 - 26, 34, 16, "#fff6cf", 2)}${box(230 + i * 200, 340 - k * 34 - 26, 34, 16, "#fff6cf", 2)}`)}${text(220 + i * 200, 370, name, 42)}`).join("")}`)}`,
};

/* ---------- 6.2 Two questions at once ---------- */
const [COLS, ROWS] = [[322, 520, 710], [122, 236, 348]];
const BIKE = "#a8480c";
const cycle = (): string =>
	stroke("M-34 10a17 17 0 1 0 .1 0ZM34 10a17 17 0 1 0 .1 0ZM-34 27L-14-8H22L34 27M-14-8L4 27H-34M22-8L4 27M-20-8h14M22-8l-4-14h14", INK, 5);
/** The frame: two columns, two rows and their sums. */
const grid = (sums: boolean): string =>
	`${sheet()}${box(222, 10, sums ? 570 : 398, sums ? 382 : 284, "#fff", 8)}${box(222, 62, 200, 232, "#e3eefb")}${box(422, 62, 198, 232, "#fdeedd")}${sums ? `${box(620, 62, 172, 330, "#e4f4e6")}${box(222, 294, 570, 98, "#e4f4e6")}` : ""}${text(COLS[0], 38, "Bus", 40, BLUE)}${text(COLS[1], 38, "Fahrrad", 40, BIKE)}${text(206, ROWS[0], "Mädchen", 40, INK, "end")}${text(206, ROWS[1], "Jungen", 40, INK, "end")}${sums ? `${text(COLS[2], 38, "gesamt", 38, GREEN)}${text(206, ROWS[2], "gesamt", 38, GREEN, "end")}` : ""}${stroke(`M222 62H${sums ? 792 : 620}M222 178H${sums ? 792 : 620}M422 10V${sums ? 392 : 294}M222 10V${sums ? 392 : 294}${sums ? "M222 294H792M620 10V392" : ""}`, INK, 4)}`;
const sumsOf = (a: number, b: number, c: number, d: number): string =>
	`${text(COLS[2], ROWS[0], String(a + b), 50, GREEN)}${text(COLS[2], ROWS[1], String(c + d), 50, GREEN)}${text(COLS[0], ROWS[2], String(a + c), 50, GREEN)}${text(COLS[1], ROWS[2], String(b + d), 50, GREEN)}${text(COLS[2], ROWS[2], String(a + b + c + d), 60, INK)}`;
/** One child: round for a girl, square for a boy. */
const child = (girl: boolean, colour: string): string =>
	girl ? dot(0, 0, 9, colour) : box(-8, -8, 16, 16, colour, 3);
const fourField: LabView = {
	render: (v) => {
		const cells: [number, number, number][] = [[v.a, 0, 0], [v.b, 1, 0], [v.c, 0, 1], [v.d, 1, 1]];
		return drawing(
			`Vierfeldertafel: Mädchen ${v.a} Bus und ${v.b} Fahrrad, Jungen ${v.c} Bus und ${v.d} Fahrrad, zusammen ${v.a + v.b + v.c + v.d}`,
			`${grid(true)}${cells.map(([n, c, r]) => `${text(COLS[c] - 52, ROWS[r], String(n), 54, c ? BIKE : BLUE)}${times(n, (i) => at(COLS[c] + 2 + (i % 5) * 21, ROWS[r] - 33 + Math.floor(i / 5) * 22, child(!r, c ? BIKE : BLUE)))}`).join("")}${sumsOf(v.a, v.b, v.c, v.d)}`,
		);
	},
};
/** Thirty children on their way: mixed up, by vehicle, by both questions. */
const crowd = (): string => {
	const seats: [bus: boolean, girl: boolean, index: number][] = [];
	const add = (bus: boolean, girl: boolean, n: number) => {
		for (let i = 0; i < n; i++) seats.push([bus, girl, i]);
	};
	add(true, true, 6);
	add(true, false, 9);
	add(false, true, 8);
	add(false, false, 7);
	return seats
		.map(([bus, girl, i], k) => {
			const mix = (k * 11) % 30;
			const free = [90 + (mix % 10) * 68 + ((mix * 7) % 5) * 6, 150 + Math.floor(mix / 10) * 84 + ((mix * 3) % 4) * 9];
			const inside = girl ? i : i + (bus ? 6 : 8);
			const left = bus ? 250 : 448;
			const byBus = [left + (inside % 5) * 36, 104 + Math.floor(inside / 5) * 58];
			const byBoth = [left + (i % 5) * 36, (girl ? 98 : 214) + Math.floor(i / 5) * 42];
			return move(`0:${free} 1:${byBus} 2:${byBoth}`, at(0, 0, child(girl, bus ? BLUE : BIKE), 1.6));
		})
		.join("");
};
export const sortPicture: Picture = {
	label: "30 Kinder, geordnet nach Bus und Fahrrad und nach Mädchen und Jungen",
	art: `${when("0", `${sky("#bfe0f0", "#f7f6ea")}${box(0, 116, 800, 284, "#d9d3c4")}${at(120, 108, bus("#2f8fce", 0.72))}${at(680, 78, cycle(), 1.5)}${plate(400, 56, "30 Kinder", PAPER, INK, 50)}`)}${when("1", `${sheet()}${box(222, 62, 200, 232, "#e3eefb")}${box(422, 62, 198, 232, "#fdeedd")}${text(COLS[0], 38, "Bus", 40, BLUE)}${text(COLS[1], 38, "Fahrrad", 40, BIKE)}${stroke("M222 62H620M422 10V294", INK, 4)}`)}${when("2", `${grid(false)}${at(150, 330, child(true, INK), 1.6)}${text(180, 330, "Mädchen", 38, INK, "start")}${at(430, 330, child(false, INK), 1.6)}${text(460, 330, "Jungen", 38, INK, "start")}`)}${when("0 1 2", crowd())}${when("3", `${grid(true)}${[[6, 0, 0], [8, 1, 0], [9, 0, 1], [7, 1, 1]].map(([n, c, r]) => text(COLS[c], ROWS[r], String(n), 58, c ? BIKE : BLUE)).join("")}${sumsOf(6, 8, 9, 7)}`)}`,
};

/* ---------- 6.3 The cut-off axis ---------- */
const FLOOR = 336;
const tall = (value: number, start: number): number => ((value - start) * 268) / (100 - start);
const poster = (a: number, b: number, start: number, handles: string): string => {
	const col = (x: number, value: number, colour: string, name: string): string =>
		`${box(x - 62, FLOOR - tall(value, start), 124, tall(value, start), colour)}${rimmed(x, Math.max(26, FLOOR - tall(value, start) - 32), String(value), 44)}${text(x, 366, name, 40)}`;
	const marks = Array.from({ length: Math.floor((100 - start) / 10) + 1 }, (_, i) => start + i * 10);
	return `${sky("#cfe3ee", "#faf6ea")}${marks.map((g, i) => `${line(116, FLOOR - tall(g, start), 560, FLOOR - tall(g, start), i ? "#a9bfcc" : INK, i ? 3 : 6)}${i % (marks.length > 7 ? 2 : 1) ? "" : text(98, FLOOR - tall(g, start), String(g), 36, i ? INK : start ? RED : GREEN, "end")}`).join("")}${start ? stroke(`M116 ${FLOOR + 4}l-9 9 18 9-18 9 9 9`, RED, 5) : ""}${col(232, a, "#4c9fe0", "A")}${col(438, b, "#f0953a", "B")}${handles}`;
};
const ratio = (value: number): string =>
	`${new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(value)}-mal`;
const facts = (a: number, b: number, start: number): string =>
	`${box(586, 52, 206, 270, PAPER, 14, 'stroke="#23303f" stroke-opacity=".2" stroke-width="3"')}${text(689, 92, "Im Bild:", 38)}${text(689, 142, ratio((a - start) / (b - start)), 48, start && a !== b ? RED : GREEN)}${line(610, 186, 768, 186, "#c9d3db", 4)}${text(689, 224, "In Zahlen:", 38)}${text(689, 274, ratio(a / b), 48, GREEN)}`;
const truncatedAxis: LabView = {
	render: (v) =>
		drawing(
			`Säule A mit ${v.a} und Säule B mit ${v.b}, die Achse beginnt bei ${v.start}`,
			poster(v.a, v.b, v.start, `${facts(v.a, v.b, v.start)}`),
		),
};
const TRICKS = [50, 30, 10, 0];
export const posterPicture: Picture = {
	label: "Ein Werbeplakat mit zwei Säulen: A hat 90 Punkte, B hat 70 Punkte",
	art: (look) => {
		const start = TRICKS[Number(look)];
		return `${poster(90, 70, start, "")}${plate(680, 90, start ? `ab ${start}` : "ab 0", start ? "#ffe1dc" : "#d9efdd", start ? RED : GREEN, 50)}${at(684, 384, figure(start ? "deniz" : "ida", { mood: start ? "think" : "happy" }), 1.25)}`;
	},
};

export const VIEWS_6: Record<string, LabView> = {
	chart,
	"four-field": fourField,
	"truncated-axis": truncatedAxis,
};
