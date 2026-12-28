// Pictures of the room "Lesedeck" (Lesen und Medien).
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	arrow,
	board,
	book,
	bubble,
	clock,
	cross,
	door,
	envelope,
	grass,
	indoor,
	lines,
	moon,
	night,
	openBook,
	outdoor,
	pane,
	phone,
	sheet,

	shine,
	table,
	text,
	thought,
	tick,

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

