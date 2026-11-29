import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import { CARD_COUNT, LESSONS, SOURCES, STAGES, findLesson, lessonsForTrack } from "../src/curriculum";
import { canAccept, canReview, checkPractice, isReferenceLanguageLesson, quizOptions } from "../src/practice";
import { renderWorkshop, workshopGoals } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, trainingBaseUrl, ZAM_CELL_ID } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const ULID = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
const ids = LESSONS.map((lesson) => lesson.id);
const byId = (id: string) => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};

describe("Grade 8 English curriculum and practice", () => {
	it("offers five stages and the applicable lessons for each track", () => {
		expect(STAGES).toHaveLength(5);
		expect(new Set(ids).size).toBe(36);
		expect(lessonsForTrack("all")).toHaveLength(36);
		expect(lessonsForTrack("R")).toHaveLength(32);
		expect(lessonsForTrack("M")).toHaveLength(36);
		expect(LESSONS.filter((lesson) => !lesson.tracks.includes("R")).map((lesson) => lesson.id))
			.toEqual(["e8-complaint", "e8-emphasis", "e8-purpose", "e8-interview-clues"]);
	});

	it.each(LESSONS)("checks the worked example, choices, workshop and transfer of $id", (lesson) => {
		expect(STAGES.some(({ id }) => id === lesson.stage)).toBe(true);
		expect(lesson.sourceIds).toContain(lesson.tracks.includes("R") ? "r8" : "m8");
		expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id && source.url.startsWith("https://")))).toBe(true);
		expect(lesson.diagram?.tiles).toHaveLength(3);
		expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(120);
		expect(lesson.takeaway.length).toBeGreaterThan(30);
		expect(lesson.material.length).toBeGreaterThan(65);

		expect(quizOptions(lesson).sort()).toEqual([lesson.quiz.answer, ...lesson.quiz.wrong].sort());
		expect(new Set(quizOptions(lesson)).size).toBe(3);
		expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
		expect(lesson.practice).toHaveLength(2);
		expect(checkPractice(lesson.practice, lesson.practice.map((item) => item.answers[0]))).toEqual([true, true]);
		expect(checkPractice(lesson.practice, ["unrelated", ""])).toEqual([false, false]);

		const goals = lesson.workshop.goals;
		expect(goals).toHaveLength(3);
		expect(workshopGoals(lesson.workshop, ["", "", ""])).toEqual([false, false, false]);
		for (const [index, goal] of goals.entries()) {
			expect(new Set(goal.options).size).toBe(3);
			expect(goal.options).toContain(goal.answer);
			expect(goal.explanation.length).toBeGreaterThan(18);
			const witness = ["", "", ""];
			witness[index] = goal.answer;
			expect(workshopGoals(lesson.workshop, witness).filter(Boolean)).toHaveLength(1);
		}
		expect(workshopGoals(lesson.workshop, goals.map((goal) => goal.answer))).toEqual([true, true, true]);
		expect(renderWorkshop(lesson)).toContain("0 von 3 Zielen erreicht");
		expect(lesson.tasks[1].prompt).not.toEqual(lesson.tasks[2].prompt);
		expect(lesson.tasks[1].model).not.toEqual(lesson.tasks[2].model);
		for (const task of Object.values(lesson.tasks)) {
			expect(task.criteria).toHaveLength(3);
			expect(canAccept(task.model, [true, true, true])).toBe(true);
		}
	});

	it("keeps the passive receptive and offers M-track grammar separately", () => {
		const passive = byId("e8-passive");
		expect(Object.values(passive.tasks).every(({ language }) => language === "de")).toBe(true);
		expect(passive.material).toContain("was born");
		expect(byId("e8-future").tasks[2].model).toContain("am going to");
		expect(byId("e8-duration").tasks[2].model).toContain("since last autumn");
		expect(isReferenceLanguageLesson(passive)).toBe(true);
		expect(isReferenceLanguageLesson(byId("e8-dictionary"))).toBe(true);
		expect(isReferenceLanguageLesson(byId("e8-pitch"))).toBe(false);
		expect(byId("e8-emphasis").tracks).toEqual(["M"]);
		expect(byId("e8-purpose").tracks).toEqual(["M"]);
	});

	it("uses German decimal and minus typography and package-specific lesson identifiers", () => {
		for (const lesson of LESSONS) {
			const tasks = Object.values(lesson.tasks);
			const germanText = [
				...lesson.paragraphs,
				lesson.takeaway,
				lesson.materialLabel,
				...(lesson.materialLanguage === "de" ? [lesson.material] : []),
				lesson.quiz.explanation,
				...(lesson.quiz.optionLanguage === "de"
					? [lesson.quiz.question, lesson.quiz.answer, ...lesson.quiz.wrong]
					: []),
				...lesson.practice.map(({ feedback }) => feedback),
				...tasks.flatMap(({ prompt, criteria, language, model }) =>
					[prompt, ...criteria, ...(language === "de" ? [model] : [])]),
				...lesson.workshop.goals.flatMap(({ label, explanation }) => [label, explanation]),
			].join("\n");

			expect(germanText, lesson.id).not.toMatch(/\d\.\d|(?<![A-Za-z0-9])-\d/);
			expect(JSON.stringify(lesson), lesson.id).not.toMatch(/\be7-|englisch-mittelschule-7|\bms7\b/);
		}
	});

	it("labels the regional map, duration selector and illustrated story", () => {
		const map = renderWorkshop(byId("e8-north-america"));
		expect(map).toContain('data-map-focus="canada"');
		expect(map).toContain('data-map-focus="usa"');
		expect(map).toContain('data-map-focus="jamaica"');
		expect(map).toContain('class="map-pin map-florida" aria-hidden="true"><span class="map-label">Florida</span>');
		expect(map).toContain('class="map-pin map-cuba" aria-hidden="true"><span class="map-label">Kuba</span>');
		expect(map).toContain('class="map-pin map-jamaica" aria-hidden="true"><span class="map-label">Jamaika</span>');
		expect(map).toContain("Karibisches Meer");
		const timeline = renderWorkshop(byId("e8-duration"));
		expect(timeline).toContain("time-focus");
		expect(timeline).toContain("since October");
		expect(renderWorkshop(byId("e8-comic"))).toContain('class="storyboard"');
		expect(checkPractice(byId("e8-relative").practice, [" WHO. ", "that"])).toEqual([true, true]);
		expect(checkPractice(byId("e8-word-order").practice, [" CHECK. ", "didn’t"])).toEqual([true, true]);
		expect(checkPractice(byId("e8-word-order").practice, ["checked", "did not"])).toEqual([false, true]);
	});

	it.each([
		{ id: "e8-interview", index: 0, equivalent: ["at 9", "at 9:00"], wrong: "at 9:10" },
		{ id: "e8-plans-audio", index: 1, equivalent: ["at 4", "at 4:00"], wrong: "at 2:30" },
		{ id: "e8-talk", index: 0, equivalent: ["number 6", "the number six", "the number 6"], wrong: "number 16" },
		{ id: "e8-notes", index: 1, equivalent: ["at midday", "at 12:00 p.m."], wrong: "at 12:00 a.m." },
		{ id: "e8-mediation", index: 1, equivalent: ["at 3", "at 3:00"], wrong: "at 2" },
		{ id: "e8-job-mediation", index: 1, equivalent: ["at 1", "at 1:00"], wrong: "at 3" },
		{ id: "e8-complaint", index: 0, equivalent: ["room 20"], wrong: "room 12" },
		{ id: "e8-cv", index: 0, equivalent: ["Year eight"], wrong: "Year 7" },
		{ id: "e8-comic", index: 0, equivalent: ["2"], wrong: "3" },
	])("accepts equivalent number forms in $id", ({ id, index, equivalent, wrong }) => {
		const prompt = byId(id).practice[index];
		for (const answer of equivalent) expect(checkPractice([prompt], [answer])).toEqual([true]);
		expect(checkPractice([prompt], [wrong])).toEqual([false]);
	});

	it("requires all three self-checks on a substantive answer", () => {
		expect(canReview("just a word")).toBe(false);
		expect(canAccept("An answer that is long enough", [true, false, true])).toBe(false);
		expect(canAccept("An answer that is long enough", [true, true, true])).toBe(true);
	});
});

describe("Academy cell contract", () => {
	it("pins atom and practice IDs and gives every card a source and a lesson", () => {
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(contract.tile_id).toBe(ZAM_CELL_ID);
		expect(cell.atoms.map((atom) => atom.slug)).toEqual(ids);
		const allIds = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map((item) => item.id)]);
		expect(allIds.every((id) => ULID.test(id))).toBe(true);
		expect(new Set(allIds).size).toBe(allIds.length);
		expect(cell.atoms.reduce((sum, atom) => sum + atom.practice_items.length, 0)).toBe(CARD_COUNT);
		for (const [index, atom] of cell.atoms.entries()) {
			const url = lessonLink(atom.slug);
			expect(atom.source_link).toBe(url);
			expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
			expect(atom.prerequisites.every(({ atom_id }) => cell.atoms.some((entry) => entry.id === atom_id))).toBe(true);
			expect(contract.atoms[index]).toEqual({
				slug: atom.slug, id: atom.id,
				items: atom.practice_items.map(({ slug, id }) => ({ slug, id })),
			});
			const bindings = new Set(coverage.rows.filter((row) => row.lessons.includes(atom.slug))
				.map((row) => `${row.track}:lb${row.lb}`));
			const gradeBindings = atom.curricula.filter((entry) => entry.provider === "lehrplanplus-bayern");
			expect(new Set(gradeBindings.map((entry) => `${entry.track}:${entry.topic_code}`))).toEqual(bindings);
			for (const entry of gradeBindings) {
				expect(entry.grade).toBe(8);
				expect(entry.exam_relevant).toBe(false);
			}
			for (const card of atom.practice_items) {
				expect(card.source_link).toBe(url);
				expect(card.question).not.toMatch(/[<>]/);
				if (card.tier === "tier1_fast") {
					expect(card.fast_check?.options).toHaveLength(2);
					expect(card.fast_check?.options[card.fast_check.correct_index]).toBe(card.concept);
					expect(new Set(card.fast_check?.options).size).toBe(2);
				} else {
					expect(card.tier).toBe("tier2_synthesis");
					expect(card.sample_solution?.length).toBeGreaterThan(2);
				}
			}
		}
	});

	it("declares no history changes and preserves section links after navigation", () => {
		expect(mapping).toMatchObject({ approved: null, status: "proposal-only", sources: [], rows: [] });
		expect(cell).not.toHaveProperty("retired_items");
		for (const atom of cell.atoms) {
			expect(atom).not.toHaveProperty("replaces");
			for (const item of atom.practice_items) expect(item).not.toHaveProperty("replaces");
		}
		expect(parseTrainingDeepLink("#lesson=e8-emphasis&level=2")).toEqual({ lessonId: "e8-emphasis", level: 2 });
		expect(parseTrainingDeepLink("#lesson=%3Cscript%3E&level=3")).toEqual({});
		expect(trainingBaseUrl("/englisch-mittelschule-8/", "?lesson=e8-emphasis&level=2&from=zam"))
			.toBe("/englisch-mittelschule-8/?from=zam");
	});
});
