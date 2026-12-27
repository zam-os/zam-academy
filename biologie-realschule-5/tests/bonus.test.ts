import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { studioLesson } from "../src/studio/content";
import { laidOut, optionsOf, solves } from "../src/studio/engine";
import { FORMER_LEVEL_2 } from "../src/studio/former-level";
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
import type { Lesson } from "../src/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const ALL = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task) => ({ key: `${lesson.id}/${task.id}`, task })),
);
const task = <T extends PracticeTask>(key: string, kind: T["kind"]): T => {
	const found = ALL.find((entry) => entry.key === key)?.task;
	if (found?.kind !== kind) throw new Error(`Missing ${kind} task ${key}`);
	return found as T;
};
const numbers = (text: string): number[] =>
	(text.match(/\d+(?:,\d+)?/g) ?? []).map((n) => Number(n.replace(",", ".")));

describe("one row of tasks", () => {
	it.each(LESSONS.map((l) => l.id))("%s: four required tasks, two bonus tasks", (id) => {
		const lesson = lessonOf(id);
		const row = taskRow(lesson);
		expect(requiredTasks(lesson).map((t) => t.id).slice(0, 3)).toEqual([
			"quiz",
			"case-0",
			"case-1",
		]);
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
	// The page mixes the answers, so "die dritte Antwort" would name another one.
	it.each(LESSONS.map((l) => l.id))("%s names answers by their words", (id) => {
		const place =
			/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]? (Antwort|Satz|Möglichkeit|Plan)\b/iu;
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
				expect(task.question).not.toContain(right);
				expect(task.tip).not.toContain(right);
			}
	});
	it("keeps a number and its unit on one line", () => {
		const torn = /\d (mm|cm|kg|g|€|°C)(?!\p{L})|\d\. \p{Lu}/u;
		for (const lesson of LESSONS)
			for (const task of [studioLesson(lesson.id).own, ...bonusTasks(lesson)])
				expect(JSON.stringify({ ...task, answers: [] })).not.toMatch(torn);
	});
	it("does not give the answer away by its length or its place", () => {
		const choices = ALL.flatMap(({ key, task }) =>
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
	});
	it("knows the tasks of the former level 2", () => {
		const lists = Object.values(FORMER_LEVEL_2).map((ids) => ids.split(" "));
		expect(Object.keys(FORMER_LEVEL_2)).toEqual(LESSONS.map((l) => l.id));
		for (const ids of lists)
			expect(ids).toEqual(["t1", "t2", "t3", "t4"].slice(0, ids.length));
		expect(lists.flat()).toHaveLength(FORMER_TASKS);
	});
});
/** Counted in version 0.1. */
const FORMER_TASKS = 83;

describe("answers that are typed or put in order", () => {
	it.each(ALL.filter(({ task }) => task.kind === "type"))(
		"$key takes every accepted spelling, and nothing near it",
		({ task }) => {
			const { answers } = task as TypeTask;
			for (const right of answers) {
				expect(solves(task, right)).toBe(true);
				expect(solves(task, `  ${right.toLowerCase()}. `)).toBe(true);
			}
			const right = Number(answers[0]);
			for (const near of [right - 1, right + 1, right * 10, right / 10])
				expect(solves(task, String(near))).toBe(false);
			expect(task.explain).toContain(answers[0]);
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
	it("b5-geraete: counts the seeds", () => {
		const t = task<TypeTask>("b5-geraete/seeds", "type");
		expect(t.question).toContain("Zehn Bohnensamen");
		const [ten, bag] = numbers(t.question);
		expect(t.answers[0]).toBe(String((bag / ten) * 10));
	});
	it("b5-geraete: needs a device for the mass and one for the time", () => {
		const t = task<TapTask>("b5-geraete/soak", "tap");
		const measures: Record<string, string> = {
			Meterstab: "Länge",
			Waage: "Masse",
			Lupe: "",
			Stoppuhr: "Zeit",
			Thermometer: "Temperatur",
		};
		expect(t.segments).toEqual(Object.keys(measures));
		expect(t.answers.map((i) => measures[t.segments[i]])).toEqual([
			"Masse",
			"Zeit",
		]);
	});
	it("b5-beobachten-vergleichen: finds the one criterion noted for both", () => {
		const t = task<ChoiceTask>("b5-beobachten-vergleichen/notes", "choice");
		const [squirrel, hedgehog] = t.question.split("\n");
		const noted: Record<string, RegExp> = {
			"wann sie unterwegs sind": /unterwegs/,
			"was die beiden fressen": /frisst/,
			"wo die beiden leben": /lebt/,
			"wie schwer die beiden sind": /schwer/,
		};
		const both = Object.keys(noted).filter(
			(c) => noted[c].test(squirrel) && noted[c].test(hedgehog),
		);
		expect([t.answer, ...t.wrong].sort()).toEqual(Object.keys(noted).sort());
		expect(both).toEqual([t.answer]);
	});
	it("b5-beobachten-vergleichen: follows the key step by step", () => {
		const t = task<ChoiceTask>("b5-beobachten-vergleichen/key", "choice");
		const [first, second, leaf] = t.question.split("\n");
		expect(first).toContain("Glatter Rand? Dann ist es die Rotbuche.");
		expect(leaf).toContain("Buchten");
		const [, limit] = numbers(second);
		const [stalk] = numbers(leaf);
		const [short, long] = [...second.matchAll(/die (\S+eiche)/g)].map((m) => m[1]);
		expect(t.answer).toBe(stalk < limit ? short : long);
	});
	it("b5-erkenntnisweg: tests the hypothesis against the numbers", () => {
		const t = task<ChoiceTask>("b5-erkenntnisweg/result", "choice");
		const [claim, light, dark] = t.question.split("\n");
		expect(claim).toContain("Ohne Licht keimt keine Kresse.");
		const [sprouted, sown] = numbers(dark);
		expect(sown).toBe(numbers(light)[1]);
		// "Keine" would mean 0 in the dark.
		expect(t.answer.includes("widerlegt")).toBe(sprouted > 0);
	});
	it("b5-erkenntnisweg: changes the warmth and nothing else", () => {
		const t = task<ChoiceTask>("b5-erkenntnisweg/pair", "choice");
		const conditions = (dish: string) => dish.split(", ");
		const [, dish] = t.question.split("\n")[1].split(": ");
		const changed = (option: string) =>
			conditions(option).filter((c, i) => c !== conditions(dish)[i]);
		expect(changed(t.answer)).toEqual(["8\u00a0°C"]);
		for (const wrong of t.wrong) expect(changed(wrong)).not.toEqual(["8\u00a0°C"]);
	});
	it("b5-mikroskop: has one pair of lenses for 200-fold", () => {
		const t = task<TapTask>("b5-mikroskop/pair", "tap");
		const [wanted] = numbers(t.question);
		const lens = t.segments.map((s, i) => ({
			i,
			power: numbers(s)[0],
			eyepiece: s.includes("Okular"),
		}));
		const pairs = lens
			.filter((l) => l.eyepiece)
			.flatMap((o) =>
				lens
					.filter((l) => !l.eyepiece && l.power * o.power === wanted)
					.map((l) => [o.i, l.i]),
			);
		expect(pairs).toEqual([t.answers]);
	});
	it("b5-modelle-protokolle: finds the largest growth", () => {
		const t = task<ChoiceTask>("b5-modelle-protokolle/growth", "choice");
		const row = [...t.question.matchAll(/Tag (\d+): (\d+)\scm/g)].map(
			([, day, height]) => [Number(day), Number(height)],
		);
		expect(row).toHaveLength(4);
		const gains = row.slice(1).map(([day, height], i) => ({
			name: `zwischen Tag ${row[i][0]} und Tag ${day}`,
			days: day - row[i][0],
			gain: height - row[i][1],
		}));
		expect(new Set(gains.map((g) => g.days)).size).toBe(1);
		const best = Math.max(...gains.map((g) => g.gain));
		expect(gains.filter((g) => g.gain === best).map((g) => g.name)).toEqual([
			t.answer,
		]);
		expect([t.answer, ...t.wrong].sort()).toEqual(gains.map((g) => g.name).sort());
	});
	it("b5-fakten-bewerten: keeps judging words out of the neutral sentence", () => {
		const t = task<ChoiceTask>("b5-fakten-bewerten/headline", "choice");
		const judging = /böse|arm|grausam|leider|zu viele/i;
		expect(t.question).toMatch(judging);
		expect(t.answer).not.toMatch(judging);
		for (const wrong of t.wrong) expect(wrong).toMatch(judging);
	});
	it("b5-fakten-bewerten: compares time and money with the family's limits", () => {
		const t = task<ChoiceTask>("b5-fakten-bewerten/family", "choice");
		const [family, dog, cat, pigs] = t.question.split("\n");
		const [hours, euros] = numbers(family);
		const against = (line: string) => {
			const [time, cost] = numbers(line);
			const needed = line.includes("Minuten") ? time / 60 : time;
			return [needed > hours ? "Zeit" : "", cost > euros ? "Geld" : ""]
				.filter(Boolean)
				.join(" und ");
		};
		expect(t.answer).toBe(`Katze: ${against(cat)}. Hund: ${against(dog)}.`);
		expect(against(pigs)).toBe("");
	});
	it("b5-organismus-ebenen: climbs one level at a time", () => {
		const { parts } = task<OrderTask>("b5-organismus-ebenen/levels", "order");
		const level = [/kern$/, /^Zelle /, /^Magen$/, /system$/, /^Hund$/];
		expect(parts.map((p) => level.findIndex((l) => l.test(p)))).toEqual([
			0, 1, 2, 3, 4,
		]);
	});
	it("b5-atmung-kreislauf: turns 15 seconds into a minute", () => {
		const t = task<TypeTask>("b5-atmung-kreislauf/pulse", "type");
		const [beats, seconds] = numbers(t.question);
		expect(t.answers[0]).toBe(String((60 / seconds) * beats));
	});
	it("b5-verdauung-nerven: a shorter fall means a faster hand", () => {
		const t = task<ChoiceTask>("b5-verdauung-nerven/ruler", "choice");
		const [first, fifth] = t.question
			.split("\n")
			.slice(1, 3)
			.map((line) => numbers(line)[1]);
		expect(t.answer).toContain(fifth < first ? "schneller" : "langsamer");
	});
	it("b5-heimtiere-verantwortung: adds up a year", () => {
		const t = task<TypeTask>("b5-heimtiere-verantwortung/costs", "type");
		const [month, visit] = numbers(t.question);
		expect(t.question).toContain("zwei Besuche beim Tierarzt");
		expect(t.answers[0]).toBe(String(12 * month + 2 * visit));
	});
	it("b5-bluete-vielfalt: closes the gap in the year", () => {
		const t = task<ChoiceTask>("b5-bluete-vielfalt/gap", "choice");
		const year =
			"Januar Februar März April Mai Juni Juli August September Oktober".split(
				" ",
			);
		const months = (text: string): string[] => {
			const named = year.filter((m) => text.includes(m));
			if (text.includes("ab ")) return year.slice(year.indexOf(named[0]));
			return named.length === 2
				? year.slice(year.indexOf(named[0]), year.indexOf(named[1]) + 1)
				: named;
		};
		const blooming = t.question.split("\n").slice(1, 3).flatMap(months);
		const gap = year.slice(1, 9).filter((m) => !blooming.includes(m));
		expect(gap).toEqual(["April", "Mai"]);
		expect(months(t.answer)).toEqual(gap);
		for (const wrong of t.wrong)
			expect(months(wrong).some((m) => gap.includes(m))).toBe(false);
	});
	it("b5-nutzpflanzen-getreide: leaves the pest hungry for the longest time", () => {
		const t = task<ChoiceTask>("b5-nutzpflanzen-getreide/rotation", "choice");
		// Years without potatoes between two crops, the plan running on and on.
		const hungry = (plan: string) => {
			const years = [...plan.split(", "), ...plan.split(", ")];
			const crops = years.flatMap((c, i) => (c === "Kartoffel" ? [i] : []));
			return Math.min(...crops.slice(1).map((c, i) => c - crops[i] - 1));
		};
		expect(hungry(t.answer)).toBe(3);
		for (const wrong of t.wrong) expect(hungry(wrong)).toBeLessThan(3);
	});
});
