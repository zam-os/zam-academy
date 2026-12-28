// Lettering and small effects that every scene of the journey shares.
import { at, when } from "./picture";
import { bubble, text, tile } from "./props";

export const INK = "#2a2430";
export const BLUE = "#2f5fa8";
export const RED = "#b8332a";
export const GREEN = "#2c7040";
export const PURPLE = "#74408f";
export const BROWN = "#8a5200";
export const TEAL = "#12696b";

/** Text that starts at x; may hold tspans. */
export const line = (
	value: string,
	x: number,
	y: number,
	colour = INK,
	size = 44,
): string =>
	`<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${colour}">${value}</text>`;
export const ink = (value: string, colour: string): string =>
	`<tspan fill="${colour}">${value}</tspan>`;
export const plate = (
	w: number,
	value: string,
	fill = "#fffdf6",
	colour = INK,
	size = 40,
): string =>
	`<rect x="${-w / 2}" y="-29" width="${w}" height="58" rx="10" fill="${fill}" stroke="#cfc3a8" stroke-width="3"/>${text(value, size, colour)}`;
export const glow = (x: number, y: number, rx: number, ry = rx): string =>
	`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff2a8" opacity=".85"/>`;

/** Roughly how wide a bold word is, with room at both ends. */
export const widthOf = (value: string, size = 40): number =>
	([...value].reduce(
		(sum, letter) =>
			sum +
			(/[mMwWHN…]/.test(letter)
				? 39
				: /[ijltfI.,!?’\u202f\u00a0 ]/.test(letter)
					? 15
					: /[A-ZÄÖÜÉÈÀÊÇ]/.test(letter)
						? 31
						: 25),
		26,
	) *
		size) /
	40;
/** A word card as wide as its word. */
export const label = (
	x: number,
	y: number,
	value: string,
	fill = "#fffdf6",
	colour = INK,
	size = 40,
): string => at(x, y, plate(widthOf(value, size), value, fill, colour, size));
/** A speech bubble as wide as its words; the tail points to tx, ty. */
export const speech = (
	x: number,
	y: number,
	value: string,
	tx: number,
	ty: number,
	colour = "#fffdf6",
	size = 42,
): string =>
	at(
		x,
		y,
		bubble(widthOf(value, size) + 14, 76, tx, ty, text(value, size), colour),
	);

/** A sentence in one line around `middle`; each word may have its colour. */
export const laid = (
	words: [value: string, colour?: string][],
	middle: number,
	y: number,
	size = 52,
	/** Drawn at the middle of a word, with half its width. */
	extra?: (i: number, x: number, half: number) => string,
): string => {
	const widths = words.map(([value]) => widthOf(value, size) - size * 0.32);
	let x = middle - widths.reduce((sum, w) => sum + w, 0) / 2;
	return words
		.map(([value, colour = INK], i) => {
			x += widths[i];
			const centre = Math.round(x - widths[i] / 2);
			return `${at(centre, y, text(value, size, colour))}${extra?.(i, centre, widths[i] / 2) ?? ""}`;
		})
		.join("");
};

export type Word = [value: string, looks?: string, colour?: string];
export const centres = (words: Word[], middle = 400): number[] => {
	const all = words.reduce((sum, [value]) => sum + widthOf(value) + 10, -10);
	let x = middle - all / 2;
	return words.map(([value]) => {
		const w = widthOf(value);
		x += w + 10;
		return x - 10 - w / 2;
	});
};
/** A sentence laid out in word cards. A card lights up in its looks. */
export const row = (y: number, words: Word[], middle = 400): string => {
	const xs = centres(words, middle);
	return words
		.map(([value, looks, colour = BLUE], i) =>
			at(
				xs[i],
				y,
				`${plate(widthOf(value), value)}${looks ? when(looks, plate(widthOf(value), value, colour, "#fff")) : ""}`,
			),
		)
		.join("");
};
export const letters = (
	value: string[],
	x: number,
	y: number,
	colour: (i: number) => string,
	w = 60,
): string =>
	value
		.map((l, i) =>
			at(x + (i - (value.length - 1) / 2) * (w + 6), y, tile(l, colour(i), w, 76)),
		)
		.join("");
export const rain = `<g stroke="#e4f3fb" stroke-width="4" stroke-linecap="round" opacity=".8">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 137) % 800} ${(i * 71) % 300}l-8 28"/>`).join("")}</g>`;
/** A tag with a price or a number on a string. */
export const tag = (value: string, colour = "#fffdf6"): string =>
	`<path d="M0-44C-6-34-4-28 0-24" fill="none" stroke="#5c4632" stroke-width="4"/><path d="M-${widthOf(value) / 2} -8L0-28 ${widthOf(value) / 2}-8V34H-${widthOf(value) / 2}Z" fill="${colour}" stroke="#cfc3a8" stroke-width="3"/>${at(0, 12, text(value, 40))}`;
