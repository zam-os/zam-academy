import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import sources from "../source-checks.json";
import { findLesson, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { checkPractice, quizOptions } from "../src/practice";
import { completion, freshProgress } from "../src/storage/progress";
import { lessonLink, parseTrainingDeepLink, trainingBaseUrl } from "../src/zam/zam-link";
import contract from "./fixtures/card-contract.json";
import lessonIds from "./fixtures/lesson-ids.json";

describe("curriculum and course paths", () => {
	it("pins the lesson routes and the shared/elevated split", () => {
		expect(LESSONS.map(({ id }) => id)).toEqual(lessonIds);
		expect(LESSONS).toHaveLength(24);
		expect(STAGES).toHaveLength(5);
		const progress = freshProgress();
		expect(completion(progress).total).toBe(19);
		progress.track = "eA";
		expect(completion(progress).total).toBe(24);
	});

	it("links every expectation and lesson both ways, within each course", () => {
		expect(coverage.rows.filter(({ track }) => track === "gA")).toHaveLength(42);
		expect(coverage.rows.filter(({ track }) => track === "eA")).toHaveLength(48);
		for (const row of coverage.rows) {
			expect(row.lessons.length).toBeGreaterThan(0);
			for (const id of row.lessons) {
				const lesson = findLesson(id);
				expect(lesson?.bindings).toContain(row.id);
				if (row.track === "gA") expect(lesson?.elevated).toBeUndefined();
			}
		}
		for (const lesson of LESSONS) {
			expect(lesson.bindings.length).toBeGreaterThan(0);
			for (const id of lesson.bindings)
				expect(coverage.rows.find((row) => row.id === id)?.lessons).toContain(lesson.id);
		}
	});

	it("opens stable ZAM links and preserves unrelated query parameters", () => {
		for (const id of lessonIds)
			expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash).lessonId).toBe(id);
		expect(parseTrainingDeepLink("#lesson=l13-vers&level=2")).toEqual({
			lessonId: "l13-vers", level: 2,
		});
		expect(parseTrainingDeepLink("#lesson=../../illegal&level=5")).toEqual({});
		expect(trainingBaseUrl("/latein-gymnasium-13/", "?lesson=old&level=2&keep=yes"))
			.toBe("/latein-gymnasium-13/?keep=yes");
	});

	it("lists only checked source pages and records the original excerpts", () => {
		expect(SOURCES.map(({ id, url }) => ({ id, url })))
			.toEqual(sources.sources.map(({ id, url }) => ({ id, url })));
		for (const source of sources.sources) expect(source.title.length).toBeGreaterThan(3);
		for (const [id, passages] of Object.entries(sources.original_passages)) {
			const lesson = findLesson(id);
			for (const passage of passages) expect(lesson?.sourceIds).toContain(passage.source);
			expect(lesson?.material).toBe(passages.map(({ text }) => text).join(" […] "));
		}
	});
});

describe.each(LESSONS)("$id", (lesson) => {
	it("has distinct application and transfer tasks, checks and sources", () => {
		expect(lesson.paragraphs).toHaveLength(2);
		expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
		for (const task of Object.values(lesson.tasks)) {
			expect(task.model.length).toBeGreaterThan(40);
			expect(new Set(task.criteria).size).toBe(3);
		}
		expect(new Set(quizOptions(lesson)).size).toBe(3);
		expect(quizOptions(lesson)).toContain(lesson.quiz.answer);
		expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
		for (const item of lesson.practice) {
			expect(checkPractice([item], [item.answers[0]])[0]).toBe(true);
			expect(checkPractice([item], ["12345"])[0]).toBe(false);
		}
	});

	it("gives a separate key rule and worked example and follows text conventions", () => {
		expect(lesson.takeaway).not.toBe(lesson.quiz.explanation);
		expect(lesson.workedExample.length).toBeGreaterThan(40);
		expect(lesson.workedExample).not.toBe(lesson.tasks[1].model);
		const learnerText = [
			lesson.title, lesson.skill, ...lesson.paragraphs, lesson.material, lesson.translation,
			lesson.takeaway, lesson.workedExample, lesson.relatedText?.text,
			...Object.values(lesson.quiz).flat(),
			...lesson.practice.flatMap((item) => Object.values(item).flat()),
			...Object.values(lesson.tasks).flatMap((task) => Object.values(task).flat()),
			lesson.diagram.title, lesson.diagram.caption,
			...lesson.diagram.parts.flatMap(({ id, ...part }) => Object.values(part)),
			...lesson.workshop.goals.flatMap((goal) => Object.values(goal).flat()),
		].join("\n");
		expect(learnerText).not.toMatch(/\d\.\d/);
		expect(learnerText).not.toMatch(/(?:\d\s*-\s*\d|(?:^|\s)-\d)/m);
	});

	it("binds two fixed card IDs to the correct cell scope and lesson", () => {
		const atom = cell.atoms.find(({ slug }) => slug === lesson.id);
		const ids = contract[lesson.id as keyof typeof contract];
		expect([atom?.id, ...atom!.practice_items.map(({ id }) => id)]).toEqual(ids);
		expect(atom?.source_link).toBe(lessonLink(lesson.id));
		expect(atom?.curricula[1]).toMatchObject({ grade: 13, subject: "latein" });
		const sharedOrAdvanced = atom!.curricula.filter(({ provider }) => provider === "lehrplanplus-bayern");
		expect(sharedOrAdvanced).toHaveLength(1);
		expect("track" in sharedOrAdvanced[0] ? sharedOrAdvanced[0].track : undefined)
			.toBe(lesson.elevated ? "eA" : undefined);
		for (const item of atom!.practice_items) expect(item.source_link).toBe(lessonLink(lesson.id));
	});
});
