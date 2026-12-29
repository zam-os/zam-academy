// The prop store: places, furniture, animals and signs for the pictures.
// Things stand on the origin unless their comment says otherwise.
import { at } from "./picture";

/** A steady pseudo-random row, so a picture looks the same every time. */
const row = (seed: number) => () => {
	seed = (seed * 16807) % 2147483647;
	return seed / 2147483647;
};
const wash = (id: string, top: string, bottom: string): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const idOf = (...colours: string[]) => `w${colours.join("").replace(/#/g, "")}`;

/* ---------- places ---------- */
export const indoor = (
	wall = "#f3dcb8",
	floor = "#b98555",
	trim = "#8e5f38",
): string =>
	`${wash(idOf(wall, floor), wall, "#fff6e4")}<path d="M0 312H800V400H0Z" fill="${floor}"/><path d="M0 312H800" stroke="${trim}" stroke-width="7"/><path d="M0 344H800M0 376H800M120 315V344M330 315V344M560 315V344M710 315V344M220 344V376M450 344V376M640 344V376" stroke="${trim}" stroke-width="2.500" opacity=".45"/>`;
export const outdoor = (
	top = "#8fcbe6",
	bottom = "#e6f5ea",
	hill = "#a3d08c",
	ground = "#76b567",
): string =>
	`${wash(idOf(top, bottom), top, bottom)}<path d="M0 270C140 214 270 226 410 268S680 300 800 246V400H0Z" fill="${hill}"/><path d="M0 322C170 292 330 306 480 322S700 340 800 316V400H0Z" fill="${ground}"/>`;
export const night = (top = "#141a3d", bottom = "#3c4a80"): string => {
	const next = row(11);
	return `${wash(idOf(top, bottom), top, bottom)}<g fill="#fff6cf">${Array.from({ length: 34 }, (_, i) => `<circle class="${i % 4 ? "" : "twinkle"}" style="--i:${i % 7}" cx="${Math.round(next() * 800)}" cy="${Math.round(next() * 200)}" r="${(1.2 + next() * 1.8).toFixed(1)}"/>`).join("")}</g>`;
};
export const sun = (x: number, y: number, r = 34): string =>
	`<circle cx="${x}" cy="${y}" r="${r + 16}" fill="#ffe08a" opacity=".4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc94d"/>`;
/** Origin: its middle. */
export const cloud = (colour = "#ffffff"): string =>
	`<path d="M-62 22a24 24 0 0 1 8-46 38 38 0 0 1 70-10 27 27 0 0 1 42 20 20 20 0 0 1 2 36Z" fill="${colour}"/>`;
export const tree = (leaf = "#6aa65a", s = 1): string =>
	at(0, 0, `<path d="M-6 0C-8-60-4-96 4-126" stroke="#7d5638" stroke-width="20" stroke-linecap="round" fill="none"/><g fill="${leaf}"><circle cx="-30" cy="-134" r="42"/><circle cx="28" cy="-146" r="44"/><circle cy="-182" r="42"/></g><g fill="#fff" opacity=".16"><circle cx="-14" cy="-196" r="15"/><circle cx="34" cy="-164" r="12"/></g>`, s);
export const grass = (x: number, y: number, colour = "#4f9150"): string =>
	`<path d="M${x} ${y}q-6-22-14-30 16 6 18 30ZM${x + 4} ${y}q0-28 6-38 6 14 2 38ZM${x + 10} ${y}q8-20 18-26-4 16-12 26Z" fill="${colour}"/>`;

/* ---------- furniture and rooms ---------- */
export const table = (w = 260, colour = "#c98a55", h = 86): string =>
	`<path d="M${-w / 2 + 18} ${-h + 8}V0M${w / 2 - 18} ${-h + 8}V0" stroke="#6f4a2e" stroke-width="11" stroke-linecap="round"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="15" rx="5" fill="${colour}"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="5" rx="2.500" fill="#fff" opacity=".28"/>`;
export const chair = (colour = "#4d86b8"): string =>
	`<path d="M-24-46V0M24-46V0M-24-50V-104" stroke="#54606f" stroke-width="8" stroke-linecap="round"/><rect x="-31" y="-56" width="62" height="13" rx="6" fill="${colour}"/><rect x="-31" y="-112" width="13" height="50" rx="6" fill="${colour}"/>`;
/** Origin: its middle. The hands point to the given time. */
export const clock = (hour: number, minute: number, r = 40): string => {
	const hand = (turn: number, length: number, width: number) =>
		`<path d="M0 0V${-length}" stroke="#2c2435" stroke-width="${width}" stroke-linecap="round" transform="rotate(${turn})"/>`;
	return `<circle r="${r}" fill="#fff8e6" stroke="#5c4632" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r + 6}v${i % 3 ? 4 : 8}" stroke="#5c4632" stroke-width="${i % 3 ? 2 : 4}" transform="rotate(${i * 30})"/>`).join("")}${hand(hour * 30 + minute / 2, r * 0.48, 6)}${hand(minute * 6, r * 0.72, 4)}<circle r="4" fill="#c43a49"/>`;
};
export const board = (w = 300, h = 190): string =>
	`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="#a86f43"/><rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w - 20}" height="${h - 20}" fill="#ddb083"/>`;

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
/** Big letters stay readable on a phone: never smaller than 40 units. */
export const text = (
	value: string,
	size = 44,
	colour = "#2a2430",
	extra = "",
): string =>
	`<text text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="700" fill="${colour}" ${extra}>${value}</text>`;
/** A letter on a wooden tile, middle at the origin. */
export const tile = (
	letter: string,
	colour = "#fff3d6",
	w = 78,
	h = 92,
): string =>
	`<rect x="${-w / 2}" y="${-h / 2 + 6}" width="${w}" height="${h}" rx="11" fill="#000" opacity=".2"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="11" fill="${colour}"/><rect x="${-w / 2 + 5}" y="${-h / 2 + 5}" width="${w - 10}" height="${h - 10}" rx="8" fill="none" stroke="#000" stroke-width="2.500" opacity=".1"/>${text(letter, Math.min(62, h * 0.66))}`;
export const phone = (w = 150, h = 260, inside = ""): string =>
	`<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="${Math.min(20, w / 7)}" fill="#2f2a3a"/><rect x="${-w / 2 + 6}" y="${-h + 10}" width="${w - 12}" height="${h - 26}" rx="6" fill="#eaf4f7"/><circle cy="-8" r="4" fill="#7d7796"/>${inside}`;
