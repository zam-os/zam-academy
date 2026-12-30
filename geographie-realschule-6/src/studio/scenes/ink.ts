// Consistent high-contrast label pills & palette for every 800×400 picture.
// Font size defaults to 38 (>= 14 px even when scaled to a 320 px phone).
import { at } from "./picture";
import { text } from "./props";

export const INK = "#222b3a";
export const PAPER = "#fffdf6";
export const BLUE = "#1d5794";
export const BLUE_SOFT = "#e3f0fc";
export const TEAL = "#106770";
export const TEAL_SOFT = "#ddf3f4";
export const GREEN = "#206b39";
export const GREEN_SOFT = "#e1f4e6";
export const AMBER = "#8c5200";
export const AMBER_SOFT = "#fcf0d6";
export const RED = "#a82b24";
export const RED_SOFT = "#fde8e6";
export const PLUM = "#7c3770";
export const PLUM_SOFT = "#f7e6f4";

export const widthOf = (value: string, size = 38): number =>
	([...value].reduce(
		(sum, ch) =>
			sum +
			(/[mMwWHN…]/.test(ch)
				? 36
				: /[ijltfI.,!?’ ·:/\-()]/.test(ch)
					? 15
					: /[A-ZÄÖÜ]/.test(ch)
						? 29
						: 24),
		28,
	) *
		size) /
	38;

export const plate = (
	w: number,
	value: string,
	fill = PAPER,
	colour = INK,
	size = 38,
): string => {
	const h = Math.round(size * 1.48);
	return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="11" fill="${fill}" stroke="#c9bda4" stroke-width="3"/>${text(value, size, colour)}`;
};

/** Clamped pill label guaranteed to stay inside the 800×400 SVG frame. */
export const label = (
	x: number,
	y: number,
	value: string,
	fill = PAPER,
	colour = INK,
	size = 38,
): string => {
	const w = widthOf(value, size);
	const insideX = Math.min(Math.max(x, w / 2 + 8), 792 - w / 2);
	const insideY = Math.min(Math.max(y, 34), 366);
	return at(insideX, insideY, plate(w, value, fill, colour, size));
};
