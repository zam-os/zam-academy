import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import { findLesson, LESSONS } from "../src/curriculum";
import { studioLesson } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import { practiceTasks } from "../src/studio/stars";

describe("reviewed learner-facing language and curriculum rules", () => {
	it("distinguishes language subjects from general school subjects in capitalisation", () => {
		const lesson = findLesson("e5m-timetable-clock")!;
		expect(lesson.takeaway).toContain("Sprachnamen (English, German)");
		expect(lesson.takeaway).toContain("klein");
		expect(lesson.tasks[1].model).toContain("At ten o'clock we have maths.");
	});

	it("asks an unambiguous neutral some/any question in the quiz", () => {
		const quiz = findLesson("e5m-some-any-no-this-that")!.quiz;
		expect(quiz.question).toContain("neutral information question");
		expect(quiz.answer).toBe("Are there any bananas in the bag?");
		expect(quiz.wrong).toEqual([
			"Is there any bananas in the bag?",
			"There aren't no bananas in the bag.",
		]);
	});

	it("keeps past-tense story, invitation length, rhyme and British vocabulary clean", () => {
		const past = findLesson("e5m-simple-past-did-svo")!;
		expect(past.material).toContain("took funny photos");
		expect(past.material).not.toContain("made funny photos");
		expect(past.material).not.toContain("rain today");

		const rhyme = findLesson("e5m-riddles-rhymes-stories")!;
		expect(rhyme.tasks[2].model).toContain("fur so fair");
		expect(rhyme.tasks[2].model).toContain("garden chair");

		const inv = findLesson("e5m-invitations-letters")!;
		expect(inv.tasks[1].model).toContain("crisps");
		expect(inv.tasks[2].model.split(/\s+/).length).toBeGreaterThanOrEqual(50);

		const festival = findLesson("e5m-festivals-traditions")!;
		expect(festival.tasks[1].model).toContain("Christmas Eve");
		expect(festival.tasks[2].model).not.toContain("twenty-four");

		// Everything the description of the garden names is in the picture.
		const { label } = studioLesson("e5m-pets-home-scene").picture;
		for (const thing of ["Haus", "Zaun", "Hund", "Terrasse", "Sofa", "Fahrrad", "Baum", "Katze", "Pappkarton"])
			expect(label).toContain(thing);
	});

	it("stays inside Grade 5 boundaries across lessons and ZAM cards (no E6 modals, ordinals or feet/teeth)", () => {
		for (const lesson of LESSONS) {
			const body = [
				...lesson.paragraphs,
				lesson.takeaway,
				lesson.material,
				lesson.tasks[1].model,
				lesson.tasks[2].model,
			].join(" ");
			expect(body).not.toMatch(/\b(feet|teeth)\b/i);
			expect(body).not.toMatch(/\b\d+(st|nd|rd|th)\b/i);
			expect(body).not.toMatch(/\bwalk on foot\b/i);
			expect(body).not.toMatch(/\bWe can\b/i);
		}
		for (const atom of cell.atoms) {
			for (const item of atom.practice_items) {
				expect(item.question).not.toMatch(/^Schreibe\s+(zwei|eine|drei)\b/);
			}
		}
	});
});

describe("short answers", () => {
	it("accept standard time and lunch variants and reject invalid answers", () => {
		const [, clock] = practiceTasks(findLesson("e5m-timetable-clock")!, 1);
		for (const accepted of [
			"quarter to nine",
			"a quarter to nine",
			"eight forty-five",
			"Quarter to nine.",
		])
			expect(solves(clock, accepted)).toBe(true);
		for (const rejected of ["quarter past nine", "half past eight", ""])
			expect(solves(clock, rejected)).toBe(false);

		const [, up, lunch] = practiceTasks(findLesson("e5m-meals-daily-routine")!, 1);
		expect(solves(up, "get")).toBe(true);
		for (const accepted of ["fruit", "water"])
			expect(solves(lunch, accepted)).toBe(true);
		expect(solves(lunch, "pizza")).toBe(false);
	});
});

describe("no history transfer contract in Vitest", () => {
	it("keeps proposal-only state and leaves neighbouring Gymnasium cells untouched", () => {
		expect(mapping.schema).toBe(1);
		expect(mapping.status).toBe("proposal-only");
		expect(mapping.approved).toBeNull();
		expect(mapping.rows).toEqual([]);
		expect(mapping.sources).toEqual([]);
		expect(mapping.source_commit).toMatch(/^[0-9a-f]{40}$/);
		expect(JSON.stringify(cell)).not.toMatch(/"replaces"|"retired_items"/);
	});
});
