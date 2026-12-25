// Living together: quarrels, rules, votes, families, taking part.
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED, speech } from "./ink";
import { at, type Picture, when } from "./picture";
import { board, chair, clock, cross, indoor, outdoor, table, text, tick, tree } from "./props";

const person = (who: Who, x: number, y: number, scale = 1, pose: Pose = {}): string =>
	at(x, y, figure(who, pose), scale);
const ball = '<circle r="24" fill="#e07a2e"/><path d="M-24 0H24M0-24V24M-17-17Q0 0-17 17M17-17Q0 0 17 17" stroke="#8a4212" stroke-width="3.500" fill="none"/>';

/* ---------- the stairs of a quarrel ---------- */
const STAGES: [name: string, colour: string, says: string][] = [
	["Verschiedene Wünsche", "#6fae57", "Ich will den Ball!"],
	["Vorwürfe", "#d8b83a", "Immer nimmst du ihn!"],
	["Beleidigen, Ausgrenzen", "#e0922e", "Du bist nicht dabei!"],
	["Drohen", "#d0582e", "Gleich passiert was!"],
	["Gewalt", "#9c2a24", "Stopp! Hilfe holen!"],
];
export const stairs: Picture = {
	label: "Eine Treppe mit fünf Stufen von Grün bis Rot; zwei Kinder streiten um einen Ball und stehen auf einer der Stufen",
	art: `<rect width="800" height="400" fill="#eef1f7"/>${STAGES.map(([, colour], i) => `<path d="M${60 + i * 140} ${388 - i * 34}H${200 + i * 140}V400H${60 + i * 140}Z" fill="${colour}"/>`).join("")}
	${STAGES.map(([name, , says], i) => {
		const x = 130 + i * 140;
		const y = 388 - i * 34;
		const mood = i < 1 ? "talk" : i < 2 ? "worried" : "angry";
		const bx = Math.max(250, Math.min(540, x));
		return when(
			`s${i}`,
			`${person("jonas", x - 32, y, 0.72, { mood, right: [44, -100, 42, -84] })}${person("aylin", x + 36, y, 0.72, { mood, left: [-44, -100, -42, -84] })}${i < 2 ? at(x + 2, y - 72, ball, 0.7) : at(400 - i * 60, 372, ball, 0.8)}${i === 4 ? person("teacher", 540, 296, 0.86, { mood: "worried", right: [54, -120, 74, -112] }) : ""}${speech(bx, [154, 140, 116, 92, 64][i], says, x - bx, 92, "#fffdf6", 38)}${label(i > 2 ? 230 : 536, 40, name, "#fffdf6", INK, 38)}`,
		);
	}).join("")}`,
};
/** Three reasons for a quarrel. */
export const reasons: Picture = {
	label: "Drei Szenen: zwei Kinder ziehen am selben Ball, ein Kind denkt, ein anderes lacht es aus, und ein Kind sitzt allein",
	art: `<rect width="262" height="400" fill="#dcefd6"/><rect x="269" width="262" height="400" fill="#dbe8f6"/><rect x="538" width="262" height="400" fill="#f6dfe2"/>${person("jonas", 80, 330, 0.9, { right: [44, -96, 46, -80] })}${person("aylin", 186, 330, 0.9, { left: [-44, -96, -46, -80] })}${at(132, 258, ball)}${label(131, 368, "Wünsche", "#fffdf6", GREEN, 38)}
	${person("kofi", 340, 330, 0.9, { mood: "worried" })}${person("lena", 456, 330, 0.9, { left: [-34, -92, -10, -88], right: [34, -92, 18, -88], holds: '<rect x="-8" y="-104" width="24" height="38" rx="5" fill="#2a2736"/>' })}${at(350, 82, `<ellipse rx="60" ry="42" fill="#fff"/><circle cx="-14" cy="56" r="8" fill="#fff"/>${text("?!", 48, RED)}`)}${at(466, 92, text("haha", 40, BLUE))}${label(400, 368, "Missverständnis", "#fffdf6", BLUE, 35)}
	${person("mira", 612, 330, 0.9, { mood: "worried" })}${person("toni", 712, 250, 0.5)}${person("samira", 756, 250, 0.5)}<path d="M664 210V340" stroke="#c98a94" stroke-width="7" stroke-dasharray="12 9"/>${label(669, 368, "Gefühle", "#fffdf6", RED, 38)}`,
};

/* ---------- you and I ---------- */
export const messages: Picture = {
	label: "Zwei Kinder an einem Tisch; Lena vermisst ihren Stift, Kofi reagiert je nach Lenas Satz wütend oder freundlich",
	art: `${indoor("#dfe9d8", "#b98555")}${at(400, 372, table(330))}${when("0", `${person("lena", 200, 388, 1.15, { mood: "worried" })}${person("kofi", 600, 388, 1.15)}${speech(330, 60, "Wo ist mein Stift?", -110, 84)}`)}${when("1", `${person("lena", 200, 388, 1.15, { mood: "angry", right: [52, -120, 74, -124] })}${person("kofi", 600, 388, 1.15, { mood: "angry", left: [-44, -100, 4, -98], right: [44, -100, -4, -90] })}${speech(206, 54, "Du nimmst alles!", -4, 90, "#f9d3cc")}${speech(600, 54, "Stimmt nicht!", 0, 90, "#f9d3cc")}`)}${when("2", `${person("lena", 200, 388, 1.15, { mood: "talk" })}${person("kofi", 600, 388, 1.15, { left: [-48, -104, -70, -100], holds: '<path d="M-88-116L-58-92" stroke="#e0a92e" stroke-width="9" stroke-linecap="round"/>' })}${speech(204, 54, "Ich ärgere mich.", -2, 90, "#fffdf6", 38)}${speech(604, 54, "Entschuldige!", -4, 90, "#fffdf6", 38)}`)}`,
};
export const mediation: Picture = {
	label: "Streitschlichtung: Samira sitzt zwischen Kofi und Lena an einem Tisch, auf dem ein Vertrag liegt",
	art: `${indoor("#f1e4d0", "#a87a50")}${at(140, 112, clock(10, 10))}${at(640, 84, `<rect x="-120" y="-70" width="240" height="140" rx="8" fill="#fffdf6" stroke="#8a5a32" stroke-width="7"/>${at(0, -30, text("1 ausreden", 35))}${at(0, 24, text("2 zuhören", 35))}`)}${person("kofi", 190, 380, 1.1, { mood: "worried" })}${person("lena", 610, 380, 1.1, { mood: "talk", left: [-46, -106, -40, -80] })}${person("samira", 400, 366, 1.1, { left: [-46, -110, -58, -92], right: [46, -110, 58, -92] })}${at(400, 392, table(360, "#c98a55", 90))}${when("1", at(400, 300, `<path d="M-60-16H60L70 6H-70Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="3"/><path d="M-40-8H20M-44 0H10" stroke="#5c4632" stroke-width="4"/>`))}`,
};

/* ---------- rules ---------- */
export const rules: Picture = {
	label: "Ein Klassenzimmer mit vier Kindern und einem Plakat; je nach Regel reden alle durcheinander, wundern sich oder hören zu",
	art: `${indoor("#e6eef6", "#b98555")}${at(400, 92, board(620, 130))}${when("r0", at(400, 92, text("Keine Regel", 46, "#fffdf6")))}${when("r1", at(400, 92, text("Nicht nerven!", 46, "#fffdf6")))}${when("r2", at(400, 92, text("Wir lassen andere ausreden.", 38, "#fffdf6")))}
	${when("r0", `${(["jonas", "aylin", "kofi", "lena"] as const).map((who, i) => person(who, 130 + i * 180, 388, 0.92, { mood: i % 2 ? "angry" : "talk", right: [50, -120, 56, -146] })).join("")}${[210, 390, 570].map((x, i) => at(x, 206 + (i % 2) * 14, text("bla bla", 36, RED), 1, i % 2 ? 8 : -8)).join("")}`)}
	${when("r1", `${(["jonas", "aylin", "kofi", "lena"] as const).map((who, i) => person(who, 130 + i * 180, 388, 0.92, { mood: "think" })).join("")}${[130, 310, 490, 670].map((x) => at(x + 48, 206, text("?", 54, BLUE))).join("")}`)}
	${when("r2", `${person("jonas", 130, 388, 0.92)}${person("aylin", 310, 388, 0.92, { mood: "talk", right: [48, -104, 54, -112] })}${person("kofi", 490, 388, 0.92, { right: [48, -130, 38, -172] })}${person("lena", 670, 388, 0.92)}${at(372, 206, tick(GREEN, 1.4))}`)}`,
};
/** Rule broken, damage mended. */
export const mending: Picture = {
	label: "Links liegt eine zerbrochene Lampe am Boden, rechts reparieren zwei Kinder sie gemeinsam",
	art: `${indoor("#f1e4d0", "#a87a50")}<path d="M400 20V400" stroke="#fffdf6" stroke-width="9"/>${person("jonas", 110, 384, 1, { mood: "worried" })}${at(250, 372, '<path d="M-50 0L-20-10" stroke="#5b6472" stroke-width="10" stroke-linecap="round"/><path d="M0-30L46-10 10 6Z" fill="#c8553d"/><path d="M60 0l16-14 10 12Z" fill="#c8553d"/>')}${at(300, 330, ball, 0.8)}${person("jonas", 500, 384, 1, { right: [48, -100, 62, -92] })}${person("samira", 720, 384, 1, { left: [-48, -100, -62, -92] })}${at(612, 384, `${table(120, "#c98a55", 74)}${at(0, -76, '<path d="M-24 0H24V-9H-24Z" fill="#5b6472"/><path d="M0-8V-50" stroke="#5b6472" stroke-width="8"/><path d="M-38-46L-20-90H20L38-46Z" fill="#c8553d"/><path d="M-8-88L4-70-6-60 8-46" stroke="#fffdf6" stroke-width="5" fill="none"/>')}`)}${label(200, 50, "kaputt", "#fffdf6", RED, 42)}${label(600, 50, "wiedergutgemacht", "#fffdf6", GREEN, 35)}`,
};

/* ---------- the election ---------- */
const urn = `<path d="M-46 0V-84H46V0Z" fill="#8a94a0"/><path d="M-52-84H52V-96H-52Z" fill="#5b6472"/><path d="M-20-92H20" stroke="#2a2430" stroke-width="6"/>`;
export const election: Picture = {
	label: "Klassenzimmer bei der Klassensprecherwahl: Kandidaten melden sich, stellen sich vor, alle wählen geheim, die Stimmen werden gezählt",
	art: `${indoor("#e6eef6", "#b98555")}${at(400, 100, board(500, 160))}${when("0", at(400, 100, text("Wer möchte?", 46, "#fffdf6")))}${when("1", at(400, 100, text("Mira · Kofi", 48, "#fffdf6")))}${when("2", at(400, 100, text("geheim", 50, "#ffe08a")))}${when("3 4", `${at(280, 66, text("Mira", 42, "#fffdf6"))}${at(280, 134, text("Kofi", 42, "#fffdf6"))}<g stroke="#ffe08a" stroke-width="7" stroke-linecap="round"><path d="M370 48V84M388 48V84M406 48V84M424 48V84M362 78L434 54M460 48V84M478 48V84M496 48V84M514 48V84M452 78L524 54M550 48V84M568 48V84M586 48V84"/><path d="M370 116V152M388 116V152M406 116V152M424 116V152M362 146L434 122M460 116V152M478 116V152M496 116V152"/></g>`)}
	${when("0", `${person("mira", 160, 388, 1, { right: [48, -130, 36, -172] })}${person("jonas", 320, 388, 1)}${person("kofi", 480, 388, 1, { right: [48, -130, 36, -172] })}${person("lena", 640, 388, 1)}`)}${when("1", `${person("mira", 400, 388, 1.06, { mood: "talk", right: [48, -104, 58, -110] })}${person("lena", 690, 392, 0.9)}${person("kofi", 560, 390, 0.95)}${speech(170, 216, "Ich höre zu!", 170, 40)}`)}
	${when("2", `${person("aylin", 210, 388, 1, { left: [-34, -92, 6, -80], right: [40, -94, 22, -82] })}<path d="M130 390V214H300V390H282V232H148V390Z" fill="#8a5a32"/><path d="M148 330H282V390H148Z" fill="#a8703c"/>${at(500, 388, urn, 1.15)}${person("jonas", 620, 388, 1, { left: [-48, -106, -66, -108], holds: '<rect x="-92" y="-128" width="30" height="24" rx="2" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/>' })}`)}${when("3", `${at(200, 388, urn, 1.1)}${person("teacher", 330, 390, 1.02, { left: [-46, -104, -50, -110], holds: '<rect x="-74" y="-130" width="34" height="26" rx="2" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/>' })}${person("samira", 520, 388, 1, { right: [50, -130, 44, -166] })}${person("toni", 680, 388, 1)}`)}${when("4", `${person("mira", 400, 388, 1.1, { right: [50, -130, 52, -170], left: [-50, -130, -52, -170] })}${person("kofi", 560, 390, 1, { left: [-46, -108, -54, -112] })}${person("jonas", 700, 390, 1)}${speech(170, 216, "Ja, gern!", 180, 40, "#dcefd6")}`)}`,
};
/** Look 1: everybody watches. Look 2: behind a screen. */
export const secrecy: Picture = {
	label: "Links schauen zwei Kinder beim Ankreuzen zu und drängen, rechts wählt ein Kind geschützt hinter einem Sichtschutz",
	art: `${indoor("#e6eef6", "#b98555")}<path d="M400 10V400" stroke="#fffdf6" stroke-width="9"/>${person("lena", 200, 384, 1, { mood: "worried", left: [-34, -92, 0, -80], right: [40, -94, 16, -82] })}${person("jonas", 80, 384, 1, { mood: "angry", right: [52, -110, 76, -100] })}${person("kofi", 320, 384, 1, { mood: "talk", left: [-50, -104, -70, -96] })}${speech(200, 60, "Nimm mich!", -90, 110, "#f9d3cc")}${at(364, 130, cross(RED, 1.3))}${person("lena", 600, 384, 1)}<path d="M510 390V196H690V390H672V214H528V390Z" fill="#8a5a32"/><path d="M528 318H672V390H528Z" fill="#a8703c"/>${at(744, 90, tick(GREEN, 1.6))}${label(590, 60, "geheim", "#fffdf6", GREEN, 44)}`,
};

/* ---------- the class council ---------- */
export const council: Picture = {
	label: "Klassenrat: Sechs Kinder sitzen im Stuhlkreis; eines leitet, eines schreibt, eines hat eine Uhr, eines eine Karte mit Regeln; vorn steht ein Briefkasten",
	art: `${indoor("#f1e4d0", "#b98555")}${at(400, 330, '<ellipse rx="330" ry="58" fill="#8fbd9a" opacity=".7"/>')}${([
		["samira", 250, 296, { mood: "talk", right: [48, -110, 58, -116] }],
		["toni", 400, 288, {}],
		["lena", 550, 296, {}],
		["kofi", 120, 372, { right: [40, -96, 26, -84], left: [-34, -92, -2, -78], holds: '<path d="M-10-94H38V-66H-10Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/><path d="M-4-86H24M-4-77H18" stroke="#5c4632" stroke-width="3"/>' }],
		["jonas", 680, 372, { left: [-48, -110, -44, -116], holds: '<circle cx="-46" cy="-132" r="22" fill="#fffdf6" stroke="#5b6472" stroke-width="5"/><path d="M-46-132V-146M-46-132L-36-126" stroke="#2a2430" stroke-width="4"/>' }],
	] as [Who, number, number, Pose][])
		.map(([who, x, y, pose]) => `${at(x, y, chair("#4d86b8"))}${person(who, x, y, 0.92, pose)}`)
		.join("")}${at(596, 218, `<rect x="-26" y="-34" width="52" height="66" rx="6" fill="#ffe08a" stroke="#a87a1c" stroke-width="3"/><path d="M-14-18H14M-14-4H14M-14 10H8" stroke="#5c4632" stroke-width="4"/>`)}${at(400, 388, `<path d="M-46 0V-60H46V0Z" fill="${RED}"/><path d="M-52-60H52V-72H-52Z" fill="#8f241d"/><path d="M-24-44H24" stroke="#fffdf6" stroke-width="6"/>`)}
	${([["leitung", 236, 74, "Leitung"], ["regel", 580, 60, "Regelwächter"], ["protokoll", 112, 160, "Protokoll"], ["zeit", 668, 376, "Zeitwächter"], ["post", 400, 350, "Anliegen"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}`,
};

/* ---------- families ---------- */
const kid = (who: Who, x: number, y = 384): string => person(who, x, y, 0.72);
export const HOMES: [name: string, art: string][] = [
	["Eltern mit Kindern", `${person("mother", 270, 384, 1)}${person("father", 530, 384, 1.04)}${kid("aylin", 360)}${kid("jonas", 440)}`],
	["Ein-Eltern-Familie", `${person("mother", 330, 384, 1.02)}${kid("jonas", 450)}`],
	["Patchworkfamilie", `${person("mother", 290, 384, 1)}${kid("lena", 210)}${person("fisher", 440, 384, 1.04)}${kid("kofi", 530)}${kid("toni", 600)}`],
	["Regenbogenfamilie", `${person("mother", 290, 384, 1.02)}${person("herder", 500, 384, 1.02)}${kid("samira", 396)}`],
	["Drei Generationen", `${person("granny", 180, 384, 1)}${person("mother", 290, 384, 1.02)}${person("father", 500, 384, 1.04)}${kid("aylin", 396)}${person("fisher", 610, 384, 1)}`],
	["Pflegefamilie", `${person("teacher", 280, 384, 1.02)}${person("karim", 520, 384, 1.04)}${kid("mira", 400)}`],
];
export const homes: Picture = {
	label: "Ein aufgeschnittenes Haus mit Dach; darin steht jedes Mal eine andere Familie",
	art: `${outdoor("#9fd3ea", "#e6f5ea", "#a3d08c", "#76b567")}<path d="M110 160H690V392H110Z" fill="#fbeed3"/><path d="M110 160H690V392H110Z" fill="none" stroke="#c98a55" stroke-width="10"/><path d="M70 166L400 20 730 166Z" fill="#a94f43"/><path d="M130 384H670V396H130Z" fill="#b98555"/>${HOMES.map(([name, art], i) => when(`f${i}`, `${art}${label(400, 124, name, "#fffdf6", INK, 40)}`)).join("")}`,
};
export const carePicture: Picture = {
	label: "Drei Szenen in Familien: vorlesen, zusammen kochen und zuhören",
	art: `<rect width="262" height="400" fill="#dbe8f6"/><rect x="269" width="262" height="400" fill="#f6ead0"/><rect x="538" width="262" height="400" fill="#dcefd6"/>${person("granny", 80, 320, 0.95, { right: [44, -96, 56, -88] })}${person("lena", 182, 320, 0.72)}${at(140, 236, '<path d="M-34 0C-20-12-6-10 0-4 6-10 20-12 34 0V24C20 14 6 16 0 22-6 16-20 14-34 24Z" fill="#fffdf6" stroke="#8a5a32" stroke-width="4"/>')}${label(131, 362, "vorlesen", "#fffdf6", BLUE, 38)}${person("father", 340, 320, 0.95, { right: [44, -100, 54, -96] })}${person("jonas", 462, 320, 0.72, { left: [-44, -100, -50, -112] })}${at(404, 262, '<path d="M-34-30H34V0H-34Z" fill="#7b8794"/><path d="M-10-40q8-10 0-20M10-40q8-10 0-20" stroke="#8a94a0" stroke-width="5" fill="none"/>')}${label(400, 362, "helfen", "#fffdf6", BROWN, 38)}${person("mother", 612, 320, 0.95)}${person("mira", 716, 320, 0.72, { mood: "talk" })}${at(706, 124, '<path d="M-40-24H40V20H-8L-22 38-20 20H-40Z" fill="#fffdf6"/><path d="M-26-10H26M-26 6H12" stroke="#5c4632" stroke-width="5"/>')}${label(669, 362, "zuhören", "#fffdf6", GREEN, 38)}`,
};
/** Look z0/z1: about 1960 or today, m0/m1: morning or evening. */
const kitchen = (wall: string, unit: string, modern: boolean): string =>
	`${indoor(wall, "#b98555")}<path d="M470 312V206H760V312Z" fill="${unit}"/><path d="M462 206H768V192H462Z" fill="#8a94a0"/><path d="M560 212V312M660 212V312" stroke="#fff" stroke-width="4" opacity=".6"/>${at(712, 192, '<path d="M-30-34H30V0H-30Z" fill="#7b8794"/><path d="M-40-26H-30M30-26H40" stroke="#5b6472" stroke-width="7"/>')}<rect x="40" y="70" width="110" height="242" fill="#8a5a32"/><circle cx="136" cy="196" r="7" fill="#e0a92e"/>${modern ? `<rect x="250" y="110" width="120" height="74" rx="6" fill="#2a2736"/>` : `${at(310, 150, '<rect x="-52" y="-34" width="104" height="66" rx="8" fill="#a8703c"/><circle cx="-20" r="20" fill="#5c3d22"/><path d="M14-14H38M14 0H38M14 14H38" stroke="#5c3d22" stroke-width="5"/>')}`}`;
const bag = '<rect x="18" y="-70" width="44" height="32" rx="5" fill="#5c3d22"/><path d="M32-70v-8h16v8" fill="none" stroke="#5c3d22" stroke-width="5"/>';
export const change: Picture = {
	label: "Eine Küche, einmal um 1960 und einmal heute, morgens und abends; man sieht, wer zur Arbeit geht und wer kocht",
	art: `${when("z0", kitchen("#f0dcae", "#c9a566", false))}${when("z1", kitchen("#dfe9ee", "#4d86b8", true))}
	${when("z0+m0", `${person("father", 210, 386, 1.06, { holds: bag })}${person("mother", 520, 386, 1.02)}${person("lena", 390, 388, 0.74)}`)}${when("z0+m1", `${at(250, 392, chair("#8a5a32"))}${person("father", 250, 392, 1.02, { left: [-40, -100, -30, -98], right: [40, -100, 30, -98], holds: '<path d="M-50-122H50V-66H-50Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/><path d="M-40-108H-6M6-108H40M-40-94H-6M6-94H40M-40-80H-6M6-80H40" stroke="#8a94a0" stroke-width="4"/>' })}${person("mother", 636, 386, 1.02, { right: [48, -110, 66, -128] })}${person("lena", 420, 388, 0.74)}`)}
	${when("z1+m0", `${person("father", 210, 386, 1.06, { holds: bag })}${person("mother", 330, 386, 1.02, { holds: bag })}${person("lena", 450, 388, 0.74, { holds: '<path d="M-30-112C-44-112-44-64-30-62Z" fill="#e0922e"/>' })}`)}${when("z1+m1", `${person("mother", 640, 386, 1.02, { right: [48, -110, 60, -128] })}${person("father", 510, 386, 1.06, { right: [48, -108, 58, -116] })}${person("lena", 390, 388, 0.74, { holds: '<ellipse cx="0" cy="-66" rx="36" ry="7" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/>' })}`)}
	${when("z0", label(400, 40, "um 1960", "#fffdf6", BROWN, 42))}${when("z1", label(400, 40, "heute", "#fffdf6", BLUE, 42))}`,
};
export const reasonsForChange: Picture = {
	label: "Drei Gründe: ein Gesetzbuch, ein Koffer für die Arbeit und Menschen, die sich die Hand geben",
	art: `<rect width="262" height="400" fill="#dbe8f6"/><rect x="269" width="262" height="400" fill="#f6ead0"/><rect x="538" width="262" height="400" fill="#dcefd6"/>${at(131, 190, `<path d="M-74-90H60V86H-74Z" fill="${BLUE}"/><path d="M60-90H72V86H60Z" fill="#fffdf6"/>${at(-6, -10, text("§", 110, "#ffe08a"))}`)}${label(131, 340, "Gesetze", "#fffdf6", BLUE, 38)}${at(400, 210, '<rect x="-84" y="-60" width="168" height="118" rx="14" fill="#8a5a32"/><path d="M-30-60V-86H30V-60" fill="none" stroke="#5c3d22" stroke-width="12"/><path d="M-84-6H84" stroke="#5c3d22" stroke-width="7"/><rect x="-14" y="-18" width="28" height="24" rx="4" fill="#e0a92e"/>')}${label(400, 340, "Arbeit", "#fffdf6", BROWN, 38)}${person("mother", 612, 296, 0.95, { right: [44, -96, 56, -92] })}${person("herder", 724, 296, 0.95, { left: [-44, -96, -56, -92] })}${label(669, 340, "Einstellung", "#fffdf6", GREEN, 36)}`,
};

/* ---------- taking part ---------- */
const wheel = '<circle cx="0" cy="-34" r="34" fill="none" stroke="#3f4350" stroke-width="8"/><circle cx="0" cy="-34" r="5" fill="#3f4350"/><path d="M0-34V-66M0-34V-2M0-34H32M0-34H-32M0-34L22-56M0-34L-22-12M0-34L22-12M0-34L-22-56" stroke="#8a94a0" stroke-width="3"/>';
export const wheelchair = (pose: Pose = {}): string =>
	`<path d="M26-118V-46H-40" stroke="#5b6472" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M26-110H44" stroke="#5b6472" stroke-width="8" stroke-linecap="round"/><g transform="translate(2 -2)">${figure("mira", { ...pose, seated: true })}</g><circle cx="-46" cy="-12" r="12" fill="none" stroke="#3f4350" stroke-width="7"/><g transform="translate(14 0)">${wheel}</g>`;
export const access: Picture = {
	label: "Ein Schuleingang mit Treppe oder Rampe und eine Anzeigetafel; Mira im Rollstuhl und Lena, die schlecht hört, möchten hinein",
	art: `${outdoor("#9fd3ea", "#e6f5ea", "#a3d08c", "#b9b3a6")}<path d="M470 60H800V318H470Z" fill="#e8c9a0"/><path d="M456 60H800V38H456Z" fill="#a94f43"/><path d="M530 318V150H640V318Z" fill="#5c7f9a"/><path d="M585 150V318" stroke="#fffdf6" stroke-width="5"/>${at(60, 300, tree("#6aa65a", 0.8))}
	${when("r0", '<path d="M430 392V366H466V342H502V318H800V400H430Z" fill="#cfc4b0"/><path d="M430 366H466M466 342H502M502 318H670" stroke="#968a72" stroke-width="5"/>')}${when("r1", '<path d="M250 396L502 318H800V400H250Z" fill="#cfc4b0"/><path d="M250 392L502 316" stroke="#968a72" stroke-width="6"/><path d="M300 340V316L500 252V288" stroke="#5b6472" stroke-width="6" fill="none"/>')}
	<rect x="648" y="100" width="148" height="100" rx="8" fill="#2a2736"/>${at(630, 92, '<path d="M-10-8L8-20V16L-10 4Z" fill="#5b6472"/>')}${when("d0", `${at(726, 150, text("…", 50, "#8a94a0"))}`)}${when("d1", `${at(722, 128, text("Raum 5", 35, "#ffe08a"))}${at(722, 172, text("9 Uhr", 35, "#ffe08a"))}`)}
	${when("r0", at(330, 388, wheelchair({ mood: "worried" }), 0.95))}${when("r1", `${at(560, 318, wheelchair({ right: [46, -116, 44, -150] }), 0.9)}`)}
	${when("d0", person("lena", 160, 390, 0.95, { mood: "worried", right: [44, -120, 30, -152] }))}${when("d1", person("lena", 700, 390, 0.95, { right: [48, -130, 38, -168] }))}`,
};
/** Theatre for everybody. */
export const stage: Picture = {
	label: "Eine Bühne mit Rampe: Mira spielt im Rollstuhl, Toni erzählt, Kofi gibt Handzeichen, Aylin malt die Kulisse",
	art: `<rect width="800" height="400" fill="#5c2a3a"/><path d="M90 40H710V300H90Z" fill="#cfe8f4"/><path d="M0 0H800V52C700 84 620 40 540 66 460 40 380 84 300 58 200 88 120 40 0 70Z" fill="${RED}"/><path d="M0 0H90C70 110 100 220 60 300H0ZM800 0H710C730 110 700 220 740 300H800Z" fill="#9c2a24"/><path d="M120 300L220 160 320 300ZM250 300L360 130 470 300Z" fill="#8a94a4"/><path d="M0 300H800V400H0Z" fill="#8a5a32"/><path d="M560 400L800 330V400Z" fill="#c98a55"/>${at(330, 352, wheelchair({ mood: "talk", left: [-48, -124, -60, -146] }), 0.95)}${person("toni", 500, 352, 0.95, { mood: "talk", left: [-48, -120, -58, -130] })}${person("kofi", 140, 384, 0.95, { left: [-48, -130, -40, -168], right: [48, -130, 40, -168] })}${person("aylin", 660, 352, 0.95, { right: [50, -124, 58, -140], holds: '<path d="M56-136L70-170" stroke="#8a5a32" stroke-width="7"/><path d="M66-168L78-190 84-168Z" fill="#6fae57"/>' })}`,
};
