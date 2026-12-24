// Pictures of the first stop: greeting in the street, a first introduction,
// sounds and mouths, the classroom, and numbers built from blocks.
import { figure, type Mood } from "../people";
import { BLUE, GREEN, glow, INK, label, line, PURPLE, RED, speech } from "./ink";
import { at, type Picture, when } from "./picture";
import { cloud, house, indoor, outdoor, text, tick, waves } from "./props";
import { awning, baguette, cake, eiffel, schoolBag } from "./things";

/* ---------- greeting in the street ---------- */
const bakery = `<path d="M10 392V96H250V392Z" fill="#f3d9a8"/><path d="M0 100L130 34 260 100Z" fill="#a8473a"/>${at(130, 112, awning(236))}<rect x="30" y="178" width="200" height="130" fill="#fff4d9" stroke="#8a5a34" stroke-width="7"/>${at(62, 304, baguette(70))}${at(196, 304, baguette(70))}<path d="M18 306H242V336H18Z" fill="#8a5a34"/>`;
/** Where the three people stand, for taps in the picture. */
export const PEOPLE = { petit: [130, 250], morel: [570, 250], zoe: [705, 256] } as const;
const hello = (look: string, words: string): string =>
	when(look, speech(400, 66, words, -26, 118), "drop-in");
export const greetings: Picture = {
	label:
		"Straße in Straßburg: links Madame Petit in ihrer Bäckerei, in der Mitte Lina, rechts Monsieur Morel und Linas Freundin Zoé",
	art: `${outdoor("#a9dbef", "#f4f8ea", "#b8d8a0", "#c9b99a")}${at(520, 330, house("#f0d2a0", "#a94f43"), 1.5)}${at(560, 60, cloud(), 0.8)}
	${when("1 4", glow(130, 260, 92, 128))}${when("3", glow(570, 270, 80, 128))}${when("2", glow(705, 276, 80, 122))}
	${bakery}${at(130, 330, figure("petit", { mood: "happy", glance: 4 }), 0.86)}<path d="M18 306H242V336H18Z" fill="#a9713f"/><path d="M18 336H242V392H18Z" fill="#8a5a34"/>
	${at(570, 394, figure("morel", { mood: "happy", glance: -4 }))}${at(705, 396, figure("zoe", { mood: "happy", glance: -4, left: [-44, -112, -58, -142] }), 0.94)}
	${when("0 2 3", at(380, 394, figure("lina", { mood: "happy", glance: 3, right: [46, -112, 58, -146] })))}${when("1 4", at(380, 394, figure("lina", { mood: "happy", glance: -4, left: [-46, -112, -58, -146] })))}
	${when("4", at(336, 300, baguette(96)))}
	${hello("1", "Bonjour, Madame !")}${hello("2", "Salut, Zoé !")}${hello("3", "Bonjour, Monsieur !")}${hello("4", "Merci ! Au revoir !")}`,
};

/* ---------- a first introduction: words change person, age and town ---------- */
const lyonView = `${at(-54, 34, house("#f0b27a", "#b8503f"), 0.62)}${at(6, 34, house("#e8d3a0", "#a94f43"), 0.74)}<path d="M-96 34C-60 20 40 50 100 32V54H-96Z" fill="#5aa9d6"/>`;
const parisView = `${at(0, 50, eiffel(), 0.62)}`;
const frameOf = (inside: string, title: string): string =>
	`<rect x="-112" y="-92" width="224" height="184" rx="14" fill="#fffdf6" stroke="#cfc3a8" stroke-width="5"/><rect x="-100" y="-80" width="200" height="112" rx="8" fill="#bfe3f2"/>${inside}${at(0, 62, text(title, 42))}`;
const candles = (n: number): string =>
	`${at(0, 32, cake(1), 0.66)}${at(0, -58, text(String(n), 42, RED))}`;
export const introduction: Picture = {
	label:
		"Ein Kind stellt sich vor: Namensschild, Geburtstagskuchen mit dem Alter und ein Bild der Stadt folgen den gewählten Wörtern",
	art: `${indoor("#dcebf4", "#b98f64")}${glow(140, 250, 104, 128)}
	${when("a0", at(140, 392, figure("lina", { mood: "happy", right: [46, -112, 60, -146] }), 1.08), "drop-in")}${when("a1", at(140, 392, figure("noe", { mood: "happy", right: [46, -112, 60, -146] }), 1.08), "drop-in")}
	${when("a0", label(140, 46, "Lina", RED, "#fff", 46), "drop-in")}${when("a1", label(140, 46, "Noé", BLUE, "#fff", 46), "drop-in")}
	${at(404, 208, `${when("b0", frameOf(candles(10), "dix ans"))}${when("b1", frameOf(candles(11), "onze ans"))}`)}
	${at(660, 208, `${when("c0", frameOf(lyonView, "Lyon"))}${when("c1", frameOf(parisView, "Paris"))}`)}
	${when("a1+b1+c1", at(532, 350, tick(GREEN, 1.6)))}`,
};

/* ---------- sounds and mouths ---------- */
const lips = (rx: number, ry: number, inside = ""): string =>
	`<ellipse rx="${rx + 20}" ry="${ry + 18}" fill="#d9606a"/><ellipse rx="${rx}" ry="${ry}" fill="#6b2430"/>${inside}`;
const teeth = (w: number, y: number): string =>
	`<rect x="${-w / 2}" y="${y}" width="${w}" height="13" rx="6" fill="#fff"/>`;
const face = (mouth: string, nose = false): string =>
	`<ellipse rx="150" ry="168" fill="#f3c9a5"/>${nose ? '<ellipse cy="-8" rx="34" ry="30" fill="#ffd166" opacity=".8"/>' : ""}<path d="M-14 10C-22 26 22 26 14 10" fill="none" stroke="#c98f68" stroke-width="7" stroke-linecap="round"/><g class="eyes"><ellipse cx="-54" cy="-50" rx="13" ry="17" fill="#2a2024"/><ellipse cx="54" cy="-50" rx="13" ry="17" fill="#2a2024"/></g>${at(0, 84, mouth)}`;
const sound = (look: string, word: string, sign: string, like: string, mouth: string, nose = false): string =>
	when(
		look,
		`${at(214, 214, face(mouth, nose))}${at(564, 96, text(word, 92))}${at(564, 196, text(sign, 64, RED))}${label(564, 300, like, "#fffdf6", INK, 40)}`,
	);
export const mouths: Picture = {
	label:
		"Großes Gesicht: Der Mund formt den Laut des gewählten Wortes, daneben stehen Wort, Lautzeichen und ein deutscher Vergleich",
	art: `<rect width="800" height="400" fill="#e4eef7"/><path d="M0 0H800V60H0Z" fill="#d3e2f0"/>
	${when("0", `${at(214, 214, face('<path d="M-40 0Q0 34 40 0" fill="none" stroke="#a8433f" stroke-width="12" stroke-linecap="round"/>'))}${at(564, 200, text("?", 160, BLUE))}`)}
	${sound("1", "tu", "/y/", "wie ü in Tür", lips(10, 12))}${sound("2", "vous", "/u/", "wie u in Hut", lips(18, 20))}${sound("3", "été", "/e/", "wie ee in See", lips(52, 14, teeth(76, -12)))}${sound("4", "père", "/ɛ/", "wie ä in Bär", lips(46, 34, teeth(66, -30)))}${sound("5", "bon", "/ɔ̃/", "durch die Nase", lips(22, 26), true)}`,
};

/* ---------- in the classroom ---------- */
const pupil = (who: "lina" | "noe" | "zoe", x: number, mood: Mood = "happy"): string =>
	`${at(x, 392, `<rect x="-52" y="-46" width="104" height="14" rx="5" fill="#c98a55"/>`)}${at(x, 402, figure(who, { mood, seated: true, glance: -4 }), 0.82)}`;
const command = (look: string, words: string): string =>
	when(look, speech(300, 60, words, -124, 108), "drop-in");
export const classroom: Picture = {
	label:
		"Klassenzimmer: Madame Martin steht an der Tafel und gibt eine Anweisung, Lina, Noé und Zoé führen sie aus",
	art: `${indoor("#e6efd9", "#b98f64")}<rect x="226" y="112" width="384" height="140" rx="8" fill="#2f5b4a" stroke="#8a5a34" stroke-width="9"/>
	${line("Je m’appelle", 244, 166, "#fff", 40)}${when("0 1 2 4", `<path d="M506 170h78" stroke="#fff" stroke-width="5"/>`)}${when("3 5", line("Lina", 504, 166, "#ffe28a", 40))}
	${line("tu", 312, 230, "#fff", 40)}${line("vous", 444, 230, "#fff", 40)}<path d="M262 202h30v30h-30ZM394 202h30v30h-30Z" fill="none" stroke="#fff" stroke-width="5"/>${when("4 5", at(410, 214, tick("#ffe28a", 0.95)))}
	${when("2", `<rect x="216" y="102" width="404" height="160" rx="12" fill="none" stroke="#ffd166" stroke-width="9"/>`)}
	${at(130, 392, figure("martin", { mood: "happy", glance: 4, right: [50, -118, 78, -146] }), 1.1)}
	${pupil("lina", 452)}${pupil("noe", 588)}${pupil("zoe", 716)}
	${when("1", `${at(622, 230, waves(RED, 2), 0.7)}${at(750, 230, waves(RED, 2), 0.7)}`)}
	${at(690, 196, schoolBag(), 0.8)}
	${command("1", "Écoutez !")}${command("2", "Regardez !")}${command("3", "Complétez !")}${command("4", "Cochez !")}${command("5", "Merci !")}`,
};

/* ---------- numbers from blocks ---------- */
const tens = (from: number): string =>
	[2, 3, 4, 5, 6, 8, 10].filter((t) => t >= from).map((t) => `t${t}`).join(" ");
const tower = (i: number): string => {
	const pair = Math.floor(i / 2);
	const x = 40 + i * 44 + pair * 10;
	return when(
		tens(i + 1),
		`<g fill="${pair % 2 ? "#4f94bd" : "#2f6da8"}" stroke="#fff" stroke-width="2.500">${Array.from({ length: 10 }, (_, k) => `<rect x="${x}" y="${284 - k * 24}" width="40" height="22" rx="4"/>`).join("")}</g>`,
	);
};
const units = (from: number): string =>
	Array.from({ length: 20 - from }, (_, i) => `u${from + i}`).join(" ");
const unit = (k: number): string => {
	const column = Math.floor(k / 10);
	return when(
		units(k + 1),
		`<rect x="${590 + column * 48}" y="${284 - (k % 10) * 24}" width="42" height="22" rx="4" fill="#e9874b" stroke="#fff" stroke-width="2.500"/>`,
	);
};
export const numberBlocks: Picture = {
	label:
		"Bausteine der eingestellten Zahl: blaue Zehnertürme und orange Einer; darunter steht, aus welchen Teilen das französische Zahlwort besteht",
	art: `<rect width="800" height="400" fill="#f4ecd8"/><path d="M0 308H800V400H0Z" fill="#d9b98a"/>
	${Array.from({ length: 10 }, (_, i) => tower(i)).join("")}${Array.from({ length: 19 }, (_, k) => unit(k)).join("")}
	${[2, 3, 4, 5, 6, 10].map((t) => when(`t${t}`, at(40 + (t * 44 + Math.floor((t - 1) / 2) * 10) / 2, 344, text(String(t * 10), 52, BLUE)))).join("")}
	${when("t8", [0, 1, 2, 3].map((i) => at(82 + i * 98, 344, text("20", 50, BLUE))).join(""))}${when("t8", [0, 1, 2].map((i) => at(131 + i * 98, 344, text("+", 40, INK))).join(""))}
	${Array.from({ length: 19 }, (_, k) => when(`u${k + 1}`, at(636, 344, text(String(k + 1), 52, "#a8460f")))).join("")}
	${when("t0+u0", at(400, 200, text("0", 120, PURPLE)))}${[2, 3, 4, 5, 6, 8].map((t) => when(`t${t}+!u0`, at(542, 344, text("+", 48, INK)))).join("")}`,
};
/** Look of the blocks for a number: 71 is "t6 u11", 81 is "t8 u1". */
export function blocksLook(n: number): string {
	if (n === 100) return "t10 u0";
	const t = n >= 80 ? 8 : n >= 60 ? 6 : n >= 20 ? Math.floor(n / 10) : 0;
	return `t${t} u${n - t * 10}`;
}
