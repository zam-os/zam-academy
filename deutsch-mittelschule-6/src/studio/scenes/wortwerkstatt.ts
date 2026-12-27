// Pictures of the room "Wortwerkstatt" (Sprachgebrauch und Rechtschreiben).
import { figure } from "../people";
import { at, move, type Picture, since, when } from "./picture";
import {
	arrow,
	bike,
	book,
	box,
	bubble,
	clock,
	cross,
	envelope,
	indoor,
	lines,
	night,
	outdoor,
	pane,
	sheet,
	shine,
	sun,
	text,
	tick,
	tile,
	tv,
	waves,
} from "./props";

const stone = (r: number) =>
	`<path d="M${-r} ${r * 0.5}L${-r * 0.8} ${-r * 0.5} ${-r * 0.1} ${-r * 0.9} ${r * 0.8} ${-r * 0.5} ${r} ${r * 0.4} ${r * 0.3} ${r * 0.8} ${-r * 0.5} ${r * 0.8}Z" fill="#8b8f9c" stroke="#5f6472" stroke-width="5" stroke-linejoin="round"/><path d="M${-r * 0.4} ${-r * 0.3}L${r * 0.1} ${-r * 0.1} ${r * 0.4} ${-r * 0.4}" fill="none" stroke="#5f6472" stroke-width="4"/>`;
const suitcase = '<rect x="-52" y="-66" width="104" height="66" rx="9" fill="#a5562f"/><path d="M-18-66v-13h36v13" fill="none" stroke="#6b3419" stroke-width="8"/><path d="M-32-66V0M32-66V0" stroke="#7d3d1e" stroke-width="7"/>';

/* ---------- Redensart: ein Stein vom Herzen ---------- */
export const stoneHeart: Picture = {
	label: "Jo steht neben einem wiedergefundenen Koffer, rechts steht Mina",
	art: `${indoor("#e4ecd6", "#b98555")}
	${at(110, 384, suitcase)}
	${when("0", `${at(270, 384, figure("jo", { mood: "happy", glance: 3 }))}${at(640, 384, figure("mina", { mood: "happy", glance: -3 }))}${at(430, 92, bubble(560, 130, -130, 100, `${at(0, -28, text("Mir fällt ein Stein", 42))}${at(0, 28, text("vom Herzen!", 42))}`))}`)}
	${when("1", `${at(270, 384, figure("jo", { mood: "worried", glance: 3 }))}${at(640, 384, figure("mina", { mood: "worried", glance: -3 }))}${at(382, 340, stone(54))}<path d="M322 270L352 292M306 306h36" stroke="#5f6472" stroke-width="7" stroke-linecap="round"/>${at(462, 178, text("Rumms!", 54, "#c2452f"))}${at(450, 110, text("wörtlich genommen", 42, "#7a4a1e"))}`, "drop-in")}
	${when("2", `${at(270, 384, figure("jo", { mood: "happy", glance: 3, left: [-52, -130, -62, -172], right: [52, -130, 62, -172] }))}${at(640, 384, figure("mina", { mood: "happy", glance: -3 }))}${at(270, 176, shine(70, "#ffe28a"))}${at(270, 384, figure("jo", { mood: "happy", glance: 3, left: [-52, -130, -62, -172], right: [52, -130, 62, -172] }))}${at(560, 100, bubble(440, 92, 76, 104, text("Du bist erleichtert!", 40)))}`, "drop-in")}
	${when("3", `${at(270, 384, figure("jo", { mood: "think", glance: 3 }))}${at(560, 190, sheet(420, 250, `${at(-150, -84, envelope(74))}${at(40, -84, text("Betreff: Koffer", 38))}${at(0, -14, text("Der Koffer wurde", 40))}${at(0, 36, text("gefunden.", 40))}${at(0, 92, tick("#2f9a4c", 1.1))}`))}`, "drop-in")}`,
};

/* ---------- Adjektive: zwei Wagen und ein Fach ---------- */
const cart = (colour: string, h: number) =>
	`<rect x="-110" y="${-h}" width="220" height="${h - 24}" rx="9" fill="${colour}"/><path d="M-96 ${-h + 24}H96" stroke="#fff" stroke-width="6" opacity=".35"/><g fill="#2b2f3f" stroke="#c9ced9" stroke-width="6"><circle cx="-72" cy="-18" r="17"/><circle cx="72" cy="-18" r="17"/></g>`;
export const twoCarts: Picture = {
	label: "Ein roter und ein blauer Wagen, rechts ein niedriges Regalfach",
	art: `${indoor("#f0e6cf", "#b98555")}
	${at(150, 372, cart("#d2423a", 146))}${at(410, 372, cart("#2f6db5", 184))}
	<path d="M560 180H790V372H560Z" fill="#8a5a34"/><path d="M576 214H774V372H576Z" fill="#4a2e1c"/>
	${at(150, 262, text("40 cm", 38, "#fff"))}${at(410, 290, text("50 cm", 38, "#fff"))}${when("!f", at(676, 250, text("Fach", 40, "#f6dcb8")))}
	${when("h", `<path d="M40 226H540M300 188H540" stroke="#33415c" stroke-width="5" stroke-dasharray="12 10"/>${at(150, 156, text("höher als", 42, "#24505f"))}${arrow(264, 156, 292, 170, "#24505f", 7)}`, "drop-in")}
	${when("l", `<path d="M40 392H260M300 392H520" stroke="#ffe28a" stroke-width="9" stroke-linecap="round"/>${at(280, 88, text("so lang wie", 42, "#24505f"))}`, "drop-in")}
	${when("f", `${at(676, 128, tick("#2f9a4c", 1.2))}${at(676, 70, text("nur rot", 42, "#c2452f"))}${at(675, 372, cart("#d2423a", 146), 0.86)}`, "drop-in")}`,
};

/* ---------- Wortbildung: der Speicher ---------- */
export const waterTank: Picture = {
	label: "Ein großer Speicher neben einem Haus, darüber die Wortbausteine",
	art: `${outdoor("#a9cfe3", "#eaf4ea")}
	<path d="M560 210H770V372H560Z" fill="#e8c59a"/><path d="M536 216L665 120 794 216Z" fill="#a94f43"/>${at(666, 296, pane(80, 74))}
	<path d="M540 222V262H452V286" fill="none" stroke="#6b7488" stroke-width="13" stroke-linejoin="round"/>
	<rect x="330" y="236" width="160" height="136" rx="16" fill="#7fae5c" stroke="#4d7a38" stroke-width="7"/>
	${when("0", at(410, 306, text("?", 70, "#2f4d22")))}
	${since(1, `<path d="M346 292q20-12 40 0t40 0 40 0 8 0V356H346Z" fill="#4f9fd6"/>`)}
	${since(2, `<g stroke="#3f7fc4" stroke-width="7" stroke-linecap="round" class="rainfall">${[60, 150, 240, 520, 610, 700, 760].map((x, i) => `<path d="M${x} ${140 + (i % 3) * 26}l-9 30"/>`).join("")}</g>`)}
	${since(3, `<rect x="312" y="216" width="196" height="28" rx="8" fill="#8a5a34"/>`, "drop-in")}
	${when("0", at(400, 62, sheet(250, 84, text("Speicher", 48, "#24693a"))))}
	${when("1", `${at(258, 62, sheet(220, 84, text("Wasser", 48, "#2f6db5")))}${at(497, 62, sheet(250, 84, text("speicher", 48, "#24693a")))}`)}
	${since(2, `${at(130, 62, sheet(200, 84, text("Regen", 48, "#7a4a9a")))}${at(338, 62, sheet(210, 84, text("wasser", 48, "#2f6db5")))}${at(570, 62, sheet(250, 84, text("speicher", 48, "#24693a")))}`)}
	${when("3", at(170, 300, bubble(250, 90, 140, -60, text("Abdeckung", 40))), "drop-in")}`,
};

/* ---------- Satzglieder: Wann? Wo? Wie? ---------- */
const lamp = (on: boolean) =>
	`${on ? '<circle cx="0" cy="-34" r="60" fill="#ffe28a" opacity=".45"/>' : ""}<path d="M-20 0h40M0 0v-20" stroke="#6b4630" stroke-width="8" stroke-linecap="round"/><path d="M-26-20L-14-58H14L26-20Z" fill="#ffd166" stroke="#c98a1f" stroke-width="4"/>`;
export const lampGift: Picture = {
	label: "Kira gibt ihrem Bruder eine Lampe, Zeit, Ort und Art der Handlung lassen sich ändern",
	art: `${when("b0", `<rect width="800" height="400" fill="#8b8f9c"/><path d="M0 60H800M0 130H800M0 200H800M0 270H800M90 0V60M290 0V60M490 0V60M690 0V60M190 60V130M390 60V130M590 60V130M90 130V200M290 130V200M490 130V200M690 130V200M190 200V270M390 200V270M590 200V270" stroke="#757a88" stroke-width="5"/><path d="M0 316H800V400H0Z" fill="#5f6472"/>${at(120, 120, '<rect x="-60" y="-40" width="120" height="80" rx="6" fill="#33415c"/>')}${at(700, 372, box(140, 100, "#a5774b"))}`)}
	${when("a0+b1", `${outdoor("#8fcbe6", "#e6f5ea")}`)}${when("a1+b1", `${outdoor("#4a4478", "#ffb27a", "#6f8a58", "#557048")}<circle cx="660" cy="226" r="40" fill="#ff8d3c"/>`)}
	${when("b1", `${at(90, 366, '<path d="M0 0V-90" stroke="#4f8a3c" stroke-width="8"/><circle cy="-104" r="22" fill="#f3c14b"/><circle cy="-104" r="10" fill="#8a5a1f"/>')}${at(720, 372, '<path d="M0 0V-70" stroke="#4f8a3c" stroke-width="8"/><circle cy="-84" r="22" fill="#e4749a"/><circle cy="-84" r="9" fill="#f7d774"/>')}`)}
	${when("a0+b0", `<rect x="70" y="86" width="100" height="68" fill="#d9f1fb"/>`)}${when("a1+b0", '<rect x="70" y="86" width="100" height="68" fill="#e58f4a"/>')}
	${when("a0+b1", sun(660, 70, 38))}
	${when("a1+b0", '<rect width="800" height="400" fill="#1d1a3d" opacity=".34"/>')}
	${when("c0", `${at(270, 388, figure("lina", { mood: "worried", glance: 4, right: [58, -120, 84, -140] }))}${at(560, 388, figure("ben", { mood: "worried", glance: -4, left: [-46, -140, -58, -170], right: [46, -140, 58, -170] }))}<g transform="translate(446 196) rotate(28)">${lamp(false)}</g><path d="M366 236l-34 8M372 208l-36-4" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)}
	${when("c1", `${at(310, 388, figure("lina", { mood: "happy", glance: 4, right: [52, -92, 76, -104] }))}${at(500, 388, figure("ben", { mood: "happy", glance: -4, left: [-52, -92, -76, -104] }))}${at(405, 288, lamp(true))}`)}`,
};

/* ---------- Lange Vokale: Lid oder Lied ---------- */
const note = (x: number, y: number, s = 1, turn = 0) =>
	`<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})"><ellipse cx="0" cy="0" rx="17" ry="13" fill="#5b3f9a"/><path d="M14-2V-66" stroke="#5b3f9a" stroke-width="6"/><path d="M11-68l34-10v18l-34 10Z" fill="#5b3f9a"/></g>`;
export const lidLied: Picture = {
	label: "Ein großes Auge und Sam mit einem Liederblatt",
	art: `${indoor("#dfe3f6", "#a9744a")}
	${when("0", `<ellipse cx="250" cy="170" rx="150" ry="88" fill="#fff" stroke="#33415c" stroke-width="8"/><circle cx="250" cy="172" r="52" fill="#4f94bd"/><circle cx="250" cy="172" r="24" fill="#22252e"/><circle cx="268" cy="152" r="10" fill="#fff"/>${at(250, 350, text("müde?", 48, "#fff8e6"))}`)}
	${when("1", `<ellipse cx="250" cy="170" rx="150" ry="88" fill="#fff" stroke="#33415c" stroke-width="8"/><circle cx="250" cy="190" r="52" fill="#4f94bd"/><circle cx="250" cy="190" r="24" fill="#22252e"/><path d="M100 170C110 60 390 60 400 170 340 196 160 196 100 170Z" fill="#eebd94" stroke="#33415c" stroke-width="8" stroke-linejoin="round"/><path d="M130 190l-20 22M190 204l-10 26M250 208v28M310 204l10 26M370 190l20 22" stroke="#33415c" stroke-width="7" stroke-linecap="round"/>${at(250, 350, text("das Lid", 52, "#fff8e6"))}`, "drop-in")}
	${when("2", `${note(120, 150, 1.2, 40)}${note(230, 220, 1.1, 70)}${note(340, 160, 1.2, 30)}<path d="M80 270H420M80 292H420" stroke="#5b3f9a" stroke-width="5" opacity=".5"/>${at(250, 54, text("zzz …", 52, "#5b3f9a"))}${at(250, 350, text("das Lied", 52, "#fff8e6"))}`, "drop-in")}
	${at(620, 388, `${when("0", figure("sam", { mood: "think", glance: -4 }))}${when("1", figure("sam", { mood: "happy", glance: -4 }))}${when("2", figure("sam", { mood: "worried", glance: -4 }))}`, 1.15)}
	${when("2", at(600, 90, bubble(330, 92, 20, 96, text("Müde Musik?", 42))), "drop-in")}`,
};

/* ---------- Schifffahrt: drei f ---------- */
const hull = (letters: string, colour: string, w: number, left: boolean) =>
	`<path d="${left ? `M${-w / 2 - 34} -70H${w / 2}V20H${-w / 2 + 10}Z` : `M${-w / 2} -70H${w / 2 + 34}L${w / 2 - 10} 20H${-w / 2}Z`}" fill="${colour}"/>${letters}`;
export const shipDock: Picture = {
	label: "Zwei Schiffsteile mit den Aufschriften Schiff und fahrt auf dem Wasser",
	art: `${outdoor("#a9d6ec", "#eef8ea", "#a3d08c", "#4f9fd6")}<path d="M0 316q40-16 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V400H0Z" fill="#3f8fc4"/>
	${move("0:190,300 1:216,300 2:262,300", `${hull(`${at(-34, -26, text("Schi", 56, "#fff"))}${at(52, -26, text("ff", 60, "#ffd166"))}`, "#c9402b", 220, true)}<rect x="-70" y="-124" width="120" height="54" rx="6" fill="#fffdf6"/><circle cx="-40" cy="-97" r="11" fill="#4f94bd"/><circle cx="-8" cy="-97" r="11" fill="#4f94bd"/><circle cx="24" cy="-97" r="11" fill="#4f94bd"/><rect x="-20" y="-184" width="44" height="60" fill="#33415c"/><rect x="-20" y="-170" width="44" height="14" fill="#ffd166"/>`)}
	${move("0:600,300 1:560,300 2:492,300", hull(`${at(-84, -26, text("f", 60, "#ffd166"))}${at(-8, -26, text("ahrt", 56, "#fff"))}`, "#2f6db5", 220, false))}
	${when("0", at(395, 262, text("+", 72, "#24505f")))}${when("1", at(388, 262, text("+", 56, "#24505f")))}
	${when("2", `${at(500, 110, bubble(420, 92, -118, 118, text("ff + f = fff", 50, "#8a5a00")))}`, "drop-in")}`,
};

/* ---------- Verwandte Wörter: Räder ---------- */
const wheel = (r: number) =>
	`<circle r="${r}" fill="none" stroke="#2b2f3f" stroke-width="13"/><g stroke="#8b93a7" stroke-width="5">${[0, 45, 90, 135].map((a) => `<path d="M${-r} 0H${r}" transform="rotate(${a})"/>`).join("")}</g><circle r="11" fill="#d2423a"/>`;
export const wheelFamily: Picture = {
	label: "Links zwei Räder mit dem Wort Räder, rechts ein Platz für ein verwandtes Wort",
	art: `${indoor("#efe3c8", "#b98555")}
	${at(110, 210, wheel(74))}${at(280, 210, wheel(74))}${at(195, 88, text("R?der", 56, "#c2452f"))}
	${when("0", `<rect x="470" y="70" width="280" height="230" rx="16" fill="none" stroke="#8a6a44" stroke-width="7" stroke-dasharray="16 14"/>${at(610, 186, text("verwandt?", 44, "#8a6a44"))}`)}
	${when("1", `${arrow(380, 186, 452, 186, "#24693a", 11)}${at(610, 220, wheel(82))}${at(610, 88, text("Rad", 60, "#24693a"))}${at(400, 360, text("Rad  →  Räder", 48, "#fff8e6"))}`, "drop-in")}
	${when("2", `<path d="M384 186h70" stroke="#c2452f" stroke-width="11" stroke-dasharray="14 14"/>${at(418, 186, cross("#c2452f", 1.4))}${at(570, 226, '<rect x="-46" y="-46" width="92" height="92" rx="16" fill="#fffdf6" stroke="#8b93a7" stroke-width="5"/><g fill="#33415c"><circle cx="-20" cy="-20" r="9"/><circle cx="20" cy="20" r="9"/><circle r="9"/></g>', 1, -14)}${at(680, 230, text("?", 110, "#7a5bb0"))}${at(620, 88, text("raten", 60, "#c2452f"))}`, "drop-in")}
	${when("3", `<path d="M384 186h70" stroke="#c2452f" stroke-width="11" stroke-dasharray="14 14"/>${at(418, 186, cross("#c2452f", 1.4))}${at(610, 392, `${figure("alex", { mood: "happy", glance: -3 })}<path d="M-30-176H30V-156C18-146 8-152 0-158-8-152-18-146-30-156Z" fill="#22252e"/><circle cx="-11" cy="-164" r="5" fill="#fff"/><circle cx="11" cy="-164" r="5" fill="#fff"/>`, 1.2)}${at(610, 88, text("Räuber", 60, "#c2452f"))}`, "drop-in")}`,
};

/* ---------- Wörtliche Rede: der wandernde Begleitsatz ---------- */
const sign = (words: string, w: number, colour: string, ink = "#2a2430") =>
	`<rect x="${-w / 2 + 5}" y="-36" width="${w}" height="80" rx="12" fill="#000" opacity=".14"/><rect x="${-w / 2}" y="-42" width="${w}" height="80" rx="12" fill="${colour}"/>${at(0, -2, text(words, 40, ink))}`;
export const wanderingTag: Picture = {
	label: "Jo spricht zu Mina, darüber drei Schilder: zwei Teile der Rede und der Begleitsatz",
	art: `${indoor("#dfe6f2", "#a9744a")}
	${at(90, 392, figure("jo", { mood: "sing", glance: 4 }))}${at(712, 392, figure("mina", { mood: "happy", glance: -4 }))}
	${when("0", `${at(400, 58, sign("Jo erklärte:", 300, "#ffd98a"))}${at(400, 146, sign("„Nach der Pause", 380, "#cfe6fb"))}${at(400, 234, sign("ist der Raum frei.“", 400, "#cfe6fb"))}`)}
	${when("1", `${at(400, 58, sign("„Nach der Pause“,", 400, "#cfe6fb"))}${at(400, 146, sign("erklärte Jo,", 300, "#ffd98a"))}${at(400, 234, sign("„ist der Raum frei.“", 430, "#cfe6fb"))}`)}
	${when("2", `${at(400, 58, sign("„Nach der Pause", 380, "#cfe6fb"))}${at(400, 146, sign("ist der Raum frei“,", 410, "#cfe6fb"))}${at(400, 234, sign("erklärte Jo.", 300, "#ffd98a"))}`)}`,
};

/* ---------- Kommas: Wer hat recht? ---------- */
const crown = '<path d="M-28 0L-34-36-14-20 0-44 14-20 34-36 28 0Z" fill="#ffd166" stroke="#c98a1f" stroke-width="4" stroke-linejoin="round"/>';
export const whoIsRight: Picture = {
	label: "Frau Aydin und Jo stehen nebeneinander, über ihnen ein Satz ohne Kommas",
	art: `${indoor("#e6eed8", "#a9744a")}
	${at(230, 392, `${when("0", figure("aydin", { mood: "think", glance: 3 }))}${when("1", figure("aydin", { mood: "sing", glance: 4, right: [52, -106, 74, -134] }))}${when("2", figure("aydin", { mood: "happy", glance: 3 }))}`)}
	${at(570, 392, `${when("0", figure("jo", { mood: "think", glance: -3 }))}${when("1", figure("jo", { mood: "happy", glance: -3 }))}${when("2", figure("jo", { mood: "sing", glance: -4, left: [-52, -106, -74, -134] }))}`)}
	${at(400, 58, sheet(760, 84, `${when("0", text("Frau Aydin sagt Jo hat recht", 46))}${when("1", text(`Frau Aydin sagt<tspan fill="#c2452f">,</tspan> Jo hat recht.`, 46))}${when("2", text(`Frau Aydin<tspan fill="#c2452f">,</tspan> sagt Jo<tspan fill="#c2452f">,</tspan> hat recht.`, 46))}`))}
	${when("1", `${at(570, 192, crown)}${at(270, 158, bubble(260, 80, -36, 60, text("Jo stimmt!", 40)), 1)}`, "drop-in")}
	${when("2", `${at(230, 192, crown)}${at(540, 158, bubble(280, 80, 32, 60, text("Sie stimmt!", 40)), 1)}`, "drop-in")}`,
};

/* ---------- Wörterbuch: Schloss ---------- */
const castle = '<path d="M-90 0V-84H90V0Z" fill="#d9cbb2"/><path d="M-116 0V-126H-70V0ZM70 0V-126H116V0Z" fill="#c9b897"/><path d="M-122-126L-93-172-64-126ZM64-126L93-172 122-126Z" fill="#a94f43"/><path d="M-20 0V-34Q0-54 20-34V0Z" fill="#5b3a29"/><g fill="#5b7d9c"><rect x="-54" y="-66" width="18" height="24"/><rect x="36" y="-66" width="18" height="24"/></g><path d="M-34-84v-14h14v14M-7-84v-14H7v14M20-84v-14h14v14" fill="#d9cbb2"/>';
export const castleLock: Picture = {
	label: "Mina steht neben einem Koffer, daneben liegt ein aufgeschlagenes Wörterbuch",
	art: `${indoor("#e6dcf4", "#a9744a")}
	${at(190, 384, `<rect x="-150" y="-132" width="300" height="132" rx="14" fill="#a5562f"/><path d="M-46-132v-24h92v24" fill="none" stroke="#6b3419" stroke-width="13"/><path d="M-96-132V0M96-132V0" stroke="#7d3d1e" stroke-width="13"/>`)}
	${at(420, 392, `${when("0", figure("mina", { mood: "think", glance: -4 }))}${when("1", figure("mina", { mood: "worried", glance: -4, left: [-46, -140, -58, -172], right: [46, -140, 58, -172] }))}${when("2", figure("mina", { mood: "happy", glance: -4, left: [-56, -92, -82, -84] }))}`)}
	${when("0", at(190, 318, text("?", 80, "#ffd98a")))}
	${when("1", at(190, 252, castle), "drop-in")}
	${when("2", at(190, 330, '<path d="M-20-30v-20a20 20 0 0 1 40 0v20" fill="none" stroke="#c9ced9" stroke-width="10"/><rect x="-32" y="-34" width="64" height="56" rx="8" fill="#e0a92b"/><circle cy="-10" r="8" fill="#5b3a14"/><path d="M0-8v18" stroke="#5b3a14" stroke-width="7"/>'), "drop-in")}
	${at(640, 190, sheet(300, 300, `${at(0, -112, text("Schloss, das", 42, "#24505f"))}${when("0", at(-120, -60, lines(240, 6, "#b9bfcc", 26)))}${when("1", `${at(0, -44, text("1 großes", 40, "#c2452f"))}${at(0, 4, text("Gebäude", 40, "#c2452f"))}${at(-120, 56, lines(240, 3, "#b9bfcc", 26))}`)}${when("2", `${at(-120, -56, lines(240, 3, "#b9bfcc", 26))}${at(0, 46, text("2 Ding zum", 40, "#24693a"))}${at(0, 94, text("Verschließen", 40, "#24693a"))}`)}`))}`,
};

/* ---------- Fehlerkartei: drei Kästen ---------- */
const cards = (n: number, x: number, colour: string) =>
	Array.from({ length: n }, (_, i) => `<rect x="${x - 34}" y="${222 - i * 42}" width="68" height="36" rx="5" fill="${colour}" stroke="#fff" stroke-width="3"/>`).join("");
const pair = (x: number, name: string, a: number, b: number) =>
	`${cards(a, x - 46, "#e4572e")}${cards(b, x + 46, "#3c8d8a")}${at(x - 46, 284, text("A", 38))}${at(x + 46, 284, text("B", 38))}<path d="M${x - 96} 264H${x + 96}" stroke="#8a5a34" stroke-width="7"/>${at(x, 346, text(name, 38, "#fff8e6"))}`;
export const errorCards: Picture = {
	label: "Drei Stapelpaare mit Fehlerkarten: Nomen, Endlaut und Merkwort, jeweils Text A und Text B",
	art: `${indoor("#f3e8d2", "#8a5a3c")}
	${pair(140, "Nomen", 3, 1)}${pair(400, "Endlaut", 1, 1)}${pair(660, "Merkwort", 2, 2)}
	${when("n", at(140, 70, sheet(240, 76, text("3 → 1", 48, "#24693a"))), "drop-in")}
	${when("e", at(400, 70, sheet(240, 76, text("1 = 1", 48, "#7a5a16"))), "drop-in")}
	${when("m", at(660, 70, sheet(240, 76, text("2 = 2", 48, "#c2452f"))), "drop-in")}`,
};

/* ---------- Präpositionen: das Buch und die Tasche ---------- */
const bag = '<path d="M-92-120H92L104 0H-104Z" fill="#7a5bb0"/><path d="M-50-120C-50-186 50-186 50-120" fill="none" stroke="#5b3f9a" stroke-width="12"/><rect x="-46" y="-74" width="92" height="44" rx="8" fill="#5b3f9a"/>';
export const bagBook: Picture = {
	label: "Mina, eine Tasche und ein Buch, das in, auf oder neben die Tasche kommt",
	art: `${indoor("#e4ecd6", "#b98555")}
	${when("a1+b0+c1", at(480, 296, book("#e4572e", 70, 104)))}
	${at(480, 380, bag)}
	${when("a1+b1+c1", at(480, 262, '<rect x="-54" y="-22" width="108" height="22" rx="4" fill="#e4572e"/><rect x="-50" y="-17" width="100" height="6" fill="#fff" opacity=".8"/>'))}
	${when("a1+b2+c1", at(666, 380, book("#e4572e", 70, 96)))}
	${when("a0+c0", `${at(200, 388, figure("mina", { mood: "happy", glance: 4, right: [54, -120, 84, -150], holds: `<g transform="translate(94 -140)">${book("#e4572e", 56, 78)}</g>` }))}${at(600, 60, text("Wohin?", 54, "#c2452f"))}`)}
	${when("a1+c1", `${at(200, 388, figure("mina", { mood: "happy", glance: 4 }))}${at(600, 60, text("Wo?", 54, "#24693a"))}`)}
	${when("a0+b0+c0", arrow(340, 190, 470, 236, "#c2452f", 10))}${when("a0+b1+c0", arrow(340, 150, 480, 180, "#c2452f", 10))}${when("a0+b2+c0", '<path d="M340 180C460 90 640 110 668 266" fill="none" stroke="#c2452f" stroke-width="10" stroke-linecap="round"/><path d="M648 244l21 26 14-30" fill="none" stroke="#c2452f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>')}
	${when("a0+c1 a1+c0", `${at(200, 388, figure("mina", { mood: "think", glance: 3 }))}`)}
	${["480,262", "480,236", "690,380"].map((place, i) => when(`a0+b${i}+c1 a1+b${i}+c0`, `<g opacity=".45">${at(Number(place.split(",")[0]), Number(place.split(",")[1]), book("#e4572e", 56, 78))}</g>${at(Number(place.split(",")[0]), Number(place.split(",")[1]) - 116, text("?", 60, "#7a4a1e"))}`)).join("")}
	${when("a0+c1", at(530, 60, text("Der Fall passt nicht.", 44, "#7a4a1e")))}${when("a1+c0", at(530, 60, text("Der Fall passt nicht.", 44, "#7a4a1e")))}`,
};

/* ---------- Zeitenfolge: der Schlüssel ---------- */
const key = '<g fill="none" stroke="#c9a227" stroke-width="9" stroke-linecap="round"><circle r="17"/><path d="M17 0H72M54 0V18M70 0V20"/></g>';
export const keyTimes: Picture = {
	label: "Vier Stationen einer Schlüsselgeschichte auf einem Zeitstrahl",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#8cc07c")}<path d="M40 352H760" stroke="#33415c" stroke-width="8" stroke-linecap="round"/><path d="M742 336l20 16-20 16" fill="none" stroke="#33415c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
	${[130, 310, 490, 670].map((x) => `<circle cx="${x}" cy="352" r="11" fill="#fffdf6" stroke="#33415c" stroke-width="6"/>`).join("")}
	${move("0:130,352 1:310,352 2:490,352 3:670,352", '<circle r="16" fill="#e4572e"/>')}
	${when("0", `${at(130, 338, figure("ben", { mood: "happy", glance: -5 }))}${at(220, 300, key, 0.8, 24)}${at(480, 90, text("verliert", 50, "#7a4a9a"))}${at(480, 150, text("den Schlüssel", 44, "#7a4a9a"))}`)}
	${when("1", `<path d="M400 336V170M440 336V170M480 336V170M520 336V170M390 200H530M390 300H530" stroke="#5f6472" stroke-width="10"/>${at(300, 338, figure("ben", { mood: "happy", glance: 4, right: [54, -100, 82, -90] }))}${at(394, 250, key, 0.8, 80)}${at(300, 70, text("findet ihn am Tor", 48, "#c2452f"))}`)}
	${when("2", `${at(490, 338, figure("ben", { mood: "sing", glance: -4 }))}${at(300, 338, figure("mina", { mood: "happy", glance: 4 }))}${at(400, 80, bubble(420, 92, 80, 100, text("Stell dir vor …", 44)))}`)}
	${when("3", `${at(670, 338, figure("ben", { mood: "happy", glance: -4, left: [-52, -100, -78, -96] }))}${at(520, 246, key, 1)}<path d="M504 246l-40 30" stroke="#8a5a34" stroke-width="5"/>${at(420, 296, sheet(130, 62, text("Ben", 40, "#2f6db5")))}${at(400, 80, text("wird ein Schild anhängen", 46, "#24693a"))}`)}`,
};

/* ---------- Aktiv und Passiv: der Scheinwerfer ---------- */
const stack = `${[0, 1, 2, 3].map((i) => `<rect x="-60" y="${-26 - i * 27}" width="120" height="24" rx="4" fill="${["#e4572e", "#4f94bd", "#f3a712", "#7fae5c"][i]}"/>`).join("")}`;
export const spotlight: Picture = {
	label: "Eine Bühne mit zwei Kindern und einem Bücherstapel im Scheinwerferlicht",
	art: `<rect width="800" height="400" fill="#4a3558"/><path d="M0 0H90C80 130 40 220 0 260ZM800 0H710C720 130 760 220 800 260Z" fill="#a9322a"/><path d="M0 330H800V400H0Z" fill="#7d5638"/>
	${when("0", '<path d="M0 0H800V400H0Z" fill="#fff2c8" opacity=".12"/>')}
	${when("1", '<path d="M250 0L110 384H390Z" fill="#fff2c8" opacity=".38"/><ellipse cx="250" cy="384" rx="140" ry="18" fill="#fff2c8" opacity=".5"/>')}
	${when("2 3", '<path d="M560 0L430 384H690Z" fill="#fff2c8" opacity=".42"/><ellipse cx="560" cy="384" rx="130" ry="18" fill="#fff2c8" opacity=".5"/>')}
	${when("0 1", `${at(190, 384, figure("elif", { mood: "happy", glance: 4 }))}${at(300, 384, figure("sam", { mood: "happy", glance: 4, right: [52, -100, 76, -104] }))}`)}
	${when("2", `<g opacity=".34">${at(190, 384, figure("elif", { mood: "happy", glance: 4 }))}${at(300, 384, figure("sam", { mood: "happy", glance: 4, right: [52, -100, 76, -104] }))}</g>`)}
	${when("3", at(250, 250, text("Wer?", 58, "#e9dcf2")), "drop-in")}
	${when("0 1", `<g opacity=".8">${at(560, 384, stack)}</g>`)}${when("2 3", at(560, 384, stack, 1.25))}
	${when("1", at(400, 60, text("Die Kinder sortieren.", 48, "#fff2c8")), "drop-in")}${when("2", at(400, 60, text("… werden von Kindern sortiert.", 42, "#fff2c8")), "drop-in")}${when("3", at(400, 60, text("Die Bücher werden sortiert.", 46, "#fff2c8")), "drop-in")}`,
};

/* ---------- Satzverknüpfung: Grund, Zeit, Bedingung ---------- */
export const readingWeather: Picture = {
	label: "Ein großes Fenster zum Schulhof, davor Aylin mit einem Buch",
	art: `${indoor("#e8dcc4", "#a9744a")}
	<rect x="300" y="36" width="460" height="250" rx="8" fill="#8a5a34"/><rect x="316" y="52" width="428" height="218" fill="#bfe3f0"/><path d="M316 226C420 196 640 206 744 226V270H316Z" fill="#8cc07c"/>
	${when("1", `<rect x="316" y="52" width="428" height="218" fill="#7f95ab"/><path d="M316 226C420 196 640 206 744 226V270H316Z" fill="#5f8a5a"/><g stroke="#d6ecff" stroke-width="6" stroke-linecap="round" class="rainfall">${[350, 410, 470, 540, 600, 660, 710].map((x, i) => `<path d="M${x} ${84 + (i % 3) * 34}l-9 32M${x + 24} ${160 + (i % 2) * 28}l-9 32"/>`).join("")}</g>`)}
	${when("2", `${at(530, 150, clock(9, 30, 74))}<g fill="none" stroke="#c2452f" stroke-width="9" stroke-linecap="round" class="quiver"><path d="M420 96l-26-16M414 150h-32M640 96l26-16M646 150h32"/></g>`)}
	${when("3", `${sun(680, 100, 32)}${at(440, 262, '<path d="M-70-34H70M-52-34V0M52-34V0" stroke="#8a5a34" stroke-width="10" stroke-linecap="round"/>')}${at(440, 246, book("#e4572e", 40, 54), 0.9)}${at(560, 130, text("?", 90, "#24505f"))}`)}
	<path d="M530 52V270M316 160H744" stroke="#8a5a34" stroke-width="9" opacity=".0"/>
	${at(160, 388, `${when("0", figure("aylin", { mood: "think", glance: 4 }))}${when("1", figure("aylin", { mood: "worried", glance: 4 }))}${when("2", figure("aylin", { mood: "happy", glance: 4, right: [50, -100, 64, -112], holds: `<g transform="translate(70 -98)">${book("#2f6db5", 44, 58)}</g>` }))}${when("3", figure("aylin", { mood: "happy", glance: 4 }))}`)}
	${when("1", at(530, 346, text("der Grund", 50, "#fff8e6")), "drop-in")}${when("2", at(530, 346, text("die Zeit", 50, "#fff8e6")), "drop-in")}${when("3", at(530, 346, text("die Bedingung", 50, "#fff8e6")), "drop-in")}`,
};

/* ---------- Nominalisierung: vom Tun zum Ding ---------- */
export const wordPedestal: Picture = {
	label: "Links liest Leila ein Buch, rechts steht ein Podest für Nomen",
	art: `${indoor("#dcebd8", "#b98555")}
	${at(130, 388, figure("leila", { mood: "happy", glance: 0, left: [-40, -92, -16, -98], right: [40, -92, 16, -98], holds: '<path d="M-34-92L0-100 34-92V-130L0-138-34-130Z" fill="#e4572e" stroke="#a33a1c" stroke-width="4"/>' }))}
	<path d="M330 300H750V380H330Z" fill="#8a5a34"/><path d="M310 280H770V306H310Z" fill="#b5773f"/>${at(540, 342, text("Podest für Nomen", 42, "#ffe9b8"))}
	${when("0", `${at(180, 100, bubble(250, 90, -40, 100, text("lesen", 52)))}${at(540, 190, text("leer", 48, "#8a6a44"))}`)}
	${when("1", `${at(430, 218, sheet(150, 104, text("das", 52, "#2f6db5")))}${at(620, 218, sheet(210, 104, `<text text-anchor="middle" dominant-baseline="central" font-size="56" font-weight="700" fill="#2a2430"><tspan fill="#c2452f" font-size="68">L</tspan>esen</text>`))}`, "drop-in")}
	${when("2", `${at(382, 218, sheet(130, 104, text("das", 50, "#2f6db5")))}${at(530, 218, sheet(150, 104, text("leise", 50, "#7a5a16")))}${at(710, 218, sheet(174, 104, `<text text-anchor="middle" dominant-baseline="central" font-size="50" font-weight="700" fill="#2a2430"><tspan fill="#c2452f" font-size="62">L</tspan>esen</text>`))}`, "drop-in")}
	${when("3", `${at(430, 218, sheet(180, 104, text("etwas", 52, "#2f6db5")))}${at(640, 218, sheet(216, 104, `<text text-anchor="middle" dominant-baseline="central" font-size="56" font-weight="700" fill="#2a2430"><tspan fill="#c2452f" font-size="68">N</tspan>eues</text>`))}`, "drop-in")}`,
};

/* ---------- das oder dass: die Prüflampe ---------- */
export const probeLamp: Picture = {
	label: "Eine Prüfmaschine mit einer Lampe und einem Schild, auf dem dieses steht",
	art: `${indoor("#dfe6f2", "#a9744a")}
	<rect x="60" y="120" width="680" height="190" rx="22" fill="#4c5a78"/><rect x="84" y="142" width="632" height="100" rx="10" fill="#fffdf6"/><path d="M120 310v52M680 310v52" stroke="#33415c" stroke-width="20"/>
	<rect x="366" y="66" width="68" height="54" fill="#33415c"/>
	${when("0", '<circle cx="400" cy="52" r="36" fill="#c9ced9"/>')}${when("1 3", `${at(400, 52, shine(62, "#a8f0b4"))}<circle cx="400" cy="52" r="36" fill="#2f9a4c"/>`)}${when("2", `${at(400, 52, shine(62, "#ffc0b4"))}<circle cx="400" cy="52" r="36" fill="#c2452f"/>`)}
	${when("0", at(400, 192, text("Passt „dieses“?", 50, "#24505f")))}
	${when("1", at(400, 192, text(`<tspan fill="#24693a">Dieses</tspan> Heft ist neu.`, 50)))}
	${when("2", at(400, 192, text(`Ich hoffe, <tspan fill="#c2452f">dieses</tspan> du kommst.`, 41)))}
	${when("3", at(400, 192, text(`Das Heft, <tspan fill="#24693a">welches</tspan> dort liegt …`, 40)))}
	${at(400, 276, `${when("0", text("Prüfmaschine", 42, "#dfe6f2"))}${when("1 3", text("also: das", 46, "#a8f0b4"))}${when("2", text("also: dass", 46, "#ffc9bf"))}`)}`,
};

/* ---------- Getrennt oder zusammen ---------- */
export const wordClamp: Picture = {
	label: "Zwei Wortklötze und darunter das, was sie bedeuten",
	art: `${indoor("#f0e6cf", "#b98555")}
	${when("0", `${at(250, 150, tile("Haus", "#ffe3a8", 220, 120))}${at(550, 150, tile("Tür", "#cfe6fb", 220, 120))}${at(400, 150, text("+", 74, "#24505f"))}`)}
	${when("1", `${at(296, 118, tile("Haus", "#ffe3a8", 210, 116))}${at(504, 118, tile("tür", "#cfe6fb", 210, 116))}<rect x="560" y="196" width="104" height="168" fill="#8a5a34"/><rect x="570" y="206" width="84" height="158" fill="#4d86b8"/><circle cx="582" cy="290" r="7" fill="#ffd166"/>${at(290, 262, text("ein Ding", 50, "#24693a"))}`, "drop-in")}
	${when("2", `${at(216, 118, tile("Rad", "#ffe3a8", 210, 116))}${at(566, 118, tile("fahren", "#f8cfc4", 260, 116))}${at(210, 372, bike("#d2423a"), 0.95)}${at(500, 244, text("mit dem roten Rad", 46, "#7a4a1e"))}<path d="M334 66V170M424 66V170" stroke="#c2452f" stroke-width="6" stroke-dasharray="12 10"/>${at(379, 200, text("Lücke", 36, "#c2452f"))}`, "drop-in")}
	${when("3", `${at(270, 118, tile("Fußball", "#ffe3a8", 280, 116))}${at(520, 118, tile("spiel", "#cfe6fb", 220, 116))}<path d="M560 356V236H720V356" fill="none" stroke="#fff" stroke-width="10"/><g transform="translate(470 336)"><circle r="28" fill="#fff" stroke="#33415c" stroke-width="5"/><path d="M0-12L12-3 7 11H-7L-12-3Z" fill="#33415c"/></g>${at(250, 262, text("ein Spiel", 50, "#24693a"))}`, "drop-in")}`,
};

/* ---------- Worttrennung: die Schere ---------- */
const scissors = '<g fill="none" stroke="#5f6472" stroke-width="9" stroke-linecap="round"><path d="M0-4L-18 62M0-4L18 62"/><circle cx="-24" cy="80" r="17" stroke="#d2423a"/><circle cx="24" cy="80" r="17" stroke="#d2423a"/><path d="M0-4L-9-44M0-4L9-44" stroke="#8b93a7"/></g>';
export const hyphenCut: Picture = {
	label: "Die Buchstaben des Worts Häuser auf Klötzen, darunter eine Schere",
	art: `${indoor("#e6dcf4", "#a9744a")}
	${[..."Häuser"].map((letter, i) => at(150 + i * 100, 130, tile(letter, i === 1 || i === 2 ? "#ffe3a8" : "#fff3d6", 88, 104))).join("")}
	${move("0:200,232 1:300,232 2:400,232 3:500,232", scissors)}
	${when("0", at(400, 356, text("H-äuser", 52, "#ffd1c4")))}${when("1", at(400, 356, text("Hä-user", 52, "#ffd1c4")))}${when("2", at(400, 356, text("Häu-ser", 52, "#c6f3cf")))}${when("3", at(400, 356, text("Häus-er", 52, "#ffd1c4")))}
	${when("0 1 3", at(660, 270, cross("#c2452f", 1.6)))}${when("2", at(660, 270, tick("#2f9a4c", 1.8)))}`,
};

/* ---------- Medienvergleich: hören, sehen, mitmachen ---------- */
export const threeMedia: Picture = {
	label: "Tom vor drei Medien: einem Hörbeitrag, einem Film und einem Flyer",
	art: `${indoor("#d9ecdf", "#b98555")}
	${when("0", `${at(330, 190, sheet(150, 160, at(-10, 6, waves("#2f6db5"))))}${at(510, 190, sheet(150, 160, '<path d="M-24-34L32 0-24 34Z" fill="#c2452f"/>'))}${at(690, 190, sheet(150, 160, at(-50, -40, lines(100, 5, "#7fae5c", 22))))}${at(330, 76, text("A", 48))}${at(510, 76, text("B", 48))}${at(690, 76, text("C", 48))}`)}
	${when("1", `${at(690, 260, '<rect x="-70" y="-60" width="140" height="120" rx="14" fill="#33415c"/><circle r="40" fill="#5f6d8c"/><circle r="17" fill="#22252e"/>')}${at(470, 108, bubble(560, 130, 160, 100, `${at(0, -28, text("Nach der Sammlung", 40))}${at(0, 26, text("erfolgt die Sortierung.", 40))}`))}${at(262, 236, text("Hä?", 56, "#c2452f"))}`, "drop-in")}
	${when("2", `${at(560, 236, tv(`${at(-66, 40, stack, 0.62)}${arrow(-14, 14, 22, 14, "#24693a", 7)}${at(66, 40, stack, 0.5)}`, 300, 190))}${at(560, 352, text("Zuerst … Danach …", 46, "#fff8e6"))}`, "drop-in")}
	${when("3", `${at(600, 176, sheet(330, 250, `${at(0, -76, text("Mach mit!", 52, "#c2452f"))}${at(0, -14, text("Bring", 48))}${at(0, 42, text("dein Buch!", 48))}`))}`, "drop-in")}
	${at(150, 388, `${when("0", figure("tom", { mood: "think", glance: 4 }))}${when("1", figure("tom", { mood: "worried", glance: 4 }))}${when("2", figure("tom", { mood: "happy", glance: 4 }))}${when("3", figure("tom", { mood: "happy", glance: 4, right: [54, -100, 78, -106], holds: `<g transform="translate(86 -96)">${book("#2f6db5", 48, 64)}</g>` }))}`)}`,
};

/* ---------- Sprachen: Schale und Tageszeit ---------- */
export const dayBowl: Picture = {
	label: "Eine Schale mit Wasser am Fenster, darüber Grüße auf Deutsch und Englisch",
	art: `${when("0", outdoor("#ffd9a8", "#fff2d8"))}${when("1", outdoor("#8fcbe6", "#e6f5ea"))}${when("2", `${night("#2a2f5e", "#c9705a")}<path d="M0 270C140 214 270 226 410 268S680 300 800 246V400H0Z" fill="#47614f"/>`)}
	${when("0", sun(110, 220, 36))}${when("1", sun(400, 54, 40))}${when("2", '<circle cx="690" cy="250" r="34" fill="#ff9d5c"/>')}
	<path d="M0 340H800V400H0Z" fill="#b5773f"/><path d="M0 340H800" stroke="#8a5a34" stroke-width="8"/>
	${at(400, 344, `${when("0", '<path d="M-108-64H108L92-26H-92Z" fill="#4f9fd6"/>')}${when("1", '<path d="M-99-42H99L92-26H-92Z" fill="#4f9fd6"/>')}<path d="M-124-74H124C112-18 74 0 0 0S-112-18-124-74Z" fill="#e8edf4" opacity=".5"/><path d="M-124-74H124C112-18 74 0 0 0S-112-18-124-74Z" fill="none" stroke="#8b93a7" stroke-width="7" stroke-linejoin="round"/>`)}
	${when("1", '<g fill="none" stroke="#4f9fd6" stroke-width="7" stroke-linecap="round" class="quiver"><path d="M340 256q-14-18 0-36t0-34M400 252q-14-18 0-36t0-34M460 256q-14-18 0-36t0-34"/></g>')}
	${when("0", `${at(210, 86, bubble(360, 88, 0, 80, text("Guten Morgen!", 44)))}${at(600, 86, bubble(360, 88, 0, 80, text("Good morning!", 44)))}`)}
	${when("1", `${at(170, 130, bubble(290, 88, 0, 80, text("Guten Tag!", 44)))}${at(590, 130, bubble(390, 88, 0, 80, text("Good afternoon!", 44)))}`)}
	${when("2", `${at(210, 86, bubble(360, 88, 0, 80, text("Guten Abend!", 44)))}${at(600, 86, bubble(360, 88, 0, 80, text("Good evening!", 44)))}`)}`,
};
