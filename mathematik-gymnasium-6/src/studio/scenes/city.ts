import { box, dot, INK, times } from "./ink";
import { at } from "./picture";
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
