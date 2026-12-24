// Pictures of the second stop: with the host family in Bristol, at Sam's
// house, in the garden, through the year, at the market and in the shop.
import { figure, head, type Who } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	glow,
	INK,
	label,
	line,
	PURPLE,
	RED,
	speech,
	TEAL,
} from "./ink";
import { at, type Picture, when } from "./picture";
import {
	clock,
	cloud,
	dog,
	grass,
	house,
	indoor,
	moon,
	night,
	outdoor,
	pane,
	shine,
	star,
	sun,
	table,
	text,
	tree,
} from "./props";

/* ---------- Good morning, good night ---------- */
const toast = `<path d="M-26 0V-34C-36-46-22-58 0-58S36-46 26-34V0Z" fill="#e0a45c" stroke="#a9713a" stroke-width="4"/>`;
const plateOf = (inside: string): string =>
	`<ellipse rx="52" ry="12" fill="#fff" stroke="#c9d3dc" stroke-width="4"/>${inside}`;
const bed = `<path d="M-150-54H150V-14H-150Z" fill="#7a5a86"/><path d="M-160-120H-144V0H-160ZM144-84H160V0H144Z" fill="#5c4632"/><rect x="60" y="-88" width="84" height="38" rx="16" fill="#fff"/><path d="M-146-74C-80-96 0-92 66-78V-40H-146Z" fill="#5b8fd0"/>`;
export const dayRound: Picture = {
	label:
		"Zimmer der Gastfamilie in Bristol: Himmel im Fenster und Uhr zeigen Morgen, Nachmittag, Abend oder Nacht; Leo und Mrs Taylor grüßen sich",
	art: `${indoor("#f4e3c4", "#b98555")}
	${when("0", at(50, 54, `${pane(190, 150, "#cfeaf4")}${sun(48, 98, 20)}`))}${when("1", at(50, 54, `${pane(190, 150, "#8fd0ec")}${sun(140, 38, 24)}`))}${when("2", at(50, 54, `${pane(190, 150, "#f2a468")}${sun(150, 106, 20)}`))}${when("3", at(50, 54, `${pane(190, 150, "#26305e")}${moon(126, 44, 18)}`))}
	${when("0", at(330, 118, clock(7, 45, 56)))}${when("1", at(330, 118, clock(2, 30, 56)))}${when("2", at(330, 118, clock(6, 30, 56)))}${when("3", at(330, 118, clock(9, 0, 56)))}
	${when("0 1 2", at(472, 390, figure("taylor", { mood: "happy", glance: 4, right: [48, -112, 66, -138] })))}
	${when("0", `${at(610, 390, table(170))}${at(610, 296, plateOf(`${at(-16, 0, toast, 0.8, -8)}${at(16, 0, toast, 0.8, 10)}`))}`)}
	${when("0 1", at(736, 390, figure("leo", { mood: "happy", glance: -4, left: [-46, -112, -60, -140] })))}
	${when("2", at(720, 390, figure("leo", { mood: "happy", glance: -4, left: [-46, -112, -60, -140], holds: `<g transform="translate(34 -36)"><circle r="24" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M0-10L10-2 6 9H-6L-10-2Z" fill="${INK}"/></g>` })))}
	${when("3", `${at(594, 392, bed)}${at(692, 298, head("leo", "happy"), 1.05)}${at(400, 390, figure("taylor", { mood: "happy", glance: 4, right: [50, -118, 60, -150] }))}`)}
	${when("0", speech(604, 86, "Good morning!", 116, 104), "drop-in")}${when("1", speech(588, 86, "Good afternoon!", 130, 104), "drop-in")}${when("2", speech(604, 86, "Good evening!", 106, 104), "drop-in")}${when("3", speech(604, 86, "Good night!", -150, 96), "drop-in")}`,
};

/* ---------- Sam's house ---------- */
/** The middle of every room, for finds and commands. */
export const ROOMS = {
	bedroom: [264, 178],
	bathroom: [364, 178],
	small: [462, 178],
	big: [566, 178],
	hall: [250, 316],
	living: [362, 316],
	kitchen: [530, 316],
	garden: [706, 322],
} as const;
const roomBox = (x: number, y: number, w: number, h: number, wall: string, inside: string, lit: string): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/>${inside}${when(lit.split(" ").map((look) => `!${look}`).join("+"), `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2b2b52" opacity=".72"/>`)}`;
const smallBed = (colour: string): string =>
	`<path d="M-36-22H36V-8H-36Z" fill="${colour}"/><path d="M-38-38V0M38-26V0" stroke="#5c4632" stroke-width="6"/><rect x="-34" y="-32" width="24" height="12" rx="5" fill="#fff"/>`;
const small = (who: Who, x: number, y: number): string =>
	at(x, y, figure(who, { mood: "happy", right: [44, -122, 60, -160] }), 0.52);
export const openHouse: Picture = {
	label:
		"Aufgeschnittene Doppelhaushälfte in Leeds: oben drei Schlafzimmer und ein Bad, unten Flur, Wohnzimmer und Küche, daneben ein Garten mit Apfelbaum",
	art: `${outdoor("#b9def0", "#f3f7e6", "#b5d79c", "#79b768")}
	<path d="M20 392V118H204V392Z" fill="#c98c6e"/><path d="M10 122L112 34H206V122Z" fill="#7a6a72"/><path d="M44 160h50v54H44ZM126 160h50v54h-50ZM44 284h60v54H44Z" fill="#d5ecf3" stroke="#fff" stroke-width="6"/><path d="M132 392V286h46V392Z" fill="#54606f"/>
	<path d="M204 392V118H626V392Z" fill="#b96f52"/><path d="M204 122V34H512L640 122Z" fill="#8f5a4c"/><path d="M430 30h40v40h-40Z" fill="#7a4638"/>
	${roomBox(214, 124, 98, 112, "#f3d9e4", at(262, 234, smallBed("#8f5aa8")), "chloe")}
	${roomBox(320, 124, 88, 112, "#cfeaf2", `<path d="M330 214H398V232H336Z" fill="#fff"/><path d="M392 214V188h-14" fill="none" stroke="#8b97a5" stroke-width="6"/>`, "bathroom")}
	${roomBox(416, 124, 92, 112, "#dfeecb", at(462, 234, smallBed("#3f7fc4")), "sam")}
	${roomBox(516, 124, 100, 112, "#fdeab8", at(566, 234, smallBed("#e07a3a")), "ruby")}
	${roomBox(214, 246, 72, 140, "#eadbc2", `<path d="M236 386V290h34V386Z" fill="#2f6f8f"/><circle cx="262" cy="340" r="4" fill="#f0c64a"/>`, "hall")}
	${roomBox(294, 246, 136, 140, "#d8e2f2", `<path d="M306 344h64v34h-64Z" fill="#c43a49"/><path d="M298 328h16v50h-16ZM362 328h16v50h-16Z" fill="#9c2a38"/><rect x="388" y="300" width="36" height="28" rx="4" fill="${INK}"/><path d="M392 334h28v44h-28Z" fill="#8a5a3a"/>`, "paul living")}
	${roomBox(438, 246, 178, 140, "#fff0d0", `<path d="M446 336h54v48h-54Z" fill="#9fb8c9"/><circle cx="462" cy="332" r="8" fill="${INK}"/><circle cx="486" cy="332" r="8" fill="${INK}"/>${at(572, 384, table(78, "#c98a55", 48))}`, "helen kitchen")}
	${when("chloe", small("chloe", 262, 232), "drop-in")}${when("sam", small("sam", 462, 232), "drop-in")}${when("ruby", at(566, 232, figure("ruby", { mood: "sing", right: [44, -122, 60, -160] }), 0.45), "drop-in")}${when("paul", small("paul", 340, 384), "drop-in")}${when("helen", small("helen", 524, 384), "drop-in")}
	${at(716, 384, tree("#6aa65a", 1.15))}<g fill="${RED}"><circle cx="684" cy="216" r="8"/><circle cx="722" cy="238" r="8"/><circle cx="752" cy="206" r="8"/><circle cx="706" cy="192" r="8"/></g>${when("garden", at(716, 214, shine(110)))}
	${when("name", label(400, 74, "a semi-detached house", INK, "#fff"), "drop-in")}`,
};

/* ---------- the Parkers' garden ---------- */
const rabbit = `<ellipse cy="-20" rx="30" ry="21" fill="#fff"/><circle cx="-26" cy="-36" r="16" fill="#fff"/><path d="M-32-48C-42-74-30-80-26-50M-22-50C-26-78-12-78-16-48" fill="#fff" stroke="#e9b9c0" stroke-width="3"/><circle cx="-31" cy="-38" r="3" fill="${INK}"/><circle cx="29" cy="-18" r="9" fill="#f3f0ea"/><path d="M-20-2H-4M8-2H22" stroke="#e4ddd2" stroke-width="7" stroke-linecap="round"/>`;
const shed = `<path d="M-62 0V-92H62V0Z" fill="#a8733f"/><path d="M-74-88L0-134 74-88Z" fill="#6f4a2e"/><path d="M-20 0V-66H20V0Z" fill="#7d5430"/><path d="M-46-90V0M-32-90V0M34-90V0M48-90V0" stroke="#8d5e31" stroke-width="3"/>`;
const hutch = `<rect x="-68" y="-74" width="136" height="60" fill="#c98f5a"/><path d="M-78-74H78L66-92H-66Z" fill="#7a4d2c"/><rect x="-56" y="-66" width="66" height="44" fill="#f3e3b8"/><path d="${Array.from({ length: 6 }, (_, i) => `M${-50 + i * 11}-66V-22`).join("")}M-56-52H10M-56-37H10" stroke="#8b97a5" stroke-width="2.500"/><path d="M20-64H58V-22H20Z" fill="#a8733f"/><path d="M-56-14V0M56-14V0" stroke="#7a4d2c" stroke-width="9"/>`;
export const GARDEN = {
	shed: [116, 176],
	tree: [672, 136],
	ben: [372, 196],
	dog: [496, 262],
	hutch: [122, 336],
	rabbits: [352, 356],
	luna: [662, 350],
} as const;
const blackCat = `<g class="breathe"><path d="M-30 0C-44-40-8-60 30-54 66-48 78-20 70 0Z" fill="#2f2b38"/><path d="M68-6C84-2 70 8 40 4 20 2 0 4-14 2" fill="none" stroke="#47425a" stroke-width="12" stroke-linecap="round"/><path d="M-66-28L-62-54-46-42H-30L-14-54-12-28C-10-6-24 2-39 2S-68-6-66-28Z" fill="#2f2b38"/><path d="M-60-46l2 10 8-4ZM-18-46l-2 10-8-4Z" fill="#c98a9a"/><path d="M-57-22q6 6 12 0M-34-22q6 6 12 0" fill="none" stroke="#f0c64a" stroke-width="4" stroke-linecap="round"/><path d="M-43-13h8l-4 5Z" fill="#e58a9a"/></g>`;
const place = (id: keyof typeof GARDEN, words: string, x: number, y: number): string =>
	when(id, label(x, y, words, INK, "#fff", 40), "drop-in");
export const garden: Picture = {
	label:
		"Garten der Familie Parker: hinten links ein Schuppen, hinten rechts ein Apfelbaum, in der Mitte Ben mit Ball und Hund, vorn links ein Kaninchenstall, vorn zwei weiße Kaninchen, vorn rechts eine schlafende schwarze Katze",
	art: `${outdoor("#a9dbef", "#f4f8e2", "#a9d38e", "#7cbb66")}${at(420, 60, cloud(), 0.8)}
	<path d="M0 208H800V226H0ZM0 240H800V252H0Z" fill="#d9b27a"/><path d="${Array.from({ length: 21 }, (_, i) => `M${i * 40 + 6} 196h16v64h-16Z`).join("")}" fill="#e6c28c"/><path d="M0 258H800V400H0Z" fill="#7cbb66"/>
	${at(116, 262, shed)}${at(672, 268, tree("#5d9c4e", 1.25))}<g fill="${RED}"><circle cx="640" cy="84" r="8"/><circle cx="690" cy="112" r="8"/><circle cx="716" cy="72" r="8"/></g>
	${at(372, 312, figure("ben", { mood: "happy", glance: 4, right: [50, -108, 74, -128], holds: `<circle cx="84" cy="-140" r="15" fill="${RED}"/>` }), 0.86)}${at(500, 312, dog({ fur: "#a8693c" }), 0.86)}
	${at(122, 388, hutch, 1.05)}${at(318, 392, rabbit, 0.95)}${at(398, 394, rabbit, 0.95)}${grass(270, 396)}${grass(452, 396)}${grass(560, 398)}${at(672, 390, blackCat, 1.1)}
	${place("shed", "background, left", 200, 40)}${place("ben", "in the middle", 400, 100)}${place("rabbits", "foreground", 160, 284)}${place("luna", "foreground, right", 610, 296)}${place("tree", "background, right", 590, 40)}`,
};

/* ---------- through the year ---------- */
const pan = `<path d="M-30 0H30L22 14H-22Z" fill="${INK}"/><path d="M28 3H72" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
const pancake = `<ellipse rx="26" ry="8" fill="#f2c46a" stroke="#b9822e" stroke-width="3"/>`;
const crown = (colour: string): string =>
	`<path d="M-26-20V-46L-14-34 0-50 14-34 26-46V-20Z" fill="${colour}"/>`;
const flame = `<path d="M-60 0C-84-54-40-70-34-112-14-92-10-72-4-60 6-92 0-120 10-140 40-104 78-60 58 0Z" fill="#f08a2c"/><path d="M-30 0C-44-34-14-46-10-72 14-48 44-34 30 0Z" fill="#ffd35c"/>`;
const firework = (x: number, y: number, colour: string, r = 54): string =>
	`<g class="shine" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y})" stroke="${colour}" stroke-width="6" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r * 0.4}V${-r}" transform="rotate(${i * 30})"/>`).join("")}</g></g>`;
const stocking = (colour: string): string =>
	`<path d="M-16-56H16V-10C16 0 24 0 34 4 44 12 36 24 22 24H-2C-16 24-18 10-16-4Z" fill="${colour}"/><path d="M-21-66H21V-48H-21Z" fill="#fff"/>`;
const cracker = `<path d="M-34-15H34V15H-34Z" fill="#c43a49"/><path d="M-34 0L-64-18V18ZM34 0L64-18V18Z" fill="#f2b632"/><path d="M-12-15H12V15H-12Z" fill="#2f9a4c"/>`;
const xmasTree = `<path d="M-10 0V-24H10V0Z" fill="#7a4d2c"/><path d="M-62-20L0-96 62-20ZM-50-68L0-134 50-68ZM-36-112L0-164 36-112Z" fill="#2f7d4a"/>${at(0, -168, star(18))}<g fill="#f2b632"><circle cx="-30" cy="-36" r="6"/><circle cx="26" cy="-44" r="6"/><circle cx="-12" cy="-80" r="6"/><circle cx="20" cy="-92" r="6"/></g><g fill="${RED}"><circle cx="4" cy="-34" r="6"/><circle cx="-24" cy="-88" r="6"/><circle cx="4" cy="-122" r="6"/></g>`;
const present = (colour: string, w = 60): string =>
	`<path d="M${-w / 2}-44H${w / 2}V0H${-w / 2}Z" fill="${colour}"/><path d="M-6-44H6V0H-6Z" fill="#fff"/><path d="M0-44C-20-64-28-44 0-44 20-64 28-44 0-44Z" fill="none" stroke="#fff" stroke-width="5"/>`;
export const yearRound: Picture = {
	label:
		"Britische Feste im Jahreslauf: Pfannkuchenrennen im Frühling, Feuerwerk im November, Weihnachtsstrümpfe am Kamin und das Weihnachtsessen mit Knallbonbons",
	art: `${when("0", `${outdoor("#bfe3f2", "#fbf5de", "#b9dba0", "#cfc4ad")}${at(100, 300, house("#e8a27c"))}${at(700, 300, house("#c9d3e6", "#5a6f8c"))}${at(400, 300, house("#f2d7a0", "#7a6a72"))}<path d="M0 26Q200 74 400 30 600 74 800 26" fill="none" stroke="#fff" stroke-width="4"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${30 + i * 72} ${42 + (i % 3) * 5}h34l-17 34Z" fill="${["#d2423a", "#f2b632", "#2f8f7b"][i % 3]}"/>`).join("")}
		${at(262, 392, figure("megan", { mood: "sing", glance: 4, right: [52, -104, 76, -110], holds: at(104, -118, pan) }))}${at(530, 392, figure("owen", { mood: "happy", glance: 4, right: [52, -104, 76, -110], holds: at(104, -118, pan) }))}<g class="bounce">${at(368, 214, pancake, 1, -18)}</g><g class="bounce" style="animation-delay:-.5s">${at(640, 206, pancake, 1, 20)}</g>${label(400, 130, "Pancake Day", INK, "#fff")}`)}
	${when("1", `${night()}${firework(150, 96, "#ff9d8f")}${firework(640, 84, "#8fd6de", 60)}${firework(420, 64, "#ffd35c", 44)}<path d="M0 330Q400 296 800 330V400H0Z" fill="#33502f"/>${glow(400, 330, 210, 70)}${at(400, 372, flame, 1.1)}<path d="M320 386L480 356M320 356L480 386" stroke="#6f4a2e" stroke-width="18" stroke-linecap="round"/>
		${at(176, 392, figure("holly", { mood: "happy", glance: 4 }))}<path d="M156 268h42v14h-42ZM188 276h14v40h-14Z" fill="${RED}"/>${at(630, 392, figure("liam", { mood: "happy", glance: -4 }))}<path d="M610 268h42v14h-42ZM614 276h14v40h-14Z" fill="#f2b632"/>${label(400, 170, "Bonfire Night", "#fff", INK)}`)}
	${when("2", `${indoor("#7a5b78", "#6f4a35", "#4d3324")}${at(40, 50, `${pane(150, 130, "#26305e")}${moon(104, 40, 16)}`)}<path d="M270 384V150H530V384Z" fill="#b96f52"/><path d="M250 128H550V156H250Z" fill="#5c4632"/><path d="M320 384V236H480V384Z" fill="#33202a"/>${at(400, 384, flame, 0.85)}
		${at(300, 222, stocking(RED))}${at(400, 222, stocking("#2f7d4a"))}${at(492, 222, stocking("#3f7fc4"))}${at(678, 390, xmasTree, 1.25)}${at(136, 392, figure("ruby", { mood: "happy", glance: 4, right: [46, -116, 66, -146] }))}${label(410, 66, "Christmas Eve", "#fff", INK)}`)}
	${when("3", `${indoor("#f3dcb8", "#b98555")}${at(92, 390, xmasTree, 1.3)}${at(196, 392, present(BLUE))}${at(430, 392, table(420, "#c98a55", 110))}<path d="M226 282H634V306H226Z" fill="#fff"/>${at(300, 270, figure("sam", { mood: "sing", seated: true, right: [44, -70, 90, -60] }), 0.92)}${at(560, 270, figure("chloe", { mood: "happy", seated: true, left: [-44, -70, -90, -60] }), 0.92)}${at(300, 124, crown("#f2b632"), 1)}${at(560, 124, crown("#8f5aa8"), 1)}<g class="quiver">${at(430, 214, cracker)}</g>${at(430, 214, `<path d="M-86-40l-16-18M86-40l16-18M0-34v-22" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`)}${at(716, 392, present(RED, 74))}${label(420, 52, "Christmas Day", INK, "#fff")}`)}`,
};

/* ---------- at the market ---------- */
const appleOne = `<circle r="17" fill="#d2423a"/><path d="M0-15q2-10 9-12" stroke="#5c4632" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-6" cy="-5" r="4" fill="#fff" opacity=".6"/>`;
const egg = `<path d="M0-22C16-22 18 14 0 14S-16-22 0-22Z" fill="#f6e2c4" stroke="#d9b98c" stroke-width="3"/>`;
const milk = `<path d="M-22-64H22V0H-22Z" fill="#fff" stroke="#9fc3dc" stroke-width="4"/><path d="M-22-64L-10-86H10L22-64Z" fill="#cfe4f2" stroke="#9fc3dc" stroke-width="4"/><path d="M-22-36H22V-14H-22Z" fill="#3f7fc4"/>`;
const cheese = `<path d="M-52 0V-30L40-54C52-44 54-20 52 0Z" fill="#f7c948"/><path d="M-52-30L40-54 52-30Z" fill="#ffe08a"/><circle cx="-20" cy="-12" r="7" fill="#dba528"/><circle cx="14" cy="-18" r="9" fill="#dba528"/><circle cx="36" cy="-8" r="5" fill="#dba528"/>`;
const loaf = `<path d="M-52 0C-66-20-58-46-34-48H34C58-46 66-20 52 0Z" fill="#c98545"/><path d="M-30-42l10 18M-4-44l10 18M22-44l10 18" stroke="#f0c892" stroke-width="6" stroke-linecap="round"/>`;
export const STALL = {
	apples: [130, 262],
	eggs: [276, 264],
	milk: [408, 250],
	cheese: [540, 262],
	bread: [682, 262],
} as const;
const count = (id: keyof typeof STALL, value: string, colour: string): string =>
	when(id, at(STALL[id][0], 168, `<rect x="-62" y="-32" width="124" height="60" rx="14" fill="${colour}"/>${text(value, 42, "#fff")}`), "drop-in");
export const market: Picture = {
	label:
		"Marktstand mit Äpfeln, Eiern, Milch, Käse und Brot unter einer gestreiften Markise",
	art: `${outdoor("#bfe3f2", "#fbf5de", "#d9ccb4", "#c9bca4")}
	<path d="M56 110V392M744 110V392" stroke="#8a5a3a" stroke-width="14"/><path d="M30 40H770L800 112H0Z" fill="#fff"/><path d="${Array.from({ length: 6 }, (_, i) => `M${30 + i * 123.3} 40H${30 + i * 123.3 + 61.6}L${i * 133.3 + 66.6} 112H${i * 133.3}Z`).join("")}" fill="#d2423a"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 66.6} 110h66.600a33.300 26 0 0 1-66.600 0Z" fill="${i % 2 ? "#fff" : "#d2423a"}"/>`).join("")}
	<path d="M36 294H764V392H36Z" fill="#a8733f"/><path d="M24 280H776V304H24Z" fill="#c98f5a"/>${at(400, 350, text("Borough Market", 46, "#fff3d6"))}
	${[
		[96, 262],
		[130, 262],
		[164, 262],
	]
		.map(([x, y]) => at(x, y, appleOne))
		.join("")}${at(113, 234, appleOne)}${at(147, 234, appleOne)}${at(130, 206, appleOne)}
	<path d="M214 262H338V280H214Z" fill="#b9a58c"/>${[236, 276, 316].map((x) => at(x, 254, egg)).join("")}${at(408, 280, milk, 0.95)}${at(540, 280, cheese)}${at(682, 280, loaf)}
	${count("apples", "1 … 6", GREEN)}${count("eggs", "1 2 3", GREEN)}${count("milk", "?", PURPLE)}${count("cheese", "?", PURPLE)}${count("bread", "?", PURPLE)}`,
};

/* ---------- in the clothes shop ---------- */
const hoodie = (colour: string, dark: string): string =>
	`<path d="M-40-100L-18-112C-10-96 10-96 18-112L40-100 62-44 42-36 34-62V0H-34V-62L-42-36-62-44Z" fill="${colour}" stroke="${dark}" stroke-width="4" stroke-linejoin="round"/><path d="M-18-112C-22-132 22-132 18-112 10-96-10-96-18-112Z" fill="${dark}"/><path d="M-20-34H20V-10H-20Z" fill="${dark}" opacity=".55"/>`;
const raincoat = `<path d="M-38-112H38L64-40 42-34 40-56 50 6H-50L-40-56-42-34-64-40Z" fill="#f5c842" stroke="#c9962a" stroke-width="4" stroke-linejoin="round"/><path d="M0-112V6" stroke="#c9962a" stroke-width="4"/><g fill="#c9962a"><circle cx="10" cy="-84" r="4"/><circle cx="10" cy="-56" r="4"/><circle cx="10" cy="-28" r="4"/></g>`;
const jeans = `<path d="M-32-112H32L42 6H8L0-68-8 6H-42Z" fill="#2f4f86" stroke="#22395f" stroke-width="4" stroke-linejoin="round"/><path d="M-32-98H32" stroke="#22395f" stroke-width="4"/>`;
const trainer = `<path d="M-34 0C-38-22-30-34-18-34-8-24 6-18 28-14 38-12 38-2 36 0Z" fill="#fff" stroke="#8b97a5" stroke-width="4" stroke-linejoin="round"/><path d="M-36 0H38V8H-36Z" fill="#cfd8e2"/><path d="M-10-26l8-6M0-20l8-7" stroke="#e4572e" stroke-width="4" stroke-linecap="round"/>`;
export const SHOP = {
	hoodie: [168, 226],
	trainers: [330, 266],
	raincoat: [574, 116],
	jeans: [718, 116],
} as const;
const lit = (id: keyof typeof SHOP, looks: string, r = 84): string =>
	when(looks, glow(SHOP[id][0], SHOP[id][1], r));
export const shop: Picture = {
	label:
		"Kleiderladen: Vor Leo liegen auf dem Tisch ein grüner Kapuzenpulli und weiße Turnschuhe, weiter weg hängen ein gelber Regenmantel und eine blaue Jeans",
	art: `${indoor("#f0e6f2", "#b98a5e", "#8a6038")}
	<path d="M486 40H800" stroke="#8b97a5" stroke-width="9"/><path d="M574 40V24M718 40V24" stroke="#8b97a5" stroke-width="6"/>
	${lit("raincoat", "a1+b0 raincoat", 92)}${lit("jeans", "a1+b1 jeans", 92)}${at(574, 176, raincoat, 1.05)}${at(718, 176, jeans, 1.05)}
	<path d="M64 292H436V316H64Z" fill="#d9a066"/><path d="M92 316V394M408 316V394" stroke="#6f4a2e" stroke-width="13" stroke-linecap="round"/>
	${lit("hoodie", "a0+b0 hoodie", 90)}${lit("trainers", "a0+b1 trainers", 72)}${at(168, 290, hoodie("#4f9a55", "#35723a"), 1.05)}${at(302, 284, trainer, 1.05)}${at(364, 284, trainer, 1.05)}
	${at(520, 392, `${when("a0", figure("leo", { mood: "happy", glance: -4, left: [-60, -112, -92, -132] }))}${when("!a0", figure("leo", { mood: "happy", glance: 4, right: [54, -126, 84, -168] }))}`)}
	${when("a0+b0", speech(300, 72, "this hoodie", 186, 150), "drop-in")}${when("a0+b1", speech(300, 72, "these trainers", 186, 150), "drop-in")}${when("a1+b0", speech(310, 72, "that raincoat", 176, 150), "drop-in")}${when("a1+b1", speech(310, 72, "those jeans", 176, 150), "drop-in")}`,
};

/* ---------- What's the matter? ---------- */
export const BODY = {
	head: [250, 176],
	throat: [250, 222],
	stomach: [250, 272],
	knee: [268, 350],
} as const;
const ache = (id: keyof typeof BODY, looks: string, r = 34): string =>
	when(
		looks,
		`<g transform="translate(${BODY[id][0]} ${BODY[id][1]})"><g class="breathe"><circle r="${r + 12}" fill="#e4483a" opacity=".28"/><circle r="${r}" fill="none" stroke="#d2352a" stroke-width="7"/></g></g>`,
		"drop-in",
	);
const thermometer = `<path d="M-10-92a10 10 0 0 1 20 0V-24a20 20 0 1 1-20 0Z" fill="#fff" stroke="#8b97a5" stroke-width="5"/><circle cy="-8" r="13" fill="#d2352a"/><path d="M0-12V-76" stroke="#d2352a" stroke-width="8" stroke-linecap="round"/>`;
export const firstAid: Picture = {
	label:
		"Schulsanitätsraum: Jonas zeigt, was ihm wehtut, neben ihm steht die Schulkrankenschwester Mrs Patel",
	art: `${indoor("#dcefee", "#b9a58c", "#8d7a62")}
	<rect x="28" y="34" width="124" height="104" rx="10" fill="#fff" stroke="#c9d3dc" stroke-width="5"/><path d="M80 52h20v24h24v20H100v24H80V96H56V76H80Z" fill="${RED}"/>
	<path d="M560 330H790V362H560Z" fill="#5b8fd0"/><path d="M556 286H588V392H556ZM770 330V392" stroke="#54606f" stroke-width="10" fill="#7fb0e6"/>
	${at(250, 390, `${when("0", figure("jonas", { mood: "worried" }))}${when("1", figure("jonas", { mood: "worried", left: [-54, -136, -28, -168], right: [54, -136, 28, -168] }))}${when("2", figure("jonas", { mood: "worried", right: [48, -112, 10, -126] }))}${when("3 4 5", figure("jonas", { mood: "worried", left: [-46, -92, -12, -82], right: [46, -92, 12, -82] }))}`, 1.3)}
	${ache("head", "1 head", 46)}${ache("throat", "2 throat", 24)}${ache("stomach", "3 stomach", 38)}${when("4", at(376, 246, thermometer, 1.2), "drop-in")}${ache("head", "4", 46)}${ache("knee", "knee", 28)}
	${at(486, 390, figure("patel", { mood: "happy", glance: -4, left: [-48, -110, -66, -124], holds: '<g transform="translate(-70 -140)"><path d="M-14-24H14L10 18H-10Z" fill="#d5ecf3" stroke="#8fb6c9" stroke-width="4"/></g>' }))}
	${when("1", label(590, 74, "a headache"), "drop-in")}${when("2", label(590, 74, "a sore throat"), "drop-in")}${when("3", label(590, 74, "a stomach ache"), "drop-in")}${when("4", label(590, 74, "a temperature"), "drop-in")}
	${when("5", speech(560, 74, "You should rest.", -50, 116), "drop-in")}`,
};

/* ---------- a chart that grows ---------- */
interface Bar {
	value: number;
	colour: string;
	icon: string;
}
export const COLUMNS = [140, 310, 480, 650] as const;
/** Bars appear one by one; the unit is written on every bar. */
export const bars = (values: Bar[], unit: string, scale: number, floor = 330): string =>
	`<path d="M56 ${floor}H744" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${values
		.map(({ value, colour, icon }, i) => {
			const x = COLUMNS[i];
			const h = value * scale;
			return `${when(
				`${i + 1} all b${i + 1}`,
				`<g class="rise"><rect x="${x - 50}" y="${floor - h}" width="100" height="${h}" rx="8" fill="${colour}"/>${at(x, floor - h + 30, text(`${value}${unit}`, 42, "#fff"))}</g>`,
			)}${when(`!${i + 1}+!all+!b${i + 1}`, `<rect x="${x - 50}" y="${floor - 52}" width="100" height="52" rx="8" fill="none" stroke="#8b97a5" stroke-width="4" stroke-dasharray="8 8"/>${at(x, floor - 26, text("?", 44, "#54606f"))}`)}${at(x, floor + 60, icon)}`;
		})
		.join("")}`;
const flask = `<rect x="-14" y="-46" width="28" height="46" rx="7" fill="#3f9ac4"/><rect x="-8" y="-56" width="16" height="11" rx="3" fill="#23607f"/>`;
const clothBag = `<path d="M-24-36H24L28 0H-28Z" fill="#e8c69a"/><path d="M-13-36C-13-60 13-60 13-36" fill="none" stroke="#b98a4e" stroke-width="5"/><path d="M0-10C-14-20-8-30 0-22 8-30 14-20 0-10Z" fill="#2f9a4c"/>`;
const swap = `<path d="M-30-46H-2V-8H-30Z" fill="#8f5aa8"/><path d="M4-40H32V-2H4Z" fill="#e07a3a"/><path d="M-20-54H16l-8-7M20 4H-16l8 7" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const fruit = `${at(-14, -18, appleOne)}<path d="M8 0L30-42" stroke="#f08a2c" stroke-width="14" stroke-linecap="round"/><path d="M30-44l4-14M32-44l12-8" stroke="#2f9a4c" stroke-width="5" stroke-linecap="round"/>`;
export const greenChart: Picture = {
	label:
		"Balkendiagramm zu grünen Gewohnheiten: Trinkflasche 85 Prozent, Stoffbeutel 70 Prozent, Tauschen 55 Prozent, unverpacktes Obst 40 Prozent",
	art: `<rect width="800" height="400" fill="#eef5e6"/><path d="M0 330H800V400H0Z" fill="#d9e8c8"/>
	${bars(
		[
			{ value: 85, colour: TEAL, icon: at(0, 4, flask) },
			{ value: 70, colour: BROWN, icon: at(0, 4, clothBag) },
			{ value: 55, colour: PURPLE, icon: at(0, -6, swap, 0.8) },
			{ value: 40, colour: GREEN, icon: at(0, 4, fruit) },
		],
		"%",
		2.7,
	)}
	${when("0", `${at(400, 90, text("How green is Year 7?", 52, INK))}`)}
	${line("%", 34, 52, INK, 44)}`,
};
