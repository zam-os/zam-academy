// Energy: what the body needs it for, what it takes in and how to eat well.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { arrow, cross, heart, indoor, outdoor, pane, table, text, thermometer, tick } from "./props";

const card = "#fffdf6";
const kitchen = indoor("#fdf0dc", "#d9b98a", "#b98f5c");

/* ---------- 1 a day and its energy ---------- */
const football = '<g class="spin"><circle r="24" fill="#fff" stroke="#33415c" stroke-width="4"/><path d="M0-9L9-3 5 8H-5L-9-3Z" fill="#33415c"/><path d="M0-9V-23M9-3L22-8M5 8L13 20M-5 8L-13 20M-9-3L-22-8" stroke="#33415c" stroke-width="3"/></g>';
const asleep = `${at(120, 100, pane(120, 110, "#26305c"))}<path d="M126 72a26 26 0 1 0 14 42 32 32 0 0 1-14-42Z" fill="#ffe9a8"/><path d="M60 360V230M500 360V280" stroke="#8a5a33" stroke-width="18" stroke-linecap="round"/><rect x="52" y="318" width="456" height="30" rx="10" fill="#b8783f"/><rect x="66" y="276" width="440" height="46" rx="16" fill="#fff"/><rect x="74" y="238" width="126" height="54" rx="24" fill="#fffdf6" stroke="#d3dbe3" stroke-width="4"/>
	<circle cx="160" cy="226" r="42" fill="#b87c50"/><g fill="#241a18"><circle cx="122" cy="212" r="20"/><circle cx="132" cy="194" r="19"/><circle cx="154" cy="184" r="20"/><circle cx="176" cy="190" r="15"/></g><path d="M150 230q8 7 16 0M178 230q7 6 13 0M164 248q8 6 16 0" fill="none" stroke="#3a2418" stroke-width="4" stroke-linecap="round"/><path d="M190 262C260 214 420 222 506 266V318H190Z" fill="#5b8fc4"/><path d="M226 256Q340 226 480 268" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/><g class="waves">${[0, 1, 2].map((i) => `<g style="--i:${i}">${at(226 + i * 34, 164 - i * 34, text("z", 36 + i * 8, "#fff"))}</g>`).join("")}</g>`;
const LEVEL = [1, 2, 3, 5];
export const day: Picture = {
	label: "Malik in vier Momenten des Tages, rechts ein Balken, der zeigt, wie viel Energie sein Körper gerade braucht",
	art: `${when("0", `${indoor("#3c4a80", "#6b5a7a", "#4f4260")}${asleep}`)}${when("1", `${kitchen}${at(300, 384, figure("malik", { mood: "think" }), 1.7)}${at(300, 392, table(400, "#c98a55", 120))}${at(330, 266, '<path d="M-60 0L-44-24H50L60 0Z" fill="#fff" stroke="#9fb0bd" stroke-width="4"/><path d="M-30-14H34" stroke="#5b7fc4" stroke-width="5"/>')}`)}${when("2 3", outdoor("#a9d8ea", "#e9f4e6", "#a9cf8c", "#86bb6c"))}${when("2", `${at(290, 384, figure("malik", { left: [-50, -84, -34, -66], right: [48, -88, 58, -74] }), 1.7)}<path d="M120 384H470" stroke="#fff" stroke-width="7" stroke-dasharray="30 20" opacity=".8"/>`)}${when("3", `${at(280, 372, figure("malik", { left: [-60, -128, -72, -152], right: [60, -120, 78, -134], mood: "happy" }), 1.7)}${at(470, 300, football, 1.5)}<path d="M390 352Q420 330 440 316" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 14"/>`)}
	<rect x="548" y="14" width="240" height="372" rx="22" fill="#fffdf6" opacity=".95"/>${label(668, 48, "Energie", card, BROWN, 42)}
	${LEVEL.map((n, i) => when(String(i), Array.from({ length: 5 }, (_, k) => `<rect x="588" y="${246 - k * 40}" width="160" height="32" rx="8" fill="${k < n ? "#f0912c" : "#eae5d8"}"/>`).join(""))).join("")}
	<g class="blood">${at(610, 330, heart(1.5))}</g>${at(712, 330, text("37 °C", 42, RED))}`,
};
const mini = (s: number): string => at(0, 0, figure("romy", {}), s);
export const uses: Picture = {
	label: "Vier Felder: ein Fuß mit Ball, ein Kind, das größer wird, ein Pflaster auf dem Knie und ein Thermometer mit 37 Grad",
	art: `<rect width="800" height="400" fill="#fbf0e2"/><path d="M200 0V400M400 0V400M600 0V400" stroke="#fff" stroke-width="12"/>
	${at(74, 262, '<path d="M-20-160L-6-40 10 20" stroke="#3f5a50" stroke-width="50" stroke-linecap="round" fill="none"/><path d="M-14 26H46Q62 26 60 44H-14Z" fill="#f7f2e6" stroke="#b9ad93" stroke-width="4"/>')}${at(156, 268, football, 1.2)}
	${at(248, 312, mini(0.62))}${at(338, 312, mini(1.05))}${arrow(262, 178, 296, 124, GREEN, 9)}
	${at(500, 190, '<path d="M-30-150C-34-60-40-30-34 10-30 60-24 90-22 130H34C36 90 44 50 42 6 40-40 36-70 40-150Z" fill="#f0c9a8"/><path d="M-26-8Q4-34 34-6" fill="none" stroke="#d39a78" stroke-width="5"/><g transform="rotate(-24)"><rect x="-46" y="-2" width="92" height="36" rx="17" fill="#e8b48c" stroke="#b87c50" stroke-width="4"/><rect x="-17" y="2" width="34" height="28" rx="4" fill="#fff"/></g>')}
	${at(700, 262, thermometer(190, 128))}${at(746, 150, text("37", 40, RED))}
	${label(110, 356, "Bewegung", card, BROWN, 36)}${label(300, 40, "Wachstum", card, GREEN, 36)}${label(500, 356, "Heilung", card, RED, 36)}${label(700, 356, "Wärme", card, BROWN, 36)}`,
};
const pan = (fill: string, inside: string): string => `<path d="M-74 0L0-104 74 0" fill="none" stroke="#33415c" stroke-width="5"/>${inside}<path d="M-86 0H86Q70 38 0 38T-86 0Z" fill="${fill}" stroke="#33415c" stroke-width="5"/>`;
const TILT = "e0+v0 e1+v1 e2+v2|e0+v1 e1+v2|e0+v2|e1+v0 e2+v1|e2+v0".split("|");
const DROP = [0, -36, -62, 36, 62];
const places = (x: number, side: number): string => TILT.map((looks, i) => looks.split(" ").map((look) => `${look}:${x},${212 + side * DROP[i]}`).join(" ")).join(" ");
const bread = '<path d="M-34 0V-22C-40-36-26-42-14-42H16C30-42 42-36 34-22V0Z" fill="#c98a48" stroke="#8a5a28" stroke-width="4"/>';
export const balance: Picture = {
	label: "Eine Balkenwaage: links liegt die Energie aus der Nahrung, rechts die verbrauchte Energie",
	art: `${kitchen}<path d="M400 96V330" stroke="#33415c" stroke-width="16"/><path d="M300 352Q400 300 500 352Z" fill="#33415c"/>
	${TILT.map((looks, i) => when(looks, `<path d="M210 ${108 + DROP[i]}L590 ${108 - DROP[i]}" stroke="#33415c" stroke-width="15" stroke-linecap="round"/>`)).join("")}<circle cx="400" cy="108" r="18" fill="#f0912c"/>
	${move(places(210, 1), pan("#f2c14a", `${bread}${when("e1 e2", at(-44, 0, bread, 0.8))}${when("e1 e2", at(44, 0, bread, 0.8))}${when("e2", `${at(-22, -34, bread, 0.8)}${at(24, -34, bread, 0.8)}`)}`))}
	${move(places(590, -1), pan("#7cc4e8", `${when("v0", at(0, -26, '<rect x="-36" y="-22" width="72" height="46" rx="6" fill="#33415c"/><rect x="-29" y="-15" width="58" height="32" fill="#7fc4e8"/>'))}${when("v1", at(0, -24, football, 0.9))}${when("v2", `${at(-32, -22, football, 0.85)}${at(32, -22, football, 0.85)}${at(0, -62, football, 0.85)}`)}`))}
	${label(130, 366, "gegessen", card, BROWN, 38)}${label(672, 366, "verbraucht", card, BLUE, 38)}
	${when(TILT[0], label(400, 40, "im Gleichgewicht", card, GREEN, 38))}${when(`${TILT[3]} ${TILT[4]}`, label(400, 40, "Der Rest wird zu Fett.", card, BROWN, 38))}${when(`${TILT[1]} ${TILT[2]}`, label(400, 40, "Es fehlt Energie.", card, RED, 38))}`,
};

/* ---------- 2 what happens in a cell ---------- */
const sugar = '<path d="M0-34L30-17V17L0 34-30 17V-17Z" fill="#fff3c4" stroke="#c98a00" stroke-width="7" stroke-linejoin="round"/>';
const pairOf = (colour: string): string => `<circle cx="-15" r="19" fill="${colour}" stroke="#fff" stroke-width="3"/><circle cx="15" r="19" fill="${colour}" stroke="#fff" stroke-width="3"/>`;
const carbon = '<circle cx="-28" r="17" fill="#2f7fd0" stroke="#fff" stroke-width="3"/><circle cx="28" r="17" fill="#2f7fd0" stroke="#fff" stroke-width="3"/><circle r="20" fill="#5a5f6b" stroke="#fff" stroke-width="3"/>';
const water = '<path d="M0-34C-20-6-26 6-26 18A26 26 0 0 0 26 18C26 6 20-6 0-34Z" fill="#7cc4e8" stroke="#3f8fb0" stroke-width="5"/>';
export const cellFire: Picture = {
	label: "Eine große Zelle; von links kommen Traubenzucker und Sauerstoff, rechts verlassen Kohlenstoffdioxid und Wasser die Zelle",
	art: `<rect width="800" height="400" fill="#fdeee6"/>${when("z1+s1", '<g class="flicker"><circle cx="400" cy="200" r="166" fill="#ffd9a0" opacity=".6"/><circle cx="400" cy="200" r="146" fill="#ffc46a" opacity=".6"/></g>')}
	<path d="M300 200C300 120 350 86 410 90S508 140 504 206 460 312 396 310 300 274 300 200Z" fill="#f9c9b8" stroke="#c4686c" stroke-width="8"/><circle cx="438" cy="250" r="30" fill="#a86a94"/>
	${when("z1+s1", '<path d="M412 116L366 196H398L380 268 446 176H412L432 116Z" fill="#fff27a" stroke="#c98a00" stroke-width="6" stroke-linejoin="round"/>')}
	${when("z1", `${at(150, 122, sugar, 1.15)}${arrow(200, 130, 296, 152, "#c98a00", 11)}${label(166, 40, "Traubenzucker", card, BROWN, 36)}`, "drop-in")}
	${when("s1", `${at(150, 268, pairOf("#2f7fd0"), 1.1)}${arrow(200, 262, 294, 236, "#2f7fd0", 11)}${label(150, 340, "Sauerstoff", card, BLUE, 36)}`, "drop-in")}
	${when("z1+s1", `${at(650, 122, carbon, 1.1)}${arrow(510, 152, 590, 130, "#5a5f6b", 11)}${label(634, 40, "Kohlenstoffdioxid", card, INK, 36)}${at(640, 268, water, 1.05)}${arrow(508, 238, 590, 264, "#3f8fb0", 11)}${label(640, 340, "Wasser", card, BLUE, 36)}${label(400, 366, "Energie!", card, RED, 42)}`, "drop-in")}
	${when("z0+s0 z0+s1 z1+s0", label(400, 366, "nichts passiert", card, INK, 38))}`,
};

/* ---------- 3 nutrients ---------- */
const noodle = (x: number, y: number, turn: number): string =>
	at(x, y, '<path d="M-24-8q8-10 16 0t16 0 16 0M-24 6q8-10 16 0t16 0 16 0" fill="none" stroke="#c98f3f" stroke-width="9" stroke-linecap="round"/>', 1, turn);
const lentils = Array.from({ length: 22 }, (_, i) => `<ellipse cx="${330 + ((i * 37) % 88)}" cy="${204 + ((i * 23) % 70)}" rx="10" ry="8" fill="${i % 2 ? "#8a5a2a" : "#a8743a"}"/>`).join("");
const LAMPS: [id: string, name: string, colour: string][] = [["a", "Kohlenhydrate", "#f0b52a"], ["b", "Eiweiße", "#d2623a"], ["c", "Fette", "#e8c93a"], ["d", "Vitamine & Co.", "#3f9f45"]];
export const meal: Picture = {
	label:
		"Ein großer Teller, auf den Nudeln, Linsen, Öl und Paprika kommen können, daneben vier Lampen für Kohlenhydrate, Eiweiße, Fette und Vitamine",
	art: `<rect width="800" height="400" fill="#f3dfc0"/><path d="M0 110H800M0 250H800" stroke="#e6cda6" stroke-width="5"/><g transform="translate(-6 24) scale(.9)"><ellipse cx="256" cy="222" rx="202" ry="160" fill="#fffdf6" stroke="#cfd6de" stroke-width="6"/><ellipse cx="256" cy="222" rx="154" ry="118" fill="#f4f1ea"/>
	${when("a1", `${[[170, 190, 10], [206, 232, -24], [164, 262, 18], [232, 186, 40], [240, 280, -8], [200, 150, -12], [134, 226, 60]].map(([x, y, t]) => noodle(x, y, t)).join("")}`, "drop-in")}
	${when("b1", lentils, "drop-in")}
	${when("c1", `<g fill="#d8b51c" opacity=".75"><ellipse cx="262" cy="236" rx="22" ry="11"/><ellipse cx="300" cy="196" rx="15" ry="8"/><ellipse cx="220" cy="258" rx="17" ry="8"/></g>${at(70, 176, '<path d="M-14-110V-146H14V-110C36-92 38-80 38-62V40H-38V-62C-38-80-36-92-14-110Z" fill="#d8c04a" stroke="#8a7a1c" stroke-width="5"/><rect x="-28" y="-46" width="56" height="54" fill="#fffdf6"/><path d="M-4-6C-22-20-10-38 8-36 18-20 8-6-4-6Z" fill="#6b8f2a"/>', 0.86)}`, "drop-in")}
	${when("d1", `<g fill="none" stroke-width="13" stroke-linecap="round"><path d="M272 312q26 16 54-4" stroke="#d2322a"/><path d="M330 300q26 4 44-20" stroke="#3f9f45"/><path d="M286 292q18 10 36-2" stroke="#f0b52a"/></g>${at(446, 116, '<path d="M-32-70H32L24 30H-24Z" fill="#dff1f8" stroke="#7fb0c9" stroke-width="5"/><path d="M-29-40H29L23 27H-23Z" fill="#7cc4e8"/>', 0.95)}`, "drop-in")}</g>
	${LAMPS.map(([id, name, colour], i) => `<circle cx="462" cy="${62 + i * 92}" r="27" fill="#cfc4ae" stroke="#33415c" stroke-width="6"/>${when(`${id}1`, `<circle cx="462" cy="${62 + i * 92}" r="27" fill="${colour}" stroke="#33415c" stroke-width="6"/><circle cx="462" cy="${62 + i * 92}" r="35" fill="none" stroke="${colour}" stroke-width="7" opacity=".6"/>`)}${label(650, 62 + i * 92, name, "#fffdf6", INK, 36)}`).join("")}`,
};

const bar = (x: number, height: number, colour: string, value: string, name: string): string =>
	`<rect x="${x - 74}" y="${318 - height}" width="148" height="${height}" rx="10" fill="${colour}"/>${at(x, 296 - height, text(value, 46, INK))}${label(x, 356, name, card, INK, 38)}`;
export const grams: Picture = {
	label: "Drei Säulen: Ein Gramm Kohlenhydrate und ein Gramm Eiweiß liefern je 17 Kilojoule, ein Gramm Fett 37 Kilojoule",
	art: `<rect width="800" height="400" fill="#fbf3e4"/><path d="M40 318H760" stroke="#33415c" stroke-width="6"/>${bar(172, 110, "#f0b52a", "17 kJ", "Kohlenhydrate")}${bar(446, 110, "#d2623a", "17 kJ", "Eiweiß")}${bar(670, 239, "#e8c93a", "37 kJ", "Fett")}${label(300, 48, "Energie in 1 Gramm", card, BROWN, 40)}`,
};
/** Grams of carbohydrates and of fat in the muesli bar. */
export const CARBS = [0, 10, 20];
export const FATS = [0, 5, 10];
export const barEnergy = (carbs: number, fat: number): number => 17 * CARBS[carbs] + 37 * FATS[fat];
const grainX = (i: number, n: number): number => 60 + (i % 7) * 50 + n * 18;
const grainY = (i: number, n: number): number => 170 + Math.floor(i / 7) * 48 + ((i * 11 + n * 19) % 36);
export const muesli: Picture = {
	label: "Links ein Müsliriegel, der sich füllt, rechts eine Säule, die seine Energie zeigt",
	art: `${kitchen}${at(230, 210, '<rect x="-180" y="-64" width="360" height="128" rx="24" fill="#e9d3ad" stroke="#a87b3c" stroke-width="6"/>')}${[1, 2].map((n) => when(n === 1 ? "k1 k2" : "k2", Array.from({ length: 14 }, (_, i) => `<ellipse cx="${grainX(i, n)}" cy="${grainY(i, n)}" rx="15" ry="9" fill="#f0b52a" stroke="#c98a00" stroke-width="3" transform="rotate(${(i * 40) % 180} ${grainX(i, n)} ${grainY(i, n)})"/>`).join(""), "drop-in")).join("")}${[1, 2].map((n) => when(n === 1 ? "f1 f2" : "f2", Array.from({ length: 5 }, (_, i) => at(66 + i * 66 + n * 22, n === 1 ? 192 - (i % 2) * 14 : 236 + (i % 2) * 12, '<path d="M-18 4C-20-14 12-20 20-4 22 12-10 18-18 4Z" fill="#a8602a" stroke="#74401a" stroke-width="4"/>')).join(""), "drop-in")).join("")}
	<rect x="500" y="20" width="280" height="360" rx="20" fill="#fffdf6"/><path d="M530 340H750" stroke="#33415c" stroke-width="6"/>
	${CARBS.map((_, k) => FATS.map((__, f) => { const low = (17 * CARBS[k]) / 3; const high = (37 * FATS[f]) / 3; return when(`k${k}+f${f}`, `${low ? `<rect x="570" y="${337 - low}" width="140" height="${low}" fill="#f0b52a"/>` : ""}${high ? `<rect x="570" y="${337 - low - high}" width="140" height="${high}" fill="#a8602a"/>` : ""}${at(640, 316 - low - high, text(`${barEnergy(k, f)} kJ`, 44, INK))}`); }).join("")).join("")}`,
};

/* ---------- 4 the pyramid and a lunch box ---------- */
const STEPS = [372, 304, 236, 168, 96, 12];
const half = (y: number): number => (290 * (y - 12)) / 360;
const layer = (i: number, fill: string): string => { const [low, high] = [STEPS[i], STEPS[i + 1]]; return `<path d="M${310 - half(low)} ${low}L${310 - half(high)} ${high}H${310 + half(high)}L${310 + half(low)} ${low}Z" fill="${fill}" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`; };
const glass = '<path d="M-18-46H18L14 0H-14Z" fill="#bfe3f2" stroke="#3f8fb0" stroke-width="4"/>';
const bottleArt = '<path d="M-9-58H9V-44L15-34V0H-15V-34L-9-44Z" fill="#8fd0e8" stroke="#3f8fb0" stroke-width="4"/>';
const FOOD = [
	`${at(110, 366, glass)}${at(190, 368, bottleArt, 0.95)}${at(270, 366, glass)}${at(350, 368, bottleArt, 0.95)}${at(430, 366, glass)}${at(510, 366, '<path d="M-20-32H16V-6Q16 0 8 0H-12Q-20 0-20-6Z" fill="#fff" stroke="#8a9aa8" stroke-width="4"/><path d="M16-26q14 0 12 10t-14 8" fill="none" stroke="#8a9aa8" stroke-width="4"/>')}`,
	`${at(150, 272, '<path d="M-30 0C-10-14 20-8 34 0 20 8-10 14-30 0Z" fill="#ef8a2f"/><path d="M-30 0l-16-9M-30 0h-18M-30 0l-16 9" stroke="#4f9150" stroke-width="5" stroke-linecap="round"/>')}${at(232, 276, '<circle r="21" fill="#d2423a"/><path d="M0-20Q2-32 10-34" stroke="#6b4a2a" stroke-width="5" fill="none"/>')}${at(312, 298, '<path d="M-7 0V-24H7V0Z" fill="#a9c97a"/><g fill="#3f8a45"><circle cx="-17" cy="-30" r="14"/><circle cx="17" cy="-30" r="14"/><circle cy="-40" r="16"/></g>')}${at(392, 274, '<path d="M-20-10C-26-22 26-22 20-10 26 10 10 24 0 20-10 24-26 10-20-10Z" fill="#e4b52a"/><path d="M0-16V-28" stroke="#4f9150" stroke-width="7" stroke-linecap="round"/>')}${at(464, 274, '<path d="M-26 8Q0 26 28-10 8 6-20-2Z" fill="#f7dc4a" stroke="#c9a91c" stroke-width="3"/>')}`,
	`${at(216, 228, bread, 1.05)}${at(296, 206, '<ellipse rx="28" ry="19" fill="#d9b26a" stroke="#a8803a" stroke-width="3"/><circle cx="-8" cy="-4" r="2.5" fill="#a8803a"/><circle cx="8" cy="5" r="2.5" fill="#a8803a"/>')}${at(382, 206, '<path d="M-34-10q9-11 17 0t17 0 17 0 17 0M-34 6q9-11 17 0t17 0 17 0 17 0" fill="none" stroke="#e0a52a" stroke-width="8" stroke-linecap="round"/>')}`,
	`${at(262, 162, '<path d="M-13-46H13V0H-13Z" fill="#fff" stroke="#9cc0cc" stroke-width="4"/><path d="M-13-30H13" stroke="#5b8fc4" stroke-width="7"/>')}${at(312, 140, '<path d="M-26 0C-14-16 10-14 20 0 10 14-14 16-26 0ZM18 0L34-12V12Z" fill="#7d9fb5"/><circle cx="-14" cy="-3" r="3" fill="#fff"/>')}${at(368, 158, '<path d="M0-34C13-34 18-18 18-11A18 13 0 0 1-18-11C-18-18-13-34 0-34Z" fill="#f6dfc0" stroke="#cfa968" stroke-width="3"/>')}`,
	`${at(310, 76, '<path d="M-15 0L-31-11V11ZM15 0L31-11V11Z" fill="#e2608c"/><circle r="16" fill="#f28fb0" stroke="#c23b6a" stroke-width="3"/>')}`,
];
const TINT = ["#8fcfe6", "#9fd08a", "#cfe08a", "#f7d774", "#ef9a86"];
export const pyramid: Picture = {
	label: "Eine Pyramide mit fünf Stufen: unten Getränke, darüber Gemüse und Obst, Brot und Kartoffeln, dann Milch, Fisch und Ei, oben Süßes",
	art: `<rect width="800" height="400" fill="#f7f1e4"/>${TINT.map((_, i) => layer(i, "#e6dfd0")).join("")}${TINT.map((tint, i) => when("abcde"[i], layer(i, tint))).join("")}${FOOD.join("")}
	${when("a", `<path d="M590 176V366" stroke="${GREEN}" stroke-width="11" stroke-linecap="round"/>${label(706, 270, "reichlich", card, GREEN, 36)}`)}${when("d", `<path d="M590 104V160" stroke="#c98a00" stroke-width="11" stroke-linecap="round"/>${label(706, 132, "mäßig", card, BROWN, 36)}`)}${when("e", `<path d="M590 20V88" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>${label(706, 54, "sparsam", card, RED, 36)}`)}`,
};
const soda = '<path d="M-24-230V-262H24V-230C54-206 58-180 58-150V0H-58V-150C-58-180-54-206-24-230Z" fill="#f0a03a" stroke="#a8641a" stroke-width="6"/><rect x="-29" y="-280" width="58" height="22" rx="5" fill="#c23a2b"/><path d="M-58-140H58V-52H-58Z" fill="#fffdf6"/><g fill="#fff" opacity=".7"><circle cx="-30" cy="-22" r="7"/><circle cx="8" cy="-32" r="5"/><circle cx="34" cy="-16" r="7"/><circle cx="-10" cy="-172" r="5"/><circle cx="24" cy="-190" r="6"/></g>';
const croissant = '<path d="M-74 26C-80-30-30-60 0-60S80-30 74 26C60 14 44 4 30 0 12-8-12-8-30 0-44 4-60 14-74 26Z" fill="#d9943f" stroke="#9c6320" stroke-width="5"/><path d="M-34-46L-30 0M0-60V-6M34-46L30 0" stroke="#9c6320" stroke-width="5"/><path d="M-52-24q26-20 40-8M12-30q24-8 40 10" stroke="#5c3520" stroke-width="9" fill="none" stroke-linecap="round"/>';
const sandwich = '<path d="M-74 30V-20C-90-50-60-62-30-60H34C64-62 88-48 74-20V30Z" fill="#a8703a" stroke="#74481c" stroke-width="5"/><path d="M-74-2H74" stroke="#f2cf5b" stroke-width="13"/><path d="M-70 10q14 12 28 0t28 0 28 0 28 0 28 0" stroke="#5fa84e" stroke-width="9" fill="none"/><g fill="#5c3a1c"><circle cx="-40" cy="-36" r="4"/><circle cx="-8" cy="-44" r="4"/><circle cx="30" cy="-34" r="4"/><circle cx="54" cy="-44" r="4"/></g>';
const crisps = '<path d="M-60-66H60L52 62H-52Z" fill="#d2322a" stroke="#8f1f1a" stroke-width="5"/><path d="M-60-66l12 12 12-12 12 12 12-12 12 12 12-12 12 12 12-12 12 12 12-12" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="-14" cy="12" rx="28" ry="19" fill="#f2c14a" transform="rotate(-18 -14 12)"/><ellipse cx="20" cy="26" rx="26" ry="17" fill="#e8ad2a" transform="rotate(20 20 26)"/>';
const fruit = '<circle cx="-34" cy="4" r="32" fill="#d2423a"/><circle cx="-10" cy="4" r="32" fill="#d2423a"/><path d="M-22-22Q-20-44-8-50" stroke="#6b4a2a" stroke-width="7" fill="none" stroke-linecap="round"/><g><circle cx="42" cy="-16" r="25" fill="#cfe8a8" stroke="#4f8a3a" stroke-width="7"/><circle cx="50" cy="24" r="25" fill="#cfe8a8" stroke="#4f8a3a" stroke-width="7"/></g>';
const waterBottle = '<path d="M-24-230V-256H24V-230C48-206 50-180 50-150V0H-50V-150C-50-180-48-206-24-230Z" fill="#bfe3f2" stroke="#3f8fb0" stroke-width="6"/><rect x="-30" y="-276" width="60" height="24" rx="6" fill="#2f6db5"/><path d="M-44-120q22-12 44 0t44 0V-6H-44Z" fill="#7cc4e8"/>';
const mark = (id: string, x: number, y: number): string =>
	`${when(`${id}0`, at(x, y, `<circle r="29" fill="#fffdf6"/>${cross("#d2423a", 1)}`))}${when(`${id}1`, at(x, y, `<circle r="29" fill="#fffdf6"/>${tick("#2f9a4c", 1)}`), "drop-in")}`;
export const lunchBox: Picture = {
	label:
		"Eine offene Pausenbox mit zwei Fächern, daneben eine Flasche; der Inhalt wechselt",
	art: `${kitchen}<rect y="330" width="800" height="70" fill="#c98a55"/><rect x="40" y="86" width="500" height="262" rx="34" fill="#5bb0c9" stroke="#2f7f96" stroke-width="7"/><rect x="64" y="110" width="230" height="214" rx="20" fill="#e4f3f7"/><rect x="310" y="110" width="206" height="214" rx="20" fill="#e4f3f7"/>
	${when("a0", at(180, 230, croissant, 1.1))}${when("a1", at(180, 232, sandwich, 1.1))}${when("b0", at(412, 218, crisps, 1.15))}${when("b1", at(408, 218, fruit, 1.15))}${when("c0", at(660, 350, soda))}${when("c1", at(660, 350, waterBottle))}
	${mark("a", 92, 72)}${mark("b", 498, 72)}${mark("c", 746, 72)}`,
};
