// Pictures of the fourth stop, Belfast: trains that change the order of the
// words, two pictures joined by one word, and words that look like German.
import { figure } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	INK,
	label,
	PURPLE,
	rain,
	RED,
	speech,
	TEAL,
	widthOf,
} from "./ink";
import { at, move, type Picture, when } from "./picture";
import {
	bike,
	book,
	bunny,
	heart,
	house,
	indoor,
	openBook,
	outdoor,
	pane,
	shine,
	table,
	text,
	thought,
} from "./props";
import { badge, light, stand, station, TRACK, train } from "./trains";

/* ---------- the order of words ---------- */
const slice = `<path d="M-46-34Q0-58 46-34L0 46Z" fill="#f2b84b"/><path d="M-38-26Q0-44 38-26L0 40Z" fill="#e2572f"/><g fill="#fff3d6"><circle cx="-10" cy="-18" r="7"/><circle cx="14" cy="-14" r="6"/><circle cx="0" cy="8" r="6"/></g>`;
const orderTrain = train(
	{
		today: { colour: GREEN, says: { 0: "Today", 1: "Today", 2: "today." } },
		i: { colour: BLUE, says: { 0: "I", 1: "I", 2: "I" } },
		eat: { colour: RED, says: { 0: "eat", 1: "eat", 2: "eat" } },
		pizza: { colour: BROWN, says: { 0: "pizza", 1: "pizza", 2: "pizza" } },
		home: { colour: PURPLE, says: { 0: "at home.", 1: "at home.", 2: "at home" } },
	},
	["today eat i pizza home", "today i eat pizza home", "i eat pizza home today"],
);
export const wordOrder: Picture = {
	label:
		"Bahnhof mit Satz-Zug, Sam hält ein Stück Pizza: zuerst steht das Verb wie im Deutschen vor der Person und das Signal ist rot; dann tauschen die Waggons und es wird grün",
	art: `${station}${stand("sam", 220, { mood: "happy", right: [46, -104, 66, -124], holds: at(78, -132, slice, 0.72) })}${at(600, 246, house("#e8a27c", "#a94f43"), 0.9)}${light("1 2", "0")}${orderTrain.art}`,
};

/* ---------- who sees whom ---------- */
const whoTrain = train(
	{
		who: { colour: TEAL, says: { 1: "Who", 2: "Who" } },
		does: { colour: PURPLE, says: { 2: "does" } },
		anna: { colour: BLUE, says: { 0: "Anna", 2: "Anna" } },
		see: { colour: RED, says: { 0: "sees", 1: "sees", 2: "see?" } },
		tom: { colour: BROWN, says: { 0: "Tom.", 1: "Tom?" } },
	},
	["anna see tom", "who see tom", "who does anna see"],
);
const mystery = `<rect x="-62" y="-178" width="124" height="182" rx="18" fill="${INK}"/>${at(0, -86, text("?", 130, "#ffd35c"))}`;
export const whoSees: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Anna sieht durch ein Fernglas zu Tom; bei den Fragen verdeckt ein Fragezeichen erst Anna, dann Tom, und das goldene s springt von sees zu does",
	art: `${station}${stand("anna", 210, { right: [44, -118, 20, -136], left: [-44, -118, 4, -138], holds: '<path d="M10-146H44V-126H10ZM44-150H60V-122H44Z" fill="#33303c"/>' })}${stand("tom", 590, { left: [-46, -140, -52, -186] })}${when("0", `<path d="M270 126H530" stroke="${RED}" stroke-width="8" stroke-dasharray="4 18" stroke-linecap="round"/>`)}${when("1", at(210, 246, mystery), "drop-in")}${when("2", at(590, 246, mystery), "drop-in")}${whoTrain.art}
	${move([0, 1, 2].map((look) => `${look}:${Math.round(whoTrain.x(look === 2 ? "does" : "see", look)) + 34},${TRACK - 78}`).join(" "), badge("s"))}`,
};

/* ---------- one word joins two sentences ---------- */
const panel = (x: number, art: string): string =>
	`<svg x="${x}" y="22" width="352" height="234" viewBox="0 0 352 234">${art}</svg><rect x="${x}" y="22" width="352" height="234" rx="14" fill="none" stroke="#fffdf6" stroke-width="10"/>`;
const homeRoom = (art: string): string =>
	`<rect width="352" height="234" fill="#f3e3c4"/><path d="M0 190H352V234H0Z" fill="#b98a5e"/>${art}`;
const hook = (value: string, x: number): string => {
	const w = widthOf(value, 46);
	return at(x, 210, `<rect x="${-w / 2 - 8}" y="-40" width="${w + 16}" height="78" rx="38" fill="${PURPLE}" stroke="#fffdf6" stroke-width="7"/>${text(value, 46, "#fff")}`);
};
const pairOf = (look: string, left: string, right: string, one: string, two: string, word: string, x: number): string =>
	when(look, `${panel(28, left)}${panel(420, right)}${label(204, 324, one, "#fffdf6", BLUE, 40)}${label(596, 324, two, "#fffdf6", RED, 40)}${hook(word, x)}`, "drop-in");
const wet = `<rect width="352" height="234" fill="#8fa3b3"/><path d="M0 170Q90 140 180 168T352 160V234H0Z" fill="#6f8a72"/><path d="M120 200V130L170 96 220 130V200Z" fill="#b97a5e"/><path d="M106 136L170 90 234 136Z" fill="#6f4a44"/><g transform="scale(.6)">${rain}</g>`;
export const joined: Picture = {
	label:
		"Zwei Bilder hängen aneinander, dazwischen ein Verbindungswort: Mia bleibt bei Regen zu Hause, Mia kommt heim und liest, Mia weiß, dass ihr Kaninchen Hunger hat",
	art: `<rect width="800" height="400" fill="#7fa7b8"/><path d="M0 290H800V400H0Z" fill="#5d8799"/>
	${when("0", `${panel(28, homeRoom(at(176, 214, figure("mia", { mood: "think" }), 1.02)))}${panel(420, homeRoom(at(176, 128, text("?", 170, "#c9a66f"))))}${label(204, 324, "I stay at home", "#fffdf6", BLUE, 40)}`)}
	${pairOf("1", homeRoom(`${at(222, 44, pane(110, 100, "#8fa3b3"))}${at(130, 214, figure("mia", { mood: "worried" }), 1.02)}`), wet, "I stay at home", "it is raining.", "because", 400)}
	${pairOf("2", `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#9cc87e")}${at(284, 214, house("#e8a27c", "#a94f43"), 0.8)}${at(176, 222, figure("mia", { mood: "happy", right: [46, -110, 72, -130] }), 0.92)}`, homeRoom(at(176, 220, figure("mia", { mood: "happy", left: [-46, -84, -16, -88], right: [46, -84, 16, -88], holds: at(0, -84, openBook(74)) }), 1.02)), "I get home,", "I read a book.", "When", 110)}
	${pairOf("3", homeRoom(at(176, 220, figure("mia", { mood: "happy", right: [44, -112, 30, -140] }), 1.02)), homeRoom(`${at(150, 210, bunny, 1.4)}${at(258, 78, thought(118, 90, -46, 76))}${at(258, 84, `<path d="M-26-8Q-26 6 0 34 26 6 26-8 0-20-26-8Z" fill="#ef8a2c"/><path d="M-10-12L-18-30M0-14V-34M10-12L18-30" stroke="#3f8a4c" stroke-width="7" stroke-linecap="round"/>`)}`), "I know", "Snow is hungry.", "that", 400)}`,
};

/* ---------- words that look like German ---------- */
const car = `<path d="M-92-14C-96-44-76-50-56-52L-38-82H30L56-52C84-50 94-42 92-14Z" fill="#c43a49"/><path d="M-32-74H-8V-52H-46ZM2-74H24L42-52H2Z" fill="#d5ecf3"/><g fill="#23232c" stroke="#d5d9e0" stroke-width="5"><circle cx="-52" cy="-12" r="17"/><circle cx="54" cy="-12" r="17"/></g>`;
const clover = `<path d="M0 0Q8 30-6 52" fill="none" stroke="#2c7040" stroke-width="7" stroke-linecap="round"/><g fill="#3f9a55">${[0, 90, 180, 270].map((turn) => `<path transform="rotate(${turn})" d="M0 0C-34-16-28-48-10-46-4-46 0-40 0-34 0-40 4-46 10-46 28-48 34-16 0 0Z"/>`).join("")}</g>`;
const school = `<path d="M-78 0V-74H78V0Z" fill="#c98c6e"/><path d="M-90-72L0-112 90-72Z" fill="#7a4638"/><path d="M-14 0V-38H14V0Z" fill="#33506b"/><path d="M-60-52h26v26h-26ZM34-52h26v26H34Z" fill="#d5ecf3"/><path d="M0-112V-140H30L22-130 30-120H0" fill="#c9372c"/>`;
/** A pizza with Sam's face, arms and legs. */
const pizzaSam = `<path d="M-30-10V6M30-10V6" stroke="#5b5148" stroke-width="16" stroke-linecap="round"/><path d="M-84-110L-128-146M84-110L128-146" stroke="#f0c39b" stroke-width="14" stroke-linecap="round"/><circle cy="-104" r="98" fill="#e0a04a"/><circle cy="-104" r="84" fill="#d9482b"/><g fill="#fff0c2"><circle cx="-50" cy="-150" r="15"/><circle cx="46" cy="-156" r="14"/><circle cx="-58" cy="-72" r="13"/><circle cx="60" cy="-78" r="15"/><circle cx="0" cy="-44" r="12"/></g><g fill="#8f261d"><circle cx="0" cy="-168" r="11"/><circle cx="-70" cy="-112" r="10"/><circle cx="72" cy="-116" r="10"/></g><g fill="#f0c39b"><circle cy="-104" r="46"/></g><path d="M-46-112Q-40-156 0-154 40-156 46-112 20-138-46-112Z" fill="#3a2418"/><circle cx="-16" cy="-104" r="6" fill="${INK}"/><circle cx="16" cy="-104" r="6" fill="${INK}"/><ellipse cy="-80" rx="10" ry="12" fill="#7a2430"/>`;
const caption = (looks: string, value: string): string =>
	when(looks, label(400, 364, value, "#fffdf6", INK, 44), "drop-in");
export const twins: Picture = {
	label:
		"Wechselnde Szenen zu Wörtern, die leicht verwechselt werden: Sam wird zur Pizza, Mia fragt nach einer Wortkarte, zwei Kinder zeigen Gefühl und Glück, daneben Auto, Fahrrad und Schulweg",
	art: `${indoor("#f6e6cf", "#c4683f", "#7f3f2a")}
	${when("0", `${at(420, 372, table(330, "#fffdf6", 92))}${at(230, 372, figure("sam", { mood: "happy", right: [46, -110, 70, -132] }), 1.24)}${at(660, 372, figure("taylor", { mood: "happy" }), 1.24)}${speech(400, 56, "I become a pizza!", -130, 90)}`)}
	${when("1", `<g class="breathe">${at(280, 318, pizzaSam, 1.06)}</g>${at(660, 330, figure("taylor", { mood: "worried", left: [-46, -126, -30, -150], right: [46, -126, 30, -150] }), 1.2)}`, "drop-in")}
	${when("2", `${at(220, 330, figure("mia", { mood: "think", right: [48, -112, 74, -132] }), 1.2)}<rect x="350" y="60" width="380" height="220" rx="16" fill="#fffdf6" stroke="#8a5a3a" stroke-width="8"/>${at(440, 226, book("#2f5fa8", 88, 112))}${at(536, 170, text("=", 76, INK))}${at(642, 174, text("Buch", 52, BLUE))}`, "drop-in")}
	${when("3", `${at(220, 326, figure("mia", { mood: "sing", left: [-46, -136, -54, -180], right: [46, -136, 54, -180] }), 1.1)}${at(92, 120, heart(1.5))}${at(560, 326, figure("sam", { mood: "happy", right: [48, -120, 74, -146], holds: at(82, -168, clover, 0.8) }), 1.1)}${at(706, 230, shine(46))}${at(706, 230, `<circle r="26" fill="#f0c64a" stroke="#b98a22" stroke-width="5"/>${text("£", 42, "#7a5a16")}`)}`, "drop-in")}
	${when("4", `<path d="M0 262H800V400H0Z" fill="#8b8379"/><path d="M0 330H800" stroke="#fff" stroke-width="6" stroke-dasharray="40 26"/>${at(136, 306, car, 1.18)}${at(400, 306, bike("#2f66b0"), 1.06)}${at(400, 286, figure("sam", { mood: "happy", right: [40, -90, 62, -96] }), 0.72)}${at(676, 276, school)}`, "drop-in")}
	${caption("1", "become = werden")}${caption("2", "mean = bedeuten")}${when("3", `${label(220, 364, "happy", RED, "#fff", 48)}${label(580, 364, "lucky", GREEN, "#fff", 48)}`, "drop-in")}${when("4", `${label(132, 368, "drive a car", BLUE, "#fff", 38)}${label(400, 368, "ride a bike", GREEN, "#fff", 38)}${label(668, 368, "go to school", PURPLE, "#fff", 38)}`, "drop-in")}`,
};
