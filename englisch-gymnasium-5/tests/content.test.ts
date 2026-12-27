import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import legacy from "./fixtures/de-by-gymnasium-5-englisch-starter-grammar-tenses-kvt.json";
import {
	CORE_LESSONS,
	findLesson,
	LESSONS,
	SOURCES,
	STAGES,
} from "../src/curriculum";
import { canAccept, canReview } from "../src/practice";
import { studioLesson } from "../src/studio/content";
import { optionsOf, solves } from "../src/studio/engine";
import { requiredTasks } from "../src/studio/stars";
import {
	freshProgress,
	isComplete,
	parseProgress,
	updateDraft,
	writingKey,
	STORAGE_KEY,
} from "../src/storage/progress";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";

const items = cell.atoms.flatMap((atom) => atom.practice_items);
const legacyItems = legacy.atoms.flatMap((atom) => atom.practice_items);

/** What the app says about the two short answers of a lesson. */
const short = (id: string, answers: [string, string]): boolean[] => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(id);
	const [, ...tasks] = requiredTasks(lesson);
	return tasks.map((task, i) => solves(task, answers[i]));
};
/** Every string of a value but the drawing itself. */
const strings = (value: unknown, key = ""): string[] =>
	key === "art"
		? []
		: typeof value === "string"
			? [value]
			: value && typeof value === "object"
				? Object.entries(value).flatMap(([k, v]) => strings(v, k))
				: [];

describe("Grade 5 Gymnasium English teaching contract", () => {
	it("has eight stages and three goals and three cards per lesson", () => {
		expect(LESSONS).toHaveLength(40);
		expect(CORE_LESSONS).toHaveLength(40);
		expect(STAGES).toHaveLength(8);
		expect(cell.atoms).toHaveLength(40);
		expect(items).toHaveLength(120);
		expect(LESSONS.filter((lesson) => lesson.listening).map((lesson) => lesson.id)).toEqual([
			"e5-listening",
			"e5-sounds",
		]);
	});
	it.each(LESSONS)("has substantial teaching and distinct tasks: $id", (lesson) => {
		expect(lesson.id).toMatch(/^e5-[a-z0-9-]+$/);
		expect(lesson.paragraphs).toHaveLength(2);
		expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(400);
		expect(lesson.material.length).toBeGreaterThan(95);
		expect(lesson.materialLanguage).toBe("en");
		expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
		expect(lesson.quiz.explanation.length).toBeGreaterThan(15);
		const [quiz, ...rest] = requiredTasks(lesson);
		if (quiz.kind !== "choice") throw new Error("quiz");
		const options = optionsOf(lesson.id, quiz.answer, quiz.wrong);
		expect(options.filter((option) => solves(quiz, option))).toEqual([quiz.answer]);
		// A wrong answer gets its own hint that does not give the answer away.
		expect(quiz.hints).toHaveLength(2);
		for (const hint of quiz.hints ?? []) expect(hint).not.toContain(lesson.quiz.explanation);
		expect(lesson.practice).toHaveLength(2);
		for (const [i, entry] of lesson.practice.entries()) {
			expect(entry.answers.length).toBeGreaterThan(0);
			expect(entry.feedback.length).toBeGreaterThan(10);
			for (const answer of entry.answers) expect(solves(rest[i], answer)).toBe(true);
			expect(solves(rest[i], "wrong")).toBe(false);
		}
		expect(studioLesson(lesson.id).rounds).toHaveLength(3);
		expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
		for (const task of Object.values(lesson.tasks)) {
			expect(task.criteria).toHaveLength(3);
			expect(task.model.length).toBeGreaterThan(35);
			expect(task.prompt.length).toBeGreaterThan(35);
		}
		for (const id of lesson.sourceIds) expect(SOURCES.some((source) => source.id === id)).toBe(true);
		expect(JSON.stringify(lesson)).not.toMatch(/<script|<p>|<div>|\\\\\(|teacherVideo/);
		const visible = JSON.stringify({
			paragraphs: lesson.paragraphs,
			material: lesson.material,
			quiz: lesson.quiz,
			tasks: lesson.tasks,
			practice: lesson.practice,
		});
		const withoutBritishTime =
			lesson.id === "e5-time" ? visible.replace(/\b7\.30\b/g, "") : visible;
		expect(withoutBritishTime).not.toMatch(/\d\.\d/);
		for (const entry of lesson.practice)
			expect(entry.prompt, lesson.id).toMatch(/\([^)]+\)/);
	});
	it("maps every competence and every lesson, with honest limits", () => {
		expect(coverage.rows).toHaveLength(38);
		const mapped = new Set(coverage.rows.flatMap((row) => row.lessons));
		for (const lesson of LESSONS) expect(mapped.has(lesson.id)).toBe(true);
		for (const row of coverage.rows) {
			expect(["supported", "implemented"]).toContain(row.status);
			expect(row.evidence.length).toBeGreaterThan(40);
			for (const id of row.lessons) expect(findLesson(id)).toBeDefined();
		}
		for (const id of ["E5-01", "E5-04", "E5-09", "E5-18", "E5-26", "E5-36"])
			expect(coverage.rows.find((row) => row.id === id)?.status).toBe("supported");
		expect(coverage.neighbour.boundary).toContain("present perfect");
	});
	it("keeps the grade 5 grammar boundary and the reviewed distinctions", () => {
		const text = (id: string) => findLesson(id)!.paragraphs.join(" ");
		expect(text("e5-simple-present")).toContain("nicht zu den Zischlauten");
		expect(text("e5-simple-present")).toContain("goes");
		expect(text("e5-progressive")).toContain("every day");
		expect(text("e5-progressive")).toContain("now");
		expect(text("e5-modals")).toContain("mustn't");
		expect(text("e5-modals")).toContain("needn't");
		expect(text("e5-have-got")).toContain("lässt got weg");
		expect(text("e5-past")).toContain("didn't");
		expect(text("e5-time")).toContain("7.30");
		expect(text("e5-time")).toContain("seven thirty");
		expect(text("e5-time")).not.toContain("keine englische Uhrzeit");
		expect(findLesson("e5-sounds")!.quiz.question).toContain("/iː/");
		expect(text("e5-awareness")).toContain("werden");
		expect(text("e5-uk")).toContain("Northern Ireland");
		expect(text("e5-america")).toContain("Washington, D.C.");
		expect(text("e5-clothes")).toContain("put on");
		expect(text("e5-routine")).toContain("get up");
		expect(JSON.stringify(LESSONS)).not.toMatch(/present perfect|question tag|going to|Past Progressive/);
		expect(short("e5-time", ["7.30", "7.30"])).toEqual([false, false]);
		expect(short("e5-time", ["past", "to"])).toEqual([true, true]);
	});
	it("keeps grade 6 grammar out of the step-by-step lessons as well", () => {
		for (const lesson of LESSONS) {
			const studio = studioLesson(lesson.id);
			const pictures = [
				studio.picture.art,
				...studio.rounds.map((r) => ("picture" in r && r.picture ? r.picture.art : "")),
			].join("");
			const words = [...pictures.matchAll(/<(?:text|tspan)[^>]*>([^<]*)</g)].map((m) => m[1]);
			for (const text of [...strings(studio), ...words]) {
				// Past progressive, will and going-to future, comparison, could, may, should.
				expect(text).not.toMatch(/\b(was|were|wasn’t|weren’t)\s+(?!evening|morning)[a-z]+ing\b/i);
				expect(text).not.toMatch(/\b(I|you|he|she|it|we|they|there) will\b|[a-z]’ll\b|\bgoing to (?!the\b|school\b|bed\b)[a-z]/i);
				expect(text).not.toMatch(/\b(bigger|biggest|smaller|older|oldest|more than|better|could|should|might|isn’t it|don’t you\?)\b/i);
				expect(text).not.toMatch(/\b(have|has|haven’t|hasn’t) (been|seen|gone|done|eaten|played|visited|lived|never)\b/i);
			}
		}
	});
});

describe("answer handling, progress and routes", () => {
	it("treats apostrophes as equal and keeps its distinct from it's", () => {
		expect(short("e5-to-be", ["is", "aren't"])).toEqual([true, true]);
		expect(short("e5-to-be", ["is", "aren’t"])).toEqual([true, true]);
		const its = { id: "x", kind: "type" as const, question: "", answers: ["its"], explain: "" };
		expect(solves(its, " Its ")).toBe(true);
		expect(solves(its, "it's")).toBe(false);
		expect(solves(its, "it’s")).toBe(false);
	});
	it("requires workshop, checks and a real self-assessed draft where writing is the competence", () => {
		const progress = freshProgress();
		const id = "e5-writing";
		progress.quizDone.push(id);
		progress.practiceDone.push(id);
		updateDraft(progress, id, 1, "Dear Sam, I am in London. See you soon, Mia.");
		progress.writingDone.push(writingKey(id, 1));
		expect(isComplete(progress, id)).toBe(false);
		progress.workshopDone.push(id);
		expect(isComplete(progress, id)).toBe(true);
		updateDraft(progress, id, 1, "Dear Mia, I am in St Ives. See you soon, Sam.");
		expect(isComplete(progress, id)).toBe(false);
		expect(canReview(" ".repeat(100))).toBe(false);
		expect(canAccept("Eine eigene vollständige Antwort.", [true, true, false])).toBe(false);
		expect(canAccept("Eine eigene vollständige Antwort.", [true, true, true])).toBe(true);
	});
	it("recovers corrupted state and isolates its storage key", () => {
		for (const raw of [null, "null", "[]", "42", "bad json"])
			expect(parseProgress(raw)).toEqual(freshProgress());
		expect(STORAGE_KEY).toBe("englisch_gym5_academy_progress_v1");
		const progress = parseProgress(JSON.stringify({ workshopDone: ["bad", "e5-hello", "e5-hello"] }));
		expect(progress.workshopDone).toEqual(["e5-hello"]);
	});
	it("opens all lesson deep links and ignores old level parameters", () => {
		for (const lesson of LESSONS) {
			expect(parseTrainingDeepLink(`#lesson=${lesson.id}`)).toEqual({
				lessonId: lesson.id,
			});
			for (const level of [1, 2] as const)
				expect(parseTrainingDeepLink(`#lesson=${lesson.id}&level=${level}`)).toEqual({
					lessonId: lesson.id,
				});
		}
		expect(trainingBaseUrl("/app/", "?lesson=e5-hello&level=1&keep=yes")).toBe("/app/?keep=yes");
	});
});

describe("ZAM content and the approved history", () => {
	it("pins identifiers and moves only the approved A histories", () => {
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(mapping.approved).toBe("2026-11-15");
		expect(mapping.status).toBe("approved");
		expect(JSON.stringify(cell)).not.toMatch(/"retired_items"/);
		expect(cell.atoms.map((atom) => ({
			id: atom.id,
			slug: atom.slug,
			lesson: atom.source_link,
			items: atom.practice_items.map((item) => ({ id: item.id, slug: item.slug })),
		}))).toEqual(contract);
		const ids = [...cell.atoms, ...items].map((entry) => entry.id);
		expect(new Set(ids).size).toBe(160);
		for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
		expect(mapping.rows).toHaveLength(legacyItems.length);
		expect(new Set(mapping.rows.map((row) => row.de_by_id)).size).toBe(legacyItems.length);
		for (const row of mapping.rows) {
			expect(legacyItems.some((item) => item.id === row.de_by_id)).toBe(true);
			if (row.action === "replace") {
				expect(row.category).toBe("A");
				const successors = items.filter((item) => item.slug === row.academy_slug);
				expect(successors).toHaveLength(1);
				expect((successors[0] as { replaces?: string[] }).replaces).toEqual([row.de_by_id]);
			} else {
				expect(row.action).toBe("keep-active");
				expect(row.academy_slug).toBeNull();
			}
		}
		expect(mapping.rows.filter((row) => row.category === "A")).toHaveLength(4);
		expect(mapping.rows.filter((row) => row.category === "C")).toHaveLength(4);
	});
	it.each(cell.atoms)("links only to real lessons and grade 5 curriculum: $slug", (atom) => {
		const lesson = findLesson(atom.slug)!;
		expect(atom.source_link).toBe(lessonLink(lesson.id));
		expect(atom.practice_items).toHaveLength(3);
		expect(new Set(atom.practice_items.map((item) => item.question)).size).toBe(3);
		for (const binding of atom.curricula.filter((entry) => entry.provider === "lehrplanplus-bayern")) {
			expect(binding).toMatchObject({ school_type: "gymnasium", grade: 5, subject: "englisch" });
			expect(binding).not.toHaveProperty("track");
		}
		for (const edge of atom.prerequisites)
			expect(cell.atoms.some((other) => other.id === edge.atom_id)).toBe(true);
		for (const item of atom.practice_items) {
			expect(item.source_link).toBe(lessonLink(lesson.id));
			expect(item.question.length).toBeGreaterThan(15);
			expect(item.concept.length).toBeGreaterThan(2);
			expect(item.question).not.toMatch(/\s\?$/);
			if (item.fast_check) {
				expect(item.fast_check.options).toHaveLength(2);
				expect(item.fast_check.correct_index).toBe(0);
				expect(item.fast_check.options[0]).toBe(item.concept);
			} else expect(item.sample_solution).toBe(item.concept);
		}
	});
});
