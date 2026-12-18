import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import checks from "../source-checks.json";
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
	question: string;
	concept: string;
	fast_check?: { options: string[]; correct_index: number };
	sample_solution?: unknown;
};
type CellAtom = {
	id: string;
	slug: string;
	title: string;
	source_link: string;
	prerequisites: { atom_id: string; type: string }[];
	curricula: { provider: string; subject?: string; grade?: number; topic_code?: string; topic_title?: string }[];
	practice_items: CellItem[];
};
const atoms = cell.atoms as unknown as CellAtom[];
const items = atoms.flatMap((atom) => atom.practice_items);

describe("curriculum and lesson contracts", () => {
	it("maps the official rows and lessons bidirectionally", () => {
		expect(coverage.rows).toHaveLength(30);
		expect(coverage.areas).toHaveLength(5);
		expect(coverage.topics).toHaveLength(5);
		expect([...new Set(coverage.rows.map((row) => row.section))]).toEqual([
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
				expect(LESSONS.find((lesson) => lesson.id === id)?.bindings, row.id).toContain(
					row.section,
				);
		}
		for (const lesson of LESSONS)
			expect(lesson.bindings, lesson.id).toEqual([
				...new Set(
					coverage.rows
						.filter((row) => row.lessons.includes(lesson.id))
						.map((row) => row.section),
				),
			]);
		expect(SOURCES.map(({ url }) => url)).toEqual(checks.map(({ url }) => url));
		expect(SOURCES).toHaveLength(15);
		for (const check of checks) {
			expect(check.sha256, check.id).toMatch(/^[0-9a-f]{64}$/);
			expect(check.title.length, check.id).toBeGreaterThan(3);
		}
		expect(STAGES).toHaveLength(6);
		expect(LESSONS).toHaveLength(42);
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
		expect(items).toHaveLength(84);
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
					grade: 13,
					topic_code: "lb" + lb,
				})),
			);
			expect(atom.curricula.some((entry) => "track" in entry)).toBe(false);
			expect(atom.curricula[0]).toEqual({
				provider: "zam-academy",
				subject: "englisch-bos-13",
				topic_code: lesson.stage,
				topic_title: STAGES.find(({ id }) => id === lesson.stage)?.title,
			});
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(atom.source_link);
				expect(["de", "en"]).toContain(item.language);
				expect(item.question.length, item.slug).toBeGreaterThan(10);
				expect(item.concept.length, item.slug).toBeGreaterThan(10);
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
		// Explicit reachability witness per goal: start at 0/3, reject wrong piece, reach all 3 goals.
		let reached = 0;
		for (const [goalIndex, goal] of lesson.workshop.goals.entries()) {
			expect(pieces.map(({ id }) => id)).toContain(goal.answer);
			expect(goal.explanation.length).toBeGreaterThan(15);
			const wrongWitness = pieces.find(({ id }) => id !== goal.answer);
			expect(wrongWitness, `${lesson.id} goal ${goalIndex} wrong witness`).toBeDefined();
			if (wrongWitness && wrongWitness.id === goal.answer) reached++;
			expect(reached, `${lesson.id} stays at ${goalIndex} on wrong witness`).toBe(goalIndex);
			const witness = pieces.find(({ id }) => id === goal.answer);
			expect(witness, `${lesson.id} goal ${goalIndex} witness`).toBeDefined();
			if (witness && witness.id === goal.answer) reached++;
			expect(reached, `${lesson.id} reaches goal ${goalIndex + 1}`).toBe(goalIndex + 1);
		}
		expect(reached).toBe(3);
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

	it("keeps listening and speaking lessons on their own paths", () => {
		const listening = LESSONS.filter((lesson) => lesson.listening);
		expect(listening).toHaveLength(3);
		for (const lesson of listening) {
			expect(lesson.accent, lesson.id).toMatch(/^en-(GB|US|AU|NZ)$/);
			expect(lesson.materialLabel, lesson.id).toBe("Originales Hörskript, für das Paket verfasst");
		}
		for (const lesson of LESSONS.filter((entry) => !entry.listening))
			expect(lesson.materialLabel, lesson.id).toBe("Originaler Übungstext, für das Paket verfasst");
		expect(LESSONS.filter((lesson) => lesson.speaking).length).toBe(7);
		for (const lesson of LESSONS) expect(lesson.optional, lesson.id).toBeUndefined();
	});
});

describe("BOS materials", () => {
	it("keeps programme bindings, source titles and practice formats consistent", () => {
		expect(cell.sources[0].uri).toBe(coverage.curriculum);
		expect(coverage.curriculum).toMatch(/\/bos\/13\/englisch$/);
		expect(SOURCES.map(({ id, label }) => [id, label])).toEqual(
			checks.map(({ id, title }) => [id, title]),
		);
		for (const atom of cell.atoms) {
			expect(atom.namespace).toBe("zam-academy-englisch-bos-13");
			for (const entry of atom.curricula.slice(1))
				expect(entry).toMatchObject({ school_type: "bos", grade: 13 });
			const [check, transfer] = atom.practice_items;
			expect(check.fast_check?.correct_index).toBe(0);
			expect(check.fast_check?.options[0]).toBe(check.concept);
			expect(new Set(check.fast_check?.options).size).toBe(2);
			expect(transfer.sample_solution).toHaveLength(1);
		}
	});

	it("keeps the worked examples within the requested word ranges", () => {
		for (const lesson of LESSONS) {
			for (const task of Object.values(lesson.tasks)) {
				const range = task.prompt.match(/(\d+)–(\d+)[ -]words?\b/);
				if (!range) continue;
				const essay = task.model.split("\n\n").slice(task.model.startsWith("Outline\n") ? 1 : 0);
				const count = essay.join(" ").trim().split(/\s+/).length;
				expect(count, lesson.id).toBeGreaterThanOrEqual(Number(range[1]));
				expect(count, lesson.id).toBeLessThanOrEqual(Number(range[2]));
			}
		}
	});

	it("shows survey shares as percentages and avoids numerical scores for language choices", () => {
		const charts = LESSONS.filter((lesson) => lesson.workshop.visual.kind === "bars");
		expect(charts.map(({ id }) => id)).toEqual([
			"ebos13-writing-discontinuous",
			"ebos13-topic-demographics-gender",
		]);
		for (const { material, workshop } of charts) {
			if (workshop.visual.kind !== "bars") continue;
			for (const { value } of workshop.visual.pieces) {
				expect(material).toContain(value + "%");
				expect(value).toBeGreaterThan(0);
				expect(value).toBeLessThanOrEqual(100);
			}
		}
	});
});
