// Learning area 5: once around, and all the way across: fences, floors, pools
// and the land seen from above.
import { TILES, tileCount } from "../../lab/data";
import type { LabView, Pt } from "../../lab/view";
import { AREA } from "../../models";
import { figure } from "../people";
import { blueprint, house, tree } from "./city";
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
	part,
	plate,
	RED,
	rimmed,
	shape,
	stroke,
	text,
	times,
	TWO,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import { FIRST, panel, SECOND } from "./s3";
import { cityMap, stairs } from "./s4";

/* ---------- 5.1 Around the rectangle ---------- */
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

/* ---------- 5.2 The corner that is missing ---------- */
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

const paving = (): string =>
	`${box(0, 0, 800, 400, "#e9e2d2")}${stroke(`${times(11, (i) => `M0 ${i * 40}h800`)}${times(21, (i) => `M${i * 40} 0v400`)}`, "#dcd2bd", 3)}`;

/* ---------- 5.3 The same stones for both ---------- */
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

/* ---------- 5.5 Rows of squares ---------- */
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

/* ---------- 5.6 Take apart or fill up ---------- */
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

/* ---------- 5.4 A hundred little squares, seven times over ---------- */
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

export const VIEWS_5: Record<string, LabView> = {
	perimeter,
	"polygon-perimeter": polygonPerimeter,
	"tile-compare": tileCompare,
	"area-ladder": { render: stairs(() => AREA) },
	"area-rect": areaRect,
	composite,
};
