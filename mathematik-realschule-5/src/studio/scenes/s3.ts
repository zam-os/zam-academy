// Learning area 3, first part: the architect's plan. White and coloured lines
// on blue paper, and the harbour and the road they are found in.
import type { LabView } from "../../lab/view";
import { blueprint } from "./city";
import {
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
	RED,
	rimmed,
	stroke,
	text,
	times,
	TWO,
} from "./ink";
import { at, type Picture, when } from "./picture";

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

export const VIEWS_3: Record<string, LabView> = {
	"line-kinds": lineKinds,
	"line-relations": lineRelations,
};
