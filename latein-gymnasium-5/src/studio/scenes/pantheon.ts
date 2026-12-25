// Pictures of the second site, the Pantheon: nouns and their endings, the
// third declension, hands and days, adjectives, pronouns and numbers.
import { CASES, decline, endingOf, type Noun, NOUNS } from "../forms";
import { BLUE, GREEN, INK, PURPLE, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, dog, sun, text, tick } from "./props";
import {
	banner,
	CASE_COLOUR,
	type CaseColour,
	column,
	crown,
	gap,
	horse,
	joint,
	person,
	pop,
	present,
	rome,
	sign,
	slab,
	square,
	stilus,
	tabula,
	villa,
} from "./rome";

const ROLES: CaseColour[] = ["nom", "gen", "dat", "acc", "abl"];
const ASK = ["Wer?", "Wessen?", "Wem?", "Wen?", "Mit wem?"];
const ring = (x: number, role: CaseColour): string =>
	`<ellipse cx="${x}" cy="382" rx="74" ry="15" fill="${CASE_COLOUR[role]}" opacity=".55"/>`;
/** A light hall with two columns, the frame of all machines. */
const hall = `<rect width="800" height="400" fill="#e6d6b3"/><path d="M0 326H800V400H0Z" fill="#cdb48c"/><path d="M0 326H800" stroke="#a88d61" stroke-width="6"/>${at(50, 330, column(330, 44))}${at(750, 330, column(330, 44))}`;

const MINI = `<path d="M-62 0H62V-9H-62ZM-56-70H56V-62H-56ZM-60-72L0-108 60-72Z" fill="#c8694a"/><path d="M-46-9V-62M-16-9V-62M16-9V-62M46-9V-62" stroke="#f7efdc" stroke-width="13"/>`;

/* ---------- one friend in five cases ---------- */
const kase = (i: number, art: string): string =>
	when(String(i + 1), `${ring(i === 4 ? 460 : 560, ROLES[i])}${art}${at(640, 58, banner(ASK[i], ROLES[i], 42))}`);
export const friend: Picture = {
	label:
		"Lucia und ihr Freund Quintus: Je nach Endung kommt der Freund an, besitzt ein Pferd, bekommt ein Geschenk, wird gesehen oder geht mit; oben rastet die Endung am Wortstein amīc- ein",
	art: `${rome()}
	${joint(400, 58, "amīc", [["1", "us", "nom"], ["2", "ī", "gen"], ["3", "ō", "dat"], ["4", "um", "acc"], ["5", "ō", "abl"]], 60)}${when("0", gap(400, 58, 60))}${when("5", at(116, 58, sign(["cum"], 48)))}
	${when("0", `${person("lucia", 240, 384, 1.2)}${person("quintus", 560, 384, 1.2)}`)}
	${kase(0, `${person("lucia", 200, 384, 1.2, { left: [-46, -130, -62, -160] })}${person("quintus", 560, 384, 1.25, { glance: -4, left: [-48, -120, -76, -150] })}${arrow(470, 300, 370, 300, CASE_COLOUR.nom, 11)}`)}
	${kase(1, `${at(330, 386, horse(), 1.35)}${person("quintus", 560, 384, 1.25, { glance: -4, left: [-46, -98, -76, -96] })}`)}
	${kase(2, `${person("lucia", 300, 384, 1.2, { glance: 4, right: [50, -100, 80, -96] })}${at(410, 280, present(), 1.1)}${person("quintus", 560, 384, 1.25, { mood: "sing", glance: -4, left: [-48, -104, -74, -100] })}`)}
	${kase(3, `${person("lucia", 240, 384, 1.2, { mood: "sing", glance: 4, right: [54, -126, 80, -130] })}${arrow(350, 226, 470, 226, CASE_COLOUR.acc, 11)}${person("quintus", 560, 384, 1.25, { glance: 0 })}`)}
	${kase(4, `${person("lucia", 340, 384, 1.2, { mood: "sing", right: [44, -90, 50, -62] })}${person("quintus", 460, 384, 1.25, { mood: "sing", left: [-44, -88, -48, -60] })}`)}
	${pop("n", `<rect width="800" height="400" fill="#e6d6b3"/>${joint(232, 90, "templ", [["", "um", "acc"]], 54)}${joint(640, 90, "templ", [["", "a", "acc"]], 54)}<path d="M400 40V370" stroke="#a88d61" stroke-width="5"/>${[200, 490, 600, 710].map((x, i) => at(x, 350, MINI, i ? 0.7 : 1.3)).join("")}`)}`,
};

/* ---------- the machine that builds every form ---------- */
/** Which word, which number, which case: the look is "w0 n1 k2". */
export function machine(
	label: string,
	words: [noun: Noun, icon: string][],
): Picture {
	return {
		label,
		art: `${hall}${words
			.map(([noun, icon], w) => {
				const whole = [0, 3].filter((k) => endingOf(noun, 0, k) === "=");
				const built = whole.length
					? ["n1", ...[0, 1, 2, 3, 4].filter((k) => !whole.includes(k)).map((k) => `k${k}`)].join(" ")
					: "n0 n1";
				const ends = [0, 1].flatMap((n) =>
					CASES.flatMap((_, k): [string, string, CaseColour][] => {
						const ending = endingOf(noun, n, k);
						return ending === "=" ? [] : [[`n${n}+k${k}`, ending, ROLES[k]]];
					}),
				);
				return when(
					`w${w}`,
					`${when(built, joint(410, 138, noun.stem, ends, 78))}${whole.map((k) => when(`n0+k${k}`, at(400, 138, slab(decline(noun, 0, 0), CASE_COLOUR[ROLES[k]], "#fff", 78)))).join("")}${when("n0", at(400, 372, icon))}${when("n1", [250, 400, 550].map((x) => at(x, 372, icon)).join(""))}`,
				);
			})
			.join("")}${CASES.map((name, k) => when(`k${k}`, at(400, 38, banner(name, ROLES[k], 38)))).join("")}`,
	};
}
const small = (who: Parameters<typeof person>[0], hat = ""): string =>
	`${person(who, 0, 0, 0.72)}${hat ? at(0, -138, hat, 0.7) : ""}`;
export const HAND = `<path d="M-26 0C-34-20-38-44-34-56H28C34-44 30-18 24 0Z" fill="#eec097"/><path d="M-28-54V-92M-10-56V-106M9-56V-102M26-52V-86" stroke="#eec097" stroke-width="16" stroke-linecap="round"/><path d="M26-26L48-52" stroke="#eec097" stroke-width="16" stroke-linecap="round"/><path d="M-26 0H24V14H-26Z" fill="#b8332a"/>`;
export const friendMachine = machine(
	"Formenmaschine: Am Wortstein rastet die Endung ein; darunter stehen eine oder drei Freundinnen, ein oder drei Freunde oder Geschenke",
	[
		[NOUNS.amica, small("iulia")],
		[NOUNS.amicus, small("quintus")],
		[NOUNS.donum, at(0, 0, present(), 1.5)],
	],
);
export const kingMachine = machine(
	"Formenmaschine für die 3. Deklination: darunter stehen ein oder drei Könige, Bürger oder Namensschilder",
	[
		[NOUNS.rex, small("avus", crown)],
		[NOUNS.civis, small("pater")],
		[NOUNS.nomen, at(0, -50, sign(["Iūlia"], 36))],
	],
);
export const handMachine = machine(
	"Formenmaschine für die u- und e-Deklination: darunter stehen eine oder drei Hände, eine oder drei Sonnen für die Tage",
	[
		[NOUNS.manus, at(0, 0, HAND, 1.2)],
		[NOUNS.dies, sun(0, -60, 40)],
	],
);

/* ---------- the king hides his stem ---------- */
const chisel = `<path d="M0 0L-10-22H10Z" fill="#8f96a3"/><path d="M-10-22H10V-66H-10Z" fill="#b9bfca"/><path d="M-13-66H13V-104H-13Z" fill="#8a5a2b"/>`;
export const king: Picture = {
	label:
		"Ein König neben seinem Wortstein: Aus rēx wird rēgis, ein Meißel trennt die Endung ab, und am Stamm rēg- rasten neue Endungen ein",
	art: `${square()}${person("avus", 160, 388, 1.4)}${at(160, 114, crown, 1.1)}
	${when("0", at(480, 190, slab("rēx", BLUE, "#fff", 92)))}
	${when("1 2 3 4", joint(500, 190, "rēg", [["1 2", "is", "gen"], ["3", "em", "acc"], ["4", "ēs", "nom"]], 92))}
	${pop("2", `${at(500, 104, chisel)}<path d="M500 116V268" stroke="${RED}" stroke-width="7" stroke-dasharray="12 9"/>`)}
	${pop("1", at(480, 320, banner("Wessen?", "gen", 42)))}${pop("2", at(400, 320, sign(["Stamm"], 42)))}${pop("3", at(480, 320, banner("Wen?", "acc", 42)))}${pop("4", at(480, 320, banner("viele Könige", "nom", 42)))}`,
};

/* ---------- hands ---------- */
const word = (looks: string, stem: string, ending: string, role: CaseColour, ask: string): string =>
	when(looks, `${joint(330, 58, stem, [["", ending, role]], 60)}${at(610, 58, banner(ask, role, 40))}`);
export const hands: Picture = {
	label:
		"Marcus hebt eine Hand, drei Kinder heben alle Hände, Marcus schreibt mit der Hand auf eine Tafel, und Lucia hält ein Geschenk in den Händen",
	art: `${villa()}
	${when("0", person("marcus", 400, 392, 1.3))}
	${when("1", person("marcus", 400, 392, 1.3, { mood: "sing", right: [46, -140, 52, -196] }))}
	${when("2", `${person("iulia", 190, 392, 1.2, { mood: "sing", left: [-46, -140, -52, -194], right: [46, -140, 52, -194] })}${person("marcus", 400, 392, 1.2, { mood: "sing", left: [-46, -140, -52, -194], right: [46, -140, 52, -194] })}${person("quintus", 610, 392, 1.2, { mood: "sing", left: [-46, -140, -52, -194], right: [46, -140, 52, -194] })}`)}
	${when("3", `${person("marcus", 330, 392, 1.3, { glance: 4, right: [50, -104, 82, -112] })}${at(530, 250, tabula(190, 140, `<path d="M-60-20q20-14 40 0t40 0 40 0M-60 16q20-14 40 0t40 0" stroke="#f1d9a6" stroke-width="6" fill="none"/>`))}${at(440, 246, stilus, 0.9, 50)}`)}
	${when("4", `${person("lucia", 400, 392, 1.3, { mood: "sing", left: [-44, -88, -26, -78], right: [44, -88, 26, -78] })}${at(400, 292, present(), 1.2)}`)}
	${word("1", "man", "us", "nom", "eine Hand")}${word("2", "man", "ūs", "nom", "viele Hände")}${word("3", "man", "ū", "abl", "womit?")}${word("4", "in man", "ibus", "abl", "wo?")}
	${pop("d", `<rect width="800" height="400" fill="#bfe1ee"/><path d="M0 330H800V400H0Z" fill="#b9cf8f"/>${sun(180, 220, 60)}${[460, 580, 700].map((x) => sun(x, 220, 38)).join("")}<path d="M340 90V330" stroke="#7fa9b8" stroke-width="5"/>${at(180, 58, sign(["diēs"], 52))}${at(580, 58, sign(["diēs"], 52))}${at(180, 350, text("ein Tag", 40))}${at(580, 350, text("viele Tage", 40))}`)}`,
};

/* ---------- noun and adjective lock together ---------- */
const pairs: [string, string][] = [
	["a0", person("nauta", 400, 390, 1.14, { right: [50, -116, 62, -150] })],
	["a1", person("femina", 400, 390, 1.14)],
	["a2", at(400, 384, present(), 2.3)],
];
export const agreement: Picture = {
	label:
		"Seemann, Frau oder Geschenk; darüber zwei Steine mit Nomen und Adjektiv: Passen beide zusammen, schließt sich die goldene Klammer, sonst bleibt eine Lücke",
	art: `${rome()}${pairs.map(([look, art]) => when(look, art)).join("")}
	${["nauta", "fēmina", "dōnum"].map((value, i) => when(`a${i}`, at(236, 70, slab(value, BLUE, "#fff", 60)))).join("")}${["bona", "bonus", "bonum"].map((value, i) => when(`b${i}`, at(560, 70, slab(value, GREEN, "#fff", 60)))).join("")}
	${when("a0+b1 a1+b0 a2+b2", `<path d="M140 130V146H662V130" fill="none" stroke="#c9a24a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>${at(402, 70, tick("#2f9a4c", 1.5))}`, "drop-in")}${when("a0+b0 a0+b2 a1+b1 a1+b2 a2+b0 a2+b1", at(402, 70, text("?", 70, RED)))}`,
};
export const ADJECTIVE = [
	// Nominative, accusative, ablative; singular and plural; m., f., n.
	[["us", "a", "um"], ["ī", "ae", "a"]],
	[["um", "am", "um"], ["ōs", "ās", "a"]],
	[["ō", "ā", "ō"], ["īs", "īs", "īs"]],
];
const three: CaseColour[] = ["nom", "acc", "abl"];
export const lock: Picture = {
	label:
		"Ein Schloss mit drei Ringen für Kasus, Numerus und Genus; oben steht das Adjektiv magn- mit der Endung, die zu den Ringen passt",
	art: `${hall}${joint(420, 110, "magn", ADJECTIVE.flatMap((numbers, k) => numbers.flatMap((genders, n) => genders.map((ending, g): [string, string, CaseColour] => [`k${k}+n${n}+g${g}`, ending, three[k]]))), 88)}
	${[["Kasus", ["Nominativ", "Akkusativ", "Ablativ"], "k"], ["Numerus", ["Singular", "Plural"], "n"], ["Genus", ["männlich", "weiblich", "sächlich"], "g"]].map(([title, stops, id], i) => at(166 + i * 234, 290, `<rect x="-112" y="-52" width="224" height="128" rx="22" fill="#c9a24a"/><rect x="-101" y="-6" width="202" height="68" rx="12" fill="#fffdf6"/>${at(0, -28, text(title as string, 36, "#3a2a10"))}${(stops as string[]).map((stop, k) => when(`${id}${k}`, at(0, 28, text(stop, 37)))).join("")}`)).join("")}`,
};

/* ---------- his own dog or the other one's ---------- */
const brown = dog({ fur: "#b5713d", dark: "#7d4a28" });
const grey = `<g transform="scale(-1 1)">${dog({ fur: "#8d96a6", dark: "#5b6478", ears: "up" })}</g>`;
export const DOG_SPOTS = { marcus: [140, 230], brown: [300, 330], grey: [510, 330], quintus: [672, 230] } as const;
const mirror = `<ellipse rx="70" ry="100" fill="#c9a24a"/><ellipse rx="58" ry="88" fill="#dceef4"/>`;
export const owner: Picture = {
	label:
		"Links Marcus mit seinem braunen Hund, rechts Quintus mit seinem grauen Hund; ein Pfeil zeigt, wer oder was mit dem Pronomen gemeint ist",
	art: `${rome()}${when("!3", at(300, 386, brown, 0.94))}${at(510, 386, grey, 0.94)}
	${when("!3", person("marcus", 140, 386, 1.2, { glance: 4, right: [50, -112, 72, -122] }))}${person("quintus", 672, 386, 1.2, { glance: -4 })}
	${at(140, 96, text("Mārcus", 40, INK))}${at(672, 96, text("Quīntus", 40, INK))}
	${pop("1", `${at(400, 44, sign(["Mārcus canem suum vocat."], 42))}<path d="M300 250C290 170 240 140 200 160M200 160l28-12M200 160l12 26" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>`)}
	${pop("2", `${at(400, 44, sign(["Mārcus canem eius vocat."], 42))}<path d="M510 250C520 170 570 140 612 160M612 160l-28-12M612 160l-12 26" fill="none" stroke="${PURPLE}" stroke-width="11" stroke-linecap="round"/>`)}
	${when("3", `${at(330, 236, mirror)}${at(330, 252, person("marcus", 0, 70, 0.62))}${person("marcus", 140, 386, 1.2, { mood: "sing", glance: 5, right: [50, -120, 66, -140] })}${at(400, 44, sign(["Mārcus sē videt."], 42))}`)}
	${pop("4", `${at(400, 44, sign(["Mārcus eum videt."], 42))}${arrow(226, 180, 584, 180, PURPLE, 11)}`)}`,
};

/* ---------- numbers ---------- */
export const NUMBERS: [sign: string, cardinal: string, ordinal: string, german: string][] = [
	["I", "ūnus", "prīmus", "eins, der Erste"],
	["II", "duo", "secundus", "zwei, der Zweite"],
	["III", "trēs", "tertius", "drei, der Dritte"],
	["IV", "quattuor", "quārtus", "vier, der Vierte"],
	["V", "quīnque", "quīntus", "fünf, der Fünfte"],
	["VI", "sex", "sextus", "sechs, der Sechste"],
	["VII", "septem", "septimus", "sieben, der Siebte"],
	["VIII", "octō", "octāvus", "acht, der Achte"],
	["IX", "novem", "nōnus", "neun, der Neunte"],
	["X", "decem", "decimus", "zehn, der Zehnte"],
	["XI", "ūndecim", "ūndecimus", "elf, der Elfte"],
	["XII", "duodecim", "duodecimus", "zwölf, der Zwölfte"],
];
const upTo = (n: number): string =>
	Array.from({ length: 12 - n }, (_, i) => n + i).join(" ");
export const counting: Picture = {
	label:
		"Zwölf Säulen, die nacheinander aufgestellt werden; darüber stehen das römische Zahlzeichen, die Grundzahl und die Ordnungszahl",
	art: `${rome()}<path d="M0 372H800V400H0Z" fill="#cdb48c"/>${NUMBERS.map((_, i) => when(upTo(i), at(70 + i * 60, 374, column(150, 34)), "drop-in")).join("")}
	${NUMBERS.map(([value, cardinal, ordinal], i) => when(String(i), `${at(190, 100, slab(value, "#5c4632", "#fff", 92))}${at(560, 66, text(cardinal, 58, BLUE))}${at(560, 136, text(ordinal, 50, RED))}`)).join("")}`,
};
/** The value of the built numeral, 0 when nobody writes it like that. */
export const valueOf = ([left, middle, right]: number[]): number =>
	left && right ? 0 : (middle ? 10 : 5) - left + right;
export const numeralBench: Picture = {
	label: "Eine Werkbank mit drei Steinen für ein römisches Zahlzeichen: links I, in der Mitte V oder X, rechts bis zu drei I",
	art: `${hall}<path d="M110 300H690V330H110Z" fill="#8a5a2b"/>${when("l1", at(250, 220, slab("I", BLUE, "#fff", 110)))}${when("l0", `<rect x="196" y="130" width="108" height="170" rx="10" fill="none" stroke="#a88d61" stroke-width="5" stroke-dasharray="12 10"/>`)}${when("m0", at(400, 220, slab("V", "#5c4632", "#fff", 110)))}${when("m1", at(400, 220, slab("X", "#5c4632", "#fff", 110)))}${when("r0", `<rect x="496" y="130" width="108" height="170" rx="10" fill="none" stroke="#a88d61" stroke-width="5" stroke-dasharray="12 10"/>`)}${["I", "II", "III"].map((value, i) => when(`r${i + 1}`, at(568, 220, slab(value, GREEN, "#fff", 110)))).join("")}
	${when("l1", at(250, 76, text("minus", 40, BLUE)))}${when("r1 r2 r3", at(568, 76, text("plus", 40, GREEN)))}`,
};
