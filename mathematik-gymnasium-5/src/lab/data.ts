// What the models show and the lessons calculate with, without any drawing.
import { fmt, paren } from "../exercises/format";
import {
	type GridPoint,
	LENGTH,
	MASS,
	MONEY,
	type TermNode,
	TIME,
	type UnitLadder,
} from "../models";

const n0 = (value: number): string => fmt(value, 0);

/** Sliders may name a unit beyond the short ladders; it stays on the last rung. */
export const rung = (ladder: UnitLadder, index: number): number =>
	Math.min(index, ladder.units.length - 1);
export const LADDERS_LM = [LENGTH, MASS];
export const LADDERS_GZ = [MONEY, TIME];

/** Seconds as h, min and s: times are never written with a comma. */
export function timeText(seconds: number): string {
	const h = Math.floor(seconds / 3600);
	const min = Math.floor((seconds % 3600) / 60);
	const s = seconds % 60;
	const parts = [h ? `${h} h` : "", min ? `${min} min` : "", s ? `${s} s` : ""];
	return parts.filter(Boolean).join(" ") || "0 s";
}

export const MEASURE_OBJECTS: Array<{
	name: string;
	low: number;
	high: number;
}> = [
	{ name: "Länge eines Bleistifts", low: 0.1, high: 0.25 },
	{ name: "Höhe einer Tür", low: 1.8, high: 2.5 },
	{ name: "Weg von München nach Nürnberg", low: 150000, high: 200000 },
];
export const MEASURE_UNITS = ["mm", "cm", "m", "km"];
export const toMetres = (value: number, unit: number): number =>
	value * [0.001, 0.01, 1, 1000][unit];
export const PACK_SIZES = [6, 8, 10];

/** One big unit has `base` small units. */
export const NOTATION_KINDS = [
	{ big: "€", small: "ct", base: 100, digits: 2 },
	{ big: "m", small: "cm", base: 100, digits: 2 },
	{ big: "kg", small: "g", base: 1000, digits: 3 },
	{ big: "km", small: "m", base: 1000, digits: 3 },
];

export const SCALES: Array<{ label: string; factor: number }> = [
	{ label: "1 : 10", factor: 10 },
	{ label: "1 : 100", factor: 100 },
	{ label: "1 : 25.000", factor: 25000 },
	{ label: "5 : 1", factor: 0.2 },
];
/** A length in cm in the largest sensible unit. */
export function lengthText(cm: number): string {
	if (cm >= 100000) return `${fmt(cm / 100000, 3)} km`;
	if (cm >= 100) return `${fmt(cm / 100, 2)} m`;
	if (cm >= 1) return `${fmt(cm, 2)} cm`;
	return `${fmt(cm * 10, 1)} mm`;
}

/** The worked steps of the three terms with integers. */
export function intTermSteps(
	term: number,
	a: number,
	b: number,
	d: number,
): { text: string; steps: string[]; value: number } {
	const [n, p] = [(x: number) => fmt(x, 0), (x: number) => paren(x, 0)];
	if (term === 1)
		return {
			text: `(${n(a)} + ${p(b)}) · ${p(d)}`,
			steps: [`${p(a + b)} · ${p(d)}`, n((a + b) * d)],
			value: (a + b) * d,
		};
	const sign = term === 2 ? "−" : "+";
	const value = term === 2 ? a - b * d : a + b * d;
	return {
		text: `${n(a)} ${sign} ${p(b)} · ${p(d)}`,
		steps: [`${n(a)} ${sign} ${p(b * d)}`, n(value)],
		value,
	};
}

/** Two numbers of the column calculation, both above one million. */
export const bigNumber = (
	millions: number,
	thousands: number,
	last: number,
): number => millions * 1_000_000 + thousands * 1000 + last;
/** What the sliders of that model leave open: the last three digits. */
export const LAST_DIGITS = [475, 268];

/** Terms the labs of Lernbereich 1.2 and 3.2 break up; both are tested in mathematics.test.ts. */
export const ADD_TERMS: TermNode[] = [
	{ op: "−", left: { op: "+", left: 34, right: -12 }, right: 9 },
	{ op: "+", left: 25, right: { op: "−", left: 8, right: 15 } },
	{ op: "−", left: { op: "−", left: 40, right: 7 }, right: { op: "+", left: 12, right: -5 } },
];
export const MIXED_TERMS: TermNode[] = [
	{ op: "+", left: 6, right: { op: "·", left: 3, right: -4 } },
	{ op: "·", left: { op: "+", left: 6, right: 3 }, right: -4 },
	{ op: "−", left: { op: ":", left: 48, right: -6 }, right: { op: "^", left: 2, right: 3 } },
	{ op: ":", left: { op: "−", left: 30, right: { op: "·", left: 2, right: 9 } }, right: 4 },
];

/** Sum with a chosen order of the summands: the tidy order gives round steps. */
export const REGROUP_TERMS: number[][] = [
	[27, -13, 23, -7],
	[-48, 95, -52, 5],
	[64, 17, -14, -7, 40],
];
export const regroupOrder = (numbers: number[], sorted: boolean): number[] => {
	if (!sorted) return numbers;
	// Pair the numbers whose sum is a multiple of ten; what stays pairs up at the end.
	const rest = [...numbers];
	const out: number[] = [];
	while (rest.length > 0) {
		const first = rest.shift()!;
		const partner = rest.findIndex((n) => (first + n) % 10 === 0);
		out.push(first);
		if (partner >= 0) out.push(rest.splice(partner, 1)[0]);
	}
	return out;
};
export const regroupSteps = (numbers: number[], sorted: boolean): number[] => {
	const order = regroupOrder(numbers, sorted);
	const sums: number[] = [];
	order.reduce((sum, n) => {
		sums.push(sum + n);
		return sum + n;
	}, 0);
	return sums.slice(1);
};
export const QUAD_A: GridPoint = { x: 1, y: 1 };
export const quadPoints = (v: Record<string, number>): GridPoint[] => [
	QUAD_A,
	{ x: v.bx, y: 1 },
	{ x: v.cx, y: v.cy },
	{ x: v.dx, y: v.dy },
];

/** A lake on a grid and the rectangle that replaces it. Its true area: LAKE_AREA km². */
export const LAKE: GridPoint[] = [
	{ x: 2, y: 1 }, { x: 5, y: 1 }, { x: 8, y: 2 }, { x: 9, y: 4 }, { x: 7, y: 5 }, { x: 4, y: 5 }, { x: 2, y: 4 }, { x: 1, y: 2 },
];
export const LAKE_AREA = Math.abs(
	LAKE.reduce((sum, p, i) => {
		const q = LAKE[(i + 1) % LAKE.length];
		return sum + p.x * q.y - q.x * p.y;
	}, 0),
) / 2;

/** Milliarden, Millionen and Tausender set apart, as a number is read aloud. */
export const numberName = (mrd: number, mio: number, tsd: number, rest = 0): string => {
	const parts: string[] = [];
	if (mrd > 0) parts.push(`${mrd} ${mrd === 1 ? "Milliarde" : "Milliarden"}`);
	if (mio > 0) parts.push(`${mio} ${mio === 1 ? "Million" : "Millionen"}`);
	if (tsd > 0) parts.push(`${tsd} Tausend`);
	if (rest > 0 || parts.length === 0) parts.push(String(rest));
	return parts.join(" ");
};

export const SIZE_KINDS = [
	{ big: "m", small: "cm", base: 100 },
	{ big: "kg", small: "g", base: 1000 },
	{ big: "€", small: "ct", base: 100 },
];
/** A size in two units times a whole number, written again in the two units. */
export function sizeTimes(kind: number, whole: number, part: number, k: number): string {
	const { big, small, base } = SIZE_KINDS[kind];
	const total = (whole * base + part) * k;
	const bigs = Math.floor(total / base);
	const smalls = total % base;
	return smalls === 0 ? `${n0(bigs)} ${big}` : `${n0(bigs)} ${big} ${n0(smalls)} ${small}`;
}
