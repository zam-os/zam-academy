// Lernbereich 1: three kinds of map of one valley, a diagram that is read and
// one that is drawn, a photo in three layers, and a morning at the brook.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, since, when } from "./picture";
import { cloud, house, outdoor, sun, text, tick } from "./props";

/* ---------- 1 three maps of the same valley ---------- */
const RIVER = "M400 170C330 210 300 250 214 246S96 300 0 288";
const LAKE = '<ellipse cx="196" cy="250" rx="62" ry="30"';
const rings = (n: number, art: (rx: number, ry: number, i: number) => string): string =>
	Array.from({ length: n }, (_, i) => art(210 - i * 38, 128 - i * 24, i)).join("");
const fir = (s = 1): string => `<path d="M0-${26 * s}L${11 * s} 0H-${11 * s}Z" fill="#3f7f4a"/>`;
const many = (places: [number, number][], art: string): string =>
	places.map(([x, y]) => at(x, y, art)).join("");
const HOUSES: [number, number][] = [[250, 120], [286, 108], [322, 124], [270, 150], [310, 156], [348, 146]];
const FIELDS = [
	["#f1d15c", "M0 60H190V200H0Z"],
	["#a9d58a", "M380 60C470 40 620 40 760 90V230C660 260 520 250 420 210Z"],
	["#b892d6", "M20 320C120 300 200 310 300 290L320 400H20Z"],
];
const wheat = `<g stroke="#a06a12" stroke-width="5" stroke-linecap="round"><path d="M0 22V-10"/><path d="M0-6l-9-9M0-6l9-9M0 5l-9-9M0 5l9-9M0-14v-9"/></g>`;
const cow = `<ellipse rx="19" ry="15" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-17-8l-9-7M17-8l9-7" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><ellipse cy="8" rx="11" ry="7" fill="#f3b9b0"/><circle cx="-7" cy="-3" r="3" fill="${INK}"/><circle cx="7" cy="-3" r="3" fill="${INK}"/>`;
const grapes = `<g fill="#6f3f9c"><circle cx="-9" cy="-6" r="8"/><circle cx="9" cy="-6" r="8"/><circle r="8" cy="4"/><circle cx="-6" cy="14" r="7"/><circle cx="7" cy="14" r="7"/><circle cy="23" r="6"/></g><path d="M0-8V-20" stroke="#3f7f4a" stroke-width="5"/>`;
export const kinds: Picture = {
	label: "Ein Tal mit Bergen, Fluss, See und Stadt von oben: als Luftbild, als topografische, physische oder thematische Karte",
	art: `${when(
		"0",
		`<rect width="800" height="400" fill="#8fbf74"/><path d="M0 60H190V200H0Z" fill="#d8c36a"/><path d="M20 320C120 300 200 310 300 290L320 400H20Z" fill="#9db75e"/>${rings(4, (rx, ry, i) => `<ellipse cx="${590 - i * 6}" cy="${230 - i * 8}" rx="${rx}" ry="${ry}" fill="${["#7fae66", "#94885e", "#8a7763", "#f4f7fa"][i]}"/>`)}<path d="${RIVER}" fill="none" stroke="#4f9fd0" stroke-width="15"/>${LAKE} fill="#4f9fd0"/>${many(HOUSES, house())}<path d="M300 0C290 60 300 90 300 134S420 60 800 40" fill="none" stroke="#e8e2d2" stroke-width="10"/>${many([[430, 90], [462, 108], [500, 84], [440, 140], [480, 150]], fir(1.4))}${label(400, 360, "Welche Karte hilft?", "#fffdf6", INK, 42)}`,
	)}${when(
		"1",
		`<rect width="800" height="400" fill="#fbf8ea"/><path d="M400 60C480 40 560 50 590 110S480 190 420 170Z" fill="#cfe6b8"/>${many([[430, 100], [470, 90], [516, 96], [450, 140], [496, 136]], fir(1.1))}<g fill="none" stroke="#b98a55" stroke-width="3">${rings(5, (rx, ry, i) => `<ellipse cx="${590 - i * 6}" cy="${230 - i * 8}" rx="${rx}" ry="${ry}"/>`)}</g><path d="${RIVER}" fill="none" stroke="#4f9fd0" stroke-width="9"/>${LAKE} fill="#a9d6ee" stroke="#4f9fd0" stroke-width="3"/><path d="M300 0C290 60 300 90 300 134S420 60 800 40" fill="none" stroke="#8a7a5a" stroke-width="13"/><path d="M300 0C290 60 300 90 300 134S420 60 800 40" fill="none" stroke="#ffd95c" stroke-width="8"/><path d="M340 150C420 200 460 220 566 198" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="12 8"/><g fill="#3c3a40">${HOUSES.map(([x, y]) => `<rect x="${x - 10}" y="${y - 16}" width="20" height="14"/>`).join("")}<path d="M60 176h18v13h-18ZM96 336h18v13H96Z"/></g>${at(566, 194, `<path d="M0-13L12 9H-12Z" fill="${INK}"/>`)}${label(646, 192, "1 814", "#fbf8ea", INK, 36)}${label(168, 40, "topografisch", "#fffdf6", BROWN)}${label(190, 356, "Wege, Höfe, Höhenlinien", "#fffdf6", INK, 36)}`,
	)}${when(
		"2",
		`<rect width="800" height="400" fill="#9ccf86"/>${rings(5, (rx, ry, i) => `<ellipse cx="${590 - i * 6}" cy="${230 - i * 8}" rx="${rx}" ry="${ry}" fill="${["#f0e08e", "#dcb066", "#b98048", "#8f5a34", "#ffffff"][i]}"/>`)}<path d="${RIVER}" fill="none" stroke="#3f8fce" stroke-width="7"/>${LAKE} fill="#5aa9d6"/><circle cx="300" cy="130" r="13" fill="${RED}" stroke="#fff" stroke-width="4"/>${label(168, 40, "physisch", "#fffdf6", GREEN)}${label(110, 200, "tief", "#9ccf86", INK, 38)}${at(566, 196, text("hoch", 38))}`,
	)}${when(
		"3",
		`<rect width="800" height="400" fill="#f4f0e4"/>${FIELDS.map(([colour, d]) => `<path d="${d}" fill="${colour}"/>`).join("")}<path d="${RIVER}" fill="none" stroke="#7fb8dc" stroke-width="6"/>${LAKE} fill="#a9d6ee"/>${many([[50, 120], [100, 150], [146, 110]], wheat)}${many([[440, 150], [520, 180]], cow)}${many([[70, 356], [150, 340]], grapes)}<circle cx="300" cy="130" r="11" fill="#77706a"/>${label(168, 40, "thematisch", "#fffdf6", "#6f3f9c")}<rect x="560" y="70" width="232" height="256" rx="10" fill="#fffdf6" stroke="#cfc3a8" stroke-width="3"/>${at(676, 104, text("Legende", 38))}${at(600, 166, wheat)}${at(700, 164, text("Weizen", 36))}${at(604, 226, cow)}${at(700, 226, text("Weide", 36))}${at(602, 280, grapes)}${at(700, 288, text("Wein", 36))}`,
	)}`,
};

/* ---------- 2 a diagram, read in three steps ---------- */
const DAYS = ["Mo", "Di", "Mi", "Do", "Fr"];
export const RAIN = [3, 0, 11, 6, 2];
const X = (i: number) => 232 + i * 104;
const FOOT = 318;
const PER = 20;
export const rain: Picture = {
	label: "Säulendiagramm: Niederschlag einer Schulwoche in Millimetern, Montag 3, Dienstag 0, Mittwoch 11, Donnerstag 6, Freitag 2",
	art: `<rect width="800" height="400" fill="#eef4f8"/><rect x="120" y="66" width="600" height="322" rx="10" fill="#fffdf6" stroke="#cfd8df" stroke-width="3"/>
	${[5, 10].map((n) => `<path d="M180 ${FOOT - n * PER}H700" stroke="#d5dde3" stroke-width="3"/>${at(152, FOOT - n * PER, text(String(n), 36, "#4d5a66"))}`).join("")}
	${RAIN.map((n, i) => `<rect x="${X(i) - 30}" y="${FOOT - n * PER}" width="60" height="${n * PER}" fill="#5b9bd5"/>${at(X(i), 354, text(DAYS[i], 38))}`).join("")}
	${when("2 3", `<rect x="${X(2) - 30}" y="${FOOT - 11 * PER}" width="60" height="${11 * PER}" fill="${BLUE}"/>`)}
	<path d="M180 84V${FOOT}H704" fill="none" stroke="${INK}" stroke-width="5"/>
	${when("0", label(400, 36, "Was siehst du?", "#fffdf6", INK, 42))}
	${since(1, `${label(400, 36, "Niederschlag in mm, Schulwoche", "#fff0b8", INK, 38)}`)}
	${when("2", `${label(646, 112, "höchster Wert", "#dcebfb", BLUE, 36)}${label(330, 284, "0", "#fde6df", RED, 38)}`)}
	${when("3", `${at(332, 124, cloud("#8a97a6"), 1.1)}<g stroke="#5b9bd5" stroke-width="7" stroke-linecap="round"><path d="M300 168l-8 24M334 172l-8 24M368 168l-8 24"/></g>${label(646, 112, "Regengebiet?", "#fffdf6", BROWN, 36)}`)}`,
};
/** The same week as numbers. */
export const sheet: Picture = {
	label: "Eine Tabelle mit Überschrift, Einheit und Quelle: Niederschlag von Montag bis Freitag in Millimetern",
	art: `<rect width="800" height="400" fill="#b98555"/><path d="M0 100H800M0 230H800" stroke="#a5713f" stroke-width="4"/><rect x="80" y="20" width="640" height="360" rx="6" fill="#fffdf6"/>${at(400, 62, text("Niederschlag in mm, eine Schulwoche", 36))}
	<path d="M100 100H700V240H100ZM100 170H700" fill="none" stroke="#6f6a5c" stroke-width="4"/>${DAYS.map((day, i) => `<path d="M${100 + i * 120} 100V240" stroke="#6f6a5c" stroke-width="4"/>${at(160 + i * 120, 136, text(day, 38))}${at(160 + i * 120, 206, text(String(RAIN[i]), 42, i === 2 ? RED : INK))}`).join("")}
	${label(400, 296, "größter Wert: Mittwoch", "#fde6df", RED, 36)}${at(400, 350, text("Quelle: Wetterstation der Schule", 36, "#5a5348"))}`,
};
/** A photo in three layers, from near to far. */
export const photo: Picture = {
	label: "Ein Foto: vorn ein Zaun und eine Wiese mit Kühen, in der Mitte ein Dorf, hinten hohe Berge mit Schnee",
	art: `<rect width="800" height="400" fill="#a9d8ee"/><path d="M0 200L120 90 210 170 330 50 460 180 560 96 690 190 800 120V260H0Z" fill="#7f8b9a"/><path d="M330 50L372 96 344 92 322 112 298 84ZM120 90L150 118 116 114 92 116ZM560 96L596 126 560 122 536 118Z" fill="#fff"/><path d="M0 200C200 176 420 220 800 186V400H0Z" fill="#9ccc7e"/>${many([[330, 236], [390, 228], [450, 240], [520, 230]], house())}<path d="M420 236V196H438V236ZM417 196L429 172 441 196Z" fill="#f6ead2"/><path d="M0 280C260 250 520 290 800 266V400H0Z" fill="#6fae5a"/>${at(180, 316, cow, 1.7)}${at(290, 330, cow, 1.5)}<path d="M0 372H800M40 340V400M160 340V400M280 340V400M400 340V400M520 340V400M640 340V400M760 340V400" stroke="#7d5638" stroke-width="12"/>
	${label(640, 330, "Vordergrund", "#fffdf6", GREEN, 38)}${label(650, 238, "Mitte", "#fffdf6", BROWN, 38)}${label(660, 60, "Hintergrund", "#fffdf6", BLUE, 38)}`,
};

/* ---------- 3 the axis of a diagram ---------- */
export const PER_CM = [1, 2, 5];
const CM = 31;
const BASE = 330;
const TOP = BASE - 8 * CM;
export const axis: Picture = {
	label: "Ein kariertes Blatt mit zwei Achsen; je nach Einteilung sind die fünf Säulen zu hoch, gut lesbar oder winzig",
	art: `<rect width="800" height="400" fill="#b98555"/><rect x="140" y="${TOP - 20}" width="430" height="${8 * CM + 80}" fill="#fffdf6"/><path d="${Array.from({ length: 9 }, (_, i) => `M200 ${BASE - i * CM}H560`).join("")}${Array.from({ length: 12 }, (_, i) => `M${200 + i * CM} ${TOP}V${BASE}`).join("")}" stroke="#d8e4ec" stroke-width="2"/>
	${PER_CM.map((per, e) =>
		[0, 1]
			.map((b) =>
				when(
					`e${e}+b${b}`,
					RAIN.map((n, i) => {
						const h = Math.min((n / per) * CM, BASE - 4);
						const w = b ? 44 : [24, 60, 34, 66, 28][i];
						return `<rect x="${238 + i * 68 - w / 2}" y="${BASE - h}" width="${w}" height="${h}" fill="${n / per > 8 ? "#e5763a" : "#5b9bd5"}"/>`;
					}).join(""),
				),
			)
			.join(""),
	).join("")}
	<path d="M200 ${TOP}V${BASE}H560" fill="none" stroke="${INK}" stroke-width="5"/>${DAYS.map((day, i) => at(238 + i * 68, 362, text(day, 36))).join("")}
	${PER_CM.map((per, e) => when(`e${e}`, [2, 4, 6, 8].map((cm) => at(170, BASE - cm * CM, text(String(cm * per), 36, "#4d5a66"))).join(""))).join("")}
	${when("e0", label(676, 70, "passt nicht", "#fde6df", RED, 36))}${when("e1", label(676, 70, "gut lesbar", "#e2f3dc", GREEN, 36))}${when("e2", label(676, 70, "winzig", "#fde6df", RED, 36))}${when("b0", label(676, 330, "ungleich", "#fde6df", RED, 36))}${when("b1", label(676, 330, "gleich breit", "#e2f3dc", GREEN, 36))}
	${at(676, 200, `<path d="M-86-22H86V22H-86Z" fill="#ffe08a" stroke="${BROWN}" stroke-width="4"/><path d="${Array.from({ length: 6 }, (_, i) => `M${-70 + i * 28}-22v18`).join("")}" stroke="${BROWN}" stroke-width="4"/>`)}`,
};
/** One column that grows with the setting. */
export const column: Picture = {
	label: "Eine einzelne Säule auf kariertem Papier; ein Lineal daneben zeigt ihre Höhe in Zentimetern",
	art: `<rect width="800" height="400" fill="#b98555"/><rect x="180" y="20" width="440" height="364" fill="#fffdf6"/><path d="${Array.from({ length: 7 }, (_, i) => `M300 ${340 - i * 50}H600`).join("")}" stroke="#d8e4ec" stroke-width="3"/>
	${[1, 2, 3, 4, 5, 6].map((cm, i) => when(`h${i}`, `<rect x="390" y="${340 - cm * 50}" width="90" height="${cm * 50}" fill="#5b9bd5"/>${label(560, 340 - cm * 50 + 24, `${cm} cm`, "#dcebfb", BLUE, 40)}`)).join("")}
	<path d="M300 40V340H610" fill="none" stroke="${INK}" stroke-width="5"/><rect x="226" y="30" width="56" height="318" fill="#ffe08a" stroke="${BROWN}" stroke-width="4"/>${[1, 2, 3, 4, 5, 6].map((cm) => `<path d="M282 ${340 - cm * 50}h-16" stroke="${BROWN}" stroke-width="4"/>${at(248, 340 - cm * 50, text(String(cm), 36, BROWN))}`).join("")}
	${label(96, 60, "1 cm", "#fffdf6", INK, 38)}${label(96, 118, "= 2 mm", "#fffdf6", INK, 38)}`,
};
const PEAKS: [string, number][] = [["Zugspitze", 2962], ["Watzmann", 2713], ["Feldberg", 1493], ["Großer Arber", 1456], ["Brocken", 1141]];
/** Long names have room beside horizontal bars. */
export const bars: Picture = {
	label: "Balkendiagramm mit fünf Bergen: Zugspitze 2962 Meter, Watzmann 2713, Feldberg 1493, Großer Arber 1456, Brocken 1141",
	art: `<rect width="800" height="400" fill="#eef4f8"/><rect x="14" y="66" width="772" height="322" rx="10" fill="#fffdf6" stroke="#cfd8df" stroke-width="3"/>${label(400, 34, "Höhe in Metern", "#fff0b8", INK, 40)}${PEAKS.map(([name, m], i) => `${`<text x="282" y="${106 + i * 58}" text-anchor="end" dominant-baseline="central" font-size="36" font-weight="700" fill="${INK}">${name}</text>`}<rect x="300" y="${86 + i * 58}" width="${m / 8}" height="40" fill="#c08a4e"/>${at(300 + m / 8 - 54, 107 + i * 58, text(String(m), 36, "#ffffff"))}`).join("")}<path d="M298 78V376" stroke="${INK}" stroke-width="5"/>`,
};

/* ---------- 4 at the brook ---------- */
const board = (inside: string, w = 340): string =>
	`<rect x="${400 - w}" y="14" width="${w * 2}" height="372" rx="14" fill="#fffdf6" stroke="#cfc3a8" stroke-width="5"/>${inside}`;
export const brook: Picture = {
	label: "Eine Klasse am Bach: ein Kind misst mit einem Thermometer im Wasser, eines zeichnet das Ufer, eines fotografiert Treibgut im Gebüsch",
	art: `${outdoor()}<path d="M300 260C420 280 380 330 520 350S760 380 800 400H200C260 360 230 300 300 260Z" fill="#4f9fd0"/><path d="M340 286q30 8 56 0M420 338q34 9 62 0M330 366q34 9 62 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>${sun(730, 56)}
	${at(170, 330, figure("luis"), 0.78)}${at(98, 268, '<rect x="-34" y="-24" width="68" height="50" rx="4" fill="#fffdf6" stroke="#8a5a2b" stroke-width="5"/><path d="M-24 6C-8-10 6 14 24-4" stroke="#3f8fce" stroke-width="5" fill="none"/>')}
	${at(470, 292, figure("malin"), 0.74)}${at(410, 300, '<path d="M0-74V34" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M0-30V34" stroke="#d2423a" stroke-width="7"/><circle cy="38" r="12" fill="#d2423a"/>')}
	<g fill="#4c873a"><circle cx="700" cy="262" r="44"/><circle cx="752" cy="250" r="50"/><circle cx="656" cy="280" r="30"/></g><path d="M640 236l40 12M690 216l44 10M664 262l52-6" stroke="#b08a5a" stroke-width="7" stroke-linecap="round"/><path d="M716 236l30-6 4 20-28 4Z" fill="#f4f0e4"/>${at(594, 330, figure("kian"), 0.74)}${at(638, 246, `<rect x="-20" y="-14" width="40" height="28" rx="5" fill="#33415c"/><circle r="9" fill="#bfe0f0"/>`)}
	${when("messen", label(336, 196, "14 °C", "#fffdf6", RED, 40))}${when("zeichnen", '<path d="M76 262q10-12 20-2t22 4M112 250l16-22 9 6-16 22-12 6Z" stroke="#b8332a" stroke-width="5" fill="none"/>')}${when("foto", `<path d="M660 226l30-26M668 246l44-4M654 212l6-36" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>${label(690, 150, "Klick!", "#fff0b8", INK, 38)}`)}
	${when("vor", board(`${at(400, 58, text("Vorbereiten", 44, BROWN))}${at(400, 126, text("Leitfrage: Wie sauber ist der Bach?", 36))}${["Karte", "Klemmbrett", "Thermometer", "Regenjacke"].map((thing, i) => `${at(140 + (i % 2) * 320, 206 + Math.floor(i / 2) * 78, tick())}<text x="${176 + (i % 2) * 320}" y="${206 + Math.floor(i / 2) * 78}" dominant-baseline="central" font-size="38" font-weight="700" fill="${INK}">${thing}</text>`).join("")}${at(400, 346, text("Regeln und Treffpunkt", 36, BLUE))}`))}
	${when("aus", board(`${at(400, 58, text("Auswerten", 44, GREEN))}<path d="M120 110V320H400" fill="none" stroke="${INK}" stroke-width="5"/>${[60, 120, 170, 90].map((h, i) => `<rect x="${144 + i * 62}" y="${318 - h}" width="42" height="${h}" fill="#5b9bd5"/>`).join("")}<path d="M450 130C500 110 520 160 580 150S660 190 700 180" stroke="#3f8fce" stroke-width="12" fill="none"/><path d="M450 210H690M450 250H650M450 290H680" stroke="#9aa4b0" stroke-width="9" stroke-linecap="round"/>${label(576, 344, "Antwort!", "#e2f3dc", GREEN, 38)}`))}`,
};
