// Maps drawn from src/data/maps.json (Natural Earth, public domain, prepared
// once by scripts/build-map-data.mjs). Everything is local: no tile server,
// no request. Places are longitude and latitude in the projection of the
// stored paths; each map is moved and scaled into the picture.
import data from "../../data/maps.json";
import { at } from "./picture";

interface Shape {
	id: string;
	d: string;
}
interface MapData {
	proj: { lonMin: number; latMax: number; k: number; c: number; width: number; height: number };
	layers: Record<string, Shape[]>;
}
export type MapName = "world" | "germany" | "bavaria" | "egypt" | "rome" | "limes";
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

/** The unnamed rivers of the source are left out: they only add noise. */
const RIVERS = new Set(["Rhein", "Rhine", "Elbe", "Donau", "Danube", "Main", "Weser", "Oder", "Mosel", "Inn", "Isar", "Regnitz", "Salzach", "Lech", "Nile"]);
export const shapes = (name: MapName, layer: string, keep?: (id: string) => boolean): string =>
	(MAPS[name].layers[layer] ?? [])
		.filter(({ id }) => (keep ? keep(id) : layer !== "rivers" || RIVERS.has(id)))
		.map(({ d }) => d)
		.join("");
export const land = (d: string, fill: string, stroke = "none", width = 1, extra = ""): string =>
	`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" ${extra}/>`;
export const stream = (d: string, width: number, colour = "#3f8fce", extra = ""): string =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

/** The source has a gap in the Rhine between Lake Constance and Karlsruhe. */
const UPPER_RHINE: [number, number][] = [
	[9.18, 47.66], [8.86, 47.66], [8.62, 47.68], [8.45, 47.58], [8.2, 47.61], [7.95, 47.56],
	[7.59, 47.56], [7.52, 47.8], [7.57, 48.03], [7.75, 48.35], [7.82, 48.62], [8.1, 48.88], [8.23, 49.0],
];
export const upperRhine = (name: "germany" | "limes"): string =>
	`M${UPPER_RHINE.map(([lon, lat]) => spotOn(name, lon, lat).map((n) => n.toFixed(1)).join(" ")).join("L")}`;

/* ---------- the globe ---------- */
const COAST: [number, number][][] = MAPS.world.layers.continents.flatMap(({ d }) =>
	d
		.split("M")
		.filter(Boolean)
		.map((ring) => {
			const p = MAPS.world.proj;
			const all = [...ring.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(
				([, x, y]): [number, number] => [Number(x) / p.k + p.lonMin, p.latMax - Number(y) / p.k],
			);
			// Fewer points are enough on a small globe.
			const some = all.filter(([lon, lat], i) => {
				if (!i) return true;
				const [a, b] = all[i - 1];
				return i % 3 === 0 || Math.hypot(lon - a, lat - b) > 5;
			});
			return all.length > 9 ? some : [];
		})
		.filter((ring) => ring.length > 4),
);
/**
 * The continents as seen from far above one place. Points behind the horizon
 * slide to the edge, so a coast ends where the globe curves away.
 */
export function globeLand(lon0: number, r: number, lat0 = 12): string {
	const rad = Math.PI / 180;
	const [sin0, cos0] = [Math.sin(lat0 * rad), Math.cos(lat0 * rad)];
	return COAST.map((ring) => {
		let seen = 0;
		const points = ring.map(([lon, lat]) => {
			const l = (lon - lon0) * rad;
			const x = Math.cos(lat * rad) * Math.sin(l);
			const y = cos0 * Math.sin(lat * rad) - sin0 * Math.cos(lat * rad) * Math.cos(l);
			const front = sin0 * Math.sin(lat * rad) + cos0 * Math.cos(lat * rad) * Math.cos(l) > 0;
			if (front) seen++;
			const size = front ? 1 : Math.hypot(x, y) || 1;
			return `${((x / size) * r).toFixed(1)} ${((-y / size) * r).toFixed(1)}`;
		});
		return seen > 2 ? `M${points.join("L")}Z` : "";
	}).join("");
}
/** A line on the globe through the given places, only its front half. */
export function globeLine(lon0: number, r: number, places: [number, number][], lat0 = 12): string {
	const rad = Math.PI / 180;
	const [sin0, cos0] = [Math.sin(lat0 * rad), Math.cos(lat0 * rad)];
	let open = false;
	return places
		.map(([lon, lat]) => {
			const l = (lon - lon0) * rad;
			const x = Math.cos(lat * rad) * Math.sin(l);
			const y = cos0 * Math.sin(lat * rad) - sin0 * Math.cos(lat * rad) * Math.cos(l);
			const front = sin0 * Math.sin(lat * rad) + cos0 * Math.cos(lat * rad) * Math.cos(l) > 0;
			if (!front) {
				open = false;
				return "";
			}
			const step = `${open ? "L" : "M"}${(x * r).toFixed(1)} ${(-y * r).toFixed(1)}`;
			open = true;
			return step;
		})
		.join("");
}
