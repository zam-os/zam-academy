import type { EnergyForm } from "./physics";
import { ENERGY_FORMS } from "./physics";
import { arrow, circle, esc, line, open, path, polar, r1, rect, text } from "./svg";

/**
 * Building blocks of the physics drawings. Colours come from the "ph-*"
 * classes in styles.css, so every drawing follows the light and dark theme;
 * labels repeat what a colour means (N/S, energy names), so colour is never
 * the only cue.
 */

export const frame = (description: string, figure: string): string =>
	open(description) + figure + "</svg>";

export const title = (x: number, y: number, label: string): string =>
	text(x, y, label, "ph-title", "middle");

export const label = (x: number, y: number, caption: string, anchor: "start" | "middle" | "end" = "middle"): string =>
	text(x, y, caption, "ph-label", anchor);

export const small = (x: number, y: number, caption: string, anchor: "start" | "middle" | "end" = "middle"): string =>
	text(x, y, caption, "ph-small", anchor);

/** A bar magnet centred at (x, y); `northRight` puts the red north pole on the right. */
export function barMagnet(x: number, y: number, w: number, h: number, northRight = true): string {
	const left = northRight ? ["ph-south", "S"] : ["ph-north", "N"];
	const right = northRight ? ["ph-north", "N"] : ["ph-south", "S"];
	return (
		rect(x - w / 2, y - h / 2, w / 2, h, left[0], 'rx="4"') +
		rect(x, y - h / 2, w / 2, h, right[0], 'rx="4"') +
		text(x - w / 4, y + 6, left[1], "ph-pole-text", "middle") +
		text(x + w / 4, y + 6, right[1], "ph-pole-text", "middle")
	);
}

/** A vertical bar magnet; `northUp` puts the north pole on top. */
export function verticalMagnet(x: number, y: number, w: number, h: number, northUp = true): string {
	const top = northUp ? ["ph-north", "N"] : ["ph-south", "S"];
	const bottom = northUp ? ["ph-south", "S"] : ["ph-north", "N"];
	return (
		rect(x - w / 2, y - h / 2, w, h / 2, top[0], 'rx="4"') +
		rect(x - w / 2, y, w, h / 2, bottom[0], 'rx="4"') +
		text(x, y - h / 4 + 6, top[1], "ph-pole-text", "middle") +
		text(x, y + h / 4 + 6, bottom[1], "ph-pole-text", "middle")
	);
}

/** A compass whose red north end points towards `angle` (degrees, 0 = right, counter-clockwise). */
export function compass(x: number, y: number, angle: number, r = 16): string {
	const tip = polar(x, y, r - 3, angle);
	const tail = polar(x, y, r - 3, angle + 180);
	const left = polar(x, y, 4, angle + 90);
	const right = polar(x, y, 4, angle - 90);
	return (
		circle(x, y, r, "ph-compass") +
		`<polygon points="${r1(tip.x)},${r1(tip.y)} ${r1(left.x)},${r1(left.y)} ${r1(right.x)},${r1(right.y)}" class="ph-needle-n" />` +
		`<polygon points="${r1(tail.x)},${r1(tail.y)} ${r1(left.x)},${r1(left.y)} ${r1(right.x)},${r1(right.y)}" class="ph-needle-s" />` +
		circle(x, y, 2, "ph-pivot")
	);
}

/** A coil drawn as `turns` upright windings (ellipses) between x1 and x2 around the axis y. */
export function coil(x1: number, x2: number, y: number, turns: number, h = 46, cls = "ph-coil"): string {
	const n = Math.max(1, Math.round(turns));
	const step = (x2 - x1) / n;
	const rx = Math.max(2.5, Math.min(9, step * 0.4));
	let out = "";
	for (let i = 0; i < n; i++) {
		const cx = x1 + (i + 0.5) * step;
		out += `<ellipse cx="${r1(cx)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(h / 2)}" class="${cls}" />`;
	}
	return out;
}

/** A coil around a vertical core: `turns` flat windings stacked between y1 and y2. */
export function vcoil(x: number, y1: number, y2: number, turns: number, w = 60, cls = "ph-coil"): string {
	const n = Math.max(1, Math.round(turns));
	const step = (y2 - y1) / n;
	const ry = Math.max(2.5, Math.min(8, step * 0.4));
	let out = "";
	for (let i = 0; i < n; i++) {
		out += `<ellipse cx="${r1(x)}" cy="${r1(y1 + (i + 0.5) * step)}" rx="${r1(w / 2)}" ry="${r1(ry)}" class="${cls}" />`;
	}
	return out;
}

/** A circuit lamp symbol (circle with cross), glowing when on. */
export function lamp(x: number, y: number, on: boolean, r = 15): string {
	const d = r * 0.7;
	return (
		(on ? circle(x, y, r + 9, "ph-glow") : "") +
		circle(x, y, r, on ? "ph-lamp on" : "ph-lamp") +
		line(x - d, y - d, x + d, y + d, "ph-wire thin") +
		line(x - d, y + d, x + d, y - d, "ph-wire thin")
	);
}

/** A voltage source symbol: long and short plate, + on the long one. */
export function cell(x: number, y: number): string {
	return (
		line(x - 5, y - 18, x - 5, y + 18, "ph-wire") +
		line(x + 5, y - 10, x + 5, y + 10, "ph-wire thick") +
		small(x - 10, y - 22, "+") +
		small(x + 10, y - 22, "−")
	);
}

/** A switch between (x, y) and (x + 40, y), open or closed. */
export function switchSymbol(x: number, y: number, closed: boolean): string {
	return (
		circle(x, y, 3, "ph-dot") +
		circle(x + 40, y, 3, "ph-dot") +
		(closed ? line(x, y, x + 40, y, "ph-wire") : line(x, y, x + 34, y - 18, "ph-wire"))
	);
}

/** A meter (V or A) with a needle at `share` of its range (−1 to 1, centre zero). */
export function meter(x: number, y: number, letter: string, share: number, r = 30): string {
	const s = Math.max(-1, Math.min(1, share));
	const tip = polar(x, y + 10, r - 6, 90 - 60 * s);
	return (
		circle(x, y, r, "ph-box") +
		path(`M${r1(x - r + 8)} ${r1(y + 2)} A${r - 6} ${r - 6} 0 0 1 ${r1(x + r - 8)} ${r1(y + 2)}`, "ph-scale") +
		line(x, y + 10, tip.x, tip.y, "ph-needle") +
		text(x, y + r - 6, letter, "ph-label", "middle")
	);
}

/** Two-line names for narrow boxes. */
const SPLIT: Record<EnergyForm, [string, string]> = {
	chem: ["chemische", "Energie"],
	heat: ["Wärme-", "energie"],
	kin: ["Bewegungs-", "energie"],
	spring: ["Spann-", "energie"],
	pot: ["Lage-", "energie"],
	el: ["elektrische", "Energie"],
	rad: ["Strahlungs-", "energie"],
	nuc: ["Kern-", "energie"],
};

/** A rounded box coloured by energy form, with the form's name (in two lines when the box is narrow). */
export function energyBox(x: number, y: number, w: number, form: EnergyForm, h = 34): string {
	const box = rect(x, y, w, h, "ph-e ph-e-" + form, 'rx="9"');
	if (w >= 128) return box + text(x + w / 2, y + h / 2 + 5, ENERGY_FORMS[form], "ph-e-text", "middle");
	const [a, b] = SPLIT[form];
	return box + text(x + w / 2, y + h / 2 - 2, a, "ph-e-text", "middle") + text(x + w / 2, y + h / 2 + 12, b, "ph-e-text", "middle");
}

/** An energy chain from left to right with arrows between the boxes. */
export function energyChain(x: number, y: number, width: number, forms: EnergyForm[]): string {
	if (forms.length === 0) return "";
	const gap = 22;
	const w = (width - gap * (forms.length - 1)) / forms.length;
	return forms
		.map((form, i) => {
			const bx = x + i * (w + gap);
			return (
				energyBox(bx, y, w, form, w >= 128 ? 34 : 40) +
				(i < forms.length - 1 ? arrow(bx + w + 2, y + 18, bx + w + gap - 2, y + 18, "ph-arrow", 2) : "")
			);
		})
		.join("");
}

/** A horizontal bar for a share 0 to 1 with a percentage label. */
export function shareBar(x: number, y: number, w: number, share: number, cls: string, caption: string): string {
	const s = Math.max(0, Math.min(1, share));
	return (
		rect(x, y, w, 22, "ph-box", 'rx="6"') +
		rect(x, y, Math.max(0, w * s), 22, cls, 'rx="6"') +
		small(x, y - 6, caption, "start")
	);
}

/** A sine or constant trace inside a box, as an oscilloscope shows it. */
export function trace(
	x: number,
	y: number,
	w: number,
	h: number,
	value: (t: number) => number,
	maxValue: number,
	cls = "ph-wave",
): string {
	const points: string[] = [];
	for (let i = 0; i <= 160; i++) {
		const t = i / 160;
		const v = value(t) / maxValue;
		points.push(`${r1(x + t * w)},${r1(y + h / 2 - (v * h) / 2)}`);
	}
	return (
		rect(x, y, w, h, "ph-screen", 'rx="8"') +
		line(x, y + h / 2, x + w, y + h / 2, "ph-axis") +
		`<polyline points="${points.join(" ")}" class="${cls}" />`
	);
}

/** Escaped text for an inline <tspan> free label (used rarely). */
export function plain(content: string): string {
	return esc(content);
}
