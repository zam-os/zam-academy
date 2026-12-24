// Pictures of the last stop, Edinburgh: a mystery, a book, a poem and a
// story of one's own.
import { figure } from "../people";
import { BLUE, GREEN, INK, label, PURPLE, RED, speech } from "./ink";
import { at, move, type Picture, when } from "./picture";
import {
	cloud,
	dog,
	grass,
	hedgehog,
	indoor,
	outdoor,
	pane,
	shine,
	sun,
	text,
} from "./props";

/* ---------- the missing trophy ---------- */
export const CLUES = {
	cabinet: [140, 190],
	prints: [380, 372],
	scarf: [530, 354],
	door: [676, 210],
} as const;
const trophy = `<path d="M-24-70H24C24-36 14-26 6-24V-12H16V0H-16V-12H-6V-24C-14-26-24-36-24-70Z" fill="#cfd8e2" stroke="#8b97a5" stroke-width="4"/><path d="M-24-60C-46-60-42-34-20-36M24-60C46-60 42-34 20-36" fill="none" stroke="#8b97a5" stroke-width="6"/>`;
const paw = `<g fill="#6b4a2c"><ellipse rx="10" ry="8"/><circle cx="-10" cy="-11" r="4"/><circle cx="-3" cy="-15" r="4"/><circle cx="5" cy="-14" r="4"/><circle cx="12" cy="-9" r="4"/></g>`;
const strand = `<path d="M-34 6Q-16-14 0 0T34-6" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round"/><path d="M34-6l12-6M34-6l13 2" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`;
export const mystery: Picture = {
	label:
		"Eingangshalle der Schule am Freitagnachmittag: leerer Glasschrank, Spuren am Boden, ein roter Wollfaden, die Tür zum Lagerraum; davor Mia und Callum",
	art: `${indoor("#cfd3df", "#a8937c", "#7d6a56")}${at(340, 96, pane(120, 100, "#7f93a8"))}<g stroke="#dbe8f2" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M300 66l-6 20M330 90l-6 20M364 62l-6 20M384 100l-6 20"/></g>
	<path d="M56 74H224V320H56Z" fill="#7a4d2c"/><path d="M70 88H210V282H70Z" fill="#dff0f5"/><path d="M70 226H210V234H70Z" fill="#7a4d2c"/><path d="M110 88L78 170M150 88L82 234" stroke="#fff" stroke-width="6" opacity=".8"/>${when("cabinet", at(140, 168, text("empty!", 40, RED)), "drop-in")}
	<path d="M590 84H764V322H590Z" fill="#f4ecd8"/><path d="M602 96H752V320H602Z" fill="#2c2434"/>
	${when("door", `<path d="M602 96H752V320H602Z" fill="#5a4a52"/><path d="M610 300H744V320H610Z" fill="#4d86b8"/>${at(668, 306, dog({ fur: "#e0ab58", dark: "#b98238" }), 0.72)}${at(726, 306, trophy, 0.7)}<path d="M704 296Q726 284 748 296" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><g class="shine">${at(726, 270, shine(46))}</g>`, "drop-in")}${when("!door", `<path d="M602 96H752V320H602Z" fill="#5a7f6a"/><circle cx="732" cy="216" r="8" fill="#f0c64a"/><path d="M622 118H732V190H622Z" fill="#6f9680"/>${at(677, 156, text("Store", 40, "#fff"))}`)}
	${[[240, 384], [300, 362], [350, 386], [410, 362], [468, 384], [526, 358], [586, 376]].map(([x, y]) => at(x, y, paw, 1, 80)).join("")}${when("prints", label(130, 366, "paw prints"), "drop-in")}${at(530, 334, strand)}${when("scarf", label(502, 302, "red wool"), "drop-in")}
	${at(276, 344, figure("callum", { mood: "think", uniform: true, glance: 4 }), 0.74)}${at(372, 344, figure("mia", { mood: "think", uniform: true, right: [50, -104, 74, -98], holds: `<path d="M70-106H98V-90H70Z" fill="#33415c"/><path d="M98-108L150-124V-68L98-88Z" fill="#fff2a8" opacity=".75"/>` }), 0.74)}`,
};

/* ---------- the class reader ---------- */
const waves = (y: number, colour: string): string =>
	`<path d="M0 ${y}q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V400H0Z" fill="${colour}"/>`;
const lighthouse = `<path d="M-30 0L-20-150H20L30 0Z" fill="#fff" stroke="#8b97a5" stroke-width="3"/><path d="M-27-40H27L24-76H-24ZM-22-112H22L20-146H-20Z" fill="${RED}"/><path d="M-26-150H26V-158H-26Z" fill="${INK}"/><path d="M-16-158H16V-186H-16Z" fill="#ffe28a"/><path d="M-22-186L0-208 22-186Z" fill="${INK}"/>`;
const island = `<path d="M330 320C360 250 420 230 500 232 600 226 700 240 800 220V340H320Z" fill="#6f8f6a"/><path d="M330 320C360 262 400 250 440 262L430 340H320Z" fill="#8d8478"/>`;
const shed = `<path d="M-46 0V-52H46V0Z" fill="#6b4a34"/><path d="M-56-50L0-86 56-50Z" fill="#4a3226"/><path d="M-16 0V-36H16V0Z" fill="#2a1c16"/>`;
export const reader: Picture = {
	label:
		"Insel vor der Küste von Cornwall mit Leuchtturm und Bootsschuppen: erst kommt die Fähre, dann ein Gewitter ohne Strom, dann ein grünes Licht",
	art: `${when("0", `<rect width="800" height="400" fill="#efe6d3"/>${at(400, 250, `<path d="M-310 110V-150Q-155-180 0-140 155-180 310-150V110Q155 80 0 116-155 80-310 110Z" fill="#fffdf6" stroke="#c9b99a" stroke-width="5"/><path d="M0-140V116" stroke="#c9b99a" stroke-width="5"/>`)}${at(246, 330, lighthouse, 0.9)}${at(556, 176, text("The Secret", 44, INK))}${at(556, 236, text("of Lighthouse", 40, INK))}${at(556, 296, text("Island", 44, INK))}`)}
	${when("1", `<rect width="800" height="400" fill="#a9d5ec"/>${sun(110, 70, 30)}${at(330, 80, cloud())}${island}${at(640, 236, lighthouse)}${at(480, 254, shed, 0.8)}${waves(312, "#3f93b8")}<g class="sway">${at(180, 334, `<path d="M-110-34H124L92 14H-90Z" fill="#fff"/><path d="M-110-34H124L120-22H-106Z" fill="${RED}"/><path d="M-60-74H50V-34H-60Z" fill="#dfe8ee"/><path d="M-48-64H-24V-46H-48ZM-12-64H12V-46H-12ZM22-64H42V-46H22Z" fill="#5f8fae"/><path d="M10-74V-100H34V-74Z" fill="${RED}"/>`)}</g>${at(300, 306, figure("lena", { mood: "happy", right: [46, -140, 52, -188] }), 0.4)}${label(180, 170, "Chapter 1")}`, "drop-in")}
	${when("2", `<rect width="800" height="400" fill="#2c3350"/>${at(180, 80, cloud("#4a5272"), 1.6)}${at(480, 64, cloud("#4a5272"), 1.5)}<path class="shine" d="M300 100L262 176H296L250 260L350 156H312L346 100Z" fill="#ffe28a"/><g fill="#3d4c4a">${island.replaceAll("#6f8f6a", "#3d4c4a").replaceAll("#8d8478", "#4a4a50")}</g>${at(640, 236, lighthouse.replace("#ffe28a", "#3a3f52"))}${at(480, 254, shed, 0.8)}${waves(312, "#24405c")}${at(200, 330, text("No light!", 56, "#fff"))}`, "drop-in")}
	${when("3", `<rect width="800" height="400" fill="#1f2540"/>${island.replaceAll("#6f8f6a", "#2f3d3c").replaceAll("#8d8478", "#3d3d46")}${at(640, 236, lighthouse.replace("#ffe28a", "#3a3f52"))}<g class="shine">${at(480, 226, shine(110, "#7dffb0"))}</g>${at(480, 254, shed, 0.8)}<path d="M467 254V226H493V254Z" fill="#7dffb0"/>${waves(312, "#1c3148")}${at(210, 392, figure("lena", { mood: "worried", right: [54, -120, 90, -146] }), 0.94)}${at(90, 392, figure("jonas", { mood: "worried" }), 0.9)}`, "drop-in")}`,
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

/* ---------- the hedgehog in Bute Park ---------- */
const oak = `<path d="M-26 0C-16-60-20-100-22-130H22C20-100 16-60 28 0Z" fill="#7a5236"/><circle cx="-54" cy="-164" r="56" fill="#5f9a4c"/><circle cx="54" cy="-168" r="58" fill="#5f9a4c"/><circle cy="-212" r="62" fill="#6fae58"/>`;
const plastic = `<path d="M-34 0C-46-40-30-62-22-70L-14-54H14L22-70C34-60 46-38 34 0Z" fill="#e8f1f6" stroke="#9db2c0" stroke-width="4"/>`;
const bin = `<path d="M-30 0L-36-76H36L30 0Z" fill="#54606f"/><path d="M-42-88H42V-74H-42Z" fill="#3d4753"/>`;
const word = (looks: string, value: string, colour: string): string =>
	when(looks, label(400, 48, value, colour, "#fff", 52), "drop-in");
export const parkStory: Picture = {
	label:
		"Geschichte im Bute Park: erst ist es ruhig, dann raschelt es hinter der Eiche, plötzlich kommt ein Igel, zum Schluss läuft er sicher unter die Hecke",
	art: `${when("0", `<rect width="800" height="400" fill="#d9a066"/><rect x="150" y="30" width="500" height="340" rx="10" fill="#fffdf6"/><path d="M190 150H610M190 200H610M190 250H610M190 300H610" stroke="#cbd6e2" stroke-width="5"/>${at(400, 84, text("My story", 50, INK))}${at(706, 384, figure("leo", { mood: "think" }), 0.96)}`)}
	${when("1 2 3 4", `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#8fbd74")}${sun(90, 80, 28)}${at(560, 300, oak)}<path d="M690 330C680 262 720 250 760 256 800 246 820 270 820 330Z" fill="#4f8a43"/>${grass(330, 360)}${grass(470, 384)}`)}
	${when("1", `${at(150, 384, figure("callum", { mood: "happy" }))}${at(270, 384, figure("leo", { mood: "happy", right: [40, -118, 22, -140] }))}`)}
	${when("2", `${at(150, 384, figure("callum", { mood: "think", glance: 5 }))}${at(270, 384, figure("leo", { mood: "think", glance: 5 }))}${speech(650, 130, "Squeak!", -40, 130)}`, "drop-in")}
	${when("3", `${at(130, 384, figure("callum", { mood: "sing", right: [46, -140, 52, -188] }))}${at(250, 384, figure("leo", { mood: "sing" }))}${at(430, 376, hedgehog(), 1.1)}${at(640, 380, plastic, 1.2)}`, "drop-in")}
	${when("4", `${at(130, 384, figure("callum", { mood: "happy", right: [52, -100, 72, -76] }))}${at(244, 384, bin)}${at(244, 306, plastic, 0.7)}${at(370, 384, figure("leo", { mood: "happy", right: [46, -140, 52, -188] }))}${at(650, 380, hedgehog(), 1.1)}`, "drop-in")}
	${word("1", "First …", BLUE)}${word("2", "Then …", PURPLE)}${word("3", "Suddenly …", RED)}${word("4", "Finally …", GREEN)}`,
};
