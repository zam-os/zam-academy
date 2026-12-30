// Illustrated boards in the mountain town. A beat changes the mathematics as well as the caption.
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
const poly = (points: string, fill: string) =>
	`<polygon points="${points}" fill="${fill}"/>`;
const board = (id: string) =>
	box(0, 0, 800, 400, "#b7e5f6") +
	dot(707, 56, 35, "#ffe071") +
	poly("0,174 71,48 190,169 560,184 760,91 800,152 800,400 0,400", "#728eb0") +
	poly("39,105 71,48 115,93 81,82 70,98 60,88", "white") +
	poly("0,200 130,125 610,110 800,208 800,400 0,400", "#78b87a") +
	times(6, (i) =>
		at(
			i < 3 ? 18 + i * 31 : 692 + (i - 3) * 45,
			205 + (i % 3) * 26,
			box(-4, -8, 8, 27, "#806047") + poly("-26,0 0,-75 26,0", "#196654"),
		),
	) +
	at(736, 217, building(id), 1.16) +
	line(0, 100, 112, 148, INK, 4) +
	line(45, 120, 45, 144) +
	box(13, 140, 68, 51, "#c0392c", 10) +
	box(20, 146, 54, 24, PAPER, 5) +
	line(46, 145, 46, 172, "#c0392c") +
	box(104, 26, 564, 267, "#78523c", 24) +
	box(111, 33, 550, 253, PAPER, 19) +
	times(4, (i) => dot(128 + (i % 2) * 516, 49 + Math.floor(i / 2) * 221, 5, "#c6af8a"));
const dashed = 'stroke-dasharray="12 10"';
const midline = () => line(385, 55, 385, 262, INK, 4, dashed);
const rows = (s: number, top: string[], bottom: string[]) =>
	times(3, (i) => {
		const x = 172 + 145 * i;
		return (
			box(x, 66, 139, 84, pale, 6) +
			box(
				x,
				156,
				139,
				84,
				s === 1 ? AMBER : s === 2 && i === 0 ? AMBER : "#cce9d2",
				6,
			) +
			text(x + 70, 108, top[i]) +
			text(x + 70, 198, bottom[i])
		);
	});
const bag = (x: number, y: number) =>
	box(x, y, 62, 70, BLUE, 14) + text(x + 31, y + 32, "x", 43, "white");
const dots = (count: number, x: number, y: number, gap = 39) =>
	times(count, (i) => dot(x + i * gap, y, 14, ORANGE));
const graph = () => stroke("M177 59V243H604", INK, 5);
const graphic =
	(draw: (s: number) => string, captions: [string, string, string]): Scene =>
	(s) =>
		draw(s) + label(captions[s]);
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
	compare: (s) =>
		axis([0, -2, -3][s], 55, s ? [s === 1 ? -2 : -3] : []) +
		label(["0 °C", "−1/2 °C", "−3/4 °C"][s]),
	"number-line": (s) =>
		axis([0, 3, -3][s], 44, s ? [s === 1 ? 3 : -3] : []) +
		label(["1 : 5 = 0,2", "3/5 = 0,6", "−3/5 = −0,6"][s]),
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
	share: graphic(
		(s) =>
			times(3, (i) =>
				times(s ? 4 : 1, (j) =>
					box(
						171 + i * 152,
						56 + j * 51,
						131,
						s ? 46 : 199,
						s === 2 && !j ? AMBER : "#904a32",
						8,
					),
				),
			),
		["3 : 4", "12 Viertel", "3/4 pro Kind"],
	),
	"long-division": graphic(
		(s) =>
			text(385, 91, ["1 : 3", "10 Zehntel : 3", "10 Hundertstel : 3"][s], 49) +
			times(s ? 10 : 1, (i) =>
				box(
					s ? 175 + i * 43 : 174,
					s === 2 ? 161 : 150,
					s ? 37 : 427,
					s === 2 ? 42 : 68,
					!s ? BLUE : i === 9 ? ORANGE : [BLUE, TEAL, INK][Math.floor(i / 3)],
					6,
				),
			) +
			(s ? line(560, 236, 599, 236, s === 1 ? ORANGE : TEAL, 8) : ""),
		["1 Ganzes", "0,3 und Rest 1/10", "0,33 und Rest 1/100"],
	),
	rounding: graphic(
		(s) =>
			line(182, 164, 590, 164) +
			times(11, (i) => line(182 + i * 40.8, 148, 182 + i * 40.8, 180, INK, 4)) +
			text(182, 223, "3") +
			text(590, 223, "4") +
			text(264, 88, "3,2") +
			dot(264, 164, 13, "#bd3830") +
			(s
				? stroke(
						s === 1
							? "M250 132H182l15 -16M182 132l15 16"
							: "M277 132H590l-15 -16M590 132l-15 16",
						TEAL,
						6,
					)
				: ""),
		["3,2 m", "Gerundet ≈ 3 m", "Einkauf 4 m"],
	),
	"div-fractions": graphic(
		(s) =>
			bar(s ? 8 : 4, s ? 6 : 3, 82) +
			(s === 2 ? times(6, (i) => text(179 + i * 58.75, 220, String(i + 1))) : ""),
		["3/4 Liter", "3/4 = 6/8", "3/4 : 1/8 = 6"],
	),
	"sign-line": graphic(
		(s) => axis([-3, 0, 2][s], 52, [[], [0], [0, 2]][s], -3, 4),
		["−3 °C", "−3 + 3 = 0", "−3 + 5 = 2"],
	),
	laws: graphic(
		(s) =>
			times(20, (i) =>
				dot(
					218 + (i % 5) * 82 + (s === 1 && i % 5 > 1 ? 31 : 0),
					79 + Math.floor(i / 5) * 53,
					21,
					s === 1 && i % 5 > 1 ? AMBER : s === 2 ? TEAL : BLUE,
				),
			),
		["4 Reihen", "4 · 2 + 4 · 3", "4 · (2 + 3) = 20"],
	),
	"mirror-triangle": graphic(
		(s) =>
			midline() +
			poly("174,214 280,91 341,214", BLUE) +
			text(174, 245, "A") +
			text(280, 64, "B") +
			text(340, 245, "C") +
			(s
				? poly("596,214 490,91 429,214", TEAL) +
					text(596, 245, "A′") +
					text(490, 64, "B′") +
					text(430, 245, "C′")
				: "") +
			(s === 2
				? times(
						2,
						(i) =>
							`<g transform="${i ? "translate(770 0) scale(-1 1)" : ""}">${stroke("M217 195L275 128L313 195ZM239 169L264 140L246 144M264 140L264 159M287 150L303 177L285 168M303 177L305 157M281 195H246L258 183M246 195L258 207", "white", 5)}</g>`,
					)
				: ""),
		["Eine Achse", "Gleiche Form", "Anderer Umlaufsinn"],
	),
	"mirror-coords": graphic(
		(s) =>
			times(7, (i) => line(175 + 70 * i, 58, 175 + 70 * i, 250, pale, 3)) +
			line(385, 55, 385, 211) +
			line(149, 201, 620, 201) +
			text(385, 241, "0") +
			text(586, 83, "P") +
			(s ? line(595, 131, s === 1 ? 385 : 175, 131, TEAL, 6, dashed) : "") +
			dot(595, 131, 13, BLUE) +
			(s === 2 ? dot(175, 131, 13, ORANGE) + text(176, 83, "P′") : ""),
		["P(3 ∣ 1)", "3 Schritte zur Achse", "P′(−3 ∣ 1)"],
	),
	"construct-perp": graphic(
		(s) =>
			line(312, 159, 458, 159, BLUE, 8) +
			times(
				2,
				(i) =>
					dot(312 + 146 * i, 159, 11, BLUE) +
					(s
						? dot(
								312 + 146 * i,
								159,
								112,
								"none",
								`stroke="${TEAL}" stroke-width="4"`,
							) + dot(385, 74 + i * 170, 9, ORANGE)
						: ""),
			) +
			(s === 2
				? line(385, 46, 385, 273, INK, 4) + stroke("M385 177h18v-18", INK, 3)
				: ""),
		["Strecke", "Gleiche Radien", "Mittelsenkrechte"],
	),
	"construct-bisector": graphic(
		(s) =>
			stroke("M287 55V252H509", BLUE, 6) +
			(s
				? stroke("M287 138 A114 114 0 0 1 401 252", TEAL, 4) +
					stroke(
						"M358 49A114 114 0 0 1 372 214M316 176A114 114 0 0 1 486 176",
						INK,
						4,
					) +
					dot(287, 138, 10, AMBER) +
					dot(401, 252, 10, AMBER) +
					dot(401, 138, 8, ORANGE)
				: "") +
			(s === 2 ? line(287, 252, 478, 61, ORANGE, 6) : ""),
		["90°", "Zirkelbögen", "45° + 45°"],
	),
	"symmetry-axes": graphic(
		(s) =>
			box(209, 71, 352, 176, pale) +
			(s === 1
				? line(209, 71, 561, 247, INK, 5, dashed) +
					dot(561, 71, 10, BLUE) +
					dot(209, 247, 10, ORANGE)
				: s === 2
					? box(209, 71, 176, 176, "#aedbcc") + midline()
					: ""),
		["Rechteck", "Keine Faltlinie", "Zwei gleiche Hälften"],
	),
	"special-figures": graphic(
		(s) =>
			poly(`385,57 573,159 385,${s ? 261 : 215} 197,159`, s ? AMBER : pale) +
			midline() +
			(s === 2 ? line(178, 159, 594, 159, INK, 4, dashed) : ""),
		["Drache", "Vier gleiche Seiten", "Raute mit zwei Achsen"],
	),
	"area-parallelogram": graphic(
		(s) =>
			poly("279,62 570,62 473,207 279,207", BLUE) +
			poly(
				s === 2 ? "570,62 570,207 473,207" : "279,62 279,207 182,207",
				s ? AMBER : BLUE,
			) +
			(s === 1 ? line(279, 64, 279, 207, INK, 4, dashed) : "") +
			text(s === 2 ? 424 : 328, 246, "6") +
			text(614, 133, "3"),
		["g = 6 und h = 3", "Ecke abtrennen", "6 · 3 = 18"],
	),
	"area-triangle": graphic(
		(s) =>
			poly("168,210 270,55 478,210", BLUE) +
			(s ? poly("270,55 478,210 580,55", s === 1 ? AMBER : pale) : "") +
			line(270, 55, 270, 210, PAPER, 4, dashed) +
			text(322, 246, "6 m") +
			text(337, 181, "3 m", 40, "white"),
		["Zeltwand", "6 · 3 = 18", "18 : 2 = 9 m²"],
	),
	"area-trapezoid": graphic(
		(s) =>
			poly("164,216 218,108 380,108 434,216", BLUE) +
			(s ? poly("380,108 650,108 596,216 434,216", s === 1 ? AMBER : pale) : "") +
			text(299, 69, "3") +
			text(299, 246, "5") +
			(s === 2 ? text(510, 69, "5") + text(513, 246, "3") : ""),
		["Abstand 2", "Doppelte Fläche", "(5 + 3) · 2 : 2 = 8"],
	),
	"area-kite": graphic(
		(s) =>
			(s === 2 ? box(175, 54, 420, 210, pale) : "") +
			poly("175,159 339,54 595,159 339,264", BLUE) +
			(s ? line(175, 159, 595, 159, AMBER, 5) + line(339, 54, 339, 264, AMBER, 5) : ""),
		["Flugdrache", "e = 8 und f = 4", "8 · 4 : 2 = 16"],
	),
	"area-polygon": graphic(
		(s) =>
			box(235, 59, 200, 100, s === 1 ? TEAL : BLUE) +
			box(235, 159, 300, 100, BLUE) +
			(s === 2
				? box(435, 59, 100, 100, AMBER) + text(485, 108, "4")
				: s === 1
					? text(335, 108, "8", 42, "white") + text(385, 207, "12", 42, "white")
					: ""),
		["Raum in L-Form", "12 + 8 = 20", "24 − 4 = 20 m²"],
	),
	"term-build": graphic(
		(s) =>
			line(172, 88, 172, 226, ORANGE, 10) +
			times(s + 1, (i) =>
				at(
					172 + i * 138,
					88,
					stroke("M0 0H138V138H0", i === s ? TEAL : BLUE, 9) +
						dot(0, 0, 8, INK) +
						dot(0, 138, 8, INK),
				),
			),
		["4 Hölzchen", "4 + 3 = 7", "1 + 3 · 3 = 10"],
	),
	"term-table": graphic(
		(s) => rows(s, ["0", "1", "2"], ["4", "7", "10"]),
		["x und T(x)", "Immer +3", "T(x) = 3 · x + 4"],
	),
	"term-value": graphic(
		(s) =>
			box(178, 65, 412, 81, s ? "#cce9d2" : "#ffddd0", 16) +
			text(385, 104, ["−2 ∉ ℕ", "−2 ∈ ℤ", "x = −2"][s], 50) +
			text(385, 214, s === 2 ? "3 − (−2)" : "3 − x", 57),
		["Nicht erlaubt", "Jetzt erlaubt", "3 + 2 = 5"],
	),
	"term-equiv": graphic(
		(s) =>
			times(
				2,
				(i) =>
					(s !== 2 ? box(163 + 230 * i, 81, 204, 154, s ? pale : "#f7cf8a", 12) : "") +
					bag(184 + (s === 2 ? 86 : 230) * i, 123) +
					dots(2, s === 2 ? 413 + 80 * i : 293 + 230 * i, 158),
			),
		["2 · (x + 2)", "x + 2 + x + 2", "2 · x + 4"],
	),
	"equation-try": graphic(
		(s) =>
			text(385, 85, "3 · x + 1 = 13", 49) +
			times(
				3,
				(i) =>
					box(152 + i * 134, 146, 127, 83, pale, 8) +
					(s
						? dots(s === 1 ? 3 : 4, 175 + i * 134, 188, 28)
						: text(215 + i * 134, 184, "x")),
			) +
			dot(592, 188, 14, TEAL),
		["x = ?", "10 ist zu wenig", "13 passt"],
	),
	balance: graphic(
		(s) =>
			stroke("M162 187H608M385 187V244M327 244H443", INK, 10) +
			bag(161, 111) +
			(s === 2 ? "" : bag(228, 111)) +
			(s === 0 ? dots(2, 328, 160) : "") +
			times([8, 6, 3][s], (i) =>
				box(437 + (i % 4) * 42, 146 - 42 * Math.floor(i / 4), 37, 37, AMBER, 5),
			),
		["2 · x + 2 = 8", "2 · x = 6", "x = 3"],
	),
	"word-equation": graphic(
		(s) =>
			box(151, 70, 380, 78, BLUE, 12) +
			text(340, 107, "20 €", 43, "white") +
			(s === 0 ? box(542, 70, 83, 78, AMBER, 12) + text(583, 107, "2 €") : "") +
			(s === 2
				? times(
						4,
						(i) =>
							box(151 + i * 98, 166, 91, 75, pale, 7) + text(196 + i * 98, 202, "5 €"),
					)
				: text(339, 206, "5 € je Karte")),
		["22 € insgesamt", "22 − 2 = 20", "20 : 5 = 4"],
	),
	"fill-graph": graphic(
		(s) =>
			(s ? box(231, 156, 62, 94, BLUE) : "") +
			(s === 2 ? box(169, 61, 186, 95, TEAL) : "") +
			stroke("M169 57V156H231V250H293V156H355V57") +
			stroke("M411 57V250H611") +
			(s ? stroke("M411 250L460 156", BLUE, 8) : "") +
			(s === 2 ? line(460, 156, 607, 62, TEAL, 8) : ""),
		["Höhe über der Zeit", "Schneller Anstieg", "Dann langsamer"],
	),
	"proportion-check": graphic(
		(s) =>
			graph() +
			line(
				177,
				s === 2 ? 217 : 243,
				s ? 537 : 417,
				s === 2 ? 61 : s ? 87 : 139,
				TEAL,
				5,
			) +
			times(s ? 3 : 2, (i) =>
				dot(297 + i * 120, (s === 2 ? 165 : 191) - i * 52, 11, BLUE),
			),
		["1 → 2 und 2 → 4", "y = 2 · x", "y = 2 · x + 1"],
	),
	"rule-of-three": graphic(
		(s) =>
			times(
				s + 1,
				(i) =>
					box(151 + 159 * i, 62, 150, 187, i === s ? "#c9e8dc" : pale, 10) +
					text(225 + i * 159, 111, ["3 kg", "1 kg", "5 kg"][i]) +
					text(225 + i * 159, 205, ["6 €", "2 €", "10 €"][i]),
			),
		["3 kg für 6 €", "Beides durch 3", "Beides mal 5"],
	),
	"percent-terms": graphic(
		(s) => grid(5, 4, (_, y) => (s && y === 0 ? (s === 1 ? BLUE : TEAL) : pale), 53),
		["20 Stimmen", "5 von 20", "5/20 = 25 %"],
	),
	"percent-calc": graphic(
		(s) =>
			bar(4, s === 1 ? 1 : s === 2 ? 4 : 3, 107) +
			(s === 2 ? times(4, (i) => text(207 + i * 117.5, 154, "20", 42, "white")) : ""),
		["75 % sind 60 €", "25 % sind 20 €", "100 % sind 80 €"],
	),
};
export const draw = (kind: string, step: number, id: string) =>
	board(id) + scenes[kind](step);
