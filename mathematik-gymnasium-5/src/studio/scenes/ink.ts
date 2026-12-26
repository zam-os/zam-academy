// Colours, lettering and small marks that every drawing of the town shares.
// A drawing is 800 units wide; lettering has at least 35 units, so it can
// still be read on a phone.
import { fmt } from "../../exercises/format";
import { at } from "./picture";

export const INK = "#23303f";
export const PAPER = "#fffdf6";
export const BLUE = "#2563a8";
export const RED = "#c2382a";
export const GREEN = "#2c7d42";
export const AMBER = "#f7b52c";
export const ORANGE = "#d96a1c";
export const VIOLET = "#7446a8";
export const TEAL = "#12797a";
/** The first number, the second number, and what comes out. */
export const ONE = BLUE;
export const TWO = ORANGE;

export const whole = (value: number): string => fmt(value, 0);
/** A negative number inside a term needs its brackets. */
export const signed = (n: number): string => (n < 0 ? `(${whole(n)})` : whole(n));
export const r1 = (value: number): number => Math.round(value * 10) / 10;
type Anchor = "start" | "middle" | "end";

/** Bold lettering with its middle at x, y. */
export const text = (
	x: number,
	y: number,
	value: string,
	size = 40,
	colour = INK,
	anchor: Anchor = "middle",
): string =>
	`<text x="${r1(x)}" y="${r1(y + size * 0.36)}" font-size="${size}" font-weight="700" text-anchor="${anchor}" fill="${colour}">${value}</text>`;
/** The same on a restless ground: a light rim keeps it readable. */
export const rimmed = (
	x: number,
	y: number,
	value: string,
	size = 40,
	colour = INK,
	anchor: Anchor = "middle",
	rim = PAPER,
): string =>
	`<g stroke="${rim}" stroke-width="9" stroke-linejoin="round" paint-order="stroke">${text(x, y, value, size, colour, anchor)}</g>`;

/** Roughly how wide a bold word is, with room at both ends. */
export const widthOf = (value: string, size = 40): number =>
	([...value].reduce(
		(sum, letter) =>
			sum +
			(/[mMwWHN…]/.test(letter)
				? 38
				: /[ijltfI.,:;!?’ ]/.test(letter)
					? 13
					: /[A-ZÄÖÜ]/.test(letter)
						? 30
						: 24),
		30,
	) *
		size) /
	40;
/** A sign as wide as its word. It never sticks out of the picture. */
export const plate = (
	x: number,
	y: number,
	value: string,
	fill = PAPER,
	colour = INK,
	size = 40,
	w = widthOf(value, size),
): string => {
	const h = size * 1.4;
	const inside = Math.min(Math.max(x, w / 2 + 6), 794 - w / 2);
	return `<g><rect x="${r1(inside - w / 2)}" y="${r1(y - h / 2)}" width="${r1(w)}" height="${r1(h)}" rx="11" fill="${fill}" stroke="#23303f" stroke-opacity=".28" stroke-width="3"/>${text(inside, y, value, size, colour)}</g>`;
};
export const box = (
	x: number,
	y: number,
	w: number,
	h: number,
	fill: string,
	rx = 0,
	more = "",
): string =>
	`<rect x="${r1(Math.min(x, x + w))}" y="${r1(Math.min(y, y + h))}" width="${r1(Math.abs(w))}" height="${r1(Math.abs(h))}" ${rx ? `rx="${rx}"` : ""} fill="${fill}" ${more}/>`;
export const dot = (
	x: number,
	y: number,
	r: number,
	fill: string,
	more = "",
): string =>
	`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${more}/>`;
export const stroke = (
	d: string,
	colour = INK,
	width = 5,
	more = "",
): string =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const line = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	colour = INK,
	width = 5,
	more = "",
): string =>
	stroke(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, colour, width, more);
export const shape = (
	points: [number, number][],
	fill: string,
	more = "",
): string =>
	`<polygon points="${points.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ")}" fill="${fill}" ${more}/>`;
/** A straight arrow; its tip lies exactly on the end point. */
export function arrow(
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	colour = INK,
	width = 7,
): string {
	const length = Math.hypot(x2 - x1, y2 - y1);
	if (length < 2) return "";
	const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
	const tip = Math.min(24, length * 0.6);
	const [bx, by] = [x2 - ux * tip, y2 - uy * tip];
	const half = tip * 0.6;
	return `${line(x1, y1, bx, by, colour, width)}${shape(
		[
			[x2, y2],
			[bx - uy * half, by + ux * half],
			[bx + uy * half, by - ux * half],
		],
		colour,
	)}`;
}
/** A jump from x1 to x2 above the line y, with a tip at its end. */
export function jump(
	x1: number,
	x2: number,
	y: number,
	height: number,
	colour = GREEN,
	width = 7,
): string {
	const way = Math.sign(x2 - x1);
	if (!way) return "";
	return `${stroke(`M${r1(x1)} ${y}Q${r1((x1 + x2) / 2)} ${r1(y - 2 * height)} ${r1(x2 - way * 5)} ${y - 10}`, colour, width)}${shape(
		[
			[x2, y],
			[x2 - way * 25, y - 15],
			[x2 - way * 2, y - 30],
		],
		colour,
	)}`;
}
const flat = (label: string): string =>
	label.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
/** The frame of a model. Its points can be reached by key, so it is a group. */
export const drawing = (label: string, inside: string): string =>
	`<svg class="scene picture lab" viewBox="0 0 800 400" role="group" aria-label="${flat(label)}">${inside}</svg>`;
/** A point to drag; the clear circle around it makes it easy to hit. */
export const grip = (
	id: string,
	x: number,
	y: number,
	label: string,
	colour = AMBER,
): string =>
	`<g class="grip" data-handle="${id}" tabindex="0" role="button" aria-label="${label}, ziehen oder Pfeiltasten"><circle cx="${r1(x)}" cy="${r1(y)}" r="46" fill="transparent"/><circle class="grip-ring" cx="${r1(x)}" cy="${r1(y)}" r="30" fill="${colour}" fill-opacity=".3"/><circle cx="${r1(x)}" cy="${r1(y)}" r="19" fill="${colour}" stroke="#fff" stroke-width="5"/><circle cx="${r1(x)}" cy="${r1(y)}" r="21.500" fill="none" stroke="${INK}" stroke-width="2.500"/></g>`;
/** Parts with a key drop in when they are new; see drawBench. */
export const part = (key: string, art: string): string =>
	`<g data-k="${key}">${art}</g>`;
export const times = (
	n: number,
	draw: (index: number) => string,
): string => Array.from({ length: n }, (_, i) => draw(i)).join("");
export const clampTo = (value: number, low: number, high: number): number =>
	Math.min(high, Math.max(low, value));
/** A tick that something fits, and a cross that it does not. */
export const tick = (x: number, y: number, s = 1): string =>
	at(x, y, `<circle r="26" fill="${GREEN}"/>${stroke("M-12 1L-3 11 13-9", "#fff", 7)}`, s);
export const cross = (x: number, y: number, s = 1): string =>
	at(x, y, `<circle r="26" fill="${RED}"/>${stroke("M-10-10L10 10M10-10L-10 10", "#fff", 7)}`, s);
