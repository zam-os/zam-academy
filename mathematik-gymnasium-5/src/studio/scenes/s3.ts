// Learning area 3.1, products and quotients: rows of seats, buses for a trip,
// queues without a rest, a tree of prime numbers, a wardrobe, the lift that
// climbs three floors, crates to stack, a pond, a square and the view from above.
import type { LabView } from "../../lab/view";
import {
	digitSum,
	divisionSteps,
	divisors,
	factorText,
	isPrime,
	primeFactors,
} from "../../models";
import { figure } from "../people";
import { block, bus, cloud, crane, day, desk, lawn, sky, skyline, squared, street, tree } from "./city";
import {
	AMBER,
	arrow,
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
	signed,
	stroke,
	text,
	tick,
	times,
	VIOLET,
	whole,
	widthOf,
} from "./ink";
import { at, move, type Picture, since, when } from "./picture";

const FIRST = "#3f7fc0";
/** A power with a raised exponent; `rest` follows on the line of the base. */
const power = (base: string | number, exp: string | number, size: number, rest = ""): string =>
	`${base}<tspan font-size="${Math.max(36, Math.round(size * 0.66))}" dy="-${Math.round(size * 0.4)}">${exp}</tspan><tspan dy="${Math.round(size * 0.4)}">${rest || " "}</tspan>`;

/* ---------- 3.1 Rows of seats ---------- */
const seat = (x: number, y: number, colour: string): string =>
	`<path d="M${x - 13} ${y + 12}V${y - 6}q0-10 13-10t13 10V${y + 12}Z" fill="${colour}"/><path d="M${x - 16} ${y + 2}V${y + 13}H${x + 16}V${y + 2}" fill="none" stroke="#2a2030" stroke-width="5" stroke-linecap="round"/>`;
const seats = (from: number, to: number, colour: string, gap = 0): string =>
	times(6, (row) =>
		times(to - from, (i) =>
			seat(116 + (from + i) * 42 + gap, 146 + row * 40, colour),
		),
	);
export const cinemaPicture: Picture = {
	label: "Ein Kinosaal mit 6 Reihen zu je 14 Plätzen",
	art: `${box(0, 0, 800, 400, "#3a2540")}<path d="M150 14H650L620 84H180Z" fill="#f4f1e6"/><path d="M150 14H650L700 110H100Z" fill="#fff" opacity=".1"/>${when("0", text(400, 50, "6 · 14 = ?", 50))}${when("1", text(400, 50, "14 = 10 + 4", 50))}${when("2", text(400, 50, "6 · 10 = 60", 50, BLUE))}${when("3", text(400, 50, "6 · 4 = 24", 50, "#a8480c"))}${since(4, text(400, 50, "60 + 24 = 84", 50, GREEN))}${times(6, (row) => text(46, 146 + row * 40, String(row + 1), 35, "#f3dfe9"))}${when("0", seats(0, 14, "#d2536a"))}${since(1, seats(0, 10, "#4c9fe0"))}${since(1, seats(10, 14, "#f0953a", 34))}`,
};
const strip = (
	y: number,
	value: string,
	fill: string,
	size = 46,
	h = 58,
): string =>
	`${box(130, y - h / 2, 540, h, fill, 10, `stroke="${INK}" stroke-opacity=".25" stroke-width="3"`)}${text(400, y, value, size)}`;
const writtenMult: LabView = {
	render: (v) => {
		const paper = `${desk()}${squared(90, 10, 620, 380)}`;
		if (v.op === 0) {
			const tens = Math.floor(v.b / 10) * 10;
			const ones = v.b % 10;
			const rows = [
				...(tens ? [[tens, "#d5e6f8"] as const] : []),
				...(ones || !tens ? [[ones, "#fde3c8"] as const] : []),
			];
			return drawing(
				`Schriftlich multiplizieren: ${whole(v.a)} · ${v.b} = ${whole(v.a * v.b)}`,
				`${paper}${text(400, 58, `${whole(v.a)} · ${v.b}`, 62)}${rows.map(([factor, fill], i) => strip(136 + i * 74, `${whole(v.a)} · ${factor} = ${whole(v.a * factor)}`, fill)).join("")}${line(130, 270, 670, 270, INK, 7)}${strip(328, `${rows.length > 1 ? "zusammen " : ""}${whole(v.a * v.b)}`, "#d3ecd6", 54, 72)}`,
			);
		}
		const steps = divisionSteps(v.a, v.b);
		const rest = v.a % v.b;
		const fills = ["#d5e6f8", "#fde3c8", "#e7dbf3"];
		return drawing(
			`Schriftlich dividieren: ${whole(v.a)} : ${v.b} = ${whole(Math.floor(v.a / v.b))} Rest ${rest}`,
			`${paper}${text(400, 48, `${whole(v.a)} : ${v.b}`, 58)}${steps.map((step, i) => strip(112 + i * 62, `${step.part} : ${v.b} = ${step.digit}  Rest ${step.rest}`, fills[i], 42, 54)).join("")}${line(130, 280, 670, 280, INK, 7)}${strip(334, `${whole(Math.floor(v.a / v.b))}${rest ? ` Rest ${rest}` : "  kein Rest"}`, rest ? "#ffe1dc" : "#d3ecd6", 52, 72)}`,
		);
	},
};

/* ---------- 3.2 How many buses? ---------- */
const TOPS = ["#2f9d8f", "#e07b28", "#5b67b5", "#d9688a", "#4a7fc0"];
const kid = (x: number, y: number, i: number, sad = false): string =>
	`<path d="M${x - 17} ${y + 24}v-10q0-14 17-14t17 14v10Z" fill="${sad ? "#c2382a" : TOPS[i % 5]}"/>${dot(x, y - 10, 13, ["#f6d0b0", "#c98f63", "#e8b88e", "#7d4e2e"][i % 4])}<path d="M${x - 13} ${y - 11}a13 13 0 0 1 26 0q-13-9-26 0Z" fill="${["#8a4a22", "#241a17", "#d8a848"][i % 3]}"/>`;
const BUSES = ["#2f8fce", "#3f9a5f", "#c2703a", "#7446a8"];
export const busesPicture: Picture = {
	label: "100 Kinder warten auf Busse. In jeden Bus passen 24 Kinder.",
	art: (look) => {
		const now = Number(look);
		const waiting = 100 - now * 24;
		return `${box(0, 0, 800, 400, "#dcd3c4")}${box(0, 66, 800, 130, "#7a838e")}${times(9, (i) => box(20 + i * 92, 184, 52, 6, "#f4efe2", 3))}${times(now, (i) => part(`b${i}`, `${at(104 + i * 197, 182, bus(BUSES[i]), 0.98)}${text(94 + i * 197, 122, "24", 44, INK)}`))}${times(waiting, (i) => at(40 + (i % 25) * 30, 226 + Math.floor(i / 25) * 44, kid(0, 0, i, now === 4), 0.86))}${plate(400, 36, now === 4 ? "100 : 24 = 4 Rest 4" : now ? `${now} · 24 = ${now * 24}` : "100 Kinder", now === 4 ? AMBER : PAPER, INK, 46)}${now === 4 ? plate(400, 322, "4 Kinder warten noch.", "#ffe1dc", INK, 44) : ""}`;
	},
};

/* ---------- 3.3 Lining up without a rest ---------- */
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
const RULES = [2, 3, 5, 10];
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
			`Die Zahl ${v.n}, Quersumme ${digitSum(v.n)}, ist teilbar durch ${RULES.filter((d) => v.n % d === 0).join(", ") || "keine der Zahlen 2, 3, 5 und 10"}. Teiler: ${own.join("; ")}`,
			`${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 100, "#33506b")}${text(250, 50, String(v.n), 72, "#fff")}${text(560, 50, `Quersumme ${digitSum(v.n)}`, 42, "#ffe08a")}${RULES.map((d, i) => {
				const yes = v.n % d === 0;
				const x = 103 + i * 198;
				return `${box(x - 88, 112, 176, 104, yes ? "#bfe6c5" : "#fffdf6", 10, `stroke="${yes ? GREEN : "#b9c0c8"}" stroke-width="4"`)}${text(x, 140, `: ${d}`, 42)}${yes ? tick(x, 186, 0.8) : cross(x, 186, 0.8)}`;
			}).join("")}${text(400, 246, own.length === 1 ? "1 Teiler" : `${own.length} Teiler`, 36, GREEN)}${chips.join("")}`,
		);
	},
};

/* ---------- 3.4 The tree of prime numbers ---------- */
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

/* ---------- 3.5 Every shirt with every pair of trousers ---------- */
const SHIRTS = ["#d2432f", "#2f7fc0", "#3f9a5f", "#e0a03a"];
const TROUSERS = ["#33415c", "#a9825a", "#7446a8", "#8a94a0"];
const SHOES = ["#23303f", "#c2382a", "#12797a"];
const shirt = (colour: string): string =>
	`<path d="M-15-30L-40-18-30 8-20 4V34H20V4L30 8 40-18 15-30Q0-18-15-30Z" fill="${colour}" stroke="${INK}" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round"/>`;
const trousers = (colour: string): string =>
	`<path d="M-20-32H20L26 36H6L0-8-6 36H-26Z" fill="${colour}" stroke="${INK}" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round"/>`;
const outfit = (x: number, y: number, top: string, legs: string): string =>
	`${at(x, y + 58, trousers(legs), 0.95)}${at(x, y, shirt(top), 1.05)}`;
/** Three children on three places: with every place one child fewer is left. */
const RUNNERS: [string, string][] = [
	["I", "#1f8a70"],
	["D", "#d96a1c"],
	["M", "#7446a8"],
];
function placesTree(): string {
	const runner = (x: number, y: number, who: number) =>
		`${dot(x, y, 25, RUNNERS[who][1], 'stroke="#fff" stroke-width="4"')}${text(x, y + 1, RUNNERS[who][0], 36, "#fff")}`;
	const branches: string[] = [];
	const heads: string[] = [];
	for (const first of [0, 1, 2]) {
		const y = 150 + first * 97;
		branches.push(line(76, 247, 190, y, "#6b7480", 5));
		heads.push(runner(214, y, first));
		[0, 1, 2]
			.filter((who) => who !== first)
			.forEach((second, k) => {
				const row = 126 + (first * 2 + k) * 48.5;
				branches.push(line(240, y, 420, row, "#6b7480", 4), line(468, row, 650, row, "#6b7480", 4));
				heads.push(runner(444, row, second), runner(676, row, 3 - first - second));
			});
	}
	return `${box(0, 0, 800, 400, "#f4f1e6")}${text(400, 34, "3 · 2 · 1 = 6", 54, "#8f3c08")}${["1. Platz", "2. Platz", "3. Platz"].map((place, i) => text([214, 444, 676][i], 86, place, 36)).join("")}${branches.join("")}${dot(66, 247, 16, INK)}${heads.join("")}`;
}
export const wardrobePicture: Picture = {
	label: "Ein Kleiderschrank mit drei T-Shirts und zwei Hosen",
	art: `${box(0, 0, 800, 400, "#efe3d2")}${box(0, 372, 800, 28, "#b9824d")}${box(20, 20, 210, 352, "#a9794f", 8)}${box(34, 34, 182, 324, "#f6ead6", 4)}${line(34, 58, 216, 58, "#7d5638", 6)}${times(3, (i) => at(68 + i * 57, 104, shirt(SHIRTS[i]), 0.68))}${line(34, 200, 216, 200, "#7d5638", 6)}${times(2, (i) => at(90 + i * 70, 250, trousers(TROUSERS[i]), 0.9))}${when("0", rimmed(510, 200, "Wie viele Outfits?", 46, VIOLET))}${times(3, (i) => since(i + 1, `${box(256 + i * 180, 72, 170, 300, "#fffdf6", 10)}${outfit(302 + i * 180, 168, SHIRTS[i], TROUSERS[0])}${outfit(382 + i * 180, 168, SHIRTS[i], TROUSERS[1])}`))}${times(3, (i) => when(String(i + 1), plate(520, 38, ["1 · 2 = 2", "2 · 2 = 4", "3 · 2 = 6"][i], AMBER, INK, 46)))}${when("4", placesTree())}`,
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

/* ---------- 3.6 The lift that always climbs three floors ---------- */
const floorY = (n: number): number => 214 - n * 24;
/** (−3) · 2, (−3) · 1, … : the second number falls, the lift climbs. */
const CLIMB = [2, 1, 0, -1, -2];
const climbStop = (b: number, i: number): string =>
	when(String(i), plate(626, 44 + i * 78, `(−3) · ${signed(b)} = ${whole(-3 * b)}`, AMBER, INK, 42, 322));
export const climbPicture: Picture = {
	label: "Ein Aufzug, der mit jedem Schritt drei Stockwerke höher fährt",
	art: `${box(0, 0, 800, floorY(0), "#a9d8ee")}${box(0, floorY(0), 800, 400 - floorY(0), "#a98563")}${at(350, floorY(0), block(210, 178, "#d2694e", 4, 5))}${box(245, floorY(0), 210, 170, "#e7dccb", 4)}${times(6, (i) => line(245, floorY(0) + 24 + i * 24, 455, floorY(0) + 24 + i * 24, "#c4b599", 3))}${box(116, 30, 66, 360, "#4b5563", 5)}${[6, 3, 0, -3, -6].map((n) => rimmed(94, floorY(n), whole(n), 38, n ? INK : RED, "end")).join("")}${line(104, floorY(0), 800, floorY(0), INK, 5)}${CLIMB.slice(1)
		.map((b, i) => when(String(i + 1), `${arrow(212, floorY(-3 * b) + 66, 212, floorY(-3 * b) + 6, GREEN, 8)}${plate(258, floorY(-3 * b) + 36, "+ 3", "#d3ecd6", INK, 40)}`))
		.join("")}${move(CLIMB.map((b, i) => `${i}:149,${floorY(-3 * b)}`).join(" "), `${box(-29, -24, 58, 46, AMBER, 5, `stroke="${INK}" stroke-width="4"`)}${line(0, -22, 0, 20, INK, 3)}`)}${CLIMB.map((b, i) => `${since(i, plate(626, 44 + i * 78, `(−3) · ${signed(b)} = ${whole(-3 * b)}`, PAPER, INK, 42, 322))}${climbStop(b, i)}`).join("")}`,
};
const multiplying: LabView = {
	render: (v) => {
		const { a, b, op } = v;
		const first = op ? a * b : a;
		const result = op ? a : a * b;
		const said = `${signed(first)} ${op ? ":" : "·"} ${signed(b)}`;
		const zero = op && b === 0;
		const heading = zero ? "Durch 0 geht es nicht!" : `${said} = ${whole(result)}`;
		const [row, column] = [first < 0 ? 1 : 0, b < 0 ? 1 : 0];
		const live = first !== 0 && b !== 0;
		const cell = (r: number, c: number) => {
			const plus = r === c;
			const on = live && r === row && c === column;
			const [x, y] = [306 + c * 236, 172 + r * 112];
			return `${box(x, y, 224, 100, on ? (plus ? "#fbd3a8" : "#bcd8f3") : PAPER, 10, `stroke="${on ? INK : "#c3ced6"}" stroke-width="${on ? 6 : 3}"`)}${text(x + 112, y + 50, plus ? "plus" : "minus", 46, on ? INK : "#5c6671")}`;
		};
		const head = (x: number, y: number, words: string, on: boolean) =>
			plate(x, y, words, on ? AMBER : PAPER, INK, 38, 224);
		return drawing(
			`Vorzeichentafel: ${zero ? "Durch 0 darfst du nicht teilen" : heading}`,
			`${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 90, zero ? "#97382a" : "#33506b")}${text(400, 46, heading, 60, "#fff")}${[0, 1].map((c) => head(418 + c * 236, 132, `2. Zahl ${c ? "−" : "+"}`, b !== 0 && c === column)).join("")}${[0, 1].map((r) => head(166, 222 + r * 112, `1. Zahl ${r ? "−" : "+"}`, first !== 0 && r === row)).join("")}${[0, 1].map((r) => [0, 1].map((c) => cell(r, c)).join("")).join("")}`,
		);
	},
};

/* ---------- 3.7 Which two crates first? ---------- */
const crate = (n: number, colour: string): string =>
	`${box(-68, -118, 136, 118, colour, 6)}${stroke("M-68-96H68M-68-22H68", "#fff", 5, 'opacity=".35"')}${box(-46, -92, 92, 66, PAPER, 9)}${text(0, -59, String(n), 52)}`;
const [A4, B17, C25] = [crate(4, "#3f7fc0"), crate(17, "#5fae8b"), crate(25, "#d2694e")];
const pallet = (sum: string, rest: string, good: boolean): string =>
	`${box(82, 316, 316, 14, "#8a5a34", 3)}${stroke("M96 176V160Q96 152 104 152H376Q384 152 384 160V176", INK, 5)}${plate(240, 116, sum, good ? "#bfe6c5" : PAPER, INK, 56)}${plate(400, 372, rest, good ? "#bfe6c5" : AMBER, INK, 44)}`;
/** Twelve crates for three carts are not three crates for twelve carts. */
const shared = (): string => {
	const small = (x: number, y: number) =>
		`${box(x, y, 34, 34, "#d2694e", 4, `stroke="${INK}" stroke-width="3"`)}`;
	const panel = (x: number) => box(x, 24, 340, 352, "#fffdf6", 16);
	return `${box(0, 0, 800, 400, "#dcebf3")}${panel(24)}${panel(436)}${text(194, 66, "12 : 3 = 4", 54, GREEN)}${text(606, 66, "3 : 12", 54, RED)}${times(3, (i) => `${box(54, 112 + i * 86, 280, 66, "#e4eee6", 10, `stroke="${GREEN}" stroke-width="4"`)}${times(4, (k) => small(76 + k * 66, 128 + i * 86))}`)}${times(12, (i) => box(462 + (i % 4) * 74, 112 + Math.floor(i / 4) * 66, 60, 54, "#f8e6e1", 8, `stroke="${RED}" stroke-width="4" stroke-dasharray="8 6"`))}${times(3, (i) => small(475 + i * 74, 122))}${text(606, 338, "geht nicht auf", 40, RED)}${dot(400, 200, 40, AMBER, `stroke="${INK}" stroke-width="4"`)}${text(400, 200, "≠", 54)}`;
};
export const cratesPicture: Picture = {
	label: "Drei Kisten mit den Zahlen 4, 17 und 25",
	art: `${day()}${street(330)}${at(716, 330, crane(300, -190, 40, ""), 1)}${move("0:150,330 1:166,316 2:166,316 3:640,330", A4)}${move("0:400,330 1:314,316 2:640,330 3:166,316", B17)}${move("0:640,330 1:640,330 2:314,316 3:314,316", C25)}${when("0", plate(400, 372, "4 · 17 · 25 = ?", AMBER, INK, 44))}${when("1", pallet("4 · 17 = 68", "68 · 25 = 1.700", false))}${when("2", pallet("4 · 25 = 100", "100 · 17 = 1.700", true))}${when("3", pallet("17 · 25 = 425", "425 · 4 = 1.700", false))}${when("4", shared())}`,
};
const LAWS = ["Kommutativgesetz", "Assoziativgesetz"];
const laws: LabView = {
	render: (v) => {
		const { a, b, c, law } = v;
		const paper = box(0, 0, 800, 400, "#e7eef2");
		if (law === 0) {
			const unit = Math.min(330 / Math.max(a, b), 270 / Math.max(a, b));
			const field = (x: number, wide: number, high: number) => {
				const [w, h] = [wide * unit, high * unit];
				const [x0, y0] = [x - w / 2, 246 - h / 2];
				const lines = unit > 8
					? stroke(`${times(high - 1, (i) => `M${r1(x0)} ${r1(y0 + (i + 1) * unit)}h${r1(w)}`)}${times(wide - 1, (i) => `M${r1(x0 + (i + 1) * unit)} ${r1(y0)}v${r1(h)}`)}`, "#fff", 2, 'opacity=".6"')
					: "";
				return `${box(x0, y0, w, h, FIRST)}${lines}${text(x, 48, `${wide} · ${high} = ${whole(wide * high)}`, 50)}`;
			};
			return drawing(
				`${LAWS[0]}: ${a} mal ${b} und ${b} mal ${a} ergeben beide ${whole(a * b)}, gezeigt als gleich große Rechtecke`,
				`${paper}${field(210, a, b)}${field(590, b, a)}${text(400, 246, "=", 64, GREEN)}`,
			);
		}
		const row = (y: number, term: string, step: string) =>
			`${box(24, y, 752, 166, PAPER, 14)}${text(400, y + 50, term, 54)}${text(400, y + 118, step, 46, GREEN)}`;
		const mark = (inside: string) => `<tspan fill="#a8480c">(${inside})</tspan>`;
		return drawing(
			`${LAWS[1]}: ${a} · ${b} · ${c} ergibt mit beiden Klammern ${whole(a * b * c)}`,
			`${paper}${row(22, `${mark(`${a} · ${b}`)} · ${c}`, `= ${whole(a * b)} · ${c} = ${whole(a * b * c)}`)}${row(210, `${a} · ${mark(`${b} · ${c}`)}`, `= ${a} · ${whole(b * c)} = ${whole(a * b * c)}`)}`,
		);
	},
};

/* ---------- 3.8 The pond that is suddenly full ---------- */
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
/* ---------- 3.9 A square of paving stones ---------- */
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
/** Every storey of the tower is one factor; the product so far stands beside it. */
const powers: LabView = {
	render: (v) => {
		const { base, exp } = v;
		const value = base ** exp;
		const side = Math.abs(base);
		const heading = text(400, 46, power(signed(base), exp, 64, ` = ${whole(value)}`), 64, "#fff");
		const wall = `${box(0, 0, 800, 400, "#e7eef2")}${box(0, 0, 800, 92, "#33506b")}${heading}`;
		if (exp === 2 && side) {
			const size = Math.min(60, 284 / side);
			return drawing(
				`${whole(base)} hoch 2 ist ${whole(value)}, gezeigt als Quadrat aus Platten`,
				`${wall}${paving(side, 250 - (side * size) / 2, 246 - (side * size) / 2, size)}${text(590, 180, base < 0 ? "so viel wie" : "Quadrat mit", 40)}${text(590, 236, `${side} · ${side}`, 60, BLUE)}${text(590, 292, side === 1 ? "Platte" : "Platten", 40)}`,
			);
		}
		return drawing(
			`${whole(base)} hoch ${exp} ist ${whole(value)}: ein Turm mit ${exp} ${exp === 1 ? "Stockwerk, dem Faktor" : "Stockwerken, jedes ist ein Faktor"} ${whole(base)}`,
			`${wall}${times(exp, (i) => {
				const y = 346 - i * 49;
				const sum = base ** (i + 1);
				return part(
					`f${i}`,
					`${box(70, y, 220, 45, i % 2 ? "#5a9bd8" : FIRST, 5)}${text(180, y + 23, i ? `· ${signed(base)}` : signed(base), 38, "#fff")}${i ? text(320, y + 23, `= ${whole(sum)}`, 38, sum < 0 ? "#a8480c" : INK, "start") : ""}`,
				);
			})}`,
		);
	},
};

/* ---------- 3.10 Zooming out ---------- */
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
/** Five cells, and how many they are after 1, 2 and 6 doublings. */
const DISHES: [cells: number, when: string][] = [[5, "Start"], [10, "1-mal"], [20, "2-mal"], [320, "6-mal"]];
const colony = (): string =>
	`${box(0, 0, 800, 400, "#33506b")}${DISHES.map(([cells, stage], i) => {
		const x = 104 + i * 197;
		return `${dot(x, 196, 88, "#eaf3ee", 'stroke="#b8cbd6" stroke-width="7"')}${times(cells, (k) => {
			const far = 74 * Math.sqrt((k + 0.5) / cells);
			return dot(x + far * Math.cos(k * 2.4), 196 + far * Math.sin(k * 2.4), cells > 20 ? 3 : 9, "#3f8f5a");
		})}${text(x, 80, stage, 40, "#ffe08a")}${text(x, 308, String(cells), 46, "#fff")}`;
	}).join("")}${text(596, 308, "…", 46, "#fff")}${plate(400, 368, power("5 · 2", 6, 46, " = 5 · 64 = 320"), AMBER, INK, 46, 470)}`;
export const zoomPicture: Picture = {
	label: "Ein Blick von oben, der mit jedem Schritt zehnmal so breit wird",
	art: (look) => {
		if (look === "6") return colony();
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

export const VIEWS_3: Record<string, LabView> = {
	"written-mult": writtenMult,
	divisibility,
	"factor-tree": factorTreeView,
	"combi-tree": combiTree,
	"int-mult": multiplying,
	laws,
	power: powers,
	"powers-of-ten": powersOfTen,
};
