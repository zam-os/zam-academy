// The grounds of the station: wild animals and where they live, animals that
// people keep, and plants from root to grain.
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import {
	bat,
	bee,
	cow,
	hare,
	hedge,
	leaf,
	leafPile,
	meadowFlower,
	rabbit,
	snowdrop,
	squirrel,
	wolf,
} from "./nature";
import { at, move, type Picture, when } from "./picture";
import { arrow, cloud, dog, fox, grass, hedgehog, outdoor, sun, tree } from "./props";

const mirrored = (art: string): string => `<g transform="scale(-1 1)">${art}</g>`;
const halo = (look: string, x: number, y: number, rx: number, ry = rx): string =>
	when(look, `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="14 10"/>`);

/* ---------- 1 wild animals ---------- */
export const wildlife: Picture = {
	label:
		"Waldrand mit Baum, Hecke, Laubhaufen und Acker; darin leben Eichhörnchen, Fledermaus, Igel, Fuchs und Feldhase",
	art: `${outdoor("#bfe0ee", "#9cc27d")}${sun(560, 56, 30)}${at(690, 80, cloud())}${at(420, 236, tree("#7db56c", 0.8))}${at(480, 240, tree("#5f9f5a", 0.7))}
	<path d="M0 280Q200 252 420 280T800 268V400H0Z" fill="#8fbb6d"/><path d="M480 316Q640 286 800 300V400H440Z" fill="#a98458"/><path d="M500 346Q640 318 800 330M470 380Q640 350 800 362" stroke="#8a6740" stroke-width="7" fill="none"/>
	<path d="M60 400C78 330 74 230 66 150L62 40H150L142 150C138 230 138 330 164 400Z" fill="#7d5a3a"/><path d="M130 176Q196 158 262 162" stroke="#7d5a3a" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M-20 90C-40 0 60-50 120-20 190-60 300-20 270 60 300 120 210 130 170 104 130 130 90 120 70 108 40 130-10 130-20 90Z" fill="#4f8f4a"/><path d="M84 240C84 214 124 214 124 240V268H84Z" fill="#3a2718"/>
	${at(216, 156, squirrel(), 0.8)}${at(104, 222, bat(), 0.34)}
	${at(312, 330, hedge(210))}${at(250, 380, leafPile(150))}${at(268, 388, hedgehog(), 0.92)}
	${at(474, 312, fox(), 0.72)}${at(650, 372, hare(), 0.95)}${at(760, 300, grass(0, 0))}
	${halo("horn", 220, 112, 66, 58)}${halo("maus", 104, 238, 44)}${halo("igel", 268, 350, 78, 46)}${halo("fuchs", 474, 284, 76, 48)}${halo("hase", 646, 296, 72, 88)}`,
};

/* ---------- 2 from the wolf to the dog ---------- */
const dachshund = `<path d="M62-34C78-40 84-54 82-62" fill="none" stroke="#8a4a26" stroke-width="9" stroke-linecap="round"/><path d="M-44-16V-5M-28-14V-5M36-14V-5M52-16V-5" stroke="#6f3819" stroke-width="12" stroke-linecap="round"/><path d="M-56-30C-56-46-20-46 10-46 50-46 68-40 66-28 62-14 30-14 4-14-30-14-56-14-56-30Z" fill="#8a4a26"/><path d="M-98-50C-94-66-66-70-54-58-44-46-50-30-60-30-70-34-78-38-84-40L-104-40C-110-44-106-50-98-50Z" fill="#8a4a26"/><path d="M-62-62C-48-62-42-40-52-26-62-30-66-46-62-62Z" fill="#5f2f14"/><circle cx="-107" cy="-46" r="5" fill="#26262b"/><circle cx="-78" cy="-54" r="3.500" fill="#1a1a1c"/>`;
const shepherdDog = wolf()
	.replace(/#6f7178/g, "#5b4630")
	.replace(/#5b5d64/g, "#7a552f")
	.replace(/#8a8c93/g, "#a8763f")
	.replace(/#d9d6cd/g, "#d9b98a")
	.replace(/#e6e3da/g, "#4a3a2a")
	.replace(/#e6b13a/g, "#5a3818");
const tent = `<path d="M-70 0L0-104 70 0Z" fill="#c9a877"/><path d="M-20 0L0-60 20 0Z" fill="#6b4a2a"/><path d="M-10-118L0-100 10-118" stroke="#6b4a2a" stroke-width="6" fill="none"/>`;
const fire = `<path d="M-26 2L26-6M-26-6L26 2" stroke="#6b4a2a" stroke-width="9" stroke-linecap="round"/><path class="flicker" d="M0-62C22-38 26-18 8-6H-10C-28-20-14-34-8-42-6-34-2-34 0-40Z" fill="#f0912c"/><path d="M2-34C12-22 10-10 2-8-10-10-8-22 2-34Z" fill="#ffd76a"/>`;
export const breeding: Picture = {
	label:
		"Zeitreise: ein Wolf im Wald, später am Lagerfeuer der Menschen, dann der erste Hund, heute viele Hunderassen",
	art: `${outdoor("#dbe6ef", "#a5c68a")}${when("0", `${at(80, 250, tree("#4c7f52", 1.4))}${at(690, 250, tree("#4c7f52", 1.5))}${at(560, 240, tree("#5a8f5c", 1.1))}`)}${when("1", at(80, 250, tree("#4c7f52", 1.3)))}
	<path d="M0 290Q200 268 400 290T800 280V400H0Z" fill="#93bd72"/>
	${when("0", at(400, 362, wolf(), 1.5))}
	${when("1", `${at(660, 330, tent, 1.2)}${at(530, 356, fire, 1.1)}${at(250, 356, mirrored(wolf()), 1.15)}`)}
	${when("2", `${at(640, 330, tent, 1.2)}${at(510, 360, fire, 1.1)}${at(330, 364, mirrored(wolf().replace(/#6f7178/g, "#8a6b48").replace(/#5b5d64/g, "#7f6142").replace(/#8a8c93/g, "#b08a5e")), 1)}`)}
	${when("3", `${at(168, 366, shepherdDog, 1.12)}${at(410, 372, dachshund, 1.12)}${at(660, 372, mirrored(dog()), 1.05)}`)}
	${when("0", label(400, 48, "Wolf: scheu und wild", "#fffdf6", INK, 38))}${when("1", label(400, 48, "zutrauliche Wölfe bleiben", "#fffdf6", INK, 38))}${when("2", label(400, 48, "der erste Hund", "#fffdf6", INK, 38))}${when("3", label(400, 48, "viele Rassen", "#fffdf6", INK, 38))}`,
};

/* ---------- 3 the cow and its stable ---------- */
const stomachs = `<path d="M-30-86C-30-116 40-116 50-90 58-60 20-48-6-54-24-58-32-70-30-86Z" fill="#f3c7a8" stroke="#a5522a" stroke-width="4"/><path d="M-44-66C-54-80-32-90-28-76-26-64-36-56-44-66Z" fill="#f0a985" stroke="#a5522a" stroke-width="4"/><circle cx="-22" cy="-56" r="12" fill="#e79a7c" stroke="#a5522a" stroke-width="4"/><path d="M-8-52C8-44 30-46 40-56 36-38 6-34-10-42Z" fill="#d9785a" stroke="#a5522a" stroke-width="4"/>`;
const straw = Array.from({ length: 34 }, (_, i) => `M${20 + ((i * 97) % 760)} ${356 + ((i * 29) % 38)}l${i % 2 ? 26 : -22} ${i % 3 ? -9 : 7}`).join("");
const slats = Array.from({ length: 12 }, (_, i) => `M${i * 70 + 20} 344l-14 56`).join("");
export const cowLife: Picture = {
	label:
		"Ein braun-weißes Rind auf der Weide; in seinem Bauch ist der vierteilige Magen zu sehen",
	art: `${when("0", `${outdoor("#bfe0ee", "#9cc27d")}${sun(80, 60, 32)}${at(600, 74, cloud())}<path d="M0 288Q200 262 420 288T800 276V400H0Z" fill="#86b566"/>${at(690, 318, cow(), 0.62)}${at(560, 306, mirrored(cow()), 0.5)}${at(330, 372, `${cow()}${stomachs}`, 1.62)}${at(120, 384, grass(0, 0))}${at(170, 392, grass(0, 0))}${at(640, 388, grass(0, 0))}
	${halo("maul", 214, 240, 56, 44)}${halo("magen", 344, 244, 92, 66)}${halo("klauen", 266, 362, 74, 28)}${halo("herde", 624, 262, 150, 76)}`)}
	${when("a0 a1", `<rect width="800" height="400" fill="#e7d3b5"/><path d="M0 70H800M0 150H800M0 230H800" stroke="#cbb08a" stroke-width="5"/><path d="M0 0H800V26H0Z" fill="#8a6440"/><rect x="60" width="26" height="340" fill="#a87d52"/><rect x="714" width="26" height="340" fill="#a87d52"/><rect x="560" y="62" width="126" height="92" fill="#c6ebf8" stroke="#8a6440" stroke-width="8"/>`)}
	${when("b0", `<rect y="340" width="800" height="60" fill="#a9b0b8"/><path d="${slats}" stroke="#7b838d" stroke-width="8"/>`)}${when("b1", `<rect y="340" width="800" height="60" fill="#d9a944"/><path d="${straw}" stroke="#fbe08a" stroke-width="6" stroke-linecap="round"/>`)}
	${when("d1", `${at(600, 340, cow(), 0.86)}${at(500, 336, mirrored(cow()), 0.7)}`)}
	${when("a0 a1", at(330, 376, cow(), 1.4))}
	${when("a0", '<path d="M86 120C150 190 190 226 238 236" fill="none" stroke="#4a4f5a" stroke-width="9" stroke-dasharray="14 7"/><path d="M196 238Q238 262 286 236" fill="none" stroke="#4a4f5a" stroke-width="11"/><path d="M160 340V60M480 340V60" stroke="#8a94a0" stroke-width="11"/>')}
	${when("a1", '<g transform="translate(748 150)"><rect x="-14" y="-10" width="16" height="120" rx="8" fill="#e4a13a"/><path d="M-14 0h-14M-14 16h-14M-14 32h-14M-14 48h-14M-14 64h-14M-14 80h-14M-14 96h-14" stroke="#7a5638" stroke-width="7"/></g>')}
	${when("c0", '<path d="M96 350H216L200 390H112Z" fill="#7b8794"/><path d="M110 352Q156 326 202 352Z" fill="#f2c14a"/>')}${when("c1", '<path d="M84 390C70 330 110 306 156 306S240 330 228 390Z" fill="#9db35a"/><path d="M104 384l14-52M132 388l8-66M160 388l4-68M188 388l-6-62M208 386l-12-48" stroke="#6d8a3a" stroke-width="6" stroke-linecap="round"/>')}`,
};

/* ---------- 4 a home for rabbits ---------- */
const slot = (look: string, x: number, y: number, w: number, h: number): string =>
	when(`!${look}`, `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="#fff" opacity=".55"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="20" fill="none" stroke="#4a5a7a" stroke-width="5" stroke-dasharray="12 10"/>${at(x, y, `<path d="M-14 0H14M0-14V14" stroke="#4a5a7a" stroke-width="7" stroke-linecap="round"/>`)}`);
export const rabbits: Picture = {
	label:
		"Ein einzelnes Kaninchen sitzt in einem engen Gitterkäfig; daneben ist viel freier Platz",
	art: `${outdoor("#cfe9f2", "#a5cb86")}<path d="M0 262Q200 244 400 262T800 254V400H0Z" fill="#97c274"/>
	${when("platz", `<g stroke="#8a6440" stroke-width="9" stroke-linecap="round">${[24, 150, 276, 402, 528, 654, 776].map((x) => `<path d="M${x} 270V176"/>`).join("")}</g><path d="M24 190H776M24 214H776M24 238H776M24 262H776" stroke="#8a94a0" stroke-width="4"/>`, "drop-in")}
	${when("haus", at(646, 330, '<path d="M-74 0V-78H74V0Z" fill="#c98f5a"/><path d="M-92-74L-60-124H60L92-74Z" fill="#a94f43"/><path d="M-30 0V-36a30 30 0 0 1 60 0V0Z" fill="#4b3a2c"/>'), "drop-in")}${slot("haus", 646, 266, 130, 118)}
	${when("heu", at(460, 372, '<path d="M-70 0C-76-40-40-62 0-62S76-40 70 0Z" fill="#b5c25f"/><path d="M-46-6l10-40M-18-4l4-50M12-4l0-52M40-6l-10-44" stroke="#7d8f35" stroke-width="6" stroke-linecap="round"/><path d="M50-6L104-34M78-20l20 6" stroke="#8a6440" stroke-width="8" stroke-linecap="round"/>'), "drop-in")}${slot("heu", 460, 336, 124, 90)}
	${when("partner", at(330, 372, mirrored(rabbit("#8f8a86", "#6d6763")), 1.25), "drop-in")}${slot("partner", 330, 318, 116, 118)}
	${move("0:140,340,1 platz:170,372,1", at(0, 0, rabbit(), 1.25))}
	${when("!platz", '<rect x="42" y="190" width="206" height="156" fill="none" stroke="#8a94a0" stroke-width="7"/><path d="M68 190V346M94 190V346M120 190V346M146 190V346M172 190V346M198 190V346M224 190V346" stroke="#8a94a0" stroke-width="4"/><path d="M34 340H256V366H34Z" fill="#d94f70"/>')}
	${when("!platz", label(150, 130, "80 cm", "#fffdf6", RED, 40))}
	${when("platz+haus+heu+partner", label(400, 62, "Hier geht es uns gut!", "#fffdf6", GREEN, 40), "drop-in")}`,
};

/* ---------- 5 the four organs of a flowering plant ---------- */
const beanFlower = `<path d="M0 0C-10-10-12-26 2-34 20-34 24-20 18-6 12 4 4 4 0 0Z" fill="#fffdf6" stroke="#cfc8b8" stroke-width="3"/><ellipse cx="9" cy="-14" rx="5" ry="7" fill="#2a2430"/>`;
const flowering = `<path d="M400 300C396 220 404 150 400 44" fill="none" stroke="#6fae57" stroke-width="15" stroke-linecap="round"/>${[
	[272, 1],
	[222, -1],
	[172, 1],
	[126, -1],
	[84, 1],
]
	.map(([y, side], i) => {
		const size = 74 - i * 7;
		return at(400, y, `<path d="M0 0L${side * 44}-14" stroke="#6fae57" stroke-width="7"/>${at(side * 40, -14, leaf(size, size * 0.42, "#5fa84e"), 1, side * 56)}${at(side * 40, -12, leaf(size, size * 0.42, "#4f9a45"), 1, side * 104)}`);
	})
	.join("")}${at(396, 220, beanFlower, 1.1, -30)}${at(404, 170, beanFlower, 1.1, 34)}${at(394, 122, beanFlower, 1.05, -34)}${at(404, 80, beanFlower, 1, 30)}${at(400, 46, leaf(34, 14, "#8cc76f"))}`;
const rootNet = `<g fill="none" stroke="#fbf3dc" stroke-linecap="round"><path d="M400 296C402 330 396 360 400 396" stroke-width="13"/><path d="M400 312C370 320 340 326 310 352M400 330C430 336 470 340 500 364M400 350C380 360 360 372 350 394M402 306C440 312 460 310 490 324M398 306C360 306 340 306 306 318" stroke-width="6"/></g>`;
export const plantOrgans: Picture = {
	label:
		"Eine ganze Ackerbohne: Wurzel in der Erde, aufrechter Stängel, grüne Laubblätter und weiße Blüten",
	art: `<rect width="800" height="400" fill="#d4ebf2"/>${sun(90, 70, 36)}<path d="M0 292Q200 280 400 292T800 286V400H0Z" fill="#8a6240"/><path d="M0 292Q200 280 400 292T800 286V300Q600 292 400 306T0 306Z" fill="#7db35f"/><g fill="#6d4a2e"><circle cx="90" cy="350" r="9"/><circle cx="640" cy="366" r="10"/><circle cx="720" cy="334" r="7"/><circle cx="210" cy="376" r="7"/></g>
	${rootNet}${flowering}
	${when("wurzel", `<g fill="#4f9fd0">${[[330, 340], [300, 372], [470, 346], [452, 384], [366, 372]].map(([x, y]) => `<path d="M${x} ${y - 13}c-10 14-12 20 0 26 12-6 10-12 0-26Z"/>`).join("")}</g>${label(636, 346, "Wurzel", "#fffdf6", BROWN)}<path d="M556 346H508" stroke="${INK}" stroke-width="4"/>`)}
	${when("spross", `${arrow(384, 288, 384, 190, "#2f7fd0", 8)}${label(170, 236, "Sprossachse", "#fffdf6", BLUE)}<path d="M308 236H382" stroke="${INK}" stroke-width="4"/>`)}
	${when("blatt", `<path d="M130 96L310 150M136 78L300 98" stroke="#f2b632" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 14"/>${label(640, 214, "Laubblatt", "#fffdf6", GREEN)}<path d="M544 214L488 240" stroke="${INK}" stroke-width="4"/>`)}
	${when("bluete", `${at(500, 76, `<g class="flutter">${bee()}</g>`, 1.2)}${label(630, 90, "Blüte", "#fffdf6", RED)}<path d="M566 104L436 160" stroke="${INK}" stroke-width="4"/>`)}`,
};

/* ---------- 6 inside a cherry blossom ---------- */
const petal = (x: number, y: number, turn: number, s = 1): string =>
	at(x, y, '<path d="M0 0C-50-30-62-120-20-166-10-176-4-170 0-162 4-170 10-176 20-166 62-120 50-30 0 0Z" fill="#fff" stroke="#e3c6cf" stroke-width="4"/><path d="M0-14V-130M-8-20Q-24-70-20-120M8-20Q24-70 20-120" fill="none" stroke="#f3dfe5" stroke-width="4"/>', s, turn);
const stamen = (x: number, y: number, tx: number, ty: number): string =>
	`<path d="M${x} ${y}Q${(x + tx) / 2} ${(y + ty) / 2 - 20} ${tx} ${ty}" fill="none" stroke="#e9dfae" stroke-width="7" stroke-linecap="round"/><ellipse cx="${tx}" cy="${ty}" rx="13" ry="10" fill="#f2b632" stroke="#b07a14" stroke-width="3"/>`;
const mistFrom = (beat: number, art: string): string =>
	`${when(String(beat), art)}${when(`!${beat}`, `<g opacity=".32">${art}</g>`)}`;
const step = (beat: number, art: string): string =>
	`${when("4", art)}${when("0 1 2 3", mistFrom(beat, art))}`;
export const flower: Picture = {
	label:
		"Aufgeschnittene Kirschblüte: außen grüne Kelchblätter, dann weiße Kronblätter, viele Staubblätter und in der Mitte der Stempel",
	art: `<rect width="800" height="400" fill="#d9ebdc"/><path d="M400 400V352" stroke="#7fae5c" stroke-width="15" stroke-linecap="round"/>
	${step(1, `${petal(362, 288, -72, 1.08)}${petal(438, 288, 72, 1.08)}${petal(372, 276, -34, 1.12)}${petal(428, 276, 34, 1.12)}`)}
	${step(0, '<path d="M352 280C300 286 276 316 268 344 306 344 340 326 360 304ZM448 280C500 286 524 316 532 344 494 344 460 326 440 304Z" fill="#6ea553" stroke="#477d33" stroke-width="4"/>')}
	<path d="M344 270C346 324 372 356 400 356S454 324 456 270C444 262 436 268 434 280 430 318 416 332 400 332S370 318 366 280C364 268 356 262 344 270Z" fill="#8fbf6c" stroke="#5c8c3f" stroke-width="4"/>
	${step(2, `${stamen(356, 268, 290, 156)}${stamen(360, 266, 326, 122)}${stamen(364, 266, 358, 104)}${stamen(444, 268, 510, 156)}${stamen(440, 266, 474, 122)}${stamen(436, 266, 442, 104)}`)}
	${step(3, '<path d="M400 296C376 296 372 326 400 330 428 326 424 296 400 296Z" fill="#a9cf7f" stroke="#4d7f35" stroke-width="4"/><ellipse cx="400" cy="314" rx="8" ry="9" fill="#fffdf6" stroke="#4d7f35" stroke-width="3"/><path d="M400 296V140" stroke="#a9cf7f" stroke-width="13"/><path d="M394 296V140M406 296V140" stroke="#4d7f35" stroke-width="3"/><path d="M380 140C380 124 420 124 420 140 416 150 384 150 380 140Z" fill="#dfe98a" stroke="#4d7f35" stroke-width="4"/>')}
	${when("0", label(150, 52, "Kelchblätter", "#fffdf6", GREEN, 38))}${when("1", label(150, 52, "Kronblätter", "#fffdf6", "#a13a6a", 38))}${when("2", label(152, 52, "Staubblätter", "#fffdf6", BROWN, 38))}${when("3", label(110, 52, "Stempel", "#fffdf6", GREEN, 38))}
	${when("1", at(640, 70, `<g class="flutter">${bee()}</g>`, 1.5))}`,
};

/* ---------- 7 one wild plant, many vegetables ---------- */
const frill = (r: number, colour: string, edge: string): string =>
	`<path d="${Array.from({ length: 15 }, (_, i) => {
		const a = (i / 14) * Math.PI;
		const x = -Math.cos(a) * r;
		const y = -Math.sin(a) * r;
		return `${i ? `Q${(-Math.cos(a - 0.11) * r * 1.18).toFixed(1)} ${(-Math.sin(a - 0.11) * r * 1.18).toFixed(1)} ` : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
	}).join("")}Z" fill="${colour}" stroke="${edge}" stroke-width="4"/>`;
const wildCabbage = `<path d="M0 0V-92" stroke="#7fa06a" stroke-width="9" stroke-linecap="round"/>${at(0, -16, leaf(76, 30, "#6f9f7a"), 1, -72)}${at(0, -16, leaf(76, 30, "#5f8f6c"), 1, 72)}${at(0, -40, leaf(62, 24, "#7fae88"), 1, -44)}${at(0, -40, leaf(62, 24, "#6f9f7a"), 1, 44)}<g fill="#f2d23a"><circle cx="-10" cy="-98" r="8"/><circle cx="10" cy="-98" r="8"/><circle cx="0" cy="-110" r="8"/><circle cx="0" cy="-90" r="8"/></g>`;
const whiteCabbage = `<path d="M-74 0C-92-40-60-60-40-54M74 0C92-40 60-60 40-54" fill="#7fb06a"/>${at(0, 0, leaf(80, 44, "#7fb06a"), 1, -60)}${at(0, 0, leaf(80, 44, "#7fb06a"), 1, 60)}<circle cy="-46" r="52" fill="#c5e0a4" stroke="#7fa85c" stroke-width="4"/><path d="M0 4C-6-30-4-64 0-96M0-20C-22-34-34-52-38-70M0-20C22-34 34-52 38-70" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>`;
const kohlrabi = `<path d="M-14-70L-40-124M0-76V-134M14-70L40-124" stroke="#8fc07a" stroke-width="7"/>${at(-40, -118, leaf(44, 18, "#5f9a55"), 1, -26)}${at(0, -128, leaf(44, 18, "#6fae5f"))}${at(40, -118, leaf(44, 18, "#5f9a55"), 1, 26)}<ellipse cy="-38" rx="52" ry="42" fill="#b9dc94" stroke="#7fa85c" stroke-width="4"/><path d="M-30-56l-12-14M30-56l12-14M-10-70v-10" stroke="#8fc07a" stroke-width="7" stroke-linecap="round"/><path d="M0 4V20" stroke="#cdbb8e" stroke-width="7" stroke-linecap="round"/>`;
const cauliflower = `${at(0, 0, leaf(104, 40, "#6fa85c"), 1, -46)}${at(0, 0, leaf(104, 40, "#6fa85c"), 1, 46)}${at(0, 0, leaf(80, 40, "#5f9a50"), 1, -74)}${at(0, 0, leaf(80, 40, "#5f9a50"), 1, 74)}<g fill="#fdf6df" stroke="#d9cba0" stroke-width="4"><circle cx="-32" cy="-44" r="22"/><circle cx="32" cy="-44" r="22"/><circle cx="-18" cy="-68" r="22"/><circle cx="18" cy="-68" r="22"/><circle cy="-44" r="26"/></g>`;
const kale = `<path d="M0 0V-30" stroke="#8fc07a" stroke-width="13"/>${at(-34, -18, frill(40, "#3f7f4a", "#28592f"), 1, -20)}${at(34, -18, frill(40, "#3f7f4a", "#28592f"), 1, 20)}${at(0, -40, frill(48, "#4f9458", "#28592f"))}<path d="M0-40V-80M-34-20L-44-48M34-20L44-48" stroke="#a9cf9a" stroke-width="5" stroke-linecap="round"/>`;
const CABBAGES: [string, string, number, number][] = [
	["Weißkohl", whiteCabbage, 126, 162],
	["Kohlrabi", kohlrabi, 674, 176],
	["Blumenkohl", cauliflower, 140, 330],
	["Grünkohl", kale, 660, 330],
];
export const cabbage: Picture = {
	label:
		"In der Mitte wächst ein unscheinbarer Wildkohl; daraus werden Weißkohl, Kohlrabi, Blumenkohl und Grünkohl",
	art: `<rect width="800" height="400" fill="#e6efd6"/><ellipse cx="400" cy="258" rx="124" ry="30" fill="#b99669"/>${at(400, 256, wildCabbage, 1.35)}${label(400, 330, "Wildkohl", "#fffdf6", INK, 38)}
	${CABBAGES.map(([name, art, x, y], i) => {
		const looks = `${i + 1} alle`;
		const side = x < 400 ? -1 : 1;
		return `${when(looks, `${arrow(400 + side * 92, y > 250 ? 262 : 150, x - side * 92, y - 44, "#8a5200", 8)}${at(x, y, art, name === "Kohlrabi" ? 0.9 : 0.98)}${label(x, y + 38, name, "#fffdf6", GREEN, 36)}`, "drop-in")}`;
	}).join("")}`,
};

/* ---------- 8 grain and potatoes ---------- */
const stalk = '<path d="M0 0V-150" stroke="#c9a03f" stroke-width="7" stroke-linecap="round"/>';
const grains = (rows: number, awn: number, colour: string, w = 11, slim = 1): string =>
	Array.from({ length: rows }, (_, i) => {
		const y = -150 - i * 15;
		return `${awn ? `<path d="M-6 ${y}L${-16 - awn * 0.24} ${y - awn}M6 ${y}L${16 + awn * 0.24} ${y - awn}" stroke="#d9b45a" stroke-width="3" stroke-linecap="round"/>` : ""}<ellipse cx="${-9 * slim}" cy="${y}" rx="${w * 0.62}" ry="${w}" fill="${colour}" transform="rotate(-24 ${-9 * slim} ${y})"/><ellipse cx="${9 * slim}" cy="${y}" rx="${w * 0.62}" ry="${w}" fill="${colour}" transform="rotate(24 ${9 * slim} ${y})"/>`;
	}).join("");
const wheat = `${stalk}${grains(8, 0, "#e0a93a", 14, 1.15)}<ellipse cy="-272" rx="8" ry="13" fill="#e0a93a"/>`;
const rye = `${stalk}${grains(9, 34, "#b9a25a", 10, 0.75)}`;
const barley = `${stalk}${grains(6, 92, "#e6c35a", 12)}`;
const oat = `${stalk}<path d="M0-150V-270M0-250Q-22-254-32-236M0-250Q22-254 32-236M0-215Q-32-222-44-196M0-215Q32-222 44-196M0-180Q-34-186-46-160M0-180Q34-186 46-160" fill="none" stroke="#c9a03f" stroke-width="4"/><g fill="#e3c877">${[[-32, -226], [32, -226], [-44, -186], [44, -186], [-46, -150], [46, -150], [0, -278]].map(([x, y]) => `<path d="M${x} ${y - 12}C${x - 9} ${y} ${x - 8} ${y + 10} ${x} ${y + 18} ${x + 8} ${y + 10} ${x + 9} ${y} ${x} ${y - 12}Z"/>`).join("")}</g>`;
const maize = `<path d="M0 0V-270" stroke="#6fa553" stroke-width="13" stroke-linecap="round"/>${at(0, -60, leaf(110, 20, "#5f9a50"), 1, -58)}${at(0, -100, leaf(110, 20, "#6fae5f"), 1, 62)}${at(0, -190, leaf(80, 16, "#5f9a50"), 1, -48)}<path d="M0-270l-14-26M0-270v-32M0-270l14-26" stroke="#d9b45a" stroke-width="6" stroke-linecap="round"/><g transform="translate(20 -142) rotate(16)"><path d="M-17 34C-22-10-14-44 0-54 14-44 22-10 17 34Z" fill="#f2b632"/><path d="M-14-20H14M-17-4H17M-18 12H18M-6-46V30M6-46V30" stroke="#c98a1c" stroke-width="3"/><path d="M-20 40C-30 10-24-8-14-14-12 10-8 30 0 40ZM20 40C30 10 24-8 14-14 12 10 8 30 0 40Z" fill="#7db35f"/></g>`;
const potato = `<path d="M0 0C-4-40 4-70 0-96" stroke="#6fa553" stroke-width="9" fill="none"/>${at(0, -36, leaf(54, 20, "#5f9a50"), 1, -62)}${at(0, -40, leaf(54, 20, "#5f9a50"), 1, 62)}${at(0, -76, leaf(46, 18, "#6fae5f"), 1, -42)}${at(0, -76, leaf(46, 18, "#6fae5f"), 1, 42)}<g fill="#fff" stroke="#d9d0e8" stroke-width="2"><circle cx="-8" cy="-104" r="8"/><circle cx="8" cy="-104" r="8"/><circle cy="-116" r="8"/></g><circle cy="-107" r="5" fill="#f2b632"/><path d="M0 0C-12 18-30 26-38 44M0 0C8 20 26 26 36 40M0 0V56" fill="none" stroke="#e8dcb8" stroke-width="5"/><g fill="#d9b06a" stroke="#a87d3c" stroke-width="3"><ellipse cx="-42" cy="54" rx="22" ry="16"/><ellipse cx="40" cy="50" rx="22" ry="16"/><ellipse cx="0" cy="70" rx="24" ry="17"/></g>`;
const FIELD: [id: string, name: string, art: string, x: number][] = [
	["weizen", "Weizen", wheat, 70],
	["roggen", "Roggen", rye, 196],
	["gerste", "Gerste", barley, 326],
	["hafer", "Hafer", oat, 458],
	["mais", "Mais", maize, 584],
	["kartoffel", "Kartoffel", potato, 712],
];

export const grain: Picture = {
	label:
		"Feld mit sechs Nutzpflanzen: vier Halme mit verschiedenen Ähren, eine Pflanze mit gelbem Kolben und eine mit Knollen in der Erde",
	art: `<rect width="800" height="400" fill="#cfe9f2"/><path d="M0 306H800V400H0Z" fill="#8a6240"/><path d="M0 306H800V318H0Z" fill="#7db35f"/>
	${FIELD.map(([, , art, x], i) => `<g class="${i < 4 ? "sway" : ""}">${at(x, 312, art, i === 5 ? 1 : 0.94)}</g>`).join("")}
	${FIELD.map(([id, name], i) => when(id, label([92, 196, 326, 458, 584, 690][i], [354, 240, 354, 240, 354, 62][i], name, "#fffdf6", INK, 36), "drop-in")).join("")}`,
};

/* ---------- two comparisons, each for one explanation ---------- */
const clover = (h: number): string =>
	`<path d="M0 0V${-h}" stroke="#4d8f42" stroke-width="5"/><circle cy="${-h - 8}" r="15" fill="#c9609a"/><path d="M-9 ${-h - 12}l4 12M0 ${-h - 20}v14M9 ${-h - 12}l-4 12" stroke="#f3bcd9" stroke-width="3" stroke-linecap="round"/><g fill="#5f9a50"><ellipse cx="-12" cy="-24" rx="10" ry="7"/><ellipse cx="12" cy="-24" rx="10" ry="7"/><ellipse cy="-36" rx="8" ry="9"/></g>`;
const bulb = '<path d="M0-20C26-6 24 34 0 36-24 34-26-6 0-20Z" fill="#e9d3a2" stroke="#b48d4c" stroke-width="4"/><path d="M0-16V32M-10 0C-12 14-8 26-4 32M10 0C12 14 8 26 4 32" stroke="#b48d4c" stroke-width="2.5" fill="none"/><path d="M-8 36l-6 18M0 37v20M8 36l6 18" stroke="#d9c79a" stroke-width="3" stroke-linecap="round"/>';
export const seasons: Picture = {
	label:
		"Links Schneeglöckchen im Schnee mit Zwiebeln in der Erde, rechts eine Sommerwiese mit Margeriten, Klee und einer Biene",
	art: `<rect width="400" height="400" fill="#dbe9f2"/><rect x="400" width="400" height="400" fill="#bfe6f5"/><rect y="250" width="800" height="150" fill="#7a5636"/><path d="M0 250C60 226 130 244 190 236S330 226 400 246V266H0Z" fill="#fff"/><path d="M400 244H800V268H400Z" fill="#76b356"/>
	${sun(740, 64, 34)}
	${[90, 200, 310].map((x) => `${at(x, 296, bulb, 0.85)}<path d="M${x} 280V244" stroke="#8fc07a" stroke-width="7"/>${at(x, 246, snowdrop(84), 1.15)}`).join("")}
	${[[450, 110], [560, 134], [680, 116]].map(([x, h]) => at(x, 250, meadowFlower(h, "#fff", "#f2b632", 12, 24))).join("")}${[[504, 74], [624, 86], [742, 78]].map(([x, h]) => at(x, 250, clover(h))).join("")}${at(650, 74, bee(), 1)}
	${label(200, 60, "Februar, März", "#fffdf6", BLUE, 40)}${label(520, 40, "Sommer", "#fffdf6", GREEN, 40)}${label(200, 374, "Zwiebel", "#fffdf6", BROWN, 40)}<path d="M400 0V400" stroke="#fff" stroke-width="8"/>`,
};
const wildEar = `<path d="M0 0V-150" stroke="#a99a4a" stroke-width="5" stroke-linecap="round"/>${grains(5, 40, "#a8894a", 8, 0.7)}`;
export const wheatThenNow: Picture = {
	label:
		"Links dünnes Wildgras, aus dem kleine Körner auf den Boden fallen, rechts kräftiger Weizen mit dicken Körnern in der Ähre",
	art: `<rect width="800" height="400" fill="#e6f1f5"/><path d="M0 330H800V400H0Z" fill="#8a6240"/><path d="M0 326H800V340H0Z" fill="#a9b45c"/>
	${[110, 200, 290].map((x, i) => at(x, 334, wildEar, 1 - (i % 2) * 0.08, (i - 1) * 7)).join("")}
	<g fill="#a8894a">${[[70, 250], [150, 290], [246, 262], [330, 240], [350, 300], [90, 350], [180, 356], [262, 350], [338, 354]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="9" transform="rotate(${i * 37} ${x} ${y})"/>`).join("")}</g>
	${arrow(366, 190, 448, 190, "#8a5200", 10)}
	${[520, 620, 720].map((x) => at(x, 334, wheat, 1.02)).join("")}
	${label(190, 52, "Wildgras", "#fffdf6", BROWN, 40)}${label(620, 372, "Kulturweizen", "#fffdf6", GREEN, 40)}`,
};
