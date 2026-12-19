import { describe, expect, it } from "vitest";
import { completion, freshProgress } from "../src/storage/progress";
import {
	DIAGRAM_BARS,
	LAC_LEMAN,
	renderBarChart,
	ROMANDIE_LABEL_BOUNDS,
	ROMANDIE_ZONE,
	SUISSE_CITIES,
	SUISSE_LAND,
	type MapPoint,
} from "../src/suisse-loire-map";

function segmentDistance(p: MapPoint, a: MapPoint, b: MapPoint): number {
	const dx = b[0] - a[0],
		dy = b[1] - a[1];
	const t = Math.max(
		0,
		Math.min(
			1,
			((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy),
		),
	);
	return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}
function lineDistance(p: MapPoint, points: readonly MapPoint[]): number {
	return Math.min(
		...points.slice(1).map((b, i) => segmentDistance(p, points[i], b)),
	);
}
function insidePolygon(
	[x, y]: MapPoint,
	polygon: readonly MapPoint[],
): boolean {
	let inside = false;
	for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
		const a = polygon[i],
			b = polygon[j];
		if (
			a[1] > y !== b[1] > y &&
			x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]
		)
			inside = !inside;
	}
	return inside;
}

describe("Swiss map geometry and proportional diagrams", () => {
	it("places all cities and their labels inside Switzerland", () => {
		for (const city of Object.values(SUISSE_CITIES)) {
			expect(insidePolygon(city.pin, SUISSE_LAND), city.name).toBe(true);
			expect(insidePolygon(city.labelAt, SUISSE_LAND), city.name).toBe(true);
			expect(
				Math.hypot(
					city.labelAt[0] - city.pin[0],
					city.labelAt[1] - city.pin[1],
				),
				city.name,
			).toBeLessThan(24);
		}
	});
	it("places Romandie cities inside the western zone and Berne/Zurich east of it", () => {
		const { geneve, lausanne, fribourg, berne, zurich } = SUISSE_CITIES;
		for (const city of [geneve, lausanne, fribourg])
			expect(insidePolygon(city.pin, ROMANDIE_ZONE), city.name).toBe(true);
		for (const point of ROMANDIE_LABEL_BOUNDS) {
			expect(insidePolygon(point, ROMANDIE_ZONE), point.join(",")).toBe(true);
			expect(insidePolygon(point, SUISSE_LAND), point.join(",")).toBe(true);
			expect(point[1]).toBeLessThan(fribourg.pin[1] - 14);
		}
		for (const city of [berne, zurich])
			expect(insidePolygon(city.pin, ROMANDIE_ZONE), city.name).toBe(false);
		expect(lineDistance(geneve.pin, LAC_LEMAN)).toBeLessThan(12);
		expect(lineDistance(lausanne.pin, LAC_LEMAN)).toBeLessThan(12);
		expect(geneve.pin[0]).toBeLessThan(lausanne.pin[0]);
		expect(geneve.pin[1]).toBeGreaterThan(lausanne.pin[1]);
		expect(lausanne.pin[0]).toBeLessThan(fribourg.pin[0]);
		expect(fribourg.pin[0]).toBeLessThan(berne.pin[0]);
		expect(berne.pin[0]).toBeLessThan(zurich.pin[0]);
	});
	it("renders scaled bar widths matching the 40-pupil survey exactly", () => {
		expect(DIAGRAM_BARS.reduce((sum, b) => sum + b.count, 0)).toBe(40);
		expect(DIAGRAM_BARS.reduce((sum, b) => sum + b.pct, 0)).toBe(100);
		const svg = renderBarChart();
		const widths = [
			...svg.matchAll(/width="(\d+)" height="20" rx="5" class="bar-fill"/g),
		].map((m) => Number(m[1]));
		expect(widths).toEqual([160, 80, 48, 32]);
		expect(widths[0] / widths[1]).toBe(2);
		expect(widths[1] / widths[3]).toBe(2.5);
	});
});

describe("course progress", () => {
	it("counts only lessons in the Grade 9 1. Fremdsprache package", () => {
		const progress = freshProgress();
		expect(completion(progress)).toEqual({ completed: 0, total: 36, percent: 0 });
	});
});
