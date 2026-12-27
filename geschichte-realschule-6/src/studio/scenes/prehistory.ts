// The Stone Age and the Celts. Clothes, tents and houses are simplified.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes, stream, upperRhine } from "./maps";
import { at, move, type Picture, since, when } from "./picture";
import { cloud, grass, indoor, outdoor, sun, table, text, tree } from "./props";
import { person } from "./research";
import { amphora, anvil, ashes, coin, fire, goat, longhouse, mammoth, many, pot, reindeer, roundHouse, shard, statue, tent, wheat } from "./things";

const pack = '<path d="M-40 0L30-14 36 0-34 14Z" fill="#a87444"/><path d="M-60-2L60-22" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round"/>';
const herd = `${at(-70, 0, reindeer, 0.85)}${at(20, -16, reindeer, 0.8)}${at(90, 6, reindeer, 0.9)}`;

/* ---------- the child's own story ---------- */
/** A box of memories; the grandmother tells the rest. */
export const box: Picture = {
	label: "Eine offene Erinnerungskiste mit Foto, Zeugnis und Kuscheltier, daneben sitzt eine Oma und erzählt",
	art: `${indoor("#f1dfc2", "#a8744a")}${at(300, 372, table(520, "#b9794a", 100))}
	<path d="M60 270H520L500 206H80Z" fill="#8a5a32"/><path d="M60 270H520V286H60Z" fill="#a8703c"/>
	${at(150, 176, '<path d="M-58-66H58V66H-58Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><path d="M-46-54H46V34H-46Z" fill="#bfe0f0"/><path d="M-46 14H46V34H-46Z" fill="#94bd6c"/><circle cy="-14" r="17" fill="#f3cba5"/><path d="M-18-18C-18-40 18-40 18-18 8-28-8-28-18-18Z" fill="#8a5a30"/><path d="M-22 34C-22 6 22 6 22 34Z" fill="#d2523a"/><circle cx="-6" cy="-14" r="2.500" fill="#2a2430"/><circle cx="6" cy="-14" r="2.500" fill="#2a2430"/><path d="M-6-6q6 5 12 0" stroke="#2a2430" stroke-width="2.500" fill="none"/>', 1, -5)}
	${at(300, 170, `<path d="M-74-76H74V76H-74Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/>${at(0, -48, text("Zeugnis", 35))}<path d="M-44-18H18M-44 2H18M-44 22H18M-44 42H18" stroke="#8a94a0" stroke-width="5"/><path d="M32-18h12M32 2h12M32 22h12M32 42h12" stroke="${RED}" stroke-width="6"/>`, 1, 4)}
	${at(430, 252, '<circle cx="-26" cy="-110" r="14" fill="#a8703c"/><circle cx="26" cy="-110" r="14" fill="#a8703c"/><circle cy="-84" r="34" fill="#b9814a"/><path d="M-32-52C-46-10-30 0 0 0S46-10 32-52 -20-70-32-52Z" fill="#b9814a"/><ellipse cy="-74" rx="15" ry="11" fill="#ecd3ac"/><circle cx="-13" cy="-92" r="4" fill="#2a2430"/><circle cx="13" cy="-92" r="4" fill="#2a2430"/><circle cy="-78" r="5" fill="#2a2430"/><path d="M-34-40C-54-34-56-14-48-6M34-40C54-34 56-14 48-6" stroke="#b9814a" stroke-width="15" stroke-linecap="round" fill="none"/>', 0.95)}
	${at(690, 386, '<path d="M-60 0V-176C-60-206 60-206 60-176V0Z" fill="#7a9a8a"/><path d="M-76 0V-92H-48V0ZM48 0V-92H76V0Z" fill="#658575"/>')}${person("grandma", 690, 380, 1.05, { seated: true, mood: "talk", left: [-46, -110, -58, -136] })}
	${([["foto", 90, 48, "bildlich"], ["zeugnis", 272, 48, "schriftlich"], ["tier", 496, 48, "Gegenstand"], ["oma", 704, 48, "mündlich"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", BLUE, 35))).join("")}`,
};
/** Left what remained by chance, right what was meant to last. */
export const remains: Picture = {
	label: "Links liegt eine zerbrochene Schüssel in einer Abfallgrube, rechts steht ein Denkmal mit Inschrift auf einem Sockel",
	art: `<path d="M0 0H396V400H0Z" fill="#cfe4f0"/><path d="M0 170H396V400H0Z" fill="#8a6242"/><path d="M0 160H396V178H0Z" fill="#7fb35f"/><path d="M50 172C70 330 320 330 346 172Z" fill="#54402f"/>${at(150, 262, shard(), 0.9)}${at(232, 282, shard(), 0.7, 60)}${at(204, 232, '<path d="M-40 6L28-10" stroke="#efe6d2" stroke-width="11" stroke-linecap="round"/><circle cx="-42" cy="0" r="8" fill="#efe6d2"/><circle cx="-38" cy="12" r="8" fill="#efe6d2"/><circle cx="26" cy="-17" r="8" fill="#efe6d2"/><circle cx="32" cy="-4" r="8" fill="#efe6d2"/>')}
	<path d="M404 0H800V400H404Z" fill="#bfe0f0"/><path d="M404 316H800V400H404Z" fill="#94bd6c"/><path d="M490 352V276H714V352Z" fill="#cfc4b0" stroke="#a89c80" stroke-width="5"/><path d="M516 300H688M516 324H660" stroke="#6b5f4c" stroke-width="9" stroke-linecap="round"/>${at(602, 278, statue(), 1.22)}
	${label(198, 48, "Überrest", "#fffdf6", BROWN, 44)}${label(602, 48, "Überlieferung", "#fffdf6", BLUE, 44)}`,
};

/* ---------- Old Stone Age ---------- */
export const camp: Picture = {
	label: "Eine kalte Steppe in der Eiszeit mit Gletschern am Horizont: Zelte, Feuer, Menschen in Fellkleidung und eine Rentierherde",
	art: `<rect width="800" height="400" fill="#cfe0ec"/><path d="M0 214L90 110 170 176 260 84 380 190 470 120 580 196 690 100 800 190V260H0Z" fill="#fff"/><path d="M260 84L230 150 262 138 292 160ZM690 100L660 160 694 148 720 170Z" fill="#b9cfe0"/><path d="M0 232C200 206 420 240 800 214V400H0Z" fill="#c9c59a"/><path d="M0 320C240 296 520 336 800 306V400H0Z" fill="#b3ad7c"/>${grass(60, 384, "#8a8a52")}${grass(430, 386, "#8a8a52")}${grass(720, 380, "#8a8a52")}
	${when("0", at(640, 226, mammoth, 0.6))}${move("0:470,262 1:690,250,0.75", herd)}
	${when("0 1", `${at(110, 320, tent, 1.05)}${at(236, 300, tent, 0.75)}${at(214, 350, fire)}`)}${when("2", `${at(120, 336, pack)}${at(214, 352, ashes)}`)}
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
export const farmstead: Picture = {
	label: "Aus einer Wiese wird Schritt für Schritt ein Dorf der Jungsteinzeit: Feld, Ziegen im Pferch, Langhaus und Tongefäße",
	art: `${outdoor("#9fd3ea", "#eaf6e6", "#9fce86", "#7fb866")}${sun(420, 62, 26)}${at(620, 70, cloud(), 0.8)}${at(740, 270, tree("#4c873a", 0.85))}
	${when("0", `${at(400, 210, reindeer, 0.7)}${[300, 340, 372, 420, 452, 500].map((x, i) => wheat(x, 330 + (i % 3) * 12)).join("")}`)}
	${since(1, `<path d="M40 330L330 316 370 396H10Z" fill="#8a5f3a"/><path d="M36 346L342 332M26 364L352 350M18 382L362 370" stroke="#6b4526" stroke-width="5"/>`)}${when("1 2 3", `<g fill="#6fae57">${Array.from({ length: 21 }, (_, i) => `<path d="M${56 + (i % 7) * 42 + Math.floor(i / 7) * -6} ${340 + Math.floor(i / 7) * 19}q-7-13-12-14 10-2 13 7 3-10 12-9-6 4-9 16Z"/>`).join("")}</g>`)}${since(4, Array.from({ length: 24 }, (_, i) => wheat(44 + (i % 8) * 40, 346 + Math.floor(i / 8) * 20)).join(""))}
	${since(2, `${at(470, 332, goat("#f1e6d0"))}${at(540, 340, goat("#a8794c"))}${at(500, 366, goat("#d8c3a0"))}<path d="M416 372V318M470 384V352M530 388V356M590 384V346M622 366V312M416 334L622 326M416 354L470 368 590 366 622 346" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round" fill="none"/>`)}
	${since(3, at(236, 270, longhouse, 1.05))}${since(4, `${at(430, 276, pot, 0.8)}${at(478, 278, pot, 0.7)}`)}
	${move("0:236,372 1:392,392", figure("farmer", { right: [44, -96, 40, -70] }), "walks")}${label(180, 38, "Jungsteinzeit", "#fffdf6", GREEN, 38)}`,
};
/** Both ways of living, in a good and in a bad year. */
const people = (n: number, worried: boolean): string =>
	Array.from({ length: n }, (_, i) =>
		at(330 + i * (n > 4 ? 62 : 84), 386, figure((["farmer", "gatherer", "hunter"] as const)[i % 3], { mood: worried ? "worried" : "happy" }), 0.62),
	).join("");
export const twoWays: Picture = {
	label: "Links Zelte der Jäger oder Häuser der Bauern, in der Mitte die Menschen, rechts die Vorräte",
	art: `${when("e0", outdoor("#9fd3ea", "#eaf6e6", "#9fce86", "#7fb866") + sun(80, 60, 26))}${when("e1", `${outdoor("#e9cf9a", "#f6ead0", "#c9b27a", "#b89a62")}${sun(80, 60, 40)}`)}
	${when("a0", `${at(120, 320, tent, 1.05)}${at(238, 300, tent, 0.75)}`)}${when("a0+e0", `${at(330, 236, herd, 0.8)}${people(4, false)}`)}${when("a0+e1", `${at(530, 200, herd, 0.55)}<path d="M330 214H424M406 198L428 214 406 230" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${people(4, false)}`)}
	${when("a1", `${at(160, 270, longhouse, 0.9)}${at(380, 236, longhouse, 0.6)}`)}${when("a1+e0", `${at(520, 220, longhouse, 0.42)}${people(6, false)}${Array.from({ length: 12 }, (_, i) => wheat(40 + (i % 6) * 40, 340 + Math.floor(i / 6) * 24)).join("")}`)}${when("a1+e1", `${people(6, true)}<g stroke="#9c7a3a" stroke-width="4" fill="none">${Array.from({ length: 8 }, (_, i) => `<path d="M${50 + i * 32} ${360 + (i % 2) * 18}v-22q-2-10-12-8"/>`).join("")}</g>`)}
	<g transform="translate(700 210)"><rect x="-92" y="-190" width="184" height="236" rx="14" fill="#fffdf6" stroke="#a89c80" stroke-width="5"/>${at(0, -158, text("Vorräte", 38))}${when("a1+e0", [0, 1, 2, 3, 4, 5].map((i) => at(-54 + (i % 3) * 54, -46 + Math.floor(i / 3) * 74, pot, 0.8)).join(""))}${when("a1+e1", `${at(0, 0, '<path d="M-30 0C-46-22-38-44-20-50V-60H20V-50C38-44 46-22 30 0Z" fill="none" stroke="#b5683c" stroke-width="5" stroke-dasharray="9 7"/>', 1.2)}`)}${when("a0", at(0, 0, '<path d="M-50-20H50L38 14H-38Z" fill="#b08050"/><circle cx="-18" cy="-26" r="10" fill="#7446a8"/><circle cx="4" cy="-30" r="10" fill="#b8332a"/><circle cx="24" cy="-25" r="10" fill="#7446a8"/>'))}</g>`,
};

/* ---------- the Celts ---------- */
const wall = (x: number, w: number): string =>
	`<path d="M${x} 330V236H${x + w}V330Z" fill="#a89478"/><g fill="none" stroke="#7d6a50" stroke-width="3">${many(3, (r) => `<path d="M${x} ${256 + r * 26}H${x + w}"/>`)}</g>${many(Math.round(w / 34), (i) => `<path d="M${x + 14 + i * 34} 332V222" stroke="#6b4526" stroke-width="9"/>`)}<path d="M${x} 238C${x + w / 3} 220 ${x + (w * 2) / 3} 220 ${x + w} 238Z" fill="#7fae5c"/>`;
/** The town grows with every tap. */
export const oppidum: Picture = {
	label: "Eine keltische Stadt in der Ebene: eine lange Mauer mit Tor, dahinter Häuser, eine Schmiede, eine Töpferin, vorn ein Händler mit Weinkrügen",
	art: `${outdoor("#a5d0e8", "#f3efda", "#a3c57c", "#8ab566")}<path d="M0 244C160 214 300 232 430 246S700 256 800 226V284C640 316 300 306 0 290Z" fill="#6fb0d8" opacity=".75"/>${sun(740, 54, 26)}
	${[[80, 250, 0.8], [196, 238, 0.7], [560, 238, 0.7], [690, 250, 0.8], [380, 232, 0.62]].map(([x, y, s]) => at(x, y, roundHouse, s)).join("")}
	${at(300, 262, `${at(0, 0, anvil, 0.9)}`)}${person("smith", 250, 288, 0.82, { right: [52, -128, 66, -108], holds: '<path d="M66-108L84-150" stroke="#8a5a2b" stroke-width="7"/><path d="M68-156L102-144L96-130L62-142Z" fill="#5b6472"/>' })}
	${person("celt", 480, 288, 0.8, { left: [-30, -92, -46, -74], right: [30, -88, -34, -64] })}${at(430, 288, `<path d="M-20 0H20L14-30H-14Z" fill="#7a5236"/><ellipse cy="-32" rx="32" ry="8" fill="#5c4632"/>${at(0, -34, pot, 0.62)}`)}
	${wall(0, 330)}${wall(470, 330)}<path d="M330 336V206H352V336ZM448 336V206H470V336Z" fill="#6b4526"/><path d="M318 212H482V188H318Z" fill="#8a5a32"/><path d="M330 192L400 156 470 192Z" fill="#a8863c"/>
	<path d="M352 336L300 400H500L448 336Z" fill="#cdb488"/>${at(400, 366, coin("celt"), 0.42)}${person("trader", 566, 398, 0.86, { left: [-44, -100, -38, -76] })}${at(650, 392, amphora(), 0.86)}${at(706, 396, amphora("#b5563a"), 0.86)}
	${([["mauer", 120, 366, "7 km Mauer"], ["schmied", 236, 86, "Eisen"], ["toepfer", 492, 86, "Töpferei"], ["handel", 640, 250, "Wein"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}${when("muenze", `${at(720, 100, coin("celt"), 1.25)}`)}`,
};
const lm = placed("limes", 150, -6, 1);
/** Bavaria before the Romans: where the traces of the Celts lie. */
export const celticTraces: Picture = {
	label: "Karte von Süddeutschland: Bayern ist hervorgehoben, ein Punkt zeigt Manching an der Donau, daneben eine Goldmünze, unten die Isar",
	art: `<rect width="800" height="400" fill="#dbe4d8"/><clipPath id="ct-frame"><rect x="150" width="520" height="400"/></clipPath><g clip-path="url(#ct-frame)">${lm.put(`${land(shapes("limes", "countries"), "#e4dcc8", "#c9bfa6", 1)}${land(shapes("limes", "states"), "#eee6d2", "#eee6d2", 1)}${land(shapes("limes", "states", (id) => id === "Bayern"), "#dcebbf", "#8fae5c", 2)}${land(shapes("limes", "lakes"), "#3f8fce")}${stream(shapes("limes", "rivers") + upperRhine("limes"), 5)}`)}</g><rect x="150" width="520" height="400" fill="none" stroke="#a89c80" stroke-width="5"/>
	<path d="M400 60L${lm.on(11.53, 48.72).join(" ")}" stroke="${INK}" stroke-width="4"/>${at(...lm.on(11.53, 48.72), `<circle r="13" fill="${RED}" stroke="#fff" stroke-width="4"/>`)}${label(360, 50, "Manching", "#fffdf6", RED, 42)}<path d="M700 300L${lm.on(12.1, 48.55).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(716, 300, "Isar", "#fffdf6", BLUE, 40)}<path d="M660 170L${lm.on(12.6, 48.9).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(716, 170, "Donau", "#fffdf6", BLUE, 38)}${at(82, 90, coin("celt"), 1.2)}`,
};
