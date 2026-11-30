import { shellsOf } from "./chemistry";
import { small } from "./draw";
import { circle, esc, line, path, polar, r1, rect, text } from "./svg";

/**
 * Building blocks of the chemistry and biology drawings: option lists,
 * badges, the shell model, vessels and pathogens. Colours come from the
 * "ch-*" classes in styles.css (light and dark theme); where a colour carries
 * meaning (indicator, flame), the drawing names it as text as well.
 */

/** Split a text into lines of at most `max` characters, at spaces. */
export function wrap(content: string, max: number): string[] {
	const lines: string[] = [];
	let current = "";
	for (const word of content.split(/\s+/)) {
		if (!word) continue;
		if (current && (current + " " + word).length > max) {
			lines.push(current);
			current = word;
		} else current = current ? current + " " + word : word;
	}
	if (current) lines.push(current);
	return lines;
}

/** Shorten a label to `max` characters with an ellipsis. */
export function clip(content: string, max: number): string {
	return content.length <= max ? content : content.slice(0, max - 1).trimEnd() + "…";
}

/** Several lines of text, `gap` apart, starting at baseline y. */
export function lines(x: number, y: number, rows: string[], cls = "ph-small", anchor: "start" | "middle" | "end" = "start", gap = 17): string {
	return rows.map((row, i) => text(x, y + i * gap, row, cls, anchor)).join("");
}

export type Mark = "ok" | "bad" | "";

/**
 * A column of options, the selected one highlighted. `mark` adds a ✓ or ✗
 * per row once that row has been chosen, so learners see the verdict in place.
 */
export function optionList(x: number, y: number, w: number, names: readonly string[], selected: number, mark: (i: number) => Mark = () => "", row = 26, maxChars = 34): string {
	return names
		.map((name, i) => {
			const top = y + i * row;
			const active = i === selected;
			const m = active ? mark(i) : "";
			return (
				rect(x, top, w, row - 4, active ? (m === "bad" ? "ph-bad" : "ph-ok") : "ph-panel", 'rx="7"') +
				text(x + 10, top + row / 2 + 2, clip(name, maxChars), active ? "ch-option active" : "ch-option") +
				(m ? text(x + w - 10, top + row / 2 + 3, m === "ok" ? "✓" : "✗", m === "ok" ? "ph-good" : "ph-warn", "end") : "")
			);
		})
		.join("");
}

/** A rounded badge with centred text. */
export function badge(x: number, y: number, w: number, caption: string, cls: "ph-ok" | "ph-bad" | "ph-panel" = "ph-panel", h = 30): string {
	return rect(x, y, w, h, cls, 'rx="10"') + text(x + w / 2, y + h / 2 + 5, caption, "ch-badge", "middle");
}

/** Bohr shell model: nucleus with its proton number, electrons on up to four shells. */
export function shellModel(cx: number, cy: number, protons: number, electrons: number, symbol: string, radius = 26, step = 24, highlightOuter = true): string {
	const shells = shellsOf(electrons);
	let out = "";
	shells.forEach((count, s) => {
		const r = radius + step * (s + 1);
		const outer = s === shells.length - 1;
		out += circle(cx, cy, r, outer && highlightOuter ? "ch-shell outer" : "ch-shell");
		for (let i = 0; i < count; i++) {
			const p = polar(cx, cy, r, 90 + (360 * i) / count + s * 11);
			out += circle(p.x, p.y, 5, outer && highlightOuter ? "ch-electron outer" : "ch-electron");
		}
	});
	return out + circle(cx, cy, radius, "ch-nucleus") + text(cx, cy - 2, symbol, "ch-nucleus-text", "middle") + text(cx, cy + 14, protons + "+", "ch-nucleus-small", "middle");
}

/** Empty shells for a model whose electrons left: dashed ring. */
export function ghostShell(cx: number, cy: number, r: number): string {
	return circle(cx, cy, r, "ch-shell ghost");
}

/** A beaker with liquid up to `level` (0 to 1); `fill` is a CSS colour or a class. */
export function beaker(x: number, y: number, w: number, h: number, level: number, fill: string): string {
	const lh = Math.max(0, Math.min(1, level)) * (h - 8);
	const liquid = fill.startsWith("#") ? rect(x + 3, y + h - 3 - lh, w - 6, lh, "ch-liquid", `style="fill:${fill}"`) : rect(x + 3, y + h - 3 - lh, w - 6, lh, fill);
	return liquid + path(`M${x - 6} ${y} L${x} ${y + 6} L${x} ${y + h} L${x + w} ${y + h} L${x + w} ${y + 6} L${x + w + 6} ${y}`, "ch-glass");
}

/** An upright test tube, liquid up to `level` (0 to 1). */
export function testTube(x: number, y: number, w: number, h: number, level: number, fill: string): string {
	const r = w / 2;
	const top = y + h - r - Math.max(0, Math.min(1, level)) * (h - r);
	const style = fill.startsWith("#") ? `style="fill:${fill}"` : "";
	const cls = fill.startsWith("#") ? "ch-liquid" : fill;
	return (
		path(`M${x} ${r1(top)} L${x} ${y + h - r} A${r} ${r} 0 0 0 ${x + w} ${y + h - r} L${x + w} ${r1(top)} Z`, cls, style) +
		path(`M${x} ${y} L${x} ${y + h - r} A${r} ${r} 0 0 0 ${x + w} ${y + h - r} L${x + w} ${y}`, "ch-glass")
	);
}

/** Rising gas bubbles inside a vessel. */
export function bubbles(x: number, y: number, w: number, h: number, n: number): string {
	let out = "";
	for (let i = 0; i < n; i++) {
		const bx = x + ((i * 37) % 100) / 100 * w;
		const by = y + h - ((i * 53) % 100) / 100 * h;
		out += circle(bx, by, 3 + (i % 3), "ch-bubble");
	}
	return out;
}

/** A virus: round capsule with spikes. */
export function virus(cx: number, cy: number, r = 16): string {
	let spikes = "";
	for (let a = 0; a < 360; a += 45) {
		const p = polar(cx, cy, r, a);
		const q = polar(cx, cy, r + 7, a);
		spikes += line(p.x, p.y, q.x, q.y, "ch-spike") + circle(q.x, q.y, 2.5, "ch-virus");
	}
	return spikes + circle(cx, cy, r, "ch-virus");
}

/** A rod-shaped bacterium with a flagellum. */
export function bacterium(cx: number, cy: number, w = 44, h = 20): string {
	return path(`M${cx + w / 2} ${cy} q14 -8 22 0 q8 8 18 0`, "ch-flagellum") + rect(cx - w / 2, cy - h / 2, w, h, "ch-bacterium", `rx="${h / 2}"`);
}

/** A fungus: hyphae with spore heads. */
export function fungus(cx: number, cy: number): string {
	return (
		path(`M${cx - 26} ${cy + 14} Q${cx - 10} ${cy - 4} ${cx} ${cy + 14} Q${cx + 12} ${cy - 6} ${cx + 26} ${cy + 14}`, "ch-hypha") +
		line(cx, cy + 14, cx, cy - 12, "ch-hypha") +
		circle(cx, cy - 16, 6, "ch-fungus") +
		line(cx - 14, cy + 6, cx - 18, cy - 8, "ch-hypha") +
		circle(cx - 19, cy - 12, 5, "ch-fungus")
	);
}

/** A pathogen picture for "Virus", "Bakterium" or "Pilz". */
export function pathogen(agent: string, cx: number, cy: number): string {
	if (agent === "Virus") return virus(cx, cy);
	if (agent === "Bakterium") return bacterium(cx - 6, cy);
	if (agent === "Pilz") return fungus(cx, cy);
	return small(cx, cy + 4, "?");
}

/** Axes for a small chart with an x and a y caption. */
export function axes(x: number, y: number, w: number, h: number, xCaption: string, yCaption: string): string {
	return (
		line(x, y + h, x + w, y + h, "ph-axis") +
		line(x, y + h, x, y, "ph-axis") +
		small(x + w, y + h + 18, xCaption, "end") +
		small(x - 4, y - 8, yCaption, "start")
	);
}

/** A polyline through function values sampled on [x0, x1]. */
export function curve(f: (t: number) => number, t0: number, t1: number, toX: (t: number) => number, toY: (v: number) => number, cls: string, samples = 80): string {
	const pts: string[] = [];
	for (let i = 0; i <= samples; i++) {
		const t = t0 + ((t1 - t0) * i) / samples;
		pts.push(`${r1(toX(t))},${r1(toY(f(t)))}`);
	}
	return `<polyline points="${pts.join(" ")}" class="${cls}" />`;
}

/** A coloured swatch with an inline colour (indicator, flame) and its name. */
export function swatch(x: number, y: number, w: number, h: number, hex: string, caption: string): string {
	return rect(x, y, w, h, "ch-swatch", `rx="6" style="fill:${hex}"`) + small(x + w / 2, y + h + 15, caption);
}

/** Text in a box, wrapped to fit (for short facts inside a drawing). */
export function noteBox(x: number, y: number, w: number, content: string, cls: "ph-panel" | "ph-ok" | "ph-bad" = "ph-panel", maxChars = Math.floor(w / 7)): string {
	const rows = wrap(content, maxChars).slice(0, 4);
	const h = 14 + rows.length * 17;
	return rect(x, y, w, h, cls, 'rx="9"') + lines(x + 10, y + 20, rows, "ch-note");
}

export { esc };
