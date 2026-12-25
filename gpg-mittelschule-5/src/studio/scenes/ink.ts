// Lettering and small effects that every scene of the journey shares.
import { at } from "./picture";
import { bubble, text } from "./props";

export const INK = "#2a2430";
export const BLUE = "#2f5fa8";
export const RED = "#b8332a";
export const GREEN = "#2c7040";
export const PURPLE = "#74408f";
export const BROWN = "#8a5200";
export const plate = (
	w: number,
	value: string,
	fill = "#fffdf6",
	colour = INK,
	size = 40,
): string =>
	`<rect x="${-w / 2}" y="-29" width="${w}" height="58" rx="10" fill="${fill}" stroke="#cfc3a8" stroke-width="3"/>${text(value, size, colour)}`;

/** Roughly how wide a bold word is, with room at both ends. */
export const widthOf = (value: string, size = 40): number =>
	([...value].reduce(
		(sum, letter) =>
			sum +
			(/[mMwWHN…]/.test(letter)
				? 39
				: /[ijltfI.,!?’ ]/.test(letter)
					? 15
					: /[A-ZÄÖÜ]/.test(letter)
						? 31
						: 25),
		26,
	) *
		size) /
	40;
/** A word card as wide as its word. It never sticks out of the picture. */
export const label = (
	x: number,
	y: number,
	value: string,
	fill = "#fffdf6",
	colour = INK,
	size = 40,
): string => {
	const w = widthOf(value, size);
	const inside = Math.min(Math.max(x, w / 2 + 6), 794 - w / 2);
	return at(
		inside,
		Math.min(Math.max(y, 35), 365),
		plate(w, value, fill, colour, size),
	);
};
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
/** A tag with a price or a number on a string. */
export const tag = (value: string, colour = "#fffdf6"): string =>
	`<path d="M0-44C-6-34-4-28 0-24" fill="none" stroke="#5c4632" stroke-width="4"/><path d="M-${widthOf(value) / 2} -8L0-28 ${widthOf(value) / 2}-8V34H-${widthOf(value) / 2}Z" fill="${colour}" stroke="#cfc3a8" stroke-width="3"/>${at(0, 12, text(value, 40))}`;
