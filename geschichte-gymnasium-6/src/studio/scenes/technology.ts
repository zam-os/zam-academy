// Technology through the ages: fire, water, roads and the smartphone.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { cloud, indoor, night, outdoor, sun, table, text, tree } from "./props";
import { person } from "./research";
import { fire, handaxe, many, mudHut, palm, reindeer, sack, tent } from "./things";

/* ---------- survival ---------- */
const stone = (fill: string, dark: string): string => `<path d="M-44 8C-48-18-20-34 8-32 36-30 48-10 42 12 34 32-34 34-44 8Z" fill="${fill}"/><path d="M-20-24L-6 2 26 20M-6 2L-34 14M8-32L18-8 42-4" stroke="${dark}" stroke-width="3" fill="none"/>`;
/** Look s0 or s1 (second stone), z0 or z1 (tinder), p0 or p1 (blowing). */
export const firemaking: Picture = {
	label: "Nacht am Lagerplatz: Zwei Hände schlagen zwei Steine über einem Nest aus Zunder zusammen; nur mit der richtigen Wahl entsteht ein Feuer",
	art: `${night("#141a3d", "#3f4a78")}<path d="M0 300C200 280 600 290 800 306V400H0Z" fill="#4a4a52"/>${at(690, 312, tent, 1.15)}${when("s1+z1+p1", '<circle cx="400" cy="320" r="250" fill="#ffb84d" opacity=".24"/><circle cx="400" cy="320" r="150" fill="#ffd27a" opacity=".3"/>')}
	${person("hunter", 150, 392, 1.16, { right: [44, -112, 78, -112] })}${person("gatherer", 630, 392, 1.1, { left: [-44, -112, -74, -108] })}
	<path d="M250 250C280 226 320 214 356 204" stroke="#c98d64" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M546 250C520 226 480 212 446 204" stroke="#c98d64" stroke-width="24" fill="none" stroke-linecap="round"/>
	${at(360, 190, stone("#6f7a86", "#4a525c"), 1.05)}${when("s0", at(446, 186, stone("#7b8692", "#4a525c"), 1))}${when("s1", at(446, 186, stone("#d9b23c", "#8f6f1e"), 1))}
	${when("s0", '<path d="M402 212l-8 14M404 212l10 12" stroke="#c9d6ff" stroke-width="4" stroke-linecap="round"/>')}${when("s1", '<path d="M400 216l-16 34M404 218l2 40M408 214l20 34M394 212l-34 20M414 210l34 18" stroke="#ffc94d" stroke-width="6" stroke-linecap="round"/><circle cx="386" cy="266" r="5" fill="#ffe28a"/><circle cx="418" cy="270" r="5" fill="#ffe28a"/>')}
	${when("z0", '<path d="M320 366C330 330 470 330 480 366Z" fill="#4f7a4a"/><path d="M340 356l22-20M372 360l8-28M404 360l14-28M438 358l16-20" stroke="#7fae6a" stroke-width="6" stroke-linecap="round"/><path d="M352 330q-6 10 0 14 6-4 0-14ZM446 328q-6 10 0 14 6-4 0-14Z" fill="#8ec6ee"/>')}
	${when("z1", '<path d="M316 368C326 326 474 326 484 368Z" fill="#c9a35c"/><path d="M334 360l24-24M362 362l14-30M392 362v-32M420 362l12-30M446 360l18-22" stroke="#8a6a32" stroke-width="5" stroke-linecap="round"/><path d="M372 336C372 318 428 318 428 336Z" fill="#7a5236"/>')}
	${when("s1+z1", '<path d="M384 330q-10-14 0-28t0-26" stroke="#c9ccd4" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="400" cy="334" r="11" fill="#ff7a2a"/>')}${when("p1", '<path d="M560 214q-34 20-66 56M566 236q-28 18-52 46" stroke="#dfe8ff" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="12 9"/>')}${when("s1+z1+p1", at(400, 356, fire, 2.1))}`,
};
/** What fire is good for: warmth, food, light, protection. */
export const hearth: Picture = {
	label: "Menschen sitzen nachts um ein Feuer, Fleisch brät am Spieß, in der Dunkelheit leuchten die Augen eines Tieres",
	art: `${night("#10163a", "#39416e")}<path d="M0 296C240 276 560 286 800 304V400H0Z" fill="#55504e"/><circle cx="400" cy="320" r="230" fill="#ffb84d" opacity=".22"/>${at(110, 320, tent, 1.3)}${at(400, 366, fire, 1.7)}<path d="M330 370V276M470 370V276M322 282H478" stroke="#7a5236" stroke-width="8" stroke-linecap="round"/><path d="M366 264H436C446 264 446 300 436 300H366C356 300 356 264 366 264Z" fill="#a8542c"/>${person("gatherer", 270, 390, 0.98, { right: [42, -92, 58, -96] })}${person("hunter", 548, 390, 0.98, { left: [-42, -92, -58, -96] })}
	<g fill="#ffe28a"><ellipse cx="708" cy="262" rx="8" ry="5"/><ellipse cx="738" cy="262" rx="8" ry="5"/></g><path d="M684 300C680 240 700 226 712 240 722 232 732 232 740 240 754 226 770 246 764 302Z" fill="#1c1f3a"/><g fill="#ffe28a"><ellipse cx="710" cy="264" rx="8" ry="5"/><ellipse cx="740" cy="264" rx="8" ry="5"/></g>`,
};
export const clothing: Picture = {
	label: "Drei Bilder: Eine Frau näht mit einer Knochennadel ein Fell, daneben ein Zelt aus Fellen und ein Langhaus, rechts ein Schuh mit Heu",
	art: `<path d="M0 0H262V400H0Z" fill="#dfe9f2"/><path d="M269 0H531V400H269Z" fill="#e6ecd2"/><path d="M538 0H800V400H538Z" fill="#f1e2c8"/><path d="M0 320H262V400H0ZM269 320H531V400H269ZM538 320H800V400H538Z" fill="#c4b08a"/>${person("gatherer", 74, 388, 1.02, { right: [44, -100, 66, -106] })}<path d="M132 220C170 196 236 206 246 236 250 290 226 326 186 326 146 324 126 280 132 220Z" fill="#a87444"/><path d="M150 236l12 14M170 228l10 16M192 226l8 16M212 230l6 16" stroke="#fff6df" stroke-width="5" stroke-linecap="round"/><path d="M140 214L232 172" stroke="#fff6df" stroke-width="9" stroke-linecap="round"/><circle cx="142" cy="213" r="3" fill="#8a5a2b"/>
	${at(400, 212, tent, 1.05)}${at(400, 352, '<path d="M-104 0V-44H104V0Z" fill="#d9c090"/><path d="M-118-40L-84-96H84L118-40Z" fill="#a8864a"/><path d="M-14 0V-34H14V0Z" fill="#5c3d22"/>')}${at(668, 280, '<path d="M-78 40V8C-60 8-46-6-42-40H22C26-6 70-4 82 20V40Z" fill="#8a5a32"/><path d="M-48-40C-40-70 20-70 28-40Z" fill="#d8bd6a"/><path d="M-34-46l-8-20M-14-50l-4-22M6-50l4-22M20-44l10-18" stroke="#c4a24c" stroke-width="5" stroke-linecap="round"/><path d="M-30-20l40 14M-28-2l40 12" stroke="#5c3d22" stroke-width="5"/>', 1.2)}
	${label(131, 44, "Nadel", "#fffdf6", INK, 40)}${label(400, 44, "Zelt, Haus", "#fffdf6", INK, 40)}${label(669, 44, "Schuh", "#fffdf6", INK, 40)}`,
};
const SPEAR = '<path d="M-64 0H52" stroke="#7a5236" stroke-width="6" stroke-linecap="round"/><path d="M50-9L76 0 50 9Z" fill="#9aa6b2"/>';
/** Looks w0 to w3: which weapon, and how far the animal may stand. */
export const weapons: Picture = {
	label: "Ein Jäger der Eiszeit und ein Rentier; je besser die Waffe, desto weiter weg darf das Tier stehen",
	art: `${outdoor("#cfe0ec", "#eef3f6", "#dfe6e4", "#cfd9d4")}${at(620, 70, cloud("#ffffff"), 1)}${person("hunter", 110, 380, 1.12, { right: [46, -120, 62, -150] })}
	${when("w0", at(186, 214, handaxe, 0.7))}${when("w1", at(210, 208, SPEAR, 1, -10))}${when("w2", `<path d="M176 212L112 176" stroke="#c9a566" stroke-width="10" stroke-linecap="round"/>${at(190, 186, SPEAR, 1, -8)}`)}${when("w3", '<path d="M196 140C244 180 244 246 196 286" stroke="#7a5236" stroke-width="9" fill="none"/><path d="M196 140V286" stroke="#5c3d22" stroke-width="3"/><path d="M170 212H252" stroke="#8a5a2b" stroke-width="5"/><path d="M250 204L268 212 250 220Z" fill="#9aa6b2"/>')}
	${when("w1", '<path d="M280 196Q340 170 392 236" stroke="#5b6472" stroke-width="5" fill="none" stroke-dasharray="10 9"/>')}${when("w2", '<path d="M280 172Q420 110 530 226" stroke="#5b6472" stroke-width="5" fill="none" stroke-dasharray="10 9"/>')}${when("w3", '<path d="M284 204Q480 110 636 230" stroke="#5b6472" stroke-width="5" fill="none" stroke-dasharray="10 9"/>')}
	${move("w0:276,378 w1:440,378 w2:580,378 w3:690,378", at(0, 0, reindeer, 1.35), "walks")}${(["Faustkeil", "Speer", "Speerschleuder", "Pfeil und Bogen"] as const).map((name, i) => when(`w${i}`, label(400, 42, name, "#fffdf6", INK, 42))).join("")}`,
};

/* ---------- water in Egypt ---------- */
const beam = (angle: number, bucket: string): string =>
	`<g transform="translate(330 196) rotate(${angle})"><path d="M-170 0H150" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/><path d="M-196-26H-150V26H-196C-210 14-210-14-196-26Z" fill="#a8703c"/></g>${bucket}`;
const pail = (x: number, y: number, full: boolean, top: [number, number]): string =>
	`<path d="M${top[0]} ${top[1]}L${x} ${y - 30}" stroke="#5c4632" stroke-width="5"/>${at(x, y, `<path d="M-26-30H26L20 24H-20Z" fill="#7a5236"/><path d="M-26-30H26" stroke="#5c3d22" stroke-width="6"/>${full ? '<path d="M-22-30C-12-38 12-38 22-30Z" fill="#6fb0d8"/>' : ""}`)}`;
/** Looks 0 to 4: rest, down, full, up, poured out. */
export const shadufWork: Picture = {
	label: "Ein Schöpfbalken am Nil: An einem Ende hängt ein Eimer, am anderen ein Gewicht aus Lehm; oben am Ufer beginnt ein trockener Kanal zum Feld",
	art: `<defs><linearGradient id="te-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8ee"/><stop offset="1" stop-color="#f6ecd0"/></linearGradient></defs><rect width="800" height="400" fill="url(#te-sky)"/>${sun(90, 60, 32)}<path d="M0 240H420L470 330H800V400H0Z" fill="#c99a5e"/><path d="M0 240H420L426 252H0Z" fill="#a87a44"/><path d="M470 336H800V400H470Z" fill="#4f9fd0"/><path d="M500 356q18-10 36 0t36 0M640 376q18-10 36 0t36 0" stroke="#cfe6f2" stroke-width="5" fill="none"/>
	<path d="M318 244V188M342 244V188" stroke="#7a5236" stroke-width="13" stroke-linecap="round"/><path d="M0 262H292V290H0Z" fill="#8a5a32"/>${when("4", '<path d="M0 262H292V284H0Z" fill="#6fb0d8"/><path d="M20 270h30M90 274h36M170 270h30M236 274h30" stroke="#e3f1f8" stroke-width="4"/>')}
	${[24, 66, 108, 150].map((x) => when("0 1 2 3", `<path d="M${x} 240V218" stroke="#b59a5a" stroke-width="6" stroke-linecap="round"/>`) + when("4", at(x, 240, '<path d="M0 0V-44M0-16C-14-18-16-30-16-34M0-24C14-26 16-36 16-42" stroke="#4f9150" stroke-width="6" fill="none" stroke-linecap="round"/>'))).join("")}
	${when("0", `${beam(-16, pail(474, 238, false, [474, 155]))}${person("peasant", 412, 238, 0.72)}`)}${when("1", `${beam(24, pail(492, 372, false, [467, 257]))}${person("peasant", 412, 238, 0.72, { right: [44, -96, 60, -40] })}`)}${when("2", `${beam(26, pail(490, 376, true, [465, 262]))}${person("peasant", 412, 238, 0.72, { right: [44, -96, 60, -30] })}`)}${when("3", `${beam(-18, pail(472, 224, true, [472, 150]))}${person("peasant", 408, 238, 0.72, { right: [42, -104, 52, -80] })}`)}
	${when("4", `<g transform="translate(330 196) rotate(-8)"><path d="M-150 0H60" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/><path d="M-176-26H-130V26H-176C-190 14-190-14-176-26Z" fill="#a8703c"/></g>${at(268, 238, '<g transform="rotate(-64)"><path d="M-26-30H26L20 24H-20Z" fill="#7a5236"/></g><path d="M-26 8C-40 14-44 24-44 34" stroke="#6fb0d8" stroke-width="13" fill="none" stroke-linecap="round"/>')}${person("peasant", 404, 238, 0.72, { left: [-44, -104, -92, -70] })}`)}
	${when("gewicht", label(150, 60, "Gewicht aus Lehm", "#fffdf6", BROWN, 36))}${when("kanal", label(150, 340, "Kanal zum Feld", "#fffdf6", BLUE, 36))}`,
};
/** Look f0 low, f1 good, f2 too high; a0 small, a1 large dues. */
export const nilometer: Picture = {
	label: "Eine Treppe mit Strichen führt ins Wasser; je nach Flut steht es niedrig, mittel oder hoch; daneben ein Schreiber und Säcke mit Getreide für die Abgaben",
	art: `<rect width="800" height="400" fill="#f0dcae"/><path d="M0 0H440V400H0Z" fill="#dcc48c"/><path d="M40 60H100V110H160V160H220V210H280V260H340V310H400V400H40Z" fill="#c9a868"/><path d="M40 60H100V110H160V160H220V210H280V260H340V310H400" fill="none" stroke="#8f7240" stroke-width="5"/><path d="M416 60V390" stroke="#8f7240" stroke-width="8"/>${many(8, (i) => `<path d="M400 ${80 + i * 40}H432" stroke="#8f7240" stroke-width="6"/>`)}
	${move("f0:0,316 f1:0,196 f2:0,84", '<path d="M40 0H412V340H40Z" fill="#4f9fd0" opacity=".82"/><path d="M60 14q18-10 36 0t36 0 36 0" stroke="#e3f1f8" stroke-width="5" fill="none"/>', "walks")}<path d="M0 0H40V400H0ZM424 0H800V400H424Z" fill="#f0dcae"/><path d="M424 320H800V400H424Z" fill="#c99a5e"/>${person("scribe", 530, 384, 1.06, { right: [40, -96, 28, -90], holds: '<path d="M-4-104H40V-66H-4Z" fill="#f6e7c1" stroke="#b59a5a" stroke-width="3"/>' })}
	${when("a0", at(690, 380, sack, 1))}${when("a1", [640, 696, 752, 668, 724].map((x, i) => at(x, i < 3 ? 380 : 328, sack, 1)).join(""))}
	${(["zu niedrig", "gute Flut", "zu hoch"] as const).map((name, i) => when(`f${i}`, label(620, 50, name, "#fffdf6", [BROWN, GREEN, RED][i], 42))).join("")}${label(690, 200, "Abgaben", "#fffdf6", INK, 36)}`,
};
export const basins: Picture = {
	label: "Felder am Nil, durch Erdwälle in Becken geteilt; in den Becken steht Wasser, zwei Männer spannen ein Seil",
	art: `${outdoor("#a9d8ee", "#f6ecd0", "#dcb878", "#c99a5e")}<path d="M0 250H800V400H0Z" fill="#7a5a36"/>${[[20, 262, 226], [266, 262, 246], [532, 262, 248], [20, 336, 226], [266, 336, 246], [532, 336, 248]].map(([x, y, w], i) => `<path d="M${x} ${y}h${w}v56h-${w}Z" fill="${i === 4 ? "#5c4028" : "#5aa3cf"}"/>${i === 4 ? "" : `<path d="M${x + 20} ${y + 28}q16-9 32 0t32 0" stroke="#d6eaf4" stroke-width="4" fill="none"/>`}`).join("")}${at(80, 250, mudHut, 0.9)}${at(720, 250, palm, 1)}${person("craftsman", 250, 380, 0.86, { right: [44, -92, 58, -84] })}${person("scribe", 548, 380, 0.86, { left: [-44, -92, -58, -84] })}<path d="M300 306Q400 318 498 306" stroke="#f0e0b0" stroke-width="6" fill="none"/>`,
};
export const surplus: Picture = {
	label: "Von einem vollen Kornspeicher gehen Säcke an einen Handwerker, einen Priester und einen Soldaten; darüber sitzt der Pharao",
	art: `<rect width="800" height="400" fill="#f3e2b8"/><path d="M0 320H800V400H0Z" fill="#c99a5e"/>${at(130, 330, '<path d="M-90 0V-110C-90-160 90-160 90-110V0Z" fill="#c9925a"/><path d="M-24 0V-50H24V0Z" fill="#7a4f2a"/><path d="M-90-96H90" stroke="#a8703c" stroke-width="7"/>')}${[60, 116, 172, 228].map((x) => at(x, 384, sack, 0.86)).join("")}<path d="M262 220H318M304 204L324 220 304 236" stroke="${BROWN}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${person("pharaoh", 414, 384, 1.24)}${person("craftsman", 530, 390, 0.84)}${person("priest", 610, 390, 0.84)}${person("vizier", 686, 390, 0.84)}${person("slave", 760, 390, 0.84, { right: [40, -96, 34, -84], holds: '<path d="M30-6V-190" stroke="#7a5236" stroke-width="6"/><path d="M22-186L30-212 38-186Z" fill="#9aa6b2"/>' })}`,
};

/* ---------- Greeks and Romans ---------- */
/** Look g0 uphill, g1 gently down, g2 steep; b0 no bridge, b1 arches. */
export const waterway: Picture = {
	label: "Eine Wasserleitung von einer Quelle im Gebirge über ein Tal zu einer Stadt; Gefälle und Brücke lassen sich ändern",
	art: `<defs><linearGradient id="te-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d6ec"/><stop offset="1" stop-color="#eef3e2"/></linearGradient></defs><rect width="800" height="400" fill="url(#te-day)"/><path d="M0 60L70 90 130 130 190 176 220 400H0Z" fill="#8f9a86"/><path d="M190 176C230 330 300 372 400 372S560 340 600 214L800 214V400H190Z" fill="#8dbb6a"/><path d="M300 400C330 366 470 366 500 400Z" fill="#4f9fd0"/>${[610, 668, 726, 780].map((x, i) => `<path d="M${x - 24} 260V${206 - (i % 2) * 26}H${x + 24}V260Z" fill="#dca27c"/><path d="M${x - 30} ${206 - (i % 2) * 26}L${x} ${182 - (i % 2) * 26} ${x + 30} ${206 - (i % 2) * 26}Z" fill="#a94f43"/>`).join("")}
	${when("b1", many(6, (i) => `<path d="M${206 + i * 64} 380V160H${270 + i * 64}V380H${258 + i * 64}V222A20 24 0 0 0 ${218 + i * 64} 222V380Z" fill="#cfb890"/>`))}
	${(["M150 186L590 136", "M150 144L590 164", "M150 96L590 196"] as const).map((d, i) => `${when(`g${i}+b1`, `<path d="${d}" stroke="#a8906a" stroke-width="22"/>`)}${when(`g${i}+b0`, `<path d="${["M150 186L240 176", "M150 144L240 148", "M150 96L240 116"][i]}" stroke="#a8906a" stroke-width="22"/>`)}`).join("")}
	${when("g1+b1", '<path d="M150 140L600 160" stroke="#4fb0e0" stroke-width="9"/>')}${when("g1+b0", '<path d="M150 140L244 144C262 146 266 200 268 350" stroke="#4fb0e0" stroke-width="9" fill="none"/>')}${when("g2+b1", '<path d="M150 90L600 192" stroke="#4fb0e0" stroke-width="13"/><path d="M520 150l14-30M552 158l22-26M580 168l30-18" stroke="#8fd0ee" stroke-width="8" stroke-linecap="round"/><path d="M560 210l-10 24 14 12-8 24" stroke="#2a2430" stroke-width="6" fill="none"/>')}${when("g2+b0", '<path d="M150 90L244 112C268 120 272 200 274 350" stroke="#4fb0e0" stroke-width="13" fill="none"/>')}${when("g0", '<path d="M96 168C104 186 130 190 152 184" stroke="#4fb0e0" stroke-width="12" fill="none"/>')}
	${when("g1+b1", `${at(700, 372, '<path d="M-64 0V-30H64V0Z" fill="#cfc4b0"/><path d="M-54-30H54V-20H-54Z" fill="#6fb0d8"/><path d="M-9-30V-84H9V-30Z" fill="#b9ae96"/><path d="M9-70C34-70 36-50 34-30M-9-70C-34-70-36-50-34-30" stroke="#6fc0ee" stroke-width="8" fill="none"/>')}${person("matron", 612, 388, 0.62)}`)}${when("g0 g2 g1+b0", `${at(700, 372, '<path d="M-64 0V-30H64V0Z" fill="#cfc4b0"/><path d="M-54-30H54V-20H-54Z" fill="#a89c80"/><path d="M-9-30V-84H9V-30Z" fill="#b9ae96"/>')}`)}${label(90, 40, "Quelle", "#fffdf6", BLUE, 37)}${label(700, 130, "Stadt", "#fffdf6", INK, 37)}`,
};
const LAYERS: [name: string, y: number, h: number, art: string][] = [
	["große Steine", 300, 70, many(8, (i) => `<path d="M${84 + i * 58} 366C${76 + i * 58} 330 ${100 + i * 58} 308 ${118 + i * 58} 310 ${140 + i * 58} 314 ${140 + i * 58} 350 ${132 + i * 58} 368Z" fill="${i % 2 ? "#8a8f98" : "#9aa0a8"}"/>`)],
	["Schotter", 250, 50, many(26, (i) => `<circle cx="${90 + i * 17.6}" cy="${264 + (i % 3) * 14}" r="8" fill="${i % 2 ? "#b3a58a" : "#a39478"}"/>`)],
	["feiner Kies", 214, 36, many(48, (i) => `<circle cx="${84 + i * 9.7}" cy="${222 + (i % 4) * 7}" r="3.500" fill="${i % 2 ? "#e6d3a0" : "#cdb67e"}"/>`)],
	["Pflaster", 168, 46, many(6, (i) => `<path d="M${80 + i * 78} ${212 - 0}V${188 - [4, 14, 20, 20, 14, 4][i]}H${152 + i * 78}V212Z" fill="${i % 2 ? "#c2c7ce" : "#cfd4da"}" stroke="#8a94a0" stroke-width="4"/>`)],
];
/** The four layers of a Roman road with their names. */
export const roadSection: Picture = {
	label: "Schnitt durch eine Römerstraße: unten große Steine, darüber Schotter, feiner Kies und oben gewölbtes Pflaster",
	art: `${outdoor("#a9d6ec", "#f3efda", "#a9c980", "#94bd6c")}<path d="M0 214H70V376H560V214H800V400H0Z" fill="#8a5a32"/><path d="M0 206H70V222H0ZM560 206H800V222H560Z" fill="#7fae5c"/><path d="M70 214H560V376H70Z" fill="#6b4526"/>${LAYERS.map(([, , , art]) => art).join("")}
	${LAYERS.map(([name, y, h], i) => `<path d="M566 ${y + h / 2}H600" stroke="${INK}" stroke-width="4"/>${label(690, [356, 296, 236, 176][i], name, "#fffdf6", INK, 35)}`).join("")}${person("legionary", 210, 180, 0.72)}${person("legionary", 310, 172, 0.72)}${person("merchant", 420, 176, 0.72)}`,
};
/** Look k0: no keystone, k1: it stands; kuppel: the dome of the Pantheon. */
export const arch: Picture = {
	label: "Ein Rundbogen aus Keilsteinen, der oberste Stein in der Mitte hält alles zusammen; daneben eine runde Halle mit Kuppel",
	art: `${outdoor("#a9d6ec", "#f3efda", "#b9cf8c", "#9cbf70")}${at(220, 372, `<path d="M-150 0V-150H-96V0ZM96 0V-150H150V0Z" fill="#d8c8a4" stroke="#a89572" stroke-width="4"/>${many(9, (i) => {
		if (i === 4) return "";
		const a0 = Math.PI - (i * Math.PI) / 9;
		const a1 = Math.PI - ((i + 1) * Math.PI) / 9;
		const p = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(1)} ${(-150 - r * Math.sin(a)).toFixed(1)}`;
		return `<path d="M${p(96, a0)}L${p(150, a0)} ${p(150, a1)} ${p(96, a1)}Z" fill="${i % 2 ? "#e6d8b6" : "#d8c8a4"}" stroke="#a89572" stroke-width="4"/>`;
	})}${when("k1", `<path d="M-17-245L-26-298H26L17-245Z" fill="#c8693c" stroke="#8f3f28" stroke-width="4"/>`)}`)}${when("k1", `${label(220, 40, "Schlussstein", "#fffdf6", RED, 37)}`)}
	${at(610, 372, '<path d="M-150 0V-120H150V0Z" fill="#e0d2ae"/><path d="M-130-120A130 120 0 0 1 130-120Z" fill="#b9ae96"/><path d="M-20-240H20V-232H-20Z" fill="#a9d6ec"/><path d="M-96 0V-92M-58 0V-92M-20 0V-92M20 0V-92M58 0V-92M96 0V-92" stroke="#fbf6ea" stroke-width="17"/><path d="M-116-92H116V-108H-116ZM-120-108L0-162 120-108Z" fill="#fbf6ea" stroke="#d8cdb4" stroke-width="3"/>')}${label(610, 60, "Kuppel aus Beton", "#fffdf6", INK, 36)}`,
};
export const smelting: Picture = {
	label: "Ein kahler Hang mit Baumstümpfen, ein Schmelzofen mit dunklem Rauch und eine Wagenladung Holz",
	art: `${outdoor("#c3ccd2", "#e9dfc8", "#b7a878", "#a39466")}${[60, 130, 210, 290, 360, 160, 250].map((x, i) => at(x, i < 5 ? 300 : 352, '<path d="M-16 0V-22H16V0Z" fill="#7a5236"/><ellipse cy="-22" rx="16" ry="6" fill="#d8b98a"/><ellipse cy="-22" rx="8" ry="3" fill="#a8803c"/>')).join("")}${at(756, 262, tree(), 0.7)}
	<path d="M560 210C520 170 560 130 530 96 500 60 560 30 520 0H650C640 40 690 70 660 110 640 150 660 180 620 210Z" fill="#6b6570" opacity=".72"/>${at(590, 360, '<path d="M-74 0L-46-150H46L74 0Z" fill="#a8693c"/><path d="M-30 0V-48C-30-74 30-74 30-48V0Z" fill="#3a2a24"/>')}${at(590, 358, fire, 0.9)}${person("slave", 470, 386, 0.9, { mood: "worried", right: [44, -96, 70, -80] })}${at(712, 386, '<path d="M-64-40H50L44-14H-56Z" fill="#8a5a32"/><circle cx="-36" cy="-14" r="17" fill="none" stroke="#5c3d22" stroke-width="7"/><circle cx="24" cy="-14" r="17" fill="none" stroke="#5c3d22" stroke-width="7"/><path d="M-60-48H46M-52-62H38M-40-76H26" stroke="#b98a5c" stroke-width="13" stroke-linecap="round"/>')}
	${when("blei", label(300, 56, "Blei in der Luft", "#fffdf6", RED, 40))}`,
};

/* ---------- today ---------- */
const bus = `<path d="M-50-30H50V22H-50Z" fill="#d2423a"/><path d="M-42-22H-16V0H-42ZM-10-22H16V0H-10ZM22-22H42V0H22Z" fill="#dff0f8"/><circle cx="-26" cy="24" r="10" fill="#2a2430"/><circle cx="28" cy="24" r="10" fill="#2a2430"/>`;
const camera = `<path d="M-46-22L26-34 34 2-38 16Z" fill="#5b6472"/><path d="M28-34L48-30 54 0 34 2Z" fill="#33415c"/><circle cx="46" cy="-15" r="9" fill="#8fd0ee"/><path d="M-10 10V44M-34 44H14" stroke="#33415c" stroke-width="9"/>`;
const mine = '<path d="M-60 34L-34-10-14-10 8-40 60 34Z" fill="#a8906a"/><path d="M-60 34H60V44H-60Z" fill="#7a6a4c"/><path d="M-20 34V8H12V34Z" fill="#3a2a24"/><path d="M22 34L50 10M50 10L58 22" stroke="#e0a92e" stroke-width="7" stroke-linecap="round"/>';
const CORNERS = [[130, 200, bus, "Alltag"], [660, 110, camera, "Macht"], [660, 300, mine, "Umwelt"]] as const;
/** Look 0: a phone with three questions; 1 to 3: one of them. */
export const questions: Picture = {
	label: "Ein großes Smartphone, darum drei Bilder: ein Bus, eine Überwachungskamera und ein Bergwerk",
	art: `<rect width="800" height="400" fill="#e3ecf4"/><path d="M200 200H330M600 110H470M600 300H470" stroke="#9fb6cc" stroke-width="9" stroke-dasharray="4 16" stroke-linecap="round"/>${at(400, 200, `<rect x="-96" y="-176" width="192" height="352" rx="24" fill="#2a2430"/><rect x="-80" y="-140" width="160" height="276" rx="8" fill="#fffdf6"/><circle cy="156" r="9" fill="#5b6472"/><path d="M-60-100H60V-20H-60Z" fill="#cfe6c0"/><path d="M-60-40L-10-70 20-44 60-90" stroke="${RED}" stroke-width="7" fill="none"/><circle cx="60" cy="-90" r="9" fill="${RED}"/><g fill="#8fb1d6"><rect x="-60" y="4" width="50" height="50" rx="11"/><rect x="10" y="4" width="50" height="50" rx="11"/><rect x="-60" y="68" width="50" height="50" rx="11"/><rect x="10" y="68" width="50" height="50" rx="11"/></g>`)}
	${CORNERS.map(([x, y, art, name], i) => {
		const card = `<circle cx="${x}" cy="${y}" r="82" fill="#fffdf6" stroke="${[GREEN, RED, BROWN][i]}" stroke-width="7"/>${at(x, y, art)}`;
		return `${when(`0 ${i + 1}`, card)}${when([1, 2, 3].filter((n) => n !== i + 1).join(" "), `<g opacity=".32">${card}</g>`)}${when(`${i + 1} namen`, label(x, y + 74, name, [GREEN, RED, BROWN][i], "#ffffff", 40))}`;
	}).join("")}${when("namen", CORNERS.map(([x, y, art], i) => `<circle cx="${x}" cy="${y}" r="82" fill="#fffdf6" stroke="${[GREEN, RED, BROWN][i]}" stroke-width="7"/>${at(x, y, art)}${label(x, y + 74, CORNERS[i][3], [GREEN, RED, BROWN][i], "#ffffff", 40)}`).join(""))}`,
};
export const nets: Picture = {
	label: "Links ein Netz aus Römerstraßen mit einem Boten zu Pferd, rechts ein Netz aus Linien zwischen Computern rund um einen Globus",
	art: `<path d="M0 0H396V400H0Z" fill="#efe4c8"/><path d="M404 0H800V400H404Z" fill="#dbe7f4"/><path d="M60 120L200 190 340 110M200 190L110 320M200 190L330 310M60 120L110 320" stroke="#a89c80" stroke-width="13" fill="none"/>${[[60, 120], [340, 110], [110, 320], [330, 310]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="${BROWN}"/>`).join("")}<circle cx="200" cy="190" r="26" fill="${RED}"/>${at(204, 372, figure("legionary"), 0.62)}
	<circle cx="602" cy="214" r="96" fill="#8fc6e6"/><path d="M540 170C570 140 600 160 590 190 570 220 548 210 540 170ZM620 230C650 210 680 230 660 262 640 282 616 262 620 230Z" fill="#7fae66"/><path d="M450 120L540 130 602 90 700 120 750 210 690 300 602 330 500 300 440 220 450 120M540 130L690 300M700 120L500 300M602 90L602 330M440 220L750 210" stroke="${BLUE}" stroke-width="3.500" fill="none"/>${[[450, 120], [602, 90], [700, 120], [750, 210], [690, 300], [602, 330], [500, 300], [440, 220]].map(([x, y]) => at(x, y, '<path d="M-19-15H19V11H-19Z" fill="#33415c"/><path d="M-14-10H14V6H-14Z" fill="#cfe6f2"/>')).join("")}
	${label(198, 42, "Römerstraßen", "#fffdf6", BROWN, 40)}${label(602, 42, "Internet", "#fffdf6", BLUE, 40)}`,
};
export const watched: Picture = {
	label: "Ein Pausenhof mit einer Kamera über der Tür; eine Schülerin zeigt nach oben, ein Mann hält einen Plan",
	art: `${outdoor("#a9d6ec", "#eef3e2", "#c9d4c0", "#b9c0b4")}<path d="M60 300V70H440V300Z" fill="#e6cfa8"/><path d="M50 74H450V54H50Z" fill="#a94f43"/><path d="M96 110H166V170H96ZM196 110H266V170H196ZM296 110H366V170H296Z" fill="#a9d8ea" stroke="#fff" stroke-width="6"/><path d="M200 300V206H270V300Z" fill="#7a5236"/>${at(420, 150, camera, 1.25)}<path d="M490 150L760 330H470Z" fill="#ffd24a" opacity=".32"/>${person("pupil", 560, 386, 1.04, { left: [-46, -132, -66, -168], mood: "talk" })}${person("worker", 690, 386, 1.08)}${person("levent", 330, 390, 0.94, { glance: 3 })}`,
};
/** A question to a program, and a newspaper beside it. */
export const news: Picture = {
	label: "Ein Junge sitzt vor einem Laptop, ein Programm antwortet ihm in einer Sprechblase; neben ihm liegt eine Zeitung",
	art: `${indoor("#e3ecf4", "#a8b8c6")}${at(420, 392, table(620, "#c98a55", 110))}${person("levent", 200, 396, 1.24, { right: [44, -92, 66, -88] })}${at(400, 282, '<path d="M-96 0H96V-12H-96Z" fill="#8a94a0"/><path d="M-82-12V-132H82V-12Z" fill="#33415c"/><path d="M-72-22V-122H72V-22Z" fill="#dff0f8"/><path d="M-54-96H30M-54-72H48M-54-48H10" stroke="#6b8fb8" stroke-width="9" stroke-linecap="round"/>')}<path d="M500 40H750V150H560L520 184 530 150H500Z" fill="#fffdf6" stroke="${BLUE}" stroke-width="6" stroke-linejoin="round"/>${at(626, 82, text("Antwort", 40, BLUE))}<path d="M530 112H716M530 132H660" stroke="#8fb1d6" stroke-width="8" stroke-linecap="round"/>${at(620, 282, '<path d="M-84 0L-64-54H92L72 0Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="4"/><path d="M-48-42H70M-54-26H10M-58-12H4M22-28H66L58-10H16Z" stroke="#5b6472" stroke-width="5"/>')}${label(620, 330, "Nachrichten", "#fffdf6", INK, 36)}`,
};
