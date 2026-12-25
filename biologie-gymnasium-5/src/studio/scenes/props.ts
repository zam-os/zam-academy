// The prop store: places, furniture, laboratory glass and signs.
// Things stand on the origin unless their comment says otherwise.
import { at } from "./picture";
const wash = (id: string, top: string, bottom: string): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const idOf = (...colours: string[]) => `w${colours.join("").replace(/#/g, "")}`;

/* ---------- places ---------- */
export const indoor = (
	wall = "#f3dcb8",
	floor = "#b98555",
	trim = "#8e5f38",
): string =>
	`${wash(idOf(wall, floor), wall, "#fff6e4")}<path d="M0 312H800V400H0Z" fill="${floor}"/><path d="M0 312H800" stroke="${trim}" stroke-width="7"/><path d="M0 344H800M0 376H800M120 315V344M330 315V344M560 315V344M710 315V344M220 344V376M450 344V376M640 344V376" stroke="${trim}" stroke-width="2.5" opacity=".45"/>`;
export const outdoor = (
	top = "#8fcbe6",
	bottom = "#e6f5ea",
	hill = "#a3d08c",
	ground = "#76b567",
): string =>
	`${wash(idOf(top, bottom), top, bottom)}<path d="M0 270C140 214 270 226 410 268S680 300 800 246V400H0Z" fill="${hill}"/><path d="M0 322C170 292 330 306 480 322S700 340 800 316V400H0Z" fill="${ground}"/>`;
export const sun = (x: number, y: number, r = 34): string =>
	`<circle cx="${x}" cy="${y}" r="${r + 16}" fill="#ffe08a" opacity=".4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc94d"/>`;
/** Origin: its middle. */
export const cloud = (colour = "#ffffff"): string =>
	`<path d="M-62 22a24 24 0 0 1 8-46 38 38 0 0 1 70-10 27 27 0 0 1 42 20 20 20 0 0 1 2 36Z" fill="${colour}"/>`;
export const tree = (leaf = "#6aa65a", s = 1): string =>
	at(0, 0, `<path d="M-6 0C-8-60-4-96 4-126" stroke="#7d5638" stroke-width="20" stroke-linecap="round" fill="none"/><g fill="${leaf}"><circle cx="-30" cy="-134" r="42"/><circle cx="28" cy="-146" r="44"/><circle cy="-182" r="42"/></g><g fill="#fff" opacity=".16"><circle cx="-14" cy="-196" r="15"/><circle cx="34" cy="-164" r="12"/></g>`, s);
export const grass = (x: number, y: number, colour = "#4f9150"): string =>
	`<path d="M${x} ${y}q-6-22-14-30 16 6 18 30ZM${x + 4} ${y}q0-28 6-38 6 14 2 38ZM${x + 10} ${y}q8-20 18-26-4 16-12 26Z" fill="${colour}"/>`;

/* ---------- furniture and paper ---------- */
export const table = (w = 260, colour = "#c98a55", h = 86): string =>
	`<path d="M${-w / 2 + 18} ${-h + 8}V0M${w / 2 - 18} ${-h + 8}V0" stroke="#6f4a2e" stroke-width="11" stroke-linecap="round"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="15" rx="5" fill="${colour}"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="5" rx="2.500" fill="#fff" opacity=".28"/>`;
/** Origin: top left. */
export const pane = (w = 150, h = 120, view = "#a9d8ea"): string =>
	`<rect x="-8" y="-8" width="${w + 16}" height="${h + 16}" rx="5" fill="#fffaf0"/><rect width="${w}" height="${h}" fill="${view}"/><path d="M0 ${h * 0.74}Q${w * 0.3} ${h * 0.5} ${w * 0.55} ${h * 0.72}T${w} ${h * 0.62}V${h}H0Z" fill="#6aa987" opacity=".85"/><path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fffaf0" stroke-width="6"/>`;
/** Origin: top left. Lines stand for text. */
export const lines = (
	w: number,
	n: number,
	colour = "#9aa3b5",
	gap = 15,
): string =>
	`<g stroke="${colour}" stroke-width="5" stroke-linecap="round">${Array.from({ length: n }, (_, i) => `<path d="M0 ${i * gap}h${Math.round(w * [1, 0.86, 0.94, 0.6][i % 4])}"/>`).join("")}</g>`;
/** Origin: its middle. */
export const sheet = (
	w = 120,
	h = 150,
	inside = "",
	colour = "#fffdf6",
): string =>
	`<rect x="${-w / 2 + 5}" y="${-h / 2 + 6}" width="${w}" height="${h}" rx="4" fill="#000" opacity=".14"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="${colour}"/>${inside}`;
export const heart = (s = 1, colour = "#dc4d62"): string =>
	`<path transform="scale(${s})" d="M0 20C-32-4-22-26-8-24-2-23 0-17 0-15 0-17 2-23 8-24 22-26 32-4 0 20Z" fill="${colour}"/>`;

/* ---------- signs ---------- */
/** Speech bubble around the origin; the tail points to tx, ty. */
export const bubble = (
	w: number,
	h: number,
	tx: number,
	ty: number,
	inside = "",
	colour = "#ffffff",
): string => {
	const side = tx < 0 ? -1 : 1;
	const base = ty > 0 ? h / 2 - 4 : -h / 2 + 4;
	return `<g class="speech"><path d="M${side * 8} ${base}L${tx} ${ty}L${side * 40} ${base}Z" fill="${colour}"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${Math.min(24, h / 2.4)}" fill="${colour}"/>${inside}</g>`;
};
export const tick = (colour = "#2f9a4c", s = 1): string =>
	`<path d="M${-17 * s} ${2 * s}L${-4 * s} ${15 * s} ${18 * s} ${-14 * s}" fill="none" stroke="${colour}" stroke-width="${10 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const cross = (colour = "#d2423a", s = 1): string =>
	`<path d="M${-14 * s} ${-14 * s}L${14 * s} ${14 * s}M${14 * s} ${-14 * s}L${-14 * s} ${14 * s}" stroke="${colour}" stroke-width="${10 * s}" stroke-linecap="round"/>`;
export const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	colour = "#33415c",
	width = 8,
): string => {
	const a = Math.atan2(y2 - y1, x2 - x1);
	const wing = (turn: number) =>
		`${(x2 - Math.cos(a + turn) * 22).toFixed(1)} ${(y2 - Math.sin(a + turn) * 22).toFixed(1)}`;
	return `<path d="M${x1} ${y1}L${x2} ${y2}M${wing(0.55)}L${x2} ${y2}L${wing(-0.55)}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
/** Big letters stay readable on a phone: never smaller than 40 units. */
export const text = (
	value: string,
	size = 44,
	colour = "#2a2430",
	extra = "",
): string =>
	`<text text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="700" fill="${colour}" ${extra}>${value}</text>`;

/* ---------- the laboratory ---------- */
export const room = indoor("#dbe9ee", "#93a7ad", "#6f848b");
/** A white work top across the whole picture; things stand on y. */
export const bench = (y = 318): string =>
	`<rect y="${y}" width="800" height="${400 - y}" fill="#8d6f56"/><rect y="${y}" width="800" height="18" fill="#f7f9f9"/><rect y="${y + 18}" width="800" height="7" fill="#000" opacity=".12"/>`;
/** An open glass standing on the origin, filled up to `level` (0 to 1). */
export const beaker = (
	w: number,
	h: number,
	level: number,
	liquid = "#a9d8ea",
	inside = "",
): string => {
	const [r, top] = [w / 2, -h * level];
	const outline = `M${-r - 7} ${-h}L${-r} ${-h + 9}V-12a12 12 0 0 0 12 12H${r - 12}a12 12 0 0 0 12-12V${-h + 9}L${r + 7} ${-h}`;
	return `<path d="${outline}Z" fill="#f2f9fb" opacity=".8"/>${level ? `<path d="M${-r + 3} ${top}H${r - 3}V-13a10 10 0 0 1-10 10H${-r + 13}a10 10 0 0 1-10-10Z" fill="${liquid}"/><ellipse cy="${top}" rx="${r - 3}" ry="6" fill="#fff" opacity=".45"/>` : ""}${inside}<path d="${outline}" fill="none" stroke="#7f9fb0" stroke-width="5" stroke-linejoin="round"/>`;
};
/** Steam or smell rising from the origin. */
export const steam = (w = 60, colour = "#fff"): string =>
	`<g class="waves" fill="none" stroke="${colour}" stroke-width="7" stroke-linecap="round">${[-1, 0, 1].map((k) => `<path style="--i:${k + 1}" d="M${k * (w / 2)} 0q-10-13 0-26t0-26"/>`).join("")}</g>`;
/** Its bulb is the origin; `fill` is the height of the red column. */
export const thermometer = (h: number, fill: number, colour = "#d2423a"): string =>
	`<rect x="-10" y="${-h}" width="20" height="${h}" rx="10" fill="#fff" stroke="#8a9aa8" stroke-width="4"/><circle r="15" fill="${colour}"/><path d="M0 0V${-fill}" stroke="${colour}" stroke-width="9"/><path d="${Array.from({ length: Math.floor((h - 40) / 20) }, (_, i) => `M3 ${-26 - i * 20}h7`).join("")}" stroke="#8a9aa8" stroke-width="3"/>`;
