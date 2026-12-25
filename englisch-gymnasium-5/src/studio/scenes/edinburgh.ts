// Pictures of the second stop, Edinburgh: a family at home, two trains with
// to be and have got, a new flat and one animal next to many.
import { figure, type Who } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	INK,
	label,
	line,
	PURPLE,
	RED,
	TEAL,
} from "./ink";
import { at, type Picture, when } from "./picture";
import {
	box,
	bunny,
	chair,
	dog,
	fish,
	mouse,
	outdoor,
	sheep,
	shine,
	table,
	text,
	tree,
} from "./props";
import { engine, light, stand, station, still, TRACK, train } from "./trains";

/* ---------- Anna's house ---------- */
/** The middle of every room, for finds and commands. */
export const ROOMS = {
	anna: [278, 180],
	lucy: [414, 180],
	tom: [551, 180],
	mother: [370, 316],
	father: [534, 316],
	grace: [84, 322],
	dog: [176, 358],
} as const;
const roomBox = (x: number, y: number, w: number, h: number, wall: string, inside: string, lit: string): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/>${inside}${when(lit.split(" ").map((look) => `!${look}`).join("+"), `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2b2b52" opacity=".72"/>`)}`;
const smallBed = (colour: string): string =>
	`<path d="M-36-22H36V-8H-36Z" fill="${colour}"/><path d="M-38-38V0M38-26V0" stroke="#5c4632" stroke-width="6"/><rect x="-34" y="-32" width="24" height="12" rx="5" fill="#fff"/>`;
const waving = (who: Who, x: number, y: number): string =>
	at(x, y, figure(who, { mood: "happy", right: [44, -122, 60, -160] }), 0.52);
export const openHouse: Picture = {
	label:
		"Aufgeschnittenes Doppelhaus in Edinburgh: oben die Zimmer von Anna, Lucy und Tom, unten Flur, Wohnzimmer mit der Mutter und Küche mit dem Vater; nebenan stehen die Großmutter und Annas Hund Max",
	art: `${outdoor("#b9def0", "#f3f7e6", "#b5d79c", "#79b768")}
	<path d="M20 392V118H204V392Z" fill="#c98c6e"/><path d="M10 122L112 34H206V122Z" fill="#7a6a72"/><path d="M40 156h50v54H40ZM126 156h50v54h-50Z" fill="#d5ecf3" stroke="#fff" stroke-width="6"/><path d="M66 392V268h64V392Z" fill="#33506b"/><circle cx="120" cy="334" r="4" fill="#f0c64a"/>
	<path d="M204 392V118H626V392Z" fill="#b96f52"/><path d="M204 122V34H512L640 122Z" fill="#8f5a4c"/><path d="M430 30h40v40h-40Z" fill="#7a4638"/>
	${roomBox(214, 124, 128, 112, "#cfeaf2", at(296, 234, smallBed("#3f9aa8")), "anna")}
	${roomBox(350, 124, 128, 112, "#f3d9e4", at(432, 234, smallBed("#8f5aa8")), "lucy")}
	${roomBox(486, 124, 130, 112, "#dfeecb", at(570, 234, smallBed("#e07a3a")), "tom")}
	<rect x="214" y="246" width="72" height="140" fill="#eadbc2"/><path d="M232 386V290h36V386Z" fill="#2f6f8f"/><circle cx="260" cy="340" r="4" fill="#f0c64a"/>
	${roomBox(294, 246, 152, 140, "#d8e2f2", `<path d="M306 344h70v34h-70Z" fill="#c43a49"/><path d="M298 328h16v50h-16ZM368 328h16v50h-16Z" fill="#9c2a38"/><rect x="402" y="300" width="36" height="28" rx="4" fill="${INK}"/><path d="M406 334h28v44h-28Z" fill="#8a5a3a"/>`, "mother")}
	${roomBox(454, 246, 162, 140, "#fff0d0", `<path d="M462 336h48v48h-48Z" fill="#9fb8c9"/><circle cx="476" cy="332" r="8" fill="${INK}"/><circle cx="498" cy="332" r="8" fill="${INK}"/>${at(578, 384, table(70, "#c98a55", 48))}`, "father")}
	${when("anna", waving("anna", 252, 234), "drop-in")}${when("lucy", waving("lucy", 388, 234), "drop-in")}${when("tom", at(524, 234, figure("tom", { mood: "sing", right: [44, -122, 60, -160] }), 0.44), "drop-in")}${when("mother", waving("sarah", 392, 384), "drop-in")}${when("father", waving("paul", 536, 384), "drop-in")}
	${when("grace", `${at(84, 392, figure("grace", { mood: "happy", right: [44, -122, 60, -160] }), 0.62)}${at(176, 392, dog({ fur: "#8d8478", dark: "#6b645a" }), 0.5)}`, "drop-in")}
	${at(720, 384, tree("#6aa65a", 1.15))}`,
};

/* ---------- to be: questions and short answers ---------- */
const beTrain = train(
	{
		yes: { colour: TEAL, says: { 2: "Yes,", 3: "No," } },
		you: { colour: BLUE, says: { 0: "You", 1: "you", 2: "I", 3: "I’m" } },
		are: { colour: PURPLE, says: { 0: "are", 1: "Are", 2: "am.", 3: "not." } },
		ready: { colour: BROWN, says: { 0: "ready.", 1: "ready?" } },
	},
	["you are ready", "are you ready", "yes you are", "yes you are"],
);
const pack = `<path d="M-30-92C-44-96-50-60-40-46L-26-52Z" fill="#c9372c"/><path d="M-26-116C-16-126-10-124-10-112" fill="none" stroke="#8f261d" stroke-width="7" stroke-linecap="round"/>`;
export const toBe: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Mia und Sam stehen auf dem Bahnsteig; You und are tauschen die Plätze, aus der Aussage wird eine Frage, danach folgt eine Kurzantwort",
	art: `${station}${stand("mia", 190, { right: [46, -108, 66, -126] })}${when("0 1 2", stand("sam", 580, { holds: pack }))}${when("3", stand("sam", 580, { mood: "worried", left: [-50, -124, -76, -150], right: [50, -124, 76, -150] }))}${when("1", at(300, 110, text("?", 110, RED)), "drop-in")}${when("2", at(300, 120, `<path d="M-32 0L-8 26 36-30" fill="none" stroke="${GREEN}" stroke-width="16" stroke-linecap="round"/>`), "drop-in")}${when("3", at(300, 116, `<path d="M-26-26L26 26M26-26L-26 26" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>`), "drop-in")}${beTrain.art}`,
};

/* ---------- have got ---------- */
export const haveGot: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Sam spricht über sich oder über Mia, vor beiden sitzt ein weißes Kaninchen; das Signal zeigt, ob have got oder has got passt",
	art: `${station}${when("a0", at(200, 160, shine(120)))}${when("a1", at(580, 170, shine(120)))}${at(284, 246, bunny, 0.86)}${at(664, 246, bunny, 0.86)}${when("a0", stand("sam", 200, { left: [-46, -104, -6, -104] }))}${when("a1", stand("sam", 200, { right: [54, -114, 92, -118] }))}${at(580, 246, figure("mia", { mood: "happy" }), 0.86)}${light("a0+b0 a1+b1", "a0+b1 a1+b0")}${at(4, TRACK, engine)}${when("a0", still("I", 160, BLUE), "drop-in")}${when("a1", still("She", 170, BLUE), "drop-in")}${when("b0", still("have got", 336, PURPLE), "drop-in")}${when("b1", still("has got", 332, PURPLE), "drop-in")}${still("a rabbit.", 566, BROWN)}`,
};

/* ---------- the new flat ---------- */
export const FLAT = {
	kitchen: [204, 130],
	living: [596, 130],
	bedroom: [204, 320],
	bathroom: [596, 320],
} as const;
const room = (x: number, y: number, wall: string, floor: string, name: string): string =>
	`<rect x="${x}" y="${y}" width="380" height="182" fill="${wall}"/><path d="M${x} ${y + 158}h380v24h-380Z" fill="${floor}"/>${line(name, x + 14, y + 40, "#4a4456", 40)}`;
const couch = `<path d="M-84-76C-84-92 84-92 84-76V-20H-84Z" fill="#3f8f8a"/><path d="M-100-52H-76V-8H-100ZM76-52H100V-8H76Z" fill="#2c6f6b"/><path d="M-78-36H78V-16H-78Z" fill="#5fb0aa"/>`;
const bed = `<path d="M-80-32H80V-8H-80Z" fill="#7a5a86"/><path d="M-88-70H-76V0H-88ZM76-48H88V0H76Z" fill="#5c4632"/><rect x="-74" y="-54" width="46" height="22" rx="9" fill="#fff"/><path d="M80-26C40-50-10-48-34-36V-16H80Z" fill="#5b8fd0"/>`;
const cupboard = `<rect x="-38" y="-108" width="76" height="108" rx="4" fill="#b97f45"/><path d="M0-104V-4" stroke="#7a4d2c" stroke-width="4"/><circle cx="-8" cy="-52" r="4" fill="#7a4d2c"/><circle cx="8" cy="-52" r="4" fill="#7a4d2c"/>`;
const tub = `<path d="M-84-46H84C84-14 66 0 44 0H-44C-66 0-84-14-84-46Z" fill="#fff" stroke="#b9c6ce" stroke-width="5"/><path d="M-78-48q14-22 30-6 14-20 30-2 16-18 30 0 16-16 30 4 12-10 24 4" fill="#e6f5fa" stroke="#b9dce6" stroke-width="4"/>${at(20, -66, `<path d="M-20 0C-24-20 0-22 4-14 2-30 24-32 24-18L34-14 24-8C24 4-14 8-20 0Z" fill="#ffc928"/><circle cx="15" cy="-20" r="2.500" fill="${INK}"/>`)}`;
const noTv = `<rect x="-52" y="-64" width="104" height="66" rx="7" fill="#33303c"/><rect x="-44" y="-56" width="88" height="50" rx="3" fill="#5b6478"/><path d="M-60-76L60 14M60-76L-60 14" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>`;
export const flat: Picture = {
	label:
		"Aufgeschnittene Wohnung mit vier Räumen: Küche, Wohnzimmer, Schlafzimmer und Bad; beim Antippen kommen die Möbel hinein",
	art: `<rect width="800" height="400" fill="#8f5a4c"/>${room(14, 14, "#fff0d0", "#c98f5a", "kitchen")}${room(406, 14, "#dfeecb", "#b98555", "living room")}${room(14, 204, "#d8e2f2", "#a4795a", "bedroom")}${room(406, 204, "#cfeaf2", "#8fb0bd", "bathroom")}
	${at(660, 384, tub, 0.9)}${when("0+!living", at(596, 142, text("?", 72, "#8a9a72")))}${when("0+!kitchen", at(204, 142, text("?", 72, "#b99a5c")))}${when("0+!bedroom", at(204, 332, text("?", 72, "#8593b0")))}
	${when("kitchen", `${at(204, 188, table(150, "#c98a55", 60))}${at(76, 188, chair("#c43a49"), 0.8)}${at(116, 188, chair("#c43a49"), 0.8)}${at(300, 188, `<g transform="scale(-1 1)">${chair("#c43a49")}</g>`, 0.8)}${at(342, 188, `<g transform="scale(-1 1)">${chair("#c43a49")}</g>`, 0.8)}`, "drop-in")}
	${when("living", at(596, 188, couch, 1.05), "drop-in")}
	${when("bedroom", `${at(140, 378, bed, 1.05)}${at(320, 378, cupboard, 1.02)}`, "drop-in")}
	${when("bathroom", at(488, 336, noTv, 1), "drop-in")}`,
};

/* ---------- one and many ---------- */
const bowl = (at_: [number, number][]): string =>
	`<path d="M-80-110C-130-60-110 60 0 60S130-60 80-110Z" fill="#c8e6f3" stroke="#7fb1c9" stroke-width="6"/><path d="M-100-74C-60-90-30-60 0-74S70-90 100-74C120-20 90 54 0 54S-120-20-100-74Z" fill="#6db7d6" opacity=".7"/>${at_.map(([x, y]) => at(x, y, fish("#e2762c"), 1.3)).join("")}`;
const pair = (looks: string, one: string, many: string, left: string, right: string): string =>
	when(looks, `${left}${right}${label(200, 64, one, "#fffdf6", BLUE, 48)}${label(590, 64, many, "#fffdf6", RED, 48)}`, "drop-in");
export const farm: Picture = {
	label:
		"Wiese beim Tierheim: links steht jemand oder etwas allein, rechts stehen mehrere, darüber Einzahl und Mehrzahl auf Englisch",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#9cc87e")}<path d="M396 0V400" stroke="#fff" stroke-width="8" stroke-dasharray="16 14"/>
	${pair("0", "one dog", "two dogs", at(200, 350, dog()), `${at(500, 330, dog())}${at(650, 372, dog({ fur: "#d9b48a", dark: "#b98c5c", ears: "up" }))}`)}
	${pair("1", "one box", "three boxes", at(200, 372, box(170, 110)), `${at(490, 372, box(120, 78))}${at(670, 372, box(130, 86, "#b97f45"))}${at(590, 290, box(110, 72, "#d9a066"))}`)}
	${pair("2", "one baby", "three babies", at(200, 350, bunny, 1.1), `${at(480, 344, bunny, 0.8)}${at(590, 384, bunny, 0.8)}${at(700, 344, bunny, 0.8)}`)}
	${pair("3", "one mouse", "four mice", at(200, 330, mouse, 1.5), [[500, 260], [680, 280], [540, 366], [700, 380]].map(([x, y]) => at(x, y, mouse)).join(""))}
	${pair("4", "one child", "two children", at(200, 380, figure("ruby", { mood: "happy", right: [46, -140, 52, -188] }), 1.05), `${at(530, 380, figure("owen", { mood: "happy" }), 1.05)}${at(660, 380, figure("ruby", { mood: "happy" }), 1.05)}`)}
	${pair("5", "one sheep", "three sheep", at(210, 340, sheep, 1.6), [[490, 270], [690, 280], [590, 378]].map(([x, y]) => at(x, y, sheep, 1.1)).join(""))}
	${pair("6", "one fish", "three fish", at(200, 280, bowl([[0, -46]])), at(590, 280, bowl([[-44, -76], [30, -48], [-20, -18]])))}`,
};
