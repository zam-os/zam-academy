// Learning area 1, second half: the rules for calculating, powers and how fast
// they grow, what divides a number, and trees that count every possibility.
import type { LabView } from "../../lab/view";
import {
	digitSum,
	divisors,
	factorText,
	ggt,
	isPrime,
	kgv,
	primeFactors,
	termSteps,
} from "../../models";
import { figure } from "../people";
import {
	cloud,
	crane,
	day,
	lawn,
	sky,
	skyline,
	street,
	tram,
	tree,
} from "./city";
import {
	AMBER,
	BLUE,
	box,
	clampTo,
	cross,
	dot,
	drawing,
	GREEN,
	INK,
	line,
	PAPER,
	part,
	plate,
	r1,
	RED,
	rimmed,
	shape,
	stroke,
	text,
	tick,
	times,
	VIOLET,
	whole,
	widthOf,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";

/** A power with a raised exponent; `rest` follows on the line of the base. */
const power = (base: string | number, exp: string | number, size: number, rest = ""): string =>
	`${base}<tspan font-size="${Math.max(36, Math.round(size * 0.66))}" dy="-${Math.round(size * 0.4)}">${exp}</tspan><tspan dy="${Math.round(size * 0.4)}">${rest || " "}</tspan>`;

/* ---------- 1.10 Bags and baskets ---------- */
const toy = (x: number, y: number, colour = "#3f7fc0", r = 25): string =>
	`${dot(x, y, r, colour)}<path d="M${x - r} ${y}Q${x} ${y - 14} ${x + r} ${y}" fill="none" stroke="#fff" stroke-width="5"/>${dot(x - r * 0.35, y - r * 0.5, r * 0.2, "#fff", 'opacity=".7"')}`;
const bag = (x: number, y: number): string =>
	`<path d="M${x - 58} ${y - 74}H${x + 58}L${x + 70} ${y + 70}H${x - 70}Z" fill="#e9d2a4" stroke="#a9804a" stroke-width="4"/>${toy(x - 28, y - 26, "#e08a3a", 23)}${toy(x + 28, y - 26, "#e08a3a", 23)}${toy(x - 28, y + 28, "#e08a3a", 23)}${toy(x + 28, y + 28, "#e08a3a", 23)}`;
const basket = (x: number, y: number): string =>
	`${toy(x - 50, y - 24, "#3f7fc0")}${toy(x, y - 24, "#3f7fc0")}${toy(x + 50, y - 24, "#e08a3a")}${toy(x - 25, y + 14, "#e08a3a")}${toy(x + 25, y + 14, "#e08a3a")}<path d="M${x - 84} ${y + 28}H${x + 84}L${x + 68} ${y + 74}H${x - 68}Z" fill="#b9824d" stroke="#7d5638" stroke-width="4"/>`;
export const ballPicture: Picture = {
	label: "Ein Marktstand mit Bällen in Tüten und Körben für zwei Rechnungen",
	art: `${box(0, 0, 800, 400, "#cde7ee")}<path d="${times(10, (i) => `M${i * 80} 0h40v66q-20 18-40 0Z`)}" fill="#d2432f"/><path d="${times(10, (i) => `M${40 + i * 80} 0h40v66q-20 18-40 0Z`)}" fill="#fff"/>${box(0, 334, 800, 66, "#b9824d")}${box(0, 326, 800, 12, "#8a5a34")}${when("0", `${plate(220, 210, "2 + 3 · 4", PAPER, INK, 58)}${plate(580, 210, "(2 + 3) · 4", PAPER, INK, 58)}`)}${when("1", `${toy(70, 210)}${toy(70, 270)}${text(140, 240, "+", 60)}${times(3, (i) => bag(248 + i * 170, 236))}${plate(400, 116, "2 + 3 · 4 = 2 + 12", PAPER, INK, 46)}${text(400, 370, "14 Bälle", 48, "#fff")}`)}${when("2", `${times(4, (i) => basket(104 + i * 197, 240))}${plate(400, 116, "(2 + 3) · 4 = 5 · 4", PAPER, INK, 46)}${text(400, 370, "20 Bälle", 48, "#fff")}`)}`,
};
const FIRST = "#3f7fc0";
const SECOND = "#e08a3a";
const orderOfOps: LabView = {
	render: (v) => {
		const { a, b, c, term } = v;
		const { value, steps } = termSteps(term, a, b, c);
		// What stands beside the product: nothing, single squares, or a square.
		const beside = [1, 0, a][term];
		const wide = term === 1 ? a + b : b;
		const all = wide + (beside ? beside + 1.4 : 0);
		const high = term === 1 ? c : Math.max(a, c);
		const cell = Math.min(50, 740 / all, 256 / high);
		const x0 = 400 - (all * cell) / 2;
		const square = (x: number, row: number, colour: string) =>
			box(x + cell * 0.08, 384 - (row + 1) * cell + cell * 0.08, cell * 0.84, cell * 0.84, colour, cell * 0.16);
		const field = x0 + (beside ? (beside + 1.4) * cell : 0);
		const written = [
			`${a} + ${b} · ${c}`,
			`(${a} + ${b}) · ${c}`,
			power(a, 2, 58, ` + ${b} · ${c}`),
		][term];
		return drawing(
			`Term ${a}${["", "", "²"][term]} und die Zahlen ${b} und ${c}: Der Wert ist ${value}, gezeigt mit Kästchen`,
			`${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 118, "#33506b")}${text(400, 40, written, 58, "#fff")}${text(400, 92, `= ${steps.slice(1).join(" = ")}`, 40, "#ffe08a")}${beside ? times(beside * a, (i) => square(x0 + (i % beside) * cell, Math.floor(i / beside), FIRST)) : ""}${times(wide * c, (i) => square(field + (i % wide) * cell, Math.floor(i / wide), term === 1 && i % wide < a ? FIRST : SECOND))}`,
		);
	},
};

/* ---------- 1.11 Which two crates first? ---------- */
const crate = (n: number, colour: string): string =>
	`${box(-68, -118, 136, 118, colour, 6)}${stroke("M-68-96H68M-68-22H68", "#fff", 5, 'opacity=".35"')}${box(-46, -92, 92, 66, PAPER, 9)}${text(0, -59, String(n), 52)}`;
const [A17, B36, C83] = [crate(17, "#3f7fc0"), crate(36, "#5fae8b"), crate(83, "#d2694e")];
const pallet = (sum: string, rest: string, good: boolean): string =>
	`${box(82, 316, 316, 14, "#8a5a34", 3)}${stroke("M96 176V160Q96 152 104 152H376Q384 152 384 160V176", INK, 5)}${plate(240, 116, sum, good ? "#bfe6c5" : PAPER, INK, 56)}${plate(400, 372, rest, good ? "#bfe6c5" : AMBER, INK, 44)}`;
export const cratesPicture: Picture = {
	label: "Drei Kisten mit den Zahlen 17, 36 und 83",
	art: `${day()}${street(330)}${at(716, 330, crane(300, -190, 40, ""), 1)}${move("0:150,330 1:166,316 2:166,316 3:640,330", A17)}${move("0:400,330 1:314,316 2:640,330 3:166,316", B36)}${move("0:640,330 1:640,330 2:314,316 3:314,316", C83)}${when("0", plate(400, 372, "17 + 36 + 83 = ?", AMBER, INK, 44))}${when("1", pallet("53", "53 + 83 = 136", false))}${when("2", pallet("100", "100 + 36 = 136", true))}${when("3", pallet("119", "119 + 17 = 136", false))}`,
};
const LAWS = ["Kommutativgesetz", "Assoziativgesetz", "Distributivgesetz"];
const laws: LabView = {
	render: (v) => {
		const { a, b, c, law } = v;
		const paper = box(0, 0, 800, 400, "#e7eef2");
		if (law === 0) {
			const unit = Math.min(26, 700 / (a + b));
			const bar = (y: number, first: number, second: number, swapped: boolean) => {
				const [w1, w2] = [first * unit, second * unit];
				const [f1, f2] = swapped ? [SECOND, FIRST] : [FIRST, SECOND];
				return `${box(50, y, w1, 76, f1, 6)}${box(50 + w1, y, w2, 76, f2, 6)}${rimmed(50 + Math.max(24, w1 / 2), y + 38, String(first), 44)}${rimmed(50 + w1 + Math.max(w2 / 2, w1 < 40 ? 48 : 24), y + 38, String(second), 44)}`;
			};
			return drawing(
				`${LAWS[0]}: ${a} + ${b} und ${b} + ${a} ergeben beide ${a + b}`,
				`${paper}${text(400, 42, `${a} + ${b} = ${a + b}`, 52)}${bar(78, a, b, false)}${bar(222, b, a, true)}${text(400, 348, `${b} + ${a} = ${a + b}`, 52)}`,
			);
		}
		if (law === 1) {
			const row = (y: number, term: string, step: string) =>
				`${box(24, y, 752, 166, PAPER, 14)}${text(400, y + 50, term, 54)}${text(400, y + 118, step, 46, GREEN)}`;
			const mark = (inside: string) => `<tspan fill="#a8480c">(${inside})</tspan>`;
			return drawing(
				`${LAWS[1]}: ${a} · ${b} · ${c} ergibt mit beiden Klammern ${whole(a * b * c)}`,
				`${paper}${row(22, `${mark(`${a} · ${b}`)} · ${c}`, `= ${whole(a * b)} · ${c} = ${whole(a * b * c)}`)}${row(210, `${a} · ${mark(`${b} · ${c}`)}`, `= ${a} · ${whole(b * c)} = ${whole(a * b * c)}`)}`,
			);
		}
		const unit = Math.min(60, 620 / (b + c), 210 / a);
		const [w1, w2, h] = [b * unit, c * unit, a * unit];
		const x0 = 420 - (w1 + w2) / 2;
		const y0 = 352 - h;
		const lines = unit > 9
			? stroke(
					`${times(a - 1, (i) => `M${r1(x0)} ${r1(y0 + (i + 1) * unit)}h${r1(w1 + w2)}`)}${times(b + c - 1, (i) => `M${r1(x0 + (i + 1) * unit)} ${r1(y0)}v${r1(h)}`)}`,
					"#fff",
					2,
					'opacity=".6"',
				)
			: "";
		return drawing(
			`${LAWS[2]}: ${a} mal die Summe aus ${b} und ${c} ergibt ${whole(a * (b + c))}, gezeigt als Rechteck aus zwei Teilen`,
			`${paper}${text(400, 38, `${a} · (${b} + ${c})`, 48)}${text(400, 94, `= ${a} · ${b} + ${a} · ${c} = ${whole(a * (b + c))}`, 44, GREEN)}${box(x0, y0, w1, h, FIRST)}${box(x0 + w1, y0, w2, h, SECOND)}${lines}${rimmed(x0 - 34, y0 + h / 2, String(a), 40)}${rimmed(x0 + w1 / 2 - (w1 < 40 ? 14 : 0), 376, String(b), 40, BLUE)}${rimmed(x0 + w1 + w2 / 2 + (w2 < 40 ? 14 : 0), 376, String(c), 40, "#a8480c")}`,
		);
	},
};

/* ---------- 1.12 A square of paving stones ---------- */
const slab = (x: number, y: number, size: number, i: number, j: number): string =>
	box(x + 1.5, y + 1.5, size - 3, size - 3, (i + j) % 2 ? "#d9b98a" : "#c89f68", Math.min(6, size / 7));
const paving = (n: number, x: number, y: number, size: number): string =>
	times(n * n, (k) => {
		const [i, j] = [k % n, Math.floor(k / n)];
		return slab(x + i * size, y + j * size, size, i, j);
	});
export const squarePicture: Picture = {
	label: "Ein quadratischer Platz, der mit jedem Schritt eine Platte breiter und höher wird",
	art: (look) => {
		const n = Number(look) + 1;
		return `${box(0, 0, 800, 400, "#8fc282")}${at(70, 372, tree(1))}${at(730, 380, tree(1.1, "#4e9464"))}${box(232, 32, 336, 336, "#a9cf9a", 8)}${paving(n, 400 - n * 32, 200 - n * 32, 64)}${plate(118, 72, `${n} · ${n}`, PAPER, INK, 50)}${plate(690, 72, `= ${n * n}`, AMBER, INK, 50)}${at(690, 356, figure(n < 3 ? "ida" : "deniz", { left: [-46, -112, -62, -140], glance: -3, mood: "talk" }), 0.9)}`;
	},
};
const powers: LabView = {
	render: (v) => {
		const { base, exp } = v;
		const value = base ** exp;
		const heading = text(400, 46, power(base, exp, 64, ` = ${whole(value)}`), 64, "#fff");
		const wall = `${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 92, "#33506b")}${heading}`;
		if (exp === 2) {
			const size = Math.min(60, 284 / base);
			const x = 250 - (base * size) / 2;
			const y = 246 - (base * size) / 2;
			return drawing(
				`${base} hoch 2 ist ${whole(value)}, gezeigt als Quadrat aus Platten`,
				`${wall}${paving(base, x, y, size)}${text(590, 180, "Quadrat mit", 40)}${text(590, 236, `${base} · ${base}`, 60, BLUE)}${text(590, 292, base === 1 ? "Platte" : "Platten", 40)}`,
			);
		}
		const rows = Array.from({ length: exp }, (_, i) => base ** (i + 1));
		return drawing(
			`${base} hoch ${exp} ist ${whole(value)}: ein Turm mit ${exp} ${exp === 1 ? "Stockwerk, dem Faktor" : "Stockwerken, jedes ist ein Faktor"} ${base}`,
			`${wall}${rows
				.map((sum, i) => {
					const y = 346 - i * 49;
					return part(
						`f${i}`,
						`${box(70, y, 220, 45, i % 2 ? "#5a9bd8" : FIRST, 5)}${text(180, y + 23, i ? `· ${base}` : String(base), 38, "#fff")}${i ? text(320, y + 23, `= ${whole(sum)}`, 38, INK, "start") : ""}`,
					);
				})
				.join("")}`,
		);
	},
};

/* ---------- 1.13 Zooming out ---------- */
/** The same view, ten times as wide at every stop. */
const views: (() => string)[] = [
	() =>
		`${box(0, 0, 800, 400, "#7dbb6c")}${times(5, (i) => box(i * 160, 60, 80, 280, "#72b061"))}${box(20, 60, 760, 280, "none", 0, 'stroke="#fff" stroke-width="7"')}${line(400, 60, 400, 340, "#fff", 7)}${dot(400, 200, 54, "none", 'stroke="#fff" stroke-width="7"')}${box(20, 140, 90, 120, "none", 0, 'stroke="#fff" stroke-width="7"')}${box(690, 140, 90, 120, "none", 0, 'stroke="#fff" stroke-width="7"')}${[[220, 130], [310, 260], [350, 180], [480, 240], [560, 140], [610, 270]].map(([x, y], i) => dot(x, y, 9, i % 2 ? RED : BLUE)).join("")}`,
	() =>
		`${box(0, 0, 800, 400, "#b9d3a2")}${stroke("M0 250H800M250 0V400M560 0V400M0 90H800", "#8b949e", 22)}${[[60, 20], [330, 10], [430, 20], [640, 20], [40, 130], [150, 160], [620, 130], [710, 150], [40, 290], [140, 300], [600, 300], [690, 290]].map(([x, y], i) => box(x, y, 60, 48, ["#c2604a", "#d8a24e", "#7d8fa8"][i % 3], 3)).join("")}${box(360, 142, 80, 42, "#7dbb6c", 0, 'stroke="#fff" stroke-width="4"')}${times(9, (i) => dot(290 + i * 32, 300 + (i % 3) * 28, 13, "#4e9464"))}`,
	() =>
		`${box(0, 0, 800, 400, "#a6cb8e")}${times(130, (i) => box(160 + ((i * i * 37 + i * 91) % 470), 40 + ((i * i * 23 + i * 57) % 290), 24, 18, ["#c2604a", "#d8a24e", "#7d8fa8", "#b9b3a6"][i % 4], 2))}${stroke("M-10 300C200 340 280 180 420 210S640 120 810 170", "#5aa6dc", 24)}${stroke("M400 0V400M0 120L800 260", "#6b7480", 6)}${box(396, 192, 9, 6, "#2c7d42", 0, 'stroke="#fff" stroke-width="2"')}`,
	() =>
		`${box(0, 0, 800, 400, "#9cc486")}${[[90, 80, 120, 60], [610, 60, 150, 70], [160, 320, 170, 60], [640, 320, 130, 50]].map(([x, y, w, h]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#6ea35e"/>`).join("")}${stroke("M-10 250C140 300 260 200 400 204S620 120 810 180", "#5aa6dc", 9)}${stroke("M400 200L120 0M400 200L690 400M400 200H800", "#6b7480", 4)}${[[400, 200, 34], [170, 120, 16], [610, 150, 14], [260, 300, 12], [560, 330, 15]].map(([x, y, r]) => dot(x, y, r, "#b56b54")).join("")}`,
	() =>
		`${box(0, 0, 800, 400, "#4f9bd0")}<path d="M120 420C90 330 180 300 170 230S90 130 190 90 330 120 380 60 520-10 640 30 820 40 820 40V420Z" fill="#8fbf7c"/><path d="M300 400C380 330 560 320 700 350L820 330V420H300Z" fill="#b7a98a"/>${stroke("M420 360C400 300 380 260 330 230S230 150 190 92M640 340C600 260 560 220 470 170S400 90 380 62", "#5aa6dc", 5)}${[[400, 200], [560, 130], [300, 270], [650, 240], [480, 290]].map(([x, y]) => dot(x, y, 7, "#b5382a")).join("")}${cloud(130, 180, 0.7)}${cloud(690, 110, 0.8)}`,
	() =>
		`${box(0, 0, 800, 400, "#0f1631")}${times(40, (i) => dot((i * 137) % 800, (i * 83) % 392, 1.5 + (i % 3) * 0.7, "#fff", 'opacity=".8"'))}<clipPath id="globe"><circle cx="400" cy="200" r="184"/></clipPath>${dot(400, 200, 192, "#7fb8e8", 'opacity=".35"')}${dot(400, 200, 184, "#2f7fc0")}<g clip-path="url(#globe)"><path d="M330 20C420 10 470 50 450 90S380 100 372 130 300 130 300 90 290 30 330 20Z" fill="#8fbf7c"/><path d="M330 150C400 130 470 150 490 200S450 280 430 330 380 380 366 320 340 260 316 230 290 170 330 150Z" fill="#c2b071"/><path d="M480 60C560 40 600 90 600 150S540 170 510 150 460 80 480 60Z" fill="#a7c087"/><path d="M200 120C240 130 250 190 236 240S200 300 190 260Z" fill="#8fbf7c"/><path d="M260 250C320 236 380 262 440 244" stroke="#fff" stroke-width="12" opacity=".6" fill="none" stroke-linecap="round"/><path d="M440 110C500 96 540 120 590 104" stroke="#fff" stroke-width="10" opacity=".6" fill="none" stroke-linecap="round"/></g>`,
];
export const zoomPicture: Picture = {
	label: "Ein Blick von oben, der mit jedem Schritt zehnmal so breit wird",
	art: (look) => {
		const stop = Number(look);
		const exp = stop + 2;
		return `${views[stop]()}${line(40, 372, 760, 372, INK, 11)}${line(40, 372, 760, 372, "#fff", 5)}${line(40, 358, 40, 386, "#fff", 7)}${line(760, 358, 760, 386, "#fff", 7)}${plate(400, 352, `${whole(10 ** exp)} m`, PAPER, INK, 44)}${plate(110, 44, power(10, exp, 56, " m"), AMBER, INK, 56, 190)}`;
	},
};
const powersOfTen: LabView = {
	render: (v) => {
		const digits = `${v.a}${"0".repeat(v.n)}`;
		// The points that group three digits need room as well.
		const count = digits.length;
		const step = Math.min(56, 770 / (count + Math.floor((count - 1) / 3) * 0.35));
		const gap = step * 0.35;
		const all = count * step + Math.floor((count - 1) / 3) * gap;
		let x = 400 - all / 2;
		const cells = [...digits].map((digit, i) => {
			const zero = i >= String(v.a).length;
			const here = x + step / 2;
			x += step;
			const point = (count - 1 - i) % 3 === 0 && i < count - 1;
			const art = `${box(here - step / 2 + 2, 200, step - 4, 92, zero ? "#ffd9ae" : "#d5e6f8", 8)}${text(here, 246, digit, Math.max(40, step * 0.95), zero ? "#a8480c" : BLUE)}${point ? dot(x + gap / 2, 284, 5.5, INK) : ""}`;
			if (point) x += gap;
			return zero ? part(`z${i}`, art) : art;
		});
		return drawing(
			`${v.a} mal 10 hoch ${v.n} ist ${whole(v.a * 10 ** v.n)}`,
			`${sky()}${skyline(400, "#c9e0e6")}${box(0, 0, 800, 126, "#33506b")}${text(400, 64, `${v.a} · ${power(10, v.n, 74)}`, 74, "#fff")}${cells.join("")}${rimmed(400, 346, v.n === 1 ? "1 Null angehängt" : `${v.n} Nullen angehängt`, 42, "#8f3c08")}`,
		);
	},
};

/* ---------- 1.14 The pond that is suddenly full ---------- */
/** On day n the water lilies fill the first 2ⁿ of 64 places. */
const lily = (x: number, y: number, i: number): string =>
	`<path d="M${x} ${y}L${x + 34} ${y - 9}A36 17 0 1 0 ${x + 34} ${y + 9}Z" fill="${i % 3 ? "#4e9a56" : "#5fae5c"}"/>${i % 2 ? "" : `<path d="M${x - 12} ${y - 2}q4-14 10-2q2-16 8-4q8-8 6 6q-4 8-14 8t-10-8Z" fill="#f3a6c0"/>`}`;
export const pondPicture: Picture = {
	label: "Ein Teich im Stadtpark. Die Seerosen verdoppeln sich jeden Tag.",
	art: (look) => {
		const today = Number(look);
		const [columns, rows] = [2 ** Math.ceil(today / 2), 2 ** Math.floor(today / 2)];
		return `${box(0, 0, 800, 400, "#8fc282")}${box(28, 84, 744, 304, "#3f93c4", 60)}${box(44, 98, 712, 276, "#57a8d4", 50)}${times(rows * columns, (k) => {
			const [i, j] = [k % columns, Math.floor(k / columns)];
			return part(`p${i}-${j}`, lily(96 + i * 87, 124 + j * 33, i * 3 + j));
		})}${plate(400, 40, `Tag ${today}: ${today ? `${2 ** today} Seerosen` : "1 Seerose"}`, today === 6 ? AMBER : PAPER, INK, 48)}`;
	},
};
const FACTORS = [2, 3, 10];
const doubling: LabView = {
	render: (v) => {
		const f = FACTORS[v.f];
		const values = Array.from({ length: v.n + 1 }, (_, i) => f ** i);
		const top = values[v.n];
		const step = Math.min(110, 760 / values.length);
		const x0 = 400 - (step * values.length) / 2;
		const height = (value: number) => Math.max(3, (value / top) * 206);
		return drawing(
			`Säulen für die Schritte 0 bis ${v.n}: Malnehmen mit ${f} ergibt am Ende ${whole(top)}, nur dazuzählen ergibt ${whole(1 + f * v.n)}`,
			`${sky()}${box(0, 350, 800, 50, "#dfe5e2")}${text(400, 38, v.n ? power(f, v.n, 56, ` = ${whole(top)}`) : "Start: 1", 56, "#8f3c08")}${text(400, 98, `nur dazuzählen: ${whole(1 + f * v.n)}`, 40, BLUE)}${values
				.map((value, i) => {
					const x = x0 + i * step;
					return `${part(`b${i}`, box(x + step * 0.1, 350 - height(value), step * 0.44, height(value), SECOND, 3))}${box(x + step * 0.58, 350 - height(1 + f * i), step * 0.3, height(1 + f * i), FIRST, 3)}${text(x + step / 2, 376, String(i), 36)}`;
				})
				.join("")}`,
		);
	},
};

/* ---------- 1.15 Lining up without a rest ---------- */
const TOPS = ["#2f9d8f", "#e07b28", "#5b67b5", "#d9688a", "#4a7fc0"];
const kid = (x: number, y: number, i: number, sad = false): string =>
	`<path d="M${x - 17} ${y + 24}v-10q0-14 17-14t17 14v10Z" fill="${sad ? "#c2382a" : TOPS[i % 5]}"/>${dot(x, y - 10, 13, ["#f6d0b0", "#c98f63", "#e8b88e", "#7d4e2e"][i % 4])}<path d="M${x - 13} ${y - 11}a13 13 0 0 1 26 0q-13-9-26 0Z" fill="${["#8a4a22", "#241a17", "#d8a848"][i % 3]}"/>`;
const queue = (size: number): string => {
	const full = Math.floor(24 / size) * size;
	const rows = Math.ceil(24 / size);
	const [dx, dy] = [Math.min(74, 700 / size), Math.min(96, 280 / rows)];
	const y0 = 236 - ((rows - 1) * dy) / 2;
	return times(24, (i) =>
		kid(400 + ((i % size) - (size - 1) / 2) * dx, y0 + Math.floor(i / size) * dy, i, i >= full),
	);
};
const verdict = (term: string, good: boolean): string =>
	`${plate(400, 38, term, good ? "#bfe6c5" : "#ffe1dc", INK, 46)}${good ? tick(690, 38) : cross(690, 38)}`;
export const queuePicture: Picture = {
	label: "24 Kinder stellen sich auf dem Platz in gleich langen Reihen auf",
	art: `${box(0, 0, 800, 400, "#d9cdb8")}${times(9, (i) => line(0, 84 + i * 40, 800, 84 + i * 40, "#c9bba2", 3))}${when("0", `${times(24, (i) => kid(70 + ((i * 97) % 660), 116 + ((i * 59) % 240), i))}${plate(400, 38, "24 Kinder", AMBER, INK, 46)}`)}${when("1", `${queue(5)}${verdict("24 : 5 = 4 Rest 4", false)}`)}${when("2", `${queue(4)}${verdict("24 : 4 = 6", true)}`)}${when("3", `${queue(9)}${verdict("24 : 9 = 2 Rest 6", false)}`)}`,
};
const RULES = [2, 3, 4, 5, 9, 10];
const divisibility: LabView = {
	render: (v) => {
		const own = divisors(v.n);
		const perRow = 10;
		const chips = own.map((d, i) => {
			const row = Math.floor(i / perRow);
			const inRow = Math.min(perRow, own.length - row * perRow);
			return part(
				`d${d}`,
				`${box(400 + (i % perRow - inRow / 2) * 78 + 3, 276 + row * 58, 72, 50, "#bfe6c5", 8)}${text(400 + (i % perRow - inRow / 2) * 78 + 39, 301 + row * 58, String(d), 36)}`,
			);
		});
		return drawing(
			`Die Zahl ${v.n}, Quersumme ${digitSum(v.n)}, ist teilbar durch ${RULES.filter((d) => v.n % d === 0).join(", ") || "keine der Zahlen 2, 3, 4, 5, 9 und 10"}. Teiler: ${own.join("; ")}`,
			`${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 100, "#33506b")}${text(250, 50, String(v.n), 72, "#fff")}${text(560, 50, `Quersumme ${digitSum(v.n)}`, 42, "#ffe08a")}${RULES.map((d, i) => {
				const yes = v.n % d === 0;
				const x = 72 + i * 131;
				return `${box(x - 60, 112, 120, 104, yes ? "#bfe6c5" : "#fffdf6", 10, `stroke="${yes ? GREEN : "#b9c0c8"}" stroke-width="4"`)}${text(x, 140, `: ${d}`, 42)}${yes ? tick(x, 186, 0.8) : cross(x, 186, 0.8)}`;
			}).join("")}${text(400, 246, own.length === 1 ? "1 Teiler" : `${own.length} Teiler`, 36, GREEN)}${chips.join("")}`,
		);
	},
};

/* ---------- 1.16 The tree of prime numbers ---------- */
const leaf = (x: number, y: number, n: number): string =>
	`${dot(x, y, 30, "#5fae5c", 'stroke="#2c7d42" stroke-width="4"')}${text(x, y, String(n), n > 99 ? 35 : 40, INK)}`;
const knot = (x: number, y: number, n: number): string =>
	plate(x, y, String(n), PAPER, INK, 42);
/** Splits off the smallest prime again and again, at most `depth` times. */
const factorTree = (n: number, depth = 9): string => {
	const primes = primeFactors(n);
	const splits = Math.min(depth, primes.length - 1);
	const [dx, dy] = [Math.min(120, 540 / Math.max(1, splits)), Math.min(84, 312 / Math.max(1, splits))];
	const x0 = 400 - (splits * dx) / 2 + 20;
	const y0 = 392 - 34 - splits * dy;
	let rest = n;
	const branches: string[] = [];
	const marks: string[] = [];
	for (let i = 0; i < splits; i++) {
		const [x, y] = [x0 + i * dx, y0 + i * dy];
		const next = rest / primes[i];
		const last = i === primes.length - 2;
		branches.push(stroke(`M${r1(x)} ${r1(y)}L${r1(x - dx * 0.52)} ${r1(y + dy)}M${r1(x)} ${r1(y)}L${r1(x + dx)} ${r1(y + dy)}`, "#8a5a34", 9));
		marks.push(part(`l${i}`, leaf(x - dx * 0.52, y + dy, primes[i])));
		rest = next;
		marks.push(part(`k${i}-${rest}`, last ? leaf(x + dx, y + dy, rest) : knot(x + dx, y + dy, rest)));
	}
	const root = primes.length === 1 ? leaf(x0, y0, n) : knot(x0, y0, n);
	return `${branches.join("")}${root}${marks.join("")}`;
};
const PARK = `${sky()}${cloud(700, 210, 0.8)}${lawn(356)}`;
export const treePicture: Picture = {
	label: "Ein Zahlenbaum im Stadtpark: Aus der 60 wachsen immer kleinere Zahlen",
	art: (look) => {
		const beat = Number(look);
		return `${PARK}${factorTree(60, beat)}${beat ? plate(560, 44, ["", "60 = 2 · 30", "60 = 2 · 2 · 15", "60 = 2 · 2 · 3 · 5"][beat], beat === 3 ? AMBER : PAPER, INK, 46) : ""}`;
	},
};
const factorTreeView: LabView = {
	render: (v) =>
		drawing(
			isPrime(v.n)
				? `${v.n} ist eine Primzahl, der Baum hat nur ein Blatt`
				: `Zerlegungsbaum: ${v.n} = ${factorText(v.n)}`,
			`${PARK}${factorTree(v.n)}${isPrime(v.n) ? plate(400, 60, `${v.n} ist eine Primzahl.`, AMBER, INK, 48) : plate(790 - widthOf(`${v.n} = ${factorText(v.n)}`, 46) / 2, 40, `${v.n} = ${factorText(v.n)}`, AMBER, INK, 46)}`,
		),
};

/* ---------- 1.17 Two trams, two rhythms ---------- */
const MINUTES = [0, 4, 6, 8, 12];
const bunch = (x: number, y: number): string =>
	`${stroke(`M${x - 26} ${y - 30}L${x} ${y + 54}M${x + 26} ${y - 30}L${x} ${y + 54}M${x} ${y - 50}V${y + 54}`, "#4d8f4a", 6)}${[[-34, -34, 0], [34, -34, 0], [0, -58, 1], [-15, -14, 1], [16, -14, 1]].map(([dx, dy, k]) => `${dot(x + dx, y + dy, 16, k ? "#4a7fc0" : "#d2432f")}${dot(x + dx, y + dy, 6, "#ffe08a")}`).join("")}${shape([[x - 24, y + 20], [x + 24, y + 20], [x + 10, y + 74], [x - 10, y + 74]], "#f3e3c2")}`;
export const tramsPicture: Picture = {
	label: "Eine Haltestelle mit Uhr. Die rote Bahn kommt alle 4 Minuten, die blaue alle 6 Minuten.",
	art: (look) => {
		if (look === "5")
			return `${box(0, 0, 800, 400, "#dbeedd")}${box(0, 330, 800, 70, "#b9824d")}${times(6, (i) => bunch(82 + i * 127, 214))}${plate(400, 48, "12 rote und 18 blaue Blumen", PAPER, INK, 44)}${plate(400, 366, "6 gleiche Sträuße", AMBER, INK, 44)}`;
		const now = MINUTES[Number(look)];
		const row = (every: number, y: number, colour: string) =>
			MINUTES.filter((m) => m <= now && m % every === 0)
				.map((m) => dot(80 + m * 53, y, 15, colour, 'stroke="#fff" stroke-width="4"'))
				.join("");
		return `${sky()}${skyline(248)}${box(0, 236, 800, 24, "#8b949e")}${line(0, 246, 800, 246, "#4b5563", 6)}${now % 4 ? "" : at(250, 246, tram("", "#d2432f"), 1.05)}${now % 6 ? "" : at(550, 246, tram("", "#2f6fb0"), 1.05)}${plate(400, 46, `${now} min`, INK, "#ffe08a", 52)}${box(0, 268, 800, 132, "#f4efe2")}${line(60, 334, 740, 334, INK, 5)}${times(13, (i) => line(80 + i * 53, 324, 80 + i * 53, 344, INK, 4))}${row(4, 306, "#d2432f")}${row(6, 362, "#2f6fb0")}`;
	},
};
const common: LabView = {
	render: (v) => {
		const { a, b } = v;
		const [g, k] = [ggt(a, b), kgv(a, b)];
		const pieces = (y: number, n: number, size: number, unit: number, colour: string, other: string) =>
			`${times(n / size, (i) => box(96 + i * size * unit, y, size * unit - (n / size > 40 ? 1 : 3), 44, i % 2 ? other : colour, 4))}${text(48, y + 22, String(whole(n)), 38)}`;
		const unit = 684 / Math.max(a, b);
		const track = (y: number, every: number, colour: string) =>
			`${line(96, y, 780, y, colour, 7)}${times(k / every + 1, (i) => dot(96 + (i * every * 684) / k, y, k / every > 14 ? 7 : 12, colour, 'stroke="#fff" stroke-width="2.5"'))}${text(48, y, String(every), 38)}`;
		return drawing(
			`${a} und ${b}: Der ggT ist ${g}, das kgV ist ${whole(k)}`,
			`${box(0, 0, 800, 400, "#e7eef2")}${text(400, 34, `ggT = ${g}: Stücke mit Länge ${g}`, 40, GREEN)}${pieces(66, a, g, unit, "#d2694e", "#e59a83")}${pieces(120, b, g, unit, "#2f6fb0", "#6fa3d6")}${line(20, 184, 780, 184, "#c3ced6", 4)}${text(400, 220, `kgV = ${whole(k)}: Hier treffen sie sich`, 40, "#8f3c08")}${box(766, 248, 28, 122, "#ffd75e", 6)}${track(276, a, "#c2503a")}${track(344, b, "#2f6fb0")}`,
		);
	},
};

/* ---------- 1.18 Every shirt with every pair of trousers ---------- */
const SHIRTS = ["#d2432f", "#2f7fc0", "#3f9a5f", "#e0a03a"];
const TROUSERS = ["#33415c", "#a9825a", "#7446a8", "#8a94a0"];
const SHOES = ["#23303f", "#c2382a", "#12797a"];
const shirt = (colour: string): string =>
	`<path d="M-15-30L-40-18-30 8-20 4V34H20V4L30 8 40-18 15-30Q0-18-15-30Z" fill="${colour}" stroke="${INK}" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round"/>`;
const trousers = (colour: string): string =>
	`<path d="M-20-32H20L26 36H6L0-8-6 36H-26Z" fill="${colour}" stroke="${INK}" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round"/>`;
const outfit = (x: number, y: number, top: string, legs: string): string =>
	`${at(x, y + 58, trousers(legs), 0.95)}${at(x, y, shirt(top), 1.05)}`;
export const wardrobePicture: Picture = {
	label: "Ein Kleiderschrank mit drei T-Shirts und zwei Hosen",
	art: `${box(0, 0, 800, 400, "#efe3d2")}${box(0, 372, 800, 28, "#b9824d")}${box(20, 20, 210, 352, "#a9794f", 8)}${box(34, 34, 182, 324, "#f6ead6", 4)}${line(34, 58, 216, 58, "#7d5638", 6)}${times(3, (i) => at(68 + i * 57, 104, shirt(SHIRTS[i]), 0.68))}${line(34, 200, 216, 200, "#7d5638", 6)}${times(2, (i) => at(90 + i * 70, 250, trousers(TROUSERS[i]), 0.9))}${when("0", rimmed(510, 200, "Wie viele Outfits?", 46, VIOLET))}${times(3, (i) => since(i + 1, `${box(256 + i * 180, 72, 170, 300, "#fffdf6", 10)}${outfit(302 + i * 180, 168, SHIRTS[i], TROUSERS[0])}${outfit(382 + i * 180, 168, SHIRTS[i], TROUSERS[1])}`))}${times(3, (i) => when(String(i + 1), plate(520, 38, ["1 · 2 = 2", "2 · 2 = 4", "3 · 2 = 6"][i], AMBER, INK, 46)))}`,
};
const combiTree: LabView = {
	render: (v) => {
		const { t, h, s } = v;
		const all = t * h * s;
		const [top, high] = [104, 286];
		const y = (index: number, count: number) => top + ((index + 0.5) * high) / count;
		const lines: string[] = [];
		const marks: string[] = [];
		const ways = (n: number, width: number, d: string) =>
			lines.push(stroke(d, n > 16 ? "#8a94a0" : "#6b7480", width));
		ways(t, 5, times(t, (i) => `M70 ${top + high / 2}L230 ${r1(y(i, t))}`));
		ways(t * h, 4, times(t * h, (i) => `M250 ${r1(y(Math.floor(i / h), t))}L450 ${r1(y(i, t * h))}`));
		ways(all, 3, times(all, (i) => `M470 ${r1(y(Math.floor(i / s), t * h))}L690 ${r1(y(i, all))}`));
		const fit = (count: number, most: number) => clampTo(high / count / 76, 0.14, most);
		marks.push(times(t, (i) => at(240, y(i, t), shirt(SHIRTS[i]), fit(t, 0.8))));
		marks.push(times(t * h, (i) => at(460, y(i, t * h), trousers(TROUSERS[i % h]), fit(t * h, 0.7))));
		marks.push(times(all, (i) => dot(692, y(i, all), clampTo(high / all / 2.6, 2.6, 13), SHOES[i % s])));
		return drawing(
			`Baumdiagramm: ${t} T-Shirts mal ${h} Hosen mal ${s} Paar Schuhe sind ${all} Outfits`,
			`${box(0, 0, 800, 400, "#f4f1e6")}${text(400, 34, `${t} · ${h} · ${s} = ${all}`, 54, "#8f3c08")}${text(232, 86, t === 1 ? "T-Shirt" : "T-Shirts", 36)}${text(460, 86, h === 1 ? "Hose" : "Hosen", 36)}${text(690, 86, "Schuhe", 36)}${lines.join("")}${dot(66, top + high / 2, 16, INK)}${marks.join("")}`,
		);
	},
};

export const VIEWS_1B: Record<string, LabView> = {
	"order-of-ops": orderOfOps,
	laws,
	power: powers,
	"powers-of-ten": powersOfTen,
	doubling,
	divisibility,
	"factor-tree": factorTreeView,
	"ggt-kgv": common,
	"combi-tree": combiTree,
};
