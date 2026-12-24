// Pictures of the last stop: a birthday and other days, a small poem, the
// vocabulary book, accents, and a poster of one's own.
import { figure } from "../people";
import { BLUE, GREEN, INK, label, line, plate, PURPLE, RED, speech } from "./ink";
import { at, type Picture, since, when } from "./picture";
import { book, catSitting, indoor, notebook, outdoor, pencil, table, text, tick, tile } from "./props";
import { cake, eiffel, football, gift, louvre } from "./things";

/* ---------- days to celebrate ---------- */
const bunting = `<path d="M0 26Q200 74 400 30T800 26" fill="none" stroke="#8a5a34" stroke-width="4"/>${[60, 150, 240, 330, 470, 560, 650, 740].map((x, i) => `<path d="M${x - 24} ${[44, 53, 51, 40, 24, 14, 12, 18][i]}h48l-24 42Z" fill="${["#e9574b", "#4f94bd", "#f2b632", "#4f9a55"][i % 4]}"/>`).join("")}`;
const firTree = `<rect x="-9" y="-24" width="18" height="24" fill="#7a4d2c"/><path d="M-62-20L0-96 62-20ZM-50-70L0-138 50-70ZM-36-116L0-172 36-116Z" fill="#3f8a4c"/>${[[-30, -32, RED], [26, -38, "#f2b632"], [-14, -76, "#4f94bd"], [20, -88, RED], [0, -122, "#f2b632"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join("")}<path d="M0-192l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1Z" fill="#ffc53d"/>`;
export const feastTable: Picture = {
	label:
		"Festtisch in Lille: je nach Fest ein Kuchen mit Geschenken, ein gemeinsames Essen neben einem Weihnachtsbaum oder zwei Kinder im Gespräch",
	art: `${indoor("#f7e7d6", "#b98f64")}
	${when("0 1", bunting)}
	${when("1", `${at(170, 392, figure("lina", { mood: "happy", glance: 4 }), 1.05)}${at(640, 392, figure("noe", { mood: "sing", glance: -4, left: [-46, -108, -60, -96] }), 1.05)}${at(400, 392, table(300, "#c98a55", 96))}${at(370, 298, cake(5), 1.1)}${at(500, 298, gift(), 0.9)}`, "drop-in")}
	${when("2", `${at(690, 392, firTree, 1.3)}${at(140, 392, figure("ines", { mood: "happy", glance: 4 }), 1)}${at(300, 392, figure("lina", { mood: "happy" }), 0.94)}${at(470, 392, figure("paul", { mood: "happy", glance: -4 }), 1.06)}${at(300, 396, table(440, "#c98a55", 92))}${[150, 300, 450].map((x) => at(x, 304, `<ellipse cy="-6" rx="42" ry="11" fill="#fff" stroke="#c9d3dc" stroke-width="4"/><ellipse cy="-14" rx="22" ry="11" fill="#d98a4a"/>`)).join("")}`, "drop-in")}
	${when("3", `${at(210, 392, figure("zoe", { mood: "happy", glance: 4 }), 1.14)}${at(590, 392, figure("leo", { mood: "happy", glance: -4 }), 1.1)}${speech(256, 52, "Tu aimes les fêtes ?", -46, 112)}${speech(640, 120, "Oui, et toi ?", -44, 60)}`, "drop-in")}
	${when("0", `${at(400, 392, table(300, "#c98a55", 96))}${at(400, 298, cake(3), 1.2)}`)}
	${when("1", at(400, 60, plate(530, "Joyeux anniversaire !", RED, "#fff", 44)), "drop-in")}${when("2", at(320, 60, plate(360, "Joyeux Noël !", GREEN, "#fff", 46)), "drop-in")}`,
};
const COUNT = Array.from({ length: 13 }, (_, i) => i);
/** The birthday table of the first round: candles k0…k12, presents g0…g3. */
export const birthday: Picture = {
	label:
		"Geburtstagskuchen mit so vielen Kerzen und Geschenken, wie eingestellt sind",
	art: `${indoor("#f7e7d6", "#b98f64")}${bunting}${at(400, 400, table(720, "#c98a55", 90))}<path d="M190 296V190H450V296Z" fill="#8a5636"/><path d="M190 190H450V226C430 250 410 214 385 232S340 252 320 234 275 214 252 232 206 248 190 226Z" fill="#fbe1e8"/><ellipse cx="320" cy="304" rx="160" ry="14" fill="#fff" stroke="#c9d3dc" stroke-width="4"/>
	${COUNT.map((n) => when(`k${n}`, `${Array.from({ length: n }, (_, i) => at(320 + (i - (n - 1) / 2) * 20, 190, `<path d="M0 0V-38" stroke="${["#4f94bd", "#e9574b"][i % 2]}" stroke-width="8"/><path d="M0-62C9-52 7-42 0-42S-9-52 0-62Z" fill="#ffc53d"/>`)).join("")}${at(320, 266, text(String(n), 52, "#fff"))}`)).join("")}
	${[0, 1, 2].map((n) => when([1, 2, 3].filter((k) => k > n).map((k) => `g${k}`).join(" "), at(540 + n * 88, 308, gift(["#4f94bd", "#4f9a55", "#8f5aa8"][n]), 1.1), "drop-in")).join("")}`,
};

/* ---------- a small poem on a stage ---------- */
const POEM = ["Bonjour, le chat.", "Le chat est là.", "Bonjour, les amis.", "On joue ici.", "Au revoir, le chat.", "À bientôt, les amis."];
const curtain = `<rect width="800" height="400" fill="#fbe9cf"/><path d="M0 330H800V400H0Z" fill="#a9713f"/><path d="M0 0H70C96 120 60 240 74 334H0ZM800 0H730C704 120 740 240 726 334H800Z" fill="#b23a48"/><path d="M26 0C40 120 14 240 26 334M774 0C760 120 786 240 774 334" stroke="#8f2c39" stroke-width="7" fill="none"/>`;
export const poemStage: Picture = {
	label:
		"Kleine Bühne mit Vorhang: Lina spricht einen Reim, zu jeder Zeile gehört eine Bewegung; Katze und Freunde kommen dazu",
	art: `${curtain}${POEM.map((words, i) => when(String(i + 1), label(400, 48, words, "#fffdf6", [BLUE, RED, BLUE, GREEN, PURPLE, PURPLE][i], 52), "drop-in")).join("")}
	${when("0", at(250, 390, figure("lina", { mood: "happy" }), 1.16))}${when("1 3 5 6", at(250, 390, figure("lina", { mood: "sing", glance: 3, right: [48, -118, 60, -164] }), 1.16))}${when("2", at(250, 390, figure("lina", { mood: "sing", glance: 4, right: [50, -112, 76, -106] }), 1.16))}${when("4", at(250, 390, figure("lina", { mood: "sing", right: [48, -88, 62, -62] }), 1.16))}
	${when("1 2 3 4", at(410, 390, catSitting(), 1.1))}${when("5", at(660, 390, `<g opacity=".7">${catSitting()}</g>`, 0.9))}
	${when("3 4 6", `${at(570, 390, figure("noe", { mood: "happy", glance: -3, left: [-46, -118, -58, -160] }), 1.06)}${at(676, 390, figure("zoe", { mood: "happy", glance: -3 }), 1.04)}`, "drop-in")}${when("4", at(340, 390, football, 1), "drop-in")}`,
};

/* ---------- a page of the vocabulary book ---------- */
/** Parts of the entry, for taps in the picture. */
export const ENTRY = { article: [70, 92], pluriel: [70, 172], phrase: [70, 262], dessin: [590, 156] } as const;
export const wordPage: Picture = {
	label:
		"Aufgeschlagenes Vokabelheft mit einem Eintrag: un livre, des livres, Je lis un livre, dazu eine kleine Zeichnung",
	art: `<rect width="800" height="400" fill="#c99a6a"/><path d="M0 330H800V400H0Z" fill="#b98352"/><path d="M400 34C300 14 140 14 40 34V366C140 346 300 346 400 366 500 346 660 346 760 366V34C660 14 500 14 400 34Z" fill="#fffdf6"/><path d="M400 34V366" stroke="#d8ccb4" stroke-width="6"/><g stroke="#cfe0ea" stroke-width="3"><path d="M60 122H372M60 202H372M60 292H372M430 122H740M430 202H740M430 292H740"/></g>
	${when("article", '<rect x="98" y="60" width="72" height="62" rx="10" fill="#cfe0f7"/>')}${line("un", 104, 108, BLUE, 52)}${line("livre", 184, 108, INK, 52)}
	${when("pluriel", '<rect x="98" y="140" width="100" height="62" rx="10" fill="#f7d9d2"/>')}${line("des", 104, 188, RED, 52)}${line("livres", 212, 188, INK, 52)}
	${when("phrase", '<rect x="98" y="230" width="294" height="62" rx="10" fill="#dff0e0"/>')}${line("Je lis un livre.", 104, 276, INK, 40)}
	${[92, 172, 262].map((y, i) => `<circle cx="70" cy="${y}" r="23" fill="${[BLUE, RED, GREEN][i]}"/>${at(70, y, text(String(i + 1), 40, "#fff"))}`).join("")}${when("dessin", '<circle cx="590" cy="160" r="104" fill="#fff2a8"/>')}${at(590, 214, book("#d9513f", 96, 122))}
	${at(520, 330, pencil(130), 1, -8)}${at(690, 292, notebook("#4d86b8", 0.8))}`,
};

/* ---------- accents on tiles ---------- */
const LETTERS = ["e", "é", "è", "ê"];
const accented = (x: number, y: number, slot: string, before: string[], after: string[], right: number, art: string): string => {
	const all = [...before, "", ...after];
	return `${all.map((letter, i) => (i === before.length ? LETTERS.map((e, n) => when(`${slot}${n}`, at(x + i * 74, y, tile(e, n === right ? "#c9ecc9" : "#ffd9a8", 70, 88)), "drop-in")).join("") : at(x + i * 74, y, tile(letter, "#fff3d6", 70, 88)))).join("")}${when(`${slot}${right}`, at(x + all.length * 74 + 24, y + 38, art), "drop-in")}`;
};
const smallSchool = `<path d="M-46 0V-50H46V0Z" fill="#f0d2a0"/><path d="M-56-46L0-84 56-46Z" fill="#a94f43"/><rect x="-11" y="-32" width="22" height="32" fill="#7a4d2c"/><path d="M-36-40h14v16h-14ZM22-40h14v16H22Z" fill="#8fc9de"/>`;
export const accentTiles: Picture = {
	label:
		"Drei Wörter aus Buchstabenplättchen: école, père und fête; das e trägt den eingestellten Akzent",
	art: `${indoor("#e2eef2", "#b98f64")}
	${accented(56, 66, "a", [], ["c", "o", "l", "e"], 1, smallSchool)}${accented(56, 176, "b", ["p"], ["r", "e"], 2, at(0, 6, figure("paul", { mood: "happy" }), 0.46))}${accented(56, 286, "c", ["f"], ["t", "e"], 3, gift())}
	${when("a1+b2+c3", `${at(640, 160, text("é è ê", 84, RED))}${at(640, 260, tick(), 2.4)}`, "drop-in")}${when("!a1 !b2 !c3", `${at(640, 160, text("´ ` ^", 100, RED))}`)}`,
};

/* ---------- a poster of one's own ---------- */
export const ownPoster: Picture = {
	label:
		"Plakat über Paris, das Schritt für Schritt entsteht: Titel, Bild, Satz, Plan und Quelle; daneben Lina und Noé",
	art: `${outdoor("#dcebe9", "#f4f8ea", "#cfe0b4", "#c9b99a")}<rect x="126" y="10" width="560" height="380" rx="6" fill="#000" opacity=".14"/><rect x="120" y="6" width="560" height="380" rx="6" fill="#fffdf6"/>
	${since(1, at(400, 40, text("Bonjour de Paris !", 52, BLUE)), "drop-in")}
	${since(2, `<rect x="140" y="74" width="520" height="144" fill="#bfe6f5"/><path d="M140 184C260 166 400 202 660 176V218H140Z" fill="#5aa9d6"/>${at(520, 204, eiffel(), 0.62)}${at(280, 198, louvre, 0.7)}`, "drop-in")}
	${since(3, line("Paris est sur la Seine.", 144, 262, INK, 42), "drop-in")}
	${since(4, line("Nous allons voir la tour.", 144, 312, PURPLE, 41), "drop-in")}
	${since(5, `<rect x="134" y="328" width="532" height="50" rx="8" fill="#dff0e0"/>${line("Source, date", 146, 367, GREEN, 41)}${at(630, 353, tick(), 0.9)}`, "drop-in")}
	${at(58, 396, figure("lina", { mood: "happy", glance: 4, right: [46, -110, 56, -132] }), 0.96)}${at(742, 396, figure("noe", { mood: "happy", glance: -4 }), 0.96)}`,
};
