// Pictures of the room "Wortwerft", first half: words and sentences.
import { figure } from "../people";
import { at, move, type Picture, when } from "./picture";
import {
	arrow,
	basket,
	box,
	bubble,
	cloud,
	cross,
	indoor,
	night,
	openBook,
	outdoor,
	sheet,
	sun,
	table,
	text,
	thought,
	tick,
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

export { sail, sign };

/* ---------- Verbformen: die Stanze hängt überall -te an ---------- */
const gear = (r: number, colour: string) =>
	`<circle r="${r}" fill="none" stroke="${colour}" stroke-width="16"/><g stroke="${colour}" stroke-width="16">${[0, 45, 90, 135].map((a) => `<path d="M0 ${-r - 14}V${r + 14}" transform="rotate(${a})" stroke-dasharray="20 ${2 * r - 12}"/>`).join("")}</g><circle r="9" fill="${colour}"/>`;
export const stampMachine: Picture = {
	label: "Sami bedient eine Stanzmaschine, die an jedes Verb die Endung te hängt",
	art: `${indoor("#dfe6ea", "#a9927a", "#7d6750")}${at(96, 388, figure("sami", { mood: "happy", glance: 5, right: [44, -116, 66, -142] }))}
	<path d="M170 246V150H214" fill="none" stroke="#54606f" stroke-width="10" stroke-linecap="round"/><circle cx="170" cy="250" r="13" fill="#d2423a"/>
	<path d="M210 366V96H470V366Z" fill="#4a6d8c"/><path d="M210 96H470V122H210Z" fill="#6b8fae"/><path d="M262 96L236 36H444L418 96Z" fill="#33506b"/>
	${at(292, 180, gear(22, "#f2b632"))}${at(348, 206, gear(16, "#e8e2d2"))}${at(340, 292, sheet(150, 74, text("+ te", 48, "#a33524"), "#fff3da"))}
	<path d="M470 318H790V340H470Z" fill="#33415c"/><g fill="#8b93a7"><circle cx="500" cy="352" r="12"/><circle cx="600" cy="352" r="12"/><circle cx="700" cy="352" r="12"/><circle cx="780" cy="352" r="12"/></g>
	${when("0", at(628, 180, text("?", 120, "#8b93a7")))}
	${when("1", `${at(340, 60, text("lachen", 42, "#fff"))}${at(628, 268, sheet(250, 88, text("lachte", 52), "#d9f0dc"))}${at(628, 150, tick("#2e7d4f", 1.5))}`, "drop-in")}
	${when("2", `${at(340, 60, text("singen", 42, "#fff"))}${at(628, 268, sheet(250, 88, text("singte", 52), "#ffd9cf"))}${at(560, 146, cross("#c2452f", 1.1))}${at(668, 146, text("sang", 52, "#24693a"))}`, "drop-in")}
	${when("3", `${at(340, 60, text("bringen", 42, "#fff"))}${at(628, 268, sheet(250, 88, text("bringte", 52), "#ffd9cf"))}${at(530, 146, cross("#c2452f", 1.1))}${at(676, 146, text("brachte", 52, "#24693a"))}`, "drop-in")}`,
};

/* ---------- Präpositionen: die Ente am Steg ---------- */
const duck = '<path d="M-52-30C-46-4 46 0 58-34 40-30 26-40 4-40-16-40-30-50-52-30Z" fill="#f2c230"/><path d="M-14-30C4-16 30-18 40-30 24-36 4-36-14-30Z" fill="#d9a21e"/><circle cx="-36" cy="-56" r="21" fill="#f2c230"/><path d="M-54-58L-80-50-54-44Z" fill="#e0702a"/><circle cx="-42" cy="-61" r="4" fill="#2a2024"/>';
const way = (d: string) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="4 20" stroke-linecap="round"/>`;
export const duckPier: Picture = {
	label: "Eine gelbe Ente an einem Bootssteg",
	art: `${outdoor("#a9d6ec", "#eef8ea")}${at(716, 60, cloud())}${at(400, 330, '<path d="M-300-10V70M-60-10V70M180-10V70" stroke="#6b4630" stroke-width="18"/>')}${water(322)}
	${when("a1+b0", at(236, 346, duck, 1.1))}${when("a1+b1", `${way("M740 340Q620 306 300 340")}${at(236, 346, duck, 1.1)}`)}
	<rect x="76" y="218" width="530" height="30" rx="4" fill="#a9744a"/><path d="M76 224H606" stroke="#fff" stroke-width="5" opacity=".3"/><path d="M100 248V322M340 248V322M580 248V322" stroke="#8a5a34" stroke-width="18"/>
	${when("a0+b0", at(300, 218, duck, 1.1))}${when("a0+b1", `${way("M724 334C740 200 520 110 372 176")}${at(300, 218, duck, 1.1)}`)}
	${when("a2+b0", at(700, 346, duck, 1.1))}${when("a2+b1", `${way("M420 366Q540 330 624 352")}${at(700, 346, duck, 1.1)}`)}
	${["auf", "unter", "neben"].map((p, i) => `${when(`a${i}+b0`, at(400, 58, sheet(500, 78, text(`${p} dem Steg`, 46), "#d9e8f6")))}${when(`a${i}+b1`, at(400, 58, sheet(500, 78, text(`${p} den Steg`, 46), "#ffe0cc")))}`).join("")}`,
};

/* ---------- Wortschatz: der Baum und das Feld ---------- */
const leaf = (word: string, w: number) =>
	`<path d="M${-w / 2} 0Q${-w / 2 + 14}-40 ${-w / 2 + 48}-36H${w / 2 - 48}Q${w / 2 - 14}-34 ${w / 2} 0Q${w / 2 - 14} 34 ${w / 2 - 48} 36H${-w / 2 + 48}Q${-w / 2 + 14} 40 ${-w / 2} 0Z" fill="#f3fbe4" stroke="#2f7d46" stroke-width="5"/>${text(word, 38)}`;
const bloom = (word: string, w: number, stem: number) =>
	`<path d="M0 30V${stem}" stroke="#3f8f4f" stroke-width="9"/>${[-1, 1].map((d) => `<circle cx="${d * (w / 2 - 6)}" cy="-14" r="24" fill="#e88bb0"/><circle cx="${d * (w / 2 - 6)}" cy="16" r="24" fill="#e88bb0"/>`).join("")}<rect x="${-w / 2}" y="-35" width="${w}" height="70" rx="30" fill="#fff6d8" stroke="#e88bb0" stroke-width="5"/>${text(word, 38)}`;
export const treeField: Picture = {
	label: "Links ein Baum mit dem Wort spiel am Stamm, rechts ein leeres Feld, dazwischen Tom mit einem Korb",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#8fc07a")}<path d="M150 372C166 300 160 250 156 200H234C230 250 224 300 240 372Z" fill="#8a5a34"/><path d="M194 24C90 14 20 70 34 134 40 200 130 226 194 210 262 228 356 196 358 130 366 62 292 14 194 24Z" fill="#5da55f"/>
	${at(196, 298, sheet(140, 62, text("spiel", 42), "#fff3da"))}<path d="M470 330H790V400H440Z" fill="#a9744a"/><path d="M462 350H800M452 376H800" stroke="#7a4d2c" stroke-width="6"/>
	${at(400, 384, figure("tom", { mood: "happy", glance: 0, right: [44, -92, 40, -66] }), 0.9)}${at(446, 384, basket(), 0.7)}
	${when("1 5", at(196, 76, leaf("Spielplatz", 264)), "drop-in")}${when("3 5", at(196, 160, leaf("verspielt", 244)), "drop-in")}
	${when("2 5", at(530, 226, bloom("toben", 156, 118)), "drop-in")}${when("4 5", at(640, 110, bloom("herumtollen", 262, 230)), "drop-in")}`,
};
/** Two words, four things: for the round about words with two meanings. */
export const twinWords: Picture = {
	label: "Eine Burg auf einem Hügel, ein großes Vorhängeschloss, ein krähender Hahn und ein tropfender Wasserhahn",
	art: `<rect width="800" height="400" fill="#dcecf6"/><path d="M0 200H800M400 0V400" stroke="#fff" stroke-width="12"/>
	<path d="M20 194Q200 110 380 194Z" fill="#8fc07a"/><path d="M110 150V54H128V68H146V54H164V84H236V54H254V68H272V54H290V150Z" fill="#c9b9a0"/><path d="M182 150V116Q200 98 218 116V150Z" fill="#6b4630"/><path d="M200 84V26" stroke="#6b4630" stroke-width="6"/><path d="M203 28L248 40 203 54Z" fill="#d2423a"/>
	<path d="M556 98V66C556 14 644 14 644 66V98" fill="none" stroke="#8b93a7" stroke-width="18"/><rect x="528" y="92" width="144" height="98" rx="14" fill="#f2b632"/><circle cx="600" cy="130" r="13" fill="#6b4630"/><path d="M592 134H608L614 170H586Z" fill="#6b4630"/>
	<g transform="translate(200 386)"><path d="M-14-30V-4M12-30V-4M-26-2h20M2-2h20" stroke="#e0a13a" stroke-width="7" stroke-linecap="round"/><path d="M40-60C100-70 106-140 70-156 74-120 54-108 30-104Z" fill="#2f6db5"/><path d="M52-66C96-90 92-140 58-150 62-122 40-110 26-100Z" fill="#24693a"/><path d="M-46-120C-52-60-30-26 6-26 44-26 60-62 48-96 20-84-4-96-14-132Z" fill="#c9553d"/><circle cx="-30" cy="-132" r="26" fill="#c9553d"/><path d="M-52-150C-56-176-38-172-34-160-30-180-14-174-16-156Z" fill="#d2423a"/><path d="M-54-138L-86-142-54-124Z" fill="#e0a13a"/><path d="M-46-112C-58-98-44-88-38-104Z" fill="#d2423a"/><circle cx="-38" cy="-138" r="5" fill="#2a2024"/></g>
	<g transform="translate(600 300)"><path d="M-120-34H20Q70-34 70 16V30H30V18Q30 6 16 6H-120Z" fill="#aab4c2"/><path d="M-136-50H-116V22H-136Z" fill="#8b93a7"/><path d="M-30-34V-62" stroke="#8b93a7" stroke-width="16"/><path d="M-72-70H12" stroke="#d2423a" stroke-width="18" stroke-linecap="round"/><path d="M50 44Q66 66 50 76 34 66 50 44Z" fill="#3f8fc4"/></g>`,
};

/* ---------- Satzkern: das Verb als Kapitän ---------- */
/** One place on board: the words on a plank, their bearer above it. */
const seat = (x: number, w: number, words: string, colour: string, above: string) =>
	`${at(x, 184, above)}${at(x, 220, sheet(w, 72, text(words, 38), colour))}`;
const kim = (mood: "sing" | "happy") => at(0, 0, figure("kim", { mood, glance: 3 }), 0.76);
const ball6 = '<circle cy="-34" r="32" fill="#d2423a"/><path d="M-32-34H32M0-66V-2" stroke="#fff" stroke-width="6"/>';
export const verbCaptain: Picture = {
	label: "Opa Lorenz steht als Kapitän auf einem langen Boot, auf dem noch Platz ist",
	art: `${outdoor("#a9d6ec", "#eef8ea")}${water(330)}${at(400, 256, hull(700, "#b5623a", "", 100))}${at(104, 256, captain({ mood: "happy", glance: 5, right: [44, -104, 70, -120] }), 0.9)}
	${when("0", `${at(450, 84, text("Welches Verb fährt?", 46, "#1f3a56"))}${at(430, 316, text("?", 70, "#fff"))}`)}
	${when("1", `${at(430, 316, text("gähnt", 50, "#ffe07a"))}${seat(300, 150, "Kim", "#d9e8f6", kim("sing"))}`, "drop-in")}
	${when("2", `${at(430, 316, text("fängt", 50, "#ffe07a"))}${seat(300, 150, "Kim", "#d9e8f6", kim("happy"))}${seat(500, 200, "den Ball", "#ffe9b8", ball6)}`, "drop-in")}
	${when("3", `${at(430, 316, text("stellt", 50, "#ffe07a"))}${seat(250, 110, "Kim", "#d9e8f6", kim("happy"))}${seat(414, 194, "die Kiste", "#ffe9b8", box(100, 70))}${seat(628, 206, "aufs Deck", "#d5efd9", arrow(0, -84, 0, -10, "#2e7d4f", 13))}`, "drop-in")}`,
};

/* ---------- Umstellen: Was steht im Licht? ---------- */
const boot = '<path d="M-26-70H16V-26C40-24 52-14 52 0H-26Z" fill="#6b4a2c"/><path d="M-26-70H16V-56H-26Z" fill="#8a6540"/><path d="M-30 0H54V9H-30Z" fill="#3a2a1c"/><circle cx="24" cy="-8" r="6" fill="#3a2a1c"/>';
const beam = (cx: number, cy: number, r: number) =>
	`<path fill-rule="evenodd" d="M0 122H800V400H0ZM${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z" fill="#141a2e" opacity=".58"/>`;
export const frontLight: Picture = {
	label: "Opa Lorenz sitzt bei Sonnenaufgang auf dem Steg und angelt einen alten Stiefel",
	art: `${outdoor("#f7d9b0", "#fdf1dc")}${sun(660, 200, 42)}${water(330)}${pier(0, 300, 330)}${at(210, 300, captain({ mood: "happy", glance: 5, right: [44, -100, 66, -118] }), 0.78)}
	<path d="M261 208L450 150" stroke="#6b4630" stroke-width="8" stroke-linecap="round"/><path d="M450 150V236" stroke="#54606f" stroke-width="4"/>${at(452, 306, boot, 1.05)}
	${when("1", beam(214, 224, 100))}${when("2", beam(660, 218, 92))}${when("3", beam(464, 270, 84))}
	<rect width="800" height="122" fill="#fffdf6"/>
	${when("0", at(400, 62, text("Wer kommt ins Licht?", 48)))}
	${when("1", `${at(400, 36, text("Opa Lorenz angelt", 44))}${at(400, 90, text("jeden Morgen einen alten Stiefel.", 38, "#5a4a63"))}`)}
	${when("2", `${at(400, 36, text("Jeden Morgen angelt", 44))}${at(400, 90, text("Opa Lorenz einen alten Stiefel.", 38, "#5a4a63"))}`)}
	${when("3", `${at(400, 36, text("Einen alten Stiefel angelt", 44))}${at(400, 90, text("Opa Lorenz jeden Morgen.", 38, "#5a4a63"))}`)}`,
};
