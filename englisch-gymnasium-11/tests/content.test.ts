import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import checks from "../source-checks.json";
import mapping from "../replaces-de-by.json";
import legacy from "./fixtures/de-by-gymnasium-11-englisch-shakespeare-dramatic-conventions-global-challenges-kvt.json";
import contract from "./fixtures/public-contract.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { checkPractice, quizOptions } from "../src/practice";
import { GRAMMAR_REFERENCE } from "../src/reference";
import { workshopPieces } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const validUlid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
type CellItem = {
	id: string;
	slug: string;
	language: string;
	tier: string;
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
	curricula: { provider: string; subject?: string; grade?: number; topic_code?: string }[];
	practice_items: CellItem[];
};
const atoms = cell.atoms as unknown as CellAtom[];
const items = atoms.flatMap((atom) => atom.practice_items);
const legacyItems = (
	legacy as unknown as { atoms: { practice_items: CellItem[] }[] }
).atoms.flatMap((atom) => atom.practice_items);

describe("curriculum and lesson contracts", () => {
	it("maps the official rows and lessons bidirectionally", () => {
		expect(coverage.rows).toHaveLength(44);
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
			for (const id of row.lessons)
				expect(LESSONS.find((lesson) => lesson.id === id)?.bindings, row.id).toContain(row.lb);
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
		expect(STAGES).toHaveLength(8);
		expect(LESSONS).toHaveLength(46);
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
		expect(items).toHaveLength(93);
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
			for (const prerequisite of atom.prerequisites) {
				expect(prerequisite.type).toBe("soft");
				expect(atoms.findIndex(({ id }) => id === prerequisite.atom_id)).toBeLessThan(index);
			}
			expect(
				atom.curricula
					.filter(({ provider }) => provider === "lehrplanplus-bayern")
					.map(({ subject, grade, topic_code }) => ({ subject, grade, topic_code })),
			).toEqual(
				lesson.bindings.map((lb) => ({
					subject: "englisch",
					grade: 11,
					topic_code: `lb${lb}`,
				})),
			);
			expect(atom.curricula.some((entry) => "track" in entry)).toBe(false);
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(atom.source_link);
				expect(["de", "en"]).toContain(item.language);
			}
		}
	});

	it.each(LESSONS)("checks complete practice for $id", (lesson) => {
		expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(2);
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
		expect(quizPositions.every((count) => count >= 8)).toBe(true);
		expect(goalPositions.every((row) => row.every((count) => count >= 5))).toBe(true);
		expect(GRAMMAR_REFERENCE).toHaveLength(10);
		for (const { lesson } of GRAMMAR_REFERENCE)
			expect(LESSONS.some(({ id }) => id === lesson)).toBe(true);
	});
});

describe("approved legacy mapping", () => {
	it("documents every legacy item and records Thomas's approval", () => {
		expect(mapping.status).toBe("approved");
		expect(mapping.approved).toBe("2026-12-06");
		expect(mapping.source).toContain("Mapping-Freigabe erteilt");
		expect(mapping.rows.map(({ de_by_id }) => de_by_id).sort()).toEqual(
			legacyItems.map(({ id }) => id).sort(),
		);
		for (const row of mapping.rows) {
			expect(row.reason.length).toBeGreaterThan(40);
			expect(row.category === "C" ? row.action : row.action).toBe(
				row.category === "C" ? "keep-active" : "replace",
			);
		}
		expect(cell).not.toHaveProperty("retired_items");
	});

	it("declares exactly the A and B replacements and keeps them whole", () => {
		const oldA = legacyItems.find(({ id }) => id.endsWith("J03"));
		const nextA = items.find(({ slug }) => slug === "e11-postcolonial-hybridity-check");
		expect(nextA?.question).toBe(oldA?.question);
		expect(nextA?.concept).toBe(oldA?.concept);
		expect(nextA?.fast_check).toEqual(oldA?.fast_check);
		const oldB = legacyItems.find(({ id }) => id.endsWith("J04"));
		const nextB = items.find(
			({ slug }) => slug === "e11-postcolonial-hybridity-composite",
		);
		expect(nextB?.question).toBe(oldB?.question);
		expect(nextB?.concept).toBe(oldB?.concept);
		expect(nextB?.sample_solution).toBe(oldB?.sample_solution);
		expect(nextA?.replaces).toEqual([oldA?.id]);
		expect(nextB?.replaces).toEqual([oldB?.id]);
		expect(
			items
				.flatMap((item) => (item.replaces ?? []).map((id) => [id, item.slug]))
				.sort(),
		).toEqual([
			[oldA?.id, "e11-postcolonial-hybridity-check"],
			[oldB?.id, "e11-postcolonial-hybridity-composite"],
		].sort());
	});
});
