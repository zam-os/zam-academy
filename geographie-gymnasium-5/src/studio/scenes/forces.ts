import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { car } from "./place";
import { arrow, cloud, flame, grass, house as home, sun, text, tree } from "./props";

export const heaven = (id: string, top = "#8fd0ee", low = "#e4f4fa"): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
const smoke = '<g fill="#a7a2a8"><circle cx="0" cy="-20" r="22"/><circle cx="26" cy="-46" r="28"/><circle cx="-14" cy="-62" r="25"/><circle cx="18" cy="-88" r="30"/></g>';

/* ---------- 1 plates ---------- */
const LAYERS = ["#79a85c", "#c79a62", "#a87848", "#8a5f3c", "#6b4a34"];
/** Height of the ground when two plates have met for a while. */
const fold = (x: number, step: number): number => {
	const from = (x - 400) / 150;
	const envelope = Math.exp(-from * from);
	return step * envelope * (52 + 30 * Math.cos((x - 400) / 27));
};
export const strata = (from: number, to: number, step: number): string =>
	LAYERS.map((colour, i) => {
		const top = 190 + (i ? 10 + (i - 1) * 27 : 0);
		const low = i === LAYERS.length - 1 ? 304 : 200 + i * 27;
		const xs: number[] = [];
		for (let x = from; x < to; x += 9) xs.push(x);
		xs.push(to);
		const upper = xs.map((x) => `${x} ${(top - fold(x, step)).toFixed(0)}`).join("L");
		const lower = [...xs].reverse().map((x) => `${x} ${(low - fold(x, step) * (i === LAYERS.length - 1 ? -0.16 : 1)).toFixed(0)}`).join("L");
		return `<path d="M${upper}L${lower}Z" fill="${colour}"/>`;
	}).join("");
const mantle = '<rect y="296" width="800" height="104" fill="#d9602e"/><path d="M0 330q50-18 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#f0a04a" stroke-width="9" fill="none" opacity=".8"/>';
const range = (step: number): string =>
	`${strata(0, 800, step)}${step === 2 ? `<g fill="#fff">${[400, 236, 564].map((x, i) => (i ? "" : `<path d="M${x - 26} ${204 - fold(x - 26, 2)}L${x - 12} ${192 - fold(x - 12, 2)} ${x} ${188 - fold(x, 2)} ${x + 12} ${192 - fold(x + 12, 2)} ${x + 26} ${204 - fold(x + 26, 2)}L${x + 8} ${206 - fold(x, 2)} ${x - 8} ${212 - fold(x, 2)}Z"/>`)).join("")}</g>` : ""}`;
const pull = (y: number, out: boolean): string =>
	out ? `${arrow(270, y, 150, y, "#fffdf6", 13)}${arrow(530, y, 650, y, "#fffdf6", 13)}` : `${arrow(150, y, 270, y, "#fffdf6", 13)}${arrow(650, y, 530, y, "#fffdf6", 13)}`;
export const plates: Picture = {
	label: "Zwei Erdplatten im Schnitt: Sie stoßen zusammen, dazwischen faltet sich ein Gebirge auf",
	art: `${heaven("pl")}${at(120, 60, cloud(), 0.8)}${mantle}${range(2)}${pull(252, false)}${label(400, 364, "Ein Gebirge faltet sich auf", "#fffdf6", GREEN, 38)}`,
};

/* ---------- 2 rocks ---------- */
const grain = `<circle r="19" fill="#fff" opacity=".8"/><circle r="12" fill="#ffd24a" stroke="${INK}" stroke-width="5"/>`;
/** Where the travelling grain is at each stop, and what happens there. */
export const rocks: Picture = {
	label: "Schnitt durch eine Landschaft: links ein Vulkan über einer Magmakammer, in der Mitte ein Gebirge mit Fluss, rechts ein Meer mit Sandschichten",
	art: `${heaven("rk")}${sun(720, 60, 28)}<path d="M0 230L90 90H168L230 200 320 70 400 150 470 206 560 230H800V400H0Z" fill="#a08a6c"/><path d="M320 70L400 150 356 140 330 160 300 130 276 134Z" fill="#c9bba0"/><path d="M0 230L90 90H168L230 200C190 250 80 262 0 260Z" fill="#7d6a62"/><path d="M340 100C380 150 420 190 470 210 520 226 550 228 580 236" stroke="#5aa9d6" stroke-width="13" fill="none"/><path d="M560 232H800V268C700 280 620 270 560 232Z" fill="#4f9fd0"/><path d="M560 232C620 270 700 280 800 268V296C690 304 600 286 540 240Z" fill="#e6c987"/><path d="M548 250C600 290 690 306 800 298V344C680 348 590 320 520 262Z" fill="#c9995a"/><path d="M560 274C620 306 700 322 800 318M552 262C610 296 700 312 800 306" stroke="#a87838" stroke-width="4" fill="none"/><path d="M300 400C320 330 400 290 520 300 620 330 700 350 800 350V400Z" fill="#8a6f86"/><path d="M340 392C400 330 470 350 540 330S680 372 790 366M380 398C440 360 520 380 600 360" stroke="#c9b3cc" stroke-width="7" fill="none"/><path d="M60 400C70 320 150 300 220 320 290 330 310 380 320 400Z" fill="#ff8f2a"/><path d="M90 400C110 344 170 334 214 346 256 352 276 384 284 400Z" fill="#ffd24a"/><path d="M128 330V92" stroke="#ff8f2a" stroke-width="15"/><path d="M118 90C100 130 70 150 56 190" stroke="#ff6a1f" stroke-width="12" fill="none" stroke-linecap="round"/>${at(136, 84, smoke, 0.55)}
	${at(694, 318, grain)}${label(560, 364, "Sandstein", "#fffdf6", "#a8420f", 38)}`,
};
const pebble = "M-96-20C-100-70-40-92 10-86 70-84 104-50 98 0 96 50 50 76-6 74-60 74-96 40-96-20Z";
const dots = (n: number, colours: string[], r: number): string =>
	Array.from({ length: n }, (_, i) => `<circle cx="${(((i * 0.75488) % 1) * 200 - 100).toFixed(0)}" cy="${(((i * 0.56984) % 1) * 170 - 88).toFixed(0)}" r="${r + (i % 3)}" fill="${colours[i % colours.length]}"/>`).join("");
const STONES: [name: string, base: string, inside: string][] = [
	["Granit", "#c9b8b0", dots(120, ["#5b5358", "#e8d8cc", "#d99a86", "#8a7f86"], 6)],
	["Sandstein", "#dcae6c", `<path d="M-100-52Q0-66 100-46M-100-24Q0-38 100-18M-100 4Q0-10 100 10M-100 32Q0 18 100 38M-100 58Q0 46 100 62" stroke="#b57a3c" stroke-width="9" fill="none"/>${dots(70, ["#c08a48", "#ecc88c"], 2)}`],
	["Gneis", "#9a9299", '<path d="M-104-40C-60-70-20-10 30-44S90-60 104-40M-104-8C-60-38-20 22 30-12S90-28 104-8M-104 26C-60-4-20 56 30 22S90 6 104 26M-104 58C-60 28-20 88 30 54S90 38 104 58" stroke="#f0e6e4" stroke-width="10" fill="none"/><path d="M-104-24C-60-54-20 6 30-28S90-44 104-24M-104 42C-60 12-20 72 30 38S90 22 104 42" stroke="#4a434c" stroke-width="7" fill="none"/>'],
];
export const stones: Picture = {
	label: "Drei Steine nebeneinander: links ein gesprenkelter, in der Mitte ein gelber mit waagerechten Schichten, rechts ein grauer mit welligen Streifen",
	art: `<rect width="800" height="400" fill="#eadfce"/><path d="M0 268H800V400H0Z" fill="#c9a77c"/><path d="M0 268H800V282H0Z" fill="#b08c60"/>${STONES.map(([, base, inside], i) => at([146, 400, 654][i], 200, `<ellipse cy="74" rx="106" ry="15" fill="#8a6a44" opacity=".5"/><clipPath id="stone${i}"><path d="${pebble}"/></clipPath><g clip-path="url(#stone${i})"><rect x="-110" y="-100" width="220" height="190" fill="${base}"/>${inside}</g><path d="${pebble}" fill="none" stroke="#5c4a44" stroke-width="5"/>`)).join("")}${when("namen", STONES.map(([name], i) => label([146, 400, 654][i], 346, name, "#fffdf6", INK, 40)).join(""))}`,
};
const boulder = "M-150 110C-170 20-120-90-30-104 60-120 150-70 158 10 164 70 140 110 110 110Z";
export const frost: Picture = {
	label: "Ein Felsblock mit einem Spalt voller Eis; das Eis drückt den Spalt auseinander",
	art: `${heaven("fr1", "#2b3a6a", "#a9bcd8")}<path d="M0 306H800V400H0Z" fill="#8cc073"/>${at(400, 200, `<path d="${boulder}" fill="#9a958c"/><path d="M-30-104C60-120 150-70 158 10L40 30Z" fill="#b5b0a6"/>`)}${at(400, 200, '<path d="M-14-110L26 60 66-108Z" fill="#eef8ff" stroke="#8fc0e0" stroke-width="5"/>')}${arrow(396, 128, 330, 128, RED, 10)}${arrow(456, 128, 520, 128, RED, 10)}${label(400, 364, "Eis braucht mehr Platz", "#fffdf6", RED, 40)}`,
};

/* ---------- 4 below the volcano ---------- */
const SITES: [number, number][][] = [
	[[250, 214], [302, 250], [214, 262]],
	[[382, 318], [446, 334], [330, 350]],
	[[640, 330], [706, 350], [590, 364]],
];
const sensor = `<path d="M-14 0L0-46 14 0" stroke="#5b6472" stroke-width="6" fill="none"/><path d="M-13-50A17 17 0 0 1 13-50Z" fill="#fff" stroke="#5b6472" stroke-width="4"/><circle cy="-60" r="6" fill="${RED}"/>`;
const route = `<path d="M470 366C560 392 660 390 790 384" stroke="#fffdf6" stroke-width="17" fill="none"/>${at(500, 336, `<path d="M0 34V-2" stroke="#5b6472" stroke-width="7"/><rect x="-32" y="-34" width="64" height="38" rx="5" fill="#2f8a4c"/><path d="M-20-15H12M2-26L14-15 2-4" stroke="#fff" stroke-width="6" fill="none"/>`)}`;
export const volcano: Picture = {
	label: "Ein Vulkan mit grünen Feldern am Hang; neue Häuser stehen am Hang, im Tal oder weiter weg, und der Vulkan ist ruhig oder bricht aus",
	art: `${when("a0", heaven("va0"))}${when("a1", heaven("va1", "#7a6a78", "#e8b89a"))}<path d="M0 330L140 92H220L400 330Z" fill="#7d6a62"/><path d="M180 92H220L400 330H230Z" fill="#6b5a54"/><path d="M0 330L60 226C140 250 220 236 330 236L400 330Z" fill="#79a85c"/><path d="M0 316C200 296 500 330 800 306V400H0Z" fill="#8cc073"/><g stroke="#5f8f3e" stroke-width="6"><path d="M70 268H150M60 284H160M50 300H170"/></g>
	${when("a0", `<path d="M150 98Q180 110 210 98" stroke="#4a3f3c" stroke-width="7" fill="none"/>${sun(700, 66, 32)}`)}
	${when("a1", `${at(180, 88, smoke, 1.15)}${at(290, 60, smoke, 0.8)}${at(180, 96, flame(1.1))}<path d="M190 100C214 160 250 196 282 246 320 306 390 318 440 352" stroke="#ff6a1f" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M190 100C214 160 250 196 282 246 320 306 390 318 440 352" stroke="#ffd24a" stroke-width="9" fill="none" stroke-linecap="round"/><g fill="#6b5a54">${[[330, 120], [380, 170], [90, 150], [60, 100], [430, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join("")}</g>`)}
	${when("v1", `${at(80, 210, sensor)}${route}`)}
	${SITES.map((sites, h) => when(`h${h}`, sites.map(([x, y], i) => at(x, y, home(["#f2dfc2", "#fff5e0", "#ead2b0"][i], ["#b5473a", "#4a6f9a", "#8a5a2b"][i]), 0.9)).join(""))).join("")}
	${when("h0+a1 h1+a1", `<g opacity=".95">${at(286, 214, flame(0.7))}${at(400, 300, flame(0.7))}</g>`)}${when("v0+a1", at(560, 300, figure("mayor", { mood: "worried" }), 0.6))}${when("v1+a1", `${[0, 1, 2].map((i) => at(690 + i * 40, 300, figure((["malin", "kian", "oma"] as const)[i]), 0.5)).join("")}`)}
	${when("v0+a1", label(610, 34, "keine Warnung!", "#fffdf6", RED, 38))}${when("v1+a1", label(610, 34, "rechtzeitig gewarnt", "#fffdf6", GREEN, 38))}`,
};
/** A river valley from above: with room for the water or without. */
export const flood: Picture = {
	label: "Ein Fluss von oben: links liegt die Aue, rechts ein Dorf; bei Hochwasser läuft das Wasser entweder in die Aue oder ins Dorf",
	art: `<rect width="800" height="400" fill="#a9cf7a"/>
	${when("w1+n0", '<path d="M0 90C140 60 260 50 380 120 440 150 480 160 540 170 640 160 720 170 800 180V260C700 256 620 256 540 250 460 250 420 300 340 330 220 372 100 350 0 320Z" fill="#6fb4dc"/>')}${when("w1+n1", '<path d="M0 150C140 140 260 150 380 162 440 160 480 130 540 90 640 60 720 50 800 60V370C700 384 620 372 540 340 460 300 420 270 340 262 220 256 100 262 0 262Z" fill="#6fb4dc"/>')}
	<path d="M0 200C140 180 240 236 380 210S640 200 800 214" stroke="#3f8fce" stroke-width="42" fill="none"/>
	${when("n0", `${[[70, 158], [160, 166], [250, 160], [90, 320], [190, 326], [290, 300]].map(([x, y], i) => at(x, y, tree(["#4c873a", "#5f9f4a"][i % 2], 0.5))).join("")}${grass(330, 130)}${grass(40, 330)}${grass(250, 330)}`)}${when("n1", `<path d="M0 128H330V160H0ZM0 258H330V290H0Z" fill="#8a8f96"/>${[60, 150, 240].map((x) => at(x, 124, home("#d5dbe2", "#6b7480"), 1.1)).join("")}${[60, 150, 240].map((x) => at(x, 340, home("#d5dbe2", "#6b7480"), 1.1)).join("")}`)}
	${[[560, 130], [650, 120], [740, 136], [600, 310], [700, 322]].map(([x, y], i) => at(x, y, home(["#f2dfc2", "#fff5e0"][i % 2], ["#b5473a", "#8a5a2b"][i % 2]), 1.15)).join("")}${when("w1+n1", '<g fill="#6fb4dc" opacity=".72"><path d="M510 96H790V140H510ZM540 288H770V330H540Z"/></g>')}
	${when("n0", label(170, 36, "freie Aue", "#fffdf6", GREEN, 38))}${when("n1", label(170, 36, "bebaute Aue", "#fffdf6", INK, 38))}${label(650, 36, "Dorf", "#fffdf6", BROWN, 38)}${when("w1", label(650, 364, "Hochwasser", "#fffdf6", BLUE, 38))}`,
};

/* ---------- 5 one meadow, three plans ---------- */
export const CRITERIA = ["Regen versickert", "Platz für Tiere", "Platz für Autos", "Platz zum Spielen"];
/** Scores of car park, playground and flowering meadow, 0 to 3. */
export const SCORES = [[0, 0, 3, 0], [2, 1, 0, 3], [3, 3, 0, 1]];
const bars = (scores: number[]): string =>
	`<rect x="428" y="16" width="360" height="368" rx="18" fill="#fffdf6" opacity=".95"/>${CRITERIA.map((name, i) => `${at(608, 48 + i * 88, text(name, 35))}${[0, 1, 2].map((n) => `<rect x="${464 + n * 100}" y="${70 + i * 88}" width="88" height="22" rx="8" fill="${n < scores[i] ? ["#2f7fb8", "#4c873a", "#8a5a86", "#d9822e"][i] : "#e4ddd0"}"/>`).join("")}`).join("")}`;
const bee = '<ellipse rx="13" ry="9" fill="#ffc53d"/><path d="M-4-9V9M4-9V9" stroke="#2a2430" stroke-width="4"/><path d="M-3-8C-14-26 4-26 2-8 8-26 20-20 6-7Z" fill="#fff" opacity=".9"/>';
const flowers = Array.from({ length: 46 }, (_, i) => `<circle cx="${(((i * 0.75488) % 1) * 400 + 6).toFixed(0)}" cy="${(((i * 0.56984) % 1) * 150 + 232).toFixed(0)}" r="${7 + (i % 3) * 2}" fill="${["#d9647a", "#ffd24a", "#7f8fe0", "#fff"][i % 4]}"/>`).join("");
export const plans: Picture = {
	label: "Links eine Wiese, auf der ein Parkplatz, ein Spielbereich oder eine Blühfläche entsteht; rechts vier Balken: Regen versickert, Platz für Tiere, Platz für Autos, Platz zum Spielen",
	art: `${heaven("pn")}<path d="M0 214Q220 196 420 214H800V400H0Z" fill="#8cc073"/>${at(48, 226, tree("#4c873a", 0.9))}${at(120, 214, home(), 0.8)}
	${when("1", `<path d="M10 246H414V392H10Z" fill="#6b6f78"/><path d="M90 252V310M170 252V310M250 252V310M330 252V310" stroke="#fff" stroke-width="6"/>${at(130, 306, car("#c8443a", 0.62))}${at(290, 306, car("#3f7fc0", 0.62))}${at(210, 382, car("#e0a92e", 0.72))}`)}
	${when("2", `<path d="M90 372L150 250H180L240 372" stroke="#c8443a" stroke-width="10" fill="none"/><path d="M150 256H330" stroke="#8a5a2b" stroke-width="10"/><path d="M330 256L352 372M330 256L308 372" stroke="#8a5a2b" stroke-width="9"/><path d="M262 258V330M300 258V330M256 332H306" stroke="#5b6472" stroke-width="6"/>${at(60, 384, figure("kian"), 0.62)}${at(282, 330, figure("leonie"), 0.42)}`)}
	${when("3", `${flowers}${[[120, 250], [260, 230], [340, 290], [70, 320]].map(([x, y]) => at(x, y, bee)).join("")}`)}
	${when("0", `${grass(90, 300)}${grass(200, 340)}${grass(330, 290)}${label(610, 120, "Parkplatz?", "#fffdf6", INK, 42)}${label(610, 200, "Spielbereich?", "#fffdf6", INK, 42)}${label(610, 280, "Blühfläche?", "#fffdf6", INK, 42)}`)}
	${SCORES.map((scores, i) => when(`${i + 1}`, bars(scores))).join("")}`,
};
const bottle = '<path d="M-9 0V-40C-9-48-4-50-4-58H4C4-50 9-48 9-40V0Z" fill="#8fc8e0" stroke="#3f7f9a" stroke-width="3"/><rect x="-5" y="-66" width="10" height="9" fill="#2f5fa8"/><path d="M-9-30H9V-16H-9Z" fill="#fff"/>';
/** One-way bottles counted on three days before and after. */
export const COUNTS = [[9, 8, 9], [4, 3, 3]];
export const bottles: Picture = {
	label: "Strichliste als Bild: Vorher standen an drei Tagen neun, acht und neun Einwegflaschen im Klassenzimmer, nachher vier, drei und drei",
	art: `<rect width="800" height="400" fill="#f3e7d2"/><rect x="396" y="24" width="8" height="352" fill="#d9c7a4"/>${COUNTS.map((days, side) => `${label(200 + side * 400, 40, ["vorher", "nachher"][side], "#fffdf6", [RED, GREEN][side], 40)}${days.map((n, day) => `${at(40 + side * 400, 138 + day * 104, text(String(n), 44, [RED, GREEN][side]))}<path d="M${70 + side * 400} ${156 + day * 104}H${380 + side * 400}" stroke="#b08c60" stroke-width="7"/>${Array.from({ length: n }, (_, i) => at(92 + side * 400 + i * 32, 153 + day * 104, bottle)).join("")}`).join("")}`).join("")}`,
};
