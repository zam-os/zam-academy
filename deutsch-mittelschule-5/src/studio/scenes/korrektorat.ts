// Pictures of the room "Korrektorat" (Sprache untersuchen, Rechtschreiben).
import { figure } from "../people";
import { at, move, type Picture, since, when } from "./picture";
import {
	arrow,
	basket,
	book,
	box,
	bubble,
	catAsleep,
	catSitting,
	cloud,
	dog,
	door,
	grass,
	heart,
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
	shine,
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

type Word = [value: string, looks?: string, colour?: string];
const widthOf = (value: string): number =>
	value.length * 20 + (value.match(/[mwMHWNKT]/g)?.length ?? 0) * 11 + 32;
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
export const catBasket: Picture = {
	label: "Eine kleine Katze schläft in einem Korb mit Namensschild",
	art: `${indoor("#f4dcc0", "#b07c56")}
	${row(48, [["Die", "noun", TEAL], ["kleine", "adj", BROWN], ["Katze", "noun", BLUE], ["schläft.", "verb", RED]])}
	${row(118, [["Sie"], ["liegt", "verb", RED], ["in"], ["meinem", "poss", PURPLE], ["Korb.", "noun", BLUE]])}
	${at(400, 318, catAsleep(), 1.5)}
	<path d="M250 292H550L520 386H280Z" fill="#c99a5a"/><path d="M262 318H540M270 346H532M310 294l10 90M370 294l4 92M430 294l-4 92M490 294l-10 90" stroke="#99713a" stroke-width="5"/>
	${at(400, 340, `<rect x="-62" y="-27" width="124" height="54" rx="8" fill="#fffdf6" stroke="#99713a" stroke-width="4"/>${text("mein", 40, PURPLE)}`)}
	${at(560, 236, `<g class="drift">${at(0, 0, text("Z", 56, RED))}${at(42, -28, text("z", 48, RED))}</g>`)}
	${at(198, 290, `<path d="M0-62V62M-16-62H16M-16 62H16" stroke="${BROWN}" stroke-width="8" stroke-linecap="round"/>`)}
	${when("adj", at(108, 290, text("klein", 44, BROWN)), "drop-in")}${when("noun", at(400, 214, heart(1.2)), "drop-in")}`,
};

const bowl = `<path d="M-52-34H52L40 0H-40Z" fill="#d9513f"/><ellipse cy="-34" rx="52" ry="11" fill="#8a4a2a"/><path d="M-18-17h36" stroke="#fff" stroke-width="9" stroke-linecap="round"/><g fill="#fff"><circle cx="-20" cy="-22" r="6"/><circle cx="-20" cy="-12" r="6"/><circle cx="20" cy="-22" r="6"/><circle cx="20" cy="-12" r="6"/></g>`;
const glow = (x: number, y: number, rx: number, ry: number): string =>
	`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff2a8" opacity=".85"/>`;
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

const upper: Word[] = [["Mira", "1 2 4", PURPLE], ["sucht"], ["ihr", "1", PURPLE], ["Heft."]];
const lower: Word[] = [["Sie", "2", PURPLE], ["bittet"], ["Jo:", "3", BLUE], ["Hilfst"], ["du", "3", BLUE], ["mir?", "4", PURPLE]];
const link = (looks: string, x: number, y: number, to: number, colour: string): string =>
	when(
		looks,
		`<path d="M${x} ${y}C${x} ${y + 60} ${to} ${y + 6} ${to} 192" fill="none" stroke="${colour}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 16"/><path d="M${to - 16} 178L${to} 198 ${to + 16} 178" fill="none" stroke="${colour}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
	);
export const whoseBook: Picture = {
	label: "Mira und Jo, dazwischen ein Heft unter einem Stuhl; Linien zeigen, wen ein Wort meint",
	art: `${indoor("#e2dcee", "#a4795a")}
	${link("1", centres(upper)[2], 76, 190, PURPLE)}${link("2", centres(lower)[0], 144, 190, PURPLE)}${link("3", centres(lower)[4], 144, 612, BLUE)}${link("4", centres(lower)[5], 144, 190, PURPLE)}
	${row(44, upper)}${row(112, lower)}
	${at(190, 392, `${when("0 1", figure("mira", { mood: "worried", glance: 3, right: [46, -106, 36, -142] }))}${when("2 3 4", figure("mira", { mood: "sing", glance: 3, right: [54, -104, 84, -112] }))}`)}
	${at(612, 392, `${when("0 1 2", figure("jo", { mood: "think", glance: -3 }))}${when("3", figure("jo", { mood: "happy", glance: -3, left: [-46, -108, -14, -104] }))}${when("4", figure("jo", { mood: "happy", glance: -3, left: [-54, -100, -86, -90], holds: at(-92, -104, notebook("#8f5aa8", 0.9)) }))}`)}
	${when("!4", at(420, 374, notebook("#8f5aa8", 1.1), 1, 76))}
	${at(78, 360, plate(124, "Mira", "#fffdf6", PURPLE, 42))}${at(716, 360, plate(90, "Jo", "#fffdf6", BLUE, 42))}`,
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

const seeker = (mood: "think" | "happy", up: boolean): string =>
	figure("mira", up ? { mood, right: [48, -118, 56, -166], holds: at(60, -190, notebook("#d9513f", 1)) } : { mood, glance: 3, right: [46, -106, 36, -146] });
export const threeTimes: Picture = {
	label: "Ein Kind findet ein Heft: auf der Wiese, im Geschichtenbuch und beim Erzählen",
	art: `${outdoor("#bfe3f0", "#f9f6df")}${at(110, 330, tree("#6aa65a", 1.1))}
	${when("0 1", `${at(690, 80, sun(0, 0, 38))}${grass(560, 380)}${grass(250, 384)}`)}
	${when("0", `${at(540, 368, notebook("#d9513f", 0.9), 1, 70)}${at(400, 390, seeker("think", false))}`)}
	${when("1", `${at(400, 390, seeker("happy", true))}${at(400, 60, bubble(480, 82, -8, 104, text("Ich finde das Heft!", 46, GREEN)))}`)}
	${when("2", `<rect width="800" height="400" fill="#5a4632" opacity=".55"/>${at(400, 392, openBook(720))}<g opacity=".96">${line("Gestern", 90, 150, INK, 50)}${line(ink("fand", RED) + " ich", 90, 212, INK, 50)}${line("das Heft.", 90, 274, INK, 50)}${at(576, 330, `<g style="filter:sepia(.75)">${seeker("happy", true)}</g>`, 0.98)}</g>`, "drop-in")}
	${when("3", `${at(260, 392, figure("mira", { mood: "sing", glance: 3, right: [54, -106, 82, -120], left: [-38, -92, -20, -80], holds: at(-22, -84, notebook("#d9513f", 0.8)) }))}${at(600, 392, figure("jo", { mood: "happy", glance: -3, left: [-48, -112, -56, -146] }))}${at(420, 104, bubble(620, 148, -130, 118, `${at(0, -30, text(`Ich ${ink("habe", RED)} das Heft`, 48))}${at(0, 34, text(`${ink("gefunden", RED)}!`, 48))}`))}`, "drop-in")}`,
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

export const cardBox: Picture = {
	label: "Ein Fehler wird entdeckt, geprüft, auf eine Karte geschrieben und später noch einmal getestet",
	art: `${indoor("#f1dccd", "#a97b58")}
	${when("0 1 2 3", `${at(276, 112, sheet(490, 150))}${at(66, 128, line("Der Hunt bellt.", 0, 0, INK, 54))}`)}
	${when("1 2 3", `<ellipse cx="256" cy="112" rx="92" ry="44" fill="none" stroke="#c23a2b" stroke-width="8"/>`, "drop-in")}
	${when("2 3", `${at(150, 372, pup, 1)}${at(310, 372, pup, 1)}${at(230, 232, `<rect x="-96" y="-34" width="192" height="68" rx="12" fill="${GREEN}"/>${text(`Hun-${ink("d", "#ffe08a")}e`, 48, "#fff")}`)}`, "drop-in")}
	${at(520, 384, box(170, 92, "#4d86b8"))}
	${when("3", at(520, 214, `${sheet(208, 150)}${at(0, -30, text(`Hun${ink("d", RED)}`, 56))}${at(0, 34, text("Hun-de", 44, GREEN))}`), "drop-in")}
	${when("4", `${at(266, 130, `${sheet(470, 190)}${at(0, -34, text("Eine Woche später", 42, BLUE))}${at(0, 38, text(`Der Hun${ink("d", GREEN)} bellt.`, 52))}`)}${at(246, 372, pup, 1.05)}${at(584, 214, `${shine(82)}<circle r="48" fill="#fff"/>${tick("#2f9a4c", 1.5)}`)}`, "drop-in")}
	${at(704, 394, `${when("0", figure("ari", { mood: "think", glance: -3 }))}${when("1", figure("ari", { mood: "worried", glance: -3, left: [-46, -106, -34, -146] }))}${when("2 3", figure("ari", { mood: "happy", glance: -3, left: [-52, -104, -78, -120], holds: at(-80, -124, pencil(64), 1, -28) }))}${when("4", figure("ari", { mood: "happy", left: [-48, -116, -58, -158], right: [48, -116, 58, -158] }))}`)}`,
};

const word = ["S", "c", "h", "u", "l", "e"];
const PASTEL = ["#ffc9a8", "#bfe0f5", "#c9ecc0", "#f0cdf0", "#ffe08a", "#c9d2f7"];
const bigNumber = (value: string, label: string, colour: string): string =>
	`${at(400, 244, text(value, 130, colour))}<rect x="230" y="318" width="340" height="68" rx="14" fill="#fffdf6"/>${at(400, 352, text(label, 52, colour))}`;
const hands = `<g class="bounce"><path d="M-30 30C-44-4-30-34-8-44L4 26ZM30 30C44-4 30-34 8-44L-4 26Z" fill="#e8b48c" stroke="#b97f55" stroke-width="4"/></g><path d="M-46-40l-14-14M46-40l14-14M0-60v-18" stroke="#e9574b" stroke-width="7" stroke-linecap="round"/>`;
export const soundBoard: Picture = {
	label: "Das Wort Schule in sechs Buchstaben, vier Lauten und zwei Silben",
	art: `${indoor("#dfe9e2", "#a27a58")}
	${when("0 1", letters(word, 400, 92, () => "#fff8e6", 92))}
	${when("1", `${letters(word, 400, 92, (i) => PASTEL[i], 92)}${bigNumber("6", "Buchstaben", BLUE)}`)}
	${when("2", `${at(253, 92, `<rect x="-146" y="-46" width="292" height="92" rx="20" fill="${PASTEL[0]}"/>${text("sch", 60)}`)}${letters(["u", "l", "e"], 547, 92, (i) => PASTEL[i + 1], 92)}${bigNumber("4", "Laute", RED)}${at(270, 260, waves("#e9574b", 3), 1.2)}`)}
	${when("3", `${at(301, 92, `<rect x="-194" y="-46" width="388" height="92" rx="20" fill="${PASTEL[2]}"/>${text("Schu", 64)}`)}${at(597, 92, `<rect x="-92" y="-46" width="184" height="92" rx="20" fill="${PASTEL[4]}"/>${text("le", 64)}`)}<path d="M120 152Q300 210 486 152M516 152Q597 200 682 152" fill="none" stroke="${GREEN}" stroke-width="9" stroke-linecap="round"/>${bigNumber("2", "Silben", GREEN)}${at(268, 268, hands)}`)}
	${at(112, 394, `${when("0", figure("emre", { mood: "think", glance: 3 }))}${when("1", figure("emre", { mood: "happy", glance: 3, right: [50, -112, 66, -140] }))}${when("2", figure("emre", { mood: "sing", glance: 3 }))}${when("3", figure("emre", { mood: "happy", glance: 3, right: [34, -100, 6, -108], left: [-34, -100, -6, -108] }))}`)}
	${at(700, 392, book("#d9513f", 64, 86))}${at(676, 306, book("#2f7a5c", 86, 22))}`,
};

const wagon = (w: number, value: string, fill: string, colour: string): string =>
	`<rect x="${-w / 2}" y="-42" width="${w}" height="84" rx="12" fill="${fill}" stroke="#cfc3a8" stroke-width="3"/>${text(value, 48, colour)}`;
const lamp = (beat: number, x: number, label: string): string =>
	`${at(x, 232, `<circle r="30" fill="#c9bfa6"/>`)}${since(beat, at(x, 232, `<circle r="30" fill="#2f9a4c"/>${tick("#fff", 0.95)}`), "drop-in")}${at(x, 284, text(label, 40))}`;
export const crownWord: Picture = {
	label: "Das Wort Wohnung besteht drei Proben und bekommt seinen großen Anfangsbuchstaben",
	art: `${indoor("#f3e2c8", "#b48a62")}
	${move("0:-240,124 1:260,124 2:133,124", wagon(186, "meine", TEAL, "#fff"))}
	${move("0:-240,124 2:338,124", wagon(200, "kleine", BROWN, "#fff"))}
	${move("0:400,124 1:499,124 2:584,124", `${when("0 1 2", wagon(268, "wohnung", "#fffdf6", INK))}${when("3", wagon(268, `wohn${ink("ung", RED)}`, "#fff2c4", INK))}${when("4", `${at(-88, -68, '<path d="M-38 24L-46-26-20-4 0-34 20-4 46-26 38 24Z" fill="#ffc53d" stroke="#b98212" stroke-width="4" stroke-linejoin="round"/>')}${wagon(272, "Wohnung", BLUE, "#fff")}`)}`)}
	${lamp(1, 150, "Begleiter")}${lamp(2, 372, "Einschub")}${lamp(3, 570, "Endung")}
	${at(724, 394, `${when("0 1 2 3", figure("juna", { mood: "think", glance: -3, left: [-46, -106, -34, -146] }))}${when("4", figure("juna", { mood: "happy", left: [-48, -116, -58, -158], right: [48, -116, 58, -158] }))}`, 0.94)}`,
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
