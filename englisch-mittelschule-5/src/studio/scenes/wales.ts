// Pictures of the fourth stop, Wales: hobbies, plans for the weekend, the
// festivals of the year, an invitation, a snack bar and a poem.
import { figure, type Who } from "../people";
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
	rain,
	speech,
	widthOf,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import {
	indoor,
	outdoor,
	night,
	sun,
	tree,
	table,
	pane,
	thought,
	tick,
	star,
	text,
	tv,
	bike,
	house,
} from "./props";
const kid = (who: Who, x: number, y: number, extra = {}, s = 1): string =>
	at(x, y, figure(who, { mood: "happy", ...extra }), s);

/* ---------- hobbies ---------- */
const orange = `<circle r="24" fill="#e2762c" stroke="#7a3a10" stroke-width="4"/><path d="M-24 0H24M0-24V24M-17-17Q0 0-17 17M17-17Q0 0 17 17" fill="none" stroke="#7a3a10" stroke-width="3"/>`;
/** An activity: the verb in blue, its new ending in red. */
const ing = (verb: string, end: string, before = "I like "): string => {
	const w = widthOf(`${before}${verb}${end}`, 48);
	return `<rect x="${400 - w / 2}" y="10" width="${w}" height="72" rx="14" fill="#fffdf6"/><text x="400" y="62" text-anchor="middle" font-size="48" font-weight="700" fill="${INK}">${before}<tspan fill="${BLUE}">${verb}</tspan><tspan fill="${RED}">${end}</tspan></text>`;
};
export const hobbies: Picture = {
	label:
		"Vier Beschäftigungen: Basketball spielen, schwimmen, Rad fahren und im Regen warten; darüber steht das Verb mit der Endung ing",
	art: `${when("0 1", `${indoor("#e9e2f4", "#d79b5c", "#a8703a")}<path d="M560 60H760V190H560Z" fill="#fff" stroke="#54606f" stroke-width="6"/><path d="M624 110H696V160H624Z" fill="none" stroke="${RED}" stroke-width="6"/><path d="M606 168H714" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><path d="M614 172L632 232H688L706 172M632 172L650 232M660 172V232M688 172L670 232" fill="none" stroke="#8b97a5" stroke-width="4"/>`)}
	${when("0", `${kid("sam", 170, 392)}${kid("mia", 320, 392, { right: [46, -140, 52, -188] })}${label(280, 60, "What do you like?")}`)}
	${when("1", `${kid("owen", 330, 392, { left: [30, -150, 46, -190], right: [60, -138, 70, -178] })}<g class="bounce">${at(440, 154, orange)}</g>${ing("play", "ing")}`, "drop-in")}
	${when("2", `<rect width="800" height="400" fill="#d8eef4"/><path d="M0 60H800V84H0Z" fill="#b9dce6"/>${at(330, 330, figure("zara", { mood: "sing", left: [-52, -120, -92, -148], right: [52, -108, 92, -96] }))}<path d="M0 226Q50 212 100 226T200 226 300 226 400 226 500 226 600 226 700 226 800 226V400H0Z" fill="#48a6c9"/><g class="drift"><path d="M40 280q30-14 60 0t60 0M430 300q30-14 60 0t60 0M600 262q30-14 60 0t60 0M210 350q30-14 60 0t60 0" fill="none" stroke="#c9ecf5" stroke-width="7" stroke-linecap="round"/></g>${ing("swim", "ming")}`, "drop-in")}
	${when("3", `${outdoor("#a9dbef", "#f4f8e2", "#a9d38e", "#c9b98f")}${at(650, 300, tree("#5d9c4e", 0.9))}<g class="drift">${at(360, 372, bike("#2c7040"), 1.25)}${at(338, 306, figure("mia", { mood: "sing", seated: true, right: [44, -100, 82, -88] }), 0.96)}</g>${ing("rid", "ing")}`, "drop-in")}
	${when("4", `<rect width="800" height="400" fill="#8fa3b3"/><path d="M0 330H800V400H0Z" fill="#6f7f8c"/>${rain}<path d="M560 110H760V124H560ZM574 124V392M746 124V392" fill="#54606f" stroke="#54606f" stroke-width="9"/>${at(320, 392, figure("sam", { mood: "worried", left: [-44, -98, -14, -100], right: [44, -98, 14, -100] }), 1.05)}${at(440, 392, figure("mia", { mood: "worried" }), 1.05)}${ing("wait", "ing", "I dislike ")}`, "drop-in")}`,
};

/* ---------- plans for the weekend ---------- */
const ring = `<circle r="32" fill="none" stroke="#fffdf5" stroke-width="20"/><path d="M-32 0A32 32 0 0 1 0-32M32 0A32 32 0 0 1 0 32" fill="none" stroke="${RED}" stroke-width="20"/>`;
const couch = `<path d="M-120-96C-120-116 120-116 120-96V-26H-120Z" fill="#8f5aa8"/><path d="M-138-68H-108V-10H-138ZM108-68H138V-10H108Z" fill="#70428a"/><path d="M-110-48H110V-22H-110Z" fill="#a97cc0"/>`;
export const weekend: Picture = {
	label:
		"Mias Zimmer am Samstag: vor dem Fenster scheint die Sonne oder es regnet; Mia hält einen Schwimmring oder sitzt mit einer Schüssel auf dem Sofa vor dem Fernseher",
	art: `${indoor("#f4e3d0", "#b98a5e", "#8a6038")}
	${when("b1", at(40, 34, `${pane(250, 180, "#9fd8f0")}${sun(186, 48, 24)}`))}${when("b0", at(40, 34, `${pane(250, 180, "#8d9dab")}<g stroke="#e4f3fb" stroke-width="5" stroke-linecap="round">${Array.from({ length: 14 }, (_, i) => `<path d="M${20 + ((i * 53) % 210)} ${16 + ((i * 37) % 130)}l-7 24"/>`).join("")}</g>`))}
	${at(560, 392, couch, 1.05)}
	${when("a0", at(330, 392, figure("mia", { mood: "sing", glance: 0, right: [50, -112, 60, -96], holds: at(64, -72, ring) }), 1.2), "drop-in")}
	${when("a1", `${at(540, 372, figure("mia", { mood: "happy", seated: true, glance: 4, left: [-40, -92, -8, -84], right: [40, -92, 8, -84], holds: '<path d="M-26-90H26L16-68H-16Z" fill="#f2b632"/><path d="M-22-92q6-12 12-2 4-12 12-2 6-10 18 2Z" fill="#fff3d0"/>' }), 1.16)}${at(330, 392, table(170, "#c98a55", 70))}${at(330, 322, tv(`<circle r="24" fill="#fff"/><path d="M0-11L10-3 6 9H-6L-10-3Z" fill="${INK}"/>`, 170, 116))}`, "drop-in")}
	${when("a0+b1 a1+b0", at(716, 80, tick(GREEN, 2.4)), "drop-in")}${when("a0+b0 a1+b1", at(716, 80, text("?", 100, PURPLE)), "drop-in")}`,
};

/* ---------- through the year ---------- */
const pan = `<path d="M-30 0H30L22 14H-22Z" fill="${INK}"/><path d="M28 3H72" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
const pancake = `<ellipse rx="26" ry="8" fill="#f2c46a" stroke="#b9822e" stroke-width="3"/>`;
const crown = (colour: string): string =>
	`<path d="M-26-20V-46L-14-34 0-50 14-34 26-46V-20Z" fill="${colour}"/>`;
const flame = `<path d="M-60 0C-84-54-40-70-34-112-14-92-10-72-4-60 6-92 0-120 10-140 40-104 78-60 58 0Z" fill="#f08a2c"/><path d="M-30 0C-44-34-14-46-10-72 14-48 44-34 30 0Z" fill="#ffd35c"/>`;
const firework = (x: number, y: number, colour: string, r = 54): string =>
	`<g class="shine" style="transform-origin:${x}px ${y}px"><g transform="translate(${x} ${y})" stroke="${colour}" stroke-width="6" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${-r * 0.4}V${-r}" transform="rotate(${i * 30})"/>`).join("")}</g></g>`;
const cracker = `<path d="M-34-15H34V15H-34Z" fill="#c43a49"/><path d="M-34 0L-64-18V18ZM34 0L64-18V18Z" fill="#f2b632"/><path d="M-12-15H12V15H-12Z" fill="#2f9a4c"/>`;
const xmasTree = `<path d="M-10 0V-24H10V0Z" fill="#7a4d2c"/><path d="M-62-20L0-96 62-20ZM-50-68L0-134 50-68ZM-36-112L0-164 36-112Z" fill="#2f7d4a"/>${at(0, -168, star(18))}<g fill="#f2b632"><circle cx="-30" cy="-36" r="6"/><circle cx="26" cy="-44" r="6"/><circle cx="-12" cy="-80" r="6"/><circle cx="20" cy="-92" r="6"/></g><g fill="${RED}"><circle cx="4" cy="-34" r="6"/><circle cx="-24" cy="-88" r="6"/><circle cx="4" cy="-122" r="6"/></g>`;
const present = (colour: string, w = 60): string =>
	`<path d="M${-w / 2}-44H${w / 2}V0H${-w / 2}Z" fill="${colour}"/><path d="M-6-44H6V0H-6Z" fill="#fff"/><path d="M0-44C-20-64-28-44 0-44 20-64 28-44 0-44Z" fill="none" stroke="#fff" stroke-width="5"/>`;
const sandcastle = `<path d="M-84 0L-70-52H70L84 0Z" fill="#dcb673"/><path d="M-62-52V-92H-50V-82H-38V-92H-26V-52ZM26-52V-92H38V-82H50V-92H62V-52ZM-18-52V-112H-8V-102H8V-112H18V-52Z" fill="#e9c98a"/><path d="M-12 0V-24Q0-38 12-24V0Z" fill="#a9803f"/><path d="M0-112V-150" stroke="#8a5a3a" stroke-width="4"/><path d="M0-150L34-138 0-126Z" fill="${RED}"/>`;
const crab = `<g class="quiver"><path d="M-26-10L-40 0M26-10L40 0M-22-4L-30 6M22-4L30 6M-24-20L-42-32M24-20L42-32" stroke="#b8401f" stroke-width="5" stroke-linecap="round"/><ellipse cy="-14" rx="27" ry="17" fill="#e2572c"/><circle cx="-46" cy="-36" r="10" fill="#e2572c"/><circle cx="46" cy="-36" r="10" fill="#e2572c"/><path d="M-9-30V-38M9-30V-38" stroke="#b8401f" stroke-width="4"/><circle cx="-9" cy="-40" r="5" fill="#fff"/><circle cx="9" cy="-40" r="5" fill="#fff"/><circle cx="-9" cy="-40" r="2.4" fill="${INK}"/><circle cx="9" cy="-40" r="2.4" fill="${INK}"/></g>`;
export const yearRound: Picture = {
	label:
		"Feste im britischen Jahr: Pfannkuchenrennen am Pancake Day, freier Montag am Strand, Feuer und Feuerwerk in der Bonfire Night, Geschenke und Knallbonbons am Christmas Day",
	art: `${when("0", `${outdoor("#bfe3f2", "#fbf5de", "#b9dba0", "#cfc4ad")}${at(100, 300, house("#e8a27c"))}${at(700, 300, house("#c9d3e6", "#5a6f8c"))}${at(400, 300, house("#f2d7a0", "#7a6a72"))}<path d="M0 26Q200 74 400 30 600 74 800 26" fill="none" stroke="#fff" stroke-width="4"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${30 + i * 72} ${42 + (i % 3) * 5}h34l-17 34Z" fill="${["#d2423a", "#f2b632", "#2f8f7b"][i % 3]}"/>`).join("")}
		${at(262, 392, figure("megan", { mood: "sing", glance: 4, right: [52, -104, 76, -110], holds: at(104, -118, pan) }))}${at(530, 392, figure("owen", { mood: "happy", glance: 4, right: [52, -104, 76, -110], holds: at(104, -118, pan) }))}<g class="bounce">${at(368, 214, pancake, 1, -18)}</g><g class="bounce" style="animation-delay:-.5s">${at(640, 206, pancake, 1, 20)}</g>${label(400, 130, "Pancake Day", INK, "#fff")}`)}
	${when("1", `<rect width="800" height="400" fill="#9fd4ee"/>${sun(700, 130, 30)}<path d="M0 190H800V300H0Z" fill="#3f93b8"/><g class="drift" fill="none" stroke="#dff3f9" stroke-width="6" stroke-linecap="round"><path d="M60 224q26-12 52 0t52 0M330 214q26-12 52 0t52 0M560 240q26-12 52 0t52 0"/></g><path d="M0 286Q200 262 400 282T800 272V400H0Z" fill="#f0d79c"/>${at(390, 384, sandcastle)}${kid("liam", 210, 392, { right: [54, -108, 88, -120], holds: `<path d="M84-122L116-88" stroke="#8a5a3a" stroke-width="7"/><path d="M108-96L132-74 118-62 98-84Z" fill="${RED}"/>` })}<path d="M560 392Q570 336 620 340T700 336 790 392Z" fill="#8d9aa0"/><path d="M596 372Q640 348 740 372 690 390 596 372Z" fill="#5fb0cf"/>${at(672, 372, crab, 0.86)}${label(400, 52, "Bank Holiday Monday", INK, "#fff")}`)}
	${when("2", `${night()}${firework(150, 96, "#ff9d8f")}${firework(640, 84, "#8fd6de", 60)}${firework(420, 64, "#ffd35c", 44)}<path d="M0 330Q400 296 800 330V400H0Z" fill="#33502f"/>${glow(400, 330, 210, 70)}${at(400, 372, flame, 1.1)}<path d="M320 386L480 356M320 356L480 386" stroke="#6f4a2e" stroke-width="18" stroke-linecap="round"/>
		${at(176, 392, figure("holly", { mood: "happy", glance: 4 }))}<path d="M156 268h42v14h-42ZM188 276h14v40h-14Z" fill="${RED}"/>${at(630, 392, figure("liam", { mood: "happy", glance: -4 }))}<path d="M610 268h42v14h-42ZM614 276h14v40h-14Z" fill="#f2b632"/>${label(400, 170, "Bonfire Night", "#fff", INK)}`)}
	${when("3", `${indoor("#f3dcb8", "#b98555")}${at(92, 390, xmasTree, 1.3)}${at(196, 392, present(BLUE))}${at(300, 392, figure("sam", { mood: "sing", right: [44, -132, 76, -146] }), 1.15)}${at(560, 392, figure("chloe", { mood: "happy", left: [-44, -132, -76, -146] }), 1.15)}${at(300, 190, crown("#f2b632"), 1.1)}${at(560, 190, crown("#8f5aa8"), 1.1)}${at(430, 396, table(420, "#c98a55", 110))}<path d="M220 286H640V310H220Z" fill="#fff"/><g class="quiver">${at(430, 214, cracker)}</g>${at(430, 214, `<path d="M-86-40l-16-18M86-40l16-18M0-34v-22" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`)}${at(716, 392, present(RED, 74))}${label(420, 52, "Christmas Day", INK, "#fff")}`)}`,
};

/* ---------- an invitation ---------- */
const balloon = (colour: string): string =>
	`<path d="M0 34C4 70-6 90 0 120" fill="none" stroke="#8b97a5" stroke-width="4"/><ellipse rx="28" ry="34" fill="${colour}"/><path d="M-6 32H6L0 42Z" fill="${colour}"/><ellipse cx="-9" cy="-12" rx="6" ry="9" fill="#fff" opacity=".55"/>`;
const cakeTop = `<path d="M-60 0V-46H60V0Z" fill="#f3dcae"/><path d="M-60-46H60V-28Q45-14 30-28T0-28-30-28-60-28Z" fill="#e27d95"/><path d="M-30-46V-70M0-46V-70M30-46V-70" stroke="#5b8fd0" stroke-width="8"/><g fill="#ffc53d"><path d="M-30-72q-8-10 0-20 8 10 0 20ZM0-72q-8-10 0-20 8 10 0 20ZM30-72q-8-10 0-20 8 10 0 20Z"/></g>`;
export const invitation: Picture = {
	label:
		"Einladungskarte von Oliver: links Oliver mit Luftballons und Geburtstagstorte, rechts erscheinen nacheinander Anrede, Tag und Uhrzeit, Ort und Gruß",
	art: `<rect width="800" height="400" fill="#c9a878"/><rect x="16" y="16" width="768" height="368" rx="12" fill="#fffdf6"/><path d="M28 28H330V372H28Z" fill="#cfe8f1"/><path d="M28 310H330V372H28Z" fill="#8cc07a"/>${at(74, 84, balloon(RED))}${at(134, 66, balloon("#f2b632"))}${at(286, 84, balloon("#2f9a4c"))}${at(206, 360, figure("oliver", { mood: "sing", left: [-46, -140, -54, -188] }), 1.05)}${at(276, 366, cakeTop, 0.72)}${at(92, 366, `<path d="M-34-46H34V0H-34Z" fill="#74408f"/><path d="M-7-46H7V0H-7Z" fill="#ffd35c"/><path d="M0-46C-22-68-30-46 0-46 22-68 30-46 0-46Z" fill="none" stroke="#ffd35c" stroke-width="6"/>`)}
	${since(1, line("Dear Ben,", 360, 84, PURPLE, 46), "drop-in")}${since(2, line("Saturday, 3 p.m.", 360, 162, BLUE, 46), "drop-in")}${since(3, line("18 Park Road", 360, 236, BROWN, 46), "drop-in")}${since(4, `${line("Best wishes,", 360, 306, GREEN, 46)}${line("Oliver", 360, 360, GREEN, 46)}`, "drop-in")}
	${when("0", `<g stroke="#d8cdb6" stroke-width="5" stroke-linecap="round"><path d="M362 84H590M362 162H740M362 236H680M362 306H640M362 360H520"/></g>`)}`,
};

/* ---------- at the snack bar ---------- */
const fishAndChips = `<path d="M-34 0L-40-30H40L34 0Z" fill="#fffdf5" stroke="#c9b99a" stroke-width="3"/><path d="M-28-30L-34-62M-14-30L-16-68M4-30L6-66M18-30L26-62" stroke="#f0c64a" stroke-width="10" stroke-linecap="round"/><path d="M-26-30C-20-54 22-54 30-32Z" fill="#d99a4e"/>`;
const pie = `<path d="M-40-4L30-34 40-4Z" fill="#f3dcae"/><path d="M-40-4H40V10H-40Z" fill="#d99a4e"/><path d="M-26-10L26-28" stroke="#d2423a" stroke-width="8" stroke-linecap="round"/>`;
const tea = `<path d="M-28-40H28C28-10 18 0 0 0S-28-10-28-40Z" fill="#fff" stroke="#8fb8cc" stroke-width="4"/><path d="M28-32q22 0 16 16-4 8-20 6" fill="none" stroke="#8fb8cc" stroke-width="6"/><path d="M-24-36H24V-30H-24Z" fill="#a8693c"/><g class="drift" fill="none" stroke="#b9c6ce" stroke-width="5" stroke-linecap="round"><path d="M-8-50q8-9 0-18M10-50q8-9 0-18"/></g>`;
const BOARD: [string, string][] = [
	["Fish and chips", "£6"],
	["Apple pie", "£3"],
	["Hot tea", "£2"],
	["Family meal deal", "£14"],
];
/** The longest name is set a little closer, so it stays clear of its price. */
const dish = (food: string, y: number, colour: string): string =>
	line(food, 340, y + 11, colour, 40).replace(
		"<text",
		food.length > 15 ? '<text textLength="326" lengthAdjust="spacingAndGlyphs"' : "<text",
	);
const wish = (looks: string, art: string): string =>
	when(looks, at(172, 88, thought(256, 128, -36, 92, art)), "drop-in");
export const snackBoard: Picture = {
	label:
		"Imbissstand mit Preistafel: Fish and chips 6 Pfund, Apple pie 3 Pfund, Hot tea 2 Pfund, Family meal deal 14 Pfund; davor Leo mit seinem Opa, der an ein Gericht denkt",
	art: `${outdoor("#bfe3f2", "#fbf5de", "#b5d79c", "#c9bca4")}<path d="M306 0H800V400H306Z" fill="#a8733f"/><rect x="318" y="16" width="468" height="318" rx="10" fill="#2b3a35" stroke="#7a4d2c" stroke-width="9"/>${at(552, 54, text("SNACK BAR", 46, "#ffd35c"))}<path d="M306 350H800V400H306Z" fill="#c98f5a"/>
	${BOARD.map(([food, cost], i) => {
		const y = 122 + i * 58;
		return `${when(`${i + 1}`, `<rect x="328" y="${y - 30}" width="448" height="54" rx="9" fill="#ffe27a"/>`)}${when(`${i + 1}`, `${dish(food, y, INK)}<text x="764" y="${y + 11}" text-anchor="end" font-size="42" font-weight="700" fill="${INK}">${cost}</text>`)}${when(`!${i + 1}`, `${dish(food, y, "#fffdf6")}<text x="764" y="${y + 11}" text-anchor="end" font-size="42" font-weight="700" fill="#fffdf6">${cost}</text>`)}`;
	}).join("")}
	${at(100, 392, figure("arthur", { mood: "think", glance: 4 }), 1.08)}${at(232, 392, figure("leo", { mood: "happy", glance: 4, right: [54, -126, 84, -160] }))}
	${wish("0", text("?", 80, PURPLE))}${wish("1", at(0, 34, fishAndChips))}${wish("2", at(0, 14, pie, 1.2))}${wish("3", at(-6, 36, tea))}${wish("4", `${at(-74, 26, fishAndChips, 0.72)}${at(-10, 26, fishAndChips, 0.72)}${at(48, 24, tea, 0.62)}${at(98, 24, tea, 0.62)}`)}`,
};

/* ---------- Time to Rise ---------- */
const birdie = `<path d="M-30-14L-54-4L-30-2Z" fill="#3f6fb0"/><ellipse cx="0" cy="-22" rx="34" ry="24" fill="#5f93d6"/><circle cx="26" cy="-44" r="19" fill="#5f93d6"/><path d="M-4-26Q-24-16-34-22-18-38-4-26Z" fill="#3f6fb0"/><circle cx="31" cy="-48" r="4.500" fill="#fff"/><circle cx="32" cy="-48" r="2.500" fill="${INK}"/><path d="M42-48L68-40 42-34Z" fill="#ffc928"/><path d="M-6 0V8M8 0V8" stroke="#8a5a1a" stroke-width="4"/><path d="M4-6Q20-4 26-18" fill="none" stroke="#f3e2c0" stroke-width="9" stroke-linecap="round"/>`;
const verse = (looks: string, before: string, rhyme: string, colour: string): string =>
	when(
		looks,
		`<rect x="0" y="322" width="800" height="78" fill="#fffdf6"/><text x="400" y="376" text-anchor="middle" font-size="48" font-weight="700" fill="${INK}">${before}<tspan fill="${colour}">${rhyme}</tspan></text>`,
		"drop-in",
	);
export const birdPoem: Picture = {
	label:
		"Schlafzimmer am Morgen: ein kleiner blauer Vogel mit gelbem Schnabel hüpft auf das Fensterbrett und weckt ein Kind; darunter erscheint das Ende jeder Verszeile",
	art: `<rect width="800" height="400" fill="#f3e6d6"/><path d="M60 24H360V236H60Z" fill="#fff"/><path d="M74 38H346V222H74Z" fill="#ffd9a0"/><path d="M74 170Q210 130 346 172V222H74Z" fill="#8cc07a"/>${sun(290, 96, 28)}<path d="M210 38V222" stroke="#fff" stroke-width="10"/><path d="M40 232H380V252H40Z" fill="#fff" stroke="#d5c3a8" stroke-width="4"/>
	<path d="M430 120H456V322H430ZM760 190H782V322H760Z" fill="#7a4d2c"/><path d="M450 246H770V322H450Z" fill="#8a5a3a"/>${when("0 1 2 3", at(534, 270, figure("ruby", { mood: "think" }), 0.8))}${when("4", at(534, 270, figure("ruby", { mood: "sing", right: [46, -138, 52, -180] }), 0.8), "drop-in")}<path d="M450 216Q600 190 776 226V312H450Z" fill="#c58fd0"/><path d="M450 216Q600 190 776 226V246Q600 212 450 238Z" fill="#fff"/>
	${when("0 1 2 3", `<g class="drift">${at(640, 100, text("Z z z", 60, PURPLE))}</g>`)}
	${move("0:-80,60 1:140,130,1.1 2:300,232,1.3 3:300,232,1.5 4:320,232,1.5", birdie)}
	${when("4", speech(590, 60, "Wake up!", -190, 90), "drop-in")}
	${verse("0", "Time to ", "Rise", RED)}${verse("1", "… with a yellow ", "bill", BLUE)}${verse("2", "… the window ", "sill,", BLUE)}${verse("3", "… eye and ", "said:", RED)}${verse("4", "… you sleepy-", "head!", RED)}`,
};

