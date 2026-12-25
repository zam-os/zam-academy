// Lernbereich 3: how the land got its shape, from the four natural regions of
// Bavaria over folded mountains and ice to the tides of the North Sea.
import type { LonLat } from "../../data/sketches";
import { figure } from "../people";
import { heaven, strata } from "./forces";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, pathOf, placed, shapes, stream } from "./maps";
import { at, type Picture, since, when } from "./picture";
import { arrow, cloud, house, night, sun, text } from "./props";

const fir = (s = 1, colour = "#3f7f4a"): string => `<path d="M0-${40 * s}L${15 * s} -${8 * s}H-${15 * s}Z" fill="${colour}"/><path d="M0-${8 * s}V0" stroke="#7d5638" stroke-width="${5 * s}"/>`;
const firs = (places: [number, number][], s = 1): string => places.map(([x, y]) => at(x, y, fir(s))).join("");
const waves = (y: number, from = 0, to = 800, colour = "#fff"): string =>
	`<path d="M${from} ${y}${Array.from({ length: Math.floor((to - from) / 80) }, () => "q20-10 40 0t40 0").join("")}" stroke="${colour}" stroke-width="5" fill="none" opacity=".7"/>`;
const cow = '<path d="M-20-16H16V-4H-20Z" fill="#8a5a33"/><path d="M-16-4V6M-6-4V6M4-4V6M12-4V6" stroke="#8a5a33" stroke-width="5"/><path d="M14-24H28V-10H14Z" fill="#8a5a33"/><path d="M-10-16h10v8h-10Z" fill="#fff"/>';
const snowPeak = (x: number, y: number, w: number, h: number, rock = "#7f8b9a", dark = "#67727f"): string =>
	`<path d="M${x - w} ${y}L${x} ${y - h} ${x + w} ${y}Z" fill="${rock}"/><path d="M${x} ${y - h}L${x + w} ${y}H${x + w * 0.2}Z" fill="${dark}"/><path d="M${x - w * 0.3} ${y - h * 0.7}L${x} ${y - h} ${x + w * 0.3} ${y - h * 0.7} ${x + w * 0.1} ${y - h * 0.76} ${x} ${y - h * 0.62} ${x - w * 0.12} ${y - h * 0.76}Z" fill="#fff"/>`;

/* ---------- 1 Bavaria: four regions, two seas ---------- */
const by = placed("bavaria", 190, 2, 0.87);
export const onBavaria = (lon: number, lat: number): [number, number] => by.on(lon, lat);
/** Rough outlines, cut off at the border of Bavaria. */
const NATURE: [id: string, colour: string, ring: LonLat[]][] = [
	["alpen", "#b3abcc", [[9.8, 47.2], [13.2, 47.2], [13.2, 47.78], [12.6, 47.72], [12, 47.68], [11, 47.62], [10, 47.62], [9.8, 47.6]]],
	["vorland", "#f4df86", [[9.8, 47.6], [10, 47.62], [11, 47.62], [12, 47.68], [12.6, 47.72], [13.2, 47.78], [13.1, 48.2], [13.5, 48.55], [12.9, 48.75], [12.1, 48.95], [11.4, 48.75], [10.9, 48.7], [10.2, 48.5], [9.8, 48.4]]],
	["osten", "#93c796", [[12.1, 48.95], [12.9, 48.75], [13.5, 48.55], [14, 48.8], [14, 50], [12.4, 50.5], [11.9, 50.4], [11.8, 49.95], [12.2, 49.7], [12, 49.3]]],
	["stufen", "#ecb78e", [[8.8, 48.4], [9.8, 48.4], [10.2, 48.5], [10.9, 48.7], [11.4, 48.75], [12.1, 48.95], [12, 49.3], [12.2, 49.7], [11.8, 49.95], [11.9, 50.4], [11, 50.7], [8.8, 50.7]]],
];
const WATERSHED: LonLat[] = [[9.6, 48.75], [10.1, 48.95], [10.35, 49.2], [10.7, 49.25], [11.2, 49.2], [11.55, 49.4], [11.75, 49.75], [11.9, 50.05]];
const MAIN: LonLat[] = [[9.93, 49.79], [9.7, 50.05], [9.5, 49.76], [9.26, 49.7], [9.15, 49.97], [8.85, 50.1]];
const DANUBE: LonLat[] = [[12.1, 49.02], [12.58, 48.88], [12.96, 48.83], [13.46, 48.57], [13.7, 48.5]];
/** Four places where a raindrop falls, and its way as far as the border. */
export const DROPS: [name: string, lon: number, lat: number, sea: "Nordsee" | "Schwarzes Meer", way: LonLat[]][] = [
	["Würzburg", 9.93, 49.79, "Nordsee", MAIN],
	["Bamberg", 10.89, 49.9, "Nordsee", [[10.89, 49.9], [10.5, 50.02], [10.23, 50.05], [10.2, 49.75], [10.07, 49.66], ...MAIN]],
	["Regensburg", 12.1, 49.02, "Schwarzes Meer", DANUBE],
	["Rosenheim", 12.13, 47.86, "Schwarzes Meer", [[12.13, 47.86], [12.23, 48.06], [12.52, 48.24], [13.03, 48.26], [13.43, 48.45], [13.46, 48.57], [13.7, 48.5]]],
];
const drop = `<path d="M0-26C12-8 18 0 18 8a18 18 0 0 1-36 0C-18 0-12-8 0-26Z" fill="${BLUE}" stroke="#fff" stroke-width="4"/>`;
const bavarian = shapes("bavaria", "states", (id) => id === "Bayern");
export const REGION_SPOTS: Record<string, [number, number]> = { alpen: onBavaria(11.05, 47.52), vorland: onBavaria(11.2, 48.2), osten: onBavaria(12.75, 49.1), stufen: onBavaria(10.5, 49.35) };
export const nature: Picture = {
	label: "Karte von Bayern mit vier farbigen Naturräumen, den Flüssen Main, Donau, Isar und Inn und der gestrichelten Hauptwasserscheide",
	art: `<rect width="800" height="400" fill="#dfe8d8"/><clipPath id="nby"><rect x="190" y="2" width="400" height="396" rx="10"/></clipPath><g clip-path="url(#nby)"><rect x="190" width="400" height="400" fill="#e4dccb"/>${by.put(`${land(shapes("bavaria", "states"), "#eee7d8", "#b9ae98", 1.4)}<clipPath id="nin"><path d="${bavarian}"/></clipPath><g clip-path="url(#nin)">${NATURE.map(([, colour, ring]) => land(pathOf("bavaria", ring, true), colour)).join("")}</g>${land(bavarian, "none", "#7a5a1c", 3)}${stream(shapes("bavaria", "rivers"), 3)}`)}</g>
	${when("0 1 2 3 4 scheide", by.put(stream(pathOf("bavaria", WATERSHED), 5, RED, 'stroke-dasharray="4 11"')))}
	${when("0", DROPS.map(([name, lon, lat], i) => `<circle cx="${onBavaria(lon, lat)[0]}" cy="${onBavaria(lon, lat)[1]}" r="10" fill="${INK}" stroke="#fff" stroke-width="4"/>${label([96, 690, 690, 690][i], [150, 80, 190, 330][i], name, "#fffdf6", INK, 36)}<path d="M${[168, 594, 582, 586][i]} ${[150, 80, 190, 330][i]}L${onBavaria(lon, lat).join(" ")}" stroke="${INK}" stroke-width="3" opacity=".5"/>`).join(""))}
	${DROPS.map(([, lon, lat, sea, way], i) => {
		const [x, y] = onBavaria(lon, lat);
		const north = sea === "Nordsee";
		return when(String(i + 1), `${by.put(stream(pathOf("bavaria", way), 12, "#fff"))}${by.put(stream(pathOf("bavaria", way), 7, BLUE))}${at(x, y - 6, drop)}${north ? arrow(196, 68, 150, 68, BLUE, 9) : arrow(600, 216, 650, 216, BLUE, 9)}${north ? label(84, 124, "Nordsee", "#dcebfb", BLUE, 36) : `${label(694, 262, "Schwarzes", "#dcebfb", BLUE, 36)}${label(694, 320, "Meer", "#dcebfb", BLUE, 36)}`}`);
	}).join("")}
	${when("namen", `${label(96, 356, "Alpen", "#b3abcc", INK, 36)}${label(110, 270, "Vorland", "#f4df86", INK, 36)}${label(110, 90, "Stufenland", "#ecb78e", INK, 36)}${label(690, 130, "Mittelgeb.", "#93c796", INK, 36)}<path d="M160 356L${REGION_SPOTS.alpen.join(" ")}M190 270L${REGION_SPOTS.vorland.join(" ")}M216 90L${REGION_SPOTS.stufen.join(" ")}M596 130L${REGION_SPOTS.osten.join(" ")}" stroke="${INK}" stroke-width="4"/>`)}
	${when("scheide", `${label(96, 60, "Nordsee", "#dcebfb", BLUE, 36)}${arrow(260, 60, 196, 60, BLUE, 8)}${label(672, 330, "Schwarzes Meer", "#dcebfb", BLUE, 36)}${arrow(540, 250, 620, 286, BLUE, 8)}${label(690, 60, "Scheide", "#fde6df", RED, 36)}<path d="M610 66L${onBavaria(11.75, 49.75).join(" ")}" stroke="${RED}" stroke-width="4"/>`)}`,
};

/* ---------- 2 a cut through the land ---------- */
const RINGS: [cx: number, rx: number, colour: string][] = [[300, 170, "#e8e3ae"], [300, 110, "#dcb066"], [300, 52, "#b98048"], [610, 116, "#e8e3ae"], [610, 58, "#dcb066"]];
const CROSS: [x: number, step: number][] = [[130, 1], [190, 2], [248, 3], [352, 3], [410, 2], [470, 1], [494, 1], [552, 2], [668, 2], [726, 1]];
const H = (step: number): number => 372 - step * 44;
export const cut: Picture = {
	label: "Oben eine Karte mit zwei Bergen in Höhenlinien und einer Linie von A nach B, unten entsteht Schritt für Schritt das Profil",
	art: `<rect width="800" height="400" fill="#fffdf6"/><rect width="800" height="176" fill="#cfe3a8"/>${RINGS.map(([cx, rx, colour]) => `<ellipse cx="${cx}" cy="88" rx="${rx}" ry="${rx * 0.46}" fill="${colour}" stroke="#8a5a2b" stroke-width="3"/>`).join("")}
	${since(1, `<path d="M70 88H760" stroke="${RED}" stroke-width="6"/>${at(46, 88, text("A", 44, RED))}${at(780, 88, text("B", 44, RED))}`)}
	${since(2, `<rect x="70" y="100" width="690" height="28" fill="#fff" stroke="#8a94a0" stroke-width="3"/>${CROSS.map(([x]) => `<path d="M${x} 78V128" stroke="${INK}" stroke-width="5"/>`).join("")}`)}
	${since(3, `<path d="M78 200V372H770" fill="none" stroke="${INK}" stroke-width="5"/>${[1, 2, 3].map((n) => `<path d="M78 ${H(n)}H770" stroke="#d5dde3" stroke-width="3"/>${at(39, H(n), text(String(n * 100), 36, "#4d5a66"))}`).join("")}`)}
	${since(4, `${CROSS.map(([x, n]) => `<path d="M${x} 134V${H(n)}" stroke="#8fa3b5" stroke-width="3" stroke-dasharray="5 7"/><circle cx="${x}" cy="${H(n)}" r="9" fill="${RED}"/>`).join("")}`)}
	${since(5, `<path d="M80 366L130 ${H(1)}L190 ${H(2)}L248 ${H(3)}Q300 ${H(3.5)} 352 ${H(3)}L410 ${H(2)}L470 ${H(1)}Q482 ${H(0.9)} 494 ${H(1)}L552 ${H(2)}Q610 ${H(2.7)} 668 ${H(2)}L726 ${H(1)}L760 366V372H80Z" fill="#c08a4e" opacity=".78" stroke="#7a4a1e" stroke-width="5"/>`)}`,
};
const LINE: [km: number, up: number][] = [[0, 0], [60, 0.03], [150, 0.07], [250, 0.12], [290, 0.7], [310, 1.1], [335, 0.3], [420, 0.35], [480, 0.85], [530, 0.3], [600, 0.5], [660, 0.38], [730, 0.52], [800, 0.75], [822, 1.7], [834, 1.4], [848, 2.96], [856, 2.2]];
/** Height drawn 1, 20 and 100 times as large as the distance. */
export const STRETCH = [1, 20, 100];
export const stretch: Picture = {
	label: "Schnitt durch Deutschland von Kiel bis zur Zugspitze, ohne oder mit Überhöhung gezeichnet",
	art: `<rect width="800" height="400" fill="#dff0f8"/>${STRETCH.map((n, i) => when(`u${i}`, `<path d="M50 330${LINE.map(([km, up]) => `L${(50 + km * 0.8235).toFixed(0)} ${(330 - up * 0.8235 * n).toFixed(1)}`).join("")}V340H50Z" fill="#a5713f" stroke="#6b4a2e" stroke-width="2"/>`)).join("")}<path d="M50 340H756" stroke="${INK}" stroke-width="4"/>${label(60, 374, "Kiel", "#fffdf6", INK, 36)}${label(690, 374, "Zugspitze", "#fffdf6", INK, 36)}${label(370, 374, "850 km", "#fff0b8", INK, 36)}
	${when("u0", label(400, 120, "Fast nur ein Strich!", "#fde6df", RED, 40))}${when("u1", label(400, 80, "20-fach überhöht", "#fffdf6", BROWN, 40))}${when("u2", label(340, 60, "100-fach überhöht", "#e2f3dc", GREEN, 40))}`,
};

/* ---------- 3 forces from inside and outside ---------- */
export const powers: Picture = {
	label: "Ein Schnitt durch die Erdkruste: Kräfte von unten heben Berge, Regen, Fluss und Frost von oben tragen sie ab",
	art: `${heaven("pw")}<rect y="330" width="800" height="70" fill="#d9622a"/>
	${when("i0+a0", '<path d="M0 250H800V336H0Z" fill="#a5713f"/><path d="M0 250H800" stroke="#5f9f4a" stroke-width="14"/>')}
	${when("i1+a0", '<path d="M0 270L90 220 170 110 240 190 330 50 420 180 490 90 580 200 660 130 730 230 800 260V336H0Z" fill="#8a6a4e"/><path d="M170 110L200 146 150 140ZM330 50L374 116 340 104 296 112ZM490 90L520 126 470 122Z" fill="#fff"/>')}
	${when("i0+a1", '<path d="M0 262Q200 240 400 262T800 262V336H0Z" fill="#b08a5a"/><path d="M0 262Q200 240 400 262T800 262" stroke="#7dbb68" stroke-width="12" fill="none"/><path d="M400 262Q560 280 800 262V292Q560 306 400 262Z" fill="#e8cf8a"/>')}
	${when("i1+a1", '<path d="M0 270C60 250 90 160 150 150 200 144 220 200 262 204 300 200 310 100 366 96 420 100 440 200 490 208 540 210 560 160 610 160 670 164 700 240 800 262V336H0Z" fill="#8a6a4e"/><path d="M324 128C340 100 352 96 366 96 382 96 396 108 408 130L380 122 362 134 344 122Z" fill="#fff"/><path d="M262 204C280 250 330 262 430 268 560 276 660 256 800 262V286C660 290 540 300 420 290 310 282 262 250 262 204Z" fill="#5aa9d6"/><path d="M560 276Q680 260 800 262V300Q680 306 560 276Z" fill="#e8cf8a"/><g fill="#6b5a4a"><circle cx="440" cy="222" r="9"/><circle cx="462" cy="236" r="12"/><circle cx="426" cy="238" r="8"/></g>')}
	${when("i1", `${[180, 400, 620].map((x) => arrow(x, 392, x, 300, "#ffe08a", 12)).join("")}${label(118, 364, "innen", "#ffe08a", "#8a2a10", 38)}`)}
	${when("a1", `${at(150, 56, cloud("#8a97a6"), 1)}${at(640, 56, cloud("#8a97a6"), 1.1)}<g stroke="#3f8fce" stroke-width="7" stroke-linecap="round"><path d="M120 96l-8 26M150 100l-8 26M180 96l-8 26M600 98l-8 26M640 102l-8 26M680 98l-8 26"/></g>${label(400, 35, "außen", "#dcebfb", BLUE, 38)}`)}`,
};

/* ---------- 4 testing stones ---------- */
const granite = Array.from({ length: 90 }, (_, i) => `<circle cx="${(-160 + ((i * 0.618034) % 1) * 320).toFixed(0)}" cy="${(-86 + i * 1.9).toFixed(0)}" r="${6 + (i % 4) * 2}" fill="${["#efe9e2", "#d9a091", "#4a4650", "#b9b3ac"][(i * i + (i >> 1)) % 4]}"/>`).join("");
const spiral = (r: number): string => `<circle r="${r}" fill="#d9c9a0" stroke="#8a744a" stroke-width="5"/><path d="M0 0C6-10 20-4 16 10S-14 22-20 4-4-32 18-26 40 14 18 30-34 26-36-4" transform="scale(${r / 42})" fill="none" stroke="#8a744a" stroke-width="6"/>`;
export const tests: Picture = {
	label: "Ein großer Stein auf einem Tisch, dazu ein Fingernagel, ein Stahlnagel oder ein Tropfen Essig",
	art: `<rect width="800" height="400" fill="#eadfcf"/><rect y="330" width="800" height="70" fill="#c3a06f"/><clipPath id="st"><path d="M250 320C220 240 260 150 360 140S560 160 580 240 560 330 540 330H270Z"/></clipPath>
	${when("s0", `<g clip-path="url(#st)"><rect x="220" y="130" width="380" height="210" fill="#c9c2ba"/>${at(410, 236, granite, 1.2)}</g>${label(410, 364, "Granit", "#fffdf6", INK, 40)}`)}
	${when("s1", `<g clip-path="url(#st)"><rect x="220" y="130" width="380" height="210" fill="#e9e0c8"/><path d="M220 190H600M220 250H600M220 300H600" stroke="#cfc2a0" stroke-width="5"/>${at(330, 252, spiral(42))}</g>${label(410, 364, "Kalkstein", "#fffdf6", INK, 40)}`)}
	<path d="M250 320C220 240 260 150 360 140S560 160 580 240 560 330 540 330H270Z" fill="none" stroke="#8a7a62" stroke-width="5"/>
	${when("p0", at(640, 120, '<path d="M60-50C10-60-60-20-120 40-132 56-112 70-96 60L-30 24C0 50 60 40 90 10Z" fill="#e0a983"/><path d="M-120 40C-132 56-112 70-96 60L-84 40-104 28Z" fill="#f7e2d4"/>'))}
	${when("p1", at(640, 120, '<path d="M90-60L-110 52" stroke="#8a94a0" stroke-width="13" stroke-linecap="round"/><path d="M-110 52L-132 66" stroke="#5a636e" stroke-width="6" stroke-linecap="round"/><path d="M80-78L104-40" stroke="#5a636e" stroke-width="14" stroke-linecap="round"/>'))}
	${when("p2", `${at(560, 80, '<path d="M-26-46H26V-16L6 26V44H-6V26L-26-16Z" fill="#dff0fa" stroke="#5a636e" stroke-width="5"/><rect x="-32" y="-70" width="64" height="28" rx="12" fill="#c2573f"/>')}<path d="M560 136C570 152 574 158 574 166a14 14 0 0 1-28 0C546 158 550 152 560 136Z" fill="#f0d98a" stroke="#b99a2e" stroke-width="3"/>${label(690, 60, "Essig", "#fffdf6", BROWN, 38)}`)}
	${when("s1+p1", '<path d="M460 196L520 178M470 214L536 194" stroke="#fff" stroke-width="7" stroke-linecap="round"/>')}
	${when("s1+p2", `<g fill="#fff" stroke="#b9c6d0" stroke-width="3" class="waves"><circle cx="510" cy="186" r="11"/><circle cx="534" cy="196" r="14"/><circle cx="560" cy="198" r="10"/><circle cx="522" cy="166" r="8"/><circle cx="548" cy="172" r="9"/></g>`)}
	${when("s0+p0 s0+p1 s1+p0", label(140, 90, "kein Kratzer", "#fffdf6", INK, 36))}${when("s1+p1", label(140, 90, "Kratzer!", "#ffe08a", INK, 38))}${when("s0+p2", label(140, 90, "nichts", "#fffdf6", INK, 38))}${when("s1+p2", label(140, 90, "es braust!", "#ffe08a", INK, 38))}`,
};

/* ---------- 5 how the Alps were made ---------- */
export const alps: Picture = {
	label: "Schnitt durch die Erdkruste in fünf Zeiten: ein Meer mit Ablagerungen, Platten rücken zusammen, Schichten falten sich, Gletscher bedecken die Berge, heute stehen schroffe Gipfel",
	art: `${heaven("al")}<rect y="300" width="800" height="100" fill="#d9602e"/>
	${when("0", `${strata(0, 800, 0)}<path d="M0 130H800V196H0Z" fill="#4f9fd0" opacity=".85"/>${waves(130)}<path d="M0 196V96Q80 90 120 140L170 196ZM800 196V96Q720 90 680 140L630 196Z" fill="#79a85c"/>${at(330, 172, spiral(16))}${at(470, 176, spiral(13))}${label(400, 60, "Meer", "#dcebfb", BLUE, 40)}${label(90, 56, "Europa", "#fffdf6", GREEN, 38)}${label(716, 56, "Afrika", "#fffdf6", BROWN, 38)}`)}
	${when("1", `${strata(0, 800, 0.35)}<path d="M190 172H330Q300 196 250 196T190 172ZM610 172H470Q500 196 550 196T610 172Z" fill="#4f9fd0"/>`)}
	${when("2 3", strata(0, 800, 1.05))}${when("4", strata(0, 800, 0.5))}
	${when("1 2", `${arrow(150, 262, 270, 262, "#fff", 14)}${arrow(650, 262, 530, 262, "#fff", 14)}`)}
	${when("2", label(150, 60, "gefaltet", "#fffdf6", BROWN, 40))}
	${when("3", `<path d="M210 186Q250 120 290 116 330 112 356 74L400 34 444 74Q470 112 510 116 550 120 590 186 560 210 520 190 500 160 460 176 430 150 400 158 370 150 340 176 300 160 280 190 240 210 210 186Z" fill="#eef8ff" stroke="#a9cfe4" stroke-width="4"/>${label(150, 60, "Eiszeit", "#fffdf6", BLUE, 40)}`)}
	${when("4", `<path d="M200 184L250 132 276 150 322 74 356 120 372 158H428L446 116 482 66 520 146 552 124 604 184Z" fill="#7f8b9a"/><path d="M322 74L340 98 322 94 306 102ZM482 66L496 96 480 90 462 94ZM250 132L260 140 244 142Z" fill="#fff"/><path d="M340 160Q400 172 460 160V178H340Z" fill="#79b765"/>${at(392, 168, house(), 0.5)}${label(150, 60, "heute", "#fffdf6", GREEN, 40)}`)}`,
};
const U = "M0 40L110 80Q190 130 206 250 214 340 290 344H510Q586 340 594 250 610 130 690 80L800 40V400H0Z";
export const valley: Picture = {
	label: "Querschnitt durch ein Alpental: breit wie ein U; eine gestrichelte Linie zeigt das frühere enge V",
	art: `${heaven("va")}<path d="${U}" fill="#7f8b9a"/><path d="M206 262Q214 340 290 344H510Q586 340 594 262 596 356 400 356T206 262Z" fill="#79b765"/><path d="M290 344H510V366H290Z" fill="#79b765"/><path d="M376 350q25-12 50 0" stroke="#3f8fce" stroke-width="10" fill="none"/>${at(312, 350, house(), 0.85)}${at(488, 350, house("#fff5e0", "#8a5a2b"), 0.9)}${label(400, 60, "Trogtal: wie ein U", "#fffdf6", GREEN, 40)}<path d="M110 118L250 210 400 330 550 210 690 118" stroke="${RED}" stroke-width="7" stroke-dasharray="18 12" fill="none"/>${label(400, 176, "früher: V", "#fffdf6", RED, 40)}`,
};
export const ICE_SPOTS = { grat: [420, 74], kar: [430, 196], trog: [400, 360], wand: [110, 220] } as Record<string, [number, number]>;
export const iceForms: Picture = {
	label: "Hochgebirge nach der Eiszeit: hinten ein scharfer Grat, darunter eine Mulde mit kleinem See, vorn ein breites Tal mit steilen Wänden und flachem Boden",
	art: `${heaven("if")}<path d="M120 330L240 150 300 170 372 78 420 44 470 92 510 74 600 180 700 330Z" fill="#9aa5b2"/><path d="M420 44L470 92 510 74 600 180 700 330H470Q520 250 470 150Z" fill="#808c9a"/><path d="M372 78L420 44 470 92 440 86 420 104 398 88Z" fill="#fff"/><path d="M510 74L532 100 508 96 496 82Z" fill="#fff"/><path d="M330 176Q350 126 430 122T530 176Q526 232 430 236T330 176Z" fill="#66717e"/><path d="M340 204Q430 186 520 204 500 236 430 236T340 204Z" fill="#8b9684"/><ellipse cx="430" cy="212" rx="50" ry="14" fill="#4f9fd0"/><path d="M180 300H640V352H180Z" fill="#79b765"/><path d="M0 30L80 60Q170 130 190 240 200 330 300 340H0ZM800 40L720 70Q640 130 620 240 610 330 510 340H800Z" fill="#6f7a88"/><path d="M188 270Q208 336 300 340H510Q604 334 622 270 640 330 800 340V400H0V340Q170 336 188 270Z" fill="#79b765"/><path d="M430 236Q420 290 440 330T360 400" stroke="#3f8fce" stroke-width="10" fill="none"/>${firs([[540, 356], [590, 372], [640, 360], [700, 380]], 1)}${at(250, 384, house(), 0.9)}`,
};

/* ---------- 6 what the ice left in the foreland ---------- */
const alpsLeft = `${snowPeak(60, 300, 90, 190)}${snowPeak(150, 300, 80, 150)}`;
const ground = '<path d="M0 300H180Q200 330 260 338T400 306L440 236 480 262 512 230 560 292H800V400H0Z" fill="#a98a5c"/><path d="M560 292H800V340H560Z" fill="#d5c6a0"/>';
const gravel = Array.from({ length: 40 }, (_, i) => `<circle cx="${568 + ((i * 37) % 228)}" cy="${302 + ((i * 17) % 34)}" r="${4 + (i % 3) * 2}" fill="${["#b8a67e", "#efe5c8", "#9a8a68"][i % 3]}"/>`).join("");
export const serie: Picture = {
	label: "Schnitt vom Hochgebirge links nach Norden rechts: Gletscher, dahinter bleiben ein Becken mit See, eine Hügelkette und eine Kiesebene",
	art: `${heaven("se", "#a9d3ea")}${alpsLeft}${ground}${gravel}
	${when("0", '<path d="M60 170Q180 150 300 176T434 238L404 306Q330 340 260 338T180 300H0V230Z" fill="#eef8ff" stroke="#a9cfe4" stroke-width="5"/><path d="M150 190l20 60M250 190l10 70M340 210l-6 70" stroke="#a9cfe4" stroke-width="6"/>')}
	${when("1", `<path d="M40 210Q140 200 230 244T330 322Q290 338 260 338T180 300H0V240Z" fill="#eef8ff" stroke="#a9cfe4" stroke-width="5"/><path d="M330 322Q360 316 400 306L388 300H320Z" fill="#6fb5de"/>`)}
	${when("0 1", `<path d="M486 262Q520 300 800 288" stroke="#6fb5de" stroke-width="10" fill="none"/>${arrow(620, 262, 712, 262, BLUE, 8)}`)}
	${when("0", `${label(330, 60, "Gletscher aus den Alpen", "#fffdf6", BLUE, 38)}`)}${when("1", label(330, 60, "Das Eis schmilzt", "#fffdf6", BLUE, 38))}
	${when("2 3 seen", '<path d="M192 312H396Q330 338 260 338T192 312Z" fill="#4f9fd0"/>')}
	${when("3", `<path d="M440 236L480 262 512 230 560 292H400Z" fill="#79b765"/>${firs([[430, 262], [452, 250], [500, 248], [524, 256]], 0.8)}${at(290, 310, '<path d="M-22 0H22L14 12H-14Z" fill="#fff"/><path d="M0 0V-34L20-6Z" fill="#fff"/>')}${[0, 1, 2, 3, 4].map((i) => `<path d="M${604 + i * 38} 292v-${[50, 80, 60, 96, 46][i]}h30v${[50, 80, 60, 96, 46][i]}Z" fill="${["#e9c9a8", "#c9d4de", "#f2dfc2"][i % 3]}"/>`).join("")}${label(690, 130, "München", "#fffdf6", INK, 38)}`)}
	${when("seen", `${at(300, 310, '<path d="M-22 0H22L14 12H-14Z" fill="#fff"/><path d="M0 0V-34L20-6Z" fill="#fff"/>')}${label(300, 60, "Starnberger See", "#fffdf6", BLUE, 38)}<path d="M290 92V300" stroke="${BLUE}" stroke-width="6" stroke-dasharray="14 10"/>`)}${when("2", `${label(290, 372, "Zungenbecken", "#fffdf6", BLUE, 36)}${label(470, 180, "Endmoräne", "#fffdf6", BROWN, 36)}${label(630, 372, "Schotterebene", "#fffdf6", BROWN, 36)}`)}
	${label(50, 372, "Süd", "#fffdf6", INK, 36)}${label(740, 40, "Nord", "#fffdf6", INK, 36)}`,
};

/* ---------- 7 a valley that everybody wants to use ---------- */
export const USE = { strom: [150, 300], wald: [250, 180], alm: [468, 168], bahn: [640, 120] } as Record<string, [number, number]>;
const auto = (x: number, colour: string): string => at(x, 372, `<path d="M-26 0V-12L-14-24H10L22-12H28V0Z" fill="${colour}"/><circle cx="-14" r="7" fill="${INK}"/><circle cx="16" r="7" fill="${INK}"/>`);
export const resort: Picture = {
	label: "Ein Alpental: links ein Stausee mit Kraftwerk und Bergwald, in der Mitte eine Alm mit Kühen, rechts eine Seilbahn, unten ein Dorf mit Straße und Bahngleis",
	art: `${heaven("re")}${snowPeak(420, 220, 200, 190)}${snowPeak(700, 230, 180, 190)}<path d="M0 90L150 130 330 260 460 190 620 250 800 180V400H0Z" fill="#8cc478"/>
	<path d="M60 262H200V302H60Z" fill="#c9d2dc"/><path d="M60 262Q120 240 200 262" fill="#4f9fd0"/><path d="M96 302V330M132 302V330M168 302V330" stroke="#4f9fd0" stroke-width="10"/>${at(222, 326, '<path d="M-22 0V-30H26V0Z" fill="#e8e2d2"/><path d="M6-26L-6-10H4L-4 4 14-14H4Z" fill="#e0a92e"/>')}
	${when("w0", '<path d="M190 130L250 160 300 330H220Z" fill="#eef6fb"/><path d="M236 170L262 300" stroke="#c5d8e6" stroke-width="5"/>')}${firs([[60, 140], [94, 150], [128, 168], [40, 180], [80, 196], [160, 200]], 1.1)}${when("!w0", firs([[196, 178], [226, 194], [256, 214], [216, 226], [250, 246], [284, 244], [190, 214]], 1.1))}
	${at(486, 200, '<path d="M-20 0V-18H20V0Z" fill="#a5713f"/><path d="M-26-16L0-36 26-16Z" fill="#6b4a2e"/>')}${at(440, 214, cow)}${at(538, 226, cow)}
	<path d="M560 286L700 76" stroke="${INK}" stroke-width="4"/>${at(630, 182, '<path d="M0 0V12" stroke="#2a2430" stroke-width="4"/><rect x="-18" y="12" width="36" height="26" rx="6" fill="#d2423a"/><rect x="-12" y="17" width="24" height="10" fill="#dff0fa"/>')}
	${[[380, 330], [440, 338], [520, 326], [580, 336]].map(([x, y], i) => at(x, y, house(["#f2dfc2", "#fff5e0"][i % 2], ["#8a5a2b", "#b5473a"][i % 2]), 0.95)).join("")}${at(690, 340, '<path d="M-54 0V-66H54V0Z" fill="#fff5e0"/><path d="M-62-62L0-92 62-62Z" fill="#8a5a2b"/><path d="M-42-54h16v14h-16ZM-14-54h16v14h-16ZM14-54h16v14H14ZM-42-30h16v14h-16ZM14-30h16v14H14Z" fill="#5f86a4"/>')}
	<path d="M0 372H800" stroke="#7d8792" stroke-width="22"/>${when("a0", [70, 150, 240, 320, 420, 510, 610, 720].map((x, i) => auto(x, ["#b8332a", "#2f5fa8", "#e0a92e"][i % 3])).join(""))}${when("a1", `${at(360, 366, '<rect x="-150" y="-34" width="96" height="34" rx="6" fill="#d2423a"/><rect x="-48" y="-34" width="96" height="34" rx="6" fill="#d2423a"/><path d="M54-34H120Q152-20 152 0H54Z" fill="#d2423a"/><path d="M-138-26h20v12h-20ZM-106-26h20v12h-20ZM-36-26h20v12h-20ZM-4-26h20v12H-4ZM66-26h20v12H66ZM98-26h20v12H98Z" fill="#dff0fa"/>')}${auto(700, "#2f5fa8")}`)}`,
};

/* ---------- 8 dangers ---------- */
export const avalanche: Picture = {
	label: "Ein steiler Berghang über einem Dorf, kahl, mit dichtem Bergwald oder mit Stahlgittern, mit wenig oder sehr viel Schnee",
	art: `${heaven("av", "#9db9d0", "#e9f1f6")}<path d="M0 0H250L560 316H800V400H0Z" fill="#8d98a6"/>
	${when("s0", '<path d="M0 0H250L300 52 200 60 120 40 0 60Z" fill="#fff"/>')}${when("s1", '<path d="M0 0H262L560 306H800V330H550L236 26H0Z" fill="#fff"/><path d="M0 0H250L400 150 260 130 160 90 0 110Z" fill="#fff"/>')}
	${when("h1", firs([[306, 98], [340, 130], [372, 162], [404, 196], [436, 228], [330, 94], [366, 126], [398, 158], [430, 190], [464, 224], [292, 72], [470, 256]], 1.3))}${when("h2", [[300, 58], [356, 114], [412, 172]].map(([x, y]) => at(x, y, '<path d="M-14 14L14-34M4 32L32-16M-8 4L26 22M2-14L36 4M8-30L34-14" stroke="#4d5a66" stroke-width="7" stroke-linecap="round"/>')).join(""))}
	${[[620, 316], [690, 320], [752, 316]].map(([x, y], i) => at(x, y, house(["#f2dfc2", "#fff5e0"][i % 2], ["#b5473a", "#8a5a2b"][i % 2]), 1.1)).join("")}
	${when("s1+h0", `<path d="M330 90Q420 120 520 230 600 250 700 280 780 290 790 324H560L300 60Z" fill="#fff" stroke="#c5d8e6" stroke-width="5"/><g fill="#fff" stroke="#c5d8e6" stroke-width="4"><circle cx="560" cy="250" r="26"/><circle cx="620" cy="272" r="30"/><circle cx="690" cy="286" r="26"/></g>${label(600, 100, "Lawine!", "#fde6df", RED, 44)}`)}${when("s1+h1 s1+h2", label(600, 100, "Schnee hält", "#e2f3dc", GREEN, 40))}`,
};
export const surge: Picture = {
	label: "Küste im Schnitt: links die Nordsee, rechts flaches Land mit Höfen, dazwischen ein niedriger oder ein hoher Deich, davor manchmal eine Salzwiese",
	art: `${when("s0", `${heaven("su")}${sun(700, 60)}`)}${when("s1", `${heaven("sv", "#5a6b7d", "#a9b8c4")}${at(160, 60, cloud("#4d5a66"), 1.3)}${at(420, 50, cloud("#5f6c79"), 1.2)}`)}
	<path d="M0 330H800V400H0Z" fill="#c9a56b"/><path d="M560 320H800V400H560Z" fill="#8cc478"/>
	${when("s0", `<path d="M0 290H470V336H0Z" fill="#4f9fd0"/>${waves(292, 0, 400)}`)}${when("s1", '<path d="M0 222Q60 190 120 222T240 222 360 222 470 222V336H0Z" fill="#3f7fb0"/>')}
	${when("v1", '<path d="M290 336Q350 304 460 308V340H290Z" fill="#9db75e"/><path d="M320 316v-14M350 308v-16M384 306v-16M420 306v-14" stroke="#5f7f3a" stroke-width="6" stroke-linecap="round"/>')}
	${when("d0", '<path d="M430 340L520 266H550L600 340Z" fill="#79a85c"/>')}${when("d1", '<path d="M390 340L520 184H556L620 340Z" fill="#79a85c"/>')}
	${when("s1+d0", '<path d="M430 236Q520 214 580 266 640 300 800 304V340H590L550 266H516L430 336Z" fill="#3f7fb0" opacity=".88"/>')}
	${when("s1+d1+v0", '<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M420 250Q440 200 470 190M446 262Q470 210 500 206M396 236Q410 196 430 176"/></g>')}
	${[[660, 322], [744, 322]].map(([x, y], i) => at(x, y, house(["#f2dfc2", "#fff5e0"][i], ["#b5473a", "#8a5a2b"][i]), 1.05)).join("")}${when("s1+d0", '<path d="M610 304H800V326H610Z" fill="#3f7fb0" opacity=".88"/>')}
	${when("s0", label(130, 364, "Nordsee", "#fffdf6", BLUE, 38))}${when("s1", label(130, 364, "Sturmflut", "#fde6df", RED, 38))}${label(690, 364, "Marsch", "#fffdf6", GREEN, 38)}${when("v1", label(370, 364, "Vorland", "#fffdf6", GREEN, 36))}`,
};

/* ---------- 9 broken blocks and steps ---------- */
const BAND = ["#7dbb68", "#d9b678", "#c08a4e", "#96683c", "#6b4a34"];
const block = (path: (up: number) => string, thick = [0, 20, 60, 110, 160]): string => BAND.map((colour, i) => `<path d="${path(thick[i])}" fill="${colour}"/>`).join("");
const slab = (x1: number, x2: number, lean1: number, lean2: number, top: number): string =>
	block((d) => {
		const y = top + d;
		const at1 = x1 + (lean1 * (y - 150)) / 100;
		const at2 = x2 + (lean2 * (y - 150)) / 100;
		return `M${at1.toFixed(0)} ${y}H${at2.toFixed(0)}L${(x2 + lean2 * 2.5).toFixed(0)} 400H${(x1 + lean1 * 2.5).toFixed(0)}Z`;
	});
export const blocks: Picture = {
	label: "Ein Block der Erdkruste mit Schichten: erst ganz, dann zerbrochen, dann sinkt das Mittelstück ab und die Seiten werden gehoben",
	art: `${heaven("bl")}${when("0", slab(0, 800, 0, 0, 170))}
	${when("1", `${slab(0, 270, 0, 20, 170)}${slab(270, 530, 20, -20, 170)}${slab(530, 800, -20, 0, 170)}<path d="M274 170L320 400M526 170L480 400" stroke="${INK}" stroke-width="8"/>`)}
	${when("2 3", `${slab(270, 530, 20, -20, 250)}${slab(0, 262, 0, 20, 110)}${slab(538, 800, -20, 0, 110)}`)}
	${when("2", `${arrow(130, 330, 130, 210, "#fff", 13)}${arrow(670, 330, 670, 210, "#fff", 13)}${arrow(400, 270, 400, 366, "#fff", 13)}${label(130, 60, "Horst", "#fffdf6", BROWN, 40)}${label(670, 60, "Horst", "#fffdf6", BROWN, 40)}${label(400, 200, "Graben", "#fffdf6", BLUE, 40)}`)}
	${when("3", `<path d="M0 116Q120 70 246 116ZM552 116Q680 66 800 116Z" fill="#5f9f4a"/>${firs([[60, 104], [110, 94], [160, 96], [620, 102], [680, 92], [730, 96]], 0.9)}<path d="M380 250q20 14 40 0" stroke="#3f8fce" stroke-width="16" fill="none"/>${label(130, 35, "Vogesen", "#fffdf6", GREEN, 38)}${label(658, 35, "Schwarzwald", "#fffdf6", GREEN, 38)}${label(400, 200, "Rhein", "#fffdf6", BLUE, 38)}`)}`,
};
/** Hard and soft layers, tilted; the soft one wears away under the hard. */
const EDGE = [90, 200, 320];
export const cuesta: Picture = {
	label: "Schräg liegende Gesteinsschichten, hell und hart über grau und weich; die Stufe wandert mit der Zeit zurück",
	art: `${heaven("cu")}<path d="M0 340L800 292V400H0Z" fill="#8b7f74"/>
	${EDGE.map((x, i) => when(`${i}${i === 2 ? " namen" : ""}`, `<path d="M${x - 70} ${340 - (x - 70) * 0.06}Q${x - 20} ${316 - x * 0.06} ${x} ${210 - x * 0.06 + 30}L800 ${192 + 4}V300L0 340Z" fill="#8a949e"/><path d="M${x} ${240 - x * 0.06}L${x + 6} ${150 - x * 0.02}Q${x + 40} ${132 - x * 0.02} ${x + 90} ${136 - x * 0.02}L800 176V198Z" fill="#f0dfa8" stroke="#c9b06a" stroke-width="4"/>${firs([[x + 50, 136], [x + 90, 138], [x + 130, 142]], 0.8)}<g fill="#f0dfa8" stroke="#c9b06a" stroke-width="3"><path d="M${x - 40} 312h24v16h-24ZM${x - 74} 322h18v13h-18Z"/></g>`)).join("")}
	${when("0 1 2", `${at(120, 56, cloud("#8a97a6"))}<g stroke="#3f8fce" stroke-width="7" stroke-linecap="round"><path d="M90 96l-8 24M120 100l-8 24M150 96l-8 24"/></g>`)}
	${when("2 namen", `${label(620, 246, "weich: Ton", "#fffdf6", "#4d5a66", 38)}${label(640, 168, "hart: Kalkstein", "#fffdf6", BROWN, 38)}`)}${when("namen", `${label(130, 200, "steil", "#fffdf6", RED, 40)}${label(650, 90, "flache Rückseite", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- 10 zones of a national park ---------- */
export const ZONES = { natur: [330, 170], rand: [620, 320], weg: [396, 306], info: [148, 320] } as Record<string, [number, number]>;
export const zones: Picture = {
	label: "Plan eines Nationalparks: in der Mitte eine große dunkelgrüne Fläche, außen ein hellgrüner Rand, ein gestrichelter Weg und ein Haus mit einem i",
	art: `<rect width="800" height="400" fill="#eee7d8"/><path d="M70 70Q240 20 460 34T750 110Q786 230 700 330T330 376Q120 376 70 330 30 190 70 70Z" fill="#cfe8b4" stroke="#6b8a4a" stroke-width="5"/><path d="M130 90Q280 40 450 66T650 130Q680 220 600 260T330 270 150 230Q100 160 130 90Z" fill="#86bd63"/>${firs([[200, 130], [250, 160], [320, 110], [400, 140], [470, 110], [540, 160], [600, 180], [440, 210], [280, 220], [200, 200]], 1.1)}<path d="M170 320Q300 330 396 306T600 350" stroke="#fffdf6" stroke-width="12" fill="none" stroke-dasharray="20 12"/>${at(148, 340, '<rect x="-34" y="-46" width="68" height="46" fill="#fffdf6" stroke="#2f5fa8" stroke-width="5"/>')}${at(148, 318, text("i", 42, BLUE))}
	${when("namen", `${label(390, 190, "Naturzone", "#fffdf6", GREEN, 40)}${label(640, 306, "Randbereich", "#fffdf6", BROWN, 38)}`)}`,
};

/* ---------- 11 coasts ---------- */
const north = placed("germany", -243, 0, 2.4);
/** Four places on the coast: where they are and what they look like. */
export const COASTS: [id: string, name: string, lon: number, lat: number][] = [["foerde", "Förde", 10.16, 54.38], ["bodden", "Bodden", 12.72, 54.36], ["kliff", "Kliff", 13.67, 54.56], ["watt", "Watt", 8.72, 54.14]];
export const onCoast = (lon: number, lat: number): [number, number] => north.on(lon, lat);
const COAST_VIEWS = [
	'<rect x="470" width="330" height="330" fill="#8cc478"/><path d="M604 0Q640 90 610 170T630 300L660 300Q640 200 672 150T690 0Z" fill="#4f9fd0"/>',
	'<rect x="470" width="330" height="330" fill="#4f9fd0"/><path d="M470 210Q520 170 560 220 600 250 620 200 660 160 700 220 740 250 800 190V330H470Z" fill="#8cc478"/><path d="M500 110Q600 70 690 110 740 120 790 90L790 116Q730 148 680 136 600 104 510 138Z" fill="#a9d58a"/>',
	'<rect x="470" width="330" height="330" fill="#a9d8ee"/><path d="M470 250H800V330H470Z" fill="#4f9fd0"/><path d="M590 70L800 50V262H610L596 210 606 160Z" fill="#f7f5ee"/><path d="M590 74L800 52V30L640 44Z" fill="#6fae5a"/><path d="M640 90V240M700 80V244M756 74V236" stroke="#d8d4c4" stroke-width="6"/>',
	'<rect x="470" width="330" height="330" fill="#a9d8ee"/><rect x="470" y="130" width="330" height="200" fill="#b99a72"/><path d="M470 210Q560 180 640 214T800 200V230Q720 246 640 240T470 238Z" fill="#6fb5de"/><path d="M500 280q30-8 60 0M640 290q30-8 60 0M720 170q30-8 60 0" stroke="#8f7350" stroke-width="6" fill="none"/>',
];
export const coast: Picture = {
	label: "Karte der deutschen Küste mit vier Punkten: Wattenmeer an der Nordsee, Kieler Förde, Bodden und Kreidefelsen an der Ostsee; rechts erscheint eine Ansicht",
	art: `<rect width="800" height="400" fill="#a8d3ea"/><clipPath id="nco"><rect width="800" height="400"/></clipPath><g clip-path="url(#nco)">${north.put(`${land(shapes("germany", "countries"), "#e4dccb", "#b9ae98", 1)}${land(shapes("germany", "states"), "#cfe3b4", "#fff", 0.8)}`)}</g>
	${when("0", `${label(96, 56, "Nordsee", "#dcebfb", BLUE, 38)}${label(400, 50, "Ostsee", "#dcebfb", BLUE, 38)}`)}${COASTS.map(([, , lon, lat], i) => `<circle cx="${onCoast(lon, lat)[0]}" cy="${onCoast(lon, lat)[1]}" r="13" fill="${INK}" stroke="#fff" stroke-width="5"/>${when(String(i + 1), `<circle cx="${onCoast(lon, lat)[0]}" cy="${onCoast(lon, lat)[1]}" r="16" fill="${RED}" stroke="#fff" stroke-width="6"/>`)}`).join("")}
	${COASTS.map(([, name], i) => when(String(i + 1), `<g transform="translate(${i === 2 || i === 1 ? -464 : 0} ${i === 2 || i === 1 ? 192 : 192}) scale(1 .62)"><rect x="462" y="-10" width="346" height="350" fill="#fff"/><clipPath id="cv${i}"><rect x="470" width="330" height="330"/></clipPath><g clip-path="url(#cv${i})">${COAST_VIEWS[i]}</g></g>${label(i === 2 || i === 1 ? 172 : 636, 364, name, "#fffdf6", INK, 40)}`)).join("")}`,
};
const PIECES = "M96 214l30-14 24 22-28 20ZM150 236l26-10 18 18-24 14Z";
export const cliff: Picture = {
	label: "Küste schräg von oben: links ein weißes Kliff, an dem Wellen nagen, rechts eine Bucht; Sand wandert am Ufer entlang und schließt die Bucht",
	art: `<rect width="800" height="400" fill="#4f9fd0"/><path d="M0 0H800V120Q740 128 700 90T560 70 440 130 330 150 220 160H0Z" fill="#8cc478"/><path d="M0 160H220L230 210Q120 226 0 214Z" fill="#f7f5ee"/><path d="M40 164V212M90 164V216M140 164V216M190 162V212" stroke="#d8d4c4" stroke-width="6"/>${firs([[50, 120], [110, 130], [170, 124], [300, 120]], 1)}
	${waves(262, 20, 260)}${waves(300, 60, 380)}${when("0", `${arrow(60, 330, 90, 240, "#fff", 9)}${arrow(150, 340, 166, 244, "#fff", 9)}`)}
	${since(1, `<path d="${PIECES}" fill="#f7f5ee" stroke="#b9b4a4" stroke-width="4"/>`)}${when("1", '<path d="M96 160Q130 200 176 162Z" fill="#8f8a78"/>')}
	${since(2, `${arrow(260, 214, 420, 194, "#ffe08a", 11)}`)}
	${since(2, '<path d="M330 152Q380 146 440 132L450 150Q390 170 336 170Z" fill="#f0dfa8"/>')}${since(3, '<path d="M440 132Q520 130 590 156 600 170 580 172 510 152 446 154Z" fill="#f0dfa8"/>')}${since(4, '<path d="M586 156Q660 160 716 108L736 122Q670 184 580 174Z" fill="#f0dfa8"/>')}
	${when("0", label(600, 330, "Wellen nagen am Kliff", "#fffdf6", BLUE, 36))}${when("1", label(620, 330, "Kliff stürzt ab", "#fffdf6", RED, 38))}${when("2", label(600, 330, "Strömung trägt Sand", "#fffdf6", BROWN, 36))}${when("3", label(620, 330, "ein Haken", "#fffdf6", BROWN, 40))}${when("4", label(620, 330, "eine Nehrung", "#fffdf6", BROWN, 40))}`,
};

/* ---------- 12 tides ---------- */
export const TIDE = [186, 250, 322, 250, 186];
export const HOURS = ["0 Uhr", "etwa 3 Uhr", "etwa 6 Uhr", "etwa 9 Uhr", "12:25 Uhr"];
const FLOOR = "M0 340L240 316 420 326 640 296 700 230 800 220V400H0Z";
export const tide: Picture = {
	label: "Nordseeküste im Schnitt mit einem Messpfahl: Das Wasser fällt und steigt im Lauf von gut zwölf Stunden",
	art: `${heaven("ti")}${TIDE.map((y, i) => when(String(i), `<path d="M0 ${y}H${y < 230 ? 780 : 694}V400H0Z" fill="#4f9fd0"/>${waves(y, 0, 640)}`)).join("")}<path d="${FLOOR}" fill="#b99a72"/><path d="M640 296L700 230 760 220 800 160V400H640Z" fill="#79a85c"/>
	<path d="M180 330V130" stroke="#7d5638" stroke-width="16"/>${[150, 186, 222, 260, 298].map((y) => `<path d="M172 ${y}H188" stroke="#fff" stroke-width="6"/>`).join("")}
	${when("2", `${at(420, 330, figure("malin"), 0.55)}${at(480, 326, figure("kian"), 0.55)}<path d="M540 312q8-10 16 0t16 0M320 330q8-10 16 0" stroke="#7a5f3e" stroke-width="7" fill="none" stroke-linecap="round"/>${arrow(240, 194, 240, 308, RED, 8)}${arrow(240, 308, 240, 194, RED, 8)}${label(366, 226, "Tidenhub", "#fffdf6", RED, 36)}`)}
	${when("0 1 3 4", at(480, 0, ""))}${TIDE.map((y, i) => when(String(i), `${i === 2 ? "" : at(430, y - 4, '<path d="M-44 0H44L30 22H-30Z" fill="#b8332a"/><path d="M0 0V-54L34-8Z" fill="#fff"/>')}${label(130, 60, HOURS[i], "#fff0b8", INK, 40)}${label(560, 60, ["Hochwasser", "Ebbe: Wasser fällt", "Niedrigwasser", "Flut: Wasser steigt", "Hochwasser"][i], "#fffdf6", BLUE, 38)}`)).join("")}`,
};
export const moonPull: Picture = {
	label: "Die Erde mit einer Wasserhülle, die zum Mond hin und auf der Gegenseite ausgebeult ist",
	art: `${night("#0f1334", "#2b3a78")}<ellipse cx="300" cy="200" rx="196" ry="132" fill="#6fb5de" opacity=".75"/><circle cx="300" cy="200" r="118" fill="#79b765"/><circle cx="300" cy="200" r="118" fill="#2f5fa8" opacity=".2"/>${at(690, 200, '<circle r="46" fill="#d5d2c8"/><circle cx="-14" cy="-12" r="10" fill="#b5b1a4"/><circle cx="14" cy="12" r="13" fill="#b5b1a4"/>')}${arrow(520, 200, 616, 200, "#ffe08a", 10)}${label(690, 290, "Mond", "#fffdf6", INK, 38)}${label(300, 366, "zwei Flutberge", "#fffdf6", BLUE, 38)}`,
};
