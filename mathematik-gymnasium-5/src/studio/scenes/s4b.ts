// Learning area 4.2 and 4.3: a tiled floor, squares seen from above, a fence for
// the goats, a lake on squares, a pool with a missing corner, a parcel that
// opens, a block to paint and a die to fold in your head.
import { LAKE, LAKE_AREA } from "../../lab/data";
import type { LabView, Pt } from "../../lab/view";
import { AREA, boxSurface, NET_PATTERNS, oppositeFace, stackSurface } from "../../models";
import { figure } from "../people";
import { blueprint, desk, house, squared, tree } from "./city";
import { boxFlaps, type Flap, folded, pips } from "./fold";
import {
	AMBER,
	BLUE,
	box,
	cross,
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
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import { FIRST, panel, type Point, SECOND } from "./s2";
import { cityMap, stairs } from "./s4";

const paving = (): string =>
	`${box(0, 0, 800, 400, "#e9e2d2")}${stroke(`${times(11, (i) => `M0 ${i * 40}h800`)}${times(21, (i) => `M${i * 40} 0v400`)}`, "#dcd2bd", 3)}`;

/* ---------- 4.8 Rows of squares ---------- */
const S = 27;
const [FX, FY] = [66, 356];
const areaRect: LabView = {
	render: (v) =>
		drawing(
			`Boden aus ${v.b === 1 ? "einer Reihe" : `${v.b} Reihen`} mit je ${v.a} ${v.a === 1 ? "Quadrat" : "Quadraten"}, zusammen ${v.a * v.b}`,
			`${paving()}${times(v.b, (r) => part(`r${r}-${v.a}`, times(v.a, (c) => box(FX + c * S + 1, FY - (r + 1) * S + 1, S - 2, S - 2, (r + c) % 2 ? "#e9a56b" : "#f4c392", 3))))}${box(FX, FY - v.b * S, v.a * S, v.b * S, "none", 0, `stroke="${INK}" stroke-width="5"`)}${rimmed(FX + (v.a * S) / 2, 380, String(v.a), 38, BLUE)}${rimmed(34, FY - (v.b * S) / 2, String(v.b), 38, "#a8480c")}${panel([[v.b === 1 ? "1 Reihe" : `${v.b} Reihen`, "#a8480c"], [`mit je ${v.a}`, BLUE], [`${v.a} · ${v.b}`, INK, 44], [`= ${v.a * v.b} cm²`, GREEN, 48]], 620, 280)}${grip("ecke", FX + v.a * S, FY - v.b * S, "Ecke des Rechtecks")}`,
		),
	handles: {
		ecke: { x: "a", y: "b", drag: (p) => ({ a: (p.x - FX) / S, b: (FY - p.y) / S }) },
	},
};
const tileRow = (y: number): string =>
	times(6, (c) => box(152 + c * 64, y + 2, 60, 60, c % 2 ? "#e9a56b" : "#f4c392", 5));
export const floorPicture: Picture = {
	label: "Ein Boden, 6 Meter lang und 4 Meter breit, wird Reihe für Reihe gefliest",
	art: `${paving()}${box(150, 88, 384, 256, "#cdbb9a")}${times(4, (i) => since(i + 1, tileRow(88 + (3 - i) * 64)))}${box(150, 88, 384, 256, "none", 4, `stroke="${INK}" stroke-width="7"`)}${rimmed(342, 372, "6 m", 40, BLUE)}${rimmed(106, 216, "4 m", 40, "#a8480c")}${when("2", plate(342, 42, "2 · 6 = 12", PAPER, INK, 48))}${when("4", plate(342, 42, "4 · 6 = 24", PAPER, GREEN, 48))}${at(668, 376, figure("ida", { right: [-22, -112, -60, -128], glance: -2 }), 1.05)}`,
};

/* ---------- 4.9 A hundred little squares, seven times over ---------- */
const FROM_ABOVE: [string, string, string, string, string][] = [
	["cm²", "mm²", "1 cm", "10 mm", "#f4c392"],
	["dm²", "cm²", "1 dm", "10 cm", "#f3b9a5"],
	["m²", "dm²", "1 m", "10 dm", "#a8cdf0"],
	["a", "m²", "10 m", "10 · 1 m", "#b7dba2"],
	["ha", "a", "100 m", "10 · 10 m", "#8fc98a"],
	["km²", "ha", "1 km", "10 · 100 m", "#cfe0b4"],
];
const hundred = (x: number, y: number, size: number, fill: string): string =>
	`${box(x, y, size, size, fill)}${box(x, y + size * 0.9, size / 10, size / 10, AMBER)}${stroke(`${times(9, (i) => `M${x + ((i + 1) * size) / 10} ${y}v${size}`)}${times(9, (i) => `M${x} ${y + ((i + 1) * size) / 10}h${size}`)}`, "#fff", 3.5)}${box(x, y, size, size, "none", 0, `stroke="${INK}" stroke-width="6"`)}`;
const SKIN = "#e3ab82";
const marked = (x: number, y: number, size: number): string =>
	box(x, y, size, size, AMBER, 0, `fill-opacity=".55" stroke="${INK}" stroke-width="4"`);
/** Something that is about as large as the unit. */
const LIKE: [string, () => string][] = [
	["ein Fingernagel", () => `<path d="M-46 92V-26Q-46-84 0-84T46-26V92Z" fill="${SKIN}"/><path d="M-28-8V-42Q-28-70 0-70T28-42V-8Q0 4-28-8Z" fill="#fbe6da"/>${marked(-25, -58, 50)}`],
	["eine Handfläche", () => `${times(4, (i) => box(-46 + i * 24, [-66, -86, -82, -58][i], 21, 100, SKIN, 10))}<path d="M-46 0H50V60Q50 92 18 92H-14Q-46 92-46 60Z" fill="${SKIN}"/><path d="M-40 60L-84 22" stroke="${SKIN}" stroke-width="26" stroke-linecap="round"/>${marked(-42, 6, 84)}`],
	["eine Tischplatte", () => `${marked(-20, -20, 112)}${at(-74, 94, figure("ida"), 1.05)}`],
	["ein kleiner Garten", () => `${box(-130, 78, 260, 16, "#8a7a5c")}${at(-70, 80, house(), 1)}${shape([[0, 78], [110, 78], [130, 24], [36, 24]], "#8fc98a", `stroke="${INK}" stroke-width="4"`)}${at(84, 58, tree(), 0.6)}`],
	["ein großer Sportplatz", () => `${box(-94, -94, 188, 188, "#8fc98a", 0, `stroke="${INK}" stroke-width="4"`)}${box(-94, -64, 188, 128, "#5fae62", 0, 'stroke="#fff" stroke-width="5"')}${line(0, -64, 0, 64, "#fff", 5)}${dot(0, 0, 24, "none", 'stroke="#fff" stroke-width="5"')}`],
	["ein Stadtviertel", () => cityMap(-118, -92, 236, 184)],
];
export const abovePicture: Picture = {
	label: "Ein Quadrat aus 100 kleinen Quadraten, vom Fingernagel bis zum Stadtviertel",
	art: (look) => {
		const n = Number(look);
		const [big, small, side, sides, tone] = FROM_ABOVE[n];
		const [name, icon] = LIKE[n];
		return `${box(0, 0, 800, 400, "#eef1e4")}${hundred(64, 68, 270, tone)}${rimmed(199, 370, `${side} = ${sides}`, 38)}${plate(199, 34, `1 ${big}`, PAPER, INK, 44)}${at(580, 126, icon())}${text(580, 258, name, 38)}${plate(590, 330, `1 ${big} = 100 ${small}`, "#d9efdd", GREEN, 44)}`;
	},
};

/* ---------- 4.10 Around the rectangle ---------- */
const STEP = 27;
const perimeter: LabView = {
	render: (v) => {
		const [x, y, w, h] = [70, 356 - v.b * STEP, v.a * STEP, v.b * STEP];
		return drawing(
			`Plan mit einem Rechteck, ${v.a} Zentimeter lang und ${v.b} Zentimeter breit, Umfang ${2 * (v.a + v.b)} Zentimeter, Flächeninhalt ${v.a * v.b} Quadratzentimeter`,
			`${blueprint(STEP, 70 % STEP, 356 % STEP)}${box(x, y, w, h, "#fff", 0, 'opacity=".12"')}${stroke(`M${x} ${y}h${w}M${x} ${y + h}h${w}`, FIRST, 10)}${stroke(`M${x} ${y}v${h}M${x + w} ${y}v${h}`, SECOND, 10)}${rimmed(x + w / 2, 382, `${v.a}`, 38, FIRST, "middle", "#1d4f82")}${rimmed(38, y + h / 2, `${v.b}`, 38, SECOND, "middle", "#1d4f82")}${panel([["Umfang", BLUE, 38], [`${2 * (v.a + v.b)} cm`, BLUE, 50], ["Flächeninhalt", "#a8480c", 36], [`${v.a * v.b} cm²`, "#a8480c", 50]], 640, 290, 200)}${grip("ecke", x + w, y, "Ecke des Rechtecks")}`,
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

/* ---------- 4.11 A lake on squares ---------- */
/** A closed line through the points without corners. */
const shore = (points: Pt[]): string => {
	const at_ = (i: number) => points[(i + points.length) % points.length];
	return `M${r1(points[0].x)} ${r1(points[0].y)}${points
		.map((p, i) => {
			const [before, next, after] = [at_(i - 1), at_(i + 1), at_(i + 2)];
			return `C${r1(p.x + (next.x - before.x) / 7)} ${r1(p.y + (next.y - before.y) / 7)} ${r1(next.x - (after.x - p.x) / 7)} ${r1(next.y - (after.y - p.y) / 7)} ${r1(next.x)} ${r1(next.y)}`;
		})
		.join("")}Z`;
};
const meadow = (unit: number, x0: number, y0: number, columns: number, rows: number): string =>
	`${box(0, 0, 800, 400, "#b7dba2")}${stroke(`${times(columns + 1, (i) => `M${x0 + i * unit} ${y0}v${rows * unit}`)}${times(rows + 1, (i) => `M${x0} ${y0 + i * unit}h${columns * unit}`)}`, "#fff", 2.5, 'opacity=".75"')}`;
/** Its corners in squares; the smooth shore covers about 20 of them. */
const POND: Pt[] = [[1.4, 2.2], [2.6, 1.1], [4.6, 1.3], [6.4, 0.7], [8.3, 1.5], [8.7, 3], [7.4, 3.9], [5.4, 3.7], [3.4, 4.3], [1.7, 3.6]].map(([x, y]) => ({ x: 40 + x * 52, y: 24 + y * 52 }));
const FITS: [x: number, y: number, w: number, h: number, words: string, tone: string][] = [
	[2.5, 1.5, 5, 2, "zu klein", "#ffe1dc"],
	[1.6, 1, 7, 3, "passt gut", "#bfe6c5"],
	[1, 0.5, 8, 4, "zu groß", "#ffe1dc"],
];
export const lakePicture: Picture = {
	label: "Ein See mit krummem Ufer auf einem Karoraster, darüber verschieden große Rechtecke",
	art: (look) => {
		const fit = FITS[Number(look) - 1];
		return `${meadow(52, 40, 24, 10, 5)}<path d="${shore(POND)}" fill="#57a8d4" stroke="#2f7ba8" stroke-width="7"/>${stroke("M210 120q12-9 24 0t24 0M330 160q12-9 24 0t24 0M250 196q12-9 24 0t24 0", "#fff", 4, 'opacity=".7"')}${fit ? box(40 + fit[0] * 52, 24 + fit[1] * 52, fit[2] * 52, fit[3] * 52, "#e0742a", 0, `fill-opacity=".28" stroke="#a8480c" stroke-width="7" stroke-dasharray="${fit[4] === "passt gut" ? "0" : "16 10"}"`) : ""}${fit ? `${plate(682, 80, `${fit[2]} · ${fit[3]} = ${fit[2] * fit[3]}`, PAPER, INK, 46)}${plate(682, 160, fit[4], fit[5], INK, 46)}` : plate(682, 100, "Wie groß?", AMBER, INK, 42)}${at(690, 392, figure("deniz", { mood: fit ? "happy" : "think" }), 0.98)}${rimmed(300, 340, "1 Kästchen = 1 ha", 40)}`;
	},
};
const [LU, LAKE_X, LAKE_Y] = [54, 22, 356];
const approxRect: LabView = {
	render: (v) => {
		const [w, h] = [v.w * LU, v.h * LU];
		const [cx, cy] = [LAKE_X + 5 * LU, LAKE_Y - 3 * LU];
		const area = v.w * v.h;
		const off = area - LAKE_AREA;
		const verdict = off > 2 ? "zu groß" : off < -2 ? "zu klein" : "passt gut";
		return drawing(
			`See auf Karoraster und ein Rechteck, ${v.w} mal ${v.h} Kilometer, ${area} Quadratkilometer: ${verdict}`,
			`${meadow(LU, LAKE_X, LAKE_Y - 6 * LU, 10, 6)}${shape(LAKE.map(({ x, y }): Point => [LAKE_X + x * LU, LAKE_Y - y * LU]), "#57a8d4", 'stroke="#2f7ba8" stroke-width="7" stroke-linejoin="round"')}${box(cx - w / 2, cy - h / 2, w, h, "#e0742a", 0, 'fill-opacity=".3" stroke="#a8480c" stroke-width="7"')}${rimmed(292, 380, "1 Kästchen: 1 km lang", 36)}${panel([[`${v.w} · ${v.h}`, INK, 46], [`= ${area} km²`, "#a8480c", 42], [verdict, verdict === "passt gut" ? GREEN : RED, 42]], 688, 212, 180)}${grip("w", cx + w / 2, cy, "Breite des Rechtecks")}${grip("h", cx, cy - h / 2, "Höhe des Rechtecks", "#33b38f")}`,
		);
	},
	handles: {
		w: { x: "w", drag: (p) => ({ w: (2 * (p.x - LAKE_X - 5 * LU)) / LU }) },
		h: { y: "h", drag: (p) => ({ h: (2 * (LAKE_Y - 3 * LU - p.y)) / LU }) },
	},
};

/* ---------- 4.12 Take apart or fill up ---------- */
const P = 32;
const [LX, LY] = [58, 358];
const water = (x: number, y: number, w: number, h: number, colour: string): string =>
	`${box(x, y, w, h, colour)}${w > 60 && h > 40 ? stroke(times(Math.min(6, Math.floor(w / 60)), (i) => `M${x + 14 + i * 60} ${y + h - 16}q10-8 20 0t20 0`), "#fff", 4, 'opacity=".55"') : ""}`;
const composite: LabView = {
	render: (v) => {
		const [w, h, cw, ch] = [v.w * P, v.h * P, v.cw * P, v.ch * P];
		const low = v.h - v.ch;
		const top = LY - h;
		const left = v.w - v.cw;
		const total = v.w * v.h - v.cw * v.ch;
		const border = shape([[LX, LY], [LX + w, LY], [LX + w, top + ch], [LX + w - cw, top + ch], [LX + w - cw, top], [LX, top]], "none", `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`);
		return drawing(
			`L-förmiges Becken, ${v.w} mal ${v.h} Meter mit fehlender Ecke ${v.cw} mal ${v.ch} Meter, Flächeninhalt ${total} Quadratmeter`,
			`${paving()}${
				v.method
					? `${water(LX, top, w, h, "#7ec3e4")}${box(LX + w - cw, top, cw, ch, "#f2b0a6")}${stroke(`M${LX + w - cw} ${top}l${cw} ${ch}M${LX + w} ${top}l${-cw} ${ch}`, RED, 4)}`
					: `${water(LX, LY - low * P, w, low * P, "#6fb4e4")}${water(LX, top, w - cw, ch, "#f6bd84")}`
			}${border}${rimmed(LX + w / 2, 380, `${v.w}`, 36)}${rimmed(28, LY - h / 2, `${v.h}`, 36)}${panel(
				v.method
					? [["ganz", BLUE, 36], [`${v.w} · ${v.h} = ${v.w * v.h}`, BLUE], ["Ecke weg", RED, 36], [`${v.cw} · ${v.ch} = ${v.cw * v.ch}`, RED], [`= ${total} m²`, GREEN, 48]]
					: [["unten", BLUE, 36], [`${v.w} · ${low} = ${v.w * low}`, BLUE], ["oben", "#a8480c", 36], [`${left} · ${v.ch} = ${left * v.ch}`, "#a8480c"], [`= ${total} m²`, GREEN, 48]],
				642,
				276,
			)}${grip("w", LX + w, LY, "Breite")}${grip("h", LX, top, "Höhe", "#33b38f")}`,
		);
	},
	handles: {
		w: { x: "w", drag: (p) => ({ w: (p.x - LX) / P }) },
		h: { y: "h", drag: (p) => ({ h: (LY - p.y) / P }) },
	},
};
export const poolPicture: Picture = {
	label: "Ein Schwimmbecken in L-Form, 10 mal 8 Meter, eine Ecke fehlt",
	art: `${paving()}${when("0", `${box(110, 190, 360, 170, "#7ec3e4")}${box(110, 88, 216, 104, "#7ec3e4")}`)}${when("1", `${water(110, 190, 360, 170, "#6fb4e4")}${box(110, 88, 216, 102, "#f6bd84")}${rimmed(290, 270, "10 · 5 = 50", 42, BLUE)}${rimmed(218, 140, "6 · 3 = 18", 38, "#a8480c")}${plate(640, 90, "Zerlegen", PAPER, INK, 44)}${plate(640, 170, "50 + 18", PAPER, INK, 48)}${plate(640, 252, "= 68 m²", "#d9efdd", GREEN, 52)}`)}${when("2", `${water(110, 88, 360, 272, "#7ec3e4")}${box(326, 88, 144, 102, "#f2b0a6")}${rimmed(290, 270, "10 · 8 = 80", 42, BLUE)}${rimmed(398, 140, "4 · 3", 42, RED)}${plate(640, 90, "Ergänzen", PAPER, INK, 44)}${plate(640, 170, "80 − 12", PAPER, INK, 48)}${plate(640, 252, "= 68 m²", "#d9efdd", GREEN, 52)}`)}${shape([[110, 360], [470, 360], [470, 190], [326, 190], [326, 88], [110, 88]], "none", `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`)}${rimmed(290, 384, "10 m", 36)}${rimmed(58, 224, "8 m", 36)}${when("0", `${rimmed(400, 66, "4 m", 36)}${rimmed(516, 140, "3 m", 36)}${box(326, 88, 144, 102, "none", 0, 'stroke="#8a7a5c" stroke-width="4" stroke-dasharray="9 9"')}${at(660, 384, figure("deniz", { mood: "think", left: [-30, -110, -10, -132] }), 1.2)}`)}`,
};

/* ---------- 4.13 The parcel ---------- */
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
			`Netz eines Quaders mit ${a}, ${b} und ${c} Zentimetern, Oberflächeninhalt ${boxSurface(a, b, c)} Quadratzentimeter`,
			`${box(0, 0, 800, 400, "#c99a66")}${squared(0, 0, 530, 400, NS)}${cell(c, 0, a, c, blue)}${cell(0, c, c, b, green)}${cell(c, c, a, b, orange)}${cell(c + a, c, c, b, green)}${cell(2 * c + a, c, a, b, orange)}${cell(c, c + b, a, c, blue)}${folded(boxFlaps(a, b, c), 1, 668, 124, Math.min(36, 190 / (a + c)))}${panel([[`2 · (${a * b} + ${b * c} + ${a * c})`, INK, 38], [`O = ${boxSurface(a, b, c)} cm²`, GREEN, 46]], 666, 262, 316)}${grip("a", NX + (c + a) * NS, NY, "Länge a")}`,
		);
	},
	handles: { a: { x: "a", drag: (p, v) => ({ a: (p.x - NX) / NS - v.c }) } },
};

/* ---------- 4.14 A block to paint ---------- */
/** Edges that run to the back are drawn at 45 degrees and half as long. */
const LEAN = Math.SQRT1_2 / 2;
type Place = (x: number, y: number, z: number) => Point;
const oblique = (x0: number, y0: number, unit: number): Place => (x, y, z) => [
	x0 + (x + z * LEAN) * unit,
	y0 - (y + z * LEAN) * unit,
];
const cuboid = (to: Place, [x, y, z]: number[], [a, b, c]: number[], [front, side, top]: string[], hidden = false): string => {
	const edge = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
	const face = (corners: number[][], fill: string) =>
		shape(corners.map(([i, j, k]) => to(x + i * a, y + j * b, z + k * c)), fill, edge);
	const back = to(x, y, z + c);
	const dash = (corner: Point) => line(back[0], back[1], corner[0], corner[1], RED, 4, 'stroke-dasharray="11 10"');
	return `${face([[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], front)}${face([[1, 0, 0], [1, 0, 1], [1, 1, 1], [1, 1, 0]], side)}${face([[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], top)}${hidden ? `${dash(to(x, y, z))}${dash(to(x + a, y, z + c))}${dash(to(x, y + b, z + c))}` : ""}`;
};
const BLUES = ["#7db4e8", "#4d8ac6", "#a9d0f3"];
const ORANGES = ["#f6b26b", "#d9863a", "#ffd3a1"];
const PAINT_LINES = ["5 lang, 2 hoch, 4 tief", "Quader: 76 cm²", "76 + 24 = 100 cm²", "2 · 4 = 8 cm² verschwinden", "100 − 8 = 92 cm²"];
export const paintPicture: Picture = {
	label: "Ein blauer Quader und ein oranger Würfel werden bemalt und dann aufeinandergesetzt",
	art: (look) => {
		const now = Number(look);
		const to = oblique(now < 3 ? 60 : 210, 322, now < 3 ? 56 : 52);
		const patch = (y: number) => shape([to(1.5, y, 1), to(3.5, y, 1), to(3.5, y, 3), to(1.5, y, 3)], "#ff9c8a", `stroke="${RED}" stroke-width="6"`);
		const cube = now < 3 ? cuboid(oblique(530, 322, 56), [0, 0, 0], [2, 2, 2], ORANGES) : cuboid(to, [1.5, now === 3 ? 3.1 : 2, 1], [2, now === 3 ? 1.6 : 2, 2], ORANGES);
		return `${box(0, 0, 800, 400, "#f3e6cf")}${box(0, 318, 800, 82, "#d9b489")}${cuboid(to, [0, 0, 0], [5, 2, 4], BLUES)}${now === 3 ? `${patch(2)}${patch(3.1)}` : ""}${cube}${now < 3 ? `${since(1, plate(200, 44, "76 cm²", "#d5e6f8", BLUE, 46))}${since(2, plate(604, 100, "24 cm²", "#fde3c8", "#a8480c", 46))}` : ""}${plate(400, 366, PAINT_LINES[now], now === 4 ? "#bfe6c5" : PAPER, INK, 46)}`;
	},
};
const [BX, BY, BU] = [34, 384, 34];
const boxStack: LabView = {
	render: (v) => {
		const { a, b, c } = v;
		const k = Math.min(v.k, a, c);
		const to = oblique(BX, BY, BU);
		const corner = to(a, b, 0);
		return drawing(
			`Schrägbild: Quader ${a} lang, ${b} hoch, ${c} tief, darauf ein Würfel mit der Kante ${k}. Oberflächeninhalt ${stackSurface(a, b, c, k)} Quadratzentimeter`,
			`${box(0, 0, 800, 400, "#c99a66")}${squared(0, 0, 500, 400, BU / 2)}${cuboid(to, [0, 0, 0], [a, b, c], BLUES, true)}${cuboid(to, [(a - k) / 2, b, (c - k) / 2], [k, k, k], ORANGES)}${panel([["Quader", BLUE, 38], [`${boxSurface(a, b, c)} cm²`, BLUE, 42], ["Würfel dazu", "#a8480c", 38], [`4 · ${k * k} = ${4 * k * k} cm²`, "#a8480c", 38], [`O = ${stackSurface(a, b, c, k)} cm²`, GREEN, 44]], 650, 284)}${grip("corner", corner[0], corner[1], "Vordere Ecke des Quaders")}`,
		);
	},
	handles: {
		corner: { x: "a", y: "b", drag: (p) => ({ a: (p.x - BX) / BU, b: (BY - p.y) / BU }) },
	},
};

/* ---------- 4.15 Folding in your head ---------- */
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

export const VIEWS_4B: Record<string, LabView> = {
	"area-rect": areaRect,
	"area-ladder": { render: stairs(() => AREA) },
	perimeter,
	"approx-rect": approxRect,
	composite,
	"box-net": boxNet,
	"box-stack": boxStack,
	"cube-net": cubeNet,
};
