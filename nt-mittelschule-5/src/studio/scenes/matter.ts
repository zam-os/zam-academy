// Matter: what the particle lens shows, warming ice up to steam, a syringe,
// tests for a profile, taking a mixture apart and sorting rubbish.
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, beaker, bench, cross, flame, indoor, room, steam, tick } from "./props";

const WATER = "#4f9fd0";
const SALT = "#e5763a";
const lab = `${room}${bench(330)}`;
const ball = (x: number, y: number, colour = WATER, r = 15): string =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}" stroke="#23405c" stroke-width="3"/>`;
const glassOf = (x: number, y: number, r: number, id: string, inside: string, fill = "#fffdf6"): string =>
	`<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r - 4}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/><g clip-path="url(#${id})">${at(x, y, inside)}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#33415c" stroke-width="9"/>`;

/* ---------- 1 one kind or two ---------- */
/** Places of the particles in a liquid: close together, in no order. */
const CLOSE: [number, number][] = [
	[-88, -62], [-52, -78], [-14, -66], [24, -80], [62, -64], [94, -42], [-104, -24], [-68, -28], [-32, -34], [8, -40], [44, -30], [78, -8], [-90, 12], [-52, 8], [-16, 2], [22, -4], [56, 20], [96, 28], [-74, 46], [-38, 42], [0, 36], [34, 52], [72, 58], [-56, 80], [-18, 74], [16, 88], [50, 88],
];
const pure = CLOSE.map(([x, y]) => ball(x, y)).join("");
const solved = CLOSE.map(([x, y], i) => ball(x, y, i % 5 === 2 ? SALT : WATER, i % 5 === 2 ? 12 : 15)).join("");
const clump = (x: number, y: number): string =>
	[[0, 0], [24, 4], [12, -20], [-12, -18], [-22, 6], [10, 22], [-12, 22]].map(([dx, dy]) => ball(x + dx, y + dy, "#f4f1ea", 13)).join("");
const floating = `${CLOSE.filter(([x, y]) => Math.hypot(x + 50, y + 30) > 52 && Math.hypot(x - 50, y - 36) > 52).map(([x, y]) => ball(x, y)).join("")}${clump(-50, -30)}${clump(50, 36)}`;
const drops = `${CLOSE.filter(([x, y]) => Math.hypot(x - 34, y + 20) > 60 && Math.hypot(x + 62, y - 50) > 42).map(([x, y]) => ball(x, y)).join("")}${[[34, -20], [60, -26], [10, -30], [46, -48], [22, -56], [48, 2], [20, 0], [70, 0], [-4, -8], [-62, 50], [-40, 60], [-84, 58], [-66, 76], [-56, 30]].map(([x, y]) => ball(x, y, "#f2c53d", 14)).join("")}`;
const heap = `${[[-74, -34], [-40, -40], [-74, 0], [-40, -4], [-57, -62]].map(([x, y]) => ball(x, y, "#d9b27a", 17)).join("")}${[[26, 10], [60, 8], [28, 44], [62, 42], [44, -20]].map(([x, y]) => ball(x, y, "#6b7686", 17)).join("")}${[[-46, 58], [-12, 62], [-30, 88]].map(([x, y]) => ball(x, y, "#d9b27a", 17)).join("")}${[[40, -70], [74, -60]].map(([x, y]) => ball(x, y, "#6b7686", 17)).join("")}`;
const speck = (colour: string, n: number, w: number, y0: number, h: number, r = 3): string =>
	Array.from({ length: n }, (_, i) => `<circle cx="${Math.round((((i + 1) * 0.7549) % 1) * w - w / 2)}" cy="${Math.round(y0 + (((i + 1) * 0.5698) % 1) * h)}" r="${r}" fill="${colour}"/>`).join("");
const dish = '<path d="M-96-24H96C92 4 60 16 0 16S-92 4-96-24Z" fill="#fffdf6" stroke="#9fb0bd" stroke-width="5"/>';
const SAMPLES = [
	beaker(150, 170, 0.7, "#a9d8ea", ""),
	beaker(150, 170, 0.7, "#a9d8ea", ""),
	beaker(150, 170, 0.7, "#dfe8ea", speck("#fff", 30, 130, -108, 100, 4)),
	beaker(150, 170, 0.7, "#c9dfd2", speck("#f2c53d", 26, 126, -106, 96, 7)),
	`<path d="M-70-22C-40-70 40-70 70-22Z" fill="#d9b27a"/>${speck("#4a5260", 26, 96, -48, 26, 4)}${dish}`,
];
export const MIXES = ["destilliertes Wasser", "Salzwasser", "Kreide in Wasser", "Öl und Wasser", "Sand und Eisenspäne"];
const NAMES_OF_MIX = ["Reinstoff", "Lösung", "Suspension", "Emulsion", "Gemenge"];
export const mixtures: Picture = {
	label:
		"Links ein Glas oder eine Schale mit einem Stoff, rechts eine Lupe, die die Teilchen darin als Kugeln zeigt",
	art: `${lab}${SAMPLES.map((art, i) => when(`p${i}`, at(180, 332, art))).join("")}<path d="M282 214L432 186" stroke="#33415c" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>
	${glassOf(570, 174, 136, "mix", [pure, solved, floating, drops, heap].map((art, i) => when(`p${i}`, art)).join(""), "#eef6fa")}
	${when("name", NAMES_OF_MIX.map((name, i) => when(`p${i}`, label(570, 352, name, "#fffdf6", i ? RED : GREEN, 44))).join(""))}${when("!name", label(570, 352, "Teilchen", "#fffdf6", INK, 40))}`,
};
/** Four lenses side by side; the places are the targets of a round. */
export const FOUR: [number, number][] = [[104, 178], [302, 178], [500, 178], [698, 178]];
export const fourLenses: Picture = {
	label:
		"Vier Teilchenlupen nebeneinander: A mit einer Sorte Kugeln, B mit einzelnen anderen Kugeln dazwischen, C mit festen Klümpchen, D mit gelben Tröpfchen",
	art: `${room}${[pure, solved, floating, drops].map((art, i) => glassOf(FOUR[i][0], FOUR[i][1], 92, `four${i}`, `<g transform="scale(.74)">${art}</g>`, "#eef6fa")).join("")}${["A", "B", "C", "D"].map((name, i) => label(FOUR[i][0], 318, name, "#fffdf6", INK, 46)).join("")}`,
};

/* ---------- 2 solid, liquid, gas ---------- */
export const WARM = [-10, 20, 60, 95, 120];
const ROWS: [number, number][] = [-1.5, -0.5, 0.5, 1.5].flatMap((r) => [-1.5, -0.5, 0.5, 1.5].map((c): [number, number] => [c * 38, r * 38]));
const wobble = (x: number, y: number, i: number, reach: number): string => {
	const a = (i * 137 * Math.PI) / 180;
	return `<path d="M${x} ${y}l${Math.round(Math.cos(a) * reach)} ${Math.round(Math.sin(a) * reach)}" stroke="#c23a2b" stroke-width="5" stroke-linecap="round"/>`;
};
const ofGas: [number, number][] = [[-70, -66], [58, -80], [6, -6], [-86, 44], [78, 30], [-6, 90]];
const PARTICLES = [
	ROWS.map(([x, y], i) => `<path d="M${x - 24} ${y - 9}q-6 9 0 18M${x + 24} ${y - 9}q6 9 0 18" stroke="#c23a2b" stroke-width="3" fill="none" opacity="${i % 3 ? 0.35 : 0.7}"/>${ball(x, y)}`).join(""),
	CLOSE.map(([x, y], i) => `${i % 3 ? "" : wobble(x, y, i, 28)}${ball(x, y)}`).join(""),
	CLOSE.map(([x, y], i) => `${i % 2 ? "" : wobble(x, y, i, 32)}${ball(x, y)}`).join(""),
	CLOSE.map(([x, y], i) => `${wobble(x, y, i, 34)}${ball(x, y)}`).join(""),
	ofGas.map(([x, y], i) => `${wobble(x, y, i, 66)}${ball(x, y)}`).join(""),
];
const LEVELS = [86, 84, 86, 90, 214];
const piston = '<rect x="-84" y="-18" width="168" height="18" rx="4" fill="#5b6472"/><rect x="-10" y="-92" width="20" height="76" fill="#8a94a0"/><rect x="-36" y="-102" width="72" height="14" rx="6" fill="#5b6472"/>';
export const states: Picture = {
	label:
		"Links ein Glaszylinder mit Kolben auf einer Heizplatte, darin Eis, Wasser oder Wasserdampf, rechts die Teilchen in der Lupe",
	art: `${lab}<rect x="82" y="318" width="224" height="24" rx="5" fill="#2f3b58"/>${when("t2 t3", '<rect x="100" y="312" width="188" height="7" rx="3" fill="#e5763a"/>')}${when("t4", '<rect x="100" y="312" width="188" height="7" rx="3" fill="#d2322a"/>')}
	${when("t0", '<path d="M146 236L160 226H250L262 236V312H146Z" fill="#dff1fa" stroke="#8fc3dd" stroke-width="5" stroke-linejoin="round"/><path d="M146 236H248V312M248 236L262 226" fill="none" stroke="#8fc3dd" stroke-width="4"/>')}${when("t1 t2 t3", '<rect x="112" y="230" width="164" height="82" fill="#7cc4e8"/>')}${when("t3", '<g fill="#fff" stroke="#8fc3dd" stroke-width="3" class="waves"><circle style="--i:0" cx="146" cy="292" r="8"/><circle style="--i:1" cx="190" cy="270" r="10"/><circle style="--i:2" cx="236" cy="288" r="8"/></g>')}
	${move(LEVELS.map((h, i) => `t${i}:194,${312 - h}`).join(" "), piston)}<path d="M108 60V314H280V60" fill="none" stroke="#7fb0c9" stroke-width="7" stroke-linejoin="round"/>
	<path d="M300 226L430 186" stroke="#33415c" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>
	${glassOf(570, 174, 136, "states", PARTICLES.map((art, i) => when(`t${i}`, art)).join(""), "#eef6fa")}
	${WARM.map((t, i) => when(`t${i}`, label(388, 44, `${t} °C`.replace("-", "−"), "#fffdf6", i === 0 ? BLUE : i === 4 ? RED : INK, 40))).join("")}
	${["fest", "flüssig", "flüssig", "flüssig", "gasförmig"].map((name, i) => when(`t${i}`, label(570, 352, name, "#fffdf6", [BLUE, GREEN, GREEN, GREEN, RED][i], 44))).join("")}`,
};
const inTube = (width: number, gas: boolean): string => {
	const spots = gas ? [[0.12, -24], [0.3, 22], [0.5, -10], [0.68, 28], [0.86, -26], [0.4, -36]] : Array.from({ length: 27 }, (_, i) => [0.06 + (i % 9) * 0.11, -30 + Math.floor(i / 9) * 30]);
	return spots.map(([t, y]) => ball(Math.round(190 + t * width), 190 + y, gas ? "#e5763a" : WATER, 13)).join("");
};
const plunger = '<rect x="0" y="142" width="16" height="96" rx="5" fill="#33415c"/><rect x="16" y="180" width="250" height="20" fill="#8a94a0"/><rect x="262" y="140" width="17" height="100" rx="7" fill="#5b6472"/>';
export const syringe: Picture = {
	label:
		"Eine große durchsichtige Spritze, vorn mit dem Finger zugehalten; darin sind Teilchen, hinten drückt ein Kolben",
	art: `${room}<rect y="340" width="800" height="60" fill="#c8b08e"/><rect x="180" y="142" width="370" height="96" rx="10" fill="#eef6fa" stroke="#7fb0c9" stroke-width="7"/><path d="M180 176H128V204H180" fill="#eef6fa" stroke="#7fb0c9" stroke-width="7"/><path d="M36 224C56 160 92 150 122 164V216C96 226 70 240 36 252Z" fill="#f2c4a0" stroke="#dca87b" stroke-width="4"/>
	${when("f0+d0", inTube(310, true))}${when("f0+d1", inTube(140, true))}${when("f1", inTube(310, false))}
	${move("d0:512,0 f0+d1:352,0 f1+d1:512,0", plunger)}
	${when("d1", arrow(792, 280, 640, 280, RED, 13))}${when("f1+d1", at(640, 92, `<circle r="40" fill="#fffdf6"/>${cross("#d2423a", 1.35)}`), "drop-in")}${when("f0+d1", at(640, 92, `<circle r="40" fill="#fffdf6"/>${tick("#2f9a4c", 1.35)}`), "drop-in")}
	${when("f0", label(280, 70, "Luft", "#fffdf6", BROWN, 44))}${when("f1", label(280, 70, "Wasser", "#fffdf6", BLUE, 44))}`,
};

/* ---------- 3 tests for a profile ---------- */
const sugarPile = '<path d="M-52 0C-34-44 34-44 52 0Z" fill="#fffdf6" stroke="#c9c2b4" stroke-width="4"/><g fill="#d5dde6"><rect x="-22" y="-20" width="9" height="9"/><rect x="0" y="-28" width="9" height="9"/><rect x="18" y="-14" width="9" height="9"/></g>';
const paper = '<path d="M-44 0L-34-54 40-60 48-4Z" fill="#fffdf6" stroke="#b9b2a4" stroke-width="4" stroke-linejoin="round"/><path d="M-24-40L28-44M-28-26L32-30M-30-12L24-15" stroke="#d3cbbb" stroke-width="4"/>';
const nail = '<path d="M-52-16H40L58-9 40-2H-52Z" fill="#8a94a0" stroke="#4a5260" stroke-width="4" stroke-linejoin="round"/><rect x="-62" y="-26" width="13" height="34" rx="3" fill="#6b7686" stroke="#4a5260" stroke-width="4"/>';
const magnet = '<path d="M-52 40V-10A52 52 0 0 1 52-10V40H22V-10A22 22 0 0 0-22-10V40Z" fill="#d2322a" stroke="#8f1f1a" stroke-width="4"/><path d="M-52 14V40H-22V14ZM22 14V40H52V14Z" fill="#e8ebef" stroke="#8a94a0" stroke-width="4"/>';
const lampOf = (on: boolean): string =>
	`${on ? '<g stroke="#f0b52a" stroke-width="9" stroke-linecap="round"><path d="M-64-54l-24-14M64-54l24-14M0-112v-26M-44-96l-16-20M44-96l16-20"/></g>' : ""}<circle cy="-52" r="42" fill="${on ? "#ffe07a" : "#e4e7ec"}" stroke="#5b6472" stroke-width="6"/><path d="M-16-32l8-24 8 14 8-14 8 24" fill="none" stroke="${on ? "#d2322a" : "#8a94a0"}" stroke-width="5"/><rect x="-18" y="-12" width="36" height="28" rx="4" fill="#8a94a0"/>`;
const circuit = (on: boolean): string =>
	`<path d="M284 322H200V170H266M516 322H600V214" fill="none" stroke="#2b2f3a" stroke-width="8" stroke-linejoin="round"/><path d="M384 170H600V200" fill="none" stroke="#2b2f3a" stroke-width="8"/><rect x="262" y="138" width="126" height="62" rx="8" fill="#3f9f45"/><rect x="386" y="156" width="13" height="26" fill="#5b6472"/><path d="M286 169h20M344 169h22M355 158v22" stroke="#fff" stroke-width="6"/>${at(600, 214, lampOf(on))}<g fill="#c98a3f" stroke="#8a5a1c" stroke-width="4"><path d="M284 306l62 10-62 14ZM516 306l-62 10 62 14Z"/></g>`;
const RESULT: string[][] = [
	[at(400, 332, beaker(200, 170, 0.7, "#bfe3f2", "")), at(400, 332, sugarPile, 1.25), at(400, 316, '<path d="M-60 0C-50-26 48-30 62 0Z" fill="#a8602a" stroke="#74380f" stroke-width="4"/><circle cx="-14" cy="-12" r="8" fill="#d39a5a"/><circle cx="20" cy="-10" r="6" fill="#d39a5a"/>', 1), at(400, 336, sugarPile)],
	[at(400, 332, beaker(200, 170, 0.7, "#a9d8ea", at(0, -28, paper, 1.1, -8))), at(400, 332, paper, 1.25), `${at(400, 316, '<path d="M-44 0L-34-54 0-50 12-26 40-20 48-4Z" fill="#4a3a30"/><path d="M-10-8L-6-34" stroke="#e5763a" stroke-width="5"/>', 1)}${at(392, 286, flame(1.6))}`, at(400, 336, paper)],
	[at(400, 332, beaker(200, 170, 0.7, "#a9d8ea", at(0, -12, nail, 1.1))), at(400, 162, nail, 1.2, 0), at(400, 316, nail), at(400, 330, nail, 1.25)],
];
export const STUFF = ["Zucker", "Papier", "Eisen"];
export const TESTS = ["Wasser", "Magnet", "Flamme", "Strom"];
export const tester: Picture = {
	label:
		"Versuchstisch: Zucker, Papier oder ein Eisennagel wird in Wasser gegeben, unter einen Magneten gehalten, erhitzt oder in einen Stromkreis mit Lampe gelegt",
	art: `${lab}
	${when("t2", `${at(400, 348, flame(1.1))}<path d="M290 318H510M310 318V346M490 318V346" stroke="#5b6472" stroke-width="8" stroke-linecap="round"/>`)}
	${when("t3+s2", circuit(true))}${when("t3+!s2", circuit(false))}
	${RESULT.map((row, s) => row.map((art, t) => when(`s${s}+t${t}`, art)).join("")).join("")}
	${when("t1", at(400, 96, magnet, 1.1))}
	${STUFF.map((name, s) => when(`s${s}`, label(110, 50, name, "#fffdf6", INK, 44))).join("")}
	${when("s0+t0", label(660, 96, "löst sich", "#d9f0dc", GREEN, 42))}${when("s1+t0 s2+t0", label(640, 96, "löst sich nicht", "#ffd9d2", RED, 38))}
	${when("s2+t1", label(660, 96, "haftet", "#d9f0dc", GREEN, 42))}${when("s0+t1 s1+t1", label(640, 96, "haftet nicht", "#ffd9d2", RED, 42))}
	${when("s0+t2", label(640, 96, "schmilzt braun", "#f6e0c8", BROWN, 38))}${when("s1+t2", label(660, 96, "brennt!", "#ffd9d2", RED, 42))}${when("s2+t2", label(640, 96, "brennt nicht", "#fffdf6", INK, 42))}`,
};

/* ---------- 4 taking a mixture apart ---------- */
const filings = (n: number, w: number, y0: number, h: number): string => speck("#3f4653", n, w, y0, h, 5);
const pile = (iron: boolean): string =>
	`<path d="M-104-20C-60-92 60-92 104-20Z" fill="#d9b27a"/>${speck("#fff", 34, 170, -56, 34, 5)}${iron ? filings(30, 164, -58, 36) : ""}${at(0, 0, dish, 1.3)}`;
const funnel = '<path d="M-86-96H86L16-14V44H-16V-14Z" fill="#dff1f8" stroke="#7fb0c9" stroke-width="6" stroke-linejoin="round" opacity=".85"/><path d="M-72-92H72L4-18H-4Z" fill="#fffdf6" stroke="#c9c2b4" stroke-width="4"/>';
export const separate: Picture = {
	label:
		"Versuchstisch: Ein Gemisch aus Sand, Salz und Eisenspänen wird Schritt für Schritt getrennt",
	art: `${lab}
	${when("0", at(300, 330, pile(true), 1.25))}
	${when("1", `${at(300, 330, pile(false), 1.25)}${at(300, 118, `${magnet}${speck("#3f4653", 30, 100, 40, 22, 6)}`, 1.15)}<g stroke="#8a94a0" stroke-width="6" stroke-linecap="round" class="waves"><path style="--i:0" d="M262 214v-22"/><path style="--i:1" d="M300 220v-22"/><path style="--i:2" d="M338 214v-22"/></g>`)}
	${when("2", `${at(300, 332, beaker(220, 210, 0.75, "#cfd9c9", `${speck("#c49a5c", 46, 200, -146, 130, 6)}`))}<path d="M352 60L306 280" stroke="#c98f5a" stroke-width="13" stroke-linecap="round"/><path d="M232 118q68-34 136 0" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/>${arrow(356, 108, 374, 124, BLUE, 8)}`)}
	${when("3", `${at(300, 332, beaker(180, 130, 0.55, "#a9d8ea", ""))}${at(300, 172, funnel)}<path d="M262 112Q300 128 338 112L304 150H296Z" fill="#d9b27a"/><g fill="#4f9fd0" class="waves"><path style="--i:0" d="M300 220c-7 10-8 17 0 20 8-3 7-10 0-20Z"/><path style="--i:1" d="M300 246c-7 10-8 17 0 20 8-3 7-10 0-20Z"/></g>`)}
	${when("4", `<path d="M196 262H404M214 262V332M386 262V332" stroke="#5b6472" stroke-width="8" stroke-linecap="round"/>${at(300, 328, flame(1.2))}${at(300, 252, dish, 1.15)}<path d="M212 230C250 216 350 216 388 230 350 240 250 240 212 230Z" fill="#fffdf6" stroke="#c9c2b4" stroke-width="3"/>${at(300, 196, steam(90))}`)}
	${since(1, `${at(560, 330, dish, 0.62)}${at(560, 318, '<path d="M-40 0C-26-34 26-34 40 0Z" fill="#4a5260"/>')}${label(560, 366, "Eisen", "#fffdf6", INK, 36)}`, "drop-in")}
	${since(4, `${at(700, 330, dish, 0.62)}${at(700, 318, '<path d="M-40 0C-26-34 26-34 40 0Z" fill="#d9b27a"/>')}${label(700, 366, "Sand", "#fffdf6", BROWN, 36)}`, "drop-in")}
	${when("0", label(610, 90, "Sand, Salz, Eisen", "#fffdf6", INK, 40))}${when("1", label(610, 90, "Magnettrennen", "#fffdf6", RED, 40))}${when("2", label(610, 90, "Salz löst sich", "#fffdf6", BLUE, 40))}${when("3", label(610, 90, "Filtrieren", "#fffdf6", BLUE, 42))}${when("4", label(610, 90, "Verdampfen", "#fffdf6", RED, 42))}
	${when("teile", `${label(560, 176, "Rückstand", "#fffdf6", BROWN, 40)}<path d="M452 170L334 130" stroke="${INK}" stroke-width="4"/>${label(560, 262, "Filtrat", "#fffdf6", BLUE, 40)}<path d="M482 266L384 292" stroke="${INK}" stroke-width="4"/>`)}`,
};
/** A sieve with gravel on top and sand below. */
export const sieve: Picture = {
	label:
		"Ein Sieb hält große Kieselsteine zurück, der feine Sand rieselt hindurch in eine Schale",
	art: `${lab}<rect x="220" y="150" width="360" height="22" rx="6" fill="#8a94a0"/><path d="M220 104V160M580 104V160" stroke="#8a94a0" stroke-width="14" stroke-linecap="round"/><path d="M236 161H564" stroke="#fff" stroke-width="6" stroke-dasharray="7 9"/>
	<g stroke="#5b6472" stroke-width="4"><ellipse cx="282" cy="130" rx="30" ry="20" fill="#a9b2bd"/><ellipse cx="348" cy="128" rx="34" ry="22" fill="#c5b8a5"/><ellipse cx="418" cy="130" rx="30" ry="20" fill="#8f9aa6"/><ellipse cx="484" cy="128" rx="32" ry="22" fill="#b8a48a"/><ellipse cx="540" cy="134" rx="22" ry="16" fill="#a9b2bd"/><ellipse cx="384" cy="96" rx="28" ry="18" fill="#b8a48a"/></g>
	${at(400, 0, speck("#c49a5c", 70, 300, 184, 90, 5))}<path d="M250 330C300 262 500 262 550 330Z" fill="#d9b27a"/>${label(686, 130, "Kies", "#fffdf6", INK, 42)}${label(686, 290, "Sand", "#fffdf6", BROWN, 42)}`,
};

/* ---------- 5 the sorting plant ---------- */
const carton = '<path d="M-58-70H58V0H-58Z" fill="#c98f5a" stroke="#8a5a2a" stroke-width="5"/><path d="M-58-70L-40-92H76L58-70M58 0L76-22V-92" fill="#dba870" stroke="#8a5a2a" stroke-width="5" stroke-linejoin="round"/><path d="M-10-70V-40H12V-70" fill="#e8c79a"/>';
const tin = '<path d="M-32-76V-6C-32 8 32 8 32-6V-76Z" fill="#aab4c0" stroke="#5b6472" stroke-width="5"/><ellipse cy="-76" rx="32" ry="11" fill="#dfe5ea" stroke="#5b6472" stroke-width="5"/><path d="M-32-56C-20-48 20-48 32-56V-22C20-14-20-14-32-22Z" fill="#d2322a"/>';
const bag = '<path d="M-46-8C-62-44-40-62-34-80L-16-96-8-74H8L16-96 34-80C40-62 62-44 46-8 30 6-30 6-46-8Z" fill="#dff1f8" stroke="#7fb0c9" stroke-width="5" opacity=".95"/><path d="M-20-50Q0-36 22-52M-26-26Q0-12 28-28" stroke="#9fcbe0" stroke-width="5" fill="none"/>';
const crumbs = [[-44, -8], [-30, -18], [-16, -6], [-2, -16], [12, -7], [26, -17], [40, -8], [-8, -28], [16, -28]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${7 + (i % 3)}" fill="${["#8a5a2a", "#b9b2a4", "#6b7686"][i % 3]}"/>`).join("");
const PARTS = [carton, tin, bag, crumbs];
export const RUBBISH = ["Karton", "Konservendose", "Plastikfolie", "Krümel und Sand"];
export const STATIONS = ["Auslesen", "Magnet", "Gebläse", "Sieb"];
/** Where the part ends when it meets the right station. */
const GOALS = ["0:360,262 d0+s0:560,226,0.9,0", "0:360,262 d1+s1:360,150", "0:360,262 d2+s2:590,168,0.95,24", "0:360,262 d3+s3:360,378"];
const machine = [
	at(560, 40, '<path d="M0-40V52" stroke="#8a94a0" stroke-width="22"/><path d="M0 52L-46 84M0 52L46 84" stroke="#5b6472" stroke-width="15" stroke-linecap="round"/><path d="M-46 84L-30 118M46 84L30 118" stroke="#5b6472" stroke-width="13" stroke-linecap="round"/><circle cy="50" r="17" fill="#f2c14a"/>'),
	at(360, 38, '<path d="M0-40V-8" stroke="#5b6472" stroke-width="18"/><rect x="-96" y="-10" width="192" height="42" rx="10" fill="#d2322a" stroke="#8f1f1a" stroke-width="5"/><path d="M-96 18H96" stroke="#e8ebef" stroke-width="16"/>'),
	`${at(92, 196, '<rect x="-60" y="-50" width="104" height="100" rx="14" fill="#5bb0c9" stroke="#2f7f96" stroke-width="5"/><path d="M44-26L84-40V40L44 26Z" fill="#8a94a0"/><circle cx="-8" r="33" fill="#e4f3f7"/><path d="M-8-27C6-20 6-6-8 0-22 6-22 20-8 27M-35 0C-28-14-14-14-8 0-2 14 12 14 19 0" stroke="#2f7f96" stroke-width="7" fill="none"/>')}<g stroke="#2f7f96" stroke-width="7" stroke-linecap="round" fill="none" class="waves"><path style="--i:0" d="M196 170q36-16 70 0"/><path style="--i:1" d="M196 200q36-16 70 0"/><path style="--i:2" d="M196 230q36-16 70 0"/></g>`,
	"",
];
export const plant: Picture = {
	label:
		"Förderband einer Sortieranlage: Ein Stück Müll liegt auf dem Band, darüber oder daneben arbeitet eine Maschine",
	art: `${indoor("#e3e8ee", "#9aa6b2", "#7c8894")}${machine.map((art, i) => when(`s${i}`, art)).join("")}
	<rect x="30" y="266" width="740" height="36" rx="18" fill="#33415c"/><path d="M56 284H744" stroke="#8a94a0" stroke-width="6" stroke-dasharray="20 16"/>${[70, 200, 520, 730].map((x) => `<circle cx="${x}" cy="284" r="12" fill="#c5ccd6"/>`).join("")}
	${when("s3", '<rect x="286" y="262" width="148" height="44" fill="#e3e8ee"/><path d="M286 284H434" stroke="#5b6472" stroke-width="15" stroke-dasharray="9 9"/>')}
	${PARTS.map((art, i) => when(`d${i}`, move(GOALS[i], art))).join("")}
	${STATIONS.map((name, i) => when(`s${i}`, label(150, 44, name, "#fffdf6", INK, 42))).join("")}
	${when("d0+s0 d1+s1 d2+s2 d3+s3", at(724, 70, `<circle r="42" fill="#fffdf6"/>${tick("#2f9a4c", 1.4)}`), "drop-in")}`,
};
