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
export const moon = (x: number, y: number, r = 34): string =>
	`<circle cx="${x}" cy="${y}" r="${r + 22}" fill="#fff3c4" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff0b8"/><circle cx="${x - 10}" cy="${y - 6}" r="6" fill="#ecd48c"/><circle cx="${x + 11}" cy="${y + 10}" r="8" fill="#ecd48c"/>`;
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
const SPINES = ["#e4572e", "#f3a712", "#7fae5c", "#4f94bd", "#8f5aa8", "#e27d95", "#3c8d8a", "#c9553d"];
export const spines = (w: number, h: number, seed = 5): string => {
	const next = row(seed);
	let x = 3;
	const parts: string[] = [];
	while (x < w - 12) {
		const width = 12 + Math.round(next() * 11);
		const height = Math.round(h * (0.68 + next() * 0.28));
		if (x + width > w - 2) break;
		if (next() > 0.1)
			parts.push(
				`<rect x="${x}" y="${-height}" width="${width}" height="${height}" rx="2" fill="${SPINES[Math.floor(next() * SPINES.length)]}"/><path d="M${x} ${-height + 9}h${width}" stroke="#fff" stroke-width="2.500" opacity=".55"/>`,
			);
		x += width + 1;
	}
	return parts.join("");
};
/** Origin: bottom middle. */
export const shelf = (w = 200, h = 230, boards = 3, seed = 5): string => {
	const step = (h - 16) / boards;
	return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="5" fill="#7a4d2c"/>${Array.from({ length: boards }, (_, i) => {
		const y = -10 - i * step;
		return `<rect x="${-w / 2 + 9}" y="${y - step + 9}" width="${w - 18}" height="${step - 9}" fill="#54331a"/>${at(-w / 2 + 9, y, spines(w - 18, step - 14, seed + i * 7))}`;
	}).join("")}`;
};
/** Origin: top left. */
export const pane = (w = 150, h = 120, view = "#a9d8ea"): string =>
	`<rect x="-8" y="-8" width="${w + 16}" height="${h + 16}" rx="5" fill="#fffaf0"/><rect width="${w}" height="${h}" fill="${view}"/><path d="M0 ${h * 0.74}Q${w * 0.3} ${h * 0.5} ${w * 0.55} ${h * 0.72}T${w} ${h * 0.62}V${h}H0Z" fill="#6aa987" opacity=".85"/><path d="M${w / 2} 0V${h}M0 ${h / 2}H${w}" stroke="#fffaf0" stroke-width="6"/>`;
export const door = (colour = "#4d86b8", open = false): string =>
	open
		? `<rect x="-52" y="-196" width="104" height="196" fill="#2b2436"/><path d="M-52-196L-104-176V14L-52 0Z" fill="${colour}"/><circle cx="-94" cy="-86" r="5" fill="#f0c64a"/><path d="M-58-202H58V0H48V-192H-48V0H-58Z" fill="#fff4de"/>`
		: `<path d="M-60-204H60V0H-60Z" fill="#fff4de"/><rect x="-50" y="-194" width="100" height="194" fill="${colour}"/><path d="M-36-178H36V-112H-36ZM-36-96H36V-18H-36Z" fill="#fff" opacity=".2"/><circle cx="36" cy="-94" r="6" fill="#f0c64a"/>`;
export const plant = (colour = "#d96a4b"): string =>
	`<path d="M0-34C-6-70-34-74-44-92-14-96 0-76 0-52 2-82 14-104 42-104 40-76 14-66 0-34Z" fill="#59a84d"/><path d="M-22-36H22L15 0H-15Z" fill="${colour}"/><rect x="-25" y="-42" width="50" height="10" rx="4" fill="#fff" opacity=".28"/>`;
/** Origin: its middle. The hands point to the given time. */
export const clock = (hour: number, minute: number, r = 40): string => {
	const hand = (turn: number, length: number, width: number) =>
		`<path d="M0 0V${-length}" stroke="#2c2435" stroke-width="${width}" stroke-linecap="round" transform="rotate(${turn})"/>`;
	return `<circle r="${r}" fill="#fff8e6" stroke="#5c4632" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r + 6}v${i % 3 ? 4 : 8}" stroke="#5c4632" stroke-width="${i % 3 ? 2 : 4}" transform="rotate(${i * 30})"/>`).join("")}${hand(hour * 30 + minute / 2, r * 0.48, 6)}${hand(minute * 6, r * 0.72, 4)}<circle r="4" fill="#c43a49"/>`;
};
export const speaker = (): string =>
	`<rect x="-46" y="-34" width="92" height="68" rx="12" fill="#4b4660"/><circle r="25" fill="#2f2a3a"/><circle r="11" fill="#7d7796"/><circle cx="34" cy="-22" r="5" fill="#ffd166"/>`;
/** A few arcs of sound to the right of the origin. */
export const waves = (colour = "#e9574b", n = 3): string =>
	`<g class="waves" fill="none" stroke="${colour}" stroke-width="6" stroke-linecap="round">${Array.from({ length: n }, (_, i) => `<path style="--i:${i}" d="M${i * 17} ${-14 - i * 11}Q${14 + i * 22} 0 ${i * 17} ${14 + i * 11}"/>`).join("")}</g>`;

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
export const pin = (colour = "#d2423a"): string =>
	`<circle r="7" fill="${colour}"/><circle cx="-2" cy="-2" r="2.400" fill="#fff" opacity=".8"/>`;
export const board = (w = 300, h = 190): string =>
	`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="#a86f43"/><rect x="${-w / 2 + 10}" y="${-h / 2 + 10}" width="${w - 20}" height="${h - 20}" fill="#ddb083"/>`;
export const book = (colour = "#d9513f", w = 54, h = 70): string =>
	`<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${colour}"/><path d="M${-w / 2 + 8} ${-h}V0" stroke="#000" stroke-width="3" opacity=".2"/><rect x="${-w / 2 + 15}" y="${-h + 11}" width="${w - 23}" height="${h * 0.3}" rx="2" fill="#fff" opacity=".85"/>`;
/** Origin: middle of the lower edge. */
export const openBook = (w = 150, inside = ""): string =>
	`<path d="M0-8C-${w * 0.16}-26-${w * 0.36}-26-${w / 2}-14V-${w * 0.42 + 14}C-${w * 0.36}-${w * 0.42 + 26}-${w * 0.16}-${w * 0.42 + 26} 0-${w * 0.42 + 8} ${w * 0.16}-${w * 0.42 + 26} ${w * 0.36}-${w * 0.42 + 26} ${w / 2}-${w * 0.42 + 14}V-14C${w * 0.36}-26 ${w * 0.16}-26 0-8Z" fill="#fffaf0" stroke="#c9a26a" stroke-width="4" stroke-linejoin="round"/><path d="M0-8V-${w * 0.42 + 8}" stroke="#c9a26a" stroke-width="3"/>${inside}`;
export const pencil = (length = 110, colour = "#f2b632"): string =>
	`<path d="M0-7H${-length + 22}V7H0Z" fill="${colour}"/><path d="M${-length + 22}-7L${-length} 0 ${-length + 22} 7Z" fill="#f6d9b0"/><path d="M${-length + 8}-2.600L${-length} 0l8 2.600Z" fill="#33415c"/><path d="M0-7h12V7H0Z" fill="#f2a0a0"/>`;
export const box = (w = 130, h = 80, colour = "#c98f5a"): string =>
	`<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="${colour}"/><path d="M${-w / 2} ${-h + 18}H${w / 2}" stroke="#000" stroke-width="4" opacity=".16"/><rect x="-20" y="${-h + 30}" width="40" height="13" rx="6" fill="#000" opacity=".22"/>`;
export const envelope = (w = 120): string =>
	`<rect x="${-w / 2}" y="${-w * 0.32}" width="${w}" height="${w * 0.64}" rx="5" fill="#fff3da" stroke="#d6a86c" stroke-width="4"/><path d="M${-w / 2 + 3} ${-w * 0.3}L0 ${w * 0.08} ${w / 2 - 3} ${-w * 0.3}" fill="none" stroke="#d6a86c" stroke-width="4" stroke-linejoin="round"/>`;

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
export const tiles = (
	letters: string[],
	y: number,
	colour: (i: number) => string = () => "#fff3d6",
	w = 78,
	gap = 8,
): string =>
	letters
		.map((l, i) =>
			at(
				400 + (i - (letters.length - 1) / 2) * (w + gap),
				y,
				tile(l, colour(i), w),
			),
		)
		.join("");
export const shine = (r = 90, colour = "#fff2a8"): string =>
	`<g class="shine">${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r * 0.62}L${-r * 0.08} ${-r}H${r * 0.08}Z" fill="${colour}" transform="rotate(${i * 30})"/>`).join("")}<circle r="${r * 0.6}" fill="${colour}" opacity=".5"/></g>`;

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
export const catSitting = (fur = "#e39a4a", dark = "#c27a2e"): string =>
	`<path class="wag" d="M30-14C66-10 72-44 58-58" fill="none" stroke="${dark}" stroke-width="12" stroke-linecap="round"/><path d="M-32 0C-40-52-20-78 0-78S40-52 32 0Z" fill="${fur}"/><path d="M-14 0V-26M14 0V-26" stroke="${dark}" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="M-28-108L-30-140-8-124ZM28-108L30-140 8-124Z" fill="${dark}"/><circle cy="-100" r="31" fill="${fur}"/><g class="eyes"><ellipse cx="-11" cy="-103" rx="4" ry="5.500" fill="#23301e"/><ellipse cx="11" cy="-103" rx="4" ry="5.500" fill="#23301e"/></g><path d="M-4-92H4L0-88Z" fill="#d36f7d"/><path d="M0-88q-6 7-11 2M0-88q6 7 11 2" class="face-line"/><path d="M-20-92l-20-4M-20-87l-19 3M20-92l20-4M20-87l19 3" stroke="#5b4636" stroke-width="2" stroke-linecap="round"/>`;
export const catAsleep = (fur = "#e39a4a", dark = "#c27a2e"): string =>
	`<g class="breathe"><path d="M-62 0C-74-44-30-62 8-58 48-54 68-28 60 0Z" fill="${fur}"/><path d="M-20-56q4 14-2 26M4-58q4 14-2 26M26-54q4 12-2 24" stroke="${dark}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M58-6C40 6-6 8-34-2" stroke="${dark}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-72-40L-76-64-56-52ZM-34-46L-28-68-46-56Z" fill="${dark}"/><ellipse cx="-52" cy="-28" rx="30" ry="26" fill="${fur}"/><path d="M-68-28q5 5 10 0M-48-28q5 5 10 0" class="face-line"/><path d="M-56-18h6l-3 4Z" fill="#d36f7d"/></g>`;
export const catLeaping = (fur = "#e39a4a", dark = "#c27a2e"): string =>
	`<g class="bounce"><path d="M-66-88C-100-104-104-134-92-146" fill="none" stroke="${dark}" stroke-width="12" stroke-linecap="round"/><path d="M-60-72L-84-44M-44-64L-64-34M40-78L76-58M52-90L88-76" stroke="${dark}" stroke-width="13" stroke-linecap="round"/><path d="M-70-82C-66-108-10-116 30-108 52-104 58-84 44-74 6-60-60-54-70-82Z" fill="${fur}"/><path d="M36-128L38-158 56-138ZM70-138L84-160 86-130Z" fill="${dark}"/><circle cx="62" cy="-116" r="27" fill="${fur}"/><g class="eyes"><circle cx="58" cy="-120" r="4.500" fill="#23301e"/><circle cx="76" cy="-120" r="4.500" fill="#23301e"/></g><path d="M66-108h7l-3.500 4Z" fill="#d36f7d"/></g>`;
/** Origin: its feet; looks to the left. */
export const crow = (open = false): string =>
	`<path d="M-8-22L-12 0M8-22L6 0M-20 0h14M0 0h13" stroke="#5a4a3a" stroke-width="5" stroke-linecap="round"/><path d="M58-38L96-24 60-14C36-6-20-8-36-34-44-52-34-70-18-74 10-80 44-62 58-38Z" fill="#2b2d42"/><path d="M-6-52C22-60 46-42 62-22 34-14 4-24-6-52Z" fill="#43476a"/><circle cx="-26" cy="-78" r="24" fill="#2b2d42"/>${open ? '<path d="M-44-88L-82-98-46-78Z" fill="#e0a13a"/><path d="M-46-74L-76-62-44-66Z" fill="#c98a2a"/>' : '<path d="M-46-86L-82-76-46-70Z" fill="#e0a13a"/>'}<circle cx="-32" cy="-83" r="6" fill="#fff"/><circle cx="-33.500" cy="-83" r="3" fill="#111"/>`;
export const fox = (): string =>
	`<path class="wag" d="M54-28C96-30 110-64 92-86 84-58 64-52 46-50Z" fill="#e07a3a"/><path d="M96-84C100-70 92-58 84-52 88-66 88-74 92-86Z" fill="#fff"/><path d="M-30-24V0M-10-22V0M26-22V0M44-26V0" stroke="#7a3f1f" stroke-width="10" stroke-linecap="round"/><path d="M-44-44C-40-66 0-66 30-62 54-58 62-36 50-24 20-14-40-14-44-44Z" fill="#e07a3a"/><path d="M-66-92L-66-118-46-100ZM-34-100L-18-116-20-88Z" fill="#c2602a"/><path d="M-72-92C-60-108-28-108-18-88-22-66-44-52-88-50-84-66-78-78-72-92Z" fill="#e07a3a"/><path d="M-88-50C-72-62-50-62-34-64-46-50-66-46-88-50Z" fill="#fff"/><circle cx="-88" cy="-52" r="5" fill="#2a2024"/><g class="eyes"><circle cx="-54" cy="-80" r="4" fill="#2a2024"/></g>`;
export const hedgehog = (): string =>
	`<path d="M58-8C62-58 18-74-10-68-36-64-48-44-46-26Z" fill="#6f5238"/><g stroke="#4c3622" stroke-width="5" stroke-linecap="round">${Array.from({ length: 13 }, (_, i) => {
		const a = -2.7 + i * 0.21;
		return `<path d="M${(6 + Math.cos(a) * 48).toFixed(0)} ${(-20 + Math.sin(a) * 42).toFixed(0)}L${(6 + Math.cos(a) * 62).toFixed(0)} ${(-20 + Math.sin(a) * 56).toFixed(0)}"/>`;
	}).join("")}</g><path d="M-30-46C-52-42-72-22-78-10-60-2-20-2 10-4 2-26-12-44-30-46Z" fill="#e8c69a"/><circle cx="-78" cy="-12" r="6" fill="#2a2024"/><g class="eyes"><circle cx="-46" cy="-26" r="4" fill="#2a2024"/></g><path d="M-30 0h12M22 0h12" stroke="#b98a5c" stroke-width="8" stroke-linecap="round"/>`;
export const sparrow = (body = "#a87850", wing = "#7c5232"): string =>
	`<path d="M-6-8V0M6-8V0" stroke="#7a5a3a" stroke-width="3.500" stroke-linecap="round"/><path d="M22-26L52-34 26-12Z" fill="${wing}"/><path d="M-24-24C-26-46-4-54 10-42 28-30 24-6 2-6-14-6-24-12-24-24Z" fill="${body}"/><path d="M-2-32C14-36 26-24 26-14 12-10 0-16-2-32Z" fill="${wing}"/><circle cx="-16" cy="-44" r="15" fill="${body}"/><path d="M-30-46L-42-41-29-38Z" fill="#e0a13a"/><circle cx="-20" cy="-47" r="3" fill="#201a18"/>`;
export const kingfisher = (dive = false): string =>
	`<g ${dive ? 'transform="rotate(62)"' : ""}><path d="M20-22L58-2 24-2Z" fill="#1f6fa8"/><path d="M-28-22C-30-52 6-60 22-36 32-18 18 2-6 0-20-2-28-10-28-22Z" fill="#e98a3a"/><path d="M-4-46C18-50 34-26 34-8 10-6-8-22-4-46Z" fill="#2389c9"/><path d="M-40-56C-38-76-8-78 0-58 2-44-10-36-24-38-34-40-40-46-40-56Z" fill="#2389c9"/><path d="M-36-50C-30-40-16-40-10-46-18-36-34-38-36-50Z" fill="#fff"/><path d="M-38-60L-92-52-38-50Z" fill="#33303c"/><circle cx="-24" cy="-60" r="4" fill="#15131a"/><circle cx="-23" cy="-61.500" r="1.300" fill="#fff"/></g>`;
export const fish = (colour = "#9fb8c9"): string =>
	`<path d="M-26 0C-14-16 14-14 24 0 14 14-14 16-26 0ZM22 0l18-12V12Z" fill="${colour}"/><circle cx="-14" cy="-3" r="2.600" fill="#1c2430"/>`;

/* ---------- things ---------- */
export const umbrella = (colour = "#d94f70"): string =>
	`<path d="M0-96V-4a10 10 0 0 0 20 0" fill="none" stroke="#5c4632" stroke-width="6" stroke-linecap="round"/><path d="M-78-92C-74-150 74-150 78-92 66-104 48-104 38-92 28-104 10-104 0-92-10-104-28-104-38-92-48-104-66-104-78-92Z" fill="${colour}"/><path d="M0-138V-94M-38-92C-34-116-18-134 0-136 18-134 34-116 38-92" fill="none" stroke="#000" stroke-width="3" opacity=".18"/>`;
export const phone = (w = 150, h = 260, inside = ""): string =>
	`<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="20" fill="#2f2a3a"/><rect x="${-w / 2 + 9}" y="${-h + 18}" width="${w - 18}" height="${h - 40}" rx="6" fill="#eaf4f7"/><circle cy="${-11}" r="5" fill="#7d7796"/>${inside}`;
export const radio = (on = false): string =>
	`<path d="M34-84L62-128" stroke="#54606f" stroke-width="5" stroke-linecap="round"/><rect x="-70" y="-84" width="140" height="84" rx="14" fill="#c8553d"/><circle cx="-32" cy="-40" r="27" fill="#7a2f22"/><circle cx="-32" cy="-40" r="14" fill="#a94431"/><rect x="10" y="-68" width="46" height="22" rx="4" fill="${on ? "#ffe9a0" : "#e8c9b0"}"/><circle cx="22" cy="-22" r="9" fill="#ffd166"/><circle cx="46" cy="-22" r="9" fill="#ffd166"/>`;
export const tv = (inside = "", w = 220, h = 140): string =>
	`<path d="M-40 0H40M0 0V-16" stroke="#33303c" stroke-width="9" stroke-linecap="round"/><rect x="${-w / 2}" y="${-h - 14}" width="${w}" height="${h}" rx="9" fill="#2f2a3a"/><g transform="translate(0 ${-h / 2 - 14})"><rect x="${-w / 2 + 9}" y="${-h / 2 + 9}" width="${w - 18}" height="${h - 18}" rx="4" fill="#27314f"/>${inside}</g>`;
export const bike = (colour = "#3f7fc4"): string =>
	`<g fill="none" stroke="#33303c" stroke-width="7"><circle cx="-62" cy="-38" r="36"/><circle cx="66" cy="-38" r="36"/></g><path d="M-62-38L-22-92H42L4-38H-62M-22-92L4-38M42-92L66-38M42-92L36-112H54" fill="none" stroke="${colour}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-36-104h28" stroke="#33303c" stroke-width="9" stroke-linecap="round"/>`;
export const basket = (): string =>
	`<path d="M-40-46H40L30 0H-30Z" fill="#c99a5a"/><path d="M-36-32H36M-34-16H34M-16-46L-12 0M16-46L12 0" stroke="#99713a" stroke-width="4"/><path d="M-32-46C-28-84 28-84 32-46" fill="none" stroke="#99713a" stroke-width="7"/>`;
export const scissors = (colour = "#d2423a"): string =>
	`<path d="M0 0L-13-64M0 0L13-64" stroke="#8b95a8" stroke-width="10" stroke-linecap="round"/><g fill="none" stroke="${colour}" stroke-width="9"><circle cx="-14" cy="22" r="15"/><circle cx="14" cy="22" r="15"/></g><circle r="5" fill="#33415c"/>`;
export const notebook = (colour = "#4d86b8", s = 1): string =>
	at(0, 0, `<rect x="-27" y="-36" width="54" height="72" rx="5" fill="${colour}"/><path d="M-17-36V36" stroke="#fff" stroke-width="4" opacity=".55"/><rect x="-8" y="-22" width="26" height="18" rx="2" fill="#fff" opacity=".9"/>`, s);
export const flag = (colour = "#d94f70"): string =>
	`<path d="M0 0V-88" stroke="#5c4632" stroke-width="6" stroke-linecap="round"/><path class="flutter" d="M3-86C20-94 32-78 52-86V-52C32-44 20-60 3-52Z" fill="${colour}"/>`;
export const house = (colour = "#e8a27c", roof = "#a94f43"): string =>
	`<path d="M-60-80H60V0H-60Z" fill="${colour}"/><path d="M-74-76L0-134 74-76Z" fill="${roof}"/><path d="M-14-46H14V0H-14Z" fill="#7a3d35"/><path d="M-46-58h22v22h-22ZM24-58h22v22h-22Z" fill="#bfe1e8" stroke="#fff6e3" stroke-width="4"/>`;
