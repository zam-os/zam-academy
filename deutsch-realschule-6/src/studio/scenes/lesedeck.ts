// Pictures of the room "Lesedeck" (Lesen und Medien).
import { figure } from "../people";
import { at, type Picture, when } from "./picture";
import {
	arrow,
	board,
	book,
	bubble,
	chair,
	clock,
	cross,
	door,
	indoor,
	lines,
	moon,
	outdoor,
	pane,
	sheet,
	shine,
	star,
	table,
	text,
	thought,
	tick,
	waves,
} from "./props";

/* ---------- Lesestrategien: der Aushang der Bücherei ---------- */
const lens = '<circle r="46" fill="#dff1fb" opacity=".35"/><circle r="46" fill="none" stroke="#33415c" stroke-width="11"/><path d="M34 34L68 72" stroke="#33415c" stroke-width="17" stroke-linecap="round"/>';
const mark = (x: number, y: number, w: number, colour = "#ffe07a") =>
	`<rect x="${x - w / 2}" y="${y - 25}" width="${w}" height="50" rx="8" fill="${colour}"/>`;
export const libraryNotice: Picture = {
	label: "Leila steht vor einem großen Aushang der Schulbücherei",
	art: `${indoor("#dfe6f2", "#a9744a")}${at(520, 190, board(530, 350))}${at(520, 190, sheet(494, 314))}
	${when("1", mark(520, 64, 420), "drop-in")}${when("2", mark(596, 128, 220), "drop-in")}${when("3", `${mark(520, 262, 440)}${mark(520, 312, 440)}`, "drop-in")}
	${at(520, 64, text("Schulbücherei", 50, "#2f6db5"))}
	${at(392, 128, text("offen:", 42))}${at(596, 128, text("Di und Do", 42))}
	${at(392, 188, text("Frist:", 42))}${at(596, 188, text("3 Wochen", 42))}
	${at(520, 262, text("Verlängern nur, wenn", 38))}${at(520, 312, text("nicht vorgemerkt.", 38))}
	${at(130, 388, `${when("0", figure("leila", { mood: "think", glance: 5 }))}${when("1", figure("leila", { mood: "happy", glance: 5 }))}${when("2", figure("leila", { mood: "happy", glance: 5, right: [48, -118, 78, -152] }))}${when("3", figure("leila", { mood: "think", glance: 5, right: [44, -110, 18, -140] }))}`)}
	${when("1", '<path d="M290 96C420 116 640 84 750 104" fill="none" stroke="#e07a3a" stroke-width="7" stroke-dasharray="16 12" stroke-linecap="round"/>')}
	${when("2", at(752, 124, lens, 0.72), "drop-in")}
	${when("3", '<path d="M306 286H734M306 336H680" stroke="#c2452f" stroke-width="7" stroke-linecap="round"/>', "drop-in")}`,
};

/* ---------- Figuren: Mina zwischen Flur und Klassenzimmer ---------- */
const paper = (tight: boolean) =>
	`<g transform="translate(0 ${tight ? -90 : -76}) rotate(${tight ? 0 : 8})">${sheet(46, 56, lines(0, 0))}<path d="M-13-12H13M-13 0H13M-13 12H6" stroke="#8b93a7" stroke-width="4"/></g>`;
const mina = (mood: "worried" | "happy" | "think", glance: number) =>
	figure("mina", { mood, glance, left: [-42, -92, -18, -86], right: [42, -92, 18, -86], holds: paper(true) });
const brightRoom = `<path d="M430 60H800V400H430Z" fill="#fff0c4"/><path d="M430 318H800V400H430Z" fill="#d9a86f"/>${at(620, 62, pane(140, 104))}<path d="M418 40H442V400H418Z" fill="#fff4de"/>`;
const darkHall = '<rect width="800" height="400" fill="#3b3a58"/><path d="M0 318H430V400H0Z" fill="#2b2a44"/><path d="M60 80H160V318H60Z" fill="#4a4870"/><circle cx="144" cy="206" r="6" fill="#8b88b8"/><rect x="418" y="0" width="382" height="60" fill="#52507a"/>';
export const brightDoor: Picture = {
	label: "Mina steht im dunklen Flur vor dem hellen Klassenzimmer, drinnen wartet Jo",
	art: `${darkHall}${brightRoom}
	${when("0", at(290, 392, mina("worried", 0)))}
	${when("1", `${at(290, 392, mina("worried", -4))}${at(210, 88, thought(370, 104, 52, 104, `${at(0, -24, text("Vielleicht", 40))}${at(0, 24, text("lachen sie.", 40))}`))}`)}
	${when("2", at(290, 392, mina("think", 5)))}
	${when("3", `${at(530, 392, mina("happy", 5), 1.06)}`, "drop-in")}
	${at(710, 392, `${when("0 1", figure("jo", { mood: "think", glance: -4 }))}${when("2 3", figure("jo", { mood: "happy", glance: -5, left: [-44, -112, -62, -140] }))}`)}
	${when("2", '<path d="M640 196Q520 160 340 206" fill="none" stroke="#ffd166" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>', "drop-in")}`,
};
/* ---------- Perspektive: dieselbe Szene, zwei Augenpaare ---------- */
export const twoViews: Picture = {
	label: "Mina und Jo sehen einander durch eine offene Tür",
	art: `${when("0", `${darkHall}${brightRoom}${at(250, 392, mina("worried", 4))}${at(660, 392, figure("jo", { mood: "happy", glance: -4 }))}<path d="M330 232H580" stroke="#ffd166" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/>`)}
	${when("1", `<rect width="800" height="400" fill="#3b3a58"/><path d="M220 30H580V400H220Z" fill="#fff0c4"/><path d="M220 320H580V400H220Z" fill="#d9a86f"/><path d="M204 14H596V400H576V34H224V400H204Z" fill="#fff4de"/>${at(400, 306, figure("jo", { mood: "happy", left: [-46, -112, -62, -142] }))}<path d="M110 420Q150 350 262 356M690 420Q650 350 538 356" fill="none" stroke="#e07a3a" stroke-width="52" stroke-linecap="round"/>${at(400, 352, sheet(270, 130, at(-104, -40, lines(208, 4, "#5b6478", 26))))}<path d="M268 330Q292 326 296 344T272 366ZM532 330Q508 326 504 344T528 366Z" fill="#9a5f3c"/>${at(108, 82, sheet(180, 74, text("Mina", 46, "#7a3d1e")))}`)}
	${when("2", `<rect width="800" height="400" fill="#fff0c4"/><path d="M230 30H570V400H230Z" fill="#33324e"/><path d="M230 330H570V400H230Z" fill="#25243c"/><path d="M214 14H586V400H566V34H234V400H214Z" fill="#fff"/>${at(400, 366, mina("worried", 0), 0.98)}${at(400, 278, text("?", 46, "#c2452f"))}${at(116, 82, sheet(170, 74, text("Jo", 46, "#2f6db5")))}${at(690, 150, thought(190, 120, -100, 60, text("nervös?", 40)))}`)}`,
};

/* ---------- Gedicht: Regen am Fenster ---------- */
const drops = (n: number, colour = "#a9d8ea") =>
	Array.from({ length: n }, (_, i) => {
		const x = 150 + ((i * 97) % 470);
		const y = 70 + ((i * 61) % 210);
		return `<path d="M${x} ${y}l-7 26" stroke="${colour}" stroke-width="5" stroke-linecap="round"/>`;
	}).join("");
const knuckles = '<g class="quiver"><path d="M0 0C-34-10-60 6-58 34S-20 78 6 66 40 12 0 0Z" fill="#7cc3e0"/><path d="M-46 8l-14-14M-34 0l-8-20M-18-4l0-22" stroke="#7cc3e0" stroke-width="15" stroke-linecap="round"/></g>';
export const rainWindow: Picture = {
	label: "Ein Fenster bei Nacht, draußen regnet es auf den Hof",
	art: `<rect width="800" height="400" fill="#5a4a6a"/><rect x="104" y="24" width="592" height="300" rx="8" fill="#fff4de"/><rect x="122" y="42" width="556" height="264" fill="#1f2a4d"/>
	<path d="M122 236H678V306H122Z" fill="#2c3a66"/><path d="M560 126V262" stroke="#8b93a7" stroke-width="9"/><path d="M536 126H584L576 104H544Z" fill="#8b93a7"/><path d="M540 128L470 284H650L580 128Z" fill="#ffe9a8" opacity=".35"/>${drops(26)}
	<path d="M400 42V306M122 172H678" stroke="#fff4de" stroke-width="13"/><path d="M80 324H720V350H80Z" fill="#e8d3b0"/>
	${when("a1 v1", `${at(330, 116, knuckles)}<g fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"><path d="M360 84l20-16M372 110l26-4M366 138l22 12"/></g>`, "drop-in")}
	${when("b0+!v1+!v2+!v3+!v4", `${at(236, 376, text("leise", 42, "#fff"))}${at(564, 376, text("Nacht", 42, "#fff"))}${at(400, 376, cross("#ff9c8f", 1))}`)}
	${when("b1", `${at(236, 376, text("sacht", 42, "#ffd166"))}${at(564, 376, text("Nacht", 42, "#ffd166"))}<path d="M314 378Q396 352 478 378" fill="none" stroke="#ffd166" stroke-width="7" stroke-linecap="round"/>`, "drop-in")}
	${when("v1", at(400, 376, text("Klopf, klopf!", 42, "#fff")), "drop-in")}
	${when("v2", `${moon(230, 92, 26)}${at(400, 376, text("der Hof liegt still", 42, "#fff"))}`, "drop-in")}
	${when("v3", `${at(400, 232, text("Plitsch, platsch!", 60, "#bfe9ff", 'stroke="#1f2a4d" stroke-width="12" paint-order="stroke" stroke-linejoin="round"'))}`, "drop-in")}
	${when("v4", at(400, 376, text("Wer hört es?", 44, "#ffd166")), "drop-in")}`,
};

/* ---------- Sachtexte: ein Tisch, drei Fragen ---------- */
const swap = (w = 330) => `${table(w, "#e8c48a", 92)}`;
const stack = `${at(-90, -92, book("#d9513f"))}${at(-32, -92, book("#4f94bd"))}${at(26, -92, book("#7fae5c"))}`;
export const swapTable: Picture = {
	label: "Der Büchertauschtisch der Klasse 6b",
	art: `${indoor("#e4ecd8", "#b98555")}
	${when("0", `${at(400, 372, `${swap()}${stack}`)}${at(400, 90, text("?", 90, "#c2452f"))}`)}
	${when("1", `${at(400, 372, `${swap()}${stack}`)}${at(150, 384, figure("lina", { mood: "happy", glance: 4, right: [46, -110, 66, -138] }))}${at(660, 384, figure("sami", { mood: "happy", glance: -4, left: [-46, -110, -66, -138] }))}${at(400, 72, sheet(520, 90, text("Montag: 6b eröffnet!", 44, "#c2452f"), "#fff3cf"))}`, "drop-in")}
	${when("2", `${at(400, 372, swap(470))}<path d="M165 236H635" stroke="#2f6db5" stroke-width="7"/><path d="M165 216V256M635 216V256" stroke="#2f6db5" stroke-width="7" stroke-linecap="round"/>${at(400, 190, text("1 Meter", 52, "#2f6db5"))}${at(400, 86, text("rechteckig, hell", 46))}`, "drop-in")}
	${when("3", `${at(400, 372, swap())}${at(330, 280, book("#d9513f", 70, 90))}${at(490, 250, '<circle r="34" fill="#f2b632" stroke="#b98312" stroke-width="6"/>')}${at(330, 90, text("1", 62, "#c2452f"))}${at(490, 90, text("2", 62, "#c2452f"))}${arrow(330, 124, 330, 172, "#c2452f", 10)}${arrow(490, 208, 490, 134, "#c2452f", 10)}${at(150, 200, text("ablegen", 42))}${at(674, 200, text("nehmen", 42))}`, "drop-in")}`,
};

/* ---------- Fahrplan und Schaubild ---------- */
const bus = `<rect x="-120" y="-104" width="240" height="92" rx="14" fill="#f2b632"/><path d="M-104-90H-56V-54H-104ZM-46-90H2V-54H-46ZM12-90H60V-54H12Z" fill="#cfeaf6"/><path d="M72-90H112V-34H72Z" fill="#cfeaf6"/><circle cx="-70" cy="-10" r="19" fill="#22252e"/><circle cx="66" cy="-10" r="19" fill="#22252e"/><circle cx="-70" cy="-10" r="8" fill="#c9ced9"/><circle cx="66" cy="-10" r="8" fill="#c9ced9"/>`;
const plan = (look: string, chosen: number) =>
	when(
		look,
		`<rect x="352" y="${98 + chosen * 58}" width="420" height="56" fill="#bfe6c4"/>${[0, 1, 2].filter((i) => i < chosen).map((i) => `<path d="M366 ${126 + i * 58}H758" stroke="#c2452f" stroke-width="6"/>`).join("")}`,
	);
export const busStop: Picture = {
	label: "Ein Fahrplan mit drei Fahrten, daneben wartet Sami an der Haltestelle",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#b9bfca")}${at(562, 176, sheet(460, 300))}
	${plan("0", 0)}${plan("1", 1)}${plan("2", 2)}
	${at(418, 66, text("Fahrt", 38, "#2f6db5"))}${at(550, 66, text("ab", 38, "#2f6db5"))}${at(698, 66, text("an", 38, "#2f6db5"))}<path d="M352 96H772M478 40V270M624 40V270" stroke="#c9ced9" stroke-width="4"/>
	${[["A", "14:10", "14:28"], ["B", "14:30", "14:48"], ["C", "14:50", "15:08"]].map(([a, b, c], i) => `${at(418, 128 + i * 58, text(a, 42))}${at(550, 128 + i * 58, text(b, 42))}${at(698, 128 + i * 58, text(c, 42))}`).join("")}
	${at(110, 382, figure("sami", { mood: "think", glance: 4 }))}
	${at(196, 96, `${when("0", clock(14, 5, 56))}${when("1", clock(14, 20, 56))}${when("2", clock(14, 35, 56))}${when("3", clock(14, 55, 56))}`)}
	${when("0", at(270, 392, bus, 0.8))}${when("1", at(720, 392, bus, 0.5))}${when("2", at(780, 392, bus, 0.45))}
	${when("3", `${[0, 1, 2].map((i) => `<path d="M366 ${126 + i * 58}H758" stroke="#c2452f" stroke-width="6"/>`).join("")}${at(560, 366, text("weg!", 56, "#c2452f"))}`)}`,
};
const bar = (x: number, votes: number, colour: string, name: string) =>
	`<rect x="${x - 44}" y="${322 - votes * 30}" width="88" height="${votes * 30}" fill="${colour}"/>${at(x, 298 - votes * 30, text(String(votes), 42))}${at(x, 354, text(name, 40))}`;
export const bookVotes: Picture = {
	label: "Säulendiagramm: Abenteuer 8, Tiere 6, Fantasie 4, Sachbuch 2 Stimmen",
	art: `<rect width="800" height="400" fill="#fffdf6"/>${[2, 4, 6, 8].map((n) => `<path d="M70 ${322 - n * 30}H780" stroke="#e3dfd2" stroke-width="3"/>`).join("")}
	${bar(142, 8, "#e07a3a", "Abenteuer")}${bar(320, 6, "#4f94bd", "Tiere")}${bar(486, 4, "#8f5aa8", "Fantasie")}${bar(692, 2, "#5b9a52", "Sachbuch")}
	<path d="M70 40V322H786" fill="none" stroke="#5b6478" stroke-width="6"/>${at(560, 60, text("20 Kinder", 44, "#7a4a1e"))}`,
};

/* ---------- Recherche: drei Fundstellen ---------- */
const laptop = (inside: string) =>
	`<rect x="-110" y="-160" width="220" height="146" rx="9" fill="#33303c"/><rect x="-99" y="-149" width="198" height="124" fill="#eaf4f7"/><path d="M-132-14H132L118 0H-118Z" fill="#8b93a7"/>${inside}`;
export const threeSources: Picture = {
	label: "Drei Fundstellen: ein Aushang, ein alter Blog und die Schulordnung",
	art: `${indoor("#e6e0f0", "#a9744a")}
	${when("1", at(140, 168, shine(150, "#d9f5c8")), "drop-in")}
	${at(140, 168, sheet(220, 236, `${at(0, -80, text("Bücherei", 42, "#2f6db5"))}${at(0, -16, text("Di + Do", 46))}${at(0, 34, text("Pause", 42))}${at(0, 88, text("aktuell", 38, "#24693a"))}`))}
	${at(420, 372, table(290))}${at(420, 286, laptop(`${at(0, -118, text("Blog", 44, "#a5441a"))}${at(0, -74, text("täglich!", 40))}`), 0.95)}
	${at(680, 250, `<rect x="-100" y="-126" width="200" height="232" rx="8" fill="#3c6e8d"/><rect x="-96" y="-114" width="192" height="86" rx="4" fill="#fffdf6"/>${at(0, -90, text("Schul-", 40))}${at(0, -54, text("ordnung", 40))}`)}
	${when("0", at(520, 66, text("Wann ist offen?", 50, "#7a4a1e")))}
	${when("1", at(420, 70, sheet(200, 84, tick("#2f9a4c", 1.6))), "drop-in")}
	${when("2", `${at(480, 66, sheet(370, 76, text("3 Jahre alt!", 46, "#c2452f")))}<path d="M330 150L510 262M510 150L330 262" stroke="#c2452f" stroke-width="11" stroke-linecap="round" opacity=".85"/>`, "drop-in")}
	${when("3", `${at(530, 58, sheet(450, 76, text("steht nichts drin", 46, "#7a4a1e")))}${at(680, 320, text("?", 74, "#fff"))}`, "drop-in")}`,
};


/* ---------- Kernaussagen: die Wortpresse ---------- */
const press = (y: number) =>
	`<path d="M216 40H528V66H216Z" fill="#54606f"/><path d="M228 60V360M516 60V360" stroke="#54606f" stroke-width="22"/><path d="M372 30V${y}" stroke="#8b93a7" stroke-width="20"/><path d="M332 24H412" stroke="#c2452f" stroke-width="16" stroke-linecap="round"/><rect x="242" y="${y}" width="260" height="22" rx="5" fill="#33415c"/>`;
const block = (h: number, inside: string) =>
	`<rect x="250" y="${352 - h}" width="244" height="${h}" rx="6" fill="#fffdf6"/>${inside}`;
export const wordPress: Picture = {
	label: "Elif steht an einer Presse, in der ein langer Text liegt",
	art: `${indoor("#dcebe2", "#a9744a")}
	${when("0", `${press(84)}${block(240, at(268, 130, lines(206, 14, "#8b93a7", 16)))}`)}
	${when("1", `${press(150)}${block(174, `${at(268, 196, lines(206, 2, "#8b93a7", 16))}${at(372, 240, text("gut erhalten", 38, "#2f6db5"))}${at(268, 274, lines(206, 1))}${at(372, 308, text("eine Marke", 38, "#2f6db5"))}${at(268, 338, lines(206, 1))}`)}${at(676, 166, text("zum Beispiel", 36, "#7a5a45"), 1, -6)}${at(676, 244, text("noch einmal", 36, "#7a5a45"), 1, 5)}`)}
	${when("2", `${press(172)}${block(150, `${at(372, 230, text("gut erhalten!", 37, "#c2452f"))}${at(372, 278, text("1 Buch ab", 38, "#2f6db5"))}${at(372, 326, text("1 Marke", 38, "#2f6db5"))}`)}${at(660, 220, star(56))}`)}
	${when("3", `${press(272)}${block(54, at(372, 326, text("Bücher", 40, "#2f6db5")))}${at(676, 166, text("gut erhalten", 38, "#c2452f"), 1, -8)}${at(676, 252, text("Marke", 42, "#c2452f"), 1, 6)}`)}
	<path d="M202 352H542V378H202Z" fill="#33415c"/>
	${at(104, 388, `${when("0 1", figure("elif", { mood: "happy", glance: 5, right: [48, -108, 78, -122] }))}${when("2", figure("elif", { mood: "sing", glance: 5, left: [-46, -124, -58, -168], right: [46, -124, 58, -168] }))}${when("3", figure("elif", { mood: "worried", glance: 5, left: [-44, -120, -26, -150], right: [44, -120, 26, -150] }))}`)}`,
};

/* ---------- Sagen: drei Bilder aus drei Welten ---------- */
const frame = (x: number, inside: string, sky: string) =>
	`<g transform="translate(${x} 0)"><rect x="-122" y="24" width="244" height="352" rx="18" fill="#7a4d2c"/><rect x="-112" y="34" width="224" height="332" rx="12" fill="${sky}"/>${inside}</g>`;
const bell = '<path d="M-26 20C-18 8-20-28 0-30 20-28 18 8 26 20Z" fill="#f2b632"/><path d="M-30 22H30" stroke="#b98312" stroke-width="8" stroke-linecap="round"/><circle cy="30" r="7" fill="#b98312"/>';
const dragon = (fire: boolean) =>
	`<path d="M-40 60C-80 40-70-10-30-14-4-16 4-40-10-56" fill="none" stroke="#4c9a5b" stroke-width="34" stroke-linecap="round"/><path d="M-36-10L-84-70-66-20-92-24-52 6Z" fill="#357545"/><path d="M-34-74C-20-96 22-90 38-70L48-54C30-46-6-44-24-50Z" fill="#4c9a5b"/><path d="M-22-82L-34-108-6-90Z" fill="#357545"/><circle cx="4" cy="-74" r="7" fill="#fff3cf"/><circle cx="6" cy="-74" r="3.500" fill="#2a2024"/><path d="M-40 62C-10 78 30 74 52 56" fill="none" stroke="#4c9a5b" stroke-width="16" stroke-linecap="round"/>${fire ? '<path d="M50-56C72-70 92-54 106-66 98-46 104-36 92-28 78-34 62-38 50-48Z" fill="#f2853a"/><path d="M52-54C66-60 78-52 88-54 80-44 66-42 52-48Z" fill="#ffd166"/>' : ""}`;
const bull = '<path d="M-44-4V44M-22 0V44M26 0V44M46-6V44" stroke="#e8e2d4" stroke-width="15" stroke-linecap="round"/><path d="M-60-34C-58-62-20-60 10-58 40-60 62-46 60-18 56 12 20 12-14 10-46 10-62-6-60-34Z" fill="#fffaf0"/><path d="M-60-30C-78-24-80 4-74 20" fill="none" stroke="#e8e2d4" stroke-width="7" stroke-linecap="round"/><path d="M36-78C44-92 78-92 86-74 92-54 82-34 66-32 46-34 34-56 36-78Z" fill="#fffaf0"/><path d="M42-84C28-92 26-108 34-114M82-84C96-92 98-108 90-114" fill="none" stroke="#c9a227" stroke-width="8" stroke-linecap="round"/><circle cx="56" cy="-66" r="4" fill="#2a2024"/><circle cx="76" cy="-66" r="4" fill="#2a2024"/><ellipse cx="68" cy="-44" rx="13" ry="8" fill="#f0c9b8"/>';
const flash = '<path d="M8-54L-18 4H2L-10 52 26-12H6L22-54Z" fill="#ffd166" stroke="#fff6d8" stroke-width="4" stroke-linejoin="round"/>';
export const threeWorlds: Picture = {
	label: "Drei Bilder: ein Felsen bei Nacht, eine Gestalt vor einem Drachen, ein weißer Stier am Meer",
	art: `<rect width="800" height="400" fill="#efdcbb"/>
	${frame(136, `${when("rock", '<g fill="#ffe9a0" opacity=".2"><circle cy="196" r="104"/><circle cy="196" r="78"/></g>')}<path d="M-112 366V300C-60 280-20 296 20 288S90 292 112 284V354a12 12 0 0 1-12 12H-100Z" fill="#3b5a4c"/><path d="M-60 300C-62 210-34 150-4 138 26 150 50 210 56 298Z" fill="#8b93a7"/><path d="M-26 298C-34 240-20 190-4 160" fill="none" stroke="#6b7488" stroke-width="7"/><path d="M62 312h34v-26l-17-18-17 18Z" fill="#c98a5a"/><circle cx="-76" cy="74" r="20" fill="#fff0b8"/>${when("rock", `${at(0, 214, bell, 1.1)}${at(38, 202, waves("#ffd166", 2))}`, "drop-in")}${when("rock", at(0, 338, text("Glockenfelsen", 34, "#fff6e2", 'textLength="204" lengthAdjust="spacingAndGlyphs"')), "drop-in")}`, "#28305c")}
	${frame(400, `<path d="M-112 366V270L-70 170-30 236 20 130 70 220 112 168V354a12 12 0 0 1-12 12H-100Z" fill="#7d6a8c"/><path d="M-112 366V318H112V354a12 12 0 0 1-12 12H-100Z" fill="#5a4a63"/>${at(-26, 268, `${when("!hero", dragon(false))}${when("hero", dragon(true))}`, 0.9)}${at(82, 356, `${figure("theseus", { mood: "happy", glance: -5, left: [-40, -108, -52, -92], holds: '<circle cx="-54" cy="-92" r="26" fill="#c9553d" stroke="#f2b632" stroke-width="6"/>' })}<path d="M34-70L46-154" stroke="#dfe6f2" stroke-width="9" stroke-linecap="round"/>`, 0.62)}${when("hero", at(6, 78, sheet(196, 60, text("Siegfried", 40))), "drop-in")}`, "#f1b98a")}
	${frame(664, `<path d="M-112 190H112V300H-112Z" fill="#4f9fd0"/><path d="M-112 214q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0" fill="none" stroke="#d8f1f8" stroke-width="5"/><path d="M-112 366V286Q0 262 112 290V354a12 12 0 0 1-12 12H-100Z" fill="#f0d9a0"/>${when("bull", at(56, 130, flash))}${at(-10, 306, bull)}${when("bull", at(-26, 78, sheet(140, 60, text("Zeus", 42))), "drop-in")}`, "#bfe3f0")}`,
};
/** A saga that the child builds: each good line adds something. */
export const giantStep: Picture = {
	label: "Ein kleiner See in der Form eines Fußes, dahinter Berge",
	art: `${outdoor("#c9b8e0", "#f7e3c4", "#9cb77c", "#7fa562")}<path d="M60 268L190 90 300 250 400 130 540 268Z" fill="#8f8aa8"/><path d="M190 90L156 136 200 150 226 142ZM400 130L374 162 410 172 432 160Z" fill="#fff"/><path d="M0 300C170 270 330 286 480 300S700 318 800 296V400H0Z" fill="#7fa562"/>
	<path d="M250 340C250 306 330 300 400 312 460 320 520 306 540 330 552 362 500 372 440 364 380 358 330 378 290 372 262 368 250 358 250 340Z" fill="#4f9fd0"/><g fill="#4f9fd0"><circle cx="566" cy="312" r="13"/><circle cx="582" cy="332" r="11"/><circle cx="582" cy="354" r="9"/></g>
	${when("m2 m3", `<path d="M470 0L446 236C440 262 470 278 520 276L592 274C612 270 606 250 586 244L548 232 566 0Z" fill="#8a5a78"/><path d="M448 224C446 262 470 280 520 278L592 276C614 270 606 248 586 242L548 230Z" fill="#e0b08a"/><g fill="#e0b08a"><circle cx="602" cy="258" r="13"/></g><path d="M462 60H562M458 120H558" stroke="#6b4060" stroke-width="8" opacity=".5"/>`, "drop-in")}
	${when("m1 m2 m3", at(160, 60, sheet(270, 66, text("bei Moorbach", 38))), "drop-in")}
	${when("m3", `${at(126, 336, sheet(218, 60, text("Riesentritt", 36), "#fff3cf"))}<path d="M126 366V396" stroke="#7a5a3a" stroke-width="10"/>`, "drop-in")}`,
};

/* ---------- Schwank: die Tür im Auge ---------- */
const twoBoxes = `${at(0, -58, '<rect x="-46" y="-50" width="92" height="50" rx="4" fill="#c98f5a"/><path d="M-46-34H46" stroke="#a06d3d" stroke-width="5"/>')}${at(0, -108, '<rect x="-38" y="-44" width="76" height="44" rx="4" fill="#d9a878"/><path d="M-38-30H38" stroke="#a06d3d" stroke-width="5"/>')}`;
export const doorWatch: Picture = {
	label: "Der Hausmeister spricht mit Jona, neben ihnen ist eine geschlossene Tür",
	art: `${indoor("#dfe6f2", "#a9744a")}${at(420, 312, door("#3c8d8a"), 1.1)}
	${when("0", `${at(620, 386, figure("wart", { mood: "happy", glance: -5, left: [-48, -110, -74, -132] }))}${at(180, 386, figure("jona", { mood: "happy", glance: 5 }))}${at(530, 52, bubble(500, 80, 70, 84, text("Halte die Tür im Auge!", 40)))}`)}
	${when("1 2 3", `<g transform="translate(190 386) scale(-1 1)">${chair("#d9513f")}${figure("jona", { mood: "think", glance: -7, seated: true })}</g>`)}
	${when("1 2", '<path d="M232 230L346 180M232 236L346 250" stroke="#f2b632" stroke-width="8" stroke-dasharray="3 15" stroke-linecap="round"/>')}
	${when("2 3", `${at(630, 386, figure("wart", { mood: "worried", glance: -5, left: [-40, -84, -30, -64], right: [40, -84, 30, -64], holds: twoBoxes }))}<path d="M584 176q-12 16 0 22 12-6 0-22Z" fill="#6fb7d6"/>`)}
	${when("2", at(606, 60, bubble(330, 80, 14, 84, text("Öffne doch!", 42, "#c2452f"))), "drop-in")}
	${when("3", `${at(330, 52, bubble(620, 80, -130, 128, text("Ich halte sie doch im Auge!", 40)))}`, "drop-in")}`,
};

/* ---------- Leserolle: was aus der Papprolle kommt ---------- */
const field = (i: number, word: string, icon: string, y: number, colour: string) =>
	`<g transform="translate(${232 + i * 124} ${y})"><path d="M-58-66V66" stroke="#d8c49a" stroke-width="4" stroke-dasharray="7 7"/>${at(0, -22, icon)}${at(0, 38, text(word, 36, colour))}</g>`;
const tube = (y: number, colour: string, n: string) =>
	`<rect x="28" y="${y - 78}" width="118" height="156" rx="20" fill="${colour}"/><path d="M28 ${y - 48}H146M28 ${y + 48}H146" stroke="#fff" stroke-width="7" opacity=".55"/><ellipse cx="146" cy="${y}" rx="16" ry="70" fill="#4a3324"/>${at(82, y, text(n, 72, "#fffdf6"))}`;
const strip = (w: number, y: number) =>
	`<path d="M146 ${y - 66}H${146 + w}V${y + 66}H146Z" fill="#fffaf0"/><path d="M146 ${y - 66}H${146 + w}M146 ${y + 66}H${146 + w}" stroke="#e0cfa6" stroke-width="4"/><rect x="${140 + w}" y="${y - 74}" width="16" height="148" rx="8" fill="#c98a55"/>`;
const quote = text("„ “", 66, "#24693a");
export const paperRoll: Picture = {
	label: "Zwei Papprollen auf einem Tisch, aus der ersten schaut ein Papierstreifen",
	art: `<rect width="800" height="400" fill="#c99a6b"/><path d="M0 60H800M0 150H800M0 240H800M0 330H800" stroke="#b5854f" stroke-width="5"/>
	${when("0", strip(18, 110))}${when("1", strip(148, 110))}${when("2", strip(396, 110))}${when("3 4", strip(640, 110))}
	${when("1 2 3 4", field(0, "Titel", at(0, 24, book("#d9513f", 40, 52)), 110, "#a5441a"), "drop-in")}
	${when("2 3 4", `${field(1, "Inhalt", '<path d="M-34-20H34V26H-34Z" fill="#bfe3f0"/><path d="M-34 26L-8-6 10 14 20 4 34 26Z" fill="#6aa65a"/><circle cx="20" cy="-8" r="8" fill="#ffc94d"/>', 110, "#2f6db5")}${field(2, "Beleg", quote, 110, "#24693a")}`, "drop-in")}
	${when("3 4", `${field(3, "Frage", text("?", 72, "#8f5aa8"), 110, "#6b3a8a")}${field(4, "Urteil", star(28), 110, "#7a5a10")}`, "drop-in")}
	${tube(110, "#c9553d", "1")}${when("4", strip(640, 298), "drop-in")}${tube(298, "#3c8d8a", "2")}${when("4", at(468, 298, text("wartet auf Buch 2 …", 42, "#7a5a45")), "drop-in")}`,
};
/** A week of reading: the days that are set light up, the pile grows. */
const WEEK = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const READS = [[0, 2, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 5, 6]];
export const readingWeek: Picture = {
	label: "Ein Wochenplan mit sieben Tagen, daneben ein Buch mit Lesezeichen",
	art: `${indoor("#e2ecf4", "#a9744a")}${at(470, 136, sheet(620, 200))}${at(470, 74, text("Meine Lesewoche", 44))}
	${WEEK.map((day, i) => {
		const x = 212 + i * 86;
		return `<rect x="${x - 36}" y="114" width="72" height="106" rx="12" fill="#e6e9f0"/>${READS.map((days, d) => (days.includes(i) ? when(`d${d}`, `<rect x="${x - 36}" y="114" width="72" height="106" rx="12" fill="#ffd98a"/>`) : "")).join("")}${at(x, 144, text(day, 38))}${READS.map((days, d) => (days.includes(i) ? [5, 10, 15, 20].map((n, k) => when(`d${d}+s${k}`, at(x, 192, text(String(n), 40, "#a5441a")))).join("") : "")).join("")}`;
	}).join("")}
	${at(92, 384, figure("lio", { mood: "happy", glance: 3, left: [-40, -84, -14, -84], right: [36, -84, 10, -84], holds: '<path d="M-30-104L-2-96 26-104V-72L-2-64-30-72Z" fill="#fff8e6" stroke="#c9a26a" stroke-width="3"/>' }))}
	${at(470, 384, table(420, "#c98a55", 82))}${at(360, 302, book("#3c8d8a", 70, 34))}${at(590, 272, text("180 Seiten", 42))}`,
};

/* ---------- Medienfunktionen: drei Messgeräte ---------- */
const gauge = (x: number, word: string, colour: string, levels: [looks: string, level: number][]) =>
	`<g transform="translate(${x} 0)"><rect x="-42" y="70" width="84" height="230" rx="42" fill="#fff" stroke="#54606f" stroke-width="7"/>${levels
		.map(([looks, level]) => (level ? when(looks, `<rect x="-29" y="${288 - level * 68}" width="58" height="${level * 68}" rx="29" fill="${colour}"/>`) : ""))
		.join("")}<path d="M-22 224h16M-22 156h16" stroke="#54606f" stroke-width="5"/>${at(0, 334, text(word, 38))}</g>`;
const mask = '<path d="M-36-34C-14-24 14-24 36-34 38 6 22 38 0 42-22 38-38 6-36-34Z" fill="#f2b632"/><path d="M-22-8q8-10 16 0M6-8q8-10 16 0" fill="none" stroke="#2a2024" stroke-width="6" stroke-linecap="round"/><path d="M-18 10Q0 34 18 10Z" fill="#2a2024"/>';
const museum = '<path d="M-52-14L0-46 52-14Z" fill="#c98a55"/><path d="M-46 36H46V46H-46Z" fill="#c98a55"/><path d="M-36-10V34M-12-10V34M12-10V34M36-10V34" stroke="#e8c48a" stroke-width="12"/>';
const boat = '<path d="M-48 14H48L32 40H-32Z" fill="#8a5a34"/><path d="M0 12V-48" stroke="#5c4632" stroke-width="7"/><path d="M5-44L38 4H5Z" fill="#fffdf6"/><path d="M-54 44q14-10 27 0t27 0 27 0 27 0" fill="none" stroke="#fff" stroke-width="6"/>';
const media = (looks: string, sky: string, inside: string) =>
	when(looks, `<rect x="46" y="54" width="218" height="260" rx="8" fill="${sky}"/><g transform="translate(155 184)">${inside}</g>`, "drop-in");
export const mediaMeter: Picture = {
	label: "Ein Tablet, daneben drei Messgeräte mit den Namen Spaß, Wissen und Austausch",
	art: `<rect width="800" height="400" fill="#dfe8f2"/><rect x="26" y="34" width="258" height="306" rx="24" fill="#2f2a3a"/><rect x="46" y="54" width="218" height="260" rx="8" fill="#eaf4f7"/><circle cx="155" cy="327" r="6" fill="#7d7796"/>
	${media("1", "#fff0c9", `${at(0, -30, museum, 1.35)}${at(0, 78, text("offen ab 10", 36))}`)}${media("2", "#3f5a8c", at(0, 0, boat, 1.7))}${media("3", "#d9efe0", `<g transform="translate(0 130)">${figure("opa", { mood: "happy", right: [50, -120, 66, -150] })}</g>`)}${media("4", "#efe0f6", `${at(0, -52, text("?", 110, "#8f5aa8"))}${at(-48, 66, tick("#2f9a4c", 1.6))}${at(50, 66, cross("#c2452f", 1.4))}`)}
	${gauge(350, "Spaß", "#f2a33a", [["1", 0], ["2", 3], ["3", 1], ["4", 2]])}${gauge(496, "Wissen", "#4f94bd", [["1", 3], ["2", 0], ["3", 0], ["4", 3]])}${gauge(684, "Austausch", "#59a84d", [["1", 0], ["2", 0], ["3", 3], ["4", 0]])}`,
};
/** The same meters with sliders: a = Spaß, b = Wissen, c = Austausch. */
export const meterDesk: Picture = {
	label: "Drei Messgeräte zum Einstellen: Spaß, Wissen und Austausch",
	art: `<rect width="800" height="400" fill="#e8e2f2"/>${[
		["a", "Spaß", "#f2a33a", mask],
		["b", "Wissen", "#4f94bd", text("i", 92, "#2f6db5")],
		["c", "Austausch", "#59a84d", at(0, 0, bubble(92, 60, -30, 46, '<circle cx="-24" r="7" fill="#24693a"/><circle r="7" fill="#24693a"/><circle cx="24" r="7" fill="#24693a"/>'))],
	]
		.map(([id, word, colour, icon], i) => `${gauge(200 + i * 245, word, colour, [[`${id}1`, 1.4], [`${id}2`, 3]])}${at(96 + i * 245, 186, icon, 1.1)}`)
		.join("")}`,
};

/* ---------- Medienkritik: wer im Dunkeln steht ---------- */
const barrow = '<path d="M-44-40H34L20-12H-26Z" fill="#c9553d"/><path d="M-44-40L-78-52M20-12L34 0" stroke="#54606f" stroke-width="7" stroke-linecap="round"/><circle cx="26" cy="-6" r="14" fill="#33303c"/><path d="M-36-42C-20-66 14-66 28-42Z" fill="#7a4d2c"/>';
const can = '<path d="M-18-32H18V0H-18Z" fill="#3c8d8a"/><path d="M18-18L42-40M-18-28C-38-30-36-4-18-6" fill="none" stroke="#3c8d8a" stroke-width="7" stroke-linecap="round"/>';
const sprout = (x: number, y: number, colour: string) =>
	`<path d="M${x} ${y}V${y - 34}" stroke="#4f9150" stroke-width="6"/><path d="M${x} ${y - 14}q-18-2-20-18 18 0 20 18ZM${x} ${y - 18}q18-2 20-18-18 0-20 18Z" fill="#59a84d"/><circle cx="${x}" cy="${y - 42}" r="12" fill="${colour}"/>`;
const helper = (id: string, x: number, person: string, extra: string, word: string) =>
	`${when(`!${id}`, `<g style="filter:brightness(.34) saturate(.4)">${at(x, 352, person, 0.8)}${extra}</g>`)}${when(id, `<ellipse cx="${x}" cy="268" rx="66" ry="118" fill="#fff2b0" opacity=".45"/>${at(x, 352, person, 0.8)}${extra}`)}${when(id, at(x, 118, sheet(138, 56, text(word, 38), "#fff3cf")), "drop-in")}`;
export const gardenFilm: Picture = {
	label: "Eine Leinwand im Kino: Eine Heldin steht im Scheinwerferlicht, drei andere stehen im Dunkeln",
	art: `<rect width="800" height="400" fill="#1c1a2c"/><rect x="24" y="18" width="752" height="350" rx="8" fill="#4a5a78"/><path d="M24 260C200 226 420 240 776 252V360a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8Z" fill="#3f6b48"/>
	<path d="M400 18L292 366H512Z" fill="#fff2b0" opacity=".55"/>${[340, 372, 436, 468].map((x, i) => sprout(x, 362, ["#e9574b", "#ffd166", "#f4a6c0", "#ff9f6b"][i])).join("")}
	${at(402, 356, figure("mira", { mood: "sing", left: [-46, -124, -58, -168], right: [46, -124, 58, -168] }), 0.95)}${at(402, 72, star(26))}
	${helper("soil", 118, figure("sam", { mood: "happy", glance: 3, right: [44, -100, 52, -74] }), at(204, 356, barrow, 0.86), "gräbt")}${helper("water", 582, figure("lina", { mood: "happy", glance: -3, left: [-42, -96, -48, -72] }), at(538, 318, can, 0.9), "gießt")}${helper("plan", 706, figure("tom", { mood: "think", glance: -3, right: [40, -96, 16, -88], left: [-40, -96, -16, -88], holds: '<rect x="-30" y="-106" width="60" height="40" rx="3" fill="#cfe6fb"/><path d="M-20-94H18M-20-82H8" stroke="#2f6db5" stroke-width="4"/>' }), "", "plant")}
	<path d="M60 400C60 380 84 372 100 372S140 380 140 400ZM200 400C200 380 224 372 240 372S280 380 280 400ZM340 400C340 380 364 372 380 372S420 380 420 400ZM480 400C480 380 504 372 520 372S560 380 560 400ZM620 400C620 380 644 372 660 372S700 380 700 400Z" fill="#0f0e1a"/>`,
};
