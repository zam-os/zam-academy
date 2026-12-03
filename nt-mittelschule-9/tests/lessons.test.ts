import { describe, expect, it } from "vitest";
import { ALL_LESSONS, STAGES } from "../src/curriculum";
import { checkTask, wrongAnswerHint } from "../src/exercises/checker";
import { createRng } from "../src/exercises/rng";
import { computeReadouts, defaultLabValues, enumerateLabGrid, reachedGoals } from "../src/lab/engine";
import { labView } from "../src/lab/visuals";

/** No decimal point between digits and no ASCII hyphen between digits (ranges or minus). */
const noAsciiNumbers = /\d\.\d|\d-\d|(^|[\s(=])-\d/;
/** fmt() groups thousands with a point ("3.000"), as German text does; drop those groups before the check. */
const withoutThousands = (text: string) => text.replace(/\d{1,3}(\.\d{3})+(?!\d)/g, "N");

describe("stages", () => {
	it("give every stage its own accent and consecutive lesson steps", () => {
		expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(STAGES.length);
		for (const stage of STAGES) {
			stage.lessons.forEach((lesson, i) => {
				expect(lesson.stageId).toBe(stage.id);
				expect(lesson.stepNumber).toBe(i + 1);
			});
		}
		expect(new Set(ALL_LESSONS.map((lesson) => lesson.id)).size).toBe(ALL_LESSONS.length);
		expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(ALL_LESSONS.length);
	});
});

describe.each(ALL_LESSONS)("$id", (lesson) => {
	it("has an explanation with worked example, key rule, formulas and a valid quick check", () => {
		expect(lesson.explanationHtml).toContain("Beispiel");
		expect(lesson.explanationHtml).toContain("Merksatz");
		expect(lesson.formulas.length).toBeGreaterThan(0);
		expect(lesson.quiz.options).toHaveLength(3);
		expect(new Set(lesson.quiz.options).size).toBe(3);
		expect(lesson.quiz.options[lesson.quiz.correctIndex]).toBeTruthy();
		const plain = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
		expect(withoutThousands(plain)).not.toMatch(noAsciiNumbers);
		expect(lesson.lehrplan).toMatch(/^(R9 und M9|M9|R9) · NT /);
		const shown = [
			lesson.quiz.question,
			...lesson.quiz.options,
			lesson.quiz.explanation,
			...lesson.formulas.flatMap((f) => [f.name, f.html, f.quantities]),
			lesson.lab.title,
			lesson.lab.intro,
			...lesson.lab.goals.map((g) => g.text),
			...lesson.lab.params.map((p) => ("label" in p ? p.label : "")),
			...lesson.lab.readouts.map((r) => r.label),
			lesson.whyItMatters,
			lesson.celebrationMessage,
		].join(" ").replace(/<[^>]+>/g, " ");
		expect(withoutThousands(shown)).not.toMatch(noAsciiNumbers);
		expect(lesson.celebrationMessage.length).toBeGreaterThan(20);
		// The app escapes these fields, so a tag in them would appear as text ("N<sub>0</sub>").
		const escaped = [
			lesson.title,
			lesson.subtitle,
			lesson.whyItMatters,
			lesson.celebrationMessage,
			lesson.quiz.question,
			...lesson.quiz.options,
			lesson.quiz.explanation,
			...lesson.formulas.flatMap((f) => [f.name, f.quantities ?? ""]),
			lesson.lab.title,
			lesson.lab.intro,
			...lesson.lab.goals.map((g) => g.text),
			...lesson.lab.readouts.map((r) => r.label),
		];
		for (const field of escaped) expect(field).not.toMatch(/<\/?[a-z][^>]*>|&[a-z]+;/i);
	});

	it("draws a clean model at every slider step (up to 41 per slider) and can reach every goal, none at the start", () => {
		const { lab } = lesson;
		expect(lab.goals).toHaveLength(3);
		expect(reachedGoals(lab, defaultLabValues(lab))).toEqual([]);
		const reached = new Set<string>();
		for (const values of enumerateLabGrid(lab, 41)) {
			const readouts = computeReadouts(lab, values);
			for (const value of Object.values(readouts)) {
				if (typeof value === "number") expect(Number.isFinite(value)).toBe(true);
				else expect(value.length).toBeGreaterThan(0);
			}
			const drawing = labView(lab.kind).render(values, readouts);
			expect(drawing).toContain('role="img"');
			expect(drawing).not.toMatch(/NaN|undefined|Infinity|null/);
			for (const goal of reachedGoals(lab, values, readouts)) reached.add(goal.id);
		}
		expect(reached).toEqual(new Set(lab.goals.map((goal) => goal.id)));
	});

	it("checks guided and transfer tasks on many seeds", () => {
		expect(lesson.exercises).toHaveLength(3);
		expect(lesson.requiredCorrect).toBe(3);
		for (const generator of lesson.exercises) {
			const guided = generator.make(createRng(1), 1);
			const transfer = generator.make(createRng(1), 2);
			expect(guided.prompt).not.toBe(transfer.prompt);
			expect(guided.formulaHint).toBeTruthy();
			expect(transfer.formulaHint).toBeUndefined();
			for (const level of [1, 2] as const) {
				for (let seed = 1; seed <= 40; seed++) {
					const task = generator.make(createRng(seed), level);
					expect(task.fields).toHaveLength(1);
					const field = task.fields[0];
					if (field.kind === "number") {
						expect(Number.isFinite(field.answer)).toBe(true);
						expect(field.answer).toBeGreaterThan(0);
						// The solution shows the answer at `digits`; that must not distort it (2,5 A shown as 3 A).
						const rounded = Number(field.answer.toFixed(field.digits));
						expect(Math.abs(rounded - field.answer)).toBeLessThanOrEqual(Math.abs(field.answer) * 0.01);
						const shown = field.answer.toFixed(field.digits);
						expect(checkTask(task, [shown.replace(".", ",")]).status).toBe("correct");
						expect(checkTask(task, [shown]).status).toBe("correct");
						const wrong = field.answer * 1.5 + 1;
						expect(checkTask(task, [String(wrong)]).status).toBe("wrong");
						for (const slip of field.slips ?? []) {
							expect(Math.abs(slip.value - field.answer)).toBeGreaterThan(Math.abs(field.answer) * 0.02);
						}
					} else {
						expect(field.options).toHaveLength(3);
						expect(new Set(field.options).size).toBe(3);
						expect(checkTask(task, [String(field.correctIndex)]).status).toBe("correct");
						expect(checkTask(task, [String((field.correctIndex + 1) % 3)]).status).toBe("wrong");
						expect(wrongAnswerHint(task, checkTask(task, [String((field.correctIndex + 2) % 3)]))).toContain("Auswahl");
					}
					expect(task.steps).toHaveLength(3);
					expect(task.steps[2]).toContain("<strong>");
					const text = [task.prompt, ...task.given, ...task.steps, task.formulaHint ?? ""].join(" ").replace(/<[^>]+>/g, " ");
					expect(withoutThousands(text)).not.toMatch(noAsciiNumbers);
					expect(text).not.toMatch(/NaN|undefined|Infinity/);
				}
			}
		}
	});
});
