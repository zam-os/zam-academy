// Learning area 4: how long, how heavy, how much, how late, and how far on
// the map.
import { fmt } from "../../exercises/format";
import {
	everydayFraction,
	LADDERS_GZH,
	LADDERS_LM,
	lengthText,
	MEASURE_OBJECTS,
	MEASURE_UNITS,
	NOTATION_KINDS,
	PACK_SIZES,
	rung,
	SCALES,
	toMetres,
} from "../../lab/data";
import type { LabView } from "../../lab/view";
import { convert, type UnitLadder } from "../../models";
import { figure } from "../people";
import { block, bus, day, sky } from "./city";
import {
	AMBER,
	arrow,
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
	TWO,
	VIOLET,
	whole,
	widthOf,
} from "./ink";
import { at, type Picture, when } from "./picture";

/** A line of lettering that becomes smaller until it fits. */
const fitted = (x: number, y: number, value: string, size: number, room: number, fill = PAPER, colour = INK): string => {
	let use = size;
	while (use > 35 && widthOf(value, use) > room) use -= 2;
	return plate(x, y, value, fill, colour, use);
};

/* ---------- 4.1 How big is that? ---------- */
const pencil = (length: number): string =>
	`<path d="M0-22H${length - 46}L${length} 0L${length - 46} 22H0Z" fill="#f0a020"/><path d="M${length - 46}-22L${length} 0L${length - 46} 22Z" fill="#f3d9b0"/><path d="M${length - 14}-7L${length} 0L${length - 14} 7Z" fill="${INK}"/>${box(-26, -22, 30, 44, "#e58c86", 6)}${box(0, -22, 12, 44, "#c9cfd6")}${line(14, -6, length - 46, -6, "#c97f10", 4)}`;
const door = (): string =>
	`${box(-68, -262, 136, 262, "#8a5a34", 4)}${box(-56, -250, 112, 250, "#c0814a", 3)}${box(-42, -234, 84, 92, "#a86c3a", 3)}${box(-42, -124, 84, 100, "#a86c3a", 3)}${dot(38, -128, 7, AMBER)}`;
const town = (name: string): string =>
	`${box(-44, -52, 30, 52, "#d2694e", 2)}${box(-12, -78, 26, 78, "#e8c48e", 2)}<path d="M-14-78L1-104 16-78Z" fill="#5f6f80"/>${box(16, -46, 30, 46, "#7fa6bd", 2)}${rimmed(0, 28, name, 36)}`;
/** The true size in pixels, and how the claimed length runs beside it. */
const measureSense: LabView = {
	render: (v) => {
		const object = MEASURE_OBJECTS[v.object];
		const metres = toMetres(v.value, v.unit);
		const fits = metres >= object.low && metres <= object.high;
		const verdict = fits ? "Das passt." : metres > object.high ? "Zu groß!" : "Zu klein!";
		const [colour, ground] = fits ? [GREEN, "#d9efdd"] : [RED, "#ffe1dc"];
		const per = [420 / 0.17, 250 / 2, 470 / 170000][v.object];
		const reach = v.object === 1 ? 330 : 680;
		const x0 = v.object === 2 ? 96 : 70;
		const long = clampTo(metres * per, 3, reach);
		const over = metres * per > reach;
		const measure =
			v.object === 1
				? `${line(470, 352, 470, 352 - long, colour, 14)}${line(446, 352, 494, 352, colour, 6)}${over ? shape([[470, 0], [450, 34], [490, 34]], colour) : line(446, 352 - long, 494, 352 - long, colour, 6)}`
				: `${line(x0, 296, x0 + long, 296, colour, 14)}${line(x0, 272, x0, 320, colour, 6)}${over ? shape([[796, 296], [762, 276], [762, 316]], colour) : line(x0 + long, 272, x0 + long, 320, colour, 6)}`;
		const ground2 = [
			`${box(0, 0, 800, 400, "#e3c79f")}${stroke("M0 130H800M0 262H800", "#d2b186", 4)}${at(70, 190, pencil(420))}`,
			`${box(0, 0, 800, 352, "#f3e6cf")}${box(0, 352, 800, 48, "#b98d60")}${at(300, 352, door())}${at(120, 352, figure("ida"), 1.05)}`,
			`${sky()}${box(0, 216, 800, 184, "#a4d093")}${line(126, 214, 536, 214, "#6b7480", 12)}${stroke("M136 214H536", PAPER, 3, 'stroke-dasharray="14 12"')}${at(96, 208, town("München"))}${at(566, 208, town("Nürnberg"))}`,
		][v.object];
		return drawing(
			`${object.name}, angegeben mit ${whole(v.value)} ${MEASURE_UNITS[v.unit]}: ${verdict}`,
			`${ground2}${measure}${v.object === 1 ? `${plate(660, 110, `${whole(v.value)} ${MEASURE_UNITS[v.unit]}`, PAPER, INK, 58)}${plate(660, 200, verdict, ground, colour, 44)}` : `${plate(330, 52, `${whole(v.value)} ${MEASURE_UNITS[v.unit]}`, PAPER, INK, 58)}${plate(600, 52, verdict, ground, colour, 44)}`}`,
		);
	},
};
export const busSizePicture: Picture = {
	label: "Ein Bus an der Haltestelle, daneben Deniz",
	art: `${day()}${when("0 3", `${at(420, 344, bus("#2f8fce", 1.9))}${at(172, 356, figure("deniz"), 0.95)}`)}${when("1", `${at(420, 344, bus("#c2382a", 0.24))}${at(172, 356, figure("deniz", { mood: "worried" }), 0.95)}${plate(580, 80, "30 cm", "#ffe1dc", RED, 54)}`)}${when("2", `${box(300, 0, 480, 350, "#c2382a", 30)}${box(326, 40, 200, 150, "#dff1fa", 12)}${box(556, 40, 200, 150, "#dff1fa", 12)}${dot(420, 330, 62, INK)}${dot(420, 330, 24, "#c9cfd6")}${dot(690, 330, 62, INK)}${dot(690, 330, 24, "#c9cfd6")}${at(110, 358, block(90, 116, "#e8c48e", 3, 4))}${at(210, 358, figure("deniz", { mood: "worried" }), 0.16)}${plate(540, 236, "300 m", "#ffe1dc", RED, 54)}`)}${when("3", `${plate(560, 60, "etwa 3 m", "#d9efdd", GREEN, 54)}${line(640, 340, 640, 170, GREEN, 9)}${line(620, 340, 660, 340, GREEN, 6)}${line(620, 170, 660, 170, GREEN, 6)}`)}`,
};

/* ---------- 4.2 and 4.3 Stairs of units ---------- */
const STEP_TONES = ["#f8bf8a", "#f3d27a", "#a9d6b1", "#9cc8ee", "#c3aee6", "#f2b8c6", "#cfd8a0"];
export const stairs =
	(ladderOf: (v: Record<string, number>) => UnitLadder): LabView["render"] =>
	(v) => {
		const ladder = ladderOf(v);
		const [from, to] = [rung(ladder, v.from), rung(ladder, v.to)];
		const n = ladder.units.length;
		const width = Math.min(150, 760 / n);
		const x = (i: number) => 400 + (i - (n - 1) / 2) * width;
		const top = (i: number) => 336 - i * 32;
		const down = from > to;
		const result = `${fmt(v.amount, 0)} ${ladder.units[from]} = ${fmt(convert(ladder, v.amount, from, to), 12)} ${ladder.units[to]}`;
		const [low, high] = [Math.min(from, to), Math.max(from, to)];
		return drawing(
			`Treppe der Einheiten ${ladder.units.join(", ")}: ${result}`,
			`${sky("#a5d3ec", "#f4f7ef")}${box(0, 384, 800, 16, "#8a7a5c")}${ladder.units
				.map((unit, i) => {
					const on = i === from || i === to;
					return `${box(x(i) - width / 2, top(i), width, 384 - top(i), STEP_TONES[i], 0, `stroke="${on ? INK : "#fff"}" stroke-width="${on ? 6 : 3}"`)}${text(x(i), top(i) + 25, unit, 42, i === from ? BLUE : i === to ? GREEN : INK)}`;
				})
				.join("")}${times(high - low, (k) => {
				const i = low + k;
				const [x0, x1] = down ? [x(i + 1) - 14, x(i) + 14] : [x(i) + 14, x(i + 1) - 14];
				const [y0, y1] = down ? [top(i + 1) - 12, top(i) - 14] : [top(i) - 12, top(i + 1) - 14];
				const peak = top(i + 1) - 50;
				const colour = down ? BLUE : VIOLET;
				return `${stroke(`M${r1(x0)} ${y0}Q${r1((x0 + x1) / 2)} ${peak} ${r1(x1)} ${y1}`, colour, 7)}${shape(down ? [[x1 - 4, y1 + 8], [x1 + 20, y1 - 4], [x1 + 2, y1 - 20]] : [[x1 + 4, y1 + 8], [x1 - 20, y1 - 4], [x1 - 2, y1 - 20]], colour)}${rimmed((x0 + x1) / 2, peak - 6, `${down ? "·" : ":"} ${fmt(ladder.factors[i], 0)}`, 36, colour)}`;
			})}${fitted(400, 42, result, 50, 780)}`,
		);
	};
const ladderLengthMass: LabView = { render: stairs((v) => LADDERS_LM[v.kind]) };
const ladderMoneyTime: LabView = { render: stairs((v) => LADDERS_GZH[v.kind]) };
const plank = (cuts: number, long: number): string =>
	`${box(80, 176, 640, 84, "#d9a567", 5, `stroke="${INK}" stroke-width="5"`)}${stroke(times(cuts - 1, (i) => `M${r1(80 + (640 * (i + 1)) / cuts)} 176v${(i + 1) % long ? 38 : 84}`), INK, cuts > 60 ? 2 : 4)}`;
export const plankPicture: Picture = {
	label: "Ein Brett von 2 Metern Länge mit einer Einteilung",
	art: (look) => {
		const n = Number(look);
		const [value, cuts, long] = ([["2 m", 2, 1], ["20 dm", 20, 10], ["200 cm", 200, 10], ["2.000 mm", 400, 20]] as const)[n];
		return `${box(0, 0, 800, 400, "#f3e6cf")}${box(0, 352, 800, 48, "#b98d60")}${box(130, 262, 26, 92, "#8a5a34")}${box(644, 262, 26, 92, "#8a5a34")}${plank(cuts, long)}${line(80, 142, 720, 142, GREEN, 6)}${line(80, 126, 80, 158, GREEN, 6)}${line(720, 126, 720, 158, GREEN, 6)}${plate(400, 66, value, PAPER, INK, 68)}${plate(400, 316, ["große Einheit, kleine Zahl", "kleinere Einheit, größere Zahl", "noch kleiner, noch größer", "winzige Einheit, riesige Zahl"][n], PAPER, VIOLET, 40)}`;
	},
};
const clockFace = (cx: number, cy: number, r: number, h: number, m: number): string => {
	const hand = (angle: number, long: number, w: number) => {
		const a = ((angle - 90) * Math.PI) / 180;
		return line(cx, cy, r1(cx + Math.cos(a) * long), r1(cy + Math.sin(a) * long), INK, w);
	};
	return `${dot(cx, cy, r, "#fffef9", `stroke="${INK}" stroke-width="8"`)}${stroke(times(12, (i) => { const a = (i * Math.PI) / 6; const [c, s] = [Math.cos(a), Math.sin(a)]; const inner = i % 3 ? r - 20 : r - 28; return `M${r1(cx + c * inner)} ${r1(cy + s * inner)}L${r1(cx + c * (r - 10))} ${r1(cy + s * (r - 10))}`; }), INK, 5)}${hand(((h % 12) + m / 60) * 30, r * 0.5, 11)}${hand(m * 6, r * 0.76, 7)}${dot(cx, cy, 9, RED)}`;
};
const timeX = [120, 236, 566, 690];
export const trainPicture: Picture = {
	label: "Eine Bahnhofsuhr und ein Zeitstrahl von 8:47 Uhr bis 10:12 Uhr",
	art: (look) => {
		const n = Number(look);
		if (n === 4)
			return `${sky("#b4d3e6", "#f6efe0")}${plate(400, 52, "Wie viele Tage?", PAPER, INK, 46)}${[["Februar", "28"], ["April", "30"], ["Mai", "31"]].map(([month, days], i) => `${box(40 + i * 246, 112, 228, 236, PAPER, 14, `stroke="${INK}" stroke-opacity=".3" stroke-width="4"`)}${box(40 + i * 246, 112, 228, 70, [BLUE, "#a8480c", VIOLET][i], 14)}${box(40 + i * 246, 160, 228, 24, [BLUE, "#a8480c", VIOLET][i])}${text(154 + i * 246, 148, month, 42, "#fff")}${text(154 + i * 246, 266, days, 104)}${times(2, (k) => line(100 + i * 246 + k * 108, 98, 100 + i * 246 + k * 108, 126, INK, 8))}`).join("")}`;
		const [h, m] = [[8, 47], [9, 0], [10, 0], [10, 12]][n];
		return `${sky("#b4d3e6", "#f6efe0")}${box(0, 356, 800, 44, "#8b8f95")}${box(184, 0, 12, 30, INK)}${clockFace(190, 124, 92, h, m)}${plate(540, 70, `${h}:${String(m).padStart(2, "0")} Uhr`, PAPER, INK, 58)}${line(90, 296, 730, 296, INK, 7)}${timeX.map((x, i) => `${line(x, 278, x, 314, INK, 6)}${rimmed(x, 336, ["8:47", "9:00", "10:00", "10:12"][i], 36)}`).join("")}${times(n, (i) => `${line(timeX[i], 296, timeX[i + 1], 296, [BLUE, TWO, VIOLET][i], 14)}${rimmed((timeX[i] + timeX[i + 1]) / 2, 256, ["13", "60", "12"][i], 40, [BLUE, "#a8480c", VIOLET][i])}`)}${plate(540, 158, n === 0 ? "Abfahrt" : n === 3 ? "13 + 60 + 12 = 85 min" : ["", "13 min", "13 + 60 = 73 min"][n], n === 3 ? "#d9efdd" : PAPER, n === 3 ? GREEN : INK, n === 3 ? 38 : 42)}`;
	},
};

/* ---------- 4.7 Whole packs only ---------- */
const bun = (x: number, y: number, on: boolean, s = 1): string =>
	on
		? `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(9.5 * s)}" ry="${r1(8 * s)}" fill="#d98a3a" stroke="#8a4d16" stroke-width="2.5"/>`
		: `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(8.5 * s)}" ry="${r1(7 * s)}" fill="#fffdf6" stroke="#8a4d16" stroke-width="2.5" stroke-dasharray="4 4"/>`;
const pack = (x: number, y: number, size: number, used: number, s = 1): string =>
	`${box(x, y, 104 * s, 66 * s, "#f6dfb6", 8, 'stroke="#a8713f" stroke-width="4"')}${times(size, (i) => bun(x + (12 + ((i % (size / 2)) + 0.5) * (80 / (size / 2))) * s, y + (i < size / 2 ? 21 : 45) * s, i < used, s))}`;
const shopping: LabView = {
	render: (v) => {
		const need = v.k * v.s;
		const size = PACK_SIZES[v.pack];
		const packs = Math.ceil(need / size);
		const per = packs > 14 ? 7 : packs > 8 ? 7 : 4;
		const s = per === 7 ? 1 : 1.35;
		const [dx, dy] = [110 * s, 76 * s];
		const rows = Math.ceil(packs / per);
		const y0 = 214 - (rows * dy) / 2;
		return drawing(
			`${v.k} Kinder, je ${v.s} Brötchen: ${need} Brötchen in ${packs} ${packs === 1 ? "Packung" : "Packungen"} zu ${size}, ${packs * size - need} übrig`,
			`${box(0, 0, 800, 400, "#f7e9cf")}${times(10, (i) => `<path d="M${i * 80} 0h80v14q-40 26-80 0Z" fill="${i % 2 ? "#fff" : "#c2382a"}"/>`)}${plate(400, 62, `${v.k} · ${v.s} = ${need} Brötchen`, PAPER, INK, 46)}${times(packs, (i) => {
				const row = Math.floor(i / per);
				const inRow = Math.min(per, packs - row * per);
				return part(`p${i}`, pack(400 - (inRow * dx) / 2 + (i % per) * dx + 3, y0 + row * dy + 4, size, need - i * size, s));
			})}${plate(230, 362, `${packs} ${packs === 1 ? "Packung" : "Packungen"}`, "#d5e6f8", BLUE, 44)}${plate(580, 362, `${packs * size - need} übrig`, "#fde3c8", "#a8480c", 44)}`,
		);
	},
};
export const bakeryPicture: Picture = {
	label: "Eine Bäckertheke, 26 Kinder brauchen je 2 Brötchen",
	art: (look) => {
		const n = Number(look);
		return `${box(0, 0, 800, 400, "#f7e9cf")}${times(10, (i) => `<path d="M${i * 80} 0h80v14q-40 26-80 0Z" fill="${i % 2 ? "#fff" : "#c2382a"}"/>`)}${plate(400, 66, "26 · 2 = 52 Brötchen", PAPER, INK, 46)}${n ? times(n === 1 ? 5 : 6, (i) => pack(40 + i * 122, 150, 10, 52 - i * 10, 1.12)) : `${at(130, 380, figure("ida"), 1.2)}${at(260, 380, figure("lina"), 1.15)}${at(390, 380, figure("tom"), 1.2)}${times(4, (i) => pack(500 + (i % 2) * 136, 190 + Math.floor(i / 2) * 92, 10, 10, 1.2))}`}${n === 1 ? `${plate(400, 292, "50 Stück: 2 fehlen!", "#ffe1dc", RED, 46)}` : ""}${n === 2 ? plate(400, 292, "60 Stück: 8 bleiben übrig", "#d9efdd", GREEN, 46) : ""}`;
	},
};

/* ---------- 4.4 Parts of a whole, and three ways to write them ---------- */
const jug = (share: number, s = 1): string =>
	at(0, 0, `${box(-58, -170, 116, 170, "#eef7fb", 12, `stroke="${INK}" stroke-width="5"`)}${share ? box(-53, -170 + 165 * (1 - share), 106, 165 * share - 2, "#5db1e3", 6) : ""}${stroke(times(3, (i) => `M-58 ${-(i + 1) * 41}h30`), INK, 5)}<path d="M58-140Q98-140 98-92T58-50" fill="none" stroke="${INK}" stroke-width="7"/>`, s);
const flour = (share: number, s = 1): string =>
	at(0, 0, `${times(4, (i) => box(-56, -168 + i * 42, 112, 38, i >= 4 - share * 4 ? "#c98a4a" : "#fffdf6", 7, `stroke="${INK}" stroke-width="4"`))}`, s);
const pie = (share: number, r = 84): string => {
	if (share >= 1) return `${dot(0, -86, r, AMBER, `stroke="${INK}" stroke-width="6"`)}${stroke(`M0 ${-86 - r}v${2 * r}M${-r}-86h${2 * r}`, "#fff", 4)}`;
	const a = share * 2 * Math.PI;
	return `${dot(0, -86, r, "#fffef9", `stroke="${INK}" stroke-width="6"`)}${share ? `<path d="M0-86V${-86 - r + 3}A${r - 3} ${r - 3} 0 ${share > 0.5 ? 1 : 0} 1 ${r1(Math.sin(a) * (r - 3))} ${r1(-86 - Math.cos(a) * (r - 3))}Z" fill="${AMBER}"/>` : ""}${stroke(`M0 ${-86 - r}v18M0 ${-86 + r}v-18M${-r}-86h18M${r}-86h-18`, INK, 5)}`;
};
export const partsPicture: Picture = {
	label: "Messbecher, Mehlpackung und Uhr zeigen denselben Anteil",
	art: (look) => {
		const n = Number(look) + 1;
		const share = n / 4;
		const values = [["250 ml", "250 g", "15 min"], ["500 ml", "500 g", "30 min"], ["750 ml", "750 g", "45 min"], ["1.000 ml", "1.000 g", "60 min"]][n - 1];
		return `${box(0, 0, 800, 400, "#f3e6cf")}${box(0, 312, 800, 88, "#d9b489")}${at(140, 312, jug(share))}${at(410, 312, flour(share))}${at(666, 312, pie(share))}${plate(400, 60, ["¼", "½", "¾", "1 Ganzes"][n - 1], PAPER, INK, 66)}${[140, 410, 666].map((x, i) => plate(x, 362, values[i], PAPER, [BLUE, "#a8480c", VIOLET][i], 42)).join("")}`;
	},
};

const notation: LabView = {
	render: (v) => {
		const { big, small, base, digits } = NOTATION_KINDS[v.kind];
		const share = v.pct / 100;
		const comma = `${(v.whole + share).toFixed(digits).replace(".", ",")} ${big}`;
		const both = `${v.whole} ${big} ${whole(base * share)} ${small}`;
		const part_ = everydayFraction(v.pct);
		const fraction = part_ ? `${v.whole ? `${v.whole} ` : ""}${part_} ${big}` : "";
		const n = v.whole + (v.pct ? 1 : 0);
		const x = (i: number) => 400 + (i - (Math.max(n, 1) - 1) / 2) * 124 - 54;
		return drawing(
			`${comma} sind ${both}${fraction ? `, also ${fraction}` : ""}`,
			`${box(0, 0, 800, 400, "#f3e6cf")}${times(n, (i) => {
				const full = i < v.whole ? 1 : share;
				return `${box(x(i), 122, 108, 108, "#fffdf6", 6)}${box(x(i), 230 - 108 * full, 108, 108 * full, ["#f2b233", "#7db9ee", "#e0a878", "#8fd3a5"][v.kind], full === 1 ? 6 : 0)}${stroke(`M${x(i)} 149h20M${x(i)} 176h32M${x(i)} 203h20`, INK, 3)}${box(x(i), 122, 108, 108, "none", 6, `stroke="${INK}" stroke-width="5"`)}${i < v.whole ? text(x(i) + 62, 176, `1 ${big}`, 36) : ""}`;
			})}${plate(400, 58, comma, PAPER, INK, 68)}${plate(fraction ? 270 : 400, 296, both, "#d5e6f8", BLUE, 46)}${fraction ? plate(620, 296, fraction, "#fde3c8", "#a8480c", 46) : ""}${text(400, 362, `1 ${big} = ${whole(base)} ${small}`, 40, VIOLET)}`,
		);
	},
};

/* ---------- 4.5 Small and large ---------- */
const ant = (s: number): string =>
	at(0, 0, `${stroke("M-8 0L-30 22M0 0L0 26M8 0L30 22M-8 0L-30-22M0 0L0-26M8 0L30-22M42-8Q58-26 66-22M42 8Q58 26 66 22", INK, 4)}<ellipse cx="-34" rx="24" ry="15" fill="#5b2f1c"/><ellipse rx="15" ry="10" fill="#7a3f24"/><ellipse cx="28" rx="16" ry="13" fill="#5b2f1c"/>${dot(34, -5, 3, "#fff")}`, s);
/** A ruler with its zero at x; a centimetre is `cm` wide. */
const ruler = (x: number, y: number, length: number, cm: number): string =>
	`${box(x - 14, y, length * cm + 28, 46, "#f6d777", 5, `stroke="${INK}" stroke-width="3"`)}${stroke(times(length + 1, (i) => `M${r1(x + i * cm)} ${y}v${i % 5 ? 13 : 22}`), INK, 3)}`;
const floorPlan = (x: number, y: number, w: number, h: number): string =>
	`${box(x, y, w, h, "#fffefa", 0, `stroke="${INK}" stroke-width="9"`)}${line(x + w * 0.56, y, x + w * 0.56, y + h * 0.62, INK, 7)}${line(x + w * 0.56, y + h * 0.62, x + w, y + h * 0.62, INK, 7)}${box(x + 16, y + 16, w * 0.24, h * 0.42, "#bcd8f3", 4)}${box(x + w * 0.64, y + 16, w * 0.28, h * 0.2, "#f6cf9d", 4)}${dot(x + w * 0.3, y + h * 0.72, h * 0.13, "#d8b48a")}`;
export const cityMap = (x: number, y: number, w: number, h: number): string =>
	`${box(x, y, w, h, "#e6efd9", 4, `stroke="${INK}" stroke-width="4"`)}<path d="M${x} ${y + h * 0.7}Q${x + w * 0.4} ${y + h * 0.42} ${x + w} ${y + h * 0.62}" fill="none" stroke="#8cc4e8" stroke-width="16"/>${stroke(`M${x + w * 0.2} ${y + 3}V${y + h - 3}M${x + 3} ${y + h * 0.26}H${x + w - 3}M${x + w * 0.72} ${y + 3}V${y + h - 3}`, "#fff", 9)}${times(9, (i) => box(x + w * (0.05 + ((i * 29) % 80) / 100), y + h * (0.08 + ((i * 47) % 74) / 100), 20, 14, ["#d98c74", "#b7a7cf", "#e2b56a"][i % 3], 2))}`;
export const scalePicture: Picture = {
	label: "Ein Bauplan, ein Stadtplan und eine Ameise unter der Lupe",
	art: (look) => {
		const n = Number(look);
		const ground = `${box(0, 0, 800, 400, "#c99a66")}${stroke("M0 130H800M0 270H800", "#b98a57", 4)}`;
		if (n === 1)
			return `${ground}${floorPlan(80, 70, 320, 220)}${ruler(80, 312, 8, 40)}${plate(600, 80, "1 : 100", AMBER, INK, 62)}${plate(600, 186, "8 cm im Bild", PAPER, INK, 40)}${plate(600, 268, "8 m in echt", "#d9efdd", GREEN, 44)}`;
		if (n === 2)
			return `${ground}${cityMap(60, 40, 380, 250)}${line(136, 105, 334, 105, RED, 9)}${ruler(136, 312, 4, 49.5)}${plate(600, 80, "1 : 25.000", AMBER, INK, 54)}${plate(600, 186, "4 cm im Bild", PAPER, INK, 40)}${plate(600, 268, "1 km in echt", "#d9efdd", GREEN, 44)}`;
		if (n === 3)
			return `${ground}${dot(250, 176, 148, "#fffefa", `stroke="${INK}" stroke-width="14"`)}${line(360, 284, 430, 354, "#7a4a2a", 30)}${at(232, 176, ant(1.7))}${plate(600, 80, "5 : 1", AMBER, INK, 62)}${plate(600, 186, "25 mm im Bild", PAPER, INK, 40)}${plate(600, 268, "5 mm in echt", "#d9efdd", GREEN, 44)}`;
		return `${ground}${floorPlan(40, 86, 210, 150)}${cityMap(300, 86, 210, 150)}${dot(650, 162, 78, "#fffefa", `stroke="${INK}" stroke-width="10"`)}${at(640, 162, ant(0.9))}${text(145, 288, "Haus", 42)}${text(405, 288, "Stadt", 42)}${text(650, 288, "Ameise", 42)}`;
	},
};
const SCALE_ICONS = [
	() => at(0, 58, `<g transform="scale(.44)">${door()}</g>`),
	() => at(0, 58, block(120, 104, "#e8c48e", 3, 3)),
	() => cityMap(-66, -46, 132, 96),
	() => ant(1),
];
const scale: LabView = {
	render: (v) => {
		const { label, factor } = SCALES[v.scale];
		const real = lengthText(v.b * factor);
		const cm = 34;
		return drawing(
			`Maßstab ${label}: ${v.b} Zentimeter im Bild sind ${real} in Wirklichkeit`,
			`${box(0, 0, 800, 400, "#c99a66")}${box(20, 14, 760, 180, "#fffefa", 6)}${text(50, 48, "im Bild", 40, INK, "start")}${plate(480, 50, `${v.b} cm`, "#d5e6f8", BLUE, 48)}${plate(690, 50, label, AMBER, INK, 36)}${line(60, 110, 60 + v.b * cm, 110, BLUE, 14)}${ruler(60, 130, 20, cm)}${arrow(400, 200, 400, 254, INK, 9)}${rimmed(430, 226, factor < 1 ? ": 5" : `· ${whole(factor)}`, 40, INK, "start")}${box(20, 262, 760, 128, "#e8f3e6", 6)}${text(50, 326, "in echt", 40, INK, "start")}${plate(450, 326, real, "#d9efdd", GREEN, 56)}${at(696, 324, SCALE_ICONS[v.scale]())}${grip("b", 60 + v.b * cm, 110, "Länge im Bild")}`,
		);
	},
	handles: { b: { x: "b", drag: (p) => ({ b: (p.x - 60) / 34 }) } },
};

/* ---------- 4.6 By way of one ---------- */
const ticket = (x: number, y: number, s = 1): string =>
	at(x, y, `<path d="M-30-19H30V-7a7 7 0 0 0 0 14V19H-30V7a7 7 0 0 0 0-14Z" fill="#f2c14e" stroke="${INK}" stroke-width="3.5"/>${line(10, -14, 10, 14, INK, 3, 'stroke-dasharray="4 6"')}`, s);
/** Three rows: what is given, what one costs, what is asked. */
const threeRows = (n: number, t: number, shown: number, money: (n: number) => string): string => {
	const y = [76, 200, 324];
	const counts = [n, 1, t];
	const fills = ["#d5e6f8", "#fdecc0", "#d9efdd"];
	const bend = (i: number, side: 1 | -1, value: string, colour: string) => {
		const x = side < 0 ? 210 : 664;
		const out = x + side * 44;
		return `${stroke(`M${x} ${y[i] + 26}Q${out} ${y[i] + 62} ${x} ${y[i + 1] - 38}`, colour, 7)}${shape([[x - side * 4, y[i + 1] - 26], [x + side * 24, y[i + 1] - 36], [x + side * 2, y[i + 1] - 56]], colour)}${rimmed(out + side * 8, y[i] + 62, value, 40, colour, side < 0 ? "end" : "start")}`;
	};
	return `${counts
		.map((count, i) => {
			if (i > shown) return `${box(220, y[i] - 44, 432, 88, "#fff", 14, 'opacity=".35"')}${text(436, y[i], "?", 56, "#54606c")}`;
			const per = Math.min(count, 10);
			const s = count > 10 ? 0.52 : count > 6 ? 0.62 : count > 3 ? 0.7 : 0.9;
			const gap = Math.min(62 * s + 5, 190 / Math.max(1, per - 1));
			return `${box(220, y[i] - 44, 432, 88, fills[i], 14, `stroke="${INK}" stroke-opacity=".25" stroke-width="3"`)}${times(count, (k) => ticket(250 + 14 * s + (k % 10) * gap, y[i] + (count > 10 ? (k < 10 ? -20 : 20) : 0), s))}${text(636, y[i], money(count), 46, INK, "end")}`;
		})
		.join("")}${shown > 0 ? `${bend(0, -1, `: ${n}`, BLUE)}${bend(0, 1, `: ${n}`, BLUE)}` : ""}${shown > 1 ? `${bend(1, -1, `· ${t}`, "#a8480c")}${bend(1, 1, `· ${t}`, "#a8480c")}` : ""}`;
};
const kiosk = (): string =>
	`${box(0, 0, 800, 400, "#f3e6cf")}${times(10, (i) => `<path d="M${i * 80} 0h80v10q-40 20-80 0Z" fill="${i % 2 ? "#fff" : "#2f8f7b"}"/>`)}`;
export const ticketPicture: Picture = {
	label: "Drei Zeilen: 4 Fahrkarten, 1 Fahrkarte und 7 Fahrkarten mit ihren Preisen",
	art: (look) =>
		`${kiosk()}${threeRows(4, 7, Number(look), (n) => `${n * 3} €`)}${at(60, 392, figure("ida", { mood: look === "2" ? "happy" : "think" }), 1.05)}`,
};
const dreisatz: LabView = {
	render: (v) =>
		drawing(
			`Dreisatz: ${v.n} Stück kosten ${v.n * v.p} Euro, 1 Stück ${v.p} Euro, ${v.t} Stück ${v.t * v.p} Euro`,
			`${kiosk()}${threeRows(v.n, v.t, 2, (n) => `${n * v.p} €`)}${[v.n, 1, v.t].map((n, i) => rimmed(106, [76, 200, 324][i], `${n} Stück`, 40)).join("")}`,
		),
};

export const VIEWS_4: Record<string, LabView> = {
	"measure-sense": measureSense,
	"ladder-length-mass": ladderLengthMass,
	"ladder-money-time": ladderMoneyTime,
	notation,
	scale,
	dreisatz,
	shopping,
};
