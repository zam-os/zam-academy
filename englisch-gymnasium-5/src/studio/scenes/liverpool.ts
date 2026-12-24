// Pictures of the fifth stop, Liverpool: verbs that change with time. The
// travelling s, habit or now, a pool with rules, wishes, and yesterday.
import { figure, type Who } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	INK,
	label,
	PURPLE,
	RED,
	speech,
	TEAL,
} from "./ink";
import { at, move, type Picture, when } from "./picture";
import {
	board,
	book,
	cloud,
	dog,
	heart,
	house,
	indoor,
	openBook,
	outdoor,
	pane,
	table,
	text,
	thought,
	tree,
	tv,
} from "./props";
import { badge, stand, station, TRACK, train } from "./trains";

/* ---------- the travelling s ---------- */
const racket = at(66, -150, `<g transform="rotate(28)"><path d="M0 44V12" stroke="#8a5a3a" stroke-width="9" stroke-linecap="round"/><ellipse cy="-16" rx="22" ry="28" fill="#fdfaf0" stroke="${RED}" stroke-width="7"/><path d="M-18-16H18M0-40V8M-15-30H15M-15-2H15" stroke="#b9b09a" stroke-width="2"/></g>`);
const sTrain = train(
	{
		yes: { colour: TEAL, says: { 4: "Yes," } },
		does: { colour: PURPLE, says: { 2: "doesn’t", 3: "Does", 4: "does." } },
		who: { colour: BLUE, says: { 0: "I", 1: "She", 2: "She", 3: "she", 4: "she" } },
		play: { colour: RED, says: { 0: "play", 1: "plays", 2: "play", 3: "play" } },
		tennis: { colour: BROWN, says: { 0: "tennis.", 1: "tennis.", 2: "tennis.", 3: "tennis?" } },
	},
	["who play tennis", "who play tennis", "who does play tennis", "does who play tennis", "yes who does"],
);
export const sJumps: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Peter und Anna mit Tennisschlägern; ein goldenes s sitzt auf plays und springt bei doesn’t und Does auf das Hilfsverb",
	art: `${station}${when("0", stand("peter", 220, { right: [44, -110, 60, -130], holds: racket }))}${when("!0", stand("peter", 220, { mood: "happy", right: [50, -112, 84, -124] }))}${when("0 1 3 4", stand("anna", 580, { right: [44, -110, 60, -130], holds: racket }))}${when("2", stand("anna", 580, { mood: "think", left: [-46, -84, -16, -88], right: [46, -84, 16, -88], holds: at(0, -84, openBook(74)) }))}${when("3", at(330, 116, text("?", 110, RED)), "drop-in")}${sTrain.art}
	${move(`0:80,120 1:${Math.round(sTrain.x("play", 1)) + 44},${TRACK - 80} ${[2, 3, 4].map((look) => `${look}:${Math.round(sTrain.x("does", look)) + 30},${TRACK - 80}`).join(" ")}`, badge("s"))}`,
};

/* ---------- usually or right now ---------- */
const week = (marks: number[], colour: string): string =>
	`<rect x="-150" y="-66" width="300" height="132" rx="12" fill="#fff" stroke="#8b93a3" stroke-width="4"/><path d="M-150-66H150V-34H-150Z" fill="${colour}"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${-138 + i * 57}" y="-20" width="48" height="66" rx="6" fill="${marks.includes(i) ? colour : "#e8ebf0"}"/>${marks.includes(i) ? `<path d="M${-126 + i * 57} 14l9 11 16-24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`).join("")}`;
const eye = `<path d="M-80 0Q0-76 80 0 0 76-80 0Z" fill="#fff" stroke="${INK}" stroke-width="7"/><circle r="28" fill="${RED}"/><circle r="13" fill="${INK}"/><circle cx="8" cy="-9" r="6" fill="#fff"/>`;
const ball = `<circle r="26" fill="#fff" stroke="#8b97a5" stroke-width="3"/><path d="M0-10L10-3 6 9H-6L-10-3Z" fill="${INK}"/><path d="M0-26V-10M24-8L10-3M15 21L6 9M-15 21L-6 9M-24-8L-10-3" stroke="${INK}" stroke-width="3"/>`;
const reading = { mood: "happy" as const, left: [-46, -84, -16, -88] as [number, number, number, number], right: [46, -84, 16, -88] as [number, number, number, number], holds: at(0, -84, openBook(74)) };
const cake = `<path d="M-50 0V-36H50V0Z" fill="#f0c892"/><path d="M-50-36Q-38-22-26-36-14-22-2-36 10-22 22-36 36-22 50-36V-44H-50Z" fill="#e27d95"/><path d="M0-44V-62" stroke="#5b8fd0" stroke-width="6"/><path d="M0-76q8 8 0 14q-8-6 0-14Z" fill="#ffb52e"/>`;
const often = (look: string, who: Who, extra: string, marks: number[], verb: string): string =>
	when(look, `${at(210, 384, figure(who, { mood: "happy" }), 1.28)}${extra}${at(556, 130, week(marks, BLUE), 1.1)}${label(556, 290, verb, BLUE, "#fff", 52)}`, "drop-in");
export const nowOrOften: Picture = {
	label:
		"Links ein Kind, rechts ein Wochenplan für das, was regelmäßig passiert, oder ein Auge für das, was gerade passiert; darunter das Verb",
	art: `<rect width="800" height="400" fill="#e3ecf5"/><path d="M0 330H800V400H0Z" fill="#a9c0d6"/>
	${when("0", `${at(210, 384, figure("peter", { mood: "happy" }), 1.28)}${at(500, 130, week([0, 1, 2, 3, 4], BLUE), 0.8)}${at(712, 130, eye, 0.86)}${label(560, 290, "often or now?", "#fffdf6", INK, 50)}`)}
	${often("1", "peter", `<g class="bounce">${at(330, 356, ball)}</g>`, [0, 2], "plays football")}
	${when("2", `${at(210, 384, figure("peter", reading), 1.28)}${at(560, 120, eye, 1.2)}${label(560, 290, "is reading", RED, "#fff", 52)}`, "drop-in")}
	${often("3", "anna", `<path d="M268 300h30c12 0 16 8 16 20v44c0 10-6 14-16 14h-30Z" fill="#c9372c"/>`, [0, 1, 2, 3, 4], "walks to school")}
	${when("4", `${at(180, 384, figure("anna", { mood: "sing", right: [48, -96, 92, -86] }), 1.28)}${at(344, 384, table(130, "#c98a55", 78))}${at(344, 300, cake)}${at(580, 120, eye, 1.2)}${label(570, 230, "is making a cake", RED, "#fff", 46)}`, "drop-in")}`,
};

/* ---------- live from the schoolyard ---------- */
export const YARD = {
	tom: [106, 250],
	jack: [262, 250],
	lucy: [400, 260],
	taylor: [640, 250],
} as const;
const doing = (id: keyof typeof YARD, value: string, x: number, y: number): string =>
	when(id, label(x, y, value), "drop-in");
export const yard: Picture = {
	label:
		"Schulhof in der Pause: Tom spielt Tischtennis, Jack läuft, Lucy sitzt auf der Bank mit einem Apfel, Mrs Taylor schreibt an eine Tafel",
	art: `${outdoor("#a9dbef", "#f4f8e2", "#b5d79c", "#c9c2b4")}${at(470, 64, cloud())}
	${at(106, 376, figure("tom", { mood: "happy", uniform: true, right: [50, -104, 64, -124], holds: `<ellipse cx="72" cy="-138" rx="15" ry="19" fill="${RED}"/>` }), 0.96)}<g class="bounce"><circle cx="196" cy="222" r="8" fill="#fff" stroke="#8b97a5" stroke-width="2"/></g>
	<g class="quiver">${at(262, 366, figure("jack", { mood: "sing", uniform: true, left: [-50, -112, -30, -140], right: [50, -92, 34, -72] }), 0.94)}</g><path d="M190 290H216M182 318H212" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
	<path d="M316 330H486V342H316ZM330 342V384M472 342V384" fill="#a8703a" stroke="#a8703a" stroke-width="8"/>${at(400, 384, figure("lucy", { mood: "happy", uniform: true, seated: true, right: [38, -96, 20, -124], holds: `<circle cx="18" cy="-128" r="11" fill="#d2423a"/>` }), 0.96)}
	${at(716, 212, board(150, 150), 1)}<path d="M664 170H756M664 200H730" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M660 290V384M772 290V384" stroke="#7a4d2c" stroke-width="9"/>${at(600, 384, figure("taylor", { mood: "happy", right: [46, -128, 70, -164] }), 0.98)}
	${doing("tom", "is playing", 128, 104)}${doing("jack", "is running", 270, 44)}${doing("lucy", "is sitting", 414, 118)}${doing("taylor", "is writing", 640, 60)}`,
};

/* ---------- rules at the pool ---------- */
export const POOL = {
	swim: [214, 286],
	shower: [112, 120],
	run: [510, 176],
	towels: [710, 140],
} as const;
const goggles = `<path d="M-22-148H22" stroke="${INK}" stroke-width="5"/><circle cx="-11" cy="-146" r="9" fill="#9fdcf0" stroke="${INK}" stroke-width="4"/><circle cx="11" cy="-146" r="9" fill="#9fdcf0" stroke="${INK}" stroke-width="4"/>`;
const ban = `<circle r="48" fill="#fff" stroke="${RED}" stroke-width="12"/><circle cx="8" cy="-24" r="8" fill="${INK}"/><path d="M4-12L-4 8 10 18 6 32M-4 8L-14 20-28 18M4-10L18-2 26-10M2-10L-12-8-18 2" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-32-32L32 32" stroke="${RED}" stroke-width="9"/>`;
const caption = (look: string, value: string, colour: string): string =>
	when(look, label(400, 356, value, colour, "#fff", 48), "drop-in");
export const pool: Picture = {
	label:
		"Schwimmbad in Liverpool: links eine Dusche, vorn das Becken, in der Mitte ein Schild gegen Rennen, rechts ein Regal mit Handtüchern; je nach Wahl schwimmt, duscht, rennt oder wartet ein Kind",
	art: `<rect width="800" height="400" fill="#d6eef2"/><path d="${Array.from({ length: 9 }, (_, i) => `M${i * 100} 0V230`).join("")}M0 58H800M0 116H800M0 174H800" stroke="#bfe0e6" stroke-width="4"/><path d="M0 218H800V262H0Z" fill="#e9dcc3"/><path d="M0 256H800V400H0Z" fill="#37a3c4"/><path d="M0 256H800V268H0Z" fill="#fffdf6"/><path d="M30 304q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#8fd6e8" stroke-width="6" stroke-linecap="round"/><path d="M0 392q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#8fd6e8" stroke-width="6"/>
	<path d="M60 30H112V52" fill="none" stroke="#7f93a0" stroke-width="10"/><path d="M84 52H140L150 68H74Z" fill="#7f93a0"/>${at(400, 74, ban)}
	<path d="M632 70H792V84H632ZM632 154H792V168H632Z" fill="#a8733f"/>${[["#d94f70", 0], ["#f2b632", 1], ["#2f9a7b", 2]].map(([colour, i]) => `${at(662 + Number(i) * 50, 68, `<path d="M-20 0V-14H20V0ZM-20-18V-32H20V-18Z" fill="${colour}"/>`)}${at(662 + Number(i) * 50, 152, `<path d="M-20 0V-14H20V0ZM-20-18V-32H20V-18Z" fill="${colour}"/>`)}`).join("")}
	${when("1", `<svg x="100" y="150" width="240" height="150" viewBox="100 150 240 150">${at(214, 370, figure("peter", { mood: "happy", wears: { top: "#e07a3a", trim: "#f0c39b" }, left: [-62, -84, -96, -108], right: [62, -84, 96, -108], holds: goggles }), 1.02)}</svg><path d="M120 300q24-16 48 0t48 0 48 0 48 0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`, "drop-in")}
	${when("2", `${at(112, 256, figure("sam", { mood: "sing", wears: { top: "#e07a3a", trim: "#f0c39b" }, left: [-44, -120, -26, -150], right: [44, -120, 26, -150] }), 0.92)}<path d="M84 72V196M98 72V120M112 72V96M126 72V120M140 72V196" stroke="#5fb8d6" stroke-width="5" stroke-dasharray="14 12" stroke-linecap="round"/>`, "drop-in")}
	${when("3", `<g class="quiver">${at(560, 256, figure("jack", { mood: "sing", left: [-50, -112, -30, -140], right: [50, -92, 34, -72] }), 0.96)}</g><path d="M470 180H500M462 210H498" stroke="#8fa9b8" stroke-width="7" stroke-linecap="round"/>`, "drop-in")}
	${when("4", `${at(570, 256, figure("lucy", { mood: "happy", right: [46, -120, 66, -140] }), 0.96)}<path d="M632 200L650 218 686 178" fill="none" stroke="${GREEN}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`, "drop-in")}
	${caption("1", "Peter can swim.", BLUE)}${caption("2", "You must have a shower.", PURPLE)}${caption("3", "You mustn’t run.", RED)}${caption("4", "You needn’t bring a towel.", GREEN)}`,
};

/* ---------- likes and wishes ---------- */
const spinach = `<ellipse rx="52" ry="13" fill="#fff" stroke="#b9c6ce" stroke-width="4"/><path d="M-34-4C-40-26-16-30-10-22-6-38 18-36 18-22 34-28 42-8 30-2 10 4-20 4-34-4Z" fill="#3f8a4c"/>`;
export const likes: Picture = {
	label:
		"Wechselnde Szenen im Wohnzimmer: Mia liest mit Herzchen, Mia wünscht sich beim Abspülen ein Buch, Mia reicht Sam ein Buch, zwei Kinder verziehen vor Spinat das Gesicht",
	art: `${indoor("#f2e3d2", "#b98a5e", "#8a6038")}${at(630, 70, pane(150, 120, "#a9d5ec"))}
	${when("0", `${at(300, 372, figure("mia", { mood: "happy" }), 1.2)}${at(520, 372, figure("sam", { mood: "happy" }), 1.2)}${at(410, 316, book("#d9513f", 60, 76))}`)}
	${when("1", `${at(400, 320, figure("mia", reading), 1.24)}${at(270, 120, heart(1.4))}${at(540, 90, heart(1))}${label(400, 362, "I like reading.", BLUE, "#fff", 50)}`, "drop-in")}
	${when("2", `${at(250, 330, table(280, "#c98a55", 96))}${at(350, 232, `${[0, 1, 2, 3].map((i) => `<ellipse cy="${-i * 11}" rx="44" ry="10" fill="#fff" stroke="#9fb3c0" stroke-width="3"/>`).join("")}`)}${at(180, 330, figure("mia", { mood: "worried", right: [48, -96, 80, -92], holds: '<ellipse cx="90" cy="-98" rx="28" ry="9" fill="#fff" stroke="#9fb3c0" stroke-width="3"/>' }), 1.2)}${at(420, 92, thought(150, 124, -120, 36, at(0, 52, book("#d9513f", 66, 84))))}${label(400, 362, "I’d like to read.", PURPLE, "#fff", 50)}`, "drop-in")}
	${when("3", `${at(250, 330, figure("mia", { mood: "sing", right: [50, -100, 96, -104] }), 1.2)}${at(400, 236, book("#d9513f", 60, 76))}${at(560, 330, figure("sam", { mood: "worried", left: [-46, -100, -80, -100] }), 1.2)}${label(400, 362, "I’d like you to read.", GREEN, "#fff", 50)}`, "drop-in")}
	${when("4", `${at(400, 340, table(360, "#c98a55", 90))}${at(180, 340, figure("tom", { mood: "worried" }), 1.12)}${at(620, 340, figure("lucy", { mood: "worried" }), 1.12)}${at(310, 244, spinach)}${at(494, 244, spinach)}${speech(256, 48, "I don’t like spinach.", -60, 100)}${speech(400, 142, "I don’t either.", 176, 46)}`, "drop-in")}`,
};

/* ---------- the travelling past ---------- */
const pastTrain = train(
	{
		did: { colour: PURPLE, says: { 1: "didn’t", 2: "Did" } },
		they: { colour: BLUE, says: { 0: "They", 1: "They", 2: "they" } },
		go: { colour: RED, says: { 0: "went", 1: "go", 2: "go" } },
		home: { colour: BROWN, says: { 0: "home.", 1: "home.", 2: "home?" } },
	},
	["they go home", "they did go home", "did they go home"],
);
export const pastJumps: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Anna und Tom vor einem Haus; eine goldene Sanduhr sitzt auf went und springt bei didn’t und Did auf das Hilfsverb; went wird wieder go",
	art: `${station}${at(610, 246, house("#e8a27c", "#a94f43"), 1.1)}${when("0", `${stand("anna", 440, { right: [46, -110, 72, -130] })}${stand("tom", 330)}`)}${when("1 2", `${stand("anna", 220)}${stand("tom", 120)}`)}${when("1", `<path d="M530 110L690 240M690 110L530 240" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>`, "drop-in")}${when("2", at(466, 140, text("?", 110, RED)), "drop-in")}${pastTrain.art}
	${move([0, 1, 2].map((look) => `${look}:${Math.round(pastTrain.x(look === 0 ? "go" : "did", look))},${TRACK - 84}`).join(" "), `<g class="breathe"><circle r="36" fill="#ffcf3f" stroke="#8a5200" stroke-width="4"/><path d="M-14-20H14L3 0 14 20H-14L-3 0Z" fill="#fff" stroke="#5a3a00" stroke-width="5" stroke-linejoin="round"/><path d="M-9 18H9L2 6H-2Z" fill="#8a5200"/></g>`)}`,
};

/* ---------- photos from last Saturday ---------- */
export const PHOTOS = {
	home: [150, 100],
	park: [402, 104],
	dog: [652, 100],
	pizza: [150, 300],
	film: [402, 300],
	rain: [652, 300],
} as const;
const photo = (id: keyof typeof PHOTOS, turn: number, art: string): string => {
	const [x, y] = PHOTOS[id];
	return `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-112" y="-88" width="224" height="178" rx="6" fill="#fffdf6"/><svg x="-100" y="-76" width="200" height="144" viewBox="0 0 352 254">${art}</svg></g>`;
};
const parkArt = `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#9cc87e")}`;
const roomArt = (wall: string): string => `<rect width="352" height="254" fill="${wall}"/><path d="M0 206H352V254H0Z" fill="#b98a5e"/>`;
export const album: Picture = {
	label:
		"Fotoalbum mit sechs Fotos: Mia auf dem Sofa, zwei Kinder unter einem Baum, ein Hund, Pizza auf dem Teller, ein Fernseher und ein Regentag",
	art: `<rect width="800" height="400" fill="#7a5a86"/><path d="M400 0V400" stroke="#5f4169" stroke-width="10"/>
	${photo("home", -3, `${roomArt("#f3e3c4")}<path d="M60 120H292V210H60Z" fill="#3f8f8a"/><path d="M40 150H76V226H40ZM276 150H312V226H276Z" fill="#2c6f6b"/>${at(176, 236, figure("mia", { mood: "happy", seated: true }), 1.1)}`)}
	${photo("park", 2, `${parkArt}${at(270, 230, tree("#5d9c4e", 1.2))}${at(90, 236, figure("mia", { mood: "happy" }), 1.08)}${at(176, 236, figure("sam", { mood: "happy" }), 1.08)}`)}
	${photo("dog", -2, `${parkArt}${at(170, 220, dog(), 1.7)}`)}
	${photo("pizza", 3, `${roomArt("#dfeecb")}<ellipse cx="176" cy="150" rx="140" ry="72" fill="#fff" stroke="#b9c6ce" stroke-width="6"/><ellipse cx="176" cy="142" rx="112" ry="52" fill="#e0a04a"/><ellipse cx="176" cy="140" rx="96" ry="42" fill="#d9482b"/><g fill="#fff0c2"><circle cx="130" cy="130" r="12"/><circle cx="190" cy="122" r="11"/><circle cx="220" cy="150" r="12"/><circle cx="160" cy="158" r="11"/></g>`)}
	${photo("film", -2, `${roomArt("#cdd6ea")}${at(176, 216, tv(`<path d="M-60 20L-20-30 14 6 34-14 70 20Z" fill="#fff"/>`), 1.2)}`)}
	${photo("rain", 2, `<rect width="352" height="254" fill="#8fa3b3"/><path d="M0 210Q90 180 180 208T352 200V254H0Z" fill="#6f8a72"/>${at(176, 90, cloud("#dfe6ea"), 1.7)}<path d="M100 130l-14 40M150 136l-14 40M200 136l-14 40M250 130l-14 40" stroke="#e4f3fb" stroke-width="8" stroke-linecap="round"/>`)}`,
};
