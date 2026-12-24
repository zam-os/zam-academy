// Pictures of the third stop: verbs at the harbour. Groups of people stand
// for the persons, a crane sets the endings on the stem.
import { figure, type Pose, type Who } from "../people";
import { BLUE, GREEN, glow, INK, label, letters, line, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { catSitting, cloud, house, outdoor, sun, text, tree } from "./props";
import { fastTrain, football, rails, sign } from "./things";

const sea = (y = 300): string =>
	`<defs><linearGradient id="harbour" x2="0" y2="1"><stop stop-color="#9fd8ef"/><stop offset="1" stop-color="#eef8f4"/></linearGradient></defs><rect width="800" height="400" fill="url(#harbour)"/>${sun(724, 58, 28)}<path d="M0 ${y - 60}C90 ${y - 110} 170 ${y - 96} 250 ${y - 60}H0ZM560 ${y - 60}C640 ${y - 104} 720 ${y - 110} 800 ${y - 84}V${y - 60}Z" fill="#c9b99a"/><path d="M0 ${y - 60}H800V${y}H0Z" fill="#3f97c9"/><path d="M30 ${y - 36}q8-7 16 0t16 0 16 0M610 ${y - 26}q8-7 16 0t16 0 16 0M330 ${y - 40}q8-7 16 0t16 0 16 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>`;
const quay = `<path d="M0 300H800V400H0Z" fill="#d8c39a"/><path d="M0 300H800" stroke="#a58a5c" stroke-width="7"/><path d="M0 334H800M0 368H800" stroke="#a58a5c" stroke-width="2.500" opacity=".5"/>`;
const sail = `<path d="M-46 8H46L32 30H-32Z" fill="#fff"/><path d="M0 6V-84" stroke="#5c4632" stroke-width="5"/><path d="M5-80C40-54 44-24 38-6H5Z" fill="#fff8e2"/><path d="M-5-70C-30-48-32-22-32-6H-5Z" fill="#e9874b"/>`;
const person = (who: Who, x: number, pose: Pose = {}, scale = 1): string =>
	at(x, 392, figure(who, { mood: "happy", ...pose }), scale);

/* ---------- to be and to have, for six persons ---------- */
const POINT: Pose = { right: [34, -104, 10, -96] };
const groups = [
	person("lina", 400, POINT, 1.08),
	person("noe", 400, { left: [-46, -112, -58, -146] }, 1.08),
	person("zoe", 400, {}, 1.08),
	`${person("lina", 350, { right: [40, -112, 52, -116] }, 1.04)}${person("noe", 454, {}, 1.04)}`,
	`${person("zoe", 350, { left: [-46, -112, -58, -146] }, 1.04)}${person("leo", 450, { right: [46, -112, 58, -146] }, 0.88)}`,
	`${person("paul", 350, {}, 1.06)}${person("ines", 454, {}, 1.04)}`,
];
const PERSONS = ["je", "tu", "elle", "nous", "vous", "ils"];
const BE = ["suis", "es", "est", "sommes", "êtes", "sont"];
const HAVE = ["ai", "as", "a", "avons", "avez", "ont"];
export const beOrHave = ([who, verb]: number[]): string =>
	verb
		? `${who ? `${PERSONS[who]} ` : "j’"}${HAVE[who]} un chat`
		: `${PERSONS[who]} ${BE[who]} à Marseille`;
export const harbourPeople: Picture = {
	label:
		"Hafen von Marseille: Die gewählte Person oder Gruppe steht am Kai, bei être vor dem Ortsschild, bei avoir mit einer Katze",
	art: `${sea()}${at(160, 256, sail)}${quay}${glow(400, 300, 130, 104)}
	${groups.map((group, i) => when(`p${i}`, group, "drop-in")).join("")}
	${when("v0", at(640, 392, sign(224, "Marseille")), "drop-in")}${when("v1", at(586, 392, catSitting(), 1.15), "drop-in")}
	${PERSONS.map((name, i) => when(`p${i}`, label(400, 48, i === 0 ? "je · ich" : `${name} · ${["", "du", "sie", "wir", "ihr", "sie"][i]}`, "#fffdf6", BLUE, 44))).join("")}
	${BE.map((form, i) => when(`v0+p${i}`, label(400, 122, form, BLUE, "#fff", 50))).join("")}${HAVE.map((form, i) => when(`v1+p${i}`, label(400, 122, form, RED, "#fff", 50))).join("")}`,
};

/* ---------- a crane sets the ending on the stem ---------- */
const container = (x: number, y: number, w: number, value: string, colour: string): string =>
	`<g><rect x="${x}" y="${y}" width="${w}" height="92" rx="6" fill="${colour}"/><path d="M${x + 12} ${y + 8}V${y + 84}M${x + w - 12} ${y + 8}V${y + 84}" stroke="#fff" stroke-width="4" opacity=".4"/>${at(x + w / 2, y + 47, text(value, 54, "#fff"))}</g>`;
const crane = (x: number): string =>
	`<path d="M${x + 150} 290V34M${x + 190} 290V34M${x + 150} 250L${x + 190} 210M${x + 190} 250L${x + 150} 210M${x + 150} 170L${x + 190} 130M${x + 190} 170L${x + 150} 130" stroke="#d99a2b" stroke-width="8"/><path d="M${x - 40} 34H${x + 230}" stroke="#d99a2b" stroke-width="14"/><path d="M${x + 170} 6L${x} 30M${x + 170} 6V34" stroke="#8a5a1a" stroke-width="5"/>`;
const ship = (w: number): string =>
	`<path d="M60 262H${60 + w}L${30 + w} 326H104Z" fill="#2f5f9e"/><path d="M60 262H${60 + w}L${55 + w} 274H68Z" fill="#fff"/>`;
const ENDINGS = ["e", "es", "e", "ons", "ez", "ent"];
const WHO = ["je", "tu", "il · elle · on", "nous", "vous", "ils · elles"];
const loud = `<path d="M-14-8H-4L10-20V20L-4 8H-14Z" fill="${GREEN}"/><path d="M18-10Q26 0 18 10M26-18Q40 0 26 18" fill="none" stroke="${GREEN}" stroke-width="5" stroke-linecap="round"/>`;
const mute = `<path d="M-14-8H-4L10-20V20L-4 8H-14Z" fill="#8b97a5"/><path d="M18-10L36 10M36-10L18 10" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`;
export const verbCrane: Picture = {
	label:
		"Hafenkran: Auf dem Schiff steht der Container mit dem Stamm parl, der Kran setzt die Endung der gewählten Person daneben; ein Lautsprecher zeigt, ob man sie hört",
	art: `${sea(330)}${crane(420)}${ship(620)}${container(170, 170, 210, "parl", "#33466f")}
	${ENDINGS.map((ending, i) => when(String(i), `<path d="M450 34V160" stroke="#5c4632" stroke-width="5"/><path d="M400 170L450 148 500 170" fill="none" stroke="#5c4632" stroke-width="5"/>${container(384, 170, 132, ending, i === 3 || i === 4 ? "#2c7040" : "#a8323a")}`, "drop-in")).join("")}
	${WHO.map((who, i) => when(String(i), label(i === 2 || i === 5 ? 190 : 150, 104, who, "#fffdf6", BLUE, 46))).join("")}
	${when("3 4", at(664, 216, loud, 1.7))}${when("0 1 2 5", at(664, 216, mute, 1.7))}
	<path d="M0 340H800V400H0Z" fill="#2f86b8"/>${at(400, 372, text("gleicher Stamm, neue Endung", 40, "#fff"))}`,
};

/* ---------- one letter saves the sound ---------- */
const word = (value: string, marked: number[], y: number, colour: string): string => {
	const all = [...value];
	const w = Math.min(60, 520 / all.length);
	return letters(all, 500, y, (i) => (marked.includes(i) ? colour : "#fff8e6"), w);
};
const pair = (look: string, first: [string, string, number[]], second: [string, string, number[]], colour: string): string =>
	when(
		look,
		`${line(first[0], 40, 154, INK, 46)}${word(first[1], first[2], 138, colour)}${line(second[0], 40, 274, INK, 46)}${word(second[1], second[2], 258, colour)}`,
		"drop-in",
	);
export const spellingDeck: Picture = {
	label:
		"Zwei Reihen Buchstabensteine zeigen die je-Form und die nous-Form des gewählten Verbs; die Steine, die den Laut retten, leuchten",
	art: `${sea()}${quay}<rect x="20" y="66" width="760" height="262" rx="18" fill="#fffdf6" opacity=".93"/>
	${when("0", `${at(400, 160, text("manger · commencer", 48, BLUE))}${at(400, 236, text("acheter · préférer", 48, BLUE))}`)}
	${pair("1", ["je", "mange", []], ["nous", "mangeons", [4]], "#ffd166")}${pair("2", ["je", "commence", []], ["nous", "commençons", [5]], "#ffd166")}${pair("3", ["j’", "achète", [3]], ["nous", "achetons", []], "#a9dcc0")}${pair("4", ["je", "préfère", [4]], ["nous", "préférons", []], "#a9dcc0")}
	${at(400, 366, text("Achte auf den leuchtenden Stein", 40, "#5c4632"))}`,
};

/* ---------- waiting at the station ---------- */
/** Where people wait, for taps in the picture. */
export const WAITING = { lina: [120, 300], noe: [236, 300], morel: [400, 296], pair: [566, 300], group: [712, 300] } as const;
export const platform: Picture = {
	label:
		"Bahnsteig in Marseille: Lina, Noé, Monsieur Morel, zwei Mädchen und zwei Erwachsene warten auf den Zug; oben steht die passende Form von attendre",
	art: `<rect width="800" height="400" fill="#dbe8ef"/><path d="M0 0H800V18H0Z" fill="#54606f"/><path d="M0 18L60 100M800 18L740 100" stroke="#54606f" stroke-width="10"/>${rails(196)}${move("0:760,190 5:210,190", fastTrain(620))}
	<path d="M0 236H800V400H0Z" fill="#c9bfae"/><path d="M0 240H800" stroke="#fff" stroke-width="8"/><rect x="150" y="26" width="500" height="80" rx="10" fill="#fffdf6" stroke="#54606f" stroke-width="6"/>
	${when("0", at(400, 66, text("Qui attend le train ?", 46, BLUE)))}
	${when("1", glow(120, 304, 56, 100))}${when("2", glow(236, 304, 56, 100))}${when("3", glow(400, 300, 58, 106))}${when("4", glow(566, 304, 84, 100))}${when("5", glow(712, 304, 84, 100))}
	${person("lina", 120, {}, 0.86)}${person("noe", 236, {}, 0.86)}${person("morel", 400, { glance: 4 }, 0.94)}${person("zoe", 530, {}, 0.84)}${person("nathalie", 604, {}, 0.84)}${person("paul", 680, {}, 0.88)}${person("ines", 754, {}, 0.86)}
	${[["1", "j’", "s"], ["2", "tu", "s"], ["3", "il", "–"], ["4", "nous", "ons"], ["5", "vous", "ez"]].map(([look, who, end]) => when(look, `<text x="332" y="82" text-anchor="end" font-size="50" font-weight="700" fill="${INK}">${who}</text>${line("attend", 344, 82, INK, 50)}${end === "–" ? "" : line(end, 510, 82, RED, 50)}`)).join("")}`,
};

/* ---------- where are they going? ---------- */
const stadium = `<ellipse cy="-26" rx="96" ry="34" fill="#c9d3dc"/><ellipse cy="-30" rx="74" ry="22" fill="#6fae5a"/><path d="M0-52V-8M-20-30a20 9 0 0 0 40 0 20 9 0 0 0-40 0" fill="none" stroke="#fff" stroke-width="3"/><path d="M-96-26V0H96V-26" fill="#a9b6c2"/>`;
const schoolhouse = `${house("#f0d2a0", "#a94f43")}<circle cy="-96" r="12" fill="#fff8e6" stroke="#5c4632" stroke-width="4"/>`;
const goes = (who: string, dest: string, x: number, y: number, art: string): string =>
	when(`${who}+${dest}`, at(x, y, art), "drop-in");
const TRAVEL = [
	at(0, 0, figure("lina", { mood: "happy" }), 0.72),
	`${at(-30, 0, figure("lina", { mood: "happy" }), 0.7)}${at(34, 0, figure("noe", { mood: "happy" }), 0.7)}`,
	`${at(-30, 0, figure("leo", { mood: "happy" }), 0.62)}${at(34, 0, figure("paul", { mood: "happy" }), 0.74)}`,
];
export const threeWays: Picture = {
	label:
		"Plan mit drei Zielen: links die Schule, in der Mitte der Park, rechts das Stadion; die gewählten Personen stehen beim gewählten Ziel",
	art: `${outdoor("#a9dbef", "#f4f8ea", "#c4dfae", "#9ccb86")}${at(120, 60, cloud(), 0.7)}
	<path d="M400 420C400 360 200 350 140 262M400 420V270M400 420C400 360 610 350 670 262" fill="none" stroke="#efe0bb" stroke-width="34" stroke-linecap="round"/>
	${at(140, 236, schoolhouse, 1.15)}${at(350, 236, tree(), 0.72)}${at(452, 240, tree("#4f9a5a"), 0.78)}<path d="M372 236H436M380 238V252M428 238V252" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/>${at(670, 240, stadium)}${at(604, 254, football, 0.6)}
	${label(140, 56, "l’école", "#fffdf6", BLUE, 42)}${label(404, 56, "le parc", "#fffdf6", GREEN, 42)}${label(670, 130, "le stade", "#fffdf6", RED, 42)}
	${TRAVEL.map((art, i) => [["b0", 180], ["b1", 400], ["b2", 640]].map(([dest, x]) => goes(`a${i}`, String(dest), Number(x), 384, art)).join("")).join("")}`,
};
