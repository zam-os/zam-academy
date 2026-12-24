// Pictures of the third stop: Oakfield School. The pupils wear the uniform.
import { figure, type Who } from "../people";
import { bars } from "./bristol";
import {
	BLUE,
	GREEN,
	INK,
	label,
	line,
	PURPLE,
	RED,
	widthOf,
} from "./ink";
import { at, type Picture, since, when } from "./picture";
import {
	bike,
	book,
	box,
	catSitting,
	clock,
	door,
	indoor,
	outdoor,
	pane,
	plant,
	shelf,
	table,
	text,
	umbrella,
} from "./props";

const pupil = (who: Who, x: number, y: number, extra = {}): string =>
	at(x, y, figure(who, { mood: "happy", uniform: true, ...extra }));
const football = (r = 20): string =>
	`<circle r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0${-r * 0.45}L${r * 0.42}${-r * 0.1} ${r * 0.26} ${r * 0.4}H${-r * 0.26}L${-r * 0.42}${-r * 0.1}Z" fill="${INK}"/>`;

/* ---------- a day at Oakfield ---------- */
const robot = `<path d="M0-122V-140" stroke="#54606f" stroke-width="5"/><circle cy="-144" r="7" fill="${RED}"/><rect x="-34" y="-122" width="68" height="46" rx="10" fill="#8fb6c9"/><circle cx="-14" cy="-100" r="8" fill="#ffe27a"/><circle cx="14" cy="-100" r="8" fill="#ffe27a"/><path d="M-12-86H12" stroke="${INK}" stroke-width="5"/><rect x="-28" y="-72" width="56" height="48" rx="8" fill="#5f8fae"/><path d="M-28-62L-50-44M28-62L50-44" stroke="#54606f" stroke-width="9" stroke-linecap="round"/><circle cx="-16" cy="-12" r="12" fill="#33415c"/><circle cx="16" cy="-12" r="12" fill="#33415c"/>`;
const tray = (food: string): string =>
	`<path d="M-54-8H54L48 0H-48Z" fill="#c0563f"/>${food}`;
const lunch = tray(
	`<ellipse cy="-14" rx="30" ry="8" fill="#fff"/><circle cx="-8" cy="-20" r="9" fill="#f2b632"/><circle cx="8" cy="-20" r="9" fill="#5fa84c"/>`,
);
const time = (h: number, m: number): string => at(66, 72, clock(h, m, 46));
export const schoolDay: Picture = {
	label:
		"Ein Tag an der Oakfield School in Schuluniform: Anwesenheit im Klassenzimmer, Pause im Hof, Mittagessen in der Mensa, Robotik-Club am Nachmittag",
	art: `${when("0", `${indoor("#f1e7cf", "#b98a5e", "#8a6038")}${at(640, 50, pane(120, 100))}<rect x="196" y="30" width="380" height="112" rx="8" fill="#7a4d2c"/><rect x="206" y="40" width="360" height="92" rx="4" fill="#2f5d4c"/>${at(386, 86, text("Form Room 7B", 46, "#fff"))}${at(150, 392, figure("evans", { mood: "happy", glance: 4, right: [52, -112, 74, -132], holds: '<rect x="62" y="-150" width="34" height="44" rx="4" fill="#c98f5a"/><rect x="66" y="-144" width="26" height="34" fill="#fff"/>' }))}${pupil("maya", 380, 392, { right: [46, -140, 50, -186] })}${pupil("owen", 520, 392)}${pupil("zara", 660, 392)}${time(8, 45)}`)}
	${when("1", `${outdoor("#a9dbef", "#f4f8e2", "#b5d79c", "#c9c2b4")}${at(600, 292, `<path d="M-190-130H190V0H-190Z" fill="#c4754a"/><path d="M-200-126L0-190 200-126Z" fill="#7a6a72"/><path d="${[-160, -90, 50, 120].map((x) => `M${x}-96h44v44h-44Z`).join("")}" fill="#d5ecf3" stroke="#fff" stroke-width="5"/><path d="M-26 0V-70H26V0Z" fill="#3b3157"/>`)}${pupil("owen", 230, 392, { right: [44, -88, 56, -64] })}<g class="bounce">${at(330, 366, football(24))}</g>${pupil("maya", 440, 392, { glance: -4 })}${pupil("zara", 640, 392)}${time(10, 30)}${label(300, 56, "break")}`)}
	${when("2", `${indoor("#dfeee4", "#b9a58c", "#8d7a62")}${label(400, 60, "canteen")}${at(180, 376, figure("maya", { mood: "sing", uniform: true, left: [-44, -100, -24, -108], right: [44, -100, 24, -108] }))}${at(330, 376, figure("callum", { mood: "happy", uniform: true }))}${at(676, 376, figure("zara", { mood: "happy", uniform: true }))}${at(256, 396, table(330, "#d9a066", 104))}${at(664, 396, table(230, "#d9a066", 104))}${at(180, 292, lunch)}${at(330, 292, lunch)}${at(676, 292, lunch)}${pupil("owen", 492, 394, { left: [-40, -96, -26, -84], right: [40, -96, 26, -84], holds: at(0, -84, lunch, 0.8) })}${time(12, 20)}`)}
	${when("3", `${indoor("#e2dcf0", "#a4795a", "#75523a")}${label(400, 60, "Robotics Club")}${at(420, 392, table(330, "#c98a55", 100))}<g class="quiver">${at(420, 290, robot)}</g>${pupil("ben", 200, 392, { right: [54, -108, 82, -112], holds: '<path d="M82-112l18-18" stroke="#54606f" stroke-width="7" stroke-linecap="round"/>' })}${pupil("zara", 640, 392, { left: [-50, -112, -70, -140] })}${time(2, 50)}`)}`,
};

/* ---------- where is the cat? ---------- */
const cat = catSitting("#2f2b38", "#47425a");
/** Things in the classroom that commands ask for. */
export const HIDDEN = {
	ball: [346, 356],
	apple: [436, 262],
	umbrella: [138, 316],
	bag: [250, 354],
	plant: [566, 192],
} as const;
export const catRoom: Picture = {
	label:
		"Klassenzimmer mit Lehrerpult, Tafel, Kiste und Regal; eine schwarze Katze sitzt jedes Mal an einem anderen Platz",
	art: `${indoor("#f1e7cf", "#b98a5e", "#8a6038")}
	<rect x="180" y="26" width="360" height="126" rx="8" fill="#c9d3dc"/><rect x="190" y="36" width="340" height="106" rx="4" fill="#fff"/>${at(360, 90, `${when("0", text("Where’s Luna?", 40, BLUE))}${when("1", text("on", 60, BLUE))}${when("2", text("under", 60, BLUE))}${when("3", text("behind", 60, BLUE))}${when("4", text("between", 56, BLUE))}${when("5", text("next to", 56, BLUE))}${when("6", text("in front of", 50, BLUE))}`)}
	${at(72, 378, door("#4d86b8"), 1.04)}${at(152, 384, umbrella("#d94f70"), 0.78)}${at(252, 392, `<path d="M-32-68C-32-90 32-90 32-68L40 0H-40Z" fill="#3f7fc4"/><path d="M-14-80C-14-98 14-98 14-80" fill="none" stroke="#2d639e" stroke-width="7"/><rect x="-24" y="-38" width="48" height="30" rx="7" fill="#2d639e"/>`)}
	${at(696, 392, shelf(170, 176, 2))}<path d="M520 236H612V248H520Z" fill="#8a5a3a"/>${at(566, 238, plant(), 0.8)}
	${when("2", at(414, 390, cat, 0.72), "drop-in")}
	${at(390, 392, table(176, "#d9a066", 112))}${at(436, 280, `<circle cy="-16" r="16" fill="#d2423a"/><path d="M0-30q2-9 9-11" stroke="#5c4632" stroke-width="4" fill="none"/>`)}${at(346, 374, football(18))}
	${when("1", at(362, 282, cat, 0.86), "drop-in")}
	${when("3", at(598, 322, cat, 0.86), "drop-in")}${at(598, 392, box(94, 84))}
	${when("4", at(510, 392, cat, 0.62), "drop-in")}${when("5", at(324, 392, cat, 0.7), "drop-in")}${when("6", at(696, 398, cat, 1.05), "drop-in")}`,
};

/* ---------- times and numbers ---------- */
const half = (right: boolean, colour: string): string =>
	`<path d="M0-150A150 150 0 0 ${right ? 1 : 0} 0 150Z" fill="${colour}" opacity=".5"/>`;
const bigClock = (h: number, m: number): string => clock(h, m, 150);
const said = (looks: string, digits: string, words: string, more: string, colour: string): string =>
	when(
		looks,
		`${at(578, 100, text(digits, 84, INK))}${at(578, 210, text(words, 56, colour))}${at(578, 276, text(more, 56, colour))}`,
		"drop-in",
	);
export const clockFace: Picture = {
	label:
		"Große Uhr mit blauer Hälfte für past und orangefarbener Hälfte für to, daneben die Uhrzeit in Ziffern und in englischen Worten",
	art: `<rect width="800" height="400" fill="#f6ead2"/><path d="M356 0H800V400H356Z" fill="#fffaf0"/>
	${at(180, 200, `${when("0", bigClock(9, 0))}${when("1", bigClock(9, 15))}${when("2", bigClock(9, 30))}${when("3", bigClock(9, 45))}${when("4", bigClock(10, 0))}`)}
	<g style="mix-blend-mode:multiply">${at(180, 200, `${half(true, "#9cc4f2")}${half(false, "#f7bf7e")}`)}</g>
	${at(246, 268, text("past", 44, "#1d4a86"))}${at(118, 268, text("to", 44, "#7c3f00"))}
	${said("0", "9.00", "nine", "o’clock", INK)}${said("1", "9.15", "quarter past", "nine", "#1d4a86")}${said("2", "9.30", "half past", "nine", "#1d4a86")}${said("3", "9.45", "quarter to", "ten", "#7c3f00")}${said("4", "10.00", "ten", "o’clock", INK)}`,
};
const LESSONS: [string, string, string][] = [
	["1st", "Maths", "#cfe2fa"],
	["2nd", "English", "#ffd9d2"],
	["3rd", "History", "#fde3ab"],
	["4th", "Science", "#cfeed4"],
	["5th", "P.E.", "#e4d5f7"],
];
/** The middle of each row of the timetable. */
export const LINES = LESSONS.map((_, i): [number, number] => [470, 90 + i * 64]);
export const timetable: Picture = {
	label:
		"Stundenplan der Klasse 7B am Dienstag: Mathe, Englisch, Geschichte, Naturwissenschaften, Sport",
	art: `<rect width="800" height="400" fill="#e9dcc4"/>${at(118, 392, figure("mia", { mood: "happy", glance: 4, right: [54, -118, 84, -140] }))}<rect x="226" y="14" width="556" height="374" rx="12" fill="#fffdf6" stroke="#c9b99a" stroke-width="4"/>
	${LESSONS.map(([nth, subject, colour], i) => `<rect x="242" y="${61 + i * 64}" width="524" height="58" rx="10" fill="${colour}"/>${when(`l${i}`, `<rect x="242" y="${61 + i * 64}" width="524" height="58" rx="10" fill="none" stroke="${INK}" stroke-width="6"/>`)}${line(nth, 262, 104 + i * 64, INK, 44)}${line(subject, 384, 104 + i * 64, INK, 44)}${line(["9.00", "9.45", "10.50", "11.35", "13.15"][i], 636, 104 + i * 64, "#54504a", 40)}`).join("")}
	${line("Tuesday", 262, 46, RED, 40)}`,
};

/* ---------- the way to school ---------- */
const bus = `<rect x="-92" y="-128" width="184" height="116" rx="14" fill="#d2352a"/><path d="M-92-72H92" stroke="#8f1f18" stroke-width="7"/><path d="M-78-116H-44V-84H-78ZM-34-116H0V-84H-34ZM10-116H44V-84H10ZM54-116H82V-84H54ZM-78-60H-44V-30H-78ZM-34-60H0V-30H-34ZM54-62H82V-14H54Z" fill="#d5ecf3"/><g fill="#23232c"><circle cx="-54" cy="-10" r="17"/><circle cx="50" cy="-10" r="17"/></g><g fill="#c9d3dc"><circle cx="-54" cy="-10" r="7"/><circle cx="50" cy="-10" r="7"/></g>`;
const car = `<path d="M-78-14C-82-40-64-46-48-48L-30-78H24L48-48C72-46 82-38 80-14Z" fill="#3f7fc4"/><path d="M-24-70H-4V-48H-38ZM4-70H20L36-48H4Z" fill="#d5ecf3"/><g fill="#23232c"><circle cx="-44" cy="-12" r="16"/><circle cx="46" cy="-12" r="16"/></g>`;
const shoe = `<path d="M-30-6C-34-26-28-38-16-38-8-30 6-22 24-18 34-16 34-8 32-6Z" fill="#e07a3a"/><path d="M-32-6H34V2H-32Z" fill="#fff" stroke="#8b97a5" stroke-width="3"/>`;
export const wayChart: Picture = {
	label:
		"Balkendiagramm der Klasse 7B zum Schulweg: elf Kinder zu Fuß, neun mit dem Bus, sechs mit dem Rad, vier mit dem Auto",
	art: `<rect width="800" height="400" fill="#dcedf5"/><path d="M0 330H800V400H0Z" fill="#c5ccd6"/>
	${bars(
		[
			{ value: 11, colour: "#a14a1c", icon: at(0, 0, shoe, 1.1) },
			{ value: 9, colour: "#b32a22", icon: at(0, 4, bus, 0.42) },
			{ value: 6, colour: GREEN, icon: at(0, 4, bike(GREEN), 0.5) },
			{ value: 4, colour: BLUE, icon: at(0, 2, car, 0.6) },
		],
		"",
		22,
	)}
	${when("0", at(400, 92, text("30 pupils, 4 ways", 56, INK)))}
	${when("1", `${at(400, 190, figure("owen", { mood: "happy", uniform: true, left: [-44, -98, -52, -76], right: [44, -98, 52, -76] }), 0.86)}${label(560, 90, "on foot")}`, "drop-in")}
	${when("2", `${at(490, 172, bus, 1.15)}${label(706, 100, "by bus")}`, "drop-in")}${when("3", `${at(250, 172, bike("#2c7040"), 1.1)}${label(500, 100, "by bike")}`, "drop-in")}${when("4", `${at(360, 172, car, 1.3)}${label(590, 100, "by car")}`, "drop-in")}`,
};

/* ---------- a mind map that grows ---------- */
const node = (x: number, y: number, value: string, colour: string, size = 42): string =>
	`<rect x="${x - widthOf(value, size) / 2}" y="${y - 32}" width="${widthOf(value, size)}" height="64" rx="32" fill="${colour}"/>${at(x, y, text(value, size, "#fff"))}`;
const branch = (x: number, y: number, tx: number, ty: number, colour: string, w = 12): string =>
	`<path d="M${x} ${y}Q${(x + tx) / 2} ${y} ${tx} ${ty}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;
const leaf = (x: number, y: number, value: string, colour: string): string =>
	at(x, y, text(value, 42, colour));
export const mindMap: Picture = {
	label:
		"Mindmap zum Wort school mit drei Ästen: subjects, people und places; an jedem Ast wachsen passende Wörter",
	art: `<rect width="800" height="400" fill="#fbf6e6"/>
	${since(1, `${branch(330, 190, 190, 104, BLUE)}${branch(190, 84, 100, 58, BLUE, 6)}${branch(190, 84, 296, 58, BLUE, 6)}${node(176, 104, "subjects", BLUE)}${leaf(92, 32, "Maths", BLUE)}${leaf(300, 32, "Art", BLUE)}`, "drop-in")}
	${since(2, `${branch(470, 190, 620, 104, "#b32a22")}${branch(620, 84, 500, 58, "#b32a22", 6)}${branch(620, 84, 706, 58, "#b32a22", 6)}${node(620, 104, "people", "#b32a22")}${leaf(478, 32, "tutor", "#b32a22")}${leaf(680, 32, "classmate", "#b32a22")}`, "drop-in")}
	${since(3, `${branch(400, 220, 400, 304, GREEN)}${branch(330, 310, 170, 328, GREEN, 6)}${branch(470, 310, 630, 328, GREEN, 6)}${node(400, 308, "places", GREEN)}${leaf(150, 358, "canteen", GREEN)}${leaf(650, 358, "library", GREEN)}`, "drop-in")}
	${at(400, 192, `<g class="breathe"><rect x="-118" y="-46" width="236" height="92" rx="46" fill="${PURPLE}"/>${text("school", 62, "#fff")}</g>`)}
	${when("0", `${at(110, 392, figure("mia", { mood: "think", glance: 4 }))}${at(690, 390, book("#d9513f", 90, 60))}${at(690, 330, book("#4d86b8", 80, 30))}`)}`,
};
