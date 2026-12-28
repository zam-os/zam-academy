// Pictures of the room "Flaschenpost-Kajüte" (Schreiben).
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	arrow,
	board,
	book,
	bubble,
	clock,
	cloud,
	cross,
	door,
	envelope,
	heart,
	indoor,
	lines,
	openBook,
	outdoor,
	pencil,
	sheet,
	table,
	text,
	thought,
	tick,
	tree,

} from "./props";

/* ---------- Schreibplan: die Ideenwand ---------- */
const idea = (x: number, y: number, w: number, word: string, colour = "#fff3cf") =>
	at(x, y, sheet(w, 62, text(word, 36), colour));
const strings = '<path d="M320 190L115 84M320 190L320 60M320 190L530 84M320 190L100 300M320 190L320 326M320 190L525 300" stroke="#7a5b45" stroke-width="5"/>';
const topic = `<ellipse cx="320" cy="190" rx="140" ry="44" fill="#2f6db5"/>${at(320, 190, text("Tauschtisch", 38, "#fff"))}`;
export const ideaWall: Picture = {
	label: "Juna steht vor einer Ideenwand zum Thema Tauschtisch",
	art: `${indoor("#dcebea", "#a9744a")}${at(320, 194, board(640, 370))}
	${at(724, 388, `${when("0 1", figure("juna", { mood: "think", glance: -5 }))}${when("2 3", figure("juna", { mood: "happy", glance: -5, left: [-46, -112, -66, -138] }))}`)}
	${when("0 1 2", `${when("1 2", strings)}${topic}`)}
	${when("1 2", `${idea(115, 84, 160, "Freitag")}${idea(320, 62, 226, "gutes Buch")}${idea(530, 84, 150, "Marke")}${idea(100, 300, 130, "Blau")}${idea(320, 326, 230, "neues Buch")}${idea(525, 300, 150, "Traum")}`, "drop-in")}
	${when("2", `${at(100, 300, cross("#c2452f", 2.2))}${at(525, 300, cross("#c2452f", 2.2))}`, "drop-in")}
	${when("3", `${idea(320, 66, 240, "Freitag", "#d9e8f6")}${idea(180, 146, 280, "1 gutes Buch")}${idea(290, 230, 220, "2 Marke")}${idea(420, 314, 280, "3 neues Buch")}${arrow(334, 146, 380, 194, "#24693a", 9)}${arrow(414, 230, 480, 274, "#24693a", 9)}`, "drop-in")}`,
};

/* ---------- Schreibziele: Wind auf dem Schulhof ---------- */
const placard = (word = "Fest") =>
	`<path d="M0 0V-96" stroke="#7d5638" stroke-width="11" stroke-linecap="round"/>${at(0, -122, sheet(118, 74, text(word, 44, "#c2452f"), "#f0d9ae"))}`;
const gust = '<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"><path d="M230 130C320 96 380 170 470 128"/><path d="M250 186C340 160 400 220 520 180"/></g>';
export const windyYard: Picture = {
	label: "Ein Schulhof mit Pappschildern, über dem Zaun zieht Wind auf",
	art: `${outdoor("#a9cfe0", "#eef4e2", "#a3d08c", "#c9bfa6")}${at(70, 316, tree("#6aa65a", 0.9))}<path d="M0 300H800M40 270V326M120 270V326M200 270V326M280 270V326M360 270V326M440 270V326M520 270V326" stroke="#9a7a58" stroke-width="8" stroke-linecap="round"/>
	${when("0", `${at(300, 366, placard())}${at(460, 366, placard())}${at(660, 90, cloud("#e8eef4"))}${at(650, 384, figure("nuri", { mood: "think", glance: -4 }))}`)}
	${when("1", `${at(150, 112, cloud("#dfe8f2"), 1.9)}<circle cx="136" cy="96" r="7" fill="#33415c"/><circle cx="182" cy="96" r="7" fill="#33415c"/><path d="M122 80l22 6M196 80l-22 6" stroke="#33415c" stroke-width="6" stroke-linecap="round"/><ellipse cx="164" cy="128" rx="15" ry="12" fill="#33415c"/>${gust}${at(590, 190, placard(), 1, 38)}${at(430, 300, placard(), 1, -28)}${at(700, 388, figure("nuri", { mood: "worried", glance: -5, left: [-44, -120, -64, -156] }))}`, "drop-in")}
	${when("2", `${at(690, 372, door("#5b7f9e", true), 1.15)}${at(690, 104, sheet(150, 62, text("Aula", 42)))}${at(470, 388, figure("nuri", { mood: "happy", glance: 5, right: [44, -100, 62, -112], holds: at(74, -60, placard(), 0.8, 12) }))}${at(230, 110, clock(11, 0, 62))}`, "drop-in")}
	${when("3", `${at(300, 86, bubble(520, 104, 210, 104, `${at(0, -24, text("Nehmt Holz, weil", 40))}${at(0, 24, text("Pappe davonfliegt!", 40))}`))}${at(590, 388, figure("nuri", { mood: "sing", glance: -4, left: [-46, -112, -70, -130] }))}${at(420, 372, placard())}`, "drop-in")}`,
};

/* ---------- Erzählung: die Uhr, die stehen geblieben ist ---------- */
const drum = '<path d="M-52-34V20C-52 44 52 44 52 20V-34Z" fill="#c2452f"/><ellipse cy="-34" rx="52" ry="17" fill="#fff3da" stroke="#e8c48a" stroke-width="5"/><path d="M-52-20L-30 34 0-16 30 36 52-20" fill="none" stroke="#ffd166" stroke-width="5"/><path d="M-60-92L-16-42M62-94L18-42" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/>';
const runner = (fast: boolean) =>
	figure("juna", {
		mood: "worried",
		glance: 5,
		...(fast
			? { left: [-46, -84, -66, -110] as [number, number, number, number], right: [48, -96, 66, -122] as [number, number, number, number] }
			: { right: [42, -92, 34, -112] as [number, number, number, number], holds: at(34, -120, envelope(56)) }),
	});
export const stoppedClock: Picture = {
	label: "Ein alter Schulflur mit einer Uhr, deren Zeiger stillstehen",
	art: `${indoor("#d9cbb0", "#7a5436", "#5c3d26")}<path d="M0 210H800" stroke="#b9a47e" stroke-width="7"/>${at(690, 312, door("#6b8a5a"), 1)}
	${at(470, 116, clock(4, 50, 74))}<path d="M400 60Q430 84 418 128M404 58Q452 66 470 44M414 92Q438 78 446 52" fill="none" stroke="#fff" stroke-width="3.500" opacity=".85"/>${at(470, 236, sheet(190, 58, text("steht still", 36, "#7a3d1e")))}
	${when("a0", at(170, 388, runner(false)))}
	${when("a1", `${at(250, 388, runner(true), 1, 9)}<path d="M40 250H130M20 300H126M50 350H150" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/>${at(346, 258, envelope(56), 1, 14)}`)}
	${when("b0", at(120, 90, text("poch", 42, "#7a3d1e")))}
	${when("b1", `${at(110, 118, drum)}${at(290, 64, text("BUMM!", 46, "#c2452f"))}${at(290, 124, heart(1.1))}`, "drop-in")}`,
};

/* ---------- Ereignisbericht: vier W-Fragen in der Aula ---------- */
const ring = (x: number, y: number, w: number, h: number) =>
	`<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="none" stroke="#e07a1a" stroke-width="9"/>`;
export const aulaMonday: Picture = {
	label: "In der Aula steht ein Tisch mit Büchern, zwei Kinder halten ein Schild",
	art: `${indoor("#e6e0f0", "#b98555")}<path d="M0 0H800V26H0Z" fill="#a8352f"/>
	${at(412, 72, sheet(410, 74, text("Büchertauschtisch", 40, "#c2452f"), "#fff3cf"))}
	${at(94, 120, sheet(164, 116, `<rect x="-82" y="-58" width="164" height="32" rx="4" fill="#2f6db5"/>${at(0, 14, text("Montag", 40))}`))}
	${at(714, 120, sheet(146, 74, text("Aula", 46, "#24693a")))}
	${at(560, 372, `${table(300, "#e8c48a", 92)}${at(-90, -92, book("#d9513f"))}${at(-28, -92, book("#4f94bd"))}${at(34, -92, book("#7fae5c"))}${at(96, -92, book("#f2b632"))}`)}
	${at(180, 388, figure("lina", { mood: "happy", glance: 3, right: [44, -104, 60, -132] }))}${at(330, 388, figure("sami", { mood: "happy", glance: -3, left: [-44, -104, -60, -132] }))}${at(255, 226, sheet(100, 64, text("6b", 46)))}
	${when("who", ring(255, 286, 270, 220), "drop-in")}${when("what", ring(412, 72, 434, 96), "drop-in")}${when("when", ring(94, 120, 182, 136), "drop-in")}${when("where", ring(714, 120, 164, 96), "drop-in")}`,
};

/* ---------- Vorgang: die Klappkarte ---------- */
const wood = '<rect width="800" height="400" fill="#c98f5a"/><path d="M0 80H800M0 180H800M0 290H800" stroke="#a9744a" stroke-width="4" opacity=".6"/>';
const finger = (x: number, y: number, turn = 0) =>
	at(x, y, '<path d="M-17 0Q-17-30 0-30T17 0V96H-17Z" fill="#c98a5c"/><path d="M-9-10Q0-24 9-10" fill="none" stroke="#f3d3b8" stroke-width="6" stroke-linecap="round"/><path d="M-40 92H40V200H-40Z" fill="#8f5aa8"/>', 1, turn);
export const foldedCard: Picture = {
	label: "Ein Blatt Papier auf einem Holztisch, das zur Klappkarte wird",
	art: `${wood}
	${when("0", `${at(330, 200, sheet(230, 330), 1, 14)}${at(620, 210, pencil(190), 1, -62)}`)}
	${when("1", `${at(400, 200, sheet(520, 300))}${at(228, 200, text("links", 44, "#2f6db5"))}${at(566, 200, text("rechts", 44, "#c2452f"))}`, "drop-in")}
	${when("2", `<rect x="400" y="50" width="260" height="300" fill="#fffdf6"/><path d="M400 50L250 14V386L400 350Z" fill="#e9e2cf"/><path d="M400 50V350" stroke="#b8ad92" stroke-width="5"/><path d="M270 160C330 60 470 60 600 150" fill="none" stroke="#2f6db5" stroke-width="11" stroke-dasharray="22 16"/>${arrow(585, 138, 616, 166, "#2f6db5", 11)}${at(560, 300, text("rechts", 40, "#c2452f"))}`, "drop-in")}
	${when("3", `<path d="M404 56H666V356H404Z" fill="#000" opacity=".14"/><rect x="400" y="50" width="260" height="300" rx="3" fill="#fffdf6"/><path d="M400 50V350" stroke="#8f8468" stroke-width="9"/>${finger(392, 230, 20)}<path d="M346 90V200" stroke="#2f6db5" stroke-width="10" stroke-dasharray="20 14"/>${arrow(346, 200, 346, 226, "#2f6db5", 10)}${at(530, 200, text("Falz", 46, "#2f6db5"))}`, "drop-in")}
	${when("4", `<path d="M400 60L160 34V346L400 372Z" fill="#f4eedd"/><path d="M400 60L640 34V346L400 372Z" fill="#fffdf6"/><path d="M400 60V372" stroke="#b8ad92" stroke-width="6"/>${at(520, 160, text("Liebe", 50, "#8f5aa8"))}${at(520, 220, text("Oma!", 50, "#8f5aa8"))}${at(280, 200, heart(2.2))}${at(706, 330, pencil(150), 1, 40)}`, "drop-in")}`,
};

/* ---------- Anliegen: Ruhe zum Lesen ---------- */
const ball = '<circle r="26" fill="#fff" stroke="#33303c" stroke-width="5"/><path d="M0-12L11-3 7 10H-7L-11-3Z" fill="#33303c"/>';
export const quietCorner: Picture = {
	label: "Emre sitzt mit einem Buch auf dem Schulhof",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#c9bfa6")}${at(66, 318, tree("#6aa65a", 0.95))}
	${at(210, 392, figure("emre", { mood: "worried", glance: 5, seated: true, left: [-40, -78, -16, -74], right: [40, -78, 16, -74], holds: at(0, -62, openBook(78)) }))}
	${when("0", `${at(420, 130, ball, 1.3)}<path d="M700 330Q590 90 456 118" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="4 22" stroke-linecap="round"/>${at(700, 388, figure("tom", { mood: "happy", glance: -5, left: [-44, -120, -60, -156] }))}${at(210, 70, thought(300, 74, -10, 92, text("Ruhe, bitte!", 42)))}`)}
	${when("1", at(560, 200, sheet(430, 350, `${at(96, -140, text("12. Mai", 36, "#5b6478"))}${at(-66, -78, text("Sehr geehrte", 38))}${at(-60, -34, text("Schulleitung,", 38))}${at(-180, 14, lines(360, 4, "#9aa3b5", 24))}${at(0, 136, text("Ihre Klasse 6b", 38))}`)), "drop-in")}
	${when("2", `<rect x="334" y="30" width="444" height="300" rx="16" fill="#33303c"/><rect x="352" y="48" width="408" height="264" fill="#f4f8fb"/><path d="M300 330H812L790 364H322Z" fill="#8b93a7"/><rect x="352" y="48" width="408" height="58" fill="#2f6db5"/>${at(556, 78, text("Neue E-Mail", 38, "#fff"))}${at(450, 142, text("Betreff:", 38, "#5b6478"))}${at(556, 192, text("Ruhezone im Hof", 38))}${at(376, 236, lines(350, 3, "#9aa3b5", 24))}`, "drop-in")}
	${when("3", `<rect x="450" y="14" width="250" height="372" rx="34" fill="#33303c"/><rect x="466" y="52" width="218" height="296" rx="6" fill="#e4f1e8"/>${at(575, 100, sheet(200, 60, text("Hallo Jo!", 38), "#bfe6c4"))}${at(575, 178, sheet(196, 60, text("Leseecke", 38), "#bfe6c4"))}${at(575, 252, sheet(206, 60, text("am Zaun?", 38), "#bfe6c4"))}<circle cx="575" cy="367" r="9" fill="#8b93a7"/>`, "drop-in")}`,
};

/* ---------- Überarbeiten: die Textlupe ---------- */
const glass = '<circle r="62" fill="#dff1fb" opacity=".28"/><circle r="62" fill="none" stroke="#33415c" stroke-width="13"/><path d="M46 46L88 92" stroke="#33415c" stroke-width="20" stroke-linecap="round"/>';
const paint = (x: number, y: number, w: number, colour: string) =>
	`<rect x="${x - w / 2}" y="${y - 28}" width="${w}" height="56" rx="10" fill="${colour}"/>`;
export const textLens: Picture = {
	label: "Ein handgeschriebener Entwurf mit mehreren Fehlern, daneben ein Stift",
	art: `<rect width="800" height="400" fill="#7fa7a3"/>${at(372, 200, sheet(690, 356))}<path d="M50 112H694M50 184H694M50 256H694M50 328H694" stroke="#c9dbe8" stroke-width="3"/>
	${when("1", `${paint(570, 230, 196, "#ffd2c4")}${paint(202, 302, 320, "#ffd2c4")}`, "drop-in")}${when("2", `${paint(566, 158, 160, "#ffe07a")}${paint(376, 230, 158, "#ffe07a")}`, "drop-in")}${when("3", `${paint(220, 86, 184, "#bfe6c4")}${paint(604, 86, 156, "#bfe6c4")}`, "drop-in")}
	${at(92, 86, text("Am", 40))}${at(220, 86, text("montag", 40))}${at(410, 86, text("macht die", 40))}${at(604, 86, text("klasse", 40))}
	${at(266, 158, text("einen Tausch. Dann", 40))}${at(566, 158, text("tut sie", 40))}
	${at(172, 230, text("die Bücher", 40))}${at(376, 230, text("da hin", 40))}${at(570, 230, text("und alle", 40))}
	${at(202, 302, text("finden es toll.", 40))}
	${when("0", at(690, 300, pencil(200), 1, -24))}${when("1", at(470, 312, glass, 0.8), "drop-in")}${when("2", at(712, 176, glass, 0.8), "drop-in")}${when("3", at(730, 110, glass, 0.8), "drop-in")}`,
};

/* ---------- Textverarbeitung: Ordnung am Bildschirm ---------- */
const cursor = '<path d="M0-24V24" stroke="#2f6db5" stroke-width="7" stroke-linecap="round" class="twinkle"/>';
export const screenDraft: Picture = {
	label: "Ein Bildschirm mit einer Einladung, die noch niemand geordnet hat",
	art: `<rect width="800" height="400" fill="#4c5a78"/><rect x="34" y="16" width="732" height="340" rx="18" fill="#22252e"/><rect x="52" y="34" width="696" height="304" fill="#fdfdfb"/><rect x="52" y="34" width="696" height="44" fill="#d5deea"/><g fill="#6b7a96"><rect x="70" y="46" width="40" height="20" rx="5"/><rect x="122" y="46" width="40" height="20" rx="5"/><rect x="174" y="46" width="40" height="20" rx="5"/></g><path d="M340 356H460L480 392H320Z" fill="#22252e"/>
	${when("0", `${at(400, 128, text("Büchertausch kommt alle wir", 40))}${at(400, 188, text("tauschen Bücher Donnerstag", 40))}${at(400, 248, text("Aula Seit bitte leise", 40))}${at(650, 248, cursor)}`)}
	${since(1, at(400, 118, text("Büchertausch", 56, "#c2452f")))}
	${when("1", `${at(400, 196, text("kommt alle Donnerstag Aula", 40))}${at(400, 256, text("Seit bitte leise wir lesen vor", 40))}`)}
	${since(2, `${at(400, 178, text("Kommt am Donnerstag", 40))}${at(400, 222, text("in die Aula!", 40))}`)}
	${when("2", at(400, 298, text("Seit bitte leise.", 40)))}
	${when("3", `<rect x="196" y="268" width="408" height="58" rx="10" fill="#bfe6c4"/>${at(400, 298, text("Seid bitte leise.", 40))}${at(668, 296, tick("#2f9a4c", 1.4))}`, "drop-in")}`,
};
