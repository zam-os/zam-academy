// Inside the body: the way of the food, large surfaces, breathing, the two
// circuits of the blood, the pulse, a strong heart and what smoke does.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, heart as sign, indoor, outdoor, text, tick } from "./props";
import { airway, brain, gut, heart, lungArt, lungs, room, skin, vessels } from "./torso";

const card = "#fffdf6";
const O2 = "#2f7fd0";
const CO2 = "#6b6f7a";
const dots = (colour: string, places: number[][]): string =>
	`<g fill="${colour}" stroke="#fff" stroke-width="2">${places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>`;

/* ---------- the way of an apple ---------- */
const apple = `<circle cx="-6" r="13" fill="#d2423a"/><circle cx="7" r="13" fill="#d2423a"/><path d="M0-10Q2-20 8-22" stroke="#6b4a2a" stroke-width="4" fill="none"/><path d="M4-16q10-8 16 0-8 8-16 0Z" fill="#5fa84e"/>`;
const crumbs = (colour: string): string =>
	`<g fill="${colour}"><circle cx="-10" cy="-3" r="6"/><circle cx="3" cy="-8" r="5"/><circle cx="8" cy="5" r="6"/><circle cx="-4" cy="7" r="5"/></g>`;
const dotted = (colour: string, places: number[][], r = 10): string =>
	`<g fill="${colour}">${places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
/** What the lens shows at each station; the origin is its middle. */
const STATIONS = [
	at(0, 10, apple, 4.4),
	`<rect x="-150" y="-150" width="300" height="300" fill="#b8433c"/><g fill="#fffdf6" stroke="#d9d2c0" stroke-width="4">${[-90, -45, 0, 45, 90].map((x) => `<path d="M${x - 20}-104h40v52q-20 22-40 0ZM${x - 20} 108h40v-46q-20-22-40 0Z"/>`).join("")}</g><path d="M-110 66C-60 18 60 18 110 66V150H-110Z" fill="#e88a90" opacity=".85"/>${dotted("#d2423a", [[-40, 4], [-8, -14], [26, 6], [52, -12], [-66, -14]], 14)}${dotted("#a9d8ea", [[-24, -30], [40, -34], [70, 10], [-86, 14]], 7)}`,
	`<path d="M-52-150C-64-90-24-70-30-40-70-10-70 30-32 56-24 90-50 110-46 150H46C50 110 24 90 32 56 70 30 70-10 30-40 24-70 64-90 52-150Z" fill="#f3b69c" stroke="#b8603e" stroke-width="9"/><ellipse cy="8" rx="34" ry="36" fill="#d2423a"/>${arrow(-104, -52, -44, -44, "#b8603e", 9)}${arrow(104, -52, 44, -44, "#b8603e", 9)}${arrow(0, 62, 0, 110, RED, 10)}`,
	`<path d="M-30-150C-20-90-10-70 20-74 70-90 120-60 112 0 104 80 20 116-50 92-108 70-100 20-70 10-40 0-60-60-70-150Z" fill="#f3b69c" stroke="#b8603e" stroke-width="9"/><path d="M-78 34C-40 20 60 18 100 26 86 82 10 102-46 82-82 66-88 50-78 34Z" fill="#e79a4c"/>${dotted("#d2423a", [[-30, 50], [14, 44], [54, 56], [-6, 72]], 9)}${dotted("#fff27a", [[10, -30], [46, -16], [70, -40], [30, 4]], 8)}`,
	`<rect x="-150" y="-150" width="300" height="300" fill="#fdeee2"/><path d="M-150 30H-116V-40q16-24 32 0V30h16V-40q16-24 32 0V30h16V-40q16-24 32 0V30h16V-40q16-24 32 0V30h16V-40q16-24 32 0V30H150V74H-150Z" fill="#f0a98c" stroke="#b8603e" stroke-width="5"/><rect x="-150" y="80" width="300" height="34" fill="#c23b33"/>${dotted("#f2b632", [[-126, -80], [-60, -70], [-10, -92], [44, -70], [100, -86], [-28, -6], [68, 0], [-100, 96], [-20, 98], [70, 96]], 9)}${arrow(-60, 44, -60, 88, "#a06a00", 8)}${arrow(28, 44, 28, 88, "#a06a00", 8)}`,
	`<path d="M-150-62Q-120-84-90-62T-30-62T30-62T90-62T150-62V62Q120 84 90 62T30 62T-30 62T-90 62T-150 62Z" fill="#dba185" stroke="#8f5a43" stroke-width="9"/><path d="M-100-10Q-40-36 20-12T110-4V26Q40 44-20 28T-100 26Z" fill="#8a5a33"/><g fill="#3f8fd0">${[[-60, 86], [0, 92], [60, 86]].map(([x, y]) => `<path d="M${x} ${y - 14}c-9 13-10 22 0 26 10-4 9-13 0-26Z"/>`).join("")}</g>${arrow(-60, 40, -60, 72, "#2f6fae", 8)}${arrow(0, 40, 0, 76, "#2f6fae", 8)}${arrow(60, 40, 60, 72, "#2f6fae", 8)}`,
	`<path d="M-50-150V40Q-50 84-22 110H22Q50 84 50 40V-150Z" fill="#dba185" stroke="#8f5a43" stroke-width="9"/><ellipse cy="10" rx="30" ry="52" fill="#7a4b28"/>${arrow(0, 74, 0, 132, BROWN, 10)}`,
];
const PLACES = ["Apfel", "Mund", "Speiseröhre", "Magen", "Dünndarm", "Dickdarm", "After"];
export const foodWay: Picture = {
	label:
		"Links ein durchsichtiger Oberkörper mit Speiseröhre, Magen und Darm, rechts eine Lupe, die zeigt, was an der Stelle passiert",
	art: `${room}${at(210, 224, `${skin}${gut}<path d="M-18-196h10M8-196h10" stroke="#8a5a44" stroke-width="5" stroke-linecap="round"/>`)}
	${move("0:330,96,1.6 1:210,88,1 2:210,150,1 3:236,262,1 4:210,322,1 5:166,300,1 6:214,372,1", `<circle r="25" fill="#fffdf6" opacity=".55"/>${when("0", apple)}${when("1 2", crumbs("#d2423a"))}${when("3", crumbs("#e79a4c"))}${when("4", crumbs("#f2b632"))}${when("5 6", crumbs("#6b4a2a"))}`)}
	<path d="M344 214L462 200" stroke="#33415c" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>
	<clipPath id="station"><circle cx="600" cy="188" r="134"/></clipPath><circle cx="600" cy="188" r="138" fill="#fffdf6"/><g clip-path="url(#station)">${STATIONS.map((art, i) => when(`${i}`, at(600, 188, art))).join("")}</g><circle cx="600" cy="188" r="138" fill="none" stroke="#33415c" stroke-width="9"/>
	${PLACES.map((name, i) => when(`${i}`, label(600, 362, name, "#fffdf6", RED, 42))).join("")}`,
};
/** Look 0: a chain of starch is too long; 1: cut into pieces; 2: in the blood. */
const hex = (x: number, y: number): string => at(x, y, '<path d="M0-22L19-11V11L0 22-19 11V-11Z" fill="#fff3c4" stroke="#c98a00" stroke-width="6" stroke-linejoin="round"/>');
export const chop: Picture = {
	label: "Oben im Dünndarm eine lange Kette aus sechs Sechsecken, darunter die Darmwand mit kleinen Lücken, ganz unten das Blut",
	art: `<rect width="800" height="400" fill="#fdeee2"/><rect y="292" width="800" height="108" fill="#d9584e"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${-46 + i * 128}" y="212" width="104" height="66" rx="16" fill="#f0a98c" stroke="#b8603e" stroke-width="5"/>`).join("")}
	${when("0", `<path d="M160 120H640" stroke="#c98a00" stroke-width="11"/>${[160, 256, 352, 448, 544, 640].map((x) => hex(x, 120)).join("")}${label(400, 46, "Stärke: zu groß", card, RED, 40)}`)}
	${when("1", `${[[132, 116], [250, 152], [356, 104], [470, 150], [566, 104], [676, 148]].map(([x, y]) => hex(x, y)).join("")}<g fill="#7cc4e8" stroke="#3f8fb0" stroke-width="3">${[[192, 96], [306, 118], [414, 146], [520, 112], [622, 132]].map(([x, y]) => `<path d="M${x} ${y - 16}c-10 14-11 24 0 28 11-4 10-14 0-28Z"/>`).join("")}</g>${label(400, 46, "zerlegt: Traubenzucker", card, BROWN, 40)}`)}
	${when("2", `${[326, 454, 582, 710].map((x) => arrow(x, 146, x, 206, "#a06a00", 8)).join("")}${[60, 168, 276, 384, 492, 600].map((x, i) => hex(x, i % 2 ? 330 : 350)).join("")}${label(400, 46, "im Blut angekommen", card, GREEN, 40)}`)}
	${at(716, 356, text("Blut", 36, "#fff"))}${at(98, 190, text("Dünndarm", 36, BROWN))}`,
};

/* ---------- 2 much surface in little room ---------- */
const box = (x: number, y: number, s: number): string => { const w = s * 0.866; const h = s / 2; return `<path d="M${x} ${y}l${w}-${h} -${w}-${h} -${w} ${h}Z" fill="#f7b27a"/><path d="M${x} ${y}v${s}l-${w}-${h}v-${s}Z" fill="#d9793a"/><path d="M${x} ${y}v${s}l${w}-${h}v-${s}Z" fill="#e8934f"/><path d="M${x} ${y}v${s}M${x} ${y}l${w}-${h}M${x} ${y}l-${w}-${h}" stroke="#fff" stroke-width="2" opacity=".6"/>`; };
/** n × n × n small cubes, pulled apart; drawn from the back to the front. */
const pile = (n: number, edge: number, gap: number): string => {
	const step = edge + gap;
	const cubes: string[] = [];
	for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cubes.push(box((i - j) * step * 0.866, (i + j) * step * 0.5 - k * step, edge));
	return cubes.join("");
};
/** Surface in cm² of a cube with edges of 4 cm that is cut into pieces. */
export const AREAS = [96, 192, 384];
export const cubes: Picture = {
	label: "Ein Würfel aus Knete, der in acht und dann in 64 kleine Würfel zerteilt wird; daneben wächst die Säule der Oberfläche",
	art: `<rect width="800" height="400" fill="#f3ede2"/><rect y="350" width="800" height="50" fill="#d9c5a4"/>
	${when("0", at(250, 180, pile(1, 150, 0)))}${when("1", at(250, 190, pile(2, 75, 22)))}${when("2", at(250, 178, pile(4, 37, 15)))}
	${label(250, 372, "immer gleich viel Knete", card, BROWN, 36)}<path d="M530 350H780" stroke="#33415c" stroke-width="6"/>
	${AREAS.map((area, i) => when(String(i), `<rect x="586" y="${350 - area * 0.56}" width="140" height="${area * 0.56}" fill="#e8934f"/>${at(656, 324 - area * 0.56, text(`${area} cm²`, 48, INK))}${label(656, 40, ["1 Würfel", "8 Würfel", "64 Würfel"][i], card, BROWN, 38)}`)).join("")}`,
};
const passing = (xs: number[], y: number, colour: string): string => xs.map((x) => `<circle cx="${x}" cy="${y - 44}" r="8" fill="${colour}"/>${arrow(x, y - 30, x, y + 18, colour, 6)}`).join("");
const villi = Array.from({ length: 6 }, (_, i) => `M${34 + i * 58} 262V138q22-34 44 0V262`).join("");
const sacs = [[590, 120], [646, 100], [698, 128], [560, 176], [716, 184], [592, 232], [648, 246], [700, 236], [640, 172]];
export const folds: Picture = {
	label: "Links ein Stück Darmwand, rechts ein Stück Lunge, beide als Modell",
	art: `<rect width="800" height="400" fill="#fdf0e8"/><path d="M400 0V400" stroke="#fff" stroke-width="12"/><rect x="12" y="290" width="376" height="38" fill="#d9584e"/>
	${when("d0", `<rect x="12" y="246" width="376" height="44" fill="#f0a98c" stroke="#b8603e" stroke-width="5"/>${passing([110, 290], 240, "#c98a00")}`)}${when("d1", `<path d="${villi}" fill="#f0a98c" stroke="#b8603e" stroke-width="5"/><rect x="12" y="260" width="376" height="30" fill="#f0a98c"/><g stroke="#d9584e" stroke-width="7" stroke-linecap="round">${Array.from({ length: 6 }, (_, i) => `<path d="M${56 + i * 58} 290V146"/>`).join("")}</g>${Array.from({ length: 6 }, (_, i) => `<circle cx="${56 + i * 58}" cy="92" r="8" fill="#c98a00"/><circle cx="${27 + i * 58}" cy="${154 + (i % 2) * 40}" r="8" fill="#c98a00"/>`).join("")}${arrow(200, 60, 200, 100, "#c98a00", 7)}`)}
	${when("l0", `<path d="M640 20V74" stroke="#7fb6cf" stroke-width="26"/><circle cx="640" cy="180" r="110" fill="#dff1f8" stroke="#ef9fa0" stroke-width="10"/>${dots(O2, [[600, 160], [670, 140], [640, 210], [690, 210], [590, 220]])}${arrow(752, 180, 784, 180, O2, 7)}${arrow(528, 180, 496, 180, O2, 7)}`)}
	${when("l1", `<path d="M640 20V74M640 74L590 120M640 74L698 128M640 74V172M590 120L560 176M698 128L716 184M640 172L592 232M640 172L648 246M640 172L700 236" stroke="#7fb6cf" stroke-width="15" stroke-linecap="round"/>${sacs.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="31" fill="#dff1f8" stroke="#ef9fa0" stroke-width="7"/>${dots(O2, [[x, y]])}`).join("")}${[[520, 160, 490, 152], [548, 240, 520, 262], [756, 170, 786, 160], [738, 244, 766, 264], [648, 284, 648, 312]].map(([a, b, x, y]) => arrow(a, b, x, y, O2, 7)).join("")}`)}
	${when("d0", label(200, 362, "glatte Wand", card, BROWN, 38))}${when("d1", label(200, 362, "Darmzotten", card, RED, 38))}${when("l0", label(630, 362, "ein großer Sack", card, BROWN, 38))}${when("l1", label(630, 362, "Lungenbläschen", card, RED, 38))}`,
};

/* ---------- 3 breath and blood ---------- */
export const breath: Picture = {
	label:
		"Oberkörper mit Luftröhre, Lunge und Herz; daneben vergrößert ein Lungenbläschen mit einem feinen Blutgefäß",
	art: `${room}${at(236, 268, `${skin}<path d="M-24-172q8 6 16 0M8-172q8 6 16 0M-10-136q10 6 20 0" fill="none" stroke="#8a5a44" stroke-width="4" stroke-linecap="round"/>${when("3", `<g class="blood">${vessels}</g>`)}${move("0:0,0 1:0,0,1.12 4:0,0", lungs)}${when("!3", heart)}${when("3", at(0, 0, `${heart}<g fill="none" stroke="#d0504a" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M-44-34q-12 20 0 40M58-34q12 20 0 40"/></g>`))}`, 1.32)}
	${when("1", `${dots(O2, [[206, 60], [262, 44], [236, 92], [236, 128], [236, 166], [206, 214], [268, 214], [180, 244], [292, 244]])}${arrow(150, 40, 190, 58, O2, 8)}`)}
	${when("4", `${dots(CO2, [[210, 210], [262, 210], [236, 164], [236, 126], [236, 90], [204, 52], [270, 46]])}${arrow(196, 60, 150, 36, CO2, 8)}`)}
	${when("0 1", label(596, 60, "Lungenbläschen", "#fffdf6", INK, 38))}
	<path d="M330 250L470 150M330 262L470 300" stroke="#33415c" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>
	${at(600, 230, `<circle r="140" fill="#fffaf4" stroke="#33415c" stroke-width="8"/><path d="M-20-128V-70C-86-78-108-14-84 34-56 78 48 78 76 34 100-14 74-78 12-70V-128" fill="#dff1f8" stroke="#ef9fa0" stroke-width="9"/><path d="M-126 14C-104 108 96 112 126 14" fill="none" stroke="#5b7fc4" stroke-width="28"/>${since(2, '<path d="M0 86C62 84 108 62 126 14" fill="none" stroke="#d0504a" stroke-width="28"/>')}`)}
	${when("2", `${dots(O2, [[570, 220], [610, 236], [640, 208], [622, 268], [650, 300], [690, 282]])}${arrow(610, 262, 618, 304, O2, 8)}${dots(CO2, [[500, 296], [534, 322], [540, 250]])}${arrow(524, 306, 538, 266, CO2, 8)}${label(520, 40, "Sauerstoff", "#fffdf6", O2, 38)}`)}
	${when("3", `${label(600, 60, "Blut fließt weiter", "#fffdf6", RED, 38)}${arrow(560, 326, 690, 290, "#fff", 8)}`)}
	${when("4", label(600, 60, "Kohlenstoffdioxid", "#fffdf6", INK, 38))}`,
};
const muscleCell = '<path d="M-190 0C-140-40 140-40 190 0 140 40-140 40-190 0Z" fill="#f2b3a0" stroke="#c4686c" stroke-width="7"/><circle r="16" fill="#a86a94"/><path d="M-120-10H-40M44-10H124M-120 12H-40M44 12H124" stroke="#d98a7c" stroke-width="5" stroke-linecap="round"/>';
export const bodyCell: Picture = {
	label: "Ein feines Blutgefäß über zwei Muskelzellen: Sauerstoff wandert in die Zellen, Kohlenstoffdioxid ins Blut",
	art: `<rect width="800" height="400" fill="#fdf0e8"/><path d="M0 104C260 84 540 124 800 100" fill="none" stroke="#c4686c" stroke-width="84"/><path d="M0 104C260 84 540 124 800 100" fill="none" stroke="#f0a59c" stroke-width="70"/>
	${at(220, 300, muscleCell)}${at(612, 306, muscleCell, 0.94)}${dots(O2, [[60, 90], [120, 112], [190, 86], [260, 108], [330, 92], [150, 296], [286, 314]])}${dots(CO2, [[470, 96], [540, 124], [610, 98], [690, 118], [750, 92], [560, 310], [672, 300]])}
	${arrow(180, 156, 180, 252, O2, 11)}${arrow(270, 156, 270, 252, O2, 11)}${arrow(580, 262, 580, 160, CO2, 11)}${arrow(660, 262, 660, 160, CO2, 11)}
	${label(170, 36, "Sauerstoff", card, BLUE, 36)}${label(610, 36, "Kohlenstoffdioxid", card, INK, 36)}${label(400, 366, "Muskelzellen", card, RED, 38)}`,
};

/* ---------- 4 the two circuits ---------- */
const RICH = "#d0504a";
const POOR = "#4f72bd";
const pipe = (d: string, colour: string): string => `<path d="${d}" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="21" stroke-linecap="round"/>`;
const flow = (looks: string, d: string): string => when(looks, `<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>`);
const WAYS = ["M370 176H300Q240 176 240 120T300 62H336", "M464 62H500Q560 62 560 120T500 176H430", "M430 226H500Q560 226 560 280T500 338H464", "M336 338H300Q240 338 240 280T300 226H370"];
const drop = (colour: string): string => `<circle r="25" fill="${colour}" stroke="#fff" stroke-width="6"/><circle cx="-7" cy="-7" r="6" fill="#fff" opacity=".7"/>`;
export const loop: Picture = {
	label: "Das Herz in der Mitte, oben die Lunge, unten der Körper, verbunden durch rote und blaue Blutgefäße",
	art: `<rect width="800" height="400" fill="#fdf0e8"/>${pipe(WAYS[0], POOR)}${pipe(WAYS[1], RICH)}${pipe(WAYS[2], RICH)}${pipe(WAYS[3], POOR)}${flow("1", WAYS[0])}${flow("2", WAYS[1])}${flow("3", WAYS[2])}${flow("4", WAYS[3])}
	${at(400, 88, lungArt, 1.05)}${at(400, 88, airway, 0.55)}<rect x="330" y="306" width="140" height="66" rx="20" fill="#f6d5bc" stroke="#c98a6c" stroke-width="5"/>${at(400, 339, '<path d="M-50 0C-30-20 30-20 50 0 30 20-30 20-50 0Z" fill="#d9584e"/>')}
	<path d="M400 160C376 132 336 146 338 190 340 226 372 246 400 268Z" fill="${POOR}" stroke="#33415c" stroke-width="5"/><path d="M400 160C424 132 464 146 462 190 460 226 428 246 400 268Z" fill="${RICH}" stroke="#33415c" stroke-width="5"/><path d="M400 160V268" stroke="#33415c" stroke-width="8"/>
	${label(676, 62, "Lunge", card, BROWN, 36)}${label(684, 338, "Körper", card, BROWN, 36)}${label(118, 201, "rechte Hälfte", card, BLUE, 36)}${label(686, 201, "linke Hälfte", card, RED, 36)}
	${move("0:362,196 1:356,74 2:438,196 3:356,339 4:362,196", `${when("0 4", drop(POOR))}${when("1 2", drop(RICH))}${when("3", drop(POOR))}`)}`,
};
export const vesselTypes: Picture = {
	label: "Drei Blutgefäße im Vergleich: Arterie mit dicker Wand, Kapillare mit hauchdünner Wand zwischen Zellen und Vene",
	art: `<rect width="800" height="400" fill="#fdf0e8"/><path d="M266 0V400M534 0V400" stroke="#fff" stroke-width="12"/>
	${at(134, 176, '<circle r="86" fill="#c9443e"/><circle r="46" fill="#f3a59c"/><circle r="66" fill="none" stroke="#e88a82" stroke-width="5"/>')}
	${at(400, 176, `<path d="M-132 0H132" stroke="#c4686c" stroke-width="38"/><path d="M-132 0H132" stroke="#f3a59c" stroke-width="31"/>${[-84, 0, 84].map((x) => `<ellipse cx="${x}" cy="-74" rx="37" ry="27" fill="#f2b3a0" stroke="#c4686c" stroke-width="4"/><ellipse cx="${x}" cy="74" rx="37" ry="27" fill="#f2b3a0" stroke="#c4686c" stroke-width="4"/>${arrow(x, 0, x, x ? 58 : -58, O2, 6)}`).join("")}`)}
	${at(666, 176, '<ellipse rx="92" ry="78" fill="#4f72bd"/><ellipse rx="74" ry="60" fill="#b9c8ea"/>')}
	${label(134, 40, "Arterie", card, RED, 42)}${label(400, 40, "Kapillare", card, BROWN, 42)}${label(666, 40, "Vene", card, BLUE, 42)}
	${label(156, 368, "vom Herzen weg", card, INK, 36)}${label(400, 306, "Austausch", card, INK, 36)}${label(650, 368, "zum Herzen", card, INK, 36)}`,
};

/* ---------- 5 pulse and a week of movement ---------- */
/** Example values: beats counted in 15 seconds, breaths in a minute. */
export const COUNTS = [20, 25, 35];
export const BREATHS = [18, 24, 36];
export const pulse: Picture = {
	label: "Romy in Ruhe, beim Gehen und beim Hüpfen, daneben Anzeigen für Puls und Atemzüge",
	art: `${outdoor("#bfe3ee", "#eef6e6", "#b7d6a0", "#97c583")}
	${when("0", at(200, 384, figure("romy", {}), 1.75))}${when("1", at(200, 384, figure("romy", { left: [-50, -84, -34, -66], right: [48, -88, 58, -74] }), 1.75))}${when("2", `${at(200, 356, figure("romy", { left: [-56, -140, -58, -178], right: [56, -140, 58, -178], mood: "happy" }), 1.75)}<ellipse cx="200" cy="384" rx="62" ry="9" fill="#5f8a4c" opacity=".6"/><path d="M96 372l-22-10M304 372l22-10" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)}
	<rect x="396" y="24" width="388" height="168" rx="24" fill="#fffdf6"/><rect x="396" y="212" width="388" height="168" rx="24" fill="#fffdf6"/><g class="blood">${at(462, 108, sign(2.1))}</g>${at(464, 322, `${lungArt}${airway}`, 0.66)}
	${COUNTS.map((n, i) => when(String(i), `${at(660, 94, text(String(n * 4), 78, RED))}${at(660, 252 + 30, text(String(BREATHS[i]), 78, BLUE))}`)).join("")}${at(656, 158, text("Puls", 42, INK))}${at(656, 346, text("Atemzüge", 42, INK))}`,
};
export const WEEK = [30, 20, 90, 15, 30, 120, 40];
const NAMES = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
export const week: Picture = {
	label: "Ein Säulendiagramm mit den Bewegungsminuten einer Woche und einer Linie bei 60 Minuten",
	art: `<rect width="800" height="400" fill="#fbf6ea"/><path d="M110 340H784" stroke="#33415c" stroke-width="6"/>${WEEK.map((m, i) => `<rect x="${132 + i * 92}" y="${337 - m * 2.2}" width="66" height="${m * 2.2}" rx="7" fill="${m >= 60 ? "#4f9a5c" : "#f0b52a"}"/>${at(165 + i * 92, 317 - m * 2.2, text(String(m), 38, INK))}${at(165 + i * 92, 372, text(NAMES[i], 38, INK))}`).join("")}<path d="M110 ${337 - 60 * 2.2}H784" stroke="#d2423a" stroke-width="6" stroke-dasharray="16 11"/>${at(64, 337 - 60 * 2.2, text("60", 44, RED))}${label(222, 40, "Minuten Bewegung", card, BROWN, 38)}`,
};
const tile = (id: string, x: number, y: number, off: string, on: string): string =>
	`${when(`${id}0`, `<rect x="${x - 84}" y="${y - 78}" width="168" height="156" rx="20" fill="#f6d8d2" stroke="#c96a5c" stroke-width="5"/>${at(x, y, off)}`)}${when(`${id}1`, `<rect x="${x - 84}" y="${y - 78}" width="168" height="156" rx="20" fill="#d9f0dc" stroke="#4f9a5c" stroke-width="5"/>${at(x, y, on)}`)}`;
const phone = (on: boolean): string =>
	`<rect x="-32" y="-60" width="64" height="116" rx="11" fill="#1c1820"/><rect x="-25" y="-48" width="50" height="88" fill="${on ? "#7fd0f0" : "#3a3f52"}"/>${on ? '<path d="M-10-22L16-4-10 14Z" fill="#fff"/><path d="M-46-40l-18-10M-48 0h-20M46-40l18-10M48 0h20" stroke="#f0b52a" stroke-width="7" stroke-linecap="round"/>' : '<path d="M-14-20H14L-14 12H14" fill="none" stroke="#cfd6e6" stroke-width="6" stroke-linejoin="round"/>'}`;
const car = '<path d="M-66 24V0C-66-8-58-12-46-12L-28-42H22L44-12H54C64-10 66-4 66 4V24Z" fill="#c23a2b"/><path d="M-22-34H-4V-14H-34ZM4-34H18L32-14H4Z" fill="#bfe3f2"/><circle cx="-36" cy="26" r="15" fill="#1c1820"/><circle cx="38" cy="26" r="15" fill="#1c1820"/>';
const bike = '<g fill="none" stroke="#2b2f3a" stroke-width="6"><circle cx="-38" cy="20" r="27"/><circle cx="40" cy="20" r="27"/></g><path d="M40 20L10-20-28-18-38 20M-28-18L2 20 10-20M2 20H40" fill="none" stroke="#2f8f8b" stroke-width="7" stroke-linejoin="round"/><path d="M-28-18L-32-36-44-40M2-28H22" stroke="#2b2f3a" stroke-width="7" stroke-linecap="round" fill="none"/>';
const swim = '<circle cx="24" cy="-20" r="19" fill="#c98e66"/><path d="M6-26C8-48 42-48 43-24Z" fill="#e4553d"/><path d="M12-6L-34-14-58 6" stroke="#c98e66" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M-70 20q17-15 35 0t35 0 35 0 35 0M-70 42q17-15 35 0t35 0 35 0 35 0" fill="none" stroke="#3f8fd0" stroke-width="9" stroke-linecap="round"/>';
const sofa = '<path d="M-60-6Q-60-34-34-34H34Q60-34 60-6V34H-60Z" fill="#8a6fb0"/><rect x="-72" y="-8" width="26" height="46" rx="10" fill="#74589a"/><rect x="46" y="-8" width="26" height="46" rx="10" fill="#74589a"/><path d="M-46 14H46" stroke="#74589a" stroke-width="5"/>';
const playing = '<circle cx="-26" cy="-40" r="16" fill="#c98e66"/><path d="M-26-22L-20 12M-22-14L4-26M-24-14L-50-2M-20 12L6 26M-20 12L-40 44" stroke="#3f8f5c" stroke-width="13" stroke-linecap="round"/><circle cx="42" cy="28" r="18" fill="#fff" stroke="#33415c" stroke-width="5"/><path d="M42 20l8 6-3 9h-10l-3-9Z" fill="#33415c"/>';
/** Minutes of movement from riding to school, playing outside and swimming. */
export const GAINS = [20, 30, 45];
export const minutes = (setting: number[]): number => setting.reduce((sum, on, i) => sum + on * GAINS[i], 0);
const COMBOS = Array.from({ length: 8 }, (_, i) => [(i >> 2) & 1, (i >> 1) & 1, i & 1]);
const top = (m: number): number => 356 - m * 3.1;
export const habits: Picture = {
	label: "Drei Felder für Schulweg, Nachmittag und Abend, daneben eine Säule, die die Minuten Bewegung zählt",
	art: `${indoor("#e6f1ea", "#a8c2b0", "#86a592")}${tile("a", 106, 116, car, bike)}${tile("b", 290, 116, phone(true), playing)}${tile("c", 474, 116, sofa, swim)}
	${label(106, 232, "morgens", card, INK, 36)}${label(290, 232, "mittags", card, INK, 36)}${label(474, 232, "abends", card, INK, 36)}
	${COMBOS.map((set) => { const m = minutes(set); const look = set.map((on, i) => `${"abc"[i]}${on}`).join("+"); return when(look, `${m ? `<rect x="640" y="${top(m)}" width="86" height="${356 - top(m)}" fill="${m >= 60 ? "#4f9a5c" : "#f0b52a"}"/>` : ""}${at(200, 330, text(`${m} min`, 68, m >= 60 ? GREEN : BROWN))}${m >= 60 ? at(370, 328, `<circle r="38" fill="#fffdf6"/>${tick("#2f9a4c", 1.3)}`) : ""}`); }).join("")}
	<path d="M640 40V356H726V40" fill="none" stroke="#33415c" stroke-width="7" stroke-linejoin="round"/><path d="M620 ${top(60)}H744" stroke="#d2423a" stroke-width="7"/>${at(772, top(60), text("60", 38, RED))}`,
};

/* ---------- 6 what smoke does ---------- */
const hair = (x: number, bent: string, colour: string): string => `<path d="M${x} 268${bent}" fill="none" stroke="${colour}" stroke-width="8" stroke-linecap="round"/>`;
const HAIRS = Array.from({ length: 19 }, (_, i) => 178 + i * 33);
const smoke = (n: number): string => Array.from({ length: n }, (_, i) => `<g class="waves"><g style="--i:${i}"><path d="M${190 + i * 150} ${76 + (i % 2) * 22}c-34-6-30-40 4-36 6-28 50-24 48 4 34-2 34 34 2 34Z" fill="#8a8f98" opacity=".6"/></g></g>`).join("");
const speck = (places: number[][], r = 11): string => places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#6b5a3a"/>`).join("");
const pairLungs = (fill: string, spots: string): string => `<g>${lungArt.replace(/#ef9fa0/g, fill)}${airway}${spots}</g>`;
export const cilia: Picture = {
	label: "Die Wand der Luftröhre stark vergrößert: Auf den Zellen stehen feine Flimmerhärchen; links klein die Lunge",
	art: `<rect width="800" height="400" fill="#eef5f8"/>
	<rect x="156" y="292" width="644" height="108" fill="#f0a98c"/><g stroke="#c4785e" stroke-width="4">${Array.from({ length: 10 }, (_, i) => `<path d="M${156 + i * 66} 268V400"/>`).join("")}</g><rect x="156" y="266" width="644" height="34" fill="#f0a98c"/><g fill="#a86a94">${Array.from({ length: 10 }, (_, i) => `<circle cx="${189 + i * 66}" cy="344" r="13"/>`).join("")}</g>
	${when("0", `<g class="sway">${HAIRS.map((x) => hair(x, "q8-30 20-52", "#c4506a")).join("")}</g><path d="M156 196q40-14 80 0t80 0 80 0 80 0 80 0 80 0 80 0 84 0V214H156Z" fill="#cfe8d8"/>${speck([[240, 190], [420, 188], [590, 190]])}${arrow(300, 140, 700, 140, GREEN, 11)}`)}
	${when("1", `${smoke(4)}${HAIRS.map((x) => hair(x, "q14-16 26-16", "#b0788a")).join("")}<path d="M156 222q40-14 80 0t80 0 80 0 80 0 80 0 80 0 80 0 84 0V246H156Z" fill="#d6d3b4"/>${speck([[220, 214], [300, 208], [400, 216], [510, 208], [610, 216], [700, 208]])}`)}
	${when("2", `${smoke(4)}${HAIRS.filter((_, i) => i % 5 === 2).map((x) => hair(x, "q8-10 14-10", "#8a6a72")).join("")}<path d="M156 206q40-18 80 0t80 0 80 0 80 0 80 0 80 0 80 0 84 0V270H156Z" fill="#8a7a4c"/>${speck([[200, 226], [262, 242], [330, 222], [398, 246], [470, 226], [540, 244], [606, 224], [668, 246], [740, 228]], 13)}`)}
	<rect x="8" y="110" width="138" height="196" rx="20" fill="#fffdf6" stroke="#33415c" stroke-width="5"/>${at(77, 232, `${when("0", pairLungs("#ef9fa0", ""))}${when("1", pairLungs("#cfa096", '<g fill="#7a6a5c" opacity=".6"><circle cx="-44" cy="-30" r="8"/><circle cx="46" cy="-16" r="8"/></g>'))}${when("2", pairLungs("#9a8578", '<g fill="#4a3f36" opacity=".75"><circle cx="-44" cy="-34" r="11"/><circle cx="-52" cy="-8" r="9"/><circle cx="44" cy="-40" r="10"/><circle cx="54" cy="-8" r="11"/><circle cx="-28" cy="-14" r="8"/></g>'))}`, 0.78)}
	${when("0", label(478, 40, "Härchen schaffen Schmutz nach oben", card, GREEN, 36))}${when("1", label(478, 36, "Rauch lähmt die Härchen", card, BROWN, 36))}${when("2", label(478, 36, "Teer klebt, Härchen zerstört", card, RED, 36))}`,
};
const redCell = (x: number, y: number, guests: string[]): string => `<ellipse cx="${x}" cy="${y}" rx="86" ry="56" fill="#c9443e"/><ellipse cx="${x}" cy="${y}" rx="42" ry="22" fill="#a83630"/>${guests.map((colour, i) => `<circle cx="${x - 52 + i * 52}" cy="${y + (i % 2 ? 44 : -36)}" r="25" fill="${colour}" stroke="#fff" stroke-width="4"/>`).join("")}`;
export const seats: Picture = {
	label: "Rote Blutkörperchen als Fähren: ohne Rauch mit drei blauen Teilchen Sauerstoff, mit Rauch sitzt auf zwei Plätzen Kohlenmonoxid",
	art: `<rect width="800" height="400" fill="#f9d5cf"/><path d="M400 0V400" stroke="#fff" stroke-width="12"/>${redCell(200, 190, [O2, O2, O2])}${redCell(600, 190, ["#4a4f5c", O2, "#4a4f5c"])}
	${label(200, 60, "ohne Rauch", card, GREEN, 40)}${label(600, 60, "mit Rauch", card, RED, 40)}${label(200, 340, "Sauerstoff", card, BLUE, 40)}${label(600, 340, "Kohlenmonoxid", card, INK, 40)}`,
};
export const craving: Picture = {
	label: "Ein Kreis aus Pfeilen um ein Gehirn: Zigarette, gutes Gefühl, Gefühl lässt nach, unruhig und gereizt, und wieder von vorn",
	art: `<rect width="800" height="400" fill="#f3eef8"/>${at(400, 610, brain, 2.2)}
	${arrow(520, 92, 610, 136, "#7a3fb0", 12)}${arrow(640, 252, 560, 312, "#7a3fb0", 12)}${arrow(260, 318, 170, 258, "#7a3fb0", 12)}${arrow(170, 142, 270, 88, "#7a3fb0", 12)}
	${label(400, 46, "Zigarette", card, INK, 40)}${label(664, 194, "gutes Gefühl", card, GREEN, 38)}${label(400, 356, "lässt nach", card, BROWN, 40)}${label(140, 200, "unruhig", card, RED, 40)}`,
};
