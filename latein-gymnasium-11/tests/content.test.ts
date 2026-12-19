import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import sourceChecks from "../source-checks.json";
import { findLesson, LESSONS, STAGES, SOURCES } from "../src/curriculum";
import { checkPractice, esc, normalise, practiceFeedback, quizFeedback, quizOptions } from "../src/practice";
import { renderWorkshop, workshopGoals } from "../src/workshop";
import { renderDiagram } from "../src/diagrams";
import { lessonLink, parseTrainingDeepLink, trainingBaseUrl } from "../src/zam/zam-link";
import lessonIds from "./fixtures/lesson-ids.json";

/** Everything a learner reads in a lesson: German conventions, never a decimal point or an ASCII minus between digits. */
function learnerTexts(lesson: (typeof LESSONS)[number]): string[] {
	return [
		...lesson.paragraphs,
		lesson.takeaway,
		lesson.materialLabel,
		lesson.quiz.question,
		lesson.quiz.explanation,
		lesson.quiz.hint,
		...lesson.practice.flatMap((item) => [item.prompt, item.feedback, item.hint]),
		...Object.values(lesson.tasks).flatMap((task) => [task.prompt, task.model, ...task.criteria]),
		...lesson.workshop.goals.flatMap((goal) => [goal.label, goal.explanation]),
		...lesson.diagram.parts.map((part) => part.detail),
		lesson.diagram.title,
		lesson.diagram.caption,
		lesson.title,
		lesson.skill,
	];
}

describe("curriculum and navigation", () => {
	it("pins the lesson routes in teaching order", () => {
		expect(LESSONS.map(({ id }) => id)).toEqual(lessonIds);
		expect(new Set(lessonIds).size).toBe(41);
		expect(STAGES).toHaveLength(6);
		for (const id of lessonIds) {
			expect(findLesson(id)?.id).toBe(id);
			expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash).lessonId).toBe(id);
		}
		expect(findLesson("l11-nicht-vorhanden")).toBeUndefined();
		expect(parseTrainingDeepLink("#lesson=../../test&level=9")).toEqual({});
		expect(parseTrainingDeepLink("#level=2", "?lesson=l11-ovid-hexameter")).toEqual({ level: 2, lessonId: "l11-ovid-hexameter" });
		expect(trainingBaseUrl("/latein-gymnasium-11/", "?lesson=l11-ovid-hexameter&level=2&ref=atlas")).toBe("/latein-gymnasium-11/?ref=atlas");
	});

	it("links every official competency and lesson in both directions", () => {
		expect(coverage.rows).toHaveLength(54);
		expect(new Set(coverage.rows.map(({ lb }) => lb))).toEqual(new Set(["1.1", "1.2", "1.3", "2.1", "2.2", "3"]));
		expect(coverage.rows.filter(({ status }) => status === "supported").map(({ id }) => id)).toEqual(["L11-08", "L11-19", "L11-53", "L11-54"]);
		expect(coverage.checked).toBe("2026-12-06");
		for (const row of coverage.rows) {
			expect(row.lessons.length).toBeGreaterThan(0);
			expect(row.evidence.length).toBeGreaterThan(10);
			for (const id of row.lessons) expect(findLesson(id)?.bindings).toContain(row.id);
		}
		for (const lesson of LESSONS) {
			expect(lesson.bindings.length).toBeGreaterThan(0);
			expect(lesson.bindings).toEqual(coverage.rows.filter((row) => row.lessons.includes(lesson.id)).map(({ id }) => id));
			expect(STAGES.some(({ id }) => id === lesson.stage)).toBe(true);
			expect(lesson.sourceIds).toContain("lp");
			expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
		}
	});

	it("uses one accent per stage and the expected stage order", () => {
		expect(new Set(STAGES.map(({ hue }) => hue)).size).toBe(6);
		expect(STAGES.map(({ id }) => id)).toEqual(["politik", "mythos", "denken", "woerter", "satz", "methode"]);
	});
});

describe.each(LESSONS)("$id", (lesson) => {
	it("offers an original passage and distinct tasks with model comparisons at both levels", () => {
		expect(lesson.materialLabel).toBeTruthy();
		expect(lesson.materialLanguage).toBe("la");
		expect(lesson.material.length).toBeGreaterThan(20);
		expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(2);
		expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
		for (const task of Object.values(lesson.tasks)) {
			expect(task.model.length).toBeGreaterThan(20);
			expect(new Set(task.criteria).size).toBe(3);
		}
	});

	it("writes German learner text with the conventions of the package", () => {
		for (const text of learnerTexts(lesson)) {
			expect(text).not.toMatch(/\d\.\d/);
			expect(text).not.toMatch(/\d-\d/);
			expect(text.trim()).toBe(text);
			expect(text).not.toMatch(/\s{2,}/);
		}
	});

	it("accepts the stated variations and gives a correction after each check", () => {
		const options = quizOptions(lesson);
		expect(new Set(options).size).toBe(3);
		expect(quizFeedback(lesson, lesson.quiz.answer)).toContain(lesson.quiz.explanation);
		expect(lesson.quiz.hint).toBeTruthy();
		expect(quizFeedback(lesson, lesson.quiz.wrong[0])).toBe(lesson.quiz.hint);
		expect(lesson.practice).toHaveLength(2);
		lesson.practice.forEach((practice, index) => {
			for (const answer of practice.answers) {
				const answers = lesson.practice.map(({ answers }) => answers[0]);
				answers[index] = ` ${answer.toUpperCase()}. `;
				expect(checkPractice(lesson.practice, answers)).toEqual([true, true]);
			}
			expect(practice.feedback).toBeTruthy();
			expect(practice.hint).toBeTruthy();
			expect(practiceFeedback(practice, false)).toBe(practice.hint);
			expect(practiceFeedback(practice, true)).toBe(practice.feedback);
		});
		expect(checkPractice(lesson.practice, ["", ""])).toEqual([false, false]);
		expect(normalise("Ōmnĭa mūtantur")).toBe("omnia mutantur");
	});

	it("has three accessible diagram controls, an inline SVG diagram and independently reachable workshop goals", () => {
		expect(new Set(lesson.diagram.parts.map(({ id }) => id)).size).toBe(3);
		const html = renderDiagram(lesson);
		expect(html).toContain('class="diagram-svg"');
		expect((html.match(/aria-pressed="false"/g) ?? [])).toHaveLength(3);
		expect(html).toContain('id="diagram-detail" role="status"');
		if (lesson.diagram.kind === "map") {
			expect(lesson.diagram.geography?.shape).toBeTruthy();
			expect(html).toContain(`data-kind="map"`);
			expect(html).toContain(esc(lesson.diagram.geography?.water ?? ""));
			expect(html).toContain(esc(lesson.diagram.geography?.region ?? ""));
		}
		expect(workshopGoals(lesson.workshop, [])).toEqual([false, false, false]);
		for (const [index, goal] of lesson.workshop.goals.entries()) {
			expect(new Set(goal.options).size).toBe(3);
			expect(goal.options).toContain(goal.answer);
			expect(new Set(goal.options.map(normalise)).size).toBe(3);
			const answers = Array.from({ length: 3 }, (_, i) => (i === index ? goal.answer : ""));
			expect(workshopGoals(lesson.workshop, answers)).toEqual(answers.map(Boolean));
		}
		expect(workshopGoals(lesson.workshop, lesson.workshop.goals.map(({ answer }) => answer))).toEqual([true, true, true]);
	});
});

it("renders each workshop goal with all three correct-answer positions across the learning path", () => {
	const positions = Array.from({ length: 3 }, () => new Set<number>());
	for (const lesson of LESSONS) {
		const html = renderWorkshop(lesson);
		expect(html).toContain('id="workshop-svg"');
		const selects = [...html.matchAll(/<select id="workshop-\d"[^>]*>(.*?)<\/select>/g)];
		expect(selects).toHaveLength(3);
		for (const [index, select] of selects.entries()) {
			const [placeholder, ...options] = [...select[1].matchAll(/<option value="([^"]*)">/g)].map(([, value]) => value);
			const goal = lesson.workshop.goals[index];
			expect(placeholder).toBe("");
			expect([...options].sort()).toEqual(goal.options.map(esc).sort());
			const position = options.indexOf(esc(goal.answer));
			expect(position).toBeGreaterThanOrEqual(0);
			positions[index].add(position);
		}
	}
	for (const position of positions) expect(position).toEqual(new Set([0, 1, 2]));
});

it("pins the scansion of Ovid's Metamorphoses and the proposed successor card", () => {
	const lesson = findLesson("l11-ovid-hexameter")!;
	const [v1, v3, v4] = lesson.diagram.parts;
	const feet1 = v1.latin!.split("|").map((foot) => foot.trim());
	expect(feet1).toHaveLength(12);
	expect(feet1.slice(6)).toEqual(["— ◡ ◡", "— ◡ ◡", "— ‖ —", "— —", "— ◡ ◡", "— ×"]);
	expect(v3.latin).toContain("māqu(e) ăb ŏ");
	expect(v4.latin).toContain("dē");
	expect(sourceChecks.scansion.lines.find(({ author }) => author === "Ovid, Metamorphoses 1,1")?.feet).toBe(
		"— ◡ ◡ | — ◡ ◡ | — ‖ — | — — | — ◡ ◡ | — ×",
	);
	expect(sourceChecks.scansion.lines.find(({ author }) => author === "Ovid, Metamorphoses 1,3")?.note).toContain(
		"primaqu(e) ab",
	);
	expect(sourceChecks.scansion.lines.find(({ author }) => author === "Ovid, Metamorphoses 8,183")?.feet).toBe(
		"— ◡ ◡ | — ◡ ◡ | — ‖ — | — — | — ◡ ◡ | — ×",
	);
	const hexCard = cell.atoms.find(({ slug }) => slug === lesson.id)?.practice_items.find(({ slug }) => slug === "l11-ovid-hexameter-check");
	expect(hexCard?.concept).toBe("ein Daktylus (— ◡ ◡)");
	expect(hexCard?.fast_check?.options[0]).toBe("ein Daktylus (— ◡ ◡)");
});

it("shows all four public-domain reproductions with their sources", () => {
	const artwork = LESSONS.filter((lesson) => lesson.art);
	expect(artwork.map(({ id }) => [id, lessonIdArt(id)])).toEqual([
		["l11-politik-rezeption", "gerome-caesar"],
		["l11-ovid-daedalus", "bruegel-icarus"],
		["l11-phil-sokrates-tod", "david-socrates"],
		["l11-phil-rezeption", "raffael-athen"],
	]);
	for (const lesson of artwork) expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(3);
});

function lessonIdArt(id: string) {
	return findLesson(id)?.art;
}

it("records every passage and source of the package", () => {
	expect(sourceChecks.passages_verified).toBe(sourceChecks.passages.length);
	expect(new Set(sourceChecks.passages.map(({ lesson }) => lesson))).toEqual(new Set(LESSONS.map(({ id }) => id)));
	expect(new Set(lessonIds).size).toBe(41);
	const cited = new Set(LESSONS.flatMap((lesson) => lesson.sourceIds));
	for (const source of sourceChecks.sources) {
		expect(cited.has(source.id)).toBe(true);
		expect(source.title.length).toBeGreaterThan(3);
		expect(source.response).toMatch(/^200 /);
		expect(source.sha256).toMatch(/^[0-9a-f]{64}$/);
	}
});

it("ships one atom and three linked cards per lesson without legacy grade-track overrides", () => {
	expect(cell.atoms.map(({ slug }) => slug)).toEqual(lessonIds);
	const atomIds = new Set(cell.atoms.map(({ id }) => id));
	const allIds = new Set(atomIds);
	const slugs = new Set<string>();
	for (const atom of cell.atoms) {
		expect(atom.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
		expect(atom.source_link).toBe(lessonLink(atom.slug));
		expect(atom.typical_age_min).toBe(16);
		expect(atom.practice_items).toHaveLength(3);
		const bindings = atom.curricula.filter(({ provider }) => provider === "lehrplanplus-bayern");
		expect(bindings.map(({ topic_code }) => topic_code).sort()).toEqual(
			[...new Set(coverage.rows.filter((row) => row.lessons.includes(atom.slug)).map(({ lb }) => `lb${lb}`))].sort(),
		);
		for (const binding of bindings) {
			expect(binding).toMatchObject({ school_type: "gymnasium", grade: 11, subject: "latein" });
			expect(binding).not.toHaveProperty("track");
		}
		expect(atom.curricula.filter(({ provider }) => provider === "zam-academy")).toHaveLength(1);
		for (const prerequisite of atom.prerequisites) {
			expect(atomIds.has(prerequisite.atom_id)).toBe(true);
			expect(cell.atoms.findIndex(({ id }) => id === prerequisite.atom_id)).toBeLessThan(cell.atoms.indexOf(atom));
		}
		for (const item of atom.practice_items) {
			expect(item.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
			expect(allIds.has(item.id)).toBe(false);
			expect(slugs.has(item.slug)).toBe(false);
			allIds.add(item.id);
			slugs.add(item.slug);
			expect(item.source_link).toBe(atom.source_link);
			expect(item.language).toBe("de");
			if (item.tier === "tier1_fast") {
				expect(item.fast_check?.correct_index).toBe(0);
				expect(item.fast_check?.options).toHaveLength(2);
				expect(item.fast_check?.options[0]).toBe(item.concept);
			} else expect(item.sample_solution).toBe(item.concept);
		}
	}
	expect(slugs.size).toBe(123);
});
