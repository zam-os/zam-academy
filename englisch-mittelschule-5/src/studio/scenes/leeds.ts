// Pictures of the third stop, Leeds: Oakwood School, times, the way to
// school, a profile, a word web and a poster. The pupils wear the uniform.
import { figure, type Who } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	INK,
	label,
	line,
	PURPLE,
	RED,
	widthOf,
} from "./ink";
import { football } from "./london";
import { at, type Picture, since, when } from "./picture";
import {
	indoor,
	outdoor,
	sun,
	table,
	plant,
	clock,
	book,
	thought,
	text,
	bike,
} from "./props";
const pupil = (who: Who, x: number, y: number, extra = {}): string =>
	at(x, y, figure(who, { mood: "happy", uniform: true, ...extra }));

/* ---------- a day at Oakwood School ---------- */
const pasta = `<path d="M-54-8H54L48 0H-48Z" fill="#c0563f"/><path d="M-32-10C-28-38 28-38 32-10Z" fill="#f2c46a"/><path d="M-22-18q8-14 18-4t18-6" fill="none" stroke="#c98a2c" stroke-width="4" stroke-linecap="round"/><circle cx="2" cy="-32" r="9" fill="#c9372c"/>`;
const bell = `<path d="M-30 8C-24-6-26-40 0-44 26-40 24-6 30 8Z" fill="#f0c64a" stroke="#a87d00" stroke-width="5" stroke-linejoin="round"/><circle cy="14" r="8" fill="#a87d00"/><path d="M0-44V-58" stroke="#a87d00" stroke-width="7"/>`;
const hour = (h: number, m: number): string => at(66, 72, clock(h, m, 46));
export const schoolDay: Picture = {
	label:
		"Ein Tag an der Oakwood School in Leeds in blauem Pullover und schwarzer Hose: Schulglocke um neun, Kunststunde bei Mrs Patel, Pause im Hof, warme Nudeln in der Mensa",
	art: `${when("0", `${outdoor("#a9dbef", "#f4f8e2", "#b5d79c", "#c9c2b4")}${at(470, 300, `<path d="M-230-150H230V0H-230Z" fill="#c4754a"/><path d="M-242-146L0-222 242-146Z" fill="#7a6a72"/><path d="${[-200, -124, 80, 156].map((x) => `M${x}-104h46v48h-46Z`).join("")}" fill="#d5ecf3" stroke="#fff" stroke-width="5"/><path d="M-30 0V-78H30V0Z" fill="#3b3157"/>`)}${label(470, 170, "Oakwood School", INK, "#fff")}<g class="quiver">${at(700, 96, bell, 1.2)}</g>${pupil("maya", 250, 392, { left: [-46, -140, -52, -186] })}${pupil("callum", 370, 392)}${pupil("zara", 610, 392)}${hour(9, 0)}`)}
	${when("1", `${indoor("#f1e7cf", "#b98a5e", "#8a6038")}<rect x="196" y="28" width="380" height="112" rx="8" fill="#7a4d2c"/><rect x="206" y="38" width="360" height="92" rx="4" fill="#fffdf6"/>${at(386, 84, text("Maths and Art", 46, BLUE))}${at(140, 392, figure("patel", { mood: "happy", glance: 4, right: [54, -120, 84, -146] }), 1.05)}${pupil("maya", 380, 392, { right: [52, -118, 84, -128], holds: `<path d="M80-130L104-156" stroke="#8a5a3a" stroke-width="7" stroke-linecap="round"/><path d="M100-154l12-12 4 14Z" fill="${RED}"/>` })}${at(550, 392, `<path d="M-52 0L0-210 52 0M0-210V0" fill="none" stroke="#8a5a3a" stroke-width="9"/><rect x="-62" y="-190" width="124" height="104" fill="#fff" stroke="#c9b99a" stroke-width="4"/>${at(0, -136, sun(0, 0, 18))}<path d="M-58-90V-104Q0-126 58-104V-90Z" fill="#7cbb66"/>`)}${pupil("owen", 700, 392)}${hour(10, 0)}`)}
	${when("2", `${outdoor("#a9dbef", "#f4f8e2", "#b5d79c", "#c9c2b4")}${at(600, 292, `<path d="M-190-130H190V0H-190Z" fill="#c4754a"/><path d="M-200-126L0-190 200-126Z" fill="#7a6a72"/><path d="${[-160, -90, 50, 120].map((x) => `M${x}-96h44v44h-44Z`).join("")}" fill="#d5ecf3" stroke="#fff" stroke-width="5"/><path d="M-26 0V-70H26V0Z" fill="#3b3157"/>`)}${pupil("owen", 230, 392, { right: [44, -88, 56, -64] })}<g class="bounce">${at(330, 366, football(24))}</g>${pupil("maya", 440, 392, { glance: -4 })}${pupil("zara", 640, 392)}${hour(11, 0)}${label(300, 56, "break")}`)}
	${when("3", `${indoor("#dfeee4", "#b9a58c", "#8d7a62")}${label(400, 60, "school canteen")}${at(200, 380, figure("maya", { mood: "sing", uniform: true, left: [-44, -100, -24, -108], right: [44, -100, 24, -108] }), 1.06)}${at(400, 380, figure("callum", { mood: "happy", uniform: true }), 1.06)}${at(600, 380, figure("zara", { mood: "happy", uniform: true }), 1.06)}${at(400, 396, table(640, "#d9a066", 108))}${[200, 400, 600].map((x) => at(x, 288, pasta)).join("")}${hour(12, 30)}`)}`,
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
	${said("0", "9:00", "nine", "o’clock", INK)}${said("1", "9:15", "quarter past", "nine", "#1d4a86")}${said("2", "9:30", "half past", "nine", "#1d4a86")}${said("3", "9:45", "quarter to", "ten", "#7c3f00")}${said("4", "10:00", "ten", "o’clock", INK)}`,
};
/** The Monday timetable of Class 5M. */
const DAY: [string, string, string][] = [
	["8:00", "German", "#ffd9d2"],
	["8:45", "English", "#cfe2fa"],
	["9:30", "Break", "#f1ead9"],
	["10:00", "Maths", "#cfeed4"],
	["11:15", "Music", "#e4d5f7"],
	["12:00", "Art", "#fde3ab"],
];
/** The middle of each row of the timetable. */
export const LINES = DAY.map((_, i): [number, number] => [506, 96 + i * 53]);
export const timetable: Picture = {
	label:
		"Stundenplan der Klasse 5M am Montag: 8 Uhr Deutsch, Viertel vor 9 Englisch, halb 10 Pause, 10 Uhr Mathe, Viertel nach 11 Musik, 12 Uhr Kunst",
	art: `<rect width="800" height="400" fill="#e9dcc4"/>${at(118, 392, figure("mia", { mood: "happy", glance: 4, right: [54, -118, 84, -140] }))}<rect x="230" y="10" width="552" height="382" rx="12" fill="#fffdf6" stroke="#c9b99a" stroke-width="4"/>
	${line("Monday", 262, 54, RED, 42)}${line("5M", 700, 54, "#54504a", 42)}
	${DAY.map(([time, subject, colour], i) => `<rect x="246" y="${72 + i * 53}" width="520" height="48" rx="9" fill="${colour}"/>${line(time, 270, 111 + i * 53, "#54504a", 42)}${line(subject, 440, 111 + i * 53, INK, 42)}`).join("")}`,
};

/* ---------- the way to school ---------- */
export const COLUMNS = [140, 310, 480, 650] as const;
const bars = (values: { value: number; colour: string; icon: string }[], scale: number, floor = 330): string =>
	`<path d="M56 ${floor}H744" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${values
		.map(({ value, colour, icon }, i) => {
			const x = COLUMNS[i];
			const h = value * scale;
			return `${when(
				`${i + 1} all`,
				`<g class="rise"><rect x="${x - 50}" y="${floor - h}" width="100" height="${h}" rx="8" fill="${colour}"/>${at(x, floor - h + 30, text(`${value}`, 44, "#fff"))}</g>`,
			)}${when(`!${i + 1}+!all`, `<rect x="${x - 50}" y="${floor - 52}" width="100" height="52" rx="8" fill="none" stroke="#8b97a5" stroke-width="4" stroke-dasharray="8 8"/>${at(x, floor - 26, text("?", 44, "#54606f"))}`)}${at(x, floor + 60, icon)}`;
		})
		.join("")}`;
const bus = `<rect x="-92" y="-128" width="184" height="116" rx="14" fill="#d2352a"/><path d="M-92-72H92" stroke="#8f1f18" stroke-width="7"/><path d="M-78-116H-44V-84H-78ZM-34-116H0V-84H-34ZM10-116H44V-84H10ZM54-116H82V-84H54ZM-78-60H-44V-30H-78ZM-34-60H0V-30H-34ZM54-62H82V-14H54Z" fill="#d5ecf3"/><g fill="#23232c"><circle cx="-54" cy="-10" r="17"/><circle cx="50" cy="-10" r="17"/></g><g fill="#c9d3dc"><circle cx="-54" cy="-10" r="7"/><circle cx="50" cy="-10" r="7"/></g>`;
const car = `<path d="M-78-14C-82-40-64-46-48-48L-30-78H24L48-48C72-46 82-38 80-14Z" fill="#3f7fc4"/><path d="M-24-70H-4V-48H-38ZM4-70H20L36-48H4Z" fill="#d5ecf3"/><g fill="#23232c"><circle cx="-44" cy="-12" r="16"/><circle cx="46" cy="-12" r="16"/></g>`;
const shoe = `<path d="M-30-6C-34-26-28-38-16-38-8-30 6-22 24-18 34-16 34-8 32-6Z" fill="#e07a3a"/><path d="M-32-6H34V2H-32Z" fill="#fff" stroke="#8b97a5" stroke-width="3"/>`;
export const wayChart: Picture = {
	label:
		"Balkendiagramm der Klasse 5B zum Schulweg: elf Kinder zu Fuß, neun mit dem Bus, fünf mit dem Rad, drei mit dem Auto",
	art: `<rect width="800" height="400" fill="#dcedf5"/><path d="M0 330H800V400H0Z" fill="#c5ccd6"/>
	${bars(
		[
			{ value: 11, colour: "#a14a1c", icon: at(0, 0, shoe, 1.1) },
			{ value: 9, colour: "#b32a22", icon: at(0, 4, bus, 0.42) },
			{ value: 5, colour: GREEN, icon: at(0, 4, bike(GREEN), 0.5) },
			{ value: 3, colour: BLUE, icon: at(0, 2, car, 0.6) },
		],
		22,
	)}
	${when("0 all", at(400, 56, text("Class 5B: 28 pupils", 54, INK)))}
	${when("1", `${at(400, 190, figure("owen", { mood: "happy", uniform: true, left: [-44, -98, -52, -76], right: [44, -98, 52, -76] }), 0.86)}${label(560, 90, "on foot")}`, "drop-in")}
	${when("2", `${at(490, 172, bus, 1.15)}${label(706, 100, "by bus")}`, "drop-in")}${when("3", `${at(250, 172, bike("#2c7040"), 1.1)}${label(500, 100, "by bike")}`, "drop-in")}${when("4", `${at(360, 172, car, 1.3)}${label(590, 100, "by car")}`, "drop-in")}`,
};


/* ---------- a profile that fills up ---------- */
const FIELDS: [id: string, name: string, value: string, colour: string][] = [
	["first", "First name", "Lena", BLUE],
	["surname", "Surname", "Hoffmann", BLUE],
	["age", "Age", "11", GREEN],
	["town", "Town", "Regensburg", BROWN],
	["pets", "Pets", "one rabbit", PURPLE],
	["hobbies", "Hobbies", "swimming", RED],
];
export const FORM = Object.fromEntries(
	FIELDS.map(([id], i) => [id, [507, 47 + i * 62]]),
) as Record<string, [number, number]>;
const bunny = `<ellipse cy="-22" rx="34" ry="23" fill="#fff"/><circle cx="28" cy="-40" r="18" fill="#fff"/><path d="M20-52C10-82 26-86 28-54M32-54C32-84 46-82 38-50" fill="#fff" stroke="#e9b9c0" stroke-width="3"/><circle cx="34" cy="-42" r="3.500" fill="${INK}"/><circle cx="-34" cy="-20" r="10" fill="#f3f0ea"/><path d="M-20-2H-2M8-2H24" stroke="#e4ddd2" stroke-width="8" stroke-linecap="round"/>`;
export const profileCard: Picture = {
	label:
		"Steckbrief von Lena mit Foto und den Feldern First name, Surname, Age, Town, Pets und Hobbies",
	art: `<rect width="800" height="400" fill="#dbe8f1"/><rect x="16" y="10" width="768" height="380" rx="18" fill="#fffdf6" stroke="#b9c6d6" stroke-width="5"/>
	<rect x="34" y="28" width="196" height="222" rx="12" fill="#cfe4f2"/>${at(132, 268, `<clipPath id="lena-photo"><path d="M-98-240H98V-18H-98Z"/></clipPath><g clip-path="url(#lena-photo)">${at(0, 74, figure("lena", { mood: "happy" }), 1.38)}</g>`)}
	${when("!pets", `<rect x="54" y="286" width="156" height="84" rx="12" fill="none" stroke="#8b97a5" stroke-width="4" stroke-dasharray="9 8"/>`)}${when("pets", `<rect x="54" y="286" width="156" height="84" rx="12" fill="#a5d08a"/>${at(130, 366, bunny, 0.92)}`, "drop-in")}
	${FIELDS.map(([id, name, value, colour], i) => {
		const y = 46 + i * 62;
		return `<rect x="246" y="${y - 27}" width="522" height="56" rx="9" fill="#eef3f8"/>${line(name, 258, y + 15, "#4a4f5e", 40)}${when(id, line(value, 484, y + 16, colour, 44), "drop-in")}${when(`!${id}`, `<path d="M486 ${y + 16}H748" stroke="#9aa7b8" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>`)}`;
	}).join("")}`,
};

/* ---------- a word web that grows ---------- */
const node = (x: number, y: number, value: string, colour: string, size = 42): string =>
	`<rect x="${x - widthOf(value, size) / 2}" y="${y - 32}" width="${widthOf(value, size)}" height="64" rx="32" fill="${colour}"/>${at(x, y, text(value, size, "#fff"))}`;
const branch = (x: number, y: number, tx: number, ty: number, colour: string, w = 12): string =>
	`<path d="M${x} ${y}Q${(x + tx) / 2} ${y} ${tx} ${ty}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;
const leaf = (x: number, y: number, value: string, colour: string): string =>
	at(x, y, text(value, 42, colour));
export const mindMap: Picture = {
	label:
		"Wortnetz zum Wort school mit drei Ästen: subjects, people und things; an jedem Ast wachsen passende Wörter",
	art: `<rect width="800" height="400" fill="#fbf6e6"/>
	${since(1, `${branch(330, 190, 190, 104, BLUE)}${branch(190, 84, 100, 58, BLUE, 6)}${branch(190, 84, 296, 58, BLUE, 6)}${node(176, 104, "subjects", BLUE)}${leaf(92, 32, "Maths", BLUE)}${leaf(300, 32, "Art", BLUE)}`, "drop-in")}
	${since(2, `${branch(470, 190, 620, 104, "#b32a22")}${branch(620, 84, 500, 58, "#b32a22", 6)}${branch(620, 84, 706, 58, "#b32a22", 6)}${node(620, 104, "people", "#b32a22")}${leaf(486, 32, "teacher", "#b32a22")}${leaf(712, 32, "friend", "#b32a22")}`, "drop-in")}
	${since(3, `${branch(400, 220, 400, 304, GREEN)}${branch(330, 310, 170, 328, GREEN, 6)}${branch(470, 310, 630, 328, GREEN, 6)}${node(400, 308, "things", GREEN)}${leaf(150, 358, "desk", GREEN)}${leaf(650, 358, "ruler", GREEN)}`, "drop-in")}
	${at(400, 192, `<g class="breathe"><rect x="-118" y="-46" width="236" height="92" rx="46" fill="${PURPLE}"/>${text("school", 62, "#fff")}</g>`)}
	${when("0", `${at(110, 392, figure("mia", { mood: "think", glance: 4 }))}${at(690, 390, book("#d9513f", 90, 60))}${at(690, 330, book("#4d86b8", 80, 30))}`)}`,
};

/* ---------- the poster in the window ---------- */
const ROWS: [look: string, words: string][] = [
	["1", "Mountain bike"],
	["2", "blue, 24 inch"],
	["3", "Price: £65"],
	["4", "Phone: after 5 p.m."],
	["5", "High Street, Cardiff"],
];
export const forSale: Picture = {
	label:
		"Schaufenster in Cardiff mit blauem Fahrrad und Plakat: For sale, Mountain bike, blue, 24 inch, Price £65, Phone after 5 p.m., High Street Cardiff",
	art: `<rect width="800" height="400" fill="#8a5a3a"/><path d="M16 16H784V384H16Z" fill="#cfe8f1"/><path d="M60 16L16 120V60L36 16ZM250 16L120 384H70L200 16Z" fill="#fff" opacity=".35"/><path d="M16 356H784V384H16Z" fill="#b98a5e"/>
	${at(154, 356, bike("#2f66b0"), 1.12)}${at(78, 356, plant(), 0.6)}
	<rect x="290" y="28" width="478" height="340" rx="6" fill="#fffdf6" stroke="#c9b99a" stroke-width="4"/><path d="M290 28H768V96H290Z" fill="${RED}"/>${at(529, 63, text("FOR SALE", 58, "#fff"))}
	${ROWS.map(([look, words], i) => {
		const y = 124 + i * 54;
		return `${when(look, `<rect x="300" y="${y - 24}" width="458" height="50" rx="8" fill="#ffe27a" stroke="${INK}" stroke-width="4"/>`)}${line(words, 316, y + 15, INK, 42)}`;
	}).join("")}
	${when("0", at(154, 128, thought(130, 100, 20, 80, text("?", 66, PURPLE))))}`,
};
