// Stop 3, Bayonne: être & avoir boats, regular -er verbs, spelling changes
// (-ger, -cer, acheter/préférer), -re verbs, and aller & faire at the park.
import { figure } from "../people";
import { BLUE, GREEN, glow, INK, label, laid, PURPLE, RED, row, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import { bike, cloud, outdoor, sun, text, tree } from "./props";
import { apple, baguette, cake, fastTrain, football, rails } from "./things";

/* ---------- 3.1 f6-2-etre-avoir: Twin river boats in Bayonne ---------- */
const boat = (x: number, colour: string, title: string): string =>
	at(
		x,
		330,
		`<path d="M-156-26H156L124 30H-124Z" fill="${colour}"/><path d="M-156-26H156" stroke="#fff8e2" stroke-width="6"/>${at(0, 4, text(title, 42, "#fff"))}`,
	);

export const boats: Picture = {
	label:
		"Zwei Boote auf dem Fluss in Bayonne: links das Boot être (sein), rechts das Boot avoir (haben)",
	art: `${outdoor("#8ecae6", "#eef5e6", "#95c27c", "#4a9ec9")}${sun(400, 56, 26)}
	${when("1 3", glow(206, 232, 148, 92))}${when("2 4", glow(594, 232, 148, 92))}
	${boat(206, "#2f5f9e", "être")}
	${boat(594, "#b84336", "avoir")}
	${at(154, 304, figure("lea", { mood: "happy" }), 0.72)}${at(254, 304, figure("sam", { mood: "happy" }), 0.72)}
	${at(594, 304, figure("lina", { mood: "happy" }), 0.72)}${at(668, 302, cake(2), 0.56)}
	${when("0", label(400, 62, "être = sein · avoir = haben", "#fffdf6", INK, 42))}
	${when("1", label(400, 118, "nous sommes · vous êtes", BLUE, "#fff", 38), "drop-in")}
	${when("2", label(400, 118, "nous avons · vous avez", RED, "#fff", 38), "drop-in")}
	${when("3", label(400, 118, "ils sont · on est", BLUE, "#fff", 40), "drop-in")}
	${when("4", label(400, 118, "ils ont · j’ai dix ans", RED, "#fff", 40), "drop-in")}`,
};

/* ---------- 3.2 f6-2-er: Regular -er verb signal board ---------- */
const erBanner = (look: string, pronoun: string, ending: string, sound: string, colour: string): string =>
	when(
		look,
		`${laid([[pronoun, INK], ["parl", BLUE], [ending, colour]], 400, 174, 68)}${label(400, 294, sound, colour, "#fff", 42)}`,
		"drop-in",
	);

export const erBoard: Picture = {
	label:
		"Verbtafel für regelmäßige -er-Verben: Stamm parl- und die Endungen -e, -es, -e, -ons, -ez, -ent",
	art: `<rect width="800" height="400" fill="#f3ebd8"/><rect x="44" y="42" width="712" height="316" rx="18" fill="#fffdf6" stroke="#a8323a" stroke-width="6"/>
	${when("0", `${laid([["parl", BLUE], ["-er", RED]], 400, 174, 72)}${label(400, 294, "Stamm bleibt gleich", INK, "#fff", 42)}`)}
	${erBanner("1", "je ", "e", "Endung -e: stumm", BLUE)}
	${erBanner("2", "tu ", "es", "Endung -es: stumm", BLUE)}
	${erBanner("3", "nous ", "ons", "Endung -ons: hörbar!", GREEN)}
	${erBanner("4", "vous ", "ez", "Endung -ez: hörbar!", GREEN)}
	${erBanner("5", "ils ", "ent", "Endung -ent: stumm!", RED)}`,
};

/* ---------- 3.3 f6-2-er-ecriture: Sound-saving spellings ---------- */
const spellCard = (
	look: string,
	left: string,
	right: string,
	note: string,
	colour: string,
): string =>
	when(
		look,
		`${at(198, 186, `<rect x="-148" y="-44" width="296" height="88" rx="14" fill="#fffdf6" stroke="${colour}" stroke-width="5"/>${text(left, 40, INK)}`)}${at(574, 186, `<rect x="-192" y="-44" width="384" height="88" rx="14" fill="${colour}"/>${text(right, 38, "#fff")}`)}${label(400, 314, note, "#fffdf6", colour, 40)}`,
		"drop-in",
	);

export const erSpelling: Picture = {
	label:
		"Bäckerei-Tafel: Schreibbesonderheiten bei manger, commencer, acheter und préférer bewahren den Laut",
	art: `<rect width="800" height="400" fill="#efe6d4"/>${at(112, 376, apple(), 1.1)}${at(696, 376, baguette(110), 0.9)}
	${when("0", `${label(400, 128, "manger · commencer", BLUE, "#fff", 40)}${label(400, 206, "acheter · préférer", TEAL, "#fff", 40)}${label(400, 294, "Tippe ein Verb an!", "#fffdf6", INK, 40)}`)}
	${spellCard("1", "manger", "nous mangeons", "e bewahrt weiches g vor o", TEAL)}
	${spellCard("2", "commencer", "nous commençons", "ç bewahrt weiches s vor o", BLUE)}
	${spellCard("3", "j’achète", "nous achetons", "è nur vor stummer Endung", RED)}
	${spellCard("4", "je préfère", "vous préférez", "é bleibt vor -ons / -ez", PURPLE)}`,
};

/* ---------- 3.4 f6-2-re: Platform waiting for the train ---------- */
export const rePlatform: Picture = {
	label:
		"Bahnsteig in Bayonne: Léa und Sam warten auf den Zug (attendre); die Tafel zeigt die -re-Endungen",
	art: `${outdoor("#8ecae6", "#f4f6e8", "#95c27c", "#cbbba0")}${at(610, 62, cloud(), 0.72)}${rails(348)}
	${at(126, 352, figure("lea", { mood: "happy", glance: 4 }), 0.92)}${at(246, 352, figure("sam", { mood: "happy", glance: 4 }), 0.92)}
	${at(356, 344, fastTrain(420, "#a8323a"))}
	${when("0", row(90, [["attendre", "0", BLUE], ["→", "", INK], ["Stamm attend-", "0", RED]]))}
	${when("1", row(90, [["je / tu", "1", BLUE], ["attends", "1", RED], ["-s", "1", GREEN]]), "drop-in")}
	${when("2", row(90, [["il / elle", "2", BLUE], ["attend", "2", RED], ["keine Endung", "2", PURPLE]]), "drop-in")}
	${when("3", row(90, [["nous attendons", "3", GREEN], ["vous attendez", "3", GREEN]]), "drop-in")}
	${when("4", row(90, [["ils / elles", "4", BLUE], ["attendent", "4", RED], ["(-ent stumm)", "4", PURPLE]]), "drop-in")}`,
};

/* ---------- 3.5 f6-2-aller-faire: Park for aller & faire ---------- */
export const parkActions: Picture = {
	label:
		"Stadtpark in Bayonne: Wegweiser für aller (au parc, à l’école) und Sportgeräte für faire (du sport, du vélo)",
	art: `${outdoor("#8ecae6", "#eef6e6", "#95c47c", "#74b264")}${sun(690, 58, 26)}${at(104, 326, tree("#4f9a55", 1.1))}${at(704, 332, tree("#5ea658", 0.92))}
	${when("1 2", glow(286, 268, 120, 110))}${when("3 4", glow(524, 276, 120, 108))}
	${at(266, 378, figure("lea", { mood: "happy", glance: 3 }), 0.94)}
	${at(496, 378, bike("#2f5f9e"), 0.82)}${at(602, 378, football, 1.1)}
	${when("0", label(400, 62, "aller (gehen) · faire (machen)", "#fffdf6", INK, 42))}
	${when("1", label(400, 62, "Je vais / On va au parc.", BLUE, "#fff", 42), "drop-in")}
	${when("2", label(400, 62, "Nous allons · Ils vont au parc.", BLUE, "#fff", 36), "drop-in")}
	${when("3", label(400, 62, "Je fais · Nous faisons du sport.", RED, "#fff", 36), "drop-in")}
	${when("4", label(400, 62, "Vous faites · Ils font du vélo.", RED, "#fff", 36), "drop-in")}`,
};
