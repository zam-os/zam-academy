import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import publication from "../publication.json";
import sourceChecks from "../source-checks.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { LISTENING_LESSONS, renderMaterial } from "../src/material";
import {
	caseOptions,
	checkCases,
	canReview,
	quizOptions,
} from "../src/practice";
import { STORAGE_KEY } from "../src/storage/progress";
import type { Lesson } from "../src/types";
import {
	ZAM_CELL_ID,
	lessonLink,
	parseTrainingDeepLink,
} from "../src/zam/zam-link";
import legacy from "./fixtures/de-by-gymnasium-10-deutsch-expressionismus-episches-theater-brecht-kvt.json";
import legacy8 from "./fixtures/de-by-gymnasium-8-deutsch-eroerterung-drama-novelle-textanalyse-kvt.json";
import contract from "./fixtures/public-contract.json";

interface Item {
	id: string;
	slug: string;
	tier: string;
	question: string;
	concept: string;
	source_link: string;
	replaces?: string[];
	sample_solution?: string;
	fast_check?: { options: string[]; correct_index: number };
}
const items: Item[] = cell.atoms.flatMap((atom) => atom.practice_items);
const byId = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));
const legacyIds = [legacy, legacy8].flatMap((tile) =>
	tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
);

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

describe("Grade 10 Gymnasium package", () => {
	it("pins the public lesson and card identifiers and an independent storage namespace", () => {
		expect(LESSONS.map((lesson) => lesson.id)).toEqual(contract.lessons);
		expect(LESSONS).toHaveLength(55);
		expect(items).toHaveLength(110);
		const entries = [...cell.atoms, ...items];
		expect(new Set(entries.map((entry) => entry.id)).size).toBe(165);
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
		expect(STORAGE_KEY).toBe("deutsch_gym10_progress_v1");
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell.description).toContain("55 Lektionen und 110 Wiederholungsfragen");
	});

	it("maps each expectation bidirectionally and binds the MuG profile to its track", () => {
		expect(coverage.rows).toHaveLength(49);
		expect(
			coverage.rows.filter((row) => row.status === "supported"),
		).toHaveLength(14);
		expect(coverage.areas.map(({ lb, hours }) => [lb, hours])).toEqual(
			[1, 2, 3, 4, 5].map((lb) => [lb, null]),
		);
		expect(
			STAGES.map(
				(stage) => LESSONS.filter((lesson) => lesson.stage === stage.id).length,
			),
		).toEqual([9, 19, 14, 10, 3]);
		expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(
			new Set(byId.keys()),
		);
		for (const row of coverage.rows) {
			expect(row.lessons.length).toBeGreaterThan(0);
			expect(row.evidence.length).toBeGreaterThan(60);
			expect(["implemented", "supported"]).toContain(row.status);
			for (const id of row.lessons)
				expect(byId.get(id)?.bindings).toContain(row.section);
			expect("track" in row ? row.track : undefined).toBe(
				row.lb === 5 ? "MuG" : undefined,
			);
		}
		for (const [index, lesson] of LESSONS.entries()) {
			const atom = cell.atoms[index];
			expect(atom.slug).toBe(lesson.id);
			const binding = atom.curricula.find(
				(c) => c.provider === "lehrplanplus-bayern",
			);
			const stage = STAGES.findIndex((stage) => stage.id === lesson.stage) + 1;
			expect(binding).toMatchObject({
				school_type: "gymnasium",
				grade: 10,
				subject: "deutsch",
				topic_code: `lb${stage}`,
			});
			expect(binding && "track" in binding ? binding.track : undefined).toBe(
				stage === 5 ? "MuG" : undefined,
			);
			expect(lesson.tracks).toEqual(stage === 5 ? ["MuG"] : undefined);
			expect(lesson.lehrplan.startsWith("D10 · ")).toBe(true);
			for (const prerequisite of atom.prerequisites) {
				const parent = cell.atoms.findIndex(
					(candidate) => candidate.id === prerequisite.atom_id,
				);
				expect(parent).toBeGreaterThanOrEqual(0);
				expect(parent).toBeLessThan(index);
			}
		}
		expect(coverage.neighbours.map(({ grade }) => grade)).toEqual([9, 11]);
		expect(coverage.optional_lessons).toEqual([]);
	});

	it("transfers the approved Reihungsstil and Grade 8 novella histories and keeps the other legacy items active", () => {
		// Thomas approved the mapping on 2026-12-05, including the move of
		// Grade 8 J03; the cell declares exactly its two A replacements and no
		// retired_items.
		expect(mapping).toMatchObject({
			status: "approved",
			approved: "2026-12-05",
			source_repository: "zam-os/zam",
			source_commit: "d1fcaaa1a391c7945f55c7808a6e68bd382706df",
		});
		expect(mapping.sources).toEqual([
			expect.objectContaining({ tile_id: legacy.tile_id }),
			expect.objectContaining({ tile_id: legacy8.tile_id }),
		]);
		expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual(
			[...legacyIds].sort(),
		);
		expect(mapping.source).toContain("Approve mapping");
		expect(mapping.source).toContain("Yes, move J03");
		expect(mapping.rows.filter((row) => row.category === "A")).toHaveLength(2);
		expect(mapping.rows.filter((row) => row.category === "C")).toHaveLength(6);
		for (const row of mapping.rows) {
			expect(row.reason.length).toBeGreaterThan(80);
			expect([legacy.tile_id, legacy8.tile_id]).toContain(row.de_by_cell);
			if (row.category === "A") {
				expect(row.action).toBe("replace");
				expect(
					items.filter((item) => item.slug === row.academy_slug),
				).toHaveLength(1);
			} else {
				expect(row.action).toBe("keep-active");
				expect(row).not.toHaveProperty("academy_slug");
			}
		}
		expect(cell).not.toHaveProperty("retired_items");
		const replacing = items.filter((item) => item.replaces);
		expect(replacing.map((item) => [item.slug, item.replaces])).toEqual([
			["d10-novelle-rahmen-check", ["01K8G8H0000000000000000J03"]],
			["d10-lyrik-modern-check", ["01K8GAA0000000000000000J01"]],
		]);
		for (const item of items) expect(legacyIds).not.toContain(item.id);
		const successor = items.find(
			(item) => item.slug === "d10-lyrik-modern-check",
		);
		expect(successor?.concept).toBe("Reihungsstil");
		expect(
			items.find((item) => item.slug === "d10-novelle-rahmen-check")?.concept,
		).toContain("eine sich ereignete, unerhörte Begebenheit");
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

			const atom = cell.atoms.find(({ slug }) => slug === lesson.id);
			expect(atom?.practice_items).toHaveLength(
				2,
			);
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
					options: [lesson.quiz.answer, lesson.quiz.wrong[0]],
					correct_index: 0,
				},
			});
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
