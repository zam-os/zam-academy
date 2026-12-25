// Plants and animals that several pictures share. They stand on the origin
// (their feet or the ground) unless their comment says otherwise.
import { at } from "./picture";
const simpleLeaf = (length: number, width: number, fill = "#5fa84e"): string =>
	`<path d="M0 0C${-width} ${-length * 0.25} ${-width * 0.8} ${-length * 0.8} 0 ${-length} ${width * 0.8} ${-length * 0.8} ${width} ${-length * 0.25} 0 0Z" fill="${fill}"/><path d="M0-2V${-length * 0.86}" stroke="#fff" stroke-width="2.5" opacity=".45"/>`;
export const leaf = simpleLeaf;

/* ---------- plants ---------- */
/** A bean plant; bend > 0 leans to the right. */
export const bean = (height = 120, bend = 0, leaves = 2): string => {
	const tip = `${bend} ${-height}`;
	const pairs = Array.from({ length: leaves }, (_, i) => {
		const t = (i + 1) / leaves;
		const x = bend * t * t;
		const y = -height * t;
		const turn = bend * 0.35;
		return `${at(x, y, simpleLeaf(46, 26, i % 2 ? "#6db35a" : "#559b48"), 1, -62 + turn)}${at(x, y, simpleLeaf(46, 26, i % 2 ? "#559b48" : "#6db35a"), 1, 62 + turn)}`;
	}).join("");
	return `<path d="M0 0C0 ${-height * 0.5} ${bend * 0.2} ${-height * 0.8} ${tip}" fill="none" stroke="#6fae57" stroke-width="8" stroke-linecap="round"/>${pairs}${at(bend, -height, simpleLeaf(26, 11, "#8cc76f"), 1, bend * 0.5)}`;
};
/** A cherry blossom from above, origin in the middle. */
export const blossom = (r = 40, colour = "#fff"): string =>
	`${Array.from({ length: 5 }, (_, i) => `<ellipse cy="${-r * 0.58}" rx="${r * 0.4}" ry="${r * 0.46}" fill="${colour}" stroke="#e3c6cf" stroke-width="2" transform="rotate(${i * 72})"/>`).join("")}<g stroke="#d99a2f" stroke-width="2.5">${Array.from({ length: 10 }, (_, i) => `<path d="M0 0V${-r * 0.42}" transform="rotate(${i * 36 + 18})"/>`).join("")}</g><circle r="${r * 0.13}" fill="#7fae5c"/>`;
export const earthworm = (): string =>
	`<path d="M-62-8C-48-30-30-30-18-14S14 4 26-12 54-28 66-12" fill="none" stroke="#c9786f" stroke-width="15" stroke-linecap="round"/><path d="M-62-8C-48-30-30-30-18-14S14 4 26-12 54-28 66-12" fill="none" stroke="#a9584f" stroke-width="15" stroke-dasharray="2 9" opacity=".55"/><path d="M-20-16Q-14-9-8-7" stroke="#e39a90" stroke-width="17" stroke-linecap="round"/>`;
export const bee = (): string =>
	`<g class="quiver"><ellipse cx="-3" cy="-13" rx="9" ry="14" fill="#dff1f8" opacity=".85" transform="rotate(-24)"/><ellipse cx="9" cy="-12" rx="8" ry="13" fill="#dff1f8" opacity=".85" transform="rotate(22)"/></g><ellipse rx="19" ry="12" fill="#f2b632"/><path d="M-5-11.500V11.500M4-11.700V11.700M12-9V9" stroke="#3a2a1a" stroke-width="5"/><circle cx="-18" cy="-1" r="8" fill="#3a2a1a"/><path d="M-22-8l-6-8M-18-9l-1-10" stroke="#3a2a1a" stroke-width="2" stroke-linecap="round"/>`;

/* ---------- farm and home, all looking to the left ---------- */
export const cow = (): string =>
	`<path class="wag" d="M98-112C118-100 114-66 116-46" fill="none" stroke="#8a4f2c" stroke-width="7" stroke-linecap="round"/><path d="M116-50l-6 20h13Z" fill="#5b3520"/><path d="M-52-50V-8M-30-46V-8M62-46V-8M84-52V-8" stroke="#7a4425" stroke-width="17" stroke-linecap="round"/><path d="M-61-5h18M-39-5h18M53-5h18M75-5h18" stroke="#33251d" stroke-width="11" stroke-linecap="round"/><path d="M-72-92C-70-126-30-124 10-122 56-122 102-128 102-92 102-52 78-42 24-42-34-42-70-50-72-92Z" fill="#a9643a"/><path d="M-20-122C6-96 40-98 58-122ZM52-46C56-70 86-76 100-72 96-52 80-44 52-46Z" fill="#f6ecdf"/><path d="M34-44C36-28 62-28 64-44Z" fill="#eeb6a4"/><path d="M-78-138C-92-152-92-164-86-168M-46-142C-38-156-40-166-46-170" fill="none" stroke="#e9dcc3" stroke-width="8" stroke-linecap="round"/><path d="M-94-132C-112-138-122-128-120-120-108-116-98-120-90-126ZM-42-128C-26-136-16-126-18-118-30-114-40-118-46-124Z" fill="#8a4f2c"/><path d="M-94-138C-86-148-54-148-44-138-38-116-44-88-54-76-60-68-82-68-88-76-96-90-100-116-94-138Z" fill="#a9643a"/><path d="M-76-146H-62C-62-124-60-108-58-98H-80C-78-108-76-124-76-146Z" fill="#f6ecdf"/><ellipse cx="-71" cy="-82" rx="21" ry="16" fill="#f3cdbb"/><circle cx="-79" cy="-85" r="3.500" fill="#7a4a3c"/><circle cx="-63" cy="-85" r="3.500" fill="#7a4a3c"/><g class="eyes"><circle cx="-86" cy="-116" r="5" fill="#241812"/><circle cx="-54" cy="-116" r="5" fill="#241812"/></g>`;
export const hedge = (w = 200, colour = "#4f8a45"): string =>
	`<path d="M${-w / 2} 0V-34a26 26 0 0 1 30-26 30 30 0 0 1 ${w * 0.22}-14 34 34 0 0 1 ${w * 0.26} 0 30 30 0 0 1 ${w * 0.2} 12 26 26 0 0 1 ${w * 0.32 - 30} 30V0Z" fill="${colour}"/><g fill="#fff" opacity=".18"><circle cx="${-w * 0.2}" cy="-48" r="9"/><circle cx="${w * 0.12}" cy="-54" r="11"/></g><g fill="#c43a49"><circle cx="${-w * 0.32}" cy="-24" r="5"/><circle cx="${-w * 0.05}" cy="-34" r="5"/><circle cx="${w * 0.24}" cy="-28" r="5"/><circle cx="${w * 0.36}" cy="-14" r="5"/></g>`;
