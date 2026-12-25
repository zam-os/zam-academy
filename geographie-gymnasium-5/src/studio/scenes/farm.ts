// Lernbereich 4: a village through sixty years, a weather station, soil in a
// jar, one field with its climate, and two farms side by side.
import { onBavaria } from "./home";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes, stream } from "./maps";
import { at, type Picture, since, when } from "./picture";
import { arrow, cloud, house, sun, text, tree } from "./props";

const sky = (id: string, top = "#8fd0ee"): string => `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="#e9f5f8"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
export const wheat = '<path d="M0 0V-34" stroke="#b98a1f" stroke-width="4"/><path d="M0-34L7-42 0-52-7-42ZM0-24L11-30 9-18ZM0-24L-11-30-9-18Z" fill="#e3b437"/>';
export const cow = '<path d="M-22-18H18V-4H-22Z" fill="#fffdf6"/><path d="M-12-18H2V-10H-8ZM8-14h10v8H8Z" fill="#5a4632"/><path d="M-18-4V8M-8-4V8M6-4V8M14-4V8" stroke="#d9d0c0" stroke-width="5"/><path d="M16-26H32V-12H16Z" fill="#fffdf6"/><path d="M26-16h8v5h-8Z" fill="#e9a99a"/><path d="M18-26l-4-6M30-26l4-6" stroke="#5a4632" stroke-width="3"/>';
export const barn = (roof = "#a5483a", solar = false): string => `<path d="M-46 0V-40H46V0Z" fill="#c79a6b"/><path d="M-54-36L-34-70H34L54-36Z" fill="${roof}"/>${solar ? '<path d="M-38-42L-26-64H26L38-42Z" fill="#2c4a7a"/><path d="M-14-64L-18-42M0-64V-42M14-64L18-42M-32-53H32" stroke="#a9c4e8" stroke-width="2"/>' : ""}<path d="M-14 0V-26H14V0Z" fill="#7a5230"/>`;
const tractor = '<path d="M-30-14H16V-34H-4V-54H-30Z" fill="#d2423a"/><path d="M-24-48h14v12h-14Z" fill="#dff0fa"/><circle cx="-18" cy="-10" r="17" fill="#2a2430"/><circle cx="-18" cy="-10" r="7" fill="#e0a92e"/><circle cx="14" cy="-6" r="11" fill="#2a2430"/>';
const combine = '<path d="M-60-20H30V-60H-40L-60-44Z" fill="#4f9a3a"/><path d="M6-60H36V-34H6Z" fill="#dff0fa" stroke="#2f6a22" stroke-width="4"/><path d="M30-20L70-4H20Z" fill="#e0a92e"/><circle cx="4" cy="-8" r="18" fill="#2a2430"/><circle cx="-44" cy="-4" r="13" fill="#2a2430"/>';
const horse = '<path d="M-30-30H10L24-50 36-46 30-34 20-16V6H12V-10H-20V6H-28Z" fill="#7a4f2c"/><path d="M-30-30q-10 10-6 22" stroke="#4a2e18" stroke-width="5" fill="none"/>';
const church = '<path d="M-16 0V-70H16V0Z" fill="#f4ecdc"/><path d="M-22-68L0-116 22-68Z" fill="#7d5638"/><path d="M16 0V-34H66V0Z" fill="#f4ecdc"/><path d="M10-32L22-54H62L72-32Z" fill="#a5483a"/><circle cy="-54" r="8" fill="#fff" stroke="#2a2430" stroke-width="3"/>';
const shop = (sign: string, colour: string): string => `<path d="M-44 0V-50H44V0Z" fill="#fff5e0"/><path d="M-50-48L0-78 50-48Z" fill="#8a5a2b"/><path d="M-36 0V-24H-12V0ZM4-6V-26H36V-6Z" fill="${colour}"/>${at(0, -100, sign)}`;
const turbine = '<path d="M-3 0L-1.500-120H1.500L3 0Z" fill="#fff" stroke="#b9c6d0" stroke-width="2"/><path d="M0-120L6-172 0-180-5-172ZM0-120L46-94 50-86 42-88ZM0-120L-46-94-50-86-42-88Z" fill="#fff" stroke="#b9c6d0" stroke-width="2"/>';

const flip = (art: string): string => `<g transform="scale(-1 1)">${art}</g>`;

/* ---------- 1 the village ---------- */
export const YEARS = ["vor 60 Jahren", "vor 40 Jahren", "vor 20 Jahren", "heute"];
export const village: Picture = {
	label: "Ein Dorf mit Kirche, Höfen und Feldern in vier Zeiten: erst Pferde und viele kleine Höfe, später Maschinen, neue Häuser und Solardächer",
	art: `${sky("vi")}<path d="M0 230Q200 190 420 220T800 200V400H0Z" fill="#a9cf7a"/>
	${when("0", `<path d="M0 320H800V400H0Z" fill="#c99b5a"/><path d="M130 320V400M270 320V400M410 320V400M560 320V400M690 320V400" stroke="#8cb85a" stroke-width="12"/>`)}${when("1", '<path d="M0 320H800V400H0Z" fill="#d6ae54"/><path d="M270 320V400M560 320V400" stroke="#8cb85a" stroke-width="12"/>')}${when("2 3", '<path d="M0 320H800V400H0Z" fill="#e3bd55"/>')}
	${at(330, 270, church)}
	${at(90, 280, barn())}${when("0 1", at(210, 296, barn("#8a5a2b"), 0.8))}${when("0", `${at(470, 296, barn("#8a5a2b"), 0.8)}${at(730, 286, barn(), 0.8)}`)}
	${when("2 3", `${at(210, 296, house("#f7e6c8", "#a5483a"), 1.5)}`)}${when("1 2 3", at(476, 290, house("#e8f0f6", "#6b7480"), 1.2))}${when("2 3", [[540, 250], [600, 262], [560, 296], [640, 300], [700, 256], [752, 290], [696, 306]].map(([x, y], i) => at(x, y, house(["#fff5e0", "#e8f0f6", "#f2dfc2"][i % 3], ["#b5473a", "#6b7480"][i % 2]), 0.95)).join(""))}
	${when("0 1", at(610, 300, shop(text("Laden", 36, "#8a5200"), "#5f86a4")))}
	${when("0", `${at(300, 372, horse, 1)}<path d="M330 366L380 378 420 372" stroke="#6b4a2e" stroke-width="6" fill="none"/>${at(436, 372, '<circle cy="-34" r="8" fill="#e0a983"/><path d="M-9-24H9V0H-9Z" fill="#4d6b8a"/>')}`)}${when("1", at(320, 380, tractor))}${when("2", at(330, 384, combine))}
	${when("3", `${at(90, 280, barn("#a5483a", true))}${at(330, 384, combine)}${at(262, 214, turbine, 0.9)}${at(520, 378, '<path d="M-60 0V-44H60V0Z" fill="#e0a92e"/><path d="M-52-36h22v16h-22ZM-24-36h22v16h-22ZM4-36h22v16H4ZM32-36h20v16H32Z" fill="#dff0fa"/><circle cx="-34" r="10" fill="#2a2430"/><circle cx="34" r="10" fill="#2a2430"/>')}${label(696, 362, "zur Stadt", "#fffdf6", BLUE, 36)}`)}
	${YEARS.map((name, i) => when(String(i), label(130, 36, name, "#fff0b8", INK, 38))).join("")}`,
};

/* ---------- 2 measuring the weather ---------- */
export const TEMPS = [[36, 31], [17, 21]];
const meter = (degrees: number): string => `<rect x="-15" y="-106" width="30" height="106" rx="15" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="-6" y="${-10 - degrees * 2.200}" width="12" height="${degrees * 2.200 + 4}" fill="${RED}"/><circle cy="4" r="16" fill="${RED}" stroke="${INK}" stroke-width="4"/>`;
export const station: Picture = {
	label: "Ein Schulhof: links eine Hauswand in der Sonne, rechts ein Baum mit Schatten; ein Thermometer hängt am Boden oder in zwei Metern Höhe",
	art: `${sky("st")}${sun(400, 56, 32)}<rect y="330" width="800" height="70" fill="#9cc77a"/><path d="M0 60H250V330H0Z" fill="#f2d6a8"/><path d="M0 60H270V44H0Z" fill="#a5483a"/><path d="M40 110h60v70h-60ZM40 220h60v70h-60Z" fill="#7fb4d6"/><ellipse cx="620" cy="350" rx="170" ry="28" fill="#6f9a5a"/>${at(700, 340, tree("#5f9f4a", 2.6))}
	<path d="M330 330V190M318 190H342M318 330H342" stroke="${INK}" stroke-width="5"/>${label(400, 262, "2 m", "#fffdf6", INK, 36)}
	${[0, 1].map((o) => [0, 1].map((h) => when(`o${o}+h${h}`, `${at(o ? 560 : 190, h ? 210 : 322, meter(TEMPS[o][h]))}${label(o ? 560 : 190, 372, `${TEMPS[o][h]} °C`, o && h ? "#e2f3dc" : "#fffdf6", o && h ? GREEN : INK, 40)}`)).join("")).join("")}`,
};
/** One square metre and the litres that fell on it. */
export const gauge: Picture = {
	label: "Links ein Regenmesser mit Strichen, rechts eine Fläche von einem Quadratmeter und daneben Flaschen für jeden Liter Wasser",
	art: `${sky("ga", "#a9bccb")}${at(150, 50, cloud("#6d7a88"), 1.2)}${at(560, 50, cloud("#6d7a88"), 1.3)}<rect y="340" width="800" height="60" fill="#9cc77a"/><g stroke="#3f8fce" stroke-width="6" stroke-linecap="round"><path d="M90 96l-8 24M130 100l-8 24M190 96l-8 24M500 98l-8 24M560 102l-8 24M620 98l-8 24"/></g>
	<path d="M100 130H200L176 170V340H124V170Z" fill="#fff" opacity=".85" stroke="${INK}" stroke-width="5"/>${[1, 2, 3, 4, 5].map((n) => `<path d="M124 ${336 - n * 30}H142" stroke="${INK}" stroke-width="4"/>`).join("")}${[0, 1, 2, 3, 4, 5].map((n) => when(`r${n}`, `${n ? `<path d="M127 ${336 - n * 30}H173V337H127Z" fill="${BLUE}" opacity=".8"/>` : ""}${label(276, 230, `${n} mm`, "#fffdf6", BLUE, 40)}${n ? label(560, 372, `${n} Liter`, "#dcebfb", BLUE, 40) : label(560, 372, "0 Liter", "#fffdf6", INK, 40)}`)).join("")}
	<path d="M400 320L470 240H760L710 320Z" fill="#d9c08a" stroke="${BROWN}" stroke-width="5"/>${label(590, 280, "1 m²", "#fffdf6", BROWN, 38)}${[1, 2, 3, 4, 5].map((n) => when([1, 2, 3, 4, 5].filter((m) => m >= n).map((m) => `r${m}`).join(" "), at(404 + n * 60, 224, `<path d="M-14 0V-48L-6-58V-70H6V-58L14-48V0Z" fill="${BLUE}" opacity=".8" stroke="#fff" stroke-width="3"/>`))).join("")}`,
};
const Y = (t: number): number => 330 - t * 20;
export const daily: Picture = {
	label: "Ein Diagramm mit drei Messpunkten um 7, 14 und 21 Uhr, verbunden durch eine rote Linie, dazu eine gestrichelte Linie beim Tagesmittel",
	art: `<rect width="800" height="400" fill="#fffdf6"/>${[0, 5, 10].map((t) => `<path d="M110 ${Y(t)}H760" stroke="#d5dde3" stroke-width="3"/>${at(56, Y(t), text(`${t} °C`, 35, "#4d5a66"))}`).join("")}<path d="M110 60V330H770" fill="none" stroke="${INK}" stroke-width="5"/>${[["7 Uhr", 200], ["14 Uhr", 430], ["21 Uhr", 660]].map(([t, x]) => at(Number(x), 366, text(String(t), 36))).join("")}<path d="M200 ${Y(4)}L430 ${Y(11)} 660 ${Y(6)}" fill="none" stroke="${RED}" stroke-width="7"/>${[[200, 4], [430, 11], [660, 6]].map(([x, t]) => `<circle cx="${x}" cy="${Y(t)}" r="12" fill="${RED}"/>`).join("")}${at(200, Y(4) + 44, text("4 °C", 36, RED))}${at(506, Y(11) - 14, text("11 °C", 36, RED))}${at(680, Y(6) + 42, text("6 °C", 36, RED))}
	${when("mittel", `<path d="M110 ${Y(7)}H760" stroke="${BLUE}" stroke-width="6" stroke-dasharray="16 12"/>${label(216, 44, "Tagesmittel 7 °C", "#dcebfb", BLUE, 38)}`)}`,
};

/* ---------- 3 soil ---------- */
const GLASS = "M270 60H530V350Q530 370 510 370H290Q270 370 270 350Z";
export const jar: Picture = {
	label: "Ein großes Glas mit Wasser und Erde; nach dem Schütteln setzen sich nach und nach Schichten ab",
	art: `<rect width="800" height="400" fill="#eee4d2"/><rect y="368" width="800" height="32" fill="#c3a06f"/><clipPath id="gl"><path d="${GLASS}"/></clipPath><g clip-path="url(#gl)">
	${when("0", `<rect x="270" y="96" width="260" height="280" fill="#8f6a42"/>${Array.from({ length: 46 }, (_, i) => `<circle cx="${280 + ((i * 97) % 240)}" cy="${110 + ((i * 61) % 250)}" r="${3 + (i % 4) * 2}" fill="${["#d6b06a", "#5a3f26", "#b98a52"][i % 3]}"/>`).join("")}`)}
	${when("1", '<rect x="270" y="96" width="260" height="280" fill="#ab8a60"/>')}${when("2", '<rect x="270" y="96" width="260" height="280" fill="#c3b08c"/>')}${when("3", '<rect x="270" y="96" width="260" height="280" fill="#cfe3ea"/>')}
	${since(1, `<rect x="270" y="300" width="260" height="76" fill="#d9b26a"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${276 + ((i * 53) % 250)}" cy="${306 + ((i * 29) % 62)}" r="5" fill="${["#b98a42", "#efd49a"][i % 2]}"/>`).join("")}`)}${since(2, '<rect x="270" y="246" width="260" height="54" fill="#b08a5a"/>')}${since(3, '<rect x="270" y="212" width="260" height="34" fill="#8a5f44"/><path d="M276 100q20-14 40 0t40 0 40 0 40 0 40 0 40 0V112H276Z" fill="#3f2d1e"/>')}</g><path d="${GLASS}" fill="none" stroke="#7d8b98" stroke-width="7"/><rect x="258" y="40" width="284" height="26" rx="10" fill="#8f9aa6"/>
	${when("0", label(660, 200, "geschüttelt", "#fffdf6", BROWN, 38))}${since(1, `${label(650, 338, "Sand", "#fffdf6", BROWN, 38)}<path d="M534 338H590" stroke="${INK}" stroke-width="4"/>`)}${since(2, `${label(656, 274, "Schluff", "#fffdf6", BROWN, 38)}<path d="M534 274H576" stroke="${INK}" stroke-width="4"/>`)}${since(3, `${label(640, 214, "Ton", "#fffdf6", BROWN, 38)}<path d="M534 226L600 216" stroke="${INK}" stroke-width="4"/>${label(650, 106, "Humus", "#fffdf6", INK, 38)}<path d="M534 106H582" stroke="${INK}" stroke-width="4"/>`)}
	${["sofort", "Sekunden", "Minuten", "Stunden"].map((t, i) => when(String(i), label(128, 200, t, "#fff0b8", INK, 38))).join("")}`,
};
const DOTS: Record<string, string> = {
	sand: Array.from({ length: 48 }, (_, i) => `<circle cx="${14 + (i % 8) * 24}" cy="${14 + Math.floor(i / 8) * 26}" r="11" fill="${["#d9b26a", "#e8cb8a"][(i + Math.floor(i / 8)) % 2]}" stroke="#b98a42" stroke-width="2"/>`).join(""),
	lehm: Array.from({ length: 60 }, (_, i) => `<circle cx="${10 + (i % 10) * 20}" cy="${12 + Math.floor(i / 10) * 27}" r="${[9, 5, 7][i % 3]}" fill="${["#c79a62", "#a87848", "#8a5f3c"][i % 3]}"/>`).join(""),
	ton: Array.from({ length: 14 }, (_, i) => `<path d="M0 ${8 + i * 12}H200" stroke="#7a5138" stroke-width="5"/>`).join(""),
};
export const seep: Picture = {
	label: "Drei Kästen mit Boden nebeneinander: grober Sand, gemischter Lehm und dichter Ton; nach dem Regen steht das Wasser verschieden hoch",
	art: `${sky("se4", "#b9cbd8")}${[["sand", "Sand", 40, "#f0dcae"], ["lehm", "Lehm", 300, "#b98a5a"], ["ton", "Ton", 560, "#9a6a4c"]].map(([id, name, x, fill]) => `<g transform="translate(${x} 160)"><rect width="200" height="170" fill="${fill}"/>${DOTS[id]}<rect x="-6" y="-6" width="212" height="182" fill="none" stroke="${INK}" stroke-width="6"/></g>${label(Number(x) + 100, 370, String(name), "#fffdf6", BROWN, 40)}`).join("")}
	${when("1", `${[120, 380, 640].map((x) => `<g stroke="#3f8fce" stroke-width="7" stroke-linecap="round"><path d="M${x - 30} 30l-8 28M${x + 10} 36l-8 28M${x + 50} 30l-8 28"/></g>`).join("")}<g stroke="${BLUE}" fill="none">${arrow(140, 176, 140, 316, BLUE, 12)}${arrow(400, 176, 400, 246, BLUE, 12)}</g><path d="M300 140H500V158H300ZM560 100H760V158H560Z" fill="${BLUE}" opacity=".75"/>`)}`,
};

/* ---------- 4 what grows here? ---------- */
/** 0 wheat, 1 meadow, 2 wood. */
export const crop = ([warm, wet, shape]: number[]): number => (shape === 2 ? 2 : warm === 1 && wet === 0 && shape === 0 ? 0 : 1);
const HILL = ["M0 270H800V400H0Z", "M0 290Q120 210 260 260T520 230 800 270V400H0Z", "M0 330L300 250 520 70 800 40V400H0Z"];
const SPREAD: [number, number][][] = [
	Array.from({ length: 48 }, (_, i): [number, number] => [20 + (i % 16) * 50 + (Math.floor(i / 16) % 2) * 24, 318 + Math.floor(i / 16) * 34]),
	[[90, 290], [230, 300], [380, 300], [540, 290], [690, 310], [160, 356], [470, 360], [640, 368]],
	[[330, 300], [390, 260], [450, 210], [510, 150], [570, 110], [640, 90], [710, 80], [420, 330], [490, 280], [560, 220], [630, 180], [700, 160], [760, 120], [540, 330], [620, 280], [700, 250], [770, 210]],
];
export const field: Picture = {
	label: "Eine Landschaft, die sich mit Temperatur, Regen und Gelände verändert: Weizenfeld, Wiese mit Kühen oder Bergwald",
	art: `${when("k1", `${sky("fi")}${sun(690, 60, 34)}`)}${when("k0", `${sky("fj", "#a9bccb")}${sun(690, 60, 22)}`)}${when("r1", `${at(180, 60, cloud("#7a8794"), 1.3)}${at(420, 50, cloud("#8a97a4"), 1.2)}<g stroke="#3f8fce" stroke-width="6" stroke-linecap="round"><path d="M130 110l-8 26M180 116l-8 26M230 110l-8 26M380 104l-8 26M430 108l-8 26M480 104l-8 26"/></g>`)}${when("r0", at(180, 60, cloud("#fff"), 0.9))}
	${[0, 1, 2].map((g) => when(`g${g}`, `<path d="${HILL[g]}" fill="#8cc478"/>`)).join("")}
	${when("k1+r0+g0", `<path d="M0 270H800V400H0Z" fill="#e3bd55"/>${SPREAD[0].map(([x, y]) => at(x, y, wheat)).join("")}`)}
	${when("k0+g0 k1+r1+g0 g1", SPREAD[1].map(([x, y], i) => (i < 5 ? at(x, y + 16, i % 2 ? flip(cow) : cow, 1.1) : "")).join(""))}
	${when("g2", SPREAD[2].map(([x, y]) => at(x, y, '<path d="M0-56L20-10H-20Z" fill="#3f7f4a"/><path d="M0-10V4" stroke="#7d5638" stroke-width="6"/>')).join(""))}
	${when("k1+r0+g0", label(400, 210, "Weizen", "#fff0b8", BROWN, 42))}${when("k0+g0 k1+r1+g0 g1", label(400, 200, "Wiesen und Kühe", "#e2f3dc", GREEN, 40))}${when("g2", label(200, 210, "Bergwald", "#e2f3dc", GREEN, 40))}`,
};

/* ---------- 5 where our food comes from ---------- */
const by = placed("bavaria", 190, 2, 0.87);
const bavarian = shapes("bavaria", "states", (id) => id === "Bayern");
const hop = '<path d="M0-16C12-14 13 4 0 16-13 4-12-14 0-16Z" fill="#7fb04a" stroke="#4d7a26" stroke-width="3"/><path d="M-8-4Q0 2 8-4M-8 4Q0 9 8 4" stroke="#4d7a26" stroke-width="3" fill="none"/>';
const grape = '<g fill="#7a4a9c"><circle cx="-8" cy="-6" r="6.500"/><circle cx="4" cy="-7" r="6.500"/><circle cx="-3" cy="3" r="6.500"/><circle cx="9" cy="3" r="6.500"/><circle cx="3" cy="12" r="6.500"/></g>';
const leek = '<path d="M-3 16V-2L-12-16M0 16V-18M3 16V-2L12-16" stroke="#4c9a3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-5 8H5V18H-5Z" fill="#fff"/>';
/** The five regions: name, what grows, a coloured sign, place, label place. */
export const FARMS: [name: string, what: string, sign: string, tint: string, lon: number, lat: number, x: number, y: number][] = [
	["Gäuboden", "Weizen", at(0, 14, wheat, 0.62), "#fff0b8", 12.6, 48.85, 700, 150],
	["Allgäu", "Milch", at(-2, 6, cow, 0.62), "#d5ecc4", 10.3, 47.62, 96, 290],
	["Hallertau", "Hopfen", hop, "#eef6dc", 11.75, 48.6, 690, 270],
	["Mainfranken", "Wein", grape, "#eadff2", 9.95, 49.85, 118, 40],
	["Knoblauchsland", "Gemüse", leek, "#fffdf6", 11.03, 49.52, 150, 190],
];
export const farmMap: Picture = {
	label: "Karte von Bayern mit fünf runden Zeichen: Ähre, Kuh, Hopfendolde, Weintraube und Lauchstange",
	art: `<rect width="800" height="400" fill="#dfe8d8"/><clipPath id="fby"><rect x="190" y="2" width="400" height="396" rx="10"/></clipPath><g clip-path="url(#fby)"><rect x="190" width="400" height="400" fill="#e4dccb"/>${by.put(`${land(shapes("bavaria", "states"), "#eee7d8", "#b9ae98", 1.4)}${land(bavarian, "#f7f1da", "#7a5a1c", 3)}${stream(shapes("bavaria", "rivers"), 3)}`)}</g>
	${FARMS.map(([name, what, sign, tint, lon, lat, x, y], i) => {
		const [mx, my] = onBavaria(lon, lat);
		return `${when(`${i + 1} namen`, `<path d="M${x < 400 ? x + 70 : x - 70} ${y}L${mx} ${my}" stroke="${INK}" stroke-width="4"/>`)}<circle cx="${mx}" cy="${my}" r="27" fill="${tint}" stroke="${INK}" stroke-width="4"/>${at(mx, my, sign)}${when(String(i + 1), `<circle cx="${mx}" cy="${my}" r="33" fill="none" stroke="${RED}" stroke-width="7"/>${label(x, y, name, "#fffdf6", INK, 36)}${label(x, y + 56, what, tint, INK, 36)}`)}${when("namen", label(x, y, what, tint, INK, 36))}`;
	}).join("")}`,
};
const lorry = (colour: string): string => `<path d="M-52-8V-52H18V-8Z" fill="${colour}"/><path d="M22-8V-38H42L54-22V-8Z" fill="#4d6b8a"/><path d="M28-32h12l7 10H28Z" fill="#dff0fa"/><circle cx="-32" cy="-4" r="11" fill="${INK}"/><circle cx="36" cy="-4" r="11" fill="${INK}"/>`;
const market = `<path d="M-50 0V-50H50V0Z" fill="#fff5e0"/><path d="M-56-50H56V-72H-56Z" fill="#c2573f"/><path d="M-38 0V-32H-8V0ZM6-8V-34H40V-8Z" fill="#7fb4d6"/>`;
export const ways: Picture = {
	label: "Zwei Wege zum Supermarkt übereinander: oben Milch von der Kuh über die Molkerei, unten Bananen mit dem Schiff über das Meer",
	art: `<rect width="800" height="200" fill="#e6f3dc"/><rect y="200" width="800" height="200" fill="#dcebf5"/>
	${at(90, 130, cow, 1.7)}${arrow(146, 116, 196, 116, INK, 7)}${at(280, 140, '<path d="M-60 0V-56H60V0Z" fill="#e8edf2"/><path d="M-60-56L-40-74V-56L-10-74V-56L20-74V-56H60Z" fill="#8f9aa6"/><path d="M34-56V-92H48V-56Z" fill="#6b7480"/>')}${arrow(356, 116, 406, 116, INK, 7)}${at(480, 140, lorry("#fff"))}${arrow(556, 116, 606, 116, INK, 7)}${at(690, 140, market)}${label(280, 176, "Molkerei", "#fffdf6", INK, 35)}${label(120, 34, "Allgäuer Milch", "#fffdf6", GREEN, 35)}
	${at(80, 340, '<path d="M-20 0Q-14-50-4-76L8-76Q0-40 6 0Z" fill="#8a6a3a"/><path d="M2-76Q-40-90-56-60-24-74 2-70ZM2-76Q40-96 60-62 26-76 2-70ZM2-76Q0-110 26-118 10-90 6-74Z" fill="#4c9a3a"/><path d="M10-66q22 10 14 32-6-14-18-18ZM2-64q12 16 0 34-4-14-10-20Z" fill="#f0c52e"/>')}${arrow(140, 316, 190, 316, INK, 7)}<path d="M200 340q18-10 36 0t36 0 36 0 36 0 36 0V372H200Z" fill="#4f9fd0"/>${at(290, 346, '<path d="M-80-14H84L66 8H-64Z" fill="#a5483a"/><path d="M-56-14V-38H-26V-14ZM-22-14V-38H8V-14ZM12-14V-38H42V-14Z" fill="#e0a92e"/><path d="M50-14V-56H72V-14Z" fill="#fff"/>')}${arrow(396, 316, 430, 316, INK, 7)}${at(490, 342, lorry("#f0c52e"))}${arrow(560, 316, 606, 316, INK, 7)}${at(690, 342, market)}${label(176, 228, "Banane aus Ecuador", "#fffdf6", BROWN, 35)}`,
};

/* ---------- 6 two farms ---------- */
export const BARS = ["Ertrag je Fläche", "Preis im Laden", "Platz für Tiere", "Insekten im Feld"];
/** Rough comparison from 1 to 3, no measured values. */
export const LEVELS = [[3, 1, 1, 1], [2, 2, 3, 3]];
const hen = '<path d="M-12-14Q-18-26-24-24-20-6-4-4H6Q18-8 16-22L20-30 12-34 6-24Q0-14-12-14Z" fill="#fffdf6" stroke="#b99a6a" stroke-width="2"/><path d="M12-34l4-6 2 7Z" fill="#d2423a"/><path d="M20-30l6 2-6 2Z" fill="#e0a92e"/><path d="M-2-4V4M6-4V4" stroke="#e0a92e" stroke-width="3"/>';
const bee = '<ellipse rx="8" ry="6" fill="#f0c52e"/><path d="M-2-6V6M3-6V6" stroke="#2a2430" stroke-width="2.500"/><ellipse cx="-1" cy="-8" rx="6" ry="4" fill="#fff" stroke="#9ab" stroke-width="1"/>';
const flower = (colour: string): string => `<path d="M0 0V-14" stroke="#4c873a" stroke-width="3"/><circle cy="-16" r="5" fill="${colour}"/>`;
export const farms: Picture = {
	label: "Ein Hof mit Getreidefeld: konventionell mit Spritze und dichtem Getreide oder ökologisch mit Blumen, Hühnern und Misthaufen; rechts vier Balken zum Vergleich",
	art: `${sky("fa")}<path d="M0 220H470V400H0Z" fill="#8cc478"/><path d="M0 290H470V400H0Z" fill="#e3bd55"/>${at(80, 230, barn("#a5483a"), 1.1)}
	${when("b0", `${Array.from({ length: 34 }, (_, i) => at(12 + (i % 17) * 28, 340 + Math.floor(i / 17) * 46, wheat, 0.95)).join("")}${at(330, 296, tractor, 1.1)}<path d="M360 270H460M370 272V284M400 272V284M430 272V284M456 272V284" stroke="${INK}" stroke-width="5"/><g fill="#7fc4d8" opacity=".8"><circle cx="372" cy="300" r="5"/><circle cx="400" cy="306" r="5"/><circle cx="430" cy="300" r="5"/><circle cx="454" cy="308" r="5"/></g>${label(200, 34, "konventionell", "#fffdf6", BROWN, 40)}`)}
	${when("b1", `${Array.from({ length: 22 }, (_, i) => at(20 + (i % 11) * 43, 340 + Math.floor(i / 11) * 46, wheat, 0.95)).join("")}${[[40, 350, "#4d6fd0"], [130, 344, "#d2423a"], [218, 352, "#4d6fd0"], [300, 346, "#d2423a"], [390, 352, "#4d6fd0"], [440, 390, "#d2423a"], [90, 392, "#4d6fd0"], [260, 392, "#d2423a"]].map(([x, y, colour]) => at(Number(x), Number(y), flower(String(colour)), 1.2)).join("")}${[[170, 300], [280, 306], [410, 300]].map(([x, y]) => at(x, y, bee, 1.1)).join("")}${at(200, 262, hen)}${at(260, 274, flip(hen))}${at(320, 260, hen)}${at(420, 270, '<path d="M-44 0Q-30-40 0-40T44 0Z" fill="#6b4a2e"/>')}${label(200, 34, "ökologisch", "#fffdf6", GREEN, 40)}`)}
	<path d="M480 10H790V390H480Z" fill="#fffdf6" stroke="#d8c39a" stroke-width="4"/>${BARS.map((name, i) => `<text x="496" y="${46 + i * 90}" dominant-baseline="central" font-size="35" font-weight="700" fill="${INK}">${name}</text><path d="M500 ${84 + i * 90}H770" stroke="#e6dcc6" stroke-width="24" stroke-linecap="round"/>${LEVELS.map((row, b) => when(`b${b}`, `<path d="M500 ${84 + i * 90}H${500 + row[i] * 88}" stroke="${["#c98a1a", "#a5483a", "#7a4a9c", "#2f7a4a"][i]}" stroke-width="24" stroke-linecap="round"/>`)).join("")}`).join("")}`,
};
