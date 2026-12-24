// Pictures of the sixth stop, Cardiff: subjects, a snack bar, clothes for Sam,
// Mia's day and festivals through the year.
import { figure } from "../people";
import {
	BLUE,
	glow,
	INK,
	label,
	line,
	PURPLE,
	RED,
	speech,
} from "./ink";
import { at, type Picture, when } from "./picture";
import {
	bunny,
	clock,
	house,
	indoor,
	moon,
	night,
	openBook,
	outdoor,
	pane,
	pencil,
	star,
	sun,
	table,
	text,
	tree,
} from "./props";

/* ---------- subjects ---------- */
const chalk = (value: string): string => `<rect x="386" y="36" width="380" height="188" rx="8" fill="#2d6350" stroke="#8a5a3a" stroke-width="12"/>${at(576, 130, text(value, 64, "#ffffff"))}`;
const beaker = `<path d="M-18-92H18V-60L46-6Q48 6 34 6H-34Q-48 6-46-6L-18-60Z" fill="#e6f6fa" stroke="#7f93a0" stroke-width="5"/><path d="M-32-26H32L42-6Q42 2 32 2H-32Q-42 2-42-6Z" fill="#54c078"/><g class="breathe" fill="#8fe0a8"><circle cx="-8" cy="-112" r="11"/><circle cx="12" cy="-134" r="15"/><circle cx="-12" cy="-158" r="10"/></g>`;
const easel = `<path d="M-60 0L0-230 60 0M0-230V0" fill="none" stroke="#8a5a3a" stroke-width="9"/><rect x="-78" y="-206" width="156" height="120" fill="#fff" stroke="#c9b99a" stroke-width="4"/>${at(38, -176, sun(0, 0, 14))}<path d="M-74-90V-110Q-30-146 4-116 40-140 74-112V-90Z" fill="#7cbb66"/>`;
const notes = `<g class="drift" fill="${PURPLE}"><path d="M0 0v-56l30-9v54" fill="none" stroke="${PURPLE}" stroke-width="7"/><ellipse cx="-8" cy="2" rx="12" ry="8"/><ellipse cx="22" cy="-9" rx="12" ry="8"/></g>`;
const flute = '<path d="M-4-124L78-140" stroke="#aeb9c6" stroke-width="10" stroke-linecap="round"/><path d="M26-130L70-138" stroke="#6d7a89" stroke-width="4" stroke-dasharray="3 9"/>';
const football = `<circle r="26" fill="#fff" stroke="#8b97a5" stroke-width="3"/><path d="M0-10L10-3 6 9H-6L-10-3Z" fill="${INK}"/><path d="M0-26V-10M24-8L10-3M15 21L6 9M-15 21L-6 9M-24-8L-10-3" stroke="${INK}" stroke-width="3"/>`;
const named = (look: string, value: string): string =>
	when(look, label(214, 56, value, INK, "#fff", 52), "drop-in");
export const subjects: Picture = {
	label:
		"Sam in blauem Schulpullover: je nach Fach steht er an der Tafel mit Buchstaben oder Zahlen, am blubbernden Glas, an der Staffelei, mit Flöte oder in Sportkleidung am Ball",
	art: `${indoor("#eef0dc", "#b98a5e", "#8a6038")}
	${when("0", `${chalk("Monday")}${at(214, 376, figure("sam", { mood: "happy", uniform: true }), 1.24)}`)}
	${when("1", `${chalk("a b c")}${at(214, 376, figure("sam", { mood: "sing", uniform: true, left: [-46, -84, -16, -88], right: [46, -84, 16, -88], holds: at(0, -84, openBook(74)) }), 1.24)}`, "drop-in")}
	${when("2", `${chalk("6 · 7 = 42")}${at(300, 376, figure("sam", { mood: "think", uniform: true, right: [52, -120, 78, -156] }), 1.24)}`, "drop-in")}
	${when("3", `${at(500, 376, table(300, "#c98a55", 100))}${at(500, 270, beaker, 1.1)}${at(240, 376, figure("sam", { mood: "sing", uniform: true, right: [54, -100, 98, -104], holds: '<g fill="#cfeaf6" stroke="#33303c" stroke-width="4"><circle cx="-11" cy="-146" r="10"/><circle cx="11" cy="-146" r="10"/></g>' }), 1.24)}`, "drop-in")}
	${when("4", `${at(560, 384, easel, 1.3)}${at(300, 376, figure("sam", { mood: "happy", uniform: true, right: [52, -118, 84, -128], holds: `<path d="M80-130L108-158" stroke="#8a5a3a" stroke-width="7" stroke-linecap="round"/><path d="M103-156l12-12 4 14Z" fill="${RED}"/>` }), 1.24)}`, "drop-in")}
	${when("5", `${at(300, 376, figure("sam", { mood: "happy", uniform: true, left: [-26, -100, 26, -128], right: [46, -106, 62, -134], holds: flute }), 1.24)}${at(480, 210, notes, 1.2)}${at(590, 150, notes, 1.4)}`, "drop-in")}
	${when("6", `<path d="M470 376V160H740V376" fill="none" stroke="#fff" stroke-width="13"/><path d="${Array.from({ length: 7 }, (_, i) => `M${508 + i * 32} 166V376`).join("")}M476 212H734M476 262H734M476 312H734" stroke="#dfe6d2" stroke-width="3"/>${at(260, 376, figure("sam", { mood: "sing", wears: { top: "#e07a3a", trim: "#f0c39b", legs: "#fffdf6" }, left: [-50, -112, -76, -132], right: [50, -92, 76, -84] }), 1.24)}<g class="bounce">${at(400, 346, football)}</g>`, "drop-in")}
	${named("1", "English")}${named("2", "maths")}${named("3", "science")}${named("4", "art")}${named("5", "music")}${named("6", "PE")}`,
};

/* ---------- a timetable for two days ---------- */
const ROWS: [string, string, string][] = [
	["9:00", "English", "maths"],
	["10:00", "science", "art"],
	["11:00", "break", "break"],
	["11:30", "PE", "history"],
	["1:30", "music", "English"],
];
/** The middle of a cell: day 0 is Monday, day 1 is Tuesday. */
export const cell = (day: 0 | 1, row: number): [number, number] => [342 + day * 298, 106 + row * 60];
const HUES = ["#cfe2fa", "#cfeed4", "#f1ead9", "#fde3ab", "#e4d5f7"];
export const timetable: Picture = {
	label:
		"Sams Stundenplan auf Englisch für Montag und Dienstag mit fünf Zeilen von 9 Uhr bis halb zwei, in der Mitte die Pause",
	art: `<rect width="800" height="400" fill="#c9a97a"/><rect x="14" y="8" width="772" height="384" rx="12" fill="#fffdf6" stroke="#8a6a3f" stroke-width="5"/>${line("Monday", 258, 56, RED, 44)}${line("Tuesday", 552, 56, RED, 44)}
	${ROWS.map(([time, monday, tuesday], i) => `${line(time, 36, 121 + i * 60, "#54504a", 42)}<rect x="196" y="${80 + i * 60}" width="290" height="53" rx="9" fill="${HUES[i]}"/><rect x="494" y="${80 + i * 60}" width="284" height="53" rx="9" fill="${HUES[i === 2 ? 2 : (i + 3) % 5]}"/>${line(monday, 222, 121 + i * 60, INK, 42)}${line(tuesday, 520, 121 + i * 60, INK, 42)}`).join("")}`,
};

/* ---------- at the snack bar ---------- */
const sandwich = `<path d="M-36 0L0-34 36 0Z" fill="#f3dcae" stroke="#c98545" stroke-width="4" stroke-linejoin="round"/><path d="M-30-6H30" stroke="#5fa84c" stroke-width="6"/><path d="M-26-12H26" stroke="#f7c948" stroke-width="6"/>`;
const appleOne = `<path d="M0-30C-20-38-26-14-16-2-10 4-4 0 0 0 4 0 10 4 16-2 26-14 20-38 0-30Z" fill="#d2423a"/><path d="M0-30Q0-38 7-42" stroke="#5c4632" stroke-width="4" stroke-linecap="round" fill="none"/>`;
const juice = `<path d="M-15-62H15V0H-15Z" fill="#f08a2c"/><path d="M-9-78H9V-62H-9Z" fill="#fffdf5"/><path d="M-15-44H15V-20H-15Z" fill="#fff" opacity=".85"/>`;
const said = (look: string, art: string): string => when(look, art, "drop-in");
export const snackBar: Picture = {
	label:
		"Imbiss in Cardiff: Mia bestellt an der Theke; darauf stehen belegte Brote, Äpfel und Saft; Sprechblasen zeigen das Gespräch",
	art: `${indoor("#f7e6c4", "#b98a5e", "#8a6038")}<path d="M330 20H800V60H330Z" fill="#2f8f7b"/>${at(565, 42, text("Snack Bar", 36, "#fff"))}
	${at(630, 330, figure("jack", { mood: "happy", wears: { top: "#fffdf6", trim: "#d9d2bf" }, left: [-48, -108, -74, -120] }), 1.24)}
	${when("0 1 2 3", at(180, 384, figure("mia", { mood: "happy", right: [48, -112, 72, -128] }), 1.16))}${when("4", at(180, 384, figure("mia", { mood: "sing", left: [-46, -140, -56, -186], right: [44, -100, 34, -116], holds: at(40, -112, sandwich, 0.8) }), 1.16))}
	<path d="M340 280H800V400H340Z" fill="#c4754a"/><path d="M324 262H800V288H324Z" fill="#e6c28c"/><path d="M430 312V384M530 312V384M630 312V384M730 312V384" stroke="#a85f38" stroke-width="6"/>
	${when("!4", at(420, 262, sandwich))}${at(500, 262, sandwich)}${at(712, 262, appleOne)}${at(752, 262, appleOne)}${at(732, 236, appleOne)}${[380].map((x) => at(x, 262, juice, 0.8)).join("")}
	${said("0", speech(360, 100, "Can I help you?", 196, 66))}${said("1", speech(330, 98, "A sandwich, please.", -100, 86))}${said("2", speech(330, 98, "How much is that?", -100, 86))}${said("3", speech(330, 100, "It’s three pounds.", 226, 66))}${said("4", speech(350, 98, "Thank you. Bye!", -120, 86))}`,
};
const many = (id: string, n: number, art: (i: number) => string): string =>
	Array.from({ length: n }, (_, i) => when(Array.from({ length: n - i }, (_, k) => `${id}${i + 1 + k}`).join(" "), art(i), "drop-in")).join("");
export const tray: Picture = {
	label: "Tablett mit drei Feldern für belegte Brote, Äpfel und Saft; unter jedem Feld steht das englische Wort",
	art: `<rect width="800" height="400" fill="#e6c28c"/><path d="M0 330H800V400H0Z" fill="#c98f5a"/><rect x="24" y="24" width="752" height="324" rx="34" fill="#3f8f8a"/><rect x="44" y="44" width="712" height="284" rx="22" fill="#5fb0aa"/><path d="M282 60V312M518 60V312" stroke="#3f8f8a" stroke-width="7" stroke-dasharray="14 12"/>
	${many("s", 3, (i) => at(164 + (i === 2 ? 0 : i * 92 - 46), i === 2 ? 126 : 210, sandwich, 1.1))}${many("a", 4, (i) => at(400 + (i % 2) * 84 - 42, 210 - (i >> 1) * 80, appleOne, 1.4))}${many("j", 3, (i) => at(640 + i * 70 - 70, 218, juice, 1.6))}
	${label(164, 282, "sandwiches", "#fffdf6", INK, 38)}${label(400, 282, "apples", "#fffdf6", INK, 38)}${label(636, 282, "juice", "#fffdf6", INK, 38)}`,
};

/* ---------- clothes for Sam ---------- */
const cap = `<path d="M-33-170C-34-212 34-212 33-170Z" fill="#d2423a"/><path d="M-4-172H58C58-161 38-160-4-163Z" fill="#a8322b"/><circle cy="-202" r="5" fill="#a8322b"/>`;
const shirtFlat = `<path d="M-22-112Q0-98 22-112L44-104 62-70 42-60 36-70V0H-36V-70L-42-60-62-70-44-104Z" fill="#fffdf6" stroke="#b9b09a" stroke-width="4" stroke-linejoin="round"/>`;
const jacketFlat = `<path d="M-20-112L0-98 20-112 44-104 64-36 42-28 36-60V0H-36V-60L-42-28-64-36-44-104Z" fill="#2f8f5b" stroke="#1f6f42" stroke-width="4" stroke-linejoin="round"/><path d="M0-98V0" stroke="#fff" stroke-width="5"/>`;
const legsFlat = (colour: string, dark: string): string =>
	`<path d="M-32-112H32L42 6H8L0-68-8 6H-42Z" fill="${colour}" stroke="${dark}" stroke-width="4" stroke-linejoin="round"/><path d="M-32-98H32" stroke="${dark}" stroke-width="4"/>`;
const zip = '<path d="M-14-112L0-98 14-112" fill="none" stroke="#fff" stroke-width="5"/><path d="M0-98V-54" stroke="#fff" stroke-width="4"/>';
const samIn = (jacket: boolean, black: boolean): string =>
	figure("sam", {
		mood: "happy",
		wears: {
			...(jacket ? { top: "#2f8f5b", trim: "#1f6f42" } : { top: "#fffdf6", trim: "#f0c39b" }),
			legs: black ? "#2a2730" : "#3b62a3",
		},
		...(jacket ? { holds: zip } : {}),
	});
export const dressUp: Picture = {
	label:
		"Sam vor einer Kleiderstange: Je nach Auswahl trägt er T-Shirt oder Jacke, Jeans oder schwarze Hose, mit oder ohne rote Kappe; was er nicht trägt, hängt an der Stange",
	art: `${indoor("#f0e6f2", "#b98a5e", "#8a6038")}<path d="M380 60H790" stroke="#8b97a5" stroke-width="10" stroke-linecap="round"/><path d="M400 60V384M774 60V384" stroke="#8b97a5" stroke-width="8"/><path d="M470 60V84M590 60V84M700 60V84" stroke="#5b6478" stroke-width="6"/>
	${when("j0", at(470, 200, jacketFlat, 1.05), "drop-in")}${when("j1", at(470, 200, shirtFlat, 1.05), "drop-in")}${when("t0", at(590, 200, legsFlat("#2a2730", "#15131a"), 1.05), "drop-in")}${when("t1", at(590, 200, legsFlat("#3b62a3", "#22395f"), 1.05), "drop-in")}${when("c0", at(696, 300, cap, 1.05), "drop-in")}
	${glow(200, 240, 130, 160)}${at(200, 384, `${when("j0+t0", samIn(false, false))}${when("j0+t1", samIn(false, true))}${when("j1+t0", samIn(true, false))}${when("j1+t1", samIn(true, true))}${when("c1", cap, "drop-in")}`, 1.66)}
	${when("j0", label(470, 246, "jacket", "#fffdf6", INK, 38))}${when("j1", label(470, 246, "T-shirt", "#fffdf6", INK, 38))}${when("t0", label(604, 336, "black trousers", "#fffdf6", INK, 38))}${when("t1", label(604, 336, "blue jeans", "#fffdf6", INK, 38))}${when("c0", label(706, 176, "cap", "#fffdf6", INK, 38))}`,
};

/* ---------- Mia's day ---------- */
const toast = `<path d="M-26 0V-34C-36-46-22-58 0-58S36-46 26-34V0Z" fill="#e0a45c" stroke="#a9713a" stroke-width="4"/>`;

const plateOf = (inside: string): string =>
	`<ellipse rx="52" ry="12" fill="#fff" stroke="#c9d3dc" stroke-width="4"/>${inside}`;

const bed = `<path d="M-150-54H150V-14H-150Z" fill="#7a5a86"/><path d="M-160-120H-144V0H-160ZM144-84H160V0H144Z" fill="#5c4632"/><rect x="60" y="-88" width="84" height="38" rx="16" fill="#fff"/><path d="M-146-74C-80-96 0-92 66-78V-40H-146Z" fill="#8f7cc8"/>`;

const honey = `<path d="M-18 0V-34H18V0Z" fill="#f2a92e"/><rect x="-20" y="-44" width="40" height="12" rx="4" fill="#fffdf5"/><path d="M-12-24H12V-10H-12Z" fill="#fffdf5"/>`;

const does = (look: string, words: string): string =>
	when(look, label(440, 48, words, INK, "#fff", 46), "drop-in");
const hour = (look: string, h: number, m: number): string => when(look, at(82, 84, clock(h, m, 54)));
export const miasDay: Picture = {
	label:
		"Ein Tag von Mia mit Uhr: aufstehen, Toast mit Honig frühstücken, zur Schule gehen, Hausaufgaben machen, während ihr Kaninchen zusieht, und schlafen gehen",
	art: `${when("0", `${indoor("#dcd6f0", "#b98a5e", "#8a6038")}${at(606, 34, `${pane(170, 130, "#cfeaf4")}`)}${at(560, 392, bed, 1.2)}${at(270, 392, figure("mia", { mood: "sing", left: [-46, -146, -56, -196], right: [46, -146, 56, -196] }), 1.1)}`)}
	${when("1", `${indoor("#f6e6c8", "#b98555")}${at(606, 34, pane(170, 130, "#cfeaf4"))}${at(400, 386, figure("mia", { mood: "happy", left: [-46, -104, -22, -98], right: [46, -104, 26, -98] }), 1.15)}${at(400, 396, table(420, "#d9a066", 108))}${at(286, 290, honey)}${at(500, 288, plateOf(`${at(-16, 0, toast, 0.8, -8)}${at(16, 0, toast, 0.8, 10)}`))}`)}
	${when("2", `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#c9c2b4")}${at(610, 330, `<path d="M-130-110H130V0H-130Z" fill="#c4754a"/><path d="M-142-106L0-168 142-106Z" fill="#7a6a72"/><path d="M-106-82h44v44h-44ZM62-82h44v44H62Z" fill="#d5ecf3" stroke="#fff" stroke-width="5"/><path d="M-24 0V-64H24V0Z" fill="#3b3157"/>`, 1.1)}${at(120, 330, tree("#5d9c4e", 1.1))}${at(300, 390, `<path d="M-40-112C-56-112-62-92-60-62-58-48-44-46-34-48Z" fill="#c9372c"/>${figure("mia", { mood: "happy", right: [50, -100, 74, -118] })}`, 1.1)}`)}
	${when("3", `${indoor("#e2dcf0", "#a4795a", "#75523a")}${at(300, 392, figure("mia", { mood: "think", left: [-46, -104, -20, -98], right: [50, -108, 34, -100] }), 1.24)}${at(330, 396, table(360, "#c98a55", 108))}${at(290, 294, openBook(104))}${at(376, 250, pencil(76), 1, -34)}${at(640, 392, bunny, 1.7)}`)}
	${when("4", `${indoor("#3d4270", "#5a4a5e", "#453848")}${at(606, 34, pane(170, 130, "#1f2550"))}${moon(734, 76, 18)}${at(420, 388, bed, 1.6)}${at(566, 300, `<g transform="rotate(8)"><circle r="30" fill="#f6cfae"/><path d="M-30-4C-34-40 34-40 30-4 14-22-10-22-30-4Z" fill="#8a4b2a"/><path d="M-16 4q5 5 10 0M8 4q5 5 10 0M-4 16q5 4 10 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`)}<path d="M186 340V300Q400 236 560 330V370H186Z" fill="#8f7cc8"/>${at(690, 388, bunny, 1.2)}${at(640, 220, text("z z", 50, "#d5d2f0"))}`)}
	${hour("0", 7, 0)}${hour("1", 7, 15)}${hour("2", 8, 0)}${hour("3", 4, 0)}${hour("4", 9, 0)}
	${does("0", "get up")}${does("1", "have breakfast")}${does("2", "go to school")}${does("3", "do my homework")}${does("4", "go to bed")}`,
};

/* ---------- through the year ---------- */
const crown = (colour: string): string =>
	`<path d="M-26-20V-46L-14-34 0-50 14-34 26-46V-20Z" fill="${colour}"/>`;

const flame = `<path d="M-60 0C-84-54-40-70-34-112-14-92-10-72-4-60 6-92 0-120 10-140 40-104 78-60 58 0Z" fill="#f08a2c"/><path d="M-30 0C-44-34-14-46-10-72 14-48 44-34 30 0Z" fill="#ffd35c"/>`;

const firework = (x: number, y: number, colour: string, r = 54): string =>
	`<g class="shine" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y})" stroke="${colour}" stroke-width="6" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r * 0.4}V${-r}" transform="rotate(${i * 30})"/>`).join("")}</g></g>`;

const cracker = `<path d="M-34-15H34V15H-34Z" fill="#c43a49"/><path d="M-34 0L-64-18V18ZM34 0L64-18V18Z" fill="#f2b632"/><path d="M-12-15H12V15H-12Z" fill="#2f9a4c"/>`;

const xmasTree = `<path d="M-10 0V-24H10V0Z" fill="#7a4d2c"/><path d="M-62-20L0-96 62-20ZM-50-68L0-134 50-68ZM-36-112L0-164 36-112Z" fill="#2f7d4a"/>${at(0, -168, star(18))}<g fill="#f2b632"><circle cx="-30" cy="-36" r="6"/><circle cx="26" cy="-44" r="6"/><circle cx="-12" cy="-80" r="6"/><circle cx="20" cy="-92" r="6"/></g><g fill="${RED}"><circle cx="4" cy="-34" r="6"/><circle cx="-24" cy="-88" r="6"/><circle cx="4" cy="-122" r="6"/></g>`;

const present = (colour: string, w = 60): string =>
	`<path d="M${-w / 2}-44H${w / 2}V0H${-w / 2}Z" fill="${colour}"/><path d="M-6-44H6V0H-6Z" fill="#fff"/><path d="M0-44C-20-64-28-44 0-44 20-64 28-44 0-44Z" fill="none" stroke="#fff" stroke-width="5"/>`;

const egg = (colour: string): string => `<path d="M0-44C20-44 28-14 20-2 12 8-12 8-20-2-28-14-20-44 0-44Z" fill="${colour}"/><path d="M-23-14l8-7 8 7 8-7 8 7 8-7 6 6" fill="none" stroke="#fff" stroke-width="5"/>`;
const pumpkin = `<ellipse cx="-26" cy="-34" rx="30" ry="34" fill="#e2762c"/><ellipse cx="26" cy="-34" rx="30" ry="34" fill="#e2762c"/><ellipse cy="-34" rx="28" ry="37" fill="#f08a2c"/><path d="M-4-68q0-16 12-20" stroke="#3f8a4c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-26-42l11-13 9 13ZM26-42l-11-13-9 13ZM-30-24q30 26 60 0l-9 0-6 7-8-7-7 9-8-9-7 7-6-7Z" fill="#ffe28a"/>`;
const ghost = `<path d="M-48 0V-96C-48-172 48-172 48-96V0L32-14 16 0 0-14-16 0-32-14Z" fill="#fdfcff"/><circle cx="-16" cy="-104" r="8" fill="${INK}"/><circle cx="16" cy="-104" r="8" fill="${INK}"/><ellipse cy="-78" rx="8" ry="11" fill="${INK}"/>`;
const cake = `<path d="M-92 0V-66H92V0Z" fill="#f0c892"/><path d="M-92-66Q-72-42-52-66-32-42-12-66 8-42 28-66 48-42 68-66 80-46 92-66V-80H-92Z" fill="#e27d95"/>${[-60, -30, 0, 30, 60].map((x, i) => `<path d="M${x}-80V-108" stroke="${["#5b8fd0", "#2f9a4c", "#f2b632", "#74408f", "#d2423a"][i]}" stroke-width="7"/><path d="M${x}-126q9 10 0 17-9-7 0-17Z" fill="#ffb52e"/>`).join("")}`;
export const yearRound: Picture = {
	label:
		"Feste im Lauf des Jahres: Eiersuche zu Ostern mit einem weißen Kaninchen, Sams Geburtstag mit Torte, Kürbis und Gespenst an Halloween, Feuer und Feuerwerk in der Bonfire Night, Geschenke an Weihnachten",
	art: `${when("0", `${outdoor("#bfe3f2", "#fbf5de", "#b9dba0", "#8fc476")}${sun(710, 70, 26)}${at(120, 330, tree("#7cbb66", 1.2))}${at(300, 384, bunny, 1.9)}${at(470, 380, egg("#d94f70"), 1.2)}${at(540, 388, egg("#5b8fd0"), 1.2)}${at(200, 392, egg("#f2b632"), 1.1)}${at(660, 386, figure("lucy", { mood: "sing", left: [-50, -84, -84, -62] }), 1.1)}${label(400, 60, "Easter", INK, "#fff", 50)}`)}
	${when("1", `${indoor("#f6dfe4", "#b98555")}${at(230, 384, figure("sam", { mood: "sing", left: [-46, -140, -56, -186], right: [46, -140, 56, -186] }), 1.1)}${at(620, 384, figure("anna", { mood: "happy" }), 1.1)}${at(430, 396, table(380, "#c98a55", 96))}${at(430, 300, cake)}${at(230, 192, crown("#f2b632"), 1)}${at(730, 392, present(BLUE, 70))}${label(400, 60, "Happy birthday!", INK, "#fff", 50)}`)}
	${when("2", `${night()}${moon(690, 80, 34)}<path d="M0 340Q400 306 800 340V400H0Z" fill="#2c3b30"/>${at(200, 340, house("#6f5a7f", "#3d3050"), 1.4)}${at(430, 392, `<g class="drift">${ghost}</g>`, 1.1)}<path d="M400 390h20v8h-20ZM440 390h20v8h-20Z" fill="#f7f3ea"/>${at(620, 392, pumpkin, 1.4)}${label(400, 60, "Halloween", "#fff", INK, 50)}`)}
	${when("3", `${night()}${firework(150, 110, "#ff9d8f")}${firework(650, 100, "#8fd6de", 60)}${firework(260, 200, "#ffd35c", 40)}<path d="M0 330Q400 296 800 330V400H0Z" fill="#33502f"/>${glow(400, 330, 210, 70)}${at(400, 372, flame, 1.1)}<path d="M320 386L480 356M320 356L480 386" stroke="#6f4a2e" stroke-width="18" stroke-linecap="round"/>${at(176, 392, figure("tom", { mood: "happy", glance: 4 }))}${at(630, 392, figure("lucy", { mood: "happy", glance: -4 }))}${label(400, 60, "Bonfire Night", "#fff", INK, 50)}`)}
	${when("4", `${indoor("#f3dcb8", "#b98555")}${at(92, 390, xmasTree, 1.3)}${at(196, 392, present(BLUE))}${at(300, 392, figure("sam", { mood: "sing", right: [44, -132, 76, -146] }), 1.15)}${at(560, 392, figure("mia", { mood: "happy", left: [-44, -132, -76, -146] }), 1.15)}${at(300, 190, crown("#f2b632"), 1.1)}${at(560, 190, crown("#8f5aa8"), 1.1)}${at(430, 396, table(420, "#c98a55", 110))}<path d="M220 286H640V310H220Z" fill="#fff"/><g class="quiver">${at(430, 214, cracker)}</g>${at(716, 392, present(RED, 74))}${label(420, 60, "Christmas", INK, "#fff", 50)}`)}`,
};
