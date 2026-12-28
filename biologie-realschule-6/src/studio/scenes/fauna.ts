// The animals of the camp. They look to the left. Land animals stand on the
// origin; swimmers, fliers and what is seen from above have it in the middle.
import { at } from "./picture";

const eye = (x: number, y: number, r = 4.5, ring = ""): string =>
	`<g class="eyes">${ring ? `<circle cx="${x}" cy="${y}" r="${r + 2.5}" fill="${ring}"/>` : ""}<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1714"/><circle cx="${x - 1.4}" cy="${y - 1.5}" r="${r * 0.32}" fill="#fff"/></g>`;

/* ---------- fish ---------- */
export const trout = (): string =>
	`<path class="wag-tail" d="M74-4L112-30C106-8 106 12 112 32L74 10Z" fill="#a98a4e"/><path d="M4-34L34-54 46-30ZM60-20L74-32 78-16ZM22 30L46 48 50 24ZM-26 34L-6 54 4 32Z" fill="#c09a56"/><path d="M-102 4C-82-28-32-42 20-34 52-28 74-12 86-4V8C64 22 30 34-12 34-54 34-88 24-102 4Z" fill="#9c8a4c"/><path d="M-102 4C-82 12-20 20 86 4 64 22 30 34-12 34-54 34-88 24-102 4Z" fill="#f0e2b8"/><g fill="#4f4524"><circle cx="-40" cy="-22" r="4"/><circle cx="-18" cy="-28" r="4"/><circle cx="2" cy="-18" r="4"/><circle cx="26" cy="-24" r="4"/><circle cx="46" cy="-14" r="3.500"/><circle cx="-6" cy="-6" r="3.500"/></g><g fill="#c23a2b" stroke="#f0e2b8" stroke-width="2.500"><circle cx="-24" cy="-6" r="5"/><circle cx="14" cy="-2" r="5"/><circle cx="38" cy="2" r="5"/><circle cx="62" cy="-4" r="4"/></g><path d="M-56-26C-44-10-44 14-54 28" fill="none" stroke="#6e6030" stroke-width="4"/><path d="M-34 8C-22 4-14 14-12 22-22 24-34 20-34 8Z" fill="#c09a56"/><path d="M-101 5Q-90 10-80 7" stroke="#5a4c22" stroke-width="3" fill="none"/>${eye(-78, -6, 5.5, "#e8c65a")}`;

/* ---------- amphibians ---------- */
/** A larva with a rudder tail; `legs` 1 hind legs, 2 all four. */
export const tadpole = (legs = 0, tail = 1): string =>
	`<path d="M16-8C${40 * tail + 10}-24 ${64 * tail + 14}-12 ${84 * tail + 16} 0 ${64 * tail + 14} 14 ${40 * tail + 10} 22 16 8Z" fill="#8a7350" opacity=".85"/><path d="M14 0H${70 * tail + 14}" stroke="#4a3b28" stroke-width="7" stroke-linecap="round"/>${legs ? '<path d="M14 10C22 24 34 20 36 30M10-10C20-24 32-20 34-30" stroke="#5b4932" stroke-width="7" stroke-linecap="round" fill="none"/>' : ""}${legs > 1 ? '<path d="M-22 14C-24 26-34 24-36 32M-22-14C-24-26-34-24-36-32" stroke="#5b4932" stroke-width="6" stroke-linecap="round" fill="none"/>' : ""}<ellipse rx="34" ry="21" fill="#5b4932"/><ellipse cx="-6" cy="-3" rx="22" ry="11" fill="#7a6446" opacity=".7"/>${eye(-20, -10, 3.5)}${eye(-20, 10, 3.5)}`;
/** The common frog is brown with a dark patch behind the eye. */
export const frog = (skin = "#9a7a45", dark = "#5d4424", warts = false): string =>
	`<path d="M8-6C-2-2 6 0 14 0H70" stroke="${dark}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-60-46C-62-64-46-76-28-72 4-66 44-44 56-16 58-2 46 0 24 0H-12C-30-4-54-24-60-46Z" fill="${skin}"/><path d="M-58-40C-46-30-28-32-12-28-10-14-14-4-20-2-36-8-52-22-58-40Z" fill="#f0e6c4"/><path d="M58-10C62-34 36-46 18-34 2-24 6-8 20-4 34 0 56 4 58-10Z" fill="${skin}" stroke="${dark}" stroke-width="3"/><path d="M28-32l16 10M18-20l18 8" stroke="${dark}" stroke-width="6" stroke-linecap="round"/><path d="M-12-26C-20-14-16-6-24 0H-40" stroke="${skin}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="-38" cy="-72" r="12" fill="${skin}"/><path d="M-32-62L-6-48-30-50Z" fill="${dark}"/><path d="M-59-45Q-42-36-22-44" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round"/>${warts ? `<g fill="${dark}" opacity=".6"><circle cx="-6" cy="-58" r="4"/><circle cx="12" cy="-50" r="4.500"/><circle cx="0" cy="-42" r="3.500"/><circle cx="28" cy="-42" r="4"/><circle cx="-18" cy="-60" r="3.500"/></g>` : ""}${eye(-40, -74, 6, "#d9a53f")}`;

/* ---------- reptiles ---------- */
/** A sand lizard: dry skin with horny scales. */
export const lizard = (): string =>
	`<path d="M-44-18C-52-6-62-6-68 0M-30-16C-26-4-34-2-36 2M30-16C24-6 14-6 10 0M44-14C52-4 48 0 56 2" stroke="#5a7a34" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M-98-26C-94-42-72-44-58-34-30-42 14-40 44-28 84-14 118-6 158-14 122 4 78 4 40-6 6-8-30-8-56-16-72-10-94-12-98-26Z" fill="#7d9a42"/><path d="M-58-34C-30-42 14-40 44-28 84-14 118-6 158-14 120-4 80-10 42-20 8-30-30-32-58-34Z" fill="#8a6a3c"/><g fill="#3f3018"><circle cx="-38" cy="-32" r="4"/><circle cx="-18" cy="-33" r="4"/><circle cx="4" cy="-31" r="4"/><circle cx="26" cy="-26" r="4"/><circle cx="48" cy="-20" r="3.500"/><circle cx="70" cy="-14" r="3"/></g><g fill="#fff6d8"><circle cx="-38" cy="-32" r="1.500"/><circle cx="-18" cy="-33" r="1.500"/><circle cx="4" cy="-31" r="1.500"/><circle cx="26" cy="-26" r="1.500"/></g><path d="M-97-24Q-84-20-70-24" stroke="#3f4f1c" stroke-width="3" fill="none"/>${eye(-80, -32, 4)}`;
/** A slow worm: a lizard without legs. */
export const slowWorm = (): string =>
	`<path d="M-90-12C-66-40-40-2-14-16S30-34 52-12 96-8 112-24" fill="none" stroke="#8a6a42" stroke-width="17" stroke-linecap="round"/><path d="M-90-12C-66-40-40-2-14-16S30-34 52-12 96-8 112-24" fill="none" stroke="#c29a62" stroke-width="6" stroke-linecap="round"/><path d="M-102-10C-102-22-84-26-76-18-76-6-92-2-102-10Z" fill="#8a6a42"/>${eye(-90, -14, 3)}`;

/* ---------- birds ---------- */
interface Plumage {
	back: string;
	belly: string;
	head: string;
	beak: string;
	wing: string;
	cheek?: string;
	ring?: string;
	tie?: string;
}
/** A songbird; `open` for the singing beak. */
const songbird = (p: Plumage, open = false): string =>
	`<path d="M-6-10V-2h-10M12-10V-2H2" stroke="#8a5a2c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30-40L88-24 80-10 30-20Z" fill="${p.wing}"/><path d="M-40-60C-42-78-20-86-4-76 22-68 46-46 48-28 40-8 8-2-12-10-32-20-38-40-40-60Z" fill="${p.back}"/><path d="M-40-58C-36-38-30-20-12-10 6-4 20-8 28-14 10-20-10-36-16-58Z" fill="${p.belly}"/>${p.tie ? `<path d="M-32-52C-28-34-18-18-4-9" stroke="${p.tie}" stroke-width="8" fill="none"/>` : ""}<path d="M-8-52C10-60 36-46 52-26 34-22 4-28-8-52Z" fill="${p.wing}"/>${open ? `<path d="M-44-84L-70-94-48-74ZM-46-72L-64-66-40-66Z" fill="${p.beak}"/>` : `<path d="M-44-84L-72-74-44-68Z" fill="${p.beak}"/>`}<circle cx="-28" cy="-76" r="21" fill="${p.head}"/>${p.cheek ? `<path d="M-40-70C-34-80-18-78-14-68-20-60-36-60-40-70Z" fill="${p.cheek}"/>` : ""}${eye(-33, -81, 4, p.ring ?? "")}`;
export const blackbird = (open = false): string =>
	songbird({ back: "#2b2a30", belly: "#3a3940", head: "#2b2a30", beak: "#f0a52a", wing: "#1d1c22", ring: "#f0a52a" }, open);
export const greatTit = (open = false): string =>
	songbird({ back: "#7d9a5a", belly: "#f2d24a", head: "#25282c", beak: "#3a3f45", wing: "#5b7690", cheek: "#ffffff", ring: "#7b828a", tie: "#25282c" }, open);
/** A bird of prey, sitting upright. */
export const sparrowhawk = (): string =>
	`<path d="M8-14L20 40 34 38 30-20Z" fill="#6c7785"/><path d="M-8-8V2h-12M10-8V2H-2" stroke="#e0a92e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-26-86C-32-46-24-14 0-8 22-12 36-50 26-88Z" fill="#f4e6d4"/><path d="M-27-74q18 8 34 0M-28-60q18 8 38 0M-27-46q18 8 38 0M-23-32q16 8 32 0M-16-20q10 6 22 0" stroke="#c07a4a" stroke-width="4" fill="none"/><path d="M4-100C30-96 44-56 32-10 22-20 8-54 4-100Z" fill="#6c7785"/><path d="M-26-94C-28-118-6-126 10-118 26-110 26-90 14-84-2-78-20-80-26-94Z" fill="#6c7785"/><path d="M-24-104C-40-104-42-92-36-86-32-92-28-92-22-92Z" fill="#3a3f45"/>${eye(-10, -104, 4.5, "#f2c632")}<path d="M-20-113L-2-110" stroke="#4a525c" stroke-width="4" stroke-linecap="round"/>`;
export const penguin = (): string =>
	`<path d="M-24-2h20M6-2h20" stroke="#e0912e" stroke-width="9" stroke-linecap="round"/><path d="M-34-20C-44-70-30-124 0-124S46-70 36-20C28 0-26 0-34-20Z" fill="#2c313b"/><path d="M-22-18C-32-60-22-92 0-92S34-60 24-18C18-4-16-4-22-18Z" fill="#fbf8f0"/><path d="M-34-84C-52-60-56-44-50-28-40-40-36-56-32-66ZM36-84C54-60 58-44 52-28 42-40 38-56 34-66Z" fill="#2c313b"/><path d="M-20-108C-34-108-40-102-44-98-34-96-24-98-18-100Z" fill="#e0912e"/><path d="M12-112C26-108 24-92 12-88Z" fill="#f2b632"/>${eye(-10, -110, 4, "#fbf8f0")}`;
export const chick = (): string =>
	`<path d="M-6-4v6M8-4v6" stroke="#d98a2b" stroke-width="4" stroke-linecap="round"/><ellipse cx="4" cy="-22" rx="26" ry="21" fill="#f7d154"/><circle cx="-14" cy="-44" r="16" fill="#f7d154"/><path d="M-28-46l-11 5 11 4Z" fill="#d98a2b"/><path d="M4-28q14 0 20 8-12 8-22 0Z" fill="#e8b934"/>${eye(-18, -47, 2.6)}`;
export const duck = (): string =>
	`<path d="M-40-12C-30 8 40 10 62-8 72-16 74-28 78-34 62-30 40-34 14-34-10-34-30-28-40-12Z" fill="#a58a6a"/><path d="M-10-24C10-36 40-30 56-16 36-6 6-6-10-24Z" fill="#7d6448"/><path d="M-36-16C-40-34-44-40-38-52-30-64-8-60-10-44-12-34-18-30-16-20Z" fill="#2f7d55"/><path d="M-38-24Q-26-18-14-26L-16-20-36-16Z" fill="#fff"/><path d="M-40-50C-52-50-60-46-62-42-54-38-44-40-36-42Z" fill="#e0b02e"/>${eye(-28, -50, 3)}`;

/* ---------- mammals ---------- */
export const mole = (): string =>
	`<path d="M-58-10C-66-40-30-58 6-56 48-54 72-30 62-8 40 2-40 4-58-10Z" fill="#3f3a40"/><path d="M-52-32C-72-30-84-20-90-14-80-4-60-4-46-8Z" fill="#3f3a40"/><path d="M-84-20C-94-20-98-14-94-9-86-6-80-9-80-15Z" fill="#e59a94"/><path d="M-40-16C-56-14-66-2-62 6-44 10-26 4-22-8Z" fill="#e8aea2"/><path d="M-62 4l-7 5M-54 7l-5 7M-44 8l-2 7M-34 6l2 7" stroke="#f7ece0" stroke-width="4" stroke-linecap="round"/><path d="M34 0h22" stroke="#e8aea2" stroke-width="9" stroke-linecap="round"/><path d="M62-14l16 8" stroke="#6a5f64" stroke-width="5" stroke-linecap="round"/><path d="M-20-46C6-52 40-46 54-24" stroke="#5a545c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-66" cy="-23" r="2" fill="#111"/><path d="M-76-10l-12 2M-76-8l-9 6" stroke="#8d8590" stroke-width="1.600"/>`;
export const dolphin = (): string =>
	`<path d="M96-6C112-30 126-34 138-32 130-16 128-6 132 14 118 12 104 8 94 6Z" fill="#5a7288"/><path d="M-2-38C8-62 24-66 36-64 28-52 28-42 32-30Z" fill="#5a7288"/><path d="M-116 2C-104-4-98-8-92-14-78-40-34-46 10-38 54-30 82-12 102-4L98 8C60 26-20 38-70 22-86 18-104 12-116 2Z" fill="#6e88a0"/><path d="M-116 2C-84 4-30 26 98 8 60 26-20 38-70 22-86 18-104 12-116 2Z" fill="#dbe6ec"/><path d="M-34 14C-30 36-18 46-6 50-6 36-8 24-10 14Z" fill="#5a7288"/><path d="M-112 3Q-94 8-80 2" stroke="#43566a" stroke-width="3" fill="none"/>${eye(-72, -10, 4)}`;

/* ---------- insects and other small animals ---------- */
export const caterpillar = (): string =>
	`<path d="M-46-2v5M-34-2v5M10-2v6M26-2v6M42-2v6" stroke="#3f6b2c" stroke-width="6" stroke-linecap="round"/>${[52, 36, 20, 4, -12, -28].map((x, i) => `<circle cx="${x}" cy="${-14 - (i % 2) * 3}" r="14" fill="${i % 2 ? "#8cc152" : "#76ad40"}"/>`).join("")}<circle cx="-46" cy="-17" r="15" fill="#5d8f34"/><path d="M-54-30l-6-10M-44-31l0-11" stroke="#3f6b2c" stroke-width="3" stroke-linecap="round"/><path d="M-58-12q6 4 11 1" class="face-line"/>${eye(-52, -20, 3.4)}`;
/** From above, wings open. */
export const butterfly = (wing = "#e2792f", spot = "#f7d154"): string =>
	`<g class="flutter"><path d="M-3-8C-20-52-64-54-70-34-72-14-40 2-4 4ZM3-8C20-52 64-54 70-34 72-14 40 2 4 4Z" fill="${wing}"/><path d="M-3 4C-30 4-52 18-44 38-34 52-10 36-3 12ZM3 4C30 4 52 18 44 38 34 52 10 36 3 12Z" fill="${wing}"/><path d="M-70-34C-66-22-56-14-46-8M70-34C66-22 56-14 46-8" stroke="#4a2c1c" stroke-width="6" fill="none"/><circle cx="-46" cy="-32" r="8" fill="${spot}"/><circle cx="46" cy="-32" r="8" fill="${spot}"/><circle cx="-30" cy="28" r="6" fill="${spot}"/><circle cx="30" cy="28" r="6" fill="${spot}"/></g><path d="M-3-22L-14-42M3-22L14-42" stroke="#33241c" stroke-width="3" stroke-linecap="round"/><circle cx="-14" cy="-42" r="3" fill="#33241c"/><circle cx="14" cy="-42" r="3" fill="#33241c"/><circle cy="-20" r="6" fill="#33241c"/><ellipse cy="-6" rx="6" ry="10" fill="#4a352a"/><ellipse cy="16" rx="5" ry="16" fill="#33241c"/>`;
export const grasshopper = (): string =>
	`<path d="M-20-8L-28 0M0-8L-4 0" stroke="#4f7a2c" stroke-width="4" stroke-linecap="round"/><path d="M8-14L34-48 54 0H64" stroke="#5f8f34" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-44-20C-40-30-10-30 20-22L74-10C50-4-10-2-36-8Z" fill="#84b84a"/><path d="M-10-26C20-26 54-18 80-12 50-14 14-14-10-18Z" fill="#a8cf6a"/><path d="M-56-26C-54-38-36-36-32-26-32-12-46-6-54-14Z" fill="#6fa03a"/><path d="M-50-34L-84-58M-44-34L-72-66" stroke="#4f7a2c" stroke-width="2.500" fill="none"/>${eye(-47, -26, 4)}`;
/** From above. */
export const spider = (): string =>
	`<g fill="none" stroke="#5a4634" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M-8-12L-36-30-50-58M-10-6L-46-12-68-30M-10 2L-46 12-64 34M-8 8L-32 34-40 62M8-12L36-30 50-58M10-6L46-12 68-30M10 2L46 12 64 34M8 8L32 34 40 62"/></g><ellipse cy="24" rx="19" ry="23" fill="#8a6a48"/><path d="M0 6V44M-10 16H10M-12 26H12" stroke="#e8d3ac" stroke-width="4"/><circle cy="-6" r="13" fill="#5a4634"/><circle cx="-4" cy="-13" r="2" fill="#fff"/><circle cx="4" cy="-13" r="2" fill="#fff"/>`;
export const ladybird = (): string =>
	`<path d="M-16-3v4M0-3v4M14-3v4" stroke="#222" stroke-width="4" stroke-linecap="round"/><path d="M-20-4C-20-30 26-30 26-4Z" fill="#d2392c"/><circle cx="-4" cy="-14" r="4" fill="#222"/><circle cx="12" cy="-16" r="4" fill="#222"/><circle cx="6" cy="-7" r="3.500" fill="#222"/><path d="M-34-4C-34-18-20-20-18-14V-4Z" fill="#222"/><circle cx="-28" cy="-11" r="2" fill="#fff"/>`;
export const woodlouse = (): string =>
	`<path d="M-34 0l-4 4M-20 1l-2 5M-6 1v5M8 1l2 5M22 0l4 5" stroke="#4e5560" stroke-width="3" stroke-linecap="round"/><path d="M-44-2C-40-28 34-28 40-2Z" fill="#7b8490"/><path d="M-28-15V-1M-14-20V-1M0-21V-1M14-20V-1M27-14V-1" stroke="#4e5560" stroke-width="3"/><path d="M-42-6l-14-8" stroke="#4e5560" stroke-width="3" stroke-linecap="round"/>`;

/* ---------- eggs and nests ---------- */
/** A clump of frogspawn: dark dots in jelly, middle at the origin. */
export const spawn = (): string =>
	[
		[-34, 2],
		[-14, -8],
		[8, -10],
		[30, -2],
		[-22, 14],
		[0, 10],
		[20, 14],
		[42, 12],
		[-46, 16],
	]
		.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#dff0ea" opacity=".85" stroke="#a9cfc4" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5.500" fill="#2a2430"/>`)
		.join("");
export const nest = (eggs = 3): string =>
	`${Array.from({ length: eggs }, (_, i) => `<ellipse cx="${(i - (eggs - 1) / 2) * 22}" cy="-22" rx="11" ry="14" fill="#a9d3cb" stroke="#7fb0a6" stroke-width="2"/>`).join("")}<path d="M-52-22C-46 8 46 8 52-22 30-8-30-8-52-22Z" fill="#8a6238"/><path d="M-50-18C-20-2 20-2 50-18M-44-8C-16 6 18 4 44-8M-30 0Q0 8 32 0" stroke="#5f4123" stroke-width="3.500" fill="none"/>`;
export const small = (art: string, scale: number, x = 0, y = 0): string => at(x, y, art, scale);
