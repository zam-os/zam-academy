// Things that several towns of the journey share: food, sports, transport.
// The origin is the middle of the lower edge unless stated otherwise.
import { at } from "./picture";
import { text } from "./props";

const INK = "#2a2430";
export const baguette = (length = 120): string =>
	`<g transform="rotate(-24)"><rect x="${-length / 2}" y="-24" width="${length}" height="24" rx="12" fill="#dc9d4f" stroke="#a9713a" stroke-width="3"/><path d="${Array.from({ length: 4 }, (_, i) => `M${-length / 2 + (length / 5) * (i + 0.8)}-19l9 13`).join("")}" stroke="#f7dba6" stroke-width="5" stroke-linecap="round"/></g>`;
export const apple = (colour = "#d2423a"): string =>
	`<path d="M0-34C-8-42-28-40-28-20-28-4-14 2 0-2 14 2 28-4 28-20 28-40 8-42 0-34Z" fill="${colour}"/><path d="M0-34C0-42 3-46 8-50" fill="none" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/><path d="M6-44C14-54 24-52 26-46 18-40 10-40 6-44Z" fill="#5f9d4c"/>`;
export const orange = `<circle cy="-20" r="21" fill="#f08a2c"/><circle cx="4" cy="-37" r="3" fill="#5f9d4c"/>`;
export const banana = `<path d="M-30-34C-22-8 10-2 32-14 30-6 14 4-4 2-26 0-38-14-36-32Z" fill="#f4c93c" stroke="#b8902a" stroke-width="2.500"/><path d="M-37-32l2-9 6 1-1 8Z" fill="#7a5a26"/>`;
export const loaf = `<path d="M-44 0V-22C-60-38-40-54 0-54S60-38 44-22V0Z" fill="#dc9d4f" stroke="#a9713a" stroke-width="4"/><path d="M-22-44l8 14M0-46l8 14M22-44l8 14" stroke="#f7dba6" stroke-width="5" stroke-linecap="round"/>`;
export const slice = `<path d="M-20 0V-22C-28-34-14-42 0-42S28-34 20-22V0Z" fill="#f4d9a2" stroke="#b97f3f" stroke-width="5"/>`;
export const bowl = (colour = "#4f94bd", water = false): string =>
	`<path d="M-46-34H46C44-8 26 0 0 0S-44-8-46-34Z" fill="${colour}"/><ellipse cy="-34" rx="46" ry="10" fill="${water ? "#a5dcf2" : "#fff8e8"}"/>`;
export const crepe = `<ellipse cy="-6" rx="58" ry="13" fill="#fff" stroke="#c9d3dc" stroke-width="4"/><path d="M-40-10C-30-34 30-38 42-12Z" fill="#f0c46a" stroke="#b9822e" stroke-width="3"/><path d="M-18-16q8-8 18-6M8-20q8 0 14 6" fill="none" stroke="#b9822e" stroke-width="3" stroke-linecap="round"/>`;
export const cake = (candles = 3): string =>
	`<ellipse cy="-4" rx="82" ry="13" fill="#fff" stroke="#c9d3dc" stroke-width="4"/><path d="M-62-6V-58H62V-6Z" fill="#8a5636"/><path d="M-62-58H62V-40C52-28 42-46 31-38S10-30 0-38-20-28-31-38-52-28-62-40Z" fill="#fbe1e8"/>${Array.from({ length: candles }, (_, i) => at((i - (candles - 1) / 2) * Math.min(30, 112 / candles), -58, `<path d="M0 0V-28" stroke="#4f94bd" stroke-width="7"/><path class="twinkle" style="--i:${i}" d="M0-48C8-40 6-31 0-31S-8-40 0-48Z" fill="#ffc53d"/>`)).join("")}`;
export const gift = (colour = "#4f94bd", ribbon = "#f2b632"): string =>
	`<rect x="-34" y="-52" width="68" height="52" rx="4" fill="${colour}"/><path d="M0-52V0M-34-28H34" stroke="${ribbon}" stroke-width="9"/><path d="M0-52C-30-82-36-50 0-52 36-50 30-82 0-52Z" fill="none" stroke="${ribbon}" stroke-width="7"/>`;
export const football = `<circle cy="-24" r="24" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0-35L10-27 6-15H-6L-10-27Z" fill="${INK}"/>`;
export const tennisBall = `<circle cy="-16" r="16" fill="#d9e34b"/><path d="M-13-24Q0-16-13-7M13-24Q0-16 13-7" fill="none" stroke="#fff" stroke-width="3"/>`;
export const racket = `<g transform="rotate(20)"><path d="M0 0V-52" stroke="#7a4d2c" stroke-width="9" stroke-linecap="round"/><ellipse cy="-86" rx="28" ry="36" fill="#fff8e8" stroke="#c43a49" stroke-width="7"/><path d="M-24-98H24M-26-86H26M-24-74H24M-13-116V-56M0-120V-52M13-116V-56" stroke="#b9ab8c" stroke-width="2"/></g>`;
export const tablet = (inside = ""): string =>
	`<rect x="-62" y="-92" width="124" height="92" rx="10" fill="#33303c"/><rect x="-52" y="-82" width="104" height="72" rx="4" fill="#bfe6f5"/>${inside}`;
export const schoolBag = (colour = "#2f7fb5"): string =>
	`<path d="M-22-86C-22-106 22-106 22-86" fill="none" stroke="#33303c" stroke-width="8"/><rect x="-42" y="-88" width="84" height="88" rx="16" fill="${colour}"/><rect x="-30" y="-42" width="60" height="34" rx="8" fill="#fff" opacity=".35"/><path d="M-42-58H42" stroke="#fff" stroke-width="4" opacity=".5"/>`;
export const pencilCase = `<rect x="-46" y="-28" width="92" height="28" rx="13" fill="#8f5aa8"/><path d="M-36-18H34" stroke="#f2c46a" stroke-width="4" stroke-dasharray="7 4"/><circle cx="36" cy="-18" r="5" fill="#f2c46a"/>`;
export const coin = (value: string): string =>
	`<circle r="30" fill="#f2c24a" stroke="#b98a24" stroke-width="5"/><circle r="22" fill="none" stroke="#fff3c4" stroke-width="2"/>${text(value, 34)}`;
/** Origin: top left. A leaf of a wall calendar. */
export const calendar = (month: string, day: string, note = ""): string =>
	`<rect width="150" height="160" rx="10" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><path d="M2 12a10 10 0 0 1 10-10H138a10 10 0 0 1 10 10V50H2Z" fill="#c43a49"/>${at(75, 28, text(month, 34, "#fff"))}${at(75, note ? 88 : 104, text(day, 66))}${note ? at(75, 138, text(note, 32, "#5c4632")) : ""}`;

/* ---------- transport ---------- */
/** A fast train that looks to the left; the origin is its nose on the rail. */
export const fastTrain = (length = 420, colour = "#2f7fb5"): string =>
	`<path d="M0-10C10-50 44-92 104-96H${length}V-10Z" fill="#eef2f6"/><path d="M0-10C4-28 12-44 24-58H${length}V-34C200-34 60-34 10-24Z" fill="${colour}"/><path d="M62-80C76-88 90-90 108-90V-64H48Z" fill="#33415c"/>${Array.from({ length: Math.floor((length - 150) / 56) }, (_, i) => `<rect x="${140 + i * 56}" y="-84" width="38" height="22" rx="5" fill="#33415c"/>`).join("")}<path d="M4-10H${length}V-2H12Z" fill="#54606f"/>`;
export const rails = (y: number): string =>
	`<path d="M0 ${y}H800" stroke="#8b97a5" stroke-width="7"/><path d="M0 ${y + 11}H800" stroke="#7a5a3f" stroke-width="10" stroke-dasharray="26 16"/>`;
export const bus = (colour = "#3c9a6a"): string =>
	`<rect x="-120" y="-112" width="240" height="94" rx="16" fill="${colour}"/><path d="M-106-98H-52V-58H-106ZM-42-98H12V-58H-42ZM22-98H76V-58H22ZM86-98H108V-34H86Z" fill="#d5eff6"/><path d="M-120-42H120" stroke="#fff" stroke-width="5"/><g fill="#33303c" stroke="#c9d3dc" stroke-width="6"><circle cx="-68" cy="-18" r="18"/><circle cx="66" cy="-18" r="18"/></g>`;
export const metro = `<rect x="-130" y="-104" width="260" height="92" rx="20" fill="#eef2f6"/><path d="M-130-46H130V-30H-130Z" fill="#2f9a8a"/><path d="M-112-90H-62V-54H-112ZM62-90H112V-54H62Z" fill="#33415c"/><path d="M-46-94H-4V-12H-46ZM4-94H46V-12H4Z" fill="#c9d8e2" stroke="#8b97a5" stroke-width="4"/><path d="M-120-12H120" stroke="#33303c" stroke-width="8"/>`;
/** The Eiffel Tower, about 210 units tall. */
export const eiffel = (colour = "#8a6f5c"): string =>
	`<path d="M-66 0C-32-46-12-120-7-196H7C12-120 32-46 66 0H40C32-26 18-38 0-38S-32-26-40 0Z" fill="${colour}"/><path d="M-41-46H41V-36H-41ZM-22-102H22V-94H-22ZM-10-160H10V-154H-10Z" fill="#6b5445"/><path d="M0-196V-216" stroke="#6b5445" stroke-width="4"/><path d="M-28-52L-14-92M28-52L14-92M-18-52L18-92M18-52L-18-92M-12-106L-6-150M12-106L6-150M-9-106L8-150M9-106L-8-150" stroke="#6b5445" stroke-width="3"/>`;
export const louvre = `<path d="M-130 0V-54H130V0Z" fill="#e2cfa6"/><path d="M-138-54H138L126-72H-126Z" fill="#8b97a5"/><path d="${Array.from({ length: 8 }, (_, i) => `M${-120 + i * 32} 0V-34a8 8 0 0 1 16 0V0Z`).join("")}" fill="#a8906a"/><path d="M-58 0L0-62 58 0Z" fill="#cfeaf4" stroke="#7f9fb0" stroke-width="4"/><path d="M-39-20H39M-20-41H20M-29 0L10-51M29 0L-10-51M0 0L29-31M0 0L-29-31" stroke="#7f9fb0" stroke-width="2.500"/>`;
export const notreDame = `<path d="M-52 0V-112H-14V-70H14V-112H52V0Z" fill="#d9ccb0"/><path d="M-52-60H52M-52-78H52" stroke="#b3a27f" stroke-width="5"/><circle cy="-46" r="13" fill="#7f9fc4" stroke="#b3a27f" stroke-width="5"/><path d="M-44-104h10v24h-10ZM-30-104h10v24h-10ZM20-104h10v24H20ZM34-104h10v24H34ZM-40 0V-24a9 9 0 0 1 18 0V0ZM-9 0V-26a9 9 0 0 1 18 0V0ZM22 0V-24a9 9 0 0 1 18 0V0Z" fill="#7a6a50"/>`;
/** A sign on a post, for a place or a platform. */
export const sign = (w: number, value: string, colour = "#2f5f9e"): string =>
	`<path d="M0 0V-96" stroke="#54606f" stroke-width="9"/><rect x="${-w / 2}" y="-150" width="${w}" height="60" rx="9" fill="${colour}" stroke="#fff" stroke-width="4"/>${at(0, -120, text(value, 42, "#fff"))}`;
/** Striped awning of a shop or a stall, origin at its upper middle. */
export const awning = (w: number, a = "#c43a49", b = "#fff8ec"): string => {
	const n = Math.round(w / 50);
	const s = w / n;
	return `<g>${Array.from({ length: n }, (_, i) => `<path d="M${(-w / 2 + i * s).toFixed(1)} 0h${s.toFixed(1)}v44a${(s / 2).toFixed(1)} 16 0 0 1 ${(-s).toFixed(1)} 0Z" fill="${i % 2 ? b : a}"/>`).join("")}<path d="M${-w / 2} 0H${w / 2}" stroke="#7a3d35" stroke-width="6"/></g>`;
};
