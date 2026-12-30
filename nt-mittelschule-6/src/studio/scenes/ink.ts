// Shared colour constants and safe word-plate lettering for 800×400 scenes.
import { at } from "./picture";
import { text } from "./props";

export const INK = "#222b38";
export const SLATE = "#4b5a6e";
export const BLUE = "#1d58a8";
export const BLUE_SOFT = "#ddebfb";
export const TEAL = "#0f6d66";
export const TEAL_SOFT = "#d8f2ee";
export const GREEN = "#246f3b";
export const GREEN_SOFT = "#ddf5e4";
export const RED = "#b8332a";
export const RED_SOFT = "#fde5e3";
export const AMBER = "#944f08";
export const AMBER_SOFT = "#fef0d2";
export const PLUM = "#8d2f58";
export const PLUM_SOFT = "#f8e2ec";
export const INDIGO = "#4538b5";
export const INDIGO_SOFT = "#e4e3fb";
export const PAPER = "#fffdf6";

/** Roughly how wide a bold word is, with padding on both sides. */
export const widthOf = (value: string, size = 36): number =>
	([...value].reduce(
		(sum, letter) =>
			sum +
			(/[mMwWHN…]/.test(letter)
				? 37
				: /[ijltfI.,:;!?’'"\-() ]/.test(letter)
					? 15
					: /[A-ZÄÖÜ]/.test(letter)
						? 30
						: 24),
		34,
	) *
		Math.max(36, size)) /
	40;

export const plate = (
	w: number,
	value: string,
	fill = PAPER,
	colour = INK,
	size = 36,
): string => {
	const safeW = Math.min(w, 776);
	const h = Math.round(Math.max(36, size) * 1.46);
	return `<rect x="${(-safeW / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${safeW.toFixed(1)}" height="${h}" rx="11" fill="${fill}" stroke="#b8b1a2" stroke-width="3"/>${text(value, size, colour)}`;
};

/** A word pill as wide as its text, clamped strictly inside the 800×400 frame. */
export const label = (
	x: number,
	y: number,
	value: string,
	fill = PAPER,
	colour = INK,
	size = 36,
): string => {
	const w = Math.min(widthOf(value, size), 776);
	const insideX = Math.min(Math.max(x, w / 2 + 12), 788 - w / 2);
	const insideY = Math.min(Math.max(y, 34), 366);
	return at(insideX, insideY, plate(w, value, fill, colour, size));
};

/** A compact molecule ball (H white/blue-grey, O red, C dark). */
export const atom = (
	x: number,
	y: number,
	r: number,
	fill: string,
	stroke = "#222b38",
): string =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3.5"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${(r * 0.24).toFixed(1)}" fill="#fff" opacity=".65"/>`;
