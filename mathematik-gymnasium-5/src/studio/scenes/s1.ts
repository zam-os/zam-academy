// Learning area 1.1: a tower that never ends, a clock for very large numbers,
// a tram line as a number ray, a hill for rounding, the stones of the Romans,
// and the way below zero.
import { numberName } from "../../lab/data";
import type { LabView } from "../../lab/view";
import { roman, romanParts, roundTo } from "../../models";
import { figure } from "../people";
import {
	axis,
	block,
	brick,
	cloud,
	day,
	house,
	placeOn,
	readOff,
	type Scale,
	skyline,
	sky,
	sun,
	ticks,
	tram,
	tree,
} from "./city";
import {
	AMBER,
	arrow,
	BLUE,
	box,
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
	shape,
	stroke,
	TEAL,
	text,
	times,
	whole,
	widthOf,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";

/* ---------- 1.1 The tower that always gets one more floor ---------- */
const FLOORS = ["#e8b04a", "#4c9fd0", "#d2694e", "#5fae8b"];
const floor = (y: number, value: string, colour: string): string =>
	`${box(330, y, 440, 78, colour, 4)}${box(330, y + 70, 440, 8, INK, 0, 'opacity=".25"')}${times(9, (i) => box(350 + i * 46, y + 50, 32, 15, "#e4f3fa", 2))}${text(550, y + 26, value, 42, "#fff").replace("<text", `<text stroke="${INK}" stroke-width="7" stroke-opacity=".5" paint-order="stroke"`)}`;
/** How high the tower already is decides what flies by. */
const height = (value: number): string => {
	if (value >= 1e9)
		return `${box(0, 0, 800, 400, "#141d3d")}${times(36, (i) => dot((i * 137) % 800, (i * 83) % 392, 1.5 + (i % 3), "#fff", 'opacity=".8"'))}${at(120, 320, `<g transform="rotate(24)"><path d="M0-58C20-36 22-6 16 24H-16C-22-6-20-36 0-58Z" fill="#f4f6f8"/><circle cy="-14" r="10" fill="#4c9fd0"/><path d="M-16 6L-32 32-14 24ZM16 6L32 32 14 24Z" fill="#d2432f"/><path d="M-9 26L0 56 9 26Z" fill="#ffb52e"/></g>`)}`;
	if (value >= 1e6)
		return `${sky("#5b8fd0", "#cfe4f7")}${cloud(120, 330, 1.5)}${cloud(300, 372, 1.3)}${cloud(720, 350, 1.4)}${at(130, 210, `<g><path d="M-74 4C-74-10 40-14 66-4 78 2 74 14 60 14H-60Z" fill="#f4f6f8"/><path d="M-66 0L-86-30H-68L-44 0ZM-6 8L-34 40H-14L26 10Z" fill="#c9d6e2"/>${times(5, (i) => box(-30 + i * 17, -4, 9, 8, "#4c9fd0", 2))}</g>`)}`;
	if (value >= 1000)
		return `${sky("#79bbe4", "#dff0f6")}${cloud(150, 330, 1.4)}${cloud(730, 90, 0.9)}${stroke("M80 190q14-16 26 0q14-16 26 0M170 236q12-14 22 0q12-14 22 0", INK, 5)}`;
	return `${sky()}${sun(80, 74)}${skyline(372)}${box(0, 372, 800, 28, "#6b7480")}${at(60, 374, tree(0.9))}`;
};
const tower = (n: number, names: boolean, lifted = true): string =>
	`${height(n + 1)}${line(0, 14, 800, 14, "#f0a020", 12)}${stroke("M550 14L400 44M550 14L700 44", INK, 4)}${lifted ? part(`n${n}`, floor(44, whole(n + 1), FLOORS[0])) : ""}${floor(140, whole(n), FLOORS[1])}${floor(218, whole(n - 1), FLOORS[2])}${floor(296, whole(n - 2), FLOORS[3])}${names ? `${rimmed(306, 84, "Nachfolger", 38, INK, "end")}${rimmed(306, 180, "Zahl", 42, BLUE, "end")}${rimmed(306, 258, "Vorgänger", 38, INK, "end")}` : ""}`;
const successor: LabView = {
	render: (v) => {
		const n = v.digit * 10 ** v.exp;
		return drawing(
			`Hochhaus: ${whole(n)}, darüber der Nachfolger ${whole(n + 1)}, darunter der Vorgänger ${whole(n - 1)}`,
			`${height(n + 1)}${line(0, 14, 800, 14, "#f0a020", 12)}${stroke("M550 14L400 44M550 14L700 44", INK, 4)}${part(`n${n}`, floor(44, whole(n + 1), FLOORS[0]))}${floor(140, whole(n), FLOORS[1])}${floor(218, whole(n - 1), FLOORS[2])}${n > 1 ? floor(296, whole(n - 2), FLOORS[3]) : box(330, 296, 440, 78, "#8d7a68")}${rimmed(306, 84, "Nachfolger", 38, INK, "end")}${rimmed(306, 180, "Zahl", 42, BLUE, "end")}${rimmed(306, 258, "Vorgänger", 38, INK, "end")}`,
		);
	},
};
const topFloor = [9, 9, 99, 999999, 999999999];
export const towerPicture: Picture = {
	label: "Ein Hochhaus, auf das ein Kran ein Stockwerk nach dem anderen setzt",
	art: (look) => {
		const beat = Number(look);
		return `${tower(topFloor[beat], false, beat > 0)}${beat < 2 ? at(170, 388, figure("deniz", { left: [-40, -96, -46, -70], right: [40, -120, 58, -150], mood: "talk", glance: 2 }), 1.1) : ""}`;
	},
};

/* ---------- 1.2 How long is a million seconds? ---------- */
const TICKS: [seconds: number, long: string][] = [
	[1e3, "fast 17 Minuten"],
	[1e6, "fast 12 Tage"],
	[1e9, "fast 32 Jahre"],
	[1e12, "über 31.000 Jahre"],
];
const townClock = (x: number, y: number, s = 1): string =>
	at(x, y, `${box(-52, -210, 104, 210, "#f0dcae", 4)}${shape([[-64, -208], [0, -276], [64, -208]], "#b5472f")}${dot(0, -150, 42, PAPER, `stroke="${INK}" stroke-width="6"`)}${times(12, (i) => `<path d="M0-186V-178" stroke="${INK}" stroke-width="4" transform="rotate(${i * 30} 0 -150)"/>`)}${stroke("M0-176V-150L18-140", INK, 6)}${box(-18, -70, 36, 70, "#7d5638", 4)}`, s);
/** One sheet for every day. */
const calendar = (): string =>
	times(12, (i) => {
		const [x, y] = [300 + (i % 6) * 78, 100 + Math.floor(i / 6) * 96];
		return `${box(x, y, 66, 82, "#fff", 6, `stroke="${INK}" stroke-opacity=".35" stroke-width="3"`)}${box(x, y, 66, 20, RED, 6)}${text(x + 33, y + 50, String(i + 1), 36)}`;
	});
const mammoth = (): string =>
	`<path d="M-150 60C-160-40-110-90-30-84 20-120 96-108 112-46 132-30 134 20 122 62L104 60 98 10 78 60H46L40 24-40 26-50 66H-84L-92 20-112 66H-146Z" fill="#7a4e30"/><path d="M100-30C150-10 156 44 128 82" fill="none" stroke="#7a4e30" stroke-width="22" stroke-linecap="round"/><path d="M84 6C96 60 150 66 168 34" fill="none" stroke="#fffdf6" stroke-width="13" stroke-linecap="round"/>${dot(76, -46, 6, INK)}<path d="M20-60C-4-40 0 0 26 2 44-14 44-46 20-60Z" fill="#5f3b20"/>`;
export const secondsPicture: Picture = {
	label: "Die Rathausuhr zählt Sekunden: tausend, eine Million, eine Milliarde, eine Billion",
	art: (look) => {
		const now = Number(look);
		const [seconds, long] = TICKS[now];
		const scene = [
			() => `${day()}${box(0, 356, 800, 44, "#d9d2c4")}${townClock(170, 360, 1.05)}${at(420, 384, figure("ida", { mood: "talk" }), 1.05)}${at(560, 384, figure("deniz"), 1.05)}`,
			() => `${day()}${box(0, 356, 800, 44, "#d9d2c4")}${townClock(170, 360, 1.05)}${calendar()}`,
			() => `${sky("#f3b27a", "#fdeccd")}${skyline(330, "#d9a98c")}${box(0, 356, 800, 44, "#d9d2c4")}${townClock(170, 360, 1.05)}${at(430, 386, figure("ida"), 0.86)}${arrow(490, 300, 566, 300, INK, 8)}${at(660, 392, figure("ida", { mood: "talk" }), 1.24)}`,
			() => `${sky("#8fa9c9", "#e6eff6")}${shape([[0, 340], [130, 150], [270, 340]], "#a9bccd")}${shape([[190, 340], [350, 190], [520, 340]], "#bccbd9")}${times(30, (i) => dot((i * 173) % 800, (i * 97) % 380, 4, "#fff"))}<path d="M0 330Q200 300 400 326T800 316V400H0Z" fill="#f7fafd"/>${at(450, 316, mammoth())}`,
		][now];
		return `${scene()}${plate(400, 38, `${whole(seconds)} Sekunden`, PAPER, INK, 46)}${plate([610, 560, 560, 560][now], [106, 350, 98, 120][now], long, AMBER, INK, 46)}`;
	},
};
const GROUPS: [key: string, name: string, colour: string][] = [
	["mrd", "Milliarden", "#8a64b0"],
	["mio", "Millionen", "#c2503a"],
	["tsd", "Tausender", "#2563a8"],
];
const numberNames: LabView = {
	render: (v) => {
		const value = v.mrd * 1e9 + v.mio * 1e6 + v.tsd * 1e3;
		const first = GROUPS.findIndex(([key]) => v[key] > 0);
		const name = numberName(v.mrd, v.mio, v.tsd);
		return drawing(
			`Anzeigetafel mit Dreiergruppen: ${whole(value)}, gelesen ${name}`,
			`${box(0, 0, 800, 400, "#f0dcae")}${box(0, 0, 800, 18, "#b5472f")}${GROUPS.map(
				([key, label, colour], i) => {
					const x = 12 + i * 228;
					const lead = first < 0 || i < first;
					return `${box(x, 34, 220, 166, PAPER, 12, `stroke="${colour}" stroke-width="5"`)}${text(x + 110, 62, label, 36, colour)}${text(x + 110, 142, String(v[key]).padStart(3, "0"), 88, lead ? "#8a94a0" : INK)}`;
				},
			).join("")}${box(696, 34, 92, 166, PAPER, 12, 'stroke="#2c7d42" stroke-width="5"')}${text(742, 62, "E", 36, GREEN)}${text(742, 142, "000", 42, first < 0 ? "#8a94a0" : INK)}${plate(400, 258, whole(value), INK, "#ffe08a", 66)}${text(400, 348, name, name.length > 30 ? 35 : 44)}`,
		);
	},
};

/* ---------- 1.3 Always ten of them ---------- */
/** A house with 10 · 10 windows. */
const wall = (
	x: number,
	y: number,
	w: number,
	h: number,
	colour: string,
): string =>
	`${box(x, y - h, w, h, colour, 2)}<path d="${times(10, (i) => `M${r1(x + w * 0.09)} ${r1(y - h + h * (0.09 + i * 0.091))}h${r1(w * 0.82)}`)}" stroke="#ffeeb8" stroke-width="${r1(h * 0.05)}" stroke-dasharray="${w * 0.05} ${w * 0.0355}"/>`;
const WALLS = ["#4c7fb0", "#c2604a", "#3f8f7d", "#8a64b0", "#c08a30"];
export const tenPicture: Picture = {
	label: "Ein Fenster, ein Stockwerk, ein Haus, eine Straße, eine Stadt",
	art: (look) => {
		const stop = Number(look);
		const sign = `${plate(400, 46, whole(10 ** stop), PAPER, INK, 54)}`;
		const scene = [
			() =>
				`${box(0, 0, 800, 400, WALLS[0])}${box(290, 100, 220, 270, PAPER, 8)}${box(306, 116, 188, 238, "#ffeeb8")}${at(400, 354, figure("ida", { right: [42, -124, 56, -152] }), 1.02)}${line(400, 116, 400, 150, PAPER, 8)}`,
			() =>
				`${box(0, 0, 800, 400, WALLS[0])}${times(10, (i) => `${box(24 + i * 76, 170, 62, 118, PAPER, 5)}${box(30 + i * 76, 176, 50, 106, "#ffeeb8")}`)}${at(55, 282, figure("ida"), 0.5)}`,
			() =>
				`${day()}${box(0, 380, 800, 20, "#6b7480")}${box(280, 88, 240, 294, WALLS[0], 4)}${times(100, (i) => box(292 + (i % 10) * 22, 100 + Math.floor(i / 10) * 27, 15, 18, "#ffeeb8", 1))}${at(180, 384, tree(1.1))}${at(620, 384, tree(1.2, "#4e9464"))}`,
			() =>
				`${day()}${box(0, 320, 800, 80, "#6b7480")}${times(10, (i) => wall(14 + i * 78, 320, 70, 200, WALLS[i % 5]))}`,
			() =>
				`${box(0, 0, 800, 400, "#a9cf9a")}${times(100, (i) => wall(14 + (i % 10) * 78, 114 + Math.floor(i / 10) * 31, 66, 27, WALLS[(i * 3 + Math.floor(i / 10)) % 5]))}`,
		][stop];
		return `${scene()}${sign}`;
	},
};
/** Eight stacks of counters, one for each place. */
const PLACES: [key: string, name: string, value: number, colour: string][] = [
	["zm", "ZM", 1e7, "#5f6b78"],
	["m", "M", 1e6, "#a03c6a"],
	["ht", "HT", 1e5, "#8a64b0"],
	["zt", "ZT", 1e4, "#c2503a"],
	["t", "T", 1000, "#8f5a08"],
	["h", "H", 100, "#23708c"],
	["z", "Z", 10, "#2563a8"],
	["e", "E", 1, "#2c7d42"],
];
const [FOOT, COUNTER] = [322, 20];
const placeX = (i: number): number => 53 + i * 99;
const placeValue: LabView = {
	render: (v) => {
		const number = PLACES.reduce((sum, [key, , value]) => sum + v[key] * value, 0);
		const first = PLACES.findIndex(([key]) => v[key] > 0);
		return drawing(
			`Stellenwerttafel mit acht Stapeln, zusammen die Zahl ${whole(number)}`,
			`${box(0, 0, 800, 400, "#e3edf2")}${plate(400, 32, whole(number), PAPER, INK, 44)}${PLACES.map(
				([key, name, , colour], i) => {
					const x = placeX(i);
					const lead = first < 0 ? i < PLACES.length - 1 : i < first;
					return `${box(x - 46, 68, 92, 326, PAPER, 10, `stroke="${colour}" stroke-width="4"`)}${text(x, 92, name, 36, colour)}${times(v[key], (k) => part(`${key}${k}`, brick(x - 36, FOOT - (k + 1) * COUNTER, 72, COUNTER, colour)))}${text(x, 372, String(v[key]), 46, lead ? "#8a94a0" : INK)}${grip(key, x, FOOT - v[key] * COUNTER, `Stapel ${name}`)}`;
				},
			).join("")}`,
		);
	},
	handles: Object.fromEntries(
		PLACES.map(([key]) => [
			key,
			{ y: key, drag: (p) => ({ [key]: (FOOT - p.y) / COUNTER }) },
		]),
	),
};

/* ---------- 1.4 The writing over the town gate ---------- */
const stone = (x: number, y: number, w: number, h: number): string =>
	`${box(x, y, w, h, "#cdbd9d")}${stroke(times(Math.floor(h / 40), (i) => `M${x} ${y + (i + 1) * 40}H${x + w}`), "#a8946e", 3)}${stroke(times(Math.floor(h / 40), (i) => times(Math.floor(w / 80), (k) => `M${x + k * 80 + (i % 2 ? 40 : 76)} ${y + i * 40}v40`)), "#a8946e", 3)}`;
const GATE: [signs: string, x: number, value: string][] = [
	["M", 190, "1.000"],
	["CM", 322, "900"],
	["XC", 466, "90"],
	["IV", 596, "4"],
];
export const gatePicture: Picture = {
	label: "Ein altes Stadttor mit der Inschrift MCMXCIV",
	art: `${sky()}${skyline(330)}${box(0, 356, 800, 44, "#b9a88c")}${stone(70, 40, 660, 320)}${times(6, (i) => box(70 + i * 118, 12, 70, 34, "#cdbd9d"))}<path d="M280 360V300A120 92 0 0 1 520 300V360Z" fill="#4b3b2c"/><path d="M280 360V300A120 92 0 0 1 520 300V360" fill="none" stroke="#8d7a56" stroke-width="12"/>${box(110, 62, 580, 128, "#efe4cb", 8, 'stroke="#8d7a56" stroke-width="5"')}${GATE.map(([signs, x, value], i) => `${since(i + 1, box(x - 62, 70, 124, 112, "#ffd75e", 8, 'opacity=".8"'))}${text(x, 104, signs, 66)}${since(i + 1, text(x, 160, value, 40, RED))}`).join("")}${since(4, plate(400, 236, "zusammen 1994", AMBER, INK, 48))}${at(120, 384, figure("deniz", { right: [48, -120, 66, -158], mood: "talk", glance: 3 }), 0.95)}`,
};
/** Equal neighbours form one stone: 38 is XXX, V, III. */
const stones = (n: number): { signs: string; value: number; less: boolean }[] => {
	const out: { signs: string; value: number; less: boolean }[] = [];
	for (const [value, signs] of romanParts(n)) {
		const last = out[out.length - 1];
		if (last && signs.length === 1 && last.signs.startsWith(signs)) {
			last.signs += signs;
			last.value += value;
		} else out.push({ signs, value, less: signs.length === 2 });
	}
	return out;
};
const romanNumber: LabView = {
	render: (v) => {
		const parts = stones(v.n);
		const widths = parts.map(({ signs, value }) =>
			Math.max(widthOf(signs, 58) + 4, widthOf(whole(value), 36)),
		);
		const gap = 8;
		const all = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
		const scale = Math.min(1, 772 / all);
		let x = 400 - (all * scale) / 2;
		return drawing(
			`Steintafel: ${whole(v.n)} ist ${roman(v.n)}`,
			`${stone(0, 0, 800, 400)}${plate(400, 62, `${whole(v.n)} = ${roman(v.n)}`, PAPER, INK, 52)}${parts
				.map(({ signs, value, less }, i) => {
					const w = widths[i] * scale;
					const art = `${box(x, 134, w, 200, less ? "#ffd9ae" : "#efe4cb", 10, `stroke="${less ? "#a8480c" : "#8d7a56"}" stroke-width="5"`)}${text(x + w / 2, 194, signs, Math.max(38, 58 * scale))}${text(x + w / 2, 284, whole(value), 36, less ? "#a8480c" : BLUE)}`;
					x += w + gap * scale;
					return part(`${signs}${i}`, art);
				})
				.join("")}${parts.some(({ less }) => less) ? rimmed(400, 368, "Orange: Hier wird abgezogen.", 36, "#8f3c08") : ""}`,
		);
	},
};

/* ---------- 1.5 The tram line ---------- */
const STEPS_OF_RAY = [1, 10, 100, 1000];
const rail: Scale = { x0: 60, x1: 740, y: 262, min: 0, max: 20 };
const track = (s: Scale): string =>
	`${box(0, 236, 800, 164, "#d9cdb8")}${times(24, (i) => box(8 + i * 34, s.y - 8, 14, 16, "#8b6b4c", 2))}${axis(s.x0 - 40, 796, s.y, INK, 7)}`;
const numberRay: LabView = {
	render: (v) => {
		const step = STEPS_OF_RAY[v.scale];
		const x = placeOn(rail, v.k);
		const flag = 1000 / step;
		return drawing(
			`Straßenbahnlinie als Zahlenstrahl, ein Teilstrich bedeutet ${whole(step)}, die Bahn steht bei ${whole(v.k * step)}`,
			`${sky()}${skyline(240)}${track(rail)}${ticks(rail, 1, 5)}${times(5, (i) => text(Math.min(placeOn(rail, i * 5), 728), 316, whole(i * 5 * step), 38))}${flag <= 20 ? `${line(placeOn(rail, flag), 262, placeOn(rail, flag), 60, RED, 5)}${shape([[placeOn(rail, flag), 60], [placeOn(rail, flag) + 40, 74], [placeOn(rail, flag), 90]], RED)}${rimmed(placeOn(rail, flag), 34, "1.000", 36, RED)}` : ""}${at(x, 250, tram("", "#2f8f7b"), 0.72)}${plate(x, 134, whole(v.k * step), AMBER, INK, 46)}${grip("k", x, 262, "Bahn auf der Linie")}${text(400, 370, `Ein Teilstrich bedeutet ${whole(step)}.`, 36, TEAL)}`,
		);
	},
	handles: { k: { x: "k", drag: (p) => ({ k: readOff(rail, p.x) }) } },
};
const hundred: Scale = { x0: 110, x1: 690, y: 262, min: 0, max: 5 };
export const rayPicture: Picture = {
	label: "Eine Straßenbahnlinie von 0 bis 100 mit fünf gleichen Abschnitten",
	art: `${sky()}${cloud(140, 60, 0.9)}${skyline(240)}${track(hundred)}${ticks(hundred, 1, 1)}${text(110, 318, "0", 44)}${text(690, 318, "100", 44)}${[1, 2, 3, 4].map((i) => since(i, plate(placeOn(hundred, i), 318, String(i * 20), AMBER))).join("")}${[1, 2, 3, 4, 5].map((i) => since(i, `${arrow(placeOn(hundred, i - 1) + 5, 372, placeOn(hundred, i) - 5, 372, TEAL)}`)).join("")}${since(1, plate(400, 40, "jeder Abschnitt: 20", PAPER, TEAL))}${move(`0:110,250 ${[1, 2, 3, 4, 5].map((i) => `${i}:${placeOn(hundred, i)},250`).join(" ")}`, tram())}`,
};

/* ---------- 1.6 The hill for rounding ---------- */
const PLACE_VALUES = [10, 100, 1000];
const [VALLEY, SLOPE] = [100, 600];
const hillX = (t: number): number => VALLEY + SLOPE * t;
const hillY = (t: number): number => 296 - 74 * (1 - Math.cos(2 * Math.PI * t));
const ridge = Array.from({ length: 49 }, (_, i) => {
	const t = (i - 6) / 36;
	return `L${Math.round(hillX(t))} ${Math.round(hillY(t) + 16)}`;
}).join("");
const hills = (): string =>
	`${sky()}${cloud(130, 70)}${cloud(680, 60, 0.8)}<path d="M-10 420${ridge}V420Z" fill="#7dbb6c"/><path d="M0 420${ridge.replace(/L(-?\d+) (\d+)/g, (_, x, y) => `L${x} ${Number(y) + 46}`)}V420Z" fill="#69a95c"/>`;
/** The ball on its slope, with arrows down to the round number. */
const ball = (t: number): string =>
	`${dot(hillX(t), hillY(t), 17, "#d2432f", `stroke="${INK}" stroke-width="3"`)}<path d="M${hillX(t) - 10} ${hillY(t) - 8}a14 14 0 0 1 12-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const rolls = (t: number, up: boolean): string => {
	const end = up ? 1 : 0;
	const from = Math.max(t, up ? 0.5 : 0);
	if (Math.abs(end - from) < 0.12) return "";
	const steps = Array.from({ length: 9 }, (_, i) => from + ((end - from) * (i + 1)) / 10);
	const last = steps[8];
	return `${stroke(`M${steps.map((s) => `${Math.round(hillX(s))} ${Math.round(hillY(s) - 30)}`).join("L")}`, RED, 7, 'stroke-dasharray="2 16"')}${arrow(hillX(last), hillY(last) - 30, hillX(end), hillY(end) - 30, RED)}`;
};
const rounding: LabView = {
	render: (v) => {
		const place = PLACE_VALUES[v.place];
		const low = Math.floor(v.n / place) * place;
		const t = (v.n - low) / place;
		const up = t >= 0.5;
		const name = (x: number, value: number, on: boolean) =>
			plate(x, 364, whole(value), on ? AMBER : PAPER, INK, 44);
		return drawing(
			`Hügel zwischen ${whole(low)} und ${whole(low + place)}, die Kugel ${whole(v.n)} rollt zu ${whole(roundTo(v.n, place))}`,
			`${hills()}${plate(400, 212, `Mitte ${whole(low + place / 2)}`, PAPER, INK, 36)}${name(hillX(0), low, !up)}${name(hillX(1), low + place, up)}${rolls(t, up)}${plate(hillX(t) + (t < 0.5 ? -40 : 40), Math.max(34, hillY(t) - 78), whole(v.n), "#ffe1dc", INK, 46)}${grip("n", hillX(t), hillY(t), "Kugel auf dem Hügel", RED)}`,
		);
	},
	handles: {
		n: {
			x: "n",
			drag: (p, v) => {
				const place = PLACE_VALUES[v.place];
				return {
					n:
						Math.floor(v.n / place) * place +
						((p.x - VALLEY) / SLOPE) * place,
				};
			},
		},
	},
};
/** 87 children, 40 seats in every coach: the third one is needed as well. */
const coaches = (): string =>
	`${sky()}${skyline(262)}${box(0, 262, 800, 138, "#6b7480")}${[40, 40, 7].map((n, i) => {
		const x = 14 + i * 262;
		return `${box(x, 118, 248, 150, ["#2f8fce", "#2f8f7b", "#d96a1c"][i], 18)}${box(x + 12, 132, 224, 66, "#e9f5fb", 8)}${times(n, (k) => dot(x + 25 + (k % 10) * 22, 142 + Math.floor(k / 10) * 15, 6, ["#8a4a22", "#2a2024", "#c98f4a"][k % 3]))}${text(x + 124, 232, String(n), 44, "#fff")}${dot(x + 54, 272, 24, INK)}${dot(x + 194, 272, 24, INK)}`;
	}).join("")}${plate(400, 52, "87 : 40 = 2 Rest 7", PAPER, INK, 48)}${plate(400, 354, "3 Busse bestellen", "#d3ecd6", INK, 46)}`;
export const hillPicture: Picture = {
	label: "Ein Hügel zwischen den Zahlen 2.600 und 2.700 mit einer Kugel",
	art: `${hills()}${plate(400, 212, "Mitte 2.650", PAPER, INK, 36)}${plate(hillX(0), 364, "2.600", PAPER, INK, 44)}${plate(hillX(1), 364, "2.700", PAPER, INK, 44)}${when("0", ["2.630", "2.650", "2.680"].map((value, i) => { const t = [0.3, 0.5, 0.8][i]; return `${ball(t)}${plate(hillX(t) + [-60, 0, 60][i], hillY(t) - [56, 62, 56][i], value, "#ffe1dc", INK, 40)}`; }).join(""))}${[0.3, 0.5, 0.8].map((t, i) => when(String(i + 1), `${rolls(t, i > 0)}${ball(t)}${plate(hillX(t) + [-70, 0, 74][i], hillY(t) - 64, ["2.630", "2.650", "2.680"][i], "#ffe1dc", INK, 46)}${plate(hillX(i ? 1 : 0), 364, i ? "2.700" : "2.600", AMBER, INK, 44)}`)).join("")}${when("4", coaches())}`,
};

/* ---------- 1.7 Below zero ---------- */
const levelY = (t: number): number => 352 - (t + 20) * 6.4;
const scaleMarks = (x: number, colour = INK): string =>
	`${stroke(times(11, (i) => `M${x} ${levelY(-20 + i * 5)}h${i % 2 ? -12 : -22}`), colour, 4.5)}${times(6, (i) => rimmed(x - 32, levelY(-20 + i * 10), whole(-20 + i * 10), 36, i === 2 ? RED : INK, "end"))}`;
const flake = (x: number, y: number): string =>
	stroke(`M${x - 9} ${y}h18M${x - 5} ${y - 8}l10 16M${x + 5} ${y - 8}l-10 16`, "#fff", 3.5);
/** Winter below zero, summer far above it. */
const weather = (t: number): string => {
	const cold = t < 0;
	const [top, bottom] = cold
		? ["#7f9fc4", "#dfeaf4"]
		: t > 15
			? ["#6fc0ec", "#fdf3d0"]
			: ["#9ccbe6", "#eaf4f1"];
	const land = cold ? "#f7fafd" : "#86c07a";
	return `<defs><linearGradient id="air${top.slice(1)}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>${box(0, 0, 800, 400, `url(#air${top.slice(1)})`)}${cold ? times(26, (i) => flake(262 + ((i * 197) % 520), 18 + ((i * 131) % 290))) : dot(740, 62, t > 15 ? 40 : 26, "#ffc94d")}<path d="M230 330Q420 296 610 322T800 312V400H230Z" fill="${land}"/>${at(470, 342, house(130, 84, "#f0cf98", cold ? "#fff" : "#c2503a"))}${at(720, 344, tree(1.2, cold ? "#dfe9f2" : "#5da35a"))}`;
};
const thermometer = (t: number): string =>
	`${box(0, 0, 230, 400, PAPER, 0, 'opacity=".94"')}${box(166, 14, 40, 350, "#fff", 20, `stroke="${INK}" stroke-width="4"`)}${dot(186, 368, 27, RED, `stroke="${INK}" stroke-width="4"`)}${box(177, levelY(t), 18, 362 - levelY(t), RED, 6)}${scaleMarks(158)}${line(150, levelY(0), 222, levelY(0), RED, 5)}`;
const degrees = (t: number): string => `${whole(t)} °C`;
const account = (t: number): string =>
	`${box(0, 0, 800, levelY(0), "#e4f1e6")}${box(0, levelY(0), 800, 400 - levelY(0), "#f8dcd6")}${line(0, levelY(0), 800, levelY(0), INK, 5)}${scaleMarks(158)}${times(Math.ceil(Math.abs(t) / 2), (i) => {
		const y = levelY(0) - Math.sign(t) * (i * 12.8 + 7);
		return `<ellipse cx="190" cy="${y}" rx="28" ry="9" fill="${t > 0 ? AMBER : "none"}" stroke="${t > 0 ? "#8a5200" : RED}" stroke-width="3.5" ${t > 0 ? "" : 'stroke-dasharray="8 6"'}/>`;
	})}${at(640, levelY(0), `${box(-100, -118, 200, 118, "#8d9aa8")}<path d="M-116-116L0-172 116-116Z" fill="#5f6f80"/>${times(4, (i) => box(-86 + i * 48, -106, 26, 92, "#e9edf0", 4))}${text(0, -136, "BANK", 35, "#fff")}`)}`;
const lift = (t: number): string =>
	`${box(0, 0, 800, levelY(0), "#a9d8ee")}${box(0, levelY(0), 800, 400 - levelY(0), "#a98563")}${at(652, levelY(0), block(260, 178, "#d2694e", 5, 5))}${times(3, (i) => box(522, levelY(0) + 12 + i * 52, 260, 40, "#e7dccb", 4))}${times(3, (i) => `${box(542 + i * 74, levelY(0) + 28, 52, 16, ["#2f8fce", "#c2382a", "#2f8f7b"][i], 6)}${dot(554 + i * 74, levelY(0) + 46, 6, INK)}${dot(582 + i * 74, levelY(0) + 46, 6, INK)}`)}${box(166, 20, 48, 344, "#4b5563", 4)}${scaleMarks(158)}${line(150, levelY(0), 800, levelY(0), INK, 5)}${line(190, 20, 190, levelY(t), "#dfe5ea", 3)}`;
const CONTEXTS = [
	(t: number) => degrees(t),
	(t: number) => `${whole(t)} €`,
	(t: number) => `Etage ${whole(t)}`,
];
const belowZero: LabView = {
	render: (v) => {
		const value = CONTEXTS[v.ctx](v.t);
		const ground = [
			() => `${weather(v.t)}${thermometer(v.t)}`,
			() => account(v.t),
			() => lift(v.t),
		][v.ctx]();
		return drawing(
			`Senkrechte Skala mit der Null in der Mitte, eingestellt: ${value}`,
			`${ground}${plate(v.ctx ? 366 : 500, 62, value, v.t < 0 ? "#d9e8f8" : PAPER, INK, v.ctx === 2 ? 54 : 64)}${rimmed(330, levelY(0) + (v.t < 0 ? -26 : 28), "Null", 36, RED)}${grip("t", 190, levelY(v.t), "Wert auf der Skala")}`,
		);
	},
	handles: { t: { y: "t", drag: (p) => ({ t: (352 - p.y) / 6.4 - 20 }) } },
};
const NIGHT = [6, 3, 0, -4, -12];
export const winterPicture: Picture = {
	label: "Ein Haus und ein großes Thermometer, es wird immer kälter",
	art: (look) => {
		const t = NIGHT[Number(look)];
		return `${weather(t)}${thermometer(t)}${plate(500, 62, degrees(t), t < 0 ? "#d9e8f8" : PAPER, INK, 64)}${at(600, 380, figure("ida", { mood: t < 0 ? "worried" : "happy", left: t < 0 ? [-34, -100, -6, -88] : undefined, right: t < 0 ? [34, -100, 6, -84] : [42, -120, 56, -150] }), 0.86)}`;
	},
};

export const VIEWS_1: Record<string, LabView> = {
	successor,
	"number-names": numberNames,
	"place-value": placeValue,
	roman: romanNumber,
	"number-ray": numberRay,
	rounding,
	thermometer: belowZero,
};
