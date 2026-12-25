// Learning area 1: a tower that never ends, a freight train of digits, a tram
// line as a number ray, a hill for rounding, and the counting that goes with it.
import {
	borrows,
	carries,
	divisionSteps,
	roundTo,
} from "../../models";
import type { LabView } from "../../lab/view";
import { figure } from "../people";
import {
	axis,
	brick,
	cloud,
	day,
	desk,
	placeOn,
	readOff,
	type Scale,
	skyline,
	sky,
	squared,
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
	cross,
	dot,
	drawing,
	GREEN,
	grip,
	INK,
	line,
	ONE,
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
	tick,
	times,
	TWO,
	VIOLET,
	whole,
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

/* ---------- 1.2 Always ten of them ---------- */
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
const GROUPS: [key: string, name: string, colour: string][] = [
	["billions", "Milliarden", VIOLET],
	["millions", "Millionen", RED],
	["thousands", "Tausender", BLUE],
	["ones", "Einer", GREEN],
];
const bigNumber = (v: Record<string, number>): number =>
	v.billions * 1e9 + v.millions * 1e6 + v.thousands * 1000 + v.ones;
const bigPlace: LabView = {
	render: (v) => {
		const number = bigNumber(v);
		const first = GROUPS.findIndex(([key]) => v[key] > 0);
		return drawing(
			`Güterzug mit vier Wagen, zusammen die Zahl ${whole(number)}`,
			`${sky()}${skyline(330)}${box(0, 330, 800, 70, "#9a8a74")}${times(22, (i) => box(6 + i * 37, 350, 18, 16, "#6d5a45"))}${line(0, 352, 800, 352, "#4b5563", 9)}${plate(400, 62, whole(number), PAPER, INK, 62)}${GROUPS.map(
				([key, name, colour], i) => {
					const x = 8 + i * 198;
					const digits = String(v[key]).padStart(i ? 3 : 1, "0");
					const empty = first < 0 ? i < 3 : i < first;
					const zeros = i === first ? digits.length - String(v[key]).length : 0;
					return `${i ? line(x - 12, 316, x + 4, 316, INK, 8) : ""}${dot(x + 44, 336, 15, INK)}${dot(x + 146, 336, 15, INK)}${box(x, 134, 190, 184, colour, 8)}${box(x + 12, 188, 166, 96, PAPER, 6)}${text(x + 95, 162, name, 35, "#fff")}${empty ? "" : [...digits].map((d, k) => text(x + 95 + (k - (digits.length - 1) / 2) * 50, 236, d, 76, k < zeros ? "#b9c0c8" : INK)).join("")}`;
				},
			).join("")}`,
		);
	},
};

/* ---------- 1.3 The tram line ---------- */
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

/* ---------- 1.4 The hill for rounding ---------- */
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
/** A flock under a grid of 4 · 3 fields; the marked field holds ten birds. */
const FLOCK = [9, 11, 10, 8, 10, 10, 12, 9, 11, 8, 10, 9];
const flock = (): string =>
	`${box(0, 0, 800, 400, "#cfe8f6")}${times(12, (field) => times(FLOCK[field], (i) => {
		const x = (field % 4) * 200 + 28 + (i % 4) * 47 + ((i * 7 + field * 5) % 13);
		const y = Math.floor(field / 4) * 133 + 26 + Math.floor(i / 4) * 38 + ((i * 5 + field * 3) % 11);
		return `<path d="M${x - 11} ${y - 3}Q${x - 5} ${y - 11} ${x} ${y}Q${x + 5} ${y - 11} ${x + 11} ${y - 3}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
	}))}${times(3, (i) => line((i + 1) * 200, 0, (i + 1) * 200, 400, PAPER, 5))}${times(2, (i) => line(0, (i + 1) * 133, 800, (i + 1) * 133, PAPER, 5))}${box(200, 133, 200, 133, "none", 0, `stroke="${RED}" stroke-width="9"`)}${plate(300, 304, "10", "#ffe1dc", RED, 46)}${plate(600, 52, "12 · 10 = 120", AMBER, INK, 48)}`;
export const hillPicture: Picture = {
	label: "Ein Hügel zwischen den Zahlen 2.600 und 2.700 mit einer Kugel",
	art: `${hills()}${plate(400, 212, "Mitte 2.650", PAPER, INK, 36)}${plate(hillX(0), 364, "2.600", PAPER, INK, 44)}${plate(hillX(1), 364, "2.700", PAPER, INK, 44)}${when("0", ["2.630", "2.650", "2.680"].map((value, i) => { const t = [0.3, 0.5, 0.8][i]; return `${ball(t)}${plate(hillX(t) + [-60, 0, 60][i], hillY(t) - [56, 62, 56][i], value, "#ffe1dc", INK, 40)}`; }).join(""))}${[0.3, 0.5, 0.8].map((t, i) => when(String(i + 1), `${rolls(t, i > 0)}${ball(t)}${plate(hillX(t) + [-70, 0, 74][i], hillY(t) - 64, ["2.630", "2.650", "2.680"][i], "#ffe1dc", INK, 46)}${plate(hillX(i ? 1 : 0), 364, i ? "2.700" : "2.600", AMBER, INK, 44)}`)).join("")}${when("4", flock())}`,
};

/* ---------- 1.5 Ten single bricks become one bar ---------- */
const single = (x: number, y: number, colour: string): string =>
	brick(x, y, 34, 34, colour);
const bar = (x: number, y: number, colour: string): string =>
	times(10, (i) => brick(x, y + i * 22, 34, 22, colour));
export const barsPicture: Picture = {
	label: "Zehnerstangen und einzelne Steine für 47 plus 25",
	art: `${desk()}${box(20, 74, 400, 306, PAPER, 14, 'opacity=".93"')}${box(440, 74, 340, 306, PAPER, 14, 'opacity=".93"')}${text(220, 108, "Zehner", 40, BLUE)}${text(610, 108, "Einer", 40, GREEN)}${times(4, (i) => bar(44 + i * 42, 140, "#3f7fc0"))}${move("0:0,0 1:-30,0", times(2, (i) => bar(248 + i * 42, 140, "#e08a3a")))}${when("0 1 2", times(7, (i) => single(464 + (i % 5) * 40, 142 + Math.floor(i / 5) * 40, "#3f7fc0")))}${when("0 1 2", move("0:0,40 1:0,0", times(3, (i) => single(544 + i * 40, 182, "#e08a3a"))))}${move("0:0,40 1:0,0 3:-0,-80", times(2, (i) => single(464 + i * 40, 222, "#e08a3a")))}${when("2", box(456, 134, 212, 90, "none", 10, `stroke="${RED}" stroke-width="6" stroke-dasharray="14 9"`))}${when("2", rimmed(610, 320, "10 Einer = 1 Zehner", 35, RED))}${since(3, move("0:200,0 3:0,0", bar(306, 140, "#c2382a")))}${when("0", plate(400, 38, "47 + 25", AMBER, INK, 50))}${when("1 2", plate(400, 38, "6 Zehner und 12 Einer", AMBER, INK, 42))}${since(3, plate(400, 38, "47 + 25 = 72", AMBER, INK, 50))}`,
};
const COLUMNS: [string, string][] = [
	["T", VIOLET],
	["H", RED],
	["Z", BLUE],
	["E", GREEN],
];
const columnX = (i: number): number => 260 + i * 100;
const writtenCalc: LabView = {
	render: (v) => {
		const plus = v.op === 0;
		const result = plus ? v.a + v.b : v.a - v.b;
		const row = (n: number, y: number, colour = INK) =>
			[...String(n).padStart(4, " ")]
				.map((d, i) => (d === " " ? "" : text(columnX(i), y, d, 66, colour)))
				.join("");
		const paper = `${desk()}${squared(150, 12, 500, 376)}${COLUMNS.map(([name, colour], i) => `${box(columnX(i) - 44, 20, 88, 360, colour, 8, 'opacity=".12"')}${text(columnX(i), 44, name, 40, colour)}`).join("")}${row(v.a, 146)}${row(v.b, 220)}${text(186, 220, plus ? "+" : "−", 66)}${line(160, 262, 640, 262, INK, 7)}`;
		const said = `Rechenblatt: ${whole(v.a)} ${plus ? "+" : "−"} ${whole(v.b)}`;
		if (result < 0)
			return drawing(
				`${said}, das geht hier nicht`,
				`${paper}${cross(400, 322, 1.3)}`,
			);
		// marks[i] belongs to the column i places from the right.
		const marks = plus ? carries(v.a, v.b) : borrows(v.a, v.b);
		const small = marks
			.map((mark, i) => {
				if (!mark || i > 2) return "";
				const next = columnX(3 - i - 1);
				return plus
					? part(`c${i}`, plate(next, 92, "+1", "#ffe1dc", RED, 36))
					: `${part(`c${i}`, plate(next, 92, "−1", "#ffe1dc", RED, 36))}${text(columnX(3 - i) - 33, 128, "1", 40, RED)}`;
			})
			.join("");
		return drawing(
			`${said} = ${whole(result)}`,
			`${paper}${small}${row(result, 322, GREEN)}`,
		);
	},
};

/* ---------- 1.6 Rows of seats ---------- */
const seat = (x: number, y: number, colour: string): string =>
	`<path d="M${x - 13} ${y + 12}V${y - 6}q0-10 13-10t13 10V${y + 12}Z" fill="${colour}"/><path d="M${x - 16} ${y + 2}V${y + 13}H${x + 16}V${y + 2}" fill="none" stroke="#2a2030" stroke-width="5" stroke-linecap="round"/>`;
const seats = (from: number, to: number, colour: string, gap = 0): string =>
	times(6, (row) =>
		times(to - from, (i) =>
			seat(116 + (from + i) * 42 + gap, 146 + row * 40, colour),
		),
	);
export const cinemaPicture: Picture = {
	label: "Ein Kinosaal mit 6 Reihen zu je 14 Plätzen",
	art: `${box(0, 0, 800, 400, "#3a2540")}<path d="M150 14H650L620 84H180Z" fill="#f4f1e6"/><path d="M150 14H650L700 110H100Z" fill="#fff" opacity=".1"/>${when("0", text(400, 50, "6 · 14 = ?", 50))}${when("1", text(400, 50, "14 = 10 + 4", 50))}${when("2", text(400, 50, "6 · 10 = 60", 50, BLUE))}${when("3", text(400, 50, "6 · 4 = 24", 50, "#a8480c"))}${since(4, text(400, 50, "60 + 24 = 84", 50, GREEN))}${times(6, (row) => text(46, 146 + row * 40, String(row + 1), 35, "#f3dfe9"))}${when("0", seats(0, 14, "#d2536a"))}${since(1, seats(0, 10, "#4c9fe0"))}${since(1, seats(10, 14, "#f0953a", 34))}`,
};
const strip = (
	y: number,
	value: string,
	fill: string,
	size = 46,
	h = 58,
): string =>
	`${box(130, y - h / 2, 540, h, fill, 10, `stroke="${INK}" stroke-opacity=".25" stroke-width="3"`)}${text(400, y, value, size)}`;
const writtenMult: LabView = {
	render: (v) => {
		const paper = `${desk()}${squared(90, 10, 620, 380)}`;
		if (v.op === 0) {
			const tens = Math.floor(v.b / 10) * 10;
			const ones = v.b % 10;
			const rows = [
				...(tens ? [[tens, "#d5e6f8"] as const] : []),
				...(ones || !tens ? [[ones, "#fde3c8"] as const] : []),
			];
			return drawing(
				`Schriftlich multiplizieren: ${whole(v.a)} · ${v.b} = ${whole(v.a * v.b)}`,
				`${paper}${text(400, 58, `${whole(v.a)} · ${v.b}`, 62)}${rows.map(([factor, fill], i) => strip(136 + i * 74, `${whole(v.a)} · ${factor} = ${whole(v.a * factor)}`, fill)).join("")}${line(130, 270, 670, 270, INK, 7)}${strip(328, `${rows.length > 1 ? "zusammen " : ""}${whole(v.a * v.b)}`, "#d3ecd6", 54, 72)}`,
			);
		}
		const steps = divisionSteps(v.a, v.b);
		const rest = v.a % v.b;
		const fills = ["#d5e6f8", "#fde3c8", "#e7dbf3"];
		return drawing(
			`Schriftlich dividieren: ${whole(v.a)} : ${v.b} = ${whole(Math.floor(v.a / v.b))} Rest ${rest}`,
			`${paper}${text(400, 48, `${whole(v.a)} : ${v.b}`, 58)}${steps.map((step, i) => strip(112 + i * 62, `${step.part} : ${v.b} = ${step.digit}  Rest ${step.rest}`, fills[i], 42, 54)).join("")}${line(130, 280, 670, 280, INK, 7)}${strip(334, `${whole(Math.floor(v.a / v.b))}${rest ? ` Rest ${rest}` : "  kein Rest"}`, rest ? "#ffe1dc" : "#d3ecd6", 52, 72)}`,
		);
	},
};

/* ---------- 1.7 Can that be right? ---------- */
const receipt = (value: string, fill = PAPER): string =>
	`<path d="M-105-96H105V92l-21-14-21 14-21-14-21 14-21-14-21 14-21-14-21 14-21-14-21 14Z" fill="${fill}" stroke="${INK}" stroke-opacity=".3" stroke-width="3"/>${text(0, -60, "28 Kinder", 36)}${text(0, -18, "je 32 €", 36)}${line(-84, 8, 84, 8, INK, 4)}${text(0, 42, value, 48, RED)}`;
/** A box for ten apples; places without an apple stay empty. */
const apples = (x: number, y: number, filled: number): string =>
	`${box(x, y, 212, 150, "#c99a5c", 12, 'stroke="#7d5638" stroke-width="5"')}${times(10, (i) => {
		const [cx, cy] = [x + 28 + (i % 5) * 39, y + 46 + Math.floor(i / 5) * 60];
		return i < filled
			? `${dot(cx, cy, 17, "#d2432f")}${stroke(`M${cx} ${cy - 15}q3-9 9-10`, "#4d7a35", 5)}`
			: dot(cx, cy, 15, "#e3c193", 'stroke="#7d5638" stroke-width="2.5" stroke-dasharray="6 5"');
	})}`;
export const receiptPicture: Picture = {
	label: "Drei Kassenzettel für 28 Kinder zu je 32 Euro: 90 Euro, 896 Euro und 8.960 Euro",
	art: `${box(0, 0, 800, 400, "#d8c6ae")}${box(0, 316, 800, 84, "#a9794f")}${box(0, 310, 800, 10, "#7d5638")}${["90 €", "896 €", "8.960 €"].map((value, i) => at(136 + i * 264, 190, receipt(value))).join("")}${when("1", `${cross(226, 96, 1.2)}${plate(400, 356, "Nur etwa 3 € pro Kind?", "#ffe1dc")}`)}${when("2", `${tick(490, 96, 1.2)}${plate(400, 356, "30 · 30 = 900. Passt!", "#d3ecd6")}`)}${when("3", `${cross(754, 96, 1.2)}${plate(400, 356, "Etwa 300 € pro Kind?", "#ffe1dc")}`)}${when("0", plate(400, 356, "Welcher Zettel stimmt?", AMBER))}${when("4", `${box(0, 0, 800, 316, "#d8c6ae")}${times(3, (i) => apples(56 + i * 238, 118, 23 - i * 10))}${plate(400, 62, "23 : 10 = 2 Rest 3", PAPER, INK, 46)}${plate(400, 356, "3 Packungen kaufen", "#d3ecd6")}`)}`,
};
const [LEFT, BASE, WIDE, HIGH] = [70, 352, 9.6, 6.4];
const tens = (value: number): number => Math.round(value / 10) * 10;
const estimate: LabView = {
	render: (v) => {
		const [w, h] = [v.p * WIDE, v.n * HIGH];
		const [rw, rh] = [tens(v.p) * WIDE, tens(v.n) * HIGH];
		const grid = stroke(
			times(5, (i) => `M${LEFT + i * 10 * WIDE + 10 * WIDE} ${BASE}V${BASE - 50 * HIGH}M${LEFT} ${BASE - (i + 1) * 10 * HIGH}H${LEFT + 50 * WIDE}`),
			"#fff",
			3,
			'opacity=".55"',
		);
		return drawing(
			`Baugrund: ${v.n} Kinder mal ${v.p} Euro sind ${whole(v.n * v.p)} Euro, der Überschlag ergibt ${whole(tens(v.n) * tens(v.p))} Euro`,
			`${box(0, 0, 800, 400, "#c3dcae")}${box(LEFT, BASE - 50 * HIGH, 50 * WIDE, 50 * HIGH, "#dcc79c")}${box(LEFT, BASE - h, w, h, "#5a9bd8", 0, 'opacity=".9"')}${grid}${box(LEFT, BASE - rh, rw, rh, "none", 0, `stroke="${TWO}" stroke-width="7" stroke-dasharray="18 12"`)}${rimmed(LEFT + w / 2, BASE + 26, `${v.p} €`, 36)}${rimmed(34, BASE - h / 2, String(v.n), 40)}${box(566, 30, 226, 322, PAPER, 14)}${text(680, 66, "genau", 36, ONE)}${text(680, 112, `${whole(v.n * v.p)} €`, 46, ONE)}${line(590, 152, 768, 152, "#cfd6dc", 4)}${text(680, 190, "Überschlag", 36, "#a8480c")}${text(680, 236, `${tens(v.n)} · ${tens(v.p)}`, 40, "#a8480c")}${text(680, 296, `${whole(tens(v.n) * tens(v.p))} €`, 46, "#a8480c")}${grip("ecke", LEFT + w, BASE - h, "Ecke des Rechtecks")}`,
		);
	},
	handles: {
		ecke: {
			x: "p",
			y: "n",
			drag: (p) => ({ p: (p.x - LEFT) / WIDE, n: (BASE - p.y) / HIGH }),
		},
	},
};

/* ---------- 1.8 Which rule is it? ---------- */
const stack = (i: number, n: number, colour: string): string =>
	`${times(n, (k) => brick(74 + i * 142, 352 - (k + 1) * 5.6, 92, 5.6, colour))}${box(74 + i * 142, 352 - n * 5.6, 92, n * 5.6, colour, 3, `opacity=".55" stroke="${INK}" stroke-width="3"`)}${plate(120 + i * 142, 326 - n * 5.6, String(n))}`;
const stackRow = (values: number[], colour: string, from: number): string =>
	values.slice(from).map((n, i) => stack(i + from, n, colour)).join("");
export const stackPicture: Picture = {
	label: "Türme aus Steinen: 3 Steine, 6 Steine und dann?",
	art: `${sky()}${skyline(352)}${box(0, 352, 800, 48, "#b9a88c")}${stackRow([3, 6], "#4c9fd0", 0)}${when("0", times(3, (i) => rimmed(404 + i * 142, 300, "?", 80, VIOLET)))}${when("1", `${stackRow([3, 6, 9, 12, 15], "#4c9fd0", 2)}${times(4, (i) => rimmed(191 + i * 142, 378, "+ 3", 38, BLUE))}`)}${when("2", `${stackRow([3, 6, 12, 24, 48], "#e08a3a", 2)}${times(4, (i) => rimmed(191 + i * 142, 378, "· 2", 38, "#a8480c"))}`)}${when("3", `${box(0, 0, 800, 400, "#d8ecf7")}${skyline(352)}${box(0, 352, 800, 48, "#b9a88c")}${stackRow([15, 12, 9, 6, 3], "#4c9fd0", 0)}${times(4, (i) => rimmed(191 + i * 142, 378, "− 3", 38, RED))}`)}`,
};
const members = (v: Record<string, number>): number[] =>
	Array.from({ length: 5 }, (_, i) =>
		v.mode ? v.start * v.step ** i : v.start + i * v.step,
	);
const STAIRS = ["#5fae8b", "#4c9fd0", "#8a7fc8", "#d2694e", "#e0a03a"];
const sequence: LabView = {
	render: (v) => {
		const rule = `${v.mode ? "·" : "+"} ${v.step}`;
		return drawing(
			`Treppe mit fünf Zahlen: ${members(v).map(whole).join("; ")}`,
			`${sky()}${sun(90, 170, 26)}${members(v)
				.map((n, i) => {
					const [x, y] = [14 + i * 104, 332 - i * 66];
					return `${box(x, y, 800 - x, 72 + i * 66, STAIRS[i])}${box(x, y, 800 - x, 9, "#fff", 0, 'opacity=".35"')}${text(x + 16, y + 38, whole(n), n > 9e10 ? 37 : 44, INK, "start")}`;
				})
				.reverse()
				.join("")}${times(4, (i) => stroke(`M${34 + i * 104} ${316 - i * 66}q6-46 60-52`, INK, 6))}${plate(170, 50, `immer ${rule}`, AMBER, INK, 46)}`,
		);
	},
};

/* ---------- 1.9 Bags and baskets ---------- */
const toy = (x: number, y: number, colour = "#3f7fc0", r = 25): string =>
	`${dot(x, y, r, colour)}<path d="M${x - r} ${y}Q${x} ${y - 14} ${x + r} ${y}" fill="none" stroke="#fff" stroke-width="5"/>${dot(x - r * 0.35, y - r * 0.5, r * 0.2, "#fff", 'opacity=".7"')}`;
const bag = (x: number, y: number): string =>
	`<path d="M${x - 58} ${y - 74}H${x + 58}L${x + 70} ${y + 70}H${x - 70}Z" fill="#e9d2a4" stroke="#a9804a" stroke-width="4"/>${toy(x - 28, y - 26, "#e08a3a", 23)}${toy(x + 28, y - 26, "#e08a3a", 23)}${toy(x - 28, y + 28, "#e08a3a", 23)}${toy(x + 28, y + 28, "#e08a3a", 23)}`;
const basket = (x: number, y: number): string =>
	`${toy(x - 50, y - 24, "#3f7fc0")}${toy(x, y - 24, "#3f7fc0")}${toy(x + 50, y - 24, "#e08a3a")}${toy(x - 25, y + 14, "#e08a3a")}${toy(x + 25, y + 14, "#e08a3a")}<path d="M${x - 84} ${y + 28}H${x + 84}L${x + 68} ${y + 74}H${x - 68}Z" fill="#b9824d" stroke="#7d5638" stroke-width="4"/>`;
export const ballPicture: Picture = {
	label: "Ein Marktstand mit Bällen in Tüten und Körben für zwei Rechnungen",
	art: `${box(0, 0, 800, 400, "#cde7ee")}<path d="${times(10, (i) => `M${i * 80} 0h40v66q-20 18-40 0Z`)}" fill="#d2432f"/><path d="${times(10, (i) => `M${40 + i * 80} 0h40v66q-20 18-40 0Z`)}" fill="#fff"/>${box(0, 334, 800, 66, "#b9824d")}${box(0, 326, 800, 12, "#8a5a34")}${when("0", `${plate(220, 210, "2 + 3 · 4", PAPER, INK, 58)}${plate(580, 210, "(2 + 3) · 4", PAPER, INK, 58)}`)}${when("1", `${toy(70, 210)}${toy(70, 270)}${text(140, 240, "+", 60)}${times(3, (i) => bag(248 + i * 170, 236))}${plate(400, 116, "2 + 3 · 4 = 2 + 12", PAPER, INK, 46)}${text(400, 370, "14 Bälle", 48, "#fff")}`)}${when("2", `${times(4, (i) => basket(104 + i * 197, 240))}${plate(400, 116, "(2 + 3) · 4 = 5 · 4", PAPER, INK, 46)}${text(400, 370, "20 Bälle", 48, "#fff")}`)}`,
};
const order: LabView = {
	render: (v) => {
		const columns = v.mode ? v.a + v.b : v.b;
		const single_ = v.mode ? 0 : Math.ceil(v.a / 10);
		const all = columns + (single_ ? single_ + 1.6 : 0);
		const cell = Math.min(54, 740 / all, 252 / (v.mode ? v.c : Math.max(v.c, Math.min(v.a, 10))));
		const x0 = 400 - (all * cell) / 2;
		const y0 = 378;
		const square = (x: number, row: number, colour: string) =>
			box(x + cell * 0.08, y0 - (row + 1) * cell + cell * 0.08, cell * 0.84, cell * 0.84, colour, cell * 0.16);
		const field = x0 + (single_ ? (single_ + 1.6) * cell : 0);
		const value = v.mode ? (v.a + v.b) * v.c : v.a + v.b * v.c;
		const term = v.mode ? `(${v.a} + ${v.b}) · ${v.c}` : `${v.a} + ${v.b} · ${v.c}`;
		return drawing(
			`${term} = ${whole(value)}, gezeigt mit Kästchen`,
			`${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 112, "#33506b")}${text(400, 56, `${term} = ${whole(value)}`, 60, "#fff")}${single_ ? times(v.a, (i) => square(x0 + Math.floor(i / 10) * cell, i % 10, "#3f7fc0")) : ""}${times(columns * v.c, (i) => square(field + (i % columns) * cell, Math.floor(i / columns), v.mode && i % columns < v.a ? "#3f7fc0" : "#e08a3a"))}`,
		);
	},
};

export const VIEWS_1: Record<string, LabView> = {
	successor,
	"big-place-value": bigPlace,
	"number-ray": numberRay,
	rounding,
	"written-calc": writtenCalc,
	"written-mult": writtenMult,
	estimate,
	sequence,
	order,
};
