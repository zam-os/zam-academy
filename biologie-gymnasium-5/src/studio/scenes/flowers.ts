// Flowers: a cherry blossom taken apart, its plan from above, the way of the
// pollen, wind and bee, and two plant families.
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { bee, blossom, leaf } from "./nature";
import { at, move, type Picture, when } from "./picture";
import { cloud, sun } from "./props";

const card = "#fffdf6";

/* ---------- 1 inside a cherry blossom ---------- */
const tweezers = '<path d="M-70 60C-30 20 20-30 74-66M-52 78C-10 40 34-14 74-66" fill="none" stroke="#8a9aa8" stroke-width="11" stroke-linecap="round"/>';
const petal = (x: number, y: number, turn: number, s = 1): string =>
	at(x, y, '<path d="M0 0C-50-30-62-120-20-166-10-176-4-170 0-162 4-170 10-176 20-166 62-120 50-30 0 0Z" fill="#fff" stroke="#e3c6cf" stroke-width="4"/><path d="M0-14V-130M-8-20Q-24-70-20-120M8-20Q24-70 20-120" fill="none" stroke="#f3dfe5" stroke-width="4"/>', s, turn);
const stamen = (x: number, y: number, tx: number, ty: number): string =>
	`<path d="M${x} ${y}Q${(x + tx) / 2} ${(y + ty) / 2 - 20} ${tx} ${ty}" fill="none" stroke="#e9dfae" stroke-width="7" stroke-linecap="round"/><ellipse cx="${tx}" cy="${ty}" rx="13" ry="10" fill="#f2b632" stroke="#b07a14" stroke-width="3"/>`;
const mistFrom = (beat: number, art: string): string =>
	`${when(String(beat), art)}${when(`!${beat}`, `<g opacity=".32">${art}</g>`)}`;
const step = (beat: number, art: string): string =>
	`${when("0", art)}${when("1 2 3 4", mistFrom(beat, art))}`;
/** Look 0: the whole blossom; 1 to 4: its parts from outside to inside. */
export const flower: Picture = {
	label:
		"Aufgeschnittene Kirschblüte: außen grüne Kelchblätter, dann weiße Kronblätter, viele Staubblätter und in der Mitte ein Fruchtblatt",
	art: `<rect width="800" height="400" fill="#d9ebdc"/><path d="M400 400V352" stroke="#7fae5c" stroke-width="15" stroke-linecap="round"/>
	${step(2, `${petal(362, 288, -72, 1.08)}${petal(438, 288, 72, 1.08)}${petal(372, 276, -34, 1.12)}${petal(428, 276, 34, 1.12)}`)}
	${step(1, '<path d="M352 280C300 286 276 316 268 344 306 344 340 326 360 304ZM448 280C500 286 524 316 532 344 494 344 460 326 440 304Z" fill="#6ea553" stroke="#477d33" stroke-width="4"/>')}
	<path d="M344 270C346 324 372 356 400 356S454 324 456 270C444 262 436 268 434 280 430 318 416 332 400 332S370 318 366 280C364 268 356 262 344 270Z" fill="#8fbf6c" stroke="#5c8c3f" stroke-width="4"/>
	${step(3, `${stamen(356, 268, 290, 156)}${stamen(360, 266, 326, 122)}${stamen(364, 266, 358, 104)}${stamen(444, 268, 510, 156)}${stamen(440, 266, 474, 122)}${stamen(436, 266, 442, 104)}`)}
	${step(4, '<path d="M400 296C376 296 372 326 400 330 428 326 424 296 400 296Z" fill="#a9cf7f" stroke="#4d7f35" stroke-width="4"/><ellipse cx="400" cy="314" rx="8" ry="9" fill="#fffdf6" stroke="#4d7f35" stroke-width="3"/><path d="M400 296V140" stroke="#a9cf7f" stroke-width="13"/><path d="M394 296V140M406 296V140" stroke="#4d7f35" stroke-width="3"/><path d="M380 140C380 124 420 124 420 140 416 150 384 150 380 140Z" fill="#dfe98a" stroke="#4d7f35" stroke-width="4"/>')}
	${when("1", label(150, 52, "Kelchblätter", card, GREEN, 38))}${when("2", label(150, 52, "Kronblätter", card, "#a13a6a", 38))}${when("3", label(152, 52, "Staubblätter", card, BROWN, 38))}${when("4", label(140, 52, "Fruchtblatt", card, GREEN, 38))}
	${when("2", at(640, 70, `<g class="flutter">${bee()}</g>`, 1.5))}${when("0", at(700, 300, tweezers))}`,
};
const note = (id: string, x: number, y: number, word: string, colour: string, d: string): string =>
	when(id, `<path d="${d}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${label(x, y, word, card, colour, 38)}`, "drop-in");
const PISTIL = '<path d="M400 390V350" stroke="#7fae5c" stroke-width="26" stroke-linecap="round"/><path d="M386 90V214C340 226 320 262 326 300 332 344 366 362 400 362S468 344 474 300C480 262 460 226 414 214V90Z" fill="#b9dc94" stroke="#4d7f35" stroke-width="6"/><path d="M352 88C348 58 376 46 400 46S452 58 448 88C442 104 358 104 352 88Z" fill="#dfe98a" stroke="#4d7f35" stroke-width="6"/>';
const OVULE = '<ellipse cx="400" cy="294" rx="42" ry="46" fill="#fffdf6" stroke="#4d7f35" stroke-width="6"/>';
const EGG = '<circle cx="400" cy="300" r="14" fill="#f2b632" stroke="#b07a14" stroke-width="4"/>';
export const pistil: Picture = {
	label: "Das Fruchtblatt der Kirsche, aufgeschnitten und stark vergrößert",
	art: `<rect width="800" height="400" fill="#d9ebdc"/>${PISTIL}${OVULE}${EGG}
	${note("narbe", 156, 74, "Narbe", GREEN, "M226 74H346")}${note("griffel", 640, 150, "Griffel", GREEN, "M556 150H420")}${note("knoten", 146, 300, "Fruchtknoten", GREEN, "M290 300H326")}${note("anlage", 644, 300, "Samenanlage", BROWN, "M510 300H444")}`,
};

/* ---------- 2 the plan of a flower ---------- */
const polar = (r: number, turn: number): string => { const a = ((turn - 90) * Math.PI) / 180; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; };
const bow = (n: number, r: number, from: number, colour: string, width: number): string =>
	`<g fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round">${Array.from({ length: n }, (_, i) => { const mid = from + (i * 360) / n; const half = (180 / n) * 0.74; return `<path d="M${polar(r, mid - half)}A${r} ${r} 0 0 1 ${polar(r, mid + half)}"/>`; }).join("")}</g>`;
const anther = (r: number, turn: number): string => `<g transform="rotate(${turn}) translate(0 ${-r})"><ellipse cx="-5" rx="6" ry="9" fill="#f2b632" stroke="#a86f10" stroke-width="2.5"/><ellipse cx="5" rx="6" ry="9" fill="#f2b632" stroke="#a86f10" stroke-width="2.5"/></g>`;
const anthers = (n: number): string => (n === 6 ? [90, 270].map((t) => anther(76, t)).join("") + [22, 158, 202, 338].map((t) => anther(56, t)).join("") : Array.from({ length: 10 }, (_, i) => anther(78, i * 36)).join("") + Array.from({ length: 10 }, (_, i) => anther(56, i * 36 + 18)).join(""));
const ovary = (n: number): string => `<circle r="27" fill="#a9cf7f" stroke="#4d7f35" stroke-width="5"/>${n === 2 ? '<path d="M0-27V27" stroke="#4d7f35" stroke-width="5"/><circle cx="-11" r="5" fill="#fffdf6"/><circle cx="11" r="5" fill="#fffdf6"/>' : '<circle r="8" fill="#fffdf6"/>'}`;
export const rapeTop = `${[45, 135, 225, 315].map((t) => `<g transform="rotate(${t})"><path d="M-10-14C-44-50-36-100 0-104S44-50 10-14Z" fill="#f7d93a" stroke="#c9a51c" stroke-width="4"/></g>`).join("")}${anthers(6)}<circle r="17" fill="#a9cf7f" stroke="#4d7f35" stroke-width="4"/>`;
/** What the child has set, from a to d; the look tells the number of parts. */
const PARTS = [
	`${when("a0", bow(4, 136, 0, "#5c9a45", 15))}${when("a1", bow(5, 136, 36, "#5c9a45", 15))}`,
	`${when("b0", bow(4, 108, 45, "#e58fb0", 17))}${when("b1", bow(5, 108, 0, "#e58fb0", 17))}`,
	`${when("c0", anthers(6))}${when("c1", anthers(20))}`,
	`${when("d0", ovary(1))}${when("d1", ovary(2))}`,
].join("");
const plan = (name: string, real: string, what: string): Picture => ({
	label: `Links ${what} von oben, rechts ihr Blütendiagramm aus Ringen, das sich verändern lässt`,
	art: `<rect width="800" height="400" fill="#e3efe0"/><rect x="396" y="14" width="392" height="372" rx="20" fill="#fffdf6" stroke="#c9d6bf" stroke-width="5"/>${at(196, 178, real)}${label(196, 356, name, card, GREEN, 40)}<g transform="translate(592 200) scale(1.12)">${PARTS}</g>`,
});
export const cherryPlan = plan("Kirschblüte", blossom(138, "#fff"), "eine Kirschblüte");
export const rapePlan = plan("Rapsblüte", `<g transform="scale(1.3)">${rapeTop}</g>`, "eine gelbe Rapsblüte");

/* ---------- 3 pollen on its way ---------- */
const grain = '<circle r="13" fill="#f2b632" stroke="#a86f10" stroke-width="4"/>';
export const cherry = '<path d="M0-104Q14-176 60-210" fill="none" stroke="#6f9a4c" stroke-width="9" stroke-linecap="round"/><path d="M-96 4C-104-70-46-116 0-98 46-116 104-70 96 4 88 74 46 104 0 104S-88 74-96 4Z" fill="#c9283c" stroke="#8f1628" stroke-width="6"/>';
export const pollen: Picture = {
	label: "Das Fruchtblatt einer Kirschblüte im Schnitt; eine Biene bringt Pollen, ein Schlauch wächst nach unten zur Eizelle",
	art: `<rect width="800" height="400" fill="#d9ebdc"/>${when("0", `${at(196, 300, blossom(92))}${at(604, 300, blossom(92))}`)}${when("1 2 3", `${PISTIL}${OVULE}${EGG}`)}
	${when("1 2 3", at(400, 38, grain))}${when("2", '<path d="M400 46V176" stroke="#e0912c" stroke-width="12" stroke-linecap="round"/>')}${when("3", `<path d="M400 46V286" stroke="#e0912c" stroke-width="12" stroke-linecap="round"/><g class="flicker"><circle cx="400" cy="300" r="34" fill="none" stroke="#d2423a" stroke-width="8"/></g><circle cx="400" cy="300" r="19" fill="#e4697f" stroke="#8f1628" stroke-width="4"/>`)}
	${when("4", `${at(400, 236, cherry, 1.25)}<ellipse cx="400" cy="254" rx="52" ry="62" fill="#c98a48" stroke="#8a5a28" stroke-width="6"/><ellipse cx="400" cy="256" rx="30" ry="42" fill="#f3e3bf" stroke="#b48d4c" stroke-width="5"/>`)}
	${move("0:240,206,2 1:520,70,2 2:680,60,2 3:760,30,1.6", when("0 1 2 3", `<g class="flutter">${bee()}</g>`))}${when("0", `${at(222, 226, grain, 0.6)}${at(248, 230, grain, 0.6)}`)}
	${when("0", label(400, 60, "Pollen bleibt hängen", card, BROWN, 38))}${when("1", label(172, 100, "Bestäubung", card, BROWN, 40))}${when("2", label(166, 160, "Pollenschlauch", card, BROWN, 38))}${when("3", label(160, 300, "Befruchtung", card, RED, 40))}${when("4", `${label(130, 160, "Frucht", card, RED, 40)}${label(668, 256, "Samen", card, BROWN, 40)}<path d="M588 256H436M200 180L286 210" stroke="${INK}" stroke-width="4"/>`)}`,
};

/* ---------- 4 wind or bee ---------- */
const catkin = (x: number, y: number, s = 1): string => `<g class="sway">${at(x, y, `<path d="M0-8V6" stroke="#7a5636" stroke-width="5"/><rect x="-14" y="4" width="28" height="112" rx="14" fill="#d9b94a"/><path d="M-14 24q14 12 28 0M-14 46q14 12 28 0M-14 68q14 12 28 0M-14 90q14 12 28 0" fill="none" stroke="#a88a26" stroke-width="5"/>`, s)}</g>`;
const branch = '<path d="M0 62C90 40 180 60 300 96M130 48C170 26 220 22 250 26" fill="none" stroke="#7a5636" stroke-width="15" stroke-linecap="round"/>';
const specks = (n: number, x: number, w: number, y: number, h: number): string => Array.from({ length: n }, (_, i) => `<circle cx="${x + ((i * 137) % w)}" cy="${y + ((i * 89 + (i % 3) * 17) % h)}" r="6" fill="#e0a52a" stroke="#a86f10" stroke-width="2"/>`).join("");
const tuft = '<ellipse cy="12" rx="17" ry="24" fill="#8a6a42"/><path d="M-8-8L-18-30M0-10V-36M8-8L18-30" stroke="#d2324a" stroke-width="7" stroke-linecap="round"/>';
export const windBee: Picture = {
	label: "Links ein Haselzweig mit hängenden Kätzchen, rechts Kirschblüten mit einer Biene",
	art: `<rect width="400" height="400" fill="#dbe9f2"/><rect x="400" width="400" height="400" fill="#dcefd6"/>${branch}${catkin(76, 60)}${catkin(148, 56)}${catkin(222, 74)}${at(330, 260, tuft, 1.1)}<path d="M330 296V400" stroke="#7a5636" stroke-width="11"/>
	<path d="M430 400C450 300 520 260 780 250" fill="none" stroke="#7a5636" stroke-width="15" stroke-linecap="round"/>${at(504, 262, blossom(56))}${at(706, 226, blossom(56))}
	${when("1", `${specks(46, 40, 340, 176, 200)}<g class="waves" fill="none" stroke="#7d9fb8" stroke-width="8" stroke-linecap="round"><path style="--i:0" d="M30 210q50-24 100 0t100 0"/><path style="--i:1" d="M70 300q50-24 100 0t100 0"/></g>`)}
	${when("2", `${at(606, 150, `<g class="flutter">${bee()}</g>`, 2)}${[[578, 166], [596, 176], [618, 176], [636, 166]].map(([x, y]) => at(x, y, grain, 0.6)).join("")}<path d="M520 214Q600 90 690 178" fill="none" stroke="#a86f10" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`)}
	${label(300, 40, "Hasel", card, BROWN, 40)}${label(700, 40, "Kirsche", card, GREEN, 40)}<path d="M400 0V400" stroke="#fff" stroke-width="12"/>`,
};
const bright = Array.from({ length: 6 }, (_, i) => `<ellipse cy="-74" rx="34" ry="52" fill="#e4699a" stroke="#b8407a" stroke-width="4" transform="rotate(${i * 60})"/>`).join("");
const plain = Array.from({ length: 6 }, (_, i) => `<ellipse cy="-40" rx="13" ry="26" fill="#a3b678" stroke="#76884c" stroke-width="4" transform="rotate(${i * 60})"/>`).join("");
/** a: petals, b: nectar, c: pollen. Fits wind (0 0 1) or animals (1 1 0). */
export const fits = ([a, b, d]: number[]): "wind" | "tier" | "" => (!a && !b && d ? "wind" : a && b && !d ? "tier" : "");
export const build: Picture = {
	label: "Eine Blüte von oben, deren Kronblätter, Nektar und Pollen sich verändern lassen",
	art: `<rect width="800" height="400" fill="#e3efe0"/>${at(240, 208, `${when("a0", plain)}${when("a1", bright)}<circle r="30" fill="#a9cf7f" stroke="#4d7f35" stroke-width="5"/>${when("b1", '<path d="M0-22C-12-4-16 2-16 8A16 16 0 0 0 16 8C16 2 12-4 0-22Z" fill="#f0a52a" stroke="#a86f10" stroke-width="4"/>', "drop-in")}`, 1.25)}
	${when("c0", [[170, 130], [310, 140], [180, 290], [304, 286]].map(([x, y]) => at(x, y, grain, 0.9)).join(""))}${when("c1", specks(64, 30, 430, 30, 340))}
	${when("a0+b0+c1", `${at(620, 170, '<path d="M-110-30H40Q76-30 76-62T34-84M-110 10H90Q126 10 126 44T84 66M-70 48H20" fill="none" stroke="#7d9fb8" stroke-width="15" stroke-linecap="round"/>')}${label(620, 330, "passt zum Wind", card, BLUE, 40)}`, "drop-in")}${when("a1+b1+c0", `${at(620, 180, `<g class="flutter">${bee()}</g>`, 4)}${label(620, 330, "passt zur Biene", card, GREEN, 40)}`, "drop-in")}${when("a0+b0+c0 a0+b1+c0 a0+b1+c1 a1+b0+c0 a1+b0+c1 a1+b1+c1", label(620, 330, "noch nicht passend", card, INK, 38))}`,
};
const hanging = (x: number, y: number, s: number): string => at(x, y, cherry, s);
export const orchard: Picture = {
	label: "Zwei Kirschzweige: links mit Bienen und vielen Kirschen, rechts ohne Bienen und fast ohne Kirschen",
	art: `<rect width="800" height="400" fill="#dff0f7"/><path d="M400 0V400" stroke="#fff" stroke-width="12"/><path d="M10 120Q200 90 386 130M414 130Q600 90 790 120" fill="none" stroke="#7a5636" stroke-width="17" stroke-linecap="round"/>${[60, 150, 260, 340, 460, 560, 660, 750].map((x, i) => at(x, 112, leaf(60, 24, i % 2 ? "#5fa84e" : "#6fae5f"), 1, i % 2 ? 150 : 28)).join("")}
	${hanging(76, 232, 0.42)}${hanging(150, 222, 0.42)}${hanging(236, 224, 0.42)}${hanging(318, 236, 0.42)}${hanging(520, 230, 0.42)}${at(112, 50, bee(), 1.5)}${at(300, 60, bee(), 1.5)}
	${label(200, 350, "mit Insekten", card, GREEN, 40)}${label(600, 350, "ohne Insekten", card, RED, 40)}`,
};

/* ---------- 5 two families ---------- */
/** One flower of the sage, seen from the side; s = -1 looks to the left. */
export const lip = (s: number): string => `<g transform="scale(${s} 1)"><path d="M0 0C14-6 26-6 34-4" stroke="#7a5aa8" stroke-width="13" stroke-linecap="round"/><path d="M28-8C34-44 70-48 82-26 66-30 50-22 44-4Z" fill="#6b4fb8" stroke="#4a3488" stroke-width="3"/><path d="M34 0C52-2 74 6 80 22 62 28 42 20 32 6Z" fill="#8a6fd0" stroke="#4a3488" stroke-width="3"/></g>`;
const pod = (x: number, y: number, turn: number): string => at(x, y, '<path d="M0 0Q22-10 82-4" stroke="#6f9a4c" stroke-width="10" stroke-linecap="round" fill="none"/>', 1, turn);
export const families: Picture = {
	label: "Links eine gelb blühende Rapspflanze, rechts ein blauvioletter Wiesen-Salbei",
	art: `<rect width="800" height="400" fill="#e9f2dd"/><path d="M400 0V400" stroke="#fff" stroke-width="12"/>
	<path d="M250 400V60" stroke="#6fa553" stroke-width="12" stroke-linecap="round"/>${at(250, 330, leaf(84, 30, "#5f9a50"), 1, -64)}${at(250, 292, leaf(84, 30, "#6fae5f"), 1, 60)}${pod(250, 240, -24)}${pod(250, 214, 204)}${pod(250, 190, -28)}${[[250, 44], [208, 76], [292, 76], [226, 116], [276, 112]].map(([x, y]) => at(x, y, rapeTop, 0.29)).join("")}${at(98, 104, `<circle r="84" fill="#fffdf6" stroke="#33415c" stroke-width="5"/><g transform="scale(.68)">${rapeTop}</g>`)}
	<path d="M560 400V40" stroke="#5f8f4a" stroke-width="17"/><path d="M563 400V40" stroke="#86b56a" stroke-width="6"/>${[70, 118, 166, 214].map((y) => at(560, y, `${lip(0.85)}${lip(-0.85)}`)).join("")}${at(560, 330, leaf(92, 32, "#5f9a50"), 1, -72)}${at(560, 330, leaf(92, 32, "#5f9a50"), 1, 72)}${at(716, 160, '<circle r="52" fill="#fffdf6" stroke="#33415c" stroke-width="5"/><rect x="-24" y="-24" width="48" height="48" rx="6" fill="#86b56a" stroke="#4d7f35" stroke-width="6"/>')}
	${when("kreuz", label(110, 222, "über Kreuz", card, BROWN, 36), "drop-in")}${when("schote", `<path d="M318 260V212" stroke="${INK}" stroke-width="4"/>${label(318, 286, "Schote", card, GREEN, 36)}`, "drop-in")}${when("lippe", label(716, 60, "Lippen", card, "#4a3488", 36), "drop-in")}${when("kante", label(690, 246, "vierkantig", card, GREEN, 36), "drop-in")}${when("paar", label(600, 372, "paarweise", card, GREEN, 36), "drop-in")}`,
};
/* ---------- the plan that all seed plants share ---------- */
const beanFlower = `<path d="M0 0C-10-10-12-26 2-34 20-34 24-20 18-6 12 4 4 4 0 0Z" fill="#fffdf6" stroke="#cfc8b8" stroke-width="3"/><ellipse cx="9" cy="-14" rx="5" ry="7" fill="#2a2430"/>`;
const flowering = `<path d="M400 300C396 220 404 150 400 44" fill="none" stroke="#6fae57" stroke-width="15" stroke-linecap="round"/>${[
	[272, 1],
	[222, -1],
	[172, 1],
	[126, -1],
	[84, 1],
]
	.map(([y, side], i) => {
		const size = 74 - i * 7;
		return at(400, y, `<path d="M0 0L${side * 44}-14" stroke="#6fae57" stroke-width="7"/>${at(side * 40, -14, leaf(size, size * 0.42, "#5fa84e"), 1, side * 56)}${at(side * 40, -12, leaf(size, size * 0.42, "#4f9a45"), 1, side * 104)}`);
	})
	.join("")}${at(396, 220, beanFlower, 1.1, -30)}${at(404, 170, beanFlower, 1.1, 34)}${at(394, 122, beanFlower, 1.05, -34)}${at(404, 80, beanFlower, 1, 30)}${at(400, 46, leaf(34, 14, "#8cc76f"))}`;
const rootNet = `<g fill="none" stroke="#fbf3dc" stroke-linecap="round"><path d="M400 296C402 330 396 360 400 396" stroke-width="13"/><path d="M400 312C370 320 340 326 310 352M400 330C430 336 470 340 500 364M400 350C380 360 360 372 350 394M402 306C440 312 460 310 490 324M398 306C360 306 340 306 306 318" stroke-width="6"/></g>`;
export const plantOrgans: Picture = {
	label:
		"Eine ganze Ackerbohne: Wurzel in der Erde, aufrechter Stängel, grüne Laubblätter und weiße Blüten",
	art: `<rect width="800" height="400" fill="#d4ebf2"/>${sun(90, 70, 36)}${at(680, 60, cloud(), 0.7)}<path d="M0 292Q200 280 400 292T800 286V400H0Z" fill="#8a6240"/><path d="M0 292Q200 280 400 292T800 286V300Q600 292 400 306T0 306Z" fill="#7db35f"/>
	${rootNet}${flowering}
	${label(636, 346, "Wurzel", card, BROWN)}<path d="M556 346H508M272 180H390M544 214L488 240M566 104L436 160" stroke="${INK}" stroke-width="4"/>${label(146, 180, "Sprossachse", card, BLUE, 36)}${label(640, 214, "Laubblatt", card, GREEN)}${label(630, 110, "Blüte", card, RED)}`,
};
