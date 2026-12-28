import { describe, expect, it } from "vitest";
import earlierLessons from "../../deutsch-realschule-5/src/curriculum/lessons.json";
import { STUDIO as EARLIER } from "../../deutsch-realschule-5/src/studio/content";
import { LESSONS } from "../src/curriculum";
import { STUDIO } from "../src/studio/content";

// Many children bring the package of Grade 5 along.
describe("Grade 6 progression", () => {
	const shared = LESSONS.filter((l) =>
		earlierLessons.some((old) => old.id.slice(3) === l.id.slice(3)),
	);
	it("asks new cases in every topic shared with Grade 5", () => {
		expect(shared).toHaveLength(10);
		const asked = new Set(
			earlierLessons.flatMap((l) => l.cases.map((c) => c.prompt)),
		);
		for (const l of LESSONS)
			for (const c of l.cases) expect(asked.has(c.prompt), c.prompt).toBe(false);
	});
	it("has new pictures, openings, rounds and tasks", () => {
		const old = new Set(
			EARLIER.flatMap((s) => [
				s.picture?.art ?? s.id,
				s.hook,
				...s.rounds.map((r) => JSON.stringify(r)),
				...[s.own, ...s.bonus].map((t) => t.question),
			]),
		);
		for (const s of STUDIO)
			for (const part of [
				s.picture.art,
				s.hook,
				...s.rounds.map((r) => JSON.stringify(r)),
				...[s.own, ...s.bonus].map((t) => t.question),
			])
				expect(old.has(part), `${s.id}: ${part.slice(0, 60)}`).toBe(false);
	});
});
