// Lernbereich 4: forces from inside and outside the earth, rocks on their
// way, a village below a volcano, and one meadow with three plans.
import { PLATES } from "../../data/sketches";
import type { LonLat } from "../../data/sketches";
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, pathOf, placed, shapes, stream } from "./maps";
import { at, type Picture, when } from "./picture";
import { car } from "./place";
import { arrow, cloud, flame, grass, house as home, sun, text, tree } from "./props";

const heaven = (id: string, top = "#8fd0ee", low = "#e4f4fa"): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const smoke = '<g fill="#a7a2a8"><circle cx="0" cy="-20" r="22"/><circle cx="26" cy="-46" r="28"/><circle cx="-14" cy="-62" r="25"/><circle cx="18" cy="-88" r="30"/></g>';

/* ---------- 1 plates ---------- */
const LAYERS = ["#79a85c", "#c79a62", "#a87848", "#8a5f3c", "#6b4a34"];
/** Height of the ground when two plates have met for a while. */
const fold = (x: number, step: number): number => {
	const from = (x - 400) / 150;
	const envelope = Math.exp(-from * from);
	return step * envelope * (52 + 30 * Math.cos((x - 400) / 27));
};
const strata = (from: number, to: number, step: number): string =>
	LAYERS.map((colour, i) => {
		const top = 190 + (i ? 10 + (i - 1) * 27 : 0);
		const low = i === LAYERS.length - 1 ? 304 : 200 + i * 27;
		const xs: number[] = [];
		for (let x = from; x < to; x += 9) xs.push(x);
		xs.push(to);
		const upper = xs.map((x) => `${x} ${(top - fold(x, step)).toFixed(0)}`).join("L");
		const lower = [...xs].reverse().map((x) => `${x} ${(low - fold(x, step) * (i === LAYERS.length - 1 ? -0.16 : 1)).toFixed(0)}`).join("L");
		return `<path d="M${upper}L${lower}Z" fill="${colour}"/>`;
	}).join("");
const mantle = '<rect y="296" width="800" height="104" fill="#d9602e"/><path d="M0 330q50-18 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#f0a04a" stroke-width="9" fill="none" opacity=".8"/>';
const APART = [0, 44, 104];
const rift = (step: number): string => {
	const gap = APART[step];
	const cone = step === 2 ? 74 : step === 1 ? 22 : 0;
	return `${strata(0, 400 - gap, 0)}${strata(400 + gap, 800, 0)}${gap ? `<path d="M${400 - gap} 304V206Q400 ${206 - cone * 1.6} ${400 + gap} 206V304Z" fill="#54505e"/><path d="M394 330V${200 - cone * 0.7}H406V330Z" fill="#ff8f2a"/>` : '<path d="M400 304L396 250 404 220 400 192" stroke="#ff8f2a" stroke-width="7" fill="none"/>'}${step === 2 ? `${at(400, 148, smoke, 0.8)}<path d="M392 146C380 170 350 176 330 202M408 146C424 172 450 178 470 202" stroke="#ff6a1f" stroke-width="10" fill="none" stroke-linecap="round"/>` : ""}`;
};
const range = (step: number): string =>
	`${strata(0, 800, step)}${step === 2 ? `<g fill="#fff">${[400, 236, 564].map((x, i) => (i ? "" : `<path d="M${x - 26} ${204 - fold(x - 26, 2)}L${x - 12} ${192 - fold(x - 12, 2)} ${x} ${188 - fold(x, 2)} ${x + 12} ${192 - fold(x + 12, 2)} ${x + 26} ${204 - fold(x + 26, 2)}L${x + 8} ${206 - fold(x, 2)} ${x - 8} ${212 - fold(x, 2)}Z"/>`)).join("")}</g>` : ""}`;
const slip = (step: number): string => {
	const d = [0, 34, 72][step];
	return `<rect width="800" height="400" fill="#a9c97a"/>${[0, 1].map((side) => `<g transform="translate(0 ${side ? d : -d})"><clipPath id="side${step}${side}"><rect x="${side * 400}" y="-100" width="400" height="600"/></clipPath><g clip-path="url(#side${step}${side})"><rect x="0" y="-100" width="800" height="600" fill="${side ? "#a9c97a" : "#bcd48a"}"/><path d="M0 236H800" stroke="#5aa9d6" stroke-width="28"/><path d="M0 150H800" stroke="#6b6f78" stroke-width="36"/><path d="M0 150H800" stroke="#fff" stroke-width="4" stroke-dasharray="24 18"/><path d="M0 316H800" stroke="#8a5a2b" stroke-width="6" stroke-dasharray="4 24"/>${side ? at(640, 100, home()) + at(520, 330, tree("#4c873a", 0.8)) : at(170, 100, home("#fff5e0", "#4a6f9a")) + at(260, 330, tree("#4c873a", 0.8))}</g></g>`).join("")}<path d="M400 0L394 60 406 130 396 200 405 270 395 340 400 400" stroke="#4a3222" stroke-width="${7 + step * 3}" fill="none"/>${step ? `<g fill="none" stroke="${RED}" stroke-width="7" class="waves"><circle cx="400" cy="200" r="40"/><circle cx="400" cy="200" r="74" opacity=".65"/><circle cx="400" cy="200" r="110" opacity=".35"/></g>` : ""}`;
};
const pull = (y: number, out: boolean): string =>
	out ? `${arrow(270, y, 150, y, "#fffdf6", 13)}${arrow(530, y, 650, y, "#fffdf6", 13)}` : `${arrow(150, y, 270, y, "#fffdf6", 13)}${arrow(650, y, 530, y, "#fffdf6", 13)}`;
export const plates: Picture = {
	label: "Zwei Erdplatten im Schnitt oder von oben; sie driften auseinander, stoßen zusammen oder gleiten aneinander vorbei",
	art: `${when("p0 p1", `${heaven("pl")}${at(120, 60, cloud(), 0.8)}${mantle}`)}${[0, 1, 2].map((t) => when(`p0+t${t}`, rift(t))).join("")}${[0, 1, 2].map((t) => when(`p1+t${t}`, range(t))).join("")}${[0, 1, 2].map((t) => when(`p2+t${t}`, slip(t))).join("")}
	${when("p0", pull(252, true))}${when("p1", pull(252, false))}${when("p2", `${arrow(330, 72, 330, 6, INK, 11)}${arrow(470, 330, 470, 396, INK, 11)}`)}
	${when("p0+t2", label(400, 364, "Vulkan und neues Gestein", "#fffdf6", RED, 38))}${when("p1+t2", label(400, 364, "Ein Gebirge faltet sich auf", "#fffdf6", GREEN, 38))}${when("p2+t2", label(620, 364, "Erdbeben!", "#fffdf6", RED, 40))}`,
};
const world = placed("world", 0, 11, 1);
const KINDS = { apart: ["#e0a02e", "auseinander"], together: [RED, "zusammen"], past: ["#7446a8", "seitlich"] } as const;
export const SPOTS: Record<string, LonLat> = { island: [-19, 65], japan: [138, 37], himalaya: [86, 28], alpen: [10, 46.5], anden: [-70, -22], hawaii: [-156, 20] };
const peak = `<path d="M-15 12L-4-12H4L15 12Z" fill="${RED}" stroke="#fff" stroke-width="3"/>`;
const fire: LonLat[] = [[-19, 65], [15, 38], [138, 36], [160, 55], [123, 13], [112, -7], [-78, -1], [-68, -22], [-90, 14], [-122, 46], [-153, 59], [-156, 20], [37, -3], [175, -39]];
export const belts: Picture = {
	label: "Weltkarte mit farbigen Plattengrenzen und roten Dreiecken für Vulkane; besonders viele liegen rund um den Pazifik",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${world.put(land(shapes("world", "continents"), "#dfe3c8", "#a8ae8c", 0.7))}${world.put(PLATES.map(({ kind, line }) => stream(split(line), 5, KINDS[kind][0])).join(""))}${fire.map(([lon, lat]) => at(...world.on(lon, lat), peak, 0.9)).join("")}
	${when("namen", `${(Object.keys(KINDS) as (keyof typeof KINDS)[]).map((kind, i) => label([150, 400, 640][i], 364, KINDS[kind][1], "#fffdf6", ["#8a5200", RED, "#7446a8"][i], 35)).join("")}`)}`,
};
/** A line over the date line is drawn in two pieces. */
function split(line: LonLat[]): string {
	const parts: LonLat[][] = [[]];
	line.forEach((point, i) => {
		if (i && Math.abs(point[0] - line[i - 1][0]) > 180) parts.push([]);
		parts[parts.length - 1].push(point);
	});
	return parts.map((part) => (part.length > 1 ? pathOf("world", part) : "")).join("");
}
export const diving: Picture = {
	label: "Schnitt durch Japan: Eine Meeresplatte taucht unter das Land ab, darüber steht ein Vulkan, am Rand bebt die Erde",
	art: `${heaven("dv")}<path d="M0 170H470V260H0Z" fill="#4f9fd0"/><rect y="290" width="800" height="110" fill="#d9602e"/><path d="M0 252H360C450 254 560 330 660 400H560C480 344 420 306 350 304H0Z" fill="#54606e"/><path d="M430 262C470 210 500 160 560 156H800V330H640C560 326 490 300 430 262Z" fill="#a87848"/><path d="M470 214C500 166 520 156 560 156H800V174H560C526 176 500 200 480 226Z" fill="#79a85c"/><path d="M610 158L664 70H690L746 158Z" fill="#7d6a62"/><path d="M640 370C660 320 672 260 676 72" stroke="#ff8f2a" stroke-width="13" fill="none"/>${at(678, 66, smoke, 0.7)}${at(560, 156, home(), 0.8)}${arrow(110, 278, 250, 278, "#fffdf6", 11)}<g fill="none" stroke="#fff" stroke-width="6" class="waves"><circle cx="470" cy="276" r="20"/><circle cx="470" cy="276" r="40" opacity=".7"/></g><path d="M470 256l6 14 14 6-14 6-6 14-6-14-14-6 14-6Z" fill="${RED}"/>${when("namen", `${label(190, 130, "Meeresplatte", "#fffdf6", BLUE, 36)}<path d="M190 154V270" stroke="#fffdf6" stroke-width="5"/>${label(330, 352, "taucht ab", "#fffdf6", INK, 36)}${label(490, 60, "Japan", "#ffe08a", INK, 40)}`)}`,
};

/* ---------- 2 rocks ---------- */
const grain = `<circle r="19" fill="#fff" opacity=".8"/><circle r="12" fill="#ffd24a" stroke="${INK}" stroke-width="5"/>`;
/** Where the travelling grain is at each stop, and what happens there. */
export const JOURNEY: [x: number, y: number, name: string][] = [
	[322, 92, "Fels am Berg"],
	[452, 208, "Fluss trägt Sand"],
	[648, 256, "Sand lagert sich ab"],
	[694, 318, "Sandstein"],
	[474, 330, "umgewandeltes Gestein"],
	[206, 352, "Magma: geschmolzen"],
	[132, 84, "Lava erstarrt"],
];
export const rocks: Picture = {
	label: "Schnitt durch eine Landschaft: links ein Vulkan über einer Magmakammer, in der Mitte ein Gebirge mit Fluss, rechts ein Meer mit Sandschichten",
	art: `${heaven("rk")}${sun(720, 60, 28)}<path d="M0 230L90 90H168L230 200 320 70 400 150 470 206 560 230H800V400H0Z" fill="#a08a6c"/><path d="M320 70L400 150 356 140 330 160 300 130 276 134Z" fill="#c9bba0"/><path d="M0 230L90 90H168L230 200C190 250 80 262 0 260Z" fill="#7d6a62"/><path d="M340 100C380 150 420 190 470 210 520 226 550 228 580 236" stroke="#5aa9d6" stroke-width="13" fill="none"/><path d="M560 232H800V268C700 280 620 270 560 232Z" fill="#4f9fd0"/><path d="M560 232C620 270 700 280 800 268V296C690 304 600 286 540 240Z" fill="#e6c987"/><path d="M548 250C600 290 690 306 800 298V344C680 348 590 320 520 262Z" fill="#c9995a"/><path d="M560 274C620 306 700 322 800 318M552 262C610 296 700 312 800 306" stroke="#a87838" stroke-width="4" fill="none"/><path d="M300 400C320 330 400 290 520 300 620 330 700 350 800 350V400Z" fill="#8a6f86"/><path d="M340 392C400 330 470 350 540 330S680 372 790 366M380 398C440 360 520 380 600 360" stroke="#c9b3cc" stroke-width="7" fill="none"/><path d="M60 400C70 320 150 300 220 320 290 330 310 380 320 400Z" fill="#ff8f2a"/><path d="M90 400C110 344 170 334 214 346 256 352 276 384 284 400Z" fill="#ffd24a"/><path d="M128 330V92" stroke="#ff8f2a" stroke-width="15"/><path d="M118 90C100 130 70 150 56 190" stroke="#ff6a1f" stroke-width="12" fill="none" stroke-linecap="round"/>${at(136, 84, smoke, 0.55)}
	${JOURNEY.map(([x, y, name], i) => when(`${i}`, `${at(x, y, grain)}${label(i === 6 ? 330 : i === 0 ? 510 : i === 1 ? 560 : i === 2 ? 600 : i === 3 ? 560 : i === 4 ? 470 : 360, i === 0 ? 60 : i === 1 ? 150 : i === 2 ? 196 : i === 3 ? 364 : i === 4 ? 256 : i === 5 ? 276 : 36, name, "#fffdf6", [BROWN, BLUE, BROWN, "#a8420f", "#7446a8", RED, INK][i], 38)}`)).join("")}`,
};
const pebble = "M-96-20C-100-70-40-92 10-86 70-84 104-50 98 0 96 50 50 76-6 74-60 74-96 40-96-20Z";
const dots = (n: number, colours: string[], r: number): string =>
	Array.from({ length: n }, (_, i) => `<circle cx="${(((i * 0.75488) % 1) * 200 - 100).toFixed(0)}" cy="${(((i * 0.56984) % 1) * 170 - 88).toFixed(0)}" r="${r + (i % 3)}" fill="${colours[i % colours.length]}"/>`).join("");
const STONES: [name: string, base: string, inside: string][] = [
	["Granit", "#c9b8b0", dots(120, ["#5b5358", "#e8d8cc", "#d99a86", "#8a7f86"], 6)],
	["Sandstein", "#dcae6c", `<path d="M-100-52Q0-66 100-46M-100-24Q0-38 100-18M-100 4Q0-10 100 10M-100 32Q0 18 100 38M-100 58Q0 46 100 62" stroke="#b57a3c" stroke-width="9" fill="none"/>${dots(70, ["#c08a48", "#ecc88c"], 2)}`],
	["Gneis", "#9a9299", '<path d="M-104-40C-60-70-20-10 30-44S90-60 104-40M-104-8C-60-38-20 22 30-12S90-28 104-8M-104 26C-60-4-20 56 30 22S90 6 104 26M-104 58C-60 28-20 88 30 54S90 38 104 58" stroke="#f0e6e4" stroke-width="10" fill="none"/><path d="M-104-24C-60-54-20 6 30-28S90-44 104-24M-104 42C-60 12-20 72 30 38S90 22 104 42" stroke="#4a434c" stroke-width="7" fill="none"/>'],
];
export const stones: Picture = {
	label: "Drei Steine nebeneinander: links ein gesprenkelter, in der Mitte ein gelber mit waagerechten Schichten, rechts ein grauer mit welligen Streifen",
	art: `<rect width="800" height="400" fill="#eadfce"/><path d="M0 268H800V400H0Z" fill="#c9a77c"/><path d="M0 268H800V282H0Z" fill="#b08c60"/>${STONES.map(([, base, inside], i) => at([146, 400, 654][i], 200, `<ellipse cy="74" rx="106" ry="15" fill="#8a6a44" opacity=".5"/><clipPath id="stone${i}"><path d="${pebble}"/></clipPath><g clip-path="url(#stone${i})"><rect x="-110" y="-100" width="220" height="190" fill="${base}"/>${inside}</g><path d="${pebble}" fill="none" stroke="#5c4a44" stroke-width="5"/>`)).join("")}${when("namen", STONES.map(([name], i) => label([146, 400, 654][i], 346, name, "#fffdf6", INK, 40)).join(""))}`,
};

/* ---------- 3 wearing down ---------- */
/** Rivers and wind at work in other parts of the world. */
const ELSEWHERE: [name: string, lon: number, lat: number, x: number, y: number][] = [
	["Grand Canyon", -112, 36.2, 150, 262],
	["Sahara", 5, 25, 410, 336],
	["Nildelta", 31, 31, 640, 290],
];
export const elsewhere: Picture = {
	label: "Weltkarte mit drei roten Punkten: Grand Canyon in Nordamerika, Sahara und Nildelta in Afrika",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${world.put(land(shapes("world", "continents"), "#e4dcc4", "#a89c80", 0.8))}${ELSEWHERE.map(([name, lon, lat, x, y]) => `<path d="M${x} ${y}L${world.on(lon, lat).join(" ")}" stroke="${INK}" stroke-width="4"/>${at(...world.on(lon, lat), `<circle r="11" fill="${RED}" stroke="#fff" stroke-width="4"/>`)}${label(x, y, name, "#fffdf6", INK, 36)}`).join("")}`,
};
/** How much soil the field loses, 0 to 3. */
export const loss = (rain: number, plants: number, steep: number): number =>
	rain ? (plants ? 0 : 2) + steep : 0;
const SLOPE = [[250, 306], [130, 326]];
const hillside = (r: number, b: number, h: number): string => {
	const [high, low] = SLOPE[h];
	const y = (x: number): number => high + ((low - high) * x) / 620;
	const n = loss(r, b, h);
	const ground = b ? "#6fae57" : "#a8764a";
	return `<path d="M0 ${high}L620 ${low}L800 ${low + 14}V400H0Z" fill="#8a5f3c"/><path d="M0 ${high}L620 ${low}L800 ${low + 14}V${low + 34}L620 ${low + 20}L0 ${high + 20}Z" fill="${ground}"/>${b ? [40, 150, 260, 370, 480].map((x) => at(x, y(x) + 4, tree("#4c873a", 0.72))).join("") + [96, 206, 316, 426, 540].map((x) => grass(x, y(x) + 4)).join("") : [60, 170, 280, 390, 500].map((x) => at(x, y(x) + 10, '<path d="M-28 0q14-12 28 0t28 0" stroke="#7d5230" stroke-width="6" fill="none"/>')).join("")}${n > 1 ? [70, 190, 310, 430].slice(0, n + 1).map((x) => `<path d="M${x} ${y(x) + 6}C${x + 50} ${y(x + 40) + 26} ${x + 90} ${y(x + 90) + 2} ${x + 150} ${y(x + 150) + 18}" stroke="#5c3a20" stroke-width="${6 + n * 3}" fill="none" stroke-linecap="round"/>`).join("") : ""}<path d="M640 ${low + 12}C690 ${low + 4} 760 ${low + 6} 800 ${low + 10}V400H640Z" fill="${["#4f9fd0", "#6f9fb8", "#a08a6a", "#8a5f3c"][n]}"/>${n ? `<path d="M${640 - n * 34} ${low + 16}Q650 ${low + 4 - n * 13} ${680 + n * 20} ${low + 24}Z" fill="#a8764a"/>` : ""}`;
};
export const slope: Picture = {
	label: "Ein Feld am Hang mit einem Bach rechts unten; je nach Regen, Pflanzen und Steilheit spült das Wasser viel oder wenig Boden hinunter",
	art: `${when("r0", heaven("dry"))}${when("r1", heaven("wet", "#7f93a6", "#c3d0da"))}${when("r0", sun(690, 70, 32))}${when("r1", `${at(180, 66, cloud("#5f6f80"), 1.3)}${at(420, 56, cloud("#6f7f90"), 1.4)}${at(640, 70, cloud("#5f6f80"), 1.2)}<path d="${Array.from({ length: 34 }, (_, i) => `M${40 + ((i * 97) % 740)} ${100 + ((i * 41) % 120)}l-9 26`).join("")}" stroke="#4a8fc8" stroke-width="5" stroke-linecap="round"/>`)}
	${[0, 1].flatMap((r) => [0, 1].flatMap((b) => [0, 1].map((h) => when(`r${r}+b${b}+h${h}`, `${hillside(r, b, h)}${label(610, 34, `Bodenverlust: ${["kaum", "wenig", "mittel", "viel"][loss(r, b, h)]}`, "#fffdf6", [GREEN, GREEN, BROWN, RED][loss(r, b, h)], 38)}`)))).join("")}`,
};
const boulder = "M-150 110C-170 20-120-90-30-104 60-120 150-70 158 10 164 70 140 110 110 110Z";
export const frost: Picture = {
	label: "Ein Felsblock mit einem Spalt: Zuerst steht Wasser darin, dann gefriert es und drückt, dann bricht ein Stück ab",
	art: `${when("f0 f2", heaven("fr0"))}${when("f1", heaven("fr1", "#2b3a6a", "#a9bcd8"))}<path d="M0 306H800V400H0Z" fill="#8cc073"/>${when("f0 f1", `${at(400, 200, `<path d="${boulder}" fill="#9a958c"/><path d="M-30-104C60-120 150-70 158 10L40 30Z" fill="#b5b0a6"/>`)}`)}${when("f0", at(400, 200, '<path d="M6-108L26 40 44-108Z" fill="#4f9fd0"/>'))}${when("f1", `${at(400, 200, '<path d="M-14-110L26 60 66-108Z" fill="#eef8ff" stroke="#8fc0e0" stroke-width="5"/>')}${arrow(396, 128, 330, 128, RED, 10)}${arrow(456, 128, 520, 128, RED, 10)}`)}${when("f2", `${at(380, 200, '<path d="M-150 110C-170 20-120-90-30-104L-6-106 20 64 10 110Z" fill="#9a958c"/>')}${at(590, 226, '<path d="M-60-100C0-110 60-70 64 0 66 50 50 84 30 84H-20L-46 30Z" fill="#b5b0a6"/>', 1, 14)}${at(500, 304, '<path d="M-20 0L-12-20 10-22 22 0Z" fill="#9a958c"/>')}${at(690, 306, '<path d="M-14 0L-8-14 8-16 16 0Z" fill="#b5b0a6"/>')}`)}
	${when("f0", `${sun(110, 70, 32)}${label(400, 364, "Wasser im Spalt", "#fffdf6", BLUE, 40)}`)}${when("f1", label(400, 364, "Eis braucht mehr Platz", "#fffdf6", RED, 40))}${when("f2", `${sun(110, 70, 32)}${label(400, 364, "Das Gestein zerbricht", "#fffdf6", BROWN, 40)}`)}`,
};
export const course: Picture = {
	label: "Vom Berg zum See: links oben ein rissiger Fels, darunter ein Hang mit Rinnen, in der Mitte ein schneller Bach, rechts ein ruhiger See mit einer Sandbank",
	art: `${heaven("co")}${sun(730, 60, 28)}<path d="M0 60L120 40 190 110 300 210 460 270 620 296H800V400H0Z" fill="#8cb06a"/><path d="M0 60L120 40 190 110 150 150 60 160 0 170Z" fill="#9a958c"/><path d="M30 60L44 104 24 150M96 50L88 96 116 140M140 70L150 110" stroke="#5c564e" stroke-width="7" fill="none"/><path d="M168 150l16-14 18 10-6 18ZM206 176l12-10 14 8-4 14Z" fill="#9a958c"/><path d="M196 128C230 170 262 196 300 220M176 158C220 200 260 220 300 240" stroke="#8a5f3c" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M292 222C360 250 420 276 500 288 540 294 560 296 600 300" stroke="#5aa9d6" stroke-width="26" fill="none"/><path d="M330 240l24 9M400 266l24 6M470 282l24 4" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M560 296C640 290 740 292 800 296V400H540C520 350 530 306 560 296Z" fill="#4f9fd0"/><path d="M548 312C590 296 640 304 664 330 650 352 580 354 540 344Z" fill="#e6c987"/><g fill="#c9995a"><circle cx="590" cy="322" r="5"/><circle cx="612" cy="334" r="5"/><circle cx="574" cy="336" r="5"/><circle cx="632" cy="326" r="5"/></g>${at(500, 262, tree("#4c873a", 0.7))}${at(740, 290, tree("#5f9f4a", 0.6))}
	${when("namen", `${label(330, 40, "1 Verwitterung", "#fffdf6", INK, 36)}${label(400, 120, "2 Abtragung", "#fffdf6", BROWN, 36)}${label(300, 350, "3 Transport", "#fffdf6", BLUE, 36)}${label(660, 220, "4 Ablagerung", "#fffdf6", "#a8420f", 36)}`)}`,
};

/* ---------- 4 below the volcano ---------- */
const SITES: [number, number][][] = [
	[[250, 214], [302, 250], [214, 262]],
	[[382, 318], [446, 334], [330, 350]],
	[[640, 330], [706, 350], [590, 364]],
];
const sensor = `<path d="M-14 0L0-46 14 0" stroke="#5b6472" stroke-width="6" fill="none"/><path d="M-13-50A17 17 0 0 1 13-50Z" fill="#fff" stroke="#5b6472" stroke-width="4"/><circle cy="-60" r="6" fill="${RED}"/>`;
const route = `<path d="M470 366C560 392 660 390 790 384" stroke="#fffdf6" stroke-width="17" fill="none"/>${at(500, 336, `<path d="M0 34V-2" stroke="#5b6472" stroke-width="7"/><rect x="-32" y="-34" width="64" height="38" rx="5" fill="#2f8a4c"/><path d="M-20-15H12M2-26L14-15 2-4" stroke="#fff" stroke-width="6" fill="none"/>`)}`;
export const volcano: Picture = {
	label: "Ein Vulkan mit grünen Feldern am Hang; neue Häuser stehen am Hang, im Tal oder weiter weg, und der Vulkan ist ruhig oder bricht aus",
	art: `${when("a0", heaven("va0"))}${when("a1", heaven("va1", "#7a6a78", "#e8b89a"))}<path d="M0 330L140 92H220L400 330Z" fill="#7d6a62"/><path d="M180 92H220L400 330H230Z" fill="#6b5a54"/><path d="M0 330L60 226C140 250 220 236 330 236L400 330Z" fill="#79a85c"/><path d="M0 316C200 296 500 330 800 306V400H0Z" fill="#8cc073"/><g stroke="#5f8f3e" stroke-width="6"><path d="M70 268H150M60 284H160M50 300H170"/></g>
	${when("a0", `<path d="M150 98Q180 110 210 98" stroke="#4a3f3c" stroke-width="7" fill="none"/>${sun(700, 66, 32)}`)}
	${when("a1", `${at(180, 88, smoke, 1.15)}${at(290, 60, smoke, 0.8)}${at(180, 96, flame(1.1))}<path d="M190 100C214 160 250 196 282 246 320 306 390 318 440 352" stroke="#ff6a1f" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M190 100C214 160 250 196 282 246 320 306 390 318 440 352" stroke="#ffd24a" stroke-width="9" fill="none" stroke-linecap="round"/><g fill="#6b5a54">${[[330, 120], [380, 170], [90, 150], [60, 100], [430, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join("")}</g>`)}
	${when("v1", `${at(80, 210, sensor)}${route}`)}
	${SITES.map((sites, h) => when(`h${h}`, sites.map(([x, y], i) => at(x, y, home(["#f2dfc2", "#fff5e0", "#ead2b0"][i], ["#b5473a", "#4a6f9a", "#8a5a2b"][i]), 0.9)).join(""))).join("")}
	${when("h0+a1 h1+a1", `<g opacity=".95">${at(286, 214, flame(0.7))}${at(400, 300, flame(0.7))}</g>`)}${when("v0+a1", at(560, 300, figure("mayor", { mood: "worried" }), 0.6))}${when("v1+a1", `${[0, 1, 2].map((i) => at(690 + i * 40, 300, figure((["malin", "kian", "oma"] as const)[i]), 0.5)).join("")}`)}
	${when("v0+a1", label(610, 34, "keine Warnung!", "#fffdf6", RED, 38))}${when("v1+a1", label(610, 34, "rechtzeitig gewarnt", "#fffdf6", GREEN, 38))}`,
};
/** A river valley from above: with room for the water or without. */
export const flood: Picture = {
	label: "Ein Fluss von oben: links liegt die Aue, rechts ein Dorf; bei Hochwasser läuft das Wasser entweder in die Aue oder ins Dorf",
	art: `<rect width="800" height="400" fill="#a9cf7a"/>
	${when("w1+n0", '<path d="M0 90C140 60 260 50 380 120 440 150 480 160 540 170 640 160 720 170 800 180V260C700 256 620 256 540 250 460 250 420 300 340 330 220 372 100 350 0 320Z" fill="#6fb4dc"/>')}${when("w1+n1", '<path d="M0 150C140 140 260 150 380 162 440 160 480 130 540 90 640 60 720 50 800 60V370C700 384 620 372 540 340 460 300 420 270 340 262 220 256 100 262 0 262Z" fill="#6fb4dc"/>')}
	<path d="M0 200C140 180 240 236 380 210S640 200 800 214" stroke="#3f8fce" stroke-width="42" fill="none"/>
	${when("n0", `${[[70, 158], [160, 166], [250, 160], [90, 320], [190, 326], [290, 300]].map(([x, y], i) => at(x, y, tree(["#4c873a", "#5f9f4a"][i % 2], 0.5))).join("")}${grass(330, 130)}${grass(40, 330)}${grass(250, 330)}`)}${when("n1", `<path d="M0 128H330V160H0ZM0 258H330V290H0Z" fill="#8a8f96"/>${[60, 150, 240].map((x) => at(x, 124, home("#d5dbe2", "#6b7480"), 1.1)).join("")}${[60, 150, 240].map((x) => at(x, 340, home("#d5dbe2", "#6b7480"), 1.1)).join("")}`)}
	${[[560, 130], [650, 120], [740, 136], [600, 310], [700, 322]].map(([x, y], i) => at(x, y, home(["#f2dfc2", "#fff5e0"][i % 2], ["#b5473a", "#8a5a2b"][i % 2]), 1.15)).join("")}${when("w1+n1", '<g fill="#6fb4dc" opacity=".72"><path d="M510 96H790V140H510ZM540 288H770V330H540Z"/></g>')}
	${when("n0", label(170, 36, "freie Aue", "#fffdf6", GREEN, 38))}${when("n1", label(170, 36, "bebaute Aue", "#fffdf6", INK, 38))}${label(650, 36, "Dorf", "#fffdf6", BROWN, 38)}${when("w1", label(650, 364, "Hochwasser", "#fffdf6", BLUE, 38))}`,
};

/* ---------- 5 one meadow, three plans ---------- */
export const CRITERIA = ["Regen versickert", "Platz für Tiere", "Platz für Autos", "Platz zum Spielen"];
/** Scores of car park, playground and flowering meadow, 0 to 3. */
export const SCORES = [[0, 0, 3, 0], [2, 1, 0, 3], [3, 3, 0, 1]];
const bars = (scores: number[]): string =>
	`<rect x="428" y="16" width="360" height="368" rx="18" fill="#fffdf6" opacity=".95"/>${CRITERIA.map((name, i) => `${at(608, 48 + i * 88, text(name, 35))}${[0, 1, 2].map((n) => `<rect x="${464 + n * 100}" y="${70 + i * 88}" width="88" height="22" rx="8" fill="${n < scores[i] ? ["#2f7fb8", "#4c873a", "#8a5a86", "#d9822e"][i] : "#e4ddd0"}"/>`).join("")}`).join("")}`;
const bee = '<ellipse rx="13" ry="9" fill="#ffc53d"/><path d="M-4-9V9M4-9V9" stroke="#2a2430" stroke-width="4"/><path d="M-3-8C-14-26 4-26 2-8 8-26 20-20 6-7Z" fill="#fff" opacity=".9"/>';
const flowers = Array.from({ length: 46 }, (_, i) => `<circle cx="${(((i * 0.75488) % 1) * 400 + 6).toFixed(0)}" cy="${(((i * 0.56984) % 1) * 150 + 232).toFixed(0)}" r="${7 + (i % 3) * 2}" fill="${["#d9647a", "#ffd24a", "#7f8fe0", "#fff"][i % 4]}"/>`).join("");
export const plans: Picture = {
	label: "Links eine Wiese, auf der ein Parkplatz, ein Spielbereich oder eine Blühfläche entsteht; rechts vier Balken: Regen versickert, Platz für Tiere, Platz für Autos, Platz zum Spielen",
	art: `${heaven("pn")}<path d="M0 214Q220 196 420 214H800V400H0Z" fill="#8cc073"/>${at(48, 226, tree("#4c873a", 0.9))}${at(120, 214, home(), 0.8)}
	${when("1", `<path d="M10 246H414V392H10Z" fill="#6b6f78"/><path d="M90 252V310M170 252V310M250 252V310M330 252V310" stroke="#fff" stroke-width="6"/>${at(130, 306, car("#c8443a", 0.62))}${at(290, 306, car("#3f7fc0", 0.62))}${at(210, 382, car("#e0a92e", 0.72))}`)}
	${when("2", `<path d="M90 372L150 250H180L240 372" stroke="#c8443a" stroke-width="10" fill="none"/><path d="M150 256H330" stroke="#8a5a2b" stroke-width="10"/><path d="M330 256L352 372M330 256L308 372" stroke="#8a5a2b" stroke-width="9"/><path d="M262 258V330M300 258V330M256 332H306" stroke="#5b6472" stroke-width="6"/>${at(60, 384, figure("kian"), 0.62)}${at(282, 330, figure("leonie"), 0.42)}`)}
	${when("3", `${flowers}${[[120, 250], [260, 230], [340, 290], [70, 320]].map(([x, y]) => at(x, y, bee)).join("")}`)}
	${when("0", `${grass(90, 300)}${grass(200, 340)}${grass(330, 290)}${label(610, 120, "Parkplatz?", "#fffdf6", INK, 42)}${label(610, 200, "Spielbereich?", "#fffdf6", INK, 42)}${label(610, 280, "Blühfläche?", "#fffdf6", INK, 42)}`)}
	${SCORES.map((scores, i) => when(`${i + 1}`, bars(scores))).join("")}`,
};
const bottle = '<path d="M-9 0V-40C-9-48-4-50-4-58H4C4-50 9-48 9-40V0Z" fill="#8fc8e0" stroke="#3f7f9a" stroke-width="3"/><rect x="-5" y="-66" width="10" height="9" fill="#2f5fa8"/><path d="M-9-30H9V-16H-9Z" fill="#fff"/>';
/** One-way bottles counted on three days before and after. */
export const COUNTS = [[9, 8, 9], [4, 3, 3]];
export const bottles: Picture = {
	label: "Strichliste als Bild: Vorher standen an drei Tagen neun, acht und neun Einwegflaschen im Klassenzimmer, nachher vier, drei und drei",
	art: `<rect width="800" height="400" fill="#f3e7d2"/><rect x="396" y="24" width="8" height="352" fill="#d9c7a4"/>${COUNTS.map((days, side) => `${label(200 + side * 400, 40, ["vorher", "nachher"][side], "#fffdf6", [RED, GREEN][side], 40)}${days.map((n, day) => `${at(40 + side * 400, 138 + day * 104, text(String(n), 44, [RED, GREEN][side]))}<path d="M${70 + side * 400} ${156 + day * 104}H${380 + side * 400}" stroke="#b08c60" stroke-width="7"/>${Array.from({ length: n }, (_, i) => at(92 + side * 400 + i * 32, 153 + day * 104, bottle)).join("")}`).join("")}`).join("")}`,
};
