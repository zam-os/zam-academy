// Pictures of the first stop: the British Isles, English around us, the
// classroom and the dictionary.
import { figure, head } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	glow,
	INK,
	label,
	line,
	PURPLE,
	RED,
	speech,
	widthOf,
} from "./ink";
import { CITY, isles, nation, NATION_COLOURS } from "./map";
import { at, move, type Picture, when } from "./picture";
import {
	arrow,
	board,
	book,
	clock,
	cross,
	indoor,
	lines,
	openBook,
	plant,
	sheet,
	shine,
	sparrow,
	table,
	text,
	thought,
	tick,
	tree,
} from "./props";

const sea = `<path d="M0 0H800V400H0Z" fill="#8fcbe0"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"><path d="M40 70q9-10 18 0t18 0M690 210q9-10 18 0t18 0M60 372q9-10 18 0t18 0M612 52q9-10 18 0t18 0M196 30q9-10 18 0t18 0"/></g>`;
const PALE = "#e6dfcb";
const pale = {
	england: PALE,
	scotland: PALE,
	wales: PALE,
	northern: PALE,
	ireland: PALE,
};
const [MX, MY] = [250, 6];
const onMap = (city: keyof typeof CITY): [number, number] => [
	Math.round(CITY[city][0] + MX),
	Math.round(CITY[city][1] + MY),
];
/** Where the five capitals lie in the pictures with the map. */
export const CAPITALS = {
	london: onMap("London"),
	edinburgh: onMap("Edinburgh"),
	cardiff: onMap("Cardiff"),
	belfast: onMap("Belfast"),
	dublin: onMap("Dublin"),
};
const pinAt = ([x, y]: [number, number]): string =>
	`<circle cx="${x}" cy="${y}" r="13" fill="#fff"/><circle cx="${x}" cy="${y}" r="9" fill="${RED}"/>`;
const face = (
	who: "maya" | "callum" | "megan" | "conor",
	[x, y]: [number, number],
): string => at(x, y - 6, `<circle r="37" fill="#fffdf5"/>${head(who)}`, 0.92);

export const fourFriends: Picture = {
	label:
		"Landkarte der Britischen Inseln mit fünf Hauptstädten; vier Kinder grüßen aus ihren Städten",
	art: `${sea}${at(
		MX,
		MY,
		`${isles(pale)}${when("maya london gb uk", nation("england"))}${when("callum edinburgh gb uk", nation("scotland"))}${when("megan cardiff gb uk", nation("wales"))}${when("conor belfast uk", nation("northern"))}${when("dublin", nation("ireland"))}`,
	)}
	${Object.values(CAPITALS).map(pinAt).join("")}
	${when("maya", `${face("maya", CAPITALS.london)}${speech(674, 300, "Hello!", -96, 26)}`, "drop-in")}
	${when("callum", `${face("callum", CAPITALS.edinburgh)}${speech(612, 92, "Hi everyone!", -128, 34)}`, "drop-in")}
	${when("megan", `${face("megan", CAPITALS.cardiff)}${speech(196, 346, "Good morning!", 196, -20)}`, "drop-in")}
	${when("conor", `${face("conor", CAPITALS.belfast)}${speech(196, 146, "Hi!", 122, 38)}`, "drop-in")}
	${when("gb", `${label(636, 150, "Great Britain", INK, "#fff", 38)}${arrow(566, 186, 494, 222, INK, 7)}`, "drop-in")}
	${when("uk", `${label(184, 60, "United Kingdom", INK, "#fff", 38)}${arrow(250, 96, 344, 176, INK, 7)}${arrow(356, 70, 412, 96, INK, 7)}`, "drop-in")}`,
};

const dragon = `<path d="M-44 8C-34-14-16-18 0-14L-8-40C8-44 26-32 30-16 42-20 48-30 44-40 58-30 58-12 46-2L52 8 38 10C32 24 14 28 2 22L8 34H-6L-10 20C-22 24-34 18-44 8Z" fill="${RED}"/><path d="M-8-40L4-14 30-16Z" fill="#8f231c"/><circle cx="44" cy="-24" r="3.500" fill="#fff"/><path d="M-44 8l-14-10 2 14Z" fill="${RED}"/>`;
const shamrock = `<path d="M2 6C0 20-6 30-14 38" fill="none" stroke="#1f7040" stroke-width="7" stroke-linecap="round"/><g fill="#2f9a4c"><circle cx="-15" cy="-2" r="14"/><circle cx="15" cy="-2" r="14"/><circle cy="-22" r="14"/><path d="M-10-10H10V8H-10Z"/></g>`;
const coin = (value: string): string =>
	`<circle r="31" fill="#d99a1c"/><circle r="26" fill="#ffd35c"/>${text(value, 46, "#5b3d00")}`;
const loch = `<path d="M-52 22L-18-30 4 0 22-22 54 22Z" fill="#7f7aa8"/><path d="M-27-16L-18-30-8-15-18-10Z" fill="#fff"/><path d="M-60 20H60V34H-60Z" fill="#3f86b8"/><path d="M14 22c0-18 14-18 14 0M34 22c0-12 10-12 10 0M-8 22c-2-20 2-26 12-24" fill="none" stroke="#2c7040" stroke-width="7" stroke-linecap="round"/>`;
const bridge = `<path d="M-60 24H60V36H-60Z" fill="#3f86b8"/><path d="M-62 8H62V17H-62Z" fill="#5a6f8c"/><path d="M-34-30h20V26h-20ZM14-30h20V26H14Z" fill="#d9b27a"/><path d="M-36-30L-24-48-12-30ZM12-30L24-48 36-30Z" fill="#33415c"/><path d="M-14-16H14V-9H-14Z" fill="#5a6f8c"/><path d="M-62 8C-50-8-42-18-34-22M62 8C50-8 42-18 34-22" fill="none" stroke="#5a6f8c" stroke-width="4"/>`;
/** Where the symbols stand on the map, and what stands for each country. */
export const SYMBOLS = {
	river: [CAPITALS.london[0] + 4, CAPITALS.london[1] - 14],
	lochs: [CAPITALS.edinburgh[0] - 36, CAPITALS.edinburgh[1] - 52],
	dragon: [CAPITALS.cardiff[0] - 22, CAPITALS.cardiff[1] - 44],
	pound: [CAPITALS.belfast[0] - 22, CAPITALS.belfast[1] - 10],
	shamrock: [CAPITALS.dublin[0] - 52, CAPITALS.dublin[1] + 10],
} as const;
const FACTS: [string, keyof typeof SYMBOLS, string, string][] = [
	["England", "river", bridge, NATION_COLOURS.england],
	["Scotland", "lochs", loch, NATION_COLOURS.scotland],
	["Wales", "dragon", dragon, NATION_COLOURS.wales],
	["N. Ireland", "pound", coin("£"), NATION_COLOURS.northern],
	["Ireland", "shamrock", shamrock, NATION_COLOURS.ireland],
];
export const factMap: Picture = {
	label:
		"Landkarte mit Zeichen für England, Schottland, Wales, Nordirland und die Republik Irland, daneben ein Steckbrief mit fünf Zeilen",
	art: `${sea}${at(-10, MY, isles())}
	${FACTS.map(([, id, art], i) => {
		const [x, y] = [SYMBOLS[id][0] - 260, SYMBOLS[id][1]];
		return `${when(`${i + 1} ${id}`, at(x, y, shine(78), 1))}${at(x, y, `<circle r="40" fill="#fffdf5" opacity=".92"/>${art}`, 0.86)}`;
	}).join("")}
	${at(576, 200, sheet(404, 376))}
	${FACTS.map(([name, , , colour], i) => {
		const y = 56 + i * 72;
		return `<rect x="392" y="${y - 30}" width="368" height="62" rx="12" fill="${colour}" opacity=".45"/>${when(String(i + 1), `<rect x="392" y="${y - 30}" width="368" height="62" rx="12" fill="#ffe27a" stroke="${INK}" stroke-width="5"/>`)}${line(name, 406, y + 15, INK, 40)}${when(`!${i + 1}`, at(640, y - 15, lines(104, 3, "#7d879b")))}`;
	}).join("")}
	${when("1", line("river", 622, 71, BLUE, 42), "drop-in")}${when("2", line("lochs", 622, 143, BLUE, 42), "drop-in")}${when("3", line("dragon", 604, 215, RED, 40), "drop-in")}${when("4", line("£", 668, 287, BROWN, 48), "drop-in")}${when("5", line("€", 668, 359, GREEN, 48), "drop-in")}`,
};

const bottle = `<rect x="-24" y="-92" width="48" height="92" rx="12" fill="#3f9ac4"/><rect x="-13" y="-114" width="26" height="22" rx="5" fill="#23607f"/><path d="M-24-62H24V-34H-24Z" fill="#fff" opacity=".85"/>`;
const apple = `<path d="M0-44C-30-56-40-20-24-4-14 6-4 0 0 0 4 0 14 6 24-4 40-20 30-56 0-44Z" fill="#d2423a"/><path d="M0-44C0-54 4-60 10-64" stroke="#5c4632" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M4-54c12-12 22-8 26-4-8 10-18 10-26 4Z" fill="#5fa84c"/>`;
const poison = `<path d="M-16-96H16V-70C34-60 36-40 36-20 36-6 28 0 18 0H-18C-28 0-36-6-36-20-36-40-34-60-16-70Z" fill="#7ca84a"/><rect x="-19" y="-112" width="38" height="18" rx="5" fill="#5c4632"/><circle cy="-38" r="20" fill="#fffdf5"/><circle cx="-7" cy="-40" r="5" fill="${INK}"/><circle cx="7" cy="-40" r="5" fill="${INK}"/><path d="M-7-26H7" stroke="${INK}" stroke-width="5"/>`;
const ticket = `<path d="M-62-30H62V-10a10 10 0 0 0 0 20V30H-62V10a10 10 0 0 0 0-20Z" fill="#ffe6b8" stroke="#c98a2c" stroke-width="4"/><path d="M26-26V26" stroke="#c98a2c" stroke-width="4" stroke-dasharray="6 6"/>${at(-18, 0, text("£5", 42, BROWN))}`;
const parcel = `<rect x="-66" y="-88" width="132" height="88" rx="6" fill="#d94f70"/><path d="M-10-88H10V0H-10Z" fill="#ffd35c"/>`;
const lid = `<rect x="-74" y="-24" width="148" height="28" rx="6" fill="#b93a5a"/><path d="M-10-24H10V4H-10Z" fill="#ffd35c"/><path d="M0-24C-34-58-52-30 0-24 34-58 52-30 0-24Z" fill="none" stroke="#ffd35c" stroke-width="9"/>`;
export const giftBox: Picture = {
	label:
		"Mia und ihre Tante stehen im Club in Manchester vor einem Schild mit den Worten free gift und einem Paket",
	art: `${indoor("#dbe7f2", "#a97f5c", "#7a5a40")}
	${at(400, 74, board(470, 116))}${at(400, 74, `<rect x="-216" y="-44" width="432" height="88" rx="6" fill="#fffdf6"/>${text("A free gift for you!", 42, INK)}`)}
	${at(118, 388, figure("helen", { mood: "think", glance: 4 }))}${at(692, 388, figure("mia", { mood: "happy", glance: -4, left: [-48, -104, -64, -128] }))}
	${at(400, 384, table(280, "#c98a55", 84))}
	${when("2", at(400, 236, shine(150)))}
	${when("2", `${at(352, 226, bottle)}${at(444, 220, apple)}`, "drop-in")}
	${at(400, 298, parcel)}${move("0:400,214 2:400,214 3:400,214", when("!2", lid))}${when("2", at(524, 288, lid, 0.94, 24), "drop-in")}
	${when("1", `${at(252, 178, thought(150, 140, -86, 62, at(0, 50, poison, 0.92)))}${at(324, 134, cross(RED, 1.6))}`, "drop-in")}
	${when("3", `${at(252, 178, thought(180, 110, -90, 62, ticket))}${at(338, 134, cross(RED, 1.6))}`, "drop-in")}
	${when("2", at(618, 158, tick(GREEN, 2)), "drop-in")}`,
};

const ruler = `<rect x="-78" y="-13" width="156" height="26" rx="4" fill="#f5d57c" stroke="#b98a22" stroke-width="3"/><path d="${Array.from({ length: 9 }, (_, i) => `M${-64 + i * 16}-12V${i % 2 ? -4 : 0}`).join("")}" stroke="#7a5a16" stroke-width="3"/>`;
const sharpener = `<path d="M-30-20H30L22 20H-22Z" fill="#8f9bb0"/><path d="M-14-12L18-4" stroke="#e8edf5" stroke-width="9" stroke-linecap="round"/><circle cx="2" cy="-7" r="4" fill="#54606f"/>`;
const bag = `<path d="M-40-84C-40-112 40-112 40-84L50 0H-50Z" fill="#3f7fc4"/><path d="M-16-100C-16-122 16-122 16-100" fill="none" stroke="#2d639e" stroke-width="8"/><rect x="-32" y="-46" width="64" height="38" rx="8" fill="#2d639e"/><path d="M-32-30H32" stroke="#ffd35c" stroke-width="5"/>`;
const greenPen = `<path d="M-52-6H34L54 0 34 6H-52Z" fill="#2f9a4c"/><path d="M34-6L54 0 34 6Z" fill="#f6d9b0"/><path d="M-52-6h16V6h-16Z" fill="#1f6f35"/>`;
/** Where the things lie on the desk of the classroom. */
export const DESK = {
	ruler: [238, 268],
	sharpener: [354, 262],
	pen: [470, 268],
	book: [596, 238],
	bag: [706, 330],
} as const;
const named = (id: keyof typeof DESK, value: string, dx = 0, dy = -62): string => {
	const [x, y] = DESK[id];
	return when(id, label(x + dx, y + dy, value, "#fffdf6", BLUE), "drop-in");
};
export const classroom: Picture = {
	label:
		"Klassenzimmer mit Mr Evans an der Tafel, auf dem Tisch liegen Lineal, Spitzer, grüner Stift und Englischbuch, daneben steht eine Schultasche",
	art: `${indoor("#f1e7cf", "#b98a5e", "#8a6038")}
	<rect x="196" y="22" width="430" height="116" rx="8" fill="#7a4d2c"/><rect x="206" y="32" width="410" height="96" rx="4" fill="#2f5d4c"/>${at(411, 80, text("Open page 14!", 50, "#fff"))}
	${at(716, 74, clock(8, 5, 40))}
	${at(104, 390, figure("evans", { mood: "happy", glance: 4, right: [54, -120, 84, -146] }))}
	<path d="M170 286H778V310H170Z" fill="#d9a066"/><path d="M196 310V394M642 310V394" stroke="#6f4a2e" stroke-width="13" stroke-linecap="round"/>
	${at(DESK.ruler[0], DESK.ruler[1], ruler, 0.92)}${at(DESK.sharpener[0], DESK.sharpener[1], sharpener)}${at(DESK.pen[0], DESK.pen[1] + 6, greenPen)}${at(DESK.book[0], 286, book("#c43a49", 76, 92))}${at(DESK.bag[0], 392, bag)}
	${named("ruler", "a ruler", 32, 78)}${named("sharpener", "a sharpener", 0, -58)}${named("pen", "a green pen", 20, 78)}${named("book", "a book", 0, -70)}${named("bag", "a bag", 12, -84)}`,
};

const lampOn = `<path d="M0-150V-96" stroke="#54606f" stroke-width="7"/><path d="M-52-60C-48-104 48-104 52-60Z" fill="#e4572e"/><circle cy="-56" r="17" fill="#ffe27a"/>`;
const jacket = `<path d="M-44-120L-16-134C-8-124 8-124 16-134L44-120 72-60 50-50 40-76V0H-40V-76L-50-50-72-60Z" fill="#a9d8f2" stroke="#6fa9c9" stroke-width="4" stroke-linejoin="round"/><path d="M0-126V0" stroke="#6fa9c9" stroke-width="4"/>`;
const wristwatch = `<path d="M-15-66H15V66H-15Z" fill="#8a5a3a"/><circle r="38" fill="#f0c64a"/><circle r="30" fill="#fffdf5"/><path d="M0 0V-20M0 0L14 8" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
const entry = (word: string, kind: string, colour: string, german: string): string =>
	`${line(word, 58, 92, INK, 56)}${line(kind, 58 + widthOf(word, 56), 92, colour, 44)}${line(german, 58, 172, colour, 46)}`;
export const lightWord: Picture = {
	label:
		"Ein aufgeschlagenes Wörterbuch und daneben ein Bild zu einer Bedeutung: Lampe, hellblaue Jacke, leichte Tasche, Armbanduhr oder Vögel beobachten",
	art: `${indoor("#e9e2f0", "#a4795a", "#75523a")}
	<path d="M24 34H392V262H24Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><path d="M24 34H392" stroke="${PURPLE}" stroke-width="12"/>
	${when("0", `${line("light", 58, 104, INK, 60)}${line("= ? ? ?", 58, 188, PURPLE, 56)}`)}
	${when("1", entry("light", "n", BLUE, "Licht, Lampe"), "drop-in")}
	${when("2", entry("light", "adj", GREEN, "1. hell"), "drop-in")}
	${when("3", entry("light", "adj", GREEN, "2. leicht"), "drop-in")}
	${when("4", entry("watch", "n", BLUE, "Armbanduhr"), "drop-in")}
	${when("5", entry("watch", "v", RED, "beobachten"), "drop-in")}
	${at(118, 392, book("#4d86b8", 118, 88))}${at(118, 304, book("#d96a4b", 104, 30))}${at(300, 394, plant())}
	${when("0", at(590, 390, figure("leo", { mood: "think", glance: -4, right: [52, -112, 30, -138] })))}${when("0", at(690, 142, thought(140, 104, -70, 66, text("?", 66, PURPLE))))}
	${when("1", `${glow(590, 170, 190, 160)}${at(590, 152, lampOn, 1.05)}${at(590, 394, table(240, "#c98a55", 90))}${at(560, 304, openBook(140))}`, "drop-in")}
	${when("2", `${at(590, 330, jacket, 1.8)}`, "drop-in")}
	${when("3", `${at(568, 390, figure("leo", { mood: "happy", glance: 4, right: [58, -124, 92, -178] }))}${at(668, 214, bag, 0.8)}${at(660, 66, label(0, 0, "so light!"))}`, "drop-in")}
	${when("4", at(590, 200, wristwatch, 2.1), "drop-in")}
	${when("5", `${at(716, 392, tree("#6aa65a", 0.9))}${at(700, 184, sparrow(), 1.1)}${at(520, 390, figure("leo", { mood: "happy", glance: 4, left: [-30, -150, -4, -170], right: [36, -150, 22, -170], holds: '<g transform="translate(12 -172)" fill="#33415c"><rect x="-16" y="-10" width="18" height="24" rx="5"/><rect x="6" y="-10" width="18" height="24" rx="5"/></g>' }))}`, "drop-in")}`,
};
