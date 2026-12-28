// Pictures of the room "Funkbrücke" (Sprechen und Zuhören).
import { figure } from "../people";
import { at, move, type Picture, since, when } from "./picture";
import {
	arrow,
	book,
	bubble,
	clock,
	cross,
	door,
	indoor,
	lines,
	notebook,
	outdoor,
	sheet,
	shelf,
	shine,
	sun,
	table,
	text,
	tick,
	tree,
	waves,
} from "./props";

/* ---------- Hörbericht: das Tauziehen ---------- */
const pull = (side: 1 | -1) => ({
	left: [side * 34, -104, side * 62, -92] as [number, number, number, number],
	right: [side * 40, -96, side * 78, -92] as [number, number, number, number],
});
const team = (mood: "happy" | "worried", tilt: number) =>
	`${at(104, 366, figure("tom", { mood, glance: 4, ...pull(1) }), 0.9, -tilt)}${at(214, 372, figure("mira", { mood, glance: 4, ...pull(1) }), 0.9, -tilt)}${at(586, 372, figure("lio", { mood, glance: -4, ...pull(-1) }), 0.9, tilt)}${at(696, 366, figure("lina", { mood, glance: -4, ...pull(-1) }), 0.9, tilt)}`;
const calmTeam = `${at(104, 366, figure("tom", { mood: "happy", glance: 4 }), 0.9)}${at(214, 372, figure("mira", { mood: "happy", glance: 4 }), 0.9)}${at(586, 372, figure("lio", { mood: "happy", glance: -4 }), 0.9)}${at(696, 366, figure("lina", { mood: "happy", glance: -4 }), 0.9)}`;
const rope = (d: string, colour = "#c99a5a") =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 12" opacity=".6"/>`;
export const ropeGame: Picture = {
	label: "Zwei Gruppen ziehen auf dem Schulhof an einem Seil",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#d8c79a")}${sun(66, 62, 28)}${at(742, 300, tree("#6aa65a", 1))}
	${when("0", `${team("happy", 12)}${rope("M60 292H740")}<path d="M400 292v38l-16-12-16 12v-38Z" fill="#d2423a" transform="translate(16 0)"/>`)}
	${when("1", `${team("worried", 22)}${rope("M60 300C180 296 260 300 330 340")}${rope("M740 300C620 296 540 300 470 344")}${at(400, 210, text("Ratsch!", 64, "#c2452f"))}`, "drop-in")}
	${when("2", `${calmTeam}${rope("M250 384C300 370 320 392 356 384")}${rope("M550 384C510 370 480 392 446 384")}${at(400, 376, figure("trainer", { mood: "sing", left: [-46, -128, -56, -172], right: [46, -128, 56, -172] }))}${at(400, 92, bubble(210, 82, 0, 76, text("Stopp!", 48, "#c2452f")))}`, "drop-in")}
	${when("3", `${team("happy", 12)}${rope("M60 292H740", "#2f9a6a")}${at(400, 150, sheet(400, 84, `${at(-150, 0, tick("#2f9a4c", 1.2))}${at(30, 0, text("neues Seil", 44, "#24693a"))}`))}`, "drop-in")}
	${when("4", `<rect width="800" height="400" fill="#1f2a3d" opacity=".5"/>${at(400, 200, sheet(560, 260))}${rope("M170 250C230 220 290 260 350 236")}${rope("M630 250C570 220 510 260 450 236")}${at(400, 128, text("Warum riss es?", 52, "#2a2430"))}${at(400, 242, text("?", 86, "#c2452f"))}${at(400, 300, text("noch offen", 44, "#7a4a1e"))}`, "drop-in")}`,
};

/* ---------- Feedback: drei Regeln, eine Notiz ---------- */
const ruleSign = (n: number, colour = "#fffdf6") =>
	sheet(152, 60, text(`Regel ${n}`, 38, "#2a2430"), colour);
const pad = (n: number) =>
	`<g transform="translate(58 -96) rotate(8)">${sheet(74, 88, Array.from({ length: n }, (_, i) => `<path d="M-24 ${-24 + i * 24}H24" stroke="#2f6db5" stroke-width="7" stroke-linecap="round"/>`).join(""))}</g>`;
export const ruleTalk: Picture = {
	label: "Lina erklärt vor der Klasse drei Spielregeln, Nuri schreibt mit",
	art: `${indoor("#dcebf2", "#b98d62")}
	${at(200, 384, `${when("0 3", figure("lina", { mood: "sing", glance: 4, right: [48, -112, 70, -140] }))}${when("1", figure("lina", { mood: "worried", glance: -4 }))}${when("2", figure("lina", { mood: "think", glance: 4, right: [44, -110, 20, -138] }))}`)}
	${at(620, 384, `${figure("nuri", { mood: "think", glance: -4, left: [-34, -84, 30, -88], right: [46, -96, 62, -72] })}${when("0 1 2", pad(1))}${when("3", pad(3))}`)}
	${when("0", `${at(330, 132, ruleSign(1), 1, -8)}${at(400, 158, ruleSign(2), 1, 5)}${at(468, 186, ruleSign(3), 1, -4)}<path d="M282 214H226M300 240H250" stroke="#c2452f" stroke-width="8" stroke-linecap="round"/>`)}
	${when("1", at(560, 82, bubble(480, 82, 60, 76, text("Du bist schlecht!", 44, "#c2452f"), "#ffe1da")), "drop-in")}
	${when("2", `${at(530, 82, bubble(510, 82, 90, 76, text("Irgendwie komisch.", 42, "#7a5a16"), "#fff0c4"))}${at(268, 178, text("???", 60, "#c2452f"))}`, "drop-in")}
	${when("3", `${at(130, 62, ruleSign(1, "#dff5e4"))}${at(400, 62, ruleSign(2, "#dff5e4"))}${at(670, 62, ruleSign(3, "#dff5e4"))}${[250, 280, 520, 550].map((x) => `<path d="M${x} 38v48" stroke="#2f9a4c" stroke-width="12" stroke-linecap="round"/>`).join("")}`, "drop-in")}`,
};

/* ---------- Vorlesen: der Koffer vor der Tür ---------- */
const trunk = `<rect x="-84" y="-104" width="168" height="104" rx="12" fill="#a5562f"/><path d="M-28-104v-20h56v20" fill="none" stroke="#6b3419" stroke-width="11"/><path d="M-52-104V0M52-104V0" stroke="#7d3d1e" stroke-width="11"/><rect x="-15" y="-66" width="30" height="26" rx="5" fill="#e0a92b"/>`;
export const doorCase: Picture = {
	label: "Lea steht im Flur, vor der Haustür steht ein Koffer",
	art: `${indoor("#e6dcf4", "#a9744a")}${at(400, 312, door("#3c8d8a"))}
	${when("p1", at(400, 270, shine(200, "#fff2a8")))}
	${move("p0:400,372,0.6 p1:400,376,1.15", trunk)}
	${at(170, 384, `${when("v0", figure("lea", { mood: "sing", glance: 4, left: [-46, -116, -40, -150], right: [46, -116, 40, -150] }))}${when("v1", figure("lea", { mood: "worried", glance: 5, right: [44, -110, 16, -140] }))}`)}
	${when("v0", at(262, 214, waves("#c2452f", 4), 1.2))}${when("v1", at(238, 224, waves("#2f8f7b", 1), 1.1))}
	${at(636, 92, sheet(296, 128, `${at(-22, -30, text("plötzlich", 40))}${when("p1", '<path d="M98-50v36M122-50v36" stroke="#c2452f" stroke-width="11" stroke-linecap="round"/>')}${when("p0", at(0, 28, text("ein Koffer", 40)))}${when("p1", at(0, 28, text("ein Koffer", 40, "#c2452f")))}`))}
	${when("p1+v1", at(636, 214, text("Klopf! Klopf!", 42, "#7a3d1e")), "drop-in")}`,
};

/* ---------- Kurzvortrag: wie viel gehört auf die Folie? ---------- */
const cover = (colour: string) =>
	`<rect x="-26" y="-36" width="52" height="72" rx="5" fill="${colour}"/><rect x="-14" y="-24" width="30" height="16" rx="2" fill="#fff" opacity=".85"/>`;
const token = '<circle r="32" fill="#f2b632" stroke="#b98312" stroke-width="6"/><circle r="18" fill="none" stroke="#b98312" stroke-width="4"/>';
export const swapSlide: Picture = {
	label: "Mira steht neben einer Folie zum Büchertausch, davor sitzt die Klasse",
	art: `${indoor("#f0e2d0", "#a9744a")}
	<rect x="214" y="26" width="560" height="244" rx="8" fill="#4b4660"/><rect x="224" y="36" width="540" height="224" fill="#fffdf6"/>
	${when("0", at(244, 54, lines(500, 13, "#8b93a7", 16)))}
	${when("1", `${at(494, 66, text("So läuft der Büchertausch", 38))}${at(250, 108, lines(470, 6, "#8b93a7", 24))}`)}
	${when("2", `${at(304, 114, cover("#d9513f"), 1.2)}${at(494, 114, token, 1.2)}${at(684, 114, cover("#4f94bd"), 1.2)}${arrow(376, 114, 424, 114)}${arrow(566, 114, 614, 114)}${at(304, 200, text("Buch", 40))}${at(494, 200, text("Marke", 38))}${at(684, 182, text("neues", 38))}${at(684, 220, text("Buch", 38))}`)}
	${when("3", `${at(400, 150, cover("#d9513f"), 1.5)}${at(494, 150, cover("#7fae5c"), 1.5)}${at(588, 150, cover("#8f5aa8"), 1.5)}`)}
	${at(110, 372, `${when("0", figure("mira", { mood: "worried", glance: 5 }))}${when("1", figure("mira", { mood: "think", glance: 5, right: [46, -104, 64, -128] }))}${when("2", figure("mira", { mood: "sing", glance: 0, right: [52, -118, 92, -156] }))}${when("3", figure("mira", { mood: "think", glance: 5 }))}`)}
	${[270, 400, 530, 660].map((x, i) => at(x, 396, `<path d="M-44 24C-44-18-24-26 0-26S44-18 44 24Z" fill="${["#e07a3a", "#5b8fd0", "#7fae5c", "#d94f70"][i]}"/><circle cy="-50" r="27" fill="${["#3b2a22", "#c98b3a", "#231a1c", "#8a4a26"][i]}"/>`)).join("")}
	${when("0 3", `${at(270, 300, text("?", 56, "#c2452f"))}${at(530, 300, text("?", 56, "#c2452f"))}`)}${when("1", at(530, 300, text("?", 56, "#c2452f")))}
	${when("2", `${at(335, 306, tick("#2f9a4c", 1.2))}${at(595, 306, tick("#2f9a4c", 1.2))}`, "drop-in")}`,
};

const ball = `<circle r="24" fill="#e9574b"/><path d="M-24 0C-8-12 8-12 24 0M0-24C10-8 10 8 0 24" fill="none" stroke="#fff" stroke-width="4"/>`;
/* ---------- Gespräch: Ball und Buch auf dem Hof ---------- */
const bench = '<path d="M-78-44H78V-30H-78Z" fill="#9c6238"/><path d="M-60-30V0M60-30V0" stroke="#6f4a2e" stroke-width="11"/><path d="M-78-86H78V-72H-78Z" fill="#9c6238"/>';
const reading = (mood: "happy" | "worried") =>
	figure("ben", { seated: true, mood, glance: 0, left: [-40, -84, -14, -84], right: [36, -84, 10, -84], holds: '<path d="M-30-104L-2-96 26-104V-72L-2-64-30-72Z" fill="#fff8e6" stroke="#c9a26a" stroke-width="3"/>' });
export const yardZones: Picture = {
	label: "Mila spielt auf dem Hof Ball, Ben sitzt mit einem Buch auf einer Bank",
	art: `${outdoor("#bfe3f0", "#eef8ea", "#a3d08c", "#cfc4a8")}${at(744, 312, tree("#6aa65a", 1.1))}
	${when("3", `<path d="M0 312H424L388 400H0Z" fill="#f3b98a"/><path d="M424 312H800V400H388Z" fill="#a9d8b0"/><path d="M424 312L388 400" stroke="#fff" stroke-width="11" stroke-dasharray="20 14"/>`, "drop-in")}
	${at(630, 380, bench)}
	${when("0 1", at(630, 384, reading("worried")))}${when("3", at(630, 384, reading("happy")))}
	${when("2", `${at(738, 384, figure("ben", { mood: "worried", glance: 6 }))}${arrow(640, 176, 760, 176, "#7a4a1e")}`)}
	${at(170, 380, `${when("0", figure("mila", { mood: "sing", glance: 5, right: [50, -112, 82, -138] }))}${when("1", figure("mila", { mood: "worried", glance: 5 }))}${when("2", figure("mila", { mood: "think", glance: 5 }))}${when("3", figure("mila", { mood: "happy", glance: 5 }))}`)}
	${move("0:510,250 1:510,250 2:340,364 3:300,350", ball)}
	${when("0 1", '<path d="M280 236Q380 170 474 232" fill="none" stroke="#e9574b" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>')}
	${when("1", at(520, 90, bubble(500, 84, 100, 82, text("Du bist rücksichtslos!", 40, "#c2452f"), "#ffe1da")), "drop-in")}
	${when("2", at(200, 96, bubble(364, 84, 0, 84, text("Was hat er denn?", 38))), "drop-in")}
	${when("3", `${at(540, 80, bubble(480, 100, 90, 86, `${at(0, -22, text("Beim Lesen verliere", 38))}${at(0, 24, text("ich sonst den Faden.", 38))}`))}${at(150, 98, sheet(200, 62, text("spielen", 40, "#a5441a")))}`, "drop-in")}`,
};

/* ---------- Szenisch: das Heft ohne Namen ---------- */
const crossed = '<path d="M-30-86C-10-70 14-74 30-92M30-84C10-70-14-74-30-94" fill="none" stroke="#3f6fae" stroke-width="13" stroke-linecap="round"/>';
const samBook = (tight: boolean) =>
	tight ? at(0, -92, notebook("#d9513f", 1)) : at(62, -86, notebook("#d9513f", 1), 1, 12);
const sam = (tight: boolean, away: boolean, soft: boolean) =>
	`${figure("sam", { mood: soft ? "worried" : "sing", glance: away ? -7 : 6, left: tight ? [-44, -92, -18, -84] : [-42, -96, -46, -66], right: tight ? [44, -92, 18, -84] : [50, -100, 60, -84] })}${samBook(tight)}`;
export const hallBook: Picture = {
	label: "Sam steht mit einem Heft im Flur, Jo verschränkt die Arme",
	art: `${indoor("#dfe6f2", "#a9744a")}${at(94, 312, door("#8f5aa8"))}${at(134, 62, sheet(244, 62, text("Sekretariat", 38)))}
	${[0, 1].flatMap((h) => [0, 1].flatMap((b) => [0, 1].map((s) => when(`h${h}+b${b}+s${s}`, at(h ? 360 : 400, 384, sam(h === 1, b === 1, s === 1)))))).join("")}
	${at(660, 384, `${when("s0", figure("jo", { mood: "worried", glance: -6, left: [-34, -88, 20, -84], right: [34, -88, -20, -88], holds: crossed }))}${when("s1", figure("jo", { mood: "think", glance: -6, left: [-34, -88, 20, -84], right: [34, -88, -20, -88], holds: crossed }))}`)}
	${when("b1", '<path d="M306 224H170" stroke="#2f6db5" stroke-width="7" stroke-dasharray="4 16" stroke-linecap="round"/>')}${when("b0", '<path d="M450 224H600" stroke="#2f6db5" stroke-width="7" stroke-dasharray="4 16" stroke-linecap="round"/>')}
	${when("s0", at(520, 90, bubble(490, 92, -110, 96, text("ICH BRINGE ES WEG!", 38, "#c2452f"), "#ffe1da")))}
	${when("s1", at(520, 90, bubble(440, 92, -110, 96, text("ich bringe es weg …", 38, "#24505f"), "#e6f3f6")))}
	${when("h1+b1+s1", at(500, 236, tick("#2f9a4c", 1.8)), "drop-in")}`,
};
/** What the audience notes down: a means, a place in the scene, its effect. */
export const watchSheet: Picture = {
	label: "Ein Beobachtungsbogen mit drei Spalten: Mittel, Stelle, Wirkung",
	art: `<rect width="800" height="400" fill="#c98a55"/>${at(400, 200, sheet(700, 330))}
	<path d="M270 60V344M488 60V344M66 116H734" stroke="#9aa3b5" stroke-width="5"/>
	${at(168, 88, text("Mittel", 42, "#2f6db5"))}${at(379, 88, text("Stelle", 42, "#24693a"))}${at(618, 88, text("Wirkung", 42, "#a5441a"))}
	${at(168, 230, `<g transform="translate(0 96)">${figure("jo", { mood: "worried", left: [-34, -88, 20, -84], right: [34, -88, -20, -88], holds: crossed })}</g>`, 0.95)}
	${at(379, 200, text("„Gib es", 40))}${at(379, 250, text("mir!“", 40))}${at(618, 224, text("abweisend", 40))}`,
};

/* ---------- Wege hören: vom Schultor zum Jugendzentrum ---------- */
const fountain = '<circle r="38" fill="#c9d3dc"/><circle r="28" fill="#6fb7d6"/><circle r="9" fill="#eef8fb"/><path d="M0-8C-4-26-18-26-20-12M0-8C4-26 18-26 20-12" fill="none" stroke="#eef8fb" stroke-width="5" stroke-linecap="round"/>';
const barrier = '<path d="M-44 0L-34-40M44 0L34-40" stroke="#6b4630" stroke-width="8" stroke-linecap="round"/><rect x="-58" y="-46" width="116" height="26" rx="4" fill="#fffdf6"/><path d="M-50-20L-32-46H-14L-32-20ZM-10-20L8-46H26L8-20ZM30-20L48-46H58V-34L48-20Z" fill="#d2423a"/>';
const trail = (d: string) =>
	`<path d="${d}" fill="none" stroke="#c2452f" stroke-width="9" stroke-dasharray="2 17" stroke-linecap="round"/>`;
export const townMap: Picture = {
	label: "Ein Stadtplan mit Schultor, Brunnen, Bücherei, Jugendzentrum und einer Baustelle am Park",
	art: `<rect width="800" height="400" fill="#bfdfa6"/><path d="M0 256H800M600 256V400" stroke="#d9c79f" stroke-width="82"/><path d="M0 256H800M600 256V400" stroke="#f1e6cb" stroke-width="70"/>
	${at(70, 392, tree("#6aa65a", 0.5))}${at(190, 380, tree("#7db868", 0.45))}${at(332, 394, tree("#6aa65a", 0.42))}${at(748, 392, tree("#7db868", 0.5))}
	<path d="M8 66H308V216H8Z" fill="#e9a35b"/><path d="M0 70L26 26H288L314 70Z" fill="#a5562f"/>${at(158, 104, sheet(306, 52, text("Jugendzentrum", 36)))}<path d="M40 150h52v40h-52ZM120 150h52v40h-52Z" fill="#fff3cf"/><path d="M212 144H262V216H212Z" fill="#5c3a2a"/>
	<path d="M326 82H518V216H326Z" fill="#7fb0c9"/><path d="M316 86L422 30 528 86Z" fill="#33607a"/>${at(422, 118, sheet(184, 52, text("Bücherei", 38)))}<path d="M344 160h42v40h-42ZM458 160h42v40h-42Z" fill="#fff3cf"/><path d="M402 156H442V216H402Z" fill="#33415c"/>
	${at(680, 150, tree("#5b9a52", 0.62))}${at(772, 156, tree("#6aa65a", 0.66))}${at(730, 164, sheet(124, 50, text("Park", 40)))}${at(728, 246, barrier)}
	${at(600, 256, fountain)}
	<path d="M552 400V322M648 400V322" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/>${at(446, 356, sheet(182, 54, text("Schultor", 40)))}
	${since(1, trail("M600 376V312"))}${since(2, trail("M566 270H512"))}${since(3, trail("M494 270H316"))}${since(4, trail("M298 270H238V232"))}
	${move("0:600,394 1:600,344 2:528,286 3:306,286 4:237,236", figure("mia", { mood: "happy", glance: -2 }).replace("<g ", '<g transform="scale(.44)" '))}
	${when("5", `${at(728, 236, cross("#c2452f", 2.2))}`, "drop-in")}`,
};
/** Seen from above: the right glove is blue, the left one red. */
const fromAbove = '<ellipse rx="30" ry="15" fill="#e27d95"/><circle cx="-34" cy="-10" r="10" fill="#d2423a"/><circle cx="34" cy="-10" r="10" fill="#2f6db5"/><path d="M-5-18L0-29 5-18Z" fill="#8f5b3c"/><circle r="17" fill="#231a18"/>';
const ENDS = [[400, 304], [236, 200], [592, 200], [400, 96]];
/** Where left, straight on and right lead to, for each arm of the crossing. */
export const TURNS = [[1, 3, 2], [3, 2, 0], [0, 1, 3], [2, 0, 1]];
export const crossing: Picture = {
	label: "Eine Kreuzung von oben: Schultor unten, Bücherei links, Park rechts, Turnhalle oben",
	art: `<rect width="800" height="400" fill="#bfdfa6"/><path d="M0 200H800M400 0V400" stroke="#d9c79f" stroke-width="106"/><path d="M0 200H800M400 0V400" stroke="#f1e6cb" stroke-width="92"/>
	${at(400, 366, sheet(190, 56, text("Schultor", 40)))}${at(104, 200, sheet(190, 56, text("Bücherei", 40)))}${at(700, 200, sheet(130, 56, text("Park", 42)))}${at(400, 34, sheet(214, 56, text("Turnhalle", 40)))}
	${TURNS.map((ways, f) => ways.map((to, g) => {
		const [[x1, y1], [x2, y2]] = [ENDS[f], ENDS[to]];
		return when(`f${f}+g${g}`, `<path d="M${x1} ${y1}L400 200" stroke="#c2452f" stroke-width="10" stroke-linecap="round"/>${arrow(400, 200, x2, y2, "#c2452f", 10)}`);
	}).join("")).join("")}
	${ENDS.map(([x, y], f) => when(`f${f}`, at(x, y, fromAbove, 1.15, [0, 90, -90, 180][f]))).join("")}`,
};

/* ---------- Interview: was die Bücherei erzählt ---------- */
const mic = '<path d="M72-126L58-88" stroke="#33303c" stroke-width="9" stroke-linecap="round"/><circle cx="76" cy="-136" r="14" fill="#54606f"/>';
const guest = (x: number, who: "mila" | "ben" | "lina" | "tom", mood: "happy" | "worried", full = true) =>
	at(x, 284, figure(who, { mood, glance: 4, left: [-38, -90, -14, -84], right: [38, -90, 14, -84], ...(full ? { holds: at(0, -56, book("#4f94bd", 34, 44)) } : {}) }), 0.8);
export const deskTalk: Picture = {
	label: "Deniz hält Frau Kaya ein Mikrofon hin, daneben sieht man die Ausleihe der Bücherei",
	art: `${indoor("#e2d8ee", "#a9744a")}
	${at(92, 386, figure("deniz", { mood: "happy", glance: 5, right: [50, -100, 60, -90], holds: mic }))}
	${at(246, 386, `${when("0 1 2 3", figure("kaya", { mood: "happy", glance: -4, right: [46, -104, 62, -130] }))}${when("4", figure("kaya", { mood: "worried", glance: -5 }))}`)}
	<rect x="328" y="22" width="456" height="282" rx="16" fill="#8a5a34"/><rect x="338" y="32" width="436" height="262" rx="10" fill="#fff6e2"/><path d="M338 256H774V284a10 10 0 0 1-10 10H348a10 10 0 0 1-10-10Z" fill="#d9b083"/>
	${when("0 2", `${guest(384, "tom", "worried")}${guest(456, "lina", "worried")}${guest(528, "ben", "worried")}${guest(600, "mila", "happy")}${at(708, 286, table(110, "#c98a55", 80))}${at(712, 206, book("#d9513f", 40, 52))}`)}
	${when("2", `${at(724, 84, clock(10, 58, 38))}${at(508, 72, text("gleich klingelt es", 38, "#c2452f"))}`, "drop-in")}
	${when("1", `${at(412, 268, shelf(112, 150, 2, 9))}${arrow(480, 190, 524, 190)}${at(584, 270, table(100, "#c98a55", 74))}${at(584, 196, book("#4f94bd", 44, 58))}${arrow(642, 190, 686, 190)}${guest(730, "mila", "happy")}${at(418, 76, text("wählen", 38))}${at(606, 76, text("anmelden", 38))}`, "drop-in")}
	${when("3", `${guest(440, "tom", "worried", false)}${at(640, 286, table(200, "#c98a55", 80))}${at(620, 110, sheet(270, 74, text("geschlossen", 42, "#c2452f")))}`, "drop-in")}
	${when("4", `${at(556, 166, text("?", 170, "#c9b9dc"))}`)}${when("4", at(400, 72, bubble(330, 82, -130, 96, text("Äh … ja, klar?", 42))), "drop-in")}`,
};
