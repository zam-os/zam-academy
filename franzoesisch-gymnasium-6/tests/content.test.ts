import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import { findLesson, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { canAccept, canReview, normalise } from "../src/practice";
import {
	freshProgress,
	isComplete,
	parseProgress,
	recordGoal,
	recordTask,
	STORAGE_KEY,
	updateDraft,
	writingKey,
} from "../src/storage/progress";
import { solves } from "../src/studio/engine";
import { requiredTasks, taskRow } from "../src/studio/stars";
import { bigNumberWord, clockLabel, numberParts, ordinalWord } from "../src/studio/tools";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const items = cell.atoms.flatMap((a) => a.practice_items);

describe("Grade 6 first-language French teaching contract", () => {
	it("provides one complete path with eight stages and three cards per lesson", () => {
		expect(LESSONS).toHaveLength(28);
		expect(STAGES).toHaveLength(8);
		for (const stage of STAGES)
			expect(LESSONS.some((lesson) => lesson.stage === stage.id)).toBe(true);
		expect(cell.atoms).toHaveLength(28);
		expect(items).toHaveLength(84);
		expect(
			LESSONS.filter((lesson) => lesson.listening).map((lesson) => lesson.id),
		).toEqual(["f6-1-meteo", "f6-1-trajet", "f6-1-sons"]);
	});
	it.each(LESSONS)(
		"has substantial teaching, feedback and distinct tasks: $id",
		(l) => {
			expect(l.id).toMatch(/^f6-1-[a-z-]+$/);
			expect(l.paragraphs).toHaveLength(2);
			expect(l.paragraphs.join(" ").length).toBeGreaterThan(330);
			expect(l.material.length).toBeGreaterThan(90);
			expect(l.materialLanguage).toBe("fr");
			expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
			expect(l.quiz.explanation.length).toBeGreaterThan(15);
			expect(l.practice).toHaveLength(2);
			for (const p of l.practice) {
				expect(p.answers.length).toBeGreaterThan(0);
				expect(p.feedback.length).toBeGreaterThan(10);
			}
			const row = taskRow(l);
			expect(row).toHaveLength(6);
			const q0 = row[0];
			if (q0.kind !== "choice") throw new Error("expected choice quiz");
			expect(q0.answer.replace(/^~/, "")).toBe(l.quiz.answer);
			expect(solves(q0, q0.answer)).toBe(true);
			expect(solves(q0, q0.wrong[0])).toBe(false);
			expect(solves(row[1], l.practice[0].answers[0])).toBe(true);
			expect(solves(row[1], "wrong")).toBe(false);
			expect(solves(row[2], l.practice[1].answers[0])).toBe(true);
			expect(solves(row[2], "wrong")).toBe(false);
			expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
			for (const t of Object.values(l.tasks)) {
				expect(t.criteria).toHaveLength(3);
				expect(t.model.length).toBeGreaterThan(28);
				expect(t.prompt.length).toBeGreaterThan(28);
			}
			for (const id of l.sourceIds)
				expect(SOURCES.some((s) => s.id === id)).toBe(true);
			expect(JSON.stringify(l)).not.toMatch(
				/<script|<p>|<div>|\\\\\(|teacherVideo/,
			);
		},
	);
	it("maps each expectation and lesson, with honest limits", () => {
		expect(coverage.rows).toHaveLength(50);
		expect(new Set(coverage.rows.map((row) => row.id)).size).toBe(50);
		const mapped = new Set(coverage.rows.flatMap((row) => row.lessons));
		for (const lesson of LESSONS) expect(mapped.has(lesson.id)).toBe(true);
		for (const row of coverage.rows) {
			expect(["supported", "implemented"]).toContain(row.status);
			expect(row.evidence.length).toBeGreaterThan(30);
			expect(row.track).toBe("F1");
			for (const id of row.lessons) expect(findLesson(id)).toBeDefined();
		}
		for (const id of ["F1-01", "F1-06", "F1-13", "F1-25", "F1-35", "F1-48"])
			expect(coverage.rows.find((row) => row.id === id)?.status).toBe(
				"supported",
			);
	});
	it("teaches the first-language Grade 6 structures; the second-language lessons moved out", () => {
		const text = (id: string) => findLesson(id)!.paragraphs.join(" ");
		expect(text("f6-1-avoir-passe")).toContain("j’ai joué");
		expect(text("f6-1-etre-passe")).toContain("elles sont arrivées");
		expect(text("f6-1-objets-indirects")).toContain("Je vais leur parler");
		expect(text("f6-1-relatifs")).toContain("le parc où je joue");
		expect(text("f6-1-verbes-ir")).toContain("nous finissons");
		expect(text("f6-1-verbes-utiles")).toContain("nous mettons");
		expect(text("f6-1-nombres")).toContain("deux millions");
		expect(findLesson("f6-2-bonjour")).toBeUndefined();
	});
});

describe("interactive number and time models", () => {
	it("preserves the whole number throughout the slider range", () => {
		for (let n = 0; n <= 100; n++) {
			const parts = numberParts(n);
			expect(parts.reduce((a, b) => a + b, 0)).toBe(n);
			expect(parts.every(Number.isFinite)).toBe(true);
		}
		expect(numberParts(71)).toEqual([60, 11]);
		expect(numberParts(81)).toEqual([20, 20, 20, 20, 1]);
	});
	it("spells big numbers up to 2 000 000 and key ordinals cleanly", () => {
		expect(bigNumberWord(200)).toBe("deux cents");
		expect(bigNumberWord(201)).toBe("deux cent un");
		expect(bigNumberWord(2300)).toBe("deux mille trois cents");
		expect(bigNumberWord(2345)).toBe("deux mille trois cent quarante-cinq");
		expect(bigNumberWord(3000)).toBe("trois mille");
		expect(bigNumberWord(1_000_000)).toBe("un million");
		expect(bigNumberWord(2_000_000)).toBe("deux millions");
		expect(ordinalWord(1, true)).toBe("première");
		expect(ordinalWord(1, false)).toBe("premier");
		expect(ordinalWord(2)).toBe("deuxième");
		expect(ordinalWord(100)).toBe("centième");
		expect(ordinalWord(1000)).toBe("millième");
		expect(ordinalWord(2000)).toBe("deux-millième");
		expect(ordinalWord(1_000_000)).toBe("millionième");
	});
	it("has finite clock labels for all offered settings, including 21 heures", () => {
		for (let h = 0; h < 24; h++)
			for (const m of [0, 15, 30, 45])
				expect(clockLabel(h, m)).not.toMatch(/undefined|NaN/);
		expect(clockLabel(15, 30)).toBe("quinze heures trente");
		expect(clockLabel(21, 0)).toBe("vingt et une heures");
		expect(clockLabel(21, 15)).toBe("vingt et une heures quinze");
	});
});

describe("answer handling, progress and routes", () => {
	it("accepts typography without discarding meaningful accents", () => {
		expect(normalise(" D’ABORD. ")).toBe("d'abord");
		expect(normalise("e\u0301cole")).toBe("école");
		expect(normalise("Où est le vélo ?")).toBe("où est le vélo");
		expect(normalise("Où est le vélo?")).toBe("où est le vélo");
		const where = requiredTasks(findLesson("f6-1-relatifs")!)[2];
		expect(solves(where, "où")).toBe(true);
		expect(solves(where, "Où.")).toBe(true);
		expect(solves(where, "ou")).toBe(false);
	});
	it("completes a lesson via workshop + all four required tasks (never dependent on bonus)", () => {
		const p = freshProgress();
		const l = findLesson(p.activeLessonId)!;
		for (const g of [1, 2, 3]) recordGoal(p, l.id, g);
		expect(isComplete(p, l.id)).toBe(false);
		for (const t of requiredTasks(l)) recordTask(p, l.id, "1", t.id);
		expect(isComplete(p, l.id)).toBe(true);
		expect(canReview(" ".repeat(100))).toBe(false);
		expect(
			canAccept("Une réponse personnelle et complète.", [true, true, false]),
		).toBe(false);
		expect(
			canAccept("Une réponse personnelle et complète.", [true, true, true]),
		).toBe(true);
		updateDraft(p, l.id, 1, "À sept heures, je mange. Puis, je vais au collège.");
		expect(p.drafts[writingKey(l.id, 1)]).toContain("sept heures");
	});
	it("recovers corrupted state and isolates its storage key", () => {
		for (const raw of [null, "null", "[]", "42", "bad json"])
			expect(parseProgress(raw)).toEqual(freshProgress());
		expect(STORAGE_KEY).toBe("franzoesisch_gym6_academy_progress_v1");
		const p = parseProgress(
			JSON.stringify({
				workshopDone: ["bad", "f6-2-bonjour", "f6-1-routine", "f6-1-routine"],
			}),
		);
		expect(p.workshopDone).toEqual(["f6-1-routine"]);
	});
	it("opens legacy level links directly in the lesson and strips level from the URL", () => {
		for (const l of LESSONS)
			for (const level of [1, 2])
				expect(parseTrainingDeepLink(`#lesson=${l.id}&level=${level}`)).toEqual(
					{ lessonId: l.id },
				);
		expect(trainingBaseUrl("/app/", "?lesson=f6-2-mois&level=1&keep=yes")).toBe(
			"/app/?keep=yes",
		);
	});
});

describe("ZAM content and identifier contracts", () => {
	it("pins identifiers and keeps the approved mapping free of retirements", () => {
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(mapping.approved).toBe("2026-11-21");
		expect(mapping.rows).toHaveLength(4);
		expect(cell).not.toHaveProperty("retired_items");
		expect(
			cell.atoms.map((a) => ({
				id: a.id,
				slug: a.slug,
				lesson: a.source_link,
				items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug })),
			})),
		).toEqual(contract);
		const ids = [...cell.atoms, ...items].map((x) => x.id);
		expect(new Set(ids).size).toBe(112);
		for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
	});
	it.each(cell.atoms)(
		"links only to real lessons and grade 6 curriculum: $slug",
		(a) => {
			const l = findLesson(a.slug)!;
			expect(a.source_link).toBe(lessonLink(l.id));
			expect(a.practice_items).toHaveLength(3);
			expect(new Set(a.practice_items.map((i) => i.question)).size).toBe(3);
			for (const b of a.curricula.filter(
				(b) => b.provider === "lehrplanplus-bayern",
			)) {
				expect(b).toMatchObject({
					school_type: "gymnasium",
					grade: 6,
					subject: "franzoesisch",
				});
				expect(b.topic_code).toMatch(/^f1-lb/);
				expect(b).not.toHaveProperty("track");
			}
			for (const d of a.prerequisites)
				expect(cell.atoms.some((other) => other.id === d.atom_id)).toBe(true);
			for (const item of a.practice_items) {
				expect(item.source_link).toBe(lessonLink(l.id));
				expect(item.question.length).toBeGreaterThan(15);
				expect(item.concept.length).toBeGreaterThan(1);
				expect(item.question.trim()).toBe(item.question);
				if (item.fast_check) {
					expect(item.fast_check.options).toHaveLength(2);
					expect(item.fast_check.correct_index).toBe(0);
					expect(item.fast_check.options[0]).not.toBe(
						item.fast_check.options[1],
					);
				} else expect(item.sample_solution).toBeTruthy();
			}
		},
	);
});
