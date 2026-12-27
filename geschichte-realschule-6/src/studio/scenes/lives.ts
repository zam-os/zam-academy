// Famous persons: Hatshepsut, Alexander, Augustus and Charles.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, since, when } from "./picture";
import { indoor, outdoor, sun, table, text, tree } from "./props";
import { BACK, orientBase, orientOn, OUT, person, trail } from "./research";
import { coin, column, fire, many, palm, scroll } from "./things";

/* ---------- Hatshepsut ---------- */
const terraces = `<path d="M-250 0V-44H250V0ZM-200-44V-88H200V-44ZM-140-88V-130H140V-88Z" fill="#ecd9ae"/>${many(16, (i) => `<path d="M${-236 + i * 31} 0V-38" stroke="#b8955c" stroke-width="11"/>`)}${many(13, (i) => `<path d="M${-186 + i * 31}-44V-82" stroke="#b8955c" stroke-width="11"/>`)}<path d="M-26 0L-14-88H14L26 0Z" fill="#f7ead0"/>`;
const puntShip = `<path d="M-120-26C-80 10 70 10 112-30L124-56 104-46C60-22-70-22-104-44L-128-62Z" fill="#a8703c"/><path d="M0-22V-150" stroke="#7a4f2a" stroke-width="8"/><path d="M-70-146H70L62-70H-62Z" fill="#f6ecd2" stroke="#d8c593" stroke-width="3"/>${[-76, 78].map((x) => at(x, -30, '<path d="M-16 0H16L12-20H-12Z" fill="#b5683c"/><path d="M0-20V-40" stroke="#7a5236" stroke-width="6"/><circle cy="-52" r="20" fill="#5a9a5a"/>', 0.9)).join("")}`;
/** The queen who became pharaoh; names one by one. */
export const reign: Picture = {
	label: "Vor einem Tempel mit Terrassen steht Hatschepsut mit Königsbart; auf dem Nil fährt ein Schiff mit Bäumen, ein Beamter hält eine Liste, an der Mauer ist ein Bild ausgehackt",
	art: `<defs><linearGradient id="li-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9d8ee"/><stop offset="1" stop-color="#f9ecc8"/></linearGradient></defs><rect width="800" height="400" fill="url(#li-sky)"/><path d="M40 236L90 60 190 84 260 40 420 64 520 36 640 92 720 236Z" fill="#d6ae72"/><path d="M90 60L110 236M190 84L200 236M260 40L270 236M420 64L410 236M520 36L526 236" stroke="#b98f55" stroke-width="7"/>${at(370, 238, terraces, 0.92)}<path d="M0 236H800V400H0Z" fill="#e3c68a"/><path d="M0 330H330C400 340 420 400 430 400H0Z" fill="#4f9fd0"/><path d="M20 384q18-10 36 0t36 0M280 372q18-10 36 0t36 0" stroke="#cfe6f2" stroke-width="5" fill="none"/>${at(160, 362, puntShip, 1.02)}
	${person("pharaoh", 420, 388, 1.3)}${person("vizier", 548, 388, 1.02, { right: [40, -96, 28, -90], holds: '<path d="M-4-104H40V-66H-4Z" fill="#f6e7c1" stroke="#b59a5a" stroke-width="3"/>' })}${at(706, 390, `<path d="M-74 0V-190H74V0Z" fill="#ddc18c" stroke="#b8955c" stroke-width="5"/><path d="M-50-20V-60M-30-20V-60M30-20V-60M52-20V-60" stroke="#b8955c" stroke-width="6"/><path d="M-22-166C-10-184 14-178 20-160 34-136 26-96 20-74H-22C-34-110-34-146-22-166Z" fill="#bfa06a"/><path d="M-30-150l16 12M-18-170l12 16M4-168l10 18M16-140l14 8M-28-112l18 6M4-108l16 10M-20-84l14 8" stroke="#8f7240" stroke-width="5" stroke-linecap="round"/>`)}
	${([["tempel", 370, 52, "ihr Tempel"], ["schiff", 150, 178, "aus Punt"], ["bart", 280, 356, "Königsbart"], ["helfer", 590, 176, "Beamter"], ["mauer", 690, 60, "ausgehackt"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}${when("bart", `<path d="M330 340L414 250" stroke="${INK}" stroke-width="4"/>`)}`,
};
const STONE = "#cfc6b2";
/** A statue in the workshop. Look k0 dress, k1 kilt; b0 no beard, b1 beard; t0 hair, t1 royal cloth. */
export const imageMaker: Picture = {
	label: "In einer Werkstatt steht eine Statue; ein Bildhauer mit Meißel kann Kleidung, Kopftuch und Bart ändern",
	art: `${indoor("#f1dfb6", "#c99a5e")}<path d="M290 392H510V362H290Z" fill="#b8955c"/>${at(400, 364, `<path d="M-11-64V-8M11-64V-8" stroke="${STONE}" stroke-width="17" stroke-linecap="round"/><path d="M-34-116C-36-76-34-60-34-60M34-116C36-76 34-60 34-60" stroke="${STONE}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-24-124H24L18-58H-18Z" fill="${STONE}"/>${when("k0", '<path d="M-24-118H24L28-10H-28Z" fill="#e6dfcf" stroke="#a89c80" stroke-width="2.500"/><path d="M-24-118L-10-134M24-118L10-134" stroke="#a89c80" stroke-width="5"/>')}${when("k1", '<path d="M-24-68H24L32-26H-32Z" fill="#e6dfcf" stroke="#a89c80" stroke-width="2.500"/><path d="M-6-68L-8-26H8L6-68Z" fill="#b9ae96"/><path d="M-26-70H26" stroke="#c98f1e" stroke-width="6"/>')}<rect x="-24" y="-188" width="48" height="56" rx="24" fill="#ddd5c2"/>
		${when("t0", '<path d="M-28-150C-36-200 36-200 28-150L30-122H18V-160C6-172-6-172-18-160V-122H-30Z" fill="#7a7060"/>')}${when("t1", '<path d="M-26-166C-28-200 28-200 26-166L40-118H22L18-160H-18L-22-118H-40Z" fill="#e0a92e"/><path d="M-30-150H-20M-34-136H-22M30-150H20M34-136H22" stroke="#2f5fa8" stroke-width="5"/><path d="M0-190C-8-204 8-204 0-214" stroke="#2f5fa8" stroke-width="6" fill="none"/>')}<circle cx="-9" cy="-158" r="3.500" fill="#5b5346"/><circle cx="9" cy="-158" r="3.500" fill="#5b5346"/><path d="M-7-144Q0-138 7-144" stroke="#5b5346" stroke-width="3" fill="none"/>${when("b1", '<path d="M-5-134H5L8-108C4-102-4-102-8-108Z" fill="#2f5fa8"/>')}`, 1.42)}
	${person("craftsman", 226, 388, 1.08, { right: [46, -112, 74, -132], holds: '<path d="M70-146L104-160" stroke="#8a94a0" stroke-width="8" stroke-linecap="round"/>' })}${person("queen", 610, 388, 1.16)}${at(710, 390, table(120, "#a8703c", 70))}${at(710, 306, scroll(), 0.5)}`,
};
export const punt: Picture = {
	label: "Ein Schiff mit Weihrauchbäumen in Körben legt an, Träger bringen Säcke und Gold an Land",
	art: `${outdoor("#a9d8ee", "#f9ecc8", "#e3c68a", "#d8b878")}${sun(700, 60, 32)}<path d="M0 300H440L500 400H0Z" fill="#4f9fd0"/><path d="M30 376q18-10 36 0t36 0M280 384q18-10 36 0t36 0" stroke="#cfe6f2" stroke-width="5" fill="none"/>${at(210, 352, puntShip, 1.6)}${person("peasant", 500, 386, 0.98, { left: [-38, -110, -26, -124], right: [38, -110, 26, -124], holds: '<g transform="translate(0 -200)"><path d="M-34 0H34L24-28H-24Z" fill="#b5683c"/><path d="M0-28V-46" stroke="#7a5236" stroke-width="7"/><circle cy="-60" r="24" fill="#5a9a5a"/></g>' })}${person("craftsman", 610, 390, 0.98)}${at(700, 386, palm, 1.4)}`,
};
export const helpers: Picture = {
	label: "Links ein Kind mit Kopftuch, in der Mitte die Königin auf dem Thron, rechts zwei Beamte und ein Priester",
	art: `<rect width="800" height="400" fill="#f1dfb6"/>${many(6, (i) => `<path d="M${60 + i * 136} 0V290" stroke="#dcc48c" stroke-width="42"/>`)}<path d="M0 290H800V400H0Z" fill="#c99a5e"/>${at(372, 344, '<path d="M-54 0V-156H-30V-60H54V0Z" fill="#e0a92e"/><path d="M-44-10V-146M44-10V-50" stroke="#2f5fa8" stroke-width="7"/>')}${person("queen", 380, 372, 1.18, { seated: true })}${person("pharaoh", 180, 390, 0.7)}${person("vizier", 560, 388, 1)}${person("scribe", 650, 388, 1)}${person("priest", 740, 388, 1)}${label(180, 210, "Stiefsohn", "#fffdf6", INK, 36)}${label(390, 60, "Hatschepsut", "#fffdf6", BLUE, 40)}${label(650, 170, "Helfer", "#fffdf6", INK, 38)}`,
};

/* ---------- Alexander ---------- */
const spot = (lon: number, lat: number, colour = INK, r = 10): string => at(...orientOn(lon, lat), `<circle r="${r}" fill="${colour}" stroke="#fff" stroke-width="3.500"/>`);
const upTo = (n: number): string => `<path d="${trail(OUT.slice(0, n))}" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round" opacity=".7"/><path d="${trail(OUT.slice(0, n))}" fill="none" stroke="${RED}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
const named = (lon: number, lat: number, x: number, y: number, name: string, colour = INK): string =>
	`<path d="M${x} ${y}L${orientOn(lon, lat).join(" ")}" stroke="${INK}" stroke-width="3"/>${spot(lon, lat, colour)}${label(x, y, name, "#fffdf6", colour, 37)}`;
/** Looks 0 to 4: the way grows, turns back and ends. */
export const march: Picture = {
	label: "Karte von Griechenland bis Indien: Eine rote Linie wächst von Makedonien über Ägypten und Babylon bis zum Indus und kehrt nach Babylon zurück",
	art: `${orientBase()}${when("0", upTo(2))}${when("1", upTo(8))}${when("2", upTo(14))}${since(3, upTo(23))}${since(4, `<path d="${trail(BACK)}" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/>`)}
	${when("0", named(22.5, 40.8, 300, 60, "Makedonien"))}${when("1", `${named(29.9, 31.2, 190, 260, "Alexandria", BLUE)}${named(36.2, 36.8, 380, 60, "Issos", RED)}`)}${when("2", named(52.9, 29.9, 600, 340, "Persepolis", RED))}${when("3", named(74.8, 31.6, 650, 340, "Halt am Indus", RED))}${when("4", named(44.4, 32.5, 330, 340, "Babylon", INK))}
	${(["336 v. Chr.", "333 v. Chr.", "330 v. Chr.", "326 v. Chr.", "323 v. Chr."] as const).map((name, i) => when(String(i), label(660, 60, name, "#fffdf6", INK, 44))).join("")}${when("staedte", ([[29.9, 31.2], [62.2, 34.4], [65.7, 31.6], [69.6, 40.3], [71.5, 29.2]] as [number, number][]).map(([lon, lat]) => spot(lon, lat, BLUE, 12)).join("") + label(400, 60, "neue Städte", "#fffdf6", BLUE, 42))}`,
};
const PARTS: [string, string, string, number, number, number, number][] = [
	["#d9803a", "Ägypten", "M", 30.5, 27.5, 230, 330], ["#4a7fd0", "Asien", "M", 50, 33, 560, 330], ["#5a9a5a", "Makedonien", "M", 22.5, 40.6, 260, 60],
];
/** Three of the realms after his death, only as signs on the map. */
export const successors: Picture = {
	label: "Karte: Um Makedonien, Ägypten und Asien liegen drei verschieden gefärbte Kreise, dazwischen Risse",
	art: `${orientBase()}${([[22.5, 40.2, 62, 44, "#5a9a5a"], [30.8, 28.4, 60, 56, "#d9803a"], [52, 34, 190, 70, "#4a7fd0"]] as [number, number, number, number, string][]).map(([lon, lat, rx, ry, colour]) => { const [x, y] = orientOn(lon, lat); return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${colour}" opacity=".62" stroke="#fff" stroke-width="5"/>`; }).join("")}${PARTS.map(([colour, name, , lon, lat, x, y]) => `<path d="M${x} ${y}L${orientOn(lon, lat).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(x, y, name, "#fffdf6", colour === "#d9803a" ? BROWN : colour === "#4a7fd0" ? BLUE : GREEN, 38)}`).join("")}`,
};
export const twoViews: Picture = {
	label: "Links die Stadt Alexandria mit Leuchtturm und Gelehrten, rechts der brennende Palast von Persepolis und ein trauriger Perser",
	art: `<path d="M0 0H396V400H0Z" fill="#cfe6f2"/><path d="M0 260H396V400H0Z" fill="#e6d2a0"/><path d="M0 260H150V300H0Z" fill="#4f9fd0"/>${at(70, 288, '<path d="M-44 0V-90H44V0Z" fill="#fbf6ea"/><path d="M-30-90V-150H30V-90Z" fill="#f0e6cc"/><path d="M-16-150V-184H16V-150Z" fill="#fbf6ea"/><path class="flame" d="M0-184C-12-196-4-210 0-218 4-210 12-196 0-184Z" fill="#f28a22"/>')}${at(220, 372, column("ionic", 130), 0.9)}${person("speaker", 290, 388, 0.98, { mood: "talk" })}${person("scribe", 360, 392, 0.86)}
	<path d="M404 0H800V400H404Z" fill="#6b4a4e"/><path d="M404 300H800V400H404Z" fill="#4e3a36"/><path d="M440 320H770V300H440Z" fill="#b9a07a"/>${[470, 540, 610, 680, 744].map((x, i) => `<path d="M${x - 10} 300V${[130, 170, 110, 190, 140][i]}H${x + 10}V300Z" fill="#cfb78c"/>`).join("")}${[500, 580, 712].map((x, i) => at(x, 306, fire, [1.5, 1.9, 1.4][i])).join("")}${person("persian", 640, 392, 0.98, { mood: "worried" })}
	${label(198, 40, "Alexandria", "#fffdf6", BLUE, 40)}${label(602, 40, "Persepolis", "#fffdf6", RED, 40)}`,
};
/* ---------- how rulers show themselves ---------- */
const stoneRuler = (who: "augustus" | "charles"): string => `<g class="stone">${figure(who, { right: [46, -124, 62, -164] })}</g>`;
const AACHEN = `<path d="M-80 0V-96H80V0Z" fill="#cfc4b0"/><path d="M-58-96V-150H58V-96Z" fill="#e0d6c2"/><path d="M-66-150L0-206 66-150Z" fill="#6b7682"/><path d="M0-206V-232M-9-222H9" stroke="#e0a92e" stroke-width="6"/><path d="M-36-104V-136M0-104V-136M36-104V-136" stroke="#4a5c74" stroke-width="13"/><path d="M-18 0V-46C-18-68 18-68 18-46V0Z" fill="#5c3d22"/><path d="M-60 0V-78M-40 0V-78M40 0V-78M60 0V-78" stroke="#b5563a" stroke-width="9"/>`;
const ALTAR = `<path d="M-120 0V-14H120V0Z" fill="#d8cdb4"/><path d="M-104-14V-130H-34V-14ZM34-14V-130H104V-14Z" fill="#fbf6ea" stroke="#d8cdb4" stroke-width="4"/><path d="M-112-130H112V-148H-112Z" fill="#f0e6cc"/><path d="M-30-14V-40H30V-14Z" fill="#d8cdb4"/><path d="M-92-40C-80-60-60-40-48-60M-92-80C-80-100-60-80-48-100M46-40C58-60 78-40 90-60M46-80C58-100 78-80 90-100" stroke="#7f9f6a" stroke-width="6" fill="none"/>`;
const sign = (value: string): string => `<path d="M0 0V-120" stroke="#8a94a0" stroke-width="10"/><path d="M-116-190H116V-116H-116Z" fill="#ffd24a" stroke="#2a2430" stroke-width="6"/>${at(0, -153, text(value, 42))}`;
/** Look p0 Augustus, p1 Charles; m0 coin, m1 building, m2 memory today. */
export const fame: Picture = {
	label: "Links steht ein Herrscher, rechts sieht man, womit er sich zeigte oder was heute an ihn erinnert: eine Münze, ein Bauwerk oder ein Schild und ein Preis",
	art: `<rect width="800" height="400" fill="#efe4cc"/><path d="M0 320H800V400H0Z" fill="#c4b08a"/><path d="M340 24H784V316H340Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="5"/>${when("p0", `${person("augustus", 170, 388, 1.36)}${label(170, 44, "Augustus", "#fffdf6", RED, 42)}`)}${when("p1", `${person("charles", 170, 388, 1.36)}${label(170, 44, "Karl", "#fffdf6", BLUE, 42)}`)}
	${when("m0+p0", at(562, 170, coin("augustus"), 2.2))}${when("m0+p1", at(562, 170, `${coin("augustus", "silver")}`, 2.2))}${when("m1+p0", at(562, 270, ALTAR, 1.45))}${when("m1+p1", at(562, 300, AACHEN, 1.12))}${when("m2+p0", at(562, 300, sign("Augsburg"), 1.2))}${when("m2+p1", at(562, 170, `<path d="M-40-110L-10-20 10-20 40-110H14L0-60-14-110Z" fill="#2f5fa8"/><circle cy="30" r="58" fill="#e0a92e" stroke="#a87a1c" stroke-width="6"/>${at(0, 32, text("KARL", 35, "#5c3d00"))}`))}
	${(["Münze", "Bauwerk", "heute"] as const).map((name, i) => when(`m${i}`, label(562, 356, name, "#fffdf6", INK, 42))).join("")}`,
};
export const ageing: Picture = {
	label: "Links eine Statue des Augustus, jung und stark mit erhobenem Arm, rechts ein alter Mann mit grauen Haaren",
	art: `<rect width="800" height="400" fill="#e6e0d2"/><path d="M0 330H800V400H0Z" fill="#c4b08a"/>${at(230, 356, '<path d="M-90 0H90V-30H-90Z" fill="#b9ae96"/>')}<g filter="grayscale(1) brightness(1.25)">${at(230, 328, stoneRuler("augustus"), 1.46)}</g>${person("senator", 560, 388, 1.2, { right: [40, -92, 40, -78], holds: '<path d="M40-6V-86C40-98 56-98 56-88" stroke="#7a5236" stroke-width="7" fill="none" stroke-linecap="round"/>' })}${label(90, 60, "Statue", "#fffdf6", INK, 42)}${label(560, 40, "mit 75 Jahren", "#fffdf6", INK, 40)}`,
};
export const chapel: Picture = {
	label: "Die Pfalzkapelle in Aachen mit Säulen; ein Ochsenkarren bringt eine Säule heran, ein Mönch schreibt",
	art: `${outdoor("#a9d6ec", "#f3efda", "#b5cc84", "#9cbf70")}${at(270, 372, AACHEN, 1.62)}${at(560, 384, '<path d="M-84-40H76L68-18H-78Z" fill="#8a5a32"/><circle cx="-46" cy="-16" r="19" fill="none" stroke="#5c3d22" stroke-width="8"/><circle cx="40" cy="-16" r="19" fill="none" stroke="#5c3d22" stroke-width="8"/><path d="M-92-60H86V-42H-92Z" fill="#fbf6ea" stroke="#d8cdb4" stroke-width="3"/>')}${at(60, 260, tree(), 0.8)}${person("monk", 716, 390, 1.06, { left: [-40, -96, -22, -88], holds: '<path d="M-30-104H22V-70H-30Z" fill="#f6e7c1" stroke="#b59a5a" stroke-width="3"/>' })}${label(560, 280, "Säulen aus Italien", "#fffdf6", INK, 36)}`,
};
/** One monument, two people who see it differently. */
export const monument: Picture = {
	label: "Ein steinernes Denkmal eines Kaisers; links schaut ein Mädchen neugierig hinauf, rechts steht ein Sachse mit finsterem Gesicht und denkt an ein brennendes Dorf",
	art: `${outdoor("#a9d6ec", "#eef3e2", "#b5cc84", "#9cbf70")}${at(360, 386, '<path d="M-96 0H96V-22H-96ZM-80-22H80V-104H-80Z" fill="#b9ae96"/><path d="M-60-40H60V-86H-60Z" fill="#cfc6b2"/>')}<g filter="grayscale(1) brightness(1.15)">${at(360, 284, stoneRuler("charles"), 1.08)}</g>${at(360, 324, text("KARL", 40, "#4a4436"))}${person("frida", 170, 390, 1.12, { right: [44, -122, 62, -156], mood: "talk" })}${person("goth", 560, 390, 1.1, { mood: "angry" })}<path d="M610 40H780V164H610Z" fill="#fff" stroke="#8a94a0" stroke-width="5"/><circle cx="602" cy="188" r="9" fill="#fff" stroke="#8a94a0" stroke-width="4"/>${at(660, 148, '<path d="M-36 0V-30H36V0Z" fill="#d9c090"/><path d="M-46-28L-28-62H28L46-28Z" fill="#a8864a"/>')}${at(664, 146, fire, 0.9)}${at(738, 150, fire, 0.8)}`,
};
