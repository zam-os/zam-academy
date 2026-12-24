// Pictures of the room "Schreibtisch" (Schreiben).
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	arrow,
	bubble,
	book,
	dog,
	door,
	envelope,
	heart,
	house,
	indoor,
	lines,
	outdoor,
	pane,
	pencil,
	pin,
	plant,
	sheet,
	shelf,
	shine,
	star,
	table,
	text,
	tick,
	tree,
	waves,
} from "./props";

/** Text that starts at x, as on a written page. */
const line = (value: string, x: number, y: number, colour = "#2a2430", size = 40): string =>
	`<text x="${x}" y="${y}" font-size="${size}" font-weight="600" fill="${colour}">${value}</text>`;
/** Tiny writing is what this picture shows; the check of text sizes skips it. */
const hand = (value: string, x: number, y: number, size: number, extra = ""): string =>
	`<text ${size < 30 ? "data-tiny " : ""}x="${x}" y="${y}" font-size="${size}" fill="#26408b" style="font-family:'Segoe Print','Bradley Hand','Comic Sans MS',cursive" ${extra}>${value}</text>`;

export const ideaStar: Picture = {
	label: "Juna am Schreibtisch, daneben ein Ideenstern zum Büchertausch und ein Blatt",
	art: `${indoor("#f4d3cf", "#a8705f", "#84513f")}
	<g stroke="#8a5a56" stroke-width="6" stroke-linecap="round">${[
		[96, 60],
		[356, 60],
		[70, 190],
		[384, 190],
	]
		.map(([x, y]) => `<path d="M226 128L${x} ${y}"/>`)
		.join("")}</g>
	<ellipse cx="226" cy="128" rx="82" ry="52" fill="#ffd166"/>${at(210, 158, book("#d9513f", 34, 52))}${at(248, 158, book("#2f7a5c", 34, 58))}
	${at(92, 58, `<circle r="42" fill="#fff"/>${text("Di", 42, "#12797a")}`)}${at(360, 58, `<circle r="42" fill="#fff"/><g transform="scale(.52) translate(0 58)">${house("#e8c79c", "#c8604f")}</g>`)}${at(72, 196, `<circle r="42" fill="#fff"/>${text("Do", 42, "#12797a")}`)}${at(384, 196, `<circle r="42" fill="#fff"/>${at(0, 28, book("#8f5aa8", 40, 54))}`)}
	${at(236, 390, `${when("0", figure("juna", { mood: "think", glance: 3, right: [44, -98, 20, -138] }))}${when("1", figure("juna", { mood: "sing", glance: 3, right: [52, -110, 78, -130], left: [-48, -108, -60, -132] }))}${when("2", figure("juna", { mood: "happy", glance: 3, right: [52, -104, 84, -118] }))}${when("3", figure("juna", { mood: "happy", glance: 3, right: [46, -106, 38, -146] }))}`)}
	${at(602, 202, `${sheet(330, 356)}
	${when("0", at(-120, -120, lines(240, 14, "#e4dfd2", 19)))}
	${when("1", `<path d="M-150-160H150V34H-150Z" fill="#8fa6c9"/><path d="M-150-10H150V34H-150Z" fill="#6b7f9e"/>${at(-60, 0, door("#a94f43"), 0.74)}${at(70, 18, `${book("#d9513f", 62, 40)}<g fill="#dff1ff"><path d="M-40 6q-8 14 0 16 8-2 0-16ZM40 2q-8 14 0 16 8-2 0-16Z"/></g>`)}<g stroke="#dff1ff" stroke-width="4" stroke-linecap="round">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-130 + i * 52} ${-140 + (i % 2) * 34}l-6 22"/>`).join("")}</g>${at(-140, 64, lines(280, 6, "#8b93a5", 18))}`)}
	${when("2", `${at(0, -124, text("Büchertausch", 41, "#a5281d"))}${line("Dienstag:", -136, -62, "#12797a")}${line("Aula", -136, -14)}${line("Donnerstag:", -136, 62, "#12797a")}${line("Bücherei", -136, 110)}`)}
	${when("3", `${at(0, -118, heart(1.6))}${at(0, -36, text("Gute Idee,", 42))}${at(0, 24, text("weil …", 46, "#a5281d"))}${at(-120, 74, lines(240, 5, "#8b93a5", 19))}`)}`)}
	${at(436, 372, pencil(110), 1, 18)}`,
};

const toy = `<g class="bounce"><path d="M-44-20C-44-54 6-60 30-44 52-40 54-12 38 0H-30C-40-4-44-12-44-20Z" fill="#ffd23f"/><circle cx="-30" cy="-54" r="24" fill="#ffd23f"/><path d="M-52-54L-76-48-52-42Z" fill="#e0762a"/><circle cx="-36" cy="-60" r="5" fill="#2a2024"/><path d="M-4-34C12-44 30-36 32-22 14-14-2-20-4-34Z" fill="#e8b22a"/></g><g fill="none" stroke="#5b6478" stroke-width="6"><circle cx="-20" cy="6" r="9"/><circle cx="24" cy="6" r="9"/></g>`;
const footprints = [0, 1, 2, 3]
	.map((i) => `<ellipse cx="${40 + i * 46}" cy="${384 - (i % 2) * 16}" rx="15" ry="7" fill="#8ec3df" opacity=".8"/>`)
	.join("");
export const redString: Picture = {
	label: "Ein Kind mit nassen Schuhen vor einem Bücherregal, unter dem eine rote Schnur liegt",
	art: `${indoor("#dfe5cf", "#a8794f")}${at(110, 60, pane(120, 110, "#9fb2c4"))}${footprints}${at(590, 320, shelf(330, 296, 3, 17))}
	${when("0 2", '<path d="M368 372C400 350 430 384 462 362S500 346 520 330" fill="none" stroke="#d2323a" stroke-width="7" stroke-linecap="round"/>')}${when("0", `${at(724, 80, bubble(130, 72, -40, 66, text("Piep!", 42)))}`)}
	${when("1", `<path d="M330 330C370 320 400 360 446 356" fill="none" stroke="#d2323a" stroke-width="7" stroke-linecap="round"/>${at(516, 362, toy, 1.25)}${at(632, 232, bubble(150, 78, -62, 72, text("Piep!", 46)))}`)}
	${when("2", `${at(400, 88, `<g class="drift"><ellipse rx="110" ry="30" fill="#8d95b8"/><path d="M-52-14C-46-62 46-62 52-14Z" fill="#cdeef5"/><g fill="#ffd166"><circle cx="-66" cy="4" r="8"/><circle cx="0" cy="14" r="8"/><circle cx="66" cy="4" r="8"/></g></g><path d="M-60 34L-120 230H120L60 34Z" fill="#fff2a8" opacity=".4"/>`)}${at(400, 262, text("???", 60, "#8a5a1c"))}`, "drop-in")}
	${when("3", `<path d="M368 372C400 350 430 384 462 362S500 346 520 330" fill="none" stroke="#d2323a" stroke-width="7" stroke-linecap="round"/>${at(470, 250, waves("#d2323a"))}${at(724, 80, bubble(130, 72, -40, 66, text("Piep!", 42)))}`)}
	${at(278, 388, `${when("0", figure("jona", { mood: "think", glance: 3 }))}${when("1", figure("jona", { mood: "happy", glance: 3, right: [46, -84, 54, -60], left: [-46, -104, -54, -128] }))}${when("2", figure("jona", { mood: "worried", glance: 3, right: [48, -110, 58, -140], left: [-48, -110, -58, -140] }))}${when("3", figure("jona", { mood: "think", glance: 3, right: [44, -104, 30, -150] }))}`)}`,
};

const coats = (["schwarz", "braun"] as const).flatMap((_, a) =>
	[0, 1].flatMap((b) =>
		[0, 1].map((k) =>
			when(
				`a${a}+b${b}+c${k}`,
				at(
					210,
					366,
					dog({
						fur: a ? "#a8693c" : "#3a3a46",
						dark: a ? "#7d4a28" : "#24242e",
						muzzle: a ? "#5a3522" : "#6a6a78",
						ears: b ? "down" : "up",
						tail: k ? "short" : "long",
						spot: "chest",
					}),
					1.55,
				),
				"quick",
			),
		),
	),
);
export const lostDog: Picture = {
	label: "Links ein Hund, der sich mit den Wörtern verändert, rechts ein Suchplakat",
	art: `${outdoor("#b9dff0", "#f5f8ea")}${at(400, 330, tree("#6aa65a", 1.25))}
	${coats.join("")}
	${at(630, 196, `<path d="M-10 100h20v110h-20Z" fill="#8a5a3a"/>${sheet(272, 300, `<rect x="-136" y="-150" width="272" height="60" fill="#c23a2b"/>${at(0, -119, text("Gesucht!", 46, "#fff"))}<rect x="-114" y="-76" width="228" height="186" fill="#d7ecd4"/>${at(-8, 98, dog({ muzzle: "#5a3522", spot: "chest" }), 1.12)}`)}${at(0, -146, pin("#ffd166"))}`)}
	${when("a1+b1+c1", at(420, 90, `${shine(78)}<circle r="42" fill="#fff"/>${tick("#2f9a4c", 1.3)}`), "drop-in")}`,
};

export const letter: Picture = {
	label: "Ein Brief an Mina, der nach und nach entsteht",
	art: `${indoor("#d9e6f2", "#a8795a")}${at(620, 60, pane(136, 120))}
	${at(660, 330, table(260, "#c98a55", 80))}${at(740, 250, plant("#4d86b8"), 0.62)}
	<g class="move" data-at="0:0,0 4:-30,-12">${when("0 1 2 3", at(286, 200, `${sheet(500, 376)}
		${since(1, `${line("Würzburg, 5. März", -150, -136, "#5b6478")}${line("Liebe Mina,", -222, -78, "#2f6db5", 44)}`)}
		${since(2, `${line("vielen Dank für", -222, -26)}${line("deine Karte.", -222, 22)}${at(-218, 52, lines(400, 2, "#9aa3b5", 22))}`)}
		${since(3, `${line("Viele Grüße", -222, 126, "#2c7d42", 44)}${line("Lea", -222, 170, "#2c7d42", 44)}`)}`))}</g>
	${when("4", `<g class="drift">${at(300, 180, envelope(280))}${at(300, 206, heart(1.5))}<path d="M60 120h70M40 170h80M70 220h56" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`, "drop-in")}
	${at(626, 392, `${when("0 1 2 3", figure("lina", { mood: "happy", glance: -3, left: [-50, -104, -76, -120], holds: at(-78, -124, pencil(64), 1, -28) }))}${when("4", figure("lina", { mood: "happy", glance: -3, left: [-52, -118, -64, -160] }))}`)}`,
};

export const draftPage: Picture = {
	label: "Ein Entwurf auf einem Blatt, der in drei Runden besser wird",
	art: `${indoor("#e3ddf0", "#9a7a62")}
	${at(330, 196, sheet(620, 352))}
	${when("0", `${line("Büchertausch morgen.", 44, 84, "#2a2430", 44)}${line("wir geben die bücher ab", 44, 156, "#2a2430", 44)}${line("dann sucht wir eins.", 44, 228, "#2a2430", 44)}`)}
	${when("1", `${line("Büchertausch morgen", 44, 84, "#2a2430", 44)}${line("um 10 Uhr, Aula.", 44, 140, "#1f6b38", 44)}${line("wir geben die bücher ab", 44, 212, "#2a2430", 44)}${line("dann sucht wir eins.", 44, 268, "#2a2430", 44)}`)}
	${when("2", `${line("Büchertausch morgen", 44, 84, "#2a2430", 44)}${line("um 10 Uhr, Aula.", 44, 140, "#2a2430", 44)}${line("wir geben die bücher ab.", 44, 212, "#2a2430", 44)}${line("Dann sucht wir eins.", 44, 268, "#2a2430", 44)}<g fill="none" stroke="#a86a00" stroke-width="7" stroke-linecap="round"><path d="M572 194a20 20 0 1 1-2 0M44 284h96"/></g>`)}
	${when("3", `${line("Büchertausch morgen", 44, 84, "#2a2430", 44)}${line("um 10 Uhr, Aula.", 44, 140, "#2a2430", 44)}${line("Wir geben die Bücher ab.", 44, 212, "#2a2430", 44)}${line("Dann suchen wir eins.", 44, 268, "#2a2430", 44)}<path d="M44 228h46M312 228h36M154 284h142" stroke="#c23a2b" stroke-width="7" stroke-linecap="round"/>`)}
	${at(330, 326, `${when("1", `<rect x="-120" y="-26" width="240" height="52" rx="26" fill="#1f6b38"/>${text("1: Inhalt", 40, "#fff")}`, "drop-in")}${when("2", `<rect x="-130" y="-26" width="260" height="52" rx="26" fill="#8a5600"/>${text("2: Aufbau", 40, "#fff")}`, "drop-in")}${when("3", `<rect x="-170" y="-26" width="340" height="52" rx="26" fill="#a5281d"/>${text("3: Schreibung", 40, "#fff")}`, "drop-in")}`)}
	${at(716, 392, `${when("0", figure("juna", { mood: "worried", glance: -3, left: [-42, -100, -22, -140] }))}${when("1 2", figure("juna", { mood: "think", glance: -3, left: [-50, -104, -62, -124], holds: at(-62, -128, pencil(60), 1, -24) }))}${when("3", figure("juna", { mood: "happy", glance: -2, left: [-48, -116, -56, -156], right: [48, -116, 56, -156] }))}`)}`,
};

export const handwriting: Picture = {
	label: "Ein Heft mit einer handgeschriebenen Zeile, daneben liest Sam mit",
	art: `${indoor("#f6e4c4", "#b07f58")}
	${at(330, 196, `<rect x="-306" y="-166" width="612" height="340" rx="12" fill="#2f6db5"/><rect x="-294" y="-156" width="588" height="318" rx="4" fill="#fffef8"/><g stroke="#b7cfe8" stroke-width="3">${[0, 1, 2, 3, 4].map((i) => `<path d="M-294 ${-96 + i * 58}H294"/>`).join("")}</g><path d="M-232-156V162" stroke="#e79a9a" stroke-width="3"/>`)}
	${when("a0+b0", `${hand("DerBüchertauschbeginnt", 112, 156, 21, 'textLength="196" lengthAdjust="spacingAndGlyphs"')}${hand("amDonnerstag.", 112, 214, 21, 'textLength="112" lengthAdjust="spacingAndGlyphs"')}`)}
	${when("a1+b0", `${hand("DerBüchertausch", 112, 156, 50)}${hand("beginntam", 112, 214, 50)}${hand("Donnerstag.", 112, 272, 50)}`)}
	${when("a0+b1", `${hand("Der   Büchertausch   beginnt", 112, 156, 21)}${hand("am   Donnerstag.", 112, 214, 21)}`)}
	${when("a1+b1", `${hand("Der Büchertausch", 112, 156, 50)}${hand("beginnt am", 112, 214, 50)}${hand("Donnerstag.", 112, 272, 50)}`)}
	${at(520, 330, pencil(130), 1, 150)}
	${at(716, 392, `${when("a0+b0 a0+b1 a1+b0", figure("sami", { mood: "worried", glance: -3, left: [-48, -106, -40, -138], holds: '<g transform="translate(-44 -150)"><circle r="20" fill="#e6f4fb" stroke="#33415c" stroke-width="7"/><path d="M14 15L22 26" stroke="#33415c" stroke-width="9" stroke-linecap="round"/></g>' }))}${when("a1+b1", figure("sami", { mood: "happy", glance: -3, left: [-48, -112, -56, -148] }))}`)}
	${when("a1+b1", at(560, 78, `<circle r="34" fill="#fff"/>${tick("#2f9a4c", 1.1)}`), "drop-in")}`,
};

const cute = at(
	0,
	40,
	dog({ fur: "#d9a05a", dark: "#b07c3a" }),
	0.7,
);
const plan = `<path d="M-120-52H120V52H-120Z" fill="#e6eef2"/><path d="M-108-40H-20V8H-108ZM-6-40H50V8H-6ZM-108 22H50V40H-108Z" fill="#c3d3dc"/><path d="M64-40H108V40H64Z" fill="#f2a33a"/><path d="M-96 31H56" stroke="#c23a2b" stroke-width="6" stroke-dasharray="10 8"/>${at(86, 0, star(17, "#c23a2b"))}`;
export const noticePage: Picture = {
	label: "Ein Aushang auf einem Bildschirm und Lina, die ihn liest",
	art: `${indoor("#d5e8e4", "#96765c")}
	${at(330, 196, `<rect x="-300" y="-184" width="600" height="368" rx="14" fill="#33303c"/><rect x="-288" y="-172" width="576" height="344" fill="#fffef9"/>`)}
	${when("a0", line("Büchertausch", 70, 82, "#2a2430", 40))}${when("a1", at(330, 78, text("BÜCHERTAUSCH", 54, "#a5281d")))}
	${when("b0", `${line("Abgeben Di Aula", 70, 146)}${line("Auswählen Do Bücherei", 70, 192)}`)}
	${when("b1", `<path d="M66 118H320V214H66ZM340 118H594V214H340Z" fill="#eef5f3"/>${line("Abgeben", 82, 154, "#12797a", 40)}${line("Di, Aula", 82, 202)}${line("Auswählen", 356, 154, "#12797a", 40)}${line("Do, Bücherei", 352, 202, "#2a2430", 38)}`)}
	${when("c0", at(330, 294, `<path d="M-120-52H120V52H-120Z" fill="#cfe7c8"/>${cute}`))}${when("c1", at(330, 294, plan))}
	${at(716, 392, `${when("a1+b1+c1", figure("lina", { mood: "happy", glance: -3, left: [-50, -108, -68, -126] }))}${when("a0 b0 c0", figure("lina", { mood: "worried", glance: -3, left: [-42, -100, -20, -140] }))}`)}`,
};

const field = (label: string, y: number, w = 330) =>
	`${line(label, 66, y + 14, "#3f4a5c", 40)}<path d="M304 ${y - 30}H${290 + w}V${y + 26}H304Z" fill="#fff" stroke="#8b97ab" stroke-width="4"/>`;
export const signUp: Picture = {
	label: "Ein Übungsformular der Schulbücherei mit vier leeren Feldern",
	art: `${indoor("#e8e0cc", "#8f7456")}
	${at(340, 200, sheet(620, 372))}<path d="M30 14H650V70H30Z" fill="#2f7a7c"/>${at(340, 43, text("Schulbücherei", 42, "#fff"))}
	${field("Nachname", 118)}${field("Vorname", 190)}${field("Klasse", 262, 130)}${field("Datum", 334, 220)}
	${when("last", hand("Yilmaz", 320, 134, 46), "drop-in")}${when("first", hand("Deniz", 320, 206, 46), "drop-in")}${when("form", hand("5a", 320, 278, 46), "drop-in")}
	${when("date", `${at(400, 334, text("?", 48, "#c23a2b"))}`, "drop-in")}
	${at(724, 392, `${when("!date", figure("mira", { mood: "happy", glance: -3, left: [-50, -104, -66, -118], holds: at(-66, -122, pencil(58), 1, -24) }))}${when("date", figure("mira", { mood: "think", glance: -3, left: [-46, -108, -48, -150] }))}`)}
	${when("date", at(702, 90, bubble(180, 78, 24, 80, text("Datum?", 40))), "drop-in")}`,
};

const spilled = [
	[330, 372, -14, "#d9513f"],
	[420, 384, 20, "#2f7a5c"],
	[500, 368, 74, "#4f94bd"],
] as const;
const crate = '<path d="M-70-64H70V0H-70Z" fill="#c98f5a"/><path d="M-70-42H70M-70-21H70M-40-64V0M40-64V0" stroke="#99663a" stroke-width="5"/>';
export const spilledCrate: Picture = {
	label: "In der Aula ist eine Bücherkiste umgekippt",
	art: `${indoor("#e2d6c2", "#b28a5e")}<path d="M500 40H800V312H500Z" fill="#8c2030"/><path d="M500 40c30 90 24 190 0 272M800 40c-30 90-24 190 0 272" fill="#c43a49"/><path d="M480 292H800V326H480Z" fill="#6a3a2a"/>
	${when("0 2 3", at(214, 356, crate))}${spilled.map(([x, y, turn, colour], i) => when(i === 1 ? "0 2 3" : "0 2", at(x, y, book(colour, 46, 58), 1, turn))).join("")}
	${when("1", `<g class="quiver">${at(230, 372, crate, 1.9, 20)}</g>${[
		[70, 90, 30],
		[180, 60, -40],
		[330, 90, 60],
		[450, 130, -20],
		[560, 70, 36],
		[690, 130, -64],
		[610, 250, 12],
		[90, 240, 80],
		[440, 260, -50],
	]
		.map(([x, y, turn], i) => `<g class="drift" style="animation-delay:${i * -0.5}s">${at(x, y, book(["#d9513f", "#2f7a5c", "#4f94bd", "#f3a712"][i % 4], 46, 58), 1.1, turn)}</g>`)
		.join("")}${at(400, 196, `<rect x="-330" y="-56" width="660" height="112" rx="10" fill="#c21d1d"/>${text("KATASTROPHE!", 76, "#fff")}`, 1, -5)}`)}
	${when("2", `${at(640, 392, figure("ari", { mood: "worried", glance: -3, left: [-42, -104, -20, -138], right: [42, -104, 20, -138] }))}${at(620, 110, `<g class="bounce">${arrow(0, -44, 0, 44, "#ffd23f", 16)}</g>`)}${at(392, 110, text("Du!", 64, "#c21d1d"))}`)}
	${when("3", `${at(620, 390, figure("ari", { mood: "happy", glance: -3, left: [-52, -88, -74, -76], holds: at(-78, -58, book("#4f94bd", 40, 50), 1, -12) }))}${at(96, 390, figure("lina", { mood: "happy", glance: 3, right: [46, -92, 40, -112], holds: at(44, -92, book("#d9513f", 40, 50)) }))}${at(400, 86, `${sheet(260, 100)}${text("3 Bücher", 46, "#12797a")}`)}`)}`,
};

/** Eight paper sizes keep their middle on the origin. */
const paper = (d: string, fill = "#fffdf6") =>
	`<path d="${d}" fill="${fill}" stroke="#c9b78e" stroke-width="4" stroke-linejoin="round"/>`;
export const foldedBookmark: Picture = {
	label: "Ein Blatt Papier wird Schritt für Schritt zu einem Lesezeichen",
	art: `<rect width="800" height="400" fill="#d9a878"/><path d="M0 60H800M0 170H800M0 290H800" stroke="#c08f5e" stroke-width="5" opacity=".6"/>
	${at(90, 330, pencil(120, "#4f94bd"), 1, -70)}
	<g transform="translate(400 200)"><g opacity=".18" transform="translate(8 10)"><path d="M-110-160H110V160H-110Z" class="when" data-when="0 2"/><path d="M-110-160H0V160H-110Z" class="when" data-when="3 4"/></g>
	${when("0", paper("M-110-160H110V160H-110Z"))}
	${when("1", `${paper("M-110-160H0V160H-110Z")}${paper("M0-160L74-190V130L0 160Z", "#efe6cf")}<path d="M150-60C130-120 70-140 20-120" fill="none" stroke="#c23a2b" stroke-width="10" stroke-linecap="round"/><path d="M40-138L16-119 40-96" fill="none" stroke="#c23a2b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`)}
	${when("2", `${paper("M-110-160H110V160H-110Z")}<path d="M0-160V160" stroke="#a8987a" stroke-width="5" stroke-dasharray="12 10"/>`)}
	${when("3 4", `${paper("M-110-160H0V160H-110Z")}<path d="M-4-160V160" stroke="#d8caa6" stroke-width="7"/>`)}
	${when("3", `<g class="bounce" stroke="#c23a2b" stroke-width="10" stroke-linecap="round" fill="none"><path d="M-55-60V60M-78 36l23 26 23-26"/></g>`)}
	${when("4", `<g transform="rotate(-90 -55 0)">${hand("Emre", -122, 16, 66)}</g>${at(-55, -122, star(20, "#d94f70"))}`)}</g>
	${when("4", `${at(610, 246, `<g transform="rotate(4)">${book("#2f7a5c", 170, 220)}</g>`)}${at(620, 46, '<path d="M-26-20H26V56H-26Z" fill="#fffdf6" stroke="#c9b78e" stroke-width="4"/>')}${at(620, 58, star(15, "#d94f70"))}`, "drop-in")}`,
};
