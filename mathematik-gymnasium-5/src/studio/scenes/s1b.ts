// Learning area 1.1 and 1.2, second half: the line that goes on to the left,
// a claim in the newspaper, sums above one million, coins and debts, day and
// night, a balance, sand to move, and the machine that breaks up a term.
import {
	ADD_TERMS,
	bigNumber,
	LAST_DIGITS,
	REGROUP_TERMS,
	regroupOrder,
	regroupSteps,
} from "../../lab/data";
import type { LabView } from "../../lab/view";
import {
	additiveEquation,
	borrows,
	carries,
	partNames,
	type TermNode,
	termKind,
	termKindPhrase,
	termStages,
	termText,
	termValue,
} from "../../models";
import {
	axis,
	brick,
	desk,
	placeOn,
	readOff,
	type Scale,
	sky,
	skyline,
	squared,
	ticks,
	tram,
} from "./city";
import {
	AMBER,
	arrow,
	BLUE,
	box,
	clampTo,
	cross,
	dot,
	drawing,
	GREEN,
	grip,
	INK,
	jump,
	line,
	PAPER,
	part,
	plate,
	RED,
	rimmed,
	shape,
	signed,
	stroke,
	text,
	tick,
	times,
	TWO,
	VIOLET,
	whole,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";

/* ---------- 1.8 The line goes on to the left ---------- */
const mild = (): string =>
	`<defs><linearGradient id="mild"><stop stop-color="#b7cdea"/><stop offset=".5" stop-color="#f3f6f4"/><stop offset="1" stop-color="#fbe2b4"/></linearGradient></defs>${box(0, 0, 800, 400, "url(#mild)")}`;
const snowman = (): string =>
	`${dot(0, -26, 28, "#fff", 'stroke="#9fb4c8" stroke-width="3"')}${dot(0, -70, 20, "#fff", 'stroke="#9fb4c8" stroke-width="3"')}${dot(-6, -74, 3, INK)}${dot(6, -74, 3, INK)}<path d="M0-69L16-65 0-63Z" fill="${TWO}"/>${box(-16, -104, 32, 18, INK, 2)}${box(-24, -90, 48, 6, INK, 2)}`;
const wide: Scale = { x0: 60, x1: 740, y: 262, min: -10, max: 10 };
export const minusPicture: Picture = {
	label: "Eine Straßenbahn fährt über die Null hinaus nach links",
	art: `${mild()}${dot(734, 70, 34, "#ffc94d")}${since(1, at(60, 236, snowman(), 0.9))}${box(400, 246, 400, 154, "#e6d3a6")}${since(1, box(0, 246, 400, 154, "#eef4fa"))}${when("0", box(0, 246, 400, 154, "#c9d3db"))}${axis(400, 794, 262, INK, 7)}${since(1, line(16, 262, 400, 262, INK, 7))}${ticks({ ...wide, x0: 400, min: 0 }, 1, 5)}${since(1, ticks({ ...wide, x1: 400, max: 0 }, 1, 5))}${text(400, 314, "0", 42, RED)}${text(570, 314, "5", 42)}${text(740, 314, "10", 42)}${since(1, `${text(230, 314, "−5", 42)}${text(60, 314, "−10", 42)}`)}${since(2, `${plate(placeOn(wide, -2), 134, "−2", "#fde3c8", "#a8480c", 46)}${line(placeOn(wide, -2), 164, placeOn(wide, -2), 258, TWO, 5)}`)}${when("0 1", move("0:570,250 1:264,250", tram("", "#2f8f7b"), "slow"))}${since(2, `${plate(placeOn(wide, -8), 134, "−8", "#d5e6f8", BLUE, 46)}${line(placeOn(wide, -8), 164, placeOn(wide, -8), 258, BLUE, 5)}`)}${since(3, `${plate(400, 44, "−8 &lt; −2", PAPER, INK, 56)}${arrow(200, 366, 600, 366, GREEN, 8)}${rimmed(690, 366, "größer", 38, GREEN)}`)}`,
};

const far: Scale = { x0: 50, x1: 750, y: 236, min: -20, max: 20 };
const opposite: LabView = {
	render: (v) => {
		const size = Math.abs(v.z);
		const [here, there] = [placeOn(far, v.z), placeOn(far, -v.z)];
		const line_ = `${mild()}${box(396, 104, 8, 128, "#7f9fc4")}${axis(8, 796, 236, INK, 7)}${ticks(far, 1, 5)}${times(5, (i) => rimmed(placeOn(far, -20 + i * 10), 284, whole(-20 + i * 10), 36, i === 2 ? RED : INK))}`;
		if (!v.z)
			return drawing(
				"Zahlengerade: Die Null ist ihre eigene Gegenzahl",
				`${line_}${plate(400, 52, "0 ist die eigene Gegenzahl", PAPER, INK, 46)}${plate(400, 352, "|0| = 0", "#bfe6c5", INK, 50)}${grip("z", here, 236, "Zahl")}`,
			);
		return drawing(
			`Zahlengerade: die Zahl ${whole(v.z)}, ihre Gegenzahl ${whole(-v.z)}, beide im Abstand ${size} von der Null`,
			`${line_}${plate(here, 172, whole(v.z), "#fde3c8", "#a8480c", 44)}${plate(there, 172, whole(-v.z), "#d5e6f8", BLUE, 44)}${line(there, 200, there, 232, BLUE, 5)}${dot(there, 236, 15, BLUE, 'stroke="#fff" stroke-width="5"')}${plate(400, 48, `Gegenzahl von ${whole(v.z)}: ${whole(-v.z)}`, PAPER, INK, 46)}${plate(400, 352, `Betrag: |${whole(v.z)}| = ${size}`, "#bfe6c5", INK, 46)}${grip("z", here, 236, "Zahl", TWO)}`,
		);
	},
	handles: { z: { x: "z", drag: (p) => ({ z: readOff(far, p.x) }) } },
};

/* ---------- 1.9 Is that claim true? ---------- */
const PAIRS: [number, number][] = [
	[9, 4],
	[9, -4],
	[-9, 4],
];
export const claimPicture: Picture = {
	label: "Eine Zeitung behauptet: Die Zahl mit dem größeren Betrag ist immer größer. Darunter drei Zahlenpaare.",
	art: (look) => {
		const now = Number(look);
		// Looks 1 to 3 open one pair each, 4 the two that fit, 5 all three.
		const open = [[], [0], [1], [2], [0, 1], [0, 1, 2]][now];
		return `${desk()}${box(46, 18, 708, 372, "#23303f", 6, 'opacity=".22"')}${box(36, 10, 708, 372, PAPER, 6)}${box(60, 28, 660, 12, INK)}${text(390, 78, "Größerer Betrag,", 52)}${text(390, 134, "immer größere Zahl!", 52)}${line(60, 172, 720, 172, INK, 4)}${PAIRS.map(([a, b], i) => {
			const x = 154 + i * 236;
			const wrong = i === 2;
			const on = open.includes(i);
			return `${box(x - 106, 190, 212, 178, on ? (wrong ? "#ffe1dc" : "#d3ecd6") : "#eef2f4", 12, `stroke="${on ? INK : "#b9c4cc"}" stroke-width="${on ? 5 : 3}"`)}${text(x, 230, `${whole(a)} und ${whole(b)}`, 44)}${on ? `${text(x, 286, `${whole(a)} ${a > b ? "&gt;" : "&lt;"} ${whole(b)}`, 46, wrong ? RED : GREEN)}${text(x, 338, wrong ? "stimmt nicht" : "passt", 35)}` : text(x, 300, "?", 80, "#5c6671")}`;
		}).join("")}${open.includes(2) ? at(392, 106, `<g transform="rotate(-9)">${box(-190, -42, 380, 84, "#fff", 10, `stroke="${RED}" stroke-width="9"`)}${text(0, 0, "WIDERLEGT", 58, RED)}</g>`) : ""}`;
	},
};
const compareAbs: LabView = {
	render: (v) => {
		const { a, b } = v;
		const [xa, xb] = [placeOn(far, a), placeOn(far, b)];
		const [sizeA, sizeB] = [Math.abs(a), Math.abs(b)];
		const against = (a > b && sizeA < sizeB) || (a < b && sizeA > sizeB);
		const relation = (p: number, q: number) => (p > q ? "&gt;" : p < q ? "&lt;" : "=");
		return drawing(
			`Zahlengerade mit a = ${whole(a)} und b = ${whole(b)}`,
			`${mild()}${plate(210, 40, `|${whole(a)}| ${relation(sizeA, sizeB)} |${whole(b)}|`, PAPER, INK, 46)}${plate(590, 40, `${whole(a)} ${relation(a, b)} ${whole(b)}`, PAPER, INK, 46)}${axis(8, 796, 214, INK, 7)}${ticks({ ...far, y: 214 }, 1, 5)}${times(5, (i) => rimmed(placeOn(far, -20 + i * 10), 262, whole(-20 + i * 10), 36, i === 2 ? RED : INK))}${line(xa, 160, xa, 210, BLUE, 6)}${line(xb, 218, xb, 314, TWO, 6)}${plate(xa, 106, `a = ${whole(a)}`, "#d5e6f8", BLUE, 42)}${against ? plate(400, 374, "Gegenbeispiel!", "#bfe6c5", INK, 42) : ""}${grip("a", xa, 160, "Zahl a", BLUE)}${grip("b", xb, 314, "Zahl b", TWO)}${plate(xb < 400 ? xb + 118 : xb - 118, 314, `b = ${whole(b)}`, "#fde3c8", "#a8480c", 42)}`,
		);
	},
	handles: {
		a: { x: "a", drag: (p) => ({ a: readOff(far, p.x) }) },
		b: { x: "b", drag: (p) => ({ b: readOff(far, p.x) }) },
	},
};

/* ---------- 1.10 Two deliveries of bricks ---------- */
/** One pallet stands for a million bricks. */
const pallet = (x: number, share: number, colour: string): string =>
	`${box(x - 34, 300, 68, 10, "#8a5a30", 2)}${times(Math.round(share * 10), (i) => `${brick(x - 32, 284 - i * 16, 32, 16, colour)}${brick(x, 284 - i * 16, 32, 16, colour)}`)}`;
const outline = (x: number, colour: string): string =>
	box(x - 36, 136, 72, 166, "none", 6, `stroke="${colour}" stroke-width="5" stroke-dasharray="11 8"`);
export const palettePicture: Picture = {
	label: "Zwei Lieferungen Ziegel auf Paletten, jede volle Palette hat eine Million Ziegel",
	art: `${sky()}${skyline(310)}${box(0, 310, 800, 90, "#c9a878")}${[1, 1, 1, 1, 0.59].map((share, i) => pallet(56 + i * 80, share, "#c2583c")).join("")}${[1, 1, 0.32].map((share, i) => pallet(546 + i * 90, share, "#d98a3c")).join("")}${plate(216, 74, "4.587.420", PAPER, "#8f3420", 50)}${plate(640, 74, "2.319.750", PAPER, "#8a4a0c", 50)}${text(446, 230, "+", 72)}${when("1 2", outline(376, GREEN))}${when("1 2", cross(726, 214, 1))}${when("1", `${plate(216, 354, "≈ 5 Mio.", "#d3ecd6", INK, 46)}${plate(640, 354, "≈ 2 Mio.", "#d3ecd6", INK, 46)}`)}${when("2", plate(400, 354, "≈ 5 Mio. + 2 Mio. = 7 Mio.", AMBER, INK, 48))}${since(3, plate(400, 354, "genau 6.907.170", PAPER, INK, 56))}${since(3, tick(690, 354, 1.1))}`,
};
const COLUMNS: [string, string][] = [
	["ZM", "#5f6b78"],
	["M", "#a03c6a"],
	["HT", VIOLET],
	["ZT", RED],
	["T", "#8f5a08"],
	["H", "#23708c"],
	["Z", BLUE],
	["E", GREEN],
];
const columnX = (i: number): number => 146 + i * 80;
const writtenCalc: LabView = {
	render: (v) => {
		const plus = v.op === 0;
		const a = bigNumber(v.am, v.at, LAST_DIGITS[0]);
		const b = bigNumber(v.bm, v.bt, LAST_DIGITS[1]);
		const result = plus ? a + b : a - b;
		const row = (n: number, y: number, colour = INK) =>
			[...String(n).padStart(8, " ")]
				.map((d, i) => (d === " " ? "" : text(columnX(i), y, d, 60, colour)))
				.join("");
		const paper = `${desk()}${squared(40, 12, 730, 376)}${COLUMNS.map(([name, colour], i) => `${box(columnX(i) - 37, 20, 74, 360, colour, 8, 'opacity=".12"')}${text(columnX(i), 44, name, 36, colour)}`).join("")}${row(a, 146)}${row(b, 220)}${text(74, 220, plus ? "+" : "−", 60)}${line(56, 262, 754, 262, INK, 7)}`;
		const said = `Rechenblatt: ${whole(a)} ${plus ? "+" : "−"} ${whole(b)}`;
		if (result < 0)
			return drawing(`${said}, das geht hier nicht`, `${paper}${cross(400, 322, 1.3)}`);
		// marks[i] belongs to the column i places from the right.
		const marks = plus ? carries(a, b) : borrows(a, b);
		const small = marks
			.map((mark, i) =>
				mark && i < 7
					? part(`c${i}`, plate(columnX(6 - i), 92, plus ? "+1" : "−1", "#ffe1dc", RED, 35, 64))
					: "",
			)
			.join("");
		return drawing(`${said} = ${whole(result)}`, `${paper}${small}${row(result, 322, GREEN)}`);
	},
};

/* ---------- 1.11 Coins and debts cancel each other ---------- */
const coin = (x: number, y: number): string =>
	`${dot(x, y, 24, AMBER, 'stroke="#8a5200" stroke-width="4"')}${text(x, y, "1", 35, "#6b3f00")}`;
const debt = (x: number, y: number): string =>
	`${box(x - 27, y - 24, 54, 48, "#fff", 5, `stroke="${RED}" stroke-width="4"`)}${text(x, y, "−1", 35, RED)}`;
export const cancelPicture: Picture = {
	label: "Fünf Münzen zu einem Euro, darunter acht Schuldscheine zu einem Euro",
	art: `${mild()}${box(0, 326, 800, 74, "#c99a66")}${text(130, 126, "Guthaben", 38, "#6b3f00")}${text(130, 238, "Schulden", 38, RED)}${times(5, (i) => at(270 + i * 66, 126, coin(0, 0), 1.12))}${times(8, (i) => at(270 + i * 66, 238, debt(0, 0), 1.12))}${when("0", plate(400, 44, "5 + (−8)", AMBER, INK, 54))}${when("1", plate(400, 44, "1 € und −1 € ergeben 0 €", AMBER, INK, 46))}${since(1, times(5, (i) => box(236 + i * 66, 88, 68, 188, "none", 20, `stroke="${GREEN}" stroke-width="5"`)))}${since(2, times(5, (i) => box(236 + i * 66, 88, 68, 188, "#fff", 20, 'opacity=".72"')))}${since(2, box(566, 200, 200, 76, "none", 14, `stroke="${RED}" stroke-width="6" stroke-dasharray="14 9"`))}${since(2, plate(400, 44, "5 + (−8) = −3", "#ffe1dc", INK, 54))}${since(2, plate(400, 360, "3 € Schulden bleiben", PAPER, RED, 46))}${when("0 1", plate(400, 360, "Was bleibt übrig?", PAPER, INK, 46))}`,
};
const ledger: Scale = { x0: 50, x1: 750, y: 262, min: -100, max: 100 };
const account: LabView = {
	render: (v) => {
		const by = v.op ? -v.c : v.c;
		const end = v.s + by;
		const [x0, x1] = [placeOn(ledger, v.s), placeOn(ledger, end)];
		const colour = by < 0 ? RED : GREEN;
		return drawing(
			`Konto: vorher ${whole(v.s)} Euro, dann ${v.op ? "minus" : "plus"} ${signed(v.c)}, nachher ${whole(end)} Euro`,
			`${box(0, 0, 400, 400, "#f8dcd6")}${box(400, 0, 400, 400, "#e0f0e2")}${plate(400, 44, `${signed(v.s)} ${v.op ? "−" : "+"} ${signed(v.c)} = ${whole(end)}`, PAPER, INK, 56)}${text(130, 104, "Schulden", 40, RED)}${text(670, 104, "Guthaben", 40, GREEN)}${axis(8, 794, 262, INK, 7)}${ticks(ledger, 10, 50)}${times(5, (i) => rimmed(placeOn(ledger, -100 + i * 50), 312, whole(-100 + i * 50), 36, i === 2 ? RED : INK))}${by ? jump(x0, x1, 246, 44, colour, 8) : ""}${dot(x1, 262, 16, colour, 'stroke="#fff" stroke-width="5"')}${plate(400, 368, `neu: ${whole(end)} €`, end < 0 ? "#ffe1dc" : "#d3ecd6", INK, 46)}${grip("s", x0, 262, "Kontostand vorher")}`,
		);
	},
	handles: { s: { x: "s", drag: (p) => ({ s: readOff(ledger, p.x) }) } },
};

/* ---------- 1.12 How far from night to day ---------- */
const NIGHTS = [3, 0, -1, -3];
const degreeY = (t: number): number => 254 - t * 27;
export const nightPicture: Picture = {
	label: "Ein Thermometer: Am Tag sind es 5 Grad, in der Nacht wird es immer kälter",
	art: (look) => {
		const now = Number(look);
		const night = NIGHTS[now];
		const [top, bottom] = [degreeY(5), degreeY(night)];
		return `<defs><linearGradient id="nightfall" x2="0" y2="1"><stop stop-color="#a9dcf2"/><stop offset=".45" stop-color="#e7ecf2"/><stop offset="1" stop-color="#3d5583"/></linearGradient></defs>${box(0, 0, 800, 400, "url(#nightfall)")}${dot(60, 60, 34, "#ffc94d")}${dot(60, 336, 30, "#f6edc6")}${dot(74, 328, 27, "#4a618d")}${box(132, 12, 46, 376, "#fff", 22, `stroke="${INK}" stroke-width="4"`)}${box(146, bottom, 18, 382 - bottom, BLUE, 6)}${stroke(times(13, (i) => `M178 ${degreeY(-4 + i)}h${(i - 4) % 4 ? 12 : 22}`), INK, 4)}${line(132, degreeY(0), 214, degreeY(0), RED, 5)}${line(186, top, 440, top, TWO, 6)}${line(186, bottom, 440, bottom, BLUE, 6)}${plate(334, top - 34, "Tag 5 °C", "#fde3c8", "#a8480c", 38)}${plate(334, bottom + 36, `Nacht ${whole(night)} °C`, "#d5e6f8", BLUE, 38)}${arrow(236, bottom - 4, 236, top + 4, GREEN, 8)}${NIGHTS.map((n, i) => (i <= now ? plate(632, 62 + i * 82, `5 − ${signed(n)} = ${5 - n}`, i === now ? AMBER : PAPER, INK, 46, 312) : "")).join("")}`;
	},
};
const change: Scale = { x0: 56, x1: 744, y: 270, min: -30, max: 30 };
const adding: LabView = {
	render: (v) => {
		const by = v.op ? -v.b : v.b;
		const end = v.a + by;
		const [x0, x1] = [placeOn(change, v.a), placeOn(change, end)];
		const colour = by < 0 ? BLUE : RED;
		const term = `${signed(v.a)} ${v.op ? "−" : "+"} ${signed(v.b)}`;
		const way = by
			? `${jump(x0, x1, 256, 58, colour, 8)}${plate((x0 + x1) / 2, 166, by < 0 ? `${-by} nach links` : `${by} nach rechts`, by < 0 ? "#d5e6f8" : "#ffe1dc", colour, 38)}`
			: "";
		return drawing(
			`Zahlengerade: Start bei ${whole(v.a)}, dann ${v.op ? "minus" : "plus"} ${signed(v.b)}, Ziel ${whole(end)}`,
			`${mild()}${axis(14, 794, 270, INK, 7)}${ticks(change, 5, 10)}${times(7, (i) => rimmed(placeOn(change, -30 + i * 10), 318, whole(-30 + i * 10), 36, i === 3 ? RED : INK))}${way}${dot(x1, 270, 16, GREEN, 'stroke="#fff" stroke-width="5"')}${plate(400, 48, `${term} = ${whole(end)}`, PAPER, INK, 58)}${text(400, 370, `Start ${whole(v.a)}, Ziel ${whole(end)}`, 38, VIOLET)}${grip("a", x0, 270, "Startzahl")}`,
		);
	},
	handles: { a: { x: "a", drag: (p) => ({ a: readOff(change, p.x) }) } },
};

/* ---------- 1.13 The balance ---------- */
/** Two pans on a beam; `tilt` lowers the right one. */
const scales = (tilt: number, left: string, right: string): string => {
	const [ly, ry] = [168 - tilt, 168 + tilt];
	const pan = (x: number, y: number, load: string) =>
		`${stroke(`M${x} ${y}L${x - 96} 318M${x} ${y}L${x + 96} 318`.replaceAll("318", String(y + 130)), "#6b7480", 4)}<path d="M${x - 112} ${y + 128}H${x + 112}Q${x + 90} ${y + 162} ${x} ${y + 162}T${x - 112} ${y + 128}Z" fill="#c98d52"/>${at(x, y + 128, load)}`;
	return `${stroke("M400 372V150", "#5f4a34", 18)}${shape([[330, 388], [470, 388], [430, 362], [370, 362]], "#5f4a34")}${line(182, ly, 618, ry, "#5f4a34", 12)}${dot(400, 168, 15, AMBER, `stroke="${INK}" stroke-width="4"`)}${pan(182, ly, left)}${pan(618, ry, right)}`;
};
const weight = (x: number, value: string, colour = "#5b6f84", w = 74): string =>
	`${box(x - w / 2, -72, w, 72, colour, 8, `stroke="${INK}" stroke-width="4"`)}${text(x, -36, value, 46, "#fff")}`;
const unknown = (value: string): string =>
	`<path d="M8 0Q2-58 34-66L28-82H70L64-66Q98-58 92 0Z" fill="#e8b04a" stroke="${INK}" stroke-width="4"/>${text(50, -30, value, 44)}`;
const TRIES: { x: string; tilt: number; what: string; good?: boolean }[] = [
	{ x: "x", tilt: 26, what: "3 + x = 9" },
	{ x: "4", tilt: 20, what: "3 + 4 = 7: zu leicht" },
	{ x: "8", tilt: -20, what: "3 + 8 = 11: zu schwer" },
	{ x: "6", tilt: 0, what: "3 + 6 = 9: passt!", good: true },
];
export const balancePicture: Picture = {
	label: "Eine Waage auf dem Markt: links das Gewicht 3 und ein Beutel x, rechts das Gewicht 9",
	art: (look) => {
		const { x, tilt, what, good } = TRIES[Number(look)];
		return `${sky()}${skyline(330)}${box(0, 356, 800, 44, "#d9b684")}${times(10, (i) => box(i * 80, 0, 80, 26, i % 2 ? PAPER : RED))}${scales(tilt, `${weight(-46, "3")}${unknown(x)}`, weight(0, "9", "#33506b", 110))}${plate(400, 74, what, good ? "#bfe6c5" : look === "0" ? AMBER : PAPER, INK, 48)}`;
	},
};
/** The left side of the equation as a ball, the right side as its goal. */
export const equationView = (
	model: typeof additiveEquation,
	scale: Scale,
	solve: (form: number, a: number, left: number) => number,
): LabView => ({
	render: (v) => {
		const equation = model(v.form, v.a, v.b);
		const left = equation.left(v.x);
		const fits = left === v.b;
		// Products and quotients may leave the line, leave a rest or not exist.
		const barred = !Number.isFinite(left);
		const ball = placeOn(scale, barred ? 0 : clampTo(left, scale.min, scale.max));
		const goal = placeOn(scale, v.b);
		const term = equation.text(signed(v.x)).replace(/ = .*/, "");
		const said = barred
			? "Durch 0 geht es nicht!"
			: Number.isInteger(left)
				? `${term} = ${whole(left)}`
				: `${term} geht nicht auf`;
		return drawing(
			`Gleichung ${equation.text("x")}, eingesetzt ${signed(v.x)}: ${said}`,
			`${box(0, 0, 800, 400, "#e3edf2")}${plate(170, 44, equation.text("x"), PAPER, INK, 44)}${plate(604, 44, said, fits ? "#bfe6c5" : "#ffe1dc", INK, 40)}${axis(14, 794, scale.y, INK, 7)}${ticks(scale, 5, 20)}${times(7, (i) => rimmed(placeOn(scale, -60 + i * 20), scale.y + 46, whole(-60 + i * 20), 36, i === 3 ? RED : INK))}${line(goal, scale.y - 96, goal, scale.y, GREEN, 6)}${shape([[goal, scale.y - 96], [goal + (goal > 640 ? -46 : 46), scale.y - 80], [goal, scale.y - 62]], GREEN)}${plate(goal, scale.y - 122, `Ziel ${whole(v.b)}`, "#d3ecd6", INK, 38)}${plate(400, 364, fits ? equation.inverse : barred ? "Wähle eine andere Zahl." : left < v.b ? "Der Wert ist noch zu klein." : "Der Wert ist noch zu groß.", fits ? AMBER : PAPER, INK, 42)}${grip("x", ball, scale.y, "Wert der linken Seite")}`,
		);
	},
	handles: {
		x: {
			x: "x",
			drag: (p, v) => ({ x: solve(v.form, v.a, readOff(scale, p.x)) }),
		},
	},
});
const reach: Scale = { x0: 50, x1: 750, y: 242, min: -60, max: 60 };
const equationAdd = equationView(additiveEquation, reach, (form, a, left) =>
	form === 1 ? left + a : form === 2 ? a - left : left - a,
);

/* ---------- 1.14 Hills together, pits together ---------- */
const GROUND = 232;
/** Ground with a heap (positive) or a pit (negative) at each place. */
const relief = (places: [x: number, height: number, width: number][]): string =>
	`<path d="M0 ${GROUND}${places
		.map(([x, h, w]) => `H${x - w}C${x - w / 2} ${GROUND} ${x - w / 2} ${GROUND - h} ${x} ${GROUND - h}S${x + w / 2} ${GROUND} ${x + w} ${GROUND}`)
		.join("")}H800V400H0Z" fill="#d8b071"/>`;
/** Places and heights: every unit of sand is worth 3.6 of height or depth. */
const HEAPS: { places: [number, number, number][]; signs: [number, string][]; term: string }[] = [
	{ places: [[110, 97, 90], [300, -47, 90], [500, 83, 90], [690, -25, 90]], signs: [[110, "27"], [300, "−13"], [500, "23"], [690, "−7"]], term: "27 − 13 + 23 − 7" },
	{ places: [[180, 150, 160], [500, -47, 90], [690, -25, 90]], signs: [[180, "50"], [500, "−13"], [690, "−7"]], term: "50 − 13 − 7" },
	{ places: [[180, 150, 160], [600, -72, 150]], signs: [[180, "50"], [600, "−20"]], term: "50 − 20" },
	{ places: [[400, 108, 200]], signs: [[400, "30"]], term: "= 30" },
];
export const heapPicture: Picture = {
	label: "Zwei Sandhügel mit 27 und 23 und zwei Gruben mit −13 und −7",
	art: (look) => {
		const { places, signs, term } = HEAPS[Number(look)];
		return `${sky()}${skyline(GROUND)}${box(0, GROUND - 4, 800, 172, "#8f6a3c")}${relief(places)}${signs.map(([x, value], i) => plate(x, value.startsWith("−") ? 176 : GROUND - places[i][1] / 2 + 14, value, PAPER, value.startsWith("−") ? BLUE : RED, 50)).join("")}${plate(400, 40, term, look === "3" ? "#bfe6c5" : AMBER, INK, 50)}`;
	},
};
const regroup: LabView = {
	render: (v) => {
		const order = regroupOrder(REGROUP_TERMS[v.term], v.order === 1);
		const sums = regroupSteps(REGROUP_TERMS[v.term], v.order === 1);
		const gap = 780 / order.length;
		const x = (i: number) => 10 + gap * (i + 0.5);
		return drawing(
			`Rechnung ${v.order ? "geschickt geordnet" : "wie gegeben"}: ${order.map(whole).join(", ")}. Zwischenergebnisse: ${sums.map(whole).join(", ")}`,
			`${box(0, 0, 800, 400, "#efe3cb")}${text(400, 34, v.order ? "geschickt geordnet" : "wie gegeben", 40)}${order.map((n, i) => part(`${n}`, `${box(x(i) - gap / 2 + 8, 66, gap - 16, 84, n < 0 ? "#d5e6f8" : "#fde3c8", 14, `stroke="${INK}" stroke-opacity=".3" stroke-width="3"`)}${text(x(i), 108, `${n < 0 ? "−" : i ? "+" : ""}${i ? " " : ""}${Math.abs(n)}`, 48, n < 0 ? BLUE : "#a8480c")}`)).join("")}${sums.map((sum, i) => {
				const round = sum % 10 === 0;
				return `${arrow(i ? x(i) + gap / 2 - 16 : x(i), i ? 268 : 156, x(i + 1) - (i ? gap / 2 - 14 : 30), i ? 268 : 226, "#6b7480", 6)}${line(x(i + 1), 156, x(i + 1), 222, "#6b7480", 5)}${part(`s${v.order}${i}`, `${box(x(i + 1) - gap / 2 + 14, 228, gap - 28, 80, round ? "#bfe6c5" : PAPER, 14, `stroke="${round ? GREEN : "#8a94a0"}" stroke-width="5"`)}${text(x(i + 1), 268, whole(sum), 48)}`)}`;
			}).join("")}${plate(400, 356, "Grün: rundes Zwischenergebnis", PAPER, GREEN, 40)}`,
		);
	},
};

/* ---------- 1.15 The machine that breaks up a term ---------- */
type Op = Exclude<TermNode, number>;
const depthOf = (node: TermNode): number =>
	typeof node === "number" ? 0 : 1 + Math.max(depthOf(node.left), depthOf(node.right));
const signOf = (op: string): string => (op === "^" ? "hoch" : op);
/** The whole tree stays; what has been calculated already shows its value. */
function branches(
	node: TermNode,
	now: TermNode,
	x0: number,
	x1: number,
	y: number,
	gap: number,
	top = false,
): string {
	const x = (x0 + x1) / 2;
	const value = typeof now === "number";
	if (typeof node === "number") return plate(x, y, whole(node), PAPER, INK, 42);
	const [lx, rx] = [(x0 + x) / 2, (x + x1) / 2];
	const next = value ? null : (now as Op);
	const pipe = value ? "#b9c4cc" : "#5b6f84";
	return `${line(x, y, lx, y + gap, pipe, 9)}${line(x, y, rx, y + gap, pipe, 9)}<g ${value ? 'opacity=".45"' : ""}>${branches(node.left, next?.left ?? node.left, x0, x, y + gap, gap)}${branches(node.right, next?.right ?? node.right, x, x1, y + gap, gap)}</g>${value ? part(`v${Math.round(x)}`, plate(x, y, whole(now as number), "#bfe6c5", INK, 46)) : `${dot(x, y, node.op === "^" ? 44 : 33, top ? AMBER : "#d5e6f8", `stroke="${INK}" stroke-width="4"`)}${text(x, y - (node.op === "^" ? 0 : 2), signOf(node.op), node.op === "^" ? 35 : 52)}`}`;
}
/** A term as a tree after some steps; the last calculation stands on top. */
export const termTree = (term: TermNode, step: number, names: boolean, done = false): string => {
	const stages = termStages(term);
	const now = step ? stages[Math.min(step, stages.length) - 1] : term;
	const gap = 218 / depthOf(term);
	const [left, right] = partNames((term as Op).op);
	return `${box(0, 0, 800, 400, "#dfe8ee")}${box(0, 0, 800, 74, done ? "#22663a" : "#33506b")}${done ? text(400, 38, `${termKind(term)}: ${termText(term)} = ${whole(termValue(term))}`, 42, "#fff") : text(400, 38, termText(term), 50, "#fff")}${branches(term, now, 0, 800, 126, gap, true)}${names ? `${rimmed(212, 126, left, 36, "#8a4a0c", "middle", "#dfe8ee")}${rimmed(588, 126, right, 36, "#8a4a0c", "middle", "#dfe8ee")}` : ""}`;
};
const PIPES: TermNode = {
	op: "−",
	left: 20,
	right: { op: "+", left: 5, right: 8 },
};
export const machinePicture: Picture = {
	label: "Der Term 20 − (5 + 8) als Baum: oben das Minus, darunter 20 und die Klammer",
	art: (look) => {
		const now = Number(look);
		return `${termTree(PIPES, Math.min(now, 2), now === 0 || now === 3)}${now === 3 ? plate(210, 336, "eine Differenz", AMBER, INK, 50) : ""}`;
	},
};
export const termTreeView = (terms: TermNode[]): LabView => ({
	render: (v) => {
		const term = terms[v.term];
		const all = termStages(term).length;
		return drawing(
			`Termbaum: ${termText(term)} ist ${termKindPhrase(term)}, Schritt ${Math.min(v.step, all)} von ${all}`,
			termTree(term, v.step, true, v.step >= all),
		);
	},
});

export const VIEWS_1B: Record<string, LabView> = {
	opposite,
	"compare-abs": compareAbs,
	"written-calc": writtenCalc,
	account,
	"int-add": adding,
	"equation-add": equationAdd,
	regroup,
	"term-tree-add": termTreeView(ADD_TERMS),
};
