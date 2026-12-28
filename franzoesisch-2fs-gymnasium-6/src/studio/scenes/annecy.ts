// Stop 8, Annecy: festivals (birthday & Christmas), comptine poem,
// vocabulary notebook, French accents & word order, mini-project poster,
// and a 3-panel comic strip (BD — NEW G6-2FS!).
import { figure } from "../people";
import { BLUE, GREEN, glow, INK, label, laid, PURPLE, RED, row, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import {
	book,
	catSitting,
	indoor,
	night,
	openBook,
	outdoor,
	pin,
	sheet,
	star,
	sun,
	table,
	text,
	tick,
	tile,
} from "./props";
import { baguette, bowl, cake, eiffel, gift, schoolBag } from "./things";

/* ---------- 8.1 f6-2-fetes: Birthday & Christmas windows ---------- */
export const fetesScene: Picture = {
	label:
		"Zwei Festszenen in Annecy: links ein Geburtstagstisch mit Kuchen und Geschenken, rechts ein Winterabend mit Sternen und Frühstückstisch",
	art: `<rect width="400" height="400" fill="#f7ebd2"/><rect x="400" width="400" height="400" fill="#233352"/>
	<path d="M400 0V400" stroke="#fff8e2" stroke-width="6"/>
	${when("1", glow(200, 230, 144, 112))}${when("2", glow(600, 224, 144, 112))}
	${at(200, 386, table(300, "#c8905a", 92))}${at(200, 294, cake(5), 0.96)}${at(96, 294, gift("#2f7fb5", "#f2b632"), 0.85)}${at(306, 294, gift("#c44536", "#ffe28a"), 0.85)}
	${at(600, 120, star(26, "#ffe28a"))}${at(512, 148, star(18, "#ffe28a"))}${at(690, 152, star(18, "#ffe28a"))}
	${at(600, 386, table(300, "#8a5a34", 92))}${at(544, 294, baguette(96))}${at(660, 294, bowl("#c44536"), 0.85)}
	${when("0", `${label(200, 56, "Anniversaire", RED, "#fff", 40)}${label(600, 56, "Noël", BLUE, "#fff", 40)}`)}
	${when("1", label(400, 56, "Joyeux anniversaire !", RED, "#fff", 40), "drop-in")}
	${when("2", label(400, 56, "Joyeux Noël !", TEAL, "#fff", 40), "drop-in")}
	${when("3", label(400, 56, "Jede Familie feiert anders.", PURPLE, "#fff", 40), "drop-in")}`,
};

/* ---------- 8.2 f6-2-comptine: Illustrated rhyme stage ---------- */
export const comptineStage: Picture = {
	label:
		"Bühne für die Comptine: Freunde winken, die Katze springt ins Bild und alle spielen gemeinsam",
	art: `${outdoor("#9ad2eb", "#f7f4e2", "#9ac982", "#79b568")}${sun(696, 58, 26)}
	${at(166, 382, figure("lea", { mood: "sing", right: [44, -116, 62, -148] }), 0.92)}
	${at(634, 382, figure("sam", { mood: "sing", left: [-44, -116, -62, -148] }), 0.92)}
	${when("1 2 3 4 5 6", at(400, 376, catSitting("#e39a4a", "#c27a2e"), 1.05), "drop-in")}
	${when("0", label(400, 72, "Une comptine · Kinderreim", BLUE, "#fff", 40))}
	${when("1", label(400, 72, "Bonjour, le chat.", BLUE, "#fff", 44), "drop-in")}
	${when("2", label(400, 72, "Le chat est là.", RED, "#fff", 44), "drop-in")}
	${when("3", label(400, 72, "Bonjour, les amis.", TEAL, "#fff", 44), "drop-in")}
	${when("4", label(400, 72, "On joue ici.", GREEN, "#fff", 44), "drop-in")}
	${when("5", label(400, 72, "Au revoir, le chat.", PURPLE, "#fff", 44), "drop-in")}
	${when("6", label(400, 72, "À bientôt, les amis.", TEAL, "#fff", 42), "drop-in")}`,
};

/* ---------- 8.3 f6-2-lexique: Flipping vocabulary index card ---------- */
export const vocabCard: Picture = {
	label:
		"Vokabelkarte zum Abdecken und Prüfen: Vorderseite deutsch, Rückseite französisch mit Artikel, Plural und Beispielsatz",
	art: `${indoor("#ede8dc", "#b58b62")}
	${at(400, 200, sheet(620, 296, "", "#fffdf6"))}
	${when("0", `${label(400, 148, "das Buch", BLUE, "#fff", 48)}${label(400, 248, "Erst erinnern, dann umdrehen!", "#fffdf6", INK, 38)}`)}
	${when("1", `${label(400, 128, "un livre · des livres", GREEN, "#fff", 44)}${label(400, 232, "Artikel + Plural zusammen!", "#fffdf6", GREEN, 40)}`, "drop-in")}
	${when("2", `${label(400, 128, "Je lis un livre.", TEAL, "#fff", 44)}${label(400, 232, "Beispielsatz hilft beim Merken", "#fffdf6", TEAL, 38)}`, "drop-in")}
	${when("3", `${at(186, 260, openBook(126))}${label(460, 148, "écrire : nous écrivons", PURPLE, "#fff", 38)}${label(460, 236, "Unsicher? Im Heft nachschlagen!", "#fffdf6", PURPLE, 36)}`, "drop-in")}`,
};

/* ---------- 8.4 f6-2-accents: Accent keys & word order ---------- */
export const accentsBoard: Picture = {
	label:
		"Tastatur- und Satztafel: französische Akzente (é, è, ê, à, ç), Bedeutungsunterschiede (a/à, ou/où) und Wortstellung nach demain",
	art: `<rect width="800" height="400" fill="#e8edf5"/>
	${at(134, 92, tile("é", "#cfe2fa", 74, 82))}${at(238, 92, tile("è", "#cfe2fa", 74, 82))}${at(342, 92, tile("ê", "#cfe2fa", 74, 82))}${at(446, 92, tile("à", "#fde3ab", 74, 82))}${at(550, 92, tile("ç", "#cfeed4", 74, 82))}${at(654, 92, tile("œ", "#e4d5f7", 74, 82))}
	${when("0", label(400, 256, "Akzente ändern Laut oder Sinn!", BLUE, "#fff", 40))}
	${when("1", `${row(228, [["Il a", "1", BLUE], ["un livre.", "", INK]])}${row(316, [["Il habite", "", INK], ["à Lyon.", "1", RED]])}`, "drop-in")}
	${when("2", `${row(228, [["thé", "", INK], ["ou", "2", BLUE], ["eau ?", "", INK]])}${row(316, [["Où", "2", RED], ["habites-tu ?", "", INK]])}`, "drop-in")}
	${when("3", `${row(228, [["Demain,", "3", TEAL], ["je", "3", BLUE], ["lis", "3", RED], ["un livre.", "", INK]])}${label(400, 326, "Subjekt bleibt vor dem Verb!", TEAL, "#fff", 40)}`, "drop-in")}`,
};

/* ---------- 8.5 f6-2-projet: Exhibition poster with source check ---------- */
export const projectPoster: Picture = {
	label:
		"Kulturplakat über Paris an der Seine mit Quellenprüfung (Herausgeber, Titel, Datum) und kurzem Rückblick",
	art: `<rect width="800" height="400" fill="#d9b282"/>
	${at(400, 200, sheet(680, 332, "", "#fffdf6"))}${at(400, 48, pin("#74408f"))}
	${at(186, 316, eiffel("#7a6352"), 0.86)}
	${when("0", `${at(486, 134, text("Paris · la Seine", 44, BLUE))}${label(486, 244, "Was gehört auf dein Plakat?", "#fffdf6", INK, 38)}`)}
	${when("1", `${at(486, 126, text("1. Quelle & Datum", 42, TEAL))}${label(486, 232, "Wer? Wann? Woher?", TEAL, "#fff", 40)}`, "drop-in")}
	${when("2", `${at(486, 126, text("2. Kurze Sätze", 42, BLUE))}${label(486, 232, "Paris est sur la Seine.", BLUE, "#fff", 38)}`, "drop-in")}
	${when("3", `${at(486, 126, text("3. Rückblick", 42, GREEN))}${label(486, 232, "Erfolg + nächster Schritt", GREEN, "#fff", 38)}${at(690, 304, tick(GREEN, 1.3))}`, "drop-in")}`,
};

/* ---------- 8.6 f6-2-bd (NEW G6-2FS!): Three-panel Bande dessinée ---------- */
const panelBubble = (cx: number, line1: string, line2: string, tailDx: number): string =>
	at(
		cx,
		106,
		`<path d="M-104-50h208a14 14 0 0 1 14 14v72a14 14 0 0 1-14 14h-208a14 14 0 0 1-14-14v-72a14 14 0 0 1 14-14Z" fill="#fffdf6" stroke="#2a2430" stroke-width="3.5"/><path d="M${tailDx - 12} 48L${tailDx} 76L${tailDx + 16} 48Z" fill="#fffdf6" stroke="#2a2430" stroke-width="3.5" stroke-linejoin="round"/><path d="M${tailDx - 14} 46h32" stroke="#fffdf6" stroke-width="6"/>${at(0, -18, text(line1, 36, INK))}${at(0, 22, text(line2, 36, INK))}`,
	);

export const comicStrip: Picture = {
	label:
		"Comic (BD) mit drei Bildern: Case 1 Léa grüßt Sam, Case 2 Sam fragt nach der Katze, Case 3 Léa zeigt die Katze in der Tasche",
	art: `<rect width="800" height="400" fill="#efe6d4"/>
	<rect x="20" y="34" width="242" height="332" rx="10" fill="#dff0f7" stroke="#2a2430" stroke-width="5"/>
	<rect x="279" y="34" width="242" height="332" rx="10" fill="#f7ebd8" stroke="#2a2430" stroke-width="5"/>
	<rect x="538" y="34" width="242" height="332" rx="10" fill="#e5f2e1" stroke="#2a2430" stroke-width="5"/>
	${at(141, 356, label(0, 0, "Case 1", INK, "#fff", 36))}${at(400, 356, label(0, 0, "Case 2", INK, "#fff", 36))}${at(659, 356, label(0, 0, "Case 3", INK, "#fff", 36))}
	${at(92, 318, figure("lea", { mood: "happy", glance: 4 }), 0.62)}${at(194, 318, figure("sam", { mood: "happy", glance: -4 }), 0.62)}
	${at(352, 318, figure("lea", { mood: "think", glance: 4 }), 0.62)}${at(454, 318, figure("sam", { mood: "worried", glance: -4 }), 0.62)}
	${at(598, 318, figure("lea", { mood: "happy", glance: 4, right: [34, -90, 54, -92] }), 0.62)}${at(710, 318, schoolBag("#2f7fb5"), 0.86)}
	${when("3", at(710, 260, catSitting("#e39a4a", "#c27a2e"), 0.56), "drop-in")}
	${when("1 2 3", panelBubble(141, "Salut,", "Sam !", -34), "drop-in")}
	${when("2 3", panelBubble(400, "Où est", "le chat ?", 38), "drop-in")}
	${when("3", panelBubble(659, "Dans", "le sac !", -44), "drop-in")}`,
};

export { book, laid, night };
