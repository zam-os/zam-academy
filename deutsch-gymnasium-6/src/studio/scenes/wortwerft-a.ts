// Pictures of the room "Wortwerft", first half: words and sentences.
import { figure } from "../people";
import { at, move, type Picture, when } from "./picture";
import {
	basket,
	box,
	bubble,
	cloud,
	cross,
	door,
	indoor,
	night,
	openBook,
	outdoor,
	sheet,
	sun,
	table,
	text,
	thought,
	waves,
} from "./props";

/* ---------- building blocks of the shipyard ---------- */
export const water = (y: number, colour = "#4f9fd0", dark = "#3b86b8"): string =>
	`<path d="M0 ${y}q25-12 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0V400H0Z" fill="${colour}"/><path d="M0 ${y + 40}q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="${dark}" stroke-width="5" opacity=".6"/>`;
export const pier = (x: number, y: number, w: number): string =>
	`<path d="M${x + 24} ${y + 10}V400M${x + w - 24} ${y + 10}V400" stroke="#6b4630" stroke-width="16"/><rect x="${x}" y="${y}" width="${w}" height="26" rx="4" fill="#a9744a"/><path d="M${x} ${y + 5}h${w}" stroke="#fff" stroke-width="4" opacity=".25"/>`;
/** Captain's hat; origin where it sits on the head. */
export const hat = '<path d="M-34 0C-40-30-22-40 0-40S40-30 34 0Z" fill="#fff"/><path d="M-35 0H35V-11H-35Z" fill="#22304f"/><path d="M-30 1Q0 14 30 1L26-2H-26Z" fill="#22304f"/><circle cy="-22" r="7" fill="#f2b632"/>';
export const captain = (pose: Parameters<typeof figure>[1] = {}) => `${figure("opa", pose)}${at(0, -178, hat)}`;
/** A hull with room for words; origin: middle of the deck. */
export const hull = (w: number, colour: string, inside = "", h = 84): string =>
	`<path d="M${-w / 2 - 14} 0H${w / 2 + 14}L${w / 2 - 14} ${h}H${-w / 2 + 14}Z" fill="${colour}"/><path d="M${-w / 2 - 14} 0H${w / 2 + 14}" stroke="#fff" stroke-width="7" opacity=".45"/>${at(0, h / 2 + 2, inside)}`;
const sail = (colour: string, s = 1) =>
	at(0, 0, `<path d="M0 0V-130" stroke="#6b4630" stroke-width="8" stroke-linecap="round"/><path d="M8-126C60-90 66-50 62-16H8Z" fill="${colour}"/><path d="M-8-108C-36-78-42-44-40-16H-8Z" fill="${colour}" opacity=".75"/>`, s);
const sign = (words: string, w: number, colour = "#fffdf6", ink = "#2a2430", size = 40, h = 70) =>
	sheet(w, h, text(words, size, ink), colour);

/* ---------- Sprachebenen: drei Begegnungen am Steg ---------- */
export const threeGreetings: Picture = {
	label: "Sami steht mit einer schweren Kiste am Steg, drei Leute sind in der Nähe",
	art: `${outdoor("#a9d6ec", "#eef8ea")}${water(330)}${pier(0, 306, 800)}
	${at(110, 306, figure("sami", { mood: "happy", glance: 4, left: [-34, -92, -26, -104], right: [34, -92, 26, -104], holds: at(0, -58, box(86, 62)) }))}
	${at(350, 306, figure("kim", { mood: "happy", glance: -4 }))}${at(530, 306, figure("kaya", { mood: "happy", glance: -4 }))}${at(710, 306, figure("opa", { mood: "happy", glance: -4, ...{ right: [44, -92, 40, -112] as [number, number, number, number] }, holds: at(46, -118, '<path d="M-24 8C-26-16 24-20 26 4L22 14H-20Z" fill="#c98a4a"/><path d="M-20 12H22L20 20H-18Z" fill="#f6e3bd"/>') }))}
	${when("1", at(256, 56, bubble(460, 84, -130, 80, text("Servus, pack mal an!", 38))), "drop-in")}
	${when("2", at(392, 56, bubble(740, 84, -266, 80, text("Guten Tag, könnten Sie uns helfen?", 36))), "drop-in")}
	${when("3", `${at(600, 60, bubble(370, 84, 100, 74, text("Magst a Scherzl?", 40)))}${at(196, 60, bubble(352, 84, -80, 78, text("Ein … was, bitte?", 36)))}`, "drop-in")}`,
};

/* ---------- Redensart: das Handtuch werfen ---------- */
const towel = (turn = 0) =>
	at(0, 0, '<path d="M-52-30C-20-46 20-14 52-30V26C20 42-20 10-52 26Z" fill="#fff"/><path d="M-52 8C-20-8 20 24 52 8M-52-14C-20-30 20 2 52-14" fill="none" stroke="#4f94bd" stroke-width="7"/>', 1, turn);
const wreck = '<path d="M-70-6H-8L-16 20H-56Z" fill="#b5623a"/><path d="M12 2L70-14 62 18 20 24Z" fill="#b5623a"/><path d="M-34-8L-20-62M34-8L64-50" stroke="#6b4630" stroke-width="7" stroke-linecap="round"/><path d="M-20-60L14-36-24-22Z" fill="#fff3da"/>';
export const flyingTowel: Picture = {
	label: "Kim steht vor einem zerbrochenen Schiffsmodell auf der Werkbank",
	art: `${when("0 2", `${indoor("#e4ecd6", "#b98555")}${at(520, 380, table(330, "#c98a55", 110))}${at(520, 250, wreck, 1.2)}`)}
	${when("0", at(210, 388, figure("kim", { mood: "worried", glance: 5 })))}
	${when("1", `<rect width="800" height="400" fill="#38456e"/><path d="M0 300H800V400H0Z" fill="#dfe6f2"/><g stroke="#d2423a" stroke-width="10"><path d="M0 170H800M0 220H800"/></g><rect x="40" y="130" width="30" height="180" rx="8" fill="#f2b632"/><rect x="730" y="130" width="30" height="180" rx="8" fill="#f2b632"/>${at(520, 382, figure("jonas", { mood: "worried", glance: -4, left: [-38, -110, -34, -138], right: [38, -110, 34, -138], holds: '<circle cx="-34" cy="-142" r="19" fill="#d2423a"/><circle cx="34" cy="-142" r="19" fill="#d2423a"/>' }))}${at(290, 150, towel(-18), 1.25)}<path d="M80 250Q150 120 214 130" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round"/>${at(400, 58, sign("Schluss, der Kampf ist aus!", 610, "#fff3cf"))}`, "drop-in")}
	${when("2", `${at(180, 388, figure("kim", { mood: "worried", glance: -5 }))}${at(250, 76, thought(400, 88, -40, 100, text("Ich gebe auf.", 44)))}`, "drop-in")}
	${when("3", `<rect width="800" height="400" fill="#cfe6ea"/><g stroke="#b3d3d9" stroke-width="4"><path d="M0 80H800M0 160H800M0 240H800M100 0V312M220 0V312M340 0V312M460 0V312M580 0V312M700 0V312"/></g><path d="M0 312H800V400H0Z" fill="#8fb3bb"/>${at(200, 388, figure("kim", { mood: "happy", glance: 5, right: [48, -112, 76, -132] }))}${at(400, 190, towel(20), 1.1)}${at(600, 388, basket(), 2)}<path d="M462 200Q560 214 588 270" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round"/>`, "drop-in")}`,
};

/* ---------- Wortarten: was sich verändert ---------- */
const reader = (x: number, who: "leila" | "lina" | "amira") =>
	at(x, 392, figure(who, { mood: "happy", glance: 0, left: [-40, -78, -16, -86], right: [40, -78, 16, -86], holds: at(0, -70, openBook(64)) }), 0.92);
export const changingWords: Picture = {
	label: "Ein Satz auf Schildern, darunter eine Leserin am Steg",
	art: `${outdoor("#a9d6ec", "#eef8ea", "#9fcfae", "#c9a97e")}
	${when("b1", '<rect width="800" height="400" fill="#c79a5b" opacity=".42"/>')}
	${reader(400, "leila")}${when("a1", `${reader(230, "lina")}${reader(570, "amira")}`, "drop-in")}
	${when("a0", `${at(400, 52, sign("Die junge Leserin", 390, "#d9e8f6"))}`)}${when("a1", `${at(400, 52, sign("Die jungen Leserinnen", 490, "#d9e8f6"))}`)}
	${when("a0+b0", at(290, 140, sign("lacht", 210, "#ffd9cf")))}${when("a1+b0", at(290, 140, sign("lachen", 210, "#ffd9cf")))}${when("a0+b1", at(290, 140, sign("lachte", 210, "#ffd9cf")))}${when("a1+b1", at(290, 140, sign("lachten", 210, "#ffd9cf")))}
	${at(510, 140, sign("dort", 170, "#e6e2d6"))}<g fill="#5f6472"><circle cx="438" cy="116" r="7"/><circle cx="582" cy="116" r="7"/><circle cx="438" cy="164" r="7"/><circle cx="582" cy="164" r="7"/></g>`,
};

/* ---------- Zeitformen: das Boot auf dem Zeitfluss ---------- */
const buoys = [80, 208, 336, 464, 592, 720];
const tense = (n: number, name: string, form: string, colour: string) =>
	when(String(n), `${at(380, 74, sheet(560, 124, `${at(0, -28, text(form, 44, "#2a2430"))}${at(0, 30, text(name, 40, "#1f3a56"))}`, colour))}`);
export const timeBoat: Picture = {
	label: "Ein Boot auf einem breiten Fluss mit sechs Bojen, eine davon heißt jetzt",
	art: `${outdoor("#bfe3f0", "#f6f3dc")}${sun(740, 60, 30)}${water(276)}
	${buoys.map((x, i) => at(x, 332, `<path d="M-20 18L-10-22H10L20 18Z" fill="${i === 3 ? "#f2b632" : "#d2423a"}"/><circle cy="-28" r="8" fill="#fff"/>`)).join("")}
	${at(464, 376, text("jetzt", 36, "#fff"))}${at(100, 376, text("früher", 36, "#fff"))}${at(716, 376, text("später", 36, "#fff"))}
	${move("0:80,262 1:208,262 2:336,262 3:464,262 4:592,262 5:720,262", `${hull(92, "#b5623a", "", 40)}${at(0, 6, figure("leila", { mood: "happy", glance: 3, left: [-36, -76, -14, -84], right: [36, -76, 14, -84], holds: at(0, -66, openBook(58)) }), 0.6)}<path d="M-60 0H60L48 40H-48Z" fill="#b5623a"/>`)}
	${tense(0, "Plusquamperfekt", "sie hatte gelesen", "#d8cdea")}${tense(1, "Präteritum", "sie las", "#cfe0f3")}${tense(2, "Perfekt", "sie hat gelesen", "#cfeaea")}${tense(3, "Präsens", "sie liest", "#fff0c2")}${tense(4, "Futur I", "sie wird lesen", "#ffe0cc")}${tense(5, "Futur II", "sie wird gelesen haben", "#ffd0d0")}`,
};

/* ---------- Aktiv und Passiv: das Boot bekommt Farbe ---------- */
const dryBoat = (colour: string) =>
	`<path d="M-150-120H150L108-20H-108Z" fill="${colour}"/><path d="M-150-120H150" stroke="#fff" stroke-width="8" opacity=".5"/><path d="M-90-20L-110 0M90-20L110 0M0-20V0" stroke="#6b4630" stroke-width="14" stroke-linecap="round"/>`;
const brush = '<path d="M0 0L34-22" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><path d="M30-32L52-34 48-12 36-14Z" fill="#d2423a"/>';
const cone = (x: number, w: number) =>
	`<path fill-rule="evenodd" d="M0 0H800V400H0ZM${x - 22} 0L${x - w} 400H${x + w}L${x + 22} 0Z" fill="#141a2e" opacity=".62"/>`;
export const freshPaint: Picture = {
	label: "Jonas streicht in der Werft ein Boot, das auf Böcken steht",
	art: `${indoor("#dfe6ea", "#a9927a", "#7d6750")}
	${when("0 1 2", `${at(520, 384, dryBoat("#c9b18e"))}<path d="M370 264H520L516 364H412Z" fill="#d2423a"/>${at(250, 390, figure("jonas", { mood: "happy", glance: 5, right: [48, -100, 74, -112], holds: at(74, -112, brush) }))}${at(170, 390, '<path d="M-24-44H24L18 0H-18Z" fill="#8b93a7"/><path d="M-24-44H24V-34H-24Z" fill="#d2423a"/>')}`)}
	${when("3", `${at(520, 384, dryBoat("#d2423a"))}${at(520, 316, text("Möwe", 46, "#fff"))}${at(170, 390, '<path d="M-24-44H24L18 0H-18Z" fill="#8b93a7"/><path d="M-10-44L14-92" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/>')}`)}
	${when("1", cone(256, 130))}${when("2", cone(530, 210))}
	${when("1", at(400, 56, sign("Jonas streicht das Boot.", 560)), "drop-in")}${when("2", at(400, 56, sign("Das Boot wird gestrichen.", 600)), "drop-in")}${when("3", at(400, 56, sign("Das Boot ist gestrichen.", 570)), "drop-in")}`,
};

/* ---------- Objekte: im Hafen ---------- */
const rope = '<g fill="none" stroke="#d9a860" stroke-width="10"><ellipse rx="34" ry="24"/><ellipse rx="20" ry="13"/></g><path d="M34 0C70 10 90-10 116-2" fill="none" stroke="#d9a860" stroke-width="10" stroke-linecap="round"/>';
const mark = (x: number, y: number, w: number, h: number) =>
	`<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="none" stroke="#e07a1a" stroke-width="9"/>`;
export const harbourHelp: Picture = {
	label: "Elif hält ein Tau, neben ihr steht der Kapitän, Sami sitzt auf dem Steg und schaut zu einer Fähre",
	art: `${outdoor("#a9d6ec", "#eef8ea", "#9fcfae", "#4f9fd0")}${water(262)}${pier(-20, 312, 840)}
	${at(700, 262, `<path d="M-84-34H84L66 4H-66Z" fill="#fff"/><rect x="-50" y="-68" width="96" height="34" rx="6" fill="#e9eef5"/><path d="M-40-52H36" stroke="#4f94bd" stroke-width="13" stroke-dasharray="14 9"/><rect x="0" y="-92" width="22" height="26" fill="#d2423a"/>`)}
	${at(110, 316, figure("elif", { mood: "happy", glance: 4, right: [48, -92, 70, -100], left: [-20, -84, 30, -96] }))}${at(182, 218, rope)}
	${at(350, 316, captain({ mood: "happy", glance: -4, left: [-46, -92, -58, -100] }))}
	${at(560, 340, figure("sami", { mood: "think", glance: 5, seated: true }))}
	${when("what", mark(214, 218, 180, 70), "drop-in")}${when("whom", mark(350, 204, 130, 236), "drop-in")}${when("ferry", mark(700, 216, 190, 116), "drop-in")}${when("where", mark(560, 352, 250, 82), "drop-in")}`,
};

/* ---------- Adverbiale: das Schiff in der Flasche ---------- */
const bottle = (broken = false) =>
	`<path d="M-62-26H28C40-26 44-12 60-12H78V12H60C44 12 40 26 28 26H-62C-74 26-74-26-62-26Z" fill="#dff4f5" opacity=".9" stroke="#6fa9b5" stroke-width="5"/><g ${broken ? 'transform="rotate(38)"' : ""}><path d="M-46 8H12L2 20H-36Z" fill="#b5623a"/><path d="M-18 8V-18" stroke="#6b4630" stroke-width="4"/><path d="M-14-17L6 2H-14Z" fill="#d2423a"/></g>`;
export const bottleShip: Picture = {
	label: "Amira trägt eine Flasche, in der ein kleines Schiff steht",
	art: `${when("a0+b0", `${outdoor("#a9d6ec", "#eef8ea")}${sun(690, 76, 38)}${water(300)}${pier(0, 330, 800)}`)}${when("a1+b0", `${night()}<circle cx="680" cy="76" r="38" fill="#fff0b8"/>${water(300, "#2c3f74", "#4c62a0")}${pier(0, 330, 800)}`)}
	${when("b1", `<rect width="800" height="400" fill="#9a6a42"/><path d="M0 70H800M0 140H800M0 210H800M0 280H800" stroke="#7d5232" stroke-width="5"/><path d="M0 330H800V400H0Z" fill="#6b4630"/><circle cx="150" cy="130" r="64" fill="#d9b06a"/>${when("a0", '<circle cx="150" cy="130" r="48" fill="#a9d6ec"/>')}${when("a1", '<circle cx="150" cy="130" r="48" fill="#1c2550"/><circle cx="164" cy="118" r="13" fill="#fff0b8"/>')}`)}
	${when("a1+b1", '<rect width="800" height="400" fill="#141a3d" opacity=".3"/>')}${when("b1", at(640, 60, `<path d="M0-60V0" stroke="#33303c" stroke-width="6"/><path d="M-22 0H22L16 46H-16Z" fill="#ffd98a" stroke="#33303c" stroke-width="6"/>`))}
	${when("c0", `<path d="M170 200H270M140 250H250M180 300H280" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/>${at(400, 384, figure("amira", { mood: "worried", glance: 5, left: [-48, -86, -66, -116], right: [48, -112, 70, -136] }), 1.1, 10)}${at(560, 184, bottle(true), 1.15, -34)}`)}
	${when("c1", `${at(400, 384, figure("amira", { mood: "happy", glance: 0, left: [-46, -76, -34, -96], right: [46, -76, 34, -96] }), 1.1)}${at(394, 276, bottle(), 1.15)}`)}`,
};

/* ---------- Prädikativ: Nuri an Bord ---------- */
const tag = (words: string, w: number) =>
	`<path d="M${-w / 2 + 20}-30H${w / 2}V30H${-w / 2 + 20}L${-w / 2 - 6} 0Z" fill="#ffe28a" stroke="#c98a1f" stroke-width="4"/><circle cx="${-w / 2 + 18}" r="6" fill="#8a5a1f"/>${at(12, 1, text(words, 40))}`;
export const nuriOnBoard: Picture = {
	label: "Nuri steht an Deck, rundherum ist die See unruhig",
	art: `${outdoor("#8ea6bd", "#dfe7ea", "#7d99ad", "#7d99ad")}${at(120, 70, cloud("#6d8096"), 1.4)}${at(690, 60, cloud("#6d8096"), 1.2)}${water(286, "#4c7f9e", "#35647f")}<path d="M0 326H800V400H0Z" fill="#a9744a"/><path d="M0 330H800" stroke="#6b4630" stroke-width="8"/>
	${when("0", at(400, 388, figure("nuri", { mood: "think", glance: 0 })))}
	${when("1", `${at(320, 388, figure("nuri", { mood: "happy", glance: 0 }))}<path d="M378 254H440" stroke="#c98a1f" stroke-width="6"/>${at(536, 254, tag("ruhig", 180))}${at(610, 130, `<path d="M-16-60L-44 6H-8L-26 62 40-16H4L26-60Z" fill="#ffd23d"/>`)}`, "drop-in")}
	${when("2", `${at(300, 388, figure("nuri", { mood: "happy", glance: 0, left: [-40, -78, -16, -86], right: [40, -78, 16, -86], holds: at(0, -66, openBook(84)) }))}<path d="M346 306H470" stroke="#c98a1f" stroke-width="6"/>${at(566, 306, tag("ruhig", 180))}${at(540, 130, bubble(390, 88, -170, 70, text("Es war einmal …", 40)))}`, "drop-in")}
	${when("3", `${at(400, 388, `${figure("nuri", { mood: "happy", glance: 0, right: [48, -110, 36, -150] })}${at(0, -178, hat)}`, 1.08)}${at(400, 92, sign("Nuri = Kapitän", 350, "#ffe28a"))}`, "drop-in")}
	${when("4", `${at(270, 388, figure("nuri", { mood: "happy", glance: 5, right: [48, -100, 74, -108] }))}${at(530, 388, captain({ mood: "happy", glance: -5, left: [-48, -100, -74, -108] }))}${at(400, 92, sign("Nuri → den Kapitän", 460, "#ffe28a"))}`, "drop-in")}`,
};

/* ---------- Satzverknüpfung: Schiffe und Schleppkahn ---------- */
const verb = (before: string, v: string, after = "") => `${before}<tspan fill="#ffe07a">${v}</tspan>${after}`;
const cabin = '<rect x="-46" y="-62" width="92" height="62" rx="6" fill="#fff"/><circle cx="-18" cy="-32" r="12" fill="#4f94bd"/><circle cx="18" cy="-32" r="12" fill="#4f94bd"/><rect x="-14" y="-104" width="28" height="42" fill="#33415c"/>';
export const towedSentence: Picture = {
	label: "Zwei Schiffe im Sturm, auf jedem steht ein Satz",
	art: `${outdoor("#7f95ab", "#d3dde2", "#6f8a9c", "#6f8a9c")}${at(180, 64, cloud("#5f7288"), 1.5)}${at(600, 58, cloud("#5f7288"), 1.6)}<g stroke="#e4eef5" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M120 120l-14 34M230 130l-14 34M560 126l-14 34M680 120l-14 34M400 90l-14 34"/></g>${water(300, "#47799a", "#2f5d7a")}
	${when("0", `${at(170, 250, `${cabin}${hull(250, "#24693a", text(verb("Wir ", "warten", "."), 38, "#fff"))}`)}${at(560, 250, `${cabin}${hull(360, "#2f6db5", text(verb("Es ", "stürmt", " heute."), 38, "#fff"))}`)}`)}
	${when("1", `${at(156, 250, `${cabin}${hull(252, "#24693a", text(verb("Wir ", "warten", ","), 38, "#fff"))}`)}${at(556, 250, `${cabin}${hull(440, "#2f6db5", text(verb("denn es ", "stürmt", " heute."), 36, "#fff"))}`)}<path d="M292 262H324" stroke="#ffe07a" stroke-width="12"/>`, "drop-in")}
	${when("2", `${at(156, 250, `${cabin}${hull(252, "#24693a", text(verb("Wir ", "warten", ","), 38, "#fff"))}`)}${at(560, 286, hull(430, "#7d5d3e", text(verb("weil es heute ", "stürmt", "."), 36, "#fff"), 66))}<path d="M294 262Q316 296 334 288" fill="none" stroke="#ffe07a" stroke-width="8"/>`, "drop-in")}
	${when("3", `${at(180, 250, `${cabin}${hull(300, "#2f6db5", text(verb("Es ", "stürmt", ","), 38, "#fff"))}`)}${at(576, 240, `${cabin}${hull(400, "#24693a", text(verb("aber wir ", "fahren", " los."), 36, "#fff"))}`, 1, -4)}`, "drop-in")}`,
};

/* ---------- Adverbialsätze: leise vor dem Studio ---------- */
const lampOn = (on: boolean) =>
	`${on ? '<circle r="44" fill="#ff5a4a" opacity=".35"/>' : ""}<circle r="22" fill="${on ? "#ff3b2f" : "#7a3d38"}" stroke="#33303c" stroke-width="6"/>`;
const waiting = (hands: boolean) =>
	`${at(180, 390, figure("mina", { mood: "think", glance: 4, ...(hands ? { right: [46, -120, 30, -146] as [number, number, number, number] } : {}) }))}${at(330, 390, figure("ben", { mood: "think", glance: -4, ...(hands ? { left: [-46, -130, -60, -164] as [number, number, number, number] } : {}) }))}`;
export const quietDoor: Picture = {
	label: "Mina und Ben warten vor der Tür des Tonstudios",
	art: `${indoor("#e8e2d2", "#9a7a5c")}${at(620, 360, door("#46618a"), 1.15)}${at(620, 88, sign("Tonstudio", 240, "#fff3cf"))}
	${when("!2 !4", waiting(false))}${when("4", waiting(true))}${when("2", waiting(false))}
	${when("!2", at(500, 190, lampOn(false)))}
	${when("0", at(246, 92, sign("Wir bleiben leise …", 452)))}
	${when("1", `${at(250, 60, sign("nachdem wir", 300, "#d9e8f6"))}${at(250, 134, sign("geklingelt haben", 410, "#d9e8f6"))}<rect x="704" y="230" width="40" height="56" rx="8" fill="#33303c"/><circle cx="724" cy="258" r="10" fill="#ffd166"/>${at(752, 206, waves("#e07a1a", 2))}`, "drop-in")}
	${when("2", `${at(250, 60, sign("weil gerade eine", 370, "#ffd9cf"))}${at(250, 134, sign("Aufnahme läuft", 360, "#ffd9cf"))}${at(500, 190, lampOn(true))}`, "drop-in")}
	${when("3", `${at(250, 60, sign("damit es drinnen", 380, "#d6efd9"))}${at(250, 134, sign("still bleibt", 280, "#d6efd9"))}${at(404, 250, waves("#5f6472", 5), 1.2)}${at(462, 250, cross("#d2423a", 1.6))}`, "drop-in")}
	${when("4", `${at(250, 60, sign("indem wir", 270, "#fff0c2"))}${at(250, 134, sign("Zeichen geben", 340, "#fff0c2"))}`, "drop-in")}`,
};

/* ---------- Subjekt- und Objektsatz: der Kran ---------- */
const crate = (w: number, colour: string, top: string, bottom = "") =>
	`<rect x="${-w / 2}" y="-56" width="${w}" height="112" rx="8" fill="${colour}"/><path d="M${-w / 2 + 14}-56V56M${w / 2 - 14}-56V56" stroke="#000" stroke-width="5" opacity=".16"/>${bottom ? `${at(0, -21, text(top, 38, "#fff"))}${at(0, 25, text(bottom, 38, "#fff"))}` : at(0, 0, text(top, 38, "#fff"))}`;
const cargo = '<path d="M20 312H780L740 384H70Z" fill="#33415c"/><path d="M20 312H780" stroke="#fff" stroke-width="7" opacity=".5"/>';
const craneArm = (x: number, y: number) =>
	`<path d="M${x} 34V${y}" stroke="#33303c" stroke-width="6"/><path d="M${x} ${y - 6}L${x - 60} ${y + 20}M${x} ${y - 6}L${x + 60} ${y + 20}" stroke="#33303c" stroke-width="5"/>`;
export const craneSentence: Picture = {
	label: "Ein Kran über einem Frachtschiff hält einen großen Kasten mit einem Nebensatz",
	art: `${outdoor("#a9d6ec", "#eef8ea", "#9fcfae", "#4f9fd0")}${water(350)}<path d="M0 34H800" stroke="#e07a1a" stroke-width="16"/><path d="M0 22H800" stroke="#a95a10" stroke-width="5" stroke-dasharray="20 14"/>${cargo}
	${when("0", `${craneArm(400, 92)}${at(400, 164, crate(290, "#8f5aa8", "dass das Tor", "offen ist"))}${at(160, 292, text("?", 60, "#33415c"))}${at(640, 292, text("?", 60, "#33415c"))}`)}
	${when("1", `${craneArm(170, 180)}${at(166, 254, crate(276, "#8f5aa8", "Dass das Tor", "offen ist,"))}${at(436, 254, crate(250, "#c2452f", "überrascht"))}${at(666, 254, crate(192, "#24693a", "Nuri."))}${at(400, 96, sign("Wer oder was überrascht Nuri?", 690, "#d9e8f6"))}`, "drop-in")}
	${when("2", `${craneArm(630, 180)}${at(130, 254, crate(170, "#24693a", "Nuri"))}${at(344, 254, crate(220, "#c2452f", "bemerkt,"))}${at(620, 254, crate(300, "#8f5aa8", "dass das Tor", "offen ist."))}${at(400, 96, sign("Wen oder was bemerkt Nuri?", 650, "#fff0c2"))}`, "drop-in")}
	${when("3", `${craneArm(630, 180)}${at(130, 254, crate(170, "#24693a", "Nuri"))}${at(344, 254, crate(236, "#c2452f", "fragt sich,"))}${at(620, 254, crate(300, "#b06a1c", "wer das Tor", "geöffnet hat."))}${at(400, 96, sign("Was fragt Nuri sich?", 460, "#fff0c2"))}`, "drop-in")}`,
};
export { sail, sign };
