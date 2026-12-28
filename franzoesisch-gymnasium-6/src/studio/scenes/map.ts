// The map of mainland France, projected from real coordinates. Includes the
// Saône joining the Rhône at Lyon, all curriculum cities, and the eight new
// Grade 6 (1. Fremdsprache) stops.
import { at } from "./picture";

type Coordinate = readonly [longitude: number, latitude: number];
export type MapPoint = readonly [x: number, y: number];
/** Units per degree of latitude; the map is about 390 wide and 385 high. */
const SCALE = 43;
/** At 46.5° north a degree of longitude is this much shorter. */
const SHORTER = Math.cos((46.5 * Math.PI) / 180);
export const project = ([longitude, latitude]: Coordinate): MapPoint => [
	Math.round((longitude + 5) * SCALE * SHORTER * 10) / 10,
	Math.round((51.2 - latitude) * SCALE * 10) / 10,
];

const COAST: Coordinate[] = [
	[2.37, 51.05], [2.55, 51.09], [2.65, 50.82], [3.15, 50.78], [3.28, 50.53],
	[3.67, 50.33], [4.15, 49.98], [4.83, 50.16], [4.87, 49.8], [5.45, 49.5],
	[5.8, 49.54], [6.36, 49.46], [6.73, 49.17], [7.1, 49.15], [7.45, 49.17],
	[8.22, 48.97], [7.8, 48.58], [7.58, 48.1], [7.59, 47.59], [7.0, 47.5],
	[6.9, 47.3], [6.45, 46.93], [6.1, 46.6], [6.1, 46.25], [6.3, 46.35],
	[6.8, 46.43], [6.8, 46.13], [7.04, 45.92], [6.85, 45.6], [7.1, 45.35],
	[6.65, 45.1], [7.0, 44.7], [6.9, 44.35], [7.65, 44.15], [7.53, 43.78],
	[7.27, 43.69], [6.95, 43.5], [6.65, 43.2], [6.15, 43.03], [5.75, 43.12],
	[5.35, 43.28], [4.85, 43.34], [4.55, 43.37], [4.1, 43.55], [3.7, 43.4],
	[3.2, 43.22], [3.04, 42.95], [3.04, 42.55], [3.17, 42.43], [2.5, 42.35],
	[2.0, 42.4], [1.72, 42.5], [1.4, 42.6], [0.7, 42.8], [0.0, 42.7],
	[-0.7, 42.9], [-1.4, 43.05], [-1.78, 43.37], [-1.5, 43.55], [-1.3, 44.3],
	[-1.25, 44.65], [-1.1, 45.5], [-0.72, 45.1], [-1.03, 45.62], [-1.2, 45.8],
	[-1.05, 46.0], [-1.2, 46.2], [-1.5, 46.4], [-1.8, 46.5], [-2.1, 46.85],
	[-2.0, 47.05], [-2.15, 47.27], [-2.55, 47.35], [-2.8, 47.5], [-3.1, 47.55],
	[-3.4, 47.7], [-4.0, 47.85], [-4.37, 47.8], [-4.72, 48.04], [-4.3, 48.1],
	[-4.55, 48.2], [-4.3, 48.3], [-4.77, 48.35], [-4.7, 48.55], [-4.0, 48.72],
	[-3.55, 48.82], [-3.1, 48.87], [-2.7, 48.55], [-2.3, 48.68], [-2.0, 48.65],
	[-1.5, 48.63], [-1.58, 49.0], [-1.85, 49.37], [-1.94, 49.72], [-1.26, 49.69],
	[-1.2, 49.4], [-0.7, 49.35], [-0.2, 49.29], [0.15, 49.43], [0.2, 49.7],
	[0.7, 49.87], [1.1, 49.93], [1.5, 50.1], [1.57, 50.5], [1.58, 50.87],
	[1.85, 50.97],
];
export const FRANCE_LAND: MapPoint[] = COAST.map(project);

const TOWNS = {
	// Curriculum reference cities
	Paris: [2.35, 48.86],
	Lyon: [4.84, 45.76],
	Marseille: [5.4, 43.33],
	Toulouse: [1.44, 43.6],
	Bordeaux: [-0.57, 44.84],
	Rennes: [-1.68, 48.11],
	// Eight Grade 6 1FS continuation stops (distinct from Grade 5 & Grade 6 2FS)
	Nantes: [-1.55, 47.22],
	Brest: [-4.49, 48.39],
	Caen: [-0.37, 49.18],
	Reims: [4.03, 49.26],
	Dijon: [5.04, 47.32],
	Grenoble: [5.72, 45.19],
	Avignon: [4.81, 43.95],
	Angoulême: [0.16, 45.65],
} as const satisfies Record<string, Coordinate>;

export type Town = keyof typeof TOWNS;
export const FRANCE_CITIES = Object.fromEntries(
	Object.entries(TOWNS).map(([name, place]) => [name, project(place)]),
) as Record<Town, MapPoint>;

const COURSES = {
	seine: [
		[4.71, 47.49], [4.08, 48.3], [3.0, 48.38], TOWNS.Paris, [1.95, 48.95],
		[1.48, 49.09], [1.1, 49.44], [0.5, 49.45], [0.15, 49.43],
	],
	loire: [
		[4.22, 44.85], [4.2, 45.6], [4.07, 46.04], [3.16, 46.99], [2.85, 47.5],
		[1.9, 47.9], [1.33, 47.59], [0.69, 47.39], [-0.5, 47.42], TOWNS.Nantes,
		[-2.15, 47.27],
	],
	rhone: [
		[6.1, 46.25], [5.8, 45.9], [5.5, 45.62], TOWNS.Lyon, [4.77, 45.35],
		[4.89, 44.93], [4.72, 44.4], TOWNS.Avignon, [4.63, 43.68], [4.85, 43.34],
	],
	saone: [
		[6.18, 48.08], [5.75, 47.55], [5.38, 47.18], [4.85, 46.78], [4.84, 46.3],
		TOWNS.Lyon,
	],
	garonne: [
		[0.7, 42.8], [0.72, 43.1], TOWNS.Toulouse, [1.1, 44.0], [0.62, 44.2],
		[0.0, 44.55], TOWNS.Bordeaux, [-0.72, 45.1],
	],
} as const satisfies Record<string, readonly Coordinate[]>;
export type River = keyof typeof COURSES;
export const FRANCE_RIVERS = Object.fromEntries(
	Object.entries(COURSES).map(([id, course]) => [id, course.map(project)]),
) as unknown as Record<River, MapPoint[]>;
export const RIVER_NAMES: Record<River, string> = {
	seine: "la Seine",
	loire: "la Loire",
	rhone: "le Rhône",
	saone: "la Saône",
	garonne: "la Garonne",
};

const line = (points: readonly MapPoint[]): string =>
	points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");

/** The land; its stroke has the same colour and rounds the coast. */
export const land = (colour = "#dce8b9", edge = "#fff8e2"): string =>
	`<path d="${line(FRANCE_LAND)}Z" fill="${edge}" stroke="${edge}" stroke-width="9" stroke-linejoin="round"/><path d="${line(FRANCE_LAND)}Z" fill="${colour}" stroke="${colour}" stroke-width="3" stroke-linejoin="round"/>`;
export const river = (id: River, colour = "#5aa9d6", width = 4.5): string =>
	`<path d="${line(FRANCE_RIVERS[id])}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const peak = (x: number, y: number, s: number): string =>
	`<path d="M${x - 11 * s} ${y + 8 * s}L${x} ${y - 11 * s} ${x + 11 * s} ${y + 8 * s}Z" fill="#a08a78"/><path d="M${x - 4 * s} ${y - 4 * s}L${x} ${y - 11 * s} ${x + 4 * s} ${y - 4 * s} ${x} ${y - 1 * s}Z" fill="#fff"/>`;
const range = (places: Coordinate[], s = 1): string =>
	places
		.map(project)
		.map(([x, y]) => peak(x, y, s))
		.join("");

export const ALP_COORDS: readonly Coordinate[] = [
	[6.35, 46.1], [6.2, 45.55], [6.45, 45.2], [6.1, 44.85], [6.5, 44.55],
];
export const PYRENEES_COORDS: readonly Coordinate[] = [
	[-0.75, 43.12], [-0.1, 42.95], [0.55, 43.03], [1.2, 42.82], [1.9, 42.68],
];
export const ALPS = range([...ALP_COORDS]);
export const PYRENEES = range([...PYRENEES_COORDS]);
export const cityDot = (name: Town, colour = "#b8332a", r = 6): string =>
	at(
		...FRANCE_CITIES[name],
		`<circle r="${r}" fill="#fff"/><circle r="${r * 0.62}" fill="${colour}"/>`,
	);
