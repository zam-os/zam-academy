// Stop 2, Montpellier: articles & plurals, family, animals & irregular plurals,
// adjectives (accord & place), demonstratives (ce/cet/cette/ces), neighbourhood
// prepositions (with il y a / there is), and an imaginary profile form.
import { figure } from "../people";
import { BLUE, GREEN, glow, INK, label, laid, PURPLE, RED, speech, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import {
	bike,
	book,
	catSitting,
	cloud,
	dog,
	house,
	indoor,
	notebook,
	outdoor,
	pencil,
	sun,
	table,
	text,
	tree,
} from "./props";
import { calendar, gift, pencilCase, schoolBag } from "./things";

/* ---------- 2.1 f6-2-articles: School desk in Montpellier ---------- */
export const desk: Picture = {
	label:
		"Schreibtisch in Montpellier: Schulbuch, Bücher, Heft, Stift, Federmäppchen und Schultasche zeigen Singular, Plural und Artikel",
	art: `${indoor("#f2e3c8", "#a8764c")}${at(400, 392, table(640, "#c8905a", 120))}
	${when("1", glow(162, 232, 74, 56))}${when("2", glow(322, 230, 86, 56))}${when("3", glow(476, 240, 74, 48))}${when("4", glow(632, 224, 78, 60))}
	${at(162, 272, book("#c44536", 62, 82))}
	${at(292, 272, book("#2f7fb5", 50, 72))}${at(344, 272, book("#4f9a55", 50, 72))}
	${at(476, 272, pencilCase)}${at(476, 226, pencil(96, "#f2b632"))}
	${at(632, 272, schoolBag("#8f5aa8"))}
	${when("0", label(400, 62, "un · une · le · la · l’ · les", "#fffdf6", INK, 38))}
	${when("1", label(400, 62, "un livre · le livre", BLUE, "#fff", 44), "drop-in")}
	${when("2", label(400, 62, "des livres · les livres", GREEN, "#fff", 44), "drop-in")}
	${when("3", label(400, 62, "une trousse · la trousse", RED, "#fff", 44), "drop-in")}
	${when("4", label(400, 62, "l’école (Vokal → l’)", PURPLE, "#fff", 44), "drop-in")}`,
};

/* ---------- 2.2 f6-2-famille: Family terrace ---------- */
export const FAMILY = {
	pere: [164, 234],
	mere: [316, 238],
	parents: [240, 128],
	amie: [626, 248],
} as const;

export const family: Picture = {
	label:
		"Terrasse in Montpellier: links Linas Eltern (père und mère), in der Mitte Lina, rechts ihre Freundin Zoé",
	art: `${outdoor("#a2d6ec", "#f7f3e4", "#9ec686", "#d8c49e")}${sun(690, 62, 26)}
	${when("1", glow(164, 250, 78, 124))}${when("2", glow(316, 254, 78, 122))}${when("3", glow(240, 244, 152, 134))}${when("4", glow(626, 260, 76, 120))}
	${at(164, 386, figure("morel", { mood: "happy", glance: 3 }), 1.04)}
	${at(316, 386, figure("petit", { mood: "happy", glance: 3 }), 0.98)}
	${at(474, 392, figure("lina", { mood: "happy", right: [44, -110, 56, -140] }), 0.92)}
	${at(626, 392, figure("zoe", { mood: "happy", glance: -4 }), 0.92)}
	${when("1", label(400, 56, "mon père (männlich)", BLUE, "#fff", 42), "drop-in")}
	${when("2", label(400, 56, "ma mère (weiblich)", RED, "#fff", 42), "drop-in")}
	${when("3", label(400, 56, "mes parents (Plural)", GREEN, "#fff", 42), "drop-in")}
	${when("4", label(400, 56, "mon amie (Vokal!)", PURPLE, "#fff", 42), "drop-in")}`,
};

/* ---------- 2.3 f6-2-animaux: Courtyard with -s and -x plurals ---------- */
export const animals: Picture = {
	label:
		"Innenhof: Links ein einzelnes Tier, Geschenk oder Spiel, rechts die Mehrzahl mit -s oder -x",
	art: `${outdoor("#9ad0e8", "#f6f2df", "#98c47e", "#c9b388")}
	<path d="M400 100V370" stroke="#8a7254" stroke-width="5" stroke-dasharray="10 10"/>
	${when("0", `${at(210, 344, catSitting("#e39a4a", "#c27a2e"), 1.05)}${at(550, 344, catSitting("#e39a4a", "#c27a2e"), 0.95)}${at(660, 344, catSitting("#8a7e78", "#5f5652"), 0.95)}${label(210, 58, "un chat", BLUE, "#fff", 44)}${label(590, 58, "des chats (-s)", GREEN, "#fff", 40)}`)}
	${when("1", `${at(210, 344, dog({ fur: "#a8693c", ears: "up" }), 1.02)}${at(530, 344, dog({ fur: "#a8693c", ears: "up" }), 0.85)}${at(666, 344, catSitting("#e39a4a", "#c27a2e"), 0.9)}${label(200, 58, "un animal", BLUE, "#fff", 42)}${label(580, 58, "des animaux", RED, "#fff", 42)}`)}
	${when("2", `${at(210, 344, gift("#4f94bd", "#f2b632"), 1.45)}${at(540, 344, gift("#4f94bd", "#f2b632"), 1.2)}${at(660, 344, gift("#c44536", "#ffe28a"), 1.2)}${label(200, 58, "un cadeau", BLUE, "#fff", 42)}${label(580, 58, "des cadeaux", RED, "#fff", 42)}`)}
	${when("3", `${at(210, 344, notebook("#8f5aa8", 1.35))}${at(540, 344, notebook("#8f5aa8", 1.15))}${at(660, 344, notebook("#2c7040", 1.15))}${label(210, 58, "un jeu", BLUE, "#fff", 44)}${label(590, 58, "des jeux (-x)", RED, "#fff", 40)}`)}`,
};

/* ---------- 2.4 f6-2-accord (NEW G6-2FS!): Square with adjectives ---------- */
const squareHouse = (colour: string, roof: string, scale = 1): string =>
	at(0, 0, house(colour, roof), scale);

export const accordSquare: Picture = {
	label:
		"Platz in Montpellier: Häuser, Platz und Fahrräder ändern ihre Größe und Farbe passend zu den gewählten Adjektiven",
	art: `${outdoor("#8ecae6", "#f4f6e6", "#95c27c", "#d6c8ad")}${sun(708, 60, 26)}${at(150, 62, cloud(), 0.7)}
	${when("a0", `${at(190, 340, squareHouse("#fffdf6", "#a8473a", 0.95))}${at(340, 340, squareHouse("#fffdf6", "#a8473a", 0.95))}${at(585, 346, tree("#599c52", 0.9))}`)}
	${when("a1", `${at(240, 348, squareHouse("#e87a6e", "#8f322c", 1.45))}${at(585, 348, squareHouse("#e87a6e", "#8f322c", 1.45))}`)}
	${when("a2", `${at(160, 344, tree("#4f9a55", 1.05))}${at(356, 356, bike("#2c7d42"), 0.95)}${at(576, 356, bike("#2c7d42"), 0.95)}`)}
	${when("a0", label(400, 58, "deux petites maisons blanches", TEAL, "#fff", 36), "drop-in")}
	${when("a1", label(400, 58, "deux grandes places rouges", RED, "#fff", 40), "drop-in")}
	${when("a2", label(400, 58, "des vélos verts au parc", GREEN, "#fff", 42), "drop-in")}`,
};

/* ---------- 2.5 f6-2-demonstratifs (NEW G6-2FS!): Market & hotel ---------- */
const jacket = `<path d="M-40-96L-18-110H18L40-96L56-56L34-46L26-74V0H-26V-74L-34-46L-56-56Z" fill="#c74c6b" stroke="#8a2c46" stroke-width="4"/><path d="M0-108V0" stroke="#fff4e2" stroke-width="4"/>`;
const shoePair = `<g fill="#2f5f9e"><path d="M-56 0H-6C-4-14-14-22-26-22H-48C-54-22-58-12-56 0Z"/><path d="M8 0H58C60-14 50-22 38-22H16C10-22 6-12 8 0Z"/></g><path d="M-58 0H-4M6 0H60" stroke="#fff" stroke-width="5"/>`;
const hotelSign = `<rect x="-76" y="-144" width="152" height="144" rx="6" fill="#f0d9b2" stroke="#8a6a42" stroke-width="5"/><rect x="-64" y="-130" width="128" height="44" rx="6" fill="#2f5f9e"/>${at(0, -108, text("HÔTEL", 40, "#fff"))}<rect x="-52" y="-76" width="32" height="30" fill="#bfe1e8"/><rect x="20" y="-76" width="32" height="30" fill="#bfe1e8"/><rect x="-18" y="-44" width="36" height="44" fill="#6f4a2e"/>`;

export const DEMO_SPOTS = {
	sac: [248, 282],
	veste: [414, 266],
	chaussures: [562, 314],
	hotel: [700, 264],
} as const;

export const demonstratives: Picture = {
	label:
		"Marktstand und Bahnhofshotel: Nina zeigt auf eine Tasche (ce sac), eine Jacke (cette veste), Schuhe (ces chaussures) und das Hotel (cet hôtel)",
	art: `${outdoor("#9ad2eb", "#f8f4e3", "#a2cc88", "#d8c39b")}
	${when("1", glow(248, 280, 68, 74))}${when("2", glow(414, 268, 76, 82))}${when("3", glow(562, 316, 82, 48))}${when("4", glow(700, 266, 88, 96))}
	${at(106, 392, figure("nina", { mood: "happy", glance: 4, right: [48, -110, 74, -128] }), 0.98)}
	${at(404, 386, table(410, "#b98252", 62))}
	${at(248, 324, schoolBag("#2f7fb5"), 0.95)}
	${at(414, 324, jacket, 0.98)}
	${at(562, 324, shoePair, 1.05)}
	${at(700, 356, hotelSign, 1)}
	${when("0", label(400, 56, "ce · cet · cette · ces", "#fffdf6", INK, 44))}
	${when("1", speech(364, 62, "Ce sac est joli !", -140, 110), "drop-in")}
	${when("2", speech(400, 62, "Cette veste est grande.", -150, 110), "drop-in")}
	${when("3", speech(400, 62, "Tu aimes ces chaussures ?", -150, 110), "drop-in")}
	${when("4", speech(420, 62, "Regarde cet hôtel !", -150, 110), "drop-in")}`,
};

/* ---------- 2.6 f6-2-maison: Neighbourhood & prepositions + il y a ---------- */
export const PLACES = {
	maison: [174, 250],
	chat: [286, 314],
	parc: [626, 256],
	velo: [452, 312],
} as const;

export const neighbourhood: Picture = {
	label:
		"Wohnviertel: Links steht ein Haus, davor sitzt eine Katze, in der Mitte steht ein Fahrrad und rechts liegt der Park",
	art: `${outdoor("#98cee8", "#eef6e6", "#98c982", "#b8cfa0")}${sun(400, 54, 24)}
	${when("1", glow(174, 246, 112, 110))}${when("2", glow(286, 318, 62, 66))}${when("3", glow(626, 244, 116, 114))}${when("4", glow(452, 316, 86, 62))}
	${at(174, 340, house("#f0c694", "#b84a3c"), 1.35)}
	${at(286, 360, catSitting("#e39a4a", "#c27a2e"), 0.72)}
	${at(452, 360, bike("#2f7fb5"), 0.78)}
	${at(626, 340, tree("#4f9a55", 1.15))}${at(716, 348, tree("#6aa65a", 0.85))}
	${when("1", label(400, 56, "À gauche, il y a une maison.", BLUE, "#fff", 40), "drop-in")}
	${when("2", label(400, 56, "Le chat est devant la maison.", RED, "#fff", 40), "drop-in")}
	${when("3", label(400, 56, "À droite, je vais au parc.", GREEN, "#fff", 40), "drop-in")}
	${when("4", label(400, 56, "Il y a = there is / there are", PURPLE, "#fff", 40), "drop-in")}`,
};

/* ---------- 2.7 f6-2-fiche: Profile card & French dates ---------- */
const dateLeaf = (look: string, month: string, day: string, textLine: string): string =>
	when(
		look,
		`${at(472, 128, calendar(month, day))}${label(400, 62, textLine, TEAL, "#fff", 42)}`,
		"drop-in",
	);

export const profileCard: Picture = {
	label:
		"Steckbrief-Karte für den Klub mit Vorname, Fantasieort und einem Kalenderblatt für französische Daten",
	art: `${indoor("#e4edf4", "#b89068")}
	<rect x="64" y="114" width="356" height="248" rx="14" fill="#fffdf6" stroke="#2f5f9e" stroke-width="5"/>
	${laid([["Prénom :", BLUE], ["Lina", INK]], 242, 174, 40)}
	${laid([["Ville :", BLUE], ["Lyon", INK]], 242, 238, 40)}
	${laid([["Âge :", BLUE], ["10 ans", INK]], 242, 302, 40)}
	${when("0", `${at(472, 128, calendar("juin", "1er"))}${label(400, 62, "Tag vor Monat: le 1er juin", BLUE, "#fff", 40)}`)}
	${dateLeaf("1", "juin", "1er", "le 1er juin (le premier juin)")}
	${dateLeaf("2", "mai", "12", "le 12 mai (ohne -er)")}
	${dateLeaf("3", "juillet", "14", "le 14 juillet · 14. Juli")}
	${when("4", `${at(472, 128, calendar("avril", "5"))}${label(400, 62, "Keine echte Adresse online!", RED, "#fff", 40)}`, "drop-in")}`,
};
