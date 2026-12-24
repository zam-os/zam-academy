// Pictures of the second stop, Bristol: Hannah's family, Tom's garden, a day
// with Sophie, numbers and prices, the market and the fridge.
import { figure, type Who } from "../people";
import {
	BLUE,
	GREEN,
	INK,
	label,
	PURPLE,
	plate,
	RED,
	widthOf,
} from "./ink";
import { at, type Picture, when } from "./picture";
import {
	indoor,
	outdoor,
	sun,
	tree,
	table,
	pane,
	clock,
	book,
	openBook,
	pencil,
	box,
	text,
	dog,
	catSitting,
	bike,
	house,
} from "./props";
/* ---------- Hannah's house ---------- */
/** The middle of every room, for finds and commands. */
export const ROOMS = {
	hannah: [278, 180],
	lucy: [414, 180],
	tim: [551, 180],
	sarah: [370, 316],
	paul: [534, 316],
	green: [98, 330],
} as const;
const roomBox = (x: number, y: number, w: number, h: number, wall: string, inside: string, lit: string): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/>${inside}${when(lit.split(" ").map((look) => `!${look}`).join("+"), `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2b2b52" opacity=".72"/>`)}`;
const smallBed = (colour: string): string =>
	`<path d="M-36-22H36V-8H-36Z" fill="${colour}"/><path d="M-38-38V0M38-26V0" stroke="#5c4632" stroke-width="6"/><rect x="-34" y="-32" width="24" height="12" rx="5" fill="#fff"/>`;
const waving = (who: Who, x: number, y: number): string =>
	at(x, y, figure(who, { mood: "happy", right: [44, -122, 60, -160] }), 0.52);
export const openHouse: Picture = {
	label:
		"Aufgeschnittenes Doppelhaus in Bristol: oben drei Kinderzimmer, unten Flur, Wohnzimmer und Küche; nebenan wohnt ein Nachbar mit seinem Hund",
	art: `${outdoor("#b9def0", "#f3f7e6", "#b5d79c", "#79b768")}
	<path d="M20 392V118H204V392Z" fill="#c98c6e"/><path d="M10 122L112 34H206V122Z" fill="#7a6a72"/><path d="M40 156h50v54H40ZM126 156h50v54h-50Z" fill="#d5ecf3" stroke="#fff" stroke-width="6"/><path d="M66 392V268h64V392Z" fill="#33506b"/><circle cx="120" cy="334" r="4" fill="#f0c64a"/>
	<path d="M204 392V118H626V392Z" fill="#b96f52"/><path d="M204 122V34H512L640 122Z" fill="#8f5a4c"/><path d="M430 30h40v40h-40Z" fill="#7a4638"/>
	${roomBox(214, 124, 128, 112, "#cfeaf2", at(296, 234, smallBed("#3f9aa8")), "hannah")}
	${roomBox(350, 124, 128, 112, "#f3d9e4", at(432, 234, smallBed("#8f5aa8")), "lucy")}
	${roomBox(486, 124, 130, 112, "#dfeecb", at(570, 234, smallBed("#e07a3a")), "tim")}
	<rect x="214" y="246" width="72" height="140" fill="#eadbc2"/><path d="M232 386V290h36V386Z" fill="#2f6f8f"/><circle cx="260" cy="340" r="4" fill="#f0c64a"/>
	${roomBox(294, 246, 152, 140, "#d8e2f2", `<path d="M306 344h70v34h-70Z" fill="#c43a49"/><path d="M298 328h16v50h-16ZM368 328h16v50h-16Z" fill="#9c2a38"/><rect x="402" y="300" width="36" height="28" rx="4" fill="${INK}"/><path d="M406 334h28v44h-28Z" fill="#8a5a3a"/>`, "sarah")}
	${roomBox(454, 246, 162, 140, "#fff0d0", `<path d="M462 336h48v48h-48Z" fill="#9fb8c9"/><circle cx="476" cy="332" r="8" fill="${INK}"/><circle cx="498" cy="332" r="8" fill="${INK}"/>${at(578, 384, table(70, "#c98a55", 48))}`, "paul")}
	${when("hannah", waving("hannah", 252, 234), "drop-in")}${when("lucy", waving("lucy", 388, 234), "drop-in")}${when("tim", at(524, 234, figure("tim", { mood: "sing", right: [44, -122, 60, -160] }), 0.44), "drop-in")}${when("sarah", waving("sarah", 392, 384), "drop-in")}${when("paul", waving("paul", 536, 384), "drop-in")}
	${when("green", `${at(98, 392, figure("green", { mood: "happy", right: [44, -122, 60, -160] }), 0.62)}${at(176, 392, dog({ fur: "#8d8478", dark: "#6b645a" }), 0.5)}`, "drop-in")}
	${at(720, 384, tree("#6aa65a", 1.15))}`,
};

/* ---------- Tom's home and garden ---------- */
export const TOM = {
	house: [120, 190],
	dog: [150, 336],
	sofa: [338, 290],
	bike: [474, 318],
	tree: [612, 140],
	box: [724, 346],
} as const;
const cat = catSitting("#2f2b38", "#47425a");
const sofa = `<path d="M-84-92C-84-108 84-108 84-92V-30H-84Z" fill="#3f8f8a"/><path d="M-100-66H-76V-14H-100ZM76-66H100V-14H76Z" fill="#2c6f6b"/><path d="M-78-46H78V-26H-78Z" fill="#5fb0aa"/><path d="M-88-14V0M88-14V0" stroke="#5c4632" stroke-width="9"/>`;
const here = (looks: string, value: string): string =>
	when(looks, label(352, 42, value, INK, "#fff", 46), "drop-in");
export const tomsGarden: Picture = {
	label:
		"Toms Garten: links das Haus hinter einem Zaun, davor ein brauner Hund, auf der Terrasse ein Sofa, daneben Fahrrad, großer Baum und Pappkarton; eine kleine schwarze Katze sitzt jedes Mal woanders",
	art: `${outdoor("#a9dbef", "#f4f8e2", "#a9d38e", "#7cbb66")}<path d="M0 286H800V400H0Z" fill="#7cbb66"/>
	${at(120, 290, house("#f2d7a0", "#a94f43"), 1.5)}<path d="M4 262H244V272H4ZM4 286H244V296H4Z" fill="#d9b27a"/><path d="${Array.from({ length: 9 }, (_, i) => `M${8 + i * 28} 252l8-8 8 8v54h-16Z`).join("")}" fill="#e6c28c"/>
	${when("3", at(624, 336, cat, 1.16), "drop-in")}${at(612, 332, tree("#5d9c4e", 1.42))}
	<path d="M250 340L286 312H424L432 340 440 368H236Z" fill="#cfc4ad"/><path d="M262 340H434M318 312L300 368M380 312L388 368" stroke="#b3a68c" stroke-width="3"/>
	${when("2", at(338, 356, cat, 0.4), "drop-in")}${at(338, 352, sofa)}${when("1", at(338, 316, cat, 0.72), "drop-in")}
	${at(476, 372, bike("#2f66b0"), 0.98)}${at(140, 392, dog({ fur: "#8a5230", dark: "#6b3d22" }))}
	${when("4", at(640, 392, cat, 0.66), "drop-in")}${when("5", at(724, 336, cat, 0.72), "drop-in")}${at(724, 392, box(100, 74))}
	${here("0", "Where’s the cat?")}${here("1", "on the sofa")}${here("2", "under the sofa")}${here("3", "behind the tree")}${here("4+!quiz", "next to the box")}${here("5", "into the box")}`,
};

/* ---------- Sophie's day ---------- */
const toast = `<path d="M-26 0V-34C-36-46-22-58 0-58S36-46 26-34V0Z" fill="#e0a45c" stroke="#a9713a" stroke-width="4"/>`;
const plateOf = (inside: string): string =>
	`<ellipse rx="52" ry="12" fill="#fff" stroke="#c9d3dc" stroke-width="4"/>${inside}`;
const bed = `<path d="M-150-54H150V-14H-150Z" fill="#7a5a86"/><path d="M-160-120H-144V0H-160ZM144-84H160V0H144Z" fill="#5c4632"/><rect x="60" y="-88" width="84" height="38" rx="16" fill="#fff"/><path d="M-146-74C-80-96 0-92 66-78V-40H-146Z" fill="#8f7cc8"/>`;
const honey = `<path d="M-18 0V-34H18V0Z" fill="#f2a92e"/><rect x="-20" y="-44" width="40" height="12" rx="4" fill="#fffdf5"/><path d="M-12-24H12V-10H-12Z" fill="#fffdf5"/>`;
const glass = `<path d="M-13-44H13L10 0H-10Z" fill="#cfeaf6" stroke="#8fb8cc" stroke-width="3"/><path d="M-12-30H12L10 0H-10Z" fill="#8fcbe6"/>`;
const sandwich = `<path d="M-36 0L0-34 36 0Z" fill="#f3dcae" stroke="#c98545" stroke-width="4" stroke-linejoin="round"/><path d="M-30-6H30" stroke="#5fa84c" stroke-width="6"/><path d="M-26-12H26" stroke="#f7c948" stroke-width="6"/>`;
const appleOne = `<circle r="17" fill="#d2423a"/><path d="M0-15q2-10 9-12" stroke="#5c4632" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-6" cy="-5" r="4" fill="#fff" opacity=".6"/>`;
const meal = `<ellipse cy="0" rx="42" ry="11" fill="#fff" stroke="#c9d3dc" stroke-width="3"/><path d="M-24-3C-20-24 20-24 24-3Z" fill="#c98545"/><circle cx="14" cy="-14" r="7" fill="#5fa84c"/>`;
const does = (looks: string, words: string): string =>
	when(looks, label(430, 48, words, INK, "#fff", 46), "drop-in");
const hour = (looks: string, h: number, m: number): string => when(looks, at(82, 84, clock(h, m, 54)));
export const sophiesDay: Picture = {
	label:
		"Ein Schultag von Sophie in York mit Uhr: aufstehen, Toast mit Honig, Käsebrot und Obst in der Schule, Hausaufgaben mit wartendem Hund, warmes Abendessen mit der Familie",
	art: `${when("0", `${indoor("#dcd6f0", "#b98a5e", "#8a6038")}${at(590, 40, `${pane(170, 130, "#cfeaf4")}${sun(44, 84, 18)}`)}${at(560, 392, bed, 1.2)}${at(270, 392, figure("sophie", { mood: "sing", left: [-46, -146, -56, -196], right: [46, -146, 56, -196] }), 1.1)}`)}
	${when("1", `${indoor("#f6e6c8", "#b98555")}${at(570, 40, `${pane(170, 130, "#cfeaf4")}${sun(120, 40, 18)}`)}${at(400, 386, figure("sophie", { mood: "happy", left: [-46, -104, -22, -98], right: [46, -104, 26, -98] }), 1.15)}${at(400, 396, table(420, "#d9a066", 108))}${at(286, 290, honey)}${at(500, 288, plateOf(`${at(-16, 0, toast, 0.8, -8)}${at(16, 0, toast, 0.8, 10)}`))}`)}
	${when("2", `${indoor("#dfeee4", "#b9a58c", "#8d7a62")}${at(290, 386, figure("sophie", { mood: "happy", left: [-46, -104, -22, -98], right: [46, -104, 26, -98] }), 1.1)}${at(580, 386, figure("owen", { mood: "happy" }), 1.1)}${at(430, 396, table(560, "#d9a066", 108))}${at(366, 288, sandwich)}${at(440, 272, appleOne)}${at(500, 288, glass)}`)}
	${when("3", `${indoor("#e2dcf0", "#a4795a", "#75523a")}${at(300, 392, figure("sophie", { mood: "think", left: [-46, -104, -20, -98], right: [50, -108, 34, -100] }), 1.24)}${at(330, 396, table(360, "#c98a55", 108))}${at(290, 294, openBook(104))}${at(376, 250, pencil(76), 1, -34)}${at(640, 392, dog({ fur: "#d9b48a", dark: "#b98c5c", ears: "up" }), 1.1)}<path d="M690 290q26-6 24 26" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>`)}
	${when("4", `${indoor("#f0d9bf", "#a4795a", "#75523a")}${at(590, 40, `${pane(170, 130, "#f2a468")}${sun(130, 96, 18)}`)}${at(240, 386, figure("sarah", { mood: "happy" }), 1.12)}${at(400, 386, figure("sophie", { mood: "sing" }), 1.08)}${at(560, 386, figure("paul", { mood: "happy" }), 1.12)}${at(400, 396, table(560, "#d9a066", 108))}${at(240, 288, meal)}${at(400, 288, meal)}${at(560, 288, meal)}`)}
	${hour("0", 7, 0)}${hour("1", 7, 20)}${hour("2", 12, 30)}${hour("3", 4, 0)}${hour("4", 6, 0)}
	${does("0", "get up")}${does("1", "have breakfast")}${does("2", "have lunch")}${does("3", "do my homework")}${does("4", "have dinner")}`,
};

/* ---------- the number machine ---------- */
export const TENS = ["twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
export const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const word = (x: number, anchor: string, value: string, colour: string): string =>
	`<text x="${x}" y="336" text-anchor="${anchor}" font-size="82" font-weight="700" fill="${colour}">${value}</text>`;
const roll = (x: number): string =>
	`<rect x="${x - 62}" y="44" width="124" height="172" rx="16" fill="#fffdf6" stroke="#33415c" stroke-width="8"/><path d="M${x - 58} 74H${x + 58}M${x - 58} 186H${x + 58}" stroke="#d8d2c0" stroke-width="5"/>`;
export const numberMachine: Picture = {
	label:
		"Zahlenmaschine mit zwei Rollen für Zehner und Einer; darunter steht die Zahl in englischen Worten mit Bindestrich",
	art: `<rect width="800" height="400" fill="#dbe8f1"/><path d="M0 368H800V400H0Z" fill="#b98a5e"/><rect x="230" y="18" width="340" height="224" rx="26" fill="#2f66b0"/><circle cx="252" cy="40" r="6" fill="#cfe2fa"/><circle cx="548" cy="40" r="6" fill="#cfe2fa"/>${roll(326)}${roll(474)}
	<path d="M570 130H610V84" fill="none" stroke="#54606f" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="610" cy="76" r="15" fill="${RED}"/>
	${at(118, 372, figure("mia", { mood: "happy", glance: 4, right: [52, -122, 80, -150] }))}${at(700, 372, figure("leo", { mood: "happy", glance: -4, left: [-52, -128, -82, -188] }))}
	<rect x="60" y="262" width="680" height="96" rx="14" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/>
	${TENS.map((_, i) => when(`t${i}`, `${at(326, 130, text(`${i + 2}`, 120, BLUE))}`, "quick")).join("")}${TENS.map((value, i) => `${when(`t${i}+!o0`, word(410, "end", value, BLUE), "quick")}${when(`t${i}+o0`, word(400, "middle", value, BLUE), "quick")}`).join("")}
	${ONES.map((value, i) => when(`o${i}`, `${at(474, 130, text(`${i}`, 120, "#a14a1c"))}${value ? word(412, "start", "-", INK) : ""}${word(442, "start", value, "#a14a1c")}`, "quick")).join("")}
	${when("quiz", `<rect x="60" y="262" width="680" height="96" rx="14" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/>${at(400, 310, text("?", 84, INK))}`)}`,
};

/* ---------- the school shop ---------- */
export const GOODS = {
	exercise: [150, 118],
	pencilcase: [400, 118],
	ruler: [650, 118],
	pencils: [150, 296],
	backpack: [400, 296],
	dictionary: [650, 296],
} as const;
const price = (id: keyof typeof GOODS, value: string): string =>
	at(GOODS[id][0], GOODS[id][1] + 46, plate(widthOf(value) + 6, value, "#ffe27a"));
export const schoolShop: Picture = {
	label:
		"Regal im Schulladen mit Preisschildern: Heft, Federmäppchen, Lineal, Buntstifte, Rucksack und Wörterbuch",
	art: `<rect width="800" height="400" fill="#efe0c6"/><path d="M20 190H780V206H20ZM20 372H780V388H20Z" fill="#a8733f"/>
	${at(150, 128, book("#2f9a4c", 84, 96))}${at(400, 126, `<rect x="-84" y="-54" width="168" height="54" rx="24" fill="#c43a49"/><path d="M-70-34H60" stroke="#fff" stroke-width="6"/><circle cx="66" cy="-34" r="7" fill="#ffd35c"/>`)}${at(650, 100, `<rect x="-96" y="-17" width="192" height="34" rx="4" fill="#f5d57c" stroke="#b98a22" stroke-width="4"/><path d="${Array.from({ length: 11 }, (_, i) => `M${-80 + i * 16}-15V${i % 2 ? -4 : 2}`).join("")}" stroke="#7a5a16" stroke-width="3"/>`)}
	${at(150, 308, `${["#d2423a", "#f2b632", "#2f9a4c", "#2f66b0", "#8f5aa8"].map((colour, i) => at(-44 + i * 22, 0, `<path d="M-8 0V-64L0-84 8-64V0Z" fill="${colour}"/><path d="M-8-64L0-84 8-64Z" fill="#f6d9b0"/>`)).join("")}`)}${at(400, 310, `<path d="M-46-70C-46-104 46-104 46-70L56 0H-56Z" fill="#3f7fc4"/><path d="M-18-90C-18-112 18-112 18-90" fill="none" stroke="#2d639e" stroke-width="8"/><rect x="-34" y="-46" width="68" height="36" rx="8" fill="#2d639e"/>`)}${at(650, 308, book("#74408f", 100, 92))}
	${price("exercise", "85p")}${price("pencilcase", "£6")}${price("ruler", "90p")}${price("pencils", "£4 50p")}${price("backpack", "£28")}${price("dictionary", "£12")}`,
};

/* ---------- at the market ---------- */
const egg = `<path d="M0-22C16-22 18 14 0 14S-16-22 0-22Z" fill="#f6e2c4" stroke="#d9b98c" stroke-width="3"/>`;
const milk = `<path d="M-22-64H22V0H-22Z" fill="#fff" stroke="#9fc3dc" stroke-width="4"/><path d="M-22-64L-10-86H10L22-64Z" fill="#cfe4f2" stroke="#9fc3dc" stroke-width="4"/><path d="M-22-36H22V-14H-22Z" fill="#3f7fc4"/>`;
const cheese = `<path d="M-52 0V-30L40-54C52-44 54-20 52 0Z" fill="#f7c948"/><path d="M-52-30L40-54 52-30Z" fill="#ffe08a"/><circle cx="-20" cy="-12" r="7" fill="#dba528"/><circle cx="14" cy="-18" r="9" fill="#dba528"/><circle cx="36" cy="-8" r="5" fill="#dba528"/>`;
const loaf = `<path d="M-52 0C-66-20-58-46-34-48H34C58-46 66-20 52 0Z" fill="#c98545"/><path d="M-30-42l10 18M-4-44l10 18M22-44l10 18" stroke="#f0c892" stroke-width="6" stroke-linecap="round"/>`;
export const STALL = {
	apples: [130, 262],
	eggs: [276, 264],
	milk: [408, 250],
	cheese: [540, 262],
	bread: [682, 262],
} as const;
const count = (id: keyof typeof STALL, value: string, colour: string): string =>
	when(id, at(STALL[id][0], 168, `<rect x="-62" y="-32" width="124" height="60" rx="14" fill="${colour}"/>${text(value, 42, "#fff")}`), "drop-in");
export const market: Picture = {
	label:
		"Marktstand mit Äpfeln, Eiern, Milch, Käse und Brot unter einer gestreiften Markise",
	art: `${outdoor("#bfe3f2", "#fbf5de", "#d9ccb4", "#c9bca4")}
	<path d="M56 110V392M744 110V392" stroke="#8a5a3a" stroke-width="14"/><path d="M30 40H770L800 112H0Z" fill="#fff"/><path d="${Array.from({ length: 6 }, (_, i) => `M${30 + i * 123.3} 40H${30 + i * 123.3 + 61.6}L${i * 133.3 + 66.6} 112H${i * 133.3}Z`).join("")}" fill="#d2423a"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 66.6} 110h66.600a33.300 26 0 0 1-66.600 0Z" fill="${i % 2 ? "#fff" : "#d2423a"}"/>`).join("")}
	<path d="M36 294H764V392H36Z" fill="#a8733f"/><path d="M24 280H776V304H24Z" fill="#c98f5a"/>${at(400, 350, text("Bristol Market", 46, "#fff3d6"))}
	${[
		[96, 262],
		[130, 262],
		[164, 262],
	]
		.map(([x, y]) => at(x, y, appleOne))
		.join("")}${at(113, 234, appleOne)}${at(147, 234, appleOne)}${at(130, 206, appleOne)}
	<path d="M214 262H338V280H214Z" fill="#b9a58c"/>${[236, 276, 316].map((x) => at(x, 254, egg)).join("")}${at(408, 280, milk, 0.95)}${at(540, 280, cheese)}${at(682, 280, loaf)}
	${count("apples", "many", GREEN)}${count("eggs", "many", GREEN)}${count("milk", "much", PURPLE)}${count("cheese", "much", PURPLE)}${count("bread", "much", PURPLE)}`,
};


/* ---------- the fridge ---------- */
export const FRIDGE = {
	juice: [122, 106],
	eggs: [274, 112],
	cheese: [122, 226],
	chocolate: [274, 226],
	apple: [470, 236],
	melon: [716, 214],
} as const;
const juice = `<path d="M-15-62H15V0H-15Z" fill="#f08a2c"/><path d="M-9-78H9V-62H-9Z" fill="#fffdf5"/><path d="M-15-44H15V-20H-15Z" fill="#fff" opacity=".85"/>`;
const melon = `<ellipse rx="52" ry="40" fill="#4f9a55"/><path d="M-36-28Q-22 0-36 28M-12-39Q-4 0-12 39M12-39Q20 0 12 39M36-28Q44 0 36 28" fill="none" stroke="#2c6a38" stroke-width="7"/>`;
const amount = (id: keyof typeof FRIDGE, value: string, dy: number, colour: string, dx = 0): string =>
	when(id, label(FRIDGE[id][0] + dx, FRIDGE[id][1] + dy, value, colour, "#fff"), "drop-in");
export const fridge: Picture = {
	label:
		"Offener Kühlschrank mit Orangensaft und Eiern, leerem Käseteller und leerem Schokoladenplatz; Mia hält einen Teller mit einem roten Apfel, weit hinten auf einem Tisch liegt eine große Melone",
	art: `${indoor("#dbe8ec", "#b9a58c", "#8d7a62")}
	<path d="M34 18H366V384H34Z" fill="#fff" stroke="#9fb3c0" stroke-width="7"/><path d="M52 36H348V366H52Z" fill="#dff1f8"/><path d="M52 142H348M52 256H348" stroke="#9fb3c0" stroke-width="8"/><path d="M366 18L420 52V396L366 384Z" fill="#e9eff2" stroke="#9fb3c0" stroke-width="7" stroke-linejoin="round"/>
	${[86, 122, 158].map((x) => at(x, 138, juice)).join("")}${[238, 274, 310].map((x) => at(x, 122, egg)).join("")}
	${at(122, 244, `<ellipse rx="54" ry="12" fill="#fff" stroke="#b9c6ce" stroke-width="4"/><circle cx="-14" cy="-6" r="4" fill="#f7c948"/><circle cx="12" cy="-4" r="3" fill="#f7c948"/>`)}${at(274, 250, `<rect x="-52" y="-44" width="104" height="40" rx="6" fill="none" stroke="#7a3d2a" stroke-width="5" stroke-dasharray="9 8"/><g fill="#7a3d2a"><circle cx="-20" cy="-2" r="4"/><circle cx="8" cy="0" r="3"/><circle cx="26" cy="-3" r="4"/></g>`)}
	${at(110, 356, milk, 0.94)}${at(240, 356, loaf)}
	${at(716, 316, table(150, "#c98a55", 62))}${at(716, 222, melon, 0.78)}
	${at(552, 392, `${when("!melon", figure("mia", { mood: "happy", glance: -4, left: [-52, -104, -72, -110] }))}${when("melon", figure("mia", { mood: "happy", glance: 4, left: [-52, -104, -72, -110], right: [54, -126, 84, -150] }))}`, 1.1)}${at(470, 270, `<ellipse rx="46" ry="11" fill="#fff" stroke="#b9c6ce" stroke-width="4"/>`)}${at(470, 246, appleOne, 1.3)}
	${amount("juice", "some", 60, GREEN)}${amount("eggs", "some", 54, GREEN)}${amount("cheese", "not any", 56, RED)}${amount("chocolate", "no", 58, RED)}${amount("apple", "this", 76, BLUE, -14)}${amount("melon", "that", -76, PURPLE)}`,
};
