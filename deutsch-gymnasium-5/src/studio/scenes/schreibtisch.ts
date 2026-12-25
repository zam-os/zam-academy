// Pictures of the room "Schreibtisch" (Schreiben).
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	book,
	bubble,
	door,
	envelope,
	heart,
	house,
	indoor,
	lines,
	pane,
	pencil,
	plant,
	sheet,
	shelf,
	star,
	table,
	text,
	tick,
	waves,
} from "./props";

/** Text that starts at x, as on a written page. */
const line = (value: string, x: number, y: number, colour = "#2a2430", size = 40): string =>
	`<text x="${x}" y="${y}" font-size="${size}" font-weight="600" fill="${colour}">${value}</text>`;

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

/* ---------- Ereignis, Text am Bildschirm, Vorgang ---------- */
const headline = (rows: string[], colour: string): string =>
	rows.map((row, i) => at(0, 8 + i * 52, text(row, 40, colour))).join("");
const pile = (n: number, seed: number): string =>
	Array.from({ length: n }, (_, i) => `<rect x="${-38 + ((i * 7 + seed) % 9) - 4}" y="${-14 - i * 15}" width="76" height="14" rx="3" fill="${["#d9513f", "#2f7a5c", "#f2b632", "#4f94bd", "#8f5aa8"][(i + seed) % 5]}"/>`).join("");
export const bookSwapNews: Picture = {
	label: "Juna am Büchertisch, daneben die Zeitungsseite mit einer Meldung und Opa, der sie liest",
	art: `${indoor("#f6dcd3", "#a8705f", "#84513f")}
	${at(576, 118, `${sheet(416, 206)}${at(0, -68, text("Pausenpost", 40, "#6b6275"))}<path d="M-188-40H188" stroke="#6b6275" stroke-width="4"/>${when("0", at(-172, -6, lines(344, 5, "#b9b2a2", 24)))}${when("1", headline(["Sensation!", "Hunderte Bücher!"], "#b8332a"))}${when("2", headline(["Das war der", "beste Tag!"], "#74408f"))}${when("3", headline(["30 Bücher", "getauscht"], "#2c7040"))}`)}
	${at(270, 394, table(230, "#c98a55", 90))}
	${when("0 2", `${at(222, 306, pile(3, 1))}${at(314, 306, pile(3, 3))}`)}${when("1", `<g class="quiver">${at(222, 306, pile(16, 1))}${at(312, 306, pile(14, 3))}</g>`)}${when("3", `${[192, 270, 348].map((x, i) => at(x, 306, pile(4, i), 0.86)).join("")}${at(270, 194, `${sheet(110, 76)}${text("30", 52, "#2c7040")}`)}`, "drop-in")}
	${at(86, 394, `${when("0", figure("juna", { mood: "think", glance: 3, right: [46, -100, 56, -120], holds: at(58, -124, pencil(56), 1, -50) }))}${when("1", figure("juna", { mood: "sing", glance: 3, left: [-48, -114, -58, -156], right: [48, -114, 58, -156] }))}${when("2", figure("juna", { mood: "happy", glance: 1, left: [-40, -96, -8, -92], right: [40, -96, 8, -92] }))}${when("3", figure("juna", { mood: "happy", glance: 3, right: [52, -106, 82, -116] }))}`)}
	${when("2", `${at(60, 150, heart(1.2))}${at(156, 130, heart(0.9))}`, "drop-in")}
	${at(560, 394, `${when("0", figure("opa", { mood: "happy", glance: -1 }))}${when("1 2", `${figure("opa", { mood: "think", glance: -2, right: [46, -100, 26, -134] })}${at(74, -156, text("?", 70, "#b8332a"))}`)}${when("3", `${figure("opa", { mood: "sing", glance: -1, right: [48, -108, 54, -140] })}${at(78, -150, tick("#2f9a4c", 1.4))}`)}`, 0.82)}`,
};

const screenLine = (value: string, y: number, colour = "#2a2430"): string => line(value, 46, y, colour, 36);
const inScreen = (...rows: [string, number][]): string => rows.map(([value, y]) => screenLine(value, y)).join("");
const markedRow = (y: number, w: number): string => `<rect x="38" y="${y - 34}" width="${w}" height="46" rx="7" fill="#ffe08a"/>`;
const title = line("Büchertausch", 46, 78, "#a5281d", 54);
export const screenText: Picture = {
	label: "Sami vor einem Bildschirm; auf dem Bildschirm ordnet sich eine Einladung Schritt für Schritt",
	art: `${indoor("#d9e3f0", "#a37c5c")}
	<path d="M300 366H374V392H300ZM240 386H434V398H240Z" fill="#54606f"/><rect x="14" y="8" width="646" height="362" rx="18" fill="#33303c"/><rect x="28" y="22" width="618" height="334" rx="6" fill="#fffdf6"/>
	${when("0", inScreen(["Büchertausch kommt alle", 78], ["wir tauschen Bücher", 130], ["Donnerstag Aula Seit bitte", 182], ["leise wir lesen auch vor", 234]))}
	${when("1", `${title}${inScreen(["kommt alle wir tauschen", 146], ["Bücher Donnerstag Aula Seit", 198], ["bitte leise wir lesen auch vor", 250])}`)}
	${when("2", `${title}${inScreen(["Kommt alle! Wir tauschen", 136], ["Bücher. Donnerstag, Aula.", 184], ["Seit bitte leise.", 262], ["Wir lesen auch vor.", 310])}`)}
	${when("3 4", `${markedRow(130, 338)}${title}${inScreen(["Donnerstag, Aula", 130], ["Kommt alle! Wir tauschen", 176], ["Bücher.", 216])}`)}
	${when("3", inScreen(["Seit bitte leise. Wir lesen vor.", 270]))}
	${when("4", `<rect x="38" y="236" width="92" height="46" rx="7" fill="#bfe8c4"/><text x="46" y="270" font-size="36" font-weight="600" fill="#2a2430"><tspan fill="#1f6b34">Seid</tspan> bitte leise. Wir lesen vor.</text>`)}
	${when("3 4", `<path d="M28 296H646V356H28Z" fill="#e6ecf4"/>${at(62, 326, tick("#2f9a4c", 0.8))}${line("Rechtschreibhilfe: 0 Fehler", 92, 340, "#33415c", 38)}`)}
	${at(730, 394, `${when("0", figure("sami", { mood: "worried", glance: -3, left: [-46, -108, -26, -140] }))}${when("1 2", figure("sami", { mood: "happy", glance: -3, left: [-50, -104, -68, -116] }))}${when("3", figure("sami", { mood: "think", glance: -3, left: [-46, -98, -26, -132] }))}${when("4", figure("sami", { mood: "sing", glance: -3, left: [-50, -110, -66, -132], right: [48, -110, 52, -150] }))}`)}`,
};

const ribbon = (d: string): string => `<path d="${d}" fill="none" stroke="#d94f70" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
export const bookmark: Picture = {
	label: "Ein Papierstreifen wird bemalt, gelocht und bekommt ein Band; am Ende steckt er in einem Buch",
	art: `<rect width="800" height="400" fill="#d9a878"/><path d="M0 60H800M0 170H800M0 290H800" stroke="#c08f5e" stroke-width="5" opacity=".6"/>
	${when("0 1", `${at(176, 122, pencil(130, "#4f94bd"), 1, -62)}${at(230, 150, pencil(130, "#d9513f"), 1, -74)}${at(120, 110, pencil(130, "#6aa65a"), 1, -48)}`)}
	${when("0 1 2 3", at(620, 118, '<path d="M-60 26C-60-14 40-34 66-4L66 26Z" fill="#54606f"/><rect x="-66" y="26" width="138" height="17" rx="6" fill="#33303c"/><circle cx="-46" cy="14" r="8" fill="#c9d2dc"/>'))}
	${when("0 1 2", at(620, 290, ribbon("M-70 14C-50-34-20 40 6-4S50-26 66 16")))}
	<g transform="translate(400 206)"><path d="M-62-158H70V172H-62Z" fill="#000" opacity=".16"/><path d="M-66-164H66V164H-66Z" fill="#fffdf6"/>
	${since(1, `<path d="M-66-96Q-44-116-22-96T22-96T66-96V-72Q44-92 22-72T-22-72T-66-72Z" fill="#4f94bd"/>${at(-26, -14, star(24, "#f2b632"))}${at(28, 32, star(24, "#d9513f"))}${at(-24, 82, star(24, "#6aa65a"))}<path d="M-66 164V126Q-44 106-22 126T22 126T66 126V164Z" fill="#4f94bd"/>`, "drop-in")}
	${since(2, '<circle cy="-134" r="14" fill="#8a5a3a"/>')}${when("2", '<g class="bounce" stroke="#c23a2b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M150-134H44M68-158L42-134 68-110"/></g>')}
	${when("3", ribbon("M0-134C-20-190-64-176-86-196M0-134C24-186 70-170 92-190"), "drop-in")}
	${when("4", `${ribbon("M0-134V-168M0-168C-40-200-66-160-4-168M0-168C40-200 66-160 4-168M-2-164L-34-120M2-164L36-122")}<circle cy="-167" r="11" fill="#b23656"/>`, "drop-in")}</g>
	${when("4", at(640, 372, `${book("#2f7a5c", 170, 220)}${at(20, -218, '<path d="M-24-30H24V20H-24Z" fill="#fffdf6"/>')}${at(20, -228, star(15, "#f2b632"))}`), "drop-in")}`,
};
