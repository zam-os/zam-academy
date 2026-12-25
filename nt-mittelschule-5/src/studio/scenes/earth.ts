// The earth as seen from space. The coasts are simplified from Natural Earth
// (public domain): rings of whole degrees, longitude and latitude.
import coast from "../../data/coast.json";

const COAST = coast as unknown as [number, number][][];
const rad = Math.PI / 180;
type Seen = [x: number, y: number, front: boolean];
/** A place on a globe of radius 1 whose middle shows lon0, lat0. */
const look = (lon: number, lat: number, lon0: number, lat0: number): Seen => {
	const l = (lon - lon0) * rad;
	const [s, c] = [Math.sin(lat0 * rad), Math.cos(lat0 * rad)];
	return [
		Math.cos(lat * rad) * Math.sin(l),
		-(c * Math.sin(lat * rad) - s * Math.cos(lat * rad) * Math.cos(l)),
		s * Math.sin(lat * rad) + c * Math.cos(lat * rad) * Math.cos(l) > 0,
	];
};
export const onEarth = (
	lon: number,
	lat: number,
	r: number,
	lon0: number,
	lat0: number,
): [number, number] => {
	const [x, y] = look(lon, lat, lon0, lat0);
	return [Math.round(x * r), Math.round(y * r)];
};
/**
 * The continents. Points behind the horizon slide to the edge, so a coast
 * ends where the globe curves away.
 */
export const landOf = (r: number, lon0: number, lat0: number): string =>
	COAST.map((ring) => {
		// A long straight edge would cut through the globe: add steps to it.
		const fine = ring.flatMap(([lon, lat], i): [number, number][] => {
			const [a, b] = ring[(i + 1) % ring.length];
			const n = Math.min(6, Math.ceil(Math.hypot(a - lon, b - lat) / 12));
			return Array.from({ length: n }, (_, k) => [
				lon + ((a - lon) * k) / n,
				lat + ((b - lat) * k) / n,
			]);
		});
		const seen = fine.map(([lon, lat]) => look(lon, lat, lon0, lat0));
		if (seen.filter(([, , front]) => front).length < 3) return "";
		return `M${seen
			.map(([x, y, front]) => {
				const size = front ? 1 : Math.hypot(x, y) || 1;
				return `${Math.round((x / size) * r)} ${Math.round((y / size) * r)}`;
			})
			.filter((point, i, all) => point !== all[i - 1])
			.join("L")}Z`;
	}).join("");
export const earth = (r: number, lon0 = 12, lat0 = 20): string =>
	`<circle r="${r}" fill="#4f9fd0"/><path d="${landOf(r, lon0, lat0)}" fill="#79b765" stroke="#79b765" stroke-width="1.5"/>`;
