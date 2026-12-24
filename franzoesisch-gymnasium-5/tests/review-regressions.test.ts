import { describe, expect, it } from "vitest";
import mapping from "../replaces-de-by.json";
import { findLesson } from "../src/curriculum";
import {
	FRANCE_CITIES,
	FRANCE_LAND,
	FRANCE_RIVERS,
	type MapPoint,
	RIVER_NAMES,
} from "../src/studio/scenes/map";
import { STOPS } from "../src/studio/stops";
import { clockLabel, spokenTime } from "../src/studio/tools";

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
function onLand([x, y]: MapPoint): boolean {
	let inside = false;
	for (let i = 0, j = FRANCE_LAND.length - 1; i < FRANCE_LAND.length; j = i++) {
		const a = FRANCE_LAND[i],
			b = FRANCE_LAND[j];
		if (
			a[1] > y !== b[1] > y &&
			x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]
		)
			inside = !inside;
	}
	return inside;
}

describe("reviewed learner-facing language", () => {
	it("makes the possessive quiz a first-person utterance completed by the whole answer", () => {
		const quiz = findLesson("f5-famille")!.quiz;
		expect(quiz.question.replace("…", ` ${quiz.answer}.`)).toBe(
			"Lina dit : « Voici ma mère. »",
		);
		expect(quiz.explanation).toContain("Lina spricht selbst");
	});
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

describe("spoken time", () => {
	it.each([
		[15, 45, "quatre heures moins le quart"],
		[15, 30, "trois heures et demie"],
		[12, 30, "midi et demi"],
		[11, 45, "midi moins le quart"],
		[23, 45, "minuit moins le quart"],
		[0, 15, "minuit et quart"],
		[1, 0, "une heure"],
	] as const)("says %i:%i as %s", (h, m, expected) => {
		expect(spokenTime(h, m)).toBe(expected);
	});
});

describe("map meaning survives schematic simplification", () => {
	it("puts Paris, Lyon, Bordeaux and Toulouse on the rivers taught in the lesson", () => {
		for (const [city, river] of [
			["Paris", "seine"],
			["Lyon", "rhone"],
			["Bordeaux", "garonne"],
			["Toulouse", "garonne"],
		] as const)
			expect(
				lineDistance(FRANCE_CITIES[city], FRANCE_RIVERS[river]),
				city,
			).toBeLessThan(0.1);
	});
	it("ends the rivers at the coast and the Rhône west of Marseille", () => {
		const coast = [...FRANCE_LAND, FRANCE_LAND[0]];
		for (const [id, points] of Object.entries(FRANCE_RIVERS))
			expect(lineDistance(points.at(-1)!, coast), id).toBeLessThan(4);
		const mouth = FRANCE_RIVERS.rhone.at(-1)!;
		expect(mouth[0]).toBeLessThan(FRANCE_CITIES.Marseille[0]);
		expect(
			lineDistance(FRANCE_CITIES.Marseille, FRANCE_RIVERS.rhone),
		).toBeGreaterThan(10);
		expect(Object.keys(RIVER_NAMES)).toEqual(Object.keys(FRANCE_RIVERS));
	});
	it("puts every town of the journey on land and in its real direction", () => {
		for (const [name, place] of Object.entries(FRANCE_CITIES))
			expect(
				onLand(place) || lineDistance(place, [...FRANCE_LAND, FRANCE_LAND[0]]) < 6,
				name,
			).toBe(true);
		const { Paris, Lyon, Lille, Rennes, Strasbourg, Marseille } = FRANCE_CITIES;
		expect(Lille[1]).toBeLessThan(Paris[1]);
		expect(Paris[1]).toBeLessThan(Lyon[1]);
		expect(Lyon[1]).toBeLessThan(Marseille[1]);
		expect(Rennes[0]).toBeLessThan(Paris[0]);
		expect(Paris[0]).toBeLessThan(Strasbourg[0]);
		for (const stop of Object.values(STOPS))
			expect(FRANCE_CITIES).toHaveProperty(stop.name, stop.at);
	});
});

describe("neighbouring-grade ownership is explicit and transfers no mastery", () => {
	it("records Thomas's scope decision and the inspected source commit", () => {
		expect(mapping.schema).toBe(1);
		expect(mapping.source_commit).toMatch(/^[0-9a-f]{40}$/);
		expect(mapping.source).toContain("src/kernel/library/bundled-cells.ts");
		expect(mapping.neighbouring_grade_review.item_id).toBe(
			"01K4F7Y0000000000000000J04",
		);
		expect(mapping.neighbouring_grade_review.decision).toBe(
			"leave-with-grade-7",
		);
		expect(mapping.neighbouring_grade_review.decided_by).toBe("Thomas");
		expect(mapping.approved).toBeNull();
		expect(mapping.rows).toEqual([]);
	});
});
