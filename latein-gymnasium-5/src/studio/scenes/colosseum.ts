// Pictures of the fifth site, the Colosseum: the city of Rome and its buildings.
import { BLUE, BROWN, INK, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, text, tick } from "./props";
import { archway, column, horse, person, pop, rome, sign } from "./rome";

/* ---------- the map of the seven hills ---------- */
/** Where a place lies; hills are named on the hill itself. */
export const PLACES = {
	quirinal: [404, 56],
	viminal: [596, 64],
	esquiline: [686, 158],
	capitol: [336, 146],
	forum: [510, 160],
	palatine: [494, 256],
	caelian: [694, 272],
	aventine: [320, 352],
	circus: [500, 344],
	island: [206, 214],
	tiber: [150, 330],
} as const;
type Place = keyof typeof PLACES;
const HILLS: [Place, string, number][] = [
	["quirinal", "Quirinal", 98],
	["viminal", "Viminal", 92],
	["esquiline", "Esquilin", 96],
	["capitol", "Kapitol", 88],
	["palatine", "Palatin", 92],
	["caelian", "Caelius", 92],
	["aventine", "Aventin", 90],
];
const ringed = (look: string, place: Place, rx = 104, ry = 48): string =>
	when(look, `<ellipse cx="${PLACES[place][0]}" cy="${PLACES[place][1]}" rx="${rx}" ry="${ry}" fill="none" stroke="${RED}" stroke-width="9"/>`);
export const romeMap: Picture = {
	label:
		"Karte von Rom: Links fließt der Tiber mit einer kleinen Insel, östlich davon liegen sieben Hügel; zwischen Kapitol und Palatin das Forum, zwischen Palatin und Aventin der Circus Maximus",
	art: `<rect width="800" height="400" fill="#dfe3b4"/><path d="M0 0H800V400H0Z" fill="none"/><path d="M206-10C214 60 92 70 84 128 78 184 206 168 212 222 218 278 96 276 100 336 102 366 150 380 156 410" fill="none" stroke="#5aa9d6" stroke-width="42" stroke-linecap="round"/><path d="M206-10C214 60 92 70 84 128 78 184 206 168 212 222 218 278 96 276 100 336 102 366 150 380 156 410" fill="none" stroke="#a9dcef" stroke-width="6" stroke-dasharray="18 24" opacity=".8"/><ellipse cx="206" cy="214" rx="11" ry="24" fill="#c9b97a" stroke="#fffdf5" stroke-width="3" transform="rotate(12 206 214)"/>
	${HILLS.map(([id, name, rx]) => `<ellipse cx="${PLACES[id][0]}" cy="${PLACES[id][1] + 6}" rx="${rx}" ry="42" fill="#8d9a58"/><ellipse cx="${PLACES[id][0]}" cy="${PLACES[id][1]}" rx="${rx}" ry="40" fill="#fbf3dc"/>${at(PLACES[id][0], PLACES[id][1], text(name, 38, INK))}`).join("")}
	<path d="M430 132H592L582 190H440Z" fill="#c8694a"/>${at(510, 160, text("Forum", 38, "#fff"))}<rect x="420" y="322" width="200" height="46" rx="23" fill="#e0b070" stroke="#8a5200" stroke-width="4"/>${at(520, 346, text("Circus", 36, INK))}${at(92, 226, text("Tiber", 38, BLUE))}
	${ringed("1", "island", 40, 46)}${ringed("2", "capitol")}${ringed("3", "palatine")}${ringed("4", "forum", 88, 44)}`,
};

/* ---------- arena, race track, triumphal arch ---------- */
const crowd = (y: number, n = 40): string =>
	Array.from({ length: n }, (_, i) => `<circle cx="${10 + (i * 780) / (n - 1)}" cy="${y + (i % 2) * 9}" r="7" fill="${["#b8332a", "#fffdf5", "#2f6fa8", "#e0a13a", "#5f8d3f"][(i * 7) % 5]}"/>`).join("");
const tiers = `<rect width="800" height="400" fill="#a9d8ec"/><path d="M0 60C200 28 600 28 800 60V250H0Z" fill="#d9b98a"/>${[74, 112, 150].map((y) => `${crowd(y)}<path d="M0 ${y + 24}H800" stroke="#b99f6f" stroke-width="5"/>`).join("")}<path d="M0 196H800V252H0Z" fill="#c98f5f"/><path d="M0 252H800" stroke="#7d5128" stroke-width="6"/>`;
const lion = `<path d="M-46 0V-34M-20 0V-34M22 0V-34M44 0V-34" stroke="#c98a35" stroke-width="13" stroke-linecap="round"/><rect x="-56" y="-66" width="108" height="42" rx="20" fill="#e0a13a"/><path d="M-54-56C-80-60-84-84-72-96" fill="none" stroke="#c98a35" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="-70" r="32" fill="#9a5f28"/><circle cx="62" cy="-68" r="20" fill="#e9b45c"/><circle cx="58" cy="-73" r="3" fill="#2a2430"/><circle cx="70" cy="-73" r="3" fill="#2a2430"/><path d="M60-62h9l-4.500 6Z" fill="#2a2430"/>`;
const oval = `<path d="M150 330V150C150 96 650 96 650 150V330C650 372 150 372 150 330Z" fill="#e2c08c"/><path d="M150 150C150 204 650 204 650 150S150 96 150 150Z" fill="#c98f5f"/><path d="M212 152C212 186 588 186 588 152S212 118 212 152Z" fill="#f0d9a0"/>${[210, 262, 314]
	.map((y, row) =>
		Array.from({ length: 13 }, (_, i) => {
			const x = 176 + i * 37;
			const bend = Math.sqrt(Math.max(0, 1 - ((x - 400) / 252) ** 2)) * 38;
			return `<path d="M${x - 11} ${y + bend}v-20a11 11 0 0 1 22 0v20Z" fill="${row === 2 ? "#5c3a1c" : "#7d5128"}"/>`;
		}).join(""),
	)
	.join("")}`;
const cart = (x: number, y: number, s: number, tunic: string): string =>
	at(x, y, `${[3, 2, 1, 0].map((n) => at(74 + n * 9, -n * 7, horse(["#9a5f38", "#c9b49a", "#6f4a34", "#b98a5c"][n]), 0.72)).join("")}<path d="M20-46L112-62" stroke="#5c4632" stroke-width="5"/><rect x="-30" y="-108" width="34" height="50" rx="14" fill="${tunic}"/><circle cx="-13" cy="-124" r="17" fill="#d9a06f"/><path d="M-31-126a18 18 0 0 1 36 0Z" fill="${tunic}"/><path d="M-2-92L60-78" stroke="#d9a06f" stroke-width="9" stroke-linecap="round"/><path d="M-46-26H20V-66C4-60-22-58-46-72Z" fill="${tunic}" stroke="#c9a24a" stroke-width="4"/><circle cx="-12" cy="-18" r="20" fill="none" stroke="#5c3a1c" stroke-width="7"/>`, s);
const triumph = `<path d="M170 390V120H630V390H574V286A34 34 0 0 0 506 286V390H470V246A70 70 0 0 0 330 246V390H294V286A34 34 0 0 0 226 286V390Z" fill="#efe3c8" stroke="#c9b17f" stroke-width="5"/><path d="M160 122H640V104H160ZM186 104V52H614V104Z" fill="#e0cda4"/><path d="M176 172H624" stroke="#c9b17f" stroke-width="6"/>${[206, 312, 488, 594].map((x) => at(x, 390, column(210, 16))).join("")}`;
export const buildings: Picture = {
	label:
		"Nacheinander: das ovale Kolosseum von außen, die Gänge und Aufzüge unter dem Sandboden, die lange Rennbahn des Circus Maximus und der Konstantinsbogen mit drei Durchgängen",
	art: `${when("0 1 4", rome())}${when("0", `${at(210, 392, archway(170, 190), 1)}${at(590, 392, archway(170, 190), 1)}${at(400, 220, text("?", 120, BROWN))}`)}
	${when("1", `<ellipse cx="400" cy="362" rx="290" ry="26" fill="#000" opacity=".12"/>${oval}`)}
	${when("2", `${tiers}<path d="M0 252H800V276H0Z" fill="#f0d9a0"/><path d="M0 276H800V286H0Z" fill="#8a5a2b"/><path d="M0 286H800V400H0Z" fill="#7a5a44"/>${[90, 230, 570, 710].map((x) => `<path d="M${x - 46} 400V330A46 30 0 0 1 ${x + 46} 330V400Z" fill="#3c2c24"/>`).join("")}<path d="M330 400V276H470V400Z" fill="#3c2c24"/><path d="M344 276V400M456 276V400" stroke="#c9a24a" stroke-width="5"/><g class="breathe"><rect x="336" y="372" width="128" height="12" fill="#a86f43"/>${at(396, 372, lion, 0.72)}</g>${arrow(520, 384, 520, 302, "#ffc53d", 10)}`)}
	${when("3", `<rect width="800" height="400" fill="#a9d8ec"/><path d="M0 70C200 40 600 40 800 70V190H0Z" fill="#d9b98a"/>${crowd(96)}${crowd(134)}<path d="M0 178H800V400H0Z" fill="#e6c083"/><path d="M0 178H800" stroke="#f7efdc" stroke-width="9"/><path d="M130 292H670" stroke="#a94f38" stroke-width="26" stroke-linecap="round"/><path d="M400 280L388 150 400 118 412 150Z" fill="#c8694a"/>${[150, 172, 628, 650].map((x) => `<path d="M${x - 9} 282L${x} 226 ${x + 9} 282Z" fill="#ffc53d"/>`).join("")}<g transform="translate(600 0) scale(-1 1)">${cart(250, 262, 0.62, "#2f6fa8")}</g>${cart(440, 392, 0.9, "#b8332a")}${cart(140, 392, 0.9, "#3f8a4a")}`)}
	${when("4", triumph)}
	${["Kolosseum", "unter dem Sand", "Circus Maximus", "Konstantinsbogen"].map((value, i) => pop(String(i + 1), at(400, 38, sign([value], 46)))).join("")}`,
};

/* ---------- water needs a gentle slope ---------- */
const bath = `<path d="M560 392V286H780V392Z" fill="#efe3c8"/><path d="M548 288L670 226 792 288Z" fill="#c8694a"/>${[584, 756].map((x) => at(x, 392, column(104, 18))).join("")}`;
const channel = (y1: number, y2: number): string => {
	const piers = [240, 310, 380, 450, 520];
	const height = (x: number): number => y1 + ((y2 - y1) * (x - 190)) / (560 - 190);
	return `${piers.map((x) => `<path d="M${x - 9} 392V${height(x)}H${x + 9}V392Z" fill="#d9b98a"/>`).join("")}${piers.slice(1).map((x) => `<path d="M${x - 61} ${height(x) + 44}A26 26 0 0 1 ${x - 9} ${height(x) + 44}V${height(x) + 8}H${x - 61}Z" fill="#d9b98a"/>`).join("")}<path d="M184 ${y1}L566 ${y2}" stroke="#c69a5c" stroke-width="24"/>`;
};
const flow = (y1: number, y2: number, full = true): string =>
	`<path d="M184 ${y1 - 14}L${full ? 566 : 330} ${full ? y2 - 14 : y1 - 14 + ((y2 - y1) * 146) / 382}" stroke="#3f93c8" stroke-width="12" stroke-linecap="round"/>`;
const pool = `<path d="M602 362H740L728 392H614Z" fill="#59aee0"/>`;
export const waterway: Picture = {
	label:
		"Ein Aquädukt führt von einer Quelle am Berg zu einem Badehaus: Je nach Gefälle bleibt das Wasser stehen, fließt ruhig ins Becken oder schießt so schnell, dass Mauern brechen",
	art: `${rome()}<path d="M0 392C60 392 90 150 190 122V392Z" fill="#7f9a5a"/><path d="M0 110C70 60 150 90 200 126V170C120 220 60 360 0 400Z" fill="#8fa866"/><circle cx="168" cy="126" r="22" fill="#3f93c8"/>${bath}
	${when("0", `${channel(180, 138)}${flow(180, 138, false)}<path d="M186 166C170 200 180 240 160 262" fill="none" stroke="#3f93c8" stroke-width="12" stroke-linecap="round"/>`)}
	${when("1", `${channel(150, 150)}<path d="M190 138H400" stroke="#3f93c8" stroke-width="12" stroke-linecap="round"/><path d="M400 138H500" stroke="#3f93c8" stroke-width="4" stroke-linecap="round"/>`)}
	${when("2", `${channel(140, 196)}${flow(140, 196)}<path d="M566 182C590 190 640 240 668 366" fill="none" stroke="#3f93c8" stroke-width="12" stroke-linecap="round"/>${pool}${at(700, 60, tick("#2f9a4c", 1.5))}`)}
	${when("3", `${channel(116, 322)}${flow(116, 322)}<path d="M560 306C590 300 560 250 600 240M566 308C600 330 610 270 640 280M556 300C560 260 530 250 540 226" fill="none" stroke="#3f93c8" stroke-width="9" stroke-linecap="round"/><path d="M430 232l18 22-14 14 22 26" fill="none" stroke="${INK}" stroke-width="6"/>`)}
	${["bergauf", "ganz eben", "sanft bergab", "sehr steil"].map((value, i) => when(String(i), at(400, 40, sign([value], 48)))).join("")}`,
};

/* ---------- an arch that holds itself ---------- */
const STONES = 9;
const wedge = (i: number): string => {
	const a0 = Math.PI - (i * Math.PI) / STONES;
	const a1 = Math.PI - ((i + 1) * Math.PI) / STONES;
	const p = (r: number, a: number): string => `${Math.round(400 + r * Math.cos(a))} ${Math.round(290 - r * Math.sin(a))}`;
	return `<path d="M${p(130, a0)}A130 130 0 0 1 ${p(130, a1)}L${p(196, a1)}A196 196 0 0 0 ${p(196, a0)}Z" fill="${i === 4 ? "#c8694a" : i % 2 ? "#e2cda0" : "#d5bb84"}" stroke="#a88356" stroke-width="4" stroke-linejoin="round"/>`;
};
const props = `<path d="M270 290A130 130 0 0 1 530 290Z" fill="#a86f43"/><path d="M280 392L330 290M520 392L470 290M400 392V290M290 340H510" stroke="#8a5a2b" stroke-width="14"/><path d="M300 270L400 180 500 270M400 180V290" fill="none" stroke="#7a4d2c" stroke-width="8"/>`;
export const keystone: Picture = {
	label:
		"Bau eines Rundbogens: Holzgerüst zwischen zwei Pfeilern, Keilsteine von beiden Seiten, der rote Schlussstein in der Mitte, dann ohne Gerüst mit Lucia und Marcus darunter",
	art: `${rome()}<path d="M0 392H800V400H0Z" fill="#b99f6f"/><path d="M200 392V290H272V392ZM528 392V290H600V392Z" fill="#d5bb84" stroke="#a88356" stroke-width="4"/>
	${when("1 2 3", props)}${when("2 3 4", [0, 1, 2, 3, 5, 6, 7, 8].map(wedge).join(""))}${when("3 4", wedge(4), "drop-in")}
	${when("4", `${person("lucia", 356, 392, 0.86, { mood: "sing", left: [-44, -124, -56, -160] })}${person("marcus", 446, 392, 0.86, { mood: "sing", right: [44, -124, 56, -160] })}`)}${when("0", person("servus", 400, 392, 0.94, { mood: "think" }))}
	${when("3", `<path d="M560 70L424 108" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>${at(640, 56, sign(["Schlussstein"], 40, "#fffdf6", RED))}`)}`,
};

/* ---------- Greek steps, Roman podium ---------- */
const CAPITALS = [
	`<path d="M-24 0H24L18 12H-18Z" fill="#fffaf0" stroke="#b99f6f" stroke-width="3"/>`,
	`<path d="M-26 0H26V8H-26Z" fill="#fffaf0" stroke="#b99f6f" stroke-width="3"/><circle cx="-20" cy="14" r="9" fill="#fffaf0" stroke="#b99f6f" stroke-width="4"/><circle cx="20" cy="14" r="9" fill="#fffaf0" stroke="#b99f6f" stroke-width="4"/>`,
	`<path d="M-26 0H26L16 32H-16Z" fill="#fffaf0" stroke="#b99f6f" stroke-width="3"/><path d="M-20 4C-16 18-12 18-10 30M20 4C16 18 12 18 10 30M0 6V30M-10 4Q-4 14-2 28M10 4Q4 14 2 28" stroke="#7d9a52" stroke-width="4" fill="none"/>`,
];
const pillar = (x: number, bottom: number, top: number, kind: number): string =>
	`<path d="M${x - 14} ${top}H${x + 14}L${x + 17} ${bottom}H${x - 17}Z" fill="#fbf4e2"/><path d="M${x - 5} ${top + 30}V${bottom}M${x + 5} ${top + 30}V${bottom}" stroke="#cdb98d" stroke-width="3"/>${at(x, top, CAPITALS[kind])}${kind ? `<path d="M${x - 21} ${bottom}h42v-9h-42Z" fill="#efe3c8"/>` : ""}`;
/** Base "b0" Greek steps or "b1" Roman podium, columns "s0" to "s2". */
export const templeKit: Picture = {
	label:
		"Tempel zum Zusammenbauen: unten griechische Stufen ringsum oder ein hohes römisches Podium mit Treppe vorn, darauf dorische, ionische oder korinthische Säulen",
	art: `${rome()}
	${when("b0", `<path d="M150 392H650V372H626V354H602V336H198V354H174V372H150Z" fill="#e0cda4" stroke="#b99f6f" stroke-width="3"/><path d="M174 372H626M198 354H602" stroke="#b99f6f" stroke-width="3"/>`)}
	${when("b1", `<path d="M190 392V312H610V392Z" fill="#d5bb84" stroke="#a88356" stroke-width="3"/><path d="M300 392V376H308V360H316V344H324V328H332V312H468V328H476V344H484V360H492V376H500V392Z" fill="#f1e4c4" stroke="#a88356" stroke-width="3"/><path d="M308 376H492M316 360H484M324 344H476M332 328H468" stroke="#a88356" stroke-width="3"/>`)}
	${[0, 1, 2].map((kind) => when(`b0+s${kind}`, [226, 296, 366, 434, 504, 574].map((x) => pillar(x, 336, 176, kind)).join("")) + when(`b1+s${kind}`, [226, 296, 366, 434, 504, 574].map((x) => pillar(x, 312, 176, kind)).join(""))).join("")}
	<path d="M190 176H610V152H190Z" fill="#efe3c8" stroke="#b99f6f" stroke-width="3"/><path d="M178 152H622L400 74Z" fill="#c8694a"/><path d="M226 145H574L400 88Z" fill="#fbf4e2"/>
	${when("s0", at(400, 34, sign(["dorisch"], 42)))}${when("s1", at(400, 34, sign(["ionisch"], 42)))}${when("s2", at(400, 34, sign(["korinthisch"], 42)))}`,
};
