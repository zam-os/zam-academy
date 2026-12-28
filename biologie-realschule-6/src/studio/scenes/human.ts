// Lernbereich 2, first half: inheritance, growing up and the human body.
// Organs are plain diagrams, as on a wall chart: parts and ways, no bodies.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED, speech } from "./ink";
import { bean, pot } from "./nature";
import { at, move, type Picture, when } from "./picture";
import { arrow, cloud, heart, indoor, outdoor, sun, text, thought, tick } from "./props";

const PAPER = "#fffdf6";
const DAD = ["#2f6db5", "#8fc1ea"];
const MUM = ["#c2503f", "#f2b08f"];

/* ---------- 1 the same genes, other conditions ---------- */
/** Hereditary factors as a row of beads; a strong simplification. */
export const beads = (code: string, pair: string[], w = 26): string =>
	[...code]
		.map(
			(bit, i) =>
				`<rect x="${(i - code.length / 2) * (w + 4) + 2}" y="-12" width="${w}" height="24" rx="8" fill="${pair[Number(bit)]}" stroke="${INK}" stroke-width="2.500"/>`,
		)
		.join("");
const PLANT_CODE = ["#3f8f4a", "#b7d66a"];
const potted = (height: number, leaves: number, dry = false): string =>
	`${at(0, -66, bean(height, dry ? 16 : 0, leaves))}${pot(96, 70)}`;
export const cuttings: Picture = {
	label: "Eine Mutterpflanze und zwei Stecklinge von ihr in Töpfen; alle drei haben dieselbe Reihe bunter Perlen",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${sun(60, 54, 26)}
	${at(130, 312, potted(176, 4))}${at(400, 312, potted(150, 3))}
	${when("l0", '<path d="M548 60H796L770 100H574Z" fill="#7a5a86"/><path d="M574 100H770V312H574Z" fill="#33415c" opacity=".3"/><path d="M560 60V320M786 60V320" stroke="#6f4a2e" stroke-width="9"/>')}
	${when("w0+l0", at(672, 312, potted(40, 1, true)))}${when("w0+l1", at(672, 312, potted(62, 1, true)))}${when("w1+l0", at(672, 312, potted(96, 2)))}${when("w1+l1", at(672, 312, potted(150, 3)))}
	${when("w1", '<g fill="#4f9fd0"><path d="M596 266c-10 14-12 21 0 27 12-6 10-13 0-27ZM748 262c-10 14-12 21 0 27 12-6 10-13 0-27Z"/></g>')}
	${[130, 400, 672].map((x, i) => `${at(x, 284, beads("0110", PLANT_CODE, 16))}${label(x, 367, ["Mutter", "Steckling A", "Steckling B"][i], PAPER, INK, 36)}`).join("")}
	${arrow(196, 150, 330, 190, "#5b4a2c", 6)}`,
};
interface Cat {
	fur: string;
	patch?: string;
	notch?: boolean;
	collar?: boolean;
}
/** Sits on the origin and looks at us. */
export const cat = ({ fur, patch, notch, collar }: Cat): string =>
	`<path d="M42-10C84-8 92-46 78-66" fill="none" stroke="${patch ?? fur}" stroke-width="17" stroke-linecap="round"/><path d="M-46 0C-54-62-26-96 0-96S54-62 46 0Z" fill="${fur}"/><path d="M-22 0C-26-40-12-62 0-62S26-40 22 0Z" fill="#fbf3e4"/><path d="M-26-134L-36-182-4-160Z${notch ? "M26-134L38-184 27-176 29-154 15-168 4-160Z" : "M26-134L36-182 4-160Z"}" fill="${fur}"/><ellipse cy="-128" rx="46" ry="38" fill="${fur}"/>${patch ? `<path d="M0-166C30-166 46-148 46-126 28-120 8-130 0-166Z" fill="${patch}"/><path d="M20-60C44-64 50-34 46-8 30-12 18-34 20-60Z" fill="${patch}"/>` : ""}<ellipse cy="-112" rx="20" ry="14" fill="#fbf3e4"/><circle cx="-18" cy="-134" r="6" fill="#2a2024"/><circle cx="18" cy="-134" r="6" fill="#2a2024"/><circle cx="-16" cy="-136" r="2" fill="#fff"/><circle cx="20" cy="-136" r="2" fill="#fff"/><path d="M-6-120h12l-6 7Z" fill="#c8705f"/><path d="M-22-112l-26-4M-22-107l-24 6M22-112l26-4M22-107l24 6" stroke="#7a6a5a" stroke-width="2.500"/>${collar ? '<path d="M-28-94Q0-80 28-94" stroke="#2f6db5" stroke-width="10" fill="none"/><circle cy="-80" r="8" fill="#f2c14a"/>' : ""}<path d="M-26 0h20M6 0h20" stroke="#fbf3e4" stroke-width="12" stroke-linecap="round"/>`;
export const cats: Picture = {
	label: "Eine rote Katzenmutter mit Kerbe im Ohr und blauem Halsband sitzt neben zwei Kätzchen: eines rot, eines rot und schwarz",
	art: `${outdoor("#cfe6d2", "#eef7e8", "#b5d99c", "#8cc270")}${at(220, 356, cat({ fur: "#d8843c", notch: true, collar: true }), 1.5)}${at(480, 360, cat({ fur: "#d8843c" }), 0.86)}${at(664, 360, cat({ fur: "#d8843c", patch: "#3f3a40" }), 0.86)}`,
};

/* ---------- 2 two germ cells become one ---------- */
const sperm = (code = "", s = 1): string =>
	`<g transform="scale(${s})"><path d="M-26 0q-18-16-36 0t-36 0-36 0" fill="none" stroke="${DAD[0]}" stroke-width="7" stroke-linecap="round"/><ellipse rx="34" ry="23" fill="#dcebf8" stroke="${DAD[0]}" stroke-width="5"/>${code ? at(2, 0, beads(code, DAD, 11), 0.9) : ""}</g>`;
const eggCell = (inside: string, r = 92): string =>
	`<circle r="${r + 12}" fill="#fbe3d6"/><circle r="${r}" fill="#f7cdbd" stroke="#d98a76" stroke-width="5"/>${inside}`;
export const meeting: Picture = {
	label: "Links schwimmen Spermien, rechts liegt die viel größere Eizelle; jede Keimzelle trägt eine Reihe bunter Perlen",
	art: `<defs><radialGradient id="warm"><stop stop-color="#fdeee4"/><stop offset="1" stop-color="#f3d3c6"/></radialGradient></defs><rect width="800" height="400" fill="url(#warm)"/>
	${when("0 1 2 3", at(560, 206, eggCell("")))}
	${when("0 1", at(560, 206, beads("1010", MUM, 26)))}
	${move("0:150,120 1:360,110 3:300,60", sperm("1001", 0.9))}${move("0:130,300 1:366,316 3:270,290", sperm("0110", 0.9))}
	${when("0 1 2", move("0:180,206 1:410,206 2:476,206", sperm("0100", 1.25)))}
	${when("2", `${at(576, 206, beads("1010", MUM, 26))}`)}
	${when("3", `${at(560, 188, beads("0100", DAD, 26))}${at(560, 222, beads("1010", MUM, 26))}<circle cx="560" cy="206" r="112" fill="none" stroke="#e0912c" stroke-width="7"/>`)}
	${when("4", [[340, 160], [460, 160], [340, 268], [460, 268]].map(([x, y]) => at(x, y, `<circle r="58" fill="#f7cdbd" stroke="#d98a76" stroke-width="5"/>${at(0, -14, beads("0100", DAD, 15))}${at(0, 14, beads("1010", MUM, 15))}`)).join(""))}
	${when("0", `${label(170, 44, "Spermien", PAPER, BLUE)}${label(560, 44, "Eizelle", PAPER, RED)}`)}${when("3", label(400, 367, "befruchtete Eizelle", PAPER, INK))}${when("4", label(400, 367, "Aus einer Zelle werden viele.", PAPER, INK, 38))}`,
};
const FATHER = ["0100", "1101", "0011"];
const MOTHER = ["1010", "0110", "1000"];
const child = (f: string, m: string): string =>
	`<circle r="60" fill="#fff6dc" stroke="#e0912c" stroke-width="6"/>${at(0, -17, beads(f, DAD, 18))}${at(0, 17, beads(m, MUM, 18))}`;
export const siblings: Picture = {
	label: "Drei Spermien und drei Eizellen mit verschiedenen Perlenreihen; eines von jeder Sorte bildet zusammen ein Kind",
	art: `<rect width="800" height="400" fill="#f7ecd9"/>${text("Lea", 38, INK, 'x="90" y="36"')}${at(90, 126, child(FATHER[0], MOTHER[0]))}${text("Tom", 38, INK, 'x="90" y="236"')}${at(90, 322, child(FATHER[1], MOTHER[2]))}
	${FATHER.map((code, i) => `${at(318, 92 + i * 108, sperm(code, 1.12))}${when(`v${i}`, `<rect x="190" y="${46 + i * 108}" width="176" height="92" rx="22" fill="none" stroke="#e2552a" stroke-width="7"/>`)}`).join("")}
	${MOTHER.map((code, i) => `${at(452, 92 + i * 108, eggCell(beads(code, MUM, 14), 40))}${when(`m${i}`, `<rect x="394" y="${34 + i * 108}" width="116" height="116" rx="26" fill="none" stroke="#e2552a" stroke-width="7"/>`)}`).join("")}
	${arrow(526, 200, 566, 200, "#5b4a2c", 7)}${at(682, 200, `<circle r="98" fill="#fff6dc" stroke="#e0912c" stroke-width="8"/>${FATHER.map((code, i) => when(`v${i}`, at(0, -22, beads(code, DAD, 32)))).join("")}${MOTHER.map((code, i) => when(`m${i}`, at(0, 22, beads(code, MUM, 32)))).join("")}`)}${text("Kind", 38, INK, 'x="682" y="338"')}`,
};
export const twoWays: Picture = {
	label: "Oben schwimmt ein Spermium zur Eizelle, unten wächst ein Pollenschlauch zur Eizelle in der Samenanlage",
	art: `<rect width="800" height="200" fill="#fbe9df"/><rect y="200" width="800" height="200" fill="#e3efd6"/>${label(122, 40, "Mensch", PAPER, RED)}${label(182, 240, "Samenpflanze", PAPER, GREEN)}
	${at(240, 128, sperm("0100", 1.05))}${arrow(300, 128, 520, 128, BLUE, 7)}${at(632, 104, eggCell(beads("1010", MUM, 18), 58))}
	<circle cx="200" cy="330" r="34" fill="#f2c632" stroke="#b07a14" stroke-width="5"/><path d="M232 332C330 366 440 292 566 318" fill="none" stroke="#e0b52c" stroke-width="22" stroke-linecap="round"/><path d="M232 332C330 366 440 292 566 318" fill="none" stroke="#fbe9a4" stroke-width="10" stroke-linecap="round"/><ellipse cx="500" cy="312" rx="13" ry="9" fill="${DAD[0]}"/><ellipse cx="462" cy="312" rx="13" ry="9" fill="${DAD[0]}"/><ellipse cx="632" cy="306" rx="76" ry="58" fill="#cfe3a4" stroke="#6b9a44" stroke-width="5"/>${at(622, 312, eggCell(beads("1010", MUM, 9), 27))}`,
};

/* ---------- 3 everyone has an own timetable ---------- */
const AGES = [9, 11, 13, 15, 17];
const LIA = [134, 146, 159, 165, 166];
const NOAH = [135, 143, 154, 170, 179];
const footY = 372;
const tall = (cm: number): number => (cm * 1.62) / 200;
export const growing: Picture = {
	label: "Zwei erfundene Jugendliche, Lia und Noah, wachsen neben einer Messlatte; über ihnen steht ihr Alter",
	art: `${indoor("#dfe9f4", "#c8a274", "#97683f")}<rect x="374" y="${footY - 190 * 1.62}" width="52" height="${190 * 1.62}" fill="#f2c14a" stroke="#a87b1c" stroke-width="3"/>${[60, 80, 100, 120, 140, 160, 180].map((cm) => `<path d="M374 ${footY - cm * 1.62}h${cm % 40 ? 16 : 28}" stroke="#6b4c10" stroke-width="4"/>`).join("")}
	${AGES.map((age, i) => when(String(i), `${at(250, footY, figure("lia", { mood: i === 2 ? "worried" : i === 1 ? "think" : "happy" }), tall(LIA[i]))}${at(550, footY, `${figure("noah", { mood: i === 2 ? "wow" : i === 3 ? "think" : "happy" })}${i === 4 ? '<path d="M-20-150C-18-130-8-126 0-126S18-130 20-150C14-140 8-143 0-143S-14-140-20-150Z" fill="#6b4a2c" opacity=".75"/>' : ""}`, tall(NOAH[i]))}<path d="M280 ${footY - LIA[i] * 1.62}H374" stroke="${BLUE}" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/><path d="M426 ${footY - NOAH[i] * 1.62}H520" stroke="${GREEN}" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>${label(400, 36, `${age} Jahre`)}${label(120, 330, `${LIA[i]} cm`, PAPER, BLUE)}${label(690, 330, `${NOAH[i]} cm`, PAPER, GREEN)}`)).join("")}
	${when("1", at(130, 90, thought(120, 84, 86, 70, at(0, 2, cloud("#b9c4d6"), 0.72))))}${when("2", `${at(120, 90, thought(120, 84, 92, 66, heart(1.25)))}${speech(670, 100, "Hal-LO!", -80, 70, PAPER, 40)}`)}${when("3", at(680, 90, thought(120, 84, -86, 60, text("?", 58))))}${when("4", speech(674, 100, "Hallo.", -76, 56, PAPER, 46))}`,
};

/* ---------- 4 the ways of the germ cells, as a wall chart ---------- */
const WOMB = "#f0a9a0";
const TUBE = "#e8b7c6";
const chart = (inside: string): string =>
	`<rect width="800" height="400" fill="#e6e0f0"/><rect x="26" y="16" width="748" height="368" rx="14" fill="${PAPER}" stroke="#8a6238" stroke-width="7"/>${inside}`;
const eggDot = (r = 13): string =>
	`<circle r="${r}" fill="#f7cdbd" stroke="#c2503f" stroke-width="5"/>`;
const femaleOrgans = `<g fill="none" stroke-linecap="round"><path d="M352 128C300 74 216 78 168 134" stroke="#c98aa0" stroke-width="30"/><path d="M448 128C500 74 584 78 632 134" stroke="#c98aa0" stroke-width="30"/><path d="M352 128C300 74 216 78 168 134" stroke="${TUBE}" stroke-width="20"/><path d="M448 128C500 74 584 78 632 134" stroke="${TUBE}" stroke-width="20"/><path d="M168 134l-22 20M168 134l-4 30M168 134l16 26M632 134l22 20M632 134l4 30M632 134l-16 26" stroke="#c98aa0" stroke-width="9"/></g>
	<path d="M370 268V352M430 268V352" stroke="#c98aa0" stroke-width="13" stroke-linecap="round"/><path d="M376 272H424V350H376Z" fill="#f7dfe0"/>
	<path d="M330 122C356 96 444 96 470 122 478 180 446 226 428 276H372C354 226 322 180 330 122Z" fill="${WOMB}" stroke="#b9675c" stroke-width="6"/><path d="M362 146C384 134 416 134 438 146 436 184 416 220 408 262H392C384 220 364 184 362 146Z" fill="#f9dcd6" stroke="#d2423a" stroke-width="7"/>
	<ellipse cx="206" cy="196" rx="42" ry="28" fill="#f4e3c0" stroke="#b9905a" stroke-width="5"/><ellipse cx="594" cy="196" rx="42" ry="28" fill="#f4e3c0" stroke="#b9905a" stroke-width="5"/><g fill="#e5c58f"><circle cx="190" cy="196" r="8"/><circle cx="212" cy="206" r="7"/><circle cx="222" cy="186" r="6"/><circle cx="610" cy="204" r="7"/></g>`;
export const eggWay: Picture = {
	label: "Schautafel der inneren weiblichen Fortpflanzungsorgane: in der Mitte die Gebärmutter, links und rechts Eileiter und Eierstöcke, unten die Vagina",
	art: chart(`${femaleOrgans}
	${when("1", at(584, 192, eggDot(16)))}${when("2", at(560, 98, eggDot(14)))}
	${when("3", `${at(548, 94, eggDot(16))}${[[500, 92, 0], [524, 128, -50], [508, 66, 30]].map(([x, y, turn]) => at(x, y, sperm("", 0.3), 1, turn)).join("")}<circle cx="548" cy="94" r="28" fill="none" stroke="#e0912c" stroke-width="6"/>`)}
	${when("4", at(420, 160, '<g fill="#f7cdbd" stroke="#c2503f" stroke-width="3"><circle cx="-7" cy="-6" r="9"/><circle cx="7" cy="-6" r="9"/><circle cx="-7" cy="7" r="9"/><circle cx="7" cy="7" r="9"/></g>'))}
	${when("1", label(640, 270, "Eierstock", PAPER, BROWN))}${when("2 3", label(668, 56, "Eileiter", PAPER, "#8a3f60"))}${when("4", label(580, 330, "Gebärmutter", PAPER, RED))}`),
};
const maleOrgans = `<path d="M400 178V356" stroke="#d9b36a" stroke-width="20" stroke-linecap="round"/><path d="M400 178V356" stroke="#fbeec4" stroke-width="10" stroke-linecap="round"/>
	<ellipse cx="400" cy="98" rx="66" ry="46" fill="#f7e6a8" stroke="#c9a02c" stroke-width="5"/>
	<g fill="none" stroke="#3f7fae" stroke-width="13" stroke-linecap="round"><path d="M270 262C214 220 216 96 296 82S360 150 384 176"/><path d="M530 262C586 220 584 96 504 82S440 150 416 176"/></g>
	<path d="M358 160C370 142 430 142 442 160 446 194 424 208 400 208S354 194 358 160Z" fill="#c9b4dc" stroke="#7a5a9a" stroke-width="5"/>
	<path d="M250 252C232 292 246 338 276 346M550 252C568 292 554 338 524 346" fill="none" stroke="#5fae9a" stroke-width="22" stroke-linecap="round"/><ellipse cx="292" cy="302" rx="36" ry="46" fill="#a9cbe8" stroke="#3f6b9a" stroke-width="5"/><ellipse cx="508" cy="302" rx="36" ry="46" fill="#a9cbe8" stroke="#3f6b9a" stroke-width="5"/>`;
const pin = (x: number, y: number, n: number): string =>
	at(x, y, `<circle r="23" fill="#e2552a"/>${text(String(n), 36, "#fff")}`);
export const spermWay: Picture = {
	label: "Schautafel der männlichen Fortpflanzungsorgane mit Nummern: 1 Hoden, 2 Nebenhoden, 3 Samenleiter, 4 Drüsen, 5 Harnröhre; oben die Harnblase",
	art: chart(`${maleOrgans}${pin(292, 302, 1)}${pin(238, 316, 2)}${pin(222, 172, 3)}${pin(400, 176, 4)}${pin(400, 318, 5)}${label(640, 60, "Harnblase", PAPER, BROWN, 36)}<path d="M536 66L468 88" stroke="${INK}" stroke-width="4"/>${""}`),
};

/* ---------- 5 what protects from what ---------- */
const badge = (x: number, words: string): string =>
	`<rect x="${x - 180}" y="262" width="360" height="118" rx="16" fill="${PAPER}" stroke="#cfc3a8" stroke-width="4"/>${text(words, 38, INK, `x="${x}" y="294"`)}`;
const verdict = (x: number, words: string, colour: string): string =>
	text(words, 36, colour, `x="${x}" y="346"`);
const swimmers = [[0, 0], [-60, -46], [-70, 44]]
	.map(([x, y]) => at(x, y, sperm("", 0.72)))
	.join("");
export const shields: Picture = {
	label: "Oben der Weg der Spermien zur Eizelle, unten zwei Schilder: Schwangerschaft und Infektionen",
	art: `<rect width="800" height="400" fill="#ece3f3"/><path d="M60 130H740" stroke="#d9c6e6" stroke-width="150" stroke-linecap="round"/>
	${move("0:200,130 1:250,130 2:470,130 3:500,130", swimmers)}
	${when("0 1", at(650, 130, eggCell("", 46)))}${when("3", `${at(610, 130, eggCell("", 46))}<circle cx="610" cy="130" r="72" fill="none" stroke="#e0912c" stroke-width="7"/>`)}${when("2", '<circle cx="650" cy="130" r="54" fill="none" stroke="#a98fbf" stroke-width="6" stroke-dasharray="10 12"/>')}
	${when("1", '<path d="M330 62V198" stroke="#2f6db5" stroke-width="20" stroke-linecap="round"/><path d="M330 62V198" stroke="#a9d0f0" stroke-width="8" stroke-linecap="round"/>')}
	${badge(204, "Schwangerschaft")}${badge(596, "Infektionen")}
	${when("0", `${verdict(204, "?", INK)}${verdict(596, "?", INK)}`)}${when("1", `${verdict(204, "unwahrscheinlich", GREEN)}${verdict(596, "Risiko sinkt", GREEN)}`)}${when("2", `${verdict(204, "unwahrscheinlich", GREEN)}${verdict(596, "kein Schutz", RED)}`)}${when("3", `${verdict(204, "ist möglich", RED)}${verdict(596, "kein Schutz", RED)}`)}`,
};
export const consent: Picture = {
	label: "Lia hebt die Hand und sagt: Nein, heute nicht. Noah bleibt mit Abstand stehen und sagt: Okay, klar.",
	art: `${outdoor()}${at(230, 376, figure("lia", { right: [48, -110, 52, -146] }), 1.25)}${at(590, 376, figure("noah"), 1.25)}${speech(232, 62, "Heute keine Umarmung.", 0, 70, PAPER, 36)}${speech(630, 62, "Okay, klar.", -20, 70, PAPER, 38)}${at(410, 250, tick("#2f9a4c", 2))}`,
};
