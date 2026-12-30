// Illustrated boards at the quay. A beat changes the mathematics as well as the caption.
import { building } from "../buildings";
import { at } from "./picture";
import {
	box,
	dot,
	INK,
	BLUE,
	AMBER,
	TEAL,
	ORANGE,
	PAPER,
	line,
	stroke,
	text,
	times,
} from "./ink";
import { fmt } from "../../exercises/format";

const pale = "#cee3ec",
	dark = "#153949";
const label = (s: string) =>
	'<g class="diagram-caption">' +
	box(72, 297, 656, 69, dark, 23) +
	text(400, 330, s, 44, "#ffffff") +
	"</g>";
const board = (id: string) =>
	box(0, 0, 800, 400, "#b7e5f6") +
	dot(688, 48, 31, "#ffd567") +
	stroke("M22 38q12-12 24 1q8-11 20-10M124 38q15-9 24 1q15-16 30-10", dark, 4) +
	box(0, 215, 800, 185, "#66c6cd") +
	times(9, (i) =>
		stroke(`M${i * 96 - 15} ${245 + (i % 3) * 50}q20 13 40 0t40 0`, "#d6f7ee", 5),
	) +
	at(736, 217, building(id), 1.16) +
	'<path d="M0 204h103l-23 27H6Z" fill="#243a52"/><path d="M46 96V199H3Z" fill="#fff"/><path d="M52 121V199H96Z" fill="#d95235"/>' +
	box(104, 26, 564, 267, "#78523c", 24) +
	box(111, 33, 550, 253, PAPER, 19) +
	times(4, (i) => dot(128 + (i % 2) * 516, 49 + Math.floor(i / 2) * 221, 5, "#c6af8a"));
const bar = (n: number, filled: number, y = 110, second = 0) =>
	times(n, (i) =>
		box(
			150 + (i * 470) / n,
			y,
			470 / n - 3,
			95,
			i < filled ? BLUE : i < filled + second ? AMBER : pale,
			5,
		),
	);
const grid = (
	nx: number,
	ny: number,
	col: (x: number, y: number) => string,
	size = 22,
) =>
	times(nx * ny, (i) => {
		const x = i % nx,
			y = Math.floor(i / nx);
		return box(
			386 + (x - nx / 2) * size,
			160 + (y - ny / 2) * size,
			size - 2,
			size - 2,
			col(x, y),
			2,
		);
	});
const axis = (p: number, unit: number, jumps: number[] = [], start = 0, limit = 1) => {
	const x = (n: number) => 386 + unit * n;
	const n = Math.floor(220 / unit);
	return (
		line(150, 165, 622, 165) +
		times(2 * n + 1, (i) => line(x(i - n), 151, x(i - n), 179, INK, 3)) +
		text(386, 220, "0", 43) +
		text(x(-n), 220, fmt(-limit), 43) +
		text(x(n), 220, String(limit), 43) +
		jumps
			.map((end, j) => {
				const a = x(j ? jumps[j - 1] : start),
					b = x(end),
					s = Math.sign(b - a);
				return stroke(
					`M${a} 143Q${(a + b) / 2} 42 ${b} 134l${-s * 12}-26M${b} 134l${s * 7}-26`,
					j % 2 ? TEAL : BLUE,
					6,
				);
			})
			.join("") +
		dot(x(p), 165, 12, ORANGE)
	);
};
const stack = (
	x: number,
	y: number,
	w: number,
	h: number,
	d: number,
	front: string,
	top: string,
	side: string,
) =>
	at(
		x,
		y,
		`<g stroke="#20394d" stroke-width="2" stroke-linejoin="round"><path fill="${side}" d="M${w} 0l${d} -${d * 0.66}v-${h}l-${d} ${d * 0.66}Z"/><path fill="${top}" d="M0 -${h}l${d} -${d * 0.66}h${w}l-${d} ${d * 0.66}Z"/>${box(0, -h, w, h, front)}</g>`,
	);
const cube = (x: number, y: number, b: number, warm = false) =>
	stack(
		x,
		y,
		b,
		b,
		b * 0.48,
		warm ? "#ec8257" : "#62b9df",
		warm ? "#ffcf7e" : "#bddff6",
		warm ? "#b95331" : "#26788e",
	);
const block = (
	nx: number,
	ny: number,
	nz: number,
	size: number,
	show: (x: number, y: number, z: number) => boolean = () => true,
	warm: (x: number, y: number, z: number) => boolean = () => false,
) =>
	times(ny, (k) => {
		const y = ny - 1 - k;
		return times(nz, (z) =>
			times(nx, (x) =>
				show(x, y, z)
					? cube(
							386 + size * (x - (nx + ny * 0.48) / 2 + y * 0.48),
							250 - size * (z + y * 0.3168),
							size,
							warm(x, y, z),
						)
					: "",
			),
		);
	});
const net = (cells: number[][], color: (i: number) => string) =>
	cells
		.map(([x, y], i) =>
			box(
				240 + x * 73,
				53 + y * 72,
				70,
				69,
				color(i),
				6,
				'stroke="#284454" stroke-width="3"',
			),
		)
		.join("");
const cross = [
	[0, 1],
	[1, 1],
	[2, 1],
	[3, 1],
	[1, 0],
	[1, 2],
];
const bars = (data: number[], scale = 18) =>
	line(165, 248, 610, 248) +
	data
		.map(
			(n, i) =>
				box(186 + 105 * i, 247, 83, -n * scale, i % 2 ? TEAL : BLUE, 3) +
				text(227 + 105 * i, 220, String(n), 42, "white"),
		)
		.join("");
const crate = (x: number, y: number) =>
	box(x, y, 78, 80, "#da934c", 4, 'stroke="#724a2e" stroke-width="4"') +
	stroke(`M${x + 8} ${y + 8}l62 64m0-64l-62 64`, "#f8cb7d", 8);

type Scene = (step: number) => string;
const scenes: Record<string, Scene> = {
	"fraction-bar": (s) =>
		bar(8, s ? 3 : 0, 113, s === 2 ? 5 : 0) +
		label(["8 Plätze", "3/8 belegt", "5/8 frei"][s]),
	mixed: (s) =>
		times(2, (i) =>
			at(
				200 + 212 * i,
				67,
				box(0, 0, 152, 188, pale, 14) +
					times(4, (k) =>
						box(
							5,
							140 - k * 45,
							142,
							40,
							(i === 0 ? s > 0 : s === 2 && k < 3) ? "#e97639" : "#edf7fc",
							4,
						),
					) +
					stroke("M152 45h28q24 0 24 24v45q0 24-24 24h-28", INK, 6),
			),
		) + label(["4 Viertel je Krug", "4/4 l = 1 l", "7/4 l = 1 ¾ l"][s]),
	"part-whole": (s) =>
		times(
			5,
			(i) =>
				`<g opacity="${(s === 1 ? i === 0 : s === 2 || i < 3) ? 1 : 0.22}">${at(160 + i * 93, 119, crate(0, 0))}</g>`,
		) +
		label(["3 Kisten wiegen 18 kg", "1 Kiste wiegt 6 kg", "5 Kisten wiegen 30 kg"][s]),
	expand: (s) =>
		times(4, (i) => box(161 + i * 113, 85, 110, 150, i < 3 ? BLUE : pale, 4)) +
		times(s, (k) =>
			line(
				161,
				85 + (150 * (k + 1)) / (s + 1),
				610,
				85 + (150 * (k + 1)) / (s + 1),
				PAPER,
				5,
			),
		) +
		label(["3/4", "3/4 = 6/8", "3/4 = 9/12"][s]),
	"place-value": (s) =>
		times(
			4,
			(i) =>
				box(
					161 + i * 117,
					78,
					98,
					161,
					i === s + (s === 2 ? 1 : 0) ? AMBER : pale,
					12,
				) +
				text(210 + i * 117, 120, ["E", "z", "h", "t"][i], 44) +
				text(210 + i * 117, 194, ["2000", "2300", "2304"][s][i], 65),
		) +
		text(269, 199, ",", 62) +
		label(["2 m", "2,3 m", "2,304 m"][s]),
	representations: (s) =>
		grid(10, 10, (x) => (s && x < 4 ? BLUE : pale), 21) +
		(s === 2
			? ""
			: times(4, (i) => line(322 + 42 * i, 54, 322 + 42 * i, 265, INK, 4))) +
		label(["100 Plätze", "2/5", "40/100 = 40 %"][s]),
	"add-fractions": (s) =>
		bar(6, 3, 111, s ? 2 : 0) +
		(s < 2
			? stroke("M227 115v87M305 115v87", BLUE, 6) +
				(s ? line(461, 115, 461, 202, AMBER, 6) : "")
			: "") +
		label(["1/2", "1/2 + 1/3", "3/6 + 2/6 = 5/6"][s]),
	"mult-fractions": (s) =>
		grid(4, 3, (x, y) => (s && x < 3 ? (s === 2 && y < 2 ? TEAL : AMBER) : pale), 70) +
		label(["12 Felder", "3/4 bepflanzt", "6/12 = 1/2"][s]),
	"decimal-mult": (s) =>
		grid(10, 10, (x, y) => (s && x < 4 && y < (s === 1 ? 10 : 6) ? BLUE : pale), 21) +
		label(["1 m²", "0,4 m²", "0,24 m²"][s]),
	recipe: (s) =>
		times(8, (i) =>
			at(
				200 + 120 * (i % 4),
				106 + 106 * Math.floor(i / 4),
				dot(0, 0, 46, pale) +
					dot(0, 0, 35, PAPER) +
					(i < 4 + 2 * s
						? dot(0, 0, 30, "#e89140") +
							dot(-9, -7, 7, "#ffedb9") +
							dot(11, 10, 5, "#ffedb9")
						: ""),
			),
		) + label(["4 Gäste · 500 g", "6 Gäste · 750 g", "8 Gäste · 1 kg"][s]),
	"decimal-add": (s) =>
		times(3, (i) =>
			text(
				550,
				96 + i * 68,
				[
					["2,50 €", "", ""],
					["2,50 €", "+ 0,75 €", "3,25 €"],
					["3,25 €", "− 1,00 €", "2,25 €"],
				][s][i],
				49,
				i === 2 ? TEAL : INK,
				"end",
			),
		) +
		(s ? line(232, 198, 558, 198) : "") +
		label(["In der Kasse", "Einzahlung", "Auszahlung"][s]),
	"divide-natural": (s) =>
		times(2 ** s, (i) =>
			at(
				386 + (i - (2 ** s - 1) / 2) * 119,
				55,
				box(-53, 0, 106, 206, pale, 12) +
					box(-48, 199, 96, -96 / 2 ** s, BLUE, 5) +
					times(7, (k) => line(-44, 175 - 24 * k, -24, 175 - 24 * k, INK, 3)),
			),
		) + label(["1/2 l", "2 · 1/4 l", "4 · 1/8 l"][s]),
	order: (s) =>
		(s < 2
			? box(170, 156, 170, 79, TEAL, 8) +
				text(255, 195, "0,5", 42, PAPER) +
				times(
					3,
					(i) =>
						box(350 + i * 90, 156, 83, 79, AMBER, 6) + text(391 + i * 90, 195, "¼", 44),
				) +
				(s ? stroke("M352 133v-12h257v12", INK, 5) + text(480, 84, "0,75", 42) : "")
			: times(7, (i) =>
					times(4, (j) =>
						box(161 + 65 * i, 109 + 36 * j, 62, 33, j === 0 ? BLUE : pale, 4),
					),
				) + text(386, 72, "0,5 + 3 = 3,5", 42)) +
		label(["0,5 + 3 · 0,25", "0,5 + 0,75 = 1,25", "3,5 · 0,25 = 0,875"][s]),
	compare: (s) =>
		axis([0, -2, -3][s], 55, s ? [s === 1 ? -2 : -3] : []) +
		label(["0 °C", "−1/2 °C", "−3/4 °C"][s]),
	"number-line": (s) =>
		axis([0, 3, -3][s], 44, s ? [s === 1 ? 3 : -3] : []) +
		label(["1 : 5 = 0,2", "3/5 = 0,6", "−3/5 = −0,6"][s]),
	"rational-change": (s) =>
		axis([-2, 1, -1][s], 73, [1, -1].slice(0, s), -2, 3) +
		label(["−2 °C", "−2 + 3 = 1", "1 − 2 = −1"][s]),
	"repeated-change": (s) =>
		axis([0, -1, -3][s], 73, [-1, -2, -3].slice(0, [0, 1, 3][s]), 0, 3) +
		label(["0 m", "−1 m", "3 · (−1) = −3"][s]),
	"quad-types": (s) =>
		at(
			386,
			160,
			`<path d="M${s ? -175 : -87} 87h${s ? 350 : 174}l${s === 2 ? 47 : 0} -174h-${s ? 350 : 174}Z" fill="#abe0ef" stroke="#16566b" stroke-width="9"/>` +
				stroke(
					`M0 87l${s === 2 ? 47 : 0}-174M${(s ? -175 : -87) + (s === 2 ? 23.5 : 0)} 0h${s ? 350 : 174}`,
					TEAL,
					6,
				),
		) + label(["Quadrat", "Rechteck", "Parallelogramm"][s]),
	"circle-ms": (s) =>
		dot(386, 160, 99, "#b8e3f3", 'stroke="#195695" stroke-width="7"') +
		dot(386, 160, 7, INK) +
		text(386, 206, "M", 42) +
		(s ? line(386, 160, 485, 160, INK, 7) + text(440, 129, "r", 42) : "") +
		(s === 2 ? line(287, 160, 386, 160, TEAL, 7) + text(340, 129, "r", 42) : "") +
		label(["Kreislinie", "Radius r", "d = 2 · r"][s]),
	coords: (s) =>
		times(13, (i) => line(174 + 35 * i, 54, 174 + 35 * i, 264, pale, 2)) +
		times(7, (i) => line(174, 54 + i * 35, 594, 54 + i * 35, pale, 2)) +
		stroke("M166 159H606M384 48V270", INK, 4) +
		text(615, 128, "x", 40) +
		text(347, 73, "y", 40) +
		(s ? line(384, 159, 489, 159, BLUE, 9) : "") +
		(s === 2 ? line(489, 159, 489, 229, TEAL, 9) : "") +
		dot(s ? 489 : 384, s === 2 ? 229 : 159, 11, ORANGE) +
		label(["(0 | 0)", "(3 | 0)", "(3 | −2)"][s]),
	solids: (s) =>
		stack(217, 243, 263, 116, 79, "#fbd287", "#f9ebce", "#e89450") +
		(s
			? stroke(
					"M217 243V127H480V243ZM217 127l79-52H559V191L480 243M480 127l79-52",
					BLUE,
					6,
				) + stroke("M217 243l79-52H559M296 191V75", BLUE, 5, 'stroke-dasharray="9 9"')
			: "") +
		(s === 2
			? times(8, (i) =>
					dot(
						217 + (i % 2) * 263 + (i > 3 ? 79 : 0),
						127 + (Math.floor(i / 2) % 2) * 116 - (i > 3 ? 52 : 0),
						10,
						INK,
					),
				)
			: "") +
		label(["Quader", "12 Kanten", "8 Ecken"][s]),
	"box-net": (s) =>
		net(cross.slice(0, 4 + s), (i) => (i < 4 ? BLUE : AMBER)) +
		label(["4 Wände", "5 Flächen", "6 Flächen"][s]),
	oblique: (s) =>
		stroke("M208 250V138H460V250Z", INK, 6) +
		(s ? stroke("M208 138l80-80M460 138l80-80M460 250l80-80", TEAL, 6) : "") +
		(s === 2
			? stroke("M288 58H540V170", INK, 6) +
				stroke("M208 250l80-80V58M288 170H540", INK, 4, 'stroke-dasharray="10 10"')
			: "") +
		label(["Vorderseite", "45° · halbe Tiefe", "Schrägbild"][s]),
	"cube-net": (s) =>
		net(cross, (i) =>
			i >= 4 ? (s === 2 ? AMBER : pale) : s ? (i % 2 ? ORANGE : BLUE) : pale,
		) + label(["Würfelnetz", "Zwei Gegenpaare", "Drei Gegenpaare"][s]),
	"surface-net": (s) =>
		times(3, (i) =>
			i <= s
				? times(2, (j) =>
						box(
							183 + i * 152,
							62 + j * 107,
							i === 1 ? 62 : 125,
							i === 0 ? 62 : 94,
							[BLUE, TEAL, AMBER][i],
							4,
						),
					)
				: "",
		) + label(["Boden + Deckel", "Vorne + hinten", "Links + rechts"][s]),
	"contact-surface": (s) =>
		cube(183, 248, 134) +
		(s === 1
			? stroke("M320 242l58-39V79l-58 39Z", ORANGE, 9) +
				stroke("M428 242l54-39V79l-54 39Z", ORANGE, 9)
			: "") +
		cube(s === 2 ? 317 : 425, 248, 134, true) +
		label(["2 · 6 = 12", "2 Kontaktseiten", "12 − 2 = 10"][s]),
	"unit-cubes": (s) =>
		block(3, s ? 2 : 1, s === 2 ? 3 : 1, 50, undefined, (_x, _y, z) => z === 1) +
		label(["3 Würfel", "3 · 2 = 6", "6 · 3 = 18"][s]),
	"volume-units": (s) =>
		block(10, s ? 10 : 1, s === 2 ? 10 : 1, 14, undefined, (_x, _y, z) => z % 2 === 1) +
		label(["10 cm = 1 dm", "100 cm² = 1 dm²", "1000 cm³ = 1 dm³"][s]),
	"volume-box": (s) =>
		stack(183, 251, 318, 140, 71, "#e2f6ff", "#d1e4ee", "#bdd7ed") +
		(s
			? box(185, 250, 315, s === 1 ? -46 : -138, "#67bfe2", 1) +
				line(185, s === 1 ? 204 : 112, 500, s === 1 ? 204 : 112, BLUE, 5)
			: "") +
		text(342, 182, ["4 · 2", "8 l", "24 l"][s], 54) +
		label(["8 dm²", "8 · 1 = 8", "8 · 3 = 24"][s]),
	"composite-solid": (s) =>
		block(
			4,
			2,
			2,
			69,
			(x, _y, z) => !s || x < 2 || z === 0,
			(x, _y, z) => (s === 2 ? z === 1 : x >= 2 && z === 1),
		) + label(["4 · 2 · 2 = 16", "16 − 4 = 12", "8 + 4 = 12"][s]),
	"cube-stacks": (s) =>
		(s === 2
			? times(2, (x) =>
					times(3 - x, (z) =>
						box(320 + x * 65, 256 - z * 65, 62, -62, x || !z ? BLUE : AMBER, 4),
					),
				)
			: block(
					2,
					2,
					3,
					53,
					(x, y, z) => z < (!y ? x + 1 : s ? (!x ? 3 : 1) : 0),
					(_, y) => !!y,
				)) + label(["Vorne 1 | 2", "Hinten 3 | 1", "Vorderansicht 3 | 2"][s]),
	chart: (s) =>
		(s === 2
			? bars([7, 4], 24)
			: [7, 4]
					.map((n, j) =>
						at(
							207,
							66 + j * 104,
							times(n, (i) =>
								s === 0
									? dot(25 + i * 50, 40, 18, j ? TEAL : BLUE)
									: i === 4
										? line(0, 74, 198, 6, INK, 6)
										: line(20 + 46 * i, 0, 20 + 46 * i, 78, BLUE, 7),
							),
						),
					)
					.join("")) + label(["7 und 4", "5 + 2 und 4", "7 − 4 = 3"][s]),
	"truncated-axis": (s) =>
		at(
			90,
			0,
			line(161, 247, 161, 64) +
				line(161, 247, 476, 247) +
				text(111, 245, s === 1 ? "40" : "0", 42) +
				times(
					2,
					(i) =>
						box(
							192 + i * 140,
							245,
							112,
							-(80 - 20 * i - (s === 1 ? 40 : 0)) * (s === 1 ? 4 : 2),
							i ? TEAL : BLUE,
							4,
						) + text(248 + 140 * i, 204, String(80 - i * 20), 43, PAPER),
				),
		) + label(["80 und 60", "Achse ab 40", "Achse ab 0"][s]),
	mean: (s) =>
		bars(
			[
				[2, 4, 6, 8],
				[5, 4, 6, 5],
				[5, 5, 5, 5],
			][s],
			22,
		) + label(["2 + 4 + 6 + 8 = 20", "5 + 4 + 6 + 5 = 20", "20 : 4 = 5"][s]),
	"inverse-volume": (s) =>
		(s
			? block(4, 3, s, 60, undefined, (_, __, z) => z === 1)
			: grid(4, 3, () => pale, 63)) +
		label(["4 · 3 · h = 24", "4 · 3 · 1 = 12", "4 · 3 · 2 = 24"][s]),
};
export const draw = (kind: string, step: number, id: string) =>
	board(id) + scenes[kind](step);
