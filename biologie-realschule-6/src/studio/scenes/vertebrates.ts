// Lernbereich 3: fish, amphibians, reptiles, birds, mammals and what they do.
import { blackbird, chick, dolphin, frog, greatTit, lizard, mole, penguin, slowWorm, spawn, tadpole, trout } from "./fauna";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { batFlying, earthworm, hare, leafPile, squirrel } from "./nature";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, cloud, dog, grass, hedgehog, outdoor, sun, text, tree } from "./props";

const PAPER = "#fffdf6";
const wash = (id: string, top: string, bottom: string): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const rock = (w: number, h: number, colour = "#a9a59c"): string =>
	`<path d="M${-w / 2} 0C${-w * 0.52} ${-h * 0.7} ${-w * 0.3} ${-h} ${-w * 0.06} ${-h}S${w * 0.5} ${-h * 0.86} ${w / 2} 0Z" fill="${colour}"/><path d="M${-w * 0.3} ${-h * 0.72}Q${-w * 0.1} ${-h * 0.94} ${w * 0.2} ${-h * 0.84}" fill="none" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>`;
const weed = (x: number, y: number, h = 90): string =>
	`<path d="M${x} ${y}q-14 ${-h * 0.4} 0 ${-h * 0.7}t4 ${-h * 0.3}M${x + 14} ${y}q14 ${-h * 0.3} 2 ${-h * 0.55}t4 ${-h * 0.25}" fill="none" stroke="#3f8f6a" stroke-width="8" stroke-linecap="round"/>`;
const PIN = (x1: number, y1: number, x2: number, y2: number, colour = INK): string =>
	`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${colour}" stroke-width="4"/>`;

/* ---------- 1 five classes and one backbone ---------- */
const spine = (path: string, w = 12): string =>
	`<path d="${path}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#fff" stroke-width="${w}" stroke-dasharray="${w * 0.7} 3"/>`;
export const fiveClasses: Picture = {
	label: "Am Weiher: eine Forelle im Wasser, ein Frosch am Ufer, eine Eidechse auf einem Stein, eine Amsel auf einem Ast und ein Eichhörnchen",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}<path d="M0 290C120 270 250 286 330 330 350 350 340 400 330 400H0Z" fill="#5fb0cf"/><path d="M20 306q30-10 60 0t60 0" stroke="#d5eef6" stroke-width="5" fill="none"/>${weed(24, 400, 70)}
	${at(166, 352, trout(), 0.92)}${at(400, 344, frog(), 1.05)}${at(610, 392, rock(230, 56))}${at(600, 342, lizard(), 0.94)}<path d="M0 176Q120 156 260 172" fill="none" stroke="#7d5638" stroke-width="15" stroke-linecap="round"/><path d="M180 166q30-26 56-26" fill="none" stroke="#7d5638" stroke-width="8" stroke-linecap="round"/>${at(130, 162, blackbird(), 1.05)}${at(730, 330, tree("#5f9a4c", 1.3))}<path d="M726 236Q620 262 486 250" fill="none" stroke="#7d5638" stroke-width="14" stroke-linecap="round"/>${at(560, 250, squirrel(), 0.94)}
	${when("fisch", `${at(166, 352, spine("M-66-6C-30-18 30-14 88 0"), 0.92)}${label(170, 268, "Fisch", PAPER, BLUE)}`)}
	${when("lurch", `${at(400, 344, spine("M-28-60C6-60 40-38 50-14", 9), 1.05)}${label(430, 232, "Amphibie", PAPER, GREEN)}`)}
	${when("reptil", `${at(600, 342, spine("M-66-32C-24-38 14-32 44-22 84-10 120-6 154-13", 8), 0.94)}${label(690, 366, "Reptil", PAPER, BROWN)}`)}
	${when("vogel", `${at(130, 162, spine("M-28-68C-8-62 20-48 34-34 50-28 66-26 80-20", 8), 1.05)}${label(296, 82, "Vogel", PAPER, INK)}`)}
	${when("saeuger", `${at(560, 250, spine("M-6-70C16-58 24-30 18-8 40-6 66-30 66-62", 9), 0.94)}${label(630, 96, "Säugetier", PAPER, RED)}`)}`,
};
const herring = `<path d="M60-2L96-24 90 0 96 24Z" fill="#7f9bb0"/><path d="M-84 0C-60-26 20-30 66 0 20 30-60 26-84 0Z" fill="#c9d9e2"/><path d="M-84 0C-60-26 20-30 66 0Z" fill="#6f93ab"/><path d="M-50-14Q-42 0-50 15" fill="none" stroke="#4f6f86" stroke-width="4"/><path d="M-30 8q10-6 20 0t20 0 20 0" stroke="#8fa9b8" stroke-width="3" fill="none"/><circle cx="-64" cy="-4" r="6" fill="#fff"/><circle cx="-64" cy="-4" r="3.500" fill="#1d1714"/>`;
const turtle = `<path d="M-40 10C-70 40-96 44-112 34-92 28-74 10-58-8ZM30 14C40 36 58 44 74 40 64 26 54 10 48 0Z" fill="#7f9a5a"/><path d="M-62-14C-78-34-104-32-110-16-106-2-84 4-60 4Z" fill="#8fab68"/><path d="M-70-6C-52-48 34-54 70 0 40 26-40 28-70-6Z" fill="#7a5a34"/><path d="M-36-26L-14-10 14-14 36-28M-14-10L-18 16M14-14L22 16" fill="none" stroke="#c9a566" stroke-width="5"/><circle cx="-94" cy="-16" r="4.500" fill="#1d1714"/>`;
export const seaAnimals: Picture = {
	label: "Vier Tiere am und im Meer: ein grauer Delfin springt, ein Pinguin steht auf einer Scholle, unten schwimmen ein silberner Fisch und eine Schildkröte",
	art: `${wash("sea6", "#bfe3f0", "#e8f6f8")}<path d="M0 190q40-16 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V400H0Z" fill="#4f9fc6"/><path d="M0 270q40-12 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0V400H0Z" fill="#3b86b0"/>${at(130, 60, cloud(), 0.8)}
	${at(210, 130, dolphin(), 1.15, -14)}<path d="M470 196L510 168H730L770 196 720 226H530Z" fill="#f4fafc"/><path d="M470 196L530 226H720L770 196Z" fill="#c4dfea"/>${at(620, 180, penguin(), 1.12)}${at(210, 320, herring, 1.2)}${at(590, 320, turtle, 1.15)}`,
};

/* ---------- 2 gills and swim bladder ---------- */
const o2 = (x: number, y: number, colour = "#fff"): string =>
	`<circle cx="${x - 7}" cy="${y}" r="8" fill="${colour}" stroke="#2f5fa8" stroke-width="3"/><circle cx="${x + 7}" cy="${y}" r="8" fill="${colour}" stroke="#2f5fa8" stroke-width="3"/>`;
export const gills: Picture = {
	label: "Eine große Forelle unter Wasser. Ihr Kiemendeckel ist durchsichtig, darunter sieht man rote Kiemen.",
	art: `${wash("brook6", "#9fd4e4", "#4f9fbf")}<path d="M0 366Q200 350 400 364T800 356V400H0Z" fill="#b8a27a"/>${weed(60, 372, 110)}${weed(730, 372, 130)}
	${at(420, 200, trout(), 2.5)}
	<path d="M262 132C318 150 326 236 272 268 244 254 236 152 262 132Z" fill="#f7e6d6" opacity=".92" stroke="#6a5a30" stroke-width="5"/><g fill="none" stroke="#d2322c" stroke-width="9" stroke-linecap="round"><path d="M264 154Q284 200 268 250"/><path d="M280 158Q300 200 284 246"/><path d="M296 172Q310 202 298 234"/></g>
	${when("1 3", '<path d="M158 214C170 194 196 196 204 212 198 232 172 234 158 214Z" fill="#6d2f2a"/>')}
	${when("1", `${arrow(40, 210, 132, 210, "#fff", 9)}${o2(60, 170)}${o2(104, 252)}${o2(216, 214)}`)}
	${when("2", `${o2(276, 190)}${o2(282, 226)}${arrow(320, 270, 372, 330, "#fff", 9)}${arrow(312, 130, 352, 74, "#fff", 9)}`)}
	${when("3", `<path d="M300 200C380 186 470 190 560 206" fill="none" stroke="#d2322c" stroke-width="13" stroke-linecap="round"/>${o2(360, 190, "#ffd6d0")}${o2(440, 188, "#ffd6d0")}${o2(520, 198, "#ffd6d0")}`)}
	${when("0", label(270, 330, "Kiemen", PAPER, RED))}${when("1", label(150, 330, "Maul auf"))}${when("2", label(190, 330, "Maul zu"))}${when("3", label(470, 330, "Sauerstoff im Blut", PAPER, RED))}
	${when("1 2 3", `${o2(586, 46)}${text("Sauerstoff", 36, INK, 'x="702" y="46"')}`)}`,
};
export const bladder: Picture = {
	label: "Eine Forelle zwischen Wasseroberfläche und Grund. In ihrem Bauch sieht man die Schwimmblase, mal klein, mal groß.",
	art: `<rect width="800" height="60" fill="#d8eef4"/><rect y="50" width="800" height="350" fill="#6fb6d0"/><path d="M0 52q40-12 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0" fill="none" stroke="#fff" stroke-width="6"/><path d="M0 366Q200 350 400 364T800 356V400H0Z" fill="#b8a27a"/>${weed(90, 372, 130)}${weed(150, 372, 90)}${at(690, 380, rock(150, 60))}
	${["390,300", "390,210", "390,116"].map((spot, i) => when(`g${i}`, at(Number(spot.split(",")[0]), Number(spot.split(",")[1]), `${trout()}<ellipse cx="6" cy="-10" rx="${[17, 28, 38][i]}" ry="${[6, 10, 14][i]}" fill="#fff" opacity=".92" stroke="#2f5fa8" stroke-width="4"/>`, 1.35))).join("")}
	${label(676, 100, "Oberfläche", PAPER, BLUE, 36)}${label(660, 214, "Mitte", PAPER, BLUE, 36)}${label(640, 318, "Grund", PAPER, BROWN, 36)}`,
};

/* ---------- 3 from spawn to frog ---------- */
export const metamorphosis: Picture = {
	label: "Unter Wasser im Weiher: je nach Monat Laich, eine Kaulquappe mit Schwanz, eine mit Hinterbeinen, eine mit vier Beinen oder ein kleiner Frosch am Ufer",
	art: `${wash("pond6", "#cfe9f2", "#eef7e8")}<path d="M0 110H800V400H0Z" fill="#6bb3c9"/><path d="M0 366Q200 350 420 366T800 372V400H0Z" fill="#9c8558"/><path d="M560 110C640 116 664 176 684 250 702 318 750 326 800 326V96H600Q570 98 560 110Z" fill="#8a6f45"/><path d="M560 112Q600 90 800 92V110Q660 108 610 118Z" fill="#7db35f"/>${weed(70, 372, 150)}${weed(500, 372, 120)}${grass(730, 96)}${grass(772, 96)}
	${when("0", at(300, 220, spawn(), 2.3))}${when("1", at(260, 230, tadpole(), 2.2))}${when("2", at(260, 230, tadpole(1), 2.4))}${when("3", at(290, 230, tadpole(2, 0.55), 2.6))}${when("4", at(660, 96, frog(), 0.95))}
	${["März", "April", "Mai", "Juni", "Juli"].map((m, i) => when(String(i), label(400, 48, m, PAPER, INK, 44))).join("")}`,
};
const car = `<rect x="-66" y="-46" width="132" height="34" rx="12" fill="#d2423a"/><path d="M-40-44L-24-74H26L44-44Z" fill="#d2423a"/><path d="M-26-48L-16-66H0V-48ZM8-48V-66H22L32-48Z" fill="#dff1f8"/><circle cx="-36" cy="-12" r="14" fill="#2a2430"/><circle cx="36" cy="-12" r="14" fill="#2a2430"/>`;
export const crossing: Picture = {
	label: "Schnitt durch die Landschaft: links Wald, in der Mitte eine Straße mit Auto, rechts eine Mulde für den Weiher. Zaun, Tunnel und Wasser lassen sich einstellen.",
	art: `${wash("way6", "#a9d8ea", "#eef7e8")}<path d="M0 214H560C590 216 600 300 680 300S760 220 800 214V400H0Z" fill="#8a6f45"/><path d="M0 214H560Q572 214 580 226H0Z" fill="#7db35f"/><rect x="290" y="206" width="190" height="24" fill="#5b5f68"/><path d="M306 218h30M366 218h30M426 218h30" stroke="#fff" stroke-width="5"/>${at(70, 216, tree("#4f8a45", 0.95))}${at(160, 216, tree("#5f9a4c", 0.8))}${at(390, 206, car, 1.05)}
	${when("t0", '<path d="M618 288q20 12 60 12t56-14M640 286l12 14M690 284l-6 16" fill="none" stroke="#5f4a2c" stroke-width="5"/>')}${when("t1", `<path d="M574 238C600 300 640 302 680 300S744 280 768 236Z" fill="#5fb0cf"/><path d="M590 240q20-8 40 0t40 0 40 0 40 0" fill="none" stroke="#d5eef6" stroke-width="5"/>`)}
	${when("z0", `${at(250, 216, frog(), 0.5)}${at(204, 218, frog(), 0.44)}<path d="M330 130l-22 38h44Z" fill="#ffd34d" stroke="${INK}" stroke-width="5" stroke-linejoin="round" transform="translate(-56 -40)"/><path d="M274 106v10M274 130V214" stroke="${INK}" stroke-width="6"/>`)}
	${when("z1", `<rect x="236" y="172" width="12" height="44" fill="#6f8f3f"/><rect x="522" y="172" width="12" height="44" fill="#6f8f3f"/><path d="M252 216V268H518V216H500V246H270V216Z" fill="#3a2f28"/><path d="M270 216h-18v52h266v-52h-18v30H270Z" fill="#4a3c33"/>${at(350, 266, frog(), 0.36)}${at(450, 266, frog(), 0.36)}${label(386, 318, "Tunnel", PAPER, BROWN, 38)}`)}
	${when("z1+t1", `${at(670, 268, spawn(), 0.8)}`)}${when("z1+t0", at(660, 292, frog(), 0.46))}${when("z0+t1", "")}
	${label(110, 362, "Wald", PAPER, GREEN, 38)}${label(680, 362, "Weiher", PAPER, BLUE, 38)}`,
};

/* ---------- 4 dry skin and wet skin ---------- */
const scale = (value: string): string =>
	`<path d="M-90-16H90L104 34H-104Z" fill="#e9edf0" stroke="#8a9aa8" stroke-width="5"/><rect x="-54" y="-4" width="108" height="30" rx="6" fill="#26323a"/>${text(value, 35, "#b9f2c8", 'y="12"')}`;
const sponge = (wrapped: boolean): string =>
	`<rect x="-62" y="-62" width="124" height="46" rx="12" fill="#f2c14a"/><g fill="#d79f25"><circle cx="-36" cy="-44" r="6"/><circle cx="-8" cy="-32" r="5"/><circle cx="18" cy="-46" r="6"/><circle cx="42" cy="-30" r="5"/></g>${wrapped ? `<g fill="#7d9a42" stroke="#53702a" stroke-width="3">${Array.from({ length: 6 }, (_, i) => `<path d="M${-72 + i * 24}-72h26v34l-13 10-13-10Z"/>`).join("")}</g>` : ""}`;
export const WATER = [[100, 74, 52, 36], [100, 98, 96, 94]];
export const dryTest: Picture = {
	label: "Zwei nasse Schwämme auf Waagen in der Sonne: links ein nackter unter einem Frosch, rechts einer mit einer Hülle aus Schuppen unter einer Eidechse",
	art: `${outdoor("#bfe3f0", "#f6f3e0", "#c9d68c", "#a9c46a")}${move("0:120,70,1 1:290,50,1 2:470,44,1 3:640,54,1", sun(0, 0, 34))}
	<rect x="60" y="322" width="680" height="18" rx="8" fill="#a87b4a"/><path d="M90 178H330M440 176H730" stroke="#a87b4a" stroke-width="13" stroke-linecap="round"/>${at(210, 176, frog(), 1.05)}${at(560, 170, lizard(), 1.05)}
	${[0, 1].map((side) => at(side ? 590 : 210, 290, `${sponge(side === 1)}${[0, 1, 2, 3].map((h) => when(String(h), scale(`${WATER[side][h]} g`))).join("")}`)).join("")}
	${since(1, `<g fill="#4f9fd0" opacity=".9"><path d="M140 214c-8 12-10 16 0 20 10-4 8-8 0-20ZM286 206c-8 12-10 16 0 20 10-4 8-8 0-20Z"/></g>`)}${since(2, '<g fill="#4f9fd0" opacity=".9"><path d="M118 180c-8 12-10 16 0 20 10-4 8-8 0-20ZM306 170c-8 12-10 16 0 20 10-4 8-8 0-20Z"/></g>')}
	${label(210, 364, "dünne Haut", PAPER, GREEN, 36)}${label(590, 364, "Hornschuppen", PAPER, BROWN, 36)}`,
};
export const legless: Picture = {
	label: "Oben A: eine Blindschleiche mit glatten Schuppen, daneben ihre Wirbelsäule. Unten B: ein Regenwurm mit vielen Ringen, innen ohne Knochen.",
	art: `<rect width="800" height="400" fill="#dfe9d0"/><path d="M0 200H800" stroke="#fff" stroke-width="8"/>${text("A", 52, INK, 'x="50" y="100"')}${text("B", 52, INK, 'x="50" y="300"')}
	${at(260, 122, slowWorm(), 1.5)}${at(250, 312, earthworm(), 2.1)}
	<circle cx="620" cy="100" r="82" fill="#8a6a42" stroke="#5c6470" stroke-width="10"/><g fill="#b08a55" stroke="#6d5230" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<path d="M${570 + (i % 4) * 32 - (Math.floor(i / 4) % 2) * 14} ${44 + Math.floor(i / 4) * 30}h30v18l-15 12-15-12Z"/>`).join("")}</g>${spine("M548 138C590 126 650 126 692 138", 13)}
	<circle cx="620" cy="302" r="82" fill="#e2a79f" stroke="#5c6470" stroke-width="10"/><path d="M560 252q14 50 0 100M590 236q16 66 0 132M624 230q18 72 0 144M658 238q14 62 0 128M686 256q10 46 0 92" stroke="#b9695f" stroke-width="5" fill="none"/>`,
};

/* ---------- 5 feathers and the egg ---------- */
const quill = (colour: string, dark: string): string =>
	`<path d="M0 160C-10 60-6-60 10-150" fill="none" stroke="#e9e2d0" stroke-width="9" stroke-linecap="round"/><path d="M-4 100C-44 40-34-90 10-154 4-60 0 30-4 100ZM0 100C52 60 70-70 12-154 6-60 2 30 0 100Z" fill="${colour}"/><path d="M-2 90C-8 20-2-80 10-150M-28 40L-3 60M-30 0L-3 24M-26-40L0-14M-16-80L4-54M34 30L0 56M42-16L0 14M40-60L4-28" fill="none" stroke="${dark}" stroke-width="4"/>`;
const down = `<path d="M0 90V20" stroke="#e9e2d0" stroke-width="8" stroke-linecap="round"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round">${[-80, -58, -36, -14, 8, 30, 52, 74].map((a) => at(0, 24, `<path d="M0 0C-14-40 14-62 0-104M0-46q-16-10-26-6M0-46q16-10 26-6M0-74q-12-8-20-4M0-74q12-8 20-4"/>`, 0.9, a)).join("")}</g>`;
export const feathers: Picture = {
	label: "Eine große Kohlmeise; rechts daneben vergrößert eine Schwungfeder, eine Daune oder eine Deckfeder",
	art: `<rect width="800" height="400" fill="#c3dfe9"/><path d="M0 372Q240 344 500 366" fill="none" stroke="#7d5638" stroke-width="20" stroke-linecap="round"/>${at(240, 356, greatTit(), 3)}
	${when("1", `<ellipse cx="306" cy="238" rx="100" ry="42" fill="none" stroke="#ffcf3f" stroke-width="9" transform="rotate(26 306 238)"/>${at(640, 216, quill("#5b7690", "#3d5266"), 0.98, 8)}${label(622, 40, "Schwungfeder")}`)}
	${when("2", `<ellipse cx="214" cy="288" rx="56" ry="46" fill="none" stroke="#ffcf3f" stroke-width="9"/>${at(640, 230, down, 1.15)}${label(640, 40, "Daune")}`)}
	${when("3", `<ellipse cx="280" cy="176" rx="50" ry="30" fill="none" stroke="#ffcf3f" stroke-width="9" transform="rotate(36 280 176)"/>${at(640, 224, quill("#7d9a5a", "#5a7340"), 0.72, 8)}${label(640, 40, "Deckfeder")}`)}`,
};
const shell = '<path d="M400 24C500 24 552 148 552 232 552 326 486 384 400 384S248 326 248 232C248 148 300 24 400 24Z"';
const embryo = (s: number, downy: boolean): string =>
	`<g transform="scale(${s})"><path d="M-34 30C-60-6-30-52 8-44 44-36 46 10 22 34 4 50-20 46-34 30Z" fill="${downy ? "#f0d584" : "#eeb8a4"}"/><circle cx="-26" cy="-32" r="26" fill="${downy ? "#f0d584" : "#eeb8a4"}"/><path d="M-48-28l-16 6 14 6Z" fill="#c9862f"/><circle cx="-32" cy="-36" r="8" fill="#2a2430"/>${downy ? '<path d="M6-8q18 2 24 18-20 8-32-6Z" fill="#dcb85a"/>' : ""}</g>`;
const eggArt = (inside: string): string =>
	`<rect width="800" height="400" fill="#e6dcc8"/><path d="M120 392C200 340 600 340 680 392V400H120Z" fill="#c9a566"/><path d="M160 384l60-26M250 372l70-24M470 352l80 20M560 360l70 24" stroke="#a5813f" stroke-width="6" stroke-linecap="round"/>${shell} fill="#fdf9ec" stroke="#d3a67c" stroke-width="14"/>${inside}`;
const airCell = '<path d="M318 88C340 46 370 34 400 34S460 46 482 88C440 74 360 74 318 88Z" fill="#dfeef4" stroke="#b9cdd6" stroke-width="4"/>';
export const egg: Picture = {
	label: "Ein aufgeschnittenes Hühnerei: außen die Schale, oben eine Luftkammer, innen helles Eiweiß, in der Mitte der gelbe Dotter mit einem kleinen weißen Fleck",
	art: `${eggArt(`${airCell}<ellipse cx="400" cy="244" rx="122" ry="112" fill="#eef0e2"/><circle cx="400" cy="240" r="72" fill="#f5b32e"/><path d="M400 168q-10-12 0-22t0-22M400 312q10 10 0 20t0 20" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><ellipse cx="400" cy="182" rx="22" ry="9" fill="#fff" stroke="#d98a2b" stroke-width="3"/>`)}
	${when("n", `${PIN(170, 60, 306, 116)}${label(120, 50, "Schale", PAPER, BROWN, 38)}${PIN(610, 50, 456, 62)}${label(650, 50, "Luftkammer", PAPER, BLUE, 38)}${PIN(170, 216, 292, 236)}${label(118, 216, "Eiweiß", PAPER, INK, 38)}${PIN(630, 262, 464, 256)}${label(676, 262, "Dotter", PAPER, BROWN, 38)}${PIN(610, 156, 424, 180)}${label(658, 156, "Keimscheibe", PAPER, RED, 36)}`)}`,
};
export const brooding: Picture = {
	label: "Blick in ein Hühnerei an vier Tagen: erst nur ein weißer Fleck auf dem Dotter, dann rote Adern, dann ein Küken mit Flaum, zuletzt schlüpft es",
	art: `${when("d0 d1 d2", eggArt(`${airCell}${when("d0", '<circle cx="400" cy="240" r="74" fill="#f5b32e"/><ellipse cx="400" cy="182" rx="22" ry="9" fill="#fff" stroke="#d98a2b" stroke-width="3"/>')}${when("d1", '<circle cx="400" cy="240" r="80" fill="#f5b32e"/><g fill="none" stroke="#c8322c" stroke-width="6" stroke-linecap="round"><path d="M400 220C360 200 344 230 334 262M400 220C440 200 456 230 466 262M400 220C394 260 386 284 372 306M400 220C408 258 416 284 432 304M352 214l-18-10M448 214l18-10"/></g><circle cx="400" cy="218" r="14" fill="#c8322c" stroke="#fff" stroke-width="4" class="quiver"/>')}${when("d2", `<ellipse cx="432" cy="316" rx="56" ry="40" fill="#f5b32e"/><path d="M420 280q-20-10-26-30" stroke="#c8322c" stroke-width="6" fill="none"/>${at(388, 214, embryo(1.6, true))}`)}`))}
	${when("d3", `<rect width="800" height="400" fill="#e6dcc8"/><path d="M120 392C200 340 600 340 680 392V400H120Z" fill="#c9a566"/>${at(400, 330, chick(), 2.7)}<path d="M262 296L304 268 336 300 372 262 408 302 446 264 480 300 520 270 538 296C530 350 470 384 400 384S270 350 262 296Z" fill="#fdf9ec" stroke="#d3a67c" stroke-width="8"/>${at(610, 352, '<path d="M-60 0C-54-44 54-44 60 0L30-14 6 4-20-12Z" fill="#fdf9ec" stroke="#d3a67c" stroke-width="7"/>')}`)}
	${["Tag 1", "Tag 4", "Tag 12", "Tag 21"].map((d, i) => when(`d${i}`, label(110, 52, d, PAPER, INK, 44))).join("")}`,
};

/* ---------- 6 one plan for every arm ---------- */
const UPPER = "#e08a2e";
const LOWER = "#4f9a5a";
const WRIST = "#8a8f9c";
const HAND = "#3f7fc0";
const bone = (d: string, colour: string, w: number): string =>
	`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const armPlan = (skin: string, bones: [string, string, number][]): string =>
	`${skin}${bones.map(([d, colour, w]) => bone(d, colour, w)).join("")}`;
export const limbs: Picture = {
	label: "Links die Armknochen eines Menschen in vier Farben: Oberarm orange, Unterarm grün, Handwurzel grau, Hand und Finger blau. Rechts dieselben Farben in der Grabhand eines Maulwurfs, im Flügel einer Fledermaus oder in der Flosse eines Delfins",
	art: `<rect width="800" height="400" fill="#dfe9e4"/><rect x="250" width="550" height="400" fill="#edf3ef"/>
	${armPlan('<path d="M92 0C76 90 84 150 96 196 104 250 96 286 84 318 76 348 92 372 104 366 112 392 128 392 132 370 146 384 160 372 156 350 166 330 160 300 158 270 162 220 160 180 158 120 160 60 152 0Z" fill="#dba67c"/>', [
		["M122 20V160", UPPER, 18], ["M112 182L108 268", LOWER, 10], ["M134 182L138 268", LOWER, 10], ["M112 288H136", WRIST, 16], ["M106 306L94 344", HAND, 8], ["M116 308L112 360", HAND, 8], ["M126 308L128 364", HAND, 8], ["M136 306L144 354", HAND, 8], ["M144 300L156 326", HAND, 8],
	])}
	${label(122, 40, "Mensch", PAPER, INK, 38)}
	${when("1", armPlan('<path d="M790 210C720 140 640 130 560 150 470 160 380 190 330 250 316 290 330 320 360 316 380 340 410 336 420 322 450 340 480 330 490 310 520 316 540 300 540 280 640 290 740 290 790 270Z" fill="#e8aea2"/>', [
		["M740 226L660 214", UPPER, 34], ["M632 200L556 214", LOWER, 16], ["M630 230L560 244", LOWER, 16], ["M520 214L516 254", WRIST, 26], ["M484 206L372 232", HAND, 15], ["M484 226L364 268", HAND, 15], ["M488 246L396 296", HAND, 15], ["M496 262L440 304", HAND, 15], ["M510 274L494 296", HAND, 13],
	]))}${when("1", `${at(700, 130, mole(), 0.8)}${label(400, 58, "Maulwurf", PAPER, INK, 38)}`)}
	${when("2", armPlan('<path d="M770 230C740 150 690 110 610 90 520 60 420 80 290 150 330 170 340 200 336 240 380 226 410 250 424 300 470 270 510 280 540 330 590 270 690 270 770 300Z" fill="#8f6f66"/>', [
		["M748 244L676 178", UPPER, 13], ["M664 168L548 112", LOWER, 10], ["M654 182L560 128", LOWER, 5], ["M530 106L522 112", WRIST, 15], ["M508 98C440 84 370 100 304 148", HAND, 7], ["M508 106C440 120 370 170 340 230", HAND, 7], ["M512 116C470 160 438 230 426 288", HAND, 7], ["M520 124C520 190 532 260 540 316", HAND, 7], ["M524 98L520 66", HAND, 7],
	]))}${when("2", `${at(700, 66, batFlying(), 0.7)}${label(400, 366, "Fledermaus", PAPER, INK, 38)}`)}
	${when("3", armPlan('<path d="M780 130C690 120 610 140 540 180 440 230 350 280 304 340 380 346 470 330 560 290 660 270 740 260 780 260Z" fill="#6e88a0"/>', [
		["M730 196L670 204", UPPER, 34], ["M640 200L584 220", LOWER, 19], ["M642 230L594 248", LOWER, 19], ["M556 226L566 252", WRIST, 26], ["M526 230L350 322", HAND, 13], ["M532 246L384 326", HAND, 13], ["M538 260L450 310", HAND, 13], ["M546 270L500 296", HAND, 12], ["M534 214L500 220", HAND, 12],
	]))}${when("3", `${at(690, 336, dolphin(), 0.72)}${label(400, 58, "Delfin", PAPER, INK, 38)}`)}
	${when("0", text("?", 200, "#b5c6bd", 'x="530" y="200"'))}`,
};

/* ---------- 7 warm and cold ---------- */
/** A thermometer from 0 to 45 °C; its bulb stands on the origin. */
const thermo = (value: number, colour: string): string =>
	`<rect x="-15" y="-196" width="30" height="196" rx="15" fill="#fff" stroke="#8a9aa8" stroke-width="5"/><path d="M0 0V${-24 - value * 3.6}" stroke="${colour}" stroke-width="13" stroke-linecap="round"/><circle r="22" fill="${colour}"/><path d="M8-24h7M8-60h7M8-96h7M8-132h7M8-168h7" stroke="#5c6470" stroke-width="3"/>`;
const warmth = (value: number): string => (value < 12 ? "#2f6db5" : value < 26 ? "#d98a1f" : "#d2423a");
const reading = (x: number, y: number, name: string, value: string, colour = INK): string =>
	`${text(name, 35, INK, `x="${x}" y="${y}"`)}${text(value, 42, colour, `x="${x}" y="${y + 42}"`)}`;
const DAY = [8, 31, 33, 17];
export const lizardDay: Picture = {
	label: "Eine Zauneidechse an einer Steinmauer im Lauf eines Tages: früh in der Ritze, morgens auf dem warmen Stein, mittags im Schatten eines Busches; daneben ein Thermometer für ihren Körper",
	art: `${since(0, outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270"))}${when("0", '<rect width="800" height="400" fill="#5f7fa8" opacity=".35"/>')}${when("3", '<rect width="800" height="400" fill="#e0873a" opacity=".22"/>')}
	${move("0:60,300,1 1:170,110,1 2:400,56,1 3:560,222,1", sun(0, 0, 36))}
	<path d="M140 400V270H470V400Z" fill="#a9a59c"/><path d="M140 312H300M330 312H470M140 356H220M250 356H400M430 356H470M220 270V312M390 270V312M300 312V356M180 356V400M340 356V400" stroke="#7d786c" stroke-width="7"/><rect x="250" y="318" width="150" height="36" rx="14" fill="#3b362f"/>
	${at(610, 384, '<path d="M-110 0C-130-60-90-110-40-104-30-150 50-150 66-104 120-104 130-40 104 0Z" fill="#4f8a45"/><g fill="#fff" opacity=".18"><circle cx="-50" cy="-70" r="16"/><circle cx="20" cy="-104" r="16"/><circle cx="60" cy="-60" r="14"/></g>')}<path d="M500 390H790" stroke="#3f6b3a" stroke-width="14" opacity=".45"/>
	${move("0:320,350,0.66 1:300,266,1.1 2:560,392,0.95 3:320,350,0.66", lizard())}
	<rect x="652" y="16" width="136" height="256" rx="18" fill="${PAPER}"/>${DAY.map((t, i) => when(String(i), `${at(720, 244, thermo(t, warmth(t)), 0.84)}${text(`${t} °C`, 40, warmth(t), 'x="720" y="48"')}`)).join("")}
	${["6 Uhr", "10 Uhr", "14 Uhr", "20 Uhr"].map((h, i) => when(String(i), label(330, 162, h, PAPER, INK, 42))).join("")}`,
};
export const TEMPS = [0, 5, 10, 15, 20, 25, 30, 35];
export const bodyHeat = (animal: number, outside: number): number =>
	animal === 0 ? 41 : Math.min(36, outside + (outside < 10 ? 1 : 2));
const flake = '<path d="M0-12V12M-10-6L10 6M10-6L-10 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
export const bodies: Picture = {
	label: "Links ein Thermometer für die Luft, rechts eines für den Körper, in der Mitte eine Amsel oder eine Zauneidechse",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${when("t0 t1", `<path d="M0 322C170 292 330 306 480 322S700 340 800 316V400H0Z" fill="#eef4f6"/>${[[250, 60], [340, 120], [450, 50], [540, 130], [400, 180], [300, 210], [560, 220]].map(([x, y]) => at(x, y, flake)).join("")}`)}${when("t6 t7", sun(400, 70, 42))}
	<rect x="24" y="30" width="180" height="340" rx="20" fill="${PAPER}"/><rect x="596" y="30" width="180" height="340" rx="20" fill="${PAPER}"/>
	${TEMPS.map((t, i) => when(`t${i}`, `${at(114, 340, thermo(t, warmth(t)), 1.04)}${reading(114, 64, "Luft", `${t} °C`, warmth(t))}`)).join("")}
	${TEMPS.flatMap((t, i) => [0, 1].map((a) => { const b = bodyHeat(a, t); return when(`a${a}+t${i}`, `${at(686, 340, thermo(b, warmth(b)), 1.04)}${reading(686, 64, "Körper", `${b} °C`, warmth(b))}`); })).join("")}
	${when("a0", `${when("t0 t1", '<g transform="translate(396 356)"><ellipse cx="4" cy="-72" rx="104" ry="86" fill="#3a3940"/></g>')}${at(396, 356, blackbird(), 1.9)}`)}
	${when("a1", `${at(400, 384, rock(330, 74))}${when("t0 t1", `${at(400, 372, lizard(), 1.0)}${at(400, 384, leafPile(210))}`)}${when("t2 t3 t4 t5 t6 t7", at(386, 314, lizard(), 1.12))}`)}`,
};
export const curves: Picture = {
	label: "Ein Diagramm für einen Tag: Kurve A bleibt fast gerade bei 41 Grad, Kurve B steigt am Vormittag von 9 auf 33 Grad und fällt am Abend wieder",
	art: `<rect width="800" height="400" fill="#f4f1e4"/><path d="M130 30V330H770" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${[[0, 330], [20, 196], [40, 62]].map(([t, y]) => `<path d="M130 ${y}H770" stroke="#cfc9b4" stroke-width="3"/>${text(`${t} °C`, 35, INK, `x="66" y="${y}"`)}`).join("")}${[["6 Uhr", 170], ["14 Uhr", 450], ["22 Uhr", 710]].map(([h, x]) => text(String(h), 35, INK, `x="${x}" y="366"`)).join("")}
	<path d="M150 58C260 52 340 60 450 54S640 60 760 56" fill="none" stroke="#b8332a" stroke-width="11" stroke-linecap="round"/><path d="M150 270C230 262 270 130 360 112S500 104 560 130 650 230 760 250" fill="none" stroke="#2f5fa8" stroke-width="11" stroke-linecap="round" stroke-dasharray="22 16"/>${label(690, 110, "A", PAPER, RED, 44)}${label(450, 164, "B", PAPER, BLUE, 44)}`,
};
export const winter: Picture = {
	label: "Drei Bilder vom Winter: ein Igel schläft im Laub, ein Eichhörnchen frisst neben seinem Nest, eine Eidechse liegt starr in der Erde",
	art: `<rect width="262" height="400" fill="#cddde6"/><rect x="269" width="262" height="400" fill="#d9e6ea"/><rect x="538" width="262" height="400" fill="#cddde6"/><path d="M0 316H262V400H0ZM269 316H531V400H269Z" fill="#f4f8fa"/><path d="M538 200H800V400H538Z" fill="#7d6040"/><path d="M538 188H800V214H538Z" fill="#f4f8fa"/>
	${at(140, 332, hedgehog(), 1.1)}${at(150, 342, `<g transform="scale(1 .62)">${leafPile(200)}</g>`)}<path d="M500 40V316" stroke="#7d5638" stroke-width="30"/>${at(478, 110, '<circle r="50" fill="#8a6238"/><path d="M-40-10Q0 20 40-14M-34 14Q0 38 38 8" stroke="#5f4123" stroke-width="5" fill="none"/>')}${at(380, 318, squirrel(), 1.05)}<path d="M574 330C584 270 754 270 764 330Z" fill="#4a3826"/>${at(664, 326, lizard(), 0.62)}
	${[[70, 60], [180, 100], [330, 70], [420, 40], [600, 60], [720, 110]].map(([x, y]) => at(x, y, flake, 0.9)).join("")}${label(131, 366, "Igel", PAPER, INK, 36)}${label(400, 366, "Eichhörnchen", PAPER, INK, 36)}${label(669, 366, "Eidechse", PAPER, INK, 36)}`,
};

/* ---------- 8 signals in the garden ---------- */
const note = (x: number, y: number, s = 1): string =>
	at(x, y, '<ellipse cx="-6" cy="12" rx="9" ry="7" fill="#33415c" transform="rotate(-20 -6 12)"/><path d="M2 10V-20Q12-14 18-4" fill="none" stroke="#33415c" stroke-width="5" stroke-linecap="round"/>', s);
const beggar = `<path d="M-10 0C-12-22 12-22 10 0Z" fill="#8a6a5a"/><path d="M-9-16L0-40 9-16Z" fill="#f2a03a"/><path d="M-4-20L0-34 4-20Z" fill="#d2423a"/>`;
/** A cat with an arched back, looking left. */
const hissing = `<path d="M48-70C86-84 96-118 82-150" fill="none" stroke="#c06f2a" stroke-width="20" stroke-linecap="round"/><path d="M-34-40V-6M-14-40V-6M30-44V-6M48-44V-6" stroke="#c06f2a" stroke-width="14" stroke-linecap="round"/><path d="M-50-46C-44-92-12-126 20-116 52-106 66-66 56-32 36-50 4-62-22-32Z" fill="#d8843c"/><path d="M-22-110l-6-14M-2-119l-3-15M18-119l3-15M38-108l8-13" stroke="#c06f2a" stroke-width="6" stroke-linecap="round"/><path d="M-48-88L-20-100-34-72ZM-74-92L-66-116-50-94Z" fill="#c06f2a"/><circle cx="-60" cy="-72" r="26" fill="#d8843c"/><path d="M-88-66C-86-48-66-44-60-56-64-66-78-72-88-66Z" fill="#7d2620"/><path d="M-84-66l4 9 5-10ZM-70-68l3 9 5-6Z" fill="#fff"/><path d="M-76-84l14 5" stroke="#2a2024" stroke-width="5" stroke-linecap="round"/><path d="M-56-60l22-4M-56-54l20 4" stroke="#fff" stroke-width="2.500"/>`;
export const signals: Picture = {
	label: "Garten am Morgen: oben singt eine Amsel, im Nest betteln Jungvögel, vorn faucht eine Katze einen Hund an, hinten sitzen zwei Hasen und eine Biene besucht eine Blüte",
	art: `${outdoor("#f6d9b0", "#eef7e8", "#b5d99c", "#8cc270")}<path d="M0 144Q150 118 330 140" fill="none" stroke="#7d5638" stroke-width="16" stroke-linecap="round"/>${at(150, 126, blackbird(true), 1.1)}${note(44, 50)}${note(70, 104, 0.8)}
	${at(720, 330, tree("#5f9a4c", 1.35))}<path d="M560 150Q640 130 712 156" fill="none" stroke="#7d5638" stroke-width="12" stroke-linecap="round"/>${at(622, 146, `${at(-24, -20, beggar)}${at(0, -22, beggar)}${at(24, -20, beggar)}<path d="M-52-22C-46 8 46 8 52-22 30-8-30-8-52-22Z" fill="#8a6238"/>`, 1.1)}
	${at(368, 292, hare(), 0.52)}${at(432, 296, `<g transform="scale(-1 1)">${hare("#a07c52")}</g>`, 0.52)}
	${at(150, 384, dog(), 1.02)}${at(556, 384, hissing, 1.05)}
	${when("gesang", `${label(340, 60, "Gesang", PAPER, BLUE, 38)}`)}${when("betteln", label(620, 44, "Betteln", PAPER, BROWN, 38))}${when("fauchen", `${label(370, 356, "Fauchen", PAPER, RED, 38)}`)}${when("hasen", label(400, 184, "Hasen", PAPER, GREEN, 38))}`,
};
