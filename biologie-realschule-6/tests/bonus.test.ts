import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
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
	TapTask,
	TypeTask,
} from "../src/studio/types";
import type { Lesson } from "../src/model/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const ALL = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task) => ({ key: `${lesson.id}/${task.id}`, task })),
);
/** The tasks with a tip; the words of the quick check are fixed in cell.json. */
const REQUIRED = LESSONS.flatMap((lesson) =>
	requiredTasks(lesson)
		.slice(1)
		.map((task) => ({ key: `${lesson.id}/${task.id}`, task })),
);
/** A bonus task with plain spaces, so that its words can be compared. */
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
/** The numbers and the beginnings of the longer words of a task and its answer. */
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
	it.each(LESSONS.map((l) => l.id))("%s: four required tasks, two bonus tasks", (id) => {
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
	});
	// A task that asks the quick check once more teaches nothing new.
	it.each(LESSONS.map((l) => l.id))("%s: no required task repeats the quick check", (id) => {
		const [quick, ...others] = requiredTasks(lessonOf(id)).map(topicWords);
		for (const other of others) {
			const same = [...quick].filter((word) => other.has(word));
			expect(
				same.length / Math.min(quick.size, other.size),
				same.join(" "),
			).toBeLessThan(0.6);
		}
	});
	// The page mixes the answers, so "die dritte Antwort" would name another one.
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
			// Every wrong answer gets a hint of its own that keeps the answer back.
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
				// "100" in the question does not give away a "10".
				const own = new RegExp(`(?<![\\d,\\p{L}])${right}(?![\\d,\\p{L}])`, "iu");
				expect(task.question).not.toMatch(own);
				expect(task.tip).not.toMatch(own);
			}
	});
	it("keeps a number on one line with its unit or its noun", () => {
		const torn = /\d (mm|cm²?|km\/h|m|kg|m?g|mL|kJ|dB|s|€|°C|%)(?!\p{L})|\d\.? \p{Lu}/u;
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
		expect(longest.length).toBeLessThan(choices.length / 3);
		expect(shortest.length).toBeLessThan(choices.length / 3);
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
	it.each(ALL.filter(({ task }) => task.kind === "type"))(
		"$key takes every accepted spelling, and nothing near it",
		({ task }) => {
			const { answers } = task as TypeTask;
			for (const right of answers) {
				expect(solves(task, right)).toBe(true);
				expect(solves(task, `  ${right.toLowerCase()}. `)).toBe(true);
			}
			const right = Number(answers[0].replace(",", "."));
			const known = answers.map((a) => Number(a.replace(",", ".")));
			// "870 or exactly 869 years": both are right, and nothing else is.
			for (const near of [right - 2, right - 1, right + 1, right * 10, right / 10].filter(
				(n) => !known.includes(n),
			))
				expect(solves(task, String(near).replace(".", ","))).toBe(false);
			expect(
				task.explain.replace(/(\d)[\u00a0 ](?=\d{3})/g, "$1"),
			).toContain(answers[0]);
		},
	);
	it.each(ALL.filter(({ task }) => task.kind === "order"))(
		"$key is laid out in another order",
		({ task }) => {
			const mixed = laidOut(task as OrderTask);
			const right = (task as OrderTask).parts.map((_, i) => i);
			expect([...mixed].sort((a, b) => a - b)).toEqual(right);
			expect(solves(task, mixed)).toBe(false);
			expect(solves(task, [...right].reverse())).toBe(false);
			expect(solves(task, right.slice(1))).toBe(false);
			expect(solves(task, right)).toBe(true);
		},
	);
});

// Where the words of a task are enough to work the answer out, it is worked
// out here a second time, without looking at the stored answer.
describe("the answers, worked out again from the words", () => {
	const lines = (t: PracticeTask) => t.question.split("\n");
	const choice = (key: string) => task<ChoiceTask>(key, "choice");
	const type = (key: string) => task<TypeTask>(key, "type");
	const right = (key: string) => {
		const t = task<TapTask>(key, "tap");
		return t.answers.map((i) => t.segments[i]);
	};
	const typed = (key: string, answer: number) =>
		expect(type(key).answers[0]).toBe(String(answer).replace(".", ","));

	it("b6-forschen: dry seeds never, damp ones not always", () => {
		const [, wetLine] = lines(task<TapTask>("b6-forschen/b2", "tap"));
		const [a, b, c, all, dry] = numbers(wetLine);
		expect(dry).toBe(0);
		expect([a, b, c].every((n) => n > 0 && n < all)).toBe(true);
		expect(right("b6-forschen/b2")).toContain("Trocken keimte in keiner Gruppe ein Same.");
		expect(right("b6-forschen/b2")).not.toContain("Jeder feuchte Same keimt.");
	});
	it("b6-forschen: two conditions differ, so none is proved", () => {
		const [first, second] = lines(choice("b6-forschen/b1"));
		expect([first, second].map((l) => numbers(l)[0])).toEqual([20, 5]);
		expect(first).toContain("feucht");
		expect(second).toContain("trocken");
		expect(choice("b6-forschen/b1").answer).toMatch(/Wasser oder Wärme/);
	});
	it("b6-mikroskop: ten times larger shows a tenth", () => {
		const t = choice("b6-mikroskop/b1");
		const [low, cells, high] = numbers(t.question);
		expect(numbers(t.answer)).toEqual([cells / (high / low)]);
	});
	it("b6-quellen: the missing day lies between its neighbours", () => {
		const t = choice("b6-quellen/b1");
		const [, before, , after] = numbers(lines(t)[0]);
		expect(numbers(t.answer)).toEqual([before, after]);
	});
	it("b6-bewerten: the cheapest plan inside the limit", () => {
		const t = choice("b6-bewerten/b1");
		const [limit] = numbers(lines(t)[0]);
		const plans = [...t.question.matchAll(/Plan ([ABC]): (\d+) Stunden?, (\d+) €/g)].map(
			([, name, hours, price]) => ({ name, hours: Number(hours), price: Number(price) }),
		);
		expect(plans).toHaveLength(3);
		const allowed = plans.filter((plan) => plan.hours <= limit);
		allowed.sort((a, b) => a.price - b.price);
		expect(t.answer).toBe(`Plan ${allowed[0].name}`);
	});
	it("b6-keimzellen: every sperm cell with every egg cell", () => {
		const [sperm, eggs] = numbers(type("b6-keimzellen/b1").question);
		typed("b6-keimzellen/b1", sperm * eggs);
	});
	it("b6-pubertaet: the stretch with the largest growth", () => {
		const t = choice("b6-pubertaet/b1");
		const steps = [...t.question.matchAll(/mit (\d+) Jahren (\d+) cm/g)].map((m) => [
			Number(m[1]),
			Number(m[2]),
		]);
		expect(steps).toHaveLength(4);
		const grown = steps.slice(1).map(([age, size], i) => ({
			ages: [steps[i][0], age],
			more: size - steps[i][1],
		}));
		expect(numbers(t.explain).slice(2, 5)).toEqual(grown.map((g) => g.more));
		grown.sort((a, b) => b.more - a.more);
		expect(numbers(t.answer)).toEqual(grown[0].ages);
	});
	it("b6-fruechte: height and wings differ", () => {
		const [first, second] = numbers(choice("b6-fruechte/b1").question);
		expect(first).not.toBe(second);
		expect(choice("b6-fruechte/b1").answer).toContain("unfair");
	});
	it("b6-keimung: two thirds of all beans", () => {
		const [pods, each] = numbers(type("b6-keimung/b2").question);
		expect(type("b6-keimung/b2").question).toContain("zwei Drittel");
		typed("b6-keimung/b2", (pods * each * 2) / 3);
	});
	it("b6-fische: the colder the water, the more oxygen", () => {
		const degrees = task<OrderTask>("b6-fische/b2", "order").parts.map((p) => numbers(p)[0]);
		expect(degrees).toEqual([...degrees].sort((a, b) => a - b));
	});
	it("b6-amphibien: fewer every year at this one fence", () => {
		const t = choice("b6-amphibien/b1");
		const counted = [...t.question.matchAll(/20\d\d: (\d+)/g)].map((m) => Number(m[1]));
		expect(counted).toEqual([410, 280, 150]);
		expect(t.answer).toContain("Am Zaun");
	});
	it("b6-reptilien: the difference of two losses", () => {
		const t = choice("b6-reptilien/b1");
		const [wrapped, wrappedEnd, bare, bareEnd] = numbers(
			t.question.replace(/um 1\d Uhr/gi, ""),
		);
		expect(numbers(t.answer)).toEqual([bare - bareEnd - (wrapped - wrappedEnd)]);
	});
	it("b6-temperatur: the span of the curve", () => {
		const t = task<TapTask>("b6-temperatur/b2", "tap");
		const [low, high] = numbers(t.question);
		expect(right("b6-temperatur/b2").join(" ")).toContain(`um ${high - low} Grad`);
	});
	it("b6-lebensraum: measured at two different hours", () => {
		const t = choice("b6-lebensraum/b1");
		const hours = [...t.question.matchAll(/um (\d+) Uhr (\d+) °C/g)];
		expect(hours).toHaveLength(2);
		expect(hours[0][1]).not.toBe(hours[1][1]);
		const [cool, warm] = hours.map((m) => Number(m[2]));
		expect(t.question).toContain(`kühlt um ${warm - cool} Grad`);
		expect(t.answer).toContain("verschiedenen Zeiten");
	});
	it("calculates the numbers of the required tasks as well", () => {
		const required = (key: string) => {
			const found = REQUIRED.find((entry) => entry.key === key)?.task;
			if (found?.kind !== "type") throw new Error(key);
			return found;
		};
		const [eye, lens] = numbers(required("b6-mikroskop/t1").question.replace(/\u00a0/g, " "));
		expect(required("b6-mikroskop/t1").answers[0]).toBe(String(eye * lens));
		const [start, end] = numbers(required("b6-quellen/t1").question);
		expect(required("b6-quellen/t1").answers[0]).toBe(String(end - start));
		const days = [...required("b6-jahreszeiten/t1").question.matchAll(/an (\d+)\s+Tagen/g)].map(
			(m) => Number(m[1]),
		);
		expect(required("b6-jahreszeiten/t1").answers[0]).toBe(String(days[0] - days[1]));
	});
	it("tells enough to answer without a guess", () => {
		for (const { key, task } of ALL)
			expect(`${task.question}${task.tip}`.length, key).toBeGreaterThan(60);
	});
});
