import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import mapping from "../replaces-de-by.json";
import {
	CARD_COUNT,
	LESSONS,
	SOURCES,
	STAGES,
	findLesson,
	lessonsForTrack,
} from "../src/curriculum";
import {
	canAccept,
	checkPractice,
	isReferenceLanguageLesson,
	quizOptions,
} from "../src/practice";
import { renderWorkshop, workshopGoals } from "../src/workshop";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const ULID = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
const ids = LESSONS.map((lesson) => lesson.id);
const byId = (id: string) => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};

describe("English M10 curriculum and content", () => {
	it("offers five M10 stages with 36 unique lessons", () => {
		expect(STAGES).toHaveLength(5);
		expect(new Set(STAGES.map((stage) => stage.hue)).size).toBe(5);
		expect(new Set(ids).size).toBe(36);
		expect(lessonsForTrack("all")).toHaveLength(36);
		expect(lessonsForTrack("M")).toHaveLength(36);
		expect(
			STAGES.map(
				(stage) => LESSONS.filter((lesson) => lesson.stage === stage.id).length,
			),
		).toEqual([8, 13, 6, 4, 5]);
	});

	it("maps every exact curriculum row and every lesson", () => {
		expect(coverage.checked).toBe("2026-12-05");
		expect(coverage.curriculum_sha256).toBe(
			"484fb4efb3199c196efc7cdb7916e35f6e217e5f4b6ce4ee8ab78f486e2296a3",
		);
		expect(coverage.rows).toHaveLength(60);
		expect(coverage.rows.every((row) => row.track === "M")).toBe(true);
		const mapped = new Set(coverage.rows.flatMap((row) => row.lessons));
		expect([...mapped].sort()).toEqual([...ids].sort());
		for (const row of coverage.rows) {
			expect(row.competence.length).toBeGreaterThan(5);
			expect(row.evidence.length).toBeGreaterThan(25);
			for (const id of row.lessons) {
				expect(byId(id).tracks).toContain(row.track);
				expect(byId(id).bindings).toContain(`E10 ${row.lb}`);
			}
		}
	});

	it.each(LESSONS)(
		"checks material, quick check, workshop and two task levels for $id",
		(lesson) => {
			expect(STAGES.some(({ id }) => id === lesson.stage)).toBe(true);
			expect(lesson.tracks).toEqual(["M"]);
			expect(lesson.sourceIds).toContain("m10");
			expect(
				lesson.sourceIds.every((id) =>
					SOURCES.some(
						(source) =>
							source.id === id && source.url.startsWith("https://"),
					),
				),
			).toBe(true);
			expect(lesson.diagram?.tiles).toHaveLength(3);
			expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(120);
			expect(lesson.takeaway.length).toBeGreaterThan(30);
			expect(lesson.material.length).toBeGreaterThan(65);
			expect("teacherVideo" in lesson).toBe(false);

			expect(quizOptions(lesson).sort()).toEqual(
				[lesson.quiz.answer, ...lesson.quiz.wrong].sort(),
			);
			expect(new Set(quizOptions(lesson)).size).toBe(3);
			expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
			expect(lesson.practice).toHaveLength(2);
			expect(
				checkPractice(
					lesson.practice,
					lesson.practice.map((item) => item.answers[0]),
				),
			).toEqual([true, true]);
			expect(checkPractice(lesson.practice, ["unrelated", ""])).toEqual([
				false,
				false,
			]);

			const goals = lesson.workshop.goals;
			expect(goals).toHaveLength(3);
			expect(workshopGoals(lesson.workshop, ["", "", ""])).toEqual([
				false,
				false,
				false,
			]);
			for (const [index, goal] of goals.entries()) {
				expect(new Set(goal.options).size).toBe(3);
				expect(goal.options).toContain(goal.answer);
				expect(goal.explanation.length).toBeGreaterThan(18);
				const witness = ["", "", ""];
				witness[index] = goal.answer;
				expect(
					workshopGoals(lesson.workshop, witness).filter(Boolean),
				).toHaveLength(1);
			}
			expect(
				workshopGoals(
					lesson.workshop,
					goals.map((goal) => goal.answer),
				),
			).toEqual([true, true, true]);
			expect(renderWorkshop(lesson)).toContain("0 von 3 Zielen erreicht");
			expect(renderWorkshop(lesson)).toContain("learning-diagram");

			expect(lesson.tasks[1].prompt).not.toEqual(lesson.tasks[2].prompt);
			expect(lesson.tasks[1].model).not.toEqual(lesson.tasks[2].model);
			for (const task of Object.values(lesson.tasks)) {
				expect(task.criteria).toHaveLength(3);
				expect(canAccept(task.model, [true, true, true])).toBe(true);
			}
		},
	);

	it("covers the exact M10 language focus and keeps claims bounded", () => {
		const full = JSON.stringify(LESSONS);
		expect(full).toContain("whose");
		expect(full).toContain("present perfect progressive");
		expect(full).toContain("had + past participle");
		expect(full).toContain("Conditional II");
		expect(full).toContain("Conditional III");
		expect(full).toContain("passive voice");
		expect(full.toLowerCase()).toContain("reported speech");
		expect(full).toContain("put up with");
		expect(full).toContain("would rather");
		expect(full).not.toMatch(/\be9-[a-z]|\bR9\b|\bM9\b|Englisch 9/);
		expect(byId("e10m-lost-property-mediation").materialLanguage).toBe("de");
		expect(
			byId("e10m-usa-perspectives").material.includes("not one national habit"),
		).toBe(false);
		expect(isReferenceLanguageLesson(byId("e10m-passive-voice"))).toBe(true);
		expect(
			isReferenceLanguageLesson(byId("e10m-apprenticeship-follow-up")),
		).toBe(false);
	});

	it("pins real ULIDs, lesson links and the 72-card public contract", () => {
		const atoms = cell.atoms;
		const items = atoms.flatMap((atom) => atom.practice_items);
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell.version).toBe("2026.12.1");
		expect(CARD_COUNT).toBe(72);
		expect(atoms).toHaveLength(36);
		expect(items).toHaveLength(72);
		const publicContract = atoms.map((atom) => ({
			id: atom.id,
			slug: atom.slug,
			lesson: atom.source_link,
			items: atom.practice_items.map((item) => ({
				id: item.id,
				slug: item.slug,
			})),
		}));
		expect(publicContract).toEqual(contract);
		const allIds = [...atoms, ...items].map((entry) => entry.id);
		expect(new Set(allIds).size).toBe(108);
		expect(allIds.every((id) => ULID.test(id))).toBe(true);
		expect(atoms.map((atom) => atom.slug)).toEqual(ids);
		expect(cell).not.toHaveProperty("retired_items");
		for (const [index, atom] of atoms.entries()) {
			expect(atom.source_link).toBe(lessonLink(ids[index]));
			expect(atom.namespace).toBe("zam-academy-englisch-mittelschule-10");
			expect(
				atom.curricula.some(
					(entry) =>
						entry.provider === "lehrplanplus-bayern" &&
						entry.track === "M" &&
						entry.grade === 10,
				),
			).toBe(true);
			expect(atom.practice_items[0].fast_check).toMatchObject({
				options: [LESSONS[index].quiz.answer, LESSONS[index].quiz.wrong[0]],
				correct_index: 0,
			});
			expect(atom.practice_items[1].sample_solution).toBe(
				LESSONS[index].takeaway,
			);
			expect("replaces" in atom).toBe(false);
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(atom.source_link);
				expect("replaces" in item).toBe(false);
			}
		}
	});

	it("keeps the migration proposal empty and unapproved", () => {
		expect(mapping).toMatchObject({
			status: "proposal-only",
			approved: null,
			sources: [],
			rows: [],
		});
		expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
	});

	it("keeps deep-link parsing isolated from query, invalid ids and levels", () => {
		expect(
			parseTrainingDeepLink(
				`#lesson=${ids[1]}&level=2`,
				"?lesson=wrong&level=1",
			),
		).toEqual({ lessonId: ids[1], level: 2 });
		expect(parseTrainingDeepLink("#lesson=BAD_ID&level=3")).toEqual({});
		expect(
			trainingBaseUrl("/englisch-mittelschule-10/", "?lesson=old&x=1"),
		).toBe("/englisch-mittelschule-10/?x=1");
	});
});
