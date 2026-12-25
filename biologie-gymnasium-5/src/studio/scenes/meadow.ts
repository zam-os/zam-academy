// The meadow: six plants and the key to their names, what lives there and
// what it depends on, and what mowing changes.
import { lip } from "./flowers";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { bee, cow, earthworm, hedge, leaf } from "./nature";
import { at, type Picture, when } from "./picture";
import { arrow, cloud, sun, text, thermometer, tree } from "./props";

const card = "#fffdf6";

/* ---------- 1 six plants and a key ---------- */
const rays = (n: number, r: number, w: number, l: number, colour: string, edge: string): string => Array.from({ length: n }, (_, i) => `<ellipse cy="${-r}" rx="${w}" ry="${l}" fill="${colour}" stroke="${edge}" stroke-width="2" transform="rotate(${((i * 360) / n).toFixed(1)})"/>`).join("");
const toothed = '<path d="M0 0L-13-20-4-22-19-42-6-42-21-64-7-62-12-84 0-98 12-84 7-62 21-64 6-42 19-42 4-22 13-20Z" fill="#5f9a50" stroke="#47803a" stroke-width="3" stroke-linejoin="round"/>';
export const HEADS: Record<string, string> = {
	loewenzahn: `${rays(20, 26, 6, 17, "#f7c92a", "#d99a12")}${rays(12, 12, 5, 12, "#fbdc5c", "#d99a12")}`,
	margerite: `${rays(16, 28, 7, 17, "#fff", "#d5d9dc")}<circle r="15" fill="#f2b632" stroke="#c98a1c" stroke-width="3"/>`,
	klee: `${rays(14, 17, 5, 15, "#d0568f", "#a83a70")}${rays(8, 7, 5, 11, "#e889b4", "#a83a70")}`,
	hahnenfuss: `${rays(5, 17, 15, 18, "#ffd21f", "#d99a12")}${rays(5, 17, 3, 8, "#fff3a8", "#fff3a8")}<circle r="9" fill="#b9c94a" stroke="#8a9a2c" stroke-width="3"/>`,
};
const stem = (h: number, colour = "#6fa553", w = 8): string => `<path d="M0 0V${-h}" stroke="${colour}" stroke-width="${w}" stroke-linecap="round"/>`;
const three = (x: number, y: number, s = 1): string => at(x, y, [-70, 0, 70].map((t) => `<g transform="rotate(${t})"><ellipse cy="-19" rx="13" ry="19" fill="#5f9a50" stroke="#47803a" stroke-width="2.5"/><path d="M-8-15L0-24 8-15" fill="none" stroke="#cfe6b8" stroke-width="4"/></g>`).join(""), s);
const PLANTS: Record<string, string> = {
	loewenzahn: `${[-68, -34, 34, 68].map((t) => at(0, 0, toothed, 0.85, t)).join("")}${stem(190, "#a9cf8a", 11)}${at(0, -200, HEADS.loewenzahn)}`,
	margerite: `${at(0, -40, leaf(62, 14, "#5f9a50"), 1, -52)}${at(0, -80, leaf(52, 12, "#6fae5f"), 1, 50)}${stem(200)}${at(0, -210, HEADS.margerite)}`,
	klee: `${stem(170)}<path d="M0-60L-34-86M0-90L32-112" stroke="#6fa553" stroke-width="6"/>${three(-34, -84)}${three(32, -110)}${three(0, -20, 1.1)}${at(0, -182, HEADS.klee, 1.15)}`,
	salbei: `<path d="M0 0V-236" stroke="#5f8f4a" stroke-width="13"/><path d="M2 0V-236" stroke="#86b56a" stroke-width="5"/>${at(0, -24, leaf(66, 22, "#5f9a50"), 1, -66)}${at(0, -24, leaf(66, 22, "#5f9a50"), 1, 66)}${[104, 140, 176, 212].map((y) => at(0, -y, `${lip(1)}${lip(-1)}`, 0.62)).join("")}`,
	hahnenfuss: `${stem(196)}<path d="M0-90L36-146M0-60L-34-110" stroke="#6fa553" stroke-width="6"/>${[-60, -30, 0, 30, 60].map((t) => at(0, -8, leaf(58, 11, "#5f9a50"), 1, t)).join("")}${at(0, -204, HEADS.hahnenfuss, 1.1)}${at(38, -152, HEADS.hahnenfuss, 0.66)}${at(-36, -116, HEADS.hahnenfuss, 0.6)}`,
	wegerich: `${[-50, -22, 22, 50].map((t) => at(0, 0, `${leaf(112, 14, "#5f9a50")}<path d="M-5-14V-88M5-14V-88" stroke="#cfe6b8" stroke-width="2.5"/>`, 1, t)).join("")}${stem(178, "#8a9a5c", 6)}<ellipse cy="-196" rx="12" ry="28" fill="#6d5230"/><g fill="#f3ecd2">${[-19, -9, 9, 19].map((x) => `<circle cx="${x}" cy="${-190 - (x % 2 ? 6 : 0)}" r="5"/>`).join("")}</g>`,
};
/** The order in the row; the number is the last look in which a plant is left. */
const ROW: [id: string, x: number, until: number][] = [["wegerich", 70, 0], ["loewenzahn", 202, 1], ["margerite", 334, 1], ["salbei", 466, 2], ["klee", 598, 3], ["hahnenfuss", 730, 4]];
const upTo = (n: number): string => ["0", "1", "2", "3", "4"].slice(0, n + 1).join(" ");
const field = '<rect width="800" height="400" fill="#dbeef5"/><path d="M0 306Q200 290 400 302T800 298V400H0Z" fill="#8dc06a"/>';
export const herbs: Picture = {
	label: "Sechs Wiesenpflanzen nebeneinander: braune Ähre, gelbes Körbchen, weiße Blüte mit gelber Mitte, blauviolette Lippenblüten, rosa Köpfchen, gelbe Blüte mit fünf Kronblättern",
	art: `${field}${ROW.map(([id, x, until]) => at(x, 316, `${when(upTo(until), PLANTS[id])}${until < 4 ? when(["0", "1", "2", "3", "4"].slice(until + 1).join(" "), `<g opacity=".16">${PLANTS[id]}</g>`) : ""}`)).join("")}
	${["Welche ist es?", "Blüten bunt? Ja", "Körbchen? Nein", "Zwei Lippen? Nein", "3-teilige Blätter? Nein"].map((q, i) => when(String(i), label(400, 366, q, card, [INK, GREEN, RED, RED, RED][i], 38), "drop-in")).join("")}${when("4", '<path d="M664 60H796V330H664Z" fill="none" stroke="#f0912c" stroke-width="8"/>')}`,
};
const NAMES: [id: string, name: string][] = [["wegerich", "Spitzwegerich"], ["loewenzahn", "Löwenzahn"], ["margerite", "Margerite"], ["salbei", "Wiesen-Salbei"], ["klee", "Rot-Klee"], ["hahnenfuss", "Hahnenfuß"]];
export const named: Picture = {
	label: "Die sechs Wiesenpflanzen mit ihren Namen",
	// Names above and below in turn, each with a short line to its plant.
	art: `${field}${ROW.map(([id, x], i) => `<path d="M${x} ${i % 2 ? 60 : 330}V${i % 2 ? 110 : 300}" stroke="${INK}" stroke-width="4"/>${at(x, 312, PLANTS[id], 0.86)}`).join("")}${NAMES.map(([, name], i) => label([146, 150, 400, 424, 620, 684][i], i % 2 ? 36 : 362, name, card, [BROWN, BROWN, INK, "#4a3488", RED, BROWN][i], 35)).join("")}`,
};
const box = (x: number, y: number, w: number, word: string): string => `<rect x="${x - w / 2}" y="${y - 32}" width="${w}" height="64" rx="16" fill="#fffdf6" stroke="#33415c" stroke-width="5"/>${at(x, y, text(word, 38, INK))}`;
export const keyTree: Picture = {
	label: "Ein Schlüssel als Baum: Jede Frage teilt sich in ja und nein, am Ende stehen Pflanzen",
	art: `<rect width="800" height="400" fill="#eaf2e2"/>${arrow(340, 88, 230, 128, GREEN, 8)}${arrow(460, 88, 570, 128, RED, 8)}${arrow(170, 196, 110, 252, GREEN, 8)}${arrow(236, 196, 296, 252, RED, 8)}${arrow(566, 196, 506, 252, GREEN, 8)}${arrow(632, 196, 692, 252, RED, 8)}
	${box(400, 52, 260, "Körbchen?")}${box(202, 160, 250, "Milchsaft?")}${box(600, 160, 260, "vierkantig?")}
	${at(236, 76, text("ja", 38, GREEN))}${at(572, 76, text("nein", 38, RED))}${at(88, 222, text("ja", 38, GREEN))}${at(330, 218, text("nein", 38, RED))}${at(482, 222, text("ja", 38, GREEN))}${at(734, 218, text("nein", 38, RED))}
	${at(104, 320, HEADS.loewenzahn, 1.3)}${at(300, 320, HEADS.margerite, 1.3)}${at(500, 326, `${lip(1)}${lip(-1)}`, 0.8)}${at(700, 300, text("nächste", 38, BROWN))}${at(700, 344, text("Frage", 38, BROWN))}`,
};

/* ---------- 2 what lives here and what it depends on ---------- */
const mouse = '<path d="M34 4C60 6 66-14 84-8" fill="none" stroke="#b08a7a" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="-10" rx="38" ry="22" fill="#9a7a5a"/><circle cx="-36" cy="-14" r="17" fill="#a8886a"/><circle cx="-28" cy="-31" r="10" fill="#c9a08a"/><circle cx="-41" cy="-17" r="3.5" fill="#2a2430"/><circle cx="-53" cy="-11" r="3.5" fill="#2a2430"/><path d="M-18 10v6M14 10v6" stroke="#b08a7a" stroke-width="6" stroke-linecap="round"/>';
const blades = Array.from({ length: 27 }, (_, i) => `<path d="M${16 + i * 30} 246Q${10 + i * 30 + (i % 3) * 8} 214 ${6 + i * 30 + (i % 4) * 9} ${190 - (i % 5) * 9}" fill="none" stroke="${i % 2 ? "#5fa04a" : "#76b356"}" stroke-width="6" stroke-linecap="round"/>`).join("");
const soil = '<path d="M0 240H800V400H0Z" fill="#8a6240"/><path d="M0 240H800V254H0Z" fill="#5f9a45"/><g fill="#6d4a2e"><circle cx="80" cy="370" r="10"/><circle cx="292" cy="300" r="8"/><circle cx="520" cy="374" r="9"/><circle cx="742" cy="290" r="9"/><circle cx="420" cy="380" r="7"/></g>';
const tagged = (id: string, x: number, y: number, word: string, alive: boolean): string => when(id, label(x, y, word, card, alive ? GREEN : BLUE, 38), "drop-in");
export const meadow: Picture = {
	label: "Schnitt durch eine Wiese: oben Sonne, Regenwolke, Kleeblüte und Hummel, unten im Boden ein Regenwurm und eine Feldmaus",
	art: `<rect width="800" height="400" fill="#cfe9f5"/>${sun(84, 72, 40)}${at(360, 66, cloud("#a9b6c4"), 1)}<path d="M320 104l-8 24M350 108l-8 24M380 104l-8 24" stroke="#4a9fd0" stroke-width="7" stroke-linecap="round"/>${blades}${soil}
	<g class="sway">${at(560, 246, PLANTS.klee, 0.72)}</g><g class="sway">${at(210, 246, PLANTS.margerite, 0.62)}</g>${at(660, 92, `<g class="flutter">${bee()}</g>`, 1.7)}
	${at(262, 318, earthworm(), 1)}<path d="M536 336C536 282 700 282 706 336 706 376 536 376 536 336Z" fill="#5a3d24"/>${at(626, 344, mouse, 0.95)}
	${tagged("sonne", 104, 150, "Licht", false)}${tagged("regen", 400, 158, "Regen", false)}${tagged("boden", 430, 306, "Boden", false)}${tagged("hummel", 690, 40, "Hummel", true)}${tagged("klee", 640, 200, "Klee", true)}${tagged("wurm", 136, 367, "Regenwurm", true)}`,
};
/** Degrees at 11 o'clock; rows: open meadow, edge of the wood. */
export const DEGREES = [[24, 21], [17, 18]];
export const measure: Picture = {
	label: "Links offene Wiese in der Sonne, rechts der schattige Waldrand; ein Thermometer steht am Boden oder an einem Stab in einem Meter Höhe",
	art: `<rect width="400" height="400" fill="#cfe9f5"/><rect x="400" width="400" height="400" fill="#a9c7c4"/>${sun(70, 66, 36)}<path d="M0 330H400V400H0Z" fill="#8dc06a"/><path d="M400 330H800V400H400Z" fill="#5f8a55"/>${at(480, 336, tree("#4f8a4a", 1.9))}${at(730, 336, tree("#3f7a40", 2.1))}${at(60, 334, PLANTS.margerite, 0.5)}${at(130, 334, PLANTS.hahnenfuss, 0.5)}${at(340, 334, PLANTS.klee, 0.5)}<path d="M400 0V400" stroke="#fff" stroke-width="10"/>
	${[0, 1].map((o) => [0, 1].map((h) => when(`o${o}+h${h}`, `${at(230 + o * 384, h ? 226 : 336, `${h ? '<path d="M0 0V112" stroke="#7a5636" stroke-width="11"/>' : ""}${thermometer(120, (DEGREES[o][h] - 11) * 7)}`)}${label(230 + o * 370, 370, `${DEGREES[o][h]} °C`, card, RED, 44)}`)).join("")).join("")}
	${label(252, 44, "offene Wiese", card, GREEN, 36)}${label(640, 44, "Waldrand", card, GREEN, 36)}`,
};
export const ecosystem: Picture = {
	label: "Zwei Kreise: links Sonne, Regen und Boden, rechts Klee, Hummel und Regenwurm; zusammen bilden sie ein Ökosystem",
	art: `<rect width="800" height="400" fill="#eaf2e2"/><circle cx="222" cy="180" r="156" fill="#cfe4f2" stroke="#4a86b8" stroke-width="6"/><circle cx="578" cy="180" r="156" fill="#d6ecc6" stroke="#5f9a50" stroke-width="6"/>${sun(160, 130, 30)}${at(284, 126, cloud("#a9b6c4"), 0.7)}<path d="M262 158l-6 18M284 160l-6 18M306 158l-6 18" stroke="#4a9fd0" stroke-width="6" stroke-linecap="round"/><path d="M136 262Q222 234 308 262L290 300H154Z" fill="#8a6240"/>
	${at(530, 252, PLANTS.klee, 0.72)}${at(646, 116, bee(), 1.5)}${at(632, 262, earthworm(), 0.7)}<path d="M378 180H422M400 158V202" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
	${label(190, 366, "Lebensraum", card, BLUE, 38)}${label(586, 366, "Lebensgemeinschaft", card, GREEN, 38)}`,
};

/* ---------- 3 mowing ---------- */
export const bale = '<ellipse cx="0" cy="0" rx="25" ry="25" fill="#cfae4e" stroke="#96762a" stroke-width="4"/><path d="M0 0m-13 0a13 13 0 1 0 13-13" fill="none" stroke="#96762a" stroke-width="4"/>';
/** What a meadow yields when it is mown once, twice, four or five times. */
export const CUTS = [1, 2, 4, 5];
export const YIELD = [1, 2, 4, 5];
export const KINDS = [6, 5, 2, 1];
const BED: [string, number, number][] = [["margerite", 120, 0.52], ["klee", 238, 0.5], ["salbei", 344, 0.52], ["hahnenfuss", 448, 0.52], ["loewenzahn", 60, 0.42], ["wegerich", 398, 0.46]];
const turf = (y: number, h: number, from: number, to: number): string => `<g stroke="#5fa04a" stroke-width="5" stroke-linecap="round">${Array.from({ length: Math.floor((to - from) / 17) }, (_, i) => `<path d="M${from + i * 17} ${y}l${(i % 3) * 4 - 4} ${-h - (i % 4) * 4}"/>`).join("")}</g>`;
export const mowing: Picture = {
	label: "Eine Wiese, daneben zwei Säulen für Futter und Arten; je öfter gemäht wird, desto mehr Heuballen und desto weniger Blumen",
	art: `<rect width="800" height="400" fill="#cfe9f5"/>${sun(66, 60, 32)}<path d="M0 262Q260 240 520 258V400H0Z" fill="#8dc06a"/>
	${CUTS.map((_, i) => when(String(i), `${turf(296, [34, 28, 14, 9][i], 20, 510)}${BED.slice(0, KINDS[i]).map(([id, x, s]) => at(x, 300, PLANTS[id], s)).join("")}${i < 2 ? at(300, 130, `<g class="flutter">${bee()}</g>`, 1.4) : ""}${i === 0 ? at(176, 116, `<g class="flutter">${bee()}</g>`, 1.1) : ""}${Array.from({ length: YIELD[i] }, (_, k) => at(60 + k * 62, 352, bale)).join("")}`)).join("")}
	<rect x="530" width="270" height="400" fill="#fffdf6"/><path d="M560 316H780" stroke="${INK}" stroke-width="5"/>${CUTS.map((_, i) => when(String(i), `<path d="M584 314V${314 - YIELD[i] * 44}H644V314Z" fill="#cfae4e"/><path d="M696 314V${314 - KINDS[i] * 38}H756V314Z" fill="#6fae5f"/>`)).join("")}${at(614, 346, text("Futter", 38, BROWN))}${at(726, 346, text("Arten", 38, GREEN))}
	${CUTS.map((n, i) => when(String(i), label(292, 44, `${n}-mal im Jahr`, card, INK, 40))).join("")}`,
};
export const bushes: Picture = {
	label: "Links eine gemähte Wiese mit einer Kuh, rechts dieselbe Fläche viele Jahre später mit Sträuchern und Bäumen",
	art: `<rect width="800" height="400" fill="#cfe9f5"/><path d="M0 290H800V400H0Z" fill="#8dc06a"/>${turf(300, 12, 10, 392)}${at(220, 316, cow(), 1.25)}${at(500, 306, hedge(120), 1)}${at(610, 316, tree("#5f9a50", 1.7))}${at(730, 316, tree("#4f8a45", 2.1))}${at(662, 330, hedge(130, "#5f9a50"), 0.9)}<path d="M400 0V400" stroke="#fff" stroke-width="12"/>${label(200, 60, "mit Mähen", card, GREEN, 38)}${label(600, 44, "ohne Menschen", card, BROWN, 38)}`,
};
/** Four meadows of a farm; n of them are mown late and seldom. */
export const farmFood = (n: number): number => 8 - n;
const plot = (rich: boolean): string => `<path d="M-86 44L-66-44H66L86 44Z" fill="${rich ? "#a5cf7c" : "#6fae4f"}" stroke="#fff" stroke-width="6"/>${rich ? [["margerite", -44], ["klee", 0], ["salbei", 44]].map(([id, x]) => at(x as number, 36, PLANTS[id as string], 0.32)).join("") : '<path d="M-60 26L-48-30M-30 26L-24-30M0 26V-30M30 26L24-30M60 26L48-30" stroke="#8fcf6a" stroke-width="7"/>'}`;
export const farm: Picture = {
	label: "Vier Wiesen eines Hofs, manche kurz gemäht, manche voller Blumen; darunter die Heuballen",
	art: `<rect width="800" height="400" fill="#cfe9f5"/><path d="M0 90Q400 60 800 90V400H0Z" fill="#9ccf78"/>${[0, 1, 2, 3].map((k) => at(110 + k * 194, 190, [0, 1, 2, 3, 4].map((n) => when(`n${n}`, plot(k >= 4 - n))).join(""))).join("")}
	${[0, 1, 2, 3, 4].map((n) => when(`n${n}`, `${Array.from({ length: farmFood(n) }, (_, k) => at(54 + k * 60, 330, bale)).join("")}${label(690, 330, `${farmFood(n)} Ballen`, card, BROWN, 38)}${Array.from({ length: n }, (_, k) => at(690 - k * 194, 78, `<g class="flutter">${bee()}</g>`, 1.1)).join("")}`)).join("")}`,
};
export const strip: Picture = {
	label: "Ein Traktor mäht eine Wiese, am Rand bleibt ein breiter Streifen mit Blumen und Bienen stehen",
	art: `<rect width="800" height="400" fill="#cfe9f5"/><path d="M0 200H800V400H0Z" fill="#7dba5a"/>${turf(236, 10, 10, 800)}${at(230, 260, '<path d="M-60-16H50V-58H8L-6-104H-56Z" fill="#c9443e"/><path d="M-48-96H-14L-4-60H-48Z" fill="#dff1f8"/><circle cx="-36" cy="-4" r="34" fill="#2b2f3a"/><circle cx="-36" cy="-4" r="14" fill="#f2b632"/><circle cx="40" cy="6" r="22" fill="#2b2f3a"/><circle cx="40" cy="6" r="9" fill="#f2b632"/>', 1.1)}${at(420, 262, bale)}${at(486, 262, bale)}
	<path d="M0 316H800V400H0Z" fill="#a5cf7c"/>${["margerite", "klee", "salbei", "hahnenfuss", "margerite", "klee", "salbei"].map((id, i) => at(60 + i * 114, 398, PLANTS[id], 0.46)).join("")}${at(600, 262, `<g class="flutter">${bee()}</g>`, 1.2)}${at(716, 246, `<g class="flutter">${bee()}</g>`, 1.2)}${label(560, 60, "blühender Rand", card, GREEN, 40)}`,
};
