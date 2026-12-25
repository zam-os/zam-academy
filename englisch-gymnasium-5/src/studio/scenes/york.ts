// Pictures of the first stop, York: a meeting in the tea room, a lesson with
// Mrs Taylor, the calendar, two clocks and the arrivals hall.
import { figure, type Who } from "../people";
import { BLUE, GREEN, INK, PURPLE, plate, RED, speech } from "./ink";
import { at, move, type Picture, when } from "./picture";
import {
	book,
	clock,
	indoor,
	openBook,
	pane,
	plant,
	table,
	text,
} from "./props";

/* ---------- who do I greet, and how? ---------- */
export const TEAROOM = {
	taylor: [120, 262],
	sam: [700, 262],
	biscuits: [548, 296],
	clock: [270, 72],
} as const;
const biscuit = `<circle r="15" fill="#d99a4e" stroke="#a86f2e" stroke-width="3"/><g fill="#6b3d22"><circle cx="-5" cy="-4" r="2.500"/><circle cx="5" cy="-2" r="2.500"/><circle cx="-1" cy="6" r="2.500"/></g>`;
const teapot = `<path d="M-26 0C-40-10-36-40 0-42S40-10 26 0Z" fill="#5b8fd0"/><path d="M34-28Q58-34 52-10 46 2 30-8" fill="none" stroke="#5b8fd0" stroke-width="7"/><path d="M-32-24L-54-40-50-20-34-10Z" fill="#5b8fd0"/><path d="M-18-42Q0-54 18-42Z" fill="#3f6fae"/><circle cy="-52" r="5" fill="#3f6fae"/>`;
const miaAt = (looks: string, extra: object): string =>
	when(looks, at(380, 392, figure("mia", { mood: "happy", ...extra }), 1.12));
export const meeting: Picture = {
	label:
		"Teestube in York: Mia steht zwischen Mrs Taylor und Sam, auf dem Tisch steht ein Teller mit Keksen, an der Wand hängt eine Uhr",
	art: `${indoor("#f3e1cb", "#b98555")}${at(40, 40, pane(170, 116))}${at(270, 72, clock(9, 0, 38))}${at(212, 392, plant())}
	${when("!4", at(120, 392, figure("taylor", { mood: "happy", glance: 4 }), 1.08))}${when("4", at(120, 392, figure("taylor", { mood: "happy", glance: 4, right: [46, -140, 52, -188] }), 1.08))}
	${when("!3+!4", at(700, 392, figure("sam", { mood: "happy", glance: -4 }), 1.08))}${when("3", at(700, 392, figure("sam", { mood: "happy", glance: -4, left: [-58, -108, -92, -100] }), 1.08))}${when("4", at(700, 392, figure("sam", { mood: "sing", glance: -4, left: [-46, -140, -52, -188] }), 1.08))}
	${miaAt("0", {})}${miaAt("1", { glance: -6, left: [-50, -118, -74, -140] })}${miaAt("2", { mood: "sing", glance: 6, right: [46, -140, 54, -188] })}${miaAt("3", { glance: 6, right: [58, -108, 88, -96] })}${miaAt("4", { mood: "sing", left: [-46, -140, -54, -188], right: [46, -140, 54, -188] })}
	${at(560, 396, table(230, "#d9a066", 92))}${at(548, 300, `<ellipse rx="62" ry="11" fill="#fff" stroke="#c9d3dc" stroke-width="4"/>${at(-24, -14, biscuit)}${at(14, -14, biscuit)}${at(-4, -28, biscuit)}`)}${at(642, 304, teapot, 0.76)}
	${when("1", speech(560, 58, "Hello, Mrs Taylor.", -140, 104), "drop-in")}${when("2", speech(520, 58, "Hi, Sam!", -110, 104), "drop-in")}${when("3", `${speech(664, 58, "A biscuit?", 30, 106)}${speech(404, 124, "Yes, please.", 14, 58)}`, "drop-in")}${when("4", speech(520, 58, "Goodbye!", -110, 104), "drop-in")}`,
};

/* ---------- what the teacher says ---------- */
const says = (looks: string, value: string): string =>
	when(looks, speech(400, 82, value, -262, 130), "drop-in");
export const classroom: Picture = {
	label:
		"Klassenzimmer mit Mrs Taylor und Tafel: Sam rennt herein, bleibt stehen, setzt sich, schlägt sein Buch auf, liest mit und fragt nach",
	art: `${indoor("#f1e7cf", "#b98a5e", "#8a6038")}<rect x="196" y="18" width="420" height="132" rx="8" fill="#7a4d2c"/><rect x="206" y="28" width="400" height="112" rx="4" fill="#2f5d4c"/>${at(690, 34, pane(90, 110))}
	${when("0 1 2 3 room", at(104, 392, figure("taylor", { mood: "happy", glance: 4, right: [54, -120, 84, -146] }), 1.06))}${when("4", at(104, 392, figure("taylor", { mood: "sing", glance: 0, left: [-40, -100, -20, -114], right: [40, -100, 20, -114], holds: at(0, -92, openBook(76)) }), 1.06))}${when("5", at(104, 392, figure("taylor", { mood: "happy", glance: 4 }), 1.06))}
	${when("0", `<g class="quiver">${at(560, 390, figure("sam", { mood: "sing", glance: -4, left: [-54, -112, -36, -146], right: [54, -92, 40, -66] }), 1.18)}</g><path d="M650 250H740M664 290H760M650 330H728" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`)}${when("1", at(560, 390, figure("sam", { mood: "worried", glance: -4, left: [-50, -128, -70, -160], right: [50, -128, 70, -160] }), 1.18))}
	${when("2 3 room", at(590, 390, figure("sam", { mood: "happy", glance: -4, left: [-50, -106, -26, -96], right: [50, -106, 26, -96] }), 1.18))}${when("4", at(590, 390, figure("sam", { mood: "sing", left: [-50, -106, -26, -96], right: [50, -106, 26, -96] }), 1.18))}${when("5", at(590, 390, figure("sam", { mood: "think", glance: -4, right: [42, -150, 44, -206] }), 1.18))}
	${when("2 3 4 5 room", `${at(590, 396, table(330, "#d9a066", 102))}`)}${when("2", at(560, 296, book("#2f66b0", 96, 22)))}${when("3 4 5 room", at(590, 302, openBook(118)))}
	${says("1", "Don’t run!")}${says("2", "Sit down, please.")}${says("3", "Open your book.")}${says("4", "Let’s read.")}${when("5", speech(400, 82, "Sorry?", 134, 104), "drop-in")}`,
};

/** Digits of one height; the lettering of the pictures has dancing ones. */
const DIGITS = `style="font-family:Arial,Helvetica,sans-serif"`;

/* ---------- a calendar with ordinal numbers ---------- */
export const ORDINALS = [
	"first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth",
	"ninth", "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth",
	"fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth",
	"twentieth", "twenty-first", "twenty-second", "twenty-third",
	"twenty-fourth", "twenty-fifth", "twenty-sixth", "twenty-seventh",
	"twenty-eighth", "twenty-ninth", "thirtieth", "thirty-first",
];
export const endingOf = (day: number): string =>
	day % 100 >= 11 && day % 100 <= 13
		? "th"
		: (["th", "st", "nd", "rd"][day % 10] ?? "th");
const ENDINGS: Record<string, string> = {
	st: BLUE,
	nd: GREEN,
	rd: PURPLE,
	th: "#6f675b",
};
const DAYS = ORDINALS.map((word, i) => ({ word, day: i + 1, end: endingOf(i + 1) }));
const cell = (day: number): [number, number] => [
	470 + ((day - 1) % 7) * 48,
	118 + Math.floor((day - 1) / 7) * 46,
];
const cake = `<path d="M-60 0V-46H60V0Z" fill="#f3dcae"/><path d="M-60-46H60V-28Q45-14 30-28T0-28-30-28-60-28Z" fill="#e27d95"/><path d="M-30-46V-70M0-46V-70M30-46V-70" stroke="#5b8fd0" stroke-width="8"/><g fill="#ffc53d"><path d="M-30-72q-8-10 0-20 8 10 0 20ZM0-72q-8-10 0-20 8 10 0 20ZM30-72q-8-10 0-20 8 10 0 20Z"/></g>`;
export const calendar: Picture = {
	label:
		"Kalenderblatt im Mai mit großer Tageszahl und ihrer Endung; daneben 31 Punkte, gefärbt nach den Endungen st, nd, rd und th; unten steht das Datum in Worten",
	art: `<rect width="800" height="400" fill="#e4ecf2"/><rect x="34" y="16" width="370" height="296" rx="14" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><path d="M34 74V30Q34 16 48 16H390Q404 16 404 30V74Z" fill="#c9372c"/>${at(219, 47, text("May", 50, "#fff"))}<g fill="#54606f"><circle cx="110" cy="18" r="9"/><circle cx="328" cy="18" r="9"/></g>
	${Object.entries(ENDINGS).map(([end, colour], i) => at(484 + i * 88, 50, `<rect x="-36" y="-28" width="72" height="56" rx="12" fill="${colour}"/>${text(end, 42, "#fff")}`)).join("")}
	${DAYS.map(({ day, end }) => `<circle cx="${cell(day)[0]}" cy="${cell(day)[1]}" r="16" fill="${ENDINGS[end]}"/>`).join("")}
	${DAYS.map(({ day, end }) => when(`d${day}`, `<circle cx="${cell(day)[0]}" cy="${cell(day)[1]}" r="24" fill="none" stroke="#e2762c" stroke-width="7"/><text x="200" y="262" text-anchor="middle" ${DIGITS} font-size="180" font-weight="700" fill="${INK}">${day}</text>${when(`d${day}+!quiz`, at(day > 9 ? 352 : 300, 128, `<rect x="-38" y="-32" width="76" height="64" rx="12" fill="${ENDINGS[end]}"/>${text(end, 48, "#fff")}`))}`, "quick")).join("")}
	<rect x="34" y="324" width="732" height="66" rx="14" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/>${DAYS.map(({ day, word }) => when(`d${day}+!quiz`, at(400, 359, text(`the ${word} of May`, 48, INK)), "quick")).join("")}${when("quiz", at(400, 359, text("?", 54, INK)))}
	${when("d22+!quiz", `${at(88, 308, cake, 0.7)}`, "drop-in")}`,
};

/* ---------- what time is it? ---------- */
const half = (right: boolean, colour: string): string =>
	`<path d="M0-150A150 150 0 0 ${right ? 1 : 0} 0 150Z" fill="${colour}" opacity=".5"/>`;
const told = (looks: string, digits: string, words: string, more: string, colour: string): string =>
	when(
		looks,
		`${at(578, 100, text(digits, 84, INK, DIGITS))}${at(578, 210, text(words, 56, colour))}${at(578, 276, text(more, 56, colour))}`,
		"drop-in",
	);
export const clockFace: Picture = {
	label:
		"Große Uhr mit blauer Hälfte für past und orangefarbener Hälfte für to, daneben die Uhrzeit in Ziffern und in englischen Worten",
	art: `<rect width="800" height="400" fill="#f6ead2"/><path d="M356 0H800V400H356Z" fill="#fffaf0"/>
	${at(180, 200, [[7, 0], [7, 15], [7, 30], [7, 45], [8, 0]].map(([h, m], i) => when(`${i}`, clock(h, m, 150))).join(""))}
	<g style="mix-blend-mode:multiply">${at(180, 200, `${half(true, "#9cc4f2")}${half(false, "#f7bf7e")}`)}</g>
	${at(246, 268, text("past", 44, "#1d4a86"))}${at(118, 268, text("to", 44, "#7c3f00"))}
	${told("0", "7:00", "seven", "o’clock", INK)}${told("1", "7:15", "quarter past", "seven", "#1d4a86")}${told("2", "7:30", "half past", "seven", "#1d4a86")}${told("3", "7:45", "quarter to", "eight", "#7c3f00")}${told("4", "8:00", "eight", "o’clock", INK)}`,
};
/** A clock to set: h0 is one o'clock, m0 to m3 are the quarters. */
const hand = (length: number, width: number, colour: string): string =>
	`<path d="M0 14V${-length}" stroke="${colour}" stroke-width="${width}" stroke-linecap="round"/>`;
const face = `<circle r="150" fill="#fff8e6" stroke="#33415c" stroke-width="12"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0-138V${i % 3 ? -126 : -112}" stroke="#33415c" stroke-width="${i % 3 ? 5 : 11}" transform="rotate(${i * 30})"/>`).join("")}`;
const HOURS = Array.from({ length: 12 }, (_, i) => i);
const QUARTERS = [0, 1, 2, 3];
export const dial: Picture = {
	label:
		"Bahnhofsuhr zum Stellen: der kurze Zeiger folgt der Stunde, der lange springt auf Viertel, halb und voll; daneben die Zeit in Ziffern",
	art: `<rect width="800" height="400" fill="#dbe8f1"/><path d="M0 366H800V400H0Z" fill="#8b8379"/><path d="M200 0V60" stroke="#4b6478" stroke-width="16"/>${at(200, 210, face)}
	${at(200, 210, `${move(HOURS.flatMap((h) => QUARTERS.map((m) => `h${h}+m${m}:0,0,1,${(h + 1) * 30 + m * 7.5}`)).join(" "), hand(78, 16, INK), "quick")}${move(QUARTERS.map((m) => `m${m}:0,0,1,${m * 90}`).join(" "), hand(116, 9, RED), "quick")}<circle r="13" fill="${INK}"/>`)}
	<rect x="420" y="124" width="348" height="150" rx="20" fill="#23232c"/>${HOURS.map((h) => when(`h${h}`, `<text x="582" y="236" text-anchor="end" ${DIGITS} font-size="104" font-weight="700" fill="#ffd35c">${h + 1}</text>`, "quick")).join("")}${at(598, 196, text(":", 96, "#ffd35c", DIGITS))}${QUARTERS.map((m) => when(`m${m}`, `<text x="614" y="236" ${DIGITS} font-size="104" font-weight="700" fill="#ffd35c">${["00", "15", "30", "45"][m]}</text>`, "quick")).join("")}`,
};

/* ---------- arrivals ---------- */
export const HALL = {
	newyork: [112, 296],
	toronto: [320, 296],
	dublin: [500, 296],
	tokyo: [674, 296],
} as const;
const suitcase = (colour: string): string =>
	`<path d="M-12-58V-74H12V-58" fill="none" stroke="#54606f" stroke-width="6"/><rect x="-26" y="-58" width="52" height="54" rx="8" fill="${colour}"/><path d="M-12-58V-4M12-58V-4" stroke="#fff" stroke-width="4" opacity=".5"/>`;
const guest = (look: string, who: Who, x: number, town: string, w: number): string =>
	`${when(`!${look}`, at(x, 384, figure(who, { mood: "happy" }), 0.94))}${when(look, at(x, 384, figure(who, { mood: "sing", right: [44, -138, 50, -184] }), 0.94))}${at(x, 148, plate(w, town))}`;
const screen = (look: string, value: string): string =>
	when(look, at(400, 52, text(value, 46, "#ffd35c")), "drop-in");
export const arrivals: Picture = {
	label:
		"Ankunftshalle am Flughafen mit Anzeigetafel: Nora aus New York, Owen aus Toronto und Conor aus Dublin mit Koffern, rechts unterhalten sich Mia und Kenji aus Tokio",
	art: `<rect width="800" height="400" fill="#dfe9ef"/><path d="M0 96H800V260H0Z" fill="#b9dcec"/><path d="M130 96V260M330 96V260M560 96V260M740 96V260" stroke="#fff" stroke-width="9"/><g class="drift">${at(610, 214, `<path d="M-70 0H40Q66 0 74 12 66 22 40 22H-60Z" fill="#fff"/><path d="M-70 0L-86-26H-70L-50 0ZM-14 14L-40 40H-24L16 14Z" fill="#2f66b0"/>`, 0.7)}</g><path d="M0 260H800V400H0Z" fill="#c9cfd6"/><path d="M0 260H800" stroke="#9aa7b3" stroke-width="6"/>
	<rect x="30" y="8" width="740" height="88" rx="12" fill="#23232c"/>${when("0", at(400, 52, text("ARRIVALS", 52, "#ffd35c")))}${screen("1", "the USA: English")}${screen("2", "Canada: English and French")}${screen("3", "Ireland: Irish and English")}${screen("4", "Japan + Germany: English")}
	${at(178, 390, suitcase("#c43a49"), 0.8)}${at(386, 390, suitcase("#2f8f7b"), 0.8)}${at(562, 390, suitcase("#8f5aa8"), 0.8)}
	${guest("1", "nora", 112, "New York", 214)}${guest("2", "owen", 320, "Toronto", 188)}${guest("3", "conor", 500, "Dublin", 162)}
	${at(716, 148, plate(150, "Tokyo"))}${when("!4", `${at(624, 384, figure("mia", { mood: "happy", glance: 4 }), 0.94)}${at(734, 384, figure("kenji", { mood: "happy", glance: -4 }), 0.94)}`)}${when("4", `${at(624, 384, figure("mia", { mood: "sing", glance: 4, right: [46, -108, 62, -126] }), 0.94)}${at(734, 384, figure("kenji", { mood: "sing", glance: -4, left: [-46, -108, -62, -126] }), 0.94)}`)}`,
};
