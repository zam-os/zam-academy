// Pictures of the fourth site, the aqueduct: how a sentence holds together.
import { BLUE, INK, PURPLE, RED, rain, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, cloud, dog, star, sun, table, text } from "./props";
import {
	amphora,
	CASE_COLOUR,
	column,
	cypress,
	horse,
	person,
	pop,
	rome,
	sign,

	slab,
	square,
	stilus,
	tabula,
	villa,
} from "./rome";

/* ---------- four arches, four questions ---------- */
const BAYS = [122, 308, 494, 680];
const bucket = `<path d="M-30-46H30L22 0H-22Z" fill="#a86f43" stroke="#6f4a2e" stroke-width="4"/><path d="M-28-42H28L26-30H-26Z" fill="#59aee0"/><path d="M-28-46C-24-80 24-80 28-46" fill="none" stroke="#54606f" stroke-width="5"/>`;
const aqueductWall = `<path d="M0 84H800V128H0Z" fill="#d8bf8d"/><path d="M0 84H800" stroke="#c0a26a" stroke-width="8"/>${BAYS.map((x) => `<path d="M${x - 93} 128H${x + 93}V400H${x + 76}V206A76 76 0 0 0 ${x - 76} 206V400H${x - 93}Z" fill="#e2cda0"/><path d="M${x - 76} 206A76 76 0 0 1 ${x + 76} 206" fill="none" stroke="#b99f6f" stroke-width="6"/>`).join("")}<path d="M0 128H29V400H0ZM773 128H800V400H773Z" fill="#e2cda0"/>`;
const bay = (n: number, value: string, colour: string, art: string): string =>
	`${when(Array.from({ length: n }, (_, i) => i).join(" "), at(BAYS[n - 1], 316, text("?", 90, "#b99f6f")))}${when(Array.from({ length: 5 - n }, (_, i) => n + i).join(" "), `${art}${at(BAYS[n - 1], 106, slab(value, colour, "#fff", 36))}`, "pop")}`;
export const fourArches: Picture = {
	label:
		"Ein Aquädukt mit vier Bögen: Nacheinander erscheinen darin das Prädikat dat, das Subjekt Quīntus, das Akkusativobjekt aquam und das Dativobjekt equō",
	art: `${rome()}${aqueductWall}
	${bay(1, "dat", CASE_COLOUR.verb, `<path d="M70 300Q122 262 172 300" fill="none" stroke="${RED}" stroke-width="12" stroke-linecap="round"/><path d="M172 300l-28-4M172 300l-6-28" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>${at(122, 366, text("gibt", 44, RED))}`)}
	${bay(2, "Quīntus", CASE_COLOUR.nom, person("quintus", 308, 394, 1, { glance: 4 }))}
	${bay(3, "aquam", CASE_COLOUR.acc, at(494, 392, bucket, 1.5))}
	${bay(4, "equō", CASE_COLOUR.dat, at(684, 390, horse(), 0.82))}`,
};

/* ---------- in the garden, into the garden ---------- */
const garden = `<ellipse cx="560" cy="346" rx="232" ry="50" fill="#8fbf6a"/>${[380, 470, 650, 740].map((x, i) => at(x, 322 - (i % 2) * 6, cypress, 0.8)).join("")}<path d="M336 338V300H372V338M748 338V300H784V338" fill="#e2cda0"/>${[430, 520, 610, 700].map((x, i) => `<g transform="translate(${x} 384)"><path d="M0 0V-18" stroke="#3d7a3f" stroke-width="4"/><circle cy="-22" r="8" fill="${["#c33d32", "#ffc53d", "#c33d32", "#74408f"][i]}"/></g>`).join("")}`;
const way = (d: string, x: number, y: number, dx: number, dy: number): string =>
	`<path d="${d}" fill="none" stroke="${CASE_COLOUR.acc}" stroke-width="13" stroke-linecap="round"/><path d="M${x} ${y}l${dx} ${dy}M${x} ${y}l${dx} ${-dy}" stroke="${CASE_COLOUR.acc}" stroke-width="13" stroke-linecap="round"/>`;
export const gardenGate: Picture = {
	label:
		"Ein Garten mit Zypressen: Marcus spielt im Garten, läuft hinein, kommt heraus oder steht am Tor",
	art: `${rome()}${garden}
	${when("1", `<ellipse cx="560" cy="380" rx="80" ry="16" fill="${TEAL}" opacity=".6"/><circle cx="642" cy="312" r="17" fill="#c33d32"/>${person("marcus", 560, 382, 1.06, { mood: "sing", right: [48, -112, 66, -84], left: [-46, -100, -58, -130] })}`)}
	${when("2", `${person("marcus", 190, 386, 1.06, { mood: "sing", right: [48, -112, 70, -122] })}${way("M260 300C340 210 440 220 508 296", 508, 296, -36, -8)}`)}
	${when("3", `${person("marcus", 190, 386, 1.06, { glance: -4 })}<g transform="translate(720 0) scale(-1 1)">${way("M200 296C280 210 380 220 448 300", 448, 300, -36, -8)}</g>`)}
	${when("4", `${person("marcus", 250, 386, 1.06, { glance: 4, right: [48, -112, 68, -104] })}${way("M90 350H168", 168, 350, -24, 18)}`)}
	${when("0", person("marcus", 190, 386, 1.06, { glance: 4 }))}
	${[["In hortō lūdit.", TEAL], ["In hortum currit.", CASE_COLOUR.acc], ["Ex hortō venit.", TEAL], ["Ad hortum ambulat.", CASE_COLOUR.acc]].map(([value, colour], i) => pop(String(i + 1), at(400, 50, sign([value], 48, "#fffdf6", colour)))).join("")}`,
};

/* ---------- whose, to whom, how long ---------- */
const brown = dog({ fur: "#b87a45", dark: "#8a5530", ears: "down", tail: "long" });
const dial = (hour: number): string =>
	`<path d="M-52 0H52L40-16H-40ZM-12-16H12V-60H-12Z" fill="#cdb98d"/><path d="M-76-60A76 76 0 0 1 76-60Z" fill="#f7efdc" stroke="#b99f6f" stroke-width="5"/><g stroke="#8a5200" stroke-width="4">${[30, 60, 90, 120, 150].map((a) => `<path d="M${60 * Math.cos((a * Math.PI) / 180)} ${-60 - 60 * Math.sin((a * Math.PI) / 180)}L${70 * Math.cos((a * Math.PI) / 180)} ${-60 - 70 * Math.sin((a * Math.PI) / 180)}"/>`).join("")}</g><path d="M0-60L${-56 * Math.cos((hour * Math.PI) / 180)} ${-60 - 56 * Math.sin((hour * Math.PI) / 180)}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
export const dogAndTime: Picture = {
	label:
		"Marcus und sein brauner Hund: erst zeigt ein Namensschild den Besitzer, dann legt Marcus den Arm um den Hund, dann spielen beide, während der Schatten der Sonnenuhr wandert",
	art: `${when("!3", square())}${when("3", rome())}
	${when("0", `${person("marcus", 250, 388, 1.16, { glance: 4 })}${at(480, 388, brown, 1.2)}`)}
	${when("1", `${at(320, 388, brown, 1.5)}<path d="M404 288L530 240" stroke="${CASE_COLOUR.gen}" stroke-width="6"/>${at(640, 232, sign(["Mārcī"], 44, "#fffdf6", CASE_COLOUR.gen))}`)}
	${when("2", `${at(470, 388, brown, 1.2)}${person("marcus", 340, 388, 1.16, { mood: "sing", glance: 4, right: [52, -108, 78, -92] })}<ellipse cx="340" cy="388" rx="66" ry="13" fill="${PURPLE}" opacity=".5"/>`)}
	${when("3", `${sun(660, 86, 36)}${at(660, 390, dial(48))}${at(400, 388, brown, 1.1)}${person("marcus", 220, 388, 1.16, { mood: "sing", right: [48, -126, 62, -164] })}<circle cx="330" cy="180" r="15" fill="#c33d32"/>`)}
	${pop("1", at(400, 48, sign(["Canis Mārcī"], 48, "#fffdf6", CASE_COLOUR.gen)))}${pop("2", at(400, 48, sign(["Mārcō canis est."], 48, "#fffdf6", PURPLE)))}${pop("3", at(340, 48, sign(["Trēs hōrās lūdunt."], 48, "#fffdf6", CASE_COLOUR.acc)))}`,
};

/* ---------- four questions for one case ---------- */
const bone = `<path d="M-30-6C-46-22-54 0-38 2-54 6-44 26-30 10H30C44 26 54 6 38 2 54 0 46-22 30-6Z" fill="#f7efdc" stroke="#cdb98d" stroke-width="3"/>`;
const ask = (value: string): string => at(694, 48, sign([value], 40, "#fffdf6", TEAL));
export const ablative: Picture = {
	label:
		"Vier Szenen zum Ablativ: Lucia schreibt mit dem Griffel, Marcus jubelt vor Freude, Quintus hält den Hund vom Futter fern, Schüler kommen in der ersten Stunde",
	art: `${when("0 1", villa("#3f7f7a", "#e9dfb8"))}${when("2", rome())}${when("3", square())}${when("4", rome("#f6c49a", "#fff1cf"))}
	${when("0", person("lucia", 400, 388, 1.2))}
	${when("1", `${at(470, 390, table(260, "#a86f43", 88))}${person("lucia", 330, 392, 1.12, { glance: 4, right: [50, -108, 82, -118], holds: at(98, -126, stilus, 0.72, -36) })}${at(500, 302, tabula(150, 96, `<path d="M-50-14H34M-50 10H16" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`), 1)}`)}
	${when("2", `${person("marcus", 400, 356, 1.2, { mood: "sing", left: [-44, -128, -58, -176], right: [44, -128, 58, -176] })}<ellipse cx="400" cy="388" rx="56" ry="9" fill="#000" opacity=".18"/>${[[250, 190], [300, 260], [520, 180], [560, 260]].map(([x, y], i) => at(x, y, star(i % 2 ? 16 : 22))).join("")}`)}
	${when("3", `${at(210, 388, brown, 1.1)}${person("quintus", 420, 390, 1.16, { glance: -4, left: [-48, -112, -72, -122] })}${at(610, 370, bone, 1.3)}<path d="M330 212V380" stroke="${TEAL}" stroke-width="9" stroke-dasharray="4 18" stroke-linecap="round"/>`)}
	${when("4", `<circle cx="150" cy="262" r="44" fill="#ffcf4a"/>${at(640, 390, column(190, 30))}${at(740, 390, column(190, 30))}<path d="M600 204H780V184H600Z" fill="#efe3c8"/>${person("quintus", 330, 390, 1.02, { right: [46, -108, 60, -90] })}${person("lucia", 450, 390, 1.02, { mood: "sing", right: [46, -120, 58, -154] })}`)}
	${[["Stilō scrībit.", "Womit?"], ["Gaudiō clāmat.", "Warum?"], ["Canem cibō prohibet.", "Wovon?"], ["Prīmā hōrā veniunt.", "Wann?"]].map(([value, question], i) => pop(String(i + 1), `${at(290, 48, sign([value], 42))}${ask(question)}`)).join("")}`,
};

/* ---------- one walk, many reasons ---------- */
const cloak = (x: number): string =>
	`<path d="M${x - 36} 300C${x - 40} 210 ${x + 40} 210 ${x + 36} 300L${x + 48} 366H${x - 48}Z" fill="#7d8a5a" opacity=".96"/>`;
const strollers = (mood: "sing" | "worried" | "happy"): string =>
	`${person("lucia", 340, 388, 1.08, { mood, glance: 4, right: [44, -100, 56, -76] })}${person("marcus", 460, 388, 1.08, { mood, glance: 4, right: [48, -106, 62, -84] })}`;
export const walk: Picture = {
	label:
		"Lucia und Marcus gehen auf einer Landstraße spazieren: bei Sonne, im Regen mit Umhang, nach dem Essen oder erst, wenn die Freundin kommt",
	art: `${when("0 1 3 4", rome())}${when("2", rome("#8fa0b5", "#cfd8df"))}<path d="M0 352H800V400H0Z" fill="#e9d5a4"/>
	${when("0", strollers("happy"))}${when("1", `${sun(700, 70, 40)}${strollers("sing")}`)}
	${when("2", `${at(200, 130, cloud("#6f7d92"), 1.3)}${at(560, 120, cloud("#7f8da1"), 1.5)}${strollers("worried")}${cloak(340)}${cloak(460)}${rain}`)}
	${when("3", `${at(150, 384, table(190, "#a86f43", 76))}<ellipse cx="150" cy="302" rx="58" ry="12" fill="#c8694a"/><path d="M118 298l26-6M160 300l18-8" stroke="#f7efdc" stroke-width="6" stroke-linecap="round"/>${at(212, 306, amphora(), 0.4)}${strollers("sing")}`)}
	${when("4", `${strollers("happy")}${person("iulia", 690, 388, 1.08, { mood: "sing", glance: -4, left: [-46, -124, -58, -160] })}${arrow(610, 360, 540, 360, CASE_COLOUR.acc, 11)}`)}
	${["quod sōl lūcet.", "quamquam pluit.", "postquam cēnāvimus.", "sī Iūlia venit."].map((value, i) => pop(String(i + 1), at(470, 118, sign([value], 48, "#fffdf6", PURPLE)))).join("")}${at(190, 42, slab("Ambulāmus,", "#f7ecd6", INK, 46))}`,
};

/* ---------- an ear at the door ---------- */
const entrance = `<path d="M430 390V96H730V390Z" fill="#d9b98a"/><path d="M416 98L580 34 744 98Z" fill="#c8694a"/><path d="M500 390V170H660V390Z" fill="#6f4a2e"/>`;
const leaf = `<path d="M512 390V182H576V390ZM584 390V182H648V390Z" fill="#a86f43"/><circle cx="568" cy="288" r="6" fill="#ffc53d"/><circle cx="592" cy="288" r="6" fill="#ffc53d"/>`;
const steps = `<g fill="#5c4632">${[[676, 386], [716, 372], [756, 386]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="7"/>`).join("")}</g>`;
export const atTheDoor: Picture = {
	label:
		"Lucia lauscht an einer Tür: Erst hört sie nur Schritte, dann erscheint Marcus vor dem Haus, dann geht er auf die Tür zu und am Ende steht er in der offenen Tür",
	art: `${rome()}${entrance}${when("0 1 2 3", leaf)}
	${when("0", person("lucia", 250, 390, 1.12, { glance: 4 }))}${when("1 2 3", `${person("lucia", 400, 390, 1.12, { mood: "think", glance: 4, right: [40, -140, 26, -164] })}`)}
	${when("1", `${steps}`)}${when("2", `<circle cx="752" cy="236" r="60" fill="#fff2a8" opacity=".6"/>${person("marcus", 752, 390, 0.94, { glance: -4 })}`)}${when("3", `${person("marcus", 700, 390, 0.94, { mood: "sing", glance: -4, left: [-46, -110, -62, -92] })}${arrow(770, 372, 734, 372, RED, 10)}`)}
	${when("4", `<path d="M500 390V170H660V390Z" fill="#ffe1a0"/>${person("marcus", 580, 390, 1.06, { mood: "sing", left: [-44, -124, -58, -160] })}${person("lucia", 340, 390, 1.12, { mood: "sing", glance: 4, right: [46, -124, 60, -158] })}`)}
	${pop("1 2 3 4", at(106, 44, slab("Audiō", CASE_COLOUR.verb, "#fff", 48)))}${pop("2 3 4", at(330, 44, slab("Mārcum", CASE_COLOUR.acc, "#fff", 48)))}${pop("3", at(594, 44, slab("venīre.", BLUE, "#fff", 48)))}${pop("4", at(604, 44, slab("vēnisse.", BLUE, "#fff", 48)))}`,
};
