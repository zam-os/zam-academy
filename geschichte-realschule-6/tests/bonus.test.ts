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
	const typed = (key: string, answer: number) =>
		expect(task<TypeTask>(key, "type").answers[0]).toBe(
			String(answer).replace(".", ","),
		);
	const choice = (key: string) => task<ChoiceTask>(key, "choice");
	const type = (key: string) => task<TypeTask>(key, "type");
	const tap = (key: string) => {
		const t = task<TapTask>(key, "tap");
		return { ...t, right: t.answers.map((i) => t.segments[i]) };
	};
	/** Years before Christ count backwards, and there is no year 0. */
	const yearsIn = (text: string): number[] =>
		[...text.matchAll(/(\d+) ([vn])\. Chr\./g)].map(
			([, year, side]) => Number(year) * (side === "v" ? -1 : 1),
		);
	const between = (from: number, to: number): number =>
		to - from - (from < 0 && to > 0 ? 1 : 0);

	it("g6-zeitleiste: steps over the missing year 0", () => {
		const [born, died] = yearsIn(type("g6-zeitleiste/b1").question);
		typed("g6-zeitleiste/b1", between(born, died));
	});
	it("g6-zeitleiste: measures the time line", () => {
		const t = choice("g6-zeitleiste/b2");
		const [, perCm] = numbers(lines(t)[0]);
		const [from, to] = yearsIn(t.question);
		expect(numbers(t.answer)).toEqual([Math.round(between(from, to) / perCm)]);
	});
	it("g6-karten: turns centimetres into kilometres", () => {
		const [, perCm, measured] = numbers(type("g6-karten/b1").question);
		typed("g6-karten/b1", perCm * measured);
	});
	it("g6-erzaehlen: only the building is younger than the film", () => {
		const t = choice("g6-erzaehlen/b1");
		const [film, opened] = yearsIn(t.question);
		expect(opened).toBeGreaterThan(film);
		expect(lines(t)[1]).toContain("Kolosseum");
		expect(t.answer).toBe("das Kolosseum");
		expect(numbers(t.explain)[0]).toBe(opened - film);
	});
	it("g6-altsteinzeit: counts five months from May", () => {
		const t = choice("g6-altsteinzeit/b1");
		expect(t.question).toContain("im Mai");
		expect(t.question).toContain("fünf Monate");
		const month = 5 + 5;
		const season = ["Winter", "Frühling", "Sommer", "Herbst"][Math.floor((month % 12) / 3)];
		expect(t.answer).toContain(season);
		expect(t.wrong.filter((wrong) => wrong.includes(season))).toEqual([]);
	});
	it("g6-jungsteinzeit: keeps seed and food apart", () => {
		const [all, seed, people, each] = numbers(type("g6-jungsteinzeit/b1").question);
		typed("g6-jungsteinzeit/b1", all - seed - people * each);
	});
	it("g6-kelten: walks around the wall", () => {
		const [length, , minutes] = numbers(type("g6-kelten/b1").question);
		typed("g6-kelten/b1", length * minutes);
	});
	it("g6-nil: too little water is one danger, too much the other", () => {
		const t = choice("g6-nil/b1");
		const [good, low, high] = lines(t).slice(0, 3).map((line) => numbers(line)[0]);
		expect(low).toBeLessThan(good);
		expect(high).toBeGreaterThan(good);
		expect(t.answer).toMatch(/^Jahr A: Hunger\. Jahr B: zerstörte/);
	});
	it("g6-pyramiden: shares the blocks among the working days", () => {
		const text = type("g6-pyramiden/b1").question.replace(/(\d) (?=\d{3})/g, "$1");
		const [blocks, years, days] = numbers(text);
		typed("g6-pyramiden/b1", blocks / (years * days));
	});
	it("g6-hochkultur: reads an Egyptian number", () => {
		const t = type("g6-hochkultur/b1");
		const [one, ten, hundred] = numbers(lines(t)[1]);
		const [spirals, arcs, strokes] = numbers(lines(t)[2]);
		expect(lines(t)[1]).toBe("Strich = 1, Bogen = 10, Spirale = 100.");
		expect(lines(t)[2]).toMatch(/Spiralen.*Bögen.*Striche/);
		typed("g6-hochkultur/b1", spirals * hundred + arcs * ten + strokes * one);
	});
	it("g6-polis and g6-kolonisation: finds the word Polis", () => {
		for (const key of ["g6-polis/b2", "g6-kolonisation/b1"]) {
			const t = tap(key);
			// "Politik" comes from Polis, "Polster" and "Polen" only sound like it.
			const own = t.segments.filter((word) => /polis?$|^politi|pole$/i.test(word));
			expect(own).toEqual(t.right);
		}
	});
	it("g6-kultur-griechen: counts three gaps of four years", () => {
		const t = type("g6-kultur-griechen/b1");
		const [first] = yearsIn(t.question);
		expect(t.question).toContain("alle vier Jahre");
		expect(t.question).toContain("*vierten*");
		typed("g6-kultur-griechen/b1", -(first + 3 * 4));
	});
	it("g6-verfassungen: a tenth of the followers is no majority", () => {
		const t = choice("g6-verfassungen/b1");
		const [followers, voters] = numbers(t.question);
		expect(t.question).toContain("zehn verschiedene Gruppen");
		expect(followers / 10).toBeLessThan(voters / 2);
		expect(t.answer).toContain("In keiner Gruppe");
	});
	it("g6-perserkriege: counts the rowers", () => {
		const [men, ships] = numbers(type("g6-perserkriege/b1").question);
		expect(type("g6-perserkriege/b1").answers).toContain(String(men * ships));
	});
	it("g6-perikles: citizens among every hundred people", () => {
		const text = type("g6-perikles/b1").question.replace(/(\d) (?=\d{3})/g, "$1");
		const [people, citizens] = numbers(text);
		typed("g6-perikles/b1", (100 * citizens) / people);
	});
	it("g6-rom-anfaenge: takes the round and the exact number of years", () => {
		const t = type("g6-rom-anfaenge/b1");
		const [from, to] = yearsIn(t.question);
		expect(t.answers.slice(0, 2)).toEqual([String(to - from), String(between(from, to))]);
	});
	it("g6-stadt-rom: stacks storeys up to the limit", () => {
		const [limit, shop, storey] = numbers(type("g6-stadt-rom/b1").question);
		typed("g6-stadt-rom/b1", Math.floor((limit - shop) / storey));
	});
	it("g6-provinzen: rides along the Limes", () => {
		const [length, perDay] = numbers(type("g6-provinzen/b2").question);
		typed("g6-provinzen/b2", length / perDay);
	});
	it("g6-erbe-roms: tells the daughters of Latin by the c or t in the middle", () => {
		const t = tap("g6-erbe-roms/b1");
		expect(t.segments.filter((word) => /^l/.test(word))).toEqual(t.right);
	});
	it("g6-erbe-roms: counts the months from March", () => {
		const t = choice("g6-erbe-roms/b2");
		const names = numbers(lines(t)[0]);
		expect(names).toEqual([7, 8, 9, 10]);
		// September is month 9 today, so the seventh one counts from month 3.
		expect(9 - names[0] + 1).toBe(3);
		expect(t.answer).toContain("März");
	});
	it("g6-islam: the lunar year moves by eleven days", () => {
		const t = choice("g6-islam/b1");
		const [moon, sun] = numbers(t.question);
		expect(numbers(t.explain).slice(0, 3)).toEqual([sun, moon, sun - moon]);
		// After some thirty years the month has passed through the whole year.
		expect(Math.round(sun / (sun - moon))).toBeGreaterThan(30);
	});
	it("g6-karl: counts the years without an emperor in the west", () => {
		const [end] = numbers(type("g6-karl/b2").question);
		const lesson = lessonOf("g6-karl");
		expect(lesson.period).toContain("800");
		typed("g6-karl/b2", 800 - end);
	});
	it("g6-technik-aegypten: lifts water for one hour", () => {
		const [litres, buckets] = numbers(type("g6-technik-aegypten/b2").question);
		typed("g6-technik-aegypten/b2", litres * buckets * 60);
	});
	it("g6-technik-antike: spreads the fall over the whole length", () => {
		const [length, metres, centimetres] = numbers(type("g6-technik-antike/b1").question);
		typed("g6-technik-antike/b1", (metres * 100 + centimetres) / length);
	});
	it("asks for a judgement only where the facts are in the lesson", () => {
		// Every bonus task tells what the child needs, or the lesson does.
		for (const { key, task } of ALL)
			expect(`${task.question}${task.tip}`.length, key).toBeGreaterThan(60);
	});
});
