// Stop 7, Nancy: two listening scenes (personal profile & shopping list),
// club poster reading, mediation bridge, and short digital message.
import { figure } from "../people";
import { BLUE, GREEN, glow, INK, label, laid, PURPLE, RED, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import {
	arrow,
	basket,
	catSitting,
	indoor,
	phone,
	pin,
	radio,
	sheet,
	text,
	waves,
} from "./props";
import { apple, baguette, banana, coin, tennisBall } from "./things";

/* ---------- 7.1 f6-2-ecouter-moi: Listening detective notepad ---------- */
export const listenProfile: Picture = {
	label:
		"Hörstation in Nancy: Radio mit Schallwellen und ein Notizblock, auf dem Name, Alter, Stadt und Haustier erscheinen",
	art: `${indoor("#e4edf0", "#b68e62")}
	${at(168, 304, radio(true), 1.15)}${at(252, 240, waves(TEAL, 3), 0.9)}
	${at(544, 204, sheet(384, 308, "", "#fffdf6"))}
	${when("0", `${at(544, 198, text("1× global", 46, TEAL))}${at(544, 266, text("2× Details", 42, BLUE))}`)}
	${when("1 2 3", laid([["Nom :", BLUE], ["Lina", INK]], 544, 114, 40), "drop-in")}
	${when("2 3", laid([["Âge :", BLUE], ["dix ans", INK]], 544, 178, 40), "drop-in")}
	${when("2 3", laid([["Ville :", BLUE], ["Lyon", INK]], 544, 242, 40), "drop-in")}
	${when("3", `${laid([["Chat :", RED], ["Minou", INK]], 502, 306, 40)}${at(704, 330, catSitting("#e39a4a", "#c27a2e"), 0.42)}`, "drop-in")}`,
};

/* ---------- 7.2 f6-2-ecouter-courses: Shopping list & market basket ---------- */
export const listenShop: Picture = {
	label:
		"Einkaufskorb und Hörnotiz: Baguette, zwei Äpfel und drei Bananen füllen sich beim Zuhören",
	art: `${indoor("#f2ead8", "#b38458")}
	${at(220, 344, basket(), 2.2)}
	${when("1 2 3", at(168, 250, baguette(110)), "drop-in")}
	${when("2 3", `${at(214, 258, apple("#d2423a"), 0.86)}${at(260, 258, apple("#5f9d4c"), 0.86)}`, "drop-in")}
	${when("3", `${at(162, 232, banana, 0.9)}${at(216, 224, banana, 0.9)}${at(270, 232, banana, 0.9)}`, "drop-in")}
	${at(574, 200, sheet(360, 304, "", "#fffdf6"))}
	${when("0", at(574, 200, text("Liste ?", 56, TEAL)))}
	${when("1 2 3", label(574, 118, "1 baguette", BLUE, "#fff", 40), "drop-in")}
	${when("2 3", label(574, 200, "2 pommes", RED, "#fff", 40), "drop-in")}
	${when("3", label(574, 282, "3 bananes", GREEN, "#fff", 40), "drop-in")}`,
};

/* ---------- 7.3 f6-2-affiche: Club poster with hotspots ---------- */
export const POSTER_SPOTS = {
	theme: [400, 108],
	when: [248, 218],
	where: [548, 218],
	price: [400, 310],
} as const;

export const clubPoster: Picture = {
	label:
		"Übungsplakat Club de Tennis: Thema mit Tennisball, Samstag 15 bis 16 Uhr, im Park und Preis 2 Euro",
	art: `<rect width="800" height="400" fill="#d9b282"/>
	${at(400, 200, sheet(640, 336, "", "#fffdf6"))}${at(400, 48, pin("#2f5f9e"))}
	${when("theme", glow(400, 108, 226, 40))}${when("when", glow(248, 218, 134, 42))}${when("where", glow(548, 218, 118, 42))}${when("price", glow(400, 310, 118, 42))}
	${at(164, 122, tennisBall, 1.35)}
	${at(430, 108, text("CLUB DE TENNIS", 46, BLUE))}
	${at(248, 198, text("Samedi 6 juin", 36, TEAL))}
	${at(248, 244, text("15 h – 16 h", 36, TEAL))}
	${at(548, 218, text("Au parc", 42, GREEN))}
	${at(400, 310, text("Prix : 2 €", 44, RED))}`,
};

/* ---------- 7.4 f6-2-mediation: Two-way mediation at the festival ---------- */
export const mediationScene: Picture = {
	label:
		"Sprachmittlung am Schulfest: französische Schilder (Baguette 1,50 €, Entrée 2 €, Sortie rechts) werden sinngemäß auf Deutsch erklärt",
	art: `<rect width="800" height="400" fill="#e6eff2"/>
	${at(118, 386, figure("lea", { mood: "happy", glance: 4 }), 0.94)}
	${at(682, 386, figure("ben", { mood: "happy", glance: -4 }), 0.94)}
	<rect x="202" y="42" width="396" height="202" rx="14" fill="#fffdf6" stroke="#1f7050" stroke-width="5"/>
	${at(400, 92, text("Baguette : 1,50 €", 36, INK))}
	${at(400, 148, text("Fête : 2 €", 36, BLUE))}
	${at(400, 204, text("Sortie : à droite →", 36, RED))}
	${when("1", `${arrow(254, 296, 546, 296, GREEN, 8)}${label(400, 336, "Das Fest kostet 2 €.", GREEN, "#fff", 38)}`, "drop-in")}
	${when("2", `${arrow(254, 296, 546, 296, BLUE, 8)}${label(400, 336, "Ein Baguette: 1,50 €.", BLUE, "#fff", 38)}`, "drop-in")}
	${when("3", `${arrow(254, 296, 546, 296, PURPLE, 8)}${label(400, 336, "Ausgang ist rechts.", PURPLE, "#fff", 38)}`, "drop-in")}
	${when("0", at(400, 314, coin("2 €")))}`,
};

/* ---------- 7.5 f6-2-message: Short message on a smartphone ---------- */
export const messagePhone: Picture = {
	label:
		"Kurznachricht auf dem Handy: Anrede Salut Lina, Treffpunkt Samstag 15 Uhr im Park und Gruß À bientôt Noé",
	art: `<rect width="800" height="400" fill="#e4f0ea"/>
	${at(236, 382, phone(276, 350, ""))}
	${at(236, 112, label(0, 0, "Salut, Lina !", BLUE, "#fff", 36))}
	${at(236, 198, label(0, 0, "Samedi, 15 h", TEAL, "#fff", 36))}
	${at(236, 266, label(0, 0, "au parc", GREEN, "#fff", 36))}
	${at(236, 332, label(0, 0, "À bientôt ! Noé", PURPLE, "#fff", 36))}
	${when("0", label(584, 196, "Tippe ein Teil an!", "#fffdf6", INK, 36))}
	${when("1", `${label(584, 146, "1. Anrede", BLUE, "#fff", 42)}${label(584, 232, "Freundin: Salut !", "#fffdf6", BLUE, 40)}`, "drop-in")}
	${when("2", `${label(584, 146, "2. Termin", TEAL, "#fff", 42)}${label(584, 232, "Tag · Uhrzeit · Ort", "#fffdf6", TEAL, 40)}`, "drop-in")}
	${when("3", `${label(584, 146, "3. Abschluss", PURPLE, "#fff", 42)}${label(584, 232, "Gruß + Name", "#fffdf6", PURPLE, 40)}`, "drop-in")}`,
};
