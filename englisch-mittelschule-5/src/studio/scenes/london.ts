// Pictures of the first stop, London: the British Isles, English around the
// world, the classroom, greetings, the word list and two vowels.
import { figure, head } from "../people";
import { BLUE, BROWN, GREEN, INK, label, line, PURPLE, RED, speech, TEAL } from "./ink";
import { CITY, isles, nation } from "./map";
import { at, type Picture, when } from "./picture";
import { indoor, outdoor, sun, moon, table, pane, plant, clock, waves, lines, book, openBook, pencil, thought, arrow, text, catSitting, house } from "./props";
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
		"Landkarte der Britischen Inseln mit fünf Hauptstädten; in vier Städten winkt ein Kind",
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


/* ---------- the football camp ---------- */
export const football = (r = 20): string =>
	`<circle r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0${-r * 0.45}L${r * 0.42}${-r * 0.1} ${r * 0.26} ${r * 0.4}H${-r * 0.26}L${-r * 0.42}${-r * 0.1}Z" fill="${INK}"/>`;
export const CAMP = {
	mia: [116, 270],
	sam: [262, 270],
	kenji: [640, 270],
	ball: [496, 366],
} as const;
const signArm = (id: string, y: number, value: string): string =>
	`${["#fffdf6", "#ffd35c"].map((fill, i) => when(i ? id : `!${id}`, `<path d="M-104-29H84L112 0 84 29H-104Z" fill="${fill}" stroke="#8a5a3a" stroke-width="5" stroke-linejoin="round"/>`)).map((art) => at(410, y, art)).join("")}${at(402, y, text(value, 42))}`;
const waver = (who: "mia" | "sam" | "kenji", x: number): string =>
	`${when(`!${who}`, at(x, 392, figure(who, { mood: "happy" }), 1.05))}${when(who, at(x, 392, figure(who, { mood: "sing", right: [46, -140, 52, -188] }), 1.05))}`;
export const camp: Picture = {
	label:
		"Fußballcamp: Mia, Sam und Kenji stehen neben einem Wegweiser mit den Städten Munich, Sydney und Tokyo; vor ihnen liegt ein Ball",
	art: `${outdoor("#a9dbef", "#f4f8e2", "#a9d38e", "#7cbb66")}<path d="M560 300V150H790V300" fill="none" stroke="#fff" stroke-width="9"/><path d="${Array.from({ length: 7 }, (_, i) => `M${590 + i * 30} 154V300`).join("")}M564 190H786M564 230H786M564 270H786" stroke="#fff" stroke-width="2.500" opacity=".7"/><path d="M0 352H800" stroke="#fff" stroke-width="6" opacity=".7"/>
	<path d="M402 40V392" stroke="#8a5a3a" stroke-width="14" stroke-linecap="round"/>${signArm("mia", 78, "Munich")}${signArm("sam", 148, "Sydney")}${signArm("kenji", 218, "Tokyo")}
	${waver("mia", 116)}${waver("sam", 262)}${waver("kenji", 640)}
	${when("!ball", at(496, 368, football(25)))}${when("ball", `<g class="bounce">${at(496, 300, football(25))}</g>${speech(664, 52, "Let’s play!", -8, 96)}`, "drop-in")}`,
};

/* ---------- what the teacher says ---------- */
const drawnHouse = at(411, 124, house("#e8c69a", "#c9372c"), 0.62);
const onBoard = (looks: string, inside: string): string => when(looks, inside, "drop-in");
export const teacherSays: Picture = {
	label:
		"Klassenzimmer mit Lehrerin, Tafel und Leo am Tisch: Buch aufschlagen, das Bild an der Tafel ansehen, zuhören, drei Wörter schreiben und sich melden",
	art: `${indoor("#f1e7cf", "#b98a5e", "#8a6038")}
	<rect x="206" y="22" width="410" height="122" rx="8" fill="#7a4d2c"/><rect x="216" y="32" width="390" height="102" rx="4" fill="#2f5d4c"/>
	${onBoard("0", at(411, 84, text("Good morning!", 48, "#fff")))}${onBoard("1", at(411, 84, text("page 10", 56, "#fff")))}${onBoard("2 3", `${drawnHouse}${at(290, 84, text("1", 64, "#ffd35c"))}`)}${onBoard("4", at(411, 84, text("3 words", 56, "#fff")))}${onBoard("5", at(411, 84, text("? = …", 56, "#fff")))}
	${when("0 1 4 5", at(104, 392, figure("taylor", { mood: "happy", glance: 4, right: [54, -120, 84, -146] })))}${when("2", at(150, 392, figure("taylor", { mood: "happy", glance: 4, right: [58, -150, 104, -232] })))}${when("3", `${at(104, 392, figure("taylor", { mood: "sing", glance: 4 }))}${at(160, 236, waves("#e9574b"), 1.4)}`)}
	${when("0 1", at(610, 390, figure("leo", { mood: "happy", glance: -4, left: [-50, -106, -26, -96], right: [50, -106, 26, -96] }), 1.18))}${when("2", at(610, 390, figure("leo", { mood: "happy", glance: -6 }), 1.18))}${when("3", at(610, 390, figure("leo", { mood: "think", glance: -4, left: [-50, -124, -34, -156] }), 1.18))}${when("4", at(610, 390, figure("leo", { mood: "happy", right: [52, -110, 36, -98] }), 1.18))}${when("5", at(610, 390, figure("leo", { mood: "think", glance: -4, right: [42, -150, 44, -206] }), 1.18))}
	${at(610, 396, table(330, "#d9a066", 102))}
	${when("0", at(560, 296, book("#2f66b0", 96, 22)))}${when("1 2 3 5", at(600, 302, openBook(118)))}${when("1", label(716, 262, "10", "#ffd35c"), "drop-in")}${when("4", `${at(600, 302, openBook(118))}${at(556, 262, lines(34, 3, BLUE, 11))}${at(676, 252, pencil(76), 1, -32)}`, "drop-in")}
	${when("5", speech(690, 74, "Sorry …", -50, 80), "drop-in")}`,
};

/* ---------- Good morning, good night ---------- */
const toast = `<path d="M-26 0V-34C-36-46-22-58 0-58S36-46 26-34V0Z" fill="#e0a45c" stroke="#a9713a" stroke-width="4"/>`;
const plateOf = (inside: string): string =>
	`<ellipse rx="52" ry="12" fill="#fff" stroke="#c9d3dc" stroke-width="4"/>${inside}`;
const bed = `<path d="M-150-54H150V-14H-150Z" fill="#7a5a86"/><path d="M-160-120H-144V0H-160ZM144-84H160V0H144Z" fill="#5c4632"/><rect x="60" y="-88" width="84" height="38" rx="16" fill="#fff"/><path d="M-146-74C-80-96 0-92 66-78V-40H-146Z" fill="#5b8fd0"/>`;
export const dayRound: Picture = {
	label:
		"Zimmer einer Gastfamilie in London: Himmel im Fenster und Uhr zeigen Morgen, Nachmittag, Abend oder Nacht; Leo und Mrs Taylor grüßen sich",
	art: `${indoor("#f4e3c4", "#b98555")}
	${when("0", at(50, 54, `${pane(190, 150, "#cfeaf4")}${sun(48, 98, 20)}`))}${when("1", at(50, 54, `${pane(190, 150, "#8fd0ec")}${sun(140, 38, 24)}`))}${when("2", at(50, 54, `${pane(190, 150, "#f2a468")}${sun(150, 106, 20)}`))}${when("3", at(50, 54, `${pane(190, 150, "#26305e")}${moon(126, 44, 18)}`))}
	${when("0", at(330, 118, clock(7, 45, 56)))}${when("1", at(330, 118, clock(2, 30, 56)))}${when("2", at(330, 118, clock(6, 30, 56)))}${when("3", at(330, 118, clock(9, 0, 56)))}
	${when("0 1 2", at(472, 390, figure("taylor", { mood: "happy", glance: 4, right: [48, -112, 66, -138] })))}
	${when("0", `${at(610, 390, table(170))}${at(610, 296, plateOf(`${at(-16, 0, toast, 0.8, -8)}${at(16, 0, toast, 0.8, 10)}`))}`)}
	${when("0 1", at(736, 390, figure("leo", { mood: "happy", glance: -4, left: [-46, -112, -60, -140] })))}
	${when("2", at(720, 390, figure("leo", { mood: "happy", glance: -4, left: [-46, -112, -60, -140], holds: `<g transform="translate(34 -36)"><circle r="24" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0-10L10-2 6 9H-6L-10-2Z" fill="${INK}"/></g>` })))}
	${when("3", `${at(594, 392, bed)}${at(692, 298, head("leo", "happy"), 1.05)}${at(400, 390, figure("taylor", { mood: "happy", glance: 4, right: [50, -118, 60, -150] }))}`)}
	${when("0", speech(604, 86, "Good morning!", 116, 104), "drop-in")}${when("1", speech(588, 86, "Good afternoon!", 130, 104), "drop-in")}${when("2", speech(604, 86, "Good evening!", 106, 104), "drop-in")}${when("3", speech(604, 86, "Good night!", -150, 96), "drop-in")}`,
};


/* ---------- the word list ---------- */
const entry = (word: string, kind: string, colour: string, german: string): string =>
	`${line(word, 58, 100, INK, 60)}${line(kind, 58, 164, colour, 41)}${line(german, 58, 230, INK, 46)}`;
const eggs = Array.from({ length: 12 }, (_, i) => at(480 + (i % 4) * 74, 130 + Math.floor(i / 4) * 84, `<ellipse rx="24" ry="30" fill="#f6e2c4" stroke="#d9b98c" stroke-width="4"/>`)).join("");
export const wordList: Picture = {
	label:
		"Aufgeschlagene Wörterliste mit Wort, Abkürzung und Übersetzung; daneben ein Bild zum Wort: Buch, grüner Stift, zuhören, wir, unter dem Tisch oder zwölf Eier",
	art: `${indoor("#e9e2f0", "#a4795a", "#75523a")}
	<path d="M24 30H400V268H24Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><path d="M24 30H400" stroke="${PURPLE}" stroke-width="12"/>
	${when("0", `${line("Word list", 58, 104, INK, 56)}${line("[n]  [v]  [adj]", 58, 188, PURPLE, 48)}`)}
	${when("1", entry("book", "[n] = noun", BLUE, "Buch"), "drop-in")}${when("2", entry("green", "[adj] = adjective", GREEN, "grün"), "drop-in")}${when("3", entry("listen", "[v] = verb", RED, "zuhören"), "drop-in")}${when("4", entry("we", "[pron] = pronoun", PURPLE, "wir"), "drop-in")}${when("5", entry("under", "[prep]", BROWN, "unter"), "drop-in")}${when("6", entry("twelve", "[number]", TEAL, "zwölf"), "drop-in")}
	${at(118, 392, book("#4d86b8", 118, 88))}${at(300, 394, plant())}
	${when("0", `${at(590, 390, figure("leo", { mood: "think", glance: -4, right: [52, -112, 30, -138] }))}${at(690, 130, thought(130, 100, -66, 66, text("?", 66, PURPLE)))}`)}
	${when("1", at(590, 330, book("#d9513f", 150, 190)), "drop-in")}
	${when("2", at(690, 220, pencil(230, "#2f9a4c"), 1.4, -24), "drop-in")}
	${when("3", `${at(590, 390, figure("leo", { mood: "happy", left: [-46, -128, -30, -158], right: [46, -128, 30, -158] }), 1.2)}<path d="M560 196C560 150 620 150 620 196" fill="none" stroke="${INK}" stroke-width="8"/><path d="M548 184h16v34h-16ZM616 184h16v34h-16Z" fill="${RED}"/>${at(676, 200, waves("#e9574b"), 1.3)}`, "drop-in")}
	${when("4", `${at(530, 390, figure("mia", { mood: "sing", left: [-46, -140, -52, -186] }), 1.1)}${at(650, 390, figure("leo", { mood: "sing", right: [46, -140, 52, -186] }), 1.1)}`, "drop-in")}
	${when("5", `${at(600, 390, table(320, "#d9a066", 170))}${at(600, 390, catSitting(), 0.92)}`, "drop-in")}
	${when("6", eggs, "drop-in")}`,
};

/* ---------- two vowels ---------- */
const bigFace = (mouth: string): string =>
	`<path d="M60 0H400V210C400 340 320 400 230 400S60 340 60 210Z" fill="#f2c8a2"/><path d="M212 90Q196 140 214 150H246" fill="none" stroke="#d49a6e" stroke-width="8" stroke-linecap="round"/><circle cx="96" cy="190" r="26" fill="#eda98a" opacity=".6"/><circle cx="364" cy="190" r="26" fill="#eda98a" opacity=".6"/>${at(230, 260, mouth)}`;
const smile = `<path d="M-104-16Q0 6 104-16 70 40 0 42T-104-16Z" fill="#c4505c"/><path d="M-84-6Q0 14 84-6L72 10Q0 30-72 10Z" fill="#fff"/>`;
const open = `<path d="M-70-14Q0-44 70-14 62 50 0 56T-70-14Z" fill="#c4505c"/><path d="M-52-8Q0-28 52-8 46 38 0 42T-52-8Z" fill="#5a1f2c"/><path d="M-46-10Q0-28 46-10L42 2H-42Z" fill="#fff"/><path d="M-30 34C-20 14 20 14 30 34 16 44-16 44-30 34Z" fill="#ef8a94"/>`;
const long = `<g class="drift"><path d="M460 330q18-22 36 0t36 0 36 0 36 0 36 0 36 0 36 0" fill="none" stroke="${BLUE}" stroke-width="13" stroke-linecap="round"/></g>`;
const short = `<circle class="quiver" cx="600" cy="330" r="15" fill="#a14a1c"/>`;
const wool = `<path d="M-26 0V-22M-8 0V-22M14 0V-22M30 0V-22" stroke="#3a3540" stroke-width="7"/><g fill="#fdfaf0"><circle cx="-24" cy="-40" r="20"/><circle cx="0" cy="-48" r="24"/><circle cx="26" cy="-42" r="21"/><circle cx="4" cy="-30" r="22"/></g><ellipse cx="-44" cy="-50" rx="15" ry="19" fill="#3a3540"/><circle cx="-48" cy="-54" r="3.500" fill="#fff"/>`;
const dish = `<ellipse cy="0" rx="62" ry="17" fill="#fff" stroke="#c9d3dc" stroke-width="4"/><path d="M-36-4C-30-34 30-34 36-4Z" fill="#c98545"/><circle cx="-14" cy="-26" r="10" fill="#5fa84c"/><circle cx="14" cy="-24" r="10" fill="#d2423a"/>`;
const vowel = (look: string, wide: boolean, word: string, icon: string): string =>
	when(look, `${bigFace(wide ? smile : open)}${at(510, 90, text(wide ? "/iː/" : "/e/", 100, wide ? BLUE : "#a14a1c"))}${icon}${at(600, 236, text(word, 78, INK))}${wide ? long : short}`, "drop-in");
export const twoSounds: Picture = {
	label:
		"Großer Mund: beim langen /iː/ sind die Lippen breit wie beim Lächeln, beim kurzen /e/ ist der Mund offen; daneben Wort, Bild und Dauer des Lauts",
	art: `<rect width="800" height="400" fill="#e3eef4"/>
	${when("0", `${bigFace(`<path d="M-60 0Q0 34 60 0" fill="none" stroke="#c4505c" stroke-width="16" stroke-linecap="round"/>`)}${at(600, 140, text("/iː/", 96, BLUE))}${at(600, 266, text("/e/", 96, "#a14a1c"))}`)}
	${vowel("1", true, "sheep", at(700, 130, wool, 1.2))}${vowel("2", false, "friend", `${at(670, 104, head("mia"), 0.96)}${at(732, 104, head("leo"), 0.96)}`)}${vowel("3", true, "meal", at(700, 112, dish))}${vowel("4", false, "pen", at(740, 96, pencil(110, "#2f66b0"), 1, -18))}`,
};
