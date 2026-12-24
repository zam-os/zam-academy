// Pictures of the last stop, Edinburgh: what verbs do. In the trains an
// ending jumps from one word to the next; then come orders and a trip.
import { figure } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	INK,
	PURPLE,
	RED,
	rain,
	speech,
	TEAL,
} from "./ink";
import { badge, light, stand, station, TRACK, train } from "./trains";
import { at, move, type Picture, when } from "./picture";
import {
	indoor,
	outdoor,
	cloud,
	table,
	pane,
	box,
	tick,
	star,
	heart,
	text,
	dog,
	bike,
} from "./props";
/* ---------- habits ---------- */
const habit = train(
	{
		who: { colour: BLUE, says: { 0: "I", 1: "Tim", 2: "Tim", 3: "Tim" } },
		often: { colour: GREEN, says: { 2: "always", 3: "always" } },
		walk: { colour: RED, says: { 0: "walk", 1: "walks", 2: "walks", 3: "is" } },
		dog: { colour: BROWN, says: { 0: "the dog.", 1: "the dog.", 2: "the dog.", 3: "friendly." } },
	},
	["who walk dog", "who walk dog", "who often walk dog", "who walk often dog"],
);
const lead = (x1: number, x2: number): string =>
	`<path d="M${x1} 156Q${(x1 + x2) / 2} 214 ${x2} 168" fill="none" stroke="#8a5a3a" stroke-width="5"/>`;
export const habitTrain: Picture = {
	label:
		"Bahnhof mit Satz-Zug und einem Hund an der Leine: aus walk wird bei Tim walks mit einem goldenen s; always steht vor walks, aber hinter is",
	art: `${station}${when("0", `${lead(262, 470)}${stand("leo", 200, { right: [46, -100, 70, -106] })}`)}${when("1 2 3", `${lead(262, 470)}${stand("tim", 200, { right: [46, -100, 70, -106] })}`)}${at(520, 246, dog())}${when("2", [0, 1, 2].map((i) => at(620 + i * 44, 90, `<rect x="-18" y="-22" width="36" height="44" rx="5" fill="#fffdf6"/><path d="M-18-22H18V-10H-18Z" fill="${RED}"/>${at(0, 7, tick(GREEN, 0.6))}`)).join(""), "drop-in")}${when("3", at(664, 92, heart(1.6)), "drop-in")}${habit.art}
	${move([0, 1, 2, 3].map((look) => (look ? `${look}:${Math.round(habit.x("walk", look)) + (look === 3 ? 16 : 56)},${TRACK - 84}` : "0:80,120")).join(" "), badge("s"))}`,
};

/* ---------- do and does ---------- */
const sTrain = train(
	{
		yes: { colour: TEAL, says: { 3: "Yes," } },
		does: { colour: PURPLE, says: { 1: "doesn’t", 2: "Does", 3: "does." } },
		leo: { colour: BLUE, says: { 0: "Leo", 1: "Leo", 2: "Leo", 3: "he" } },
		ride: { colour: RED, says: { 0: "rides", 1: "ride", 2: "ride" } },
		bike: { colour: BROWN, says: { 0: "a bike.", 1: "a bike.", 2: "a bike?" } },
	},
	["leo ride bike", "leo does ride bike", "does leo ride bike", "yes leo does"],
);
const riding = (looks: string): string =>
	when(looks, `${at(560, 244, bike("#2c7040"), 0.9)}${at(546, 196, figure("leo", { mood: "happy", seated: true, right: [44, -100, 82, -88] }), 0.68)}`);
export const sJumps: Picture = {
	label:
		"Bahnhof mit Satz-Zug: ein goldenes s sitzt auf rides und springt bei doesn’t und Does auf das Hilfsverb; zuletzt fährt die Kurzantwort Yes, he does",
	art: `${station}${riding("0 2 3")}${when("1", `${at(560, 246, figure("leo", { mood: "think" }), 0.86)}${at(660, 244, bike("#8b93a3"), 0.8)}`)}${stand("mia", 200)}${when("2", at(300, 120, text("?", 110, RED)), "drop-in")}${when("3", at(300, 124, tick(GREEN, 2.4)), "drop-in")}${sTrain.art}
	${move(`0:${Math.round(sTrain.x("ride", 0)) + 50},${TRACK - 84} 1:${Math.round(sTrain.x("does", 1)) + 20},${TRACK - 84} 2:${Math.round(sTrain.x("does", 2)) + 40},${TRACK - 84} 3:${Math.round(sTrain.x("does", 3)) + 34},${TRACK - 84}`, badge("s"))}`,
};

/* ---------- building a question ---------- */
const askTrain = train(
	{
		where: { colour: TEAL, says: { 1: "Where", 2: "Where", 3: "Where", 4: "Where" } },
		does: { colour: PURPLE, says: { 2: "does", 3: "does", 4: "does" } },
		callum: { colour: BLUE, says: { 0: "Callum", 3: "Callum", 4: "Callum" } },
		live: { colour: RED, says: { 0: "lives …", 4: "live?" } },
	},
	["callum live", "where", "where does", "where does callum", "where does callum live"],
);
export const askTheWay: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Fragewort, Hilfsverb, Person und Verb hängen sich nacheinander an die Lok; zuletzt fährt der Fragezug los",
	art: `${station}${stand("leo", 190, { right: [46, -108, 66, -126] })}${at(600, 246, figure("callum", { mood: "happy" }), 0.86)}${when("0 1 2 3", at(300, 122, text("?", 100, "#8b97a5")))}${when("4", `${at(300, 122, text("?", 120, RED))}${speech(470, 44, "In Edinburgh!", 106, 44)}`, "drop-in")}${light("4", "0 1 2 3")}${askTrain.art}`,
};


/* ---------- a robot that obeys ---------- */
const robot = (left: string, right: string, eyes = "#ffe27a"): string =>
	`<path d="M0-196V-222" stroke="#54606f" stroke-width="7"/><circle cy="-228" r="10" fill="${RED}"/><path d="${left}${right}" fill="none" stroke="#54606f" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><rect x="-54" y="-196" width="108" height="74" rx="16" fill="#8fb6c9"/><circle cx="-22" cy="-162" r="13" fill="${eyes}"/><circle cx="22" cy="-162" r="13" fill="${eyes}"/><path d="M-20-138H20" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="-44" y="-116" width="88" height="78" rx="12" fill="#5f8fae"/><circle cx="-24" cy="-18" r="20" fill="#33415c"/><circle cx="24" cy="-18" r="20" fill="#33415c"/>`;
export const commands: Picture = {
	label:
		"Ein Roboter im Labor führt englische Befehle aus: Kiste öffnen, den roten Knopf nicht drücken, leise sein, den Ball werfen",
	art: `${indoor("#e3ecef", "#9fb0b8", "#7d9098")}${at(640, 100, pane(130, 100))}
	${when("0", `${at(380, 384, robot("M-46-100L-84-70L-80-40", "M46-100L84-70L80-40", "#8b97a5"))}${at(570, 384, box(130, 90))}${at(140, 384, figure("zara", { mood: "happy", uniform: true }))}`)}
	${when("1", `${at(420, 384, robot("M-46-100L-84-70L-80-40", "M46-100L96-110L126-96"))}${at(600, 384, `<path d="M-65-90H65V0H-65Z" fill="#c98f5a"/><path d="M-65-90L-104-128 14-140 65-90Z" fill="#a8703a"/>`)}<g class="shine">${at(604, 250, star(30))}${at(660, 220, star(20))}</g>${at(140, 384, figure("zara", { mood: "sing", uniform: true, right: [54, -112, 84, -124] }))}${speech(260, 70, "Open the box!", -90, 100)}`, "drop-in")}
	${when("2", `${at(420, 384, robot("M-46-100L-90-120L-110-150", "M46-100L70-130L66-166"))}${at(640, 384, table(150, "#d9a066", 110))}${at(640, 274, `<path d="M-44-20H44V0H-44Z" fill="#54606f"/><path d="M-26-20C-26-52 26-52 26-20Z" fill="#e2372c"/>`)}${at(140, 384, figure("zara", { mood: "worried", uniform: true, right: [54, -122, 84, -150] }))}${speech(270, 70, "Don’t press it!", -90, 100)}`, "drop-in")}
	${when("3", `${at(420, 384, robot("M-46-100L-84-70L-80-40", "M46-100L60-126L12-128", "#9fe0ff"))}${at(140, 384, figure("zara", { mood: "happy", uniform: true, right: [40, -120, 8, -132] }))}${speech(290, 70, "Be quiet, please!", -100, 100)}${at(620, 384, figure("owen", { mood: "happy", uniform: true, seated: true }))}`, "drop-in")}
	${when("4", `${at(420, 384, robot("M-46-100L-84-70L-80-40", "M46-100L96-150L118-186"))}${at(700, 384, figure("owen", { mood: "sing", uniform: true, left: [-46, -140, -56, -186], right: [46, -140, 52, -186] }))}<g class="bounce">${at(596, 150, `<circle r="24" fill="${RED}"/><path d="M-24 0Q0-14 24 0" fill="none" stroke="#fff" stroke-width="5"/>`)}</g>${at(140, 384, figure("zara", { mood: "sing", uniform: true, right: [54, -122, 84, -150] }))}${speech(280, 70, "Throw the ball!", -100, 90)}`, "drop-in")}`,
};

/* ---------- the museum trip ---------- */
const dino = `<g fill="none" stroke="#f4ecd6" stroke-linecap="round"><path d="M-190-40Q-120-70-60-118T70-120 170-210" stroke-width="15"/><path d="M-40-118Q-44-60-30-46M-10-124Q-16-62 0-46M20-126Q14-64 30-50M50-124Q50-74 60-62" stroke-width="8"/><path d="M-60-114L-84-56-62 0M64-112L84-58 66 0" stroke-width="14"/></g><path d="M150-232C170-258 236-248 244-222L238-206 176-196C156-198 144-214 150-232Z" fill="#f4ecd6"/><circle cx="188" cy="-226" r="7" fill="#4a4456"/><path d="M190-204L232-212" stroke="#4a4456" stroke-width="5" stroke-dasharray="7 6"/>`;
const coach = `<path d="M-150-122H118C144-122 154-98 154-70V-18H-150Z" fill="#2f8a8c"/><path d="M-138-108H-88V-68H-138ZM-78-108H-28V-68H-78ZM-18-108H32V-68H-18ZM42-108H92V-68H42ZM102-108H118C134-106 142-88 144-68H102Z" fill="#d5ecf3"/><g fill="#23232c"><circle cx="-94" cy="-16" r="21"/><circle cx="92" cy="-16" r="21"/></g>`;
const caption = (looks: string, value: string): string =>
	when(looks, `<rect x="0" y="322" width="800" height="78" fill="#fffdf6"/>${at(400, 362, text(value, 50, INK))}`, "drop-in");
export const museum: Picture = {
	label:
		"Ausflug ins Museum letzten Donnerstag: kaltes Wetter, der Bus hält, riesiges Dinosaurierskelett, Callum trägt den schweren Rucksack",
	art: `${when("0 1", `${outdoor("#a9bccb", "#e4ebee", "#a9b8a0", "#b9b4ac")}<g class="drift">${at(190, 80, cloud("#8d9aa8"), 1.3)}</g>${rain}${at(330, 316, figure("maya", { mood: "worried", left: [-44, -98, -14, -100], right: [44, -98, 14, -100] }))}${at(480, 316, figure("owen", { mood: "worried", left: [-44, -98, -14, -100], right: [44, -98, 14, -100] }))}`)}
	${when("2", `${outdoor("#a9d5ec", "#f4f8e2", "#b5c9a5", "#b9b4ac")}<path d="M520 316V120H790V316Z" fill="#e6dcc6"/><path d="M506 122L655 44 804 122Z" fill="#c9b99a"/><path d="M548 316V150H568V316ZM612 316V150H632V316ZM678 316V150H698V316ZM742 316V150H762V316Z" fill="#fffaf0"/>${at(270, 312, coach, 1.25)}`, "drop-in")}
	${when("3", `<rect width="800" height="330" fill="#4a4456"/><path d="M0 290H800V330H0Z" fill="#6a6076"/>${at(420, 292, dino, 1.14)}${at(120, 316, figure("maya", { mood: "sing", right: [46, -140, 60, -180] }), 0.7)}`, "drop-in")}
	${when("4", `${outdoor("#a9d5ec", "#f4f8e2", "#b5c9a5", "#b9b4ac")}${at(300, 316, figure("maya", { mood: "happy" }))}<path d="M446 146h84c14 0 20 12 20 26v86c0 12-8 20-20 20h-84Z" fill="#c9372c"/><path d="M500 200h40v44h-40Z" fill="#9c261d"/>${at(440, 316, figure("callum", { mood: "worried", right: [30, -104, 24, -128] }))}`, "drop-in")}
	${caption("0", "Last Thursday …")}${caption("1", "The weather was cold.")}${caption("2", "The bus stopped.")}${caption("3", "The dinosaurs were huge!")}${caption("4", "Callum carried the bag.")}`,
};


/* ---------- the travelling past ---------- */
const pastTrain = train(
	{
		did: { colour: PURPLE, says: { 1: "didn’t", 2: "Did" } },
		they: { colour: BLUE, says: { 0: "They", 1: "They", 2: "they" } },
		take: { colour: RED, says: { 0: "took", 1: "take", 2: "take" } },
		taxi: { colour: BROWN, says: { 0: "a taxi.", 1: "a taxi.", 2: "a taxi?" } },
	},
	["they take taxi", "they did take taxi", "did they take taxi"],
);
const taxi = `<path d="M-84-14C-88-42-70-48-52-50L-36-78H26L52-50C78-48 88-40 86-14Z" fill="#1f2430"/><path d="M-30-70H-8V-50H-42ZM0-70H22L38-50H0Z" fill="#d5ecf3"/><path d="M-22-92H18V-78H-22Z" fill="#ffcf3f"/><g fill="#5b6478"><circle cx="-48" cy="-12" r="16"/><circle cx="50" cy="-12" r="16"/></g>`;
export const pastJumps: Picture = {
	label:
		"Bahnhof mit Satz-Zug: eine goldene Sanduhr sitzt auf took und springt bei didn’t und Did auf das Hilfsverb; took wird wieder take",
	art: `${station}${when("0", at(580, 246, taxi, 1.1))}${when("1", `${at(580, 246, taxi, 1.1)}<path d="M480 150L680 250M680 150L480 250" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>`)}${when("2", `${at(580, 246, taxi, 1.1)}${at(706, 140, text("?", 110, RED))}`)}${stand("megan", 180)}${stand("helen", 290)}${pastTrain.art}
	${move([0, 1, 2].map((look) => `${look}:${Math.round(pastTrain.x(look === 0 ? "take" : "did", look))},${TRACK - 84}`).join(" "), `<g class="breathe"><circle r="36" fill="#ffcf3f" stroke="#8a5200" stroke-width="4"/><path d="M-14-20H14L3 0 14 20H-14L-3 0Z" fill="#fff" stroke="#5a3a00" stroke-width="5" stroke-linejoin="round"/><path d="M-9 18H9L2 6H-2Z" fill="#8a5200"/></g>`)}`,
};

