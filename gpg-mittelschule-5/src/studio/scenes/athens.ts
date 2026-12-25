// Life in ancient Egypt, the assembly of Athens and what the Greeks left us.
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, PURPLE, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { outdoor, sun, text, tick } from "./props";

const person = (who: Who, x: number, y: number, scale = 1, pose: Pose = {}): string =>
	at(x, y, figure(who, pose), scale);

/* ---------- work in Egypt ---------- */
const ox = '<path d="M-34-26V0M-20-26V0M18-26V0M32-26V0" stroke="#5c3d22" stroke-width="8"/><rect x="-42" y="-60" width="82" height="38" rx="16" fill="#a8693c"/><path d="M-42-54C-62-66-74-52-66-38L-46-32Z" fill="#a8693c"/><path d="M-62-58C-70-74-84-72-86-80M-54-60C-52-76-40-76-38-84" stroke="#efe6d2" stroke-width="6" fill="none" stroke-linecap="round"/>';
const jug = (colour = "#b5683c"): string => `<path d="M-14 0C-26-16-20-34-8-38V-48H8V-38C20-34 26-16 14 0Z" fill="${colour}"/>`;
export const work: Picture = {
	label: "Ein Tag in Ägypten: links pflügt ein Bauer mit einem Rind, daneben formt ein Töpfer Krüge, ein Schreiber sitzt mit Papyrus am Speicher, rechts opfert ein Priester im Tempel",
	art: `<rect width="800" height="400" fill="#cfe8f4"/>${sun(60, 54, 26)}<path d="M0 220C200 196 500 214 800 200V400H0Z" fill="#e9c884"/><path d="M0 300H260V400H0Z" fill="#6b4a2e"/><path d="M0 322H260M0 346H260M0 372H260" stroke="#54391f" stroke-width="5"/><path d="M120 214L176 130 236 214Z" fill="#dcb060"/><path d="M176 130L236 214H190Z" fill="#bf8f3a"/>
	${at(74, 340, ox, 0.9)}${person("peasant", 190, 360, 0.82, { left: [-44, -94, -46, -72], holds: '<path d="M-46-74L-92-20L-108-22" stroke="#8a5a2b" stroke-width="7" fill="none"/>' })}
	${person("potter", 318, 372, 0.86, { left: [-30, -92, 20, -74], right: [44, -92, 44, -72] })}${at(364, 372, `<path d="M-22 0H22L16-40H-16Z" fill="#8a7a6c"/><path d="M-34-40H34V-50H-34Z" fill="#6b5f54"/>${at(0, -50, jug(), 0.8)}`)}${at(276, 376, jug("#c98a5a"), 0.7)}
	<path d="M414 210H588V384H414Z" fill="#dcb98a"/><path d="M404 196H598V212H404Z" fill="#b98e5a"/><path d="M430 230h40v44h-40Z" fill="#6b4a2a"/><g fill="#e8d2a0" stroke="#b59a6a" stroke-width="3">${[0, 1, 2].map((i) => `<path d="M${520 + i * 20} 384V${350 - i * 4}q9-9 18 0V384Z"/>`).join("")}</g>${person("scribe", 470, 384, 0.86, { left: [-34, -90, 4, -84], right: [40, -92, 24, -88], holds: '<path d="M-14-94H40V-72H-14Z" fill="#fff6df" stroke="#c9a566" stroke-width="3"/><path d="M-8-88h10M6-88h8M20-88h12M-6-79h14M14-79h16" stroke="#5c4632" stroke-width="3"/>' })}
	<path d="M610 384V170H790V384Z" fill="#e0c48a"/><path d="M600 170H800V146H600Z" fill="#c9a05a"/><path d="M624 170V384M776 170V384" stroke="#c9a05a" stroke-width="20"/><circle cx="700" cy="158" r="13" fill="${RED}"/>${person("priest", 672, 384, 0.86, { right: [44, -100, 50, -92], holds: '<path d="M34-94H68L60-80H42Z" fill="#e0a92e"/>' })}${at(738, 384, '<path d="M-24 0V-50H24V0Z" fill="#b98e5a"/><path d="M-30-50H30V-60H-30Z" fill="#8a6a3a"/><path d="M0-62C-12-72-8-84 0-92 8-84 12-72 0-62Z" fill="#f28a22"/>')}
	${([["bauer", 130, 160, "Bauer"], ["hand", 330, 106, "Handwerker"], ["schreiber", 510, 164, "Schreiber"], ["priester", 700, 112, "Priester"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}`,
};

/* ---------- the pyramid of society ---------- */
export const STEPS: [name: string, who: Who, colour: string, power: number, crowd: number][] = [
	["Pharao", "pharaoh", "#e0a92e", 5, 1],
	["Wesir, Beamte, Priester", "priest", "#c8693c", 4, 2],
	["Schreiber", "scribe", "#2f8f8b", 3, 3],
	["Handwerker, Händler", "potter", "#4d86b8", 2, 5],
	["Bauern", "peasant", "#6f9f4a", 1, 14],
];
const layer = (i: number): string => {
	const [top, bottom] = [34 + i * 62, 92 + i * 62];
	const half = (y: number) => (y - 34) * 0.66 + 4;
	return `M${250 - half(top)} ${top}H${250 + half(top)}L${250 + half(bottom)} ${bottom}H${250 - half(bottom)}Z`;
};
export const society: Picture = {
	label: "Eine Pyramide aus fünf Stufen, oben schmal, unten breit; rechts eine Figur mit Balken für die Macht und Punkten für die Anzahl der Menschen",
	art: `<rect width="800" height="400" fill="#f3e3bd"/>${STEPS.map(([, , colour], i) => `<path d="${layer(i)}" fill="${colour}" opacity=".38"/>${when(`p${i} alle`, `<path d="${layer(i)}" fill="${colour}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`)}`).join("")}${at(250, 384, `<rect x="-52" y="-34" width="104" height="30" rx="4" fill="#a89c80"/>`)}${when("unfrei", `<rect x="198" y="350" width="104" height="30" rx="4" fill="#6b5f54" stroke="${INK}" stroke-width="5"/><path d="M306 364H420" stroke="${INK}" stroke-width="4"/>${label(590, 364, "Sklaven und Unfreie", "#fffdf6", INK, 35)}`)}
	${STEPS.map(([name, who, colour, power, crowd], i) =>
		when(
			`p${i}`,
			`${person(who, 520, 262, 1)}${label(576, 370, name, "#fffdf6", INK, i === 1 || i === 3 ? 35 : 40)}${at(676, 40, text("Macht", 36))}${Array.from({ length: 5 }, (_, k) => `<rect x="${586 + k * 38}" y="66" width="32" height="26" rx="5" fill="${k < power ? RED : "#d8c9a4"}"/>`).join("")}${at(676, 128, text("Menschen", 36))}${Array.from({ length: crowd }, (_, k) => `<circle cx="${594 + (k % 7) * 27}" cy="${166 + Math.floor(k / 7) * 32}" r="10" fill="${colour}" stroke="${INK}" stroke-width="2.500"/>`).join("")}`,
		),
	).join("")}`,
};

/* ---------- the assembly ---------- */
const CROWD: [who: Who, x: number, y: number, scale: number, group: "kind" | "frau" | "unfrei" | "fremd" | "ja"][] = [
	["citizen", 250, 300, 0.7, "ja"],
	["athenian", 330, 296, 0.7, "frau"],
	["slave", 410, 300, 0.7, "unfrei"],
	["speaker", 490, 296, 0.7, "ja"],
	["athenian", 570, 300, 0.7, "frau"],
	["foreigner", 650, 298, 0.7, "fremd"],
	["citizen", 206, 388, 0.42, "kind"],
	["athenian", 290, 390, 0.76, "frau"],
	["citizen", 374, 388, 0.76, "ja"],
	["slave", 456, 390, 0.76, "unfrei"],
	["athenian", 536, 388, 0.42, "kind"],
	["athenian", 612, 390, 0.76, "frau"],
	["slave", 696, 388, 0.76, "unfrei"],
	["foreigner", 760, 390, 0.7, "fremd"],
];
const gone = { kind: 1, frau: 2, unfrei: 3, fremd: 3, ja: 9 };
export const assembly: Picture = {
	label: "Ein Hügel in Athen, darüber ein Tempel, auf dem Felsen ein Redner; davor Männer, Frauen, Kinder, Sklaven und Zugezogene",
	art: `${outdoor("#8fcbe6", "#f3efda", "#cfc48a", "#c9b27a")}${at(640, 160, '<path d="M-110 0H110V-14H-110ZM-100-74H100V-88H-100ZM-108-88L0-132 108-88Z" fill="#fbf6ea"/><path d="M-90-14V-74M-60-14V-74M-30-14V-74M0-14V-74M30-14V-74M60-14V-74M90-14V-74" stroke="#fbf6ea" stroke-width="13"/><path d="M-110 0H110V24L130 60H-130L-110 24Z" fill="#b9a878"/>')}<path d="M20 400V262H60V230H156V262H190V400Z" fill="#b9ae96"/><path d="M60 262H156" stroke="#968a72" stroke-width="5"/>${person("speaker", 104, 232, 0.86, { mood: "talk", right: [48, -120, 60, -150] })}
	${CROWD.map(([who, x, y, scale, group], i) => {
		const until = gone[group];
		const looks = (from: number, to: number) => Array.from({ length: to - from }, (_, k) => from + k).join(" ");
		const raised: Pose = i % 2 ? { left: [-48, -130, -36, -170] } : { right: [48, -130, 36, -170] };
		if (group === "ja") return `${when("0 1 2 3", person(who, x, y, scale))}${when("4", person(who, x, y, scale, raised))}`;
		return `${when(looks(0, until), person(who, x, y, scale))}${when(looks(until, 5), `<g opacity=".28">${person(who, x, y, scale, { mood: "worried" })}</g>`)}`;
	}).join("")}`,
};
/** Shards with names, scratched in. */
export const shards: Picture = {
	label: "Tonscherben mit eingeritzten Namen neben einer Urne; ein Politiker verlässt mit einem Bündel die Stadt",
	art: `${outdoor("#8fcbe6", "#f3efda", "#cfc48a", "#c9b27a")}${at(190, 340, '<path d="M-70 0C-110-70-86-130-46-146V-172H46V-146C86-130 110-70 70 0Z" fill="#b5563a"/><path d="M-84-90H84M-88-70H88" stroke="#2a2430" stroke-width="7"/><ellipse cy="-172" rx="46" ry="12" fill="#5c2a1c"/>')}
	${[[356, 276, "ΘΕΜΙΣ", -8], [500, 316, "ΚΙΜΩΝ", 6], [390, 360, "ΑΡΙΣ", 4]].map(([x, y, name, turn]) => at(Number(x), Number(y), `<path d="M-70-24L-30-40 40-34 74-6 50 24-24 30-66 14Z" fill="#c8693c" stroke="#8f3f28" stroke-width="4"/>${text(String(name), 35, "#fff6df")}`, 1, Number(turn))).join("")}
	${person("speaker", 650, 372, 1, { mood: "worried", right: [46, -120, 40, -140], holds: '<path d="M40-60V-172" stroke="#8a5a2b" stroke-width="6"/><circle cx="48" cy="-170" r="20" fill="#c9a566"/>' })}<path d="M706 250H776M758 234L780 250 758 266" stroke="${RED}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(420, 60, "10 Jahre fort", "#fffdf6", RED, 44)}`,
};

/* ---------- who decides ---------- */
const spots = Array.from({ length: 12 }, (_, i): [number, number] => [70 + (i % 6) * 132, i < 6 ? 236 : 384]);
const now: Who[] = ["mother", "father", "granny", "teacher", "fisher", "herder", "karim", "mother", "father", "granny", "teacher", "fisher"];
const then: Who[] = ["citizen", "athenian", "slave", "athenian", "foreigner", "athenian", "slave", "speaker", "athenian", "slave", "athenian", "foreigner"];
const egypt: Who[] = ["peasant", "potter", "scribe", "peasant", "peasant", "priest", "peasant", "pharaoh", "peasant", "potter", "peasant", "peasant"];
const vote: Pose = { right: [48, -130, 36, -168] };
export const deciders: Picture = {
	label: "Zwölf Menschen; wer entscheiden darf, steht in Farbe auf gelbem Grund und hebt die Hand, die anderen sind blass",
	art: `<rect width="800" height="400" fill="#eee7d6"/>${[egypt, then, now]
		.map((all, d) =>
			when(
				`d${d}`,
				all
					.map((who, i) => {
						const may = d === 2 || who === "pharaoh" && d === 0 || (d === 1 && (who === "citizen" || who === "speaker"));
						const [x, y] = spots[i];
						return may
							? `<ellipse cx="${x}" cy="${y - 4}" rx="50" ry="14" fill="#ffd24a"/>${person(who, x, y, 0.72, vote)}`
							: `<g opacity=".3">${person(who, x, y, 0.72)}</g>`;
					})
					.join(""),
			),
		)
		.join("")}${["Ägypten: der Pharao", "Athen: die Bürger", "Heute: alle ab 18"].map((name, d) => when(`d${d}`, label(400, 34, name, "#fffdf6", [BROWN, BLUE, GREEN][d], 42))).join("")}`,
};
/** Left: everybody votes on the matter. Right: people choose someone. */
export const twoKinds: Picture = {
	label: "Links stimmen Bürger mit erhobener Hand selbst ab, rechts wirft eine Frau einen Stimmzettel in eine Urne, darüber sitzen Abgeordnete",
	art: `<path d="M0 0H396V400H0Z" fill="#cfe4f4"/><path d="M404 0H800V400H404Z" fill="#dcefd6"/><path d="M0 330H396V400H0Z" fill="#c9b27a"/><path d="M404 330H800V400H404Z" fill="#b9b3a6"/>${[60, 150, 240, 330].map((x, i) => person(i % 2 ? "speaker" : "citizen", x, 384, 0.95, vote)).join("")}${label(198, 50, "direkt", "#fffdf6", BLUE, 48)}
	${person("mother", 490, 388, 0.95, { right: [46, -110, 66, -106] })}${at(586, 388, `<path d="M-46 0V-90H46V0Z" fill="#8a94a0"/><path d="M-52-90H52V-102H-52Z" fill="#5b6472"/><path d="M-20-98H20" stroke="#2a2430" stroke-width="6"/><path d="M-26-134H22V-100H-26Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="3" transform="rotate(-6)"/>${at(-2, -118, tick(RED, 0.6))}`)}<path d="M650 250H700M684 234L704 250 684 266" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(-50 676 250)"/>${[690, 750].map((x, i) => person(i ? "herder" : "karim", x, 214, 0.5)).join("")}<path d="M650 214H796V176H650Z" fill="#8a5a32"/>${label(560, 50, "gewählt", "#fffdf6", GREEN, 48)}`,
};

/* ---------- the legacy ---------- */
export const legacy: Picture = {
	label: "Eine Stadt von heute: Rathaus mit Säulen, Theater mit zwei Masken, eine Läuferin mit Fackel, eine Tafel mit Dreieck und ein Plakat zur Wahl",
	art: `${outdoor("#9fd3ea", "#f0f4e6", "#a3c97c", "#b9b3a6")}${at(170, 300, '<path d="M-130 0H130V-14H-130ZM-122-112H122V-128H-122ZM-130-128L0-184 130-128Z" fill="#f1ead8"/><path d="M-110-14V-112M-66-14V-112M-22-14V-112M22-14V-112M66-14V-112M110-14V-112" stroke="#e0d6bd" stroke-width="20"/><path d="M-14-14V-70H14V-14Z" fill="#7a5236"/><circle cy="-148" r="12" fill="#2f5fa8"/>')}
	${at(420, 300, `<path d="M-90 0V-150H90V0Z" fill="#8f3f4a"/><path d="M-98-150H98V-166H-98Z" fill="#6b2c36"/><path d="M-24 0V-56H24V0Z" fill="#3f1a22"/>${at(-38, -104, '<path d="M-28-28C-10-34 10-34 28-28 32 10 14 34 0 34-14 34-32 10-28-28Z" fill="#fff6df"/><path d="M-16-10q6-8 12 0M4-10q6-8 12 0M-14 8Q0 26 14 8" stroke="#2a2430" stroke-width="5" fill="none" stroke-linecap="round"/>')}${at(38, -104, '<path d="M-28-28C-10-34 10-34 28-28 32 10 14 34 0 34-14 34-32 10-28-28Z" fill="#cfe0ec"/><path d="M-16-6q6-8 12 0M4-6q6-8 12 0M-12 18Q0 4 12 18" stroke="#2a2430" stroke-width="5" fill="none" stroke-linecap="round"/>')}`)}
	${at(662, 300, `<path d="M-104 0V-160H104V0Z" fill="#e8dfcc"/><path d="M-84-140H84V-44H-84Z" fill="#2c5a4a" stroke="#8a5a32" stroke-width="7"/><path d="M-44-60V-120L30-60Z" fill="none" stroke="#fffdf6" stroke-width="5"/><path d="M-44-70h10v10" fill="none" stroke="#fffdf6" stroke-width="4"/>${at(52, -100, text("α β", 36, "#ffd76a"))}`)}
	${person("aylin", 300, 392, 0.86, { right: [50, -130, 56, -164], left: [-46, -104, -24, -84], holds: '<path d="M50-160L60-196H72L64-158Z" fill="#aab3c0"/><path d="M66-196C52-212 58-228 68-240 78-226 82-210 66-196Z" fill="#f28a22"/>' })}
	${at(566, 392, `<path d="M-60-70V0M60-70V0" stroke="#5b6472" stroke-width="8"/><rect x="-92" y="-92" width="184" height="72" rx="6" fill="#fffdf6" stroke="#5b6472" stroke-width="4"/>${at(0, -56, text("Wahl", 44, BLUE))}`)}
	${([["saeulen", 170, 92, "Säulen"], ["theater", 420, 104, "Theater"], ["mathe", 662, 112, "Mathematik"], ["spiele", 150, 366, "Olympia"], ["politik", 722, 366, "Politik"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", PURPLE, 36))).join("")}`,
};
