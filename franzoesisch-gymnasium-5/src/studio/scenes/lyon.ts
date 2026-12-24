// Pictures of the second stop: the article machine, the family portrait, the
// birthday table, the house with the cat, and the invented form.
import { figure } from "../people";
import { MONTHS } from "../tools";
import { BLUE, glow, INK, label, line, PURPLE, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { book, catSitting, cloud, dog, indoor, outdoor, pane, shine, table, text, tree } from "./props";
import { calendar, gift } from "./things";

/* ---------- one thing or several, any one or exactly this one ---------- */
const school = `<path d="M-84 0V-86H84V0Z" fill="#f0d2a0"/><path d="M-98-82L0-150 98-82Z" fill="#a94f43"/><circle cy="-104" r="17" fill="#fff8e6" stroke="#5c4632" stroke-width="5"/><path d="M0-104V-115M0-104H8" stroke="#2c2435" stroke-width="4" stroke-linecap="round"/><path d="M-17 0V-46H17V0Z" fill="#7a3d35"/><path d="M-66-62h30v30h-30ZM36-62h30v30H36Z" fill="#bfe1e8" stroke="#fff6e3" stroke-width="5"/>`;
const things = [
	at(0, 0, book("#d9513f", 92, 118)),
	table(210, "#c98a55", 116),
	school,
];
const beam = (x: number, w: number): string =>
	`<path d="M${x - 40} 0H${x + 40}L${x + w / 2} 336H${x - w / 2}Z" fill="#fff2a8" opacity=".75"/><ellipse cx="${x}" cy="336" rx="${w / 2}" ry="22" fill="#fff2a8"/>`;
export const articleStage: Picture = {
	label:
		"Bühne: Je nach Einstellung steht dort ein Gegenstand oder drei; ein Scheinwerfer leuchtet, wenn genau dieser Gegenstand gemeint ist",
	art: `<rect width="800" height="400" fill="#33415c"/><path d="M0 0H70C60 120 60 250 34 330H0ZM800 0H730C740 120 740 250 766 330H800Z" fill="#a8323a"/><path d="M0 0H800V34C740 60 700 20 640 40S540 60 480 40 360 20 300 42 160 60 100 38 40 40 0 50Z" fill="#c43a49"/><path d="M0 322H800V400H0Z" fill="#a9713f"/><path d="M0 322H800" stroke="#7a4d2c" stroke-width="7"/>
	${when("b1+a0", beam(400, 300))}${when("b1+a1", `${beam(170, 220)}${beam(400, 220)}${beam(630, 220)}`)}
	${things.map((thing, i) => when(`c${i}+a0`, at(400, 336, thing, i === 1 ? 1.25 : 1.45), "drop-in")).join("")}
	${things.map((thing, i) => when(`c${i}+a1`, [170, 400, 630].map((x) => at(x, 336, thing, i === 1 ? 0.95 : 1)).join(""), "drop-in")).join("")}`,
};

/* ---------- the family ---------- */
/** Where everyone is, for taps in the picture. */
export const FAMILY = { paul: [250, 250], ines: [370, 250], leo: [500, 292], minou: [610, 330], zoe: [712, 262] } as const;
const ring = (x: number, y: number, rx: number, ry: number): string => glow(x, y, rx, ry);
export const familyRoom: Picture = {
	label:
		"Wohnzimmer in Lyon: Lina zeigt ihre Familie, von links Vater Paul, Mutter Inès, der kleine Bruder Léo, die Katze Minou und die Freundin Zoé",
	art: `${indoor("#f6dfc0", "#b98555")}${at(40, 60, pane(150, 120, "#bfe3f2"))}<rect x="300" y="52" width="210" height="96" rx="8" fill="#fffdf6" stroke="#8a5a34" stroke-width="8"/>${at(405, 100, text("Lyon", 46, "#8a4b1f"))}
	${when("1 3", ring(250, 270, 66, 122))}${when("2 3", ring(370, 270, 66, 122))}${when("4", ring(500, 310, 62, 92))}${when("5", ring(612, 346, 70, 62))}${when("6", ring(712, 280, 62, 116))}
	${at(104, 394, figure("lina", { mood: "happy", glance: 4, right: [46, -110, 70, -112] }))}
	${at(250, 394, figure("paul", { mood: "happy" }), 1.12)}${at(370, 394, figure("ines", { mood: "happy" }), 1.06)}${at(500, 394, figure("leo", { mood: "happy" }), 0.76)}${at(610, 392, catSitting(), 0.94)}${at(712, 394, figure("zoe", { mood: "happy", glance: -4, left: [-44, -112, -56, -140] }), 0.96)}`,
};

/* ---------- animals and presents ---------- */
export const birthdayTable: Picture = {
	label:
		"Geburtstag bei Lina: links Tiere, rechts Geschenke; aus einem Tier werden zwei, aus einem Geschenk mehrere",
	art: `${indoor("#fbe6d0", "#b98555")}<path d="M0 40Q200 100 400 44T800 40" fill="none" stroke="#8a4b1f" stroke-width="4"/>${[70, 170, 280, 390, 500, 620, 730].map((x, i) => `<path d="M${x - 18} ${58 + (i % 2) * 12}h36l-18 34Z" fill="${["#e9574b", "#f2b632", "#4f94bd"][i % 3]}"/>`).join("")}
	${at(400, 392, figure("lina", { mood: "happy", left: [-48, -120, -58, -150], right: [48, -120, 58, -150] }))}
	${when("a0", at(180, 392, dog(), 1.2), "drop-in")}${when("a1", `${at(116, 392, dog(), 1.1)}${at(276, 392, catSitting(), 1)}`, "drop-in")}
	${at(630, 396, table(300, "#c98a55", 96))}
	${when("b0", at(630, 300, gift(), 1.2), "drop-in")}${when("b1", `${at(540, 300, gift("#4f94bd"))}${at(628, 300, gift("#8f5aa8", "#ffd166"), 1.2)}${at(716, 300, gift("#4f9a55", "#fff2c4"))}`, "drop-in")}
	${when("a0", label(180, 196, "un animal", "#fffdf6", INK, 42))}${when("a1", label(190, 196, "deux animaux", BLUE, "#fff", 42))}
	${when("b0", label(630, 172, "un cadeau", "#fffdf6", INK, 42))}${when("b1", label(630, 172, "des cadeaux", PURPLE, "#fff", 42))}`,
};

/* ---------- the house and the cat ---------- */
/** Places of the cat, for taps in the picture. */
export const CAT = { devant: [330, 350], derriere: [150, 258], sur: [250, 92], dans: [250, 240], droite: [640, 330] } as const;
export const houseAndCat: Picture = {
	label:
		"Links ein Haus mit Garten, rechts ein Park mit Bäumen und Bank; die Katze Minou sitzt je nach Wort vor, hinter, auf oder in dem Haus oder rechts im Park",
	art: `${outdoor("#a9dbef", "#f4f8ea", "#b8d8a0", "#86bf72")}${at(470, 56, cloud(), 0.7)}
	${when("2", at(136, 312, catSitting(), 0.92), "drop-in")}
	<path d="M170 172H350V324H170Z" fill="#f3d3a0"/><path d="M142 178L260 88 378 178Z" fill="#b8503f"/><path d="M190 214h54v54h-54Z" fill="#6f9fb5" stroke="#fff6e3" stroke-width="7"/><path d="M282 220h48V324h-48Z" fill="#7a4d2c"/><circle cx="321" cy="276" r="5" fill="#f0c64a"/>
	${when("4", `<path d="M194 218h46v46h-46Z" fill="#ffe9a8"/>${at(217, 266, catSitting(), 0.56)}`, "drop-in")}
	${when("3", at(262, 104, catSitting(), 0.7), "drop-in")}
	<path d="M30 330H130M44 306V346M70 306V346M96 306V346M122 306V346M30 316H130" stroke="#fff8ec" stroke-width="8" stroke-linecap="round"/>
	${at(590, 332, tree())}${at(730, 338, tree("#4f9a5a"))}<path d="M600 360H700M612 360V382M688 360V382M600 336H700" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/>
	${when("0", `${at(470, 386, catSitting(), 0.8)}${at(530, 318, text("?", 72, PURPLE))}`)}${when("1", at(330, 390, catSitting(), 0.96), "drop-in")}${when("5", at(650, 356, catSitting(), 0.8), "drop-in")}
	${when("6", `${label(260, 48, "à gauche", BLUE, "#fff", 42)}${label(652, 48, "à droite", RED, "#fff", 42)}<path d="M400 20V396" stroke="#33415c" stroke-width="5" stroke-dasharray="14 12"/>`)}
	${when("7", `${label(596, 80, "au parc", RED, "#fff", 42)}<path d="M380 380C450 350 500 350 560 372" fill="none" stroke="${RED}" stroke-width="9" stroke-dasharray="18 12"/>${at(470, 392, figure("noe", { mood: "happy", glance: 4 }), 0.72)}`)}`,
};

/* ---------- the invented form ---------- */
const field = (y: number, name: string, value: string): string =>
	`${line(name, 60, y, "#5c4632", 40)}<path d="M262 ${y + 10}H520" stroke="#b9a988" stroke-width="3"/>${line(value, 268, y, BLUE, 40)}`;
export const formAndCalendar: Picture = {
	label:
		"Links ein ausgedachtes Formular für Noé mit Vorname, Name und Geburtstag, rechts ein Kalenderblatt, das dem eingestellten Datum folgt",
	art: `<rect width="800" height="400" fill="#c98f5a"/><path d="M0 130H800M0 268H800" stroke="#a9713f" stroke-width="5" opacity=".5"/><rect x="34" y="26" width="506" height="348" rx="8" fill="#000" opacity=".15"/><rect x="28" y="18" width="506" height="348" rx="8" fill="#fffdf6"/>${at(281, 62, text("Club de foot", 46, RED))}<path d="M60 92H502" stroke="#cfc3a8" stroke-width="4"/>
	${field(150, "Prénom :", "Noé")}${field(220, "Nom :", "Martin")}${line("Né le :", 60, 290, "#5c4632", 40)}<path d="M200 300H520" stroke="#b9a988" stroke-width="3"/>
	${Array.from({ length: 31 }, (_, i) => when(`d${i}`, `<text x="264" y="290" text-anchor="end" font-size="40" font-weight="700" fill="${BLUE}">${i ? i + 1 : "1er"}</text>`)).join("")}
	${MONTHS.map((month, i) => when(`m${i}`, line(month, 278, 290, BLUE, 40))).join("")}
	${at(568, 86, `<g transform="scale(1.34)">${calendar("", "")}</g>`)}
	${Array.from({ length: 31 }, (_, i) => when(`d${i}`, at(669, 235, text(String(i + 1), 100)))).join("")}
	${MONTHS.map((month, i) => when(`m${i}`, at(669, 123, text(month, 36, "#fff")))).join("")}
	${when("d0+m5", `${at(669, 52, shine(44))}`)}`,
};
