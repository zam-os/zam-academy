// Pictures of the fourth stop: the melody of questions, quel and its forms,
// the clamp ne … pas, two kinds of objects, and a polite wish in the shop.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, laid, PURPLE, RED, speech } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { book, catSitting, clock, cross, heart, indoor, outdoor, shelf, text } from "./props";
import { calendar, football } from "./things";

const square = `${outdoor("#a9dbef", "#fbeee6", "#e2b7a2", "#e6cdb4")}<path d="M0 214H800V300H0Z" fill="#d98a72"/><path d="${Array.from({ length: 10 }, (_, i) => `M${14 + i * 80} 300V256a26 26 0 0 1 52 0V300Z`).join("")}" fill="#a85a47"/><path d="M0 214H800" stroke="#f0c9b8" stroke-width="9"/><path d="M0 300H800V400H0Z" fill="#e9d3b8"/>`;

/* ---------- the melody of a question ---------- */
const melody = (d: string, colour: string, ex: number, ey: number, up: boolean): string =>
	`<path class="way" d="${d}" pathLength="100" fill="none" stroke="${colour}" stroke-width="10" stroke-linecap="round"/><path d="M${ex - 20} ${ey + (up ? 6 : -20)}L${ex} ${ey} ${ex + (up ? 4 : -22)} ${ey + (up ? 24 : 4)}" fill="none" stroke="${colour}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
const asked = (look: string, words: string, answer: string, curve: string): string =>
	when(
		look,
		`<rect x="20" y="14" width="760" height="136" rx="18" fill="#fffdf6" opacity=".95"/>${curve}${at(400, 116, text(words, 46))}${answer ? speech(450, 232, answer, 118, 20, "#fffdf6", 44) : ""}`,
		"drop-in",
	);
export const questionMelody: Picture = {
	label:
		"Platz in Toulouse: Zoé spricht mit Noé; über ihrem Satz zeigt eine Linie, ob die Stimme sinkt oder steigt, und Noé antwortet passend",
	art: `${square}${at(190, 394, figure("zoe", { mood: "happy", glance: 4, right: [46, -110, 60, -128] }), 1.08)}${at(610, 394, figure("noe", { mood: "happy", glance: -4 }), 1.08)}
	${asked("1", "Tu habites à Lyon.", "", melody("M200 56H470L590 82", BLUE, 590, 82, false))}
	${asked("2", "Tu habites à Lyon ?", "Oui !", melody("M200 76H470L590 34", RED, 590, 34, true))}
	${asked("3", "Est-ce que tu habites à Lyon ?", "Oui !", melody("M110 76H540L680 36", RED, 680, 36, true))}
	${asked("4", "Où est-ce que tu habites ?", "À Lyon !", melody("M130 34L230 60H540L660 70", PURPLE, 660, 70, false))}`,
};

/* ---------- quel follows its noun ---------- */
const tongue = (x: number, y: number, word: string, colour: string): string =>
	`<g transform="translate(${x} ${y})"><rect x="-96" y="-32" width="192" height="64" rx="24" fill="${colour}"/><path d="M-20 26L-34 58 10 28Z" fill="${colour}"/>${text(word, 40, "#fff")}</g>`;
const plug = (look: string, ending: string, noun: string, colour: string, art: string): string =>
	when(
		look,
		`${art}${ending ? at(306, 122, `<rect x="-58" y="-52" width="116" height="104" rx="14" fill="${colour}"/>${text(ending, 64, "#fff")}`) : ""}${at(300, 306, text(noun, 70, colour))}`,
		"drop-in",
	);
export const quelForms: Picture = {
	label:
		"An den Baustein quel wird die Endung gesteckt, die zum gewählten Nomen passt; rechts ist das Nomen zu sehen",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M0 352H800V400H0Z" fill="#e6b9a4"/><rect x="60" y="70" width="190" height="104" rx="14" fill="#33466f"/>${at(155, 122, text("quel", 72, "#fff"))}<rect x="60" y="250" width="480" height="8" rx="4" fill="#d98a72"/>
	${when("0", at(640, 210, text("?", 220, "#d98a72")))}
	${plug("1", "", "jour", BLUE, at(566, 122, `<g transform="scale(1.2)">${calendar("mai", "12")}</g>`))}${plug("2", "le", "heure", RED, at(656, 216, clock(10, 0, 100)))}${plug("3", "s", "livres", BLUE, `${at(590, 350, book("#d9513f", 70, 130))}${at(670, 350, book("#3c8d8a", 64, 160))}${at(744, 350, book("#f2b632", 60, 116))}`)}${plug("4", "les", "langues", RED, `${tongue(640, 110, "Bonjour", BLUE)}${tongue(694, 208, "Hello", GREEN)}${tongue(650, 306, "Hallo", BROWN)}`)}`,
};

/* ---------- ne and pas hold the verb ---------- */
/** The verb in square brackets, the two parts of the clamp. */
const bracket = (x: number, half: number): string =>
	`<path d="M${x - half + 14} 62H${x - half - 6}V160H${x - half + 14}M${x + half - 14} 62H${x + half + 6}V160H${x + half - 14}" fill="none" stroke="#a8323a" stroke-width="11" stroke-linejoin="round"/>`;
const denied = (v: number, yes: string[], no: string[], art: string): string =>
	when(
		`v${v}`,
		`${when("n0", laid(yes.map((w, i) => [w, i === 1 ? BLUE : INK]), 400, 112, 60))}${when("n1", laid(no.map((w, i) => [w, i === 2 ? BLUE : i === 1 || i === 3 ? RED : INK]), 400, 112, 56, (i, x, half) => (i === 2 ? bracket(x, half) : "")), "drop-in")}${art}`,
	);
export const negationClamp: Picture = {
	label:
		"Satzkarten auf einer Bühne: Bei der Verneinung schließt sich eine rote Klammer aus ne und pas um das Verb, der Gegenstand wird durchgestrichen",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M0 330H800V400H0Z" fill="#d8a58e"/><rect x="30" y="34" width="740" height="196" rx="18" fill="#fffdf6"/>
	${at(150, 398, figure("noe", { mood: "happy" }), 0.76)}
	${denied(0, ["Je", "parle"], ["Je", "ne", "parle", "pas"], `${when("n0", speech(330, 288, "bla bla", -120, 6, "#fff", 42))}${when("n1", `${speech(330, 288, "bla bla", -120, 6, "#fff", 42)}${at(330, 288, cross(RED, 3.4))}`)}`)}
	${denied(1, ["J’", "aime", "le foot"], ["Je", "n’", "aime", "pas", "le foot"], `${at(560, 396, football, 2)}${when("n0", at(660, 316, heart(1.7)))}${when("n1", at(660, 316, cross(RED, 2.6)))}`)}
	${denied(2, ["J’", "ai", "un chat"], ["Je", "n’", "ai", "pas", "de chat"], `${when("n0", at(560, 394, catSitting(), 1.2))}${when("n1", `<g opacity=".25">${at(560, 394, catSitting(), 1.2)}</g>${at(560, 350, cross(RED, 3.6))}`)}`)}`,
};

/* ---------- with and without a bridge ---------- */
const bridge = (x1: number, x2: number, y: number): string =>
	`<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y - 60} ${x2} ${y}" fill="none" stroke="${RED}" stroke-width="13" stroke-linecap="round"/>${at((x1 + x2) / 2, y - 32, `<circle r="32" fill="${RED}"/>${text("à", 46, "#fff")}`)}`;
export const twoObjects: Picture = {
	label:
		"Noé links, Lina rechts: Das Buch schließt direkt an das Verb an, zu Lina führt eine Brücke mit dem Wort à; am Ende wandert das Buch zu ihr",
	art: `${square}${at(170, 394, figure("noe", { mood: "happy", glance: 4, right: [48, -108, 62, -92] }), 1.08)}${at(650, 394, figure("lina", { mood: "happy", glance: -4, left: [-48, -108, -62, -92] }), 1.08)}
	${when("0 1 3", move("0:250,304 3:566,304", book("#d9513f", 62, 80)))}
	${when("1", `${at(400, 60, `<rect x="-250" y="-42" width="500" height="84" rx="14" fill="#fffdf6"/>`)}${laid([["Je lis"], ["un livre", BLUE]], 400, 58, 52, (i, x, half) => (i ? `<path d="M${x - half + 12} 90h${2 * half - 24}" stroke="${BLUE}" stroke-width="7"/>` : ""))}`, "drop-in")}
	${when("2", `<rect x="150" y="18" width="500" height="84" rx="14" fill="#fffdf6"/>${laid([["Je parle"], ["à Lina", RED]], 400, 62, 52)}${bridge(262, 560, 226)}`, "drop-in")}
	${when("3", `<rect x="50" y="18" width="700" height="84" rx="14" fill="#fffdf6"/>${laid([["Je donne"], ["un livre", BLUE], ["à Lina", RED]], 400, 62, 52)}${bridge(262, 560, 226)}`, "drop-in")}`,
};

/* ---------- a wish, polite or not ---------- */
const mood = (looks: string, face: "happy" | "worried" | "think"): string =>
	when(looks, at(560, 320, figure("petit", { mood: face, glance: -4 }), 1.06));
export const politeShop: Picture = {
	label:
		"Buchladen in Toulouse: Lina bittet um ein Buch; das Gesicht der Verkäuferin und die Anzeige für Höflichkeit folgen ihren Worten",
	art: `${indoor("#fbeee6", "#c58f63")}${at(690, 312, shelf(190, 250, 3, 9))}${at(400, 312, shelf(170, 250, 3, 4))}
	${at(150, 394, figure("lina", { mood: "happy", glance: 4, right: [46, -110, 60, -124] }), 1.06)}
	${mood("a0+b0", "worried")}${mood("a1+b0 a0+b1", "think")}${mood("a1+b1", "happy")}<path d="M400 306H740V394H400Z" fill="#a85a47"/><path d="M390 296H750V312H390Z" fill="#e6b9a4"/>
	${when("a1+b1", at(460, 298, book("#d9513f", 70, 92)), "drop-in")}
	${when("a0+b0", speech(214, 70, "Je veux un livre !", -46, 116), "drop-in")}${when("a1+b0", speech(236, 70, "Je voudrais un livre !", -68, 116), "drop-in")}
	${when("a0+b1", `${speech(236, 60, "Je veux un livre,", -68, 126)}${label(236, 124, "s’il vous plaît.", "#fffdf6", INK, 42)}`, "drop-in")}${when("a1+b1", `${speech(252, 60, "Je voudrais un livre,", -84, 126)}${label(252, 124, "s’il vous plaît.", "#fffdf6", INK, 42)}`, "drop-in")}
	${at(752, 60, `<rect x="-24" y="-34" width="48" height="196" rx="24" fill="#fffdf6" stroke="#8a5a34" stroke-width="5"/>${when("a0+b0", '<circle cy="138" r="17" fill="#d2423a"/>')}${when("a1+b0 a0+b1", '<rect x="-15" y="60" width="30" height="96" rx="15" fill="#f2b632"/>')}${when("a1+b1", '<rect x="-15" y="-24" width="30" height="180" rx="15" fill="#4f9a55"/>')}`)}`,
};
