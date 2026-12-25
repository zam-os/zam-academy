// Growing up, drawn as sober diagrams: the inner organs, the cycle, egg cell
// and sperm cell, what changes in puberty, and the right to say no.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { arrow, cross, heart, indoor, text, tick } from "./props";

const card = "#fffdf6";
const PAPER = '<rect width="800" height="400" fill="#f3f1ea"/>';
const WALL = 'fill="#f6cfc6" stroke="#b5544a" stroke-width="6" stroke-linejoin="round"';
const line = (d: string): string => `<path d="${d}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;

/* ---------- 1 where cells ripen and which way they take ---------- */
const TUBES = "M330 96C286 70 236 70 214 112M470 96C514 70 564 70 586 112";
/** The inner organs from the front; lining is the thickness of the inside. */
const womb = (lining: number): string =>
	`<path d="${TUBES}" fill="none" stroke="#b5544a" stroke-width="27" stroke-linecap="round"/><path d="${TUBES}" fill="none" stroke="#f6cfc6" stroke-width="16" stroke-linecap="round"/><path d="M322 84Q400 58 478 84L452 224Q400 266 348 224Z" ${WALL}/><path d="M374 238V340H426V238" ${WALL}/><path d="M356 108Q400 96 444 108L426 206Q400 224 374 206Z" fill="#fff6f2" stroke="#d9584e" stroke-width="${lining}" stroke-linejoin="round"/>
	<ellipse cx="222" cy="150" rx="38" ry="25" fill="#f3d3a5" stroke="#a87b3c" stroke-width="5"/><ellipse cx="578" cy="150" rx="38" ry="25" fill="#f3d3a5" stroke="#a87b3c" stroke-width="5"/><g fill="#fff3c4" stroke="#c9a227" stroke-width="3"><circle cx="206" cy="146" r="7"/><circle cx="226" cy="158" r="7"/><circle cx="238" cy="143" r="7"/><circle cx="562" cy="146" r="7"/><circle cx="582" cy="158" r="7"/><circle cx="594" cy="143" r="7"/></g>`;
const ring = (id: string, art: string): string => when(id, `<g fill="none" stroke="#f0912c" stroke-width="7">${art}</g>`);
export const organs: Picture = {
	label: "Schema der inneren weiblichen Geschlechtsorgane von vorn: Mitte ein Hohlorgan, links und rechts je ein Rohr und ein ovales Organ",
	art: `${PAPER}${womb(9)}
	${ring("eier", '<ellipse cx="222" cy="150" rx="48" ry="35"/><ellipse cx="578" cy="150" rx="48" ry="35"/>')}${ring("leiter", '<path d="M318 70C280 42 220 48 196 96M482 70C520 42 580 48 604 96"/>')}${ring("mutter", '<path d="M308 74Q400 42 492 74L464 232Q400 280 336 232Z"/>')}${ring("scheide", '<rect x="362" y="262" width="76" height="90" rx="14"/>')}
	${when("eier", `${line("M204 172L160 240")}${label(130, 262, "Eierstock", card, BROWN, 38)}`, "drop-in")}${when("leiter", `${line("M214 84L150 50")}${label(112, 40, "Eileiter", card, RED, 38)}`, "drop-in")}${when("mutter", `${line("M456 206L560 250")}${label(650, 262, "Gebärmutter", card, RED, 38)}`, "drop-in")}${when("scheide", `${line("M428 310L550 340")}${label(640, 346, "Scheide", card, RED, 38)}`, "drop-in")}`,
};
const STOPS: [name: string, x: number, y: number, colour: string][] = [["Hoden", 104, 270, "#3f78b8"], ["Nebenhoden", 268, 130, "#7a57a6"], ["Spermienleiter", 446, 270, "#b0641c"], ["Drüsen", 590, 130, "#2f7f4a"], ["Harn-Spermien-Röhre", 590, 344, "#b8433c"]];
const swimmer = '<ellipse rx="13" ry="9" fill="#7a57a6" stroke="#fff" stroke-width="3"/><path d="M-12 0Q-24-10-34 0T-58 0" fill="none" stroke="#7a57a6" stroke-width="5" stroke-linecap="round"/>';
const LINE = [[104, 200], [268, 200], [432, 200], [590, 200], [724, 200]];
export const route: Picture = {
	label: "Eine Strecke mit fünf Stationen wie auf einem Fahrplan: der Weg der Spermienzellen im männlichen Körper",
	art: `${PAPER}<path d="M104 200H764" stroke="#8a9aa8" stroke-width="16" stroke-linecap="round"/><path d="M756 176L786 200 756 224" fill="none" stroke="#8a9aa8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
	${LINE.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="29" fill="#fffdf6" stroke="${STOPS[i][3]}" stroke-width="10"/>${at(x, y, text(String(i + 1), 38, INK))}`).join("")}
	${STOPS.map(([name, x, y, colour]) => label(x, y, name, card, colour, 36)).join("")}
	${at(196, 172, swimmer, 0.8)}${at(746, 150, swimmer)}`,
};

/* ---------- 2 the cycle ---------- */
const ARC = (from: number, to: number, r = 116): string => { const p = (d: number): string => { const a = (d / 28) * Math.PI * 2 - Math.PI / 2; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }; return `M${p(from)}A${r} ${r} 0 ${to - from > 14 ? 1 : 0} 1 ${p(to)}`; };
const DAYS = [2, 9, 14, 22, 28];
const spotOn = (d: number): string => { const a = (d / 28) * Math.PI * 2 - Math.PI / 2; return `${(180 + Math.cos(a) * 116).toFixed(1)},${(196 + Math.sin(a) * 116).toFixed(1)}`; };
const LINING = [5, 12, 18, 24, 7];
const egg = '<circle r="15" fill="#fff3c4" stroke="#c9a227" stroke-width="5"/><circle r="5" fill="#b39ddb"/>';
export const cycle: Picture = {
	label: "Links ein Ring mit 28 Tagen und einem Zeiger, rechts die Gebärmutter als Schema, deren Schleimhaut dicker und wieder dünner wird",
	art: `${PAPER}${at(180, 196, `<g fill="none" stroke-width="30"><path d="${ARC(0, 5)}" stroke="#c9443e"/><path d="${ARC(5, 13)}" stroke="#f2a08a"/><path d="${ARC(13, 15)}" stroke="#f2c14a"/><path d="${ARC(15, 27.99)}" stroke="#e8b6c8"/></g>`)}
	${DAYS.map((d, i) => when(String(i), at(180, 190, `${text(i === 4 ? "wieder" : "Tag", 38, BROWN)}${at(0, 48, text(i === 4 ? "Tag 1" : `${i === 0 ? 1 : d}`, i === 4 ? 46 : 60, INK))}`))).join("")}
	${move(DAYS.map((d, i) => `${i}:${spotOn(d)}`).join(" "), '<circle r="24" fill="#fffdf6" stroke="#33415c" stroke-width="8"/>')}
	<g transform="translate(196 6) scale(.92)">${LINING.map((w, i) => when(String(i), womb(w))).join("")}${when("0 4", '<path d="M400 246V322" stroke="#c9443e" stroke-width="11" stroke-dasharray="3 17" stroke-linecap="round"/>')}${move("0:226,152,0.8 1:226,152,1 2:236,84,1 3:330,104,1 4:226,152,0.8", when("1 2 3", egg))}</g>
	${["Menstruation", "Schleimhaut wächst", "Eisprung", "keine Befruchtung", "Menstruation"].map((word, i) => when(String(i), label(564, 366, word, card, [RED, BROWN, BROWN, INK, RED][i], 38), "drop-in")).join("")}`,
};
const sperm = (turn: number, s = 1): string => `<g transform="rotate(${turn}) scale(${s})"><ellipse rx="19" ry="13" fill="#7a57a6"/><circle cx="4" r="6" fill="#fff" opacity=".7"/><path d="M-18 0Q-38-16-56 0T-94 0 -132 0" fill="none" stroke="#7a57a6" stroke-width="6" stroke-linecap="round"/></g>`;
export const gametes: Picture = {
	label: "Unter dem Mikroskop: eine große runde Eizelle mit Zellkern und eine viel kleinere, längliche Spermienzelle mit Schwanz",
	art: `<rect width="800" height="400" fill="#e6edf4"/><circle cx="470" cy="200" r="136" fill="#fff3c4" stroke="#c9a227" stroke-width="9"/><circle cx="470" cy="200" r="122" fill="none" stroke="#e8d48a" stroke-width="5"/>
	${when("0", `<circle cx="490" cy="200" r="36" fill="#a68ad0"/>${at(196, 200, sperm(0))}${label(164, 126, "Spermienzelle", card, "#5b2a86", 38)}${label(662, 42, "Eizelle", card, BROWN, 38)}`)}
	${when("1", `<circle cx="444" cy="200" r="28" fill="#7a57a6"/><circle cx="496" cy="200" r="34" fill="#a68ad0"/>${arrow(392, 200, 412, 200, "#5b2a86", 7)}${label(176, 200, "Zellkerne", card, "#5b2a86", 38)}${line("M284 200H376")}`)}`,
};

/* ---------- 3 what changes ---------- */
const blob = (x: number, y: number, art: string): string => at(x, y, `<circle r="50" fill="#fffdf6" stroke="#33415c" stroke-width="5"/>${art}`);
export const teens: Picture = {
	label: "Romy und Malik, daneben Zeichen für Größe, Stimme, Haut, Gefühle und Haare",
	art: `${indoor("#eaf0e4", "#c9b48c", "#a08a60")}${at(312, 392, figure("romy", { coat: undefined }), 1.72)}${at(490, 392, figure("malik", {}), 1.72)}
	${blob(74, 78, `<path d="M-12 32V-32M-12-32H6M-12-16H0M-12 0H6M-12 16H0M-12 32H6" stroke="${BROWN}" stroke-width="6" stroke-linecap="round"/>${arrow(24, 26, 24, -26, GREEN, 7)}`)}${blob(74, 252, '<path d="M-20 14V-24L20-32V6" fill="none" stroke="#3f5fa0" stroke-width="7"/><ellipse cx="-28" cy="16" rx="11" ry="9" fill="#3f5fa0"/><ellipse cx="12" cy="8" rx="11" ry="9" fill="#3f5fa0"/>')}
	${blob(726, 78, '<path d="M0-28C-16-6-22 4-22 14A22 22 0 0 0 22 14C22 4 16-6 0-28Z" fill="#7cc4e8" stroke="#3f8fb0" stroke-width="5"/>')}${blob(726, 252, heart(1.35))}
	${when("groesse", label(108, 160, "Wachstum", card, GREEN, 36), "drop-in")}${when("stimme", label(100, 334, "Stimme", card, BLUE, 36), "drop-in")}${when("haut", label(720, 160, "Haut", card, BLUE, 36), "drop-in")}${when("gefuehl", label(700, 334, "Gefühle", card, RED, 36), "drop-in")}`,
};
const KIDS: [string, string, string][] = [["mia", "Mia", "#c2407a"], ["romy", "Romy", "#2f7f6a"], ["tim", "Tim", "#3f8fb0"]];
/** Each child starts at an age of its own; the slider moves the present. */
export const AGES = [9, 11, 13, 15];
const STARTS = [10, 12, 14];
export const starts: Picture = {
	label: "Drei Kinder und drei Balken auf einer Altersleiste von 9 bis 15 Jahren; jeder Balken beginnt an einer anderen Stelle",
	art: `<rect width="800" height="400" fill="#eef3ea"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${200 + i * 88} 30V336" stroke="#c5d3bd" stroke-width="4"/>${at(200 + i * 88, 378, text(String(9 + i), 40, INK))}`).join("")}
	${KIDS.map(([who, , colour], k) => `${at(92, 128 + k * 104, figure(who as "mia", {}), 0.62)}${AGES.map((age, i) => (age > STARTS[k] || (age === STARTS[k])) ? when(String(i), `<path d="M${200 + (STARTS[k] - 9) * 88} ${84 + k * 104}H${Math.max(200 + (age - 9) * 88, 206 + (STARTS[k] - 9) * 88)}" stroke="${colour}" stroke-width="30" stroke-linecap="round"/>`) : "").join("")}`).join("")}
	${move(AGES.map((age, i) => `${i}:${200 + (age - 9) * 88},30`).join(" "), '<path d="M0 0V306" stroke="#d2423a" stroke-width="6"/><circle r="15" fill="#d2423a"/>')}${at(60, 380, text("Alter", 36, BROWN))}`,
};
const shower = '<path d="M-30 46V-40Q-30-58-10-58H12V-44" fill="none" stroke="#7d8a94" stroke-width="8" stroke-linecap="round"/><path d="M-12-42H36L28-28H-4Z" fill="#7d8a94"/><path d="M-2-16V6M12-16V20M26-16V6M-2 18V40M26 18V40" stroke="#4a9fd0" stroke-width="7" stroke-linecap="round"/>';
const shirt = '<path d="M-22-46L-56-24-42 2-28-8V48H28V-8L42 2 56-24 22-46Q0-26-22-46Z" fill="#8fc7a0" stroke="#4f8a62" stroke-width="5" stroke-linejoin="round"/>';
const deo = '<rect x="-22" y="-24" width="44" height="72" rx="9" fill="#a9c4e8" stroke="#4f72a8" stroke-width="5"/><path d="M-18-26Q0-58 18-26Z" fill="#fffdf6" stroke="#4f72a8" stroke-width="5"/>';
const packet = '<rect x="-46" y="-36" width="92" height="76" rx="12" fill="#f3b6cc" stroke="#b8507e" stroke-width="5"/><path d="M-46-10H46" stroke="#b8507e" stroke-width="5"/><circle cy="14" r="11" fill="#fffdf6"/>';
export const care: Picture = {
	label: "Vier Felder: Dusche, frisches Hemd, Deo und eine Packung Binden",
	art: `<rect width="800" height="400" fill="#eef4f7"/><path d="M200 0V400M400 0V400M600 0V400" stroke="#fff" stroke-width="12"/>${[shower, shirt, deo, packet].map((art, i) => at(100 + i * 200, 170, art, 1.45)).join("")}
	${["Dusche", "Wäsche", "Deo", "Binden"].map((word, i) => label(100 + i * 200, 328, word, card, [BLUE, GREEN, BLUE, RED][i], 38)).join("")}`,
};

/* ---------- 4 near and far ---------- */
const someone = (colour: string): string => `<circle cy="-150" r="30" fill="${colour}"/><path d="M-34 0V-70Q-34-112 0-112T34-70V0Z" fill="${colour}"/>`;
/** How near each person may come so that Romy feels well: 0 far, 2 near. */
export const LIMIT = [2, 1, 0];
export const feelsGood = (who: number, near: number): boolean => near <= LIMIT[who];
export const zones: Picture = {
	label: "Romy steht in der Mitte von drei Ringen; rechts steht eine andere Person, mal weiter weg, mal näher",
	art: `<rect width="800" height="400" fill="#eef3f7"/><ellipse cx="220" cy="330" rx="410" ry="190" fill="#cfe4f2"/><ellipse cx="220" cy="340" rx="262" ry="124" fill="#cfe8cc"/><ellipse cx="220" cy="350" rx="136" ry="62" fill="#f6c9d6"/>
	${[0, 1, 2].map((w) => [0, 1, 2].map((d) => when(`w${w}+d${d}`, feelsGood(w, d) ? at(220, 372, figure("romy", { mood: "happy" }), 1.55) : at(220, 372, figure("romy", { mood: "worried", right: [50, -118, 74, -132] }), 1.55))).join("")).join("")}
	${move("d0:650,372 d1:500,372 d2:366,372", `${when("w0", at(0, 0, figure("mia", { mood: "happy" }), 1.5))}${when("w1", at(0, 0, figure("tim", {}), 1.5))}${when("w2", at(0, 0, someone("#7d8a99"), 1.65))}`)}
	${[0, 1, 2].map((w) => [0, 1, 2].map((d) => when(`w${w}+d${d}`, at(90, 80, `<circle r="42" fill="#fffdf6"/>${feelsGood(w, d) ? tick("#2f9a4c", 1.4) : cross("#d2423a", 1.4)}`))).join("")).join("")}
	${when("w0", label(620, 44, "beste Freundin", card, GREEN, 38))}${when("w1", label(620, 44, "Mitschüler", card, BLUE, 38))}${when("w2", label(620, 44, "fremde Person", card, INK, 38))}`,
};
export const help: Picture = {
	label: "Vier Schritte: ein Herz mit Ausrufezeichen, eine Hand mit Stopp, ein weggehendes Kind und ein Telefon mit der Nummer 116 111",
	art: `<rect width="800" height="400" fill="#eef3f7"/><path d="M200 0V400M400 0V400M600 0V400" stroke="#fff" stroke-width="12"/>
	${at(100, 172, `${heart(2.9)}<path d="M0-24V10M0 30v2" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`)}
	${at(300, 178, '<path d="M-34-74L34-74 74-34V34L34 74H-34L-74 34V-34Z" fill="#d2423a" stroke="#fff" stroke-width="7"/>' + at(0, 17, text("Nein!", 46, "#fff")))}
	${at(486, 262, figure("romy", { mood: "think", left: [-46, -84, -34, -62], right: [48, -88, 56, -74] }), 1.02)}${arrow(538, 200, 580, 200, GREEN, 10)}
	${at(700, 168, '<rect x="-48" y="-84" width="96" height="168" rx="16" fill="#2b2f3a"/><rect x="-39" y="-66" width="78" height="128" rx="5" fill="#dff1f8"/><path d="M-24-32Q-28 2 0 30 14 40 26 26L12 8 0 14Q-10 0-10-10L0-18-8-42Q-20-46-24-32Z" fill="#2f7f4a"/>')}
	${["ernst nehmen", "Nein sagen", "weggehen", "116 111"].map((word, i) => label([112, 300, 496, 700][i], i % 2 ? 306 : 366, word, card, [RED, RED, GREEN, BLUE][i], 36)).join("")}`,
};
export const secrets: Picture = {
	label: "Links ein Geschenk mit fröhlichem Gesicht, rechts eine dunkle Wolke über einem verschlossenen Kästchen",
	art: `<rect width="400" height="400" fill="#eaf5e4"/><rect x="400" width="400" height="400" fill="#dcdfe8"/><path d="M400 0V400" stroke="#fff" stroke-width="12"/>
	${at(200, 220, '<rect x="-72" y="-44" width="144" height="104" rx="8" fill="#e4697f"/><rect x="-82" y="-66" width="164" height="34" rx="7" fill="#c94a63"/><path d="M0-66V60" stroke="#ffe08a" stroke-width="20"/><path d="M0-66C-60-126-70-60 0-66 70-60 60-126 0-66Z" fill="none" stroke="#ffe08a" stroke-width="13"/>')}
	${at(600, 232, '<rect x="-66" y="-30" width="132" height="86" rx="10" fill="#6b7285"/><path d="M-34-30V-56A34 34 0 0 1 34-56V-30" fill="none" stroke="#6b7285" stroke-width="15"/><circle cy="8" r="13" fill="#2b2f3a"/><path d="M0 12V32" stroke="#2b2f3a" stroke-width="10" stroke-linecap="round"/>')}${at(600, 118, '<path d="M-80 26C-112 22-108-22-70-20-64-58-8-62 4-34 34-56 76-34 66-6 102-6 100 28 72 28Z" fill="#8b91a3"/>', 0.8)}
	${label(200, 60, "macht Freude", card, GREEN, 40)}${label(600, 40, "macht Angst", card, RED, 40)}${label(200, 346, "gutes Geheimnis", card, GREEN, 38)}${label(600, 346, "schlechtes", card, RED, 38)}`,
};
