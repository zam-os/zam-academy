// The laboratory: tools, leaves under the lens, the cress experiment, the
// microscope, a model arm, sources about the hare and the wolf question.
import { figure } from "../people";
import {
	forearm,
	forearmBones,
	hand,
	lowerSkin,
	muscles,
	upperBone,
	upperSkin,
} from "./arm";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import {
	bean,
	beechLeaf,
	hare,
	oakLeaf,
	pot,
	seed,
	sheep,
	wolf,
} from "./nature";
import { at, move, type Picture, since, when } from "./picture";
import {
	cross,
	grass,
	indoor,
	outdoor,
	pane,
	sheet,
	sun,
	text,
	tick,
	tree,
} from "./props";

const room = indoor("#dbe9ee", "#93a7ad", "#6f848b");
/** A white work top across the whole picture; things stand on y. */
const bench = (y: number): string =>
	`<rect y="${y}" width="800" height="${400 - y}" fill="#8d6f56"/><rect y="${y}" width="800" height="20" fill="#f7f9f9"/><rect y="${y + 20}" width="800" height="7" fill="#000" opacity=".12"/>`;
const petri = (w: number, inside = ""): string =>
	`<ellipse cy="8" rx="${w / 2}" ry="${w * 0.15}" fill="#a9c4cf"/><ellipse rx="${w / 2}" ry="${w * 0.15}" fill="#eef6f8" stroke="#a9c4cf" stroke-width="4"/>${inside}`;
const lens = (r = 60, inside = ""): string =>
	`<path d="M${r * 0.7} ${r * 0.7}L${r * 1.5} ${r * 1.5}" stroke="#5c4632" stroke-width="17" stroke-linecap="round"/><circle r="${r}" fill="#eef8fb"/>${inside}<circle r="${r}" fill="none" stroke="#33415c" stroke-width="9"/><path d="M${-r * 0.55} ${-r * 0.35}A${r * 0.66} ${r * 0.66} 0 0 1 ${-r * 0.1} ${-r * 0.65}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;

/* ---------- 1 tools ---------- */
const ruler = `<rect x="-13" y="-190" width="26" height="190" rx="3" fill="#f2c14a" stroke="#a87b1c" stroke-width="3"/><path d="${Array.from({ length: 18 }, (_, i) => `M-11 ${-10 - i * 10}h${i % 5 === 4 ? 16 : 9}`).join("")}" stroke="#6b4c10" stroke-width="3"/>`;
const scales = `<path d="M-62 0H62L50-38H-50Z" fill="#4a5a7a"/><rect x="-38" y="-30" width="76" height="22" rx="4" fill="#dff0d8"/><rect x="-66" y="-50" width="132" height="12" rx="6" fill="#c5d0d6"/>${at(-28, -58, seed())}${at(4, -58, seed("#8f4632"))}${at(32, -58, seed())}${at(-12, -70, seed())}${at(18, -70, seed("#8f4632"))}`;
const glass = (level: string): string =>
	`<path d="M-44-104V-6a6 6 0 0 0 6 6H38a6 6 0 0 0 6-6V-104" fill="#eef6f8" opacity=".9"/><path d="M-41-70H41V-6a4 4 0 0 1-4 4H-37a4 4 0 0 1-4-4Z" fill="#a9d8ea"/>${level}<path d="M-44-104V-6a6 6 0 0 0 6 6H38a6 6 0 0 0 6-6V-104" fill="none" stroke="#8fb0bd" stroke-width="5"/>`;
const thermometer = `<g transform="rotate(8)"><rect x="-9" y="-168" width="18" height="150" rx="9" fill="#fff" stroke="#8a9aa8" stroke-width="3"/><circle cy="-18" r="13" fill="#d2423a"/><path d="M0-18V-52" stroke="#d2423a" stroke-width="8"/><path d="M2-60h7M2-80h7M2-100h7M2-120h7M2-140h7" stroke="#8a9aa8" stroke-width="3"/>${when("3 all", '<path d="M0-18V-104" stroke="#d2423a" stroke-width="8"/>')}</g>`;
const stopwatch = `<rect x="-9" y="-112" width="18" height="18" rx="4" fill="#4a5a7a"/><path d="M38-88l12-12" stroke="#4a5a7a" stroke-width="10" stroke-linecap="round"/><circle cy="-48" r="48" fill="#4a5a7a"/><circle cy="-48" r="38" fill="#fffdf6"/><path d="M0-80v8M0-24v8M-32-48h8M24-48h8" stroke="#4a5a7a" stroke-width="4"/><g transform="translate(0 -48)">${move("0:0,0,1,0 4:0,0,1,180 5:0,0,1,0 all:0,0,1,180", '<path d="M0 6V-30" stroke="#d2423a" stroke-width="5" stroke-linecap="round"/>')}<circle r="5" fill="#2a2430"/></g>`;
const reading = (x: number, look: string, value: string): string =>
	when(`${look} all`, label(x, 76, value, "#fffdf6", INK, 38), "drop-in");
export const tools: Picture = {
	label:
		"Labortisch mit Bohnenpflanze und Meterstab, Waage mit Bohnensamen, Wasserglas mit Thermometer, Stoppuhr und Petrischale mit Lupe",
	art: `${room}${at(46, 40, pane(120, 90))}${bench(312)}
	${at(66, 312, `${pot(74, 56)}${at(0, -56, bean(118, 0, 3))}`)}${move("0:142,312 1:112,256 2:142,312 all:112,256", ruler)}
	${at(252, 312, scales)}
	${at(404, 312, glass(""))}${at(400, 312, thermometer)}
	${at(556, 312, stopwatch)}
	${at(706, 322, petri(140, `${at(-26, -4, seed("#b0563c", 0.8))}${at(8, 4, seed("#8f4632", 0.8))}${at(36, -6, seed("#b0563c", 0.8))}`))}${move("0:690,236,0.72 5:700,252 all:700,252", lens(56, `${when("5 all", at(0, 6, seed("#b0563c", 2.7)))}`))}
	${reading(104, "1", "12 cm")}${reading(252, "2", "5 g")}${reading(404, "3", "22 °C")}${reading(556, "4", "30 s")}${reading(700, "5", "groß")}`,
};
/* ---------- 2 leaves ---------- */
const badge = (x: number, y: number, value: string, colour: string): string =>
	label(x, y, value, "#fffdf6", colour, 36);
export const leaves: Picture = {
	label:
		"Zwei Laubblätter auf hellem Papier: links die Stieleiche mit Buchten am Rand, rechts die Rotbuche mit glattem Rand",
	art: `<rect width="800" height="400" fill="#d9c3a0"/><path d="M0 60H800M0 170H800M0 280H800M0 372H800" stroke="#b89a6e" stroke-width="4" opacity=".4"/>
	${at(210, 200, sheet(350, 372))}${at(590, 200, sheet(350, 372))}
	${at(200, 348, oakLeaf(300))}${at(600, 330, beechLeaf(290))}
	${at(80, 356, text("1", 44, BROWN))}${at(740, 356, text("2", 44, BROWN))}
	${when("rand", `<path d="M116 66q-16 18-2 34t-2 36" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>${badge(116, 34, "Buchten", RED)}`)}
	${when("glatt", `<path d="M693 118q10 40-2 84" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>${badge(684, 44, "glatt", RED)}`)}
	${when("stiel", badge(302, 356, "kurzer Stiel", BLUE))}
	${when("adern", badge(492, 44, "Adern", GREEN))}`,
};

/* ---------- 3 the cress experiment ---------- */
const next = (seedValue: number) => () => {
	seedValue = (seedValue * 16807) % 2147483647;
	return seedValue / 2147483647;
};
const SEEDS = (() => {
	const random = next(23);
	return Array.from({ length: 20 }, (_, i) => {
		const angle = i * 2.4;
		const reach = 22 + Math.sqrt(i / 20) * 78;
		return [
			Math.round(Math.cos(angle) * reach),
			Math.round(Math.sin(angle) * reach * 0.26),
			0.85 + random() * 0.3,
		];
	}).sort((a, b) => a[1] - b[1]);
})();
const seeds = SEEDS.map(
	([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#8a4a26"/>`,
).join("");
const sprouts = (height: number, stem: string, leaf: string, spread: number) =>
	SEEDS.map(([x, y, s], i) => {
		const h = height * s;
		const lean = (i % 2 ? 1 : -1) * height * 0.08;
		return `<path d="M${x} ${y}q${lean} ${-h / 2} ${lean / 2} ${-h}" fill="none" stroke="${stem}" stroke-width="4" stroke-linecap="round"/><g transform="translate(${x + lean / 2} ${y - h})"><ellipse cx="${-spread}" cy="-3" rx="${spread}" ry="${spread * 0.55}" fill="${leaf}"/><ellipse cx="${spread}" cy="-3" rx="${spread}" ry="${spread * 0.55}" fill="${leaf}"/></g>`;
	}).join("");
const dish = (after: string): string =>
	`${petri(250, '<ellipse rx="112" ry="29" fill="#fdfefe"/>')}${when("0 1 2 3", seeds)}${since(4, after)}`;
const cover = `<path d="M-140 20V-150H140V20Z" fill="#7a5a3c"/><path d="M-140-150L-116-176H164L140-150Z" fill="#94714e"/><path d="M140-150L164-176V-6L140 20Z" fill="#5f452d"/>${at(0, -62, `<circle r="34" fill="#94714e"/><path d="M12-26A28 28 0 1 0 12 26 22 22 0 0 1 12-26Z" fill="#ffe6a3"/>`)}`;
const drops = `<g fill="#4f9fd0">${[-60, 0, 60].map((x) => `<path d="M${x}-66c-10 14-12 20 0 26 12-6 10-12 0-26Z"/>`).join("")}</g>`;
export const cress: Picture = {
	label:
		"Zwei Schalen mit Kressesamen: die linke steht im Licht, über die rechte kommt ein lichtdichter Karton",
	art: `${room}${at(120, 46, pane(180, 120, "#bfe6f5"))}${sun(250, 74, 20)}<path d="M150 170L70 318H350L290 170Z" fill="#fff3c0" opacity=".5"/>${bench(330)}
	${at(210, 338, dish(sprouts(44, "#a9cf7f", "#4c9a3e", 9)))}${at(560, 338, dish(sprouts(96, "#f1edc9", "#e9d774", 6)))}
	${when("1", at(390, 120, `<circle r="62" fill="#fffdf6"/>${text("?", 92, BLUE)}`), "drop-in")}
	${when("2", `<circle cx="470" cy="256" r="8" fill="#fff"/><circle cx="484" cy="232" r="12" fill="#fff"/>${at(560, 126, `<rect x="-130" y="-84" width="260" height="168" rx="60" fill="#fff"/>${at(-52, 44, `<rect x="-44" y="-100" width="88" height="104" rx="6" fill="#4b3a2c"/><path d="M-12 0V-44M10 0V-36" stroke="#f1edc9" stroke-width="6" stroke-linecap="round"/><path d="M-22-46h20M0-38h20" stroke="#e9d774" stroke-width="9" stroke-linecap="round"/>`)}${at(66, 4, text("?", 84, BLUE))}`)}`, "drop-in")}
	${when("3", at(210, 338, drops))}
	${move("0:560,-220 3:560,346 4:560,-220", cover)}
	${when("3", label(400, 60, "nur das Licht ist anders", "#fffdf6", INK, 38), "drop-in")}
	${since(4, `${label(214, 238, "kurz, grün", "#fffdf6", GREEN, 38)}${label(566, 180, "lang, blass", "#fffdf6", BROWN, 38)}`)}`,
};

/* ---------- 4 the microscope ---------- */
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
	<circle cx="292" cy="296" r="25" fill="#5d6f92"/><circle cx="292" cy="296" r="13" fill="#9aa7b8"/>
	${ring("oku", 192, 40, 36)}${ring("obj", 192, 190, 38)}${ring("tisch", 126, 246, 36)}${ring("trieb", 292, 296, 36)}${ring("licht", 192, 330, 36)}
	${when("c2+d9 c2+d10", `<path d="M160 214l-24-14M156 230l-28 4M226 214l24-14" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>${label(610, 60, "Vorsicht, Glas!", "#fffdf6", RED, 38)}`, "drop-in")}`,
};

/* ---------- 5 model and arm ---------- */

const POSES: [look: string, turn: number][] = [
	["0", 0],
	["1", -42],
	["2", 58],
	["3", 0],
];
const rubber = (turn: number, front: boolean): string => {
	const a = (turn * Math.PI) / 180;
	const along = (d: number): string => `${(d * Math.cos(a)).toFixed(1)} ${(d * Math.sin(a)).toFixed(1)}`;
	return `<path d="M16-190L${along(64)}" stroke="${front ? "#c23b33" : "#e3a29a"}" stroke-width="${front ? 15 : 8}" stroke-linecap="round"/><path d="M-16-190L${along(-30)}" stroke="${front ? "#e3a29a" : "#c23b33"}" stroke-width="${front ? 8 : 15}" stroke-linecap="round"/>`;
};
const slat = '<rect x="-34" y="-15" width="214" height="30" rx="8" fill="#d3a066" stroke="#9c6b35" stroke-width="4"/><path d="M-10-5H150M4 6H164" stroke="#b98448" stroke-width="3"/>';
export const armModel: Picture = {
	label:
		"Links ein Armmodell aus zwei Holzleisten mit zwei Gummibändern, rechts ein echter Arm mit Knochen und Muskeln",
	art: `${room}${bench(372)}
	${at(170, 262, `<rect x="-15" y="-212" width="30" height="226" rx="8" fill="#d3a066" stroke="#9c6b35" stroke-width="4"/>${forearm(POSES, slat)}${when("0 3", rubber(0, true))}${when("1", rubber(-42, true))}${when("2", rubber(58, false))}<circle r="13" fill="#8a94a0"/><path d="M-7 0H7" stroke="#4a5a7a" stroke-width="4"/>`)}
	${at(550, 268, `${upperSkin("#a8714d")}${forearm(POSES, `${lowerSkin("#a8714d")}${hand("#a8714d")}${forearmBones}`)}${upperBone}${when("0 3", muscles(0, "none"))}${when("1", muscles(-42, "biceps"))}${when("2", muscles(58, "triceps"))}`)}
	${label(290, 46, "Modell", "#fffdf6", BROWN, 38)}${label(672, 46, "echter Arm", "#fffdf6", BLUE, 38)}
	${when("3", `${at(356, 122, `<circle r="44" fill="#fffdf6"/>${cross()}`)}${label(356, 208, "keine Zellen", "#fffdf6", RED, 36)}${at(730, 330, tick("#2f9a4c", 1.4))}${at(690, 130, `<circle r="44" fill="#fffdf6"/><circle cx="-12" cy="-8" r="15" fill="#f0c9c9" stroke="#b86a6a" stroke-width="3"/><circle cx="14" cy="-10" r="14" fill="#f0c9c9" stroke="#b86a6a" stroke-width="3"/><circle cx="2" cy="14" r="15" fill="#f0c9c9" stroke="#b86a6a" stroke-width="3"/><g fill="#8e4a78"><circle cx="-12" cy="-8" r="4"/><circle cx="14" cy="-10" r="4"/><circle cx="2" cy="14" r="4"/></g>`)}`, "drop-in")}`,
};

/* ---------- 6 two sources about the hare ---------- */
export const sources: Picture = {
	label:
		"Ein Feldhase sitzt in der Ackerfurche; daneben stehen ein aufgeschlagenes Lexikon und ein bunter Werbeprospekt",
	art: `${outdoor("#cfe9f2", "#b9c98a")}<path d="M0 290Q200 262 400 286T800 276V400H0Z" fill="#a98458"/><path d="M0 330Q220 304 420 326T800 316M0 366Q240 342 440 362T800 352" stroke="#8a6740" stroke-width="7" fill="none"/>${sun(66, 54, 26)}${at(60, 286, grass(0, 0))}${at(330, 292, grass(0, 0))}
	${at(190, 352, hare(), 1.15)}
	${at(480, 260, `<path d="M-104-92Q-52-112 0-92 52-112 104-92V62Q52 44 0 62-52 44-104 62Z" fill="#fffdf6" stroke="#8a5a3a" stroke-width="7"/><path d="M0-92V62" stroke="#cdbb8e" stroke-width="4"/>${at(-52, -6, hare(), 0.36)}<path d="M20-60H86M20-38H86M20-16H76M20 6H86M20 28H66" stroke="#7b8794" stroke-width="7" stroke-linecap="round"/>`)}
	${at(694, 258, `<g transform="rotate(5)"><rect x="-76" y="-96" width="152" height="176" rx="8" fill="#ffd23f"/><path d="M0-88L14-62 44-70 36-42 64-28 36-14 44 14 14 6 0 32-14 6-44 14-36-14-64-28-36-42-44-70-14-62Z" fill="#e4483f"/>${at(0, -28, text("super!", 36, "#fff"))}<path d="M-40 46H40M-26 62H26" stroke="#e4483f" stroke-width="8" stroke-linecap="round"/></g>`)}
	${when("1", `${label(292, 40, "frisst Kräuter und Gräser", "#fffdf6", GREEN, 36)}${label(216, 108, "lange Hinterbeine", "#fffdf6", BLUE, 36)}${at(480, 108, tick("#2f9a4c", 1.7))}`, "drop-in")}
	${when("2", `${at(80, 118, text("?", 90, "#6b4a86"))}${at(330, 150, text("?", 90, "#6b4a86"))}${label(520, 52, "Kauf mich!", "#fffdf6", RED, 40)}${at(694, 132, cross("#d2423a", 1.7))}`, "drop-in")}`,
};

/* ---------- 7 the wolf and the sheep ---------- */
const fence = `<g stroke="#5c4632" stroke-width="8" stroke-linecap="round">${[330, 430, 530, 630, 730].map((x) => `<path d="M${x} 330V236"/>`).join("")}</g><path d="M330 250H800M330 274H800M330 298H800M330 320H800" stroke="#f0912c" stroke-width="4"/><path d="M330 250V330" stroke="#5c4632" stroke-width="8"/>`;
const guardDog = `<path d="M30-46C52-60 60-46 52-34" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round"/><path d="M-26-24V-4M-8-22V-4M20-22V-4M34-26V-4" stroke="#efe6d2" stroke-width="13" stroke-linecap="round"/><path d="M-38-44C-38-72-8-70 10-68 38-66 50-56 44-38 38-20 6-22-8-20-30-22-38-28-38-44Z" fill="#fffaf0"/><path d="M-66-72C-62-96-34-94-28-76-26-60-36-50-46-50-58-50-68-58-66-72Z" fill="#fffaf0"/><path d="M-38-90C-24-92-20-74-28-64-36-70-40-80-38-90Z" fill="#e3d7bd"/><circle cx="-67" cy="-66" r="5" fill="#26262b"/><circle cx="-52" cy="-76" r="3.500" fill="#26262b"/>`;
export const wolfCase: Picture = {
	label:
		"Weide am Waldrand mit drei Schafen und Schäferin Lechner; zwischen den Bäumen steht ein Wolf",
	art: `${outdoor("#cfe3ee", "#9cc27d")}${at(40, 250, tree("#4c7f52", 1.5))}${at(150, 236, tree("#5a8f5c", 1.3))}${at(250, 240, tree("#4c7f52", 1.1))}<path d="M0 262Q200 240 400 262T800 250V400H0Z" fill="#8fbb6d"/>
	${move("0:150,310,0.9 1:330,340,1 2:150,330,0.95 3:70,300,0.75", wolf().replace("<path", '<g transform="scale(-1 1)"><path') + "</g>")}
	${move("0:480,330 1:566,316 2:470,322 3:480,324", at(0, 0, sheep(), 1.05))}${move("0:586,352 1:646,352 2:580,352 3:590,356", at(0, 0, sheep(), 1.05))}${move("0:560,284 1:660,292 2:560,288 3:560,286", at(0, 0, sheep(), 0.9))}
		${when("3", at(400, 318, guardDog, 1.1), "drop-in")}
	${when("2 3", fence)}
	${at(746, 384, figure("lechner", { mood: "worried" }))}
	${when("1", `${at(470, 130, `<path d="M-6-40H6L3 10H-3Z" fill="${RED}"/><circle cy="24" r="8" fill="${RED}"/>`)}${label(560, 60, "Schafe in Gefahr", "#fffdf6", RED, 38)}`, "drop-in")}
	${when("2", label(520, 60, "Zaun schützt", "#fffdf6", GREEN, 38), "drop-in")}
	${when("3", `${label(430, 44, "besser geschützt,", "#fffdf6", GREEN, 38)}${label(430, 106, "aber mehr Arbeit", "#fffdf6", BROWN, 38)}`, "drop-in")}`,
};

/* ---------- making a fresh slide, for one explanation ---------- */
export const slide: Picture = {
	label:
		"Ein Glasplättchen mit einem Wassertropfen, darin ein dünnes Häutchen; ein kleines Deckgläschen senkt sich schräg darauf",
	art: `${room}${bench(330)}
	<rect x="150" y="300" width="500" height="20" rx="4" fill="#cfe9f2" stroke="#7fb0c4" stroke-width="4"/>
	<path d="M300 300C306 262 350 248 400 248 450 248 494 262 500 300Z" fill="#8fcbe8" stroke="#4d9cc4" stroke-width="4"/>
	<path d="M330 286Q364 274 400 284T470 284" fill="none" stroke="#e3b23c" stroke-width="9" stroke-linecap="round"/>
	<g transform="rotate(-24 296 292)"><rect x="296" y="284" width="250" height="10" rx="3" fill="#eef8fb" stroke="#7fb0c4" stroke-width="4"/></g>
	<path d="M560 176C586 206 586 238 566 266M566 266l-6-24M566 266l22-12" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
	<path d="M250 176L342 262M470 128L466 206" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
	${label(190, 150, "Wassertropfen", "#fffdf6", BLUE, 40)}${label(512, 96, "Deckgläschen", "#fffdf6", INK, 40)}${label(400, 366, "Objektträger", "#fffdf6", INK, 40)}`,
};
