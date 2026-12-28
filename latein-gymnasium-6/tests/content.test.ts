import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import {
	CORE_LESSONS,
	findLesson,
	LESSONS,
	SOURCES,
	STAGES,
} from "../src/curriculum";
import mainSource from "../src/main.ts?raw";
import {
	canAccept,
	canReview,
	checkPractice,
	normalise,
	practiceFeedback,
	quizFeedback,
	quizOptions,
} from "../src/practice";
import {
	freshProgress,
	isComplete,
	parseProgress,
	recordGoal,
	recordTask,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO } from "../src/studio/content";
import { fresco } from "../src/studio/fresco";
import { pictureHtml } from "../src/studio/scenes/picture";
import { SITES } from "../src/studio/sites";
import { TABLES } from "../src/studio/tables";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const items = cell.atoms.flatMap((atom) => atom.practice_items);

describe("Grade 6 Gymnasium Latin teaching contract", () => {
	it("has eight stages, 44 lessons, 132 workshop rounds and 132 ZAM cards", () => {
		expect(LESSONS).toHaveLength(44);
		expect(CORE_LESSONS).toHaveLength(44);
		expect(STAGES).toHaveLength(8);
		expect(Object.keys(SITES)).toHaveLength(8);
		expect(STUDIO).toHaveLength(44);
		for (const stage of STAGES)
			expect(
				LESSONS.filter((lesson) => lesson.stage === stage.id).length,
			).toBeGreaterThanOrEqual(5);
		expect(new Set(STAGES.map((stage) => stage.hue)).size).toBe(8);
		expect(STUDIO.flatMap((lesson) => lesson.rounds)).toHaveLength(132);
		expect(cell.atoms).toHaveLength(44);
		expect(items).toHaveLength(132);
		expect(
			LESSONS.filter((lesson) => lesson.recitation).map((lesson) => lesson.id),
		).toEqual([
			"l6-kontext-wortschatz",
			"l6-plinius-vesuvbriefe",
			"l6-ovid-bild-text-vergleich",
		]);
	});

	it.each(LESSONS)(
		"has substantial teaching, valid quiz and distinct tasks: $id",
		(lesson) => {
			expect(lesson.id).toMatch(/^l6-[a-z0-9-]+$/);
			expect(lesson.paragraphs).toHaveLength(2);
			expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(400);
			expect(lesson.material.length).toBeGreaterThan(80);
			expect(["la", "de"]).toContain(lesson.materialLanguage);
			expect(lesson.bindings.length).toBeGreaterThan(0);
			expect(new Set(lesson.bindings).size).toBe(lesson.bindings.length);
			expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
			expect(quizOptions(lesson)).toContain(lesson.quiz.answer);
			expect(lesson.quiz.explanation.length).toBeGreaterThan(15);
			for (const wrong of lesson.quiz.wrong) {
				expect(quizFeedback(lesson, wrong)).not.toContain(
					lesson.quiz.explanation,
				);
				expect(quizFeedback(lesson, wrong)).toContain("Prüfe");
			}
			expect(quizFeedback(lesson, lesson.quiz.answer)).toContain(
				lesson.quiz.explanation,
			);
			expect(lesson.practice).toHaveLength(2);
			for (const entry of lesson.practice) {
				expect(entry.answers.length).toBeGreaterThan(0);
				expect(entry.feedback.length).toBeGreaterThan(10);
				expect(practiceFeedback(entry, false)).not.toContain(entry.feedback);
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
				workshop: lesson.workshop,
			});
			expect(visible).not.toMatch(/\d\.\d/);
			expect(visible).not.toMatch(/\d\s-\s\d/);
		},
	);

	it("maps every competence and every lesson, with honest limits", () => {
		expect(coverage.rows).toHaveLength(52);
		expect(coverage.rows.map((row) => row.id)).toEqual(
			Array.from(
				{ length: 52 },
				(_, i) => `L6-${String(i + 1).padStart(2, "0")}`,
			),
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
					.map((row) => `L6 ${row.lb}`),
			);
			expect(new Set(lesson.bindings)).toEqual(lbs);
		}
		expect(coverage.neighbours.grade5.note).toContain("Latein 5");
		expect(coverage.neighbours.grade7.boundary).toContain("Deponentien");
		expect(coverage.optional_lessons).toEqual([]);
	});

	it("keeps Grade 7+ grammar and authors out of Grade 6 lessons", () => {
		const text = JSON.stringify([LESSONS, STUDIO, TABLES]);
		expect(text).not.toMatch(
			/Deponens|Deponentien|Ablativus absolutus|Abl\. abs\.|Gerundiv|Gerundium|\bPFA\b|Partizip Futur|tūtissimus|\baliquis\b|cursus honorum|\bHoraz\b|\bAugustus\b|Ödipus|Antigone|\bCaesar\b|\bCicero\b/,
		);
	});

	it("gives free-text fields the shared-account note and resets texts too", () => {
		expect(mainSource).toContain("Hast du dein eigenes Benutzerkonto");
		expect(mainSource).toContain("Wo bleibt mein Text?");
		expect(mainSource).toContain("Texte, Sterne und Fresken");
		expect(mainSource).toContain("Für Eltern und Lehrkräfte");
	});
});

describe("studio scenes, frescos and tables", () => {
	it("renders a clean SVG scene and fresco for every lesson", () => {
		for (const studio of STUDIO) {
			const lesson = findLesson(studio.id)!;
			const html = pictureHtml(studio.picture, studio.finalLook);
			expect(html, studio.id).toContain("<svg");
			expect(html, studio.id).not.toMatch(/NaN|undefined/);
			const card = fresco(lesson, studio);
			expect(card, studio.id).toContain('class="fresco"');
			expect(card, studio.id).toContain(studio.card[0]);
		}
	});

	it("exposes all 17 rule-driven grammar tables", () => {
		expect(Object.keys(TABLES)).toHaveLength(17);
	});
});

describe("answer handling, progress and routes", () => {
	it("strips Latin macrons and breves while keeping German umlauts distinct", () => {
		expect(normalise("cōnstantia")).toBe("constantia");
		expect(normalise(" Pompēiī ")).toBe("pompeii");
		expect(normalise("servātās")).toBe("servatas");
		expect(normalise("m\u0103nus")).toBe("manus");
		expect(normalise("fröhlich")).not.toBe(normalise("frohlich"));
		expect(normalise("üben")).not.toBe(normalise("uben"));
		expect(normalise("wertschätzende")).not.toBe(normalise("wertschatzende"));
		expect(normalise("won’t")).toBe("won't");
	});

	it("completes a lesson with workshop + required tasks (+ recitation if marked), never gated by bonus", () => {
		const progress = freshProgress();
		const id = "l6-plinius-vesuvbriefe";
		for (const g of [1, 2, 3]) recordGoal(progress, id, g);
		recordTask(progress, id, "1", "quiz");
		recordTask(progress, id, "1", "short-0");
		recordTask(progress, id, "1", "short-1");
		recordTask(progress, id, "1", "p3");
		expect(isComplete(progress, id)).toBe(false);
		progress.recitation[id] = { synthetic: true, partner: false };
		expect(isComplete(progress, id)).toBe(true);

		const plainId = "l6-wortfelder-familien";
		for (const g of [1, 2, 3]) recordGoal(progress, plainId, g);
		recordTask(progress, plainId, "1", "quiz");
		recordTask(progress, plainId, "1", "short-0");
		recordTask(progress, plainId, "1", "short-1");
		expect(isComplete(progress, plainId)).toBe(false);
		recordTask(progress, plainId, "1", "p3");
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
		expect(STORAGE_KEY).toBe("zam-academy:latein-gymnasium-6:v1");
		const progress = parseProgress(
			JSON.stringify({
				workshopDone: [
					"bad",
					"l6-kontext-wortschatz",
					"l6-kontext-wortschatz",
					"l5-aussprache-betonung",
				],
			}),
		);
		expect(progress.workshopDone).toEqual(["l6-kontext-wortschatz"]);
		expect(writingKey("l6-kontext-wortschatz", 1)).toBe(
			"l6-kontext-wortschatz:1",
		);
	});

	it("parses legacy &level= deep links and cleans query parameters", () => {
		for (const lesson of LESSONS)
			for (const level of [1, 2] as const)
				expect(
					parseTrainingDeepLink(`#lesson=${lesson.id}&level=${level}`),
				).toEqual({
					lessonId: lesson.id,
					level,
				});
		expect(
			trainingBaseUrl(
				"/latein-gymnasium-6/",
				"?lesson=l6-passiver-aci&level=1&keep=yes",
			),
		).toBe("/latein-gymnasium-6/?keep=yes");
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
		expect(mapping.neighbouring_grade_review.decision).toBe(
			"keep-with-latein-7",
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
		"links only to real lessons and the Grade 6 curriculum: $slug",
		(atom) => {
			const lesson = findLesson(atom.slug)!;
			expect(lesson).toBeDefined();
			expect(atom.source_link).toBe(lessonLink(lesson.id));
			expect(atom.practice_items).toHaveLength(3);
			expect(
				new Set(atom.practice_items.map((item) => item.question)).size,
			).toBe(3);
			const bindings = atom.curricula.filter(
				(entry) => entry.provider === "lehrplanplus-bayern",
			);
			expect(bindings.map((entry) => entry.topic_code)).toEqual(
				lesson.bindings.map((lb) => `lb${lb.replace("L6 ", "")}`),
			);
			for (const binding of bindings) {
				expect(binding).toMatchObject({
					school_type: "gymnasium",
					grade: 6,
					subject: "latein",
				});
				expect(binding).not.toHaveProperty("track");
			}
			for (const edge of atom.prerequisites) {
				expect(edge.atom_id).not.toBe(atom.id);
				expect(cell.atoms.some((other) => other.id === edge.atom_id)).toBe(
					true,
				);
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
					"fast_check" in item && item.fast_check
						? item.fast_check.options
						: [],
				]);
				expect(cardText).not.toMatch(/\d\.\d/);
				expect(cardText).not.toMatch(/\d\s-\s\d/);
				if ("fast_check" in item && item.fast_check) {
					expect(item.fast_check.options).toHaveLength(2);
					expect(item.fast_check.correct_index).toBe(0);
					expect(item.fast_check.options[0]).toBe(item.concept);
					expect(item.fast_check.options[1]).not.toBe(item.concept);
				} else
					expect((item as { sample_solution?: string }).sample_solution).toBe(
						item.concept,
					);
			}
		},
	);
});
