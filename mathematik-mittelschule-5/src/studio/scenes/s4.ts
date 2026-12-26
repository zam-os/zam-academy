// Learning area 4: floors, squares and pools, laid out tile by tile.
import { TILES, tileCount } from "../../lab/data";
import type { LabView, Pt } from "../../lab/view";
import { figure } from "../people";

import {
	AMBER,
	BLUE,
	box,
	drawing,
	GREEN,
	grip,
	INK,
	PAPER,
	part,
	plate,
	RED,
	rimmed,
	shape,
	stroke,
	text,
	times,
	TWO,
	whole,
} from "./ink";
import { at, type Picture, since, when } from "./picture";

/** Facts beside a drawing, one below the other. */
const panel = (
	rows: [value: string, colour: string, size?: number][],
	x: number,
	w: number,
	y0 = 200,
): string => {
	const step = 56;
	const h = rows.length * step + 30;
	return `${box(x - w / 2, y0 - h / 2, w, h, PAPER, 14, 'stroke="#23303f" stroke-opacity=".2" stroke-width="3"')}${rows.map(([value, colour, size = 40], i) => text(x, y0 - h / 2 + 43 + i * step, value, size, colour)).join("")}`;
};
const paving = (): string =>
	`${box(0, 0, 800, 400, "#e9e2d2")}${stroke(`${times(11, (i) => `M0 ${i * 40}h800`)}${times(21, (i) => `M${i * 40} 0v400`)}`, "#dcd2bd", 3)}`;

/* ---------- 4.1 The same stones for both ---------- */
type Cell = [x: number, y: number];
/** Cuts a figure into tiles of `size` cells; what is left over stays single. */
export function tiles(w: number, h: number, k: number, size: number): Cell[][] {
	const inside = (x: number, y: number): boolean =>
		x >= 0 && y >= 0 && x < w && y < h && !(x >= w - k && y >= h - k);
	if (size === 4) {
		const used = new Set<string>();
		const squares: Cell[][] = [];
		for (let y = 0; y < h; y++)
			for (let x = 0; x < w; x++) {
				const cells: Cell[] = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]];
				if (cells.every(([p, q]) => inside(p, q) && !used.has(`${p} ${q}`))) {
					squares.push(cells);
					for (const [p, q] of cells) used.add(`${p} ${q}`);
				}
			}
		const area = w * h - k * k;
		if (squares.length === Math.floor(area / 4)) {
			for (let y = 0; y < h; y++)
				for (let x = 0; x < w; x++)
					if (inside(x, y) && !used.has(`${x} ${y}`)) squares.push([[x, y]]);
			return squares;
		}
	}
	/* One snake through all columns; it turns at the bottom beside the notch. */
	const snake: Cell[] = [];
	for (let x = 0; x < w; x++) {
		const column = times2(h).filter((y) => inside(x, y));
		if ((x - (w - k - 1)) % 2 === 0) column.reverse();
		for (const y of column) snake.push([x, y]);
	}
	const full = Math.floor(snake.length / size) * size;
	const out: Cell[][] = [];
	for (let i = 0; i < full; i += size) out.push(snake.slice(i, i + size));
	for (const cell of snake.slice(full)) out.push([cell]);
	return out;
}
const times2 = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
const CELL = 40;
/** A figure of cells with its lower left corner at x0, y0. */
const laid = (
	x0: number,
	y0: number,
	pieces: Cell[][],
	size: number,
	tone: [string, string],
	cell = CELL,
): string =>
	pieces
		.map((cells, i) => {
			const single = size > 1 && cells.length === 1;
			const fill = single ? "#fffdf6" : tone[i % 2];
			const has = (x: number, y: number) => cells.some(([p, q]) => p === x && q === y);
			const edges = cells
				.map(([x, y]) => {
					const [l, t] = [x0 + x * cell, y0 - (y + 1) * cell];
					return `${has(x - 1, y) ? "" : `M${l} ${t}v${cell}`}${has(x + 1, y) ? "" : `M${l + cell} ${t}v${cell}`}${has(x, y + 1) ? "" : `M${l} ${t}h${cell}`}${has(x, y - 1) ? "" : `M${l} ${t + cell}h${cell}`}`;
				})
				.join("");
			return `${cells.map(([x, y]) => box(x0 + x * cell, y0 - (y + 1) * cell, cell + 0.5, cell + 0.5, fill)).join("")}${stroke(edges, "#fff", 5)}${stroke(edges, INK, 2)}`;
		})
		.join("");
const BLUES: [string, string] = ["#79b1e3", "#9cc8ee"];
const ORANGES: [string, string] = ["#f3a45f", "#f8bf8a"];
const notchLine = (x0: number, y0: number, w: number, h: number, k: number, cell = CELL): string =>
	k
		? box(x0 + (w - k) * cell, y0 - h * cell, k * cell, k * cell, "none", 0, 'stroke="#8a7a5c" stroke-width="4" stroke-dasharray="9 9"')
		: "";
const [AX, BX, BASE] = [44, 440, 330];
const cellOf = (p: Pt, x0: number): [number, number] => [(p.x - x0) / CELL, (BASE - p.y) / CELL];
const tileCompare: LabView = {
	render: (v) => {
		const [one, two] = [v.a * v.b, v.d * v.e - v.k * v.k];
		const { size, label } = TILES[v.unit];
		const count = (area: number): string => {
			const rest = area % size;
			return `${Math.floor(area / size)}${rest ? ` Rest ${rest}` : ""}`;
		};
		return drawing(
			`Figur A mit ${tileCount(one, size)} ${label}, Figur B mit ${tileCount(two, size)} ${label}`,
			`${paving()}${plate(200, 40, `A: ${count(one)}`, "#d5e6f8", BLUE, 44)}${plate(600, 40, `B: ${count(two)}`, "#fde3c8", "#a8480c", 44)}${laid(AX, BASE, tiles(v.a, v.b, 0, size), size, BLUES)}${notchLine(BX, BASE, v.d, v.e, v.k)}${laid(BX, BASE, tiles(v.d, v.e, v.k, size), size, ORANGES)}${plate(400, 368, one === two ? "gleich groß" : one > two ? "A ist größer" : "B ist größer", one === two ? "#d9efdd" : PAPER, one === two ? GREEN : INK, 42)}${grip("a", AX + v.a * CELL, BASE - v.b * CELL, "Ecke von Figur A")}${grip("b", BX + v.d * CELL, BASE - v.e * CELL, "Ecke von Figur B", TWO)}`,
		);
	},
	handles: {
		a: { x: "a", y: "b", drag: (p) => { const [a, b] = cellOf(p, AX); return { a, b }; } },
		b: { x: "d", y: "e", drag: (p) => { const [d, e] = cellOf(p, BX); return { d, e }; } },
	},
};
const ROOMS = { a: tiles(5, 3, 0, 1), b: tiles(4, 4, 1, 1) };
const room = (x: number, w: number, h: number, k: number): string =>
	shape(
		k
			? [[x, 330], [x + w, 330], [x + w, 330 - h + k], [x + w - k, 330 - h + k], [x + w - k, 330 - h], [x, 330 - h]]
			: [[x, 330], [x + w, 330], [x + w, 330 - h], [x, 330 - h]],
		"#cdbb9a",
		`stroke="${INK}" stroke-width="7" stroke-linejoin="round"`,
	);
export const roomPicture: Picture = {
	label: "Zwei Zimmer von oben, eines ist lang und eines hat eine Ecke zu wenig",
	art: `${paving()}${room(70, 300, 180, 0)}${room(460, 240, 240, 60)}${since(1, laid(70, 330, ROOMS.a, 1, BLUES, 60))}${since(2, laid(460, 330, ROOMS.b, 1, ORANGES, 60))}${when("0", `${plate(220, 100, "Zimmer A", PAPER, BLUE, 42)}${plate(580, 46, "Zimmer B", PAPER, "#a8480c", 42)}`)}${since(1, plate(220, 100, "A: 15 Fliesen", "#d5e6f8", BLUE, 42))}${when("1", plate(580, 46, "Zimmer B", PAPER, "#a8480c", 42))}${since(2, plate(580, 46, "B: 15 Fliesen", "#fde3c8", "#a8480c", 42))}${since(3, plate(400, 366, "gleich groß", "#d9efdd", GREEN, 46))}`,
};

/* ---------- 4.2 Rows of squares ---------- */
const S = 27;
const [FX, FY] = [66, 356];
const areaRect: LabView = {
	render: (v) =>
		drawing(
			`Boden aus ${v.b} Reihen mit je ${v.a} Quadraten, zusammen ${v.a * v.b}`,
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

/* ---------- 4.3 Take apart or fill up ---------- */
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
	art: `${paving()}${when("0", `${box(110, 190, 360, 170, "#7ec3e4")}${box(110, 88, 216, 104, "#7ec3e4")}`)}${when("1", `${water(110, 190, 360, 170, "#6fb4e4")}${box(110, 88, 216, 102, "#f6bd84")}${rimmed(290, 270, "10 · 5 = 50", 42, BLUE)}${rimmed(218, 140, "6 · 3 = 18", 38, "#a8480c")}${plate(640, 90, "Zerlegen", PAPER, INK, 44)}${plate(640, 170, "50 + 18", PAPER, INK, 48)}${plate(640, 252, "= 68 m²", "#d9efdd", GREEN, 52)}`)}${when("2", `${water(110, 88, 360, 272, "#7ec3e4")}${box(326, 88, 144, 102, "#f2b0a6")}${rimmed(290, 270, "10 · 8 = 80", 42, BLUE)}${rimmed(398, 140, "4 · 3 = 12", 30 + 5, RED)}${plate(640, 90, "Ergänzen", PAPER, INK, 44)}${plate(640, 170, "80 − 12", PAPER, INK, 48)}${plate(640, 252, "= 68 m²", "#d9efdd", GREEN, 52)}`)}${shape([[110, 360], [470, 360], [470, 190], [326, 190], [326, 88], [110, 88]], "none", `stroke="${INK}" stroke-width="7" stroke-linejoin="round"`)}${rimmed(290, 384, "10 m", 36)}${rimmed(58, 224, "8 m", 36)}${when("0", `${rimmed(400, 66, "4 m", 36)}${rimmed(516, 140, "3 m", 36)}${box(326, 88, 144, 102, "none", 0, 'stroke="#8a7a5c" stroke-width="4" stroke-dasharray="9 9"')}${at(660, 384, figure("deniz", { mood: "think", left: [-30, -110, -10, -132] }), 1.2)}`)}`,
};

/* ---------- 4.4 A hundred little squares ---------- */
const PAIRS: [string, string, string, string][] = [
	["cm²", "mm²", "1 cm", "10 mm"],
	["dm²", "cm²", "1 dm", "10 cm"],
	["m²", "dm²", "1 m", "10 dm"],
];
const TONES = ["#f4c392", "#a9d6b1", "#a8cdf0"];
const hundred = (x: number, y: number, size: number, fill: string, marked = 1): string =>
	`${box(x, y, size, size, fill)}${times(marked, (i) => box(x + ((i % 10) * size) / 10, y + size - ((Math.floor(i / 10) + 1) * size) / 10, size / 10, size / 10, AMBER))}${stroke(`${times(9, (i) => `M${x + ((i + 1) * size) / 10} ${y}v${size}`)}${times(9, (i) => `M${x} ${y + ((i + 1) * size) / 10}h${size}`)}`, "#fff", 3.5)}${box(x, y, size, size, "none", 0, `stroke="${INK}" stroke-width="6"`)}`;
const areaUnits: LabView = {
	render: (v) => {
		const [big, small, side, sides] = PAIRS[v.unit];
		return drawing(
			`Ein Quadrat von ${side} Seitenlänge mit 100 kleinen Quadraten: ${v.amount} ${big} sind ${v.amount * 100} ${small}`,
			`${paving()}${hundred(70, 74, 260, TONES[v.unit])}${rimmed(200, 366, `${side} = ${sides}`, 38)}${plate(200, 36, `1 ${big} = 100 ${small}`, PAPER, INK, 40)}${times(v.amount, (i) => part(`q${i}`, hundred(396 + (i % 5) * 78, 116 + Math.floor(i / 5) * 82, 70, TONES[v.unit], 0)))}${plate(590, 50, `${v.amount} · 100`, PAPER, INK, 46)}${plate(590, 336, `${v.amount} ${big} = ${whole(v.amount * 100)} ${small}`, "#d9efdd", GREEN, 40)}`,
		);
	},
};
export const zoomPicture: Picture = {
	label: "Ein Quadratmeter auf dem Pflaster, mit der Lupe immer näher",
	art: (look) => {
		const n = Number(look);
		if (n === 0)
			return `${paving()}${box(150, 70, 270, 270, "#a8cdf0", 0, `stroke="${INK}" stroke-width="6"`)}${text(285, 205, "1 m²", 72, BLUE)}${rimmed(285, 372, "1 m", 40)}${at(620, 376, figure("ida", { right: [-22, -112, -60, -128], glance: -2 }), 1.25)}`;
		const [big, small, side, sides] = PAIRS[3 - n];
		return `${paving()}${hundred(110, 74, 270, TONES[3 - n])}${rimmed(245, 374, `${side} = ${sides}`, 38)}${plate(245, 36, `1 ${big}`, PAPER, INK, 44)}${stroke("M137 330L520 306M137 317L520 92", "#8a7a5c", 4, 'stroke-dasharray="8 8"')}${box(520, 92, 214, 214, AMBER, 0, `stroke="${INK}" stroke-width="6"`)}${text(627, 199, `1 ${small}`, 54, INK)}${plate(612, 350, `100 ${small}`, "#d9efdd", GREEN, 46)}`;
	},
};

export const VIEWS_4: Record<string, LabView> = {
	"tile-compare": tileCompare,
	"area-rect": areaRect,
	composite,
	"area-units-ms": areaUnits,
};
