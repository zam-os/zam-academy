// Stop 4, La Rochelle: questions, quel & inversion, negation (ne … pas),
// extended negation (plus/jamais/rien), COD/COI objects, direct object pronouns
// (le/la/l’/les), and vouloir/pouvoir/je voudrais.
import { figure } from "../people";
import { BLUE, GREEN, glow, INK, label, laid, PURPLE, RED, row, speech, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, bike, book, catSitting, indoor, outdoor, table, text } from "./props";
import { bus, racket, schoolBag, tennisBall } from "./things";

/* ---------- 4.1 f6-2-questions: Harbour question cards ---------- */
export const questionsScene: Picture = {
	label:
		"Fragekarten am Hafen von La Rochelle: Intonationsfrage, est-ce que und Fragewort où",
	art: `<rect width="800" height="400" fill="#e6f0f7"/><path d="M0 318H800V400H0Z" fill="#539ec9"/>
	${at(112, 384, figure("lea", { mood: "happy", glance: 4 }), 0.94)}${at(688, 384, figure("sam", { mood: "happy", glance: -4 }), 0.94)}
	${when("0", `${label(400, 128, "Tu habites à Nice.", "#fffdf6", INK, 44)}${label(400, 224, "Wie wird daraus eine Frage?", BLUE, "#fff", 40)}`)}
	${when("1", `${label(400, 122, "Tu habites à Nice ?", BLUE, "#fff", 44)}${arrow(530, 198, 616, 162, RED, 9)}${label(360, 222, "Stimme geht hoch (Intonation)", "#fffdf6", RED, 38)}`, "drop-in")}
	${when("2", `${row(128, [["Est-ce que", "2", PURPLE], ["tu habites", "2", BLUE], ["à Nice ?", "2", TEAL]])}${label(400, 232, "Est-ce que vor Subjekt + Verb", "#fffdf6", PURPLE, 38)}`, "drop-in")}
	${when("3", `${row(128, [["Où", "3", RED], ["est-ce que", "3", PURPLE], ["tu habites ?", "3", BLUE]])}${label(400, 232, "Où fragt nach dem Ort", "#fffdf6", RED, 40)}`, "drop-in")}
	${when("4", `${row(128, [["Est-ce qu’", "4", PURPLE], ["il aime", "4", BLUE], ["le tennis ?", "4", GREEN]])}${label(400, 232, "Vor Vokal: que → qu’", "#fffdf6", PURPLE, 40)}`, "drop-in")}`,
};

/* ---------- 4.2 f6-2-quel: Four forms of quel + Que fait Nathalie ? ---------- */
export const quelBoard: Picture = {
	label:
		"Fragetafel in La Rochelle: die vier Formen quel, quelle, quels, quelles und die Umstellung Que fait Nathalie ?",
	art: `<rect width="800" height="400" fill="#f3ecf7"/><rect x="44" y="42" width="712" height="316" rx="18" fill="#fffdf6" stroke="#8f3f7a" stroke-width="6"/>
	${when("0", `${label(400, 146, "quel · quelle · quels · quelles", PURPLE, "#fff", 42)}${label(400, 256, "Passt zu Geschlecht und Zahl", "#fffdf6", INK, 40)}`)}
	${when("1", `${laid([["Quel", BLUE], ["jour ?", INK]], 400, 152, 60)}${label(400, 272, "männlich Singular: le jour", BLUE, "#fff", 40)}`, "drop-in")}
	${when("2", `${laid([["Quelle", RED], ["heure ?", INK]], 400, 152, 60)}${label(400, 272, "weiblich Singular: l’heure", RED, "#fff", 40)}`, "drop-in")}
	${when("3", `${laid([["Quels", TEAL], ["jeux ?", INK]], 400, 152, 60)}${label(400, 272, "männlich Plural: les jeux", TEAL, "#fff", 40)}`, "drop-in")}
	${when("4", `${laid([["Quelles", PURPLE], ["langues ?", INK]], 400, 152, 60)}${label(400, 272, "weiblich Plural: les langues", PURPLE, "#fff", 40)}`, "drop-in")}
	${when("5", `${laid([["Que", RED], ["fait", BLUE], ["Nathalie ?", PURPLE]], 400, 152, 56)}${label(400, 272, "Inversion mit Namen", PURPLE, "#fff", 40)}`, "drop-in")}`,
};

/* ---------- 4.3 f6-2-negation: Two-part bracket ne … pas ---------- */
export const negationClamp: Picture = {
	label:
		"Verneinungsklammer: ne und pas umrahmen das Verb; nach pas wird un/une/des zu de",
	art: `<rect width="800" height="400" fill="#f4eef2"/>
	${when("0", `${row(156, [["Je", "0", BLUE], ["parle", "0", RED], ["français.", "0", INK]])}${label(400, 286, "Bejahender Satz", "#fffdf6", INK, 42)}`)}
	${when("1", `${row(156, [["Je", "1", BLUE], ["ne", "1", PURPLE], ["parle", "1", RED], ["pas.", "1", PURPLE]])}${label(400, 286, "ne … pas umklammert das Verb", PURPLE, "#fff", 40)}`, "drop-in")}
	${when("2", `${row(156, [["Il", "2", BLUE], ["n’", "2", PURPLE], ["aime", "2", RED], ["pas", "2", PURPLE], ["le foot.", "2", GREEN]])}${label(400, 286, "Vor Vokal: n’ · le bleibt bei aimer", TEAL, "#fff", 38)}`, "drop-in")}
	${when("3", `${at(104, 344, catSitting("#e39a4a", "#c27a2e"), 0.65)}${row(156, [["Je", "3", BLUE], ["n’", "3", PURPLE], ["ai", "3", RED], ["pas", "3", PURPLE], ["de chat.", "3", RED]])}${label(400, 286, "un chat → pas de chat", RED, "#fff", 42)}`, "drop-in")}`,
};

/* ---------- 4.4 f6-2-negation-suite (NEW G6-2FS!): plus, jamais, rien ---------- */
const cinemaTicket = `<rect x="-66" y="-42" width="132" height="84" rx="10" fill="#f2c46a" stroke="#a86a00" stroke-width="5"/>${text("CINÉ", 40, INK)}`;

export const negationSuite: Picture = {
	label:
		"Drei Szenen von Léa: Kinokarte (ne … plus), Tennisplatz (ne … jamais) und leere Tasche (ne … rien)",
	art: `${indoor("#ebeef4", "#b5916c")}
	${when("1", glow(162, 232, 92, 82))}${when("2", glow(402, 232, 92, 82))}${when("3", glow(642, 232, 92, 82))}
	${at(162, 232, cinemaTicket)}${when("1", `<path d="M98 188L226 276M226 188L98 276" stroke="#c23a2b" stroke-width="10" stroke-linecap="round"/>`)}
	${at(402, 276, racket, 0.92)}${at(454, 266, tennisBall, 1.1)}${when("2", `<path d="M336 188L468 276M468 188L336 276" stroke="#c23a2b" stroke-width="10" stroke-linecap="round"/>`)}
	${at(642, 286, schoolBag("#2f7fb5"), 1.05)}${when("3", at(642, 182, text("∅", 58, RED)))}
	${when("0", label(400, 62, "ne … plus · jamais · rien", PURPLE, "#fff", 40))}
	${when("1", label(400, 62, "Elle ne va plus au cinéma.", RED, "#fff", 38), "drop-in")}
	${when("2", label(400, 62, "Elle ne joue jamais seule.", BLUE, "#fff", 38), "drop-in")}
	${when("3", label(400, 62, "Elle ne trouve rien.", TEAL, "#fff", 40), "drop-in")}
	${when("1", label(400, 356, "plus = nicht mehr", "#fffdf6", RED, 40))}
	${when("2", label(400, 356, "jamais = nie", "#fffdf6", BLUE, 40))}
	${when("3", label(400, 356, "rien = nichts", "#fffdf6", TEAL, 40))}`,
};

/* ---------- 4.5 f6-2-objets: Gift exchange COD vs COI ---------- */
export const objectsScene: Picture = {
	label:
		"Bücherübergabe: Direktes Objekt (un livre, COD) ohne Präposition und indirektes Objekt (à Lina, COI) mit à",
	art: `${indoor("#eef2ea", "#b89066")}
	${at(146, 386, figure("sam", { mood: "happy", glance: 4, right: [48, -106, 74, -112] }), 0.96)}
	${at(400, 336, book("#2f7fb5", 72, 92))}
	${at(654, 386, figure("lina", { mood: "happy", glance: -4, left: [-48, -106, -74, -112] }), 0.96)}
	${when("1 3", arrow(228, 286, 344, 286, GREEN, 9))}
	${when("2 3", arrow(456, 286, 572, 286, PURPLE, 9))}
	${when("0", row(76, [["Je", "0", BLUE], ["donne", "0", RED], ["un livre", "0", GREEN], ["à Lina.", "0", PURPLE]]))}
	${when("1", `${row(76, [["Je", "", BLUE], ["lis", "", RED], ["un livre.", "1", GREEN]])}${label(400, 174, "COD: direkt, ohne Präposition", GREEN, "#fff", 40)}`, "drop-in")}
	${when("2", `${row(76, [["Je", "", BLUE], ["parle", "", RED], ["à Lina.", "2", PURPLE]])}${label(400, 174, "COI: mit Präposition à", PURPLE, "#fff", 40)}`, "drop-in")}
	${when("3", `${row(76, [["Je donne", "", RED], ["un livre", "3", GREEN], ["à Lina.", "3", PURPLE]])}${label(400, 174, "Englisch: I read a book (S-V-O)", BLUE, "#fff", 38)}`, "drop-in")}`,
};

/* ---------- 4.6 f6-2-objets-directs (NEW G6-2FS!): Sliding pronouns ---------- */
export const directPronouns: Picture = {
	label:
		"Fahrrad und Buslinie 2: Die Objektpronomen le, la, l’ und les rutschen direkt vor das zugehörige Verb",
	art: `${outdoor("#9ad2eb", "#f4f6e8", "#95c27c", "#cbbba0")}
	${at(134, 378, bike("#2f5f9e"), 0.84)}
	${at(648, 378, bus("#1c7c7d"), 0.82)}
	${when("0", `${row(102, [["Elle trouve", "0", RED], ["son vélo.", "0", GREEN]])}${label(400, 212, "Ersetze das direkte Objekt!", "#fffdf6", INK, 42)}`)}
	${when("1", `${row(102, [["Elle", "", BLUE], ["le", "1", PURPLE], ["trouve.", "1", RED]])}${label(400, 212, "son vélo (m.) → le vor dem Verb", PURPLE, "#fff", 40)}`, "drop-in")}
	${when("2", `${row(102, [["Elle", "", BLUE], ["les", "2", PURPLE], ["montre.", "2", RED]])}${label(400, 212, "les horaires → les vor Verb", PURPLE, "#fff", 38)}`, "drop-in")}
	${when("3", `${row(102, [["Elle va", "", BLUE], ["la", "3", TEAL], ["prendre.", "3", RED]])}${label(400, 212, "la ligne → la vor Infinitiv", TEAL, "#fff", 38)}`, "drop-in")}
	${when("4", `${row(102, [["Je vais", "", BLUE], ["l’", "4", RED], ["ouvrir.", "4", RED]])}${label(400, 212, "Vor Vokal/h: le/la → l’", RED, "#fff", 38)}`, "drop-in")}`,
};

/* ---------- 4.7 f6-2-vouloir-pouvoir: Polite wishes & modals ---------- */
export const wishesScene: Picture = {
	label:
		"Buchladen in La Rochelle: Sam äußert Wünsche und Vorschläge mit je voudrais, j’aimerais, on pourrait und pouvoir",
	art: `${indoor("#f4e8d2", "#b38458")}${at(400, 392, table(360, "#c8905a", 92))}${at(400, 300, book("#2f7fb5", 66, 86))}
	${at(154, 388, figure("sam", { mood: "happy", glance: 4, right: [46, -110, 64, -132] }), 0.98)}
	${at(646, 388, figure("petit", { mood: "happy", glance: -4 }), 0.98)}
	${when("0", label(400, 62, "vouloir · pouvoir · je voudrais", BLUE, "#fff", 40))}
	${when("1", speech(400, 72, "Je voudrais un livre !", -120, 108, "#fffdf6", 38), "drop-in")}
	${when("2", speech(400, 72, "J’aimerais jouer au tennis.", -120, 108, "#fffdf6", 38), "drop-in")}
	${when("3", speech(400, 72, "On pourrait jouer !", -120, 108, "#fffdf6", 38), "drop-in")}
	${when("4", speech(400, 72, "Nous pouvons parler !", -120, 108, "#fffdf6", 38), "drop-in")}`,
};
