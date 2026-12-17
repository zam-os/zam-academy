import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import sourceChecks from "../source-checks.json";
import { CARD_COUNT, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { LISTENING_LESSONS, renderMaterial } from "../src/material";
import {
	canReview,
	caseOptions,
	checkCases,
	quizOptions,
} from "../src/practice";
import { STORAGE_KEY } from "../src/storage/progress";
import type { Lesson } from "../src/types";
import {
	lessonLink,
	parseTrainingDeepLink,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

interface Item {
	id: string;
	slug: string;
	tier: string;
	question: string;
	concept: string;
	source_link: string;
	replaces?: string[];
	choice_distractors?: unknown;
	sample_solution?: string;
	fast_check?: { type: string; options: string[]; correct_index: number };
}
const items: Item[] = cell.atoms.flatMap((atom) => atom.practice_items);
const byId = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

/** Every learner-facing text of a lesson except the curriculum label. */
function lessonTexts(lesson: Lesson): string[] {
	const outline = lesson.visual.kind === "outline";
	return [
		lesson.title,
		lesson.skill,
		...lesson.paragraphs,
		lesson.material,
		lesson.takeaway,
		lesson.quiz.hint,
		lesson.quiz.explanation,
		lesson.extension ?? "",
		...lesson.cases.flatMap((c) => [c.prompt, ...c.options, c.feedback]),
		...[1, 2].flatMap((level) => {
			const task = lesson.tasks[level as 1 | 2];
			return [task.prompt, task.model, ...task.criteria];
		}),
		lesson.visual.title,
		...lesson.visual.steps.flatMap((step) => [
			step.label,
			step.text,
			step.detail,
			// Outline codes such as „2.1“ are section numbers of a Gliederung.
			...step.blocks.map((b) => (outline ? b.text : `${b.label} ${b.text}`)),
		]),
	];
}

describe("Grade 13 Berufsoberschule package", () => {
	it("pins the public lesson and card identifiers and an independent storage namespace", () => {
		expect(LESSONS.map((lesson) => lesson.id)).toEqual(contract.lessons);
		expect(LESSONS).toHaveLength(26);
		expect(items).toHaveLength(52);
		expect(CARD_COUNT).toBe(52);
		const entries = [...cell.atoms, ...items];
		expect(new Set(entries.map((entry) => entry.id)).size).toBe(78);
		expect(
			entries.every((entry) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(entry.id)),
		).toBe(true);
		expect(
			Object.fromEntries(entries.map((entry) => [entry.slug, entry.id])),
		).toEqual(contract.ids);
		expect(publication).toMatchObject({
			schema: 1,
			status: "ready",
			version: "0.0",
		});
		expect(STORAGE_KEY).toBe("deutsch_bos13_progress_v1");
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell.description).toContain(
			"26 Lektionen und 52 Wiederholungsfragen",
		);
		expect(LESSONS.every((lesson) => lesson.id.startsWith("dbos13-"))).toBe(
			true,
		);
	});

	it("maps each expectation bidirectionally without a separate profile track", () => {
		expect(coverage.curriculum).toBe(
			"https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/deutsch/gueltig_ab_28_29",
		);
		expect(coverage.plan).toBe(
			"Deutsch 13, Berufsoberschule, ein Fachlehrplan für alle Ausbildungsrichtungen, gültig ab Schuljahr 2028/29",
		);
		expect(coverage.school_type).toBe("bos");
		expect(coverage.grade).toBe(13);
		expect(coverage.subject).toBe("deutsch");
		expect(coverage.checked).toBe("2026-12-17");
		expect(coverage.curriculum_sha256).toMatch(/^[a-f0-9]{64}$/);
		expect(coverage.rows).toHaveLength(61);
		expect(
			coverage.rows.filter((row) => row.status === "supported"),
		).toHaveLength(24);
		expect(coverage.areas.map(({ lb, hours }) => [lb, hours])).toEqual(
			[1, 2, 3, 4].map((lb) => [lb, null]),
		);
		expect(
			STAGES.map(
				(stage) => LESSONS.filter((lesson) => lesson.stage === stage.id).length,
			),
		).toEqual([5, 10, 6, 5]);
		expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(
			new Set(byId.keys()),
		);
		for (const row of coverage.rows) {
			expect(row.lessons.length).toBeGreaterThan(0);
			expect(row.evidence.length).toBeGreaterThan(60);
			expect(["implemented", "supported"]).toContain(row.status);
			for (const id of row.lessons)
				expect(byId.get(id)?.bindings).toContain(row.section);
			expect("track" in row).toBe(false);
		}
		for (const [index, lesson] of LESSONS.entries()) {
			const atom = cell.atoms[index];
			expect(atom.slug).toBe(lesson.id);
			const binding = atom.curricula.find(
				(c) => c.provider === "lehrplanplus-bayern",
			);
			const stage = STAGES.findIndex((s) => s.id === lesson.stage) + 1;
			expect(binding).toMatchObject({
				school_type: "bos",
				grade: 13,
				subject: "deutsch",
				topic_code: `lb${stage}`,
				exam_relevant: true,
			});
			expect(binding && "track" in binding).toBe(false);
			expect(lesson.lehrplan.startsWith("D13 · ")).toBe(true);
			for (const prerequisite of atom.prerequisites) {
				const parent = cell.atoms.findIndex(
					(candidate) => candidate.id === prerequisite.atom_id,
				);
				expect(parent).toBeGreaterThanOrEqual(0);
				expect(parent).toBeLessThan(index);
			}
		}
		// The neighbouring grades are pinned as snapshots; their hashes are
		// verified by scripts/check-curriculum.mjs.
		expect(coverage.neighbours.map((neighbour) => neighbour.grade)).toEqual([
			12,
		]);
		for (const neighbour of coverage.neighbours) {
			expect(neighbour.url).toMatch(/^https:\/\/www\.lehrplanplus\.bayern\.de\/fachlehrplan\/bos\//);
			expect(neighbour.sha256).toMatch(/^[a-f0-9]{64}$/);
			expect(neighbour.note.length).toBeGreaterThan(60);
		}
		expect(coverage.optional_lessons).toEqual([]);
	});

	it("ships a first cell without replaced history", () => {
		expect(cell).not.toHaveProperty("replaces");
		expect(cell).not.toHaveProperty("retired_items");
		for (const item of items) {
			expect(item.replaces).toBeUndefined();
			expect(item.choice_distractors).toBeUndefined();
		}
		for (const atom of cell.atoms) {
			expect(atom.practice_items.map((item) => item.slug)).toEqual([
				`${atom.slug}-check`,
				`${atom.slug}-recall`,
			]);
			expect(atom.namespace).toBe("zam-academy-deutsch-bos-13");
		}
	});

	it.each(LESSONS)(
		"$id has a worked example, solvable cases and two different tasks",
		(lesson) => {
			expect(lesson.paragraphs).toHaveLength(2);
			expect(lesson.material.length).toBeGreaterThan(60);
			expect(lesson.takeaway.length).toBeGreaterThan(35);
			expect(lesson.cases).toHaveLength(2);
			expect(checkCases(lesson.cases, [])).toEqual([false, false]);
			expect(
				checkCases(
					lesson.cases,
					lesson.cases.map((c) => c.answer),
				),
			).toEqual([true, true]);
			expect(
				checkCases(
					lesson.cases,
					lesson.cases.map((c) => c.options[1]),
				),
			).toEqual([false, false]);
			for (const [index, item] of lesson.cases.entries()) {
				const options = caseOptions(lesson, index);
				expect(new Set(options).size).toBe(3);
				expect(options).toContain(item.answer);
				expect(item.feedback.length).toBeGreaterThan(20);
			}
			expect(lesson.quiz.hint.length).toBeGreaterThan(20);
			expect(lesson.quiz.hint).not.toBe(lesson.quiz.explanation);
			expect(new Set(quizOptions(lesson)).size).toBe(3);
			expect(quizOptions(lesson)).toContain(lesson.quiz.answer);
			expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
			expect(lesson.tasks[1].model).not.toBe(lesson.tasks[2].model);
			expect(lesson.tasks[1].criteria).not.toEqual(lesson.tasks[2].criteria);
			for (const level of [1, 2] as const) {
				expect(new Set(lesson.tasks[level].criteria).size).toBe(3);
				expect(canReview(lesson.tasks[level].model)).toBe(true);
			}
			for (const text of lessonTexts(lesson)) {
				// Plain text only, decimal comma, no ASCII minus before a number.
				expect(text).not.toMatch(/<\/?[a-z]|\*\*|\d\.\d|(^|\s)-\d/);
				expect(text.trim()).toBe(text);
			}

			const atom = cell.atoms.find(({ slug }) => slug === lesson.id);
			expect(atom?.practice_items).toHaveLength(2);
			if (!atom) throw new Error("Missing atom");
			const [fast, recall, ...more] = atom.practice_items as Item[];
			for (const extra of more) {
				expect(extra.tier).toBe("tier2_synthesis");
				expect(extra.sample_solution?.length).toBeGreaterThan(35);
			}
			expect(fast).toMatchObject({
				tier: "tier1_fast",
				question: lesson.quiz.question,
				concept: lesson.quiz.answer,
				fast_check: {
					type: "binary_choice",
					options: [lesson.quiz.answer, lesson.quiz.wrong[0]],
					correct_index: 0,
				},
			});
			expect(fast.sample_solution).toBeUndefined();
			expect(recall.fast_check).toBeUndefined();
			expect(recall.tier).toBe("tier2_synthesis");
			expect(recall.sample_solution?.length).toBeGreaterThan(35);
			expect(recall.concept.length).toBeLessThan(90);
			for (const item of atom.practice_items as Item[]) {
				expect(item.source_link).toBe(lessonLink(lesson.id));
				expect(parseTrainingDeepLink(new URL(item.source_link).hash)).toEqual({
					lessonId: lesson.id,
				});
				expect(item.question + item.concept).not.toMatch(/<\/?\w|\*\*|\d\.\d/);
			}
		},
	);

	it("links the cell and lessons to Kafka’s story and the act containing the ring parable", () => {
		for (const [id, path] of [
			["kafka", "/wiki/Die_Verwandlung_(Franz_Kafka)"],
			["nathan", "/authors/gotthold-ephraim-lessing/books/nathan-der-weise/chapter/5"],
		]) {
			const source = SOURCES.find((entry) => entry.id === id);
			if (!source) throw new Error(`Missing source: ${id}`);
			expect(new URL(source.url).pathname).toBe(path);
			expect(cell.sources).toContainEqual(
				expect.objectContaining({ uri: source.url, label: source.label }),
			);
		}
	});

	it("lists only checked sources and folds the read-aloud texts without recordings", () => {
		for (const source of SOURCES)
			expect(sourceChecks.find(({ id }) => id === source.id)).toMatchObject({
				url: source.url,
				title: expect.any(String),
				sha256: expect.stringMatching(/^[a-f0-9]{64}$/),
			});
		expect(sourceChecks.map(({ id }) => id).sort()).toEqual(
			SOURCES.map(({ id }) => id).sort(),
		);
		for (const lesson of LESSONS) {
			expect(lesson.sourceIds).toContain("lehrplan");
			for (const id of lesson.sourceIds)
				expect(SOURCES.some((source) => source.id === id)).toBe(true);
		}
		const material = LESSONS.map(renderMaterial).join("\n");
		expect(material).not.toContain("<audio");
		expect(
			material.match(/<summary>Text zum Vorlesen anzeigen<\/summary>/g),
		).toHaveLength(LISTENING_LESSONS.size);
		expect(LISTENING_LESSONS.size).toBe(2);
		for (const id of LISTENING_LESSONS) expect(byId.has(id)).toBe(true);
	});
});
