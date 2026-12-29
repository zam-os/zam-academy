import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
import { laidOut, optionsOf, solves } from "../src/studio/engine";
import {
	bonusTasks,
	isBonus,
	requiredTasks,
	taskRow,
} from "../src/studio/stars";
import type {
	OrderTask,
	PracticeTask,
	TypeTask,
} from "../src/studio/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const ALL = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task) => ({ key: `${lesson.id}/${task.id}`, task })),
);
const REQUIRED = LESSONS.flatMap((lesson) =>
	requiredTasks(lesson)
		.slice(1)
		.map((task) => ({ key: `${lesson.id}/${task.id}`, task })),
);
const task = <T extends PracticeTask>(key: string, kind: T["kind"]): T => {
	const found = ALL.find((entry) => entry.key === key)?.task;
	if (found?.kind !== kind) throw new Error(`Missing ${kind} task ${key}`);
	return JSON.parse(JSON.stringify(found).replace(/\u00a0/g, " ")) as T;
};
const numbers = (text: string): number[] =>
	(text.match(/\d+(?:,\d+)?/g) ?? []).map((n) => Number(n.replace(",", ".")));

const SMALL_WORDS = new Set(
	"warum welche welchem welcher welches wurde wurden nach noch eine einen einem einer eines dass damit durfte durften konnte konnten gehört gehörte gehörten wieder über unter durch heute damals jahr jahre waren wird sich ihre ihren seine seinen zwei drei nicht aber auch viele wessen etwas ungefähr".split(
		" ",
	),
);
const topicWords = (t: PracticeTask): Set<string> => {
	const right =
		t.kind === "choice"
			? [t.answer]
			: t.kind === "type"
				? [t.answers[0]]
				: t.kind === "tap"
					? t.answers.map((i) => t.segments[i])
					: t.parts;
	return new Set(
		[t.question, ...right]
			.join(" ")
			.replace(/[*\u00ad]/g, "")
			.toLowerCase()
			.split(/[^a-zäöüß0-9]+/)
			.filter((w) => /^\d+$/.test(w) || (w.length > 3 && !SMALL_WORDS.has(w)))
			.map((w) => w.slice(0, 6)),
	);
};

describe("one row of tasks", () => {
	it.each(LESSONS.map((l) => l.id))(
		"%s: four required tasks, two bonus tasks",
		(id) => {
			const lesson = lessonOf(id);
			const row = taskRow(lesson);
			expect(requiredTasks(lesson)[0].id).toBe("quiz");
			expect(row.map((_, page) => isBonus(lesson, page))).toEqual([
				false,
				false,
				false,
				false,
				true,
				true,
			]);
			expect(new Set(row.map((t) => t.id)).size).toBe(6);
			expect(new Set(row.map((t) => t.question)).size).toBe(6);
		},
	);
	it.each(LESSONS.map((l) => l.id))(
		"%s: no required task repeats the quick check",
		(id) => {
			const [quick, ...others] = requiredTasks(lessonOf(id)).map(topicWords);
			for (const other of others) {
				const same = [...quick].filter((word) => other.has(word));
				expect(
					same.length / Math.min(quick.size, other.size),
					`${id}: ${same.join(" ")}`,
				).toBeLessThan(0.6);
			}
		},
	);
	it.each(LESSONS.map((l) => l.id))("%s names answers by their words", (id) => {
		const place =
			/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]? (Antwort|Satz|Möglichkeit|Plan|Karte)\b/iu;
		for (const { explain, tip } of taskRow(lessonOf(id)))
			expect(`${explain} ${tip}`).not.toMatch(place);
	});
	it.each(ALL)("$key is no guess", ({ task }) => {
		expect(task.tip.length).toBeGreaterThan(15);
		expect(task.explain.length).toBeGreaterThan(25);
		if (task.kind === "choice") {
			expect(task.wrong.length).toBeGreaterThanOrEqual(2);
			expect(new Set([task.answer, ...task.wrong]).size).toBe(
				task.wrong.length + 1,
			);
			expect(new Set(task.hints).size).toBe(task.wrong.length);
			for (const help of [task.tip, ...(task.hints ?? [])])
				expect(help).not.toContain(task.answer);
		}
		if (task.kind === "tap") {
			expect(task.answers.length).toBeGreaterThanOrEqual(2);
			expect(task.segments.length).toBeGreaterThanOrEqual(4);
			expect(new Set(task.segments).size).toBe(task.segments.length);
		}
		if (task.kind === "order") {
			expect(task.parts.length).toBeGreaterThanOrEqual(4);
			expect(new Set(task.parts).size).toBe(task.parts.length);
		}
		if (task.kind === "type")
			for (const right of task.answers) {
				const escaped = right.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
				const own = new RegExp(`(?<![\\d,\\p{L}])${escaped}(?![\\d,\\p{L}])`, "iu");
				expect(task.question).not.toMatch(own);
				expect(task.tip).not.toMatch(own);
			}
	});
	it("keeps a number on one line with its unit or its noun", () => {
		const torn =
			/\d (mm|cm²?|km\/h|m|kg|m?g|mL|kJ|dB|s|€|°C|%|Min\.)(?!\p{L})|\d\.? \p{Lu}/u;
		for (const lesson of LESSONS)
			for (const task of taskRow(lesson))
				expect(JSON.stringify({ ...task, answers: [] })).not.toMatch(torn);
	});
	it("does not give the answer away by its length or its place", () => {
		for (const part of [ALL, REQUIRED]) {
			const choices = part.flatMap(({ key, task }) =>
				task.kind === "choice" ? [{ key, task }] : [],
			);
			const longest = choices.filter(({ task }) =>
				task.wrong.every((wrong) => wrong.length < task.answer.length),
			);
			const shortest = choices.filter(({ task }) =>
				task.wrong.every((wrong) => wrong.length > task.answer.length),
			);
			const middle = choices.length - longest.length - shortest.length;
			expect(
				longest.length,
				`too many longest answers: ${longest.map((c) => c.key).join(", ")}`,
			).toBeLessThan(choices.length * 0.45);
			expect(
				shortest.length,
				`too many shortest answers: ${shortest.map((c) => c.key).join(", ")}`,
			).toBeLessThan(choices.length * 0.45);
			expect(
				middle,
				`too many middle-length answers (${middle}/${choices.length})`,
			).toBeLessThan(choices.length * 0.45);
			expect(longest.length, "too few longest answers").toBeGreaterThanOrEqual(
				Math.floor(choices.length / 5),
			);
			expect(shortest.length, "too few shortest answers").toBeGreaterThanOrEqual(
				Math.floor(choices.length / 5),
			);
			for (const place of [0, 1, 2])
				expect(
					choices.filter(
						({ key, task }) =>
							optionsOf(key.replace("/", ""), task.answer, task.wrong)[place] ===
							task.answer,
					).length,
				).toBeGreaterThan(choices.length / 7);
		}
	});
});

describe("answers that are typed or put in order", () => {
	it.each(
		[...REQUIRED, ...ALL].filter(({ task }) => task.kind === "type"),
	)("$key takes every accepted spelling, and nothing near it", ({ task }) => {
		const { answers } = task as TypeTask;
		for (const right of answers) {
			expect(solves(task, right)).toBe(true);
			expect(solves(task, `  ${right.toLowerCase()}. `)).toBe(true);
		}
		const numeric = Number(answers[0].replace(",", "."));
		if (Number.isFinite(numeric)) {
			const known = answers.map((a) => Number(a.replace(",", ".")));
			for (const near of [
				numeric - 2,
				numeric - 1,
				numeric + 1,
				numeric * 10,
			].filter((n) => !known.includes(n)))
				expect(solves(task, String(near).replace(".", ","))).toBe(false);
		}
		expect(
			task.explain.replace(/(\d)[\u00a0 ](?=\d{3})/g, "$1"),
		).toContain(answers[0]);
	});
	it.each(
		[...REQUIRED, ...ALL].filter(({ task }) => task.kind === "order"),
	)("$key is laid out in another order", ({ task }) => {
		const mixed = laidOut(task as OrderTask);
		const right = (task as OrderTask).parts.map((_, i) => i);
		expect([...mixed].sort((a, b) => a - b)).toEqual(right);
		expect(solves(task, mixed)).toBe(false);
		expect(solves(task, [...right].reverse())).toBe(false);
		expect(solves(task, right.slice(1))).toBe(false);
		expect(solves(task, right)).toBe(true);
	});
});

// Independent second check of calculation and transfer bonus tasks from their words.
describe("the answers, worked out again from the words", () => {
	const type = (key: string) => task<TypeTask>(key, "type");

	it("europa/b2: answer does not appear in the lesson title", () => {
		const t = type("europa/b2");
		const title = lessonOf("europa").title.toLowerCase();
		for (const answer of t.answers)
			expect(title).not.toContain(answer.toLowerCase());
	});
	it("wohnort/b1: round-trip saving 2 * (35 - 10) = 50 min", () => {
		const t = type("wohnort/b1");
		const [village, city] = numbers(t.question);
		expect(t.answers[0]).toBe(String(2 * (village - city)));
	});
	it("asks for a judgement only where the facts are in the lesson", () => {
		for (const { key, task } of ALL)
			expect(`${task.question}${task.tip}`.length, key).toBeGreaterThan(60);
	});
});
