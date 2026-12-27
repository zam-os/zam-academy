// Greece: the land and its cities, games and theatre, temples, and who may decide.
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes } from "./maps";
import { at, move, type Picture, since, when } from "./picture";
import { cloud, outdoor, sun, text, tick, tree } from "./props";
import { orientBase, orientOn, person, sea } from "./research";
import { amphora, coin, column, many, pot, temple, trireme, wreath } from "./things";

/* ---------- the land and its cities ---------- */
const gr = placed("rome", -1369, -1125, 4);
const SOIL = "#efe4c8";
const greekLand = (): string => `<rect width="800" height="400" fill="${sea}"/>${gr.put(land(shapes("rome", "countries"), SOIL, SOIL, 0.6))}`;
const dot = (lon: number, lat: number, colour = RED, r = 9): string => at(...gr.on(lon, lat), `<circle r="${r}" fill="${colour}" stroke="#fff" stroke-width="3"/>`);
/** A name at the edge with a line to its place. */
const pin = ([px, py]: [number, number], x: number, y: number, name: string, colour = INK, size = 36): string =>
	`<path d="M${x} ${y}L${px} ${py}" stroke="${INK}" stroke-width="3"/>${at(px, py, `<circle r="9" fill="${RED}" stroke="#fff" stroke-width="3"/>`)}${label(x, y, name, "#fffdf6", colour, size)}`;
const ridge = '<path d="M-22 12L-6-14 4 2 12-10 26 12Z" fill="#a8845a"/><path d="M-6-14L-12-4-4-2 2-2Z" fill="#fffdf6"/>';
const RIDGES: [number, number][] = [[21.2, 39.6], [21.6, 38.9], [22.3, 38.6], [22.2, 40.1], [22.3, 37.9], [22.3, 37.0], [21.9, 37.5], [23.6, 41.2], [20.6, 40.4], [24.9, 41.5], [28.6, 38.4], [29.2, 37.4], [28.8, 39.6], [24.9, 35.3]];
/** The map: mountains part the land, the sea joins it. */
export const greekMap: Picture = {
	label: "Karte von Griechenland: viele Berge, viele Buchten und Inseln, dazwischen die Städte Athen, Sparta, Korinth und Theben",
	art: `${greekLand()}${RIDGES.map(([lon, lat]) => at(...gr.on(lon, lat), ridge, 1.15)).join("")}
	${when("0 meer", `${[[23.73, 37.98], [22.43, 37.07], [22.88, 37.91], [23.32, 38.32]].map(([lon, lat]) => dot(lon, lat)).join("")}`)}
	${when("staedte", `${pin(gr.on(22.43, 37.07), 120, 300, "Sparta")}${pin(gr.on(22.88, 37.91), 120, 214, "Korinth")}${pin(gr.on(23.32, 38.32), 610, 120, "Theben")}${pin(gr.on(23.73, 37.98), 620, 206, "Athen", RED, 42)}`)}
	${when("meer", `<g fill="none" stroke="${BLUE}" stroke-width="6" stroke-dasharray="4 13" stroke-linecap="round"><path d="M${gr.on(23.6, 37.8).join(" ")}C420 270 480 250 ${gr.on(27.0, 37.6).join(" ")}"/><path d="M${gr.on(23.9, 37.5).join(" ")}C410 320 440 350 ${gr.on(25.1, 35.6).join(" ")}"/><path d="M${gr.on(24.2, 38.1).join(" ")}C440 160 500 90 ${gr.on(26.3, 40.0).join(" ")}"/></g>`)}
	${when("meer name", `<path d="M640 330L${gr.on(25.05, 38.75).join(" ")}" stroke="${BLUE}" stroke-width="4"/>${label(640, 330, "Ägäis", "#fffdf6", BLUE, 42)}`)}`,
};
const house = (x: number, y: number, s = 1): string => at(x, y, '<path d="M-26 0V-34H26V0Z" fill="#fbf6ea"/><path d="M-32-34L0-52 32-34Z" fill="#c8693c"/><path d="M-6 0V-20H8V0Z" fill="#7a5236"/>', s);
/** A city with everything that belongs to it. */
export const polis: Picture = {
	label: "Eine griechische Stadt: Tempel auf einem Burgberg, darunter ein Marktplatz mit Säulenhalle, Häuser, Felder mit Ölbäumen, ein Soldat mit Schild und ein Hafen mit Schiff",
	art: `<rect width="800" height="400" fill="#a9d6ec"/>${sun(730, 52, 26)}<path d="M0 190L110 110 210 176 330 90 460 178 580 116 700 176 800 130V260H0Z" fill="#c3b48c"/><path d="M0 214C220 190 520 226 800 200V400H0Z" fill="#c9c47e"/>
	<path d="M60 262L104 150 150 128H280L318 156 366 262Z" fill="#b9a26f"/><path d="M104 150L150 128H280L318 156 300 162H120Z" fill="#cdb884"/>${at(212, 132, temple(), 0.8)}
	<path d="M360 236H560V300H360Z" fill="#e3d3a4"/><path d="M368 238H552V184H368Z" fill="#fbf6ea"/><path d="M360 184H560V170H360Z" fill="#c8693c"/>${many(7, (i) => `<path d="M${380 + i * 27} 238V186" stroke="#d8cdb4" stroke-width="9"/>`)}${person("citizen", 412, 296, 0.5)}${person("metic", 462, 298, 0.5)}${at(516, 298, `<path d="M-30 0V-26H30V0Z" fill="#a8693c"/><path d="M-36-60H36L30-42H-30Z" fill="${RED}"/><path d="M-30 0V-44M30 0V-44" stroke="#7a5236" stroke-width="5"/>`)}${at(504, 272, pot, 0.36)}${at(528, 272, pot, 0.32)}
	${[[120, 296, 1], [194, 304, 1.05], [272, 296, 0.95], [330, 316, 0.9]].map(([x, y, s]) => house(x, y, s)).join("")}
	<path d="M590 214L800 204V292L600 300Z" fill="#b5b05a"/><path d="M600 236L800 226M602 258L800 248M604 280L800 270" stroke="#97923f" stroke-width="5"/>${[[640, 252], [704, 246], [768, 256]].map(([x, y]) => at(x, y, tree("#7f9657", 0.42))).join("")}
	<path d="M360 400C400 330 560 318 800 324V400Z" fill="#4f9fd0"/><path d="M430 392q20-10 40 0t40 0 40 0" stroke="#bfe1f0" stroke-width="5" fill="none"/>${at(660, 372, trireme("#8a4a2a", "#f1e6cc"), 0.62)}${person("hoplite", 70, 392, 0.62, { right: [40, -96, 34, -80], holds: '<circle cx="34" cy="-76" r="30" fill="#d8a848" stroke="#8f241d" stroke-width="6"/>' })}
	${([["burg", 212, 34, "Akropolis"], ["markt", 462, 140, "Agora"], ["land", 692, 180, "Umland"], ["hafen", 640, 374, "Hafen"], ["heer", 176, 370, "eigenes Heer"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 37))).join("")}`,
};

/* ---------- colonies ---------- */
const co = placed("rome", -160, -293, 1.55);
export const TOWNS: [id: string, name: string, now: string, lon: number, lat: number, x: number, y: number][] = [
	["1", "Massalia", "Marseille", 5.37, 43.3, 118, 40],
	["2", "Neapolis", "Neapel", 14.25, 40.85, 336, 40],
	["3", "Syrakus", "Syrakus", 15.29, 37.07, 210, 330],
	["4", "Byzantion", "Istanbul", 28.98, 41.0, 640, 40],
];
export const colonies: Picture = {
	label: "Karte des Mittelmeers: Von Griechenland führen Schiffswege nach Marseille, Neapel, Syrakus und Istanbul",
	art: `<rect width="800" height="400" fill="${sea}"/>${co.put(land(shapes("rome", "countries"), SOIL, SOIL, 0.6))}
	${at(...co.on(22.6, 38.4), `<ellipse rx="44" ry="50" fill="#2f5fa8" opacity=".28"/>`)}${label(560, 330, "Griechenland", "#fffdf6", BLUE, 36)}<path d="M500 312L${co.on(22.8, 37.6).join(" ")}" stroke="${INK}" stroke-width="3"/>
	${TOWNS.map(([, , , lon, lat]) => at(...co.on(lon, lat), `<circle r="8" fill="#8a94a0" stroke="#fff" stroke-width="3"/>`)).join("")}
	${TOWNS.map(([id, , now, lon, lat, x, y], i) => {
		const [px, py] = co.on(lon, lat);
		const [gx, gy] = co.on(21.2, 37.4);
		const [cx, cy] = [[330, 330], [330, 240], [360, 300], [470, 210]][i];
		const from = i === 3 ? co.on(24.2, 38.0) : [gx, gy];
		return when(`${id} 5`, `<path d="M${from.join(" ")}Q${cx} ${cy} ${px} ${py}" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="14 9"/><path d="M${x} ${y}L${px} ${py}" stroke="${INK}" stroke-width="3"/>${at(px, py, `<circle r="11" fill="${RED}" stroke="#fff" stroke-width="4"/>`)}${label(x, y, now, "#fffdf6", RED, 37)}`);
	}).join("")}${at(700, 210, trireme("#8a4a2a", "#f1e6cc"), 0.5)}`,
};
/** Then and now, side by side. */
export const leaving: Picture = {
	label: "Links steigen Griechen mit Krügen und Säcken auf ein Schiff, rechts steht eine Familie von heute mit Koffern an einem Bahnsteig",
	art: `<path d="M0 0H396V400H0Z" fill="#a9d6ec"/><path d="M0 250H396V400H0Z" fill="#4f9fd0"/><path d="M0 320C80 300 130 330 170 400H0Z" fill="#d8c48a"/>${at(268, 316, trireme("#8a4a2a", "#f1e6cc"), 1.05)}${person("citizen", 60, 384, 0.86, { right: [44, -100, 40, -72] })}${at(112, 390, amphora(), 0.62)}${person("athenian", 150, 392, 0.8, { left: [-36, -92, -10, -84] })}
	<path d="M404 0H800V400H404Z" fill="#e6edf2"/><path d="M404 330H800V400H404Z" fill="#a9a59c"/><path d="M404 318H800V332H404Z" fill="#e8d25a"/>${at(700, 300, '<path d="M-130 0V-150C-130-172-110-180-90-180H110V0Z" fill="#c8413a"/><path d="M-104-146H-40V-94H-104ZM-20-146H44V-94H-20ZM64-146H110V-94H64Z" fill="#cfe4f0"/><path d="M-130-70H110V-54H-130Z" fill="#fffdf6"/>')}${person("worker", 470, 390, 0.92, { right: [44, -96, 46, -64] })}${person("nurse", 560, 390, 0.9, { left: [-40, -96, -44, -64] })}${person("pupil", 640, 390, 0.66)}${at(518, 392, '<path d="M-24 0V-52H24V0Z" fill="#3f6a9a"/><path d="M-10-52V-72H10V-52" stroke="#2a2430" stroke-width="5" fill="none"/><path d="M-24-26H24" stroke="#2a4a70" stroke-width="4"/>')}
	${label(198, 44, "damals", "#fffdf6", BROWN, 44)}${label(602, 44, "heute", "#fffdf6", BLUE, 44)}`,
};

/* ---------- games and theatre ---------- */
export const games: Picture = {
	label: "Olympia: Läufer auf einer Sandbahn, dahinter ein Tempel mit Götterbild, ein Kampfrichter mit einem Kranz, außerhalb des Zauns eine Frau",
	art: `${outdoor("#a9d6ec", "#f3efda", "#b9c47e", "#d9c48c")}${sun(60, 54, 24)}${[60, 690, 760].map((x) => at(x, 214, tree("#7f9657", 0.62))).join("")}${at(330, 218, temple(), 1.55)}${at(330, 210, '<path d="M-14 0V-44H14V0Z" fill="#e0a92e"/><circle cy="-54" r="11" fill="#e0a92e"/><path d="M-26-40L-14-34M14-34L26-52" stroke="#e0a92e" stroke-width="6" stroke-linecap="round"/>', 0.9)}
	<path d="M0 296H640L690 400H0Z" fill="#e6d29c"/><path d="M0 330H656M0 364H674" stroke="#fffdf6" stroke-width="5"/>
	${person("athlete", 150, 372, 0.92, { left: [-40, -112, -20, -138], right: [44, -96, 50, -120], glance: 3 })}${person("athlete", 262, 380, 0.92, { left: [-44, -100, -46, -124], right: [40, -96, 30, -122], glance: 3 })}
	${person("speaker", 520, 376, 0.98, { left: [-46, -112, -58, -140] })}${at(462, 238, wreath(30))}
	<path d="M700 400L640 262M640 262H800" stroke="#8a5a2b" stroke-width="7"/>${many(5, (i) => `<path d="M${652 + i * 34} ${264}V310" stroke="#8a5a2b" stroke-width="7"/>`)}${person("athenian", 748, 392, 0.86, { mood: "worried" })}
	${([["tempel", 330, 34, "für Zeus"], ["lauf", 104, 148, "Wettlauf"], ["kranz", 650, 130, "Olivenkranz"], ["zaun", 672, 374, "kein Zutritt"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", id === "zaun" ? RED : INK, 37))).join("")}`,
};
const mask = (smile: boolean, colour: string): string =>
	`<path d="M-46-46C-20-56 20-56 46-46 54 16 24 56 0 56S-54 16-46-46Z" fill="${colour}" stroke="#8f6a3a" stroke-width="4"/><path d="M-30-22q12-${smile ? 14 : -10} 24 0M6-22q12-${smile ? 14 : -10} 24 0" stroke="#2a2430" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${smile ? "M-24 14Q0 46 24 14 0 26-24 14Z" : "M-22 34Q0 4 22 34 0 22-22 34Z"}" fill="#2a2430"/>`;
export const theatre: Picture = {
	label: "Ein halbrundes Freilichttheater am Hang mit vielen Zuschauern, unten zwei Schauspieler mit großen Masken",
	art: `<rect width="800" height="400" fill="#a9d6ec"/><path d="M0 150C200 60 600 60 800 150V400H0Z" fill="#a9b86a"/>${many(5, (i) => `<path d="M${90 + i * 46} ${330 - i * 4}C${100 + i * 46} ${70 + i * 44} ${700 - i * 46} ${70 + i * 44} ${710 - i * 46} ${330 - i * 4}" fill="none" stroke="${i % 2 ? "#e6dcc4" : "#cfc4a6"}" stroke-width="30"/>`)}
	${many(4, (r) => many(13 - r * 2, (i) => { const n = 13 - r * 2; const t = Math.PI * (0.12 + (0.76 * i) / (n - 1)); const rx = 300 - r * 46; const ry = 196 - r * 40; return `<circle cx="${(400 - Math.cos(t) * rx).toFixed(0)}" cy="${(330 - Math.sin(t) * ry).toFixed(0)}" r="9" fill="${["#b8332a", "#2f5fa8", "#8a5a2b", "#5a7a30"][(i + r) % 4]}"/>`; }))}
	<ellipse cx="400" cy="372" rx="200" ry="52" fill="#e3d3a4"/>${person("citizen", 330, 388, 0.82, { right: [46, -112, 56, -130] })}${person("speaker", 470, 388, 0.82, { left: [-46, -112, -56, -130] })}${at(330, 254, mask(true, "#f1d58a"), 0.72)}${at(470, 254, mask(false, "#cfdce6"), 0.72)}${label(150, 40, "Masken und Chor", "#fffdf6", INK, 35)}`,
};

/* ---------- temples and statues ---------- */
const FLESH = ["#dcd5c4", "#c4bba6"];
/** Stiff with both feet planted, or at ease with one free leg. */
const sculpture = (easy: boolean): string => {
	const [s, d] = FLESH;
	const limb = (path: string, w: number, c = s) => `<path d="${path}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
	const base = '<path d="M-86 0V-24H86V0Z" fill="#b9ae96"/><path d="M-76-24H76V-34H-76Z" fill="#cfc4b0"/>';
	const face = '<path d="M-8-3h1M8-3h1" stroke="#8f866f" stroke-width="5" stroke-linecap="round"/><path d="M0-1V7M-6 14Q0 17 6 14" stroke="#a89e86" stroke-width="3.500" fill="none"/>';
	return easy
		? `${base}${limb("M-16-150L-20-94-18-42", 30)}${limb("M18-148L36-96 24-44", 27, d)}<path d="M-34-40H-4M12-42L40-40" stroke="${s}" stroke-width="12" stroke-linecap="round"/><path d="M-40-256L36-268 30-196 34-150-34-156-28-200Z" fill="${s}"/><path d="M-8-250Q0-236 10-254M-4-222V-176" stroke="${d}" stroke-width="4" fill="none"/>${limb("M-42-250L-58-206-40-166", 20)}${limb("M38-262L70-232 84-274", 20)}<path d="M-38-170C-10-150 20-150 38-166L42-122C16-108-14-112-40-126Z" fill="#cdbf9e"/><path d="M-20-150L-14-118M6-148L8-114M26-152L30-120" stroke="#b3a37f" stroke-width="4"/>${at(-2, -294, `<ellipse rx="22" ry="27" fill="${s}"/><path d="M-24-4C-28-36 28-38 24-4 14-18-14-18-24-4Z" fill="${d}"/>${face}`, 1, -6)}`
		: `${base}${limb("M-16-150V-42", 28)}${limb("M16-150V-42", 28)}<path d="M-30-40H-6M8-40H32" stroke="${s}" stroke-width="12" stroke-linecap="round"/><path d="M-42-262H42L28-200 32-148H-32L-28-200Z" fill="${s}"/><path d="M-16-250H16M0-240V-176" stroke="${d}" stroke-width="4"/>${limb("M-44-252V-158", 19)}${limb("M44-252V-158", 19)}<path d="M-34-166H34V-124H-34Z" fill="#cdbf9e"/><path d="M-14-162V-128M12-162V-128" stroke="#b3a37f" stroke-width="4"/>${at(0, -294, `<ellipse rx="22" ry="27" fill="${s}"/><path d="M-30 26C-34-40 34-40 30 26H20V-8C10-18-10-18-20-8V26Z" fill="${d}"/>${face}`)}`;
};
/** Look h0/h1: the statue; c0/c1/c2: the column. */
export const gallery: Picture = {
	label: "Ein Museumssaal: links die Statue eines jungen Mannes auf einem Sockel, rechts eine einzelne Säule",
	art: `<rect width="800" height="400" fill="#e9dfca"/><path d="M0 340H800V400H0Z" fill="#b99a6e"/><path d="M60 0V300H380V0ZM440 0V300H760V0Z" fill="#f3ecdb"/>${when("h0", at(220, 372, sculpture(false), 1.04))}${when("h1", at(220, 372, sculpture(true), 1.04))}
	${when("c0", at(600, 372, column("doric", 300)))}${when("c1", at(600, 372, column("ionic", 300)))}${when("c2", at(600, 372, column("corinthian", 300)))}
	${when("namen", `${label(200, 34, "Kontrapost", "#fffdf6", BLUE, 40)}${label(600, 34, "ionisch", "#fffdf6", BLUE, 40)}`)}`,
};
const facade = (painted: boolean): string => {
	const [body, tri, met, roof] = painted ? ["#f6ead0", "#2f5fa8", "#c8413a", "#d8a02e"] : ["#fbf6ea", "#e6dcc4", "#efe6d2", "#efe6d2"];
	return `<path d="M-250 0H250V-16H-250ZM-236-16H236V-32H-236ZM-222-32H222V-46H-222Z" fill="#dccfae"/>${many(8, (i) => `<path d="M${-216 + i * 57} -46L${-210 + i * 57}-176H${-183 + i * 57}L${-177 + i * 57}-46Z" fill="${body}" stroke="#d2c5a2" stroke-width="3"/><path d="M${-216 + i * 57}-176H${-176 + i * 57}V-188H${-216 + i * 57}Z" fill="${painted ? "#c8413a" : "#efe6d2"}"/>`)}<path d="M-226-188H226V-204H-226Z" fill="${body}"/><path d="M-226-204H226V-228H-226Z" fill="${met}"/>${many(15, (i) => `<path d="M${-224 + i * 31.4}-204V-228H${-212 + i * 31.4}V-204Z" fill="${tri}"/>`)}<path d="M-240-228H240L0-296Z" fill="${roof}"/><path d="M-196-234H196L0-286Z" fill="${painted ? "#2f5fa8" : "#e0d6bc"}"/><path d="M-20-234V-262H20V-234ZM-80-234V-248H-50V-234ZM50-234V-248H80V-234Z" fill="${painted ? "#f1d58a" : "#fbf6ea"}"/>`;
};
/** Look f0: as we know it; f1: as it may have looked. */
export const parthenon: Picture = {
	label: "Der Parthenon in Athen, ein großer Tempel mit acht Säulen an der Vorderseite, einmal hell und einmal bunt bemalt",
	art: `<rect width="800" height="400" fill="#a9d6ec"/>${sun(70, 54, 26)}<path d="M0 340L120 320H690L800 344V400H0Z" fill="#c9b27a"/>${at(400, 346, `${when("f0", facade(false))}${when("f1", facade(true))}`, 1.08)}${when("f1", label(650, 372, "bunt!", "#fffdf6", RED, 40))}${when("f0", label(610, 372, "447–432 v. Chr.", "#fffdf6", INK, 38))}`,
};

/* ---------- who rules ---------- */
const throne = '<path d="M-44 0V-150H44V0Z" fill="#a8703c"/><path d="M-52-44H52V0H-52Z" fill="#8a5a32"/>';
const steps = (x: number, w: number): string => `<path d="M${x - w} 330V292H${x + w}V330Z" fill="#cfc4a6"/><path d="M${x - w - 24} 330H${x + w + 24}V348H${x - w - 24}Z" fill="#b9ae96"/>`;
const spear = (x: number): string => `<path d="M${x}-6V-196" stroke="#7a5236" stroke-width="6"/><path d="M${x}-214L${x - 8}-190H${x + 8}Z" fill="#8a94a0"/>`;
const people = (hands: boolean): string =>
	(["citizen", "speaker", "citizen", hands ? "speaker" : "metic", "citizen"] as const).map((who, i) => person(who, 440 + i * 76, i % 2 ? 376 : 390, 0.78, hands ? { right: [48, -130, 36, -168] } : {})).join("");
/** Look r0 king, r1 nobles, r2 tyrant, r3 the citizens. */
export const rule: Picture = {
	label: "Links ein Podest, auf dem steht, wer herrscht; rechts stehen Bürger",
	art: `${outdoor("#a9d6ec", "#f3efda", "#cfc48a", "#c9b27a")}
	${when("r0", `${steps(190, 120)}${at(170, 292, throne, 0.9)}${person("basileus", 170, 292, 1.02, { seated: true })}${person("basileus", 262, 292, 0.62)}${people(false)}`)}
	${when("r1", `${steps(190, 150)}${[84, 154, 226, 296].map((x, i) => person(i % 2 ? "speaker" : "citizen", x, 292, 0.82)).join("")}${people(false)}`)}
	${when("r2", `${steps(190, 120)}${person("persian", 190, 292, 1.04, { mood: "angry", right: [50, -110, 58, -140] })}${person("hoplite", 92, 348, 0.92, { left: [-40, -98, -36, -88], holds: spear(-36) })}${person("hoplite", 304, 348, 0.92, { right: [40, -98, 36, -88], holds: spear(36) })}${people(false)}`)}
	${when("r3", `${steps(190, 120)}${person("speaker", 190, 292, 1, { mood: "talk", right: [48, -120, 60, -146] })}${people(true)}${person("citizen", 366, 390, 0.78, { right: [48, -130, 36, -168] })}`)}
	${(["Monarchie", "Aristokratie", "Tyrannis", "Demokratie"] as const).map((name, i) => when(`n${i}`, label(560, 44, name, "#fffdf6", BLUE, 44))).join("")}`,
};
const hill = '<path d="M0 400V220C80 190 200 176 330 196 420 210 470 262 520 400Z" fill="#cdb884"/>';
/** Athens step by step: 0 king, 1 nobles, 2 Solon, 3 tyrant, 4 Cleisthenes. */
export const athensWay: Picture = {
	label: "Ein Hügel in Athen: Oben steht, wer herrscht, unten steht ein Bauer; von Bild zu Bild ändert sich, wer oben steht",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${at(660, 70, cloud(), 0.8)}<path d="M0 260C300 240 560 290 800 262V400H0Z" fill="#d9cc8c"/>${hill}${at(90, 206, temple(), 0.72)}
	${when("0", `${person("basileus", 270, 216, 0.92)}`)}
	${when("1", `${[208, 276, 344].map((x, i) => person(i % 2 ? "speaker" : "citizen", x, 214, 0.82)).join("")}`)}
	${when("2", `${person("speaker", 250, 214, 0.92, { mood: "talk", right: [48, -108, 58, -120], holds: '<path d="M40-150H92V-84H40Z" fill="#e8dfc8" stroke="#8a7a5a" stroke-width="4"/><path d="M50-134H82M50-118H82M50-102H74" stroke="#6b5f4c" stroke-width="4"/>' })}`)}
	${when("3", `${person("persian", 270, 214, 0.92, { mood: "angry" })}${person("hoplite", 200, 230, 0.74, { left: [-40, -98, -36, -88], holds: spear(-36) })}${person("hoplite", 344, 230, 0.74, { right: [40, -98, 36, -88], holds: spear(36) })}`)}
	${when("4", `${[190, 250, 310, 370].map((x, i) => person((["citizen", "speaker", "citizen", "speaker"] as const)[i], x, 216 + (i === 3 ? 16 : 0), 0.7, { right: [48, -130, 36, -168] })).join("")}`)}
	${move("0:620,384 1:690,384 2:600,384 3:620,384 4:540,384", `${when("0 3", person("citizen", 0, 0, 0.92))}${when("1", `${person("slave", 0, 0, 0.92, { mood: "worried", left: [-20, -84, 6, -74], right: [20, -84, 10, -74] })}<path d="M-6-66C-60-50-80-40-110-60" stroke="#5b6472" stroke-width="8" stroke-dasharray="12 7" fill="none"/>`)}${when("2", `${person("citizen", 0, 0, 0.92, { right: [48, -130, 40, -160], left: [-48, -130, -40, -160] })}<path d="M60-14C74-26 92-8 106-18M-60-14C-76-26-90-8-104-18" stroke="#5b6472" stroke-width="8" stroke-dasharray="12 7" fill="none"/>`)}${when("4", `${person("citizen", 0, 0, 0.92, { right: [48, -130, 36, -168] })}${person("speaker", 90, 0, 0.92, { right: [48, -130, 36, -168] })}${person("citizen", 176, 0, 0.92, { right: [48, -130, 36, -168] })}`)}`)}
	${(["Königtum", "Adel herrscht", "Solon: 594 v. Chr.", "Tyrannis", "Rat der 500"] as const).map((name, i) => when(String(i), label(590, 150, name, "#fffdf6", [BLUE, BLUE, GREEN, RED, GREEN][i], 40))).join("")}`,
};

/* ---------- the Persian wars ---------- */
const EMPIRE: [number, number][] = [[26.3, 40.4], [29, 41.3], [36, 42.2], [41.5, 41.6], [47, 42], [50, 40], [49, 37.5], [54, 37], [56, 42], [66, 43], [72, 40], [73, 34], [70, 26], [62, 24.5], [56, 26], [50, 29.5], [47, 30], [40, 31.5], [35.5, 28.5], [33.5, 23.5], [30, 23.5], [24, 31], [30, 32], [34, 31.6], [36, 36], [30, 35.8], [26.5, 37]];
export const persianWars: Picture = {
	label: "Zuerst eine Karte des riesigen Perserreichs neben dem kleinen Griechenland, dann die Ägäis mit den Orten Marathon und Salamis",
	art: `${when("0", `${orientBase()}<clipPath id="pw-land"><path d="M${EMPIRE.map(([lon, lat]) => orientOn(lon, lat).join(" ")).join("L")}Z"/></clipPath><g clip-path="url(#pw-land)">${orientBase("#c9a0d8")}</g>${label(470, 200, "Perserreich", "#fffdf6", "#6a3f9a", 48)}${at(...orientOn(22.5, 38.6), '<circle r="18" fill="none" stroke="#2f5fa8" stroke-width="7"/>')}${label(190, 60, "Griechenland", "#fffdf6", BLUE, 38)}<path d="M250 82L${orientOn(22, 40).join(" ")}" stroke="${INK}" stroke-width="4"/>`)}
	${since(1, greekLand())}
	${when("1", `<path d="M${gr.on(27.6, 38.2).join(" ")}C520 190 450 160 ${gr.on(24.2, 38.15).join(" ")}" fill="none" stroke="#6a3f9a" stroke-width="10" stroke-linecap="round"/><path d="M412 178L388 192 412 212" fill="none" stroke="#6a3f9a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${pin(gr.on(23.98, 38.12), 190, 130, "Marathon 490", RED, 40)}${person("hoplite", 90, 386, 0.96, { right: [40, -96, 34, -80], holds: '<circle cx="34" cy="-76" r="34" fill="#d8a848" stroke="#8f241d" stroke-width="7"/>' })}${label(640, 90, "Perser", "#fffdf6", "#6a3f9a", 40)}`)}
	${when("2", `<path d="M${gr.on(26.2, 40.3).join(" ")}C430 60 330 60 ${gr.on(22.7, 39.6).join(" ")}S360 200 ${gr.on(23.55, 38.35).join(" ")}" fill="none" stroke="#6a3f9a" stroke-width="10" stroke-linecap="round"/><path d="M${gr.on(26.6, 39.0).join(" ")}C500 230 430 240 ${gr.on(23.8, 37.7).join(" ")}" fill="none" stroke="#6a3f9a" stroke-width="10" stroke-dasharray="18 14" stroke-linecap="round"/>${pin(gr.on(23.5, 37.95), 150, 150, "Salamis 480", RED, 40)}${at(150, 366, trireme("#8a4a2a", "#f1e6cc"), 0.78)}${label(650, 110, "Heer und Flotte", "#fffdf6", "#6a3f9a", 35)}`)}
	${when("3", `${[[23.7, 37.9], [25.3, 37.4], [27.2, 37.8], [26.4, 39.2], [24.6, 40.7], [27.0, 40.6], [25.6, 38.4], [28.2, 36.4]].map(([lon, lat]) => dot(lon, lat, BLUE, 11)).join("")}${pin(gr.on(23.73, 37.98), 180, 130, "Athen", RED, 44)}${label(640, 60, "Seebund", "#fffdf6", BLUE, 44)}${at(560, 330, trireme("#8a4a2a", "#f1e6cc"), 0.7)}`)}`,
};
/** Who fought: an armoured man on land, poor men at the oars. */
export const fighters: Picture = {
	label: "Links ein Fußsoldat mit Helm, Panzer und Schild, rechts ein Kriegsschiff, in dem man die Ruderer sieht",
	art: `<path d="M0 0H330V400H0Z" fill="#e9dcae"/><path d="M0 330H330V400H0Z" fill="#c9b27a"/>${person("hoplite", 160, 384, 1.35, { right: [44, -96, 40, -78], left: [-42, -98, -40, -88], holds: `${spear(-40)}<circle cx="40" cy="-72" r="38" fill="#d8a848" stroke="#8f241d" stroke-width="7"/>` })}${at(284, 366, coin("owl"), 0.62)}${at(284, 330, coin("owl"), 0.62)}
	<path d="M338 0H800V400H338Z" fill="#bfe0f0"/><path d="M338 300H800V400H338Z" fill="#4f9fd0"/><path d="M360 196H760C770 170 790 160 796 150V240C780 290 740 316 690 320H420C380 314 366 280 360 196Z" fill="#8a4a2a"/><path d="M380 206H742V286H392Z" fill="#c98a55"/>${many(6, (i) => at(418 + i * 58, 326, figure(i % 2 ? "plebeian" : "slave", { seated: true, right: [30, -96, 34, -80] }), 0.6))}${many(6, (i) => `<path d="M${436 + i * 58} 276L${402 + i * 58} 380" stroke="#e6cfa0" stroke-width="8" stroke-linecap="round"/>`)}<path d="M366 214C346 226 346 248 370 260" stroke="#d8a848" stroke-width="12" fill="none"/>
	${label(165, 40, "Hoplit", "#fffdf6", RED, 44)}${label(570, 40, "Ruderer", "#fffdf6", BLUE, 44)}`,
};
/** Lots and pay: an office for everybody. */
export const lots: Picture = {
	label: "Eine Steintafel mit Schlitzen voller Namenstäfelchen, daneben ein Beamter, der einem Bürger zwei Münzen gibt",
	art: `<rect width="800" height="400" fill="#f1e6cc"/><path d="M0 336H800V400H0Z" fill="#c9b27a"/>${at(210, 352, `<path d="M-120 0V-270H120V0Z" fill="#cfc8b8" stroke="#a89e86" stroke-width="6"/><path d="M-136 0H136V20H-136Z" fill="#b9ae96"/>${many(24, (i) => `<path d="M${-92 + (i % 4) * 50}-${238 - Math.floor(i / 4) * 34}h36" stroke="${i === 9 ? RED : "#8a5a2b"}" stroke-width="13"/>`)}<path d="M136-260V-60" stroke="#8a94a0" stroke-width="12"/><circle cx="136" cy="-40" r="13" fill="#fffdf6" stroke="#8a94a0" stroke-width="4"/>`)}
	${person("speaker", 480, 384, 1.05, { right: [48, -100, 70, -96] })}${person("plebeian", 670, 384, 1.05, { left: [-48, -100, -66, -88] })}${at(570, 268, coin("owl"), 0.62)}${at(606, 262, coin("owl"), 0.62)}${label(210, 44, "Los", "#fffdf6", BLUE, 46)}${label(590, 130, "Tagegeld", "#fffdf6", GREEN, 44)}`,
};

/* ---------- the assembly ---------- */
const CROWD: [who: Who, x: number, y: number, scale: number, group: "kind" | "frau" | "unfrei" | "fremd" | "ja"][] = [
	["citizen", 250, 300, 0.7, "ja"],
	["athenian", 330, 296, 0.7, "frau"],
	["slave", 410, 300, 0.7, "unfrei"],
	["speaker", 490, 296, 0.7, "ja"],
	["athenian", 570, 300, 0.7, "frau"],
	["metic", 650, 298, 0.7, "fremd"],
	["citizen", 206, 388, 0.42, "kind"],
	["athenian", 290, 390, 0.76, "frau"],
	["citizen", 374, 388, 0.76, "ja"],
	["slave", 456, 390, 0.76, "unfrei"],
	["athenian", 536, 388, 0.42, "kind"],
	["athenian", 612, 390, 0.76, "frau"],
	["slave", 696, 388, 0.76, "unfrei"],
	["metic", 760, 390, 0.7, "fremd"],
];
const gone = { kind: 1, frau: 2, unfrei: 3, fremd: 3, ja: 9 };
export const assembly: Picture = {
	label: "Ein Hügel in Athen, darüber ein Tempel, auf dem Felsen ein Redner; davor Männer, Frauen, Kinder, Sklaven und Zugezogene",
	art: `${outdoor("#8fcbe6", "#f3efda", "#cfc48a", "#c9b27a")}${at(640, 160, '<path d="M-110 0H110V-14H-110ZM-100-74H100V-88H-100ZM-108-88L0-132 108-88Z" fill="#fbf6ea"/><path d="M-90-14V-74M-60-14V-74M-30-14V-74M0-14V-74M30-14V-74M60-14V-74M90-14V-74" stroke="#fbf6ea" stroke-width="13"/><path d="M-110 0H110V24L130 60H-130L-110 24Z" fill="#b9a878"/>')}<path d="M20 400V262H60V230H156V262H190V400Z" fill="#b9ae96"/><path d="M60 262H156" stroke="#968a72" stroke-width="5"/>${person("speaker", 104, 232, 0.86, { mood: "talk", right: [48, -120, 60, -150] })}
	${CROWD.map(([who, x, y, scale, group], i) => {
		const until = gone[group];
		const looks = (from: number, to: number) => Array.from({ length: to - from }, (_, k) => from + k).join(" ");
		const raised: Pose = i % 2 ? { left: [-48, -130, -36, -170] } : { right: [48, -130, 36, -170] };
		if (group === "ja") return `${when("0 1 2 3", person(who, x, y, scale))}${when("4", person(who, x, y, scale, raised))}`;
		return `${when(looks(0, until), person(who, x, y, scale))}${when(looks(until, 5), `<g opacity=".28">${person(who, x, y, scale, { mood: "worried" })}</g>`)}`;
	}).join("")}`,
};
/** Shards with names, scratched in. */
export const shards: Picture = {
	label: "Tonscherben mit eingeritzten Namen neben einer Urne; ein Politiker verlässt mit einem Bündel die Stadt",
	art: `${outdoor("#8fcbe6", "#f3efda", "#cfc48a", "#c9b27a")}${at(190, 340, '<path d="M-70 0C-110-70-86-130-46-146V-172H46V-146C86-130 110-70 70 0Z" fill="#b5563a"/><path d="M-84-90H84M-88-70H88" stroke="#2a2430" stroke-width="7"/><ellipse cy="-172" rx="46" ry="12" fill="#5c2a1c"/>')}
	${[[356, 276, "ΘΕΜΙΣ", -8], [500, 316, "ΚΙΜΩΝ", 6], [390, 360, "ΑΡΙΣ", 4]].map(([x, y, name, turn]) => at(Number(x), Number(y), `<path d="M-70-24L-30-40 40-34 74-6 50 24-24 30-66 14Z" fill="#c8693c" stroke="#8f3f28" stroke-width="4"/>${text(String(name), 35, "#fff6df")}`, 1, Number(turn))).join("")}
	${person("speaker", 650, 372, 1, { mood: "worried", right: [46, -120, 40, -140], holds: '<path d="M40-60V-172" stroke="#8a5a2b" stroke-width="6"/><circle cx="48" cy="-170" r="20" fill="#c9a566"/>' })}<path d="M706 250H776M758 234L780 250 758 266" stroke="${RED}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(420, 60, "10 Jahre fort", "#fffdf6", RED, 44)}`,
};

/* ---------- who decides ---------- */
const spots = Array.from({ length: 12 }, (_, i): [number, number] => [70 + (i % 6) * 132, i < 6 ? 236 : 384]);
const now: Who[] = ["nurse", "worker", "grandma", "moser", "worker", "nurse", "moser", "worker", "nurse", "grandma", "worker", "moser"];
const then: Who[] = ["citizen", "athenian", "slave", "athenian", "metic", "athenian", "slave", "speaker", "athenian", "slave", "athenian", "metic"];
const egypt: Who[] = ["peasant", "craftsman", "scribe", "peasant", "peasant", "priest", "peasant", "pharaoh", "peasant", "craftsman", "peasant", "peasant"];
const vote: Pose = { right: [48, -130, 36, -168] };
export const deciders: Picture = {
	label: "Zwölf Menschen; wer entscheiden darf, steht in Farbe auf gelbem Grund und hebt die Hand, die anderen sind blass",
	art: `<rect width="800" height="400" fill="#eee7d6"/>${[egypt, then, now]
		.map((all, d) =>
			when(
				`d${d}`,
				all
					.map((who, i) => {
						const may = d === 2 || who === "pharaoh" && d === 0 || (d === 1 && (who === "citizen" || who === "speaker"));
						const [x, y] = spots[i];
						return may
							? `<ellipse cx="${x}" cy="${y - 4}" rx="50" ry="14" fill="#ffd24a"/>${person(who, x, y, 0.72, vote)}`
							: `<g opacity=".3">${person(who, x, y, 0.72)}</g>`;
					})
					.join(""),
			),
		)
		.join("")}${["Ägypten: der Pharao", "Athen: die Bürger", "Heute: alle ab 18"].map((name, d) => when(`d${d}`, label(400, 34, name, "#fffdf6", [BROWN, BLUE, GREEN][d], 42))).join("")}`,
};
/** Left: everybody votes on the matter. Right: people choose someone. */
export const twoKinds: Picture = {
	label: "Links stimmen Bürger mit erhobener Hand selbst ab, rechts wirft eine Frau einen Stimmzettel in eine Urne, darüber sitzen Abgeordnete",
	art: `<path d="M0 0H396V400H0Z" fill="#cfe4f4"/><path d="M404 0H800V400H404Z" fill="#dcefd6"/><path d="M0 330H396V400H0Z" fill="#c9b27a"/><path d="M404 330H800V400H404Z" fill="#b9b3a6"/>${[60, 150, 240, 330].map((x, i) => person(i % 2 ? "speaker" : "citizen", x, 384, 0.95, vote)).join("")}${label(198, 50, "direkt", "#fffdf6", BLUE, 48)}
	${person("nurse", 490, 388, 0.95, { right: [46, -110, 66, -106] })}${at(586, 388, `<path d="M-46 0V-90H46V0Z" fill="#8a94a0"/><path d="M-52-90H52V-102H-52Z" fill="#5b6472"/><path d="M-20-98H20" stroke="#2a2430" stroke-width="6"/><path d="M-26-134H22V-100H-26Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="3" transform="rotate(-6)"/>${at(-2, -118, tick(RED, 0.6))}`)}<path d="M650 250H700M684 234L704 250 684 266" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-50 676 250)"/>${[690, 750].map((x, i) => person(i ? "moser" : "worker", x, 214, 0.5)).join("")}<path d="M650 214H796V176H650Z" fill="#8a5a32"/>${label(560, 50, "gewählt", "#fffdf6", GREEN, 48)}`,
};

/* ---------- traces today ---------- */
export const legacy: Picture = {
	label: "Eine Stadt von heute: Rathaus mit Säulen, Theater mit zwei Masken, eine Läuferin mit Fackel, eine Tafel mit Dreieck und ein Plakat zur Wahl",
	art: `${outdoor("#9fd3ea", "#f0f4e6", "#a3c97c", "#b9b3a6")}${at(170, 300, '<path d="M-130 0H130V-14H-130ZM-122-112H122V-128H-122ZM-130-128L0-184 130-128Z" fill="#f1ead8"/><path d="M-110-14V-112M-66-14V-112M-22-14V-112M22-14V-112M66-14V-112M110-14V-112" stroke="#e0d6bd" stroke-width="20"/><path d="M-14-14V-70H14V-14Z" fill="#7a5236"/><circle cy="-148" r="12" fill="#2f5fa8"/>')}
	${at(420, 300, `<path d="M-90 0V-150H90V0Z" fill="#8f3f4a"/><path d="M-98-150H98V-166H-98Z" fill="#6b2c36"/><path d="M-24 0V-56H24V0Z" fill="#3f1a22"/>${at(-38, -104, '<path d="M-28-28C-10-34 10-34 28-28 32 10 14 34 0 34-14 34-32 10-28-28Z" fill="#fff6df"/><path d="M-16-10q6-8 12 0M4-10q6-8 12 0M-14 8Q0 26 14 8" stroke="#2a2430" stroke-width="5" fill="none" stroke-linecap="round"/>')}${at(38, -104, '<path d="M-28-28C-10-34 10-34 28-28 32 10 14 34 0 34-14 34-32 10-28-28Z" fill="#cfe0ec"/><path d="M-16-6q6-8 12 0M4-6q6-8 12 0M-12 18Q0 4 12 18" stroke="#2a2430" stroke-width="5" fill="none" stroke-linecap="round"/>')}`)}
	${at(662, 300, `<path d="M-104 0V-160H104V0Z" fill="#e8dfcc"/><path d="M-84-140H84V-44H-84Z" fill="#2c5a4a" stroke="#8a5a32" stroke-width="7"/><path d="M-44-60V-120L30-60Z" fill="none" stroke="#fffdf6" stroke-width="5"/><path d="M-44-70h10v10" fill="none" stroke="#fffdf6" stroke-width="4"/>${at(52, -100, text("α β", 36, "#ffd76a"))}`)}
	${person("pupil", 300, 392, 0.86, { right: [50, -130, 56, -164], left: [-46, -104, -24, -84], holds: '<path d="M50-160L60-196H72L64-158Z" fill="#aab3c0"/><path d="M66-196C52-212 58-228 68-240 78-226 82-210 66-196Z" fill="#f28a22"/>' })}
	${at(566, 392, `<path d="M-60-70V0M60-70V0" stroke="#5b6472" stroke-width="8"/><rect x="-92" y="-92" width="184" height="72" rx="6" fill="#fffdf6" stroke="#5b6472" stroke-width="4"/>${at(0, -56, text("Wahl", 44, BLUE))}`)}
	${([["saeulen", 170, 92, "Säulen"], ["theater", 420, 104, "Theater"], ["mathe", 662, 112, "Mathematik"], ["spiele", 150, 366, "Olympia"], ["politik", 722, 366, "Politik"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", BLUE, 36))).join("")}`,
};
