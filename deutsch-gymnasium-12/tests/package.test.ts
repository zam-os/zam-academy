import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import mapping from "../replaces-de-by.json";
import sourceChecks from "../source-checks.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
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
import legacyRomantik from "./fixtures/de-by-gymnasium-11-deutsch-romantik-sehnsucht-schauerromantik-realismus-kvt.json";
import legacyModerne from "./fixtures/de-by-gymnasium-12-deutsch-literatur-der-moderne-kafka-verwandlung-thomas-mann-kvt.json";
import legacyGegenwart from "./fixtures/de-by-gymnasium-13-deutsch-gegenwartsliteratur-erinnerungskultur-schlink-vorleser-postmoderne-kvt.json";
import contract from "./fixtures/public-contract.json";

interface Segment {
	type: string;
	text?: string;
	tex?: string;
	speech?: string;
}
interface Item {
	id: string;
	slug: string;
	tier: string;
	question?: string;
	question_segments?: Segment[];
	concept: string;
	source_link: string;
	replaces?: string[];
	sample_solution?: string | Segment[];
	fast_check?: { options: string[]; correct_index: number };
}
const atoms = cell.atoms as unknown as { slug: string; practice_items: Item[] }[];
const items: Item[] = atoms.flatMap((atom) => atom.practice_items);
const byId = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));
const legacyTiles = [legacyRomantik, legacyModerne, legacyGegenwart];
const legacyIds = legacyTiles.flatMap((tile) =>
	tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
);
const slugs = new Set(cell.atoms.flatMap((a) => a.practice_items.map((i) => i.slug)));

/** Plain text of a string-or-segments field (TeX segments contribute speech). */
function plainText(value: string | Segment[] | undefined): string {
	if (value === undefined) return "";
	if (typeof value === "string") return value;
	return value.map((s) => s.text ?? s.speech ?? "").join(" ");
}

/** Every learner-facing text of a lesson except the curriculum label. */
function lessonTexts(lesson: Lesson): string[] {
	const outline = lesson.visual.kind === "outline";
	return [
		lesson.title,
		lesson.skill,
		...lesson.paragraphs,
		lesson.material,
		lesson.takeaway,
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

describe("Grade 12/13 Gymnasium package", () => {
	it("pins the public lesson and card identifiers and an independent storage namespace", () => {
		expect(LESSONS.map((lesson) => lesson.id)).toEqual(contract.lessons);
		expect(LESSONS).toHaveLength(63);
		expect(items).toHaveLength(126);
		const entries = [...cell.atoms, ...items];
		expect(new Set(entries.map((entry) => entry.id)).size).toBe(189);
		expect(
			entries.every((entry) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(entry.id)),
		).toBe(true);
		expect(
			Object.fromEntries(entries.map((entry) => [entry.slug, entry.id])),
		).toEqual(contract.ids);
		expect(publication).toMatchObject({
			schema: 1,
			status: "ready",
			version: "0.1",
		});
		expect(STORAGE_KEY).toBe("deutsch_gym12_progress_v1");
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell.description).toContain(
			"63 Lektionen und 126 Wiederholungsfragen",
		);
	});

	it("maps each expectation bidirectionally without a separate profile track", () => {
		expect(coverage.rows).toHaveLength(57);
		expect(
			coverage.rows.filter((row) => row.status === "supported"),
		).toHaveLength(15);
		expect(coverage.areas.map(({ lb, hours }) => [lb, hours])).toEqual(
			[1, 2, 3, 4].map((lb) => [lb, null]),
		);
		expect(
			STAGES.map(
				(stage) => LESSONS.filter((lesson) => lesson.stage === stage.id).length,
			),
		).toEqual([10, 30, 13, 10]);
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
				school_type: "gymnasium",
				grade: 12,
				subject: "deutsch",
				topic_code: `lb${stage}`,
				exam_relevant: true,
			});
			expect(binding && "track" in binding).toBe(false);
			expect(lesson.lehrplan.startsWith("D12 · ")).toBe(true);
			for (const prerequisite of atom.prerequisites) {
				const parent = cell.atoms.findIndex(
					(candidate) => candidate.id === prerequisite.atom_id,
				);
				expect(parent).toBeGreaterThanOrEqual(0);
				expect(parent).toBeLessThan(index);
			}
		}
		expect(coverage.neighbours.map(({ grade }) => grade)).toEqual([11]);
		expect(coverage.optional_lessons).toEqual([]);
	});

	it("records Thomas's approved mapping and ships exactly the twelve replaces", () => {
		expect(mapping).toMatchObject({
			schema: 1,
			status: "approved",
			approved: "2026-12-10",
			source_repository: "zam-os/zam",
			source_commit: "215ee0dc470436bc38286b52fad5e5f8630db8d4",
		});
		expect(mapping.source).toContain("Mapping-Freigabe erteilt");
		expect(mapping.sources.map((s) => s.tile_id).sort()).toEqual(
			legacyTiles.map((t) => t.tile_id).sort(),
		);
		// Every legacy item has exactly one row.
		expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual(
			[...legacyIds].sort(),
		);
		expect(new Set(mapping.rows.map((r) => r.de_by_id)).size).toBe(
			mapping.rows.length,
		);
		expect(mapping.rows.filter((r) => r.category === "A")).toHaveLength(6);
		expect(mapping.rows.filter((r) => r.category === "B")).toHaveLength(6);
		for (const row of mapping.rows) {
			if (row.category === "C") {
				expect(["keep-active", "propose-retire-after-approval"]).toContain(
					row.action,
				);
			} else {
				expect(row.action).toBe("replace");
				expect(slugs.has(row.academy_slug)).toBe(true);
			}
			expect(row.reason.length).toBeGreaterThan(80);
		}
		// Each approved successor slug exists exactly once in the cell.
		for (const slug of mapping.rows
			.filter((r) => r.category !== "C")
			.map((r) => r.academy_slug)) {
			expect(
				atoms.flatMap((a) => a.practice_items).filter((i) => i.slug === slug),
			).toHaveLength(1);
		}
		// The cell declares exactly the documented replaces, no retirements.
		expect(cell).not.toHaveProperty("retired_items");
		const declared = items.flatMap((i) =>
			(i.replaces ?? []).map((old) => [old, i.slug]),
		);
		expect(declared.map(([old]) => old).sort()).toEqual(
			mapping.rows
				.filter((r) => r.category !== "C")
				.map((r) => r.de_by_id)
				.sort(),
		);
		for (const [old, slug] of declared) {
			const row = mapping.rows.find((r) => r.de_by_id === old);
			expect(row?.academy_slug).toBe(slug);
		}
		for (const item of items) {
			expect(legacyIds).not.toContain(item.id);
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

			const atom = atoms.find(({ slug }) => slug === lesson.id);
			expect(atom?.practice_items).toHaveLength(2);
			if (!atom) throw new Error("Missing atom");
			const [fast, recall] = atom.practice_items;
			expect(fast.tier).toBe("tier1_fast");
			expect(plainText(fast.question)).toBe(lesson.quiz.question);
			expect(fast.concept).toBe(lesson.quiz.answer);
			expect(fast.concept.length).toBeLessThan(90);
			expect(fast.fast_check).toMatchObject({
				options: [lesson.quiz.answer, lesson.quiz.wrong[0]],
				correct_index: 0,
			});
			expect(recall.tier).toBe("tier2_synthesis");
			expect(plainText(recall.sample_solution).length).toBeGreaterThan(35);
			expect(recall.concept.length).toBeGreaterThan(0);
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(lessonLink(lesson.id));
				expect(parseTrainingDeepLink(new URL(item.source_link).hash)).toEqual({
					lessonId: lesson.id,
				});
				expect(plainText(item.question) + item.concept).not.toMatch(
					/<\/?\w|\*\*|\d\.\d/,
				);
			}
		},
	);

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
		for (const lesson of LESSONS)
			for (const id of lesson.sourceIds)
				expect(SOURCES.some((source) => source.id === id)).toBe(true);
		const material = LESSONS.map(renderMaterial).join("\n");
		expect(material).not.toContain("<audio");
		expect(
			material.match(/<summary>Text zum Vorlesen anzeigen<\/summary>/g),
		).toHaveLength(LISTENING_LESSONS.size);
		for (const id of LISTENING_LESSONS) expect(byId.has(id)).toBe(true);
	});
});
