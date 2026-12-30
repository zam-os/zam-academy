// Illustrated boards in the river town. A beat changes the mathematics as well as the caption.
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
	box(0, 0, 800, 400, "#c0f1f0") +
	dot(736, 65, 41, "#ffe36f") +
	poly("0,180 124,120 630,176 800,125 800,400 0,400", "#86bf89") +
	box(0, 225, 800, 175, "#44abc3") +
	times(6, (i) =>
		stroke(
			`M0 ${244 + i * 27}q23 10 46 0t46 0 M687 ${240 + i * 25}q26 12 52 0t54 0`,
			"#83e3e3",
			6,
		),
	) +
	at(734, 226, building(id), 1.18) +
	at(
		52,
		221,
		poly("-48,-4 48,-4 29,22 -27,22", "#ae3f32") +
			line(0, -105, 0, 0) +
			poly("-6,-100 -43,-13 -6,-13", PAPER) +
			poly("7,-80 41,-13 7,-13", AMBER),
	) +
	box(104, 26, 564, 267, "#106071", 24) +
	box(111, 33, 550, 253, PAPER, 19) +
	times(4, (i) => dot(128 + (i % 2) * 516, 49 + Math.floor(i / 2) * 221, 5, "#84bbc4"));
const chips = (nums: string[], op: string, pair = false) =>
	nums
		.map((n, i) =>
			at(
				385 + 165 * (i - (nums.length - 1) / 2),
				157,
				box(-62, -54, 124, 108, pair && i < 2 ? AMBER : pale, 12) +
					text(0, 0, n) +
					(i ? text(-82, 0, op) : ""),
			),
		)
		.join("");
const bars = (data: number[], scale = 18) =>
	line(165, 248, 610, 248) +
	data
		.map(
			(n, i) =>
				box(186 + 105 * i, 247, 83, -n * scale, i % 2 ? TEAL : BLUE, 3) +
				text(227 + 105 * i, 220, String(n), 42, "white"),
		)
		.join("");
const dashed = 'stroke-dasharray="12 10"';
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
	"share-anteile": (s) =>
		bar(8, s ? 3 : 0, 113, s === 2 ? 5 : 0) +
		label(["8 Plätze", "3/8 belegt", "5/8 frei"][s]),
	"share-ganzes": (s) =>
		times(
			5,
			(i) =>
				`<g opacity="${(s === 1 ? i === 0 : s === 2 || i < 3) ? 1 : 0.22}">${at(160 + i * 93, 119, crate(0, 0))}</g>`,
		) +
		label(["3 Kisten wiegen 18 kg", "1 Kiste wiegt 6 kg", "5 Kisten wiegen 30 kg"][s]),
	"share-erweitern": (s) =>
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
	"compare-groesse": graphic(
		(s) =>
			[8, 9]
				.map((n, j) => {
					const count = s ? 12 : j ? 4 : 3;
					return (
						times(count, (i) =>
							box(
								148 + (i * 480) / count,
								69 + 98 * j,
								480 / count - (s === 2 ? 5 : 3),
								82,
								i * 12 < n * count ? (j ? BLUE : "#be4434") : pale,
								4,
							),
						) +
						box(178, 81 + 98 * j, 123, 59, j ? BLUE : "#be4434", 6) +
						text(
							239,
							109 + 98 * j,
							s === 2 ? n + "/12" : j ? "3/4" : "2/3",
							40,
							"white",
						)
					);
				})
				.join(""),
		["Ziel rechts", "12 Abschnitte", "9/12 > 8/12"],
	),
	"percent-schreibweise": (s) =>
		grid(10, 10, (x) => (s && x < 4 ? BLUE : pale), 21) +
		(s === 2
			? ""
			: times(4, (i) => line(322 + 42 * i, 54, 322 + 42 * i, 265, INK, 4))) +
		label(["100 Plätze", "2/5", "40/100 = 40 %"][s]),
	"ray-rational": (s) =>
		axis([0, -2, -3][s], 55, s ? [s === 1 ? -2 : -3] : []) +
		label(["0 °C", "−1/2 °C", "−3/4 °C"][s]),
	"digits-stellen": (s) =>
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
	"round-dezimal": graphic(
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
	"share-vorstellung": graphic(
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
	"share-endlich": graphic(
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
	"tenth-umwandeln": graphic(
		(s) =>
			s === 2
				? text(385, 106, "20 : 9 = 2 Rest 2", 46) +
					stroke("M560 155V220H187V162l-14 14m14-14 14 14", TEAL, 6)
				: text(210, 152, "0,", 54) +
					times(
						5,
						(i) =>
							box(250 + i * 62, 105, 58, 87, s && i === 0 ? AMBER : pale, 8) +
							text(279 + i * 62, 150, "2", 51),
					) +
					text(597, 150, "…", 47) +
					(s ? line(259, 95, 300, 95) : ""),
		["0,222…", "Periode 2", "2/9 = 0,222…"],
	),
	"sum-gleichnamig": graphic(
		(s) => bar(8, [2, 2, 3][s], 111, s === 1 ? 3 : 0),
		["2/8", "2/8 + 3/8 = 5/8", "5/8 − 2/8 = 3/8"],
	),
	"compare-ungleich": (s) =>
		bar(6, 3, 111, s ? 2 : 0) +
		(s < 2
			? stroke("M227 115v87M305 115v87", BLUE, 6) +
				(s ? line(461, 115, 461, 202, AMBER, 6) : "")
			: "") +
		label(["1/2", "1/2 + 1/3", "3/6 + 2/6 = 5/6"][s]),
	"mixed-gemischt": (s) =>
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
	"tenth2-dezimal": (s) =>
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
	"tenth2-vorteile": graphic(
		(s) =>
			chips(
				s === 0
					? ["0,25", "1,7", "3/4"]
					: s === 1
						? ["0,25", "3/4", "1,7"]
						: ["1", "1,7"],
				"+",
				s === 1,
			),
		["Kilogramm", "1/4 + 3/4 = 1", "1 + 1,7 = 2,7"],
	),
	"tenth2-terme": graphic(
		(s) =>
			bar(10, s === 2 ? 5 : 10, 138) +
			(s === 2 ? "" : text(385, 87, s ? "5,00 €" : "3,80 € + 1,20 €", 43)) +
			(s === 1 ? stroke("M387 251H621V240", ORANGE, 6) : ""),
		["10 € Guthaben", "5 € zusammen", "10 € − 5 € = 5 €"],
	),
	"compare-mal": (s) =>
		grid(4, 3, (x, y) => (s && x < 3 ? (s === 2 && y < 2 ? TEAL : AMBER) : pale), 70) +
		label(["12 Felder", "3/4 bepflanzt", "6/12 = 1/2"][s]),
	"compare-div": graphic(
		(s) =>
			bar(s ? 8 : 4, s ? 6 : 3, 82) +
			(s === 2 ? times(6, (i) => text(179 + i * 58.75, 220, String(i + 1))) : ""),
		["3/4 Liter", "3/4 = 6/8", "3/4 : 1/8 = 6"],
	),
	"tenth2-dezimal-mal": (s) =>
		grid(10, 10, (x, y) => (s && x < 4 && y < (s === 1 ? 10 : 6) ? BLUE : pale), 21) +
		label(["1 m²", "0,4 m²", "0,24 m²"][s]),
	"power-potenz": graphic(
		(s) =>
			times(4, (i) =>
				box(
					277 + (i % 2) * 107,
					55 + Math.floor(i / 2) * 107,
					104,
					104,
					i === 0 || (!s && i === 2) ? BLUE : pale,
					5,
				),
			) + (s === 2 ? text(329, 106, "¼", 55, "white") : ""),
		["1 : 2 = 1/2", "1/2 : 2 = 1/4", "2⁻² = 1/4"],
	),
	"tenth2-mal-vorteil": graphic(
		(s) =>
			times(7, (i) =>
				at(
					184 + i * 67,
					0,
					(s ? box(-30, 60, 60, 195, TEAL, 13) : "") +
						(s === 2
							? text(0, 158, "1", 42, "white")
							: times(4, (j) => dot(0, 87 + j * 47, 20, AMBER))),
				),
			),
		["7 · 4 · 25 ct", "7 · (4 · 25 ct)", "7 · 1 € = 7 €"],
	),
	"tenth2-struktur": (s) =>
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
	"tenth2-kopf": graphic(
		(s) =>
			times(4, (i) =>
				at(
					211 + i * 116,
					176,
					poly("-36,0 36,0 20,76 -20,76", s && i === 0 ? TEAL : "#ca9b56") +
						times(s === 2 && !i ? 5 : 3, (j) =>
							dot(
								22 * ((j % 2) * 2 - 1) + (j === 2 ? 22 : 0),
								[-18, -18, -57, -94, -94][j],
								21,
								j >= 3 ? AMBER : s && i ? pale : BLUE,
							),
						),
				),
			),
		["12 Kugeln", "12 : 4 = 3", "3 + 2 = 5"],
	),
	"dist-gesetz": graphic(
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
	"compare-anteil": graphic(
		(s) =>
			grid(
				2,
				2,
				(x, y) => (s && x === 0 ? (s === 2 && y === 0 ? AMBER : TEAL) : pale),
				102,
			),
		["4 Beete", "1/2 für Blumen", "1/2 · 1/2 = 1/4"],
	),
	"tenth2-sach": (s) =>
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
	"para-herleitung": graphic(
		(s) =>
			poly("279,62 570,62 473,207 279,207", BLUE) +
			poly(
				s === 2 ? "570,62 570,207 473,207" : "279,62 279,207 182,207",
				s ? AMBER : BLUE,
			) +
			(s === 1 ? line(279, 64, 279, 207, INK, 4, dashed) : "") +
			text(s === 2 ? 424 : 328, 246, "6") +
			line(365, 64, 365, 205, PAPER, 5) +
			stroke("M365 182h23v23", PAPER, 4) +
			text(402, 125, "3", 40, PAPER),
		["g = 6 und h = 3", "Ecke abtrennen", "6 · 3 = 18"],
	),
	"tri-herleitung": graphic(
		(s) =>
			poly("168,210 270,55 478,210", BLUE) +
			(s ? poly("270,55 478,210 580,55", s === 1 ? AMBER : pale) : "") +
			line(270, 55, 270, 210, PAPER, 4, dashed) +
			text(322, 246, "6 m") +
			text(337, 181, "3 m", 40, "white"),
		["Zeltwand", "6 · 3 = 18", "18 : 2 = 9 m²"],
	),
	"trap-herleitung": graphic(
		(s) =>
			poly("164,216 218,108 380,108 434,216", BLUE) +
			(s ? poly("380,108 650,108 596,216 434,216", s === 1 ? AMBER : pale) : "") +
			text(299, 69, "3") +
			text(299, 246, "5") +
			(s === 2 ? text(510, 69, "5") + text(513, 246, "3") : ""),
		["Abstand 2", "Doppelte Fläche", "(5 + 3) · 2 : 2 = 8"],
	),
	"para-anwenden": graphic(
		(s) =>
			'<path d="M183 60H384Q493 90 583 160V260H183Z" fill="#68c891"/>' +
			(s
				? stroke("M183 60H583V260H183Z", INK, 5) +
					text(375, 219, "8 m", 40) +
					text(232, 123, "4 m")
				: "") +
			(s === 2
				? poly("383,60 583,60 583,160", "#fbb84599") + line(383, 60, 583, 160, INK, 4)
				: ""),
		["Wiese", "8 · 4 = 32", "etwa 28 m²"],
	),
	"tri-vergleich": graphic(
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
	"box-oberflaeche": (s) =>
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
	"box-messen": (s) =>
		block(3, s ? 2 : 1, s === 2 ? 3 : 1, 50, undefined, (_x, _y, z) => z === 1) +
		label(["3 Würfel", "3 · 2 = 6", "6 · 3 = 18"][s]),
	"box-einheiten": (s) =>
		block(10, s ? 10 : 1, s === 2 ? 10 : 1, 14, undefined, (_x, _y, z) => z % 2 === 1) +
		label(["10 cm = 1 dm", "100 cm² = 1 dm²", "1000 cm³ = 1 dm³"][s]),
	"box-quader": (s) =>
		stack(183, 251, 318, 140, 71, "#e2f6ff", "#d1e4ee", "#bdd7ed") +
		(s
			? box(185, 250, 315, s === 1 ? -46 : -138, "#67bfe2", 1) +
				line(185, s === 1 ? 204 : 112, 500, s === 1 ? 204 : 112, BLUE, 5)
			: "") +
		text(342, 182, ["4 · 2", "8 l", "24 l"][s], 54) +
		label(["8 dm²", "8 · 1 = 8", "8 · 3 = 24"][s]),
	"box-naeherung": graphic(
		(s) =>
			(s
				? box(
						170,
						69,
						430,
						185,
						s === 2 ? AMBER : pale,
						3,
						'stroke="#163958" stroke-width="4"',
					) + stroke("M170 69L222 43H644V221L600 254M600 69L644 43", INK, 4)
				: "") +
			poly("171,162 241,85 404,69 531,105 599,192 528,249 341,254 233,214", "#57738c") +
			poly("171,162 241,85 404,69 355,155 233,214", "#91b7c3") +
			(s === 2 ? text(427, 167, "&lt; 24 l", 44, "white") : ""),
		["Fundstück", "4 · 3 · 2 = 24", "Luft in den Ecken"],
	),
	"cut-zerlegen": graphic(
		(s) =>
			s < 2
				? block(4, 3, 2, 61, undefined, (x) => !!s && x === 0)
				: at(
						-163,
						0,
						block(1, 3, 2, 61, undefined, () => true),
					) + at(100, 0, block(3, 3, 2, 61)),
		["4 · 3 · 2 = 24", "1 · 3 · 2 = 6", "6 + 18 = 24"],
	),
	"cut-kopf": (s) =>
		block(
			4,
			2,
			2,
			69,
			(x, _y, z) => !s || x < 2 || z === 0,
			(x, _y, z) => (s === 2 ? z === 1 : x >= 2 && z === 1),
		) + label(["4 · 2 · 2 = 16", "16 − 4 = 12", "8 + 4 = 12"][s]),
	"percent-grund": graphic(
		(s) => grid(5, 4, (_, y) => (s && y === 0 ? (s === 1 ? BLUE : TEAL) : pale), 53),
		["20 Stimmen", "5 von 20", "5/20 = 25 %"],
	),
	"percent-schluss": graphic(
		(s) =>
			bar(4, s === 1 ? 1 : s === 2 ? 4 : 3, 107) +
			(s === 2 ? times(4, (i) => text(207 + i * 117.5, 154, "20", 42, "white")) : ""),
		["75 % sind 60 €", "25 % sind 20 €", "100 % sind 80 €"],
	),
	"percent-rabatt": graphic(
		(s) =>
			times(
				4,
				(i) =>
					box(
						155 + i * 116,
						105,
						112,
						100,
						i === 3 && s ? (s === 1 ? AMBER : pale) : BLUE,
						8,
					) +
					(i === 3 && s === 2
						? ""
						: text(211 + i * 116, 155, "20", 41, i === 3 && s ? INK : "white")),
			),
		["80 €", "25 % von 80 €", "80 € − 20 € = 60 €"],
	),
	"percent-text": graphic(
		(s) =>
			grid(
				10,
				10,
				(x, y) => (s && !y ? BLUE : s === 2 && y === 1 && x < 5 ? AMBER : pale),
				22,
			),
		["100 Kinder", "10 von 100", "15 − 10 = 5"],
	),
	"bars-haeufig": (s) =>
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
	"bars-diagramm": graphic(
		(s) =>
			s === 2
				? dot(385, 158, 105, pale) +
					'<path d="M385 158V53A105 105 0 0 1 490 158Z" fill="#208353"/>' +
					stroke("M385 138h20v20", INK, 4)
				: times(16, (i) =>
						dot(
							303 + 55 * (i % 4),
							76 + 55 * Math.floor(i / 4),
							23,
							(s ? i < 4 : i % 4 === 0) ? "#208353" : pale,
						),
					),
		["4 von 16", "4/16 = 1/4", "360° : 4 = 90°"],
	),
	"bars-trick": (s) =>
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
	"bars-mittel": (s) =>
		bars(
			[
				[2, 4, 6, 8],
				[5, 4, 6, 5],
				[5, 5, 5, 5],
			][s],
			22,
		) + label(["2 + 4 + 6 + 8 = 20", "5 + 4 + 6 + 5 = 20", "20 : 4 = 5"][s]),
};
export const draw = (kind: string, step: number, id: string) =>
	board(id) + scenes[kind](step);
