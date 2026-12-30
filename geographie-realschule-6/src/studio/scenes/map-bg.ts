// Real Natural Earth Europe map vectors projected cleanly into 800×400 SVG scenes.
// Reuses the verified offline GeoJSON in src/data/countries.json (public domain).
import countries from "../../data/countries.json";

export type Bounds = readonly [
	west: number,
	east: number,
	south: number,
	north: number,
];
export type Coord = readonly [lon: number, lat: number];

export const BOUNDS = {
	europe: [-22, 66, 34, 71] as Bounds,
	europeEast: [8, 52, 34, 62] as Bounds,
	regional: [-4, 22, 42, 57] as Bounds,
	alps: [6, 17, 44.8, 49.4] as Bounds,
	northSea: [-1, 16, 51, 61.5] as Bounds,
	greeceCrete: [18, 30, 33.8, 41.2] as Bounds,
	crete: [23.2, 26.6, 34.7, 36.1] as Bounds,
};

export function mapXY(
	lon: number,
	lat: number,
	bounds: Bounds,
	box: readonly [x: number, y: number, w: number, h: number] = [12, 12, 776, 376],
): [number, number] {
	const [west, east, south, north] = bounds;
	const [bx, by, bw, bh] = box;
	const cosLat = Math.cos((((south + north) / 2) * Math.PI) / 180);
	const scaledW = (east - west) * cosLat;
	const scale = Math.min(bw / scaledW, bh / (north - south));
	const spanW = scaledW * scale;
	const x = bx + bw / 2 + ((lon - west) / (east - west) - 0.5) * spanW;
	const y = by + bh / 2 + ((north + south) / 2 - lat) * scale;
	return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

export function mapLayer(
	bounds: Bounds,
	clipId: string,
	options: {
		box?: readonly [number, number, number, number];
		highlight?: Record<string, string>;
		land?: string;
		sea?: string;
		stroke?: string;
	} = {},
): string {
	const box = options.box ?? [12, 12, 776, 376];
	const [bx, by, bw, bh] = box;
	const [west, east, south, north] = bounds;
	const land = options.land ?? "#dfebd2";
	const sea = options.sea ?? "#c4e2f5";
	const stroke = options.stroke ?? "#7f9a86";
	const hl = options.highlight ?? {};
	const paths = countries
		.map((country) => {
			const polygons = (
				country.geometry.type === "Polygon"
					? [country.geometry.coordinates]
					: country.geometry.coordinates
			) as number[][][][];
			const visible = polygons.filter(
				([ring]) =>
					ring.some(([lon]) => lon >= west - 2) &&
					ring.some(([lon]) => lon <= east + 2) &&
					ring.some(([, lat]) => lat >= south - 2) &&
					ring.some(([, lat]) => lat <= north + 2),
			);
			if (!visible.length) return "";
			const d = visible
				.flatMap((poly) =>
					poly.map(
						(ring) =>
							`${ring
								.map(([lon, lat], i) => {
									const [px, py] = mapXY(lon, lat, bounds, box);
									return `${i ? "L" : "M"}${px} ${py}`;
								})
								.join(" ")}Z`,
					),
				)
				.join(" ");
			const fill = hl[country.code] ?? land;
			return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`;
		})
		.join("");
	return `<defs><clipPath id="${clipId}"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="14"/></clipPath></defs>
	<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="14" fill="${sea}" stroke="#8db2c9" stroke-width="3"/>
	<g clip-path="url(#${clipId})">${paths}</g>`;
}

export function geoPath(
	points: readonly Coord[],
	bounds: Bounds,
	style: string,
	box?: readonly [number, number, number, number],
): string {
	const d = points
		.map(([lon, lat], i) => {
			const [x, y] = mapXY(lon, lat, bounds, box);
			return `${i ? "L" : "M"}${x} ${y}`;
		})
		.join(" ");
	return `<path d="${d}" fill="none" ${style}/>`;
}

export function geoDot(
	lon: number,
	lat: number,
	bounds: Bounds,
	fill: string,
	r = 10,
	box?: readonly [number, number, number, number],
): string {
	const [x, y] = mapXY(lon, lat, bounds, box);
	return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#fffdf6" stroke-width="4"/>`;
}
