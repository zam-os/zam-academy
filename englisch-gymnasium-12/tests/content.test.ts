import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import checks from "../source-checks.json";
import mapping from "../replaces-de-by.json";
import legacy12 from "./fixtures/de-by-gymnasium-12-englisch-american-dream-social-realities-ethnic-diversity-kvt.json";
import legacy13 from "./fixtures/de-by-gymnasium-13-englisch-postcolonialism-british-empire-nigeria-adichie-kvt.json";
import contract from "./fixtures/public-contract.json";
import { LESSONS, lessonsFor, SOURCES, STAGES } from "../src/curriculum";
import { checkPractice, quizOptions } from "../src/practice";
import { GRAMMAR_REFERENCE } from "../src/reference";
import { workshopPieces } from "../src/workshop";
import {
	lessonLink,
	parseTrainingDeepLink,
	ZAM_CARD_COUNT,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";

const validUlid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
type CellItem = {
	id: string;
	slug: string;
	language: string;
	tier: string;
	bloom_level: number;
	source_link: string;
	concept?: string;
	question?: string;
	question_segments?: unknown;
	sample_solution?: unknown;
	fast_check?: { options: string[]; correct_index: number };
	replaces?: string[];
};
type CellAtom = {
	id: string;
	slug: string;
	title: string;
	source_link: string;
	prerequisites: { atom_id: string; type: string }[];
	curricula: {
		provider: string;
		school_type?: string;
		subject?: string;
		grade?: number;
		exam_relevant?: boolean;
		topic_code?: string;
		topic_title?: string;
		track?: string;
	}[];
	practice_items: CellItem[];
};
const atoms = cell.atoms as unknown as CellAtom[];
const items = atoms.flatMap((atom) => atom.practice_items);
const legacyItems = [legacy12, legacy13].flatMap((legacy) =>
	(legacy as unknown as { atoms: { practice_items: CellItem[] }[] }).atoms.flatMap(
		(atom) => atom.practice_items,
	),
);

describe("curriculum and lesson contracts", () => {
	it("maps the official rows and lessons bidirectionally", () => {
		expect(coverage.rows).toHaveLength(189);
		expect(coverage.rows.filter((row) => row.track === "gA")).toHaveLength(88);
		expect(coverage.rows.filter((row) => row.track === "eA")).toHaveLength(101);
		expect([...new Set(coverage.rows.map((row) => row.lb))]).toEqual([
			"1.1",
			"1.2",
			"2",
			"3",
			"4",
			"5",
		]);
		for (const row of coverage.rows) {
			expect(["implemented", "supported"]).toContain(row.status);
			expect(row.evidence.length, row.id).toBeGreaterThan(20);
			expect(row.lessons.length, row.id).toBeGreaterThan(0);
			for (const id of row.lessons) {
				const lesson = LESSONS.find((entry) => entry.id === id);
				expect(lesson?.bindings, row.id).toContain(row.lb);
				expect(lesson?.tracks, `${row.id} ${id}`).toContain(row.track);
			}
		}
		for (const lesson of LESSONS)
			expect(lesson.bindings, lesson.id).toEqual([
				...new Set(
					coverage.rows
						.filter((row) => row.lessons.includes(lesson.id))
						.map((row) => row.lb),
				),
			]);
		expect(SOURCES.map(({ url }) => url)).toEqual(checks.map(({ url }) => url));
		expect(STAGES).toHaveLength(6);
		expect(LESSONS).toHaveLength(58);
		expect(lessonsFor("gA")).toHaveLength(50);
		expect(lessonsFor("eA")).toHaveLength(58);
		expect(LESSONS.filter((lesson) => lesson.tracks.length === 1)).toHaveLength(8);
	});

	it("pins every lesson, item and curriculum binding", () => {
		expect(LESSONS.map(({ id }) => id)).toEqual(contract.lessons);
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(
			atoms.map(({ slug, id, practice_items }) => ({
				slug,
				id,
				items: practice_items.map(({ slug: itemSlug, id: itemId }) => ({
					slug: itemSlug,
					id: itemId,
				})),
			})),
		).toEqual(contract.atoms);
		expect(items).toHaveLength(116);
		expect(ZAM_CARD_COUNT).toBe(items.length);
		const ids = [...atoms, ...items].map(({ id }) => id);
		expect(ids.every((id) => validUlid.test(id))).toBe(true);
		expect(new Set(ids).size).toBe(ids.length);
		expect(cell).not.toHaveProperty("retired_items");
		for (const [index, atom] of atoms.entries()) {
			const lesson = LESSONS[index];
			expect(atom.slug).toBe(lesson.id);
			expect(atom.title).toBe(lesson.title);
			expect(atom.source_link).toBe(lessonLink(lesson.id));
			expect(parseTrainingDeepLink(new URL(atom.source_link).hash).lessonId).toBe(lesson.id);
			expect(atom.prerequisites).toEqual([]);
			expect(atom.curricula[0]).toEqual({
				provider: "zam-academy",
				subject: "englisch-gymnasium-12",
				topic_code: lesson.stage,
				topic_title: STAGES.find((stage) => stage.id === lesson.stage)?.title,
			});
			expect(
				atom.curricula
					.filter(({ provider }) => provider === "lehrplanplus-bayern")
					.map(({ school_type, grade, subject, topic_code, track }) => ({
						school_type,
						grade,
						subject,
						topic_code,
						...(track ? { track } : {}),
					})),
			).toEqual(
				lesson.bindings.flatMap((lb) =>
					[12, 13].map((grade) => ({
						school_type: "gymnasium",
						grade,
						subject: "englisch",
						topic_code: `lb${lb}`,
						...(lesson.tracks.length === 1 ? { track: "eA" } : {}),
					})),
				),
			);
			expect(atom.practice_items.map(({ tier }) => tier)).toEqual([
				"tier1_fast",
				"tier2_synthesis",
			]);
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(atom.source_link);
				expect(["de", "en"]).toContain(item.language);
				expect("replaces" in item).toBe(false);
			}
			expect(atom.practice_items[0].question).toBe(lesson.quiz.question);
			expect(atom.practice_items[0].concept).toBe(lesson.quiz.answer);
			expect(atom.practice_items[1].question).toBe(lesson.tasks[2].prompt);
			expect(atom.practice_items[1].concept).toBe(lesson.takeaway);
		}
	});

	it.each(LESSONS)("checks complete practice for $id", (lesson) => {
		expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(2);
		expect(lesson.tracks.length).toBeGreaterThan(0);
		const textFields = [
			...lesson.paragraphs,
			lesson.material,
			lesson.takeaway,
			lesson.skill,
			lesson.quiz.question,
			lesson.quiz.answer,
			...lesson.quiz.wrong,
			lesson.quiz.explanation,
			...lesson.practice.flatMap((item) => [item.prompt, item.feedback]),
			...Object.values(lesson.tasks).flatMap((task) => [
				task.prompt,
				task.model,
				...task.criteria,
			]),
			...lesson.workshop.goals.flatMap((goal) => [goal.label, goal.explanation]),
			...workshopPieces(lesson.workshop.visual).map((piece) => piece.note),
		];
		for (const text of textFields) expect(text, lesson.id).not.toMatch(/'/);
		for (const german of [
			...lesson.paragraphs,
			lesson.skill,
			lesson.takeaway,
			lesson.quiz.question,
			lesson.quiz.explanation,
			lesson.tasks[1].prompt,
			lesson.tasks[2].prompt,
		])
			expect(german, lesson.id).not.toMatch(/\d\.\d/);
		expect(new Set(quizOptions(lesson)).size).toBe(3);
		expect(lesson.practice).toHaveLength(2);
		expect(
			checkPractice(
				lesson.practice,
				lesson.practice.map((item) => item.answers[0]),
			),
		).toEqual([true, true]);
		expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
		for (const task of Object.values(lesson.tasks)) {
			expect(task.criteria).toHaveLength(3);
			expect(task.criteria.join(" ")).not.toMatch(
				/Die Antwort nennt |Die Beziehung zu |Die Aufgabe überträgt |Ein prüfbarer Beleg oder ein begründetes Urteil ist angegeben/,
			);
		}
		const pieces = workshopPieces(lesson.workshop.visual);
		expect(pieces).toHaveLength(3);
		expect(new Set(pieces.map(({ id }) => id)).size).toBe(3);
		expect(new Set(lesson.workshop.goals.map(({ answer }) => answer)).size).toBe(3);
		for (const goal of lesson.workshop.goals) {
			expect(pieces.map(({ id }) => id)).toContain(goal.answer);
			expect(goal.explanation.length).toBeGreaterThan(15);
		}
	});

	it("varies quiz and workshop positions and keeps the reference tied to lessons", () => {
		const quizPositions = [0, 0, 0];
		const goalPositions = [
			[0, 0, 0],
			[0, 0, 0],
			[0, 0, 0],
		];
		for (const lesson of LESSONS) {
			quizPositions[quizOptions(lesson).indexOf(lesson.quiz.answer)]++;
			const ids = workshopPieces(lesson.workshop.visual).map(({ id }) => id);
			lesson.workshop.goals.forEach((goal, index) => goalPositions[index][ids.indexOf(goal.answer)]++);
		}
		expect(quizPositions.every((count) => count >= 12)).toBe(true);
		expect(goalPositions.every((row) => row.every((count) => count >= 5))).toBe(true);
		expect(GRAMMAR_REFERENCE).toHaveLength(10);
		for (const { lesson } of GRAMMAR_REFERENCE)
			expect(LESSONS.some(({ id }) => id === lesson)).toBe(true);
	});
});

describe("proposal-only legacy mapping", () => {
	it("documents every legacy item of both old cells exactly once", () => {
		expect(mapping.status).toBe("proposal-only");
		expect(mapping.approved).toBeNull();
		expect(mapping.source_commit).toMatch(/^[0-9a-f]{40}$/);
		expect(mapping.sources).toHaveLength(2);
		expect(mapping.rows.map(({ de_by_id }) => de_by_id).sort()).toEqual(
			legacyItems.map(({ id }) => id).sort(),
		);
		for (const row of mapping.rows) {
			expect(row.reason.length).toBeGreaterThan(40);
			expect(["A", "B", "C"]).toContain(row.category);
			if (row.category === "C") {
				expect(["keep-active", "propose-retire-after-approval"]).toContain(row.action);
				expect(row.academy_slug).toBeNull();
			} else {
				expect(row.action).toBe("propose-replace-after-approval");
				expect(
					items.filter(({ slug }) => slug === row.academy_slug),
				).toHaveLength(1);
			}
		}
	});

	it("keeps the cell free of replacements and retirements", () => {
		expect(JSON.stringify(cell)).not.toMatch(/"replaces"|"retired_items"/);
	});
});
