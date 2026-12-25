// What the models show and the lessons calculate with, without any drawing.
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
export const LADDERS_GZH = [
	MONEY,
	TIME,
	{ ...VOLUME, units: ["ml", "l"], factors: [1000] },
];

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
