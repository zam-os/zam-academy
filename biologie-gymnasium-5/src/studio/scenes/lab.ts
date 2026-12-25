// The laboratory under the roof: a fair experiment, tools, reading errors,
// tests for substances, the microscope, models, charts, sources and Redi.
import { figure, goggles } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { blossom, leaf } from "./nature";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, beaker, bench, cross, grass, heart, lines, outdoor, room, sheet, steam, text, thermometer, tick } from "./props";

const card = "#fffdf6";
/* ---------- 1 yeast in a warm and a cold bath ---------- */
/** A conical flask on the origin, about 120 high. */
const flask = (liquid: string, inside = ""): string =>
	`<path d="M-13-120V-80L-43-10Q-46 0-36 0H36Q46 0 43-10L13-80V-120Z" fill="#f2f9fb" opacity=".85"/><path d="M-27-48H27L42-11Q45-1 35-1H-35Q-45-1-42-11Z" fill="${liquid}"/>${inside}<path d="M-13-120V-80L-43-10Q-46 0-36 0H36Q46 0 43-10L13-80V-120" fill="none" stroke="#7f9fb0" stroke-width="5" stroke-linejoin="round"/>`;
const balloon = (r: number): string =>
	`<path d="M-9 0H9L5-12H-5Z" fill="#c23b52"/><path d="M0-10C${-r * 1.3} ${-r * 0.7} ${-r * 1.1} ${-r * 2.3} 0 ${-r * 2.3} ${r * 1.1} ${-r * 2.3} ${r * 1.3} ${-r * 0.7} 0-10Z" fill="#e35a70"/><path d="M${-r * 0.5} ${-r * 1.4}Q${-r * 0.42} ${-r * 1.85} 0 ${-r * 1.95}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
const limp = '<path d="M-9 0H9L6-12C22-16 34-6 38 14 42 26 30 30 26 20 22 6 14 0 0-2-8-4-10-6-6-12Z" fill="#e35a70"/>';
const lump = (n: number): string =>
	Array.from({ length: n }, (_, i) => at(i * 25, 0, '<rect x="-10" y="-20" width="20" height="20" rx="3" fill="#fff" stroke="#a9b7bf" stroke-width="3"/>')).join("");
const bath = (warm: boolean, top: string, liquid = "#e8d3a4"): string =>
	`${warm ? at(0, -138, steam(120)) : ""}${beaker(160, 128, 0.7, warm ? "#f4c9a0" : "#b5d9ee", at(0, -10, `${flask(liquid, '<g class="bubbles" fill="#fff" opacity=".9"><circle cx="-12" cy="-22" r="4"/><circle cx="8" cy="-32" r="3"/><circle cx="18" cy="-16" r="4"/></g>')}${at(0, -120, top)}`))}`;
export const yeast: Picture = {
	label:
		"Zwei Kolben mit Hefe, Zucker und Wasser stehen in Wasserbädern; auf jedem Kolben sitzt ein roter Luftballon",
	art: `${room}${bench(330)}
	${at(170, 332, bath(false, balloon(24)))}${at(262, 330, lump(1))}
	${at(430, 332, `${when("t0+z0", bath(false, balloon(24)))}${when("t0+z1", bath(false, balloon(34)))}${when("t1+z0", bath(true, balloon(48)))}${when("t1+z1", bath(true, balloon(58)))}`)}${when("z0", at(522, 330, lump(1)))}${when("z1", at(522, 330, lump(3)))}
	${label(170, 368, "20 °C", card, BLUE)}${when("t0", label(430, 368, "20 °C", card, BLUE))}${when("t1", label(430, 368, "35 °C", card, RED))}
	${when("!k", at(690, 392, figure("romy", { coat: true, mood: "think", glance: -4, left: [-46, -96, -36, -124] }), 1.4))}
	${when("k", `${at(676, 332, bath(true, limp, "#dcebf0"))}${label(676, 368, "ohne Hefe", card, INK, 38)}${label(676, 90, "Kontrolle", card, GREEN, 38)}`)}
	${when("n", `${label(300, 60, "dreimal wiederholt", card, GREEN, 40)}`)}`,
};

/* ---------- 2 the tools and the rules ---------- */
const rack = `<path d="M-52 0H52M-44-6V-74M44-6V-74" stroke="#a8753f" stroke-width="12" stroke-linecap="round"/>${[-22, 16].map((x, i) => `<path d="M${x - 10}-140V-20a10 10 0 0 0 20 0V-140" fill="#eef6f8" stroke="#7f9fb0" stroke-width="4"/><path d="M${x - 8}-${i ? 60 : 84}V-20a8 8 0 0 0 16 0V-${i ? 60 : 84}Z" fill="${i ? "#e79a7c" : "#9fcf8a"}"/>`).join("")}<path d="M-50-72H50" stroke="#c98f5a" stroke-width="11" stroke-linecap="round"/>`;
const balance = `<path d="M-60 0H60L50-34H-50Z" fill="#4a5a7a"/><rect x="-42" y="-28" width="84" height="22" rx="4" fill="#dff0d8"/><rect x="-62" y="-46" width="124" height="12" rx="6" fill="#c5d0d6"/>`;
const bowl = '<path d="M-38-20H38C36 0 18 4 0 4S-36 0-38-20Z" fill="#e9eef0" stroke="#93a5ae" stroke-width="4"/>';
const seeds = '<g fill="#8f4632"><ellipse cx="-16" cy="-22" rx="9" ry="6"/><ellipse cx="2" cy="-27" rx="9" ry="6"/><ellipse cx="18" cy="-22" rx="9" ry="6"/><ellipse cx="-6" cy="-20" rx="9" ry="6"/></g>';
const GEAR: [id: string, name: string, x: number, y: number][] = [
	["glas", "Becherglas", 124, 160],
	["reag", "Reagenzglas", 226, 98],
	["kolben", "Erlenmeyerkolben", 400, 36],
	["thermo", "Thermometer", 530, 98],
	["waage", "Waage", 700, 160],
];
export const gear: Picture = {
	label:
		"Labortisch mit Becherglas, Reagenzgläsern im Ständer, Erlenmeyerkolben, Thermometer in einem Wasserglas und einer Waage",
	art: `${room}${bench()}
	${at(90, 322, beaker(108, 132, 0.55, "#a9d8ea", '<path d="M14-30h22M14-50h22M14-70h22" stroke="#7f9fb0" stroke-width="4"/>'))}${at(238, 318, rack)}${at(386, 322, flask("#c9b3e6"), 1.1)}
	${at(536, 322, `${beaker(92, 96, 0.68, "#a9d8ea")}${at(4, -22, thermometer(150, 66))}`)}${at(694, 318, `${balance}${at(0, -50, `${bowl}${seeds}`)}`)}
	${GEAR.map(([id, name, x, y]) => when(id, label(x, y, name, card, INK, 38), "drop-in")).join("")}`,
};
export const rules: Picture = {
	label:
		"Links Malik im Labor mit Kittel und Schutzbrille, rechts Romy auf der Wiese mit einer Lupe vor einem Käfer",
	art: `<svg x="0" y="0" width="394" height="400" viewBox="0 0 394 400">${room}${bench(330)}${at(112, 400, figure("malik", { coat: true, wears: goggles(), right: [46, -104, 58, -84] }), 1.7)}${at(270, 334, beaker(100, 104, 0.5, "#a9d8ea"))}${at(270, 226, steam(56))}</svg>
	<svg x="406" y="0" width="394" height="400" viewBox="0 0 394 400">${outdoor()}${at(80, 344, grass(0, 0))}${at(300, 372, grass(0, 0))}${at(246, 318, blossom(20))}${at(320, 330, blossom(18, "#ffe07a"))}${at(110, 396, figure("romy", { mood: "talk", glance: 4, right: [52, -92, 66, -72] }), 1.6)}${at(252, 344, '<ellipse rx="24" ry="17" fill="#d2423a"/><path d="M0-17V17" stroke="#2a2430" stroke-width="4"/><circle cx="-23" r="9" fill="#2a2430"/><g fill="#2a2430"><circle cx="-8" cy="-6" r="4"/><circle cx="10" cy="-5" r="4"/><circle cx="-6" cy="7" r="4"/><circle cx="11" cy="7" r="4"/></g>')}</svg>
	${label(196, 42, "Schutzbrille auf!", card, BLUE, 38)}${label(604, 42, "Nur anschauen!", card, GREEN, 38)}`,
};
const shown = (look: string, value: string): string =>
	when(look, `<rect x="-116" y="-84" width="232" height="66" rx="8" fill="#dff0d8"/>${at(0, -50, text(value, 52, "#1e3a2a"))}`);
export const weigh: Picture = {
	label: "Eine große Laborwaage mit Anzeige; darauf steht eine Schale",
	art: `${room}${bench(340)}${at(400, 342, `<path d="M-190 0H190L164-100H-164Z" fill="#4a5a7a"/>${shown("s0+n0", "48,0 g")}${shown("s1+n0", "60,5 g")}${shown("s0+n1", "0,0 g")}${shown("s1+n1", "12,5 g")}<rect x="-196" y="-122" width="392" height="24" rx="11" fill="#c5d0d6"/><circle cx="144" cy="-50" r="16" fill="#e0912c"/>${at(0, -134, `${bowl}${when("s1", seeds)}`, 2.6)}`)}
	${when("n1", label(650, 60, "auf null gestellt", card, GREEN, 38), "drop-in")}`,
};

/* ---------- 3 who looks at a slant reads something else ---------- */
const eyeAt = '<path d="M-46 0Q-10-34 40 0-10 34-46 0Z" fill="#fff" stroke="#33415c" stroke-width="5"/><circle cx="8" r="15" fill="#4f7fb8"/><circle cx="12" r="7" fill="#1c1c28"/>';
export const slant: Picture = {
	label:
		"Von der Seite gesehen: links ein Auge, in der Mitte die rote Säule eines Thermometers, dahinter die Skala",
	art: `${room}<rect y="372" width="800" height="28" fill="#8d6f56"/>
	<rect x="560" y="30" width="96" height="330" rx="10" fill="#fffdf6" stroke="#8a9aa8" stroke-width="5"/>${[26, 24, 22, 20, 18].map((value, i) => `<path d="M560 ${68 + i * 62}h24" stroke="#33415c" stroke-width="5"/>${at(618, 70 + i * 62, text(String(value), 38, INK))}`).join("")}
	<rect x="396" y="40" width="34" height="320" rx="17" fill="#eef6f8" stroke="#8a9aa8" stroke-width="5"/><path d="M413 192V340" stroke="#d2423a" stroke-width="17" stroke-linecap="round"/>
	${when("0", '<path d="M166 98L413 192 560 248" stroke="#d2423a" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>')}${when("1", '<path d="M166 192H560" stroke="#2f9a4c" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>')}${when("2", '<path d="M166 286L413 192 560 136" stroke="#d2423a" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>')}
	${move("0:120,80,1.2,21 1:120,192,1.2 2:120,304,1.2,-21", eyeAt)}
	${when("0", `${at(716, 254, cross("#d2423a", 1.7))}${label(276, 44, "20 °C?", card, RED)}`)}${when("1", `${at(716, 192, tick("#2f9a4c", 1.8))}${label(276, 126, "22 °C", card, GREEN)}`)}${when("2", `${at(716, 130, cross("#d2423a", 1.7))}${label(276, 354, "24 °C?", card, RED)}`)}`,
};
export const twoDishes: Picture = {
	label: "Zwei Schalen mit Kresse: eine steht am hellen Fenster, die andere im dunklen Schrank; die Gießkannen sind verschieden voll",
	art: `${room}<rect x="40" y="40" width="250" height="190" rx="6" fill="#fff"/><rect x="54" y="54" width="222" height="162" fill="#c6ebf8"/><circle cx="220" cy="96" r="26" fill="#ffc94d"/><path d="M54 228L30 330H340L276 228Z" fill="#fff3c0" opacity=".6"/>
	<rect x="500" y="40" width="270" height="296" rx="8" fill="#7a5a3c"/><rect x="516" y="56" width="238" height="264" fill="#3b2c22"/>${bench(330)}
	${at(186, 334, `<path d="M-90-16H90L78 6H-78Z" fill="#eef6f8" stroke="#a9c4cf" stroke-width="4"/>${Array.from({ length: 9 }, (_, i) => at(-68 + i * 17, -16, `<path d="M0 0V-34" stroke="#a9cf7f" stroke-width="4"/>${at(0, -34, leaf(16, 8, "#4c9a3e"), 1, -60)}${at(0, -34, leaf(16, 8, "#4c9a3e"), 1, 60)}`)).join("")}`)}
	${at(634, 334, `<path d="M-90-16H90L78 6H-78Z" fill="#eef6f8" stroke="#a9c4cf" stroke-width="4"/>${Array.from({ length: 9 }, (_, i) => at(-68 + i * 17, -16, `<path d="M0 0Q6-40 ${i % 2 ? 6 : -4}-78" stroke="#f1edc9" stroke-width="4" fill="none"/>${at(i % 2 ? 6 : -4, -78, leaf(14, 6, "#e9d774"), 1, 50)}`)).join("")}`)}
	${label(186, 368, "viel Wasser", card, BLUE, 38)}${label(610, 368, "wenig Wasser", card, BROWN, 38)}${at(400, 170, `<circle r="50" fill="#fffdf6"/>${text("?", 78, RED)}`)}`,
};

/* ---------- 4 two tests on three samples ---------- */
const drop = (colour: string): string => `<path d="M0-26C-12-10-16 2-10 10A13 13 0 0 0 10 10C16 2 12-10 0-26Z" fill="${colour}"/>`;
const pipette = `${at(0, 0, '<path d="M-7 0V-70H7V0L0 18Z" fill="#c98a4a" stroke="#7f9fb0" stroke-width="4"/><path d="M-13-70C-16-112 16-112 13-70Z" fill="#33415c"/>')}`;
const SAMPLE = [
	'<path d="M-96-16C-90-48-34-54 10-50 60-48 98-34 96-10 92 14 40 22-6 20-54 20-100 10-96-16Z" fill="#f3e2a6" stroke="#b98a4a" stroke-width="7"/>',
	'<path d="M-70 14C-66-14-40-34 0-34S66-14 70 14Z" fill="#fff" stroke="#c9d3d8" stroke-width="5"/><path d="M-30-10h8M-6-22h8M14-6h8M-14 2h8M34-6h6" stroke="#c9d3d8" stroke-width="4" stroke-linecap="round"/>',
	'<path d="M-72-28L44-40 80-22 80 10-38 20-72 4Z" fill="#ffe27a" stroke="#d3a92e" stroke-width="5" stroke-linejoin="round"/><path d="M-72-28L-38-14 80-22M-38-14V20" fill="none" stroke="#d3a92e" stroke-width="4"/>',
];
const NAMES = ["Kartoffel", "Traubenzucker", "Butter"];
const spill = (colour: string): string => `<path d="M-42-16C-36-34 6-36 30-28 50-22 46-2 22 2-6 6-44 2-42-16Z" fill="${colour}"/>`;
export const proofs: Picture = {
	label:
		"Auf dem Labortisch liegt eine Probe; darüber hängt eine Pipette mit brauner Iod-Lösung oder daneben ein Blatt Papier vor einer Lampe",
	art: `${room}${bench(322)}${at(290, 330, '<ellipse cy="12" rx="142" ry="24" fill="#a9c4cf"/><ellipse cy="4" rx="142" ry="24" fill="#f6fbfc" stroke="#a9c4cf" stroke-width="4"/>')}
	${SAMPLE.map((art, i) => when(`p${i}`, at(290, 312, art))).join("")}
	${when("t0", `${at(290, 210, pipette, 1.2)}${at(290, 260, drop("#b5651d"), 0.8)}${when("p0", at(290, 304, spill("#1f1a45")))}${when("p1 p2", at(290, 300, spill("#b5651d")))}`)}
	${when("t1", `${at(640, 90, '<circle r="66" fill="#fff2a8" opacity=".7"/><path d="M-26-20A34 34 0 1 1 26-20 30 30 0 0 0 14 14H-14A30 30 0 0 0-26-20Z" transform="translate(0 4)" fill="#ffd95a"/><rect x="-14" y="22" width="28" height="22" rx="5" fill="#8a94a0"/>')}${at(600, 236, `<rect x="-120" y="-92" width="240" height="184" rx="4" fill="#efe6cf" stroke="#cfc3a8" stroke-width="4"/>${when("p2", '<ellipse rx="58" ry="46" fill="#fffbe2" stroke="#e6d9a8" stroke-width="4"/>')}`)}`)}
	${when("t0+p0", `${at(610, 200, `<circle r="78" fill="#1f1a45"/>`)}${label(610, 318, "blauschwarz", card, INK, 40)}`, "drop-in")}${when("t0+p1 t0+p2", `${at(610, 200, `<circle r="78" fill="#b5651d"/>`)}${label(610, 318, "bleibt braun", card, BROWN, 40)}`, "drop-in")}
	${when("t1+p2", label(600, 362, "Fleck bleibt", card, GREEN, 40), "drop-in")}${when("t1+p0 t1+p1", label(600, 362, "kein Fleck", card, INK, 40), "drop-in")}
	${NAMES.map((name, i) => when(`p${i}`, label(290, 368, name, card, INK, 38))).join("")}`,
};
const straw = '<path d="M0 0L-34-190" stroke="#e35a70" stroke-width="11" stroke-linecap="round"/>';
const puffs = '<g class="bubbles" fill="#fff" opacity=".95"><circle cx="-6" cy="-22" r="7"/><circle cx="12" cy="-46" r="6"/><circle cx="-14" cy="-62" r="5"/></g>';
export const lime: Picture = {
	label: "Zwei Gläser mit Kalkwasser: Raumluft lässt es fast klar, Ausatemluft macht es milchig trüb",
	art: `${room}${bench(326)}${at(210, 330, `${beaker(150, 150, 0.7, "#d3ebf4", `${straw}${puffs}`)}`)}${at(560, 330, `${beaker(150, 150, 0.7, "#f7f7f2", `${straw}${puffs}`)}`)}${at(748, 400, figure("malik", { coat: true, wears: goggles(), mood: "talk", glance: -5 }), 1.5)}
	${label(210, 60, "Raumluft", card, BLUE)}${label(490, 60, "Ausatemluft", card, RED)}${label(210, 366, "fast klar", card, INK, 38)}${label(560, 366, "milchig trüb", card, INK, 38)}`,
};

/* ---------- 5 the microscope ---------- */
/** Which stop of the focus knob gives a sharp picture: 4x, 10x, 40x. */
export const FOCUS = [6, 7, 8] as const;
const MAGNIFY: [look: string, scale: number][] = [
	["0", 0.74],
	["b0+c0", 0.52],
	["b1+c0", 0.74],
	["b0+c1", 0.86],
	["b1+c1", 1.25],
	["b0+c2", 1.8],
	["b1+c2", 2.8],
];
const onion = (() => {
	let walls = "";
	let cores = "";
	for (let r = -7; r <= 7; r++) {
		walls += `M-330 ${r * 46 - 23}H330`;
		const shift = r % 2 ? 58 : 0;
		for (let k = -3; k <= 3; k++) {
			const x = k * 112 + shift - 20;
			if (Math.abs(x) < 330) walls += `M${x} ${r * 46 - 23}v46`;
			const core = x + 34 + ((k * 31 + r * 17) % 40);
			if (Math.abs(core) < 320) cores += `M${core} ${r * 46 + ((k * 7) % 9)}h.1`;
		}
	}
	return `<rect x="-330" y="-330" width="660" height="660" fill="#f6efd2"/><path d="${walls}" stroke="#b98f4a" stroke-width="5" fill="none"/><path d="${cores}" stroke="#a0562f" stroke-width="15" stroke-linecap="round"/>`;
})();
const cheek = (() => {
	const spots = [
		[4, 4],
		[-96, -52],
		[88, -70],
		[-70, 74],
		[104, 58],
		[-190, 20],
		[196, -12],
		[10, -150],
		[24, 142],
		[-170, -140],
		[184, -160],
		[-186, 150],
		[180, 170],
		[-290, -70],
		[290, 80],
		[-280, 90],
		[286, -100],
		[-80, -240],
		[100, -250],
		[-60, 240],
		[110, 250],
	];
	return `<rect x="-330" y="-330" width="660" height="660" fill="#f4f1ee"/>${spots
		.map(
			([x, y], i) =>
				`<g transform="translate(${x} ${y}) rotate(${i * 47})"><path d="M-46-8C-44-34-14-36 6-34 34-32 48-14 44 6 42 30 14 34-6 34-32 34-48 16-46-8Z" fill="#f0c9c9" stroke="#c98a8a" stroke-width="3"/><circle cx="${(i * 5) % 9}" r="9" fill="#8e4a78"/></g>`,
		)
		.join("")}`;
})();
const focusLooks = (from: number, to: number): string =>
	FOCUS.flatMap((sharp, lens) =>
		Array.from({ length: 11 }, (_, d) => d)
			.filter((d) => Math.abs(d - sharp) >= from && Math.abs(d - sharp) <= to)
			.map((d) => `c${lens}+d${d}`),
	).join(" ");
const blurred = (art: string): string =>
	`${when(focusLooks(3, 10), `<g style="filter:blur(13px)">${art}</g>`)}${when(focusLooks(1, 2), `<g style="filter:blur(4px)">${art}</g>`)}${when(`0 ${focusLooks(0, 0)}`, art)}`;
const seen = (art: string): string =>
	move(MAGNIFY.map(([look, scale]) => `${look}:610,204,${scale}`).join(" "), blurred(art));
const objective = (length: number, band: string): string =>
	`<path d="M-14 0H14V${length - 10}L8 ${length}H-8L-14 ${length - 10}Z" fill="#c5ccd6"/><rect x="-14" y="8" width="28" height="7" fill="${band}"/>`;
const LENSES: [number, string][] = [
	[24, "#d2423a"],
	[34, "#f2b632"],
	[48, "#3f8fd0"],
];
const revolver = LENSES.map(([length, band], i) => {
	const others = LENSES.filter((_, k) => k !== i);
	return when(
		i === 0 ? "0 c0" : `c${i}`,
		`${at(-20, 0, objective(others[0][0], others[0][1]), 1, 52)}${at(20, 0, objective(others[1][0], others[1][1]), 1, -52)}${objective(length, band)}`,
	);
}).join("");
const ring = (look: string, x: number, y: number, r: number): string =>
	when(look, `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e0912c" stroke-width="7"/>`);
export const microscope: Picture = {
	label:
		"Lichtmikroskop mit Okular, Objektiven, Objekttisch, Triebrad und Lampe; rechts der runde Blick hindurch auf Zellen",
	art: `${when("0 a0", seen(onion))}${when("a1", seen(cheek))}
	<path fill-rule="evenodd" d="M-9-9H809V409H-9ZM770 204a160 160 0 1 0-320 0 160 160 0 1 0 320 0Z" fill="#dbe9ee"/><rect y="366" width="800" height="34" fill="#f7f9f9"/><rect y="388" width="800" height="12" fill="#8d6f56"/>
	<circle cx="610" cy="204" r="160" fill="none" stroke="#26304a" stroke-width="16"/>
	<path d="M330 60C390 40 420 60 452 110" fill="none" stroke="#7d8fa3" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/>
	<path d="M182 330L166 262H218L202 330Z" fill="#fff2a8" opacity=".9"/>
	<path d="M212 74H256C330 96 340 240 300 350H244C276 240 268 158 212 140Z" fill="#33415c"/><rect x="88" y="344" width="232" height="30" rx="10" fill="#26304a"/><path d="M164 344V332a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v12Z" fill="#26304a"/><ellipse cx="192" cy="326" rx="20" ry="6" fill="#ffe07a"/>
	<rect x="166" y="58" width="52" height="94" rx="6" fill="#4a5a7a"/><rect x="173" y="20" width="38" height="44" rx="6" fill="#26304a"/><rect x="168" y="16" width="48" height="11" rx="5" fill="#141a2c"/>
	${at(192, 166, revolver)}<path d="M150 150H234L222 172H162Z" fill="#26304a"/>
	${move(`0:0,238 ${Array.from({ length: 11 }, (_, d) => `d${d}:0,${268 - d * 5}`).join(" ")}`, '<path d="M84 0H290V14H84Z" fill="#26304a"/><path d="M168 14H216L208 28H176Z" fill="#4a5a7a"/><rect x="130" y="-6" width="122" height="7" rx="2" fill="#a9d8ea"/><rect x="176" y="-8" width="32" height="4" fill="#d9a53f"/><path d="M116-3H146M236-3H266" stroke="#9aa7b8" stroke-width="6" stroke-linecap="round"/>')}
	<circle cx="292" cy="296" r="27" fill="#5d6f92"/><circle cx="292" cy="296" r="13" fill="#c5ccd6"/>
	${ring("oku", 192, 40, 36)}${ring("obj", 192, 190, 38)}${ring("tisch", 126, 246, 36)}${ring("trieb", 292, 296, 36)}${ring("licht", 192, 330, 36)}
	${when("c2+d9 c2+d10", `<path d="M160 214l-24-14M156 230l-28 4M226 214l24-14" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>${label(610, 60, "Vorsicht, Glas!", "#fffdf6", RED, 38)}`, "drop-in")}`,
};

/* ---------- 6 a fresh slide, and what a good drawing looks like ---------- */
const skinCells = (core: number): string => {
	let walls = "";
	let cores = "";
	for (let r = -3; r <= 3; r++) {
		walls += `M-130 ${r * 40 - 20}H130`;
		for (let k = -2; k <= 2; k++) {
			const x = k * 92 + (r % 2 ? 46 : 0);
			walls += `M${x} ${r * 40 - 20}v40`;
			cores += `M${x + 38 + ((k * 13 + r * 7) % 14)} ${r * 40 + ((k * 5) % 7)}h.1`;
		}
	}
	return `<path d="${walls}" stroke="#b98f4a" stroke-width="5" fill="none"/>${core ? `<path d="${cores}" stroke="#7a3f9a" stroke-width="16" stroke-linecap="round"/>` : ""}`;
};
export const slide: Picture = {
	label:
		"Ein Glasplättchen auf dem Labortisch, darüber rechts der runde Blick durch das Mikroskop",
	art: `${room}${bench(330)}<rect x="40" y="300" width="460" height="20" rx="4" fill="#cfe9f2" stroke="#7fb0c4" stroke-width="4"/>
	${when("1 2 3", '<path d="M170 300C176 262 220 248 270 248S364 262 370 300Z" fill="#8fcbe8" stroke="#4d9cc4" stroke-width="4"/>', "drop-in")}${when("4 5", '<path d="M136 300V288H404V300Z" fill="#8fcbe8"/>')}${when("5", '<path d="M136 300V288H404V300Z" fill="#a884c9"/>')}
	${when("2 3", '<path d="M200 288Q234 276 270 286T340 286" fill="none" stroke="#e3b23c" stroke-width="9" stroke-linecap="round"/>')}${when("4 5", '<path d="M200 295H340" stroke="#e3b23c" stroke-width="7" stroke-linecap="round"/>')}
	${when("2", at(388, 236, '<path d="M0 34L60-60M12 40L82-46" stroke="#8a94a0" stroke-width="9" stroke-linecap="round"/>'))}
	${since(3, move("3:140,292,1,-24 4:136,284,1,0", '<rect y="-8" width="268" height="11" rx="3" fill="#eef8fb" stroke="#7fb0c4" stroke-width="4"/>'))}${when("3", `<path d="M420 176C440 204 440 230 424 256M424 256l-5-22M424 256l20-10" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`)}
	${when("5", `${at(104, 268, drop("#7a3f9a"))}<path d="M406 298L470 250 492 270 430 318Z" fill="#fff" stroke="#cfc3a8" stroke-width="4"/>${arrow(200, 226, 340, 226, "#7a3f9a", 8)}`)}
	<clipPath id="slide-eye"><circle r="112"/></clipPath>${at(664, 178, `<circle r="112" fill="#f6efd2"/><g clip-path="url(#slide-eye)">${when("4", `<g opacity=".55">${skinCells(0)}</g>`)}${when("5", skinCells(1))}${when("0 1", '<rect x="-112" y="-112" width="224" height="224" fill="#e4edf1"/>')}${when("2 3", `<g style="filter:blur(7px)">${skinCells(0)}</g>`)}</g><circle r="112" fill="none" stroke="#26304a" stroke-width="14"/>`)}
	${["Objektträger", "Wassertropfen", "Zwiebelhaut", "Deckgläschen", "Luft ist draußen", "angefärbt"].map((word, i) => when(String(i), label(250, 56, word, card, i === 3 ? RED : i > 3 ? GREEN : BLUE), "drop-in")).join("")}`,
};
const pencil = `stroke="#3a3a44" stroke-width="4" fill="none" stroke-linejoin="round"`;
const wallLines = `<path d="M-150-90H100M-150-20H100M-150 50H100M-150-90V50M-60-90V-20M50-90V-20M-100-20V50M10-20V50M100-90V50" ${pencil}/>`;
const cores = (extra: string): string => [[-108, -54], [-10, -58], [76, -50], [-124, 16], [-42, 12], [58, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" ${extra}/>`).join("");
export const sketch: Picture = {
	label: "Ein Blatt mit einer Bleistiftzeichnung von Zellen der Zwiebelhaut und Beschriftungen auf der rechten Seite",
	art: `<rect width="800" height="400" fill="#cfae7c"/>${at(400, 200, sheet(740, 380))}
	${at(240, 214, `${wallLines}${when("gut", cores(`${pencil}`))}${when("schlecht", cores('fill="#a05fc4" stroke="#7a3f9a" stroke-width="4"'))}`)}
	${when("schlecht", '<path d="M92 126L176 192M104 126L180 184M122 126L180 172M142 126L180 156" stroke="#8a8a94" stroke-width="4"/>')}
	${when("gut", `${at(260, 62, text("Zwiebelhaut, 100-fach", 40))}<path d="M52 90H470" stroke="#3a3a44" stroke-width="3"/><path d="M340 150H500M314 232H500" ${pencil}/>${at(600, 152, text("Zellwand", 40))}${at(600, 234, text("Zellkern", 40))}`)}
	${when("schlecht", `<path d="M330 124L500 262M314 232L500 124" ${pencil}/>${at(600, 126, text("Zellwand", 40))}${at(600, 264, text("Zellkern", 40))}`)}
	${when("farbe", '<circle cx="230" cy="156" r="26" fill="none" stroke="#f0912c" stroke-width="7"/>')}${when("schatten", '<rect x="82" y="112" width="112" height="90" rx="14" fill="none" stroke="#f0912c" stroke-width="7"/>')}${when("kreuz", '<circle cx="418" cy="182" r="34" fill="none" stroke="#f0912c" stroke-width="7"/>')}${when("titel", '<rect x="60" y="30" width="420" height="62" rx="14" fill="none" stroke="#f0912c" stroke-width="7"/>')}
	${at(716, 350, '<path d="M-60 0L26-46 36-28-50 18Z" fill="#f2b632"/><path d="M-60 0L-50 18-80 22Z" fill="#f0d9b0"/><path d="M-70 11L-80 22-66 21Z" fill="#2a2430"/><path d="M26-46L36-28 46-33 36-51Z" fill="#e35a70"/>')}`,
};

/* ---------- 7 the bell jar and the real chest ---------- */
const bagAt = (x: number, s: number): string => at(x, 0, `<path d="M-6 0H6V14C${34 * s} ${26 * s} ${40 * s} ${96 * s} 0 ${100 * s}C${-40 * s} ${96 * s} ${-34 * s} ${26 * s}-6 14Z" fill="#e35a70"/><path d="M${-14 * s} ${40 * s}Q${-20 * s} ${60 * s}${-14 * s} ${76 * s}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>`);
const BAGS = [0.62, 0.86, 1.12];
export const bell: Picture = {
	label:
		"Links das Lungenmodell aus Glasglocke, zwei Luftballons und Gummihaut, rechts ein Oberkörper mit Lunge und Zwerchfell",
	art: `${room}${bench(372)}
	${at(170, 0, `<path d="M-120 316V150C-120 70-66 46 0 46S120 70 120 150V316" fill="#eef8fb" opacity=".75"/>${BAGS.map((s, i) => when(String(i), `${bagAt(-46, s).replace("translate(-46 0)", "translate(-46 158)")}${bagAt(46, s).replace("translate(46 0)", "translate(46 158)")}`)).join("")}<path d="M0 20V124L-46 160M0 124L46 160" fill="none" stroke="#6f8fa8" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M-120 316V150C-120 70-66 46 0 46S120 70 120 150V316" fill="none" stroke="#7f9fb0" stroke-width="7"/>${["C-60 308 60 308 120 316", "C-60 344 60 344 120 316", "C-60 384 60 384 120 316"].map((d, i) => when(String(i), `<path d="M-120 316${d}" fill="none" stroke="#d99a1c" stroke-width="12" stroke-linecap="round"/>`)).join("")}`)}
	${at(596, 0, `<path d="M-34 60V20H34V60C96 64 130 84 142 150L150 372H-150L-142 150C-130 84-96 64-34 60Z" fill="#f6d5bc"/>${[0.8, 0.95, 1.1].map((s, i) => when(String(i), `<g transform="translate(0 118) scale(${s})"><path d="M-14 6C-34-22-72 0-84 60-90 116-86 150-70 150-46 150-22 138-14 110Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="4"/><path d="M14 6C34-22 72 0 84 60 90 116 86 150 70 150 46 150 22 138 14 110Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="4"/></g>`)).join("")}<path d="M0 14V112L-34 146M0 112L34 146" fill="none" stroke="#6f8fa8" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>${["Q0 196 112 300", "Q0 238 112 306", "Q0 290 112 312"].map((d, i) => when(String(i), `<path d="M-112 ${[300, 306, 312][i]}${d}" fill="none" stroke="#a8433c" stroke-width="12" stroke-linecap="round"/>`)).join("")}`)}
	${when("1 2", `${arrow(170, 348, 170, 392, "#33415c", 9)}${arrow(370, 84, 370, 134, BLUE, 9)}`)}${when("2", label(370, 42, "Luft strömt ein", card, BLUE, 38), "drop-in")}
	${when("teile", `<path d="M330 190L250 206M430 190L514 206M300 300L270 322M450 300L498 312" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${label(380, 190, "Lunge", card, RED, 38)}${label(380, 288, "Zwerchfell", card, BROWN, 38)}`)}`,
};
export const twoModels: Picture = {
	label: "Links ein Torso zum Aufklappen mit Organen, rechts ein Arm aus Pappe mit Gummibändern",
	art: `${room}${bench(340)}${at(200, 340, `<path d="M-60 0V-30H60V0Z" fill="#6b4a2a"/><path d="M-22-236V-262H22V-236C64-232 88-216 92-172L84-30H-84L-92-172C-88-216-64-232-22-236Z" fill="#f0c9a8" stroke="#b98a62" stroke-width="5"/><path d="M-52-206H52V-52H-52Z" fill="#fbe9dc" stroke="#b98a62" stroke-width="4"/><path d="M-8-196C-24-206-44-186-46-150-46-132-20-134-8-146ZM8-196C24-206 44-186 46-150 46-132 20-134 8-146Z" fill="#ef9fa0"/>${at(4, -156, heart(0.9))}<path d="M-6-128C16-136 40-124 34-106 26-92 2-92-4-104Z" fill="#e79a7c"/><path d="M-34-90H30Q40-82 30-76H-28Q-38-70-28-64H34" fill="none" stroke="#c98a6c" stroke-width="10" stroke-linecap="round"/>`)}
	${at(560, 300, `<rect x="-16" y="-210" width="32" height="220" rx="8" fill="#d3a066" stroke="#9c6b35" stroke-width="4"/><g transform="rotate(-28)"><rect x="-16" y="-15" width="190" height="30" rx="8" fill="#d3a066" stroke="#9c6b35" stroke-width="4"/></g><path d="M16-190L62-42" stroke="#c23b33" stroke-width="13" stroke-linecap="round"/><path d="M-16-190L-10 8" stroke="#e3a29a" stroke-width="8" stroke-linecap="round"/><circle r="10" fill="#6b4a2a"/>`)}
	${label(200, 40, "zeigt den Bau", card, BLUE, 38)}${label(580, 40, "zeigt, wie es arbeitet", card, GREEN, 38)}`,
};

/* ---------- 8 the right diagram ---------- */
const axes = '<path d="M130 40V330H760" fill="none" stroke="#33415c" stroke-width="7" stroke-linecap="round"/>';
const PULSE: [string, number][] = [["Ruhe", 80], ["Gehen", 100], ["Rennen", 165]];
const HOURS: [number, number][] = [[8, 12], [10, 17], [12, 23], [14, 26], [16, 24], [18, 19]];
const hx = (hour: number): number => 190 + (hour - 8) * 47;
const dy = (degree: number): number => 330 - degree * 10;
export const charts: Picture = {
	label: "Kariertes Papier mit einem Diagramm; Werte und Darstellungsform lassen sich wechseln",
	art: `<rect width="800" height="400" fill="#fdfcf5"/><path d="${Array.from({ length: 19 }, (_, i) => `M${i * 44 + 4} 0V400`).join("")}${Array.from({ length: 10 }, (_, i) => `M0 ${i * 44 + 4}H800`).join("")}" stroke="#d5e3ea" stroke-width="2"/>${axes}
	${when("d0", `${PULSE.map(([name], i) => at(240 + i * 190, 366, text(name, 38))).join("")}${at(66, 60, text("Puls", 38))}`)}${when("d1", `${HOURS.map(([hour]) => at(hx(hour), 366, text(String(hour), 38))).join("")}${at(752, 366, text("Uhr", 38))}${at(66, 60, text("°C", 38))}`)}
	${when("d0+f0", `${PULSE.map(([, value], i) => `<rect x="${195 + i * 190}" y="${330 - value * 1.45}" width="90" height="${value * 1.45}" rx="4" fill="${["#6fb3a0", "#e0a53a", "#d2564a"][i]}"/>${at(240 + i * 190, 330 - value * 1.45 - 26, text(String(value), 38))}`).join("")}`)}
	${when("d0+f1", `<path d="M240 214L430 185 620 91" fill="none" stroke="#d2564a" stroke-width="8" stroke-dasharray="4 14" stroke-linecap="round"/>${at(430, 96, text("?", 90, RED))}`)}
	${when("d1+f0", `${HOURS.map(([hour, value]) => `<rect x="${hx(hour) - 26}" y="${dy(value)}" width="52" height="${value * 10}" rx="4" fill="#c5d3d8"/>`).join("")}${at(752, 120, text("?", 90, RED))}`)}
	${when("d1+f1", `<path d="M${HOURS.map(([hour, value]) => `${hx(hour)} ${dy(value)}`).join("L")}" fill="none" stroke="#2f7fd0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${HOURS.map(([hour, value]) => `<circle cx="${hx(hour)}" cy="${dy(value)}" r="10" fill="#2f7fd0" stroke="#fff" stroke-width="4"/>`).join("")}`)}`,
};
/** Heights the child can set for a column. */
export const BEATS = [60, 80, 100, 120, 140, 165];
export const columns: Picture = {
	label: "Ein leeres Säulendiagramm mit drei Säulen, deren Höhe sich einstellen lässt",
	art: `<rect width="800" height="400" fill="#fdfcf5"/><path d="${[60, 80, 100, 120, 140, 160].map((v) => `M130 ${330 - v * 1.7}H770`).join("")}" stroke="#c3d5de" stroke-width="3"/>${axes}${[60, 100, 140].map((v) => at(78, 330 - v * 1.7, text(String(v), 36))).join("")}
	${"abc".split("").map((id, k) => `${at(240 + k * 190, 366, text(PULSE[k][0], 38))}${BEATS.map((v, i) => when(`${id}${i}`, `<rect x="${195 + k * 190}" y="${330 - v * 1.7}" width="90" height="${v * 1.7}" rx="4" fill="${["#6fb3a0", "#e0a53a", "#d2564a"][k]}"/>`)).join("")}`).join("")}`,
};
export const report: Picture = {
	label: "Ein Versuchsprotokoll mit den vier Teilen Titel, Aufbau und Durchführung, Beobachtung und Auswertung",
	art: `<rect width="800" height="400" fill="#cfae7c"/>${at(400, 200, sheet(720, 380))}${["Titel", "Aufbau und Durchführung", "Beobachtung", "Auswertung"].map((word, i) => `<rect x="60" y="${24 + i * 90}" width="680" height="78" rx="10" fill="${["#e6f0fb", "#f6ecd6", "#e4f3e2", "#fbe6e0"][i]}"/><text x="84" y="${66 + i * 90}" dominant-baseline="central" font-size="40" font-weight="700" fill="${[BLUE, BROWN, GREEN, RED][i]}">${word}</text>`).join("")}${at(610, 56, lines(100, 2))}${at(640, 236, '<path d="M-46 0Q0-40 46 0 0 40-46 0Z" fill="#fff" stroke="#2c7040" stroke-width="6"/><circle r="15" fill="#2c7040"/>')}${at(640, 330, text("!", 60, RED))}`,
};

/* ---------- 9 four sources on the table ---------- */
const openBook = (cover: string, inside: string): string =>
	`<path d="M-104-78Q-52-98 0-78 52-98 104-78V66Q52 48 0 66-52 48-104 66Z" fill="#fffdf6" stroke="${cover}" stroke-width="8"/><path d="M0-78V66" stroke="#cdbb8e" stroke-width="4"/>${inside}`;
export const desk: Picture = {
	label: "Auf dem Tisch liegen ein Schulbuch, eine Kinderzeitschrift, eine bunte Saftwerbung und ein Zettel ohne Namen",
	art: `<rect width="800" height="400" fill="#c99c66"/><path d="M0 70H800M0 190H800M0 310H800" stroke="#a87b48" stroke-width="4" opacity=".5"/>
	${at(124, 186, openBook("#2f8f8b", `${at(-52, -14, leaf(56, 26), 1, 20)}${at(22, -44, lines(62, 5, "#7b8794", 21))}`))}
	${at(316, 214, `<rect x="-76" y="-104" width="152" height="204" rx="6" fill="#4d9cc4"/><rect x="-64" y="-52" width="128" height="140" rx="4" fill="#fffdf6"/>${at(0, -78, text("Natur", 38, "#fff"))}${at(0, 0, blossom(38))}${at(-44, 62, lines(88, 2, "#7b8794", 14))}`)}
	${at(500, 186, `<g transform="rotate(4)"><rect x="-80" y="-104" width="160" height="204" rx="8" fill="#ffd23f"/>${at(0, -8, `<path d="M-30-62H30V40a10 10 0 0 1-10 10H-20a10 10 0 0 1-10-10Z" fill="#f0912c"/><path d="M-20-62V-78H20V-62Z" fill="#e4483f"/>`)}${at(0, 72, text("Kauf!", 40, RED))}</g>`)}
	${at(688, 214, `<g transform="rotate(-5)">${sheet(140, 170, at(-48, -54, lines(96, 6, "#7b8794", 20)))}</g>`)}
	${when("buch", at(124, 316, tick("#2f7a3e", 1.8)), "drop-in")}${when("heft", at(316, 356, tick("#2f7a3e", 1.6)), "drop-in")}${when("werbung", at(500, 330, cross("#b8332a", 1.8)), "drop-in")}${when("zettel", at(688, 340, text("?", 70, "#5c2f7a")), "drop-in")}
	${when("fach", `${label(236, 44, "„Die Pflanze trinkt.“", card, BROWN, 38)}${label(420, 366, "„Die Wurzel nimmt Wasser auf.“", card, GREEN, 38)}`)}${when("beleg", `${label(130, 44, "Wer?", card, BLUE)}${label(316, 44, "Wann?", card, BLUE)}${label(500, 44, "Für wen?", card, BLUE)}${label(690, 44, "Belege?", card, BLUE)}`)}`,
};

/* ---------- 10 Redi and the maggots ---------- */
const meat = '<path d="M-46-6C-50-32-20-44 6-40 36-38 54-22 46-4 34 8-36 8-46-6Z" fill="#c9594f"/><path d="M-26-18Q0-32 26-18" stroke="#f3cfc4" stroke-width="7" fill="none" stroke-linecap="round"/>';
const fly = '<g class="quiver"><ellipse cx="-7" cy="-7" rx="11" ry="6" fill="#dff1f8" transform="rotate(28)"/><ellipse cx="7" cy="-7" rx="11" ry="6" fill="#dff1f8" transform="rotate(-28)"/></g><ellipse rx="7" ry="11" fill="#2a2e3a"/><circle cy="-12" r="6" fill="#7a2f2a"/>';
const maggots = `<g fill="none" stroke="#fdf6dc" stroke-width="9" stroke-linecap="round"><path d="M-34-22q8-8 16 0M-6-34q8-8 16 0M18-18q8-8 16 0M-14-10q8-8 16 0"/></g>`;
const eggs = (y: number): string => `<g fill="#fff8d8" stroke="#c9b46a" stroke-width="1.5">${[-24, -10, 4, 18].map((x, i) => `<ellipse cx="${x}" cy="${y - (i % 2) * 5}" rx="6" ry="3.5"/>`).join("")}</g>`;
const jar = `<path d="M-74-190V-14a14 14 0 0 0 14 14H60a14 14 0 0 0 14-14V-190" fill="#eef8fb" opacity=".75"/>`;
const rim = `<path d="M-74-190V-14a14 14 0 0 0 14 14H60a14 14 0 0 0 14-14V-190" fill="none" stroke="#7f9fb0" stroke-width="6"/><path d="M-82-192H82" stroke="#7f9fb0" stroke-width="8" stroke-linecap="round"/>`;
const gauze = `<path d="M-90-176Q-86-206 0-204T90-176L78-180Q0-190-78-180Z" fill="#f2ead2" stroke="#b9a878" stroke-width="3"/><path d="M-70-196L-60-180M-40-201L-32-184M-8-204L-2-186M24-203L28-185M54-198L56-181" stroke="#b9a878" stroke-width="3"/>`;
export const jars: Picture = {
	label: "Zwei Gläser mit Fleisch auf einem alten Holztisch: das linke ist offen, das rechte mit feinem Stoff bedeckt; Fliegen schwirren herum",
	art: `<rect width="800" height="400" fill="#e9d8b8"/><path d="M620 30H770V170H620Z" fill="#cfe5ea" stroke="#8a6a42" stroke-width="9"/><path d="M695 30V170M620 100H770" stroke="#8a6a42" stroke-width="6"/><rect y="330" width="800" height="70" fill="#8a6a42"/><rect y="330" width="800" height="12" fill="#a8855a"/>
	${at(230, 336, `${jar}${at(0, -8, meat, 1.2)}${when("1", at(0, -34, eggs(0)))}${since(2, at(0, -10, maggots, 1.2))}${rim}`)}${at(510, 336, `${jar}${at(0, -8, meat, 1.2)}${rim}${gauze}${when("1 2 3", eggs(-200))}`)}
	${move("0:150,80,2.2 1:236,266,2 2:130,100,2.2", fly)}${move("0:440,90,2.2 1:510,108,2 2:616,140,2.2", fly)}
	${["Tag 1", "Tag 2", "Tag 8", "Tag 8"].map((day, i) => when(String(i), label(340, 40, day, card, BROWN))).join("")}
	${since(2, `${label(230, 366, "Maden", card, RED, 38)}${label(510, 366, "keine Maden", card, GREEN, 38)}`, "drop-in")}${when("3", `${label(650, 236, "Eier auf dem Stoff", card, INK, 36)}${arrow(610, 200, 560, 146, "#33415c", 7)}`)}`,
};
