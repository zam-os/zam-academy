// Learning area 2: below zero. One thermometer, one account, one lift, the line
// that also goes to the left, and what the signs do when you calculate.
import { intTermSteps } from "../../lab/data";
import type { LabView } from "../../lab/view";
import { figure } from "../people";
import {
	axis,
	block,
	desk,
	house,
	placeOn,
	readOff,
	type Scale,
	sky,
	skyline,
	squared,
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
	jump,
	line,
	PAPER,
	plate,
	RED,
	rimmed,
	stroke,
	text,
	times,
	TWO,
	VIOLET,
	whole,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";

/* ---------- 2.1 Below zero ---------- */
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

/* ---------- 2.3 The line goes on to the left ---------- */
const mild = (): string =>
	`<defs><linearGradient id="mild"><stop stop-color="#b7cdea"/><stop offset=".5" stop-color="#f3f6f4"/><stop offset="1" stop-color="#fbe2b4"/></linearGradient></defs>${box(0, 0, 800, 400, "url(#mild)")}`;
const both: Scale = { x0: 80, x1: 720, y: 216, min: -10, max: 10 };
const UNIT = [1, 5, 10, 100];
const integerLine: LabView = {
	render: (v) => {
		const unit = UNIT[v.scale];
		const [a, b] = [v.a * unit, v.b * unit];
		const [xa, xb] = [placeOn(both, v.a), placeOn(both, v.b)];
		const sign = a < b ? "&lt;" : a > b ? "&gt;" : "=";
		return drawing(
			`Zahlengerade mit a = ${whole(a)} und b = ${whole(b)}`,
			`${mild()}${line(16, 216, 100, 216, INK, 7)}${axis(16, 794, 216, INK, 7)}${ticks(both, 1, 5)}${times(5, (i) => rimmed(placeOn(both, -10 + i * 5), 264, whole((-10 + i * 5) * unit), 36, i === 2 ? RED : INK))}${line(xa, 170, xa, 214, BLUE, 6)}${line(xb, 218, xb, 318, TWO, 6)}${plate(xa, 112, whole(a), "#d5e6f8", BLUE, 42)}${plate(xb, 372, whole(b), "#fde3c8", "#a8480c", 42)}${plate(400, 44, `${whole(a)} ${sign} ${whole(b)}`, PAPER, INK, 56)}${grip("a", xa, 170, "Punkt a", BLUE)}${grip("b", xb, 318, "Punkt b", TWO)}`,
		);
	},
	handles: {
		a: { x: "a", drag: (p) => ({ a: readOff(both, p.x) }) },
		b: { x: "b", drag: (p) => ({ b: readOff(both, p.x) }) },
	},
};
const snowman = (): string =>
	`${dot(0, -26, 28, "#fff", 'stroke="#9fb4c8" stroke-width="3"')}${dot(0, -70, 20, "#fff", 'stroke="#9fb4c8" stroke-width="3"')}${dot(-6, -74, 3, INK)}${dot(6, -74, 3, INK)}<path d="M0-69L16-65 0-63Z" fill="${TWO}"/>${box(-16, -104, 32, 18, INK, 2)}${box(-24, -90, 48, 6, INK, 2)}`;
const wide: Scale = { x0: 60, x1: 740, y: 262, min: -10, max: 10 };
export const minusPicture: Picture = {
	label: "Eine Straßenbahn fährt über die Null hinaus nach links",
	art: `${mild()}${dot(734, 70, 34, "#ffc94d")}${since(1, at(60, 236, snowman(), 0.9))}${box(400, 246, 400, 154, "#e6d3a6")}${since(1, box(0, 246, 400, 154, "#eef4fa"))}${when("0", box(0, 246, 400, 154, "#c9d3db"))}${axis(400, 794, 262, INK, 7)}${since(1, line(16, 262, 400, 262, INK, 7))}${ticks({ ...wide, x0: 400, min: 0 }, 1, 5)}${since(1, ticks({ ...wide, x1: 400, max: 0 }, 1, 5))}${text(400, 314, "0", 42, RED)}${text(570, 314, "5", 42)}${text(740, 314, "10", 42)}${since(1, `${text(230, 314, "−5", 42)}${text(60, 314, "−10", 42)}`)}${since(2, `${plate(placeOn(wide, -2), 134, "−2", "#fde3c8", "#a8480c", 46)}${line(placeOn(wide, -2), 164, placeOn(wide, -2), 258, TWO, 5)}`)}${when("0 1", move("0:570,250 1:264,250", tram("", "#2f8f7b"), "slow"))}${since(2, `${plate(placeOn(wide, -8), 134, "−8", "#d5e6f8", BLUE, 46)}${line(placeOn(wide, -8), 164, placeOn(wide, -8), 258, BLUE, 5)}`)}${since(3, `${plate(400, 44, "−8 &lt; −2", PAPER, INK, 56)}${arrow(200, 366, 600, 366, GREEN, 8)}${rimmed(690, 366, "größer", 38, GREEN)}`)}`,
};

/* ---------- 2.2 The mirror at zero ---------- */
const mirror: Scale = { x0: 50, x1: 750, y: 262, min: -10, max: 10 };
const MIRROR_STOPS = [2, 4, 5, 7];
/** How far it is from zero, drawn on both sides. */
const spans = (from: number, left: number, right: number, y: number, value: number): string =>
	`${arrow(from, y, left, y, BLUE, 7)}${arrow(from, y, right, y, TWO, 7)}${plate((from + left) / 2, y, String(value), "#d5e6f8", BLUE, 40)}${plate((from + right) / 2, y, String(value), "#fde3c8", "#a8480c", 40)}`;
export const mirrorPicture: Picture = {
	label: "Ida geht von der Null nach rechts, ihr Spiegelbild geht gleich weit nach links",
	art: (look) => {
		const n = MIRROR_STOPS[Number(look)];
		const [left, right] = [placeOn(mirror, -n), placeOn(mirror, n)];
		return `${mild()}${box(396, 20, 8, 236, "#7f9fc4")}${box(384, 14, 32, 10, "#7f9fc4", 5)}${axis(8, 796, 262, INK, 7)}${ticks(mirror, 1, 5)}${rimmed(400, 310, "0", 40, RED)}${at(right, 252, figure("ida", { mood: "talk" }), 0.95)}<g opacity=".55">${at(left, 252, `<g transform="scale(-1 1)">${figure("ida", { mood: "talk" })}</g>`, 0.95)}</g>${plate(right, 310, whole(n), "#fde3c8", "#a8480c", 44)}${plate(left, 310, whole(-n), "#d5e6f8", BLUE, 44)}${n > 2 ? spans(400, left, right, 366, n) : ""}`;
	},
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

/* ---------- 2.4 Money comes, debts go ---------- */
const change: Scale = { x0: 56, x1: 744, y: 270, min: -30, max: 30 };
const signed = (n: number): string => (n < 0 ? `(${whole(n)})` : whole(n));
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
const purse: Scale = { x0: 90, x1: 710, y: 304, min: -6, max: 6 };
const coin = (x: number, y: number): string =>
	`${dot(x, y, 24, AMBER, 'stroke="#8a5200" stroke-width="4"')}${text(x, y, "1", 35, "#6b3f00")}`;
const debt = (x: number, y: number): string =>
	`${box(x - 27, y - 24, 54, 48, "#fff", 5, `stroke="${RED}" stroke-width="4"`)}${text(x, y, "−1", 35, RED)}`;
const MONEY: { end: number; term: string; what: string; good: boolean }[] = [
	{ end: 2, term: "", what: "Kontostand: 2 €", good: true },
	{ end: 5, term: "2 + 3 = 5", what: "3 € bekommen", good: true },
	{ end: -1, term: "2 + (−3) = −1", what: "3 € Schulden dazu", good: false },
	{ end: 5, term: "2 − (−3) = 5", what: "3 € Schulden weg", good: true },
];
export const debtPicture: Picture = {
	label: "Ein Konto mit 2 Euro, darunter eine Zahlengerade von minus 6 bis 6",
	art: (look) => {
		const now = Number(look);
		const { end, term, what, good } = MONEY[now];
		const [x0, x1] = [placeOn(purse, 2), placeOn(purse, end)];
		const things = [
			() => "",
			() => times(3, (i) => coin(330 + i * 66, 132)),
			() => times(3, (i) => debt(326 + i * 70, 132)),
			() => `${times(3, (i) => debt(326 + i * 70, 132))}${stroke("M286 164L506 100", RED, 9)}`,
		][now]();
		return `${mild()}${things}${axis(20, 790, 304, INK, 7)}${ticks(purse, 1, 6)}${[-6, -3, 0, 3, 6].map((n) => rimmed(placeOn(purse, n), 354, whole(n), 38, n ? INK : RED)).join("")}${now ? jump(x0, x1, 288, 42, good ? RED : BLUE, 8) : ""}${dot(x0, 304, 17, AMBER, `stroke="${INK}" stroke-width="4"`)}${now ? dot(x1, 304, 16, GREEN, 'stroke="#fff" stroke-width="5"') : ""}${term ? plate(190, 46, term, PAPER, INK, 48) : ""}${plate(now ? 610 : 400, 46, what, now ? (good ? "#d3ecd6" : "#ffe1dc") : AMBER, INK, 40)}`;
	},
};

/* ---------- 2.5 The lift that always climbs three floors ---------- */
const floorY = (n: number): number => 214 - n * 24;
/** (−3) · 2, (−3) · 1, … : the second number falls, the lift climbs. */
const CLIMB = [2, 1, 0, -1, -2];
const climbStop = (b: number, i: number): string =>
	when(String(i), plate(626, 44 + i * 78, `(−3) · ${signed(b)} = ${whole(-3 * b)}`, AMBER, INK, 42, 322));
export const climbPicture: Picture = {
	label: "Ein Aufzug, der mit jedem Schritt drei Stockwerke höher fährt",
	art: `${box(0, 0, 800, floorY(0), "#a9d8ee")}${box(0, floorY(0), 800, 400 - floorY(0), "#a98563")}${at(350, floorY(0), block(210, 178, "#d2694e", 4, 5))}${box(245, floorY(0), 210, 170, "#e7dccb", 4)}${times(6, (i) => line(245, floorY(0) + 24 + i * 24, 455, floorY(0) + 24 + i * 24, "#c4b599", 3))}${box(116, 30, 66, 360, "#4b5563", 5)}${[6, 3, 0, -3, -6].map((n) => rimmed(94, floorY(n), whole(n), 38, n ? INK : RED, "end")).join("")}${line(104, floorY(0), 800, floorY(0), INK, 5)}${CLIMB.slice(1)
		.map((b, i) => when(String(i + 1), `${arrow(212, floorY(-3 * b) + 66, 212, floorY(-3 * b) + 6, GREEN, 8)}${plate(258, floorY(-3 * b) + 36, "+ 3", "#d3ecd6", INK, 40)}`))
		.join("")}${move(CLIMB.map((b, i) => `${i}:149,${floorY(-3 * b)}`).join(" "), `${box(-29, -24, 58, 46, AMBER, 5, `stroke="${INK}" stroke-width="4"`)}${line(0, -22, 0, 20, INK, 3)}`)}${CLIMB.map((b, i) => `${since(i, plate(626, 44 + i * 78, `(−3) · ${signed(b)} = ${whole(-3 * b)}`, PAPER, INK, 42, 322))}${climbStop(b, i)}`).join("")}`,
};
const multiplying: LabView = {
	render: (v) => {
		const { a, b, op } = v;
		const first = op ? a * b : a;
		const result = op ? a : a * b;
		const said = `${signed(first)} ${op ? ":" : "·"} ${signed(b)}`;
		const zero = op && b === 0;
		const heading = zero ? "Durch 0 geht es nicht!" : `${said} = ${whole(result)}`;
		const [row, column] = [first < 0 ? 1 : 0, b < 0 ? 1 : 0];
		const live = first !== 0 && b !== 0;
		const cell = (r: number, c: number) => {
			const plus = r === c;
			const on = live && r === row && c === column;
			const [x, y] = [306 + c * 236, 172 + r * 112];
			return `${box(x, y, 224, 100, on ? (plus ? "#fbd3a8" : "#bcd8f3") : PAPER, 10, `stroke="${on ? INK : "#c3ced6"}" stroke-width="${on ? 6 : 3}"`)}${text(x + 112, y + 50, plus ? "plus" : "minus", 46, on ? INK : "#5c6671")}`;
		};
		const head = (x: number, y: number, words: string, on: boolean) =>
			plate(x, y, words, on ? AMBER : PAPER, INK, 38, 224);
		return drawing(
			`Vorzeichentafel: ${zero ? "Durch 0 darfst du nicht teilen" : heading}`,
			`${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 90, zero ? "#97382a" : "#33506b")}${text(400, 46, heading, 60, "#fff")}${[0, 1].map((c) => head(418 + c * 236, 132, `2. Zahl ${c ? "−" : "+"}`, b !== 0 && c === column)).join("")}${[0, 1].map((r) => head(166, 222 + r * 112, `1. Zahl ${r ? "−" : "+"}`, first !== 0 && r === row)).join("")}${[0, 1].map((r) => [0, 1].map((c) => cell(r, c)).join("")).join("")}`,
		);
	},
};

/* ---------- 2.6 A heap of sand and two pits ---------- */
/** Ground with a heap (positive) or a pit (negative) at each place. */
const GROUND = 232;
const relief = (places: [x: number, height: number, width: number][]): string =>
	`<path d="M0 ${GROUND}${places
		.map(([x, h, w]) => `H${x - w}C${x - w / 2} ${GROUND} ${x - w / 2} ${GROUND - h} ${x} ${GROUND - h}S${x + w / 2} ${GROUND} ${x + w} ${GROUND}`)
		.join("")}H800V400H0Z" fill="#d8b071"/>`;
/** Every unit of sand is worth 3.6 of height or depth. */
const sand = (x: number, value: number): [number, number, number] => [x, value * 3.6, 110];
const SAND: { places: [number, number, number][]; signs: [number, string, string][]; term: string }[] = [
	{ places: [sand(140, 17), sand(400, -38), sand(660, -17)], signs: [[140, "17", RED], [400, "−38", BLUE], [660, "−17", BLUE]], term: "17 + (−38) + (−17)" },
	{ places: [sand(400, -21), sand(660, -17)], signs: [[400, "−21", BLUE], [660, "−17", BLUE]], term: "(−21) + (−17) = −38" },
	{ places: [sand(400, -38)], signs: [[400, "−38", BLUE], [660, "0", GREEN]], term: "0 + (−38) = −38" },
];
export const sandPicture: Picture = {
	label: "Ein Sandhügel mit der Zahl 17 und zwei Löcher mit den Zahlen −38 und −17",
	art: (look) => {
		const { places, signs, term } = SAND[Number(look)];
		return `${sky()}${skyline(GROUND)}${box(0, GROUND - 4, 800, 172, "#8f6a3c")}${relief(places)}${signs.map(([x, value, colour]) => plate(x, value === "17" ? 130 : 190, value, PAPER, colour, 50)).join("")}${plate(400, 44, term, look === "2" ? "#bfe6c5" : AMBER, INK, 50)}`;
	},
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

export const VIEWS_2: Record<string, LabView> = {
	thermometer: belowZero,
	opposite,
	"integer-line": integerLine,
	"int-add": adding,
	"int-mult": multiplying,
	"int-mixed": mixed,
};
