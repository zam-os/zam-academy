// Learning area 3, second part: figures, angles and solids. The fountain, the
// roof frames, the kite, the crane from above and the parcel that unfolds.
import type { LabView } from "../../lab/view";
import {
	angleKind,
	angleName,
	NET_PATTERNS,
	oppositeFace,
	quadrilateral,
	sideKind,
	SOLIDS,
	validTriangle,
} from "../../models";
import { figure } from "../people";
import { blueprint, desk, lawn, sky, skyline, squared, street } from "./city";
import { boxFlaps, type Flap, folded, pips } from "./fold";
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
	line,
	PAPER,
	plate,
	r1,
	RED,
	rimmed,
	shape,
	stroke,
	text,
	tick,
	times,
	TWO,
	VIOLET,
	whole,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import { degreesAt, FIRST, panel, polar, SECOND, THIRD } from "./s3";

type Point = [number, number];
const DEEP = "#1d4f82";
const onPlan = (x: number, y: number, value: string, colour = "#fff", size = 42): string =>
	rimmed(x, y, value, size, colour, "middle", DEEP);
const tenths = (n: number): string =>
	new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(n);
/** A slice of a circle, counted against the clock from the right. */
const slice = (x: number, y: number, r: number, from: number, to: number, fill: string, more = ""): string => {
	if (to - from >= 360) return dot(x, y, r, fill, more);
	const [p, q] = [polar(x, y, r, from), polar(x, y, r, to)];
	return `<path d="M${x} ${y}L${r1(p.x)} ${r1(p.y)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${r1(q.x)} ${r1(q.y)}Z" fill="${fill}" ${more}/>`;
};

/* ---------- 3.3 The fountain ---------- */
const [FX, FY] = [330, 206];
const paving = (): string =>
	`${box(0, 0, 800, 400, "#e3d6bd")}${stroke(`${times(11, (i) => `M0 ${i * 40}H800`)}${times(21, (i) => `M${i * 40 + 20} ${(i % 2) * 40}v40`)}`, "#cfbf9f", 3)}`;
export const fountainPicture: Picture = {
	label: "Ein Platz von oben: Mit einem Seil an einem Pfosten entsteht ein runder Brunnen",
	art: `${paving()}${when("0 1 2", dot(FX, FY, 13, RED, `stroke="${INK}" stroke-width="4"`))}${since(2, `<path d="M${FX + 160} ${FY}A160 160 0 0 0 ${FX - 160} ${FY}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`)}${since(3, `${dot(FX, FY, 166, "#a8aeb6")}${dot(FX, FY, 150, "#6fb8de")}${dot(FX, FY, 96, "none", 'stroke="#a7d8ee" stroke-width="5"')}${dot(FX, FY, 54, "none", 'stroke="#d3eefa" stroke-width="5"')}${dot(FX, FY, 13, RED, `stroke="${INK}" stroke-width="4"`)}`)}${when("1", line(FX, FY, FX + 160, FY, "#8a5a34", 8))}${when("2", line(FX, FY, FX - 160, FY, "#8a5a34", 8))}${since(3, `${line(FX, FY, FX + 160, FY, "#fff", 7)}${rimmed(FX + 84, FY - 28, "3 m", 42)}`)}${rimmed(FX - 4, FY + 44, "M", 44, RED)}${move(`0:${FX + 40},${FY + 40} 1:${FX + 178},${FY + 34} 2:${FX - 178},${FY + 34} 3:84,${FY + 104}`, figure("ida"), "slow")}${when("0", plate(640, 60, "Mitte: Punkt M", PAPER, INK, 38))}${when("1", plate(640, 60, "3 m Seil", PAPER, INK, 44))}${when("2", plate(640, 60, "Seil gespannt!", PAPER, INK, 38))}${since(3, `${plate(652, 60, "Radius 3 m", PAPER, INK, 40)}${plate(652, 128, "Durchmesser 6 m", PAPER, INK, 36)}`)}`,
};
const [KX, KY, KS] = [250, 200, 31];
const circleParts: LabView = {
	render: (v) => {
		const r = v.r * KS;
		const p = polar(KX, KY, v.p * KS, 40);
		const where = v.p < v.r ? "innerhalb" : v.p > v.r ? "außerhalb" : "auf dem Rand";
		return drawing(
			`Kreis mit Radius ${v.r} Zentimeter, Sektor ${v.sector} Grad, Punkt P liegt ${where}`,
			`${blueprint(KS, KX % KS, KY % KS)}${dot(KX, KY, r, "#fff", 'opacity=".14"')}${v.sector ? slice(KX, KY, r, 0, v.sector, THIRD, 'opacity=".75"') : ""}${dot(KX, KY, r, "none", `stroke="${FIRST}" stroke-width="8"`)}${line(KX - r, KY, KX + r, KY, SECOND, 5, 'stroke-dasharray="12 10"')}${line(KX, KY, KX + r, KY, SECOND, 8)}${dot(KX, KY, 8, "#fff")}${onPlan(KX - 6, KY + 36, "M")}${line(KX, KY, p.x, p.y, "#fff", 4, 'stroke-dasharray="5 11"')}${onPlan(p.x + (v.p > 4.5 ? 40 : 34), p.y - 24, "P")}${panel([[`r = ${v.r} cm`, INK, 40], [`d = ${2 * v.r} cm`, BLUE, 44], [v.sector ? `Sektor ${v.sector}°` : "kein Sektor", "#a8480c", v.sector ? 38 : 35], ["P liegt", INK, 36], [where, VIOLET, 38]], 650, 270, 200)}${grip("r", KX + r, KY, "Radius", "#33b38f")}${grip("p", p.x, p.y, "Punkt P")}`,
		);
	},
	handles: {
		r: { x: "r", drag: (p) => ({ r: (p.x - KX) / KS }) },
		p: { x: "p", drag: (p) => ({ p: Math.hypot(p.x - KX, p.y - KY) / KS }) },
	},
};

/* ---------- 3.4 The frame that holds ---------- */
const plank = (a: Point, b: Point, colour = "#c98f4a", width = 20): string =>
	`${line(a[0], a[1], b[0], b[1], INK, width + 7)}${line(a[0], a[1], b[0], b[1], colour, width)}`;
const screw = ([x, y]: Point): string =>
	`${dot(x, y, 12, "#dfe5ea", `stroke="${INK}" stroke-width="4"`)}${line(x - 5, y - 5, x + 5, y + 5, INK, 3)}`;
const frame = (points: Point[], colours: string[] = [], width = 20): string =>
	`${points.map((p, i) => plank(p, points[(i + 1) % points.length], colours[i % (colours.length || 1)], width)).join("")}${points.map(screw).join("")}`;
const gust = (x: number, y: number): string =>
	stroke(`M${x} ${y}h92q26 0 26-20t-22-18M${x + 14} ${y + 26}h118q24 0 22 20t-20 14M${x + 4} ${y + 54}h64`, "#fff", 8);
export const framePicture: Picture = {
	label: "Zwei Rahmen aus Latten, einer mit vier Latten und einer mit drei",
	art: (look) => {
		const lean = look === "1" ? 96 : 0;
		const four: Point[] = [[150, 340], [330, 340], [330 + lean, 340 - Math.sqrt(170 * 170 - lean * lean)], [150 + lean, 340 - Math.sqrt(170 * 170 - lean * lean)]];
		return `${sky()}${skyline(330)}${lawn(330)}${look === "1" ? gust(8, 184) : ""}${look === "2" ? gust(420, 184) : ""}${frame(four)}${frame([[520, 340], [720, 340], [620, 167]])}${look === "1" ? cross(230, 60, 1.2) : ""}${look === "2" ? tick(620, 60, 1.2) : ""}${look === "0" ? `${plate(240, 60, "4 Latten", PAPER, INK, 44)}${plate(620, 60, "3 Latten", PAPER, INK, 44)}` : ""}`;
	},
};
const [TX, TY, TS] = [70, 334, 40];
const SAME = ["#5aa2e6", "#f0953a", "#59b982"];
const triangleTypes: LabView = {
	render: (v) => {
		const { a, b, c } = v;
		// Sides of one length are painted in one colour.
		const lengths = [...new Set([a, b, c])];
		const paint = (n: number) => SAME[lengths.indexOf(n)];
		const [A, B]: Point[] = [[TX, TY], [TX + c * TS, TY]];
		const ground = `${sky()}${box(0, TY + 16, 800, 60, "#86c07a")}`;
		const base = grip("c", B[0], B[1], "Ende der Seite c");
		if (!validTriangle(a, b, c)) {
			const arm = (from: Point, length: number, angle: number): string => {
				const end = polar(from[0], from[1], length * TS, angle);
				return plank(from, [end.x, end.y], paint(length));
			};
			// One plank is too long for the others, or the base is.
			const [atA, atB] = a >= b + c ? [104, 95] : b >= a + c ? [85, 76] : [14, 166];
			return drawing(
				`Drei Latten mit ${a}, ${b} und ${c} Zentimetern: Es entsteht kein Dreieck`,
				`${ground}${plank(A, B, paint(c))}${arm(A, b, atA)}${arm(B, a, atB)}${screw(A)}${panel([[`a = ${a} cm`, INK, 38], [`b = ${b} cm`, INK, 38], [`c = ${c} cm`, INK, 38]], 660, 220, 140)}${plate(306, 374, "Kein Dreieck: zwei Seiten sind zu kurz", "#ffe1dc", RED, 35)}${base}`,
			);
		}
		const x = (b * b + c * c - a * a) / (2 * c);
		const C: Point = [TX + x * TS, TY - Math.sqrt(b * b - x * x) * TS];
		const names = [sideKind(a, b, c), angleKind(a, b, c)];
		// The largest angle decides; it lies opposite the longest side.
		const top = Math.max(a, b, c);
		const [S, P, Q] = top === a ? [A, B, C] : top === b ? [B, C, A] : [C, A, B];
		const right = names[1] === "rechtwinklig";
		const arm = (to: Point): Point => {
			const l = Math.hypot(to[0] - S[0], to[1] - S[1]);
			return [((to[0] - S[0]) * 44) / l, ((to[1] - S[1]) * 44) / l];
		};
		const [p, q] = [arm(P), arm(Q)];
		const mark = right
			? shape([S, [S[0] + p[0], S[1] + p[1]], [S[0] + p[0] + q[0], S[1] + p[1] + q[1]], [S[0] + q[0], S[1] + q[1]]], "#bfe6c5", `stroke="${GREEN}" stroke-width="4"`)
			: "";
		return drawing(
			`Dreieck aus Latten mit ${a}, ${b} und ${c} Zentimetern: ${names.join(" und ")}`,
			`${ground}${shape([A, B, C], "#fff", 'opacity=".45"')}${mark}${frame([A, B, C], [paint(c), paint(a), paint(b)], 16)}${panel([[`a = ${a} cm`, INK, 38], [`b = ${b} cm`, INK, 38], [`c = ${c} cm`, INK, 38], [names[0], BLUE, 36], [names[1], "#a8480c", 36]], 650, 290, 196)}${base}`,
		);
	},
	handles: { c: { x: "c", drag: (p) => ({ c: (p.x - TX) / TS }) } },
};

/* ---------- 3.5 Quadrilaterals in the street ---------- */
const found = (id: string, x: number, y: number, name: string, size = 36): string =>
	when(id, plate(x, y, name, AMBER, INK, size));
export const kitePicture: Picture = {
	label: "Eine Straße mit Haus, Fenster, Tür, Schild, Geländer und einem Drachen am Himmel",
	art: `${sky()}${skyline(330)}${street(344)}${shape([[70, 150], [150, 66], [330, 66], [410, 150]], "#c2503a", `stroke="${INK}" stroke-width="4"`)}${box(96, 150, 288, 184, "#f3d9a8")}${box(130, 184, 82, 82, "#cfeaf5", 0, `stroke="${INK}" stroke-width="5"`)}${line(171, 184, 171, 266, INK, 4)}${line(130, 225, 212, 225, INK, 4)}${box(268, 188, 74, 146, "#7d5638", 0, `stroke="${INK}" stroke-width="5"`)}${dot(328, 266, 6, AMBER)}${line(520, 230, 520, 340, "#8a94a0", 9)}${shape([[520, 122], [572, 182], [520, 242], [468, 182]], "#ffd23f", `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`)}${stroke("M700 150Q690 236 734 262T716 330", "#8a5a34", 4)}${shape([[700, 26], [744, 70], [700, 152], [656, 70]], "#d2432f", `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)}${line(700, 26, 700, 152, INK, 3)}${line(656, 70, 744, 70, INK, 3)}${found("dach", 240, 108, "Trapez")}${found("fenster", 172, 292, "Quadrat")}${found("tuer", 322, 362, "Rechteck")}${found("schild", 520, 272, "Raute")}${found("drachen", 512, 44, "Drachenviereck")}`,
};
const [QX, QY, QS] = [126, 316, 36];
const PLANKS = ["#5aa2e6", "#f0953a", "#59b982", "#b79be2"];
const quadTypes: LabView = {
	render: (v) => {
		const { points, name } = quadrilateral(v.w, v.h, v.s, v.t);
		const p = points.map(({ x, y }): Point => [QX + x * QS, QY - y * QS]);
		// Compared as squares, so that equal really means equal.
		const long = points.map((q, i) => {
			const next = points[(i + 1) % 4];
			return (q.x - next.x) ** 2 + (q.y - next.y) ** 2;
		});
		const lengths = [...new Set(long)];
		const inset = p[2][0] - p[3][0] < v.w * QS - 1;
		const right = v.s === 0 && !inset;
		const square = (i: number) => {
			const [x, y] = p[i];
			const [a, b] = [i === 0 || i === 3 ? 30 : -30, i < 2 ? -30 : 30];
			return stroke(`M${x + a} ${y}v${b}h${-a}`, GREEN, 5);
		};
		const pairs = lengths.filter((n) => long.filter((m) => m === n).length === 2).length;
		const equal = lengths.length === 1 ? "4 Seiten" : pairs === 2 ? "je 2 Seiten" : pairs ? "2 Seiten" : "keine";
		const short = name.split(" ").at(-1) ?? name;
		return drawing(
			`Viereck aus Latten: ${name}`,
			`${desk()}${squared(20, 14, 508, 372, QS)}${shape(p, "#fff", 'opacity=".7"')}${right ? times(4, square) : ""}${frame(p, long.map((n) => PLANKS[lengths.indexOf(n)]), 13)}${text(p[0][0] - 34, p[0][1] + 26, "A", 38)}${text(p[1][0] + 34, p[1][1] + 26, "B", 38)}${text(p[2][0] + (p[2][0] > 490 ? -30 : 34), p[2][1] - 28, "C", 38)}${text(p[3][0] - 34, p[3][1] - 24, "D", 38)}${panel([[short, BLUE, short.length > 10 ? 35 : 44], ["parallel:", INK, 36], [inset ? "1 Paar" : "2 Paare", "#a8480c", 40], ["gleich lang:", INK, 36], [equal, "#a8480c", 40]], 664, 256)}${grip("B", p[1][0], p[1][1], "Ecke B")}${grip("D", p[3][0], p[3][1], "Ecke D", TWO)}`,
		);
	},
	handles: {
		B: { x: "w", drag: (p) => ({ w: (p.x - QX) / QS }) },
		D: {
			x: "s",
			y: "h",
			drag: (p, v) => ({
				s: (p.x - QX) / QS - Math.min(v.t, Math.floor((v.w - 1) / 2)),
				h: (QY - p.y) / QS,
			}),
		},
	},
};

/* ---------- 3.6 Four quarters of the town ---------- */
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

/* ---------- 3.7 The crane from above ---------- */
const [WX, WY, WR] = [262, 200, 172];
const ANGLE_FILL = (a: number): string =>
	a < 90 ? "#7db9ee" : a === 90 ? "#7fcf9b" : a < 180 ? "#f6b26b" : a === 180 ? "#bda2e4" : a < 360 ? "#ef9a92" : "#e7d07a";
const crane = (a: number): string => {
	const end = polar(WX, WY, WR - 14, a);
	const [first, last] = angleName(a).split(" ");
	const slats = times(6, (i) => {
		const [p, q] = [polar(WX, WY, 30 + i * 20, a + 7 / (1 + i * 0.6)), polar(WX, WY, 44 + i * 20, a - 7 / (1 + i * 0.6))];
		return `M${r1(p.x)} ${r1(p.y)}L${r1(q.x)} ${r1(q.y)}`;
	});
	return `${paving()}${dot(WX, WY, WR + 14, PAPER, 'stroke="#8a97a5" stroke-width="3"')}${stroke(times(36, (i) => { const [p, q] = [polar(WX, WY, WR + 12, i * 10), polar(WX, WY, i % 9 ? WR + 2 : WR - 14, i * 10)]; return `M${r1(p.x)} ${r1(p.y)}L${r1(q.x)} ${r1(q.y)}`; }), "#54606c", 4)}${a ? slice(WX, WY, 118, 0, a, ANGLE_FILL(a), 'opacity=".85"') : ""}${[90, 180, 270].map((n) => { const p = polar(WX, WY, 138, n); return Math.abs(a - n) < 16 ? "" : rimmed(p.x, p.y, `${n}°`, 35, "#54606c"); }).join("")}${a === 90 ? `${stroke(`M${WX + 38} ${WY}v-38h-38`, INK, 5)}${dot(WX + 19, WY - 19, 5, INK)}` : ""}${line(WX, WY, WX + WR, WY, INK, 10)}${line(WX, WY, end.x, end.y, "#e09112", 22)}${stroke(slats, "#fff3d0", 4)}${dot(WX, WY, 20, INK)}${dot(WX, WY, 8, PAPER)}${plate(646, 96, `${a}°`, PAPER, INK, 72)}${plate(646, 184, last ? first : a ? "Vollwinkel" : "Nullwinkel", ANGLE_FILL(a), INK, last ? 42 : 44)}${last ? rimmed(646, 234, "Winkel", 38) : ""}`;
};
const TURNS = [40, 90, 130, 180, 270, 360];
export const cranePicture: Picture = {
	label: "Ein Kran von oben, sein Arm dreht sich im Kreis",
	art: (look) => `${crane(TURNS[Number(look)])}${rimmed(640, 330, "Kran von oben", 38)}`,
};
const angle: LabView = {
	render: (v) => {
		const end = polar(WX, WY, WR - 14, v.a);
		return drawing(
			`Kranarm von oben, um ${v.a} Grad gedreht: ${angleName(v.a)}`,
			`${crane(v.a)}${rimmed(646, 310, "Rest bis 360°:", 38)}${rimmed(646, 356, `${360 - v.a}°`, 44, BLUE)}${grip("a", end.x, end.y, "Zweiter Schenkel")}`,
		);
	},
	handles: {
		a: {
			x: "a",
			drag: (p, v) => {
				const a = (degreesAt(p, WX, WY) + 360) % 360;
				// Close to the first arm the end of the way before counts.
				return { a: v.a > 300 && a < 30 ? 360 : v.a < 60 && a > 330 ? 0 : a };
			},
		},
	},
};

/* ---------- 3.8 Scissors ---------- */
const [SX, SY] = [390, 200];
const OPEN = [16, 40, 60, 90];
const blade = (turn: number, flip: 1 | -1): string =>
	`<g transform="translate(${SX} ${SY}) rotate(${turn}) scale(1 ${flip})"><path d="M-20 13L286 2Q250-26-20-14Z" fill="#c9d3db" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M12 12L-150 34" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M12 12L-150 34" stroke="${flip > 0 ? RED : "#c94f43"}" stroke-width="18" stroke-linecap="round"/><ellipse cx="-206" cy="40" rx="52" ry="36" fill="none" stroke="${INK}" stroke-width="26"/><ellipse cx="-206" cy="40" rx="52" ry="36" fill="none" stroke="${flip > 0 ? RED : "#c94f43"}" stroke-width="18"/></g>`;
export const scissorsPicture: Picture = {
	label: "Eine große Schere auf dem Tisch, vorne und hinten öffnet sie sich gleich weit",
	art: (look) => {
		const a = OPEN[Number(look)];
		const away = a < 30 ? 330 : 192;
		return `${desk()}${blade(a / 2, 1)}${blade(-a / 2, -1)}${slice(SX, SY, 112, -a / 2, a / 2, "#59b982", 'opacity=".8"')}${slice(SX, SY, 112, 180 - a / 2, 180 + a / 2, "#59b982", 'opacity=".8"')}${dot(SX, SY, 12, "#dfe5ea", `stroke="${INK}" stroke-width="5"`)}${plate(SX + away, SY, `${a}°`, PAPER, GREEN, 50)}${plate(SX - away, SY, `${a}°`, PAPER, GREEN, 50)}`;
	},
};
const [PX, PY] = [300, 200];
const anglePairs: LabView = {
	render: (v) => {
		const tip = polar(PX, PY, 172, v.a);
		const road = (turn: number): string => {
			const [p, q] = [polar(PX, PY, 620, turn), polar(PX, PY, -620, turn)];
			return `${line(p.x, p.y, q.x, q.y, "#d8d3c8", 40)}${line(p.x, p.y, q.x, q.y, "#6b7480", 30)}${line(p.x, p.y, q.x, q.y, "#f4efe2", 4, 'stroke-dasharray="22 20"')}`;
		};
		const names = ["α", "β", "γ", "δ"];
		const sizes = [v.a, 180 - v.a, v.a, 180 - v.a];
		const starts = [0, v.a, 180, 180 + v.a];
		return drawing(
			`Zwei Straßen kreuzen sich: Alpha und Gamma ${v.a} Grad, Beta und Delta ${180 - v.a} Grad`,
			`${box(0, 0, 800, 400, "#a5cf97")}${names.map((_, i) => slice(PX, PY, 118, starts[i], starts[i] + sizes[i], i % 2 ? "#f6b26b" : "#7fcf9b")).join("")}${road(0)}${road(v.a)}${names.map((n, i) => { const p = polar(PX, PY, sizes[i] < 40 ? 122 : 82, starts[i] + sizes[i] / 2); return rimmed(p.x, clampTo(p.y, 24, 376), n, 46, i % 2 ? "#8f3c08" : "#1f6b3a"); }).join("")}${panel([[`α = γ = ${v.a}°`, "#1f6b3a", 42], [`β = δ = ${180 - v.a}°`, "#8f3c08", 42], [`${v.a}° + ${180 - v.a}°`, INK, 38], ["= 180°", INK, 42]], 654, 280)}${grip("a", tip.x, tip.y, "Zweite Straße drehen")}`,
		);
	},
	handles: {
		a: { x: "a", drag: (p) => ({ a: clampTo((degreesAt(p, PX, PY) + 360) % 180, 5, 175) }) },
	},
};

/* ---------- 3.9 Solids ---------- */
interface Wire {
	corners: Point[];
	edges: [number, number, boolean?][];
	faces: [string, number[]][];
}
const BOX_EDGES: Wire["edges"] = [[0, 1], [1, 2], [2, 3], [3, 0], [1, 5], [5, 6], [2, 6], [3, 7], [6, 7], [0, 4, true], [4, 5, true], [4, 7, true]];
const BOX_FACES: Wire["faces"] = [["#ffd166", [0, 1, 2, 3]], ["#e0a83c", [1, 5, 6, 2]], ["#ffe6a8", [3, 2, 6, 7]]];
const WIRES: Wire[] = [
	{ corners: [[150, 330], [330, 330], [330, 150], [150, 150], [222, 266], [402, 266], [402, 86], [222, 86]], edges: BOX_EDGES, faces: BOX_FACES },
	{ corners: [[70, 330], [390, 330], [390, 180], [70, 180], [160, 262], [480, 262], [480, 112], [160, 112]], edges: BOX_EDGES, faces: BOX_FACES },
	{ corners: [[80, 336], [330, 336], [205, 170], [200, 252], [450, 252], [325, 86]], edges: [[0, 1], [1, 2], [2, 0], [1, 4], [4, 5], [2, 5], [0, 3, true], [3, 4, true], [3, 5, true]], faces: [["#ffd166", [0, 1, 2]], ["#e0a83c", [1, 4, 5, 2]]] },
	{ corners: [[90, 330], [350, 330], [440, 256], [180, 256], [265, 64]], edges: [[0, 1], [1, 2], [0, 4], [1, 4], [2, 4], [2, 3, true], [3, 0, true], [3, 4, true]], faces: [["#ffd166", [0, 1, 4]], ["#e0a83c", [1, 2, 4]]] },
];
const half = (x: number, y: number, rx: number, ry: number, colour: string, dashed = false): string =>
	stroke(`M${x - rx} ${y}A${rx} ${ry} 0 0 ${dashed ? 1 : 0} ${x + rx} ${y}`, colour, dashed ? 5 : 8, dashed ? 'stroke-dasharray="13 12"' : "");
const PARTS = [["6 Quadrate"], ["6 Rechtecke"], ["2 Dreiecke", "3 Rechtecke"], ["1 Viereck", "4 Dreiecke"], ["2 Kreise", "1 gekrümmt"], ["1 Kreis", "1 gekrümmt"], ["1 gekrümmt"]];
const solids: LabView = {
	render: (v) => {
		const body = SOLIDS[v.body];
		const edge = v.show ? "#ff8f6b" : "#fff";
		const wire = WIRES[v.body];
		const seen = (art: string) => `<g opacity=".5">${art}</g>`;
		const art = wire
			? `${seen(wire.faces.map(([fill, ids]) => shape(ids.map((i) => wire.corners[i]), fill)).join(""))}${wire.edges.map(([a, b, hidden]) => line(...wire.corners[a], ...wire.corners[b], edge, hidden ? 5 : 8, hidden ? 'stroke-dasharray="13 12"' : "")).join("")}${v.show ? "" : wire.corners.map(([x, y]) => dot(x, y, 13, RED, 'stroke="#fff" stroke-width="4"')).join("")}`
			: v.body === 4
				? `${seen(`<path d="M150 100V310A120 34 0 0 0 390 310V100Z" fill="#ffd166"/><ellipse cx="270" cy="100" rx="120" ry="34" fill="#ffe6a8"/>`)}${line(150, 100, 150, 310, "#fff", 5)}${line(390, 100, 390, 310, "#fff", 5)}<ellipse cx="270" cy="100" rx="120" ry="34" fill="none" stroke="${edge}" stroke-width="8"/>${half(270, 310, 120, 34, edge)}${half(270, 310, 120, 34, edge, true)}`
				: v.body === 5
					? `${seen(`<path d="M150 306L270 64 390 306A120 34 0 0 1 150 306Z" fill="#ffd166"/>`)}${line(150, 306, 270, 64, "#fff", 5)}${line(390, 306, 270, 64, "#fff", 5)}${half(270, 306, 120, 34, edge)}${half(270, 306, 120, 34, edge, true)}${v.show ? "" : `${dot(270, 64, 13, GREEN, 'stroke="#fff" stroke-width="4"')}${onPlan(360, 64, "Spitze", "#fff", 38)}`}`
					: `${seen(dot(270, 210, 138, "#ffd166"))}${dot(270, 210, 138, "none", 'stroke="#fff" stroke-width="5"')}${half(270, 210, 138, 36, "#9fc2e2")}${half(270, 210, 138, 36, "#9fc2e2", true)}`;
		return drawing(
			`${body.name}: ${body.ecken} ${body.ecken === 1 ? "Ecke" : "Ecken"}, ${body.kanten} ${body.kanten === 1 ? "Kante" : "Kanten"}, ${body.flaechen} ${body.flaechen === 1 ? "Fläche" : "Flächen"}`,
			`${blueprint(40)}${art}${panel([[body.name.split(" ")[0], INK, 44], [`${body.ecken} Ecken`, v.show ? "#54606c" : RED, 38], [`${body.kanten} ${body.kanten === 1 ? "Kante" : "Kanten"}`, v.show ? RED : "#54606c", 38], ...PARTS[v.body].map((p): [string, string, number] => [p, BLUE, 36])], 656, 260)}`,
		);
	},
};
const slope = (): string =>
	`${sky()}${skyline(336)}${box(0, 336, 800, 64, "#86c07a")}${shape([[70, 336], [70, 150], [520, 336]], "#b9a88c", `stroke="${INK}" stroke-width="4"`)}`;
/** A body resting on the slope: x runs down it. */
const onSlope = (x: number, art: string): string => at(x, 150 + ((x - 70) * 186) / 450, art, 1, 22.45);
const crate = `${box(-34, -68, 68, 68, "#c98f4a", 0, `stroke="${INK}" stroke-width="5"`)}${line(-34, -68, 34, 0, INK, 4)}${line(34, -68, -34, 0, INK, 4)}`;
const can = `${dot(0, -36, 36, "#d2432f", `stroke="${INK}" stroke-width="5"`)}${dot(0, -36, 21, "#f4efe2")}${dot(0, -36, 6, INK)}`;
const ball = `${dot(0, -36, 36, "#fffdf6", `stroke="${INK}" stroke-width="5"`)}${shape([[0, -54], [17, -41], [10, -21], [-10, -21], [-17, -41]], INK)}`;
export const rampPicture: Picture = {
	label: "Eine Rampe, auf der ein Würfel, eine Dose oder ein Ball liegt",
	art: (look) => {
		const rolled = (art: string, name: string) =>
			`${onSlope(180, `<g opacity=".28">${art}</g>`)}${stroke("M250 172L470 263", "#fff", 7, 'stroke-dasharray="4 18"')}${at(660, 336, art, 1.15, 0)}${plate(560, 60, name, "#d3ecd6", INK, 42)}`;
		return `${slope()}${
			[
				() => `${at(500, 80, crate, 0.95)}${at(610, 80, can, 0.95)}${at(710, 80, ball, 0.95)}${text(610, 124, "Was rollt?", 42)}`,
				() => `${onSlope(180, crate)}${plate(560, 60, "Der Würfel bleibt liegen", "#ffe1dc", INK, 40)}`,
				() => rolled(can, "Der Zylinder rollt"),
				() => rolled(ball, "Die Kugel rollt"),
			][Number(look)]()
		}`;
	},
};

/* ---------- 3.10 The parcel ---------- */
const ribbon = (w: number, h: number): string =>
	`<path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#c2382a" stroke-width="13"/>`;
const PARCEL = boxFlaps(3, 2, 1.4, [ribbon(300, 200), ribbon(140, 200), ribbon(140, 200), ribbon(300, 200), ribbon(300, 140), ribbon(300, 140)]);
export const parcelPicture: Picture = {
	label: "Ein Paket klappt sich auf, bis alle sechs Seiten flach auf dem Tisch liegen",
	art: (look) => `${desk()}${folded(PARCEL, 1 - Number(look) / 4, 400, 206, 74)}`,
};
const [NS, NX, NY] = [25, 12, 200];
const boxNet: LabView = {
	render: (v) => {
		const { a, b, c } = v;
		const top = NY - ((b + 2 * c) * NS) / 2;
		const cell = (x: number, y: number, w: number, h: number, fill: string): string =>
			box(NX + x * NS, top + y * NS, w * NS, h * NS, fill, 0, `stroke="${INK}" stroke-width="4"`);
		const [orange, green, blue] = ["#f3b25e", "#8fc9b0", "#86b6e2"];
		return drawing(
			`Netz eines Quaders mit ${a}, ${b} und ${c} Zentimetern: ${2 * (a + c)} breit, ${b + 2 * c} hoch`,
			`${box(0, 0, 800, 400, "#c99a66")}${squared(0, 0, 530, 400, NS)}${cell(c, 0, a, c, blue)}${cell(0, c, c, b, green)}${cell(c, c, a, b, orange)}${cell(c + a, c, c, b, green)}${cell(2 * c + a, c, a, b, orange)}${cell(c, c + b, a, c, blue)}${folded(boxFlaps(a, b, c), 1, 668, 124, Math.min(36, 190 / (a + c)))}${panel([[`Netz: ${2 * (a + c)} cm`, INK, 36], [`mal ${b + 2 * c} cm`, INK, 36], [`Kanten: ${4 * (a + b + c)} cm`, BLUE, 35]], 666, 262, 306)}${grip("a", NX + (c + a) * NS, NY, "Länge a")}`,
		);
	},
	handles: { a: { x: "a", drag: (p, v) => ({ a: (p.x - NX) / NS - v.c }) } },
};

/* ---------- 3.11 Drawing in three dimensions ---------- */
const solidDrawing = (x: number, y: number, unit: number, a: number, b: number, c: number) => {
	const k = (c / 2) * Math.SQRT1_2 * unit;
	const [w, h] = [a * unit, b * unit];
	const front: Point[] = [[x, y], [x + w, y], [x + w, y - h], [x, y - h]];
	const back = front.map(([p, q]): Point => [p + k, q - k]);
	return { front, back };
};
const seg = (p: Point, q: Point, colour: string, width = 8, more = ""): string =>
	line(p[0], p[1], q[0], q[1], colour, width, more);
const DASH = 'stroke-dasharray="13 12"';
const HOUSE = solidDrawing(180, 330, 40, 7, 4, 6);
export const obliquePicture: Picture = {
	label: "Auf Karopapier entsteht Schritt für Schritt das Bild eines Hauses",
	art: `${desk()}${squared(110, 10, 580, 380, 40)}${since(3, `${shape([HOUSE.front[1], HOUSE.back[1], HOUSE.back[2], HOUSE.front[2]], "#e0a83c", 'opacity=".5"')}${shape([HOUSE.front[3], HOUSE.front[2], HOUSE.back[2], HOUSE.back[3]], "#ffe6a8", 'opacity=".7"')}`)}${since(1, shape(HOUSE.front, "#ffd166", 'opacity=".55"'))}${since(4, `${seg(HOUSE.front[0], HOUSE.back[0], RED, 6, DASH)}${seg(HOUSE.back[0], HOUSE.back[1], RED, 6, DASH)}${seg(HOUSE.back[0], HOUSE.back[3], RED, 6, DASH)}`)}${since(3, `${seg(HOUSE.back[1], HOUSE.back[2], GREEN)}${seg(HOUSE.back[2], HOUSE.back[3], GREEN)}`)}${since(2, [1, 2, 3].map((i) => seg(HOUSE.front[i], HOUSE.back[i], TWO)).join(""))}${since(1, HOUSE.front.map((p, i) => seg(p, HOUSE.front[(i + 1) % 4], INK)).join(""))}${when("0", rimmed(400, 200, "?", 120, "#8a97a5"))}${when("1", plate(400, 46, "Vorne: wahre Größe", PAPER, INK, 42))}${when("2", plate(400, 46, "Nach hinten: 45°, halb so lang", "#fde3c8", "#a8480c", 38))}${when("3", plate(400, 46, "Hintere Ecken verbinden", "#d3ecd6", INK, 42))}${since(4, plate(400, 46, "Verdeckt: gestrichelt", "#ffe1dc", RED, 42))}`,
};
const [OX, OY, OS] = [52, 366, 40];
const oblique: LabView = {
	render: (v) => {
		const { a, b, c } = v;
		const { front, back } = solidDrawing(OX, OY, OS, a, b, c);
		return drawing(
			`Schrägbild eines Quaders, ${a} breit, ${b} hoch, ${c} tief; die Tiefe ist ${tenths(c / 2)} Zentimeter lang gezeichnet`,
			`${box(0, 0, 800, 400, "#c99a66")}${box(0, 0, 510, 400, "#fffefa")}${stroke(`${times(26, (i) => `M${OX - 40 + i * 20} 0V400`)}${times(20, (i) => `M0 ${OY - 340 + i * 20}H510`)}`, "#c9dce8", 2)}${shape(front, "#ffd166", 'opacity=".5"')}${shape([front[1], back[1], back[2], front[2]], "#e0a83c", 'opacity=".5"')}${shape([front[3], front[2], back[2], back[3]], "#ffe6a8", 'opacity=".7"')}${seg(front[0], back[0], RED, 5, DASH)}${seg(back[0], back[1], RED, 5, DASH)}${seg(back[0], back[3], RED, 5, DASH)}${seg(back[1], back[2], INK, 7)}${seg(back[2], back[3], INK, 7)}${[1, 2, 3].map((i) => seg(front[i], back[i], TWO, 8)).join("")}${front.map((p, i) => seg(p, front[(i + 1) % 4], INK, 7)).join("")}${panel([[`Breite ${a} cm`, INK, 38], [`Höhe ${b} cm`, INK, 38], [`Tiefe ${c} cm`, INK, 38], ["gezeichnet", "#a8480c", 36], [`${tenths(c / 2)} cm, 45°`, "#a8480c", 40]], 656, 262)}${grip("corner", front[2][0], front[2][1], "Vordere Ecke")}`,
		);
	},
	handles: {
		corner: { x: "a", y: "b", drag: (p) => ({ a: (p.x - OX) / OS, b: (OY - p.y) / OS }) },
	},
};

/* ---------- 3.12 Folding in your head ---------- */
const DIE_FILL = "#fffdf6";
const die = (marks: Record<number, string> = {}): Flap[] =>
	([[2, -1, "right"], [1, 0, "left"], [6, 0, "right"], [5, 2, "right"], [3, 0, "up"], [4, 0, "down"]] as const).map(([n, on, side]) => ({
		on,
		side,
		w: 1,
		h: 1,
		fill: marks[n] ?? DIE_FILL,
		art: pips(n),
	}));
export const diePicture: Picture = {
	label: "Ein großer Spielwürfel, oben liegt die Zwei",
	art: (look) => {
		const step = Number(look);
		const marks: Record<number, string> = step > 2 ? { 2: "#ffd166", 5: "#8fd3a5" } : { 2: "#ffd166" };
		return `${desk()}${folded(die(marks), [1, 0.5, 0, 0][step], 400, step > 2 ? 226 : 206, [150, 116, 112, 112][step])}${step > 2 ? `${stroke("M382 182Q456 84 532 180", GREEN, 9)}${plate(606, 74, "eine dazwischen", "#d3ecd6", INK, 40)}` : ""}${step === 0 ? rimmed(640, 330, "Was ist unten?", 42) : ""}`;
	},
};
/** Hangs every square of a pattern on a neighbour, the third one first. */
export function patternFlaps(cells: [number, number][], paint: (face: number) => string): Flap[] {
	const order = [2];
	const flaps: Flap[] = [{ on: -1, side: "right", w: 1, h: 1, fill: paint(3), art: text(50, 54, "3", 56) }];
	const sides = { "1,0": "right", "-1,0": "left", "0,1": "down", "0,-1": "up" } as const;
	for (let i = 0; i < order.length; i++)
		cells.forEach(([x, y], next) => {
			const side = sides[`${x - cells[order[i]][0]},${y - cells[order[i]][1]}` as keyof typeof sides];
			if (!side || order.includes(next)) return;
			order.push(next);
			flaps.push({ on: i, side, w: 1, h: 1, fill: paint(next + 1), art: text(50, 54, String(next + 1), 56) });
		});
	return flaps;
}
const cubeNet: LabView = {
	render: (v) => {
		const { cells, name } = NET_PATTERNS[v.pattern];
		const other = oppositeFace(NET_PATTERNS[v.pattern], v.face);
		const [wide, high] = [0, 1].map((k) => Math.max(...cells.map((c) => c[k])) + 1);
		const s = Math.min(480 / wide, 340 / high, 96);
		const [x0, y0] = [262 - (wide * s) / 2, 200 - (high * s) / 2];
		const paint = (face: number) => (face === v.face ? "#ffd166" : face === other ? "#8fd3a5" : PAPER);
		return drawing(
			`Muster ${name} aus sechs Quadraten: ${other === null ? "Es ergibt keinen Würfel" : `Fläche ${v.face} liegt ${other} gegenüber`}`,
			`${desk()}${cells.map(([x, y], i) => `${box(x0 + x * s, y0 + y * s, s, s, paint(i + 1), 0, `stroke="${INK}" stroke-width="5"`)}${text(x0 + (x + 0.5) * s, y0 + (y + 0.5) * s, String(i + 1), 48)}`).join("")}${box(530, 14, 256, 372, PAPER, 14)}${folded(patternFlaps(cells, paint), 0.72, 658, 142, 88)}${other === null ? `${cross(570, 306)}${text(690, 292, "kein", 40, RED)}${text(690, 334, "Würfel", 40, RED)}` : `${text(658, 288, "gegenüber:", 38)}${text(658, 340, `${v.face} und ${other}`, 52, "#1f6b3a")}`}`,
		);
	},
};

export const VIEWS_3B: Record<string, LabView> = {
	"circle-parts": circleParts,
	"triangle-types": triangleTypes,
	"quad-types": quadTypes,
	coords,
	angle,
	"angle-pairs": anglePairs,
	solids,
	"box-net": boxNet,
	oblique,
	"cube-net": cubeNet,
};
