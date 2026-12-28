// Stop 1, Nice: greetings on the Promenade, introductions in a train compartment,
// French sounds, the collège classroom, and numbers up to 100.
import { figure, type Mood } from "../people";
import { BLUE, GREEN, glow, INK, label, line, PURPLE, RED, speech, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import { cloud, indoor, outdoor, sun, text, tick, waves } from "./props";
import { awning, baguette, cake, eiffel, schoolBag } from "./things";

/* ---------- 1.1 f6-2-bonjour: Promenade bakery in Nice ---------- */
const palm = `<path d="M0 0C-6-60-2-112 16-148" fill="none" stroke="#8a5a34" stroke-width="14" stroke-linecap="round"/><g fill="#4f9a55"><path d="M16-148C-24-160-48-136-58-114-26-126-4-130 16-148Z"/><path d="M16-148C48-168 78-146 86-118 58-132 36-134 16-148Z"/><path d="M16-148C-12-182-46-176-66-156-30-156-6-152 16-148Z"/><path d="M16-148C44-126 60-96 64-72 40-96 28-120 16-148Z"/></g>`;
const boulangerie = `<path d="M16 392V104H252V392Z" fill="#f7e5c4"/><path d="M6 108L134 46 262 108Z" fill="#c4513f"/>${at(134, 118, awning(234, "#1c7c7d", "#fff8ec"))}<rect x="34" y="182" width="200" height="126" fill="#fff7e2" stroke="#8a5a34" stroke-width="7"/>${at(66, 304, baguette(68))}${at(198, 304, baguette(68))}`;

export const PEOPLE = { petit: [134, 252], morel: [568, 252], zoe: [704, 258] } as const;
const hello = (look: string, words: string): string =>
	when(look, speech(400, 62, words, -24, 118), "drop-in");

export const greetings: Picture = {
	label:
		"Promenade in Nizza: links Madame Petit in ihrer Bäckerei, in der Mitte Léa, rechts Monsieur Morel und Zoé vor Meer und Palme",
	art: `${outdoor("#7fc6e8", "#f3f6e4", "#4a9ec9", "#decba4")}${sun(460, 62, 26)}${at(636, 56, cloud(), 0.72)}${at(482, 326, palm, 0.92)}
	${when("1 4", glow(134, 260, 90, 124))}${when("3", glow(568, 270, 80, 126))}${when("2", glow(704, 276, 78, 120))}
	${boulangerie}${at(134, 330, figure("petit", { mood: "happy", glance: 4 }), 0.85)}<path d="M22 306H246V336H22Z" fill="#a9713f"/><path d="M22 336H246V392H22Z" fill="#8a5a34"/>
	${at(568, 394, figure("morel", { mood: "happy", glance: -4 }))}${at(704, 396, figure("zoe", { mood: "happy", glance: -4, left: [-44, -112, -58, -142] }), 0.94)}
	${when("0 2 3", at(382, 394, figure("lea", { mood: "happy", glance: 3, right: [46, -112, 58, -146] })))}${when("1 4", at(382, 394, figure("lea", { mood: "happy", glance: -4, left: [-46, -112, -58, -146] })))}
	${when("4", at(336, 300, baguette(92)))}
	${hello("1", "Bonjour, Madame !")}${hello("2", "Salut, Zoé !")}${hello("3", "Bonjour, Monsieur !")}${hello("4", "Merci ! Au revoir !")}`,
};

/* ---------- 1.2 f6-2-moi: Train-window introduction ---------- */
const lyonThumb = `<path d="M-92 34C-50 18 40 46 92 30V52H-92Z" fill="#4a9ec9"/>${at(-42, 34, `<rect x="-24" y="-34" width="48" height="34" fill="#e8a468"/><path d="M-28-34L0-54 28-34Z" fill="#b84a3c"/>`)}${at(24, 34, `<rect x="-20" y="-44" width="40" height="44" fill="#f0c888"/><path d="M-24-44L0-62 24-44Z" fill="#a8473a"/>`)}`;
const parisThumb = `${at(0, 48, eiffel(), 0.58)}`;
const badge = (inside: string, caption: string): string =>
	`<rect x="-112" y="-92" width="224" height="184" rx="16" fill="#fffdf6" stroke="#1c7c7d" stroke-width="5"/><rect x="-98" y="-78" width="196" height="108" rx="8" fill="#cde8f5"/>${inside}${at(0, 62, text(caption, 42))}`;
const ageArt = (n: number): string =>
	`${at(0, 30, cake(2), 0.64)}${at(0, -56, text(String(n), 42, RED))}`;

export const introduction: Picture = {
	label:
		"Zugabteil: Ein Kind stellt sich vor; Namensschild, Alterskarte und Stadtfenster ändern sich mit den gewählten Wörtern",
	art: `<rect width="800" height="400" fill="#e8dfd0"/><path d="M0 320H800V400H0Z" fill="#4f6c80"/><rect x="18" y="18" width="764" height="364" rx="20" fill="none" stroke="#8a7a62" stroke-width="6"/>
	${glow(142, 248, 102, 126)}
	${when("a0", at(142, 392, figure("lina", { mood: "happy", right: [46, -112, 60, -146] }), 1.06), "drop-in")}
	${when("a1", at(142, 392, figure("sam", { mood: "happy", right: [46, -112, 60, -146] }), 1.06), "drop-in")}
	${when("a0", label(142, 48, "Lina", RED, "#fff", 44), "drop-in")}
	${when("a1", label(142, 48, "Sam", TEAL, "#fff", 44), "drop-in")}
	${at(404, 206, `${when("b0", badge(ageArt(10), "dix ans"))}${when("b1", badge(ageArt(12), "douze ans"))}`)}
	${at(658, 206, `${when("c0", badge(lyonThumb, "Lyon"))}${when("c1", badge(parisThumb, "Paris"))}`)}
	${when("a1+b1+c1", at(532, 348, tick(GREEN, 1.5)))}`,
};

/* ---------- 1.3 f6-2-sons: Sound studio mouth & IPA board ---------- */
const lips = (rx: number, ry: number, inside = ""): string =>
	`<ellipse rx="${rx + 20}" ry="${ry + 18}" fill="#d95f6a"/><ellipse rx="${rx}" ry="${ry}" fill="#6b2430"/>${inside}`;
const teeth = (w: number, y: number): string =>
	`<rect x="${-w / 2}" y="${y}" width="${w}" height="13" rx="6" fill="#fff"/>`;
const face = (mouth: string, nose = false): string =>
	`<ellipse rx="146" ry="164" fill="#f0c29e"/>${nose ? '<ellipse cy="-8" rx="34" ry="30" fill="#ffd166" opacity=".82"/>' : ""}<path d="M-14 10C-22 26 22 26 14 10" fill="none" stroke="#c48a62" stroke-width="7" stroke-linecap="round"/><g class="eyes"><ellipse cx="-52" cy="-48" rx="13" ry="17" fill="#2a2024"/><ellipse cx="52" cy="-48" rx="13" ry="17" fill="#2a2024"/></g>${at(0, 82, mouth)}`;
const soundView = (
	look: string,
	wordText: string,
	ipa: string,
	like: string,
	mouth: string,
	nose = false,
): string =>
	when(
		look,
		`${at(214, 212, face(mouth, nose))}${at(566, 98, text(wordText, 88))}${at(566, 198, text(ipa, 62, RED))}${label(566, 300, like, "#fffdf6", INK, 40)}`,
	);

export const mouths: Picture = {
	label:
		"Hörstudio: Ein großes Gesicht formt den Mund zum gewählten Wort, rechts stehen Wort, Lautschrift und Vergleich",
	art: `<rect width="800" height="400" fill="#dff0ec"/><rect x="380" y="24" width="390" height="352" rx="18" fill="#fffdf6" stroke="#8cbab2" stroke-width="5"/>
	${when("0", `${at(214, 212, face('<path d="M-38 0Q0 32 38 0" fill="none" stroke="#a8433f" stroke-width="12" stroke-linecap="round"/>'))}${at(575, 200, text("?", 156, TEAL))}`)}
	${soundView("1", "tu", "/y/", "wie ü in Tür", lips(10, 12))}
	${soundView("2", "vous", "/u/", "wie u in Hut", lips(18, 20))}
	${soundView("3", "été", "/e/", "wie ee in See", lips(52, 14, teeth(76, -12)))}
	${soundView("4", "père", "/ɛ/", "wie ä in Bär", lips(46, 34, teeth(66, -30)))}
	${soundView("5", "bon", "/ɔ̃/", "durch die Nase", lips(22, 26), true)}`,
};

/* ---------- 1.4 f6-2-classe: Collège classroom with 5 actions ---------- */
const pupil = (who: "lea" | "sam" | "zoe", x: number, mood: Mood = "happy"): string =>
	`${at(x, 392, `<rect x="-52" y="-46" width="104" height="14" rx="5" fill="#c98a55"/>`)}${at(x, 402, figure(who, { mood, seated: true, glance: -4 }), 0.82)}`;
const command = (look: string, words: string): string =>
	when(look, speech(302, 58, words, -122, 108), "drop-in");

export const classroom: Picture = {
	label:
		"Klassenzimmer: Madame Martin gibt an der Tafel eine Anweisung auf Französisch, Léa, Sam und Zoé reagieren darauf",
	art: `${indoor("#e4efe8", "#b98f64")}<rect x="224" y="110" width="388" height="144" rx="10" fill="#234f46" stroke="#8a5a34" stroke-width="9"/>
	${line("Je m’appelle", 242, 166, "#fff", 40)}${when("0 1 2 4", `<path d="M506 170h78" stroke="#fff" stroke-width="5"/>`)}${when("3 5", line("Léa", 508, 166, "#ffe28a", 40))}
	${line("tu", 310, 230, "#fff", 40)}${line("vous", 442, 230, "#fff", 40)}<path d="M260 202h30v30h-30ZM392 202h30v30h-30Z" fill="none" stroke="#fff" stroke-width="5"/>${when("4 5", at(408, 214, tick("#ffe28a", 0.95)))}
	${when("2", `<rect x="214" y="100" width="408" height="164" rx="14" fill="none" stroke="#ffd166" stroke-width="9"/>`)}
	${at(128, 392, figure("martin", { mood: "happy", glance: 4, right: [50, -118, 78, -146] }), 1.08)}
	${pupil("lea", 452)}${pupil("sam", 588)}${pupil("zoe", 716)}
	${when("1", `${at(622, 228, waves(RED, 2), 0.7)}${at(750, 228, waves(RED, 2), 0.7)}`)}
	${at(690, 194, schoolBag("#1c7c7d"), 0.8)}
	${command("1", "Écoutez !")}${command("2", "Regardez !")}${command("3", "Complétez !")}${command("4", "Cochez !")}${command("5", "Merci !")}`,
};

/* ---------- 1.5 f6-2-nombres: Number towers for 0–100 ---------- */
const tens = (from: number): string =>
	[2, 3, 4, 5, 6, 8, 10].filter((t) => t >= from).map((t) => `t${t}`).join(" ");
const tower = (i: number): string => {
	const pair = Math.floor(i / 2);
	const x = 40 + i * 44 + pair * 10;
	return when(
		tens(i + 1),
		`<g fill="${pair % 2 ? "#3a8c8a" : "#1c6b70"}" stroke="#fff" stroke-width="2.5">${Array.from({ length: 10 }, (_, k) => `<rect x="${x}" y="${284 - k * 24}" width="40" height="22" rx="4"/>`).join("")}</g>`,
	);
};
const units = (from: number): string =>
	Array.from({ length: 20 - from }, (_, i) => `u${from + i}`).join(" ");
const unit = (k: number): string => {
	const column = Math.floor(k / 10);
	return when(
		units(k + 1),
		`<rect x="${590 + column * 48}" y="${284 - (k % 10) * 24}" width="42" height="22" rx="4" fill="#e07a3a" stroke="#fff" stroke-width="2.5"/>`,
	);
};

export const numberBlocks: Picture = {
	label:
		"Zahlenbausteine bis 100: türkise Zehnertürme und orange Einer zeigen die französische Rechenweise darunter",
	art: `<rect width="800" height="400" fill="#eef4ee"/><path d="M0 308H800V400H0Z" fill="#d9c69e"/>
	${Array.from({ length: 10 }, (_, i) => tower(i)).join("")}${Array.from({ length: 19 }, (_, k) => unit(k)).join("")}
	${[2, 3, 4, 5, 6, 10].map((t) => when(`t${t}`, at(40 + (t * 44 + Math.floor((t - 1) / 2) * 10) / 2, 346, text(String(t * 10), 50, TEAL)))).join("")}
	${when("t8", [0, 1, 2, 3].map((i) => at(82 + i * 98, 346, text("20", 48, TEAL))).join(""))}
	${when("t8", [0, 1, 2].map((i) => at(131 + i * 98, 346, text("+", 40, INK))).join(""))}
	${Array.from({ length: 19 }, (_, k) => when(`u${k + 1}`, at(636, 346, text(String(k + 1), 50, "#a8460f")))).join("")}
	${when("t0+u0", at(400, 200, text("0", 120, PURPLE)))}
	${[2, 3, 4, 5, 6, 8].map((t) => when(`t${t}+!u0`, at(542, 346, text("+", 48, INK)))).join("")}`,
};

/** Look of the blocks for a number: 71 is "t6 u11", 81 is "t8 u1". */
export function blocksLook(n: number): string {
	if (n === 100) return "t10 u0";
	const t = n >= 80 ? 8 : n >= 60 ? 6 : n >= 20 ? Math.floor(n / 10) : 0;
	return `t${t} u${n - t * 10}`;
}

export { BLUE };
