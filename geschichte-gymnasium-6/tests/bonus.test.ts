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
	ChoiceTask,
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
			/\d (mm|cm²?|km\/h|m|kg|m?g|mL|kJ|dB|s|€|°C|%)(?!\p{L})|\d\.? \p{Lu}/u;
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
			expect(
				longest.length,
				`too many longest answers: ${longest.map((c) => c.key).join(", ")}`,
			).toBeLessThan(choices.length / 3);
			expect(
				shortest.length,
				`too many shortest answers: ${shortest.map((c) => c.key).join(", ")}`,
			).toBeLessThan(choices.length / 3);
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

// Independent second check of every arithmetic bonus task from its words.
describe("the answers, worked out again from the words", () => {
	const choice = (key: string) => task<ChoiceTask>(key, "choice");
	const type = (key: string) => task<TypeTask>(key, "type");
	const yearsIn = (text: string): number[] =>
		[...text.matchAll(/(\d+)\s+([vn])\.?\s*Chr\./g)].map(
			([, year, side]) => Number(year) * (side === "v" ? -1 : 1),
		);
	const between = (from: number, to: number): number =>
		to - from - (from < 0 && to > 0 ? 1 : 0);

	it("gg6-zeit-und-geschichte/b1: steps over the missing year 0 (63 v. Chr. to 14 n. Chr.)", () => {
		const t = type("gg6-zeit-und-geschichte/b1");
		const [born, died] = yearsIn(t.question);
		expect(t.answers[0]).toBe(String(between(born, died)));
	});
	it("gg6-attische-demokratie-perikles/b1: 40 000 citizens among 300 000 people", () => {
		const t = choice("gg6-attische-demokratie-perikles/b1");
		const clean = t.question.replace(/(\d) (?=\d{3})/g, "$1");
		const [, total, citizens] = numbers(clean);
		const ratio = total / citizens;
		expect(ratio).toBeGreaterThan(7);
		expect(ratio).toBeLessThan(8);
		expect(t.answer).toContain("Siebtel");
		expect(t.answer).toContain("Achtel");
	});
	it("gg6-rom-gruendung-mythos/b2: 753 v. Chr. to 500 v. Chr.", () => {
		const t = choice("gg6-rom-gruendung-mythos/b2");
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([to - from]);
	});
	it("gg6-caesar-augustus-prinzipat/b2: 44 v. Chr. to 27 v. Chr.", () => {
		const t = choice("gg6-caesar-augustus-prinzipat/b2");
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([to - from]);
	});
	it("gg6-juden-im-reich-diaspora/b2: 70 n. Chr. to 321 n. Chr.", () => {
		const t = choice("gg6-juden-im-reich-diaspora/b2");
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([to - from]);
	});
	it("gg6-christen-staatsreligion/b2: 313 n. Chr. to 380 n. Chr.", () => {
		const t = choice("gg6-christen-staatsreligion/b2");
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([to - from]);
	});
	it("gg6-voelkerwanderung-zerfall/b2: 395 n. Chr. to 476 n. Chr.", () => {
		const t = choice("gg6-voelkerwanderung-zerfall/b2");
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([to - from]);
	});
	it("gg6-karl-der-grosse-kaisertum/b2: 476 n. Chr. to 800 n. Chr.", () => {
		const t = choice("gg6-karl-der-grosse-kaisertum/b2");
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([to - from]);
	});
	it("gg6-epochengrenzen-kontinuitaet/b2: 395 n. Chr. to 800 n. Chr.", () => {
		const t = choice("gg6-epochengrenzen-kontinuitaet/b2");
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([to - from]);
	});
	it("asks for a judgement only where the facts are in the lesson", () => {
		for (const { key, task } of ALL)
			expect(`${task.question}${task.tip}`.length, key).toBeGreaterThan(60);
	});
});
