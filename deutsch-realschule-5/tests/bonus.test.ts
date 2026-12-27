import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { STUDIO, studioLesson } from "../src/studio/content";
import { laidOut, nearly, optionsOf, solves } from "../src/studio/engine";
import { FORMER_LEVEL_2 } from "../src/studio/former-level";
import { bonusTasks, isBonus, requiredTasks, taskRow } from "../src/studio/stars";
import type {
	ChoiceTask,
	OrderTask,
	PracticeTask,
	TapTask,
	WriteTask,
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
const quoted = (text: string): string[] =>
	[...text.matchAll(/„([^“]+)“/g)].map((m) => m[1]);
const words = (text: string): string[] => text.match(/[\p{L}\d]+/gu) ?? [];

/** "Der letzte" is a part of the word here, not one of the answers. */
const PART_OF_A_WORD = "d5-wortbildung/article";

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
	// The page mixes the answers, so "der dritte Satz" would name another one.
	it.each(LESSONS.map((l) => l.id))("%s names answers by their words", (id) => {
		const place =
			/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]?\b(?! (Kapitel|Schritt|Buchstabe|Sicht|Silbe))/iu;
		for (const task of taskRow(lessonOf(id)))
			if (task.kind === "choice" && `${id}/${task.id}` !== PART_OF_A_WORD)
				expect(task.explain.replace(/„[^“]*“/g, "")).not.toMatch(place);
	});
	it.each(ALL)("$key is no guess", ({ task }) => {
		expect(task.tip.length).toBeGreaterThan(15);
		expect(task.explain.length).toBeGreaterThan(25);
		if (task.kind === "choice") {
			expect(task.wrong.length).toBeGreaterThanOrEqual(2);
			expect(new Set([task.answer, ...task.wrong]).size).toBe(
				task.wrong.length + 1,
			);
		}
		if (task.kind === "tap") {
			expect(task.segments.length).toBeGreaterThanOrEqual(
				task.answers.length === 1 ? 5 : 4,
			);
			expect(new Set(task.segments).size).toBe(task.segments.length);
		}
		if (task.kind === "order") {
			expect(task.parts.length).toBeGreaterThanOrEqual(4);
			expect(new Set(task.parts).size).toBe(task.parts.length);
		}
		if (task.kind === "write")
			for (const right of task.accept) {
				expect(task.question).not.toContain(right);
				expect(task.tip).not.toContain(right);
			}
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
			).toBeGreaterThan(choices.length / 5);
	});
	it("knows the tasks of the former level 2", () => {
		const lists = Object.values(FORMER_LEVEL_2).map((ids) => ids.split(" "));
		expect(Object.keys(FORMER_LEVEL_2)).toEqual(LESSONS.map((l) => l.id));
		expect(lists.flat()).toHaveLength(115);
		for (const ids of lists) {
			expect([3, 4]).toContain(ids.length);
			expect(new Set(ids).size).toBe(ids.length);
		}
	});
});

describe("answers that are typed or put in order", () => {
	const typed = task<WriteTask>("d5-kommas/set", "write");
	it("forgives spaces, quotation marks and a missing full stop, nothing else", () => {
		const [right] = typed.accept;
		expect(solves(typed, right)).toBe(true);
		expect(solves(typed, `  ${right.replace(/ /g, "  ").slice(0, -1)} `)).toBe(true);
		expect(solves(typed, `„${right}“`)).toBe(true);
		expect(solves(typed, right.replace(/, /g, " ,"))).toBe(true);
		expect(solves(typed, right.replace("Mira,", "Mira"))).toBe(false);
		expect(solves(typed, right.replace("Papier", "papier"))).toBe(false);
		expect(solves(typed, "")).toBe(false);
	});
	it("says what is nearly right, but not for a copy of the task", () => {
		const [right] = typed.accept;
		expect(nearly(typed, right.replace("Mira,", "Mira"))).toContain("Zeichen");
		expect(nearly(typed, right.replace("Papier", "papier"))).toContain(
			"große und kleine Buchstaben",
		);
		expect(nearly(typed, quoted(typed.question)[0])).toBe("");
		expect(nearly(typed, "etwas ganz anderes")).toBe("");
		expect(nearly(typed, "")).toBe("");
	});
	it.each(ALL.filter(({ task }) => task.kind === "write"))(
		"$key takes every accepted spelling and names it",
		({ task }) => {
			const { accept, question, explain } = task as WriteTask;
			for (const right of accept) expect(solves(task, right)).toBe(true);
			for (const part of quoted(question)) expect(solves(task, part)).toBe(false);
			const said = explain.replace(/(\p{L})-(\p{L})/gu, "$1$2").toLowerCase();
			for (const word of words(accept[0].replace(/-/g, "")))
				if (!question.includes(word))
					expect(said, word).toContain(word.toLowerCase());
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

	it("d5-medienwahl: only one offer fits age and bedtime", () => {
		const t = task<ChoiceTask>("d5-medienwahl/bedtime", "choice");
		expect(t.question).toContain("ist sechs");
		expect(t.question).toContain("um halb acht ins Bett");
		const film = t.wrong.find((o) => o.includes("Film")) ?? "";
		const [age, hour, length] = numbers(film);
		expect(age).toBe(6);
		const end = hour * 60 + length;
		expect(end).toBeGreaterThan(19 * 60 + 30);
		expect(t.explain).toContain(
			`${Math.floor(end / 60)}:${String(end % 60).padStart(2, "0")} Uhr`,
		);
		const talk = t.wrong.find((o) => o.includes("Interview")) ?? "";
		expect(numbers(talk)[0]).toBeGreaterThan(6);
		// The offers are those of the lesson.
		const { material } = lessonOf("d5-medienwahl");
		expect(material).toContain("65 Minuten, Abenteuerfilm ab 6 Jahren, 19 Uhr");
		expect(material).toContain("verständlich ab 9 Jahren");
	});
	it("d5-sachtext: reads the plan row by row", () => {
		const t = task<TapTask>("d5-sachtext/rows", "tap");
		const plan = [...t.question.matchAll(/(\S+) – (\S+) – (Raum\s3|Aula) – (\d+)\sUhr/g)].map(
			([, day, what, where, hour]) => ({ day, what, where, hour }),
		);
		expect(plan).toHaveLength(3);
		const hour = (what: string) => plan.find((r) => r.what === what)?.hour;
		const truth = [
			plan.filter((r) => r.where !== "Aula").length === 2,
			hour("Chor") === hour("Schach"),
			hour("Theater") === hour("Schach"),
			plan.some((r) => r.day === "Donnerstag" && r.where === "Aula"),
		];
		expect(t.segments).toEqual([
			"Raum 3 wird an zwei Tagen gebraucht.",
			"Chor und Schach beginnen zur gleichen Zeit.",
			"Theater und Schach beginnen zur gleichen Zeit.",
			"Am Donnerstag ist die Aula belegt.",
		]);
		expect(t.answers).toEqual(truth.flatMap((yes, i) => (yes ? [i] : [])));
	});

	it("d5-adjektive: compares the measures", () => {
		const jumps = task<ChoiceTask>("d5-adjektive/order", "choice");
		const [ari, mira, tom] = numbers(jumps.question);
		expect(mira).toBeGreaterThan(ari);
		expect(tom).toBe(ari);
		expect(jumps.answer).toBe(
			"Mira springt am weitesten, Tom springt so weit wie Ari.",
		);
		const dogs = task<WriteTask>("d5-adjektive/compare", "write");
		const [milo, keks] = numbers(dogs.question);
		expect(keks).toBeLessThan(milo);
		const { material } = lessonOf("d5-adjektive");
		expect(material).toContain(`Milo: ${milo} cm`);
		expect(material).toContain(`Keks: ${keks} cm`);
		expect(solves(dogs, "Keks ist kleiner wie Milo.")).toBe(false);
	});
	it("d5-woerterbuch: sorts like a dictionary", () => {
		const { parts } = task<OrderTask>("d5-woerterbuch/fourth", "order");
		expect([...parts].sort((a, b) => a.localeCompare(b, "de"))).toEqual(parts);
	});


	it.each([
		["d5-ueberarbeiten/repair", ["sortieren", "Bücher"]],
		["d5-dehnung/tiger", ["Tiger", "liegt"]],
		["d5-schaerfung/cat", ["Katze", "Decke"]],
		["d5-verlaengern/forest", ["Wald", "Bäume"]],
		["d5-gross-und-s/both", ["weiß", "dass"]],
		["d5-wortarten/single", ["Ein", "brauner", "Hund", "schläft"]],
	])("%s: changes these words and no other", (key, mended) => {
		const t = task<WriteTask>(key, "write");
		const before = words(quoted(t.question)[0]);
		const after = words(t.accept[0]);
		expect(after).toHaveLength(before.length);
		expect(after.filter((word, i) => word !== before[i])).toEqual(mended);
	});
	it("d5-kommas: adds two commas and nothing else", () => {
		const t = task<WriteTask>("d5-kommas/set", "write");
		expect(t.accept[0].replace(/,/g, "")).toBe(quoted(t.question)[0]);
		expect(t.accept[0].match(/,/g)).toHaveLength(2);
	});
	it("d5-satzglieder and d5-satzbau: keep every word of the sentence", () => {
		const bag = (text: string) => words(text.toLowerCase()).sort();
		const move = task<WriteTask>("d5-satzglieder/move", "write");
		expect(bag(move.accept[0])).toEqual(bag(quoted(move.question)[0]));
		const join = task<WriteTask>("d5-satzbau/join", "write");
		for (const right of join.accept)
			expect(bag(right)).toEqual(
				[...bag(quoted(join.question)[1]), "weil"].sort(),
			);
	});
	it("d5-pronomen: the pronoun agrees with the noun and the verb comes last", () => {
		const t = task<WriteTask>("d5-pronomen/relative", "write");
		const [first, second] = quoted(t.question)[0].split(". ");
		const [article, noun, verb, adjective] = words(second);
		expect(first.endsWith(noun)).toBe(true);
		expect(t.accept[0]).toBe(
			`${first}, ${article.toLowerCase()} ${adjective} ${verb}.`,
		);
		expect(solves(t, t.accept[0].replace(" der ", " das "))).toBe(false);
		expect(nearly(t, t.accept[0].replace(",", ""))).toContain("Zeichen");
	});
	it("d5-pronomen: all four kinds stand in one sentence", () => {
		const t = task<TapTask>("d5-pronomen/four", "tap");
		const kinds = ["Dieses", "das", "meinem", "dir."];
		expect(t.segments.filter((s) => kinds.includes(s))).toEqual(kinds);
		expect(t.answers.map((i) => t.segments[i])).toEqual(["Dieses", "das"]);
	});
	it("d5-zeitformen: the tenses run from the past to the future", () => {
		const { parts } = task<OrderTask>("d5-zeitformen/timeline", "order");
		const tense = (text: string): number =>
			[/ hatten .*t\.$/, / kamen /, / zählen /, / werden .*en\.$/].findIndex(
				(form) => form.test(text),
			);
		expect(parts.map(tense)).toEqual([0, 1, 2, 3]);
		const before = task<WriteTask>("d5-zeitformen/before", "write");
		expect(solves(before, "verpasst hatte")).toBe(true);
		for (const wrong of ["verpasste", "verpasst hat", "hatte verpasst"])
			expect(solves(before, wrong)).toBe(false);
	});
	it("d5-wortbildung: takes the two forms with or without signs", () => {
		const t = task<WriteTask>("d5-wortbildung/forms", "write");
		for (const typed of [
			"schwamm, geschwommen",
			"schwamm,geschwommen",
			"schwamm - geschwommen",
			"schwimmen – schwamm – geschwommen",
		])
			expect(solves(t, typed), typed).toBe(true);
		for (const typed of ["schwomm, geschwommen", "geschwommen, schwamm", "schwamm"])
			expect(solves(t, typed), typed).toBe(false);
	});
	it("d5-satzglieder: both objects and nothing else", () => {
		const t = task<TapTask>("d5-satzglieder/objects", "tap");
		const dative = t.segments.findIndex((s) => s.startsWith("dem "));
		const accusative = t.segments.findIndex((s) => s.startsWith("das "));
		expect(t.answers).toEqual([dative, accusative]);
	});
	it("d5-gross-und-s: only the polite forms get a capital", () => {
		const t = task<TapTask>("d5-gross-und-s/polite", "tap");
		const forms = t.segments.flatMap((s, i) => (/ (sie|ihnen)$/.test(s) ? [i] : []));
		// The books lie in the yard, not Frau Kaya.
		const books = t.segments.findIndex((s) => s.includes("liegen"));
		expect(t.answers).toEqual(forms.filter((i) => i !== books));
	});
	it("d5-klang: the missing word rhymes", () => {
		const t = task<WriteTask>("d5-klang/rhyme", "write");
		const end = /auf das (\p{L}+)\./u.exec(t.question)?.[1] ?? "";
		expect(end.slice(1)).toBe(t.accept[0].slice(1));
	});
	it("quotes the lesson where a task leans on its text", () => {
		expect(lessonOf("d5-figuren").material).toContain("Leila rückte zur Seite");
		expect(lessonOf("d5-weiterschreiben").material).toContain("rote Schnur");
		expect(STUDIO).toHaveLength(LESSONS.length);
		expect(studioLesson("d5-film").bonus[1].kind).toBe("order");
	});
});
