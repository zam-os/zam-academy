// Learning area 2: below zero. One thermometer, one account, one lift, and
// the line that also goes to the left.
import type { LabView } from "../../lab/view";
import { figure } from "../people";
import { axis, block, house, placeOn, readOff, type Scale, ticks, tram, tree } from "./city";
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

/* ---------- 2.2 The line goes on to the left ---------- */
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

/* ---------- 2.3 A state and a change ---------- */
const change: Scale = { x0: 56, x1: 744, y: 270, min: -30, max: 30 };
const walk = (a: number, b: number, op: number, moved = true): string => {
	const end = op ? a - b : a + b;
	const [x0, x1] = [placeOn(change, a), placeOn(change, end)];
	const colour = op ? BLUE : RED;
	return `${mild()}${at(56, 246, snowman(), 0.8)}${dot(744, 180, 26, "#ffc94d")}${axis(14, 794, 270, INK, 7)}${ticks(change, 5, 10)}${times(7, (i) => rimmed(placeOn(change, -30 + i * 10), 318, whole(-30 + i * 10), 36, i === 3 ? RED : INK))}${moved ? `${jump(x0, x1, 256, 60, colour, 8)}${plate((x0 + x1) / 2, 164, `${op ? "−" : "+"} ${b}`, op ? "#d5e6f8" : "#ffe1dc", op ? BLUE : RED, 44)}${dot(x1, 270, 16, GREEN, 'stroke="#fff" stroke-width="5"')}` : ""}`;
};
const stateChange: LabView = {
	render: (v) => {
		const end = v.op ? v.a - v.b : v.a + v.b;
		return drawing(
			`Zahlengerade: Start bei ${whole(v.a)}, dann ${v.op ? "minus" : "plus"} ${v.b}, Ziel ${whole(end)}`,
			`${walk(v.a, v.b, v.op)}${plate(400, 48, `${whole(v.a)} ${v.op ? "−" : "+"} ${v.b} = ${whole(end)}`, PAPER, INK, 60)}${text(400, 370, `Start ${whole(v.a)}, Ziel ${whole(end)}`, 38, VIOLET)}${grip("a", placeOn(change, v.a), 270, "Startpunkt")}`,
		);
	},
	handles: { a: { x: "a", drag: (p) => ({ a: readOff(change, p.x) }) } },
};
export const changePicture: Picture = {
	label: "Eine Zahlengerade mit Start bei minus 3 Grad",
	art: (look) => {
		const start = `${dot(placeOn(change, -3), 270, 18, AMBER, `stroke="${INK}" stroke-width="4"`)}`;
		if (look === "1")
			return `${walk(-3, 5, 0)}${start}${plate(400, 48, "−3 + 5 = 2", PAPER, INK, 60)}${text(400, 370, "5 Grad wärmer: nach rechts", 40, RED)}`;
		if (look === "2")
			return `${walk(-3, 5, 1)}${start}${plate(400, 48, "−3 − 5 = −8", PAPER, INK, 60)}${text(400, 370, "5 Grad kälter: nach links", 40, BLUE)}`;
		return `${walk(-3, 5, 0, false)}${start}${plate(placeOn(change, -3), 196, "Start: −3 °C", AMBER, INK, 42)}`;
	},
};

export const VIEWS_2: Record<string, LabView> = {
	thermometer: belowZero,
	"integer-line": integerLine,
	"int-add": stateChange,
};
