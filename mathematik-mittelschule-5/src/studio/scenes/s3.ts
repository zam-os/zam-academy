// Learning area 3: the architect's plan. White and coloured lines on blue
// paper, and the fences, bridges and tents that are built from them.
import type { LabView } from "../../lab/view";
import { figure } from "../people";
import { blueprint, house, lawn, sky, tree } from "./city";
import {
	AMBER,
	box,
	BLUE,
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

} from "./ink";
import { at, move, type Picture, since, when } from "./picture";

/* Bright enough for the blue paper. */
const [FIRST, SECOND, THIRD] = ["#ffd166", "#7fe3c4", "#ffb38a"];
const polar = (x: number, y: number, r: number, angle: number) => ({
	x: x + r * Math.cos((angle * Math.PI) / 180),
	y: y - r * Math.sin((angle * Math.PI) / 180),
});
const degreesAt = (p: { x: number; y: number }, x: number, y: number): number =>
	(Math.atan2(y - p.y, p.x - x) * 180) / Math.PI;
/** Facts beside the plan, one below the other. */
const panel = (rows: [value: string, colour: string, size?: number][], x = 668, w = 244, y0 = 200): string => {
	const step = 58;
	const h = rows.length * step + 34;
	return `${box(x - w / 2, y0 - h / 2, w, h, PAPER, 14)}${rows.map(([value, colour, size = 40], i) => text(x, y0 - h / 2 + 46 + i * step, value, size, colour)).join("")}`;
};

/* ---------- 3.1 Three kinds of lines ---------- */
const [CELL, OX, OY] = [54, 64, 362];
const px = (x: number): number => OX + x * CELL;
const py = (y: number): number => OY - y * CELL;
const NOTATION = ["[AB]", "[AB", "AB"];
const KINDS = ["Strecke", "Halbgerade", "Gerade"];
const lineKinds: LabView = {
	render: (v) => {
		const [a, b] = [
			{ x: px(v.ax), y: py(v.ay) },
			{ x: px(v.bx), y: py(v.by) },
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
export const harbourPicture: Picture = {
	label: "Ein Hafen am Abend mit Leuchtturm, Steg und Schienen",
	art: `<defs><linearGradient id="dusk" x2="0" y2="1"><stop stop-color="#233a67"/><stop offset="1" stop-color="#7a86b4"/></linearGradient></defs>${box(0, 0, 800, 400, "url(#dusk)")}${times(22, (i) => dot((i * 173) % 800, (i * 47) % 150, 2, "#fff", 'opacity=".8"'))}${box(0, 230, 800, 110, "#2d5f8f")}<path d="M0 236H230Q200 300 150 340H0Z" fill="#6f7d58"/><path d="M800 236H640Q650 300 690 340H800Z" fill="#6f7d58"/>${when("2 3", `<path d="M128 62L800 10V150Z" fill="#ffe08a" opacity=".45"/>`)}${at(110, 252, lighthouse)}${stroke("M210 268V320M400 268V320M660 268V320", "#6b4a2a", 9)}${line(210, 268, 660, 268, "#c99a66", 13)}${box(0, 340, 800, 60, "#a08f78")}${times(20, (i) => box(8 + i * 41, 348, 16, 44, "#6d5a45", 2))}${line(0, 358, 800, 358, "#e4e8ec", 6)}${line(0, 382, 800, 382, "#e4e8ec", 6)}${when("1", `${line(210, 268, 660, 268, FIRST, 11)}${dot(210, 268, 15, RED, 'stroke="#fff" stroke-width="4"')}${dot(660, 268, 15, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(210, 218, "A", 44, INK)}${rimmed(660, 218, "B", 44, INK)}${plate(430, 60, "Strecke [AB]", PAPER, INK, 48)}`)}${when("2", `${line(110, 78, 800, 80, FIRST, 9)}${dot(110, 78, 15, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(60, 60, "A", 44, INK)}${plate(480, 152, "Halbgerade [AB", PAPER, INK, 48)}${dot(330, 79, 12, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(330, 32, "B", 44, INK)}`)}${when("3", `${line(-10, 358, 810, 358, FIRST, 10)}${plate(430, 60, "Gerade AB", PAPER, INK, 48)}${dot(260, 358, 13, RED, 'stroke="#fff" stroke-width="4"')}${dot(560, 358, 13, RED, 'stroke="#fff" stroke-width="4"')}${rimmed(260, 308, "A", 44, INK)}${rimmed(560, 308, "B", 44, INK)}`)}`,
};

/* ---------- 3.2 How lines lie to each other ---------- */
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

/* ---------- 3.3 Around the rectangle ---------- */
const STEP = 27;
const perimeter: LabView = {
	render: (v) => {
		const [x, y, w, h] = [70, 356 - v.b * STEP, v.a * STEP, v.b * STEP];
		return drawing(
			`Plan mit einem Rechteck, ${v.a} Zentimeter lang und ${v.b} Zentimeter breit, Umfang ${2 * (v.a + v.b)} Zentimeter`,
			`${blueprint(STEP, 70 % STEP, 356 % STEP)}${box(x, y, w, h, "#fff", 0, 'opacity=".12"')}${stroke(`M${x} ${y}h${w}M${x} ${y + h}h${w}`, FIRST, 10)}${stroke(`M${x} ${y}v${h}M${x + w} ${y}v${h}`, SECOND, 10)}${rimmed(x + w / 2, 382, `${v.a}`, 38, FIRST, "middle", "#1d4f82")}${rimmed(38, y + h / 2, `${v.b}`, 38, SECOND, "middle", "#1d4f82")}${panel([["Umfang", INK, 40], [`2 · (${v.a} + ${v.b})`, BLUE, 40], [`= ${2 * (v.a + v.b)} cm`, GREEN, 48]], 640, 290, 200)}${grip("ecke", x + w, y, "Ecke des Rechtecks")}`,
		);
	},
	handles: {
		ecke: {
			x: "a",
			y: "b",
			drag: (p) => ({ a: (p.x - 70) / STEP, b: (356 - p.y) / STEP }),
		},
	},
};
const post = (x: number, y: number): string =>
	`${box(x - 6, y - 38, 12, 42, "#8a5a34", 4)}`;
const goat = (): string =>
	`<path d="M-34-20q0-22 24-22H24q14 0 14 16V-14H26V4H18V-12H-18V4H-26V-12Q-34-14-34-20Z" fill="#fffdf6" stroke="${INK}" stroke-width="3"/><path d="M-30-34L-52-44-60-30-40-20Z" fill="#fffdf6" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-44-44q-2-14 8-18" fill="none" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/>${dot(-48, -36, 3, INK)}`;
const railing = (x1: number, y1: number, x2: number, y2: number, colour: string): string =>
	x1 === x2
		? `${line(x1 - 6, y1 - 20, x2 - 6, y2 - 20, colour, 8)}${line(x1 + 8, y1 - 20, x2 + 8, y2 - 20, colour, 8)}`
		: `${line(x1, y1 - 24, x2, y2 - 24, colour, 9)}${line(x1, y1 - 8, x2, y2 - 8, colour, 7)}`;
export const goatPicture: Picture = {
	label: "Eine Wiese für Ziegen, 6 Meter lang und 3 Meter breit, bekommt einen Zaun",
	art: `${box(0, 0, 800, 400, "#9bcb8a")}${times(16, (i) => stroke(`M${30 + ((i * 197) % 740)} ${40 + ((i * 71) % 320)}l6-14 6 14`, "#6fa75f", 4))}${box(190, 110, 420, 210, "#b7dba2")}${at(330, 236, goat(), 1.15)}${at(500, 268, goat(), 0.95)}${since(1, railing(190, 320, 610, 320, "#c2382a"))}${since(2, railing(610, 320, 610, 110, "#2563a8"))}${since(3, railing(610, 110, 190, 110, "#c2382a"))}${since(4, railing(190, 110, 190, 320, "#2563a8"))}${times(7, (i) => `${post(190 + i * 70, 110)}${post(190 + i * 70, 320)}`)}${times(2, (i) => `${post(190, 180 + i * 70)}${post(610, 180 + i * 70)}`)}${rimmed(400, 356, "6 m", 40)}${rimmed(662, 214, "3 m", 40)}${["", "6 m", "6 + 3 = 9 m", "9 + 6 = 15 m", "15 + 3 = 18 m"].map((value, i) => (i ? when(String(i), plate(400, 38, value, PAPER, INK, 48)) : "")).join("")}${move("0:190,316 1:610,316 2:610,110 3:190,110 4:190,316", at(0, 0, figure("deniz"), 0.5))}`,
};

/* ---------- 3.4 The corner that is missing ---------- */
const M = 32;
const plot = (v: Record<string, number>) => {
	const [x0, y0] = [60, 366];
	const [w, h, cw, ch] = [v.w * M, v.h * M, v.cw * M, v.ch * M];
	const notched = v.cw > 0 && v.ch > 0;
	const points: [number, number][] = notched
		? [[x0, y0], [x0 + w, y0], [x0 + w, y0 - h + ch], [x0 + w - cw, y0 - h + ch], [x0 + w - cw, y0 - h], [x0, y0 - h]]
		: [[x0, y0], [x0 + w, y0], [x0 + w, y0 - h], [x0, y0 - h]];
	return { x0, y0, w, h, points };
};
const polygonPerimeter: LabView = {
	render: (v) => {
		const { x0, y0, w, h, points } = plot(v);
		const around = 2 * (v.w + v.h);
		const gate = v.t ? `${line(x0 + M / 2, y0, x0 + M / 2 + v.t * M, y0, "#b7dba2", 16)}${stroke(`M${x0 + M / 2} ${y0}h${v.t * M}`, "#fff", 9)}${stroke(`M${x0 + M / 2} ${y0}h${v.t * M}`, RED, 9, 'stroke-dasharray="14 18"')}` : "";
		const posts = points
			.flatMap(([x, y], i) => {
				const [nx, ny] = points[(i + 1) % points.length];
				const n = Math.round((Math.abs(nx - x) + Math.abs(ny - y)) / M);
				return Array.from({ length: n }, (_, k) => dot(x + ((nx - x) * k) / n, y + ((ny - y) * k) / n, 6, "#6b4425"));
			})
			.join("");
		return drawing(
			`Grundstück ${v.w} mal ${v.h} Meter mit Zaun, Umfang ${around} Meter, Zaun ${around - v.t} Meter`,
			`${box(0, 0, 800, 400, "#8fc47e")}${v.cw && v.ch ? box(x0 + w - v.cw * M, y0 - h, v.cw * M, v.ch * M, "none", 0, 'stroke="#fff" stroke-width="5" stroke-dasharray="10 10"') : ""}${shape(points, "#c4e2b0")}${at(x0 + w / 2 - 20, y0 - h * 0.3, goat(), Math.min(1, v.h / 5))}${shape(points, "none", `stroke="#a8713f" stroke-width="9" stroke-linejoin="round"`)}${gate}${posts}${panel([["Umfang", INK, 38], [`${around} m`, BLUE, 46], ["Tor", INK, 38], [`− ${v.t} m`, RED, 42], ["Zaun", INK, 38], [`${around - v.t} m`, GREEN, 46]], 676, 212)}${grip("w", x0 + w, y0, "Länge")}${grip("h", x0, y0 - h, "Breite", "#33b38f")}`,
		);
	},
	handles: {
		w: { x: "w", drag: (p) => ({ w: (p.x - 60) / M }) },
		h: { y: "h", drag: (p) => ({ h: (366 - p.y) / M }) },
	},
};
export const notchPicture: Picture = {
	label: "Ein Rechteck, aus dem eine Ecke herausgeschnitten wird",
	art: `${blueprint(40)}${when("0", box(160, 80, 400, 240, "#fff", 0, 'opacity=".16"'))}${since(1, `<path d="M160 80H400V160H560V320H160Z" fill="#fff" opacity=".16"/>`)}${since(1, `<path d="M400 80H560V160" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>`)}${stroke("M400 80H160V320H560V160", "#fff", 9)}${move("0:0,0 2:0,80", line(400, 80, 560, 80, FIRST, 11))}${move("0:0,0 2:-160,0", line(560, 80, 560, 160, SECOND, 11))}${rimmed(360, 356, "10 m", 40, "#fff", "middle", "#1d4f82")}${rimmed(108, 200, "6 m", 40, "#fff", "middle", "#1d4f82")}${when("0", plate(400, 36, "Umfang: 32 m", PAPER, INK, 46))}${when("1", plate(400, 36, "Eine Ecke fehlt. Und jetzt?", AMBER, INK, 42))}${since(2, plate(400, 36, "Umfang: immer noch 32 m", PAPER, GREEN, 46))}`,
};

/* ---------- 3.5 First right, then up ---------- */
const [U, GX, GY] = [50, 96, 344];
const mapSheet = (): string =>
	`${box(0, 0, 800, 400, "#dfe9d3")}${box(GX, GY - 6 * U, 8 * U, 6 * U, "#f2eee0")}${stroke(`${times(9, (i) => `M${GX + i * U} ${GY}v${-6 * U}`)}${times(7, (i) => `M${GX} ${GY - i * U}h${8 * U}`)}`, "#c3b99e", 3)}${box(GX + 4 * U + 6, GY - 2 * U + 6, 2 * U - 12, U - 12, "#a9cf9a", 6)}${box(GX + 6, GY - 4 * U + 6, U - 12, U - 12, "#e3b79a", 4)}${box(GX + 6 * U + 6, GY - 5 * U + 6, U - 12, 2 * U - 12, "#a9cfe0", 6)}${stroke(`M${GX} ${GY + 14}V${GY - 6 * U - 22}M${GX - 14} ${GY}H${GX + 8 * U + 26}`, INK, 6)}${shape([[GX, GY - 6 * U - 34], [GX - 11, GY - 6 * U - 12], [GX + 11, GY - 6 * U - 12]], INK)}${shape([[GX + 8 * U + 38, GY], [GX + 8 * U + 16, GY - 11], [GX + 8 * U + 16, GY + 11]], INK)}${times(4, (i) => text(GX + (i + 1) * 2 * U, GY + 30, String((i + 1) * 2), 36))}${times(3, (i) => text(GX - 30, GY - (i + 1) * 2 * U, String((i + 1) * 2), 36))}${text(GX - 28, GY + 30, "O", 38, RED)}`;
const route = (x: number, y: number): string =>
	`${line(GX, GY, GX + x * U, GY, BLUE, 11)}${line(GX + x * U, GY, GX + x * U, GY - y * U, TWO, 11)}`;
const firstQuadrant: LabView = {
	render: (v) =>
		drawing(
			`Stadtplan mit dem Punkt P(${v.x} | ${v.y})`,
			`${mapSheet()}${route(v.x, v.y)}${panel([[`P(${v.x} | ${v.y})`, INK, 50], [`rechts ${v.x}`, BLUE, 42], [`hoch ${v.y}`, "#a8480c", 42]], 670, 230, 190)}${grip("P", GX + v.x * U, GY - v.y * U, "Punkt P")}`,
		),
	handles: {
		P: {
			x: "x",
			y: "y",
			drag: (p) => ({ x: (p.x - GX) / U, y: (GY - p.y) / U }),
		},
	},
};
const chest = `${box(-28, -20, 56, 34, "#a8713f", 4)}<path d="M-28-18Q-28-40 0-40T28-18Z" fill="#c98f4a"/>${box(-28, -20, 56, 6, "#6b4425")}${box(-7, -24, 14, 16, AMBER, 3)}`;
export const treasurePicture: Picture = {
	label: "Ein Stadtplan mit Kästchen, der Weg zum Schatz",
	art: `${mapSheet()}${since(1, line(GX, GY, GX + 3 * U, GY, BLUE, 11))}${since(2, line(GX + 3 * U, GY, GX + 3 * U, GY - 5 * U, TWO, 11))}${when("0 1", rimmed(GX + 3 * U, GY - 5 * U, "?", 60, VIOLET))}${since(2, at(GX + 3 * U, GY - 5 * U + 8, chest))}${when("0", plate(664, 100, "Schatz: (3 | 5)", PAPER, INK, 36))}${when("1", plate(670, 100, "3 nach rechts", "#d5e6f8", BLUE, 36))}${since(2, plate(676, 100, "5 nach oben", "#fde3c8", "#a8480c", 36))}${at(670, 372, figure("deniz", { right: [-20, -110, -58, -120], glance: -2 }), 1)}${move(`0:${GX},${GY} 1:${GX + 3 * U},${GY} 2:${GX + 3 * U},${GY - 4 * U}`, dot(0, 0, 18, AMBER, `stroke="${INK}" stroke-width="4"`))}`,
};

/* ---------- 3.6 The arm of the crane ---------- */
const [VX, VY] = [400, 340];
const angleKind = (a: number): [string, string] =>
	a < 90 ? ["spitz", "#4c9fe0"] : a === 90 ? ["recht", "#3fae6a"] : a < 180 ? ["stumpf", "#f0953a"] : ["gestreckt", "#a77fd6"];
const arm = (opening: number): string => {
	const v = { a: opening };
		const [name, colour] = angleKind(v.a);
		const end = polar(VX, VY, 262, v.a);
		const arc = polar(VX, VY, 150, v.a);
		const boom = times(9, (i) => {
			const [p, q] = [polar(VX, VY, 26 + i * 26, v.a + (i % 2 ? 3 : -3) * (120 / (60 + i * 26))), polar(VX, VY, 52 + i * 26, v.a + (i % 2 ? -3 : 3) * (120 / (86 + i * 26)))];
			return `M${r1(p.x)} ${r1(p.y)}L${r1(q.x)} ${r1(q.y)}`;
		});
		return (
			`${sky("#a5d3ec", "#f1f8f4")}${box(0, VY + 14, 800, 46, "#b9a88c")}<path d="M${VX + 206} ${VY}A206 206 0 0 0 ${VX - 206} ${VY}Z" fill="#fffef9" opacity=".85" stroke="#8a97a5" stroke-width="3"/>${stroke(times(19, (i) => { const [p, q] = [polar(VX, VY, 206, i * 10), polar(VX, VY, i % 9 ? 190 : 176, i * 10)]; return `M${r1(p.x)} ${r1(p.y)}L${r1(q.x)} ${r1(q.y)}`; }), "#54606c", 4)}<path d="M${VX} ${VY}L${VX + 150} ${VY}A150 150 0 0 0 ${r1(arc.x)} ${r1(arc.y)}Z" fill="${colour}" opacity=".55"/>${v.a === 90 ? `${stroke(`M${VX + 40} ${VY}v-40h-40`, INK, 5)}${dot(VX + 20, VY - 20, 5, INK)}` : ""}${[45, 135].map((a) => { const p = polar(VX, VY, 238, a); return Math.abs(v.a - a) < 12 ? "" : rimmed(p.x, p.y, `${a}°`, 36, "#54606c"); }).join("")}${line(VX, VY, VX + 330, VY, INK, 12)}${line(VX, VY, end.x, end.y, "#f0a020", 26)}${stroke(boom, "#fff3d0", 5)}${dot(VX, VY, 20, INK)}${dot(VX, VY, 8, PAPER)}${plate(116, 60, `${v.a}°`, PAPER, INK, 64)}${plate(670, 60, name, colour, INK, 46)}${rimmed(400, 380, "Scheitel", 36)}${rimmed(660, 380, "1. Schenkel", 36)}`
		);
};
export const armPicture: Picture = {
	label: "Ein Kran öffnet seinen Arm auf 120 Grad",
	art: arm(120),
};
const angle180: LabView = {
	render: (v) => {
		const end = polar(VX, VY, 262, v.a);
		return drawing(
			`Kranarm, um ${v.a} Grad geöffnet: ${angleKind(v.a)[0]}er Winkel`,
			`${arm(v.a)}${grip("a", end.x, end.y, "Zweiter Schenkel")}`,
		);
	},
	handles: {
		a: {
			x: "a",
			drag: (p) => {
				const a = degreesAt(p, VX, VY);
				return { a: a < -90 ? 180 : a };
			},
		},
	},
};

/* ---------- 3.7 The tent ---------- */
const T = 33;
const tent = (cx: number, base: number, side: number): { top: number; art: string } => {
	const half = (base * T) / 2;
	const top = 372 - Math.sqrt(side * side - (base * base) / 4) * T;
	const stripes = times(3, (i) => shape([[cx, top], [cx - half + ((i * 2 + 1) * 2 * half) / 7, 372], [cx - half + ((i * 2 + 2) * 2 * half) / 7, 372]], "#fff", 'opacity=".75"'));
	return { top, art: `${shape([[cx, top], [cx - half, 372], [cx + half, 372]], "#e0705a")}${stripes}<path d="M${cx - half * 0.2} 372Q${cx} ${372 - half * 0.9} ${cx + half * 0.2} 372Z" fill="#6b2f2a"/>` };
};
const pennants = (x1: number, y1: number, x2: number, y2: number, n: number, colour: string): string =>
	`${line(x1, y1, x2, y2, colour, 9)}${times(n, (i) => dot(x1 + ((x2 - x1) * (i + 0.5)) / n, y1 + ((y2 - y1) * (i + 0.5)) / n, 6, "#fff", `stroke="${colour}" stroke-width="4"`))}`;
const trianglePerimeter: LabView = {
	render: (v) => {
		const cx = 268;
		const half = (v.base * T) / 2;
		const { top, art } = tent(cx, v.base, v.side);
		return drawing(
			`Zelt mit der Basis ${v.base} und zwei schrägen Seiten von je ${v.side} Zentimetern, Umfang ${v.base + 2 * v.side} Zentimeter`,
			`${sky()}${box(0, 372, 800, 28, "#86c07a")}${art}${pennants(cx - half, 372, cx, top, v.side, BLUE)}${pennants(cx, top, cx + half, 372, v.side, BLUE)}${pennants(cx - half, 372, cx + half, 372, v.base, "#a8480c")}${rimmed(cx - half / 2 - 40, (372 + top) / 2 - 6, String(v.side), 42, BLUE)}${rimmed(cx + half / 2 + 40, (372 + top) / 2 - 6, String(v.side), 42, BLUE)}${rimmed(cx, 338, String(v.base), 42, "#a8480c")}${panel([["Umfang", INK, 40], [`${v.side} + ${v.side} + ${v.base}`, BLUE, 40], [`= ${v.base + 2 * v.side} cm`, GREEN, 48]], 646, 284, 200)}${grip("base", cx + half, 372, "Ende der Basis")}`,
		);
	},
	handles: { base: { x: "base", drag: (p) => ({ base: ((p.x - 268) * 2) / T }) } },
};
/* A triangle with sides 4, 5 and 6: the third is given in millimetres. */
const [TA, TB, TC] = [[130, 340], [634, 340], [445, 340 - 277.8]] as const;
export const tentPicture: Picture = {
	label: "Ein dreieckiges Segel, um das eine Lichterkette gelegt wird",
	art: `${sky("#6f9fd0", "#f6e3c4")}${lawn(352)}${at(728, 368, tree(1.3))}${at(60, 368, house(90, 60))}${shape([[...TA], [...TB], [...TC]], "#f5d27a", `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)}${since(1, pennants(...TA, ...TB, 12, RED))}${since(2, pennants(...TB, ...TC, 8, BLUE))}${since(3, pennants(...TC, ...TA, 10, GREEN))}${rimmed(382, 306, "6 cm", 40)}${rimmed(606, 190, "4 cm", 40)}${rimmed(214, 190, "50 mm", 40)}${when("1", plate(400, 34, "6 cm", PAPER, INK, 46))}${when("2", plate(400, 34, "6 + 4 = 10 cm", PAPER, INK, 46))}${when("3", plate(400, 34, "50 mm = 5 cm: 10 + 5 = 15 cm", PAPER, INK, 40))}`,
};

export const VIEWS_3: Record<string, LabView> = {
	"line-kinds": lineKinds,
	"line-relations": lineRelations,
	perimeter,
	"polygon-perimeter": polygonPerimeter,
	"first-quadrant": firstQuadrant,
	"angle-180": angle180,
	"triangle-perimeter": trianglePerimeter,
};
