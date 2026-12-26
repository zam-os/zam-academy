// What the models show and the lessons calculate with, without any drawing.
import { fmt, paren } from "../exercises/format";
import {
	LENGTH,
	MASS,
	MONEY,
	TIME,
	type UnitLadder,
	VOLUME,
} from "../models";

/** The units the two figures of the area comparison are counted in. */
export const TILES = [
	{ label: "Kästchen", size: 1 },
	{ label: "Zweier-Fliesen", size: 2 },
	{ label: "Vierer-Fliesen", size: 4 },
];
export const tileCount = (area: number, size: number): string =>
	size === 1 || area % size === 0
		? `${Math.floor(area / size)}`
		: `${Math.floor(area / size)} und ${area % size} Kästchen Rest`;

/** Sliders may name a unit beyond the short ladders; it stays on the last rung. */
export const rung = (ladder: UnitLadder, index: number): number =>
	Math.min(index, ladder.units.length - 1);
export const LADDERS_LM = [LENGTH, MASS];
export const LADDERS_GZH = [MONEY, TIME, VOLUME];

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

export const CHART_NAMES = ["Sport", "Kunst", "Musik", "Mathe", "Deutsch"];
export const CHART_KEYS = ["a", "b", "c", "d", "e"];
/** How much taller bar A looks than bar B when the axis starts at `start`. */
export const seemingRatio = (a: number, b: number, start: number): number =>
	(a - start) / (b - start);

/** One big unit has `base` small units. */
export const NOTATION_KINDS = [
	{ big: "€", small: "ct", base: 100, digits: 2 },
	{ big: "m", small: "cm", base: 100, digits: 2 },
	{ big: "kg", small: "g", base: 1000, digits: 3 },
	{ big: "km", small: "m", base: 1000, digits: 3 },
];
export const everydayFraction = (pct: number): string =>
	({ 25: "¼", 50: "½", 75: "¾" })[pct] ?? "";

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
