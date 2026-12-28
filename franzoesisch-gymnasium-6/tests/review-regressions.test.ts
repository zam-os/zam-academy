import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import { completion, freshProgress } from "../src/storage/progress";
import {
	ALP_COORDS,
	FRANCE_CITIES,
	FRANCE_LAND,
	FRANCE_RIVERS,
	type MapPoint,
	PYRENEES_COORDS,
	project,
} from "../src/studio/scenes/map";
import { STOPS } from "../src/studio/stops";
import { clockLabel } from "../src/studio/tools";
import legacy from "./fixtures/de-by-gymnasium-7-franzoesisch-passe-compose-relativsaetze-verneinung-kvt.json";

function segmentDistance(p: MapPoint, a: MapPoint, b: MapPoint): number {
	const dx = b[0] - a[0];
	const dy = b[1] - a[1];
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
function onLand([x, y]: MapPoint): boolean {
	let inside = false;
	for (let i = 0, j = FRANCE_LAND.length - 1; i < FRANCE_LAND.length; j = i++) {
		const a = FRANCE_LAND[i];
		const b = FRANCE_LAND[j];
		if (
			a[1] > y !== b[1] > y &&
			x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]
		)
			inside = !inside;
	}
	return inside;
}

describe("reviewed learner-facing language", () => {
	it.each([
		[0, 0, "minuit"],
		[0, 15, "minuit quinze"],
		[0, 30, "minuit trente"],
		[0, 45, "minuit quarante-cinq"],
		[12, 0, "midi"],
		[12, 15, "midi quinze"],
		[12, 30, "midi trente"],
		[12, 45, "midi quarante-cinq"],
		[1, 0, "une heure"],
		[1, 30, "une heure trente"],
		[21, 0, "vingt et une heures"],
		[21, 45, "vingt et une heures quarante-cinq"],
	] as const)("reads %i:%i as %s", (h, m, expected) => {
		expect(clockLabel(h, m)).toBe(expected);
	});
});

describe("projected France map geometry", () => {
	it("places Alps, Pyrenees and all cities on the French mainland", () => {
		for (const coord of [...ALP_COORDS, ...PYRENEES_COORDS])
			expect(onLand(project(coord)), String(coord)).toBe(true);
		for (const [name, point] of Object.entries(FRANCE_CITIES))
			expect(onLand(point), name).toBe(true);
	});
	it("puts Paris, Lyon, Nantes, Avignon, Bordeaux and Toulouse on their taught rivers", () => {
		for (const [city, river] of [
			["Paris", FRANCE_RIVERS.seine],
			["Lyon", FRANCE_RIVERS.rhone],
			["Avignon", FRANCE_RIVERS.rhone],
			["Nantes", FRANCE_RIVERS.loire],
			["Bordeaux", FRANCE_RIVERS.garonne],
			["Toulouse", FRANCE_RIVERS.garonne],
		] as const)
			expect(lineDistance(FRANCE_CITIES[city], river), city).toBe(0);
	});
	it("shows the Saône joining the Rhône at Lyon on the continuation map", () => {
		expect(FRANCE_RIVERS.saone.at(-1)).toEqual(FRANCE_CITIES.Lyon);
		expect(lineDistance(FRANCE_CITIES.Lyon, FRANCE_RIVERS.rhone)).toBe(0);
	});
	it("ends the sea-bound rivers at the coast and the Rhône west of Marseille", () => {
		const coast = [...FRANCE_LAND, FRANCE_LAND[0]];
		for (const id of ["seine", "loire", "rhone", "garonne"] as const)
			expect(
				lineDistance(FRANCE_RIVERS[id].at(-1)!, coast),
				id,
			).toBeLessThan(1);
		const mouth = FRANCE_RIVERS.rhone.at(-1)!;
		expect(mouth[0]).toBeLessThan(FRANCE_CITIES.Marseille[0]);
		expect(lineDistance(FRANCE_CITIES.Marseille, FRANCE_RIVERS.rhone)).toBeGreaterThan(
			15,
		);
	});
	it("uses eight distinct Grade 6 1FS journey stops different from Grade 5 and Grade 6 2FS", () => {
		const names = Object.values(STOPS).map((s) => s.name);
		expect(new Set(names).size).toBe(8);
		for (const old of [
			"Paris", "Rouen", "Marseille", "Toulouse", "Strasbourg", "Lille", "Bordeaux", "Nice",
			"Rennes", "Tours", "Bayonne", "Montpellier", "Lyon", "Annecy", "Colmar", "Saint-Malo",
		])
			expect(names).not.toContain(old);
	});
});

describe("approved history transfers from the neighbouring grade", () => {
	it("moves two approved histories and keeps the other two legacy cards active", () => {
		expect(mapping.schema).toBe(1);
		expect(mapping.source_commit).toMatch(/^[0-9a-f]{40}$/);
		expect(mapping.status).toBe("approved");
		expect(mapping.approved).toBe("2026-11-21");
		const ids = legacy.atoms.flatMap((atom) =>
			atom.practice_items.map((item) => item.id),
		);
		expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual(ids.sort());
		const items = cell.atoms.flatMap((atom) => atom.practice_items);
		for (const row of mapping.rows) {
			expect(row.reason.length).toBeGreaterThan(40);
			if (row.category === "A") {
				expect(row.action).toBe("replace");
				expect(
					items.find((item) => item.slug === row.academy_slug),
				).toMatchObject({ replaces: [row.de_by_id] });
			} else {
				expect(row.action).toBe("keep-active");
				expect(row.academy_slug).toBeUndefined();
			}
		}
		expect(mapping.rows.filter((row) => row.category === "A")).toHaveLength(2);
	});
});

describe("first-language path only", () => {
	it("counts progress over the 28 first-language lessons", () => {
		expect(completion(freshProgress())).toEqual({
			completed: 0,
			total: 28,
			percent: 0,
		});
		expect(freshProgress().activeLessonId).toBe("f6-1-routine");
	});
});
