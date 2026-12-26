// Learning area 2, second part: a place for the fire station, the crane from
// above, figures in the street, and a frame that tilts.
import type { LabView } from "../../lab/view";
import { quadPoints } from "../../lab/data";
import { angleName, type GridPoint, quadName } from "../../models";
import { blueprint, desk, lawn, sky, skyline, squared, street } from "./city";
import {
	AMBER,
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
} from "./ink";
import { type Picture, since, when } from "./picture";
import { degreesAt, FIRST, onPlan, panel, type Point, polar, THIRD } from "./s2";

/** A slice of a circle, counted against the clock from the right. */
const slice = (x: number, y: number, r: number, from: number, to: number, fill: string, more = ""): string => {
	if (to - from >= 360) return dot(x, y, r, fill, more);
	const [p, q] = [polar(x, y, r, from), polar(x, y, r, to)];
	return `<path d="M${x} ${y}L${r1(p.x)} ${r1(p.y)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${r1(q.x)} ${r1(q.y)}Z" fill="${fill}" ${more}/>`;
};

const paving = (): string =>
	`${box(0, 0, 800, 400, "#e3d6bd")}${stroke(`${times(11, (i) => `M0 ${i * 40}H800`)}${times(21, (i) => `M${i * 40 + 20} ${(i % 2) * 40}v40`)}`, "#cfbf9f", 3)}`;

/* ---------- 2.6 A place for the fire station ---------- */
const [MX, MY, MU] = [330, 200, 34];
/** Four places are 5 km from the town hall and 3 km from the road. */
const STATIONS: Point[] = [[4, 3], [-4, 3], [-4, -3], [4, -3]];
const station = `${box(-26, -40, 52, 40, "#d2432f", 3)}<path d="M-32-38L0-62 32-38Z" fill="#8f2c1d"/>${box(-15, -26, 30, 26, "#fff3d8", 2)}`;
export const stationPicture: Picture = {
	label: "Eine Karte mit dem Rathaus A an der Straße g, gesucht ist ein Platz für die Feuerwache",
	art: `${box(0, 0, 800, 400, "#cfe3bd")}${times(13, (i) => dot((i * 211) % 800, 22 + ((i * 89) % 360), 15, "#a9cf9a"))}${line(0, MY, 800, MY, "#8a97a5", 26)}${line(0, MY, 800, MY, "#f4efe2", 4, 'stroke-dasharray="22 18"')}${rimmed(30, MY - 38, "g", 46)}${since(1, dot(MX, MY, 5 * MU, "none", `stroke="${BLUE}" stroke-width="8"`))}${since(2, `${line(0, MY - 3 * MU, 800, MY - 3 * MU, TWO, 8)}${line(0, MY + 3 * MU, 800, MY + 3 * MU, TWO, 8)}`)}${when("1", `${line(MX, MY, MX + 3 * MU, MY - 4 * MU, BLUE, 5, 'stroke-dasharray="12 9"')}${rimmed(MX + 96, MY - 60, "5 km", 42, BLUE)}`)}${when("2", `${line(650, MY, 650, MY - 3 * MU, "#a8480c", 5, 'stroke-dasharray="12 9"')}${rimmed(716, MY - 60, "3 km", 42, "#a8480c")}${line(650, MY, 650, MY + 3 * MU, "#a8480c", 5, 'stroke-dasharray="12 9"')}${rimmed(716, MY + 58, "3 km", 42, "#a8480c")}`)}${when("3", STATIONS.map(([x, y]) => `<g transform="translate(${MX + x * MU} ${MY - y * MU + 26})">${station}</g>`).join(""))}${box(MX - 24, MY - 24, 48, 48, PAPER, 8, `stroke="${INK}" stroke-width="5"`)}${text(MX, MY + 2, "A", 42)}${when("0", plate(MX, 60, "Wohin mit der Feuerwache?", PAPER, INK, 44))}${when("3", plate(676, 354, "4 Plätze", AMBER, INK, 46))}`,
};
const [LX, LY, LU] = [250, 214, 30];
const locus: LabView = {
	render: (v) => {
		const [x, y] = [LX + v.px * LU, LY - v.py * LU];
		const d2 = v.px ** 2 + v.py ** 2;
		const onCircle = d2 === v.r ** 2;
		const onLine = Math.abs(v.py) === v.d;
		const where = onCircle ? "auf dem Kreis" : d2 < v.r ** 2 ? "im Kreis" : "nicht im Kreis";
		const [ok, no] = ["#17705a", "#54606c"];
		return drawing(
			`Karte mit Kreis um A, Radius ${v.r} Kilometer, und zwei Parallelen im Abstand ${v.d} Kilometer von g. P(${v.px} | ${v.py})`.replaceAll("-", "−"),
			`${blueprint(LU, LX % LU, LY % LU)}${line(-10, LY, 810, LY, "#fff", 7)}${onPlan(490, LY + 28, "g", "#fff", 42)}${line(-10, LY - v.d * LU, 810, LY - v.d * LU, THIRD, 7)}${line(-10, LY + v.d * LU, 810, LY + v.d * LU, THIRD, 7)}${dot(LX, LY, v.r * LU, "none", `stroke="${FIRST}" stroke-width="8"`)}${dot(LX, LY, 10, "#fff")}${onPlan(LX - 26, LY + 30, "A", "#fff", 40)}${onCircle && onLine ? dot(x, y, 34, "none", 'stroke="#9be0a8" stroke-width="7"') : ""}${onPlan(x + (v.px > 5 ? -36 : 36), y + (y < 60 ? 32 : -28), "P", "#fff", 42)}${panel([["P liegt", INK, 36], [where, onCircle ? ok : no, 35], [`${Math.abs(v.py)} km von g`, onLine ? ok : no, 40], [`r = ${v.r} km`, "#7a4a00", 40], [`Streifen ${v.d} km`, "#a8480c", 35]], 658, 270)}${grip("p", x, y, "Punkt P", TWO)}`,
		);
	},
	handles: {
		p: { x: "px", y: "py", drag: (p) => ({ px: (p.x - LX) / LU, py: (LY - p.y) / LU }) },
	},
};

/* ---------- 2.7 The crane from above ---------- */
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

/* ---------- 2.8 Figures in the street ---------- */
const plank = (a: Point, b: Point, colour = "#c98f4a", width = 20): string =>
	`${line(a[0], a[1], b[0], b[1], INK, width + 7)}${line(a[0], a[1], b[0], b[1], colour, width)}`;
const screw = ([x, y]: Point): string =>
	`${dot(x, y, 12, "#dfe5ea", `stroke="${INK}" stroke-width="4"`)}${line(x - 5, y - 5, x + 5, y + 5, INK, 3)}`;
const frame = (points: Point[], colours: string[] = [], width = 20): string =>
	`${points.map((p, i) => plank(p, points[(i + 1) % points.length], colours[i % (colours.length || 1)], width)).join("")}${points.map(screw).join("")}`;
const found = (id: string, x: number, y: number, name: string, size = 36): string =>
	when(id, plate(x, y, name, AMBER, INK, size));
export const kitePicture: Picture = {
	label: "Eine Straße mit Haus, Fenster, Tür, Schild, Geländer und einem Drachen am Himmel",
	art: `${sky()}${skyline(330)}${street(344)}${shape([[70, 150], [150, 66], [330, 66], [410, 150]], "#c2503a", `stroke="${INK}" stroke-width="4"`)}${box(96, 150, 288, 184, "#f3d9a8")}${box(130, 184, 82, 82, "#cfeaf5", 0, `stroke="${INK}" stroke-width="5"`)}${line(171, 184, 171, 266, INK, 4)}${line(130, 225, 212, 225, INK, 4)}${box(268, 188, 74, 146, "#7d5638", 0, `stroke="${INK}" stroke-width="5"`)}${dot(328, 266, 6, AMBER)}${line(520, 230, 520, 340, "#8a94a0", 9)}${shape([[520, 122], [572, 182], [520, 242], [468, 182]], "#ffd23f", `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`)}${stroke("M700 150Q690 236 734 262T716 330", "#8a5a34", 4)}${shape([[700, 26], [744, 70], [700, 152], [656, 70]], "#d2432f", `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`)}${line(700, 26, 700, 152, INK, 3)}${line(656, 70, 744, 70, INK, 3)}${found("dach", 240, 108, "Trapez")}${found("fenster", 172, 292, "Quadrat")}${found("tuer", 322, 362, "Rechteck")}${found("schild", 520, 272, "Raute")}${found("drachen", 512, 44, "Drachenviereck")}`,
};
const [QX, QY, QS] = [6, 372, 45];
const PLANKS = ["#5aa2e6", "#f0953a", "#59b982", "#b79be2"];
const quadLab: LabView = {
	render: (v) => {
		const points = quadPoints(v);
		const name = quadName(points);
		const p = points.map(({ x, y }): Point => [QX + x * QS, QY - y * QS]);
		const side = (i: number): GridPoint => {
			const [a, b] = [points[i], points[(i + 1) % 4]];
			return { x: b.x - a.x, y: b.y - a.y };
		};
		const sides = [0, 1, 2, 3].map(side);
		// Compared as squares, so that equal really means equal.
		const long = sides.map((s) => s.x ** 2 + s.y ** 2);
		const lengths = [...new Set(long)];
		const parallel = [0, 1].filter((i) => sides[i].x * sides[i + 2].y === sides[i].y * sides[i + 2].x).length;
		const bad = name.startsWith("kein");
		const right = (i: number): string => {
			const [s, t] = [sides[(i + 3) % 4], sides[i]];
			if (bad || s.x * t.x + s.y * t.y) return "";
			const unit = (q: GridPoint, sign: number): Point => {
				const l = Math.hypot(q.x, q.y);
				return [(q.x / l) * 28 * sign, (-q.y / l) * 28 * sign];
			};
			const [m, n] = [unit(s, -1), unit(t, 1)];
			const [x, y] = p[i];
			return stroke(`M${r1(x + m[0])} ${r1(y + m[1])}L${r1(x + m[0] + n[0])} ${r1(y + m[1] + n[1])}L${r1(x + n[0])} ${r1(y + n[1])}`, GREEN, 5);
		};
		const middle = [(p[0][0] + p[1][0] + p[2][0] + p[3][0]) / 4, (p[0][1] + p[1][1] + p[2][1] + p[3][1]) / 4];
		const tags = p.map(([x, y], i) => {
			const l = Math.hypot(x - middle[0], y - middle[1]) || 1;
			return text(Math.min(520, Math.max(22, x + ((x - middle[0]) / l) * 36)), Math.min(382, Math.max(24, y + ((y - middle[1]) / l) * 36)), "ABCD"[i], 38);
		});
		const words = name.length > 14 ? [name.slice(0, name.lastIndexOf(" ")), "Viereck"] : [name];
		return drawing(
			`Viereck mit den Ecken ${points.map(({ x, y }, i) => `${"ABCD"[i]}(${x}|${y})`).join(", ")}: ${name}`,
			`${desk()}${squared(6, 10, 528, 380, QS)}${shape(p, "#fff", 'opacity=".7"')}${[0, 1, 2, 3].map(right).join("")}${frame(p, long.map((n) => PLANKS[lengths.indexOf(n)]), 13)}${tags.join("")}${panel([...words.map((w): [string, string, number] => [w, bad ? RED : BLUE, w.length > 10 ? 35 : 44]), ["parallel:", INK, 36], [["keine", "1 Paar", "2 Paare"][parallel], "#a8480c", 40]], 666, 250)}${grip("B", p[1][0], p[1][1], "Ecke B")}${grip("C", p[2][0], p[2][1], "Ecke C", TWO)}${grip("D", p[3][0], p[3][1], "Ecke D", "#33b38f")}`,
		);
	},
	handles: {
		B: { x: "bx", drag: (p) => ({ bx: (p.x - QX) / QS }) },
		C: { x: "cx", y: "cy", drag: (p) => ({ cx: (p.x - QX) / QS, cy: (QY - p.y) / QS }) },
		D: { x: "dx", y: "dy", drag: (p) => ({ dx: (p.x - QX) / QS, dy: (QY - p.y) / QS }) },
	},
};

/* ---------- 2.9 The frame that tilts ---------- */
const TILT = [90, 70, 50];
const tilting = (now: number): string => {
	const top = polar(0, 0, 210, TILT[now]);
	const [x, y] = [84, 340];
	const four: Point[] = [[x, y], [x + 210, y], [x + 210 + top.x, y + top.y], [x + top.x, y + top.y]];
	return `${sky()}${skyline(330)}${lawn(330)}${shape(four, "#fff", 'opacity=".45"')}${now ? "" : stroke(`M${x + 44} ${y}v-44h-44`, GREEN, 6)}${frame(four)}${plate(630, 60, now ? "Raute" : "Quadrat", AMBER, INK, 52)}${plate(650, 268, "4 gleiche Seiten", "#d3ecd6", INK, 37)}${plate(now ? 612 : 650, 332, now ? "kein rechter Winkel" : "4 rechte Winkel", now ? "#ffe1dc" : "#d3ecd6", INK, now ? 35 : 37)}`;
};
/** Every name lies inside the names that hold for it as well. */
const family = (): string =>
	`${box(0, 0, 800, 400, "#dfe8ee")}${box(20, 14, 760, 372, "#fde3c8", 26, `stroke="${INK}" stroke-width="4"`)}${text(400, 46, "Trapez", 44)}${box(60, 80, 680, 290, "#d5e6f8", 24, `stroke="${INK}" stroke-width="4"`)}${text(400, 112, "Parallelogramm", 44)}<rect x="96" y="148" width="410" height="200" rx="22" fill="#d3ecd6" stroke="${GREEN}" stroke-width="5"/><rect x="294" y="148" width="410" height="200" rx="22" fill="#ffe08a" fill-opacity=".75" stroke="#b9780c" stroke-width="5"/>${text(194, 250, "Rechteck", 38)}${text(606, 250, "Raute", 42)}${text(400, 250, "Quadrat", 44, RED)}`;
const twins = (): string =>
	`${box(0, 0, 800, 400, "#f4ecd9")}${box(110, 110, 200, 200, "#9cc9ec")}${box(310, 110, 200, 200, "#c4e0f5")}${line(310, 110, 310, 310, "#54606c", 6, 'stroke-dasharray="14 11"')}${stroke("M110 110H510V310H110Z", BLUE, 10)}${text(210, 78, "5 cm", 42)}${text(410, 78, "5 cm", 42)}${rimmed(60, 210, "5 cm", 40)}${rimmed(564, 210, "5 cm", 40)}${text(210, 344, "5 cm", 42)}${text(410, 344, "5 cm", 42)}${plate(690, 90, "6 · 5 cm", AMBER, INK, 44)}${plate(690, 160, "= 30 cm", AMBER, INK, 44)}`;
export const tiltPicture: Picture = {
	label: "Ein Rahmen aus vier gleich langen Latten kippt zur Seite",
	art: (look) => (look === "3" ? family() : look === "4" ? twins() : tilting(Number(look))),
};

export const VIEWS_2B: Record<string, LabView> = {
	locus,
	angle,
	"quad-lab": quadLab,
};
