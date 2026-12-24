// Pictures of the fifth stop, Belfast: a or an at the harbour, one and many,
// little words for people and things, and the first sentence trains.
import { figure } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	glow,
	INK,
	label,
	PURPLE,
	RED,
	TEAL,
	widthOf,
} from "./ink";
import {
	engine,
	light,
	stand,
	station,
	still,
	TRACK,
	train,
} from "./trains";
import { at, type Picture, when } from "./picture";
import {
	indoor,
	outdoor,
	tree,
	book,
	text,
	shine,
	dog,
	umbrella,
	bike,
} from "./props";
/* ---------- a or an? ---------- */
const appleBig = `<path d="M0-44C-30-56-40-20-24-4-14 6-4 0 0 0 4 0 14 6 24-4 40-20 30-56 0-44Z" fill="#d2423a"/><path d="M0-44C0-54 4-60 10-64" stroke="#5c4632" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M4-54c12-12 22-8 26-4-8 10-18 10-26 4Z" fill="#5fa84c"/>`;
const jumper = `<path d="M-34-104L-14-112Q0-98 14-112L34-104 66-40 44-30 34-56V0H-34V-56L-44-30-66-40Z" fill="#2f66b0" stroke="#234f8c" stroke-width="4" stroke-linejoin="round"/><path d="M-14-112L0-90 14-112Z" fill="#fff"/><path d="M8-76h16v12q0 7-8 11-8-4-8-11Z" fill="#f2c14a"/>`;
const THINGS: [word: string, sound: string, art: string][] = [
	["apple", "/æ/", at(0, 0, appleBig, 1.7)],
	["book", "/b/", at(0, 0, book("#d9513f", 90, 112))],
	["umbrella", "/ʌ/", at(0, 14, umbrella("#d94f70"), 0.92)],
	["uniform", "/j/", jumper],
];
const FITS = "a1+b0 a0+b1 a1+b2 a0+b3";
const CLASH = "a0+b0 a1+b1 a0+b2 a1+b3";
export const craneArticle: Picture = {
	label:
		"Hafen von Belfast: ein gelber Kran hebt Apfel, Buch, Regenschirm oder Schuluniform; auf dem Schild davor steht a oder an, daneben der erste Laut und eine Ampel",
	art: `${outdoor("#bfe3f2", "#f4f8e2", "#a9c7a0", "#9fb0b8")}<path d="M0 330Q50 318 100 330T200 330 300 330 400 330 500 330 600 330 700 330 800 330V400H0Z" fill="#3f93b8"/><path d="M0 386H800V400H0Z" fill="#54606f"/>
	<path d="M70 392V52M730 392V52" stroke="#e0a800" stroke-width="26"/><path d="M36 26H764V66H36Z" fill="#f2c02e"/><path d="M60 46H740" stroke="#a87d00" stroke-width="6" stroke-dasharray="16 14"/><path d="M430 26H530V74H430Z" fill="#33415c"/>
	<g class="sway" style="transform-origin:480px 70px"><path d="M480 72V126" stroke="#33415c" stroke-width="7"/><path d="M410 272V134L480 122 550 134V272" fill="none" stroke="#33415c" stroke-width="5"/><path d="M384 268H576V284H384Z" fill="#a8733f"/>${THINGS.map(([, , art], i) => when(`b${i}`, at(480, 266, art), "drop-in")).join("")}</g>
	${["a", "an"].map((article, i) => when(`a${i}`, at(212, 214, `<path d="M0 60V170" stroke="#8a5a3a" stroke-width="12"/><rect x="-86" y="-64" width="172" height="128" rx="16" fill="#fffdf6" stroke="#8a5a3a" stroke-width="7"/>${text(article, 104, BLUE)}`), "drop-in")).join("")}
	${THINGS.map(([word, sound], i) => when(`b${i}`, `${label(480, 344, word, "#fffdf6", INK, 54)}${at(646, 128, text(sound, 64, RED))}`, "drop-in")).join("")}
	${at(662, 250, `<rect x="-36" y="-62" width="72" height="124" rx="26" fill="#2b2f3f"/><circle cy="-28" r="22" fill="#5b2a2a"/><circle cy="28" r="22" fill="#25452e"/>${when(CLASH, `<circle cy="-28" r="22" fill="#ff5a4a"/><path d="M-9-37L9-19M9-37L-9-19" stroke="#fff" stroke-width="5"/>`)}${when(FITS, `<circle cy="28" r="22" fill="#54d078"/><path d="M-9 28l6 8 12-14" fill="none" stroke="#fff" stroke-width="5"/>`)}`)}`,
};

/* ---------- one and many ---------- */
const mouse = `<ellipse cy="-18" rx="34" ry="18" fill="#9a94a6"/><circle cx="-32" cy="-26" r="14" fill="#9a94a6"/><circle cx="-28" cy="-42" r="11" fill="#c9a6b4"/><circle cx="-38" cy="-26" r="3" fill="${INK}"/><circle cx="-46" cy="-21" r="4" fill="#d96a86"/><path d="M32-14Q62-8 64-34" fill="none" stroke="#c9a6b4" stroke-width="5" stroke-linecap="round"/>`;
const sheep = `<path d="M-26 0V-22M-8 0V-22M14 0V-22M30 0V-22" stroke="#3a3540" stroke-width="7"/><g fill="#fdfaf0"><circle cx="-24" cy="-40" r="20"/><circle cx="0" cy="-48" r="24"/><circle cx="26" cy="-42" r="21"/><circle cx="4" cy="-30" r="22"/></g><ellipse cx="-44" cy="-50" rx="15" ry="19" fill="#3a3540"/><circle cx="-48" cy="-54" r="3.500" fill="#fff"/>`;
const pair = (looks: string, one: string, many: string, left: string, right: string): string =>
	when(looks, `${left}${right}${label(200, 64, one, "#fffdf6", BLUE, 48)}${label(590, 64, many, "#fffdf6", RED, 48)}`, "drop-in");
export const farm: Picture = {
	label:
		"Stadtbauernhof: links steht ein Mensch oder Tier allein, rechts stehen mehrere, darüber Einzahl und Mehrzahl",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#9cc87e")}<path d="M396 0V400" stroke="#fff" stroke-width="8" stroke-dasharray="16 14"/>
	${pair("0", "one dog", "two dogs", at(200, 350, dog()), `${at(500, 330, dog())}${at(650, 372, dog({ fur: "#d9b48a", dark: "#b98c5c", ears: "up" }))}`)}
	${pair("1", "one man", "two men", at(200, 384, figure("green", { mood: "happy" }), 1.16), `${at(530, 384, figure("evans", { mood: "happy" }), 1.16)}${at(660, 384, figure("paul", { mood: "happy" }), 1.16)}`)}
	${pair("2", "one woman", "two women", at(200, 384, figure("patel", { mood: "happy" }), 1.16), `${at(530, 384, figure("sarah", { mood: "happy" }), 1.16)}${at(660, 384, figure("helen", { mood: "happy" }), 1.16)}`)}
	${pair("3", "one child", "three children", at(200, 380, figure("ruby", { mood: "happy", right: [46, -140, 52, -188] })), `${at(480, 380, figure("owen", { mood: "happy" }))}${at(590, 380, figure("ruby", { mood: "happy" }))}${at(700, 380, figure("zara", { mood: "happy" }))}`)}
	${pair("4", "one mouse", "four mice", at(200, 330, mouse, 1.5), [[500, 260], [680, 280], [540, 366], [700, 380]].map(([x, y]) => at(x, y, mouse)).join(""))}
	${pair("5", "one sheep", "three sheep", at(210, 340, sheep, 1.6), [[490, 270], [690, 280], [590, 378]].map(([x, y]) => at(x, y, sheep, 1.1)).join(""))}`,
};
export const PICNIC = {
	men: [116, 196],
	women: [310, 196],
	food: [250, 344],
	children: [600, 284],
	sheep: [640, 92],
} as const;
const loaf = `<path d="M-52 0C-66-20-58-46-34-48H34C58-46 66-20 52 0Z" fill="#c98545"/><path d="M-30-42l10 18M-4-44l10 18M22-44l10 18" stroke="#f0c892" stroke-width="6" stroke-linecap="round"/>`;
const wedge = `<path d="M-44 0V-26L34-46C44-38 46-18 44 0Z" fill="#f7c948"/><circle cx="-14" cy="-12" r="6" fill="#dba528"/><circle cx="16" cy="-18" r="7" fill="#dba528"/>`;
export const picnic: Picture = {
	label:
		"Picknick im Park: zwei Männer und drei Frauen auf einer langen Bank, davor eine Decke mit Brot, Käse und Obst, rechts fünf Kinder mit rotem Ball, hinten Schafe hinter einem Zaun",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#8cc07a")}<path d="M0 220H800V400H0Z" fill="#8cc07a"/>${[[540, 118], [642, 104], [746, 122]].map(([x, y]) => at(x, y, sheep, 0.9)).join("")}<path d="M456 112H800V122H456ZM456 142H800V152H456Z" fill="#d9b27a"/><path d="${Array.from({ length: 9 }, (_, i) => `M${460 + i * 42} 98h14v64h-14Z`).join("")}" fill="#e6c28c"/>
	${at(40, 216, tree("#5d9c4e", 1.1))}<path d="M56 182H440V196H56ZM56 152H440V166H56Z" fill="#a8733f"/><path d="M74 196V282M422 196V282" stroke="#6f4a2e" stroke-width="11"/>
	${(["green", "evans", "patel", "sarah", "helen"] as const).map((who, i) => at([84, 148, 238, 310, 382][i], 284, figure(who, { mood: "happy", seated: true }), 0.9)).join("")}
	<path d="M110 326H392L428 392H74Z" fill="#fff"/><path d="M182 326L164 392M252 326V392M322 326L340 392M94 356H410" stroke="#e27d95" stroke-width="13"/>${at(160, 368, loaf, 0.8)}${at(250, 366, wedge, 0.9)}${at(334, 366, `<path d="M-40-22H40L28 0H-28Z" fill="#c98f5a"/><circle cx="-20" cy="-28" r="13" fill="#d2423a"/><circle cx="6" cy="-32" r="13" fill="#5fa84c"/><path d="M14-26Q34-24 42-46" fill="none" stroke="#f2c02e" stroke-width="11" stroke-linecap="round"/>`)}
	${(["ruby", "owen", "zara", "tim", "holly"] as const).map((who, i) => at([488, 560, 640, 712, 768][i], [350, 372, 356, 374, 352][i], figure(who, { mood: "sing", ...(i === 1 ? { right: [46, -140, 52, -188] as [number, number, number, number] } : {}) }), 0.72)).join("")}<g class="bounce">${at(604, 212, `<circle r="17" fill="${RED}"/><path d="M-17 0Q0-10 17 0" fill="none" stroke="#fff" stroke-width="4"/>`)}</g>`,
};

/* ---------- little words for people and things ---------- */
export const CREW = {
	emma: [118, 268],
	ben: [252, 268],
	bike: [404, 330],
	leo: [628, 268],
} as const;
const sign = (looks: string, value: string, x: number, colour: string): string =>
	when(looks, at(x, 72, `<path d="M-18 44L0 74 18 44Z" fill="${colour}"/><rect x="${-widthOf(value, 72) / 2}" y="-50" width="${widthOf(value, 72)}" height="98" rx="18" fill="${colour}"/>${text(value, 72, "#fff")}`), "drop-in");
export const whoIsIt: Picture = {
	label:
		"Vor der Schule stehen Emma, Ben, ein blaues Fahrrad und Leo; ein Schild über ihnen zeigt das passende kurze Wort: She, He, It, They oder We",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#c9c2b4")}
	${when("1 4", glow(118, 290, 72, 118))}${when("2 4 5", glow(252, 290, 72, 118))}${when("3", glow(404, 340, 128, 84))}${when("5", glow(628, 290, 72, 118))}
	${at(118, 388, figure("emma", { mood: "happy" }), 1.06)}${at(252, 388, figure("ben", { mood: "happy" }), 1.06)}${at(404, 388, bike("#2f66b0"), 1.02)}${when("!5", at(628, 388, figure("leo", { mood: "happy", glance: -4, left: [-54, -124, -84, -140] }), 1.06))}${when("5", at(628, 388, figure("leo", { mood: "sing", left: [-30, -108, -8, -106] }), 1.06))}
	${sign("1", "She", 118, RED)}${sign("2", "He", 252, BLUE)}${sign("3", "It", 404, BROWN)}${sign("4", "They", 185, PURPLE)}${sign("5", "We", 440, GREEN)}
	${when("0", `${at(118, 72, text("?", 80, RED))}${at(252, 72, text("?", 80, BLUE))}${at(404, 72, text("?", 80, BROWN))}`)}${when("5", `<path d="M252 146V130H628V146" fill="none" stroke="${GREEN}" stroke-width="8" stroke-linecap="round"/>`, "drop-in")}${when("4", `<path d="M118 154V142H252V154" fill="none" stroke="${PURPLE}" stroke-width="8" stroke-linecap="round"/>`, "drop-in")}`,
};

/* ---------- lost property ---------- */
export const LOST = {
	bag: [116, 300],
	shoes: [330, 330],
	book: [520, 312],
	ball: [688, 330],
} as const;
const trainer = `<path d="M-34-6C-38-26-32-38-18-38-8-28 8-22 26-18 38-16 38-8 36-6Z" fill="#3f7fc4"/><path d="M-36-6H38V4H-36Z" fill="#fff" stroke="#8b97a5" stroke-width="3"/><path d="M-10-26L-2-16M0-24L8-14" stroke="#fff" stroke-width="4"/>`;
const own = (id: keyof typeof LOST, value: string, x: number, y: number): string =>
	when(id, label(x, y, value), "drop-in");
export const lostBox: Picture = {
	label:
		"Fundsachen auf einem Tisch: Sporttasche, zwei Paar Turnschuhe, ein Buch und ein Ball mit Bissspuren; daneben Leo, zwei Mädchen und ein Hund",
	art: `${indoor("#efe6d3", "#b98a5e", "#8a6038")}<rect x="236" y="14" width="330" height="62" rx="8" fill="${INK}"/>${at(401, 45, text("Lost property", 44, "#fff"))}
	${at(84, 250, figure("leo", { mood: "happy" }), 0.78)}${at(290, 250, figure("maya", { mood: "happy" }), 0.78)}${at(380, 250, figure("zara", { mood: "happy" }), 0.78)}${at(536, 250, figure("holly", { mood: "happy" }), 0.78)}${at(690, 262, dog(), 0.86)}
	<path d="M0 262H800V400H0Z" fill="#d9a066"/><path d="M0 262H800V274H0Z" fill="#b97f45"/>
	${at(116, 338, `<path d="M-74-60H74C84-60 84 0 74 0H-74C-84 0-84-60-74-60Z" fill="#2f5fa8"/><path d="M-36-60C-36-96 36-96 36-60" fill="none" stroke="#1d3f73" stroke-width="9"/><path d="M-30-44H30V-14H-30Z" fill="#fff"/><path d="M-20-29H20" stroke="${INK}" stroke-width="5"/>`)}
	${at(292, 330, trainer)}${at(376, 330, trainer)}${at(292, 372, trainer)}${at(376, 372, trainer)}${at(520, 350, book("#2f7d49", 78, 92))}${at(688, 334, `<circle r="26" fill="#e2762c"/><path d="M-26 0Q0-16 26 0M10-20l6 8 6-6 4 10" fill="none" stroke="#fff" stroke-width="5"/>`)}
	${own("bag", "Leo’s bag", 116, 376)}${own("shoes", "the girls’ shoes", 296, 232)}${own("book", "Holly’s book", 560, 376)}${own("ball", "the dog’s ball", 640, 226)}`,
};


/* ---------- questions and answers with a train ---------- */
const dragon = `<path d="M0 0V-92" stroke="#7a5a3a" stroke-width="5"/><path d="M2-92H70V-46H2Z" fill="#fff"/><path d="M2-69H70V-46H2Z" fill="#3a9a4c"/><path d="M14-58C22-80 40-84 58-74L48-68 56-54H18Z" fill="#c9372c"/>`;

const toBeTrain = train(
	{
		yes: { colour: TEAL, says: { 2: "Yes," } },
		he: { colour: BLUE, says: { 0: "He", 1: "he", 2: "he" } },
		is: { colour: PURPLE, says: { 0: "is", 1: "Is", 2: "is." } },
		from: { colour: BROWN, says: { 0: "from Wales.", 1: "from Wales?" } },
	},
	["he is from", "is he from", "yes he is"],
);
export const toBe: Picture = {
	label:
		"Bahnhof in Belfast mit Satz-Zug: He und is tauschen die Plätze, aus der Aussage wird eine Frage, danach folgt die Kurzantwort",
	art: `${station}${stand("mia", 190, { right: [46, -108, 66, -126] })}${stand("owen", 560, { right: [46, -108, 52, -128], holds: at(54, -104, dragon, 0.8) })}${when("1", at(300, 110, text("?", 110, RED)), "drop-in")}${when("2", at(300, 120, `<path d="M-32 0L-8 26 36-30" fill="none" stroke="${GREEN}" stroke-width="16" stroke-linecap="round"/>`), "drop-in")}${toBeTrain.art}`,
};

const satchel = (colour: string): string =>
	`<path d="M-26-56C-26-76 26-76 26-56L32 0H-32Z" fill="${colour}"/><path d="M-12-66C-12-82 12-82 12-66" fill="none" stroke="#5c2a2a" stroke-width="6"/><rect x="-18" y="-32" width="36" height="24" rx="6" fill="#fff" opacity=".55"/>`;
export const haveGot: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Ben spricht über sich oder über Ruby mit ihrer roten Schultasche; das Signal zeigt, ob have got oder has got passt",
	art: `${station}${when("a0", at(200, 160, shine(120)))}${when("a1", at(580, 170, shine(120)))}${at(270, 246, satchel("#c9372c"), 0.8)}${at(650, 246, satchel("#c9372c"), 0.8)}${when("a0", stand("ben", 200, { left: [-46, -104, -6, -104] }))}${when("a1", stand("ben", 200, { right: [54, -114, 92, -118] }))}${at(580, 246, figure("ruby", { mood: "happy" }), 0.72)}${light("a0+b0 a1+b1", "a0+b1 a1+b0")}${at(4, TRACK, engine)}${when("a0", still("I", 160, BLUE), "drop-in")}${when("a1", still("She", 170, BLUE), "drop-in")}${when("b0", still("have got", 336, PURPLE), "drop-in")}${when("b1", still("has got", 332, PURPLE), "drop-in")}${still("a red bag.", 580, BROWN)}`,
};

