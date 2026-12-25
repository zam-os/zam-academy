// Time itself, and the Stone Age. Clothes, tents and houses are simplified.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, since, when } from "./picture";
import { cloud, grass, outdoor, phone, sun, text, tree } from "./props";

/* ---------- the timeline ---------- */
/** Stops of the time machine: year (minus: before Christ) and what was then. */
export const YEARS: [year: number, what: string][] = [
	[-1200, "In Ägypten herrschen Pharaonen."],
	[-800, "In Griechenland wachsen die ersten Stadtstaaten."],
	[-500, "In Athen entsteht die Demokratie."],
	[-100, "Rom wird immer mächtiger."],
	[100, "Die Römer bauen den Limes."],
	[800, "Karl der Große wird Kaiser."],
	[2026, "Du lernst Geschichte."],
];
export const yearName = (year: number): string => `${Math.abs(year)} ${year < 0 ? "v. Chr." : "n. Chr."}`;
const onLine = (year: number): number => Math.round(300 + (year * 420) / 2026);
const signs = [
	'<path d="M-52 24L0-46 52 24Z" fill="#e0b45a"/><path d="M0-46L52 24H16Z" fill="#bf8f3a"/>',
	'<path d="M-50-20L0-48 50-20Z" fill="#e8dfcc"/><path d="M-44-14H44V-22H-44ZM-50 26H50V16H-50Z" fill="#cfc4ac"/><path d="M-36-14V16M-12-14V16M12-14V16M36-14V16" stroke="#e8dfcc" stroke-width="11"/>',
	'<path d="M-30-8H30L22 28H-22Z" fill="#c8693c"/><path d="M-36-14H36V-4H-36Z" fill="#a84c27"/><path d="M-10-44H18V-12H-10Z" fill="#fffdf6"/><path d="M-4-34H12M-4-25H8" stroke="#5c4632" stroke-width="4"/>',
	'<path d="M-26 22V-10A26 28 0 0 1 26-10V22L10 10V-2H-10V10Z" fill="#aab3c0"/><path d="M-30-14C-30-60 30-60 30-14 14-40-14-40-30-14Z" fill="#b8332a"/>',
	'<path d="M-22 26V-26H22V26Z" fill="#cfc4b0"/><path d="M-32-24L0-50 32-24Z" fill="#a94f43"/><path d="M-8 26V8H8V26Z" fill="#5c4632"/><path d="M-62 26V0M-48 26V0M-34 26V0M34 26V0M48 26V0M62 26V0" stroke="#8a5a2b" stroke-width="9"/>',
	'<path d="M-38 22L-46-24-20-4 0-38 20-4 46-24 38 22Z" fill="#e0a92e"/><circle cy="6" r="7" fill="#b8332a"/><circle cx="-22" cy="8" r="5" fill="#2f5fa8"/><circle cx="22" cy="8" r="5" fill="#2f5fa8"/>',
	at(0, 26, phone(44, 78), 1),
];
export const timeline: Picture = {
	label: "Ein Zeitstrahl: links die Jahre vor Christus, rechts die Jahre nach Christus, in der Mitte ein roter Strich für Christi Geburt",
	art: `<rect width="800" height="400" fill="#eef1f7"/><path d="M0 250H300V400H0Z" fill="#dce6f4"/><path d="M300 250H800V400H300Z" fill="#fbeed3"/>
	<path d="M20 262H780M766 248L784 262 766 276" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
	${[-1000, 1000, 2000].map((y) => `<path d="M${onLine(y)} 250V274" stroke="${INK}" stroke-width="4"/>`).join("")}
	${label(140, 372, "v. Chr.", "#fffdf6", BLUE, 38)}${label(560, 372, "n. Chr.", "#fffdf6", BROWN, 38)}
	${YEARS.map(([year], i) => {
		const x = onLine(year);
		const before = year < 0;
		return when(
			`y${i}`,
			`<path d="M300 308H${x + (before ? 12 : -12)}M${x + (before ? 26 : -26)} 294L${x} 308 ${x + (before ? 26 : -26)} 322" stroke="${before ? BLUE : "#b9770e"}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x} 262V210" stroke="${RED}" stroke-width="6"/><circle cx="${x}" cy="262" r="13" fill="${RED}" stroke="#fff" stroke-width="4"/>${at(Math.max(90, Math.min(700, x)), 160, signs[i], 1.35)}${label(Math.max(196, Math.min(604, x)), 48, yearName(year), "#fffdf6", before ? BLUE : BROWN, 54)}`,
		);
	}).join("")}
	<path d="M300 226V330" stroke="${RED}" stroke-width="8"/>${when("0", label(300, 180, "Christi Geburt", "#fffdf6", RED, 40))}`,
};

/* ---------- Old Stone Age ---------- */
const tent = '<path d="M-70 0L-8-104 8-104 70 0Z" fill="#a87444"/><path d="M-70 0L-8-104-2-104-20 0Z" fill="#8a5a32"/><path d="M-14 0L4-64 24 0Z" fill="#4a3222"/><path d="M-22-122L8-100M22-122L-8-100M0-126V-100" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/><path d="M36-34l12 6M42-12l14 4M28-62l10 6" stroke="#5c3d22" stroke-width="4"/>';
const fire = '<path d="M-26 0L26-8M-26-8L26 0" stroke="#5c3d22" stroke-width="9" stroke-linecap="round"/><path class="flame" d="M0-6C-26-10-20-36-6-60-4-40 6-44 8-54 26-32 22-8 0-6Z" fill="#f28a22"/><path d="M1-6C-10-10-8-24 1-34 11-22 12-10 1-6Z" fill="#ffd24a"/>';
export const reindeer = '<path d="M-26-30V0M-14-30V0M16-30V0M28-30V0" stroke="#6b5136" stroke-width="6"/><path d="M-34-56H30C40-56 40-26 30-26H-32C-42-28-42-56-34-56Z" fill="#8f7050"/><path d="M-34-56C-48-72-60-74-62-62L-46-46Z" fill="#8f7050"/><path d="M-50-72C-56-92-44-104-46-116M-50-84L-64-96M-48-96L-34-106M-44-72C-36-88-26-90-22-104" stroke="#c9b48a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-34-54Q-20-34-38-32Z" fill="#e6dcc8"/>';
const mammoth = '<path d="M-52-50V0M-26-50V0M26-50V0M48-50V0" stroke="#5a3d2a" stroke-width="22"/><path d="M-70-60C-76-120-20-130 6-124 40-122 72-104 70-50 40-36-40-34-70-60Z" fill="#7a5236"/><path d="M-62-104C-96-116-108-78-92-56L-58-54Z" fill="#7a5236"/><path d="M-96-70C-112-46-108-16-96-8" stroke="#7a5236" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-84-58C-96-24-126-28-124-52" stroke="#fffaf0" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-82" cy="-84" r="4" fill="#2a2430"/>';
const pack = '<path d="M-40 0L30-14 36 0-34 14Z" fill="#a87444"/><path d="M-60-2L60-22" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round"/>';
const herd = `${at(-70, 0, reindeer, 0.85)}${at(20, -16, reindeer, 0.8)}${at(90, 6, reindeer, 0.9)}`;
export const camp: Picture = {
	label: "Eine kalte Steppe in der Eiszeit mit Gletschern am Horizont: Zelte, Feuer, Menschen in Fellkleidung und eine Rentierherde",
	art: `<rect width="800" height="400" fill="#cfe0ec"/><path d="M0 214L90 110 170 176 260 84 380 190 470 120 580 196 690 100 800 190V260H0Z" fill="#fff"/><path d="M260 84L230 150 262 138 292 160ZM690 100L660 160 694 148 720 170Z" fill="#b9cfe0"/><path d="M0 232C200 206 420 240 800 214V400H0Z" fill="#c9c59a"/><path d="M0 320C240 296 520 336 800 306V400H0Z" fill="#b3ad7c"/>${grass(60, 384, "#8a8a52")}${grass(430, 386, "#8a8a52")}${grass(720, 380, "#8a8a52")}
	${when("0", at(640, 226, mammoth, 0.6))}${move("0:470,262 1:690,250,0.75", herd)}
	${when("0 1", `${at(110, 320, tent, 1.05)}${at(236, 300, tent, 0.75)}${at(214, 350, fire)}`)}${when("2", `${at(120, 336, pack)}${at(214, 352, '<path d="M-26 0L26-8M-26-8L26 0" stroke="#5c3d22" stroke-width="9" stroke-linecap="round"/><path d="M-6-14q-10-12 0-24t0-24" stroke="#8a94a0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>')}`)}
	${when("3", `${at(330, 324, tent, 1.05)}${at(456, 304, tent, 0.75)}${at(444, 356, fire)}`)}
	${move("0:300,378 2:216,376 3:548,376", figure("hunter", { right: [44, -100, 36, -74], holds: '<path d="M36-8V-196" stroke="#6b4a2a" stroke-width="6"/><path d="M36-196L28-172H44Z" fill="#5b6472"/>' }), "walks")}${move("0:368,382 2:300,382 3:626,380", figure("gatherer", { left: [-40, -92, -20, -72] }), "walks")}`,
};
/** What a cave tells us; five finds. */
export const cave: Picture = {
	label: "Das Innere einer Höhle: an der Wand gemalte Tiere, am Boden Feuerstelle, Knochen, Faustkeil und Knochennadel",
	art: `<rect width="800" height="400" fill="#4a3a30"/><path d="M0 0H800V400H0Z" fill="#7a6250"/><path d="M0 0H800V60C700 110 620 40 500 70 380 104 260 40 150 90 90 116 40 90 0 130ZM0 320C180 290 360 316 520 300 660 288 740 312 800 296V400H0Z" fill="#54423a"/><path d="M640 300C630 200 660 120 800 100V300Z" fill="#cfe0ec"/><path d="M640 300C630 200 660 120 800 100L800 130C700 140 670 210 676 300Z" fill="#3d2f28"/>
	${at(210, 212, `<g fill="none" stroke="#a83c1e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M-70 26V-6C-66-40-20-44 40-36 66-32 72-8 66 26M-40 30V2M36 28V0M-70-6C-96-12-104 4-96 22M-86-10C-94-34-104-38-116-34"/></g>`, 0.95)}${at(420, 176, `<g fill="none" stroke="#2f231c" stroke-width="7" stroke-linecap="round"><path d="M-36 30V0H30V30M-20 28V2M16 28V2M-36 0L-54-18M-52-18L-66-44M-52-18L-40-46M30 0L40 8"/></g>`)}
	${at(330, 346, '<g fill="#8a7a6c"><circle cx="-52" r="13"/><circle cx="52" r="13"/><circle cx="-34" cy="12" r="13"/><circle cx="34" cy="12" r="13"/><circle cy="16" r="13"/></g><path d="M-34-2C-20-12 20-12 34-2 20 8-20 8-34-2Z" fill="#221a16"/>')}${at(500, 350, '<path d="M-44 6L30-14" stroke="#efe6d2" stroke-width="12" stroke-linecap="round"/><circle cx="-46" cy="0" r="9" fill="#efe6d2"/><circle cx="-42" cy="13" r="9" fill="#efe6d2"/><circle cx="28" cy="-22" r="9" fill="#efe6d2"/><circle cx="34" cy="-8" r="9" fill="#efe6d2"/><path d="M6-10L20-14" stroke="#2f231c" stroke-width="9"/>')}${at(130, 350, '<path d="M0-44C22-30 28 6 14 24 4 32-10 30-18 20-28 0-18-34 0-44Z" fill="#9aa6b2"/><path d="M0-44L-6-8 14 24M-6-8L-24 4" stroke="#6b7682" stroke-width="4" fill="none"/>')}${at(660, 352, '<path d="M-44 14L44-14" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/><circle cx="38" cy="-12" r="3" fill="#54423a"/><path d="M38-12C60-40 20-50 4-26" stroke="#c23a2b" stroke-width="3" fill="none"/>')}
	${([["bild", 210, 100, "gemalte Tiere"], ["feuer", 340, 290, "Feuerstelle"], ["knochen", 520, 240, "verbrannte Knochen"], ["keil", 130, 290, "Faustkeil"], ["nadel", 668, 292, "Knochennadel"]] as const).map(([id, x, y, name]) => when(id, label(Math.min(x, 650), y, name, "#fffdf6", INK, 35))).join("")}`,
};

/* ---------- New Stone Age ---------- */
const longhouse = '<path d="M-130 0V-54H130V0Z" fill="#d9c090"/><path d="M-100 0V-54M-60 0V-54M-20 0V-54M60 0V-54M100 0V-54" stroke="#8a5a2b" stroke-width="7"/><path d="M-152-46L-110-128H110L152-46Z" fill="#c29a4a"/><path d="M-130-66H130M-120-86H120M-112-106H112" stroke="#9c7430" stroke-width="4" stroke-dasharray="14 8"/><path d="M4 0V-44H40V0Z" fill="#4a3222"/>';
const goat = (coat: string): string =>
	`<path d="M-18-20V0M-8-20V0M10-20V0M18-20V0" stroke="#5c4632" stroke-width="5"/><rect x="-26" y="-42" width="50" height="26" rx="12" fill="${coat}"/><path d="M-24-38C-40-48-46-40-42-30L-28-26Z" fill="${coat}"/><path d="M-34-46C-34-58-26-60-22-56" stroke="#5c4632" stroke-width="4" fill="none"/>`;
const wheat = (x: number, y: number): string =>
	`<path d="M${x} ${y}V${y - 34}" stroke="#c99a2e" stroke-width="4"/><path d="M${x} ${y - 54}c-9 8-9 18 0 24 9-6 9-16 0-24Z" fill="#e8b93c"/>`;
const pot = '<path d="M-22 0C-36-22-28-44-14-50V-60H14V-50C28-44 36-22 22 0Z" fill="#b5683c"/><path d="M-28-28L-14-20 0-28 14-20 28-28" stroke="#f1dcae" stroke-width="4" fill="none"/>';
export const farmstead: Picture = {
	label: "Aus einer Wiese wird Schritt für Schritt ein Dorf der Jungsteinzeit: Feld, Ziegen im Pferch, Langhaus und Tongefäße",
	art: `${outdoor("#9fd3ea", "#eaf6e6", "#9fce86", "#7fb866")}${sun(80, 66, 28)}${at(620, 70, cloud(), 0.8)}${at(740, 270, tree("#4c873a", 0.85))}
	${when("0", `${at(400, 210, reindeer, 0.7)}${[300, 340, 372, 420, 452, 500].map((x, i) => wheat(x, 330 + (i % 3) * 12)).join("")}`)}
	${since(1, `<path d="M40 330L330 316 370 396H10Z" fill="#8a5f3a"/><path d="M36 346L342 332M26 364L352 350M18 382L362 370" stroke="#6b4526" stroke-width="5"/>`)}${when("1 2 3", `<g fill="#6fae57">${Array.from({ length: 21 }, (_, i) => `<path d="M${56 + (i % 7) * 42 + Math.floor(i / 7) * -6} ${340 + Math.floor(i / 7) * 19}q-7-13-12-14 10-2 13 7 3-10 12-9-6 4-9 16Z"/>`).join("")}</g>`)}${since(4, Array.from({ length: 24 }, (_, i) => wheat(44 + (i % 8) * 40, 346 + Math.floor(i / 8) * 20)).join(""))}
	${since(2, `${at(470, 332, goat("#f1e6d0"))}${at(540, 340, goat("#a8794c"))}${at(500, 366, goat("#d8c3a0"))}<path d="M416 372V318M470 384V352M530 388V356M590 384V346M622 366V312M416 334L622 326M416 354L470 368 590 366 622 346" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round" fill="none"/>`)}
	${since(3, at(236, 270, longhouse, 1.05))}${since(4, `${at(430, 276, pot, 0.8)}${at(478, 278, pot, 0.7)}`)}
	${move("0:236,372 1:392,392", figure("farmer", { right: [44, -96, 40, -70] }), "walks")}${label(180, 38, "Jungsteinzeit", "#fffdf6", GREEN, 38)}`,
};
/** Both ways of living, in a good and in a bad year. */
const people = (n: number, worried: boolean): string =>
	Array.from({ length: n }, (_, i) =>
		at(330 + i * (n > 4 ? 62 : 84), 386, figure((["farmer", "hunter", "gatherer"] as const)[i % 3], { mood: worried ? "worried" : "happy" }), 0.62),
	).join("");
export const twoWays: Picture = {
	label: "Links Zelte der Jäger oder Häuser der Bauern, in der Mitte die Menschen, rechts die Vorräte",
	art: `${when("e0", outdoor("#9fd3ea", "#eaf6e6", "#9fce86", "#7fb866") + sun(80, 60, 26))}${when("e1", `${outdoor("#e9cf9a", "#f6ead0", "#c9b27a", "#b89a62")}${sun(80, 60, 40)}`)}
	${when("a0", `${at(120, 320, tent, 1.05)}${at(238, 300, tent, 0.75)}`)}${when("a0+e0", `${at(330, 236, herd, 0.8)}${people(4, false)}`)}${when("a0+e1", `${at(530, 200, herd, 0.55)}<path d="M330 214H424M406 198L428 214 406 230" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${people(4, false)}`)}
	${when("a1", `${at(160, 270, longhouse, 0.9)}${at(380, 236, longhouse, 0.6)}`)}${when("a1+e0", `${at(520, 220, longhouse, 0.42)}${people(6, false)}${Array.from({ length: 12 }, (_, i) => wheat(40 + (i % 6) * 40, 340 + Math.floor(i / 6) * 24)).join("")}`)}${when("a1+e1", `${people(6, true)}<g stroke="#9c7a3a" stroke-width="4" fill="none">${Array.from({ length: 8 }, (_, i) => `<path d="M${50 + i * 32} ${360 + (i % 2) * 18}v-22q-2-10-12-8"/>`).join("")}</g>`)}
	<g transform="translate(700 210)"><rect x="-92" y="-190" width="184" height="236" rx="14" fill="#fffdf6" stroke="#a89c80" stroke-width="5"/>${at(0, -158, text("Vorräte", 38))}${when("a1+e0", [0, 1, 2, 3, 4, 5].map((i) => at(-54 + (i % 3) * 54, -46 + Math.floor(i / 3) * 74, pot, 0.8)).join(""))}${when("a1+e1", `${at(0, 0, '<path d="M-30 0C-46-22-38-44-20-50V-60H20V-50C38-44 46-22 30 0Z" fill="none" stroke="#b5683c" stroke-width="5" stroke-dasharray="9 7"/>', 1.2)}`)}${when("a0", at(0, 0, '<path d="M-50-20H50L38 14H-38Z" fill="#b08050"/><circle cx="-18" cy="-26" r="10" fill="#7446a8"/><circle cx="4" cy="-30" r="10" fill="#b8332a"/><circle cx="24" cy="-25" r="10" fill="#7446a8"/>'))}</g>`,
};
