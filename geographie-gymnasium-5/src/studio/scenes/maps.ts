// Maps drawn from src/data/maps.json (Natural Earth, public domain) and from
// the sketches of this package. Everything is local: no tile server, no
// request. Places are longitude and latitude in the projection of the stored
// paths; each map is moved and scaled into the picture.
import data from "../../data/maps.json";
import type { LonLat } from "../../data/sketches";
import { at } from "./picture";

interface Shape {
	id: string;
	d: string;
}
interface MapData {
	proj: { lonMin: number; latMax: number; k: number; c: number; width: number; height: number };
	layers: Record<string, Shape[]>;
}
export type MapName = "world" | "germany" | "bavaria";
export const MAPS = data as unknown as Record<MapName, MapData>;

/** Where a place lies on its map, in the units of the stored paths. */
export function spotOn(name: MapName, lon: number, lat: number): [number, number] {
	const p = MAPS[name].proj;
	return [(lon - p.lonMin) * p.k * p.c, (p.latMax - lat) * p.k];
}
/** A map placed in the picture: `on` turns a place into picture units. */
export interface Placed {
	put: (art: string) => string;
	on: (lon: number, lat: number) => [number, number];
}
export const placed = (name: MapName, x: number, y: number, scale: number): Placed => ({
	put: (art) => at(x, y, art, scale),
	on: (lon, lat) => {
		const [mx, my] = spotOn(name, lon, lat);
		return [Math.round(x + mx * scale), Math.round(y + my * scale)];
	},
});
export const shapes = (name: MapName, layer: string, keep?: (id: string) => boolean): string =>
	(MAPS[name].layers[layer] ?? [])
		.filter(({ id }) => !keep || keep(id))
		.map(({ d }) => d)
		.join("");
/** A line or ring of places as a path in the units of the stored map. */
export const pathOf = (name: MapName, places: LonLat[], closed = false): string =>
	`M${places.map(([lon, lat]) => spotOn(name, lon, lat).map((n) => n.toFixed(1)).join(" ")).join("L")}${closed ? "Z" : ""}`;
export const land = (d: string, fill: string, stroke = "none", width = 1, extra = ""): string =>
	`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" ${extra}/>`;
export const stream = (d: string, width: number, colour = "#3f8fce", extra = ""): string =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

/** The source has a gap in the Rhine between Lake Constance and Karlsruhe. */
const UPPER_RHINE: LonLat[] = [
	[9.18, 47.66], [8.86, 47.66], [8.62, 47.68], [8.45, 47.58], [8.2, 47.61], [7.95, 47.56],
	[7.59, 47.56], [7.52, 47.8], [7.57, 48.03], [7.75, 48.35], [7.82, 48.62], [8.1, 48.88], [8.23, 49.0],
];
export const upperRhine = pathOf("germany", UPPER_RHINE);
