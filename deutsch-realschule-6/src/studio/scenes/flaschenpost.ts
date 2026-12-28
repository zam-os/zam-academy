// Pictures of the room "Flaschenpost-Kajüte" (Schreiben).
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	arrow,
	board,
	book,
	clock,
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
	shine,
	star,
	sun,
	table,
	text,
	thought,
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
	${when("1", `${at(400, 200, sheet(520, 300))}${at(262, 200, text("links", 44, "#2f6db5"))}${at(534, 200, text("rechts", 44, "#c2452f"))}`, "drop-in")}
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


/* ---------- Textform: eine Schaukel, drei Texte ---------- */
const swingFrame = '<path d="M-96 0L-64-196M-32 0L-64-196M96 0L64-196M32 0L64-196" stroke="#8a5a34" stroke-width="13" stroke-linecap="round"/><path d="M-78-196H78" stroke="#a9744a" stroke-width="16" stroke-linecap="round"/><path d="M-24-190V-58" stroke="#54606f" stroke-width="5"/><path d="M24-190V-128" stroke="#54606f" stroke-width="5"/><path d="M-34-58L30-22" stroke="#c9553d" stroke-width="13" stroke-linecap="round"/>';
const reader6 = (who: "lio" | "eva" | "wart", mood: "happy" | "sing" | "think") =>
	at(720, 388, figure(who, { mood, glance: -5, left: [-44, -100, -58, -84] }));
export const brokenSwing: Picture = {
	label: "Juna steht mit Stift und leerem Blatt neben einer gerissenen Schaukel",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#8fc07a")}${sun(48, 50, 24)}${at(134, 376, swingFrame, 1.1)}
	${at(280, 388, figure("juna", { mood: "think", glance: 5, right: [48, -106, 66, -128], holds: at(78, -140, pencil(56), 1, 130) }))}
	${at(516, 150, sheet(356, 226))}${when("0", at(516, 150, text("?", 130, "#c9c3d6")))}
	${when("1", `${at(516, 92, text("Knack!", 56, "#c2452f"))}${at(516, 158, text("Ich flog", 44))}${at(516, 212, text("durch die Luft …", 38))}${reader6("lio", "sing")}`, "drop-in")}
	${when("2", `${at(516, 88, text("Schaukel", 48, "#2f6db5"))}${at(516, 146, text("gesperrt", 44))}${at(516, 206, text("bis Montag", 42))}${reader6("eva", "think")}`, "drop-in")}
	${when("3", `${at(516, 88, text("Sehr geehrter", 40))}${at(516, 140, text("Herr Lang,", 40))}${at(516, 206, text("bitte helfen Sie", 38, "#24693a"))}${reader6("wart", "happy")}`, "drop-in")}`,
};
/** A page that is laid out: h = heading, p = paragraphs, l = list. */
const row = (y: number, w: number) => `<path d="M0 ${y}h${w}" stroke="#8b93a7" stroke-width="8" stroke-linecap="round"/>`;
const rows = (from: number, n: number, gap: number, last = 0.6) =>
	Array.from({ length: n }, (_, i) => row(from + i * gap, i === n - 1 ? 320 * last : 320)).join("");
export const pageDesk: Picture = {
	label: "Eine Seite, deren Aufbau man einstellen kann",
	art: `<rect width="800" height="400" fill="#cfe0ea"/>${at(150, 392, figure("juna", { mood: "happy", glance: 5, right: [48, -110, 78, -126] }))}${at(500, 200, sheet(420, 372))}
	<g transform="translate(340 0)">${when("h1", `<rect y="36" width="250" height="26" rx="6" fill="#c2452f"/>`)}
	${when("p0+l0", rows(98, 10, 27))}${when("p1+l0", `${rows(98, 3, 26)}${rows(206, 3, 26, 0.8)}${rows(314, 2, 26)}`)}${when("p2+l0", [98, 162, 226, 290, 354].map((y) => row(y, 270)).join(""))}
	${when("p0+l1 p1+l1 p2+l1", `${[0, 1, 2, 3].map((i) => `<circle cx="16" cy="${150 + i * 44}" r="12" fill="#2f6db5"/>${at(48, 150 + i * 44, row(0, [230, 260, 200, 240][i]))}`).join("")}`)}${when("p0+l1", `${rows(98, 1, 26, 1)}${rows(326, 1, 26, 0.7)}`)}${when("p1+l1", `${rows(92, 1, 26, 1)}${rows(348, 1, 26, 0.7)}`)}${when("p2+l1", `${rows(92, 1, 26, 0.6)}${rows(348, 1, 26, 0.4)}`)}</g>`,
};

/* ---------- Gegenstand: sechs Flaschen im Fundregal ---------- */
const bottle = (colour: string, lid: "screw" | "loop", kind: "metal" | "glass", dent = false) =>
	`<path d="M-24-96C-32-86-34-78-34-66V-10Q-34 0-24 0H24Q34 0 34-10V-66C34-78 32-86 24-96Z" fill="${colour}" ${kind === "glass" ? 'opacity=".55"' : ""}/>${kind === "metal" ? '<path d="M-22-74V-16" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/>' : '<path d="M-28-46H28V-8H-28Z" fill="#6fb7d6" opacity=".7"/>'}${lid === "screw" ? '<rect x="-20" y="-116" width="40" height="22" rx="4" fill="#22252e"/><path d="M-10-114v18M0-114v18M10-114v18" stroke="#54606f" stroke-width="3"/>' : '<path d="M-14-96V-108H14V-96" fill="#c9d3dc"/><path d="M-16-108C-16-136 16-136 16-108" fill="none" stroke="#c9d3dc" stroke-width="8"/>'}${dent ? '<path d="M12-20Q22-32 33-26V-12Q22-6 12-20Z" fill="#000" opacity=".38"/>' : ""}`;
/** Fades from this beat on, when the description no longer fits. */
const leaves = (beat: number, x: number, y: number, art: string) => {
	const stays = Array.from({ length: beat }, (_, i) => i).join(" ");
	return at(x, y, `${when(stays, art)}${since(beat, `<g opacity=".16">${art}</g>`)}`, 1.06);
};
export const lostShelf: Picture = {
	label: "Aylin steht vor einem Regal mit sechs Trinkflaschen, daneben die Hausmeisterin",
	art: `${indoor("#e8e0d0", "#a9744a")}<rect x="232" y="22" width="400" height="330" rx="8" fill="#7a4d2c"/><path d="M246 36H618V184H246ZM246 198H618V338H246Z" fill="#5c3a22"/>
	${when("4", at(430, 126, shine(94)))}${leaves(2, 308, 180, bottle("#d2423a", "screw", "metal"))}${at(430, 180, bottle("#4c9a5b", "screw", "metal", true), 1.06)}${leaves(3, 552, 180, bottle("#4c9a5b", "loop", "metal"))}
	${leaves(2, 308, 334, bottle("#4c9a5b", "screw", "glass"))}${leaves(4, 430, 334, bottle("#4c9a5b", "screw", "metal"))}${leaves(2, 552, 334, bottle("#3f7fc4", "loop", "metal"))}
	${at(116, 388, `${when("0 1", figure("aylin", { mood: "worried", glance: 5 }))}${when("2 3", figure("aylin", { mood: "think", glance: 5, right: [48, -110, 78, -132] }))}${when("4", figure("aylin", { mood: "happy", glance: 5, left: [-46, -124, -58, -168], right: [46, -124, 58, -168] }))}`)}
	${at(712, 388, `${when("0 1 2 3", figure("care", { mood: "think", glance: -5 }))}${when("4", figure("care", { mood: "happy", glance: -5, left: [-46, -112, -74, -138] }))}`)}
	${when("1", at(400, 200, text("?", 200, "#fff6e2")), "drop-in")}`,
};
/** The tin from the lost-property box, opened: lid behind, latch in front. */
export const blueTin: Picture = {
	label: "Eine geöffnete blaue Metalldose: hinten der Deckel, innen zwei Teile, vorn ein Verschluss",
	art: `<rect width="800" height="400" fill="#efe2c8"/><path d="M0 330H800V400H0Z" fill="#c99a6b"/>
	<path d="M176 30H624Q640 30 640 46V166H160V46Q160 30 176 30Z" fill="#2f6db5"/><path d="M182 50H618V166H182Z" fill="#3f82cf"/>${at(248, 106, star(34, "#ffd166"))}
	<path d="M160 166H640L676 232H124Z" fill="#24558f"/><path d="M178 176H394V224H152ZM406 176H622L648 224H406Z" fill="#dfe9f3"/>
	<path d="M124 232H676V352Q676 364 664 364H136Q124 364 124 352Z" fill="#2f6db5"/><path d="M124 232H676V246H124Z" fill="#5a98dc"/><path d="M150 272H650" stroke="#fff" stroke-width="5" opacity=".25"/>
	<rect x="358" y="222" width="84" height="66" rx="9" fill="#d5dce4" stroke="#9aa6b4" stroke-width="5"/><path d="M378 268H422" stroke="#9aa6b4" stroke-width="8" stroke-linecap="round"/>`,
};
