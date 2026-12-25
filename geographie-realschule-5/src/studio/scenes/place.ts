// Lernbereich 1: a meadow or a car park at the river, one school seen in
// four media, the way from an aerial photo to a map, and an open atlas.
import { earth } from "./globe";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, since, when } from "./picture";
import { arrow, cloud, grass, night, sun, text, tick, tree } from "./props";

export const car = (colour: string, s = 1): string =>
	`<g transform="scale(${s})"><path d="M-52-16C-52-30-40-32-30-34L-16-52H20L38-34C50-32 54-28 54-12H-52Z" fill="${colour}"/><path d="M-20-36L-10-47H2V-36ZM8-36V-47H17L28-36Z" fill="#dff0f8"/><circle cx="-28" cy="-10" r="11" fill="#2a2430"/><circle cx="30" cy="-10" r="11" fill="#2a2430"/><circle cx="-28" cy="-10" r="4" fill="#c5ccd6"/><circle cx="30" cy="-10" r="4" fill="#c5ccd6"/></g>`;
const rain = (n: number, y = 90, h = 140): string =>
	`<g class="waves" stroke="#5b9fd6" stroke-width="5" stroke-linecap="round">${Array.from({ length: n }, (_, i) => `<path style="--i:${i % 4}" d="M${(i * 97) % 790} ${y + ((i * 53) % h)}l-6 20"/>`).join("")}</g>`;

/* ---------- 1 meadow and car park ---------- */
const flower = (x: number, y: number, colour: string): string =>
	`<path d="M${x} ${y}V${y - 20}" stroke="#4f9150" stroke-width="4"/><circle cx="${x}" cy="${y - 24}" r="7" fill="${colour}"/><circle cx="${x}" cy="${y - 24}" r="3" fill="#ffc53d"/>`;
/** The ground is cut open, so the way of the water can be seen. */
export const meadow: Picture = {
	label:
		"Eine Fläche neben einem Fluss, der Boden ist aufgeschnitten; je nach Einstellung liegt dort eine Wiese oder ein Parkplatz, und es ist trocken oder es regnet",
	art: `<defs><linearGradient id="fair" x2="0" y2="1"><stop stop-color="#8fd0ee"/><stop offset="1" stop-color="#e8f6f2"/></linearGradient><linearGradient id="grey" x2="0" y2="1"><stop stop-color="#7f93a6"/><stop offset="1" stop-color="#cfd9de"/></linearGradient></defs>
	${when("w0", `<rect width="800" height="260" fill="url(#fair)"/>${sun(690, 62, 32)}${at(420, 60, cloud(), 0.7)}`)}${when("w1", `<rect width="800" height="260" fill="url(#grey)"/>${at(190, 52, cloud("#e4e9ee"), 1.3)}${at(440, 44, cloud("#d3dbe2"), 1.5)}${at(680, 56, cloud("#e4e9ee"), 1.3)}`)}
	<path d="M0 226Q120 176 260 206T540 196 800 214V270H0Z" fill="#a3cf83"/><rect y="262" width="160" height="80" fill="#8cc073"/><path d="M150 252H800V400H0V340L60 336C96 330 120 296 150 252Z" fill="#8a5f3c"/><path d="M150 252H800V276H142Z" fill="#6b4526"/><path d="M0 368Q300 350 800 366V400H0Z" fill="#6fb0dc" opacity=".8"/><g fill="#a87a50"><circle cx="260" cy="318" r="7"/><circle cx="420" cy="336" r="6"/><circle cx="560" cy="306" r="8"/><circle cx="700" cy="330" r="6"/><circle cx="330" cy="300" r="5"/></g>
	${when("!f1 w0", '<path d="M0 300H112C100 318 84 332 60 336L0 340Z" fill="#3f8fce"/>')}${when("f0+w1", '<path d="M0 288H122C104 316 84 332 60 336L0 340Z" fill="#3f8fce"/>')}${when("f1+w1", '<path d="M0 262H143C116 306 92 330 60 336L0 340Z" fill="#3f8fce"/><path class="waves" d="M6 276q14-9 28 0t28 0 28 0 28 0" stroke="#cdeaf6" stroke-width="5" fill="none"/>')}
	${when("f0", `<path d="M144 246Q300 236 480 242T800 240V262H140Z" fill="#6fae57"/>${[190, 250, 330, 400, 470, 620, 760].map((x) => grass(x, 246)).join("")}${flower(220, 246, "#e06a8a")}${flower(300, 244, "#fff")}${flower(370, 244, "#d9543f")}${flower(520, 244, "#fff")}${flower(660, 242, "#e06a8a")}${at(574, 250, tree("#4c873a", 0.8))}<g stroke="#5a3a20" stroke-width="5" fill="none"><path d="M572 256C566 280 546 290 540 308M576 256C584 284 604 290 610 312"/></g>`)}
	${when("f1", `<path d="M150 240H800V262H142Z" fill="#4a4f5c"/><path d="M150 240H800V246H148Z" fill="#6b7180"/>${[220, 340, 460, 580, 700].map((x) => `<path d="M${x} 241H${x + 30}" stroke="#fff" stroke-width="6"/>`).join("")}${at(290, 242, car("#d9543f"))}${at(420, 242, car("#e0a92e"))}${at(550, 242, car("#4d86b8"))}<path d="M690 240V150" stroke="#5b6472" stroke-width="8"/><rect x="660" y="96" width="60" height="60" rx="8" fill="#2f5fa8"/>${at(690, 127, text("P", 48, "#fff"))}`)}
	${when("w1", rain(26, 96, 116))}
	${when("f0+w1", `${[200, 300, 400, 500, 680, 750].map((x, i) => arrow(x, 270, x, 322 + (i % 2) * 14, "#8fd0f5", 8)).join("")}`)}
	${when("f1+w1", `<path d="M160 236H790" stroke="#5b9fd6" stroke-width="8" stroke-linecap="round" stroke-dasharray="30 12"/>${arrow(660, 224, 616, 224, "#2f6db5", 9)}${arrow(506, 224, 470, 224, "#2f6db5", 9)}${arrow(376, 224, 340, 224, "#2f6db5", 9)}${arrow(206, 222, 132, 256, "#2f6db5", 9)}`)}
	${when("namen", `${label(300, 60, "Natur", "#fffdf6", GREEN, 38)}${label(620, 60, "Mensch", "#fffdf6", RED, 38)}`)}
	${when("f0+w1", label(470, 370, "Regen versickert", "#fffdf6", GREEN, 38))}${when("f1+w1", label(470, 370, "Regen fließt schnell ab", "#fffdf6", RED, 38))}${when("w0+f0", label(470, 370, "Wiese am Fluss", "#fffdf6", GREEN, 38))}${when("w0+f1", label(470, 370, "Parkplatz am Fluss", "#fffdf6", INK, 38))}`,
};

/* ---------- 2 and 3 one school, seen from above ---------- */
const RIVER = "M150-10C120 60 200 120 168 190 140 250 190 320 158 410";
const crownAt: [number, number, number][] = [
	[640, 60, 26], [684, 44, 30], [732, 70, 32], [770, 36, 28], [700, 100, 26], [756, 116, 28], [650, 112, 22], [606, 36, 20], [790, 84, 24],
];
const top = (x: number, y: number, r: number, i = 0): string =>
	`<circle cx="${x + 6}" cy="${y + 7}" r="${r}" fill="#1f3320" opacity=".4"/><circle cx="${x}" cy="${y}" r="${r}" fill="${["#4a7a3a", "#5b8c44", "#416f36"][i % 3]}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.4}" fill="#8ab566" opacity=".6"/>`;
const roof = (x: number, y: number, w: number, h: number, colour: string, dark: string): string =>
	`<path d="M${x + 7} ${y + 8}h${w}v${h}h${-w}Z" fill="#1f2a20" opacity=".4"/><path d="M${x} ${y}h${w}v${h / 2}h${-w}Z" fill="${colour}"/><path d="M${x} ${y + h / 2}h${w}v${h / 2}h${-w}Z" fill="${dark}"/><path d="M${x} ${y + h / 2}h${w}" stroke="#fff" stroke-width="2" opacity=".5"/>`;
const carTop = (x: number, y: number, colour: string, turn = 0): string =>
	at(x, y, `<rect x="-15" y="-8" width="30" height="16" rx="5" fill="${colour}"/><rect x="-7" y="-6" width="12" height="12" rx="2" fill="#26313c"/>`, 1, turn);
const people = [[470, 212], [486, 204], [512, 214], [540, 206], [446, 206]] as const;
/** The aerial photo: everything that was there at this moment. */
const photo = `<rect width="800" height="400" fill="#7f9a58"/><g opacity=".5">${Array.from({ length: 60 }, (_, i) => `<ellipse cx="${(i * 137) % 800}" cy="${(i * 71) % 400}" rx="${14 + (i % 5) * 6}" ry="${5 + (i % 3) * 3}" fill="${i % 2 ? "#6c8a4a" : "#94ab68"}"/>`).join("")}</g>
	<path d="${RIVER}" fill="none" stroke="#5c6f3e" stroke-width="54"/><path d="${RIVER}" fill="none" stroke="#3a6f8c" stroke-width="42"/><path d="M140 40q10 26 26 40M176 210q-16 30-14 60" stroke="#8fc0d6" stroke-width="5" fill="none" opacity=".7"/>
	<path d="M-10 262C200 246 520 286 810 250" fill="none" stroke="#6f7078" stroke-width="34"/><path d="M-10 262C200 246 520 286 810 250" fill="none" stroke="#e8e6dc" stroke-width="3" stroke-dasharray="16 14"/><path d="M134 236H196V282H134Z" fill="#9a958a"/><path d="M134 240H196M134 278H196" stroke="#55524c" stroke-width="5"/>
	<path d="M430 176H590V236H430Z" fill="#b7ab94"/><path d="M576 200C620 190 640 160 640 130" stroke="#c9bb9c" stroke-width="10" fill="none"/>
	${roof(330, 70, 100, 90, "#b0563f", "#8f4230")}${roof(430, 96, 170, 80, "#b5604a", "#93493a")}${crownAt.map(([x, y, r], i) => top(x, y, r, i)).join("")}${top(446, 224, 14)}${top(580, 222, 13, 1)}
	${roof(290, 306, 76, 54, "#a8684a", "#875038")}${roof(400, 320, 70, 50, "#7f7a78", "#625e5c")}${roof(500, 312, 76, 54, "#b0563f", "#8f4230")}${roof(640, 300, 96, 48, "#9a5a4a", "#7c4438")}${roof(604, 306, 40, 40, "#5f7078", "#4a585f")}${top(250, 330, 17, 1)}${top(588, 370, 15)}${top(760, 350, 20, 2)}
	${carTop(236, 246, "#d9543f", -2)}${carTop(330, 270, "#eef2f6", 3)}${carTop(620, 262, "#4d86b8", -5)}${carTop(716, 270, "#e0a92e", -6)}${carTop(424, 266, "#33303c", 3)}${people.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${["#ffd76a", "#fff", "#e06a8a", "#8fd0ee", "#ffb27a"][i]}"/>`).join("")}`;
/** What is kept for the map gets a frame. */
const chosen = `<g fill="none" stroke="#ffe08a" stroke-width="7"><path d="M326 66H604V180H430V164H326Z"/><path d="M-6 240C200 224 520 264 806 228M-6 284C200 268 520 308 806 272"/><path d="M590 14H796V146H624Z"/><rect x="284" y="300" width="88" height="66"/><rect x="394" y="314" width="82" height="62"/><rect x="494" y="306" width="88" height="66"/><rect x="598" y="294" width="144" height="60"/></g><path d="${RIVER}" fill="none" stroke="#ffe08a" stroke-width="7"/><rect width="800" height="400" fill="#0d1a20" opacity=".12"/>`;
const flat = `<rect width="800" height="400" fill="#eef3d6"/><path d="M590-6H806V150H630Z" fill="#bfe0a4"/><path d="${RIVER}" fill="none" stroke="#6fb8e6" stroke-width="40"/><path d="M-10 262C200 246 520 286 810 250" fill="none" stroke="#a89c80" stroke-width="32"/><path d="M-10 262C200 246 520 286 810 250" fill="none" stroke="#fffdf6" stroke-width="24"/>
	<path d="M330 70H430V96H600V176H430V160H330Z" fill="#d98a6a" stroke="#8f4230" stroke-width="4"/>${[[290, 306, 76, 54], [400, 320, 70, 50], [500, 312, 76, 54], [604, 306, 132, 42]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c9bda6" stroke="#8a7a5c" stroke-width="3"/>`).join("")}`;
const flag = `<path d="M-22 22V-8H22V22Z" fill="#7446a8"/><path d="M-29-6L0-26 29-6Z" fill="#7446a8"/><path d="M0-26V-54H28V-40H0" fill="#e0a92e" stroke="${INK}" stroke-width="3"/>`;
const steeple = `<path d="M-6 24V-6H28V24Z" fill="#b8332a"/><path d="M-22 24V-14H-4V24Z" fill="#b8332a"/><path d="M-13-14V-36M-22-28H-4" stroke="#b8332a" stroke-width="6"/>`;
const firs = `<path d="M-24 14L-10-18 4 14ZM2 22L18-14 34 22Z" fill="#2f7a3a"/>`;
const stop = `<circle r="21" fill="#ffd24a" stroke="#2c7040" stroke-width="6"/><path d="M-7-10V10M7-10V10M-7 0H7" stroke="#2c7040" stroke-width="5.500" fill="none"/>`;
const signs = `${at(480, 122, flag, 1.1)}${at(676, 322, steeple)}${at(676, 70, firs)}${at(746, 96, firs)}${at(560, 262, stop, 0.95)}`;
const north = `<path d="M0-46L18 8 0-4-18 8Z" fill="${RED}"/>${at(0, 30, text("N", 38))}`;
const legend = `<g transform="translate(14 14)"><rect width="272" height="222" rx="10" fill="#fffdf6" stroke="#a89c80" stroke-width="4"/>${at(160, 28, text("Legende", 38))}${(
	[
		[flag, "Schule"],
		[steeple, "Kirche"],
		[firs, "Wald"],
		[stop, "Bushalt"],
	] as const
)
	.map(([art, name], i) => `${at(46, 75 + i * 42, art, 0.6)}<text x="88" y="${72 + i * 42}" dominant-baseline="central" font-size="36" font-weight="700" fill="${INK}">${name}</text>`)
	.join("")}</g>`;
const metres = `<path d="M600 384H740M600 372V396M740 372V396" stroke="${INK}" stroke-width="6"/>${at(526, 380, text("100 m", 36))}`;
export const toMap: Picture = {
	label:
		"Ein Schulgelände am Fluss von oben: erst ein Luftbild mit Autos und Menschen, dann Schritt für Schritt eine Karte mit Zeichen und Legende",
	art: `${when("0 1", photo)}${when("1", chosen)}${since(2, flat)}${since(3, signs)}${since(4, `${legend}${at(764, 330, `<circle cy="-4" r="50" fill="#fffdf6" opacity=".9"/>${north}`)}${metres}`)}${when("0", label(160, 370, "Luftbild", "#fffdf6", INK, 38))}${when("1", label(160, 370, "auswählen", "#fffdf6", BROWN, 38))}${when("2", label(160, 370, "vereinfachen", "#fffdf6", BROWN, 38))}${when("3", label(170, 370, "Zeichen setzen", "#fffdf6", BROWN, 38))}${when("4", label(170, 370, "fertige Karte", "#fffdf6", GREEN, 38))}`,
};

/** The same place from the side: roofs, walls and the horizon can be seen. */
const oblique = `<rect width="800" height="120" fill="#bfe3f2"/><path d="M0 116Q200 60 400 96T800 78V150H0Z" fill="#8fb07a"/><path d="M0 128H800V400H0Z" fill="#8cb364"/><path d="M178 128C172 180 236 210 196 280 172 330 184 372 150 410H40C80 340 60 320 92 260 122 206 118 170 148 128Z" fill="#4f93b8"/><path d="M0 300L800 246V290L0 356Z" fill="#7d7f88"/><path d="M0 328L800 268" stroke="#f0eee4" stroke-width="4" stroke-dasharray="24 18"/><path d="M60 300L200 290V338L52 350Z" fill="#b5afa2"/>
	${[[620, 148], [664, 140], [712, 152], [756, 142], [690, 172], [742, 178], [786, 164]].map(([x, y], i) => at(x, y + 34, `<path d="M0 0V-18" stroke="#6b4526" stroke-width="7"/><circle cy="-36" r="24" fill="${["#4a7a3a", "#5b8c44", "#416f36"][i % 3]}"/>`)).join("")}
	<path d="M300 160H400V216H300Z" fill="#f2dfc2"/><path d="M286 162L318 116H416L404 162Z" fill="#b0563f"/><path d="M400 164H590V228H400Z" fill="#ecd3ae"/><path d="M392 168L414 122H604L598 168Z" fill="#b5604a"/><g fill="#5f86a4">${[316, 346, 374, 420, 452, 484, 516, 548].map((x) => `<rect x="${x}" y="${x < 400 ? 172 : 180}" width="18" height="18"/>`).join("")}</g><path d="M486 228V202H510V228Z" fill="#7d4a28"/>${at(498, 122, '<path d="M0 0V-46" stroke="#5c4632" stroke-width="5"/><path d="M0-46H34V-28H0Z" fill="#e0a92e"/>')}
	${[[270, 384, "#a8684a"], [410, 372, "#8a6a5a"], [540, 366, "#b0563f"]].map(([x, y, c]) => `<path d="M${Number(x) - 44} ${y}V${Number(y) - 40}H${Number(x) + 44}V${y}Z" fill="#f0e2c8"/><path d="M${Number(x) - 54} ${Number(y) - 38}L${Number(x) - 30} ${Number(y) - 72}H${Number(x) + 34}L${Number(x) + 54} ${Number(y) - 38}Z" fill="${c}"/><rect x="${Number(x) - 26}" y="${Number(y) - 28}" width="16" height="16" fill="#5f86a4"/><rect x="${Number(x) + 10}" y="${Number(y) - 28}" width="16" height="16" fill="#5f86a4"/>`).join("")}
	<path d="M660 372V322H748V372Z" fill="#f6ead2"/><path d="M650 324L672 288H760L758 324Z" fill="#9a5a4a"/><path d="M630 372V268H664V372Z" fill="#fffaf0"/><path d="M624 270L647 214 670 270Z" fill="#5f7078"/>${at(236, 312, car("#d9543f"), 0.5)}${at(630, 288, car("#4d86b8"), 0.5)}`;
const VIEWS = ["Globus", "Schrägluftbild", "Senkrechtluftbild", "Karte"];
const globeView = `${night("#101a3f", "#2b3a78")}<path d="M280 44A190 190 0 0 0 500 356" fill="none" stroke="#b07a3f" stroke-width="13"/>${at(400, 196, `${earth(160, 12, 34)}<path d="M-56-136C-120-90-136 10-104 76" stroke="#fff" stroke-width="15" fill="none" opacity=".25" stroke-linecap="round"/>`)}${at(396, 156, '<path d="M0 0C-5-14-17-20-17-34a17 17 0 0 1 34 0C17-20 5-14 0 0Z" fill="#d2322a" stroke="#fff" stroke-width="4"/><circle cy="-34" r="6" fill="#fff"/>')}<path d="M400 372V358M330 384H470" stroke="#b07a3f" stroke-width="14" stroke-linecap="round"/>`;
const small = (x: number, y: number, art: string, i: number): string =>
	`<g transform="translate(${x} ${y})"><clipPath id="view${i}"><rect width="384" height="190" rx="12"/></clipPath><g clip-path="url(#view${i})"><g transform="scale(.48)">${art}</g></g><rect width="384" height="190" rx="12" fill="none" stroke="#fffdf6" stroke-width="6"/></g>`;
const inner = (art: string): string => art.replace(/url\(#(view\d)\)/g, "none");
export const media: Picture = {
	label:
		"Ein Ort in vier Medien: auf dem Globus als Punkt, schräg von der Seite aus der Luft, senkrecht von oben und als Karte",
	art: `${when("1", globeView)}${when("2", oblique)}${when("3", photo)}${when("4", `${flat}${signs}`)}${VIEWS.map((name, i) => when(`${i + 1}`, label([660, 160, 200, 70][i], [360, 40, 36, 370][i], name, "#fffdf6", [BLUE, BROWN, BROWN, GREEN][i], 40))).join("")}
	${when("0", `<rect width="800" height="400" fill="#33415c"/>${[globeView, oblique, photo, `${flat}${signs}`].map((art, i) => small(8 + (i % 2) * 400, 5 + Math.floor(i / 2) * 200, inner(art), i)).join("")}${VIEWS.map((name, i) => label(200 + (i % 2) * 400, 165 + Math.floor(i / 2) * 200, name, "#fffdf6", INK, 36)).join("")}`)}`,
};

/* ---------- 4 the atlas ---------- */
const G = 82;
const [GX, GY] = [72, 54];
export const field = (col: number, row: number): [number, number] => [
	GX + (col + 0.5) * G,
	GY + (row + 0.5) * G,
];
/** Invented towns with their square. */
export const ATLAS_TOWNS: [name: string, col: number, row: number][] = [
	["Bergstadt", 2, 2],
	["Hafenau", 3, 0],
	["Seedorf", 0, 1],
	["Talheim", 1, 3],
];
const mountain = (x: number, y: number, s: number): string =>
	at(x, y, '<path d="M-30 18L-4-24 10-6 18-16 36 18Z" fill="#a8764a"/><path d="M-4-24L-14-8-4-12 4-14Z" fill="#fff"/><path d="M10-6L18-16 36 18H12Z" fill="#8a5a33"/>', s);
const dot = `<circle r="10" fill="${RED}" stroke="#fff" stroke-width="4"/>`;
export const atlas: Picture = {
	label:
		"Ein aufgeschlagener Atlas: links eine Karte mit Suchgitter, Spalten A bis D und Zeilen 1 bis 4, rechts das Ortsregister",
	art: `<rect width="800" height="400" fill="#b98555"/><path d="M0 60H800M0 180H800M0 310H800" stroke="#a5713f" stroke-width="4"/><path d="M20 14C180 0 340 2 410 22 480 2 640 0 780 14V388C640 374 480 376 410 394 340 376 180 374 20 388Z" fill="#8f3a34"/><path d="M30 18C180 6 340 8 410 26V386C340 370 180 370 30 380Z" fill="#fffdf6"/><path d="M410 26C480 8 640 6 770 18V380C640 370 480 370 410 386Z" fill="#fffaf0"/><path d="M410 26V386" stroke="#cbb98f" stroke-width="6"/>
	<rect x="${GX}" y="${GY}" width="${4 * G}" height="${4 * G - 14}" fill="#cfe3a8"/><clipPath id="page"><rect x="${GX}" y="${GY}" width="${4 * G}" height="${4 * G - 14}"/></clipPath><g clip-path="url(#page)"><path d="M${GX + 2.6 * G} ${GY}C${GX + 2.8 * G} ${GY + 50} ${GX + 3.3 * G} ${GY + 70} ${GX + 4 * G} ${GY + 76}V${GY}Z" fill="#8fcbe6"/><ellipse cx="${GX + 26}" cy="${GY + 146}" rx="30" ry="22" fill="#5aa9d6"/><path d="M${GX + 40} ${GY + 160}C${GX + 90} ${GY + 200} ${GX + 80} ${GY + 280} ${GX + 160} ${GY + 330}M${GX + 200} ${GY + 190}C${GX + 260} ${GY + 160} ${GX + 250} ${GY + 100} ${GX + 262} ${GY + 50}" stroke="#5aa9d6" stroke-width="7" fill="none"/><path d="M${GX + 120} ${GY + 170}C${GX + 200} ${GY + 120} ${GX + 330} ${GY + 170} ${GX + 340} ${GY + 330}H${GX + 180}C${GX + 200} ${GY + 270} ${GX + 110} ${GY + 230} ${GX + 120} ${GY + 170}Z" fill="#ecd9a0"/>${mountain(field(1, 1)[0] + 40, field(1, 1)[1] + 32, 0.9)}${mountain(field(3, 2)[0] - 4, field(3, 2)[1] + 6, 1.1)}${mountain(field(2, 3)[0] + 24, field(2, 3)[1] - 2, 0.95)}${mountain(field(2, 2)[0] - 4, field(2, 2)[1] - 22, 0.8)}<path d="M${field(0, 0)[0] - 20} ${field(0, 0)[1] + 16}l12-26 12 26ZM${field(0, 0)[0] + 6} ${field(0, 0)[1] + 24}l12-26 12 26ZM${field(1, 0)[0] - 14} ${field(1, 0)[1] + 12}l12-26 12 26Z" fill="#3f7f3f"/></g>
	${Array.from({ length: 5 }, (_, i) => `<path d="M${GX + i * G} ${GY}V${GY + 4 * G - 14}M${GX} ${Math.min(GY + i * G, GY + 4 * G - 14)}H${GX + 4 * G}" stroke="#6f6a5c" stroke-width="3"/>`).join("")}
	${["A", "B", "C", "D"].map((l, i) => at(GX + (i + 0.5) * G, 32, text(l, 36, BLUE))).join("")}${[1, 2, 3, 4].map((n, i) => at(50, GY + (i + 0.5) * G - (i === 3 ? 7 : 0), text(String(n), 36, BLUE))).join("")}
	${[0, 1, 2, 3].map((i) => when(`s${i}`, `<rect x="${GX + i * G}" y="${GY}" width="${G}" height="${4 * G - 14}" fill="#ffd24a" opacity=".38"/>`)).join("")}${[0, 1, 2, 3].map((i) => when(`z${i}`, `<rect x="${GX}" y="${GY + i * G}" width="${4 * G}" height="${i === 3 ? G - 14 : G}" fill="#4f9fd0" opacity=".32"/>`)).join("")}
	${ATLAS_TOWNS.map(([, col, row]) => at(field(col, row)[0], field(col, row)[1] + (row === 3 ? 0 : 16), dot)).join("")}
	${[0, 1, 2, 3].flatMap((s) => [0, 1, 2, 3].map((z) => when(`s${s}+z${z}`, `<rect x="${GX + s * G}" y="${GY + z * G}" width="${G}" height="${z === 3 ? G - 14 : G}" fill="none" stroke="${RED}" stroke-width="8"/>`))).join("")}
	${at(600, 52, text("Seite 24", 40, BROWN))}<path d="M440 80H750" stroke="#cbb98f" stroke-width="4"/>
	${ATLAS_TOWNS.map(([name, col, row], i) => {
		const y = 118 + i * 56;
		const entry = `<text x="444" y="${y}" dominant-baseline="central" font-size="38" font-weight="700" fill="${INK}">${name}</text><text x="748" y="${y}" text-anchor="end" dominant-baseline="central" font-size="38" font-weight="700" fill="${BLUE}">${"ABCD"[col]}${row + 1}</text>`;
		return `${when(`s${col}+z${row}`, `<rect x="432" y="${y - 27}" width="326" height="54" rx="8" fill="#ffe08a"/>`)}${entry}`;
	}).join("")}${when("s2+z2", at(596, 346, tick("#2f9a4c", 1.3)))}`,
};
