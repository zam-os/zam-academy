// Pictures of the last stop, St Ives: a sign to pass on in English, three kinds
// of texts, six sounds, a web of words, and a star over the harbour.
import { figure } from "../people";
import { BLUE, GREEN, INK, line, PURPLE, RED, widthOf } from "./ink";
import { at, type Picture, since, when } from "./picture";
import {
	bunny,
	cloud,
	moon,
	night,
	outdoor,
	sheep,
	sun,
	text,
	thought,
	tree,
} from "./props";

/* ---------- a German sign for an English friend ---------- */
export const SIGN = {
	open: [236, 176],
	close: [404, 176],
	price: [320, 270],
} as const;
const lit = (look: string, [x, y]: readonly [number, number], w: number): string =>
	when(look, `<rect x="${x - w}" y="${y - 34}" width="${w * 2}" height="68" rx="12" fill="#ffe27a"/>`);
const told = (look: string, one: string, two: string): string =>
	when(look, at(656, 96, `<path d="M-128-76H128Q144-76 144-60V44Q144 60 128 60H40L18 96 6 60H-128Q-144 60-144 44V-60Q-144-76-128-76Z" fill="#fff"/>${at(0, -34, text(one, 42, INK))}${at(0, 22, text(two, 46, "#1f6f42"))}`), "drop-in");
export const zooSign: Picture = {
	label:
		"Ein deutsches Zooschild mit Öffnungszeit von 10 bis 16 Uhr und Eintritt 4 Euro; daneben sagt Mia ihrem englischen Freund Sam den angetippten Teil auf Englisch",
	art: `${outdoor("#bfe3f2", "#fbf5de", "#b9dba0", "#a9c98c")}${at(60, 372, tree("#6ba35c", 0.9))}<path d="M150 320V400M490 320V400" stroke="#7a4d2c" stroke-width="20"/><rect x="92" y="24" width="456" height="300" rx="16" fill="#2f8f5b"/><rect x="106" y="98" width="428" height="212" rx="10" fill="#fffdf6"/>${at(320, 62, text("ZOO", 60, "#fff"))}
	${lit("1", SIGN.open, 76)}${lit("2", SIGN.close, 84)}${lit("3", SIGN.price, 180)}${at(236, 176, text("10 bis", 50, INK))}${at(404, 176, text("16 Uhr", 50, INK))}${at(320, 270, text("Eintritt 4 Euro", 46, INK))}<path d="M130 224H510" stroke="#d8cdb6" stroke-width="4"/>
	${when("0", at(664, 100, thought(170, 120, 40, 90, text("?", 90, PURPLE))))}${told("1", "from", "10 am")}${told("2", "to", "4 pm")}${told("3", "Tickets cost", "4 euros.")}
	${at(620, 394, figure("mia", { mood: "happy", left: [-48, -112, -84, -132] }), 1.06)}${when("0", at(736, 394, figure("sam", { mood: "think", glance: -4 }), 1.06))}${when("1 2 3", at(736, 394, figure("sam", { mood: "happy", glance: -4 }), 1.06))}`,
};

/* ---------- three kinds of texts ---------- */
const harbour = `<path d="M0 0H300V190H0Z" fill="#a9d8ee"/>${sun(250, 40, 20)}<path d="M0 96H300V190H0Z" fill="#4a9cc0"/><path d="M0 60Q60 40 130 74V100H0Z" fill="#8fc476"/><path d="M14 62h30V96H14ZM50 56h30V96H50ZM86 66h28V96H86Z" fill="#fff"/><path d="M10 62L29 44 48 62ZM46 56L65 38 84 56ZM82 66L100 50 118 66Z" fill="#c8674a"/><path d="M196 104V52" stroke="#6b5b48" stroke-width="5"/><g class="sway"><path d="M200 54L246 112H200ZM192 62V112H164Z" fill="#fff"/><path d="M150 118H254L238 140H166Z" fill="#c9372c"/></g><path d="M0 160Q150 140 300 164V190H0Z" fill="#ecd9a8"/>`;
export const threeTexts: Picture = {
	label:
		"Je nach Auswahl: eine Postkarte vom Hafen in St Ives, eine E-Mail auf einem Bildschirm oder ein gerahmtes Hafenbild mit zwei beschreibenden Sätzen",
	art: `<rect width="800" height="400" fill="#c9a878"/><path d="M0 60H800M0 170H800M0 290H800" stroke="#b8956a" stroke-width="4"/>
	${when("0", `<g transform="rotate(-5 200 200)"><rect x="40" y="86" width="250" height="190" rx="8" fill="#fffdf6"/>${at(52, 98, harbour, 0.76)}</g><rect x="310" y="96" width="210" height="150" rx="12" fill="#2f3546"/><rect x="322" y="108" width="186" height="126" rx="5" fill="#eaf4fb"/><path d="M340 134H470M340 162H490M340 190H440" stroke="#8b97a5" stroke-width="8" stroke-linecap="round"/><path d="M292 252H538L520 268H310Z" fill="#8b97a5"/><g transform="rotate(5 660 200)"><rect x="556" y="88" width="216" height="184" fill="#7a4d2c"/><rect x="572" y="104" width="184" height="152" fill="#fff"/>${at(574, 118, harbour, 0.6)}</g>${at(400, 336, text("Which one?", 60, "#33303c"))}`)}
	${when("1", `<rect x="16" y="18" width="768" height="364" rx="10" fill="#fffdf6"/>${at(30, 34, harbour, 1.06)}${at(190, 372, figure("mia", { mood: "happy", right: [48, -120, 66, -156] }), 0.78)}<ellipse cx="86" cy="338" rx="62" ry="40" fill="#cfe6b8"/>${at(84, 368, bunny, 0.9)}${line("Dear Sam,", 372, 96, PURPLE, 44)}${line("I am in St Ives.", 372, 172, INK, 44)}${line("The sea is cold!", 372, 232, INK, 44)}${line("See you soon,", 372, 306, RED, 44)}${line("Mia", 372, 360, RED, 44)}`, "drop-in")}
	${when("2", `<rect x="60" y="12" width="680" height="336" rx="18" fill="#2f3546"/><rect x="78" y="30" width="644" height="300" rx="6" fill="#fff"/><path d="M78 30H722V92H78Z" fill="#dcebf7"/>${line("To: Sam", 100, 76, "#3d4658", 42)}${line("Hi Sam,", 100, 146, PURPLE, 44)}${line("On Monday I have PE.", 100, 204, INK, 44)}${line("I like it. And you?", 100, 256, INK, 44)}${line("Bye, Mia", 100, 314, RED, 44)}<path d="M14 366H786L752 392H48Z" fill="#8b97a5"/>`, "drop-in")}
	${when("3", `<rect x="196" y="6" width="408" height="262" fill="#7a4d2c"/><rect x="208" y="18" width="384" height="238" fill="#fff"/>${at(214, 24, harbour, 1.24, 0)}<rect x="30" y="280" width="740" height="112" rx="10" fill="#fffdf6"/>${line("In the picture there is a boat.", 60, 326, "#1f6f42", 42)}${line("It is red and white.", 60, 376, INK, 42)}`, "drop-in")}`,
};

/* ---------- six sounds ---------- */
const face = (mouth: string): string =>
	`<path d="M60 0H400V210C400 340 320 400 230 400S60 340 60 210Z" fill="#f2c8a2"/><path d="M212 90Q196 140 214 150H246" fill="none" stroke="#d49a6e" stroke-width="8" stroke-linecap="round"/><circle cx="96" cy="190" r="26" fill="#eda98a" opacity=".6"/><circle cx="364" cy="190" r="26" fill="#eda98a" opacity=".6"/>${at(230, 260, mouth)}`;
const openMouth = (inside: string): string =>
	`<path d="M-92 0Q-46-54 0-38 46-54 92 0 46 62 0 62-46 62-92 0Z" fill="#c4505c"/><path d="M-72 0Q-36-32 0-24 36-32 72 0 36 40 0 40-36 40-72 0Z" fill="#5a1f2c"/>${inside}`;
const teeth = `<path d="M-52-16Q0-32 52-16L46 4H-46Z" fill="#fff"/><path d="M-30-22V4M-10-26V4M10-26V4M30-22V4" stroke="#d5d9e0" stroke-width="3"/>`;
const lower = `<path d="M-42 24H42L36 38H-36Z" fill="#fff"/>`;
const tongue = `<path d="M-32 34C-36 4-20-2 0-2S36 4 32 34C28 52-28 52-32 34Z" fill="#ef8a94"/><path d="M0 4V34" stroke="#d3626f" stroke-width="4"/>`;
const air = `<g class="drift" fill="none" stroke="#7fb4d6" stroke-width="8" stroke-linecap="round"><path d="M268 330q18-10 36 0t36 0M262 360q18-10 36 0t36 0"/></g>`;
const buzz = `<g class="quiver" fill="none" stroke="#e2762c" stroke-width="8" stroke-linecap="round"><path d="M130 366l12-18 12 18 12-18 12 18M282 366l12-18 12 18 12-18 12 18"/></g>`;

const ship = `<path d="M-6-20V-96" stroke="#6b5b48" stroke-width="6"/><path d="M0-94L52-30H0ZM-12-86V-30H-46Z" fill="#fff" stroke="#9aa7b8" stroke-width="3"/><path d="M-66-22H66L46 8H-48Z" fill="#c9372c"/><path d="M-84 12q14-10 28 0t28 0 28 0 28 0 28 0 28 0" fill="none" stroke="#5f9fc0" stroke-width="6" stroke-linecap="round"/>`;
const catFace = `<path d="M-46-10L-40-62-14-42H14L40-62 46-10C46 26 26 40 0 40S-46 26-46-10Z" fill="#e8983f"/><circle cx="-18" cy="-8" r="6" fill="${INK}"/><circle cx="18" cy="-8" r="6" fill="${INK}"/><path d="M-6 8H6L0 15Z" fill="#c4505c"/><path d="M0 15Q-8 26-16 20M0 15Q8 26 16 20M-26 10L-58 4M-26 16L-56 20M26 10L58 4M26 16L56 20" fill="none" stroke="${INK}" stroke-width="3.400" stroke-linecap="round"/>`;
const scissors = `<path d="M-52-34L30 14M-52 26L30-22" stroke="#9aa7b8" stroke-width="12" stroke-linecap="round"/><circle cx="46" cy="24" r="17" fill="none" stroke="#c9372c" stroke-width="10"/><circle cx="46" cy="-32" r="17" fill="none" stroke="#c9372c" stroke-width="10"/><circle cx="-6" cy="-4" r="5" fill="#5b6478"/>`;
const idea = `<path d="M0-62C34-62 48-36 42-14 38 2 22 8 20 26H-20C-22 8-38 2-42-14-48-36-34-62 0-62Z" fill="#ffd35c"/><path d="M-18 34H18M-14 44H14" stroke="#7a8794" stroke-width="7" stroke-linecap="round"/><path d="M-66-20H-54M54-20H66M-50-62L-42-54M50-62L42-54" stroke="#e2a92c" stroke-width="6" stroke-linecap="round"/>`;
const thisOne = `<path d="M-70-12H10V-36L64 4 10 44V20H-70Z" fill="#5b8fd0"/>`;
const sound = (look: string, mouth: string, sign: string, word: string, art: string, colour: string, extra = ""): string =>
	when(look, `${face(mouth)}${extra}${at(610, 82, text(sign, 104, colour))}${at(610, 214, art)}${at(610, 330, text(word, 84, INK))}`, "drop-in");
export const mouths: Picture = {
	label:
		"Ein großer Mund macht sechs Laute vor: breit gezogen, locker, weit offen, halb offen und zweimal mit der Zunge zwischen den Zähnen; daneben Lautzeichen, Bild und Wort",
	art: `<rect width="800" height="400" fill="#e3eef4"/><rect x="430" y="16" width="354" height="368" rx="18" fill="#fffdf6"/>
	${when("0", `${face('<path d="M-60 0Q0 34 60 0" fill="none" stroke="#c4505c" stroke-width="16" stroke-linecap="round"/>')}${at(610, 130, text("6 sounds", 72, PURPLE))}${at(610, 260, text("Say it!", 72, INK))}`)}
	${sound("1", '<path d="M-64 0Q0-34 64 0 40 38 0 38T-64 0Z" fill="#c4505c"/><path d="M-46 1Q0-18 46 1 28 22 0 22T-46 1Z" fill="#5a1f2c"/><path d="M-36-3Q0-14 36-3L30 6H-30Z" fill="#fff"/>', "/ɪ/", "ship", at(0, 26, ship, 0.9), BLUE)}
	${sound("2", '<path d="M-104-10Q0-40 104-10 70 34 0 34T-104-10Z" fill="#c4505c"/><path d="M-84-7Q0-26 84-7 56 20 0 20T-84-7Z" fill="#fff"/><path d="M-78 2H78M-50-14V14M-25-17V18M0-18V19M25-17V18M50-14V14" stroke="#c3cbd4" stroke-width="3"/>', "/iː/", "sheep", `<ellipse cy="26" rx="110" ry="56" fill="#a9cf8c"/>${at(0, 50, sheep, 1.1)}`, GREEN)}
	${sound("3", '<path d="M-84-20Q0-66 84-20 74 74 0 78T-84-20Z" fill="#c4505c"/><path d="M-66-14Q0-46 66-14 56 56 0 60T-66-14Z" fill="#5a1f2c"/><path d="M-54-20Q0-42 54-20L48-4H-48Z" fill="#fff"/><path d="M-36 44Q0 14 36 44 20 58 0 58T-36 44Z" fill="#ef8a94"/>', "/æ/", "cat", catFace, "#a14a1c")}
	${sound("4", '<path d="M-56-14Q0-46 56-14 50 50 0 52T-56-14Z" fill="#c4505c"/><path d="M-40-9Q0-30 40-9 34 34 0 36T-40-9Z" fill="#5a1f2c"/><path d="M-24 24Q0 8 24 24 12 34 0 34T-24 24Z" fill="#ef8a94"/>', "/ʌ/", "cut", scissors, PURPLE)}
	${sound("5", openMouth(`${teeth}${lower}${tongue}`), "/θ/", "think", idea, BLUE, air)}
	${sound("6", openMouth(`${teeth}${lower}${tongue}`), "/ð/", "this", thisOne, "#a14a1c", buzz)}`,
};

/* ---------- words in groups ---------- */
const node = (x: number, y: number, value: string, colour: string, size = 42): string =>
	`<rect x="${x - widthOf(value, size) / 2}" y="${y - 32}" width="${widthOf(value, size)}" height="64" rx="32" fill="${colour}"/>${at(x, y, text(value, size, "#fff"))}`;
const branch = (x: number, y: number, tx: number, ty: number, colour: string, w = 12): string =>
	`<path d="M${x} ${y}Q${(x + tx) / 2} ${y} ${tx} ${ty}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;
const leaf = (x: number, y: number, value: string, colour: string): string =>
	at(x, y, text(value, 38, colour));
export const wordWeb: Picture = {
	label:
		"Wortnetz mit drei Ästen: das Wortfeld food mit bread, milk und apple, die Wortfamilie play mit player und playground, fertige Wendungen wie See you",
	art: `<rect width="800" height="400" fill="#fbf6e6"/>
	${since(1, `${branch(330, 190, 176, 116, GREEN)}${branch(176, 96, 80, 60, GREEN, 6)}${branch(176, 96, 186, 56, GREEN, 6)}${branch(176, 96, 300, 60, GREEN, 6)}${node(176, 116, "food", GREEN)}${leaf(66, 34, "bread", GREEN)}${leaf(192, 34, "milk", GREEN)}${leaf(316, 34, "apple", GREEN)}`, "drop-in")}
	${since(2, `${branch(470, 190, 620, 116, BLUE)}${branch(620, 96, 500, 60, BLUE, 6)}${branch(620, 96, 680, 60, BLUE, 6)}${node(620, 116, "play", BLUE)}${leaf(462, 34, "player", BLUE)}${leaf(660, 34, "playground", BLUE)}`, "drop-in")}
	${since(3, `${branch(400, 220, 348, 310, "#b32a22")}${branch(372, 270, 140, 312, "#b32a22", 8)}${branch(372, 270, 620, 312, "#b32a22", 8)}${node(126, 340, "I’d like …", "#b32a22", 38)}${node(344, 340, "See you!", "#b32a22", 38)}${node(622, 340, "How much is …?", "#b32a22", 36)}`, "drop-in")}
	${at(400, 200, `<g class="breathe"><rect x="-148" y="-44" width="296" height="88" rx="44" fill="${PURPLE}"/>${text("my words", 54, "#fff")}</g>`)}
	${when("0", ["bread", "play", "See you!", "milk", "player", "apple"].map((word, i) => at([120, 660, 180, 640, 420, 390][i], [90, 84, 320, 320, 60, 342][i], `<g transform="rotate(${[-9, 7, 6, -8, 4, -5][i]})"><rect x="${-widthOf(word, 42) / 2}" y="-30" width="${widthOf(word, 42)}" height="60" rx="10" fill="#fff" stroke="#c9b99a" stroke-width="4"/>${text(word, 42, INK)}</g>`)).join(""))}`,
};

/* ---------- Twinkle, twinkle ---------- */
const verse = (look: string, before: string, rhyme: string, colour: string): string =>
	when(look, `<rect y="322" width="800" height="78" fill="#fffdf6"/><text x="400" y="376" text-anchor="middle" font-size="48" font-weight="700" fill="${INK}">${before}<tspan fill="${colour}">${rhyme}</tspan></text>`, "drop-in");
const bigStar = '<path d="M0-62L18-20 62-18 28 10 40 54 0 30-40 54-28 10-62-18-18-20Z" fill="#ffd35c" stroke="#fff3c4" stroke-width="5" stroke-linejoin="round"/>';
const diamond = '<path d="M-58-20L-34-50H34L58-20 0 54Z" fill="#a9e3f2" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M-58-20H58M-34-50L-18-20 0 54 18-20 34-50M-18-20L0-50 18-20" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>';
const shore = `<path d="M0 262Q400 246 800 262V400H0Z" fill="#28477a"/><path d="M0 300Q160 250 330 300T800 296V400H0Z" fill="#2c3b57"/><g class="drift" fill="none" stroke="#8fb0de" stroke-width="4" stroke-linecap="round"><path d="M500 282q12-7 24 0t24 0M640 276q12-7 24 0t24 0"/></g><path d="M706 288L716 176H750L760 288Z" fill="#f4efe4"/><path d="M713 210H753L756 240H710Z" fill="#c9372c"/><path d="M714 176H752V150H714Z" fill="#ffe28a"/><path d="M708 150L733 128 758 150Z" fill="#8a2f28"/>`;
const world = `<circle cx="400" cy="560" r="300" fill="#3f86c0"/><path d="M210 330Q260 290 330 296T400 340 330 400 220 400ZM470 290Q560 296 600 350T560 400 480 370 450 320Z" fill="#6bb06a"/>`;
export const twinkle: Picture = {
	label:
		"Nachthimmel über dem Hafen mit Leuchtturm; ein großer Stern funkelt, Mia und Sam wundern sich, dann steht er hoch über der Erde und glitzert wie ein Diamant; unten erscheint jede Verszeile",
	art: `${night()}${when("0 1 2", `${shore}${at(190, 318, figure("mia", { mood: "happy", glance: 4, right: [44, -118, 60, -160] }), 0.96)}${at(320, 318, figure("sam", { mood: "happy", glance: 4 }), 0.96)}${at(90, 316, bunny, 0.8)}`)}${when("0", `${moon(120, 70, 28)}${at(520, 110, bigStar, 0.5)}`)}
	${when("1", `<g class="twinkle">${at(540, 110, bigStar, 1.2)}</g><g class="shine" fill="#fff3c4"><circle cx="440" cy="60" r="6"/><circle cx="640" cy="50" r="7"/><circle cx="652" cy="166" r="6"/><circle cx="430" cy="170" r="6"/></g>`, "drop-in")}
	${when("2", `<g class="twinkle">${at(560, 100, bigStar)}</g>${at(396, 84, text("?", 110, "#ffd35c"))}`, "drop-in")}
	${when("3", `${world}<g class="twinkle">${at(400, 76, bigStar, 0.9)}</g><path d="M400 250V156M382 176L400 152 418 176" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`, "drop-in")}
	${when("4", `${at(150, 90, cloud("#5b6aa8"), 0.8)}<g class="shine">${at(400, 170, diamond, 1.9)}</g>${at(620, 100, bigStar, 0.6)}${at(210, 220, bigStar, 0.5)}`, "drop-in")}
	${when("0", `<rect y="322" width="800" height="78" fill="#fffdf6"/>${at(400, 360, text("Twinkle, twinkle …", 48, PURPLE))}`)}
	${verse("1", "Twinkle, twinkle, little ", "star,", RED)}${verse("2", "How I wonder what you ", "are.", RED)}${verse("3", "Up above the world so ", "high,", BLUE)}${verse("4", "Like a diamond in the ", "sky.", BLUE)}`,
};
