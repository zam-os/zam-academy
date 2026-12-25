import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import mainSource from "../src/main.ts?raw";
import contract from "./fixtures/public-contract.json";
import {
	CORE_LESSONS,
	findLesson,
	LESSONS,
	SOURCES,
	STAGES,
} from "../src/curriculum";
import {
	canAccept,
	canReview,
	checkPractice,
	normalise,
} from "../src/practice";
import {
	freshProgress,
	isComplete,
	parseProgress,
	STORAGE_KEY,
	updateDraft,
	writingKey,
} from "../src/storage/progress";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";

const items = cell.atoms.flatMap((atom) => atom.practice_items);

describe("Grade 5 Gymnasium Latin teaching contract", () => {
	it("has eight stages, 44 lessons and 132 ZAM cards", () => {
		expect(LESSONS).toHaveLength(44);
		expect(CORE_LESSONS).toHaveLength(44);
		expect(STAGES).toHaveLength(8);
		for (const stage of STAGES)
			expect(
				LESSONS.filter((lesson) => lesson.stage === stage.id).length,
			).toBeGreaterThanOrEqual(5);
		expect(new Set(STAGES.map((stage) => stage.hue)).size).toBe(8);
		expect(cell.atoms).toHaveLength(44);
		expect(items).toHaveLength(132);
		expect(
			LESSONS.filter((lesson) => lesson.recitation).map((lesson) => lesson.id),
		).toEqual([
			"l5-aussprache-betonung",
			"l5-romulus-koenige-quellen",
			"l5-vortrag-stellungnahme",
		]);
	});

	it.each(LESSONS)(
		"has substantial teaching, valid quiz and distinct tasks: $id",
		(lesson) => {
			expect(lesson.id).toMatch(/^l5-[a-z0-9-]+$/);
			expect(lesson.paragraphs).toHaveLength(2);
			expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(400);
			expect(lesson.material.length).toBeGreaterThan(80);
			expect(["la", "de"]).toContain(lesson.materialLanguage);
			expect(lesson.bindings.length).toBeGreaterThan(0);
			expect(new Set(lesson.bindings).size).toBe(lesson.bindings.length);
			expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
			expect(lesson.quiz.explanation.length).toBeGreaterThan(15);
			expect(lesson.practice).toHaveLength(2);
			for (const entry of lesson.practice) {
				expect(entry.answers.length).toBeGreaterThan(0);
				expect(entry.feedback.length).toBeGreaterThan(10);
			}
			expect(
				checkPractice(
					lesson.practice,
					lesson.practice.map((entry) => entry.answers[0]),
				),
			).toEqual([true, true]);
			expect(checkPractice(lesson.practice, ["falsch", "falsch"])).toEqual([
				false,
				false,
			]);
			expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
			for (const task of Object.values(lesson.tasks)) {
				expect(task.criteria).toHaveLength(3);
				expect(task.model.length).toBeGreaterThan(35);
				expect(task.prompt.length).toBeGreaterThan(35);
			}
			for (const id of lesson.sourceIds)
				expect(SOURCES.some((source) => source.id === id)).toBe(true);
			expect(JSON.stringify(lesson)).not.toMatch(
				/<script|<p>|<div>|\\\\\(|teacherVideo/,
			);
			const visible = JSON.stringify({
				title: lesson.title,
				skill: lesson.skill,
				paragraphs: lesson.paragraphs,
				material: lesson.material,
				materialLabel: lesson.materialLabel,
				quiz: lesson.quiz,
				takeaway: lesson.takeaway,
				practice: lesson.practice,
				tasks: lesson.tasks,
			});
			expect(visible).not.toMatch(/\d\.\d/);
			expect(visible).not.toMatch(/\d\s-\s\d/);
		},
	);

	it("maps every competence and every lesson, with honest limits", () => {
		expect(coverage.rows).toHaveLength(53);
		expect(coverage.rows.map((row) => row.id)).toEqual(
			Array.from({ length: 53 }, (_, i) => `L5-${String(i + 1).padStart(2, "0")}`),
		);
		const mapped = new Set(coverage.rows.flatMap((row) => row.lessons));
		for (const lesson of LESSONS) expect(mapped.has(lesson.id)).toBe(true);
		for (const row of coverage.rows) {
			expect(["supported", "implemented"]).toContain(row.status);
			expect(row.evidence.length).toBeGreaterThan(40);
			for (const id of row.lessons) expect(findLesson(id)).toBeDefined();
		}
		for (const lesson of LESSONS) {
			const lbs = new Set(
				coverage.rows
					.filter((row) => row.lessons.includes(lesson.id))
					.map((row) => `L5 ${row.lb}`),
			);
			expect(new Set(lesson.bindings)).toEqual(lbs);
		}
		expect(coverage.neighbours.grade6.boundary).toContain("Passiv");
		expect(coverage.optional_lessons).toEqual([]);
	});

	it("keeps Grade 6+ grammar and topics out of Grade 5 lessons", () => {
		const text = JSON.stringify(LESSONS);
		expect(text).not.toMatch(
			/\b(Passiv|Konjunktiv|Partizip(?:ien)?|PPP|PPA|Participium Coniunctum|Pompeji|Vesuv|Hannibal|Ovid|Plinius)\b/,
		);
	});

	it("gives the free-text field the small shared-account note and resets texts too", () => {
		expect(mainSource).toContain("Hast du dein eigenes Benutzerkonto");
		expect(mainSource).toContain("Wo bleibt mein Text?");
		expect(mainSource).toContain("Deine Texte, Sterne und Mosaiken");
		expect(mainSource).toContain("Für Eltern und Lehrkräfte");
	});
});

describe("answer handling, progress and routes", () => {
	it("strips Latin macrons and breves while keeping German umlauts distinct", () => {
		expect(normalise("amīcus")).toBe("amicus");
		expect(normalise(" Rōma ")).toBe("roma");
		expect(normalise("mīlitēs")).toBe("milites");
		expect(normalise("m\u0103nus")).toBe("manus");
		expect(normalise("fröhlich")).not.toBe(normalise("frohlich"));
		expect(normalise("üben")).not.toBe(normalise("uben"));
		expect(normalise("wertschätzende")).not.toBe(normalise("wertschatzende"));
		expect(normalise("won’t")).toBe("won't");
	});

	it("requires workshop, checks, recitation when marked, and a real self-assessed draft", () => {
		const progress = freshProgress();
		const id = "l5-vortrag-stellungnahme";
		progress.quizDone.push(id);
		progress.practiceDone.push(id);
		progress.workshopDone.push(id);
		updateDraft(
			progress,
			id,
			1,
			"Der Frieden ist das Beste, was die Natur den Menschen gegeben hat.",
		);
		progress.writingDone.push(writingKey(id, 1));
		expect(isComplete(progress, id)).toBe(false);
		progress.recitation[id] = { synthetic: true, partner: false };
		expect(isComplete(progress, id)).toBe(true);
		updateDraft(progress, id, 1, "Neuer eigener Entwurf für die Stellungnahme.");
		expect(isComplete(progress, id)).toBe(false);

		const plainId = "l5-grundwortschatz-lernen";
		progress.quizDone.push(plainId);
		progress.practiceDone.push(plainId);
		progress.workshopDone.push(plainId);
		updateDraft(
			progress,
			plainId,
			1,
			"Ich merke mir zu jedem Substantiv den Nominativ, Genitiv und das Genus.",
		);
		progress.writingDone.push(writingKey(plainId, 1));
		expect(isComplete(progress, plainId)).toBe(true);

		expect(canReview(" ".repeat(100))).toBe(false);
		expect(
			canAccept("Eine eigene vollständige Antwort.", [true, true, false]),
		).toBe(false);
		expect(
			canAccept("Eine eigene vollständige Antwort.", [true, true, true]),
		).toBe(true);
	});

	it("recovers corrupted state and isolates its storage key", () => {
		for (const raw of [null, "null", "[]", "42", "bad json"])
			expect(parseProgress(raw)).toEqual(freshProgress());
		expect(STORAGE_KEY).toBe("zam-academy:latein-gymnasium-5:v1");
		const progress = parseProgress(
			JSON.stringify({
				workshopDone: ["bad", "l5-aussprache-betonung", "l5-aussprache-betonung", "l6-passiv"],
			}),
		);
		expect(progress.workshopDone).toEqual(["l5-aussprache-betonung"]);
	});

	it("keeps both task levels and all lesson deep links valid", () => {
		for (const lesson of LESSONS)
			for (const level of [1, 2] as const)
				expect(
					parseTrainingDeepLink(`#lesson=${lesson.id}&level=${level}`),
				).toEqual({
					lessonId: lesson.id,
					level,
				});
		expect(
			trainingBaseUrl("/latein-gymnasium-5/", "?lesson=l5-aci&level=1&keep=yes"),
		).toBe("/latein-gymnasium-5/?keep=yes");
	});
});

describe("ZAM content and proposal-only neighbouring inventory", () => {
	it("pins ULIDs and keeps proposal-only status without replaces or retired_items", () => {
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(mapping.status).toBe("proposal-only");
		expect(mapping.approved).toBeNull();
		expect(mapping.rows).toEqual([]);
		expect(mapping.neighbouring_grade_review.cell_id).toBe(
			"de-by:gymnasium-7-latein-aci-partizipialkonstruktionen-deklinationen",
		);
		expect(JSON.stringify(cell)).not.toMatch(/"replaces"|"retired_items"/);
		expect(
			cell.atoms.map((atom) => ({
				id: atom.id,
				slug: atom.slug,
				lesson: atom.source_link,
				items: atom.practice_items.map((item) => ({
					id: item.id,
					slug: item.slug,
				})),
			})),
		).toEqual(contract);
		const ids = [...cell.atoms, ...items].map((entry) => entry.id);
		expect(new Set(ids).size).toBe(176);
		for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
	});

	it.each(cell.atoms)(
		"links only to real lessons and the Grade 5 curriculum: $slug",
		(atom) => {
			const lesson = findLesson(atom.slug)!;
			expect(lesson).toBeDefined();
			expect(atom.source_link).toBe(lessonLink(lesson.id));
			expect(atom.practice_items).toHaveLength(3);
			expect(new Set(atom.practice_items.map((item) => item.question)).size).toBe(3);
			const bindings = atom.curricula.filter(
				(entry) => entry.provider === "lehrplanplus-bayern",
			);
			expect(bindings.map((entry) => entry.topic_code)).toEqual(
				lesson.bindings.map((lb) => `lb${lb.replace("L5 ", "")}`),
			);
			for (const binding of bindings) {
				expect(binding).toMatchObject({
					school_type: "gymnasium",
					grade: 5,
					subject: "latein",
				});
				expect(binding).not.toHaveProperty("track");
			}
			for (const edge of atom.prerequisites) {
				expect(edge.atom_id).not.toBe(atom.id);
				expect(cell.atoms.some((other) => other.id === edge.atom_id)).toBe(true);
			}
			for (const item of atom.practice_items) {
				expect(item.source_link).toBe(lessonLink(lesson.id));
				expect(item.question.length).toBeGreaterThan(15);
				expect(item.concept.length).toBeGreaterThan(2);
				expect(item.question).not.toMatch(/\s\?$/);
				const cardText = JSON.stringify([
					atom.title,
					item.question,
					item.concept,
					"sample_solution" in item ? item.sample_solution : "",
					"fast_check" in item && item.fast_check ? item.fast_check.options : [],
				]);
				expect(cardText).not.toMatch(/\d\.\d/);
				expect(cardText).not.toMatch(/\d\s-\s\d/);
				if ("fast_check" in item && item.fast_check) {
					expect(item.fast_check.options).toHaveLength(2);
					expect(item.fast_check.correct_index).toBe(0);
					expect(item.fast_check.options[0]).toBe(item.concept);
					expect(item.fast_check.options[1]).not.toBe(item.concept);
				} else expect((item as { sample_solution?: string }).sample_solution).toBe(item.concept);
			}
		},
	);
});
