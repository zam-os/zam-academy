// Shared drawing props for the Grade 6 European Geography scenes (800×400).
import { at } from "./picture";

const wash = (id: string, top: string, bottom: string): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const idOf = (...colours: string[]) => `g${colours.join("").replace(/#/g, "")}`;

export const skyBg = (top = "#9cd2eb", bottom = "#edf7f2"): string =>
	wash(idOf(top, bottom), top, bottom);

export const outdoor = (
	top = "#8fcbe6",
	bottom = "#e6f5ea",
	hill = "#a3d08c",
	ground = "#76b567",
): string =>
	`${wash(idOf(top, bottom), top, bottom)}<path d="M0 272C150 220 290 232 420 272S680 298 800 248V400H0Z" fill="${hill}"/><path d="M0 326C180 298 340 310 500 326S700 340 800 318V400H0Z" fill="${ground}"/>`;

export const seaBg = (top = "#b4dcf2", sea = "#599ec9"): string =>
	`${wash(idOf(top, sea), top, "#e6f4fb")}<rect y="206" width="800" height="194" fill="${sea}"/><path d="M0 236Q80 224 160 236T320 236T480 236T640 236T800 236" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/><path d="M0 296Q90 284 180 296T360 296T540 296T720 296T800 296" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4"/>`;

export const deskBg = (wall = "#eef3f6", table = "#c99662"): string =>
	`<rect width="800" height="400" fill="${wall}"/><rect y="318" width="800" height="82" fill="${table}"/><path d="M0 318H800" stroke="#8f6236" stroke-width="6"/>`;

export const box = (
	x: number,
	y: number,
	w: number,
	h: number,
	fill = "#fffdf6",
	rx = 14,
	extra = 'stroke="#c9bda4" stroke-width="4"',
): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;

export const sun = (x: number, y: number, r = 34): string =>
	`<circle cx="${x}" cy="${y}" r="${r + 16}" fill="#ffe08a" opacity=".42"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc94d"/>`;

export const cloud = (colour = "#ffffff"): string =>
	`<path d="M-62 22a24 24 0 0 1 8-46 38 38 0 0 1 70-10 27 27 0 0 1 42 20 20 20 0 0 1 2 36Z" fill="${colour}"/>`;

export const peak = (x: number, y: number, w: number, h: number): string =>
	`<path d="M${x - w} ${y}L${x} ${y - h} ${x + w} ${y}Z" fill="#7c8b9c"/><path d="M${x} ${y - h}L${x + w} ${y}H${x + w * 0.22}Z" fill="#627080"/><path d="M${x - w * 0.3} ${y - h * 0.7}L${x} ${y - h} ${x + w * 0.3} ${y - h * 0.7} ${x + w * 0.08} ${y - h * 0.76} ${x} ${y - h * 0.62} ${x - w * 0.1} ${y - h * 0.76}Z" fill="#fff"/>`;

export const tree = (leaf = "#5f9d50", s = 1): string =>
	at(
		0,
		0,
		`<path d="M-6 0V-78" stroke="#7d5638" stroke-width="16" stroke-linecap="round"/><g fill="${leaf}"><circle cx="-26" cy="-94" r="34"/><circle cx="24" cy="-102" r="36"/><circle cy="-130" r="34"/></g>`,
		s,
	);

export const house = (wall = "#f4e1c4", roof = "#b84a39"): string =>
	`<path d="M-28 0V-36H28V0Z" fill="${wall}" stroke="#8d6b4c" stroke-width="2.5"/><path d="M-35-34L0-64 35-34Z" fill="${roof}"/><rect x="-18" y="-26" width="12" height="12" fill="#5b86a8"/><rect x="6" y="-26" width="12" height="12" fill="#5b86a8"/>`;

export const turbine = (s = 1): string =>
	at(
		0,
		0,
		`<path d="M-4 0L-2-104H2L4 0Z" fill="#eef4f8" stroke="#7f93a4" stroke-width="3"/><g transform="translate(0 -104)"><path d="M0 0L-6-52 6-52Z" fill="#fff" stroke="#7f93a4" stroke-width="2.5"/><path d="M0 0L-6-52 6-52Z" fill="#fff" stroke="#7f93a4" stroke-width="2.5" transform="rotate(120)"/><path d="M0 0L-6-52 6-52Z" fill="#fff" stroke="#7f93a4" stroke-width="2.5" transform="rotate(240)"/><circle r="7" fill="#3a5166"/></g>`,
		s,
	);

export const text = (
	value: string,
	size = 38,
	colour = "#23334b",
	extra = "",
): string =>
	`<text text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="700" fill="${colour}" ${extra}>${value}</text>`;

export const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	colour = "#23334b",
	width = 8,
): string => {
	const a = Math.atan2(y2 - y1, x2 - x1);
	const wing = (turn: number) =>
		`${(x2 - Math.cos(a + turn) * 20).toFixed(1)} ${(y2 - Math.sin(a + turn) * 20).toFixed(1)}`;
	return `<path d="M${x1} ${y1}L${x2} ${y2}M${wing(0.55)}L${x2} ${y2}L${wing(-0.55)}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
};

export const thermometer = (
	h: number,
	fill: number,
	colour = "#c23a2b",
): string =>
	`<rect x="-11" y="${-h}" width="22" height="${h}" rx="11" fill="#fff" stroke="#7f93a4" stroke-width="4"/><circle r="16" fill="${colour}"/><path d="M0 0V${-fill}" stroke="${colour}" stroke-width="10"/><path d="${Array.from({ length: Math.floor((h - 36) / 20) }, (_, i) => `M4 ${-26 - i * 20}h7`).join("")}" stroke="#7f93a4" stroke-width="3"/>`;
