import { describe, expect, it } from "vitest";
import { findLesson } from "../src/curriculum";
import { completion, freshProgress } from "../src/storage/progress";
import { solves } from "../src/studio/engine";
import {
	FRANCE_CITIES,
	FRANCE_LAND,
	FRANCE_RIVERS,
	type MapPoint,
} from "../src/studio/scenes/map";
import { requiredTasks } from "../src/studio/stars";
import { clockLabel, spokenTime } from "../src/studio/tools";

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
	it("accepts both common decimal separators in the bakery price", () => {
		const price = requiredTasks(findLesson("f6-2-mediation")!)[1];
		for (const input of ["1,50", "1.50", "1,5", "1.5"])
			expect(solves(price, input)).toBe(true);
		expect(solves(price, "1,05")).toBe(false);
	});

	it("makes the possessive quiz a first-person utterance completed by the whole answer", () => {
		const quiz = findLesson("f6-2-famille")!.quiz;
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
	it("uses masculine demi after midi and minuit, feminine demie after heures", () => {
		expect(spokenTime(0, 30)).toBe("minuit et demi");
		expect(spokenTime(12, 30)).toBe("midi et demi");
		expect(spokenTime(3, 30)).toBe("trois heures et demie");
		expect(spokenTime(3, 45)).toBe("quatre heures moins le quart");
	});
});

describe("map meaning survives schematic simplification", () => {
	it("puts Paris, Lyon, Nantes, Bordeaux and Toulouse on the rivers taught in the lesson", () => {
		for (const [city, river] of [
			[FRANCE_CITIES.Paris, FRANCE_RIVERS.seine],
			[FRANCE_CITIES.Lyon, FRANCE_RIVERS.rhone],
			[FRANCE_CITIES.Nantes, FRANCE_RIVERS.loire],
			[FRANCE_CITIES.Bordeaux, FRANCE_RIVERS.garonne],
			[FRANCE_CITIES.Toulouse, FRANCE_RIVERS.garonne],
		] as const)
			expect(lineDistance(city, river)).toBeLessThan(0.5);
	});
	it("ends the rivers at the coast and the Rhône west of Marseille", () => {
		const coast = [...FRANCE_LAND, FRANCE_LAND[0]];
		for (const [name, pts] of Object.entries(FRANCE_RIVERS))
			expect(lineDistance(pts.at(-1)!, coast), name).toBeLessThan(2);
		const mouth = FRANCE_RIVERS.rhone.at(-1)!;
		expect(mouth[0]).toBeLessThan(FRANCE_CITIES.Marseille[0]);
		expect(
			lineDistance(FRANCE_CITIES.Marseille, FRANCE_RIVERS.rhone),
		).toBeGreaterThan(15);
	});
	it("keeps all taught cities on the mainland", () => {
		for (const name of [
			"Paris",
			"Lyon",
			"Marseille",
			"Toulouse",
			"Bordeaux",
			"Nantes",
			"Rennes",
		] as const)
			expect(onLand(FRANCE_CITIES[name]), name).toBe(true);
	});
});

describe("single second-language path", () => {
	it("counts progress over all 46 lessons of the first year of French", () => {
		expect(completion(freshProgress())).toEqual({
			completed: 0,
			total: 46,
			percent: 0,
		});
		expect(freshProgress().activeLessonId).toBe("f6-2-bonjour");
	});
});
