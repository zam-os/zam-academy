// Shared backdrops, lab equipment, nature elements and symbols for Grade 6 NT
// scenes (800×400). Every text helper keeps font-size >= 36 units so letters
// remain >= 14.4 px even on a 320 px phone screen.
import { at } from "./picture";

const wash = (id: string, top: string, bottom: string): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const idOf = (...colours: string[]) => `g${colours.join("").replace(/#/g, "")}`;

export const roomBg = (wall = "#dceaf0", floor = "#96aab2"): string =>
	`${wash(idOf(wall, floor), wall, "#f4f9fb")}<rect y="316" width="800" height="84" fill="${floor}"/><path d="M0 316H800" stroke="#6d828c" stroke-width="6"/>`;
export const bench = (y = 316): string =>
	`<rect y="${y}" width="800" height="${400 - y}" fill="#8a6d54"/><rect y="${y}" width="800" height="16" fill="#f7f9f9"/><rect y="${y + 16}" width="800" height="6" fill="#000" opacity=".12"/>`;
export const skyWater = (
	top = "#8ecae6",
	horizon = "#e3f4f8",
	water = "#4ea2cc",
): string =>
	`${wash(idOf(top, horizon), top, horizon)}<rect y="220" width="800" height="180" fill="${water}"/><path d="M0 220Q100 212 200 220T400 220T600 220T800 220" fill="none" stroke="#d8f3fc" stroke-width="5"/>`;
export const meadowBg = (
	top = "#8fcbe6",
	bottom = "#e8f6ea",
	hill = "#95c782",
	ground = "#6ba85e",
): string =>
	`${wash(idOf(top, bottom), top, bottom)}<path d="M0 264C150 222 290 232 430 264S690 290 800 246V400H0Z" fill="${hill}"/><path d="M0 318C180 294 340 306 500 320S710 332 800 312V400H0Z" fill="${ground}"/>`;
export const healthBg = (): string =>
	`${wash("ghbg", "#f7ecf2", "#fffaf5")}<path d="M0 328H800V400H0Z" fill="#e8d6df" opacity=".55"/>`;
export const trackBg = (): string =>
	`${wash("gtbg", "#e6ecfa", "#f7f8fc")}<rect y="286" width="800" height="114" fill="#5e6878"/><path d="M0 286H800" stroke="#3c4452" stroke-width="5"/><path d="M24 342h70M144 342h70M264 342h70M384 342h70M504 342h70M624 342h70M744 342h44" stroke="#fff6cf" stroke-width="8" stroke-linecap="round"/>`;

export const sun = (x: number, y: number, r = 32): string =>
	`<circle cx="${x}" cy="${y}" r="${r + 14}" fill="#ffe08a" opacity=".4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc94d"/>`;
export const cloud = (colour = "#ffffff"): string =>
	`<path d="M-56 20a22 22 0 0 1 8-42 34 34 0 0 1 64-8 24 24 0 0 1 38 18 18 18 0 0 1 2 32Z" fill="${colour}"/>`;
export const tree = (leaf = "#4d9148", s = 1): string =>
	at(
		0,
		0,
		`<path d="M-6 0C-7-52-3-86 3-114" stroke="#785236" stroke-width="18" stroke-linecap="round" fill="none"/><g fill="${leaf}"><circle cx="-26" cy="-120" r="38"/><circle cx="26" cy="-130" r="40"/><circle cy="-164" r="38"/></g>`,
		s,
	);
export const beaker = (
	w: number,
	h: number,
	level: number,
	liquid = "#9fd4ea",
	inside = "",
): string => {
	const [r, top] = [w / 2, -h * level];
	const outline = `M${-r - 6} ${-h}L${-r} ${-h + 8}V-10a10 10 0 0 0 10 10H${r - 10}a10 10 0 0 0 10-10V${-h + 8}L${r + 6} ${-h}`;
	return `<path d="${outline}Z" fill="#f2f9fb" opacity=".82"/>${level ? `<path d="M${-r + 3} ${top}H${r - 3}V-11a9 9 0 0 1-9 9H${-r + 12}a9 9 0 0 1-9-9Z" fill="${liquid}"/><ellipse cy="${top}" rx="${r - 3}" ry="5" fill="#fff" opacity=".45"/>` : ""}${inside}<path d="${outline}" fill="none" stroke="#6f90a2" stroke-width="5" stroke-linejoin="round"/>`;
};
export const thermometer = (
	h: number,
	fill: number,
	colour = "#d2423a",
): string =>
	`<rect x="-10" y="${-h}" width="20" height="${h}" rx="10" fill="#fff" stroke="#7d8f9e" stroke-width="4"/><circle r="14" fill="${colour}"/><path d="M0 0V${-fill}" stroke="${colour}" stroke-width="8"/><path d="${Array.from({ length: Math.floor((h - 36) / 20) }, (_, i) => `M3 ${-24 - i * 20}h7`).join("")}" stroke="#7d8f9e" stroke-width="3"/>`;
export const flame = (s = 1): string =>
	`<g transform="scale(${s})"><g class="flicker"><path d="M0-58C20-32 24-18 18-6 12 6-12 6-18-6-24-18-10-28 0-58Z" fill="#ff8f2a"/><path d="M0-32C10-16 11-9 7-2 4 4-4 4-7-2-11-9-5-16 0-32Z" fill="#ffe07a"/></g></g>`;
export const steam = (w = 56, colour = "#fff"): string =>
	`<g class="waves" fill="none" stroke="${colour}" stroke-width="7" stroke-linecap="round">${[-1, 0, 1].map((k) => `<path style="--i:${k + 1}" d="M${k * (w / 2)} 0q-9-12 0-24t0-24"/>`).join("")}</g>`;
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
		`${(x2 - Math.cos(a + turn) * 20).toFixed(1)} ${(y2 - Math.sin(a + turn) * 20).toFixed(1)}`;
	return `<path d="M${x1} ${y1}L${x2} ${y2}M${wing(0.55)}L${x2} ${y2}L${wing(-0.55)}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
export const tick = (colour = "#247c44", s = 1): string =>
	`<path d="M${-16 * s} ${2 * s}L${-4 * s} ${14 * s} ${17 * s} ${-13 * s}" fill="none" stroke="${colour}" stroke-width="${9 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const cross = (colour = "#c93b32", s = 1): string =>
	`<path d="M${-13 * s} ${-13 * s}L${13 * s} ${13 * s}M${13 * s} ${-13 * s}L${-13 * s} ${13 * s}" stroke="${colour}" stroke-width="${9 * s}" stroke-linecap="round"/>`;
export const box = (
	x: number,
	y: number,
	w: number,
	h: number,
	fill = "#fffdf6",
	rx = 12,
	more = "",
): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
/** Big letters stay readable on a phone: always >= 36 units. */
export const text = (
	value: string,
	size = 38,
	colour = "#222b38",
	extra = "",
): string =>
	`<text text-anchor="middle" dominant-baseline="central" font-size="${Math.max(36, size)}" font-weight="700" fill="${colour}" ${extra}>${value}</text>`;
