// A day with four habits, a plate with four jobs, sugar in a bottle and a
// lunch box.
import { figure } from "../people";
import { BLUE, BROWN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { cross, indoor, tick } from "./props";

const kitchen = indoor("#fdf0dc", "#d9b98a", "#b98f5c");

/* ---------- 1 the battery of a school day ---------- */
const tile = (id: string, x: number, y: number, off: string, on: string): string =>
	`${when(`${id}0`, `<rect x="${x - 84}" y="${y - 78}" width="168" height="156" rx="20" fill="#f6d8d2" stroke="#c96a5c" stroke-width="5"/>${at(x, y, off)}`)}${when(`${id}1`, `<rect x="${x - 84}" y="${y - 78}" width="168" height="156" rx="20" fill="#d9f0dc" stroke="#4f9a5c" stroke-width="5"/>${at(x, y, on)}`)}`;
const bed =
	'<path d="M-62-6V52M-62 34H62V52" stroke="#8a5a33" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-56 4H60V30H-56Z" fill="#7a9fd4"/><rect x="-54" y="-8" width="36" height="18" rx="8" fill="#fff"/><path d="M50-58a19 19 0 1 0 9 31 23 23 0 0 1-9-31Z" fill="#e0a52a"/>';
const phone = (on: boolean): string =>
	`<rect x="-32" y="-60" width="64" height="116" rx="11" fill="#1c1820"/><rect x="-25" y="-48" width="50" height="88" fill="${on ? "#7fd0f0" : "#3a3f52"}"/>${on ? '<path d="M-10-22L16-4-10 14Z" fill="#fff"/><path d="M-46-40l-18-10M-48 0h-20M46-40l18-10M48 0h20" stroke="#f0b52a" stroke-width="7" stroke-linecap="round"/>' : '<path d="M-14-20H14L-14 12H14" fill="none" stroke="#cfd6e6" stroke-width="6" stroke-linejoin="round"/>'}`;
const car = '<path d="M-66 24V0C-66-8-58-12-46-12L-28-42H22L44-12H54C64-10 66-4 66 4V24Z" fill="#c23a2b"/><path d="M-22-34H-4V-14H-34ZM4-34H18L32-14H4Z" fill="#bfe3f2"/><circle cx="-36" cy="26" r="15" fill="#1c1820"/><circle cx="38" cy="26" r="15" fill="#1c1820"/>';
const bike = '<g fill="none" stroke="#2b2f3a" stroke-width="6"><circle cx="-38" cy="20" r="27"/><circle cx="40" cy="20" r="27"/></g><path d="M40 20L10-20-28-18-38 20M-28-18L2 20 10-20M2 20H40" fill="none" stroke="#2f8f8b" stroke-width="7" stroke-linejoin="round"/><path d="M-28-18L-32-36-44-40M2-28H22" stroke="#2b2f3a" stroke-width="7" stroke-linecap="round" fill="none"/>';
const hands = (clean: boolean): string =>
	`<path d="M-52 34C-60 0-34-14-22-14L20-34C34-38 38-24 26-18L0-6 42-14C56-14 54 2 42 4L48 6C56 12 48 22 38 22L-8 40Z" fill="#8a5a38"/>${clean ? '<g fill="#fff" stroke="#7fb6d8" stroke-width="4"><circle cx="-20" cy="-40" r="16"/><circle cx="16" cy="-54" r="11"/><circle cx="50" cy="-34" r="13"/><circle cx="-48" cy="-20" r="10"/></g>' : '<g fill="#7aa83a" stroke="#4f7320" stroke-width="3"><circle cx="-26" cy="8" r="9"/><circle cx="10" cy="-12" r="8"/><circle cx="24" cy="10" r="9"/><circle cx="-4" cy="20" r="7"/></g>'}`;
const cells = (n: number): string =>
	Array.from({ length: 4 }, (_, i) => `<rect x="-38" y="${88 - i * 58}" width="76" height="48" rx="8" fill="${i < n ? (n < 2 ? "#d2423a" : n < 4 ? "#f0b52a" : "#3f9f45") : "#e8e4da"}"/>`).join("");
export const day: Picture = {
	label:
		"Vier Felder mit Schlaf, Handy, Schulweg und Händen, daneben Timo mit einem großen Akku, der sich füllt",
	art: `${kitchen}${tile("a", 108, 104, bed, bed)}${when("a0", label(84, 62, "6 h", "#fffdf6", INK, 36))}${when("a1", label(84, 62, "10 h", "#fffdf6", INK, 36))}${tile("b", 292, 104, phone(true), phone(false))}${tile("c", 108, 286, car, bike)}${tile("d", 292, 286, hands(false), hands(true))}
	${at(490, 386, `${when("n0 n1", figure("timo", { mood: "worried" }))}${when("n2 n3", figure("timo", { mood: "think" }))}${when("n4", figure("timo", { mood: "happy", left: [-52, -130, -56, -168], right: [52, -130, 56, -168] }))}`, 1.45)}
	${at(690, 190, `<rect x="-22" y="-122" width="44" height="16" rx="6" fill="#33415c"/><rect x="-50" y="-106" width="100" height="254" rx="16" fill="#fffdf6" stroke="#33415c" stroke-width="9"/>${[0, 1, 2, 3, 4].map((n) => when(`n${n}`, cells(n))).join("")}`)}`,
};

/* ---------- 2 four jobs on one plate ---------- */
const noodle = (x: number, y: number, turn: number): string =>
	at(x, y, '<path d="M-24-8q8-10 16 0t16 0 16 0M-24 6q8-10 16 0t16 0 16 0" fill="none" stroke="#c98f3f" stroke-width="9" stroke-linecap="round"/>', 1, turn);
const lentils = Array.from({ length: 22 }, (_, i) => `<ellipse cx="${330 + ((i * 37) % 88)}" cy="${204 + ((i * 23) % 70)}" rx="10" ry="8" fill="${i % 2 ? "#8a5a2a" : "#a8743a"}"/>`).join("");
const LAMPS: [id: string, name: string, colour: string][] = [["a", "Kohlenhydrate", "#f0b52a"], ["b", "Eiweiße", "#d2623a"], ["c", "Fette", "#e8c93a"], ["d", "Vitamine & Co.", "#3f9f45"]];
export const meal: Picture = {
	label:
		"Ein großer Teller, auf den Nudeln, Linsen, Öl und Paprika kommen können, daneben vier Lampen für Kohlenhydrate, Eiweiße, Fette und Vitamine",
	art: `<rect width="800" height="400" fill="#f3dfc0"/><path d="M0 110H800M0 250H800" stroke="#e6cda6" stroke-width="5"/><g transform="translate(-6 24) scale(.9)"><ellipse cx="256" cy="222" rx="202" ry="160" fill="#fffdf6" stroke="#cfd6de" stroke-width="6"/><ellipse cx="256" cy="222" rx="154" ry="118" fill="#f4f1ea"/>
	${when("a1", `${[[170, 190, 10], [206, 232, -24], [164, 262, 18], [232, 186, 40], [240, 280, -8], [200, 150, -12], [134, 226, 60]].map(([x, y, t]) => noodle(x, y, t)).join("")}`, "drop-in")}
	${when("b1", lentils, "drop-in")}
	${when("c1", `<g fill="#d8b51c" opacity=".75"><ellipse cx="262" cy="236" rx="22" ry="11"/><ellipse cx="300" cy="196" rx="15" ry="8"/><ellipse cx="220" cy="258" rx="17" ry="8"/></g>${at(70, 176, '<path d="M-14-110V-146H14V-110C36-92 38-80 38-62V40H-38V-62C-38-80-36-92-14-110Z" fill="#d8c04a" stroke="#8a7a1c" stroke-width="5"/><rect x="-28" y="-46" width="56" height="54" fill="#fffdf6"/><path d="M-4-6C-22-20-10-38 8-36 18-20 8-6-4-6Z" fill="#6b8f2a"/>', 0.86)}`, "drop-in")}
	${when("d1", `<g fill="none" stroke-width="13" stroke-linecap="round"><path d="M272 312q26 16 54-4" stroke="#d2322a"/><path d="M330 300q26 4 44-20" stroke="#3f9f45"/><path d="M286 292q18 10 36-2" stroke="#f0b52a"/></g>${at(446, 116, '<path d="M-32-70H32L24 30H-24Z" fill="#dff1f8" stroke="#7fb0c9" stroke-width="5"/><path d="M-29-40H29L23 27H-23Z" fill="#7cc4e8"/>', 0.95)}`, "drop-in")}</g>
	${LAMPS.map(([id, name, colour], i) => `<circle cx="462" cy="${62 + i * 92}" r="27" fill="#cfc4ae" stroke="#33415c" stroke-width="6"/>${when(`${id}1`, `<circle cx="462" cy="${62 + i * 92}" r="27" fill="${colour}" stroke="#33415c" stroke-width="6"/><circle cx="462" cy="${62 + i * 92}" r="35" fill="none" stroke="${colour}" stroke-width="7" opacity=".6"/>`)}${label(650, 62 + i * 92, name, "#fffdf6", INK, 36)}`).join("")}`,
};

/* ---------- 3 sugar in a bottle ---------- */
export const CUBES = [0, 4, 8, 12, 16, 20];
const cube = (x: number, y: number): string =>
	`<path d="M${x} ${y}h52v44h-52Z" fill="#fffdf9" stroke="#b9b2a4" stroke-width="3"/><path d="M${x} ${y}l12-11h52l-12 11ZM${x + 52} ${y}l12-11v44l-12 11Z" fill="#ece6da" stroke="#b9b2a4" stroke-width="3" stroke-linejoin="round"/>`;
const soda = '<path d="M-24-230V-262H24V-230C54-206 58-180 58-150V0H-58V-150C-58-180-54-206-24-230Z" fill="#f0a03a" stroke="#a8641a" stroke-width="6"/><rect x="-29" y="-280" width="58" height="22" rx="5" fill="#c23a2b"/><path d="M-58-140H58V-52H-58Z" fill="#fffdf6"/><g fill="#fff" opacity=".7"><circle cx="-30" cy="-22" r="7"/><circle cx="8" cy="-32" r="5"/><circle cx="34" cy="-16" r="7"/><circle cx="-10" cy="-172" r="5"/><circle cx="24" cy="-190" r="6"/></g>';
export const sugarGuess: Picture = {
	label:
		"Links eine Flasche Limonade mit einem halben Liter, daneben ein Stapel aus Zuckerwürfeln, der wächst",
	art: `${kitchen}<rect y="344" width="800" height="56" fill="#c98a55"/>${at(140, 350, soda)}${label(140, 254, "0,5 l", "#fffdf6", INK, 38)}
	${CUBES.slice(1).map((_, row) => when(CUBES.map((__, z) => (z > row ? `z${z}` : "")).filter(Boolean).join(" "), Array.from({ length: 4 }, (__, i) => cube(276 + i * 54, 304 - row * 50)).join(""), "drop-in")).join("")}
	${CUBES.map((n, z) => when(`z${z}`, label(650, 150, n ? `${n} Stück` : "kein Zucker", "#fffdf6", INK, 48))).join("")}
	${when("z4", at(650, 260, `<circle r="54" fill="#fffdf6"/>${tick("#2f9a4c", 1.9)}`), "drop-in")}`,
};

/* ---------- 4 a lunch box ---------- */
const croissant = '<path d="M-74 26C-80-30-30-60 0-60S80-30 74 26C60 14 44 4 30 0 12-8-12-8-30 0-44 4-60 14-74 26Z" fill="#d9943f" stroke="#9c6320" stroke-width="5"/><path d="M-34-46L-30 0M0-60V-6M34-46L30 0" stroke="#9c6320" stroke-width="5"/><path d="M-52-24q26-20 40-8M12-30q24-8 40 10" stroke="#5c3520" stroke-width="9" fill="none" stroke-linecap="round"/>';
const bread = '<path d="M-74 30V-20C-90-50-60-62-30-60H34C64-62 88-48 74-20V30Z" fill="#a8703a" stroke="#74481c" stroke-width="5"/><path d="M-74-2H74" stroke="#f2cf5b" stroke-width="13"/><path d="M-70 10q14 12 28 0t28 0 28 0 28 0 28 0" stroke="#5fa84e" stroke-width="9" fill="none"/><g fill="#5c3a1c"><circle cx="-40" cy="-36" r="4"/><circle cx="-8" cy="-44" r="4"/><circle cx="30" cy="-34" r="4"/><circle cx="54" cy="-44" r="4"/></g>';
const crisps = '<path d="M-60-66H60L52 62H-52Z" fill="#d2322a" stroke="#8f1f1a" stroke-width="5"/><path d="M-60-66l12 12 12-12 12 12 12-12 12 12 12-12 12 12 12-12 12 12 12-12" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="-14" cy="12" rx="28" ry="19" fill="#f2c14a" transform="rotate(-18 -14 12)"/><ellipse cx="20" cy="26" rx="26" ry="17" fill="#e8ad2a" transform="rotate(20 20 26)"/>';
const fruit = '<circle cx="-34" cy="4" r="32" fill="#d2423a"/><circle cx="-10" cy="4" r="32" fill="#d2423a"/><path d="M-22-22Q-20-44-8-50" stroke="#6b4a2a" stroke-width="7" fill="none" stroke-linecap="round"/><g><circle cx="42" cy="-16" r="25" fill="#cfe8a8" stroke="#4f8a3a" stroke-width="7"/><circle cx="50" cy="24" r="25" fill="#cfe8a8" stroke="#4f8a3a" stroke-width="7"/></g>';
const waterBottle = '<path d="M-24-230V-256H24V-230C48-206 50-180 50-150V0H-50V-150C-50-180-48-206-24-230Z" fill="#bfe3f2" stroke="#3f8fb0" stroke-width="6"/><rect x="-30" y="-276" width="60" height="24" rx="6" fill="#2f6db5"/><path d="M-44-120q22-12 44 0t44 0V-6H-44Z" fill="#7cc4e8"/>';
const mark = (id: string, x: number, y: number): string =>
	`${when(`${id}0`, at(x, y, `<circle r="29" fill="#fffdf6"/>${cross("#d2423a", 1)}`))}${when(`${id}1`, at(x, y, `<circle r="29" fill="#fffdf6"/>${tick("#2f9a4c", 1)}`), "drop-in")}`;
export const lunchBox: Picture = {
	label:
		"Eine offene Pausenbox mit zwei Fächern, daneben eine Flasche; der Inhalt wechselt",
	art: `${kitchen}<rect y="330" width="800" height="70" fill="#c98a55"/><rect x="40" y="86" width="500" height="262" rx="34" fill="#5bb0c9" stroke="#2f7f96" stroke-width="7"/><rect x="64" y="110" width="230" height="214" rx="20" fill="#e4f3f7"/><rect x="310" y="110" width="206" height="214" rx="20" fill="#e4f3f7"/>
	${when("a0", at(180, 230, croissant, 1.1))}${when("a1", at(180, 232, bread, 1.1))}${when("b0", at(412, 218, crisps, 1.15))}${when("b1", at(408, 218, fruit, 1.15))}${when("c0", at(660, 350, soda))}${when("c1", at(660, 350, waterBottle))}
	${mark("a", 92, 72)}${mark("b", 498, 72)}${mark("c", 746, 72)}`,
};
/** What too much sugar can do in the long run. */
export const risks: Picture = {
	label:
		"Drei Bilder: ein Zahn mit einem Loch, eine Waage und ein Blutzuckergerät",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M266 0V400M534 0V400" stroke="#fff" stroke-width="12"/>
	${at(133, 170, '<path d="M-70-60C-76-120-20-112 0-96 20-112 76-120 70-60 66-10 54 10 46 80 38 104 18 100 14 60 10 30-10 30-14 60-18 100-38 104-46 80-54 10-66-10-70-60Z" fill="#fffdf6" stroke="#a9b4bd" stroke-width="6"/><path d="M8-80C22-88 40-78 34-60 26-46 6-50 2-62Z" fill="#4a2f1c"/><path d="M50-120l16-16M70-96l22-6" stroke="#d2322a" stroke-width="8" stroke-linecap="round"/>')}
	${at(400, 190, '<rect x="-92" y="-10" width="184" height="96" rx="18" fill="#5b6472"/><rect x="-80" y="0" width="160" height="22" rx="8" fill="#8a94a0"/><circle cy="-46" r="58" fill="#fffdf6" stroke="#33415c" stroke-width="8"/><path d="M0-46L34-74" stroke="#d2322a" stroke-width="8" stroke-linecap="round"/><path d="M-40-46h10M30-46h10M0-88v10" stroke="#33415c" stroke-width="6"/>')}
	${at(667, 176, '<path d="M-44-104H44C62-104 62-90 60-70L46 84C44 104-44 104-46 84L-60-70C-62-90-62-104-44-104Z" fill="#3f6fa8"/><rect x="-40" y="-76" width="80" height="64" rx="8" fill="#dff1e0"/><path d="M-26-30l14-22 14 12 20-26" stroke="#2c7040" stroke-width="7" fill="none" stroke-linejoin="round"/><circle cy="34" r="17" fill="#fffdf6"/><path d="M-8 98V128H8V98Z" fill="#fffdf6"/><path d="M0 128c-9 13-10 22 0 26 10-4 9-13 0-26Z" fill="#c23b33"/>')}
	${label(133, 358, "Karies", "#fffdf6", BROWN, 40)}${label(400, 358, "Übergewicht", "#fffdf6", BLUE, 38)}${label(667, 358, "Diabetes", "#fffdf6", RED, 40)}`,
};
