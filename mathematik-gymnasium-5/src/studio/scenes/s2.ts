// Learning area 2, first part: the town plan with its four quarters, the lines
// of the harbour, the shortest way across a road, the sun on the horizon and
// two rings in the water.
import type { LabView } from "../../lab/view";
import { circleLine, circleLinePoints, twoCircles, twoCirclesPoints } from "../../models";
import { figure } from "../people";
import { blueprint } from "./city";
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
	plate,
	r1,
	RED,
	rimmed,
	shape,
	stroke,
	text,
	times,
	TWO,
	VIOLET,
	whole,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";

/* Bright enough for the blue paper. */
export const [FIRST, SECOND, THIRD] = ["#ffd166", "#7fe3c4", "#ffb38a"];
export const polar = (x: number, y: number, r: number, angle: number) => ({
	x: x + r * Math.cos((angle * Math.PI) / 180),
	y: y - r * Math.sin((angle * Math.PI) / 180),
});
export const degreesAt = (p: { x: number; y: number }, x: number, y: number): number =>
	(Math.atan2(y - p.y, p.x - x) * 180) / Math.PI;
/** Facts beside the plan, one below the other. */
export const panel = (rows: [value: string, colour: string, size?: number][], x = 668, w = 244, y0 = 200): string => {
	const step = 58;
	const h = rows.length * step + 34;
	// One word is a little too wide at its smallest size: "Parallelogramm".
	const squeeze = (value: string, row: string) =>
		value.length > 13
			? row.replace("<text ", `<text textLength="${w - 14}" lengthAdjust="spacingAndGlyphs" `)
			: row;
	return `${box(x - w / 2, y0 - h / 2, w, h, PAPER, 14)}${rows.map(([value, colour, size = 40], i) => squeeze(value, text(x, y0 - h / 2 + 46 + i * step, value, size, colour))).join("")}`;
};

export type Point = [number, number];
const DEEP = "#1d4f82";
export const onPlan = (x: number, y: number, value: string, colour = "#fff", size = 42): string =>
	rimmed(x, y, value, size, colour, "middle", DEEP);

/* ---------- 2.1 Four quarters of the town ---------- */
const [ZX, ZY, ZU] = [264, 200, 36];
const cx = (x: number): number => ZX + x * ZU;
const cy = (y: number): number => ZY - y * ZU;
const quarters = (): string =>
	`${box(0, 0, 800, 400, "#dfe9d3")}${box(cx(-6), cy(5), 12 * ZU, 10 * ZU, "#f4f0e3")}${stroke(`${times(13, (i) => `M${cx(i - 6)} ${cy(5)}V${cy(-5)}`)}${times(11, (i) => `M${cx(-6)} ${cy(i - 5)}H${cx(6)}`)}`, "#cfc5ab", 2.5)}`;
const axes = (): string =>
	`${arrow(cx(-6) - 14, ZY, cx(6) + 34, ZY, INK, 6)}${arrow(ZX, cy(-5) + 14, ZX, 2, INK, 6)}${[-4, -2, 2, 4].map((n) => `${rimmed(cx(n), ZY + 27, whole(n), 35, INK, "middle", "#f4f0e3")}${rimmed(ZX - 12, cy(n), whole(n), 35, INK, "end", "#f4f0e3")}`).join("")}${rimmed(cx(6) + 26, ZY + 32, "x", 40, INK, "middle", "#dfe9d3")}${rimmed(ZX + 26, 18, "y", 40, INK, "middle", "#f4f0e3")}`;
const coords: LabView = {
	render: (v) => {
		const [A, C]: Point[] = [[cx(v.ax), cy(v.ay)], [cx(v.bx), cy(v.by)]];
		const [wide, high] = [Math.abs(v.bx - v.ax), Math.abs(v.by - v.ay)];
		const tag = ([x, y]: Point, name: string, colour: string) =>
			rimmed(x + (x > 420 ? -38 : 38), y + (y < 60 ? 30 : -28), name, 42, colour);
		return drawing(
			`Koordinatensystem mit dem Rechteck aus A(${whole(v.ax)}|${whole(v.ay)}) und C(${whole(v.bx)}|${whole(v.by)})`,
			`${quarters()}${shape([A, [C[0], A[1]], C, [A[0], C[1]]], "#9cc9ec", `fill-opacity=".6" stroke="${BLUE}" stroke-width="6" stroke-linejoin="round"`)}${axes()}${tag(A, "A", "#7a4a00")}${tag(C, "C", "#a8480c")}${panel([[`A(${whole(v.ax)}|${whole(v.ay)})`, "#7a4a00", 46], [`C(${whole(v.bx)}|${whole(v.by)})`, "#a8480c", 46], [`Breite ${wide}`, BLUE, 40], [`Höhe ${high}`, BLUE, 40]], 668, 244)}${grip("A", A[0], A[1], "Punkt A")}${grip("C", C[0], C[1], "Punkt C", TWO)}`,
		);
	},
	handles: {
		A: { x: "ax", y: "ay", drag: (p) => ({ ax: (p.x - ZX) / ZU, ay: (ZY - p.y) / ZU }) },
		C: { x: "bx", y: "by", drag: (p) => ({ bx: (p.x - ZX) / ZU, by: (ZY - p.y) / ZU }) },
	},
};
const chest = `${box(-24, -16, 48, 30, "#a8713f", 4)}<path d="M-24-14Q-24-34 0-34T24-14Z" fill="#c98f4a"/>${box(-24, -16, 48, 6, "#6b4425")}${box(-6, -20, 12, 14, AMBER, 3)}`;
export const quarterPicture: Picture = {
	label: "Ein Stadtplan mit dem Rathaus in der Mitte, der Weg zum Schatz",
	art: `${quarters()}${box(cx(2) + 5, cy(4) + 5, 2 * ZU - 10, 2 * ZU - 10, "#a9cf9a", 6)}${box(cx(-5) + 5, cy(4) + 5, 2 * ZU - 10, ZU - 10, "#e3b79a", 4)}${box(cx(2) + 5, cy(-2) + 5, 3 * ZU - 10, ZU - 10, "#a9cfe0", 6)}${axes()}${since(1, line(ZX, ZY, cx(-3), ZY, BLUE, 10))}${since(2, line(cx(-3), ZY, cx(-3), cy(-4), TWO, 10))}${when("0 1", rimmed(cx(-3), cy(-4), "?", 56, VIOLET))}${since(2, at(cx(-3), cy(-4) + 6, chest))}${when("0", plate(656, 66, "Schatz: (−3|−4)", PAPER, INK, 38))}${when("1", plate(656, 66, "3 nach links", "#d5e6f8", BLUE, 40))}${since(2, plate(656, 66, "4 nach unten", "#fde3c8", "#a8480c", 40))}${at(660, 372, figure("deniz", { right: [-20, -110, -58, -120], glance: -2 }))}${move(`0:${ZX},${ZY} 1:${cx(-3)},${ZY} 2:${cx(-3)},${cy(-3.2)}`, dot(0, 0, 16, AMBER, `stroke="${INK}" stroke-width="4"`))}`,
};

/* ---------- 2.2 Three kinds of lines ---------- */
const [CELL, OX, OY] = [54, 64, 362];
const planX = (x: number): number => OX + x * CELL;
const planY = (y: number): number => OY - y * CELL;
const NOTATION = ["[AB]", "[AB", "AB"];
const KINDS = ["Strecke", "Halbgerade", "Gerade"];
const lineKinds: LabView = {
	render: (v) => {
		const [a, b] = [
			{ x: planX(v.ax), y: planY(v.ay) },
			{ x: planX(v.bx), y: planY(v.by) },
		];
		const length = Math.hypot(v.bx - v.ax, v.by - v.ay);
		const far = length ? 1400 / length / CELL : 0;
		const [dx, dy] = [(b.x - a.x) * far, (b.y - a.y) * far];
		const back = v.kind === 2 ? 1 : 0;
		const on = v.kind > 0 ? 1 : 0;
		const name = (p: { x: number; y: number }, up: boolean, letter: string) => {
			const y = p.y + (up ? -44 : 46);
			const fits = y > 24 && y < 380;
			return rimmed(fits ? p.x : p.x + (p.x > 200 ? -46 : 46), fits ? y : p.y, letter, 44, "#fff", "middle", "#1d4f82");
		};
		return drawing(
			`Plan mit ${KINDS[v.kind]} durch A(${v.ax} | ${v.ay}) und B(${v.bx} | ${v.by})`,
			`${blueprint(CELL, OX, OY - 6 * CELL)}${line(a.x - dx * back, a.y - dy * back, b.x + dx * on, b.y + dy * on, FIRST, 9)}${name(a, v.ay >= v.by, "A")}${name(b, v.by > v.ay, "B")}${panel([[KINDS[v.kind], INK, v.kind === 1 ? 38 : 42], [NOTATION[v.kind], BLUE, 52], [v.kind ? "ohne Länge" : `${new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(length)} cm`, v.kind ? "#54606c" : GREEN, 38]])}${grip("a", a.x, a.y, "Punkt A")}${grip("b", b.x, b.y, "Punkt B", TWO)}`,
		);
	},
	handles: {
		a: { x: "ax", y: "ay", drag: (p) => ({ ax: (p.x - OX) / CELL, ay: (OY - p.y) / CELL }) },
		b: { x: "bx", y: "by", drag: (p) => ({ bx: (p.x - OX) / CELL, by: (OY - p.y) / CELL }) },
	},
};
const lighthouse = `<path d="M-26 0L-16-150H16L26 0Z" fill="#fffdf6"/><path d="M-24-28L-22-62H22L24-28ZM-20-94L-18-124H18L20-94Z" fill="#d2432f"/>${box(-22, -164, 44, 14, INK, 3)}${box(-13, -190, 26, 28, "#ffe08a", 3)}<path d="M-20-188L0-212 20-188Z" fill="#d2432f"/>`;
/** A circle on the plan, one point inside and one outside. */
const circlePlan = (): string =>
	`${blueprint(50, 0, 0)}${dot(250, 200, 150, "#fff", 'opacity=".12"')}${dot(250, 200, 150, "none", `stroke="${FIRST}" stroke-width="9"`)}${line(100, 200, 250, 200, SECOND, 5, 'stroke-dasharray="12 10"')}${line(250, 200, 400, 200, SECOND, 8)}${dot(250, 200, 9, "#fff")}${onPlan(250, 240, "M")}${onPlan(326, 172, "3 cm", SECOND, 40)}${dot(300, 113, 11, "#9be0a8", 'stroke="#fff" stroke-width="4"')}${dot(480, 90, 11, "#ff9c8a", 'stroke="#fff" stroke-width="4"')}${onPlan(500, 48, "außerhalb", "#ffc4b8", 38)}${onPlan(236, 92, "innerhalb", "#c4f0cc", 38)}${panel([["k(M; 3 cm)", BLUE, 44], ["r = 3 cm", INK, 42], ["d = 6 cm", INK, 42]], 660, 256, 240)}`;
export const harbourPicture: Picture = {
	label: "Ein Hafen am Abend mit Leuchtturm, Steg und Schienen",
	art: `<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#233a67"/><stop offset="1" stop-color="#7a86b4"/></linearGradient></defs>${box(0, 0, 800, 400, "url(#dusk)")}${times(22, (i) => dot((i * 173) % 800, (i * 47) % 150, 2, "#fff", 'opacity=".8"'))}${box(0, 230, 800, 110, "#2d5f8f")}<path d="M0 236H230Q200 300 150 340H0Z" fill="#6f7d58"/><path d="M800 236H640Q650 300 690 340H800Z" fill="#6f7d58"/>${when("2 3", `<path d="M128 62L800 10V150Z" fill="#ffe08a" opacity=".45"/>`)}${at(110, 252, lighthouse)}${stroke("M210 268V320M400 268V320M660 268V320", "#6b4a2a", 9)}${line(210, 268, 660, 268, "#c99a66", 13)}${box(0, 340, 800, 60, "#a08f78")}${times(20, (i) => box(8 + i * 41, 348, 16, 44, "#6d5a45", 2))}${line(0, 358, 800, 358, "#e4e8ec", 6)}${line(0, 382, 800, 382, "#e4e8ec", 6)}${when("1", `${line(210, 268, 660, 268, FIRST, 11)}${dot(210, 268, 15, RED, 'stroke="#fff" stroke-width="4"')}${dot(660, 268, 15, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(210, 218, "A", 44, INK)}${rimmed(660, 218, "B", 44, INK)}${plate(430, 60, "Strecke [AB]", PAPER, INK, 48)}`)}${when("2", `${line(110, 78, 800, 80, FIRST, 9)}${dot(110, 78, 15, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(60, 60, "A", 44, INK)}${plate(480, 152, "Halbgerade [AB", PAPER, INK, 48)}${dot(330, 79, 12, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(330, 32, "B", 44, INK)}`)}${when("3", `${line(-10, 358, 810, 358, FIRST, 10)}${plate(430, 60, "Gerade AB", PAPER, INK, 48)}${dot(260, 358, 13, RED, 'stroke="#fff" stroke-width="4"')}${dot(560, 358, 13, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(260, 308, "A", 44, INK)}${rimmed(560, 308, "B", 44, INK)}`)}${when("4", circlePlan())}`,
};

/* ---------- 2.3 How lines lie to each other ---------- */
const [CX, CY, CM, KNOB] = [440, 224, 37, 172];
const lineRelations: LabView = {
	render: (v) => {
		const [p1, p2] = [polar(CX, CY, 600, v.angle), polar(CX, CY, -600, v.angle)];
		const knob = polar(CX, CY, KNOB, v.angle);
		const level = CY - v.d * CM;
		const pointY = CY - v.p * CM;
		const name = v.angle === 0 ? 'g <tspan class="par">∥</tspan> h' : v.angle === 90 ? "g ⊥ h" : "schneiden sich";
		// On a line the letter would be struck through, so it stands below.
		const on = v.p === 0 || (v.angle === 0 && v.p === v.d);
		const tag = polar(CX, CY, v.angle > 60 && v.angle < 120 ? 128 : 235, v.angle > 60 && v.angle < 120 ? v.angle + 20 : v.angle > 90 ? v.angle + 9 : v.angle - 9);
		return drawing(
			`Plan mit den Geraden g und h, Winkel ${v.angle} Grad, und dem Punkt P`,
			`${blueprint(CM, CX % CM, CY % CM)}${line(-10, CY, 810, CY, FIRST, 8)}${rimmed(772, CY + 34, "g", 46, FIRST, "middle", "#1d4f82")}<path d="M${CX - KNOB} ${CY}A${KNOB} ${KNOB} 0 0 1 ${CX + KNOB} ${CY}" fill="none" stroke="#9fc2e2" stroke-width="4" stroke-dasharray="4 13" stroke-linecap="round"/>${
				v.angle === 0
					? `${line(-10, level, 810, level, SECOND, 8)}${rimmed(772, level - 34 < 20 ? level + 34 : level - 34, "h", 46, SECOND, "middle", "#1d4f82")}${line(690, CY, 690, level, "#fff", 4, 'stroke-dasharray="10 9"')}${rimmed(680, (CY + level) / 2, `${v.d} cm`, 38, "#fff", "end", "#1d4f82")}`
					: `${line(p1.x, p1.y, p2.x, p2.y, SECOND, 8)}${rimmed(tag.x, tag.y, "h", 46, SECOND, "middle", "#1d4f82")}${v.angle === 90 ? `${stroke(`M${CX} ${CY - 34}h34v34`, "#fff", 5)}${dot(CX + 17, CY - 16, 5, "#fff")}` : ""}`
			}${v.p ? `${line(120, pointY, 120, CY, THIRD, 6, 'stroke-dasharray="12 10"')}${stroke(`M120 ${CY - Math.sign(v.p) * 22}h22v${Math.sign(v.p) * 22}`, THIRD, 4)}${rimmed(148, (pointY + CY) / 2, `${Math.abs(v.p)} cm`, 38, THIRD, "start", "#1d4f82")}` : ""}${rimmed(on ? 78 : 62, pointY + (on ? 46 : 0), "P", 46, "#fff", "middle", "#1d4f82")}${plate(400, 366, name, PAPER, INK, 46, v.angle % 90 ? undefined : 130)}${grip("P", 120, pointY, "Punkt P", TWO)}${grip("h", knob.x, knob.y, "Gerade h drehen", "#33b38f")}`,
		);
	},
	handles: {
		P: { y: "p", drag: (p) => ({ p: (CY - p.y) / CM }) },
		h: {
			x: "angle",
			drag: (p) => ({
				angle: Math.min(175, (degreesAt(p, CX, CY) + 360) % 180),
			}),
		},
	},
};
const crossing = (x: number, length: string, colour: string): string =>
	`${line(400, 318, x, 82, colour, 12, 'stroke-dasharray="4 20"')}${plate((400 + x) / 2 + (x === 400 ? 90 : x > 400 ? 90 : -90), 200, length, PAPER, INK, 44)}`;
export const roadPicture: Picture = {
	label: "Eine Straße von oben, Deniz will hinüber",
	art: `${box(0, 0, 800, 400, "#86c07a")}${box(0, 60, 800, 280, "#d8d3c8")}${box(0, 86, 800, 228, "#6b7480")}${times(8, (i) => box(14 + i * 104, 197, 60, 8, "#f4efe2", 3))}${line(0, 84, 800, 84, PAPER, 6)}${line(0, 316, 800, 316, PAPER, 6)}${when("1", crossing(150, "7 m", RED))}${when("2", `${times(6, (i) => box(352, 98 + i * 36, 96, 20, "#fff"))}${crossing(400, "5 m", GREEN)}${stroke("M400 288h28v28", GREEN, 6)}`)}${when("3", crossing(620, "6 m", RED))}${at(400, 350, `${dot(0, 0, 30, "#f7f3ea", `stroke="${INK}" stroke-width="4"`)}${box(-34, 12, 68, 26, "#e07b28", 13)}${dot(0, 0, 13, "#d8d2c4")}`)}`,
};

/* ---------- 2.4 The sun on the horizon ---------- */
const [HORIZON, SUN] = [230, 84];
const SETS: [distance: number, points: number, name: string][] = [
	[128, 0, "Passante"],
	[SUN, 1, "Tangente"],
	[36, 2, "Sekante"],
];
export const horizonPicture: Picture = {
	label: "Die Sonne geht über dem Meer unter: Der Horizont ist eine gerade Linie, die Sonne ein Kreis",
	art: (look) => {
		const now = Number(look);
		const [distance, points, name] = SETS[now];
		const y = HORIZON - distance;
		const half = Math.sqrt(Math.max(0, SUN * SUN - distance * distance));
		const meet = points === 2 ? [-half, half] : points ? [0] : [];
		return `<defs><linearGradient id="evening${now}" x2="0" y2="1"><stop stop-color="${["#8fc6e8", "#e8a06a", "#a8517a"][now]}"/><stop offset="1" stop-color="${["#fbe7b8", "#ffd9a0", "#ffb27a"][now]}"/></linearGradient></defs>${box(0, 0, 800, 400, `url(#evening${now})`)}${dot(330, y, SUN, "#ffc22e", `stroke="#e07b10" stroke-width="7"`)}${box(0, HORIZON, 800, 170, "#1f5d8c", 0, 'opacity=".78"')}${times(9, (i) => line(40 + i * 86, 286 + (i % 3) * 38, 96 + i * 86, 286 + (i % 3) * 38, "#7fb4d8", 5))}${points === 2 ? `<path d="M${r1(330 - half)} ${HORIZON}A${SUN} ${SUN} 0 0 0 ${r1(330 + half)} ${HORIZON}" fill="none" stroke="#ffd98a" stroke-width="5" stroke-dasharray="10 9"/>` : ""}${line(0, HORIZON, 800, HORIZON, PAPER, 8)}${dot(330, y, 7, INK)}${meet.map((x) => dot(330 + x, HORIZON, 15, RED, 'stroke="#fff" stroke-width="5"')).join("")}${plate(640, 62, name, AMBER, INK, 52)}${plate(640, 142, points === 1 ? "1 Punkt" : `${points} Punkte`, PAPER, INK, 46)}`;
	},
};
const [RX, RY, RU] = [230, 200, 46];
const circleLineView: LabView = {
	render: (v) => {
		const name = circleLine(v.d, v.r);
		const x = RX + v.d * RU;
		const half = Math.sqrt(Math.max(0, v.r * v.r - v.d * v.d)) * RU;
		const meet = v.d > v.r ? [] : v.d === v.r ? [0] : [-half, half];
		const points = circleLinePoints(v.d, v.r);
		return drawing(
			`Kreis mit Radius ${v.r} Zentimeter, die Gerade g ist ${v.d} Zentimeter vom Mittelpunkt entfernt: ${name}`,
			`${blueprint(RU, RX % RU, RY % RU)}${dot(RX, RY, v.r * RU, "#fff", 'opacity=".13"')}${dot(RX, RY, v.r * RU, "none", `stroke="${FIRST}" stroke-width="8"`)}${line(RX, RY, RX - v.r * RU * 0.707, RY + v.r * RU * 0.707, SECOND, 6)}${line(x, -10, x, 410, THIRD, 9)}${onPlan(x + (x > 380 ? -30 : 34), 30, "g", THIRD, 46)}${v.d ? line(RX, RY, x, RY, "#fff", 5, 'stroke-dasharray="11 9"') : ""}${dot(RX, RY, 9, "#fff")}${onPlan(RX - 30, RY - 26, "M")}${meet.map((y) => dot(x, RY + y, 13, RED, 'stroke="#fff" stroke-width="4"')).join("")}${panel([[name, BLUE, 46], [points === 1 ? "1 Punkt" : `${points} Punkte`, RED, 42], [`d = ${v.d} cm`, "#a8480c", 42], [`r = ${v.r} cm`, "#17705a", 42]], 658, 260)}${grip("r", RX - v.r * RU, RY, "Radius", "#33b38f")}${grip("d", x, 376, "Gerade g verschieben", TWO)}`,
		);
	},
	handles: {
		r: { x: "r", drag: (p) => ({ r: (RX - p.x) / RU }) },
		d: { x: "d", drag: (p) => ({ d: (p.x - RX) / RU }) },
	},
};

/* ---------- 2.5 Two rings in the water ---------- */
const RINGS: [first: number, second: number][] = [
	[56, 30],
	[106, 74],
	[146, 114],
	[176, 144],
];
const [STONE_A, STONE_B, POND_Y] = [220, 480, 206];
const water = (): string =>
	`${box(0, 0, 800, 400, "#4d93bd")}${times(16, (i) => line((i * 137) % 760, 20 + ((i * 71) % 370), ((i * 137) % 760) + 54, 20 + ((i * 71) % 370), "#6fadd2", 5))}<path d="M0 0H210Q120 34 0 58Z" fill="#7fae6b"/><path d="M800 400H560Q690 372 800 330Z" fill="#7fae6b"/>`;
export const ringsPicture: Picture = {
	label: "Zwei Steine sind ins Wasser gefallen, um jeden wächst ein kreisrunder Ring",
	art: (look) => {
		const now = Number(look);
		const [r, s] = RINGS[now];
		const d = STONE_B - STONE_A;
		const x = (d * d + r * r - s * s) / (2 * d);
		const y = Math.sqrt(Math.max(0, r * r - x * x));
		const meet = now === 2 ? [0] : now === 3 ? [-y, y] : [];
		const ring = (cx: number, size: number, colour: string) =>
			`${dot(cx, POND_Y, size, "#fff", 'opacity=".12"')}${dot(cx, POND_Y, size, "none", `stroke="${colour}" stroke-width="9"`)}${size > 60 ? dot(cx, POND_Y, size * 0.55, "none", 'stroke="#cfe6f3" stroke-width="4" opacity=".7"') : ""}${dot(cx, POND_Y, 11, INK)}`;
		return `${water()}${ring(STONE_A, r, "#ffe08a")}${ring(STONE_B, s, "#ffd2bd")}${meet.map((dy) => dot(STONE_A + x, POND_Y + dy, 14, RED, 'stroke="#fff" stroke-width="5"')).join("")}${plate(676, 66, ["0 Punkte", "0 Punkte", "1 Punkt", "2 Punkte"][now], now > 1 ? AMBER : PAPER, INK, 46)}`;
	},
};
const [AX, AY, AU] = [132, 206, 30];
const twoCirclesView: LabView = {
	render: (v) => {
		const place = twoCircles(v.d, v.r, v.s);
		const points = twoCirclesPoints(v.d, v.r, v.s);
		const second = AX + v.d * AU;
		const x = v.d ? (v.d * v.d + v.r * v.r - v.s * v.s) / (2 * v.d) : 0;
		const y = Math.sqrt(Math.max(0, v.r * v.r - x * x));
		const meet = points === 2 ? [-y, y] : points === 1 ? [0] : [];
		const PLACES: Record<string, [string, string]> = {
			"liegen außerhalb voneinander": ["liegen", "außerhalb"],
			"berühren sich von außen": ["berühren sich", "von außen"],
			"schneiden sich": ["schneiden", "sich"],
			"berühren sich von innen": ["berühren sich", "von innen"],
			"liegen ineinander": ["liegen", "ineinander"],
			"haben denselben Mittelpunkt": ["gleicher", "Mittelpunkt"],
		};
		const [one, two] = PLACES[place];
		return drawing(
			`Zwei Kreise mit den Radien ${v.r} und ${v.s} Zentimeter, die Mittelpunkte sind ${v.d} Zentimeter entfernt: Sie ${place}`,
			`${blueprint(AU, AX % AU, AY % AU)}${dot(AX, AY, v.r * AU, "#fff", 'opacity=".12"')}${dot(second, AY, v.s * AU, "#fff", 'opacity=".12"')}${dot(AX, AY, v.r * AU, "none", `stroke="${FIRST}" stroke-width="8"`)}${dot(second, AY, v.s * AU, "none", `stroke="${THIRD}" stroke-width="8"`)}${line(AX, AY, second, AY, "#fff", 5, 'stroke-dasharray="11 9"')}${dot(AX, AY, 8, "#fff")}${meet.map((dy) => dot(AX + x * AU, AY + dy * AU, 13, RED, 'stroke="#fff" stroke-width="4"')).join("")}${panel([[one, BLUE, 38], [two, BLUE, 38], [`r + s = ${v.r + v.s}`, INK, 40], [`Unterschied ${Math.abs(v.r - v.s)}`, INK, 35], [`d = ${v.d}`, "#17705a", 42]], 666, 252)}${grip("r", AX, AY - v.r * AU, "Radius des ersten Kreises")}${grip("s", second, AY + v.s * AU, "Radius des zweiten Kreises", TWO)}${grip("d", second, AY, "Zweiter Mittelpunkt", "#33b38f")}`,
		);
	},
	handles: {
		r: { y: "r", drag: (p) => ({ r: (AY - p.y) / AU }) },
		s: { y: "s", drag: (p) => ({ s: (p.y - AY) / AU }) },
		d: { x: "d", drag: (p) => ({ d: (p.x - AX) / AU }) },
	},
};

export const VIEWS_2: Record<string, LabView> = {
	coords,
	"line-kinds": lineKinds,
	"line-relations": lineRelations,
	"circle-line": circleLineView,
	"two-circles": twoCirclesView,
};
