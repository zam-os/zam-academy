// Pictures of the third site, the Circus Maximus: verbs and their persons,
// and the race track that serves as a line of time.
import { PERSONS, split, TENSES, type Verb, VERBS } from "../forms";
import type { Pose } from "../people";
import { INK, RED, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, dog, envelope, moon, night, star, table, text, thought } from "./props";
import {
	type CaseColour,
	chain,
	column,
	horse,
	joint,
	person,
	pop,
	rome,
	sign,
	slab,
	square,
	villa,
} from "./rome";

/* ---------- six persons call ---------- */
const CALLS = ["ich rufe", "du rufst", "er ruft", "wir rufen", "ihr ruft", "sie rufen"];
const VOC = ["ō", "ās", "at", "āmus", "ātis", "ant"];
const shout: Pose = {
	mood: "sing",
	left: [-40, -130, -12, -138],
	right: [40, -130, 12, -138],
};
const pair = (looks: string, x: number): string =>
	when(looks, `<ellipse cx="${x}" cy="384" rx="86" ry="15" fill="${RED}" opacity=".5"/>`);
export const callers: Picture = {
	label:
		"Drei Paare auf einem Platz: links Marcus und Iulia als Sprecher, in der Mitte Lucia und Claudia als Angesprochene, rechts Quintus und Syrus; wer ruft, steht im roten Kreis und hat die Hände am Mund",
	art: `${square()}${pair("1 4", 150)}${pair("2 5", 410)}${pair("3 6", 660)}
	${when("4", person("iulia", 210, 386, 1, shout))}${when("!4", person("marcus", 150, 386, 1.1, { glance: 4 }))}${when("1", person("marcus", 150, 386, 1.1, shout))}${when("4", person("marcus", 108, 386, 1.1, shout))}
	${when("5", person("femina", 466, 386, 1.02, shout))}${when("0 1 3 4 6", person("lucia", 410, 386, 1.05, { glance: -4 }))}${when("2", person("lucia", 410, 386, 1.05, shout))}${when("5", person("lucia", 362, 386, 1.05, shout))}
	${when("6", person("servus", 716, 386, 1.02, shout))}${when("0 1 2 4 5", person("quintus", 660, 386, 1.05, { glance: -4 }))}${when("3", person("quintus", 660, 386, 1.05, shout))}${when("6", person("quintus", 612, 386, 1.05, shout))}
	${joint(270, 56, "voc", VOC.map((ending, i): [string, string, CaseColour] => [String(i + 1), ending, "verb"]), 60)}${CALLS.map((value, i) => when(String(i + 1), at(640, 56, sign([value], 44)))).join("")}${when("0", at(640, 56, sign(["rufen"], 44)))}`,
};

/* ---------- the race track of time ---------- */
const cart = `${at(74, 0, horse(), 0.72)}<path d="M20-46L112-62" stroke="#5c4632" stroke-width="5"/><path d="M-46-26H20V-66C4-60-22-58-46-72Z" fill="#b8332a" stroke="#c9a24a" stroke-width="4"/>${at(-16, -26, person("quintus", 0, 0, 0.56, { right: [44, -100, 76, -92], left: [-30, -100, 60, -86] }))}<path d="M-46-26H20V-52H-46Z" fill="#b8332a"/><circle cx="-12" cy="-18" r="20" fill="none" stroke="#5c3a1c" stroke-width="7"/><path d="M-32-18H8M-12-38V2" stroke="#5c3a1c" stroke-width="4"/>`;
/** Where a tense stands on the track, in the order of TENSES. */
const PLACE = [385, 210, 640, 210, 90, 520];
const track = `<path d="M0 262H800V400H0Z" fill="#e3bd80"/><path d="M0 262H800" stroke="#f7efdc" stroke-width="12"/><path d="M0 392H800" stroke="#f7efdc" stroke-width="10"/><path d="M400 268V392" stroke="#fffdf5" stroke-width="7" stroke-dasharray="13 9"/>`;
const stands = `<rect width="800" height="262" fill="#a9d8ec"/><path d="M0 262V190C160 160 640 160 800 190V262Z" fill="#d9b98a"/>${Array.from({ length: 44 }, (_, i) => `<circle cx="${10 + i * 18.4}" cy="${214 + (i % 3) * 14}" r="6" fill="${["#b8332a", "#fffdf5", "#2f6fa8", "#e0a13a", "#5f8d3f"][i % 5]}"/>`).join("")}`;
/** Verb, person and tense: the look is "v0 p1 t2" or shorter. */
export function verbMachine(
	label: string,
	verbs: Verb[],
	tenses: number[],
): Picture {
	const several = tenses.length > 1;
	return {
		label,
		art: `${stands}${track}${verbs
			.map((verb, v) =>
				tenses
					.map((tense, t) => {
						const parts = PERSONS.map((_, p) => split(verb, tense, p));
						const stem = parts[0][0];
						return when(
							several ? `v${v}+t${t}` : `v${v}`,
							joint(400, 122, stem, parts.map(([, ending], p): [string, string, CaseColour] => [`p${p}`, ending, "verb"]), 78),
						);
					})
					.join(""),
			)
			.join("")}${PERSONS.map((name, p) => when(`p${p}`, at(210, 24, text(name, 40, INK)))).join("")}
		<g class="move" data-at="${several ? tenses.map((tense, t) => `t${t}:${PLACE[tense]},372,0.9`).join(" ") : `p0:${PLACE[tenses[0]]},372,0.9`}">${cart}</g>${tenses.map((tense, t) => (several ? when(`t${t}`, at(590, 24, text(TENSES[tense], 40, RED))) : at(590, 24, text(TENSES[tense], 40, RED)))).join("")}`,
	};
}
const V = VERBS;
export const presentMachine = verbMachine(
	"Rennbahn mit Verbmaschine im Präsens: Am Wortstein rastet die Personalendung ein, der Wagen steht auf der Linie „jetzt“",
	[V.vocare, V.videre, V.audire, V.mittere, V.capere],
	[0],
);
export const threeTimes = verbMachine(
	"Rennbahn mit Verbmaschine: Der Wagen steht links im Imperfekt, auf der Linie im Präsens oder rechts im Futur I",
	[V.vocare, V.mittere, V.audire],
	[1, 0, 2],
);
export const perfectMachine = verbMachine(
	"Rennbahn mit Verbmaschine im Perfekt: Am Perfektstamm rasten die Endungen ein, der Wagen ist schon an der Linie vorbei",
	[V.vocare, V.videre, V.mittere, V.audire],
	[3],
);
export const lateTimes = verbMachine(
	"Rennbahn mit Verbmaschine am Perfektstamm: Plusquamperfekt ganz links, Perfekt links, Futur II rechts der Linie",
	[V.vocare, V.videre, V.mittere],
	[4, 3, 5],
);
const day = (x: number, value: string): string => at(x, 232, sign([value], 36));
export const track3: Picture = {
	label:
		"Rennbahn als Zeitstrahl: Der Wagen fährt von gestern über die Linie heute nach morgen; darüber wechselt die Endung von vocā-bat zu voc-at und vocā-bit",
	art: `${stands}${track}${day(120, "gestern")}${day(400, "heute")}${day(680, "morgen")}
	${when("0", joint(410, 116, "vocā", [["", "bat", "verb"]], 84))}${when("1", joint(410, 116, "voc", [["", "at", "verb"]], 84))}${when("2", joint(410, 116, "vocā", [["", "bit", "verb"]], 84))}
	${when("0", at(400, 24, text("er rief", 40)))}${when("1", at(400, 24, text("er ruft", 40)))}${when("2", at(400, 24, text("er wird rufen", 40)))}
	<g class="move" data-at="0:120,384 1:390,384 2:630,384">${cart}</g>`,
};

/* ---------- wanting and being able to ---------- */
const cake = `<path d="M-34 0H34V-24H-34Z" fill="#d99a4e"/><path d="M-34-24Q0-40 34-24V-14Q17-6 0-14T-34-14Z" fill="#f6d37a"/><circle cy="-36" r="6" fill="#b8332a"/>`;
const apple = `<path d="M0-30C-20-38-26-14-16-2-10 4-4 0 0 0 4 0 10 4 16-2 26-14 20-38 0-30Z" fill="#c33d32"/><path d="M0-30Q0-38 7-42" stroke="#5c4632" stroke-width="4" stroke-linecap="round" fill="none"/>`;
const stool = `<path d="M-34 0L-28-56M34 0L28-56" stroke="#6f4a2e" stroke-width="10" stroke-linecap="round"/><rect x="-42" y="-66" width="84" height="14" rx="5" fill="#a86f43"/>`;
export const wishing: Picture = {
	label:
		"Marcus und ein Honigkuchen auf einem hohen Brett: Er wünscht ihn sich, reicht nicht hinauf, holt ihn mit einem Hocker und nimmt zuletzt lieber einen Apfel",
	art: `${villa("#3f7f7a", "#e9dfb8")}<path d="M560 112H790V126H560Z" fill="#6f4a2e"/><path d="M590 126V146M760 126V146" stroke="#6f4a2e" stroke-width="8"/>
	${at(250, 388, table(170, "#a86f43", 74))}${when("!4", at(250, 314, apple, 1.2))}${when("0 1 2 4", at(670, 112, cake, 1.2))}
	${when("0", person("marcus", 480, 390, 1.1, { glance: 4 }))}
	${when("1", `${person("marcus", 480, 390, 1.1, { mood: "think", glance: 4 })}${at(330, 150, thought(150, 100, 90, 60, at(0, 18, cake, 1.1)))}`)}
	${when("2", person("marcus", 640, 390, 1.1, { mood: "worried", glance: 2, right: [40, -160, 30, -204] }))}
	${when("3", `${at(640, 390, stool)}${person("marcus", 640, 326, 1.1, { mood: "sing", left: [-44, -110, -26, -118], right: [44, -110, 26, -118], holds: at(0, -106, cake, 0.9) })}`)}
	${when("4", person("marcus", 390, 390, 1.1, { mood: "sing", left: [-46, -110, -58, -138], holds: at(-62, -138, apple, 1.1) }))}
	${["Volō.", "Nōn possum.", "Possum!", "Mālō mālum."].map((value, i) => pop(String(i + 1), at(300, 42, sign([value], 48, "#fffdf6", RED)))).join("")}`,
};

/* ---------- the forge of the perfect tense ---------- */
const hammer = `<path d="M0 0L-10-96" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><rect x="-44" y="-122" width="66" height="32" rx="5" fill="#8f96a3"/>`;
const forged = (i: number, from: string, name: string, parts: [string, string?][]): string =>
	pop(String(i), `${at(208, 92, slab(from, "#f7ecd6", INK, 50))}${arrow(330, 92, 388, 92, INK, 10)}${at(580, 92, chain(parts, 58))}${at(560, 208, sign([name], 42, "#fffdf6", RED))}`);
export const forge: Picture = {
	label:
		"Werkstatt mit Amboss: Links liegt die Präsensform, rechts kommt die Perfektform heraus; das rote Stück zeigt, was sich geändert hat",
	art: `<rect width="800" height="400" fill="#d9c19a"/><path d="M0 330H800V400H0Z" fill="#a88356"/><path d="M0 330H800" stroke="#7d5638" stroke-width="7"/><path d="M640 330V250C640 220 780 220 780 250V330Z" fill="#7a4d3a"/><g class="flicker"><path d="M710 262C740 286 738 306 724 326H696C682 306 688 292 698 284 700 294 706 290 710 262Z" fill="#f08a2c"/></g>
	<path d="M330 330H450L432 300H468V276H300C300 296 322 302 346 304Z" fill="#54606f"/>${person("servus", 220, 392, 1.1, { glance: 4, right: [52, -120, 84, -116], holds: at(84, -112, hammer, 0.8, 50) })}
	${forged(1, "vocō", "mit v", [["vocā"], ["v", RED], ["ī"]])}${forged(2, "moneō", "mit u", [["mon"], ["u", RED], ["ī"]])}${forged(3, "scrībō", "mit s", [["scrīp"], ["s", RED], ["ī"]])}${forged(4, "veniō", "langer Vokal", [["v"], ["ē", RED], ["n"], ["ī"]])}${forged(5, "currō", "verdoppelt", [["cu", RED], ["curr"], ["ī"]])}${forged(6, "dēfendō", "unverändert", [["dēfend"], ["ī"]])}`,
};

/* ---------- a letter on its way ---------- */
const MILES = [84, 242, 400, 558, 716];
const stone = `<path d="M-24 0V-58A24 24 0 0 1 24-58V0Z" fill="#cfd3d8" stroke="#9aa3b5" stroke-width="4"/>`;
const sent = (i: number, stem: string, ending: string, german: string): string =>
	when(String(i), `${joint(400, 100, stem, [["", ending, "verb"]], 74)}${at(400, 202, sign([german], 40))}`);
export const letter: Picture = {
	label:
		"Straße mit fünf Meilensteinen: Der Bote mit dem Brief läuft von Stein zu Stein; darüber wechselt die Form von mīserat bis mittet",
	art: `${rome()}<path d="M0 330H800V376H0Z" fill="#e9d5a4"/>${MILES.map((x) => at(x, 334, stone, 0.8)).join("")}${at(400, 312, star(13, RED))}
	<g class="move" data-at="${MILES.map((x, i) => `${i}:${x},394`).join(" ")}">${person("nuntius", 0, 0, 0.78, { mood: "sing", right: [48, -118, 66, -146], left: [-46, -84, -60, -100], holds: at(66, -156, envelope(56)) })}</g>
	${sent(0, "mīs", "erat", "er hatte geschickt")}${sent(1, "mīs", "it", "er hat geschickt")}${sent(2, "mitt", "it", "er schickt")}${sent(3, "mīs", "erit", "er wird geschickt haben")}${sent(4, "mitt", "et", "er wird schicken")}`,
};

/* ---------- a night in the villa ---------- */
const lamp = `<path d="M-20 0C-20-14 14-14 24-6L36-10 24 2H-20Z" fill="#c8694a"/><g class="flicker"><path d="M36-36C46-24 42-14 34-12 26-18 30-26 36-36Z" fill="#ffc94d"/></g>`;
const sleeper = (x: number): string =>
	`${at(x, 372, `<rect x="-86" y="-14" width="172" height="16" rx="6" fill="#8a5a2b"/><g class="breathe"><path d="M-46-14C-40-46 60-46 78-14Z" fill="#7a86cc"/></g><circle cx="-62" cy="-30" r="20" fill="#eec097"/><path d="M-82-32C-80-58-44-56-42-34-54-44-70-44-82-32Z" fill="#5b3320"/><path d="M-68-26q5 4 10 0" class="face-line" stroke-width="2.500"/>`)}`;
const told = (i: number, value: string, colour: string): string =>
	pop(String(i), at(400, 44, sign([value], 44, "#fffdf6", colour)));
export const nightWatch: Picture = {
	label:
		"Nacht vor einer Villa: Erst ist es still und zwei Sklaven schlafen, dann bellt plötzlich der Hund und der Hausherr steht mit einer Lampe auf",
	art: `${night()}${at(700, 70, moon(0, 0, 32))}<path d="M0 340H800V400H0Z" fill="#4a5a45"/><path d="M420 340V190H800V340Z" fill="#8f7f9a"/><path d="M400 192L610 118 820 192Z" fill="#6b3f4a"/><path d="M560 340V236H660V340Z" fill="#2b2436"/>${at(450, 340, column(146, 24))}${at(760, 340, column(146, 24))}
	${when("2 3 4", `${sleeper(110)}${sleeper(300)}`)}${when("2", `${at(180, 280, text("z z z", 40, "#cfd6f5"))}`)}
	${when("3 4", `${at(470, 390, dog({ ears: "up", tail: "long" }), 0.8)}`)}${when("3", `${at(640, 290, text("Hau!", 48, "#ffd95a"))}`, "drop-in")}
	${when("4", `<path d="M560 340V236H660V340Z" fill="#ffd98a"/>${person("pater", 610, 390, 0.98, { mood: "worried", glance: -4, left: [-46, -112, -64, -126], holds: at(-74, -128, lamp) })}`)}
	${told(1, "Nox erat.", TEAL)}${told(2, "Servī dormiēbant.", TEAL)}${told(3, "Subitō canis lātrāvit.", RED)}${told(4, "Dominus surrēxit.", RED)}`,
};
