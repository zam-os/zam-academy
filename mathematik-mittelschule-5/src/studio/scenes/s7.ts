// Learning area 7: the mystery box on the scales, and a bed with one side
// missing.
import type { LabView } from "../../lab/view";
import { figure } from "../people";
import { sky } from "./city";
import {
	AMBER,
	BLUE,
	box,
	clampTo,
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
	text,
	times,
	VIOLET,
} from "./ink";
import { at, type Picture, since, when } from "./picture";

/* ---------- 7.1 Scales ---------- */
const gift = (label: string, w = 92): string =>
	`${box(-w / 2, -w * 0.84, w, w * 0.84, VIOLET, 7)}${box(-w / 2 - 5, -w * 0.96, w + 10, w * 0.24, "#8f63c4", 5)}${text(0, -w * 0.36, label, Math.max(35, w * 0.52), "#fff")}`;
const marbles = (n: number, colour: string, wide = 6): string =>
	times(n, (i) => dot(((i % wide) - (Math.min(wide, n) - 1) / 2) * 25, -13 - Math.floor(i / wide) * 24, 11.5, colour, `stroke="${INK}" stroke-width="2.5"`));
/** Both pans hang from the beam; `tilt` > 0 pulls the left one down. */
const scales = (tilt: number, left: string, right: string, signs = ["", ""]): string => {
	const t = clampTo(tilt, -1, 1) * 34;
	const pan = (x: number, y: number, load: string, sign: string) =>
		`${line(x, y - 170, x, y - 96, "#6b7480", 4)}${stroke(`M${x} ${y - 96}L${x - 128} ${y}M${x} ${y - 96}L${x + 128} ${y}`, "#6b7480", 4)}${at(x, y, load)}<path d="M${x - 142} ${y}h284q-20 34-142 34t-142-34Z" fill="#c9a24b" stroke="${INK}" stroke-width="4"/>${sign ? text(x, y + 16, sign, 35) : ""}`;
	return `${sky("#e7dcf2", "#fbf6ea")}${box(0, 372, 800, 28, "#a8713f")}${box(390, 104, 20, 250, "#8a94a0", 4)}${shape([[330, 372], [470, 372], [440, 344], [360, 344]], "#5f6f80")}${line(200, 116 + t, 600, 116 - t, "#5f6f80", 14)}${dot(400, 116, 17, AMBER, `stroke="${INK}" stroke-width="4"`)}${pan(200, 286 + t, left, signs[0])}${pan(600, 286 - t, right, signs[1])}`;
};
const equation: LabView = {
	render: (v) => {
		const value = v.mode ? v.a * v.x : v.x + v.a;
		const equal = value === 24;
		const w = v.mode ? Math.min(84, 250 / Math.min(v.a, 6)) : 84;
		const per = Math.min(6, v.a);
		const left = v.mode
			? times(v.a, (i) => {
					const row = Math.floor(i / per);
					const inRow = Math.min(per, v.a - row * per);
					return at(((i % per) - (inRow - 1) / 2) * w, -row * w * 0.98, gift("x", w * 0.9));
				})
			: `${at(-74, 0, gift("x", 88))}${at(56, 0, marbles(v.a, "#f3a45f", 4))}`;
		const sum = v.mode ? `${v.a} · ${v.x} = ${value}` : `${v.x} + ${v.a} = ${value}`;
		return drawing(
			`Waage: links ${sum}, rechts 24, ${equal ? "im Gleichgewicht" : value > 24 ? "links zu schwer" : "links zu leicht"}`,
			`${scales((value - 24) / 14, left, at(0, 0, marbles(24, "#7fc18e", 8)), [String(value), "24"])}${plate(210, 42, `x = ${v.x}`, "#e6dbf5", VIOLET, 46)}${plate(560, 42, `${sum}`, equal ? "#d9efdd" : PAPER, equal ? GREEN : INK, 46)}`,
		);
	},
};
export const balancePicture: Picture = {
	label: "Eine Waage: links eine Kiste und 7 Kugeln, rechts 19 Kugeln",
	art: `${when("0 3", scales(0, `${at(-70, 0, gift("x", 96))}${at(62, 0, marbles(7, "#f3a45f", 4))}`, marbles(19, "#7fc18e", 8)))}${when("1", scales(0, at(0, 0, gift("x", 96)), marbles(12, "#7fc18e", 6)))}${when("2", scales(0, marbles(12, "#b08ad8", 6), marbles(12, "#7fc18e", 6)))}${when("0", plate(400, 42, "x + 7 = 19", PAPER, INK, 54))}${when("1", plate(400, 42, "19 − 7 = 12", PAPER, "#a8480c", 54))}${when("2", plate(400, 42, "x = 12", "#e6dbf5", VIOLET, 54))}${when("3", plate(400, 42, "Probe: 12 + 7 = 19", "#d9efdd", GREEN, 50))}`,
};

/* ---------- 7.2 A bed in the greenhouse ---------- */
const sprout = (x: number, y: number, s = 1): string =>
	`<path d="M${r1(x)} ${r1(y + 9 * s)}v${r1(-10 * s)}M${r1(x)} ${r1(y)}q${r1(-11 * s)} ${r1(-1 * s)} ${r1(-10 * s)} ${r1(-10 * s)}q${r1(10 * s)} 0 ${r1(10 * s)} ${r1(10 * s)}q0 ${r1(-10 * s)} ${r1(10 * s)} ${r1(-10 * s)}q${r1(1 * s)} ${r1(9 * s)} ${r1(-10 * s)} ${r1(10 * s)}" fill="#6cb35c" stroke="#3f7d3a" stroke-width="${r1(3 * s)}" stroke-linejoin="round"/>`;
const glass = (): string =>
	`${box(0, 0, 800, 400, "#d6ece6")}${stroke(`${times(9, (i) => `M${i * 100} 0V400`)}M0 90H800`, "#bcdcd3", 5)}`;
const G = 31;
const [HX, HY] = [66, 352];
const inverseRectangle: LabView = {
	render: (v) =>
		drawing(
			`Beet, ${v.a} Zentimeter lang und ${v.b} Zentimeter breit: Fläche ${v.a * v.b} Quadratzentimeter, Umfang ${2 * (v.a + v.b)} Zentimeter`,
			`${glass()}${times(v.b, (r) => part(`b${r}-${v.a}`, times(v.a, (c) => `${box(HX + c * G + 1, HY - (r + 1) * G + 1, G - 2, G - 2, "#9b6b43", 3)}${sprout(HX + (c + 0.5) * G, HY - (r + 0.5) * G + 3, 0.9)}`)))}${box(HX, HY - v.b * G, v.a * G, v.b * G, "none", 3, `stroke="#5f3d1f" stroke-width="7"`)}${rimmed(HX + (v.a * G) / 2, 380, String(v.a), 38, BLUE)}${rimmed(32, HY - (v.b * G) / 2, String(v.b), 38, "#a8480c")}${box(478, 76, 306, 248, PAPER, 14, 'stroke="#23303f" stroke-opacity=".2" stroke-width="3"')}${text(631, 112, `A = ${v.a} · ${v.b}`, 40, INK)}${text(631, 164, `= ${v.a * v.b} cm²`, 46, GREEN)}${line(510, 196, 752, 196, "#c9d3db", 4)}${text(631, 232, `U = 2 · (${v.a} + ${v.b})`, 38, INK)}${text(631, 284, `= ${2 * (v.a + v.b)} cm`, 46, VIOLET)}${grip("ecke", HX + v.a * G, HY - v.b * G, "Ecke des Beets")}`,
		),
	handles: {
		ecke: { x: "a", y: "b", drag: (p) => ({ a: (p.x - HX) / G, b: (HY - p.y) / G }) },
	},
};
export const bedPicture: Picture = {
	label: "Ein Beet im Gewächshaus, 6 Meter lang, die Breite ist unbekannt",
	art: `${glass()}${times(4, (r) => since(r + 1, times(6, (c) => `${box(152 + c * 62, 278 - r * 62, 58, 58, "#9b6b43", 5)}${sprout(181 + c * 62, 310 - r * 62, 1.7)}`)))}${when("0", box(150, 90, 372, 248, "none", 5, 'stroke="#8a7a5c" stroke-width="5" stroke-dasharray="12 12"'))}${line(150, 344, 522, 344, INK, 8)}${rimmed(336, 374, "6 m", 40, BLUE)}${when("0 1 2 3", rimmed(102, 214, "?", 60, RED))}${when("4", rimmed(98, 214, "4 m", 40, "#a8480c"))}${["Gesucht: 24 m²", "6 · 1 = 6", "6 · 2 = 12", "6 · 3 = 18", "6 · 4 = 24"].map((value, i) => when(String(i), plate(336, 44, value, i === 4 ? "#d9efdd" : PAPER, i === 4 ? GREEN : INK, 48))).join("")}${at(660, 384, figure("ida", { right: [-22, -112, -60, -128], glance: -2 }), 1.1)}`,
};

export const VIEWS_7: Record<string, LabView> = {
	equation,
	"inverse-rectangle": inverseRectangle,
};
