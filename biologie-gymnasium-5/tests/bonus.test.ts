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
/** A bonus task with plain spaces, so that its words can be compared. */
const task = <T extends PracticeTask>(key: string, kind: T["kind"]): T => {
	const found = ALL.find((entry) => entry.key === key)?.task;
	if (found?.kind !== kind) throw new Error(`Missing ${kind} task ${key}`);
	return JSON.parse(JSON.stringify(found).replace(/\u00a0/g, " ")) as T;
};
const numbers = (text: string): number[] =>
	(text.match(/\d+(?:,\d+)?/g) ?? []).map((n) => Number(n.replace(",", ".")));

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
			for (const task of [...studioLesson(lesson.id).practice, ...bonusTasks(lesson)])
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
		for (const ids of lists) expect(new Set(ids).size).toBe(3);
		expect(lists.flat()).toHaveLength(FORMER_TASKS);
	});
});
/** Counted in version 0.1. */
const FORMER_TASKS = 132;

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
			for (const near of [right - 1, right + 1, right * 10, right / 10])
				expect(solves(task, String(near).replace(".", ","))).toBe(false);
			expect(task.explain.replace(/\u00a0/g, " ")).toContain(answers[0]);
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
	const typed = (key: string, answer: number) =>
		expect(task<TypeTask>(key, "type").answers[0]).toBe(
			String(answer).replace(".", ","),
		);
	it("bg5-erkenntnisweg: tests the hypothesis against every result", () => {
		const t = task<ChoiceTask>("bg5-erkenntnisweg/heat", "choice");
		const [claim, ...results] = lines(t);
		expect(claim).toContain("Je wärmer das Wasser, desto mehr Gas");
		// "Schlaff" means no gas at all.
		const gas = results.slice(0, 3).map((line) => numbers(line)[1] ?? 0);
		const rising = gas.every((width, i) => i === 0 || width > gas[i - 1]);
		expect(results[2]).toContain("schlaff");
		expect(t.answer).toContain(rising ? "bestätigt" : "widerlegt");
	});
	it("bg5-arbeitstechniken: weighs one seed", () => {
		const t = task<TypeTask>("bg5-arbeitstechniken/bean", "type");
		const [bowl, full] = numbers(t.question);
		expect(t.question).toContain("acht Bohnensamen");
		typed("bg5-arbeitstechniken/bean", (full - bowl) / 8);
	});
	it("bg5-arbeitstechniken: reads the thermometer once it stands still", () => {
		const t = task<ChoiceTask>("bg5-arbeitstechniken/wait", "choice");
		const degrees = lines(t).slice(1, 5).map((line) => numbers(line)[1]);
		expect(degrees[3]).toBe(degrees[2]);
		expect(numbers(t.answer)).toEqual([degrees[3]]);
		const mean = degrees.reduce((a, b) => a + b, 0) / 4;
		expect(t.wrong).toContain(`etwa ${Math.round(mean)} °C`);
	});
	it("bg5-fehlerquellen: finds the second difference between the glasses", () => {
		const t = task<ChoiceTask>("bg5-fehlerquellen/sugar", "choice");
		const [one, two] = lines(t)
			.slice(1, 3)
			.map((line) => line.split(": ")[1].split(", "));
		expect(one.flatMap((part, i) => (part === two[i] ? [] : [i]))).toEqual([0, 3]);
		expect(one[3]).toContain("umgerührt");
		expect(t.answer).toContain("umrühren");
	});
	it("bg5-fehlerquellen: trusts the group with the smaller spread", () => {
		const t = task<ChoiceTask>("bg5-fehlerquellen/spread", "choice");
		const [a, b] = lines(t)
			.slice(1, 3)
			.map((line) => Math.max(...numbers(line)) - Math.min(...numbers(line)));
		expect(t.answer).toContain(a < b ? "Gruppe A" : "Gruppe B");
		expect(numbers(t.explain)).toEqual([a, b]);
	});
	it("bg5-nachweise: crisps hold starch and fat", () => {
		const t = task<ChoiceTask>("bg5-nachweise/chips", "choice");
		const both = lines(t)
			.slice(1, 4)
			.filter((l) => l.includes("blauschwarz") && !l.includes("kein Fettfleck"));
		expect(both.map((line) => line.split(":")[0])).toEqual([t.answer]);
	});
	it("bg5-mikroskop: enlarges one cell of the row", () => {
		const t = task<TypeTask>("bg5-mikroskop/size", "type");
		const [row, power] = numbers(t.question);
		expect(t.question).toContain("Fünf Zellen");
		typed("bg5-mikroskop/size", (row * power) / 5);
	});
	it("bg5-modelle: goes back from the model to the eye", () => {
		const t = task<TypeTask>("bg5-modelle/eye", "type");
		const [width] = numbers(t.question);
		expect(t.question).toContain("fünfmal so groß");
		typed("bg5-modelle/eye", (width * 10) / 5);
	});
	it("bg5-zellen: tells three cells apart by wall and chloroplasts", () => {
		const t = task<ChoiceTask>("bg5-zellen/three", "choice");
		const origin = lines(t)
			.slice(1, 4)
			.map((line, i) => {
				const wall = !line.includes("keine Zellwand");
				const green = !line.includes("keine Chloroplasten");
				const name = !wall ? "Mundschleimhaut" : green ? "Wasserpest" : "Zwiebelhaut";
				return `${i + 1} ${name}`;
			});
		expect(t.answer).toBe(origin.join(", "));
	});
	it("bg5-gewebe-organe: climbs one level at a time", () => {
		const { parts } = task<OrderTask>("bg5-gewebe-organe/tree", "order");
		const level = [/^Chloroplast$/, /Zelle$/, /Gewebe/, /^ein Blatt$/, /baum$/];
		expect(parts.map((p) => level.findIndex((l) => l.test(p)))).toEqual([
			0, 1, 2, 3, 4,
		]);
	});
	it("bg5-reaktionszeit: compares two ways", () => {
		const t = task<TypeTask>("bg5-reaktionszeit/phone", "type");
		const [, perSecond, careful, phone] = numbers(t.question);
		// 15 km/h are 15 000 m in 3600 s.
		expect(Math.round(15000 / 3600)).toBe(perSecond);
		typed("bg5-reaktionszeit/phone", perSecond * (phone - careful));
	});
	it("bg5-reaktionszeit: practice shortens the fall, the question makes it longer", () => {
		const t = task<ChoiceTask>("bg5-reaktionszeit/asked", "choice");
		const fall = lines(t).slice(1, 6).map((line) => numbers(line)[1]);
		for (const i of [1, 2, 3]) expect(fall[i]).toBeLessThan(fall[i - 1]);
		expect(fall[4]).toBeGreaterThan(fall[3]);
	});
	it("bg5-sinne-schuetzen: halves the time with every 3 dB", () => {
		const t = task<TypeTask>("bg5-sinne-schuetzen/band", "type");
		const [limit, step, band] = numbers(t.question);
		expect(t.question).toContain("acht Stunden");
		typed("bg5-sinne-schuetzen/band", (8 * 60) / 2 ** ((band - limit) / step));
	});
	it("bg5-energiebedarf: two hours on the bike instead of the chair", () => {
		const t = task<TypeTask>("bg5-energiebedarf/bike", "type");
		const [sitting, cycling] = numbers(t.question);
		expect(t.question).toContain("zwei Stunden");
		typed("bg5-energiebedarf/bike", 2 * (cycling - sitting));
	});
	it("bg5-naehrstoffe: works out both portions", () => {
		const t = task<ChoiceTask>("bg5-naehrstoffe/label", "choice");
		const [per100, nuts, crackers, nutGrams, crackerGrams] = numbers(t.question);
		expect(per100).toBe(100);
		const [nutEnergy, crackerEnergy] = [
			(nuts * nutGrams) / 100,
			(crackers * crackerGrams) / 100,
		];
		expect(crackerEnergy).toBeGreaterThan(nutEnergy);
		expect(numbers(t.answer)).toEqual([crackerEnergy, nutEnergy]);
	});
	it("bg5-ausgewogen-essen: compares the fat with a third of the energy", () => {
		const t = task<TypeTask>("bg5-ausgewogen-essen/fat", "type");
		const [all, fat] = numbers(t.question);
		typed("bg5-ausgewogen-essen/fat", fat - all / 3);
	});
	it("bg5-oberflaeche: counts the new faces", () => {
		const t = task<TypeTask>("bg5-oberflaeche/cube", "type");
		const [length, width, height, surface, edge] = numbers(t.question);
		expect(2 * (length * width + length * height + width * height)).toBe(surface);
		const cubes = (length * width * height) / edge ** 3;
		expect(cubes).toBe(4);
		typed("bg5-oberflaeche/cube", cubes * 6 * edge ** 2 - surface);
	});
	it("bg5-atmung: keeps five parts of every hundred", () => {
		const t = task<TypeTask>("bg5-atmung/sip", "type");
		const [part, before, again, after, breath] = numbers(t.question);
		expect(again).toBe(part);
		typed("bg5-atmung/sip", ((before - after) * breath) / part);
	});
	it("bg5-puls-atmung: the longer count gives the lower pulse", () => {
		const t = task<ChoiceTask>("bg5-puls-atmung/minute", "choice");
		const short = numbers(lines(t)[1]).at(-1) ?? 0;
		const long = numbers(lines(t)[2]).at(-1) ?? 0;
		expect(short % 4).toBe(0);
		expect(long).toBeLessThan(short);
	});
	it("bg5-herz-gesund: fills the week up to seven times sixty", () => {
		const t = task<TypeTask>("bg5-herz-gesund/weekend", "type");
		const [aDay, aWeek, ...days] = numbers(t.question);
		expect(aWeek).toBe(7 * aDay);
		expect(days).toHaveLength(5);
		typed("bg5-herz-gesund/weekend", aWeek - days.reduce((a, b) => a + b, 0));
	});
	it("bg5-herz-gesund: the trained heart moves more blood and beats less", () => {
		const t = task<TypeTask>("bg5-herz-gesund/trained", "type");
		const [minute, a, b] = numbers(t.question);
		typed("bg5-herz-gesund/trained", minute / Math.max(a, b));
		expect(Number.isInteger(minute / Math.min(a, b))).toBe(true);
	});
	it("bg5-zyklus-befruchtung: counts 28 days in May", () => {
		const t = task<TypeTask>("bg5-zyklus-befruchtung/calendar", "type");
		const [start, length] = numbers(t.question);
		const next = new Date(Date.UTC(2026, 4, start + length));
		expect(t.answers[0]).toBe(`${next.getUTCDate()}. Mai`);
		expect(next.getUTCMonth()).toBe(4);
	});
	it("bg5-pubertaet: finds the year with the largest growth", () => {
		const t = task<ChoiceTask>("bg5-pubertaet/spurt", "choice");
		const rows = lines(t).slice(1, 6).map(numbers);
		const gains = rows.slice(1).map(([age, height], i) => ({
			name: `zwischen ${rows[i][0]} und ${age} Jahren`,
			gain: height - rows[i][1],
		}));
		const best = Math.max(...gains.map((g) => g.gain));
		expect(gains.filter((g) => g.gain === best).map((g) => g.name)).toEqual([
			t.answer,
		]);
		expect([t.answer, ...t.wrong].sort()).toEqual(gains.map((g) => g.name).sort());
	});
	it("bg5-pflanzenfamilien: groups by the flower, not by height or colour", () => {
		const t = task<ChoiceTask>("bg5-pflanzenfamilien/pair", "choice");
		const four = lines(t)
			.slice(1, 5)
			.filter((l) => l.includes("4 Kronblätter über Kreuz, 6 Staubblätter"));
		expect(`Nummer ${four.map((l) => l.split(" ")[1][0]).join(" und ")}`).toBe(
			t.answer,
		);
	});
	it("bg5-bestimmen: walks the key and finds the wrong turn", () => {
		const t = task<ChoiceTask>("bg5-bestimmen/path", "choice");
		const key = Object.fromEntries(
			lines(t)
				.slice(0, 3)
				.map((line, i) => {
					const [, yes, no] = /Ja: ([^.]+)\. Nein: ([^.]+)\./.exec(line) ?? [];
					return [`Frage ${i + 1}`, { yes, no }];
				}),
		);
		// A dandelion: many florets in one head, milky sap.
		const way: string[] = [];
		for (let at = "Frage 1"; key[at]; at = key[at].yes) way.push(at);
		const last = way[way.length - 1];
		expect(key[last].yes).toBe("Löwenzahn");
		// Every question answered wrongly alone, and where that would end.
		const wrongTurn = way.filter((at) => key[at].no === "Margerite");
		expect(wrongTurn.map((at) => `bei ${at}`)).toEqual([t.answer]);
	});
	it("bg5-bewirtschaftung: no cut while the birds are breeding", () => {
		const t = task<ChoiceTask>("bg5-bewirtschaftung/nest", "choice");
		// Months in tenths: early, middle, late.
		const day = (text: string): number => {
			const [, part, month] = /(Anfang|Mitte|Ende) (Mai|Juni|Juli)/.exec(text) ?? [];
			return (
				["Mai", "Juni", "Juli"].indexOf(month) +
				{ Anfang: 0, Mitte: 0.5, Ende: 0.9 }[part as "Anfang"]
			);
		};
		const [from, to] = lines(t)[0].split(" bis ").map(day);
		expect([from, to]).toEqual([0.5, 2]);
		expect(day(t.answer)).toBeGreaterThan(to);
		const [often, june, never] = t.wrong;
		expect(day(often) + 5 / 4.3).toBeGreaterThan(from);
		expect(day(june)).toBeGreaterThan(from);
		expect(day(june)).toBeLessThan(to);
		expect(never).toContain("gar kein Schnitt");
	});
});
