import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import sourceChecks from "../source-checks.json";
import { findLesson, LESSONS, STAGES, SOURCES } from "../src/curriculum";
import { checkPractice, esc, practiceFeedback, quizFeedback, quizOptions } from "../src/practice";
import { renderDiagram } from "../src/diagrams";
import { renderWorkshop, workshopGoals } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, trainingBaseUrl } from "../src/zam/zam-link";
import lessonIds from "./fixtures/lesson-ids.json";

describe("curriculum and navigation", () => {
	it("pins the lesson routes in teaching order", () => {
		expect(LESSONS.map(({ id }) => id)).toEqual(lessonIds);
		expect(new Set(lessonIds).size).toBe(22);
		expect(STAGES).toHaveLength(6);
		for (const id of lessonIds) {
			expect(findLesson(id)?.id).toBe(id);
			expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash).lessonId).toBe(id);
		}
		expect(findLesson("l9-nicht-vorhanden")).toBeUndefined();
		expect(parseTrainingDeepLink("#lesson=../../test&level=9")).toEqual({});
		expect(parseTrainingDeepLink("#level=2", "?lesson=l9-martial-metrik")).toEqual({ level: 2, lessonId: "l9-martial-metrik" });
		expect(trainingBaseUrl("/latein-gymnasium-9-l1/", "?lesson=l9-martial-metrik&level=2&ref=atlas")).toBe("/latein-gymnasium-9-l1/?ref=atlas");
	});

	it("links every official competency and lesson in both directions", () => {
		expect(coverage.rows).toHaveLength(51);
		expect(new Set(coverage.rows.map(({ lb }) => lb))).toEqual(new Set(["1.1", "1.2", "1.3", "2.1", "2.2", "3"]));
		expect(coverage.rows.filter(({ status }) => status === "supported").map(({ id }) => id)).toEqual(["L9-24", "L9-50", "L9-51"]);
		for (const row of coverage.rows) {
			expect(row.lessons.length).toBeGreaterThan(0);
			expect(row.evidence.length).toBeGreaterThan(10);
			for (const id of row.lessons) expect(findLesson(id)?.bindings).toContain(row.id);
		}
		for (const lesson of LESSONS) {
			expect(lesson.bindings.length).toBeGreaterThan(0);
			expect(lesson.bindings).toEqual(coverage.rows.filter((row) => row.lessons.includes(lesson.id)).map(({ id }) => id));
			expect(STAGES.some(({ id }) => id === lesson.stage)).toBe(true);
			expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
		}
	});
});

describe.each(LESSONS)("$id", (lesson) => {
	it("offers an original passage and distinct tasks with model comparisons at both levels", () => {
		expect(lesson.materialLabel).toBeTruthy();
		expect(lesson.materialLanguage).toBe("la");
		expect(lesson.material.length).toBeGreaterThan(20);
		expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(2);
		expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
		for (const task of Object.values(lesson.tasks)) {
			expect(task.model.length).toBeGreaterThan(20);
			expect(new Set(task.criteria).size).toBe(3);
		}
	});

	it("accepts the stated variations and gives a correction after each check", () => {
		const options = quizOptions(lesson);
		expect(new Set(options).size).toBe(3);
		expect(quizFeedback(lesson, lesson.quiz.answer)).toContain(lesson.quiz.explanation);
		expect(lesson.quiz.hint).toBeTruthy();
		expect(quizFeedback(lesson, lesson.quiz.wrong[0])).toBe(lesson.quiz.hint);
		expect(lesson.practice).toHaveLength(2);
		lesson.practice.forEach((practice, index) => {
			for (const answer of practice.answers) {
				const answers = lesson.practice.map(({ answers }) => answers[0]);
				answers[index] = ` ${answer.toUpperCase()}. `;
				expect(checkPractice(lesson.practice, answers)).toEqual([true, true]);
			}
			expect(practice.feedback).toBeTruthy();
			expect(practice.hint).toBeTruthy();
			expect(practiceFeedback(practice, false)).toBe(practice.hint);
			expect(practiceFeedback(practice, true)).toBe(practice.feedback);
		});
		expect(checkPractice(lesson.practice, ["", ""])).toEqual([false, false]);
	});

	it("has three accessible diagram controls and an independently reachable answer for every goal", () => {
		expect(new Set(lesson.diagram.parts.map(({ id }) => id)).size).toBe(3);
		const diagram = renderDiagram(lesson);
		expect((diagram.match(/aria-pressed="false"/g) ?? [])).toHaveLength(3);
		expect(diagram).toContain('id="diagram-detail" role="status"');
		expect(workshopGoals(lesson.workshop, [])).toEqual([false, false, false]);
		for (const [index, goal] of lesson.workshop.goals.entries()) {
			expect(new Set(goal.options).size).toBe(3);
			expect(goal.options).toContain(goal.answer);
			const answers = Array.from({ length: 3 }, (_, i) => i === index ? goal.answer : "");
			expect(workshopGoals(lesson.workshop, answers)).toEqual(answers.map(Boolean));
		}
		expect(workshopGoals(lesson.workshop, lesson.workshop.goals.map(({ answer }) => answer))).toEqual([true, true, true]);
	});
});

it("renders each workshop goal with all three correct-answer positions across the learning path", () => {
	const positions = Array.from({ length: 3 }, () => new Set<number>());
	for (const lesson of LESSONS) {
		const html = renderWorkshop(lesson);
		const selects = [...html.matchAll(/<select id="workshop-\d"[^>]*>(.*?)<\/select>/g)];
		expect(selects).toHaveLength(3);
		for (const [index, select] of selects.entries()) {
			const [placeholder, ...options] = [...select[1].matchAll(/<option value="([^"]*)">/g)]
				.map(([, value]) => value);
			const goal = lesson.workshop.goals[index];
			expect(placeholder).toBe("");
			expect([...options].sort()).toEqual(goal.options.map(esc).sort());
			const position = options.indexOf(esc(goal.answer));
			expect(position).toBeGreaterThanOrEqual(0);
			positions[index].add(position);
		}
	}
	for (const position of positions) expect(position).toEqual(new Set([0, 1, 2]));
});

it("uses the corrected section references in the tested edition, exercise and card", () => {
	const portrait = findLesson("l9-nepos-portraet")!;
	const vocabulary = findLesson("l9-wortfamilie-werte")!;
	const sources = findLesson("l9-quellenwerkstatt")!;
	const lessonIds = [portrait.id, vocabulary.id, sources.id];
	for (const lesson of [portrait, vocabulary, sources]) {
		expect(lesson.materialLabel).toMatch(/1,2\b/);
		expect(lesson.sourceIds).toContain("nepos-de");
	}
	expect(findLesson("l9-phaedrus-dialog")?.materialLabel).toContain("1,1,5–8");
	expect(sources.quiz.answer).toBe("Nepos, Hannibal 1,2: unius virtutem");
	expect(sources.tasks[1].model).toContain("Nepos, Hannibal 1,2 | unius virtutem");
	const card = cell.atoms.find(({ slug }) => slug === sources.id)?.practice_items
		.find(({ slug }) => slug === "l9-quellenwerkstatt-check");
	expect(card?.concept).toBe(sources.quiz.answer);
	expect(card?.fast_check?.options[0]).toBe(sources.quiz.answer);
	expect(sourceChecks.passages_verified).toBe(sourceChecks.passages.length);
	expect(new Set(sourceChecks.passages.map(({ lesson }) => lesson))).toEqual(new Set(LESSONS.map(({ id }) => id)));
	for (const id of lessonIds) {
		expect(sourceChecks.passages.some(({ lesson, source }) => lesson === id && source === "nepos-de")).toBe(true);
	}
});

it("ships one atom and three linked cards per lesson", () => {
	expect(cell.atoms.map(({ slug }) => slug)).toEqual(lessonIds);
	const atomIds = new Set(cell.atoms.map(({ id }) => id));
	const allIds = new Set(atomIds);
	const slugs = new Set<string>();
	for (const atom of cell.atoms) {
		expect(atom.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
		expect(atom.source_link).toBe(lessonLink(atom.slug));
		expect(atom.practice_items).toHaveLength(3);
		const bindings = atom.curricula.filter(({ provider }) => provider === "lehrplanplus-bayern");
		expect(bindings.map(({ topic_code }) => topic_code)).toEqual(
			[...new Set(coverage.rows.filter((row) => row.lessons.includes(atom.slug)).map(({ lb }) => `lb${lb}`))],
		);
		for (const binding of bindings) {
			expect(binding).toMatchObject({ school_type: "gymnasium", grade: 9, subject: "latein" });
		}
		for (const prerequisite of atom.prerequisites) {
			expect(atomIds.has(prerequisite.atom_id)).toBe(true);
			expect(cell.atoms.findIndex(({ id }) => id === prerequisite.atom_id)).toBeLessThan(cell.atoms.indexOf(atom));
		}
		for (const item of atom.practice_items) {
			expect(item.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
			expect(allIds.has(item.id)).toBe(false);
			expect(slugs.has(item.slug)).toBe(false);
			allIds.add(item.id);
			slugs.add(item.slug);
			expect(item.source_link).toBe(atom.source_link);
			if (item.tier === "tier1_fast") {
				expect(item.fast_check?.correct_index).toBe(0);
				expect(item.fast_check?.options).toHaveLength(2);
				expect(item.fast_check?.options[0]).toBe(item.concept);
			} else expect(item.sample_solution).toBeTruthy();
		}
	}
	expect(slugs.size).toBe(66);
});
