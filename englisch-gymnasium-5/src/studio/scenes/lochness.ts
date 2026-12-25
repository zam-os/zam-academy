// Pictures of the third stop, Loch Ness: the monster with its article, who
// helps whom, lost property, near and far, a camp site and a full desk.
import { figure } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	INK,
	label,
	PURPLE,
	RED,
	widthOf,
} from "./ink";
import { at, type Picture, when } from "./picture";
import {
	arrow,
	book,
	bunny,
	clock,
	dog,
	indoor,
	outdoor,
	pane,
	sun,
	table,
	text,
	tree,
} from "./props";

/** The lake with its hills; the water begins at 210. */
const loch = `<defs><linearGradient id="loch-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#bfe0ee"/><stop offset="1" stop-color="#f3f1dd"/></linearGradient></defs><rect width="800" height="400" fill="url(#loch-sky)"/><path d="M0 214V150Q90 80 190 150T400 140 600 120 800 160V214Z" fill="#8fae9a"/><path d="M0 214V186Q140 140 280 190T560 176 800 190V214Z" fill="#6f9a72"/><path d="M640 176v-52h14v10h12v-10h14v10h12v-10h14v52Z" fill="#8c8791"/><rect y="210" width="800" height="190" fill="#3f86a6"/><path d="M40 246h90M250 236h70M470 244h110M680 262h80M20 330h70M330 372h120M640 356h110" stroke="#76b3ca" stroke-width="5" stroke-linecap="round"/>`;

/* ---------- a or an? ---------- */
const appleBig = `<path d="M0-44C-30-56-40-20-24-4-14 6-4 0 0 0 4 0 14 6 24-4 40-20 30-56 0-44Z" fill="#d2423a"/><path d="M0-44C0-54 4-60 10-64" stroke="#5c4632" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M4-54c12-12 22-8 26-4-8 10-18 10-26 4Z" fill="#5fa84c"/>`;
const jumper = `<path d="M-34-104L-14-112Q0-98 14-112L34-104 66-40 44-30 34-56V0H-34V-56L-44-30-66-40Z" fill="#2f66b0" stroke="#234f8c" stroke-width="4" stroke-linejoin="round"/><path d="M-14-112L0-90 14-112Z" fill="#fff"/><path d="M8-76h16v12q0 7-8 11-8-4-8-11Z" fill="#f2c14a"/>`;
const hourglass = `<path d="M-44-124H44V-110H-44ZM-44-14H44V0H-44Z" fill="#8a5a3a"/><path d="M-32-110H32C32-82 8-74 8-62S32-42 32-14H-32C-32-42-8-50-8-62S-32-82-32-110Z" fill="#dff1f8" stroke="#8fb4c4" stroke-width="4"/><path d="M-22-90H22C16-76 4-72 0-62-4-72-16-76-22-90ZM-26-16C-24-34-8-36 0-44 8-36 24-34 26-16Z" fill="#f0b83c"/>`;
const THINGS: [word: string, sound: string, art: string][] = [
	["apple", "/æ/", at(0, 0, appleBig, 1.7)],
	["book", "/b/", at(0, 0, book("#d9513f", 90, 112))],
	["hour", "/aʊ/", hourglass],
	["uniform", "/j/", jumper],
];
const FITS = "a1+b0 a0+b1 a1+b2 a0+b3";
const CLASH = "a0+b0 a1+b1 a0+b2 a1+b3";
/** The friendly monster; its mouth is at 86, -196. */
const nessie = `<path d="M-190 6C-184-44-124-44-118 6ZM-104 6C-98-70-20-70-14 6Z" fill="#3f8a5c"/><path d="M-6 6C-6-60 10-90 12-140 14-188 34-214 64-214 92-214 104-200 100-186 96-172 76-172 66-170 60-120 64-60 70 6Z" fill="#4c9c69"/><path d="M42 6C38-50 40-120 58-168" fill="none" stroke="#8fcf9c" stroke-width="12" stroke-linecap="round"/><circle cx="62" cy="-196" r="8" fill="#fff"/><circle cx="64" cy="-195" r="4" fill="${INK}"/><path d="M74-180Q86-176 98-184" fill="none" stroke="#256040" stroke-width="4" stroke-linecap="round"/><path d="M34-206L26-226 46-216ZM20-176L6-190 22-196ZM12-140L-6-150 10-162Z" fill="#2f7a4f"/>`;
export const nessieArticle: Picture = {
	label:
		"Loch Ness: Das Ungeheuer Nessie hält ein Schild mit a oder an, auf einem Floß daneben liegt Apfel, Buch, Sanduhr oder Schuluniform, darüber der erste Laut und eine Ampel",
	art: `${loch}<g class="drift">${at(184, 330, nessie, 1.02)}</g><path d="M60 338q30-14 60 0t60 0 60 0 60 0" fill="none" stroke="#76b3ca" stroke-width="7" stroke-linecap="round"/>
	${["a", "an"].map((article, i) => when(`a${i}`, at(352, 176, `<path d="M-74-32L-60-40" stroke="#8a5a3a" stroke-width="9" stroke-linecap="round"/><rect x="-66" y="-56" width="132" height="112" rx="16" fill="#fffdf6" stroke="#8a5a3a" stroke-width="7"/>${text(article, 92, BLUE)}`), "drop-in")).join("")}
	${THINGS.map(([word, sound, art], i) => when(`b${i}`, `${at(560, 286, art)}${label(560, 356, word, "#fffdf6", INK, 54)}${at(560, 88, text(sound, 60, RED))}`, "drop-in")).join("")}<path d="M452 282H668V306H452Z" fill="#a8733f"/><path d="M452 294H668" stroke="#7f5228" stroke-width="4"/>
	${at(736, 190, `<rect x="-36" y="-62" width="72" height="124" rx="26" fill="#2b2f3f"/><circle cy="-28" r="22" fill="#5b2a2a"/><circle cy="28" r="22" fill="#25452e"/>${when(CLASH, `<circle cy="-28" r="22" fill="#ff5a4a"/><path d="M-9-37L9-19M9-37L-9-19" stroke="#fff" stroke-width="5"/>`)}${when(FITS, `<circle cy="28" r="22" fill="#54d078"/><path d="M-9 28l6 8 12-14" fill="none" stroke="#fff" stroke-width="5"/>`)}`)}`,
};

/* ---------- who helps whom ---------- */
const basketFull = `<path d="M-46 0L-54-44H54L46 0Z" fill="#c98f5a"/><path d="M-54-44Q0-104 54-44" fill="none" stroke="#a3703f" stroke-width="8"/><circle cx="-20" cy="-50" r="13" fill="#d2423a"/><circle cx="8" cy="-54" r="13" fill="#5fa84c"/><path d="M20-52h30v10H20Z" fill="#f0c64a"/>`;
const said = (looks: string, one: string, two: string, three: string): string => {
	const w = [one, two, three].map((v) => widthOf(v, 48));
	const left = 400 - (w[0] + w[1] + w[2] + 24) / 2;
	return when(
		looks,
		`${at(left + w[0] / 2, 350, `<rect x="${-w[0] / 2}" y="-36" width="${w[0]}" height="72" rx="10" fill="${BLUE}"/>${text(one, 48, "#fff")}`)}${at(left + w[0] + 12 + w[1] / 2, 350, `<rect x="${-w[1] / 2}" y="-36" width="${w[1]}" height="72" rx="10" fill="${RED}"/>${text(two, 48, "#fff")}`)}${at(left + w[0] + w[1] + 24 + w[2] / 2, 350, `<rect x="${-w[2] / 2}" y="-36" width="${w[2]}" height="72" rx="10" fill="${BROWN}"/>${text(three, 48, "#fff")}`)}`,
		"drop-in",
	);
};
export const helpers: Picture = {
	label:
		"Picknickwiese am See mit Anna, Tom, Mia und Sam: ein Pfeil zeigt, wer wem mit dem Korb hilft; darunter der Satz mit blauem Wort vor und braunem Wort hinter dem Verb",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#9cc87e")}${sun(720, 60, 28)}
	${when("0 1 2", at(400, 268, basketFull))}
	${when("0", `${at(220, 280, figure("anna", { mood: "happy" }), 1.1)}${at(580, 280, figure("tom", { mood: "happy" }), 1.1)}`)}
	${when("1", `${at(220, 280, figure("anna", { mood: "sing", right: [58, -100, 122, -96] }), 1.1)}${at(580, 280, figure("tom", { mood: "worried", left: [-46, -84, -100, -82] }), 1.1)}${arrow(270, 80, 520, 80, BLUE, 12)}`)}
	${when("2", `${at(220, 280, figure("anna", { mood: "worried", right: [46, -84, 100, -82] }), 1.1)}${at(580, 280, figure("tom", { mood: "sing", left: [-58, -100, -122, -96] }), 1.1)}${arrow(530, 80, 280, 80, BLUE, 12)}`)}
	${when("3", `${at(150, 280, figure("anna", { mood: "sing" }))}${at(250, 280, figure("tom", { mood: "sing", right: [54, -100, 96, -96] }))}${at(400, 268, basketFull)}${at(560, 280, figure("mia", { mood: "happy", left: [-54, -100, -90, -92] }))}${at(660, 280, figure("sam", { mood: "happy" }))}${arrow(300, 80, 520, 80, BLUE, 12)}`)}
	${said("1", "She", "helps", "him.")}${said("2", "He", "helps", "her.")}${said("3", "They", "help", "us.")}${when("0", label(400, 350, "Who helps?"))}`,
};

/* ---------- lost property ---------- */
export const LOST = {
	bag: [112, 300],
	books: [290, 306],
	ball: [500, 316],
	sign: [682, 312],
} as const;
const own = (id: keyof typeof LOST, value: string, x: number, y: number): string =>
	when(id, label(x, y, value), "drop-in");
export const lostBox: Picture = {
	label:
		"Fundsachen auf einem langen Tisch: eine Tasche, zwei Bücher, ein Ball mit Bissspuren und ein Straßenschild mit der Aufschrift King Street; dahinter Sam, zwei Mädchen und ein Hund",
	art: `${indoor("#efe6d3", "#b98a5e", "#8a6038")}<rect x="236" y="12" width="330" height="62" rx="8" fill="${INK}"/>${at(401, 43, text("Lost property", 44, "#fff"))}${at(648, 92, pane(130, 150, "#a9d5ec"))}
	${at(112, 250, figure("sam", { mood: "happy" }), 0.8)}${at(250, 250, figure("anna", { mood: "happy" }), 0.8)}${at(332, 250, figure("lucy", { mood: "happy" }), 0.8)}${at(516, 262, dog(), 0.92)}
	<path d="M0 262H800V400H0Z" fill="#d9a066"/><path d="M0 262H800V274H0Z" fill="#b97f45"/>
	${at(112, 342, `<path d="M-74-60H74C84-60 84 0 74 0H-74C-84 0-84-60-74-60Z" fill="#c9372c"/><path d="M-36-60C-36-96 36-96 36-60" fill="none" stroke="#8f261d" stroke-width="9"/><path d="M-30-44H30V-14H-30Z" fill="#fff"/><path d="M-20-29H20" stroke="${INK}" stroke-width="5"/>`)}
	${at(248, 348, book("#2f7d49", 66, 82))}${at(332, 348, book("#74408f", 66, 82))}${at(500, 318, `<circle r="26" fill="#e2762c"/><path d="M-26 0Q0-16 26 0M10-20l6 8 6-6 4 10" fill="none" stroke="#fff" stroke-width="5"/>`)}
	${at(682, 312, `<rect x="-112" y="-34" width="224" height="66" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>${at(0, -1, text("King Street", 36, INK))}`)}
	${own("bag", "Sam’s bag", 116, 376)}${own("books", "the girls’ books", 292, 224)}${own("ball", "the dog’s ball", 516, 112)}${own("sign", "the name of the street", 540, 372)}`,
};

/* ---------- near and far ---------- */
const boat = (hull: string, sail: string): string =>
	`<path d="M-62-22H62L44 6H-44Z" fill="${hull}"/><path d="M0-24V-118" stroke="#6f4a2e" stroke-width="6"/><path d="M6-114L52-34H6ZM-6-96L-36-34H-6Z" fill="${sail}"/>`;
const far = (x: number, y: number, s = 0.44): string => at(x, y, boat("#c9372c", "#fffdf6"), s);
const close = (x: number, y: number, s = 1.14): string => at(x, y, boat("#2f5fa8", "#ffd35c"), s);
export const nearFar: Picture = {
	label:
		"Mia steht am Steg von Loch Ness und zeigt auf Boote: große blaue Boote liegen nah am Steg, kleine rote Boote fahren weit hinten auf dem See",
	art: `${loch}<path d="M0 340H176V362H0Z" fill="#a8733f"/><path d="M34 362V400M130 362V400" stroke="#7f5228" stroke-width="14"/>
	${when("m1", at(500, 246, nessie, 0.3))}${far(640, 232)}${when("m1", `${far(700, 246)}${far(752, 230)}${far(588, 248)}`, "drop-in")}
	${close(300, 356)}${when("m1", `${close(432, 372)}${close(566, 362)}`, "drop-in")}
	${when("w0", `${at(92, 344, figure("mia", { mood: "happy", right: [54, -96, 92, -72] }), 1.06)}${arrow(196, 262, 236, 294, RED, 12)}`)}${when("w1", `${at(92, 344, figure("mia", { mood: "sing", right: [56, -126, 104, -140] }), 1.06)}${arrow(214, 196, 470, 208, RED, 12)}`)}
	${(["this boat", "these boats", "that boat", "those boats"] as const).map((value, i) => when(`w${i >> 1}+m${i % 2}`, label(400, 62, value, "#fffdf6", i > 1 ? RED : BLUE, 62), "drop-in")).join("")}`,
};

/* ---------- the camp site ---------- */
export const CAMP = {
	apples: [106, 262],
	milk: [252, 246],
	tent: [440, 180],
	bag: [590, 296],
	box: [716, 250],
} as const;
const appleOne = `<path d="M0-30C-20-38-26-14-16-2-10 4-4 0 0 0 4 0 10 4 16-2 26-14 20-38 0-30Z" fill="#d2423a"/><path d="M0-30Q0-38 7-42" stroke="#5c4632" stroke-width="4" stroke-linecap="round" fill="none"/>`;
export const camp: Picture = {
	label:
		"Zeltplatz am See: auf einem Tisch Äpfel und eine leere Milchflasche, daneben ein offenes leeres Zelt, eine Tasche, in der sich etwas bewegt, und ein offener leerer Karton",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#7fb0c4", "#93c07c")}${at(690, 236, tree("#5d9c4e", 1.1))}
	${at(440, 282, `<path d="M-128 0L0-190 128 0Z" fill="#e2762c"/><path d="M-52 0L0-190 52 0Z" fill="#5b2f1a"/><path d="M0-190L52 0H84Z" fill="#c55f1c"/><path d="M0-190L-52 0H-84Z" fill="#c55f1c"/>`)}
	${at(176, 376, table(290, "#c98a55", 92))}${at(106, 280, `<path d="M-54-14H54L36 6H-36Z" fill="#3f7fc4"/>`)}${[[-30, 268], [2, 266], [32, 268], [-14, 246], [18, 246]].map(([x, y]) => at(106 + x, y, appleOne)).join("")}
	${at(252, 286, `<path d="M-24 0V-58C-24-72-12-74-12-88V-98H12V-88C12-74 24-72 24-58V0Z" fill="#eef7fb" stroke="#8fb4c4" stroke-width="5"/><path d="M-22-10H22V-2H-22Z" fill="#fff"/>`)}
	${when("bag", at(604, 282, bunny, 0.9), "drop-in")}<g class="breathe">${at(590, 342, `<path d="M-66-70H66C76-70 80 0 70 0H-70C-80 0-76-70-66-70Z" fill="#74408f"/><path d="M-66-70Q0-52 66-70" fill="none" stroke="#54296b" stroke-width="7"/><path d="M-34-66C-34-104 34-104 34-66" fill="none" stroke="#54296b" stroke-width="8"/>`)}</g>
	${at(720, 286, `<path d="M-62-64H62V0H-62Z" fill="#c98f5a"/><path d="M-62-64H62L48-44H-48Z" fill="#7a4d2c"/><path d="M-62-64L-88-90-34-88-16-64ZM62-64L88-90 34-88 16-64Z" fill="#dba873"/>`)}
	${when("apples", label(150, 158, "some apples", "#fffdf6", GREEN), "drop-in")}${when("milk", label(196, 336, "not any milk", "#fffdf6", RED), "drop-in")}${when("tent", label(440, 60, "nobody", "#fffdf6", RED), "drop-in")}${when("bag", label(596, 372, "something", "#fffdf6", GREEN), "drop-in")}${when("box", label(704, 160, "nothing", "#fffdf6", RED), "drop-in")}`,
};

/* ---------- much and many ---------- */
export const DESK = {
	books: [122, 236],
	pencils: [300, 262],
	homework: [470, 252],
	time: [92, 84],
	information: [668, 214],
} as const;
const amount = (id: keyof typeof DESK, value: string, x: number, y: number, colour: string): string =>
	when(id, label(x, y, value, colour, "#fff"), "drop-in");
export const desk: Picture = {
	label:
		"Voller Schreibtisch vor dem Fenster zum See: Bücher, ein Becher mit Stiften, ein Stapel Hausaufgaben, eine Wanduhr und ein Bildschirm voller Text",
	art: `${indoor("#e6eadf", "#b9a58c", "#8d7a62")}${at(300, 110, pane(190, 132, "#a9d5ec"))}${at(92, 84, clock(4, 55, 54))}
	<path d="M0 292H800V318H0Z" fill="#a8733f"/><path d="M0 318H800V400H0Z" fill="#c98f5a"/><path d="M60 336H330V384H60ZM470 336H740V384H470Z" fill="#b97f45"/>
	${["#d2423a", "#2f66b0", "#f0b83c", "#2f9a4c", "#74408f"].map((colour, i) => at(122 + (i % 2) * 8, 290 - i * 24, `<rect x="-70" y="-24" width="140" height="24" rx="4" fill="${colour}"/><path d="M-58-18V-6M50-18V-6" stroke="#fff" stroke-width="4"/>`)).join("")}
	${["#d2423a", "#f2b632", "#2f9a4c", "#2f66b0"].map((colour, i) => `<g transform="translate(${276 + i * 16} 250) rotate(${-14 + i * 9})"><path d="M-7 0V-60L0-78 7-60V0Z" fill="${colour}"/><path d="M-7-60L0-78 7-60Z" fill="#f6d9b0"/></g>`).join("")}<path d="M264 236H336L328 292H272Z" fill="#3f8f8a"/>
	${Array.from({ length: 7 }, (_, i) => at(470 + (i % 3) * 5 - 5, 290 - i * 13, `<path d="M-72-12H72L66 0H-78Z" fill="#fffdf6" stroke="#b9b09a" stroke-width="3"/>`)).join("")}<path d="M420 190H520" stroke="#6b7a94" stroke-width="5"/>
	${at(668, 290, `<path d="M-14-30H14V-6H40V2H-40V-6H-14Z" fill="#4a4456"/><rect x="-106" y="-152" width="212" height="126" rx="10" fill="#33303c"/><rect x="-96" y="-142" width="192" height="106" rx="4" fill="#f4fbff"/><path d="M-82-126H60M-82-110H78M-82-94H40M-82-78H70M-82-62H52M-82-48H20" stroke="#5b7bb0" stroke-width="7"/>`)}
	${amount("books", "many books", 148, 364, GREEN)}${amount("pencils", "many pencils", 330, 150, GREEN)}${amount("homework", "much homework", 556, 364, PURPLE)}${amount("time", "much time", 250, 62, PURPLE)}${amount("information", "much information", 584, 62, PURPLE)}`,
};
