// Pictures of the seventh site, the Capitol: gods, heroes and old stories.
import { BLUE, INK, PURPLE, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { dog, night, shine, star, sun, text } from "./props";
import {
	altar,
	amphora,
	boat,
	column,
	cypress,
	eagle,
	person,
	pop,
	rome,
	sign,
	site,
	square,
} from "./rome";

/* ---------- a gift for a gift ---------- */
const statue = `<path d="M-26 0H26V-16H-26Z" fill="#c9b17f"/><path d="M-20-16C-26-60-18-92 0-94S26-60 20-16Z" fill="#fffaf0"/><circle cy="-106" r="14" fill="#fffaf0"/><path d="M-12-100C-10-86 10-86 12-100Z" fill="#e4d8bd"/><path d="M16-74L36-104" stroke="#fffaf0" stroke-width="9" stroke-linecap="round"/><path d="M30-128L42-108 34-106 44-86" fill="none" stroke="#e0a13a" stroke-width="6"/>`;
/** Where the parts of the holy place are. */
export const TEMPLE_SPOTS = {
	statue: [600, 206],
	altar: [330, 318],
	stairs: [600, 344],
	birds: [196, 92],
} as const;
const bird = (x: number, y: number, s = 1): string =>
	at(x, y, '<path d="M-34 4Q-16-20 0 0 16-20 34 4 16-6 0 10-16-6-34 4Z" fill="#4a4658"/>', s);
const shrine = `<path d="M430 392V300H770V392Z" fill="#d5bb84"/><path d="M520 392V376H528V360H536V344H544V328H552V312H648V328H656V344H664V360H672V376H680V392Z" fill="#f1e4c4" stroke="#a88356" stroke-width="3"/><path d="M524 376H676M532 360H668M540 344H660M548 328H652" stroke="#a88356" stroke-width="3"/><rect x="528" y="120" width="144" height="180" fill="#7a4d3a"/>${at(600, 300, statue, 1.24)}${[452, 516, 684, 748].map((x) => at(x, 300, column(180, 24))).join("")}<path d="M426 122H774V104H426ZM414 104H786L600 30Z" fill="#c8694a"/><path d="M456 97H744L600 41Z" fill="#fbf4e2"/>`;
export const sacrifice: Picture = {
	label:
		"Heiliger Bezirk: rechts ein Tempel auf hohem Podium mit dem Götterbild im Inneren, davor im Freien der Altar; ein Priester opfert, ein Augur beobachtet Vögel, am Ende steht reifes Korn",
	art: `${rome()}${shrine}${at(330, 392, altar(false), 1.1)}
	${when("2 3 4", at(330, 392, altar(true), 1.1))}
	${when("0", person("pater", 180, 392, 1.06, { glance: 4 }))}
	${when("1", `${person("pater", 220, 392, 1.06, { glance: 4, right: [48, -112, 70, -112] })}${at(308, 310, amphora(), 0.62)}${at(350, 312, `<path d="M-26 0C-22-18 22-18 26 0Z" fill="#c8694a"/><path d="M-16-10V-34M-4-12V-40M8-12V-36M18-10V-30" stroke="#e0a13a" stroke-width="5" stroke-linecap="round"/>`)}`)}
	${when("2", `${person("pater", 210, 392, 1.06, { mood: "sing", glance: 4, left: [-44, -128, -54, -172], right: [44, -128, 54, -172] })}<path d="M330 236C300 200 360 170 336 130 316 96 380 90 470 70" fill="none" stroke="#e9e4da" stroke-width="16" stroke-linecap="round" opacity=".75"/>`)}
	${when("3", `${bird(140, 70)}${bird(210, 110, 0.86)}${bird(262, 60, 0.8)}${bird(330, 96, 0.7)}${person("avus", 210, 392, 1.06, { mood: "think", glance: 3, right: [44, -130, 56, -176] })}<path d="M90 28H380V142H90Z" fill="none" stroke="${PURPLE}" stroke-width="7" stroke-dasharray="16 12"/>`)}
	${when("4", `${sun(90, 70, 36)}${Array.from({ length: 13 }, (_, i) => `<g transform="translate(${18 + i * 20} ${394 - (i % 2) * 6})"><path d="M0 0V-66" stroke="#c98a35" stroke-width="5"/><path d="M0-96C12-84 12-70 0-62-12-70-12-84 0-96Z" fill="#e0a13a"/></g>`).join("")}`)}
	${pop("1", at(180, 56, sign(["Dō …"], 52, "#fffdf6", RED)))}${pop("4", at(250, 176, sign(["… ut dēs!"], 52, "#fffdf6", BLUE)))}`,
};

/* ---------- gods and their signs ---------- */
export const SIGNS: Record<string, string> = {
	bolt: `<path d="M8-52L-22 4H-2L-14 52 26-10H4L22-52Z" fill="#ffc53d" stroke="#a87d00" stroke-width="4" stroke-linejoin="round"/>`,
	trident: `<path d="M0 60V-40M-26-58V-32Q0-14 26-32V-58M0-40V-64" fill="none" stroke="#2f6f86" stroke-width="10" stroke-linecap="round"/>`,
	lyre: `<path d="M-20 34C-46 10-36-30-26-48M20 34C46 10 36-30 26-48" fill="none" stroke="#c9861c" stroke-width="10" stroke-linecap="round"/><path d="M-32-34H32" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><path d="M-26 28Q0 54 26 28V18H-26Z" fill="#c9861c"/><path d="M-12-32V20M0-32V20M12-32V20" stroke="#fff6da" stroke-width="3"/>`,
	hammer: `<path d="M-22 48L14-26" stroke="#8a5a2b" stroke-width="11" stroke-linecap="round"/><rect x="-22" y="-52" width="66" height="34" rx="5" fill="#6f7a88" transform="rotate(26 10 -36)"/>`,
	wings: `<path d="M-34 16C-32-24 32-24 34 16Z" fill="#e0a13a"/><path d="M-46 18H46" stroke="#a87d00" stroke-width="8" stroke-linecap="round"/><path d="M-34 0C-64-6-70-30-66-42-52-36-36-26-28-10ZM34 0C64-6 70-30 66-42 52-36 36-26 28-10Z" fill="#fffaf0" stroke="#b99f6f" stroke-width="3"/>`,
	bow: `<path d="M-18-54C36-34 36 34-18 54" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M-18-54V54" stroke="#5c4632" stroke-width="3"/><path d="M-42 0H46M46 0l-16-10M46 0l-16 10" stroke="#6f7a88" stroke-width="7" stroke-linecap="round"/>`,
	owl: `<ellipse rx="32" ry="42" cy="6" fill="#9a7048"/><path d="M-30-24L-24-50-6-32H6L24-50 30-24Z" fill="#9a7048"/><circle cx="-13" cy="-14" r="13" fill="#fff6da"/><circle cx="13" cy="-14" r="13" fill="#fff6da"/><circle cx="-12" cy="-13" r="6" fill="#2a2430"/><circle cx="12" cy="-13" r="6" fill="#2a2430"/><path d="M-6-4H6L0 8Z" fill="#e0a13a"/><path d="M-14 22q14 10 28 0M-10 34q10 7 20 0" stroke="#6f4a2e" stroke-width="4" fill="none"/>`,
	spear: `<path d="M-30 50L24-36" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M40-62L34-26 12-40Z" fill="#8f96a3"/>`,
	wheat: `${[-22, 0, 22].map((x, i) => `<path d="M${x * 0.3} 52Q${x * 0.6} 10 ${x} -20" stroke="#b9861c" stroke-width="5" fill="none"/><path d="M${x} ${-54 + Math.abs(i - 1) * 8}C${x + 13} ${-40} ${x + 12} -22 ${x} -14 ${x - 12}-22 ${x - 13}-40 ${x} ${-54 + Math.abs(i - 1) * 8}Z" fill="#e0a13a"/>`).join("")}`,
	dove: `<path d="M-48 2C-20-6-20-40 12-44L4-22C26-26 36-18 44-8L56-4 44 2C36 26-6 30-48 2Z" fill="#fffaf0" stroke="#a8a1b5" stroke-width="4" stroke-linejoin="round"/><circle cx="38" cy="-7" r="3" fill="#2a2430"/>`,
};
const pedestal = `<path d="M290 400V350H510V400Z" fill="#cdb98d"/><path d="M276 352H524V334H276Z" fill="#e4d3ad"/>`;
const god = (look: string, name: string, art: string): string =>
	when(look, `${at(400, 240, shine(170))}${art}${at(166, 56, sign([name], 46, "#fffdf6", PURPLE))}`, "pop");
export const gods: Picture = {
	label:
		"Eine Statue auf einem Sockel: Mit dem Blitz wird sie zu Jupiter mit Adler, mit dem Dreizack zu Neptun, mit der Leier zu Apollo, mit dem Hammer zu Vulcanus",
	art: `${square()}${pedestal}
	${when("0", `${person("avus", 400, 336, 1.3, { wears: { top: "#efe6d2", trim: "#cdbb93" } })}${at(166, 56, sign(["Wer bin ich?"], 42, "#fffdf6", PURPLE))}`)}
	${god("1", "Iuppiter", `${person("avus", 400, 336, 1.36, { right: [46, -126, 58, -160], holds: at(62, -182, SIGNS.bolt, 0.66) })}${at(190, 390, eagle, 0.9)}`)}
	${god("2", "Neptūnus", `${person("nauta", 400, 336, 1.36, { right: [46, -120, 58, -146], holds: at(60, -150, SIGNS.trident, 1.2) })}<path d="M60 392q30-30 60 0t60 0 60 0M560 392q30-30 60 0t60 0 60 0" fill="none" stroke="#3f93b8" stroke-width="13" stroke-linecap="round"/>`)}
	${god("3", "Apollō", `${person("poeta", 400, 336, 1.36, { mood: "sing", right: [48, -106, 56, -96], holds: at(68, -108, SIGNS.lyre, 0.8) })}${at(640, 110, sun(0, 0, 40))}`)}
	${god("4", "Volcānus", `${person("servus", 400, 336, 1.36, { wears: { top: "#7a4d3a", trim: "#5c3a28" }, right: [48, -118, 62, -142], holds: at(70, -160, SIGNS.hammer, 0.8) })}${at(180, 390, `<path d="M-56 0H56L36-26H72V-50H-76C-76-32-54-26-30-24Z" fill="#54606f"/><g class="flicker"><path d="M-10-120C22-90 20-66 8-52H-26C-40-70-26-86-18-96-14-84-10-90-10-120Z" fill="#f08a2c"/></g>`)}`)}`,
};
const MUSEUM: [string, string][] = [
	["wings", "Merkur"],
	["owl", "Minerva"],
	["bow", "Diana"],
	["spear", "Mars"],
	["dove", "Venus"],
	["wheat", "Ceres"],
];
/** Six signs on plinths, for tapping; two rows of three. */
export const SIGN_SPOTS = MUSEUM.map((_, i): [number, number] => [150 + (i % 3) * 250, 104 + Math.floor(i / 3) * 190]);
export const signHall: Picture = {
	label:
		"Museumsregal mit sechs Zeichen: Hut mit Flügeln, Eule, Bogen mit Pfeil, Lanze, Taube und Ähren",
	art: `<rect width="800" height="400" fill="#e9dcc0"/><path d="M0 176H800V198H0ZM0 366H800V388H0Z" fill="#a86f43"/>${MUSEUM.map(([id], i) => `${at(SIGN_SPOTS[i][0], SIGN_SPOTS[i][1] + 2, `<rect x="-96" y="-84" width="192" height="152" rx="14" fill="#fbf4e2" stroke="#cdb98d" stroke-width="4"/>`)}${at(SIGN_SPOTS[i][0], SIGN_SPOTS[i][1] - 4, SIGNS[id], 1.14)}`).join("")}`,
};

/* ---------- the way of a shadow ---------- */
const threeHeads = (() => {
	const skull = `<path d="M-26-12L-22-44-8-26H8L22-44 26-12Z" fill="#4a3f52"/><rect x="-24" y="-28" width="48" height="46" rx="20" fill="#5c5068"/><path d="M-12 8H12L8 26H-8Z" fill="#7a6d88"/><ellipse cy="10" rx="7" ry="5" fill="#1c1414"/><circle cx="-10" cy="-6" r="4.500" fill="#ffd95a"/><circle cx="10" cy="-6" r="4.500" fill="#ffd95a"/>`;
	return `<path class="wag" d="M-74-70C-110-80-112-112-100-128" fill="none" stroke="#4a3f52" stroke-width="12" stroke-linecap="round"/><path d="M-60 0V-50M-34 0V-50M36 0V-50M62 0V-50" stroke="#4a3f52" stroke-width="17" stroke-linecap="round"/><rect x="-80" y="-104" width="160" height="66" rx="32" fill="#5c5068"/>${at(24, -138, skull, 0.96)}${at(-22, -118, skull, 0.96)}${at(70, -118, skull, 0.96)}`;
})();
const shade = (x: number, y: number, s = 1): string =>
	at(x, y, `<g class="breathe" opacity=".82"><path d="M-30 0C-34-60-28-96 0-98S34-60 30 0C20-10 10 0 0-8-10 0-20-10-30 0Z" fill="#dfe6f5"/><circle cy="-112" r="24" fill="#dfe6f5"/><circle cx="-8" cy="-114" r="3.500" fill="#4a4658"/><circle cx="8" cy="-114" r="3.500" fill="#4a4658"/><path d="M-7-102q7 5 14 0" fill="none" stroke="#4a4658" stroke-width="3" stroke-linecap="round"/></g>`, s);
const tomb = `<path d="M-90 0V-150H90V0Z" fill="#e4d8bd" stroke="#b99f6f" stroke-width="4"/><path d="M-104-150H104L0-206Z" fill="#cdb98d"/>`;
export const underworld: Picture = {
	label:
		"Vier Stationen: Grabmal an der Via Appia mit der Inschrift D. M.; der Fährmann Charon mit seinem Kahn; der dreiköpfige Hund am Tor; eine helle Wiese mit Bäumen, das Elysium",
	art: `${when("0 1", `${rome("#f0b98a", "#fdeccc")}<path d="M0 340H800V400H0Z" fill="#cdbb93"/><path d="M0 340H800M0 368H800M90 340L70 400M240 340L228 400M400 340V400M560 340L572 400M710 340L730 400" stroke="#a88d61" stroke-width="4"/>${at(400, 340, tomb, 1.1)}${at(400, 236, text("D. M.", 60, INK))}${at(200, 342, cypress, 1.4)}${at(610, 342, cypress, 1.4)}`)}
	${when("1", `${person("mater", 560, 392, 1.02, { glance: -4, left: [-44, -100, -54, -84], holds: at(-60, -84, `<circle cx="-8" cy="-10" r="10" fill="#c33d32"/><circle cx="10" cy="-14" r="10" fill="#ffc53d"/><circle cx="2" cy="4" r="10" fill="#74408f"/>`) })}${person("marcus", 660, 392, 0.92, { glance: -4 })}`)}
	${when("2 3", night("#1b2038", "#39456f"))}
	${when("2", `<path d="M0 290H800V400H0Z" fill="#2b5570"/><g stroke="#7fb3cc" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M60 330q20-12 40 0M210 376q20-12 40 0M640 350q20-12 40 0M480 384q20-12 40 0" fill="none"/></g><path d="M230 306H590L548 356H276Z" fill="#6f4a2e"/><path d="M230 306C212 290 212 268 226 256M590 306C608 290 608 268 594 256" fill="none" stroke="#6f4a2e" stroke-width="12" stroke-linecap="round"/>${person("magister", 510, 330, 1.06, { glance: -3, wears: { top: "#4a4658", trim: "#7a748a" }, right: [46, -110, 60, -126], left: [-40, -92, -30, -70] })}<path d="M574 176V392" stroke="#a86f43" stroke-width="9" stroke-linecap="round"/>${shade(330, 318, 0.94)}${at(420, 60, sign(["Charōn"], 48, "#fffdf6", INK))}`)}
	${when("3", `<path d="M0 340H800V400H0Z" fill="#3a3346"/><path d="M250 340V150A150 130 0 0 1 550 150V340H500V160A100 84 0 0 0 300 160V340Z" fill="#6f6580"/><path d="M300 340V160A100 84 0 0 1 500 160V340Z" fill="#161222"/>${at(400, 384, threeHeads, 1.24)}${shade(130, 384, 0.94)}`)}
	${when("4", `<rect width="800" height="400" fill="#ffe9b0"/>${sun(400, 90, 52)}<path d="M0 250C200 200 600 200 800 250V400H0Z" fill="#a8cf7a"/><path d="M0 320C260 280 520 300 800 316V400H0Z" fill="#8fbf6a"/>${[80, 190, 620, 730].map((x, i) => at(x, 300 + (i % 2) * 14, `<path d="M0 0V-46" stroke="#7d5638" stroke-width="12"/><circle cy="-82" r="46" fill="#6aa65a"/><circle cx="-14" cy="-92" r="6" fill="#ffc53d"/><circle cx="16" cy="-74" r="6" fill="#ffc53d"/>`)).join("")}${shade(340, 376, 0.9)}${shade(450, 386, 0.9)}${at(400, 44, sign(["Ēlysium"], 48, "#fffdf6", PURPLE))}`)}`,
};

/* ---------- from Troy to Latium ---------- */
const PORTS: [string, number, number][] = [
	["Troia", 676, 128],
	["Creta", 580, 306],
	["Sicilia", 330, 250],
	["Karthago", 214, 310],
	["Latium", 262, 128],
];
const SHIP = [
	[628, 170],
	[560, 270],
	[446, 300],
	[262, 262],
	[196, 160],
];
const land = "#e3cf9a";
export const voyage: Picture = {
	label:
		"Karte des Mittelmeers: Das Schiff des Aeneas fährt von Troja über Kreta und Sizilien nach Karthago und schließlich nach Latium; in einem zweiten Bild kämpft Herkules mit der Hydra",
	art: `${when("!h", `<rect width="800" height="400" fill="#7fc3dd"/><g fill="${land}" stroke="#c0a26a" stroke-width="4"><path d="M800 40V300C740 306 720 270 690 262 660 240 690 200 664 176 640 150 650 110 690 100 720 80 760 60 800 40Z"/><path d="M430 0H640C650 40 616 60 590 70 586 110 560 130 570 170 556 210 520 226 506 190 490 150 470 110 440 80 420 50 420 20 430 0Z"/><path d="M130 0H330C330 30 300 40 310 74 330 120 372 146 402 178 420 200 404 214 388 202 384 226 372 238 358 226 360 196 320 176 290 150 250 120 220 80 200 50 176 26 140 30 130 0Z"/><path d="M290 244C316 228 350 232 366 236 364 258 344 276 330 270 312 262 296 262 290 244Z"/><path d="M0 330C80 310 130 330 180 318 220 306 232 330 246 352 320 360 420 366 520 380 620 384 720 372 800 380V400H0Z"/><path d="M540 312C566 300 610 302 628 314 606 326 562 326 540 312Z"/><path d="M90 130C104 110 122 124 120 150 122 186 110 206 96 200 84 180 82 150 90 130Z"/></g>
	<path d="M${SHIP.map(([x, y]) => `${x} ${y}`).join("L")}" fill="none" stroke="#fffdf5" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>
	${PORTS.map(([name, x, y], i) => `<circle cx="${x}" cy="${y}" r="10" fill="${INK}"/>${when(String(i), `<circle cx="${x}" cy="${y}" r="17" fill="${RED}"/>`)}${at([734, 584, 330, 130, 386][i], [184, 350, 214, 372, 92][i], text(name, 38, INK))}`).join("")}
	<g class="move" data-at="${SHIP.map(([x, y], i) => `${i}:${x},${y},0.5`).join(" ")}">${boat("#fff3d6")}</g>${when("0", at(676, 128, `<g class="flicker"><path d="M0-70C28-44 30-20 16 0H-16C-30-20-24-42-10-52-8-38-2-40 0-70Z" fill="#f08a2c"/></g>`))}${when("4", at(262, 100, star(24)))}`)}
	${when("h", `${site("#c9dbe6")}<path d="M0 340H800V400H0Z" fill="#6f8f5a"/><ellipse cx="560" cy="372" rx="230" ry="26" fill="#4f8fa8"/>${[[-150, 130, -60], [-76, 90, -30], [0, 72, 0], [76, 92, 30], [150, 138, 60], [-112, 200, -50], [-38, 170, -16], [38, 174, 16], [112, 212, 50]].map(([dx, y, lean]) => `<path d="M560 350C${560 + lean} 290 ${560 + dx * 1.2} 260 ${560 + dx} ${y + 20}" fill="none" stroke="#4f7a4b" stroke-width="30" stroke-linecap="round"/><g transform="translate(${560 + dx} ${y})"><path d="M-34 6C-34-22 30-26 32 4 26 26-20 30-34 6Z" fill="#5f9150"/><circle cx="-10" cy="-6" r="6" fill="#ffd95a"/><circle cx="-11" cy="-6" r="3" fill="#1c1414"/><path d="M-34 8L-50 2M-34 8L-50 16" stroke="${RED}" stroke-width="4"/></g>`).join("")}${person("hostis", 210, 390, 1.3, { glance: 4, wears: { top: "#d9a24a", trim: "#8a5a2b" }, right: [50, -124, 66, -154], holds: at(66, -152, `<path d="M-8 12L-16-80C-14-100 22-100 20-80L8 12Z" fill="#8a5a2b"/>`, 1, 24) })}${at(210, 44, sign(["Herculēs"], 48, "#fffdf6", PURPLE))}`)}`,
};

/* ---------- the twins and the wolf ---------- */
const baby = (x: number, y: number, hair: string): string =>
	at(x, y, `<path d="M-20 0C-24-28 24-28 20 0Z" fill="#fffaf0"/><circle cy="-34" r="16" fill="#eec097"/><path d="M-14-40C-12-54 12-54 14-40 6-44-6-44-14-40Z" fill="${hair}"/><circle cx="-5" cy="-33" r="2" fill="#2a2024"/><circle cx="6" cy="-33" r="2" fill="#2a2024"/><path d="M-4-26q4 4 8 0" stroke="#2a2024" stroke-width="2" fill="none"/>`);
const wolf = dog({ fur: "#8d8f9c", dark: "#6a6c7a", ears: "up", tail: "long" });
export const twins: Picture = {
	label:
		"Die Gründungssage in Bildern: ein Korb mit Zwillingen auf dem Tiber, die Wölfin mit den Kindern, die erwachsenen Brüder beobachten Vögel, Romulus vor der Mauer der neuen Stadt",
	art: `${when("0", `${rome()}<path d="M0 270H800V400H0Z" fill="#5aa9d6"/><path d="M0 274H800" stroke="#a9dcef" stroke-width="8"/><g class="breathe">${baby(370, 316, "#5b3320")}${baby(430, 316, "#2f211b")}<path d="M300 304H500L470 368H330Z" fill="#b98a4a" stroke="#7d5128" stroke-width="6"/><path d="M308 326H492M318 346H482" stroke="#7d5128" stroke-width="5"/></g>`)}
	${when("1", `${rome()}<path d="M560 392V250C570 190 780 170 800 200V392Z" fill="#8a8578"/><path d="M610 392V300C620 250 720 250 730 392Z" fill="#4a4540"/>${at(330, 390, wolf, 1.7)}${baby(290, 392, "#5b3320")}${baby(352, 392, "#2f211b")}`)}
	${when("2", `${rome()}${[[250, 64], [320, 100], [400, 56], [470, 104], [540, 68], [610, 110]].map(([x, y]) => bird(x, y, 0.9)).join("")}${person("quintus", 260, 390, 1.24, { glance: 3, wears: { top: "#e07a3a", trim: "#8f4a1c" }, right: [44, -130, 58, -172] })}${person("servus", 540, 390, 1.24, { glance: -3, wears: { top: "#4d86b8", trim: "#2f5fa8" }, left: [-44, -130, -58, -172] })}`)}
	${when("3", `${rome("#f6c49a", "#fff1cf")}<path d="M60 392V250H740V392Z" fill="#cf9f6b"/><path d="M60 250V226H120V250H180V226H240V250H300V226H360V250H440V226H500V250H560V226H620V250H680V226H740V250Z" fill="#cf9f6b"/><path d="M60 296H740M60 344H740M150 250V296M290 250V296M510 250V296M650 250V296M220 296V344M580 296V344M150 344V392M650 344V392" stroke="#a8753f" stroke-width="5"/><path d="M340 392V312A60 60 0 0 1 460 312V392Z" fill="#7a4d2c"/>${person("servus", 400, 392, 1.22, { mood: "sing", wears: { top: "#4d86b8", trim: "#2f5fa8" }, right: [46, -124, 60, -164] })}${at(400, 86, sign(["RŌMA"], 70, "#fffdf6", RED))}`)}`,
};
