// The prop store: places, furniture, animals and signs for the pictures.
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
	`${wash(idOf(wall, floor), wall, "#fff6e4")}<path d="M0 312H800V400H0Z" fill="${floor}"/><path d="M0 312H800" stroke="${trim}" stroke-width="7"/><path d="M0 344H800M0 376H800M120 315V344M330 315V344M560 315V344M710 315V344M220 344V376M450 344V376M640 344V376" stroke="${trim}" stroke-width="2.500" opacity=".45"/>`;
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

/* ---------- furniture and rooms ---------- */
export const table = (w = 260, colour = "#c98a55", h = 86): string =>
	`<path d="M${-w / 2 + 18} ${-h + 8}V0M${w / 2 - 18} ${-h + 8}V0" stroke="#6f4a2e" stroke-width="11" stroke-linecap="round"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="15" rx="5" fill="${colour}"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="5" rx="2.500" fill="#fff" opacity=".28"/>`;
/** Origin: top left. */
export const pane = (w = 150, h = 120, view = "#a9d8ea"): string =>
	`<rect x="-8" y="-8" width="${w + 16}" height="${h + 16}" rx="5" fill="#fffaf0"/><rect width="${w}" height="${h}" fill="${view}"/><path d="M0 ${h * 0.74}Q${w * 0.3} ${h * 0.5} ${w * 0.55} ${h * 0.72}T${w} ${h * 0.62}V${h}H0Z" fill="#6aa987" opacity=".85"/><path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fffaf0" stroke-width="6"/>`;
export const plant = (colour = "#d96a4b"): string =>
	`<path d="M0-34C-6-70-34-74-44-92-14-96 0-76 0-52 2-82 14-104 42-104 40-76 14-66 0-34Z" fill="#59a84d"/><path d="M-22-36H22L15 0H-15Z" fill="${colour}"/><rect x="-25" y="-42" width="50" height="10" rx="4" fill="#fff" opacity=".28"/>`;

/* ---------- paper ---------- */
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
export const board = (w = 300, h = 190): string =>
	`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="#a86f43"/><rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w - 20}" height="${h - 20}" fill="#ddb083"/>`;
export const book = (colour = "#d9513f", w = 54, h = 70): string =>
	`<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${colour}"/><path d="M${-w / 2 + 8} ${-h}V0" stroke="#000" stroke-width="3" opacity=".2"/><rect x="${-w / 2 + 15}" y="${-h + 11}" width="${w - 23}" height="${h * 0.3}" rx="2" fill="#fff" opacity=".85"/>`;
export const box = (w = 130, h = 80, colour = "#c98f5a"): string =>
	`<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${colour}"/><path d="M${-w / 2} ${-h + 18}H${w / 2}" stroke="#000" stroke-width="4" opacity=".16"/><rect x="-20" y="${-h + 30}" width="40" height="13" rx="6" fill="#000" opacity=".22"/>`;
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
export const thought = (
	w: number,
	h: number,
	tx: number,
	ty: number,
	inside = "",
): string =>
	`<g class="speech"><circle cx="${tx * 0.92}" cy="${ty * 0.92}" r="7" fill="#fff"/><circle cx="${tx * 0.74}" cy="${ty * 0.74}" r="11" fill="#fff"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff"/>${inside}</g>`;
export const tick = (colour = "#2f9a4c", s = 1): string =>
	`<path d="M${-17 * s} ${2 * s}L${-4 * s} ${15 * s} ${18 * s} ${-14 * s}" fill="none" stroke="${colour}" stroke-width="${10 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const cross = (colour = "#d2423a", s = 1): string =>
	`<path d="M${-14 * s} ${-14 * s}L${14 * s} ${14 * s}M${14 * s} ${-14 * s}L${-14 * s} ${14 * s}" stroke="${colour}" stroke-width="${10 * s}" stroke-linecap="round"/>`;
export const star = (r = 20, colour = "#ffc53d"): string =>
	`<path d="M${Array.from({ length: 10 }, (_, i) => {
		const a = (i * Math.PI) / 5 - Math.PI / 2;
		const d = i % 2 ? r * 0.46 : r;
		return `${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}`;
	}).join("L")}Z" fill="${colour}" stroke="${colour}" stroke-width="3" stroke-linejoin="round"/>`;
export const heart = (s = 1, colour = "#dc4d62"): string =>
	`<path transform="scale(${s})" d="M0 20C-32-4-22-26-8-24-2-23 0-17 0-15 0-17 2-23 8-24 22-26 32-4 0 20Z" fill="${colour}"/>`;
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
/** A letter on a wooden tile, middle at the origin. */
export const tile = (
	letter: string,
	colour = "#fff3d6",
	w = 78,
	h = 92,
): string =>
	`<rect x="${-w / 2}" y="${-h / 2 + 6}" width="${w}" height="${h}" rx="11" fill="#000" opacity=".2"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="11" fill="${colour}"/><rect x="${-w / 2 + 5}" y="${-h / 2 + 5}" width="${w - 10}" height="${h - 10}" rx="8" fill="none" stroke="#000" stroke-width="2.500" opacity=".1"/>${text(letter, Math.min(62, h * 0.66))}`;

/* ---------- animals ---------- */
export interface Coat {
	fur?: string;
	dark?: string;
	/** Ears hang down or stand up. */
	ears?: "down" | "up";
	spot?: "chest" | "neck" | "";
	tail?: "short" | "long";
	muzzle?: string;
}
/** A dog looking to the right, about 130 high. */
export const dog = (coat: Coat = {}): string => {
	const fur = coat.fur ?? "#a8693c";
	const dark = coat.dark ?? "#7d4a28";
	const tail =
		coat.tail === "long"
			? `<path class="wag" d="M-60-66C-92-78-98-112-88-126" fill="none" stroke="${fur}" stroke-width="13" stroke-linecap="round"/>`
			: `<path class="wag" d="M-60-66C-72-74-76-84-74-92" fill="none" stroke="${fur}" stroke-width="13" stroke-linecap="round"/>`;
	const ears =
		coat.ears === "up"
			? `<path d="M28-122L32-154 50-130ZM52-130L66-156 74-126Z" fill="${dark}"/>`
			: `<path d="M34-124C18-122 14-92 22-80 34-80 42-98 44-116Z" fill="${dark}"/>`;
	return `${tail}<path d="M-44-38V-6M-22-36V-6M24-36V-6M44-40V-6" stroke="${dark}" stroke-width="14" stroke-linecap="round"/><path d="M-62-62C-64-92-30-90 0-88 22-88 48-92 54-66 56-38 38-30 10-32-10-30-58-26-62-62Z" fill="${fur}"/>${coat.spot === "chest" ? '<path d="M40-74C54-72 58-54 50-42 40-44 34-62 40-74Z" fill="#fff"/>' : ""}<path d="M34-80C24-92 28-126 52-128 74-130 80-112 80-104 96-104 102-92 94-84 84-76 64-72 52-72Z" fill="${fur}"/>${coat.spot === "neck" ? '<path d="M34-88C44-78 58-76 66-74 58-66 44-68 36-74Z" fill="#fff"/>' : ""}<path d="M78-106C94-106 102-92 94-84 88-79 78-78 70-78 70-90 72-102 78-106Z" fill="${coat.muzzle ?? "#f0dcc0"}"/><ellipse cx="94" cy="-98" rx="6.500" ry="5.500" fill="#2a2024"/>${ears}<g class="eyes"><circle cx="64" cy="-108" r="4.600" fill="#2a2024"/><circle cx="65.600" cy="-109.600" r="1.500" fill="#fff"/></g><path d="M76-84q8 5 14-1" class="face-line"/>`;
};
export const fox = (): string =>
	`<path class="wag" d="M54-28C96-30 110-64 92-86 84-58 64-52 46-50Z" fill="#e07a3a"/><path d="M96-84C100-70 92-58 84-52 88-66 88-74 92-86Z" fill="#fff"/><path d="M-30-24V0M-10-22V0M26-22V0M44-26V0" stroke="#7a3f1f" stroke-width="10" stroke-linecap="round"/><path d="M-44-44C-40-66 0-66 30-62 54-58 62-36 50-24 20-14-40-14-44-44Z" fill="#e07a3a"/><path d="M-66-92L-66-118-46-100ZM-34-100L-18-116-20-88Z" fill="#c2602a"/><path d="M-72-92C-60-108-28-108-18-88-22-66-44-52-88-50-84-66-78-78-72-92Z" fill="#e07a3a"/><path d="M-88-50C-72-62-50-62-34-64-46-50-66-46-88-50Z" fill="#fff"/><circle cx="-88" cy="-52" r="5" fill="#2a2024"/><g class="eyes"><circle cx="-54" cy="-80" r="4" fill="#2a2024"/></g>`;
export const hedgehog = (): string =>
	`<path d="M58-8C62-58 18-74-10-68-36-64-48-44-46-26Z" fill="#6f5238"/><g stroke="#4c3622" stroke-width="5" stroke-linecap="round">${Array.from({ length: 13 }, (_, i) => {
		const a = -2.7 + i * 0.21;
		return `<path d="M${(6 + Math.cos(a) * 48).toFixed(0)} ${(-20 + Math.sin(a) * 42).toFixed(0)}L${(6 + Math.cos(a) * 62).toFixed(0)} ${(-20 + Math.sin(a) * 56).toFixed(0)}"/>`;
	}).join("")}</g><path d="M-30-46C-52-42-72-22-78-10-60-2-20-2 10-4 2-26-12-44-30-46Z" fill="#e8c69a"/><circle cx="-78" cy="-12" r="6" fill="#2a2024"/><g class="eyes"><circle cx="-46" cy="-26" r="4" fill="#2a2024"/></g><path d="M-30 0h12M22 0h12" stroke="#b98a5c" stroke-width="8" stroke-linecap="round"/>`;

/* ---------- things ---------- */
export const house = (colour = "#e8a27c", roof = "#a94f43"): string =>
	`<path d="M-60-80H60V0H-60Z" fill="${colour}"/><path d="M-74-76L0-134 74-76Z" fill="${roof}"/><path d="M-14-46H14V0H-14Z" fill="#7a3d35"/><path d="M-46-58h22v22h-22ZM24-58h22v22h-22Z" fill="#bfe1e8" stroke="#fff6e3" stroke-width="4"/>`;
