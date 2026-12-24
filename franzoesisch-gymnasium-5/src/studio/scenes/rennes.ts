// Pictures of the seventh stop: a voice message, a shopping list, a poster,
// passing on information, and messages to different people.
import { figure, head, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, line, plate, PURPLE, RED, speech, widthOf } from "./ink";
import { at, type Picture, when } from "./picture";
import { basket, clock, indoor, outdoor, phone, sheet, text, tick, tree, waves } from "./props";
import { apple, banana, baguette, coin, orange, racket, tennisBall } from "./things";

/* ---------- a voice message and three notes ---------- */
const note = (y: number, topic: string, value: string): string =>
	`${line(topic, 456, y, "#6b5c48", 40)}<path d="M456 ${y + 14}H782" stroke="#cfc3a8" stroke-width="4"/>${when("2 3", line(value, 560, y, BLUE, 40), "drop-in")}${when("3", at(770, y - 12, tick(), 0.7), "drop-in")}`;
const earphones = `<path d="M-30-164C-34-206 34-206 30-164" fill="none" stroke="#33303c" stroke-width="8"/><rect x="-39" y="-170" width="15" height="26" rx="7" fill="#e9574b"/><rect x="24" y="-170" width="15" height="26" rx="7" fill="#e9574b"/>`;
export const voiceMessage: Picture = {
	label:
		"Links ein Telefon, aus dem eine Stimme kommt, in der Mitte Noé mit Kopfhörern, rechts ein Notizzettel mit Name, Alter und Ort",
	art: `${indoor("#dcebe9", "#b98f64")}${at(112, 372, phone(190, 316))}
	${when("0", `<circle cx="112" cy="190" r="56" fill="#c9d3dc"/>${at(112, 190, text("?", 76, "#54606f"))}`)}${when("1 2 3", `<circle cx="112" cy="190" r="56" fill="#fbe3bd"/>${at(112, 194, head("leo", "sing"), 1.3)}`, "drop-in")}
	${at(112, 300, `<path d="M-14-20L20 0-14 20Z" fill="${RED}"/>`)}${when("1 2 3", at(214, 190, waves(RED, 3), 1.2))}
	${at(350, 392, figure("noe", { mood: "happy", glance: -3, holds: earphones }), 1.08)}
	${when("0 1", speech(330, 50, "Qui parle ?", 14, 116), "drop-in")}${when("2", speech(330, 50, "Quel âge ? Où ?", 14, 116), "drop-in")}
	${at(618, 236, sheet(352, 260))}${note(170, "nom", "Léo")}${note(250, "âge", "neuf ans")}${note(330, "ville", "Toulouse")}`,
};

/* ---------- a list with two columns ---------- */
const FRUIT = [apple(), banana, orange];
const NAMES = ["pommes", "bananes", "oranges"];
const place = (i: number): [number, number] => [78 + (i % 2) * 92, i < 2 ? 292 : 232];
export const shoppingList: Picture = {
	label:
		"Links ein Korb mit den gewählten Früchten und einem Baguette, rechts eine Liste mit zwei Spalten: Produkt und Menge",
	art: `${indoor("#f2ead9", "#b98f64")}<path d="M0 330H440V350H0Z" fill="#c98a55"/><path d="M20 350V400M420 350V400" stroke="#99713a" stroke-width="18"/>
	${at(330, 318, baguette(150), 1, -14)}
	${[0, 1, 2].map((b) => when(`b${b}`, [0, 1, 2, 3].map((n) => when(["a0 a1 a2", "a0 a1 a2", "a1 a2", "a2"][n], at(...place(n), FRUIT[b], 1.2), "drop-in")).join(""))).join("")}
	${at(124, 330, `<g opacity=".96">${basket()}</g>`, 1.75)}
	${at(616, 200, sheet(344, 340))}<path d="M456 100H776M672 56V350" stroke="#cfc3a8" stroke-width="4"/>${line("produit", 462, 84, "#6b5c48", 40)}${line("1 2 3", 686, 84, "#6b5c48", 40)}
	${NAMES.map((name, b) => when(`b${b}`, line(name, 462, 164, INK, 42), "drop-in")).join("")}${[2, 3, 4].map((n, a) => when(`a${a}`, at(726, 150, text(String(n), 60, RED)), "drop-in")).join("")}
	${line("baguette", 462, 244, INK, 42)}${at(726, 230, text("1", 60, RED))}`,
};

/* ---------- a poster ---------- */
/** Where each piece of information is, for taps in the picture. */
export const POSTER = { quoi: [146, 226], jour: [286, 140], heure: [286, 212], lieu: [286, 284], prix: [592, 304] } as const;
const info = (id: string, y: number, value: string, colour: string): string =>
	`${when(id, `<rect x="318" y="${y - 32}" width="${widthOf(value, 42)}" height="64" rx="12" fill="${colour}"/>${line(value, 330, y + 15, "#fff", 42)}`)}${when(`!${id}`, line(value, 330, y + 15, INK, 42))}`;
export const clubPoster: Picture = {
	label:
		"Erfundenes Plakat eines Tennisclubs mit Schläger und Ball, Tag, Uhrzeit, Ort und Preis; rechts daneben steht Léo",
	art: `<rect width="800" height="400" fill="#b9a48c"/><path d="M0 366H800V400H0Z" fill="#8d8377"/><rect x="26" y="12" width="636" height="354" rx="8" fill="#fffdf6"/><path d="M26 20a8 8 0 0 1 8-8H654a8 8 0 0 1 8 8V92H26Z" fill="#2c7040"/>${at(344, 54, text("CLUB DE TENNIS", 56, "#fff"))}
	${when("quoi", `<circle cx="146" cy="226" r="96" fill="#fff2a8"/>`)}${at(106, 324, racket, 1.45)}${at(200, 306, tennisBall, 1.5)}
	<g transform="translate(286 140)"><rect x="-26" y="-26" width="52" height="54" rx="6" fill="#fffdf6" stroke="#8a7a62" stroke-width="4"/><path d="M-24-24H24V-8H-24Z" fill="#c43a49"/><path d="M-14 4h6M-3 4h6M8 4h6M-14 16h6" stroke="#8a7a62" stroke-width="6"/><circle cx="5" cy="16" r="6" fill="#c43a49"/></g>${at(286, 212, clock(3, 0, 27))}${at(286, 314, tree(), 0.29)}
	${info("jour", 140, "Samedi 6 juin", RED)}${info("heure", 212, "De 15 h à 16 h", PURPLE)}${info("lieu", 284, "Au parc", GREEN)}
	${when("prix", `<circle cx="592" cy="304" r="60" fill="#fff2a8"/>`)}${at(592, 304, coin("2 €"), 1.5)}
	${at(734, 396, figure("leo", { mood: "happy", glance: -4, left: [-46, -108, -60, -122] }), 0.9)}`,
};

/* ---------- passing on what the other person needs ---------- */
const ROWS: [string, number][] = [["samedi, 15 h", 92], ["au parc", 140], ["Entrée : 2 €", 188], ["1,50 €", 266], ["Sortie : à droite", 344]];
const passed = (look: string, rows: number[], asks: string, says: string): string =>
	when(
		look,
		`${rows.map((i) => `<rect x="20" y="${ROWS[i][1] - 24}" width="336" height="48" rx="10" fill="#fff2a8"/>`).join("")}${speech(666, 46, asks, 44, 128)}${speech(580, 134, says, -62, 72, "#d9efd9")}`,
		"drop-in",
	);
export const passItOn: Picture = {
	label:
		"Links französische Hinweise: eine Einladung, ein Preisschild und ein Ausgang; Lina gibt ihrem deutschen Freund Ben nur weiter, wonach er fragt",
	art: `${outdoor("#bfe6f5", "#f4f8ea", "#c4dfae", "#d8c9a8")}<rect x="12" y="14" width="352" height="204" rx="10" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><rect x="12" y="232" width="352" height="68" rx="10" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><rect x="12" y="314" width="352" height="60" rx="10" fill="#dff0e0" stroke="#2c7040" stroke-width="4"/>
	${passed("1", [0], "Wann?", "Samstag, 15 Uhr")}${passed("2", [1], "Wo?", "Im Park")}${passed("3", [2], "Eintritt?", "2 Euro")}${passed("4", [3], "Baguette?", "1 Euro 50")}${passed("5", [4], "Ausgang?", "Rechts")}
	${ROWS.map(([value, y], i) => line(value, i === 3 ? 206 : 28, y + 14, i === 4 ? GREEN : INK, 40)).join("")}${line("La fête", 28, 58, RED, 44)}${at(106, 280, baguette(140))}
	${at(518, 396, figure("lina", { mood: "happy", glance: 4 }), 1)}${at(710, 396, figure("ben", { mood: "happy", glance: -4 }), 1)}`,
};

/* ---------- the same news for two readers ---------- */
const reader = (look: string, who: Who, name: string, w: number): string =>
	when(
		look,
		`${at(664, 392, figure(who, { mood: "happy", glance: -4 }), 1.24)}${at(660, 48, plate(w, name, BLUE, "#fff", 42))}`,
		"drop-in",
	);
export const twoReaders: Picture = {
	label:
		"Großes Telefon mit einer kurzen Nachricht: Gruß, Neuigkeit, Abschied; rechts die Person, die sie bekommt",
	art: `${indoor("#dcebe9", "#b98f64")}${at(264, 466, phone(512, 456))}<rect x="20" y="30" width="488" height="352" rx="8" fill="#fffdf6"/>
	${when("a0", line("Salut, Zoé !", 36, 90, BLUE, 48), "drop-in")}${when("a1", line("Bonjour, Madame.", 36, 90, BLUE, 48), "drop-in")}
	${line("Le club commence", 36, 178, INK, 48)}${line("à seize heures.", 36, 238, INK, 48)}
	${when("b0", line("À bientôt !", 36, 328, PURPLE, 48), "drop-in")}${when("b1", line("Merci et au revoir.", 36, 328, PURPLE, 48), "drop-in")}
	${reader("a0", "zoe", "Zoé", 140)}${reader("a1", "martin", "Mme Martin", 272)}
	${when("a0+b0 a1+b1", at(558, 330, tick(), 1.6), "drop-in")}${when("a0+b1 a1+b0", at(558, 330, text("?", 84, BROWN)), "drop-in")}`,
};
