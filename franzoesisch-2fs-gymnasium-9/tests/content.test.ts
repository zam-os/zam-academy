import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import legacy from "./fixtures/de-by-gymnasium-9-franzoesisch-subjonctif-conditionnel-hypothesensaetze-kvt.json";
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
	practiceFeedback,
	quizFeedback,
	quizOptions,
} from "../src/practice";
import {
	freshProgress,
	isComplete,
	parseProgress,
	updateDraft,
	writingKey,
	STORAGE_KEY,
} from "../src/storage/progress";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";
import { clockLabel, numberParts, workshopGoals } from "../src/workshop";
const items = cell.atoms.flatMap((a) => a.practice_items);

describe("Grade 9 second-language French teaching contract", () => {
	it("has six stages of four lessons, three goals and three cards per lesson", () => {
		expect(LESSONS).toHaveLength(24);
		expect(CORE_LESSONS).toHaveLength(24);
		expect(
			STAGES.map((s) => LESSONS.filter((l) => l.stage === s.id).length),
		).toEqual(Array(6).fill(4));
		expect(cell.atoms).toHaveLength(24);
		expect(items).toHaveLength(72);
		expect(LESSONS.filter((l) => l.listening).map((l) => l.id)).toEqual([
			"f9-film-vlog",
			"f9-sprachmittlung-presse",
			"f9-texte-creer-interview",
		]);
	});
	it.each(LESSONS)(
		"has substantial teaching, feedback and distinct tasks: $id",
		(l) => {
			expect(l.id).toMatch(/^f9-[a-z0-9-]+$/);
			expect(l.paragraphs).toHaveLength(2);
			expect(l.paragraphs.join(" ").length).toBeGreaterThan(400);
			expect(l.material.length).toBeGreaterThan(95);
			expect(l.materialLanguage).toBe("fr");
			expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
			expect(quizOptions(l)).toContain(l.quiz.answer);
			expect(l.quiz.explanation.length).toBeGreaterThan(15);
			for (const wrong of l.quiz.wrong) {
				expect(quizFeedback(l, wrong)).not.toContain(l.quiz.explanation);
				expect(quizFeedback(l, wrong)).toContain("Prüfe");
			}
			expect(quizFeedback(l, l.quiz.answer)).toContain(l.quiz.explanation);
			expect(l.practice).toHaveLength(2);
			for (const p of l.practice) {
				expect(p.answers.length).toBeGreaterThan(0);
				expect(p.feedback.length).toBeGreaterThan(10);
				expect(practiceFeedback(p, false)).not.toContain(p.feedback);
			}
			expect(
				checkPractice(
					l.practice,
					l.practice.map((p) => p.answers[0]),
				),
			).toEqual([true, true]);
			expect(checkPractice(l.practice, ["wrong", "wrong"])).toEqual([
				false,
				false,
			]);
			expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
			for (const t of Object.values(l.tasks)) {
				expect(t.criteria).toHaveLength(3);
				expect(t.model.length).toBeGreaterThan(35);
				expect(t.prompt.length).toBeGreaterThan(35);
			}
			for (const id of l.sourceIds)
				expect(SOURCES.some((s) => s.id === id)).toBe(true);
			expect(JSON.stringify(l)).not.toMatch(
				/<script|<p>|<div>|\\\\\(|teacherVideo/,
			);
		},
	);
	it.each(LESSONS)(
		"proves every visual goal reachable and none true initially: $id",
		(l) => {
			expect(l.workshop.goals).toHaveLength(3);
			expect(workshopGoals(l.workshop, [])).toEqual([false, false, false]);
			expect(
				workshopGoals(
					l.workshop,
					l.workshop.goals.map((g) => g.answer),
				),
			).toEqual([true, true, true]);
			l.workshop.goals.forEach((g, i) => {
				expect(new Set(g.options).size).toBe(3);
				expect(g.options).toContain(g.answer);
				const answers = Array(3).fill("");
				answers[i] = g.answer;
				expect(workshopGoals(l.workshop, answers).filter(Boolean)).toHaveLength(
					1,
				);
				for (const wrong of g.options.filter((v) => v !== g.answer)) {
					answers[i] = wrong;
					expect(
						workshopGoals(l.workshop, answers).filter(Boolean),
					).toHaveLength(0);
				}
			});
		},
	);
	it("maps every competence and every lesson, with honest limits", () => {
		expect(coverage.rows).toHaveLength(48);
		expect(new Set(coverage.rows.map((r) => r.id)).size).toBe(48);
		const mapped = new Set(coverage.rows.flatMap((r) => r.lessons));
		for (const l of LESSONS) expect(mapped.has(l.id)).toBe(true);
		for (const r of coverage.rows) {
			expect(["supported", "implemented"]).toContain(r.status);
			expect(r.evidence.length).toBeGreaterThan(40);
			for (const id of r.lessons) expect(findLesson(id)).toBeDefined();
		}
		for (const id of ["F9-01","F9-04","F9-05","F9-06","F9-07","F9-08","F9-15","F9-28","F9-29","F9-30","F9-33","F9-39","F9-40","F9-42","F9-44"])
			expect(coverage.rows.find((r) => r.id === id)?.status).toBe("supported");
		expect(coverage.neighbour.boundary).toContain("subjonctif");
	});
	it("retains the detailed grade 9 targets", () => {
		const text = (id: string) => findLesson(id)!.paragraphs.join(" ");
		expect(text("f9-futur-simple")).toContain("je parlerai");
		expect(text("f9-futur-irreguliers")).toContain("je recevrai");
		expect(text("f9-si-types")).toContain("Si j'avais su");
		expect(text("f9-conditionnel-present")).toContain("je voudrais");
		expect(text("f9-pronom-y")).toContain("j'y vais");
		expect(text("f9-pronom-en")).toContain("j'en veux");
		expect(text("f9-indefinis")).toContain("chaque");
		expect(text("f9-suisse-francais")).toContain("septante");
		expect(text("f9-versailles-sonnenkoenig")).toContain("Louis XIV");
		expect(text("f9-amitie-22-janvier")).toContain("22. Januar");
		expect(
			LESSONS.some((l) => /subjonctif|passé simple/.test(l.title)),
		).toBe(false);
	});
});
describe("review fixes: cards, texts and workshops", () => {
	it("rejects filler apply questions and fragment sample solutions", () => {
		for (const item of items.filter((i) => i.tier === "tier2_synthesis")) {
			expect(item.question).not.toMatch(/Wie wendest du die Regel aus/);
			expect(item.sample_solution).not.toMatch(/Die geübte Zielform|die Zielform dieser Lektion/);
			expect(item.sample_solution!.trim().split(/\s+/).length).toBeGreaterThan(1);
			expect(item.sample_solution!.length).toBeGreaterThan(8);
		}
	});
	it("has no duplicate tier2 stems and bans the generic Kernregel stem", () => {
		const tier2 = items.filter((i) => i.tier === "tier2_synthesis");
		expect(tier2).toHaveLength(48);
		expect(new Set(tier2.map((i) => i.question)).size).toBe(48);
		for (const item of tier2) {
			expect(item.question).not.toContain(
				"Was ist die Kernregel dieser Lektion in einem Satz?",
			);
			expect(item.question).not.toMatch(/Kernregel dieser Lektion/);
		}
		for (const item of items) {
			const distractors = (
				item as { choice_distractors?: { reason: string }[] }
			).choice_distractors;
			if (!distractors) continue;
			expect(distractors).toHaveLength(2);
			for (const d of distractors)
				expect(d.reason.length).toBeGreaterThan(3);
		}
	});
	it("gives every tier2 card a complete retrievable answer", () => {
		for (const item of items.filter((i) => i.tier === "tier2_synthesis")) {
			expect(item.sample_solution).toBe(item.concept);
			expect(item.sample_solution!.trim()).toMatch(/[.?]$/);
			expect(item.sample_solution).not.toMatch(
				/^Mit (enfin|d'abord)\.$|^Das conditionnel/,
			);
		}
	});
	it("pins the fixed workshop options so every option fits its gap", () => {
		const goals = (id: string) => findLesson(id)!.workshop.goals;
		expect(goals("f9-si-types")[0].options).toEqual([
			"viens",
			"venais",
			"viendras",
		]);
		expect(goals("f9-si-types")[1].options).toEqual([
			"avais",
			"ai",
			"aurais",
		]);
		expect(goals("f9-kurzpraesentation")[0].options).toEqual([
			"présenter",
			"présentez",
			"présenterai",
		]);
		expect(goals("f9-kurzpraesentation")[1].options).toEqual([
			"questions",
			"réponses",
			"projets",
		]);
		expect(goals("f9-amitie-22-janvier")[0].options).toEqual([
			"janvier",
			"février",
			"juillet",
		]);
		expect(goals("f9-amitie-22-janvier")[1].options).toEqual([
			"échanges",
			"voyages",
			"rencontres",
		]);
		expect(goals("f9-film-vlog")[0].options).toEqual([
			"cathédrale",
			"tour",
			"place",
		]);
		expect(goals("f9-film-vlog")[1].options).toEqual([
			"impressionner",
			"filmer",
			"montrer",
		]);
		for (const l of LESSONS)
			for (const g of l.workshop.goals.slice(0, 2)) {
				expect(new Set(g.options).size).toBe(3);
				for (const opt of g.options)
					expect(opt).not.toMatch(
						/das conditionnel|das futur simple|ganze ausformulierte|nur Bilder|nur auf die/,
					);
			}
	});
	it("has a unique second paragraph per lesson with no template shell", () => {
		const p2 = LESSONS.map((l) => l.paragraphs[1]);
		expect(new Set(p2).size).toBe(24);
		for (const l of LESSONS)
			expect(l.paragraphs.join(" ")).not.toContain(
				"So wird aus einer Regel eine Aussage, die wirklich von dir stammt",
			);
	});
	it("has no duplicate option sets within a workshop and none reached at start", () => {
		for (const l of LESSONS) {
			const sets = l.workshop.goals.map((g) => [...g.options].sort().join("|"));
			expect(new Set(sets).size).toBe(3);
			expect(workshopGoals(l.workshop, ["", "", ""])).toEqual([
				false,
				false,
				false,
			]);
			expect(
				workshopGoals(
					l.workshop,
					l.workshop.goals.map((g) => g.answer),
				),
			).toEqual([true, true, true]);
		}
	});
	it("teaches tout, the Élysée treaty and advice without si", () => {
		const text = (id: string) => findLesson(id)!.paragraphs.join(" ");
		expect(text("f9-indefinis")).toContain("tout");
		expect(text("f9-amitie-22-janvier")).toContain("1963");
		expect(text("f9-amitie-22-janvier")).toContain("Élysée-Vertrag");
		// No learner-facing string anywhere (paragraphs, material, practice,
		// tasks, workshops, cell) may teach si + présent with a conditionnel
		// main clause; advice is taught without si, si follows types I-III.
		const siAdvice = /\bsi tu\b[^.!?]*\b(devrais|pourrais)\b/i;
		expect(JSON.stringify(LESSONS)).not.toMatch(siAdvice);
		expect(JSON.stringify(cell)).not.toMatch(siAdvice);
		expect(text("f9-lecture-jeunesse")).toContain("suspense");
		expect(text("f9-lecture-jeunesse")).toContain("[sys.pɑ̃s]");
		expect(text("f9-film-vlog")).toContain("Lautschrift");
	});
	it("maps every legacy snapshot id exactly once, snapshot-driven", () => {
		const oldIds = legacy.atoms.flatMap((a) =>
			a.practice_items.map((i) => i.id),
		);
		expect(oldIds).toEqual([
			"01K8G9M0000000000000000J01",
			"01K8G9M0000000000000000J02",
			"01K8G9M0000000000000000J03",
			"01K8G9M0000000000000000J04",
		]);
		// SHA-256 over the LF bytes of this byte-exact snapshot is pinned in
		// replaces-de-by.json sources (05c52885…, verified against zam-os/zam).
		expect(mapping.sources[0].sha256).toBe(
			"05c52885b0486b2d87e6ceb679591bffe3d96511a5d65ef14375cf15a9f19fd2",
		);
		for (const id of oldIds)
			expect(mapping.rows.filter((r) => r.de_by_id === id)).toHaveLength(1);
		// Approved by Thomas on 2026-12-02: 1 A transfer, 3 C keep-active.
		expect(mapping.approved).toBe("2026-12-02");
		expect(mapping.status).toBe("approved");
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
	it("has finite clock labels for all offered settings, including 21 heures", () => {
		for (let h = 0; h < 24; h++)
			for (const m of [0, 15, 30, 45])
				expect(clockLabel(h, m)).not.toMatch(/undefined|NaN/);
		expect(clockLabel(15, 30)).toBe("quinze heures trente");
		expect(clockLabel(21, 0)).toBe("vingt et une heures");
	});
});
describe("answer handling, progress and routes", () => {
	it("accepts typography without discarding meaningful accents", () => {
		expect(normalise(" D’ABORD. ")).toBe("d'abord");
		expect(normalise("e\u0301cole")).toBe("école");
		const l = findLesson("f9-futur-simple")!;
		expect(checkPractice(l.practice, l.practice.map((p) => p.answers[0]))).toEqual([true, true]);
		expect(checkPractice(l.practice, ["wrong", "wrong"])).toEqual([false, false]);
		expect(checkPractice(l.practice, ["a"])).toEqual([false, false]);
	});
	it("requires workshop, checks and a real self-assessed draft", () => {
		const p = freshProgress(),
			id = p.activeLessonId;
		p.quizDone.push(id);
		p.practiceDone.push(id);
		updateDraft(p, id, 1, "Demain, nous visiterons Strasbourg et je prendrai des photos.");
		p.writingDone.push(writingKey(id, 1));
		expect(isComplete(p, id)).toBe(false);
		p.workshopDone.push(id);
		expect(isComplete(p, id)).toBe(true);
		updateDraft(p, id, 1, "Demain, je visiterai la Suisse et je prendrai le train.");
		expect(isComplete(p, id)).toBe(false);
		expect(canReview(" ".repeat(100))).toBe(false);
		expect(
			canAccept("Une réponse personnelle et complète sur mon avenir.", [true, true, false]),
		).toBe(false);
		expect(
			canAccept("Une réponse personnelle et complète sur mon avenir.", [true, true, true]),
		).toBe(true);
	});
	it("recovers corrupted state and isolates its storage key", () => {
		for (const raw of [null, "null", "[]", "42", "bad json"])
			expect(parseProgress(raw)).toEqual(freshProgress());
		expect(STORAGE_KEY).toBe("franzoesisch_2fs_gym9_academy_progress_v1");
		const p = parseProgress(
			JSON.stringify({ workshopDone: ["bad", "f9-futur-simple", "f9-futur-simple"] }),
		);
		expect(p.workshopDone).toEqual(["f9-futur-simple"]);
	});
	it("keeps both task levels and all lesson deep links valid", () => {
		for (const l of LESSONS)
			for (const level of [1, 2])
				expect(parseTrainingDeepLink(`#lesson=${l.id}&level=${level}`)).toEqual(
					{ lessonId: l.id, level },
				);
		expect(trainingBaseUrl("/app/", "?lesson=f9-mois&level=1&keep=yes")).toBe(
			"/app/?keep=yes",
		);
	});
});
describe("ZAM content and identifier contracts", () => {
	it("pins identifiers and the one approved history transfer", () => {
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(mapping.approved).toBe("2026-12-02");
		expect(mapping.rows).toHaveLength(4);
		expect(mapping.status).toBe("approved");
		const transfers = mapping.rows.filter((r) => r.action === "replace");
		expect(transfers).toHaveLength(1);
		expect(transfers[0].de_by_id).toBe("01K8G9M0000000000000000J03");
		expect(transfers[0].academy_slug).toBe("f9-si-types-check");
		for (const row of mapping.rows.filter((r) => r.action !== "replace"))
			expect(row.action).toBe("keep-active");
		expect(JSON.stringify(cell)).not.toMatch(/"retired_items"/);
		const successor = items.find((i) => i.slug === "f9-si-types-check")!;
		expect(
			(successor as { replaces?: string[] }).replaces,
		).toEqual(["01K8G9M0000000000000000J03"]);
		expect(
			cell.atoms.map((a) => ({
				id: a.id,
				slug: a.slug,
				lesson: a.source_link,
				items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug })),
			})),
		).toEqual(contract);
		const ids = [...cell.atoms, ...items].map((x) => x.id);
		expect(new Set(ids).size).toBe(96);
		for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
	});
	it.each(cell.atoms)(
		"links only to real lessons and grade 9 curriculum: $slug",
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
					grade: 9,
					subject: "franzoesisch",
				});
				expect(b).not.toHaveProperty("track");
			}
			for (const d of a.prerequisites)
				expect(cell.atoms.some((other) => other.id === d.atom_id)).toBe(true);
			for (const item of a.practice_items) {
				expect(item.source_link).toBe(lessonLink(l.id));
				expect(item.question.length).toBeGreaterThan(15);
				expect(item.concept.length).toBeGreaterThan(3);
				expect(item.question).not.toMatch(/\s\?$/);
				if (item.fast_check) {
					expect(item.fast_check.options).toHaveLength(2);
					expect(item.fast_check.correct_index).toBe(0);
					expect(item.fast_check.options[0]).toBe(item.concept);
				} else expect(item.sample_solution).toBe(item.concept);
			}
		},
	);
});
