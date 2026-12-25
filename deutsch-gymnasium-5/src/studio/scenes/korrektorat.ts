// Pictures of the room "Korrektorat" (Sprache untersuchen, Rechtschreiben).
import { figure } from "../people";
import { at, move, type Picture, since, when } from "./picture";
import {
	arrow,
	basket,
	box,
	bubble,
	catAsleep,
	catSitting,
	chair,
	clock,
	cloud,
	dog,
	door,
	grass,
	house,
	indoor,
	lines,
	notebook,
	openBook,
	outdoor,
	pane,
	pencil,
	plant,
	sheet,
	shelf,
	shine,
	speaker,
	sun,
	table,
	text,
	thought,
	tick,
	tile,
	tree,
	umbrella,
	waves,
} from "./props";

const INK = "#2a2430";
const BLUE = "#2f5fa8";
const RED = "#b8332a";
const GREEN = "#2c7040";
const PURPLE = "#74408f";
const BROWN = "#8a5200";
const TEAL = "#12696b";

/** Text that starts at x; may hold tspans. */
const line = (value: string, x: number, y: number, colour = INK, size = 44): string =>
	`<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${colour}">${value}</text>`;
const ink = (value: string, colour: string): string => `<tspan fill="${colour}">${value}</tspan>`;
const plate = (w: number, value: string, fill: string, colour: string, size = 40): string =>
	`<rect x="${-w / 2}" y="-29" width="${w}" height="58" rx="10" fill="${fill}" stroke="#cfc3a8" stroke-width="3"/>${text(value, size, colour)}`;

const glow = (x: number, y: number, rx: number, ry: number): string =>
	`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff2a8" opacity=".85"/>`;
type Word = [value: string, looks?: string, colour?: string];
/** Roughly how wide a bold word of 40 units is, with room at both ends. */
const widthOf = (value: string): number =>
	[...value].reduce(
		(sum, letter) =>
			sum +
			(/[mMwWHN…]/.test(letter)
				? 39
				: /[ijltfI.,!? ]/.test(letter)
					? 15
					: /[A-ZÄÖÜ]/.test(letter)
						? 31
						: 25),
		26,
	);
const centres = (words: Word[], middle = 400): number[] => {
	const all = words.reduce((sum, [value]) => sum + widthOf(value) + 10, -10);
	let x = middle - all / 2;
	return words.map(([value]) => {
		const w = widthOf(value);
		x += w + 10;
		return x - 10 - w / 2;
	});
};
/** A sentence laid out in word cards. A card lights up in its looks. */
const row = (y: number, words: Word[], middle = 400): string => {
	const xs = centres(words, middle);
	return words
		.map(([value, looks, colour = BLUE], i) =>
			at(
				xs[i],
				y,
				`${plate(widthOf(value), value, "#fffdf6", INK)}${looks ? when(looks, plate(widthOf(value), value, colour, "#fff")) : ""}`,
			),
		)
		.join("");
};
const letters = (value: string[], x: number, y: number, colour: (i: number) => string, w = 60): string =>
	value
		.map((l, i) => at(x + (i - (value.length - 1) / 2) * (w + 6), y, tile(l, colour(i), w, 76)))
		.join("");
const rain = `<g stroke="#e4f3fb" stroke-width="4" stroke-linecap="round" opacity=".8">${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 137) % 800} ${(i * 71) % 300}l-8 28"/>`).join("")}</g>`;

/* ---------- Sprachgebrauch ---------- */
const ship = `<path d="M-44 14H44L28 36H-28Z" fill="#a8693c"/><path d="M-2 10V-50" stroke="#5c4632" stroke-width="5"/><path d="M4-48C44-36 40-4 4 4Z" fill="#fff" stroke="#c9bfa6" stroke-width="3"/>`;
export const signpost: Picture = {
	label: "Ein Besucher vor dem Schultor, daneben ein Schild mit wechselnder Aufschrift",
	art: `${outdoor("#bfe0ee", "#f7f3df")}
	<path d="M560 96H800V372H560Z" fill="#e8c69a"/><path d="M546 96H800V74H562Z" fill="#a94f43"/>
	${when("0 1 3", at(684, 372, door("#4d86b8"), 1.1))}${when("2", at(684, 372, door("#4d86b8", true), 1.1))}
	<path d="M232 150h16v232h-16Z" fill="#8a5a3a"/>${at(240, 100, sheet(452, 156))}
	${when("0", at(240, 100, text("…", 80, "#8b93a5")))}
	${when("1", at(240, 100, text("Check-in da lang!", 46, PURPLE)))}
	${when("2", `${at(240, 72, text("Anmeldung", 56, GREEN))}${at(240, 130, text("am Eingang →", 46))}`)}
	${when("3", `${at(240, 72, text("Papier flattert", 46, BLUE))}${at(240, 130, text("wie ein Segel", 46, BLUE))}`)}
	${at(438, 392, `${when("0", figure("opa", { mood: "think", glance: -3 }))}${when("1", figure("opa", { mood: "worried", glance: -3, left: [-46, -108, -34, -146], right: [48, -112, 58, -136] }))}${when("2", figure("opa", { mood: "happy", glance: 3, right: [54, -106, 84, -114] }))}${when("3", figure("opa", { mood: "sing", glance: 3 }))}`)}
	${when("1", at(520, 206, text("???", 54, RED)), "drop-in")}
	${when("3", at(566, 176, thought(170, 126, -84, 62, ship)), "drop-in")}`,
};

/* ---------- Sprache untersuchen ---------- */
export const twoDogs: Picture = {
	label: "Zwei kleine Hunde rennen bei Sonne über eine Wiese, daneben ein Schild mit der Zahl zwei",
	art: `${outdoor("#bfe3f0", "#f9f6df")}
	${row(44, [["Die", "noun", TEAL], ["zwei", "num", PURPLE], ["kleinen", "adj", BROWN], ["Hunde", "noun", BLUE]])}
	${row(112, [["laufen", "verb", RED], ["heute", "adv", GREEN], ["draußen.", "adv", GREEN]])}
	${at(716, 196, `<g class="drift">${sun(0, 0, 40)}</g>`)}
	${at(92, 380, `<path d="M-6 0V-96H6V0Z" fill="#8a5a3a"/>${at(0, -128, `${sheet(104, 92)}${text("2", 76, PURPLE)}`)}`)}
	${grass(196, 384)}${grass(560, 388)}
	<g class="bounce">${at(282, 372, dog({ fur: "#d9a05a", dark: "#b07c3a", tail: "short" }), 0.92)}</g><g class="bounce" style="animation-delay:-.4s">${at(496, 372, dog({ fur: "#a8693c", spot: "chest", tail: "long" }), 0.92)}</g>
	${when("verb", '<g stroke="#fff" stroke-width="8" stroke-linecap="round"><path d="M168 300h40M156 326h40M168 352h34M378 316h26M372 342h26"/></g>', "drop-in")}
	${at(640, 316, `<path d="M0-58V58M-16-58H16M-16 58H16" stroke="${BROWN}" stroke-width="8" stroke-linecap="round"/>`)}${when("adj", at(724, 316, text("klein", 44, BROWN)), "drop-in")}`,
};

const upperOne: Word[] = [["Mira"], ["sucht"], ["ihr", "1", PURPLE], ["Heft."]];
const lowerOne: Word[] = [["Sie", "2", BLUE], ["zeigt"], ["auf"], ["zwei"], ["Hefte."]];
const upperTwo: Word[] = [["Dieses", "3", BROWN], ["gehört"], ["mir!"]];
const lowerTwo: Word[] = [["Lina"], ["gibt"], ["es", "4", TEAL], ["ihr"], ["zurück."]];
/** A dotted trail from a word to what it means. */
const trail = (looks: string, x: number, y: number, tx: number, ty: number, colour: string): string =>
	when(
		looks,
		`<path d="M${x} ${y}C${x} ${y + 64} ${tx} ${y + 20} ${tx} ${ty}" fill="none" stroke="${colour}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 16"/><path d="M${tx - 16} ${ty - 14}L${tx} ${ty + 6} ${tx + 16} ${ty - 14}" fill="none" stroke="${colour}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
	);
export const twoBooks: Picture = {
	label: "Mira steht an einem Tisch mit zwei Heften; Spuren zeigen, was ein Pronomen meint",
	art: `${indoor("#e2dcee", "#a4795a")}
	${trail("1", centres(upperOne)[2], 76, 150, 188, PURPLE)}${trail("2", centres(lowerOne)[0], 144, 150, 188, BLUE)}${trail("3", centres(upperTwo)[0], 76, 640, 200, BROWN)}${trail("4", centres(lowerTwo)[2], 144, 640, 200, TEAL)}
	${when("0 1 2", `${row(44, upperOne)}${row(112, lowerOne)}`)}${when("3 4", `${row(44, upperTwo)}${row(112, lowerTwo)}`)}
	${when("1", glow(150, 296, 84, 108))}${at(150, 392, `${when("0 1", figure("mira", { mood: "think", glance: 3, right: [46, -106, 36, -142] }))}${when("2", figure("mira", { mood: "happy", glance: 3, right: [54, -104, 92, -112] }))}${when("3 4", figure("mira", { mood: "sing", glance: 3, right: [58, -108, 104, -112] }))}`)}
	${at(476, 392, table(420, "#c98a55", 104))}
	${when("3 4", glow(640, 252, 70, 62))}
	${when("4", at(738, 392, figure("lina", { mood: "happy", glance: -3, left: [-46, -106, -62, -126] })), "drop-in")}
	${at(420, 288, notebook("#4d86b8", 1.05), 1, 78)}${at(640, 270, notebook("#d9513f", 1.15))}
	${when("0 1 2", at(530, 250, text("?", 64, "#7a6a8c")))}`,
};

const bowl = `<path d="M-52-34H52L40 0H-40Z" fill="#d9513f"/><ellipse cy="-34" rx="52" ry="11" fill="#8a4a2a"/><path d="M-18-17h36" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g fill="#fff"><circle cx="-20" cy="-22" r="6"/><circle cx="-20" cy="-12" r="6"/><circle cx="20" cy="-22" r="6"/><circle cx="20" cy="-12" r="6"/></g>`;
export const fourCases: Picture = {
	label: "Eine Trainerin gibt der Katze den Napf des Hundes, der Hund schaut zu",
	art: `${indoor("#dce7d6", "#a87f5c")}
	${row(46, [["Die Trainerin", "1", BLUE], ["gibt"], ["der Katze", "2", GREEN]])}
	${row(116, [["den Napf", "3", BROWN], ["des Hundes.", "4", PURPLE]])}
	${when("1", glow(120, 290, 80, 120))}${when("2", glow(430, 312, 88, 88))}${when("3", glow(272, 340, 80, 60))}${when("4", glow(664, 300, 130, 100))}
	${at(120, 390, figure("trainer", { mood: "happy", glance: 3, right: [54, -96, 92, -84] }))}
	${at(276, 372, bowl)}${at(430, 384, catSitting(), 1.15)}
	${at(664, 386, `<g transform="scale(-1 1)">${dog({ spot: "chest" })}</g>`, 1.15)}
	${when("0", at(690, 192, bubble(110, 66, -30, 62, text("?!", 46))))}
	${when("1", at(232, 210, text("Wer?", 48, BLUE)), "drop-in")}${when("2", at(430, 206, text("Wem?", 48, GREEN)), "drop-in")}${when("3", at(276, 258, text("Was?", 48, BROWN)), "drop-in")}${when("4", at(664, 186, text("Wessen?", 48, PURPLE)), "drop-in")}`,
};

const cake = `<rect x="-44" y="-40" width="88" height="40" rx="6" fill="#f2b8c6"/><path d="M-44-26q11 14 22 0 11 14 22 0 11 14 22 0 11 14 22 0V-40H-44Z" fill="#fff"/><g stroke="#4d86b8" stroke-width="6">${[-32, -16, 0, 16, 32].map((x) => `<path d="M${x}-40V-58"/>`).join("")}</g><g fill="#ffb02e">${[-32, -16, 0, 16, 32].map((x) => `<ellipse cx="${x}" cy="-65" rx="4" ry="7"/>`).join("")}</g>`;
export const threeDogs: Picture = {
	label: "Drei Hunde nebeneinander: Keks ist am kleinsten, Milo größer, Luna am größten",
	art: `${outdoor("#c2e4f2", "#fbf6e2")}
	${at(150, 344, dog({ fur: "#d9a05a", dark: "#b07c3a", tail: "short" }), 0.95)}${at(150, 380, text("Keks", 42))}
	${since(1, `${at(374, 344, dog({ fur: "#a8693c", spot: "chest", tail: "long" }), 1.165)}${at(374, 380, text("Milo", 42))}`, "drop-in")}
	${since(2, `${at(662, 344, dog({ fur: "#4a4654", dark: "#33303c", ears: "up", tail: "long", muzzle: "#77728a" }), 1.38)}${at(662, 380, text("Luna", 42))}`, "drop-in")}
	${when("0", at(400, 62, text("groß", 52, GREEN)))}${when("1", at(400, 62, text("größer als", 68, GREEN)), "drop-in")}${when("2", at(400, 62, text("am größten", 88, GREEN)), "drop-in")}
	${when("3", `${at(400, 46, text("so alt wie", 60, BLUE))}${at(374, 174, cake, 0.9)}${at(650, 134, cake, 0.9)}`, "drop-in")}
	${when("1 2", `<g stroke="${GREEN}" stroke-width="5" stroke-dasharray="12 10"><path d="M40 224H330"/><path d="M270 196H560"/></g>`)}`,
};

/** One or two lines of writing on a plate at the top. */
const says = (words: string[]): string => {
	const two = words.length > 1;
	return at(
		400,
		two ? 66 : 48,
		`<rect x="-364" y="${two ? -58 : -40}" width="728" height="${two ? 116 : 80}" rx="14" fill="#fffdf6" stroke="#cfc3a8" stroke-width="3"/>${words.map((w, i) => at(0, two ? i * 52 - 26 : 0, text(w, 48))).join("")}`,
	);
};
/** Four places on the line of time; the marker below moves with the look. */
const moment = (looks: string, place: string, words: string[]): string =>
	when(
		looks,
		`${place}${words.length ? says(words) : ""}`,
	);
const lost = notebook("#d9513f", 1);
export const timeTravel: Picture = {
	label: "Miras Heft auf einer Zeitlinie: im Zug, im Fundbüro, in der Schule und am Schreibtisch",
	art: `${moment(
		"0",
		`${indoor("#cfdde6", "#7d8794", "#5d6673")}${at(70, 130, pane(270, 132, "#bfe3f0"))}${at(460, 130, pane(270, 132, "#bfe3f0"))}<g fill="#3f7a8c"><path d="M90 236a16 16 0 0 1 16-16H300a16 16 0 0 1 16 16v64H90ZM76 296H330v34H76Z"/><path d="M484 236a16 16 0 0 1 16-16H694a16 16 0 0 1 16 16v64H484ZM470 296H724v34H470Z"/></g><path d="M400 0V330" stroke="#e8b84a" stroke-width="12"/>${at(204, 276, lost, 1, 80)}`,
		[`Ich ${ink("hatte", RED)} das Heft ${ink("verloren.", RED)}`],
	)}
	${moment(
		"1",
		`${indoor("#f1e3c4", "#a4795a")}${at(610, 316, shelf(300, 196, 2, 9))}${at(500, 300, umbrella("#3c8d6a"), 0.7)}${at(410, 392, figure("care", { mood: "happy", glance: -3 }))}${at(470, 392, table(360, "#8f5d38", 84))}${at(196, 392, figure("mira", { mood: "sing", right: [48, -118, 62, -158], holds: at(66, -186, lost) }))}`,
		[`Ich ${ink("fand", RED)} das Heft.`],
	)}
	${moment(
		"2 4",
		`${indoor("#dce9dd", "#a97f58")}${at(610, 178, `<rect x="-130" y="-62" width="260" height="124" rx="6" fill="#2f5d4c" stroke="#a86f43" stroke-width="8"/>${text("Deutsch", 46, "#eaf5ee")}`)}${at(250, 392, figure("mira", { mood: "sing", glance: 3, right: [54, -106, 84, -120], holds: at(92, -142, lost, 0.9) }))}${at(470, 392, figure("jo", { mood: "happy", glance: -3, left: [-46, -104, -50, -134] }))}`,
		[],
	)}
	${when("2", says([`Ich ${ink("zeige", RED)} das Heft.`]))}
	${when("4", at(330, 64, bubble(560, 104, -60, 96, text(`Ich ${ink("habe", RED)} es ${ink("gefunden!", RED)}`, 48))), "drop-in")}
	${moment(
		"3",
		`${indoor("#eadcf0", "#9c7355")}${at(570, 170, pane(150, 110, "#f7c9a0"))}${at(210, 392, figure("mira", { mood: "happy", glance: 3, right: [50, -112, 92, -118], holds: at(98, -122, pencil(64), 1, -30) }))}${at(440, 392, table(430, "#c98a55", 100))}${at(440, 226, `<rect x="-92" y="-62" width="184" height="124" rx="8" fill="#d9513f"/><rect x="-66" y="-32" width="132" height="60" rx="6" fill="#fff"/>${text("Mira", 44, "#26408b")}`)}`,
		[`Ich ${ink("werde", RED)} meinen Namen`, `${ink("hineinschreiben.", RED)}`],
	)}
	<path d="M90 380H710" stroke="#fffdf6" stroke-width="26" stroke-linecap="round" opacity=".92"/><path d="M110 380H676" stroke="#6b6275" stroke-width="6" stroke-linecap="round"/><path d="M672 368L694 380 672 392Z" fill="#6b6275"/><g fill="#6b6275"><circle cx="150" cy="380" r="8"/><circle cx="310" cy="380" r="8"/><circle cx="470" cy="380" r="8"/><circle cx="630" cy="380" r="8"/></g>
	${move("0:150,380 1:310,380 2:470,380 3:630,380 4:470,380", '<circle r="15" fill="#c23a2b" stroke="#fff" stroke-width="5"/>')}`,
};

const abc = text("ABC", 46, BLUE);
export const wordMachine: Picture = {
	label: "Zwei Wortteile ergeben zusammen eine Tür oder ein Schild, im Hof oder an der Schule",
	art: `${outdoor("#c4e2ec", "#f8f2dc")}
	${when("a0", `${at(120, 340, tree("#6aa65a", 1.3))}${at(700, 344, tree("#5b9a55", 1.1))}<path d="M210 250H620V372H210Z" fill="#cf9a72"/><path d="M210 290H620M210 330H620M270 250V290M390 250V290M520 250V290M330 290V330M460 290V330M270 330V372M560 330V372" stroke="#a9744f" stroke-width="4"/>`)}
	${when("a1", `<path d="M130 160H670V372H130Z" fill="#e8c69a"/><path d="M112 160H688L640 118H160Z" fill="#a94f43"/>${at(170, 212, pane(110, 96))}${at(524, 212, pane(110, 96))}`)}
	${when("b0", `<path d="M392 270h16v112h-16Z" fill="#8a5a3a"/>${at(400, 226, `${sheet(190, 124)}${when("a0", at(0, 60, tree("#5b9a55", 0.62)))}${when("a1", abc)}`)}`, "drop-in")}
	${when("b1", `${when("a0", at(400, 376, door("#6a8f4e"), 1.02))}${when("a1", `${at(400, 376, door("#4d86b8"), 1.02)}${at(400, 230, `<rect x="-50" y="-26" width="100" height="52" rx="6" fill="#fffdf6"/>${text("ABC", 40, BLUE)}`)}`)}`, "drop-in")}
	${at(222, 58, `${when("b0", plate(96, "das", "#fffdf6", GREEN, 46))}${when("b1", plate(96, "die", "#fffdf6", GREEN, 46))}`)}
	${at(362, 58, `${when("a0", plate(160, "Hof", BLUE, "#fff", 48))}${when("a1", plate(160, "Schul", BLUE, "#fff", 48))}`)}
	${at(534, 58, `${when("b0", plate(172, "schild", GREEN, "#fff", 46))}${when("b1", plate(172, "tür", GREEN, "#fff", 48))}`)}`,
};

export const puddle: Picture = {
	label: "Lina im Freien, das Wetter ändert sich mit dem Bindewort",
	art: `${when("0 3", outdoor("#b7def0", "#f8f5e0"))}${when("1 2", outdoor("#8ea6bb", "#c9d6d8", "#7fa877", "#6a9464"))}
	${when("0", at(690, 84, sun(0, 0, 38)))}
	${when("1 2", `${at(150, 60, cloud("#6d7d90"), 1.5)}${at(640, 70, cloud("#6d7d90"), 1.7)}${rain}`)}
	${when("3", `${at(90, 210, sun(0, 0, 40))}${at(680, 220, `<g class="drift">${cloud("#6d7d90")}</g>`, 1.6)}${arrow(610, 290, 530, 290, "#54606f", 9)}`)}
	${at(320, 50, plate(400, "Lina geht hinaus,", "#fffdf6", INK, 44))}
	${at(320, 122, `${when("0", plate(180, "…", "#fffdf6", RED, 48))}${when("1", plate(180, "weil", RED, "#fff", 48))}${when("2", plate(190, "obwohl", RED, "#fff", 46))}${when("3", plate(180, "bevor", RED, "#fff", 46))}`)}${at(546, 122, plate(236, "es regnet.", "#fffdf6", INK, 44))}
	${when("0", at(400, 392, figure("lina", { mood: "think", glance: 3 })))}
	${when("1", `<ellipse cx="400" cy="380" rx="150" ry="17" fill="#7fb3d1"/><path d="M290 366q-30-30-44-8M510 366q30-30 44-8M330 356q-12-34-34-32M470 356q12-34 34-32" fill="none" stroke="#d8eef8" stroke-width="8" stroke-linecap="round"/>${at(400, 366, figure("lina", { mood: "sing", left: [-50, -118, -62, -160], right: [50, -118, 62, -160], className: "bounce" }))}`)}
	${when("2", `${at(400, 392, figure("lina", { mood: "worried", glance: 3, right: [46, -98, 40, -128] }))}${at(434, 278, umbrella("#d94f70"), 0.84)}`)}
	${when("3", at(320, 392, figure("lina", { mood: "happy", glance: -3, left: [-48, -100, -58, -84], right: [48, -100, 58, -84] })))}`,
};

/* ---------- Rechtschreiben ---------- */
const mark = (hot: number[], colour = "#ffd166") => (i: number): string => (hot.includes(i) ? colour : "#fff8e6");
export const longSounds: Picture = {
	label: "Ein langes a klingt gleich, die Wörter Tal, Saal und Wahl schreibt man verschieden",
	art: `${indoor("#f2dfc6", "#b28358")}
	${when("0", `${at(240, 392, figure("emre", { mood: "sing", glance: 3, right: [50, -112, 70, -138] }), 1.2)}${at(330, 196, waves("#e9574b"), 1.3)}${at(560, 200, text("aaaa", 120, RED))}`)}
	${when("1", `<rect width="800" height="400" fill="#bfe3f0"/><path d="M0 400V170L170 130 330 360 470 360 640 120 800 180V400Z" fill="#6f9f5f"/><path d="M0 400V250L150 200 300 400ZM800 400V240L660 200 500 400Z" fill="#4f8550"/><path d="M400 340C370 360 440 376 390 400H470C500 376 420 360 420 340Z" fill="#7fc0e0"/>${at(300, 380, house("#f0cf9e", "#b8503f"), 0.5)}`)}
	${when("2", `<rect width="800" height="400" fill="#f1ddb9"/><path d="M0 330H800V400H0Z" fill="#9a6a46"/><path d="M180 130H620V300H180Z" fill="#8c1f2f"/><path d="M180 130C240 200 220 260 190 300H180ZM620 130C560 200 580 260 610 300H620Z" fill="#c23a4b"/><path d="M160 300H640V330H160Z" fill="#6e3f2b"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${72 + i * 100} 400V356a22 22 0 0 1 44 0V400Z" fill="#2f5fa8"/>`).join("")}`)}
	${when("3", `<rect width="800" height="400" fill="#dce7ee"/><path d="M0 340H800V400H0Z" fill="#a98a6a"/>${at(400, 384, `<rect x="-120" y="-150" width="240" height="150" rx="8" fill="#4d86b8"/><rect x="-60" y="-142" width="120" height="12" rx="6" fill="#1f3350"/>${at(0, -70, `<circle r="38" fill="#fff"/>${tick("#2f9a4c", 1.2)}`)}`)}<g class="bounce">${at(400, 206, sheet(84, 74, `<path d="M-20-6L-4 12 22-18" fill="none" stroke="#c23a2b" stroke-width="8" stroke-linecap="round"/>`))}</g>${at(190, 396, figure("ari", { mood: "happy", glance: 3, right: [54, -112, 80, -132] }))}`)}
	${when("1", letters(["T", "a", "l"], 400, 64, mark([1]), 74), "drop-in")}${when("2", letters(["S", "a", "a", "l"], 400, 64, mark([1, 2]), 74), "drop-in")}${when("3", letters(["W", "a", "h", "l"], 400, 64, mark([1, 2]), 74), "drop-in")}`,
};

const hat = (colour: string, band: string): string =>
	`<ellipse rx="66" ry="13" fill="${colour}"/><path d="M-36-2C-40-50 40-50 36-2Z" fill="${colour}"/><path d="M-37-4C-20 4 20 4 37-4V-15C20-7-20-7-38-15Z" fill="${band}"/>`;
const rat = `<path class="wag" d="M54-12C96 4 104-34 132-22" fill="none" stroke="#d79aa4" stroke-width="8" stroke-linecap="round"/><path d="M-62-16C-56-52-10-66 26-54 62-42 66-6 48 0H-40C-52 0-64-4-62-16Z" fill="#8d8796"/><path d="M-26-46C-46-60-74-44-92-16-76-2-46-6-30-14Z" fill="#8d8796"/><circle cx="-34" cy="-56" r="15" fill="#b9b2c2"/><circle cx="-34" cy="-56" r="8" fill="#e2aab4"/><circle cx="-60" cy="-30" r="4.500" fill="#1d1a24"/><circle cx="-93" cy="-16" r="5" fill="#d9828f"/><path d="M-84-14l-22-6M-84-10l-22 4" stroke="#5f5a6b" stroke-width="2.500"/><path d="M-36 0h14M26 0h16" stroke="#d79aa4" stroke-width="8" stroke-linecap="round"/>`;
export const hutOrHats: Picture = {
	label: "Auf einer Bergwiese stehen je nach Schreibung Hüte oder eine Hütte, daneben ein Rätsel oder eine Ratte",
	art: `${outdoor("#bfe0f0", "#f6f6e4")}<path d="M420 268L560 128 700 268Z" fill="#8f9bb0"/><path d="M526 162L560 128 594 162 574 170 558 158 542 172Z" fill="#fff"/><path d="M0 300C200 236 560 236 800 300V400H0Z" fill="#7db86d"/>
	${when("a0", `${at(220, 372, hat("#7a4a8f", "#ffd166"), 1.15)}${at(220, 316, hat("#c23a2b", "#fff3d6"), 1.05)}${at(220, 264, hat("#2f6db5", "#ffd166"), 0.95)}`, "drop-in")}
	${when("a1", at(220, 376, `<path d="M-96-100H96V0H-96Z" fill="#a9744a"/><path d="M-96-76H96M-96-50H96M-96-24H96" stroke="#875632" stroke-width="4"/><path d="M-122-96L0-172 122-96Z" fill="#6e4630"/><path d="M-22-66H22V0H-22Z" fill="#5a3522"/><path d="M44-74h34v30H44ZM-78-74h34v30h-34Z" fill="#ffe9a8" stroke="#fff6e3" stroke-width="4"/>`), "drop-in")}
	${when("b0", `${at(520, 286, bubble(270, 94, -40, 76, text("Rate mal!", 48, BLUE)))}`, "drop-in")}
	${when("b1", at(548, 382, rat, 1.25), "drop-in")}
	${when("a0", letters(["H", "ü", "t", "e"], 216, 58, mark([2]), 58))}${when("a1", letters(["H", "ü", "t", "t", "e"], 216, 58, mark([2, 3], "#a8dcb0"), 58))}
	${when("b0", letters(["R", "a", "t", "e"], 590, 58, mark([2]), 58))}${when("b1", letters(["R", "a", "t", "t", "e"], 590, 58, mark([2, 3], "#a8dcb0"), 58))}`,
};

const hill = `<path d="M-84 0L0-132 84 0Z" fill="#8794ab"/><path d="M-26-92L0-132 26-92 10-84-2-96-12-82Z" fill="#fff"/>`;
const pair = (id: string, x: number, one: string, two: string, open: string, solved: string, more: string): string =>
	`${when(`!${id}`, one)}${when(id, two, "drop-in")}${at(x, 362, sheet(180, 66))}${when(`!${id}`, at(x, 362, text(open, 46)))}${when(id, at(x, 362, text(solved, 46)))}${when(id, at(x, 62, `<rect x="-90" y="-33" width="180" height="66" rx="12" fill="${GREEN}"/>${text(more, 44, "#fff")}`), "drop-in")}`;
const hot = (value: string): string => ink(value, "#c23a2b");
const pup = dog({ spot: "chest" });
export const hiddenLetter: Picture = {
	label: "Ein Hund, ein Korb, ein Berg und ein Baum mit unvollständigen Wörtern darunter",
	art: `${outdoor("#c4e4f0", "#f8f5e2")}
	${pair("dog", 104, at(104, 310, pup, 0.95), `${at(82, 250, pup, 0.72)}${at(122, 316, pup, 0.72)}`, `Hun${hot("?")}`, `Hun${hot("d")}`, `Hun${ink("d", "#ffe08a")}e`)}
	${pair("korb", 302, at(302, 304, basket(), 1.35), `${at(270, 240, basket(), 0.95)}${at(330, 310, basket(), 0.95)}`, `Kor${hot("?")}`, `Kor${hot("b")}`, `Kör${ink("b", "#ffe08a")}e`)}
	${pair("berg", 500, at(500, 316, hill), `${at(468, 316, hill, 0.86)}${at(546, 316, hill, 0.62)}`, `Ber${hot("?")}`, `Ber${hot("g")}`, `Ber${ink("g", "#ffe08a")}e`)}
	${pair("baum", 698, `${at(666, 318, tree("#6aa65a", 0.95))}${at(738, 318, tree("#5b9a55", 0.8))}`, `${at(698, 318, tree("#6aa65a", 1.15))}`, `B${hot("?")}me`, `B${hot("äu")}me`, `B${ink("au", "#ffe08a")}m`)}`,
};

const bee = `<g class="drift"><g fill="#dff1fb" stroke="#9cc3da" stroke-width="3"><ellipse cx="-12" cy="-46" rx="22" ry="34" transform="rotate(-24 -12 -46)"/><ellipse cx="24" cy="-46" rx="20" ry="32" transform="rotate(18 24 -46)"/></g><ellipse rx="56" ry="36" fill="#ffc53d"/><path d="M-14-35Q-22 0-14 35M12-36Q4 0 12 36M36-28Q30 0 36 28" stroke="#3a2f22" stroke-width="12" fill="none"/><circle cx="-54" cy="-4" r="24" fill="#3a2f22"/><circle cx="-62" cy="-8" r="6" fill="#fff"/><path d="M-66-26q-10-18-24-16M-52-28q-2-20-16-26" stroke="#3a2f22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 0l16-6v12Z" fill="#3a2f22"/></g>`;
const snake = `<path class="sway" d="M118 20C78 58 48-24 6 14-34 50-50-30-84-12" fill="none" stroke="#4f9150" stroke-width="30" stroke-linecap="round"/><path d="M106 24C78 48 48-20 6 14" fill="none" stroke="#a8dc9a" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round"/><ellipse cx="-96" cy="-18" rx="34" ry="24" fill="#4f9150"/><circle cx="-104" cy="-27" r="7" fill="#fff"/><circle cx="-106" cy="-27" r="3.500" fill="#1d1a24"/><path d="M-128-12h-22m0 0l-12-8m12 8l-12 8" stroke="#c23a2b" stroke-width="5" fill="none" stroke-linecap="round"/>`;
/** A word that ends in an s-sound: open, then written out. */
const ending = (look: number, x: number, stem: string, solved: string): string =>
	`${when(`!${look}`, at(x, 52, plate(178, `${stem}${ink("?", "#c23a2b")}`, "#fffdf6", INK, 56)))}${when(String(look), at(x, 52, plate(178, solved, GREEN, "#fff", 56)))}`;
const longer = (look: string, value: string, x: number, wide: number, colour: string, length: string): string =>
	when(
		look,
		`${at(250, 186, sheet(400, 132))}${at(250, 176, text(value, 84))}${wide > 20 ? `<path d="M${x - wide / 2} 226H${x + wide / 2}" stroke="${colour}" stroke-width="10" stroke-linecap="round"/>` : `<circle cx="${x}" cy="226" r="8" fill="${colour}"/>`}${at(250, 296, `<rect x="-176" y="-30" width="352" height="60" rx="30" fill="${colour}"/>${text(length, 42, "#fff")}`)}`,
		"drop-in",
	);
export const beeOrSnake: Picture = {
	label: "Drei Wörter mit s-Laut am Ende; beim Verlängern summt eine Biene oder zischt eine Schlange",
	art: `${outdoor("#c6e6f0", "#f8f5e0")}${grass(520, 384)}${grass(760, 372)}
	${ending(1, 140, "Hau", "Haus")}${ending(2, 400, "Fu", "Fuß")}${ending(3, 660, "mu", "muss")}
	${longer("1", `Häu-${ink("s", BROWN)}er`, 196, 116, BROWN, "s summt weich")}
	${longer("2", `Fü-${ink("ß", RED)}e`, 214, 44, RED, "langes ü")}
	${longer("3", `mü${ink("s", RED)}-${ink("s", RED)}en`, 184, 10, RED, "kurzes ü")}
	${when("0", `${at(620, 196, text("?", 120, "#6b7f95"))}${at(250, 250, `${at(-60, 0, bee, 0.8)}`)}${at(620, 330, snake, 0.9)}`)}
	${when("1", `${at(620, 246, bee, 1.45)}${at(650, 356, plate(180, "summ!", "#fffdf6", BROWN))}`, "drop-in")}
	${when("2 3", `${at(640, 262, snake, 1.15)}${at(650, 356, plate(150, "zisch!", "#fffdf6", "#a5281d"))}`, "drop-in")}`,
};

const said = (value: string): string => ink(value, BLUE);
const teller = (value: string): string => ink(value, RED);
const sign = (value: string): string => `<tspan fill="#a86a00" font-size="60">${value}</tspan>`;
export const speechMarks: Picture = {
	label: "Tim spricht; auf einem Blatt steht der Satz mit Begleitsatz vorn, hinten oder in der Mitte",
	art: `${indoor("#dbe6ef", "#a57c5c")}${at(690, 372, plant("#4d86b8"), 0.9)}
	${at(112, 394, `${when("0", figure("jona", { mood: "think", glance: 3 }))}${when("1 2 3", figure("jona", { mood: "sing", glance: 3, right: [52, -106, 78, -122] }))}`, 1.08)}
	${at(488, 160, sheet(604, 250))}
	${when("0", `${line(said("Morgen hole ich"), 204, 126, INK, 50)}${line(`${said("dich ab")} ${teller("sagte Tim")}`, 204, 208, INK, 50)}`)}
	${when("1", `${line(`${teller("Tim sagte")}${sign(":")}`, 204, 126, INK, 50)}${line(`${sign("„")}${said("Ich hole dich ab.")}${sign("“")}`, 204, 208, INK, 50)}`)}
	${when("2", `${line(`${sign("„")}${said("Ich hole dich ab")}${sign("“,")}`, 204, 126, INK, 50)}${line(teller("sagte Tim."), 204, 208, INK, 50)}`)}
	${when("3", `${line(`${sign("„")}${said("Morgen")}${sign("“,")} ${teller("sagte Tim")}${sign(",")}`, 204, 126, INK, 50)}${line(`${sign("„")}${said("hole ich dich ab.")}${sign("“")}`, 204, 208, INK, 50)}`)}`,
};

const pot = `<path d="M-104-78H104L92 0H-92Z" fill="#5f6b80"/><path d="M-116-78H116" stroke="#4a5468" stroke-width="16" stroke-linecap="round"/><path d="M-104-50h-22v24h26M104-50h22v24h-26" fill="none" stroke="#4a5468" stroke-width="10"/>`;
const steam = `<g class="drift" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"><path d="M-44-104c-16-20 16-26 0-48M0-108c-16-20 16-26 0-48M44-104c-16-20 16-26 0-48"/></g>`;
const fork = `<path d="M0 0V-44M-9-66V-50Q-9-44 0-44T9-50V-66M0-66V-44" fill="none" stroke="#7d8799" stroke-width="6" stroke-linecap="round"/>`;
const banner = (value: string): string =>
	at(400, 52, `<rect x="-250" y="-42" width="500" height="84" rx="14" fill="#fffdf6"/>${text(value, 58)}`);
export const eatOpa: Picture = {
	label: "Zwei Kinder mit Gabeln an einem Tisch; das Komma entscheidet, wo Opa ist",
	art: `${indoor("#f6dfb8", "#a9764f")}${at(716, 386, door("#7a9a5a"), 1)}
	${when("0", banner("Wir essen …"))}${when("1", banner(`Wir essen Opa!`))}${when("2", banner(`Wir essen${ink(",", RED)} Opa!`))}${when("3", banner(`Opa${ink(",", RED)} wir essen!`))}
	${when("1", at(370, 288, figure("opa", { mood: "worried", left: [-50, -118, -60, -152], right: [50, -118, 60, -152] }), 0.88), "drop-in")}
	${when("2", at(548, 392, figure("opa", { mood: "happy", glance: -3, left: [-46, -108, -54, -142], holds: at(-54, -146, fork) })), "drop-in")}
	${when("3", `${at(716, 386, door("#7a9a5a", true), 1)}${at(672, 392, figure("opa", { mood: "happy", glance: -3, left: [-50, -114, -60, -154] }))}`, "drop-in")}
	${at(84, 392, `${when("0 2 3", figure("jona", { mood: "happy", glance: 3, right: [46, -106, 42, -138], holds: at(42, -142, fork) }))}${when("1", figure("jona", { mood: "worried", glance: 3, right: [46, -106, 42, -138], holds: at(42, -142, fork) }))}`)}
	${at(196, 392, `${when("0 2 3", figure("lina", { mood: "happy", glance: 3, right: [46, -106, 42, -138], holds: at(42, -142, fork) }))}${when("1", figure("lina", { mood: "worried", glance: 3, right: [46, -110, 38, -150] }))}`)}
	${at(370, 392, table(300, "#c98a55", 100))}${at(370, 290, `${pot}${when("0 2 3", steam)}${when("1", '<path d="M-70-82l-16-34M-52-82l4-38M66-82l18-32" stroke="#e8822e" stroke-width="14" stroke-linecap="round"/><path d="M-86-116l-10-14M-48-120l4-16M84-114l12-12" stroke="#4f9150" stroke-width="7" stroke-linecap="round"/>')}`)}`,
};

const entries: [letter: string, rows: string[]][] = [
	["A", [ink("Aula", RED) + ", die"]],
	["B", [ink("Buch", RED) + ", das", "Pl.: Bücher"]],
	["F", [ink("finden", RED), "Prät.: fand", `Part. II: ${ink("gefunden", GREEN)}`]],
	["G", [ink("Garten", RED) + ", der", ink("Geld", RED) + ", das"]],
	["I", [ink("Interview", RED) + ", das", "Pl.: Interviews"]],
	["M", [ink("Mannschaft", RED) + ", die", "Pl.: Mannschaften"]],
];
export const dictionary: Picture = {
	label: "Ein aufgeschlagenes Wörterbuch mit Buchstaben am Rand; Emre sucht darin",
	art: `${indoor("#e6dfd0", "#8f6a4c")}
	<path d="M12 40H520V380H12Z" fill="#7a3d35"/>${at(264, 206, sheet(480, 312))}
	${entries.map(([letter], i) => `<path d="M506 ${44 + i * 55}h58a8 8 0 0 1 8 8v33a8 8 0 0 1-8 8h-58Z" fill="#d9c9a8"/>${when(String(i), `<path d="M506 ${44 + i * 55}h72a8 8 0 0 1 8 8v33a8 8 0 0 1-8 8h-78Z" fill="${RED}"/>`)}${at(538, 69 + i * 55, `${text(letter, 40)}${when(String(i), text(letter, 40, "#fff"))}`)}`).join("")}
	${entries.map(([, rows], i) => when(String(i), `${rows.map((r, k) => line(r, 46, 120 + k * 72, INK, 46)).join("")}${at(46, 120 + rows.length * 72, lines(400, 3 - Math.min(rows.length, 2), "#cfc6b4", 26))}`)).join("")}
	${at(716, 394, `${when("!2", figure("emre", { mood: "think", glance: -3, left: [-46, -106, -34, -146] }))}${when("2", figure("emre", { mood: "happy", glance: -3, left: [-50, -116, -60, -156], right: [50, -116, 58, -156] }))}`)}
	${when("!2", at(692, 130, thought(208, 96, 10, 84, `${at(0, -4, text("gefunden", 40, GREEN))}`)))}${when("2", at(716, 130, `${shine(80)}<circle r="42" fill="#fff"/>${tick("#2f9a4c", 1.3)}`), "drop-in")}`,
};

/* ---------- Wortbedeutung, Satzklammer, Adverbialien ---------- */
const parkBench = `<path d="M-78-46V0M78-46V0M-78-52V-106M78-52V-106" stroke="#54606f" stroke-width="9" stroke-linecap="round"/><rect x="-98" y="-58" width="196" height="14" rx="5" fill="#b9793f"/><rect x="-98" y="-84" width="196" height="12" rx="5" fill="#b9793f"/><rect x="-98" y="-106" width="196" height="12" rx="5" fill="#b9793f"/>`;
const bankHouse = `<path d="M-118-150H118V0H-118Z" fill="#efe2c4"/><path d="M-138-150L0-222 138-150Z" fill="#cbb78c"/><path d="M-138-150H138V-134H-138Z" fill="#b8a273"/><g fill="#fffaf0"><path d="M-104-92h18V0h-18ZM-64-92h18V0h-18ZM46-92h18V0h-18ZM86-92h18V0h-18Z"/></g><path d="M-26-86H26V0H-26Z" fill="#54606f"/><path d="M-146 0H146V12H-146Z" fill="#b8a273"/>${at(0, -113, text("BANK", 42, "#5c3a1e"))}`;
const money = `<path d="M-20 22C-34 0-18-18-8-22H8C18-18 34 0 20 22Z" fill="#c99a3a"/><path d="M-12-22H12" stroke="#7a5638" stroke-width="7" stroke-linecap="round"/>${text("€", 36, "#5c3a1e")}`;
export const twoBanks: Picture = {
	label: "Links eine Parkbank, rechts ein Haus mit der Aufschrift Bank; Lea ist je nach Satz an einem der beiden Orte",
	art: `${outdoor("#bfe3f0", "#f9f6df")}${at(66, 330, tree("#6aa65a", 1.1))}
	${when("1 3", glow(180, 318, 140, 84))}${when("2 3", glow(640, 270, 160, 134))}
	${at(180, 386, parkBench)}${at(636, 374, bankHouse, 0.94)}
	${at(400, 46, `${when("0", plate(390, "Bank oder Bank?", "#fffdf6", INK, 42))}${when("1", plate(500, "Lea sitzt auf der Bank.", "#fffdf6", INK, 42))}${when("2", plate(576, "Lea bringt Geld zur Bank.", "#fffdf6", INK, 42))}${when("3", plate(530, "Lea wartet an der Bank.", "#fffdf6", INK, 42))}`)}
	${when("0", at(410, 392, figure("lea", { mood: "think", glance: 3 })))}
	${when("1", at(196, 384, figure("lea", { mood: "happy", seated: true })))}
	${when("2", at(462, 392, figure("lea", { mood: "happy", glance: 3, right: [46, -92, 54, -86], holds: at(60, -72, money, 1.15) })))}
	${when("3", `${at(410, 392, figure("lea", { mood: "worried", glance: 0, left: [-46, -110, -56, -134], right: [46, -110, 56, -134] }))}${at(316, 170, text("?", 74, RED))}${at(500, 170, text("?", 74, RED))}`)}`,
};

/** A word of a known width, so that the clamp meets it on every device. */
const fit = (value: string, x: number, w: number, colour = INK): string =>
	`<text x="${x - w / 2}" y="136" font-size="36" font-weight="700" fill="${colour}" textLength="${w}" lengthAdjust="spacingAndGlyphs">${value}</text>`;
const clamp = (from: number, to: number, w1: number, w2: number): string =>
	`<path d="M${from} 92V58H${to}V92" fill="none" stroke="${RED}" stroke-width="13" stroke-linejoin="round"/><path d="M${from - w1 / 2 - 5} 96H${from + w1 / 2 + 5}M${to - w2 / 2 - 5} 96H${to + w2 / 2 + 5}" stroke="${RED}" stroke-width="13" stroke-linecap="round"/>`;
const bracketRow = (front: string, finite: string, middle: string, last: string): string => {
	const w = (value: string) => widthOf(value) * 0.76 - 16;
	const parts = [front, finite, middle, last].filter(Boolean);
	const gap = 17;
	let x = 400 - (parts.reduce((sum, p) => sum + w(p) + gap, -gap)) / 2;
	const centre = parts.map((p) => {
		const c = x + w(p) / 2;
		x += w(p) + gap;
		return c;
	});
	return `${last ? `<rect x="${centre[2] - w(middle) / 2 - 8}" y="104" width="${w(middle) + 16}" height="44" rx="8" fill="#ffe9a8"/>` : ""}${parts.map((p, i) => fit(p, centre[i], w(p), i === 1 || i === 3 ? RED : INK)).join("")}${last ? clamp(centre[1], centre[3], w(finite), w(last)) : `<path d="M${centre[1] - w(finite) / 2 - 5} 96H${centre[1] + w(finite) / 2 + 5}" stroke="${RED}" stroke-width="13" stroke-linecap="round"/>`}${at(centre[2], 178, text(last ? "Mittelfeld" : "", 36, BROWN))}`;
};
const written = (n: number): string => sheet(92, 112, at(-32, -36, lines(64, n, "#4f6b9a", 17)));
export const wordClamp: Picture = {
	label: "Ein Satz, um den sich eine rote Klammer legt; darunter Jonas am Schreibtisch mit einer Liste",
	art: `${indoor("#e8eef6", "#a4795a")}${at(400, 104, sheet(784, 192))}
	${when("0", `${fit("Heute … Jonas eine Liste …", 400, 480)}`)}
	${when("1", bracketRow("Heute", "schreibt", "Jonas eine Liste.", ""))}${when("2", bracketRow("Heute", "schreibt", "Jonas eine Liste", "ab."))}${when("3", bracketRow("Heute", "hat", "Jonas eine Liste", "abgeschrieben."))}${when("4", bracketRow("Morgen", "will", "Jonas diese Liste", "vorlesen."))}
	${at(206, 396, `${when("0", figure("jonas", { mood: "think", glance: 3 }))}${when("1 2", figure("jonas", { mood: "happy", glance: 3, right: [54, -96, 88, -98], holds: at(94, -96, pencil(60), 1, -36) }))}${when("3", figure("jonas", { mood: "sing", glance: 3, left: [-48, -110, -54, -150], right: [48, -110, 54, -150] }))}${when("4", `${figure("jonas", { mood: "sing", glance: 3, left: [-30, -92, 6, -96], right: [40, -92, 44, -96], holds: at(30, -92, written(4), 0.72) })}${at(48, -160, waves("#b8332a"))}`)}`, 0.9)}
	${at(500, 398, table(420, "#c98a55", 84))}
	${when("1", at(400, 268, written(3), 0.92, -6))}
	${when("2", `${at(560, 268, written(5), 0.92, 4)}${arrow(500, 268, 456, 268, BROWN, 9)}${at(400, 268, written(2), 0.92, -6)}`)}
	${when("3", `${at(560, 268, written(5), 0.92, 4)}${at(400, 268, written(5), 0.92, -6)}${at(480, 262, tick("#2f9a4c", 1.4))}`)}
	${when("4", `${at(560, 268, `<circle r="46" fill="#ffe08a"/>`)}${at(560, 268, sun(0, 0, 26))}`)}`,
};

const sleepy = `${catAsleep()}${at(34, -76, text("z", 40, "#5b5670"))}${at(62, -108, text("z", 52, "#5b5670"))}`;
export const gardenReader: Picture = {
	label: "Nuri liest im Garten neben einer schlafenden Katze, an einem Pfosten hängt ein Kalenderblatt",
	art: `${outdoor("#bfe3f0", "#f9f6df")}
	${row(44, [["Heute", "when", GREEN], ["liest"], ["Nuri"], ["im Garten", "where", BLUE]])}${row(112, [["leise", "how", PURPLE], ["aus Rücksicht.", "why", RED]])}
	${at(716, 372, tree("#6aa65a", 1.05))}<g stroke="#fff" stroke-width="10" stroke-linecap="round"><path d="M604 352V292M644 352V292M770 352V292M590 312H800M590 336H800"/></g>
	${at(92, 384, `<path d="M-7 0V-104H7V0Z" fill="#8a5a3a"/>${at(0, -128, `${sheet(100, 104)}<path d="M-50-52H50V-22H-50Z" fill="#c23a2b"/>${at(0, 14, text("Do", 50))}`)}`)}
	${when("where", '<g fill="#e27d95"><circle cx="598" cy="376" r="10"/><circle cx="650" cy="384" r="10"/><circle cx="776" cy="380" r="10"/></g><g fill="#ffd166"><circle cx="622" cy="386" r="8"/><circle cx="742" cy="390" r="8"/></g>', "drop-in")}
	${at(318, 388, `${chair("#4d86b8")}${when("!how", figure("nuri", { mood: "happy", seated: true, glance: 2, left: [-34, -92, 4, -84], right: [36, -92, 26, -84], holds: at(18, -72, openBook(74)) }))}${when("how", figure("nuri", { mood: "think", seated: true, glance: 3, left: [-34, -92, 4, -84], right: [46, -112, 6, -146], holds: at(14, -72, openBook(74)) }))}`)}
	${when("how", at(420, 214, text("pst …", 46, PURPLE)), "drop-in")}
	${when("why", glow(494, 356, 96, 52))}${at(494, 390, sleepy, 0.98)}`,
};

/* ---------- Ähnliche Wörter, Nominalisierung, Trennung ---------- */
const half = (x: number, colour: string, inside: string, word: string, meaning: string): string =>
	`<path d="M${x} 0h392v400h-392Z" fill="${colour}"/><g transform="translate(${x + 196} 0)">${inside}${at(0, 50, `<rect x="-120" y="-38" width="240" height="76" rx="12" fill="#fffdf6" stroke="#cfc3a8" stroke-width="3"/><text text-anchor="middle" dominant-baseline="central" font-size="58" font-weight="700" fill="${INK}">${word}</text>`)}${at(0, 366, `<rect x="-184" y="-27" width="368" height="54" rx="10" fill="#fffdf6"/>${text(meaning, 38, BROWN)}`)}</g>`;
const pairOf = (looks: string, a: Parameters<typeof half>, b: Parameters<typeof half>): string =>
	when(looks, `${half(...a)}${half(...b)}<path d="M400 0V400" stroke="#fffdf6" stroke-width="16"/>`);
const hotInk = (value: string): string => ink(value, RED);
const apple = '<circle r="17" fill="#d2423a"/><path d="M0-16q2-14 12-16" stroke="#5c4632" stroke-width="5" fill="none" stroke-linecap="round"/>';
const guitar = `<path d="M-46 60C-86 40-74-8-34-14-26-40 26-40 34-14 74-8 86 40 46 60 22 84-22 84-46 60Z" fill="#c9773a"/><circle cy="26" r="22" fill="#5a3018"/><path d="M-12-120H12V8H-12Z" fill="#7a4a2c"/><path d="M-18-150H18V-118H-18Z" fill="#5a3018"/><g stroke="#fff6d6" stroke-width="3"><path d="M-6-140V64M6-140V64"/></g><g class="quiver"><path d="M0-140C10-60-10 0 0 64" stroke="#ffd166" stroke-width="6" fill="none"/></g>`;
export const soundAlikes: Picture = {
	label: "Zwei Wörter, die gleich klingen, mit je einem Bild, das ihre Bedeutung zeigt",
	art: `${indoor("#eadff0", "#9c7355")}
	${when("0", `${at(400, 250, speaker(), 1.7)}${at(500, 250, waves(RED), 1.2)}<g transform="translate(300 250) scale(-1.200 1.200)">${waves(RED)}</g>${at(180, 90, plate(250, "seit?", "#fffdf6", INK, 54))}${at(620, 90, plate(250, "seid?", "#fffdf6", INK, 54))}`)}
	${pairOf(
		"1",
		[0, "#cfe3f0", `${at(-62, 214, clock(9, 0, 58))}${arrow(12, 214, 124, 214, BLUE, 12)}`, `sei${hotInk("t")}`, "Zeit: seit gestern"],
		[408, "#f7dfc4", `${at(-104, 332, figure("mira", { mood: "sing" }), 0.92)}${at(0, 332, figure("nuri", { mood: "happy" }), 0.92)}${at(104, 332, figure("lina", { mood: "sing" }), 0.92)}`, `sei${hotInk("d")}`, "vom Verb „sein“"],
	)}
	${pairOf(
		"2",
		[0, "#dcebd2", `${at(0, 320, basket(), 1.7)}${[-54, -20, 16, 52, -36, 0, 36, -14, 20].map((x, i) => at(x, [232, 232, 232, 232, 204, 204, 204, 178, 178][i], apple)).join("")}`, `${hotInk("v")}iel`, "eine große Menge"],
		[408, "#cfe7f2", `${at(40, 334, tree("#6aa65a", 1.05))}${at(-86, 282, `<g class="bounce">${apple}</g>`, 1.2)}<path d="M-104 186V240M-86 172V236M-68 186V240" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>`, `${hotInk("f")}iel`, "vom Verb „fallen“"],
	)}
	${pairOf(
		"3",
		[0, "#f4e2ee", `${at(0, 332, figure("jo", { mood: "sing" }), 0.92)}<path d="M-84 196A96 96 0 0 0 -70 300M84 300A96 96 0 0 0 70 178" fill="none" stroke="${PURPLE}" stroke-width="12" stroke-linecap="round"/><path d="M-92 278L-68 304-46 280M92 200L68 174 48 202" fill="none" stroke="${PURPLE}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`, `w${hotInk("ie")}der`, "noch einmal"],
		[408, "#dbe2ea", `${at(-46, 336, figure("jona", { mood: "worried", glance: 3, right: [46, -104, 40, -128] }), 0.92, 7)}<g transform="translate(6 214) rotate(74) scale(.86)">${umbrella("#d94f70")}</g><g stroke="#5f7386" stroke-width="8" stroke-linecap="round" class="drift"><path d="M182 150H112M190 200H128M182 250H112M190 300H60"/></g>`, `w${hotInk("i")}der`, "gegen den Wind"],
	)}
	${pairOf(
		"4",
		[0, "#f7e8c6", at(0, 316, openBook(270, `<g transform="translate(-106 -96)">${lines(84, 4, "#8b93a5", 17)}</g><g transform="translate(24 -96)">${lines(84, 4, "#8b93a5", 17)}</g>`)), `S${hotInk("ei")}te`, "im Buch"],
		[408, "#e2d8ee", at(0, 246, guitar, 0.98), `S${hotInk("ai")}te`, "an der Gitarre"],
	)}`,
};

const bigLetters = (first: string, rest: string, capital: boolean): string =>
	[first, ...rest]
		.map((l, i, all) => at((i - (all.length - 1) / 2) * 88, 0, i ? tile(l, "#fff3d6", 80, 96) : `${capital ? shine(86) : ""}${tile(l, capital ? "#ffd166" : "#fff3d6", capital ? 90 : 80, capital ? 112 : 96)}`))
		.join("");
export const signalWords: Picture = {
	label: "Ein Signalwort steht vor einem Wort aus Holzbuchstaben; der erste Buchstabe wird je nach Signal groß",
	art: `${indoor("#dff0e6", "#a57c5c")}
	${at(286, 74, `${when("0", plate(200, "…", "#fffdf6", INK, 54))}${when("1", plate(170, "wir", "#fffdf6", INK, 50))}${when("2", plate(180, "beim", RED, "#fff", 50))}${when("3", plate(300, `das laute`, "#fffdf6", INK, 50))}${when("4", plate(210, "etwas", RED, "#fff", 50))}`)}
	${when("2", `${at(286, 144, `<rect x="-116" y="-26" width="232" height="52" rx="26" fill="#ffe08a"/>${text("= bei dem", 42, "#5c3a1e")}`)}`, "drop-in")}${when("3 4", arrow(200, 114, 122, 172, RED, 10))}
	${at(286, 246, `${when("0", bigLetters("?", "esen", false))}${when("1", bigLetters("l", "esen", false))}${when("2 3", bigLetters("L", "esen", true))}${when("4", bigLetters("N", "eues", true))}`)}
	${at(660, 394, `${when("0", figure("juna", { mood: "think", glance: -3, left: [-46, -98, -26, -132] }))}${when("1 2", figure("juna", { mood: "happy", glance: -1, left: [-34, -90, -10, -84], right: [34, -90, 14, -84], holds: at(2, -70, openBook(84)) }))}${when("3", `${figure("juna", { mood: "sing", glance: -1, left: [-34, -90, -10, -84], right: [34, -90, 14, -84], holds: at(2, -70, openBook(84)) })}${at(44, -158, waves("#b8332a"))}`)}${when("4", figure("juna", { mood: "sing", glance: -3, left: [-46, -92, -52, -96], right: [46, -112, 56, -148], holds: at(-62, -72, box(74, 54)) }))}`)}`,
};

const chef = `${at(0, 0, catSitting(), 1.7)}<path d="M-46-206C-78-222-60-262-30-252-22-280 24-280 32-252 62-262 78-222 46-206V-184H-46Z" fill="#fff" stroke="#c9d2dc" stroke-width="4"/>`;
const column = (w: number, rows: string[]): string =>
	`<rect x="45" y="36" width="${w}" height="330" rx="4" fill="#000" opacity=".14"/><rect x="40" y="30" width="${w}" height="330" rx="4" fill="#fffdf6"/><path d="M${40 + w} 30V360" stroke="#c23a2b" stroke-width="5" stroke-dasharray="12 10"/>${rows.map((r, i) => line(r, 62, 100 + i * 70, INK, 48)).join("")}${at(62, 70 + rows.length * 70, lines(w - 50, Math.max(1, 4 - rows.length), "#d8d0be", 44))}`;
const cutMark = ink("-", "#c23a2b");
export const lineEnd: Picture = {
	label: "Eine Zeitungsspalte wird schmaler, die Wörter werden an der Zeile getrennt; daneben eine Katze mit Kochmütze",
	art: `${indoor("#e9dcef", "#a37c5c")}
	${at(690, 380, chef, 0.86)}
	${when("0", column(586, ["Die Katze will backen."]))}
	${when("1", column(472, [`Die Katze will ba${cutMark}`, "cken."]))}
	${when("2", column(234, [`Die Kat${cutMark}`, "ze will", "backen."]))}
	${when("2", at(430, 210, `${shine(82)}<circle r="44" fill="#fff"/>${tick("#2f9a4c", 1.4)}`), "drop-in")}`,
};
