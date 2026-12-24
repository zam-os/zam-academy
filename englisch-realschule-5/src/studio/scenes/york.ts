// Pictures of the fifth stop, York: the language workshop in the train. In
// the sentence trains every word is a wagon, so children see words swap
// places and endings jump from one word to the next.
import { figure, type Who } from "../people";
import {
	BLUE,
	BROWN,
	GREEN,
	INK,
	label,
	PURPLE,
	RED,
	rain,
	speech,
	TEAL,
	widthOf,
} from "./ink";
import { at, move, type Picture, when } from "./picture";
import {
	arrow,
	bike,
	board,
	book,
	box,
	cloud,
	dog,
	indoor,
	outdoor,
	pane,
	shine,
	star,
	sun,
	table,
	text,
} from "./props";

/* ---------- sentence trains ---------- */
const SIZE = 42;
const TRACK = 338;
const body = (value: string, colour: string, w: number): string =>
	`<rect x="${-w / 2}" y="-38" width="${w}" height="72" rx="10" fill="${colour}"/><path d="M${-w / 2 + 8}-30H${w / 2 - 8}" stroke="#fff" stroke-width="3" opacity=".45"/>${at(0, 0, text(value, SIZE, "#fff"))}`;
const wheels = (w: number): string =>
	`<g fill="#23232c" stroke="#d9b24a" stroke-width="4"><circle cx="${-w / 2 + 20}" cy="40" r="13"/><circle cx="${w / 2 - 20}" cy="40" r="13"/></g>`;
const engine = `<g class="drift" fill="#fff" opacity=".9"><circle cx="28" cy="-104" r="9"/><circle cx="42" cy="-116" r="12"/><circle cx="62" cy="-112" r="9"/></g><path d="M18-82H34V-40H18Z" fill="#33415c"/><path d="M4-42H60V34H4Z" fill="#c9372c" /><path d="M54-66H100V34H54Z" fill="#a52c24"/><path d="M48-74H106V-62H48Z" fill="#33415c"/><path d="M64-52H90V-26H64Z" fill="#cfe9f1"/><path d="M32-42V34" stroke="#f0c64a" stroke-width="6"/><circle cx="6" cy="-14" r="8" fill="#ffe28a"/><g fill="#23232c" stroke="#d9b24a" stroke-width="4"><circle cx="24" cy="38" r="15"/><circle cx="78" cy="38" r="15"/></g>`;
interface Wagon {
	colour: string;
	/** The word in each look: "He", "he" and so on. */
	says: Record<number, string>;
}
interface Train {
	art: string;
	/** Middle of a wagon in a look, for signs that ride on top of it. */
	x: (id: string, look: number) => number;
}
/** orders[look] names the wagons from left to right. */
const train = (wagons: Record<string, Wagon>, orders: string[]): Train => {
	const wide = (id: string, look: number) =>
		widthOf(wagons[id].says[look], SIZE);
	const x = (id: string, look: number): number => {
		const ids = orders[look].split(" ");
		const wagonsOnly = ids.reduce((sum, one) => sum + wide(one, look), 0);
		// A long train couples its wagons more closely.
		const gap = Math.min(10, (678 - wagonsOnly) / (ids.length - 1));
		const all = wagonsOnly + gap * (ids.length - 1);
		let left = 112 + Math.max(0, (678 - all) / 2);
		for (const one of ids) {
			if (one === id) return left + wide(one, look) / 2;
			left += wide(one, look) + gap;
		}
		return 0;
	};
	const art = Object.entries(wagons)
		.map(([id, { colour, says }]) => {
			const looks = Object.keys(says).map(Number);
			const places = looks
				.map((look) => `${look}:${Math.round(x(id, look))},${TRACK - 8}`)
				.join(" ");
			return move(
				places,
				looks
					.map((look) =>
						when(
							`${look}`,
							`${wheels(wide(id, look))}${body(says[look], colour, wide(id, look))}`,
						),
					)
					.join(""),
			);
		})
		.join("");
	return { art: `${at(4, TRACK, engine)}${art}`, x };
};
const station = `<rect width="800" height="400" fill="#dbe8f1"/><path d="M0 0H800V60Q600-10 400 60 200-10 0 60Z" fill="#8fa9bd"/><path d="M0 60Q200-10 400 60 600-10 800 60" fill="none" stroke="#4b6478" stroke-width="10"/><path d="M66 38V0M132 20V0M200 14V0M268 20V0M334 38V0M466 38V0M532 20V0M600 14V0M668 20V0M734 38V0" stroke="#4b6478" stroke-width="4"/><path d="M396 56V236" stroke="#4b6478" stroke-width="12"/><path d="M0 236H800V262H0Z" fill="#c7a878"/><path d="M0 262H800V274H0Z" fill="#f2d24a"/><path d="M0 274H800V400H0Z" fill="#8b8379"/><path d="M0 ${TRACK + 54}H800" stroke="#4a4f5a" stroke-width="8"/><path d="${Array.from({ length: 17 }, (_, i) => `M${10 + i * 49} ${TRACK + 60}v10`).join("")}" stroke="#5a4632" stroke-width="20"/>`;
const light = (go: string, stop: string): string =>
	at(
		764,
		96,
		`<path d="M0 40V140" stroke="#4b6478" stroke-width="8"/><rect x="-26" y="-42" width="52" height="92" rx="18" fill="#2b2f3f"/><circle cy="-18" r="16" fill="#5b2a2a"/><circle cy="26" r="16" fill="#25452e"/>${when(stop, `<circle cy="-18" r="16" fill="#ff5a4a"/><path d="M-7-25L7-11M7-25L-7-11" stroke="#fff" stroke-width="4"/>`)}${when(go, `<circle cy="26" r="16" fill="#54d078"/><path d="M-7 26l5 6 9-11" fill="none" stroke="#fff" stroke-width="4"/>`)}`,
	);
const stand = (who: Who, x: number, extra = {}, s = 0.86): string =>
	at(x, 246, figure(who, { mood: "happy", ...extra }), s);
/** A golden badge that shows which word carries the ending. */
const badge = (value: string): string =>
	`<g class="breathe">${star(46, "#ffcf3f")}<circle r="30" fill="#ffcf3f"/>${text(value, 44, "#5a3a00")}</g>`;
const dragon = `<path d="M0 0V-92" stroke="#7a5a3a" stroke-width="5"/><path d="M2-92H70V-46H2Z" fill="#fff"/><path d="M2-69H70V-46H2Z" fill="#3a9a4c"/><path d="M14-58C22-80 40-84 58-74L48-68 56-54H18Z" fill="#c9372c"/>`;

const toBeTrain = train(
	{
		yes: { colour: TEAL, says: { 2: "Yes," } },
		he: { colour: BLUE, says: { 0: "He", 1: "he", 2: "he" } },
		is: { colour: PURPLE, says: { 0: "is", 1: "Is", 2: "is." } },
		from: { colour: BROWN, says: { 0: "from Cardiff.", 1: "from Cardiff?" } },
	},
	["he is from", "is he from", "yes he is"],
);
export const toBe: Picture = {
	label:
		"Bahnhof in York mit Satz-Zug: He und is tauschen die Plätze, aus der Aussage wird eine Frage, danach folgt die Kurzantwort",
	art: `${station}${stand("mia", 190, { right: [46, -108, 66, -126] })}${stand("owen", 560, { right: [46, -108, 52, -128], holds: at(54, -104, dragon, 0.8) })}${when("1", at(300, 110, text("?", 110, RED)), "drop-in")}${when("2", at(300, 120, `<path d="M-32 0L-8 26 36-30" fill="none" stroke="${GREEN}" stroke-width="16" stroke-linecap="round"/>`), "drop-in")}${toBeTrain.art}`,
};

const still = (value: string, x: number, colour: string): string =>
	at(x, TRACK - 8, `${wheels(widthOf(value, SIZE))}${body(value, colour, widthOf(value, SIZE))}`);
const satchel = (colour: string): string =>
	`<path d="M-26-56C-26-76 26-76 26-56L32 0H-32Z" fill="${colour}"/><path d="M-12-66C-12-82 12-82 12-66" fill="none" stroke="#5c2a2a" stroke-width="6"/><rect x="-18" y="-32" width="36" height="24" rx="6" fill="#fff" opacity=".55"/>`;
export const haveGot: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Ben spricht über sich oder über Ruby mit ihrer roten Schultasche; das Signal zeigt, ob have got oder has got passt",
	art: `${station}${when("a0", at(200, 160, shine(120)))}${when("a1", at(580, 170, shine(120)))}${at(270, 246, satchel("#c9372c"), 0.8)}${at(650, 246, satchel("#c9372c"), 0.8)}${when("a0", stand("ben", 200, { left: [-46, -104, -6, -104] }))}${when("a1", stand("ben", 200, { right: [54, -114, 92, -118] }))}${at(580, 246, figure("ruby", { mood: "happy" }), 0.72)}${light("a0+b0 a1+b1", "a0+b1 a1+b0")}${at(4, TRACK, engine)}${when("a0", still("I", 160, BLUE), "drop-in")}${when("a1", still("She", 170, BLUE), "drop-in")}${when("b0", still("have got", 336, PURPLE), "drop-in")}${when("b1", still("has got", 332, PURPLE), "drop-in")}${still("a red bag.", 580, BROWN)}`,
};

/* ---------- one and many at the farm ---------- */
const mouse = `<ellipse cy="-18" rx="34" ry="18" fill="#9a94a6"/><circle cx="-32" cy="-26" r="14" fill="#9a94a6"/><circle cx="-28" cy="-42" r="11" fill="#c9a6b4"/><circle cx="-38" cy="-26" r="3" fill="${INK}"/><circle cx="-46" cy="-21" r="4" fill="#d96a86"/><path d="M32-14Q62-8 64-34" fill="none" stroke="#c9a6b4" stroke-width="5" stroke-linecap="round"/>`;
const sheep = `<path d="M-26 0V-22M-8 0V-22M14 0V-22M30 0V-22" stroke="#3a3540" stroke-width="7"/><g fill="#fdfaf0"><circle cx="-24" cy="-40" r="20"/><circle cx="0" cy="-48" r="24"/><circle cx="26" cy="-42" r="21"/><circle cx="4" cy="-30" r="22"/></g><ellipse cx="-44" cy="-50" rx="15" ry="19" fill="#3a3540"/><circle cx="-48" cy="-54" r="3.500" fill="#fff"/>`;
const foot = `<path d="M-14-6C-26-40-14-66 4-64 24-62 22-30 18-6 16 8-10 8-14-6Z" fill="#7a5a3a"/><circle cx="-12" cy="-76" r="9" fill="#7a5a3a"/><circle cx="4" cy="-80" r="7" fill="#7a5a3a"/><circle cx="17" cy="-76" r="6" fill="#7a5a3a"/>`;
const pair = (looks: string, one: string, many: string, left: string, right: string): string =>
	when(looks, `${left}${right}${label(200, 64, one, "#fffdf6", BLUE, 48)}${label(590, 64, many, "#fffdf6", RED, 48)}`, "drop-in");
export const farm: Picture = {
	label:
		"Stadtbauernhof: links steht ein Tier oder Kind allein, rechts stehen mehrere, darüber Einzahl und Mehrzahl",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#9cc87e")}<path d="M396 0V400" stroke="#fff" stroke-width="8" stroke-dasharray="16 14"/>
	${pair("0", "one dog", "two dogs", at(200, 350, dog()), `${at(500, 330, dog())}${at(650, 372, dog({ fur: "#d9b48a", dark: "#b98c5c", ears: "up" }))}`)}
	${pair("1", "one mouse", "four mice", at(200, 330, mouse, 1.5), [[500, 260], [680, 280], [540, 366], [700, 380]].map(([x, y]) => at(x, y, mouse)).join(""))}
	${pair("2", "one child", "three children", at(200, 380, figure("ruby", { mood: "happy", right: [46, -140, 52, -188] })), `${at(480, 380, figure("owen", { mood: "happy" }))}${at(590, 380, figure("ruby", { mood: "happy" }))}${at(700, 380, figure("zara", { mood: "happy" }))}`)}
	${pair("3", "one sheep", "three sheep", at(210, 340, sheep, 1.6), [[490, 270], [690, 280], [590, 378]].map(([x, y]) => at(x, y, sheep, 1.1)).join(""))}
	${pair("4", "one foot", "two feet", at(200, 330, foot, 1.8), `${at(530, 330, foot, 1.8)}${at(650, 330, `<g transform="scale(-1 1)">${foot}</g>`, 1.8)}`)}`,
};

/* ---------- lost property ---------- */
export const LOST = {
	bag: [116, 300],
	shoes: [330, 330],
	book: [520, 312],
	ball: [688, 330],
} as const;
const trainer = `<path d="M-34-6C-38-26-32-38-18-38-8-28 8-22 26-18 38-16 38-8 36-6Z" fill="#3f7fc4"/><path d="M-36-6H38V4H-36Z" fill="#fff" stroke="#8b97a5" stroke-width="3"/><path d="M-10-26L-2-16M0-24L8-14" stroke="#fff" stroke-width="4"/>`;
const own = (id: keyof typeof LOST, value: string, x: number, y: number): string =>
	when(id, label(x, y, value), "drop-in");
export const lostBox: Picture = {
	label:
		"Fundsachen auf einem Tisch: Sporttasche, zwei Paar Turnschuhe, ein Buch und ein Ball mit Bissspuren; daneben Leo, zwei Mädchen und ein Hund",
	art: `${indoor("#efe6d3", "#b98a5e", "#8a6038")}<rect x="236" y="14" width="330" height="62" rx="8" fill="${INK}"/>${at(401, 45, text("Lost property", 44, "#fff"))}
	${at(84, 250, figure("leo", { mood: "happy" }), 0.78)}${at(290, 250, figure("maya", { mood: "happy" }), 0.78)}${at(380, 250, figure("zara", { mood: "happy" }), 0.78)}${at(536, 250, figure("holly", { mood: "happy" }), 0.78)}${at(690, 262, dog(), 0.86)}
	<path d="M0 262H800V400H0Z" fill="#d9a066"/><path d="M0 262H800V274H0Z" fill="#b97f45"/>
	${at(116, 338, `<path d="M-74-60H74C84-60 84 0 74 0H-74C-84 0-84-60-74-60Z" fill="#2f5fa8"/><path d="M-36-60C-36-96 36-96 36-60" fill="none" stroke="#1d3f73" stroke-width="9"/><path d="M-30-44H30V-14H-30Z" fill="#fff"/><path d="M-20-29H20" stroke="${INK}" stroke-width="5"/>`)}
	${at(292, 330, trainer)}${at(376, 330, trainer)}${at(292, 372, trainer)}${at(376, 372, trainer)}${at(520, 350, book("#2f7d49", 78, 92))}${at(688, 334, `<circle r="26" fill="#e2762c"/><path d="M-26 0Q0-16 26 0M10-20l6 8 6-6 4 10" fill="none" stroke="#fff" stroke-width="5"/>`)}
	${own("bag", "Leo’s bag", 116, 376)}${own("shoes", "the girls’ shoes", 296, 232)}${own("book", "Holly’s book", 560, 376)}${own("ball", "the dog’s ball", 640, 226)}`,
};

/* ---------- who helps whom ---------- */
const basketFull = `<path d="M-46 0L-54-44H54L46 0Z" fill="#c98f5a"/><path d="M-54-44Q0-104 54-44" fill="none" stroke="#a3703f" stroke-width="8"/><circle cx="-20" cy="-50" r="13" fill="#d2423a"/><circle cx="8" cy="-54" r="13" fill="#5fa84c"/><path d="M20-52h30v10H20Z" fill="#f0c64a"/>`;
const said = (looks: string, one: string, two: string, three: string): string => {
	const w = [one, two, three].map((v) => widthOf(v, 48));
	const left = 400 - (w[0] + w[1] + w[2] + 24) / 2;
	return when(
		looks,
		`${at(left + w[0] / 2, 350, `<rect x="${-w[0] / 2}" y="-36" width="${w[0]}" height="72" rx="10" fill="${BLUE}"/>${text(one, 48, "#fff")}`)}${at(left + w[0] + 12 + w[1] / 2, 350, `<rect x="${-w[1] / 2}" y="-36" width="${w[1]}" height="72" rx="10" fill="${RED}"/>${text(two, 48, "#fff")}`)}${at(left + w[0] + w[1] + 24 + w[2] / 2, 350, `<rect x="${-w[2] / 2}" y="-36" width="${w[2]}" height="72" rx="10" fill="${BROWN}"/>${text(three, 48, "#fff")}`)}`,
		"drop-in",
	);
};
export const helpers: Picture = {
	label:
		"Park mit Picknickkorb: ein Pfeil zeigt, wer wem hilft; darunter der Satz mit blauem Wort vor und braunem Wort hinter dem Verb",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b5d79c", "#9cc87e")}${sun(720, 60, 28)}
	${when("0 1 2", `${at(400, 268, basketFull)}`)}
	${when("0", `${at(220, 280, figure("maya", { mood: "happy" }), 1.1)}${at(580, 280, figure("callum", { mood: "happy" }), 1.1)}`)}
	${when("1", `${at(220, 280, figure("maya", { mood: "sing", right: [58, -100, 122, -96] }), 1.1)}${at(580, 280, figure("callum", { mood: "worried", left: [-46, -84, -100, -82] }), 1.1)}${arrow(270, 80, 520, 80, BLUE, 12)}`)}
	${when("2", `${at(220, 280, figure("maya", { mood: "worried", right: [46, -84, 100, -82] }), 1.1)}${at(580, 280, figure("callum", { mood: "sing", left: [-58, -100, -122, -96] }), 1.1)}${arrow(530, 80, 280, 80, BLUE, 12)}`)}
	${when("3", `${at(150, 280, figure("maya", { mood: "sing" }))}${at(250, 280, figure("callum", { mood: "sing", right: [54, -100, 96, -96] }))}${at(400, 268, basketFull)}${at(560, 280, figure("mia", { mood: "happy", left: [-54, -100, -90, -92] }))}${at(660, 280, figure("leo", { mood: "happy" }))}${arrow(300, 80, 520, 80, BLUE, 12)}`)}
	${said("1", "She", "helps", "him.")}${said("2", "He", "helps", "her.")}${said("3", "They", "help", "us.")}${when("0", label(400, 350, "Who helps?"))}`,
};

/* ---------- the travelling s and the travelling past ---------- */
const sTrain = train(
	{
		does: { colour: PURPLE, says: { 2: "doesn’t", 3: "Does" } },
		i: { colour: BLUE, says: { 0: "I", 1: "Leo", 2: "Leo", 3: "Leo" } },
		ride: { colour: RED, says: { 0: "ride", 1: "rides", 2: "ride", 3: "ride" } },
		bike: { colour: BROWN, says: { 0: "a bike.", 1: "a bike.", 2: "a bike.", 3: "a bike?" } },
	},
	["i ride bike", "i ride bike", "i does ride bike", "does i ride bike"],
);
const riding = (looks: string): string =>
	when(looks, `${at(560, 244, bike("#2c7040"), 0.9)}${at(556, 214, figure("leo", { mood: "happy", right: [40, -90, 66, -96] }), 0.62)}`);
export const sJumps: Picture = {
	label:
		"Bahnhof mit Satz-Zug: ein goldenes s sitzt auf rides und springt bei doesn’t und Does auf das Hilfsverb",
	art: `${station}${riding("0 1 3")}${when("2", `${at(560, 246, figure("leo", { mood: "think" }), 0.86)}${at(660, 244, bike("#8b93a3"), 0.8)}`)}${stand("mia", 200)}${when("3", at(300, 120, text("?", 110, RED)), "drop-in")}${sTrain.art}
	${move(`0:80,120 1:${Math.round(sTrain.x("ride", 1)) + 50},${TRACK - 84} 2:${Math.round(sTrain.x("does", 2)) + 20},${TRACK - 84} 3:${Math.round(sTrain.x("does", 3)) + 40},${TRACK - 84}`, badge("s"))}`,
};
const pastTrain = train(
	{
		did: { colour: PURPLE, says: { 1: "didn’t", 2: "Did" } },
		they: { colour: BLUE, says: { 0: "They", 1: "They", 2: "they" } },
		take: { colour: RED, says: { 0: "took", 1: "take", 2: "take" } },
		taxi: { colour: BROWN, says: { 0: "a taxi.", 1: "a taxi.", 2: "a taxi?" } },
	},
	["they take taxi", "they did take taxi", "did they take taxi"],
);
const taxi = `<path d="M-84-14C-88-42-70-48-52-50L-36-78H26L52-50C78-48 88-40 86-14Z" fill="#1f2430"/><path d="M-30-70H-8V-50H-42ZM0-70H22L38-50H0Z" fill="#d5ecf3"/><path d="M-22-92H18V-78H-22Z" fill="#ffcf3f"/><g fill="#5b6478"><circle cx="-48" cy="-12" r="16"/><circle cx="50" cy="-12" r="16"/></g>`;
export const pastJumps: Picture = {
	label:
		"Bahnhof mit Satz-Zug: eine goldene Sanduhr sitzt auf took und springt bei didn’t und Did auf das Hilfsverb; took wird wieder take",
	art: `${station}${when("0", at(580, 246, taxi, 1.1))}${when("1", `${at(580, 246, taxi, 1.1)}<path d="M480 150L680 250M680 150L480 250" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>`)}${when("2", `${at(580, 246, taxi, 1.1)}${at(706, 140, text("?", 110, RED))}`)}${stand("megan", 180)}${stand("helen", 290)}${pastTrain.art}
	${move([0, 1, 2].map((look) => `${look}:${Math.round(pastTrain.x(look === 0 ? "take" : "did", look))},${TRACK - 84}`).join(" "), `<g class="breathe"><circle r="36" fill="#ffcf3f" stroke="#8a5200" stroke-width="4"/><path d="M-14-20H14L3 0 14 20H-14L-3 0Z" fill="#fff" stroke="#5a3a00" stroke-width="5" stroke-linejoin="round"/><path d="M-9 18H9L2 6H-2Z" fill="#8a5200"/></g>`)}`,
};

/* ---------- live from the schoolyard ---------- */
export const YARD = {
	callum: [106, 214],
	zara: [400, 232],
	evans: [650, 214],
	owen: [262, 214],
} as const;
const doing = (id: keyof typeof YARD, value: string, x: number, y: number): string =>
	when(id, label(x, y, value), "drop-in");
export const yard: Picture = {
	label:
		"Schulhof in der Pause: Callum spielt Tischtennis, Owen läuft, Zara sitzt auf der Bank und isst einen Apfel, Mr Evans schreibt an eine Tafel",
	art: `${outdoor("#a9dbef", "#f4f8e2", "#b5d79c", "#c9c2b4")}${at(470, 64, cloud())}
	${at(106, 376, figure("callum", { mood: "happy", uniform: true, right: [50, -104, 64, -124], holds: `<ellipse cx="72" cy="-138" rx="15" ry="19" fill="${RED}"/>` }), 0.96)}<g class="bounce"><circle cx="196" cy="222" r="8" fill="#fff" stroke="#8b97a5" stroke-width="2"/></g>
	<g class="quiver">${at(262, 366, figure("owen", { mood: "sing", uniform: true, left: [-50, -112, -30, -140], right: [50, -92, 34, -72] }), 0.94)}</g><path d="M190 290H216M182 318H212" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
	<path d="M316 330H486V342H316ZM330 342V384M472 342V384" fill="#a8703a" stroke="#a8703a" stroke-width="8"/>${at(400, 384, figure("zara", { mood: "happy", uniform: true, seated: true, right: [38, -96, 20, -124], holds: `<circle cx="18" cy="-128" r="11" fill="#d2423a"/>` }), 0.96)}
	${at(716, 212, board(150, 150), 1)}<path d="M664 170H756M664 200H730" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M660 290V384M772 290V384" stroke="#7a4d2c" stroke-width="9"/>${at(600, 384, figure("evans", { mood: "happy", right: [46, -128, 70, -164] }), 0.98)}
	${doing("callum", "is playing", 128, 104)}${doing("owen", "is running", 270, 44)}${doing("zara", "is sitting", 414, 118)}${doing("evans", "is writing", 640, 60)}`,
};

/* ---------- usually and right now ---------- */
const week = (marks: number[], colour: string): string =>
	`<rect x="-150" y="-66" width="300" height="132" rx="12" fill="#fff" stroke="#8b93a3" stroke-width="4"/><path d="M-150-66H150V-34H-150Z" fill="${colour}"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${-138 + i * 57}" y="-20" width="48" height="66" rx="6" fill="${marks.includes(i) ? colour : "#e8ebf0"}"/>${marks.includes(i) ? `<path d="M${-126 + i * 57} 14l9 11 16-24" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : ""}`).join("")}`;
const eye = `<path d="M-80 0Q0-76 80 0 0 76-80 0Z" fill="#fff" stroke="${INK}" stroke-width="7"/><circle r="28" fill="${RED}"/><circle r="13" fill="${INK}"/><circle cx="8" cy="-9" r="6" fill="#fff"/>`;
const flute = `<path d="M-4-124L78-140" stroke="#aeb9c6" stroke-width="10" stroke-linecap="round"/><path d="M26-130L70-138" stroke="#6d7a89" stroke-width="4" stroke-dasharray="3 9"/>`;
const notes = `<g class="drift" fill="${PURPLE}"><path d="M0 0v-56l30-9v54" fill="none" stroke="${PURPLE}" stroke-width="7"/><ellipse cx="-8" cy="2" rx="12" ry="8"/><ellipse cx="22" cy="-9" rx="12" ry="8"/></g>`;
export const nowOrOften: Picture = {
	label:
		"Links ein Kind, rechts ein Wochenplan für das, was regelmäßig passiert, oder ein Auge für das, was gerade passiert; darunter das Verb",
	art: `<rect width="800" height="400" fill="#efe6f5"/><path d="M0 330H800V400H0Z" fill="#cdbbe0"/>
	${when("0", `${at(220, 384, figure("owen", { mood: "happy", uniform: true }), 1.3)}${at(500, 130, week([0, 1, 2, 3, 4], BLUE), 0.8)}${at(712, 130, eye, 0.86)}${label(560, 290, "often or now?", "#fffdf6", INK, 50)}`)}
	${when("1", `${at(220, 384, figure("owen", { mood: "happy", uniform: true }), 1.3)}${at(560, 130, week([0, 1, 2, 3, 4], BLUE), 1.1)}${label(560, 280, "usually wears", BLUE, "#fff", 54)}`, "drop-in")}
	${when("2", `${at(220, 384, figure("owen", { mood: "happy", right: [46, -140, 52, -188] }), 1.3)}${at(560, 120, eye, 1.2)}${label(560, 280, "is wearing", RED, "#fff", 54)}`, "drop-in")}
	${when("3", `${at(220, 384, figure("zara", { mood: "happy", uniform: true }), 1.3)}${at(560, 130, week([1, 3], BLUE), 1.1)}${label(560, 280, "practises", BLUE, "#fff", 54)}`, "drop-in")}
	${when("4", `${at(220, 384, figure("zara", { mood: "sing", uniform: true, left: [-26, -100, 26, -128], right: [46, -106, 62, -134], holds: flute }), 1.3)}${at(380, 130, notes)}${at(600, 120, eye, 1.2)}${label(560, 280, "is playing", RED, "#fff", 54)}`, "drop-in")}`,
};

/* ---------- the museum trip ---------- */
const dino = `<g fill="none" stroke="#f4ecd6" stroke-linecap="round"><path d="M-190-40Q-120-70-60-118T70-120 170-210" stroke-width="15"/><path d="M-40-118Q-44-60-30-46M-10-124Q-16-62 0-46M20-126Q14-64 30-50M50-124Q50-74 60-62" stroke-width="8"/><path d="M-60-114L-84-56-62 0M64-112L84-58 66 0" stroke-width="14"/></g><path d="M150-232C170-258 236-248 244-222L238-206 176-196C156-198 144-214 150-232Z" fill="#f4ecd6"/><circle cx="188" cy="-226" r="7" fill="#4a4456"/><path d="M190-204L232-212" stroke="#4a4456" stroke-width="5" stroke-dasharray="7 6"/>`;
const coach = `<path d="M-150-122H118C144-122 154-98 154-70V-18H-150Z" fill="#2f8a8c"/><path d="M-138-108H-88V-68H-138ZM-78-108H-28V-68H-78ZM-18-108H32V-68H-18ZM42-108H92V-68H42ZM102-108H118C134-106 142-88 144-68H102Z" fill="#d5ecf3"/><g fill="#23232c"><circle cx="-94" cy="-16" r="21"/><circle cx="92" cy="-16" r="21"/></g>`;
const caption = (looks: string, value: string): string =>
	when(looks, `<rect x="0" y="322" width="800" height="78" fill="#fffdf6"/>${at(400, 362, text(value, 50, INK))}`, "drop-in");
export const museum: Picture = {
	label:
		"Ausflug ins Museum letzten Donnerstag: kaltes Wetter, der Bus hält, riesiges Dinosaurierskelett, Callum trägt den schweren Rucksack",
	art: `${when("0 1", `${outdoor("#a9bccb", "#e4ebee", "#a9b8a0", "#b9b4ac")}<g class="drift">${at(190, 80, cloud("#8d9aa8"), 1.3)}</g>${rain}${at(330, 316, figure("maya", { mood: "worried", left: [-44, -98, -14, -100], right: [44, -98, 14, -100] }))}${at(480, 316, figure("owen", { mood: "worried", left: [-44, -98, -14, -100], right: [44, -98, 14, -100] }))}`)}
	${when("2", `${outdoor("#a9d5ec", "#f4f8e2", "#b5c9a5", "#b9b4ac")}<path d="M520 316V120H790V316Z" fill="#e6dcc6"/><path d="M506 122L655 44 804 122Z" fill="#c9b99a"/><path d="M548 316V150H568V316ZM612 316V150H632V316ZM678 316V150H698V316ZM742 316V150H762V316Z" fill="#fffaf0"/>${at(270, 312, coach, 1.25)}`, "drop-in")}
	${when("3", `<rect width="800" height="330" fill="#4a4456"/><path d="M0 290H800V330H0Z" fill="#6a6076"/>${at(420, 292, dino, 1.14)}${at(120, 316, figure("maya", { mood: "sing", right: [46, -140, 60, -180] }), 0.7)}`, "drop-in")}
	${when("4", `${outdoor("#a9d5ec", "#f4f8e2", "#b5c9a5", "#b9b4ac")}${at(300, 316, figure("maya", { mood: "happy" }))}<path d="M446 146h84c14 0 20 12 20 26v86c0 12-8 20-20 20h-84Z" fill="#c9372c"/><path d="M500 200h40v44h-40Z" fill="#9c261d"/>${at(440, 316, figure("callum", { mood: "worried", right: [30, -104, 24, -128] }))}`, "drop-in")}
	${caption("0", "Last Thursday …")}${caption("1", "The weather was cold.")}${caption("2", "The bus stopped.")}${caption("3", "The dinosaurs were huge!")}${caption("4", "Callum carried the bag.")}`,
};

/* ---------- the climbing wall ---------- */
const holds = [[90, 60], [180, 110], [120, 180], [230, 220], [300, 70], [360, 160], [320, 260], [180, 290], [430, 90], [440, 220], [80, 250]]
	.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="12" fill="${["#e2574c", "#f2b632", "#4d86b8", "#7ec46a"][i % 4]}"/>`)
	.join("");
const helmet = `<path d="M-34 0C-36-44 36-44 34 0Z" fill="#f2b632"/><path d="M-38-2H38V8H-38Z" fill="#c98a1a"/><path d="M-10-32V-2M10-32V-2" stroke="#c98a1a" stroke-width="5"/>`;
const rope = (x: number, y: number): string => `<path d="M${x} 0V${y}" stroke="#7a3a10" stroke-width="6"/>`;
export const climbing: Picture = {
	label:
		"Kletterhalle in Cardiff: Megan klettert nach oben, darf nicht allein klettern, bittet um einen Helm und muss ihn tragen",
	art: `<rect width="800" height="400" fill="#e5e0ea"/><path d="M0 0H490V340H0Z" fill="#8b93a8"/><path d="M160 0L210 340M330 0L300 340" stroke="#7a8298" stroke-width="5"/>${holds}<path d="M0 340H800V400H0Z" fill="#5b7fa6"/>
	${when("0", `${at(600, 392, figure("megan", { mood: "think" }), 1.05)}${at(720, 392, figure("evans", { mood: "happy" }), 1.05)}`)}
	${when("1", `${rope(270, 90)}<g class="breathe">${at(270, 262, figure("megan", { mood: "sing", left: [-42, -152, -60, -196], right: [42, -160, 40, -204] }))}</g>${at(270, 72, helmet, 0.9)}${at(620, 392, figure("evans", { mood: "happy" }), 1.05)}<path d="M270 0H560V270" fill="none" stroke="#7a3a10" stroke-width="6"/>${speech(622, 80, "I can climb!", -260, 40)}`, "drop-in")}
	${when("2", `${at(400, 392, figure("megan", { mood: "worried", left: [-50, -128, -84, -160] }), 1.05)}<circle cx="250" cy="180" r="74" fill="none" stroke="${RED}" stroke-width="18"/><path d="M198 128L302 232" stroke="${RED}" stroke-width="18"/>${at(690, 392, figure("evans", { mood: "happy", left: [-54, -122, -86, -148] }), 1.05)}${speech(530, 80, "You can’t climb alone.", 140, 84)}`, "drop-in")}
	${when("3", `${at(420, 392, figure("megan", { mood: "happy", right: [54, -110, 84, -118] }), 1.05)}${at(640, 392, figure("evans", { mood: "happy", left: [-54, -110, -84, -118] }), 1.05)}${at(530, 262, helmet, 1.1)}${speech(470, 80, "May I have a helmet?", -46, 90)}`, "drop-in")}
	${when("4", `${at(440, 392, figure("megan", { mood: "happy" }), 1.05)}${at(440, 214, helmet, 1.12)}${at(660, 392, figure("evans", { mood: "happy", right: [46, -130, 50, -170] }), 1.05)}${speech(480, 80, "You must wear a helmet!", 160, 90)}`, "drop-in")}`,
};

/* ---------- building a question ---------- */
const askTrain = train(
	{
		where: { colour: TEAL, says: { 1: "Where", 2: "Where", 3: "Where", 4: "Where" } },
		does: { colour: PURPLE, says: { 2: "does", 3: "does", 4: "does" } },
		callum: { colour: BLUE, says: { 0: "Callum", 3: "Callum", 4: "Callum" } },
		live: { colour: RED, says: { 0: "lives …", 4: "live?" } },
	},
	["callum live", "where", "where does", "where does callum", "where does callum live"],
);
export const askTheWay: Picture = {
	label:
		"Bahnhof mit Satz-Zug: Fragewort, Hilfsverb, Person und Verb hängen sich nacheinander an die Lok; zuletzt fährt der Fragezug los",
	art: `${station}${stand("leo", 190, { right: [46, -108, 66, -126] })}${at(600, 246, figure("callum", { mood: "happy" }), 0.86)}${when("0 1 2 3", at(300, 122, text("?", 100, "#8b97a5")))}${when("4", `${at(300, 122, text("?", 120, RED))}${speech(470, 44, "In Edinburgh!", 106, 44)}`, "drop-in")}${light("4", "0 1 2 3")}${askTrain.art}`,
};

/* ---------- a robot that obeys ---------- */
const robot = (left: string, right: string, eyes = "#ffe27a"): string =>
	`<path d="M0-196V-222" stroke="#54606f" stroke-width="7"/><circle cy="-228" r="10" fill="${RED}"/><path d="${left}${right}" fill="none" stroke="#54606f" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><rect x="-54" y="-196" width="108" height="74" rx="16" fill="#8fb6c9"/><circle cx="-22" cy="-162" r="13" fill="${eyes}"/><circle cx="22" cy="-162" r="13" fill="${eyes}"/><path d="M-20-138H20" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="-44" y="-116" width="88" height="78" rx="12" fill="#5f8fae"/><circle cx="-24" cy="-18" r="20" fill="#33415c"/><circle cx="24" cy="-18" r="20" fill="#33415c"/>`;
export const commands: Picture = {
	label:
		"Ein Roboter im Labor führt englische Befehle aus: Kiste öffnen, den roten Knopf nicht drücken, leise sein, gemeinsam tanzen",
	art: `${indoor("#e3ecef", "#9fb0b8", "#7d9098")}${at(640, 100, pane(130, 100))}
	${when("0", `${at(380, 384, robot("M-46-100L-84-70L-80-40", "M46-100L84-70L80-40", "#8b97a5"))}${at(570, 384, box(130, 90))}${at(140, 384, figure("zara", { mood: "happy", uniform: true }))}`)}
	${when("1", `${at(420, 384, robot("M-46-100L-84-70L-80-40", "M46-100L96-110L126-96"))}${at(600, 384, `<path d="M-65-90H65V0H-65Z" fill="#c98f5a"/><path d="M-65-90L-104-128 14-140 65-90Z" fill="#a8703a"/>`)}<g class="shine">${at(604, 250, star(30))}${at(660, 220, star(20))}</g>${at(140, 384, figure("zara", { mood: "sing", uniform: true, right: [54, -112, 84, -124] }))}${speech(260, 70, "Open the box!", -90, 100)}`, "drop-in")}
	${when("2", `${at(420, 384, robot("M-46-100L-90-120L-110-150", "M46-100L70-130L66-166"))}${at(640, 384, table(150, "#d9a066", 110))}${at(640, 274, `<path d="M-44-20H44V0H-44Z" fill="#54606f"/><path d="M-26-20C-26-52 26-52 26-20Z" fill="#e2372c"/>`)}${at(140, 384, figure("zara", { mood: "worried", uniform: true, right: [54, -122, 84, -150] }))}${speech(270, 70, "Don’t press it!", -90, 100)}`, "drop-in")}
	${when("3", `${at(420, 384, robot("M-46-100L-84-70L-80-40", "M46-100L60-126L12-128", "#9fe0ff"))}${at(140, 384, figure("zara", { mood: "happy", uniform: true, right: [40, -120, 8, -132] }))}${speech(290, 70, "Be quiet, please!", -100, 100)}${at(620, 384, figure("owen", { mood: "happy", uniform: true, seated: true }))}`, "drop-in")}
	${when("4", `<g class="sway">${at(420, 384, robot("M-46-100L-96-140L-90-186", "M46-100L96-140L90-186", "#ffb3d1"))}</g><g class="bounce">${at(150, 384, figure("zara", { mood: "sing", uniform: true, left: [-46, -140, -52, -186], right: [46, -140, 52, -186] }))}</g><g class="bounce">${at(640, 384, figure("owen", { mood: "sing", uniform: true, left: [-46, -140, -52, -186], right: [46, -140, 52, -186] }))}</g>${at(300, 200, notes)}${at(546, 180, notes)}${speech(300, 70, "Let’s dance!", -100, 60)}`, "drop-in")}`,
};

/* ---------- the order of words ---------- */
const orderTrain = train(
	{
		today: { colour: GREEN, says: { 0: "Today", 1: "Today", 2: "today." } },
		i: { colour: BLUE, says: { 0: "I", 1: "I", 2: "I" } },
		play: { colour: RED, says: { 0: "play", 1: "play", 2: "play" } },
		golf: { colour: BROWN, says: { 0: "golf", 1: "golf", 2: "golf" } },
		york: { colour: PURPLE, says: { 0: "in York.", 1: "in York.", 2: "in York" } },
	},
	["today play i golf york", "today i play golf york", "i play golf york today"],
);
export const wordOrder: Picture = {
	label:
		"Bahnhof mit Satz-Zug: zuerst steht das Verb wie im Deutschen vor der Person und das Signal ist rot; dann tauschen die Waggons und es wird grün",
	art: `${station}${stand("leo", 220, { right: [46, -100, 40, -60], holds: '<path d="M40-62L74 0H88" fill="none" stroke="#54606f" stroke-width="7" stroke-linecap="round"/>' })}<circle cx="308" cy="240" r="8" fill="#fff"/><path d="M620 236V130" stroke="#5a4632" stroke-width="6"/><path d="M620 130L676 150 620 170Z" fill="${RED}"/><ellipse cx="620" cy="240" rx="24" ry="6" fill="${INK}"/>${light("1 2", "0")}${orderTrain.art}`,
};

/* ---------- mouths and sounds ---------- */
const face = (mouth: string): string =>
	`<path d="M60 0H400V210C400 340 320 400 230 400S60 340 60 210Z" fill="#f2c8a2"/><path d="M212 90Q196 140 214 150H246" fill="none" stroke="#d49a6e" stroke-width="8" stroke-linecap="round"/><circle cx="96" cy="190" r="26" fill="#eda98a" opacity=".6"/><circle cx="364" cy="190" r="26" fill="#eda98a" opacity=".6"/>${at(230, 260, mouth)}`;
const openMouth = (inside: string): string =>
	`<path d="M-92 0Q-46-54 0-38 46-54 92 0 46 62 0 62-46 62-92 0Z" fill="#c4505c"/><path d="M-72 0Q-36-32 0-24 36-32 72 0 36 40 0 40-36 40-72 0Z" fill="#5a1f2c"/>${inside}`;
const teeth = `<path d="M-52-16Q0-32 52-16L46 4H-46Z" fill="#fff"/><path d="M-30-22V4M-10-26V4M10-26V4M30-22V4" stroke="#d5d9e0" stroke-width="3"/>`;
const lower = `<path d="M-42 24H42L36 38H-36Z" fill="#fff"/>`;
const tongue = `<path d="M-32 34C-36 4-20-2 0-2S36 4 32 34C28 52-28 52-32 34Z" fill="#ef8a94"/><path d="M0 4V34" stroke="#d3626f" stroke-width="4"/>`;
const sound = (looks: string, mouth: string, sign: string, words: string, extra: string, colour: string): string =>
	when(looks, `${face(mouth)}${extra}${at(600, 116, text(sign, 120, colour))}${at(600, 256, text(words, 62, INK))}`, "drop-in");
const air = `<g class="drift" fill="none" stroke="#7fb4d6" stroke-width="8" stroke-linecap="round"><path d="M268 330q18-10 36 0t36 0M262 360q18-10 36 0t36 0"/></g>`;
const buzz = `<g class="quiver" fill="none" stroke="#e2762c" stroke-width="8" stroke-linecap="round"><path d="M130 366l12-18 12 18 12-18 12 18M282 366l12-18 12 18 12-18 12 18"/></g>`;
export const mouths: Picture = {
	label:
		"Großer Mund zeigt, wie ein Laut entsteht: Zunge zwischen den Zähnen beim th, runde Lippen beim w, Zähne auf der Unterlippe beim v",
	art: `<rect width="800" height="400" fill="#e3eef4"/>
	${sound("0", `<path d="M-60 0Q0 34 60 0" fill="none" stroke="#c4505c" stroke-width="16" stroke-linecap="round"/>`, "th w v", "Say it!", "", "#5b6478")}
	${sound("1", openMouth(`${teeth}${lower}${tongue}`), "/θ/", "think", air, BLUE)}
	${sound("2", openMouth(`${teeth}${lower}${tongue}`), "/ð/", "this", buzz, "#a14a1c")}
	${sound("3", `<ellipse rx="46" ry="44" fill="#c4505c"/><ellipse rx="20" ry="19" fill="#5a1f2c"/><path d="M-66-40Q-80 0-66 40M66-40Q80 0 66 40" fill="none" stroke="#d49a6e" stroke-width="6" stroke-linecap="round"/>`, "/w/", "water", buzz, GREEN)}
	${sound("4", `<path d="M-84-12Q-42-52 0-38 42-52 84-12L70 4H-70Z" fill="#c4505c"/><path d="M-56-14Q0-26 56-14L50 12H-50Z" fill="#fff"/><path d="M-30-18V12M-10-21V12M10-21V12M30-18V12" stroke="#d5d9e0" stroke-width="3"/><path d="M-74 10Q0-2 74 10 44 46 0 46T-74 10Z" fill="#d9626e"/>`, "/v/", "very", buzz, PURPLE)}`,
};
