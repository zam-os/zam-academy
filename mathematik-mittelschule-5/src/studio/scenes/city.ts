// The town: sky, streets, houses, vehicles and the building site. Things
// stand on the origin unless their comment says otherwise.
import { box, dot, INK, line, r1, shape, stroke, times } from "./ink";
import { at } from "./picture";

/* ---------- places ---------- */
const wash = (id: string, top: string, bottom: string, h = 400): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="${h}" fill="url(#${id})"/>`;
export const sky = (top = "#8fcdeb", bottom = "#e8f6f4"): string =>
	wash(`sky${top.slice(1)}`, top, bottom);
export const cloud = (x: number, y: number, s = 1): string =>
	at(x, y, '<path d="M-62 22a24 24 0 0 1 8-46 38 38 0 0 1 70-10 27 27 0 0 1 42 20 20 20 0 0 1 2 36Z" fill="#fff" opacity=".9"/>', s);
export const sun = (x: number, y: number, r = 32): string =>
	`${dot(x, y, r + 14, "#ffe08a", 'opacity=".45"')}${dot(x, y, r, "#ffc94d")}`;
/** Far roofs behind everything else, standing on the line y. */
export const skyline = (y = 312, colour = "#b9d6df"): string =>
	`<path d="M0 ${y}V${y - 70}h54v-34h48v52h36v-78h58v60h44v-28h62v66h40v-92h46v70h62v-40h50v54h42v-86h56v64h48v-30h52v50h42v-66h60V${y}Z" fill="${colour}"/>`;
export const street = (y = 330): string =>
	`${box(0, y, 800, 400 - y, "#6b7480")}${box(0, y - 14, 800, 16, "#d8d3c8")}${times(9, (i) => box(20 + i * 92, y + (400 - y) / 2 - 3, 52, 7, "#f4efe2", 3))}`;
export const lawn = (y = 320, colour = "#86c07a"): string =>
	`<path d="M0 ${y + 10}Q200 ${y - 14} 400 ${y + 4}T800 ${y}V400H0Z" fill="${colour}"/>`;
export const day = (): string =>
	`${sky()}${cloud(120, 70, 0.8)}${cloud(610, 52, 0.95)}${skyline(320)}`;
/** Squared paper on a wooden table. */
export const desk = (): string =>
	`${box(0, 0, 800, 400, "#c99a66")}<path d="M0 90H800M0 210H800M0 330H800" stroke="#b5844f" stroke-width="4" opacity=".6"/>`;
export const squared = (
	x: number,
	y: number,
	w: number,
	h: number,
	step = 50,
): string => {
	const id = `sq${x}-${y}-${step}`;
	return `<defs><pattern id="${id}" x="${x}" y="${y}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><path d="M${step} 0H0V${step}" fill="none" stroke="#a9cde0" stroke-width="2.500"/></pattern></defs>${box(x + 6, y + 8, w, h, "#23303f", 6, 'opacity=".18"')}${box(x, y, w, h, "#fffef9", 6)}${box(x, y, w, h, `url(#${id})`, 6)}`;
};
/** The architect's plan: white lines on blue. `step` is the grid width. */
export const blueprint = (step = 40, ox = 0, oy = 0): string =>
	`<defs><pattern id="bp${step}" x="${ox}" y="${oy}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><path d="M${step} 0H0V${step}" fill="none" stroke="#5d8dbd" stroke-width="1.600"/></pattern></defs>${box(0, 0, 800, 400, "#1d4f82")}${box(0, 0, 800, 400, `url(#bp${step})`)}`;

/* ---------- houses ---------- */
const lit = (i: number): string => ["#ffe9a8", "#cfeaf5", "#ffe9a8", "#bfe0ef"][i % 4];
/** A flat roofed house with rows of windows; origin: middle of its base. */
export const block = (
	w: number,
	h: number,
	colour: string,
	columns = 3,
	rows = 3,
): string => {
	const [cw, ch] = [w / columns, (h - 14) / rows];
	return `${box(-w / 2, -h, w, h, colour, 4)}${box(-w / 2 - 5, -h - 8, w + 10, 12, "#23303f", 3, 'opacity=".55"')}${times(columns * rows, (i) =>
		box(
			-w / 2 + (i % columns) * cw + cw * 0.24,
			-h + 14 + Math.floor(i / columns) * ch + ch * 0.16,
			cw * 0.52,
			ch * 0.56,
			lit(i * 7 + rows),
			2,
		),
	)}`;
};
/** A small house with a gable. */
export const house = (
	w = 110,
	h = 80,
	colour = "#f3d9a8",
	roof = "#c2503a",
): string =>
	`${box(-w / 2, -h, w, h, colour)}${shape([[-w / 2 - 12, -h + 2], [0, -h - w * 0.42], [w / 2 + 12, -h + 2]], roof)}${box(-12, -h * 0.55, 26, h * 0.55, "#7d5638", 3)}${box(-w / 2 + 10, -h * 0.72, w * 0.2, h * 0.32, "#cfeaf5", 2)}${box(w / 2 - 10 - w * 0.2, -h * 0.72, w * 0.2, h * 0.32, "#cfeaf5", 2)}`;
export const tree = (s = 1, leaf = "#5da35a"): string =>
	at(0, 0, `<path d="M0 0V-50" stroke="#7d5638" stroke-width="10" stroke-linecap="round"/><circle cx="-14" cy="-62" r="24" fill="${leaf}"/><circle cx="16" cy="-66" r="26" fill="${leaf}"/><circle cy="-88" r="25" fill="${leaf}"/><circle cx="-6" cy="-96" r="9" fill="#fff" opacity=".2"/>`, s);
/* ---------- on the site ---------- */
/** A tower crane; its hook hangs `reach` to the right and `drop` down. */
export const crane = (
	height = 280,
	reach = 200,
	drop = 60,
	load = "",
	colour = "#f0a020",
): string => {
	const braces = (length: number) => Math.floor(length / 24);
	return `<g stroke="${colour}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-12 0V${-height}M12 0V${-height}"/><path d="${times(braces(height), (i) => `M${i % 2 ? 12 : -12} ${-i * 24}L${i % 2 ? -12 : 12} ${-(i + 1) * 24}`)}" stroke-width="3.500"/><path d="M-90 ${-height}H${reach + 26}M-12 ${-height}L0 ${-height - 34}L12 ${-height}M0 ${-height - 34}L${reach + 10} ${-height}M0 ${-height - 34}L-84 ${-height}"/></g>${box(-96, -height, 40, 26, "#6b7480", 3)}${box(-26, -height + 2, 30, 30, "#2563a8", 4)}${box(-20, -height + 7, 18, 14, "#cfeaf5", 2)}<path d="M${reach} ${-height}V${-height + drop}" stroke="${INK}" stroke-width="3.500"/>${at(reach, -height + drop, `${dot(0, 0, 6, INK)}${load}`)}`;
};
export const brick = (
	x: number,
	y: number,
	w: number,
	h: number,
	colour = "#cf6b4a",
): string =>
	`${box(x + 1.5, y + 1.5, w - 3, h - 3, colour, Math.min(5, h / 6))}${box(x + 4, y + 4, w - 8, Math.max(2, h * 0.14), "#fff", 2, 'opacity=".3"')}`;
/** Red and white barrier; origin: its left end. */
export const barrier = (w = 120): string =>
	`<path d="M14 0V-40M${w - 14} 0V-40" stroke="#8a94a0" stroke-width="7" stroke-linecap="round"/>${box(0, -48, w, 20, "#fff", 4)}<path d="${times(Math.floor(w / 30), (i) => `M${8 + i * 30}-48h14l-8 20h-14z`)}" fill="#d2432f"/>${box(0, -48, w, 20, "none", 4, `stroke="${INK}" stroke-width="2.500"`)}`;
/* ---------- vehicles ---------- */
/** Origin: middle of its lower edge. */
export const tram = (sign = "", colour = "#d2432f"): string =>
	`<path d="M-20-88L0-108 20-88" fill="none" stroke="#3f4b5a" stroke-width="4"/>${box(-92, -86, 184, 76, colour, 16)}${box(-92, -30, 184, 10, "#fffdf6")}${times(4, (i) => box(-80 + i * 42, -74, 33, 34, "#cfeaf5", 5))}${dot(-52, -6, 11, INK)}${dot(-28, -6, 11, INK)}${dot(28, -6, 11, INK)}${dot(52, -6, 11, INK)}${sign}`;
export const bus = (colour = "#2f8fce", s = 1): string =>
	at(0, 0, `${box(-90, -92, 180, 80, colour, 14)}${times(4, (i) => box(-80 + i * 36, -80, 30, 32, "#dff1fa", 4))}${box(64, -80, 22, 60, "#dff1fa", 4)}${box(-90, -40, 152, 8, "#fff", 0, 'opacity=".7"')}${dot(-50, -10, 16, INK)}${dot(-50, -10, 6, "#c9cfd6")}${dot(50, -10, 16, INK)}${dot(50, -10, 6, "#c9cfd6")}`, s);

/* ---------- number lines ---------- */
export interface Scale {
	x0: number;
	x1: number;
	y: number;
	min: number;
	max: number;
}
export const placeOn = (s: Scale, value: number): number =>
	s.x0 + ((s.x1 - s.x0) * (value - s.min)) / (s.max - s.min);
export const readOff = (s: Scale, x: number): number =>
	s.min + ((x - s.x0) / (s.x1 - s.x0)) * (s.max - s.min);
/** Ticks every `step`, long ones every `long`. */
export const ticks = (
	s: Scale,
	step: number,
	long: number,
	colour = INK,
): string => {
	const count = Math.round((s.max - s.min) / step);
	return stroke(
		times(count + 1, (i) => {
			const value = s.min + i * step;
			const half = Math.round(value / step) % Math.round(long / step) ? 11 : 20;
			return `M${r1(placeOn(s, value))} ${s.y - half}V${s.y + half}`;
		}),
		colour,
		4.5,
	);
};
export const axis = (
	x0: number,
	x1: number,
	y: number,
	colour = INK,
	width = 6,
): string =>
	`${line(x0, y, x1 - 18, y, colour, width)}${shape([[x1, y], [x1 - 24, y - 12], [x1 - 24, y + 12]], colour)}`;
