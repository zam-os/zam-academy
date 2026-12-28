// Lernbereich 2, second half: how plants multiply, from the blossom to the bean.
import { blackbird } from "./fauna";
import { beads } from "./human";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { bean, bee, leaf, pot, seed } from "./nature";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, cross, dog, indoor, outdoor, pane, sun, text, tick, tree } from "./props";

const PAPER = "#fffdf6";
const CODE = ["#3f8f4a", "#b7d66a"];
const OTHER = ["#c2503f", "#f2b08f"];
const soil = (y: number): string =>
	`<path d="M0 ${y}Q200 ${y - 12} 400 ${y}T800 ${y - 4}V400H0Z" fill="#8a6240"/><g fill="#6d4a2e"><circle cx="70" cy="${y + 44}" r="9"/><circle cx="330" cy="${y + 60}" r="8"/><circle cx="560" cy="${y + 40}" r="7"/><circle cx="740" cy="${y + 62}" r="10"/></g>`;

/* ---------- 6 strawberries: seeds or runners ---------- */
const trefoil = (s = 1): string =>
	`<g transform="scale(${s})"><path d="M0 0V-46" stroke="#6fae57" stroke-width="7"/>${at(0, -40, leaf(46, 30, "#4f9a45"))}${at(-2, -40, leaf(42, 28, "#5fae4a"), 1, -72)}${at(2, -40, leaf(42, 28, "#5fae4a"), 1, 72)}</g>`;
export const berry = (s = 1): string =>
	`<g transform="scale(${s})"><path d="M0-8C-34-12-32 26 0 50 32 26 34-12 0-8Z" fill="#d2392c"/><path d="M0-6l-20-6 10-10-4-12 14 8 14-8-4 12 10 10Z" fill="#4c9a3e"/><g fill="#ffe08a"><circle cx="-12" cy="10" r="3"/><circle cx="2" cy="14" r="3"/><circle cx="13" cy="8" r="3"/><circle cx="-4" cy="28" r="3"/><circle cx="8" cy="28" r="3"/></g></g>`;
const strawberry = (s = 1, fruit = true): string =>
	`<g transform="scale(${s})">${at(-6, 0, trefoil(), 1, -44)}${at(6, 0, trefoil(), 1, 44)}${at(0, 0, trefoil(1.15))}${at(-2, 0, trefoil(0.9), 1, -16)}${fruit ? `${at(-52, -18, berry(0.56))}${at(50, -16, berry(0.52))}` : ""}</g>`;
const genes = (x: number, y: number, same: boolean): string =>
	at(x, y, beads(same ? "0110" : "1100", same ? CODE : OTHER, 26));
const mixedGenes = (x: number, y: number): string =>
	at(x, y, `${at(-30, 0, beads("01", CODE, 26))}${at(30, 0, beads("10", OTHER, 26))}`);
const glass = `<path d="M-34-84H34L28 0H-28Z" fill="#dff1f8" stroke="#8fb0bd" stroke-width="5"/><path d="M-31-54H31L28-2H-28Z" fill="#9fd0e6"/>`;
export const offspring: Picture = {
	label: "Links eine Erdbeerpflanze, rechts entsteht eine neue Pflanze: am Ausläufer, aus einem Samen oder als Steckling im Glas",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${soil(316)}
	${when("0 1 2", `${at(170, 316, strawberry(1.2))}${genes(170, 354, true)}`)}
	${when("1", `<path d="M200 306C270 236 330 250 372 312 420 240 520 240 570 310" fill="none" stroke="#c0604a" stroke-width="9" stroke-linecap="round"/>${at(372, 316, strawberry(0.62, false))}${at(590, 316, strawberry(0.9, false))}<path d="M590 318q-10 16-16 30M590 318v32M590 318q10 16 16 30M372 318q-8 12-12 22M372 318q8 12 12 22" stroke="#f1e6cf" stroke-width="5" fill="none" stroke-linecap="round"/>${genes(590, 376, true)}${label(500, 206, "Ausläufer")}`)}
	${when("2", `${at(330, 130, `<g class="flutter">${bee()}</g>`, 1.9)}${at(420, 206, berry(1.5))}${arrow(476, 236, 540, 262, "#5b4a2c", 7)}${at(620, 316, strawberry(0.7, false))}${mixedGenes(620, 354)}${label(420, 60, "aus einem Samen")}`)}
	${when("3", `${at(170, 316, `${at(0, -66, bean(150, 0, 4))}${pot(100, 74)}`)}${genes(170, 354, true)}${arrow(236, 190, 330, 220, "#5b4a2c", 7)}${at(410, 316, `${glass}${at(0, -48, bean(96, 8, 2))}<path d="M0-46q-8 14-12 26M0-46v30M0-46q8 14 12 26" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`)}${arrow(476, 250, 546, 250, "#5b4a2c", 7)}${at(640, 316, `${at(0, -66, bean(120, 0, 3))}${pot(100, 74)}`)}${genes(640, 354, true)}${label(410, 60, "Steckling")}`)}`,
};
export const patch: Picture = {
	label: "Ein Erdbeerbeet: oben die Perlenreihe der Mutterpflanze, darunter vier junge Pflanzen A bis D mit ihren Perlen. A und C gleichen der Mutter.",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${soil(290)}${text("Mutterpflanze", 38, INK, 'x="250" y="66"')}<rect x="386" y="34" width="190" height="64" rx="16" fill="${PAPER}"/>${at(481, 66, beads("0110", CODE, 36))}
	${[true, false, true, false].map((same, i) => `${at(110 + i * 194, 290, strawberry(0.92, i % 2 === 1))}<rect x="${110 + i * 194 - 74}" y="306" width="148" height="48" rx="14" fill="${PAPER}"/>${same ? genes(110 + i * 194, 330, true) : mixedGenes(110 + i * 194, 330)}${text("ABCD"[i], 46, INK, `x="${110 + i * 194}" y="152"`)}`).join("")}`,
};

/* ---------- 7 inside a cherry blossom ---------- */
const petal = (x: number, y: number, turn: number, s = 1): string =>
	at(x, y, '<path d="M0 0C-46-26-66-112-26-164-14-178-5-172 0-162 5-172 14-178 26-164 66-112 46-26 0 0Z" fill="#fff" stroke="#e8bccb" stroke-width="4"/><path d="M0-16V-126M-9-24Q-24-70-20-112M9-24Q24-70 20-112" fill="none" stroke="#f6dbe4" stroke-width="4"/>', s, turn);
const stamen = (x: number, y: number, tx: number, ty: number): string =>
	`<path d="M${x} ${y}Q${(x + tx) / 2} ${(y + ty) / 2 - 18} ${tx} ${ty}" fill="none" stroke="#efe3b0" stroke-width="8" stroke-linecap="round"/><ellipse cx="${tx}" cy="${ty}" rx="16" ry="12" fill="#f2b632" stroke="#b07a14" stroke-width="3"/>`;
const GRAIN = `<circle r="8" fill="#f7d154" stroke="#b07a14" stroke-width="3"/>`;
/** Stigma, style and ovary, cut open; the ovary stands on the origin. */
const pistil = (inside = ""): string =>
	`<path d="M-9-60V-196H9V-60Z" fill="#c3dd97" stroke="#5c8c3f" stroke-width="4"/><path d="M-32-200C-34-226 34-226 32-200 26-184-26-184-32-200Z" fill="#dfe98a" stroke="#5c8c3f" stroke-width="4"/><path d="M0-78C-52-78-58 0 0 0 58 0 52-78 0-78Z" fill="#a9cf7f" stroke="#4d7f35" stroke-width="5"/><ellipse cy="-36" rx="25" ry="23" fill="#f6f0d2" stroke="#8a9a4a" stroke-width="4"/>${inside}`;
const egg = '<circle cy="-32" r="9" fill="#d9695a" stroke="#fff" stroke-width="3"/>';
const cup = '<path d="M-60-54C-60 6-28 30 0 30S60 6 60-54C46-60 42-52 38-40 34 0 18 10 0 10S-34 0-38-40C-42-52-46-60-60-54Z" fill="#8fbf6c" stroke="#5c8c3f" stroke-width="4"/>';
const sepals = '<path d="M-52-32C-96-28-122-4-132 26-96 26-62 10-44-10ZM52-32C96-28 122-4 132 26 96 26 62 10 44-10Z" fill="#6ea553" stroke="#477d33" stroke-width="4"/>';
const PIN = (x1: number, y1: number, x2: number, y2: number): string =>
	`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="4"/>`;
export const cherryCut: Picture = {
	label: "Eine aufgeschnittene Kirschblüte: außen grüne Kelchblätter, weiße Kronblätter, Staubblätter mit gelben Staubbeuteln und in der Mitte der Stempel",
	art: `<rect width="800" height="400" fill="#d3e8d6"/><path d="M400 400V346" stroke="#7fae5c" stroke-width="16"/>
	${petal(352, 292, -74, 1.12)}${petal(448, 292, 74, 1.12)}${petal(366, 276, -38, 1.18)}${petal(434, 276, 38, 1.18)}${at(400, 330, sepals)}${at(400, 330, cup)}
	${stamen(352, 280, 268, 160)}${stamen(358, 276, 312, 116)}${stamen(448, 280, 532, 160)}${stamen(442, 276, 488, 116)}${at(400, 322, pistil(egg))}
	${when("kelch", `${PIN(150, 356, 290, 348)}${label(124, 356, "Kelchblatt", PAPER, GREEN, 36)}`)}
	${when("krone", `${PIN(120, 120, 220, 230)}${label(118, 104, "Kronblatt", PAPER, "#a13a6a", 36)}`)}
	${when("beutel", `${PIN(624, 80, 502, 114)}${label(654, 62, "Staubbeutel", PAPER, BROWN, 36)}`)}
	${when("narbe", `${PIN(400, 60, 400, 100)}${label(400, 38, "Narbe", PAPER, GREEN, 36)}`)}
	${when("knoten", `${PIN(560, 356, 446, 300)}${label(648, 356, "Fruchtknoten", PAPER, GREEN, 36)}`)}`,
};
const tube = (grown: boolean): string =>
	`${at(0, -218, GRAIN)}${grown ? '<path d="M0-212C4-170-4-120 0-46" fill="none" stroke="#f2c632" stroke-width="7" stroke-linecap="round"/>' : ""}`;
const cherry = (r = 60): string =>
	`<path d="M0-${r}C6-${r + 60} 30-${r + 90} 60-${r + 110}" fill="none" stroke="#6f9f4a" stroke-width="8" stroke-linecap="round"/><circle r="${r}" fill="#c22a3a"/><circle r="${r * 0.42}" cy="4" fill="#d9b88a" stroke="#8a5a34" stroke-width="4"/><ellipse cx="${-r * 0.45}" cy="${-r * 0.45}" rx="${r * 0.16}" ry="${r * 0.24}" fill="#fff" opacity=".5" transform="rotate(30)"/>`;
const STAGES = ["offen", "bestäubt", "Pollenschlauch", "befruchtet", "reif"];
export const ripening: Picture = {
	label: "Die Mitte der Kirschblüte groß: Narbe, Griffel und Fruchtknoten; je nach Schritt mit Pollen, Schlauch oder als reife Kirsche",
	art: `<rect width="800" height="400" fill="#d3e8d6"/>
	${when("s0 s1 s2 s3", `${petal(330, 330, -56, 1.3)}${petal(470, 330, 56, 1.3)}<g transform="translate(400 372) scale(1.36)">${cup}${pistil("")}${when("s0 s1 s2", egg)}${when("s1", tube(false))}${when("s2 s3", tube(true))}${when("s2", '<circle cx="1" cy="-66" r="5.500" fill="#2f6db5"/><circle cx="0" cy="-82" r="5.500" fill="#2f6db5"/>')}${when("s3", '<circle cy="-32" r="13" fill="#7446a8" stroke="#ffe08a" stroke-width="5"/>')}</g>`)}
	${when("s4", `<path d="M200 60Q400 20 640 70" fill="none" stroke="#7d5638" stroke-width="18" stroke-linecap="round"/>${at(250, 60, leaf(90, 40), 1, 150)}${at(560, 56, leaf(90, 40), 1, 200)}${at(380, 232, cherry(92))}`)}
	${STAGES.map((words, i) => when(`s${i}`, label(630, 356, words, PAPER, INK, 36))).join("")}`,
};

/* ---------- 8 from the bee to the cherry ---------- */
export const beeVisit: Picture = {
	label: "Eine Biene mit gelbem Pollen fliegt zu einer aufgeschnittenen Kirschblüte; man sieht Narbe, Griffel und Fruchtknoten",
	art: `<rect width="800" height="400" fill="#bfe1ee"/><path d="M0 60Q140 96 230 60" fill="none" stroke="#7d5638" stroke-width="16" stroke-linecap="round"/>${at(120, 84, `<g transform="scale(.42)">${petal(0, 0, 120)}${petal(0, 0, 160)}${petal(0, 0, 200)}${petal(0, 0, 240)}${stamen(0, 0, -30, 70)}${stamen(0, 0, 10, 80)}${stamen(0, 0, 40, 66)}</g>`)}
	${when("0 1 2 3", `${petal(500, 340, -62, 1.2)}${petal(620, 340, 62, 1.2)}<g transform="translate(560 376) scale(1.3)">${cup}${pistil("")}${when("0 1 2", egg)}${when("1", tube(false))}${when("2 3", tube(true))}${when("2", '<circle cx="1" cy="-66" r="5.500" fill="#2f6db5"/><circle cx="0" cy="-82" r="5.500" fill="#2f6db5"/>')}${when("3", '<circle cy="-32" r="13" fill="#7446a8" stroke="#ffe08a" stroke-width="5"/>')}</g>`)}
	${when("4", `<path d="M420 40Q600 4 800 60" fill="none" stroke="#7d5638" stroke-width="16" stroke-linecap="round"/>${at(560, 222, cherry(84))}`)}
	${move("0:250,170,1 1:500,84,1 2:330,240,1 4:300,250,1", at(0, 0, `<g class="flutter">${bee()}<circle cx="-6" cy="14" r="6" fill="#f7d154"/><circle cx="8" cy="15" r="6" fill="#f7d154"/></g>`, 2.3))}
	${when("1", label(200, 356, "Bestäubung", PAPER, BROWN))}${when("2", label(200, 356, "Pollenschlauch", PAPER, BROWN))}${when("3", label(200, 356, "Befruchtung", PAPER, "#5b3488"))}${when("4", label(240, 356, "Frucht mit Samen", PAPER, RED))}`,
};
const catkin = (x: number, y: number, s = 1): string =>
	at(x, y, `<path d="M0 0V94" stroke="#d9b340" stroke-width="22" stroke-linecap="round"/><path d="M-9 10h18M-9 26h18M-9 42h18M-9 58h18M-9 74h18" stroke="#a9812a" stroke-width="4"/>`, s);
export const windOrBee: Picture = {
	label: "Links ein Haselzweig mit hängenden Kätzchen, aus denen der Wind viel Pollen bläst; rechts eine weiße Kirschblüte mit Biene",
	art: `<rect width="400" height="400" fill="#dcebf2"/><rect x="400" width="400" height="400" fill="#d3e8d6"/><path d="M400 0V400" stroke="#fff" stroke-width="8"/>
	<path d="M0 70Q150 40 330 84" fill="none" stroke="#7d5638" stroke-width="15" stroke-linecap="round"/>${catkin(80, 64, 1.2)}${catkin(140, 62, 1.45)}${catkin(200, 64, 1.2)}<g transform="translate(286 74)"><path d="M0 0c-12-10-10-30 0-40 10 10 12 30 0 40Z" fill="#7a9a4a"/><path d="M0-38q-10-10-14-20M0-38v-24M0-38q10-10 14-20" stroke="#d2392c" stroke-width="5" fill="none" stroke-linecap="round"/></g>
	<g fill="#e0b52c">${Array.from({ length: 26 }, (_, i) => `<circle cx="${150 + ((i * 97) % 229)}" cy="${150 + ((i * i * 7 + i * 41) % 150)}" r="${3 + (i % 3)}"/>`).join("")}</g><path d="M40 250q60-26 120 0t120 0M70 300q50-22 100 0t100 0" fill="none" stroke="#7fa8bd" stroke-width="7" stroke-linecap="round"/>
	${at(600, 210, `${[0, 72, 144, 216, 288].map((a) => petal(0, 0, a, 0.78)).join("")}${[30, 90, 150, 210, 270, 330].map((a) => stamen(0, 0, Math.round(Math.cos((a * Math.PI) / 180) * 58), Math.round(Math.sin((a * Math.PI) / 180) * 58))).join("")}<circle r="13" fill="#a9cf7f" stroke="#5c8c3f" stroke-width="4"/>`)}${at(706, 96, `<g class="flutter">${bee()}</g>`, 2)}
	${label(200, 362, "Hasel", PAPER, INK, 38)}${label(600, 362, "Kirsche", PAPER, INK, 38)}`,
};
export const pollenTest: Picture = {
	label: "Eine Kirschblüte zum Ausprobieren: Pollen von Kirsche oder Tulpe landet auf dem Kronblatt oder auf der Narbe",
	art: `<rect width="800" height="400" fill="#d3e8d6"/>
	${when("t0 t1 p1 z0", `${petal(340, 340, -56, 1.3)}${petal(460, 340, 56, 1.3)}`)}
	${when("t2+p0+z1", at(400, 214, cherry(88)))}
	${when("t2+p1 t2+z0", `<g opacity=".8">${at(270, 366, petal(0, 0, 80, 0.9))}</g>`)}
	${when("t0 t1 p1 z0", `<g transform="translate(400 380) scale(1.32)">${cup}${pistil("")}${when("t0 p1 z0", egg)}${when("t1+p0+z1", `${tube(true)}<circle cy="-32" r="13" fill="#7446a8" stroke="#ffe08a" stroke-width="5"/>`)}</g>`)}
	${when("z1+p0+t0", `<g transform="translate(400 380) scale(1.32)">${tube(false)}</g>`)}${when("z1+p1", at(400, 92, '<circle r="10" fill="#7446a8" stroke="#3f2466" stroke-width="3"/>'))}
	${when("z0+p0", at(246, 230, `<g transform="scale(1.32)">${GRAIN}</g>`))}${when("z0+p1", at(246, 230, '<circle r="10" fill="#7446a8" stroke="#3f2466" stroke-width="3"/>'))}
	${["gleich", "Tage später", "Wochen später"].map((words, i) => when(`t${i}`, label(626, 48, words, PAPER, INK, 38))).join("")}
	${when("p0", label(150, 48, "Kirschpollen", PAPER, BROWN, 36))}${when("p1", label(150, 48, "Tulpenpollen", PAPER, "#5b3488", 36))}`,
};

/* ---------- 9 fruits on their way ---------- */
const umbrella = `<path d="M0 0V-26" stroke="#8a7a5a" stroke-width="3"/><ellipse cy="5" rx="4" ry="8" fill="#8a5a34"/><g stroke="#fff" stroke-width="3.500" stroke-linecap="round"><path d="M0-26L-20-42M0-26L-11-47M0-26V-49M0-26L11-47M0-26L20-42"/></g>`;
const clock = `<path d="M0 0V-104" stroke="#6fae57" stroke-width="7"/><circle cy="-128" r="8" fill="#8a6238"/><g stroke="#fff" stroke-width="3.500" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; return `<path d="M0-128L${(Math.cos(a) * 36).toFixed(0)} ${(Math.sin(a) * 36 - 128).toFixed(0)}"/>`; }).join("")}</g>`;
export const mapleKey = '<path d="M0 0C-26-14-64-24-78-6-60 8-28 12-4 10ZM0 0C26-14 64-24 78-6 60 8 28 12 4 10Z" fill="#c9a45a" stroke="#8a6a2c" stroke-width="3"/><circle cx="-7" cy="5" r="9" fill="#a07c36"/><circle cx="7" cy="5" r="9" fill="#a07c36"/>';
const burr = `<circle r="11" fill="#7a5a8a"/><path d="${Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return `M0 0L${(Math.cos(a) * 18).toFixed(0)} ${(Math.sin(a) * 18).toFixed(0)}`; }).join("")}" stroke="#5a3f6a" stroke-width="3" stroke-linecap="round"/>`;
export const travels: Picture = {
	label: "Eine Wiese: links ein Ahorn mit Flügelfrüchten, daneben eine Pusteblume, in der Mitte ein Hund mit Kletten im Fell, rechts ein Kirschbaum mit einer Amsel",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${at(70, 330, tree("#d9a53f", 1.2))}${at(720, 336, tree("#5f9a4c", 1.25))}<g fill="#c22a3a"><circle cx="676" cy="180" r="9"/><circle cx="700" cy="150" r="9"/><circle cx="746" cy="190" r="9"/><circle cx="764" cy="140" r="9"/></g>
	${at(250, 356, clock)}${at(440, 352, dog(), 1.05)}${at(470, 294, burr, 0.8)}${at(500, 306, burr, 0.7)}
	${at(612, 350, blackbird(), 0.7)}
	${move("0:110,190,0.7 2:200,250,0.8,160 3:110,190,0.7", mapleKey)}
	${when("1", `${[[320, 200], [390, 150], [470, 118], [560, 96]].map(([x, y], i) => at(x, y, umbrella, 1.1, 14 + i * 4)).join("")}${arrow(320, 252, 420, 206, BLUE, 6)}${label(400, 44, "Der Wind trägt sie.")}`)}
	${when("2", `${arrow(120, 214, 190, 262, BLUE, 6)}${label(400, 44, "Sie dreht sich und fliegt weiter.", PAPER, INK, 38)}`)}
	${when("3", `<circle cx="484" cy="300" r="44" fill="none" stroke="#e2552a" stroke-width="7"/>${label(400, 44, "Haken halten sich im Fell fest.", PAPER, INK, 38)}`)}
	${when("4", `<circle cx="570" cy="296" r="11" fill="#c22a3a"/>${arrow(560, 366, 380, 384, BROWN, 6)}${label(400, 44, "gefressen und ausgeschieden", PAPER, INK, 38)}`)}`,
};
const flyer = (long: boolean, clips: number): string =>
	`<path d="M-3-${long ? 96 : 56}C-30-${long ? 110 : 66}-44-${long ? 60 : 40}-12-20H-2ZM3-${long ? 96 : 56}C30-${long ? 110 : 66} 44-${long ? 60 : 40} 12-20H2Z" fill="#fff" stroke="#5b7fa8" stroke-width="4"/><rect x="-10" y="-22" width="20" height="50" fill="#fff" stroke="#5b7fa8" stroke-width="4"/>${Array.from({ length: clips }, (_, i) => `<path d="M${-8 + i * 12} 14v22a5 5 0 0 0 10 0v-26" fill="none" stroke="#d2423a" stroke-width="4"/>`).join("")}`;
const drop = (x: number, y: number): string =>
	`<path d="M${x} ${y + 44}V340" stroke="#2f6db5" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>`;
export const flyers: Picture = {
	label: "Zwei Papierflieger mit Flügeln neben einer Messlatte: A bleibt gleich, B lässt sich einstellen",
	art: `${indoor("#dcecdf", "#c99a63", "#9a6b3c")}${at(610, 60, pane(150, 110))}<rect x="370" y="70" width="44" height="270" fill="#f2c14a" stroke="#a87b1c" stroke-width="3"/><path d="M370 110h26M370 225h26" stroke="#6b4c10" stroke-width="5"/>${text("2 m", 36, INK, 'x="456" y="110"')}${text("1 m", 36, INK, 'x="456" y="225"')}
	${drop(190, 110)}${at(190, 118, flyer(true, 1))}${label(190, 364, "A", PAPER, INK, 42)}${label(620, 364, "B", PAPER, INK, 42)}
	${[0, 1].map((h) => when(`h${h}`, `${drop(620, h ? 225 : 110)}${[0, 1].flatMap((f) => [0, 1].map((k) => when(`f${f}+k${k}`, at(620, h ? 233 : 118, flyer(f === 0, k + 1))))).join("")}`)).join("")}`,
};

/* ---------- 10 a bean becomes a plant and makes new beans ---------- */
const bigBean = (s = 1): string =>
	`<g transform="scale(${s})"><path d="M-40 0C-44-34 44-34 40 0 40 28 18 26 0 14-18 26-40 28-40 0Z" fill="#b0563c" stroke="#7a3524" stroke-width="4"/><path d="M-8 8Q0 3 8 8" stroke="#fff" stroke-width="4" fill="none"/></g>`;
const roots = (s = 1): string =>
	`<g transform="scale(${s})" fill="none" stroke="#fbf3dc" stroke-linecap="round"><path d="M0 0C4 30-4 56 0 86" stroke-width="10"/><path d="M0 26C-20 34-34 36-46 52M0 40C20 46 34 50 44 66M0 58C-14 64-22 70-28 82" stroke-width="6"/></g>`;
const pod = at(0, 0, '<path d="M0 0C-16 14-20 52-4 78 10 56 14 20 0 0Z" fill="#7dbb58" stroke="#4d8f42" stroke-width="4"/><circle cx="-5" cy="26" r="6" fill="#b0563c"/><circle cx="-6" cy="44" r="6" fill="#b0563c"/><circle cx="-4" cy="60" r="5" fill="#b0563c"/>');
export const beanLife: Picture = {
	label: "Querschnitt durch die Erde: eine Bohne liegt im Boden und wird Schritt für Schritt zur Pflanze mit Hülsen",
	art: `<rect width="800" height="400" fill="#cfe9f2"/>${since(3, sun(90, 70, 34))}<path d="M0 226Q200 216 400 226T800 222V400H0Z" fill="#8a6240"/><path d="M0 226Q200 216 400 226T800 222V234Q600 230 400 238T0 238Z" fill="#7db35f"/>
	${when("0", at(400, 300, bigBean(0.95)))}
	${when("1 2", `<g fill="#4f9fd0">${[[320, 256], [470, 252], [350, 350], [460, 346]].map(([x, y]) => `<path d="M${x} ${y - 13}c-10 14-12 20 0 26 12-6 10-12 0-26Z"/>`).join("")}</g>`)}
	${when("1", at(400, 300, bigBean(1.3)))}${when("2", `${at(424, 318, roots(0.75))}${at(400, 300, bigBean(1.3))}`)}
	${since(3, `${at(400, 262, roots(1.25))}`)}${when("3", `<path d="M400 268V176" stroke="#8cc76f" stroke-width="12" stroke-linecap="round"/>${at(400, 178, leaf(50, 30, "#6db35a"), 1, -56)}${at(400, 178, leaf(50, 30, "#559b48"), 1, 56)}${at(400, 262, bigBean(0.55))}`)}
	${since(4, at(400, 262, bean(200, 0, 4)))}${when("5", `${at(372, 176, pod)}${at(434, 132, pod)}${at(430, 214, pod, 0.8)}${[560, 620, 676].map((x) => at(x, 218, seed("#b0563c", 1.3))).join("")}`)}
	${["trockene Bohne", "Quellen", "Keimwurzel", "Keimspross", "grüne Blätter", "neue Bohnen"].map((words, i) => when(String(i), label(610, 48, words, PAPER, INK, 38))).join("")}`,
};
const jar = '<path d="M-96-190H96V-6a18 18 0 0 1-18 18H-78a18 18 0 0 1-18-18Z" fill="#fff" opacity=".12"/><path d="M-96-190H96V-6a18 18 0 0 1-18 18H-78a18 18 0 0 1-18-18Z" fill="none" stroke="#8fb0bd" stroke-width="6"/>';
export const beanJar: Picture = {
	label: "Ein Glas mit Bohnen auf Papier; Wasser, Luft, Wärme und Licht lassen sich einstellen",
	art: `${indoor("#dcecdf", "#c99a63", "#9a6b3c")}${when("l1", sun(110, 80, 40))}
	${when("w0", at(400, 340, '<rect x="-90" y="-22" width="180" height="28" rx="10" fill="#f1e4c4"/>'))}${when("w1", at(400, 340, '<rect x="-90" y="-22" width="180" height="28" rx="10" fill="#a9d6ec"/>'))}
	${when("a0", at(400, 340, '<path d="M-92-150H92V-6a16 16 0 0 1-16 16H-76a16 16 0 0 1-16-16Z" fill="#7cc0d6" opacity=".6"/>'))}
	${when("w0 a0 t0", at(400, 326, [-50, 0, 50].map((x) => at(x, 0, seed("#b0563c", 1.5))).join("")))}
	${when("w1+a1+t1+l1", at(400, 322, [-50, 0, 50].map((x, i) => `${at(x, 0, seed("#b0563c", 1.5))}${at(x, -6, bean(84 + i * 14, 0, 2))}`).join("")))}
	${when("w1+a1+t1+l0", at(400, 322, [-50, 0, 50].map((x, i) => `${at(x, 0, seed("#b0563c", 1.5))}<path d="M${x} -6V${-140 - i * 12}" stroke="#e8e0a0" stroke-width="7" stroke-linecap="round"/>${at(x, -140 - i * 12, leaf(24, 14, "#e2d67a"), 1, -50)}${at(x, -140 - i * 12, leaf(24, 14, "#e2d67a"), 1, 50)}`).join("")))}
	${at(400, 340, jar)}
	${at(640, 220, `<rect x="-14" y="-110" width="28" height="140" rx="14" fill="#fff" stroke="#8a9aa8" stroke-width="5"/>${when("t0", '<path d="M0 36V-10" stroke="#2f6db5" stroke-width="12" stroke-linecap="round"/><circle cy="40" r="22" fill="#2f6db5"/>')}${when("t1", '<path d="M0 36V-80" stroke="#d2423a" stroke-width="12" stroke-linecap="round"/><circle cy="40" r="22" fill="#d2423a"/>')}`)}${when("t0", text("5 °C", 38, BLUE, 'x="718" y="210"'))}${when("t1", text("20 °C", 38, RED, 'x="722" y="210"'))}
	${when("l0", '<rect width="800" height="400" fill="#141a30" opacity=".36"/>')}
	${when("w1+a1+t1", at(400, 80, tick("#2f9a4c", 2)))}${when("w0 a0 t0", at(400, 80, cross("#d2423a", 2)))}`,
};
