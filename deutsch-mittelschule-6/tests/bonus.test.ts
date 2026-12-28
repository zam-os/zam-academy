import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { STUDIO, studioLesson } from "../src/studio/content";
import { laidOut, nearly, optionsOf, solves } from "../src/studio/engine";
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

/** A place in the text that every child sees, not among the mixed answers. */
const NOT_AN_ANSWER: string[] = [];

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
			/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]?\b(?! (Kapitel|Schritt|Buchstabe|Sicht|Silbe|Person|Position|Klasse))/iu;
		for (const task of taskRow(lessonOf(id)))
			if (task.kind === "choice" && !NOT_AN_ANSWER.includes(`${id}/${task.id}`))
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
});

describe("answers that are typed or put in order", () => {
	const typed = task<WriteTask>("d6-kommas/double", "write");
	it("forgives spaces, quotation marks and a missing full stop, nothing else", () => {
		const [right] = typed.accept;
		expect(solves(typed, right)).toBe(true);
		expect(solves(typed, `  ${right.replace(/ /g, "  ").slice(0, -1)} `)).toBe(true);
		expect(solves(typed, `„${right}“`)).toBe(true);
		expect(solves(typed, right.replace(/, /g, " ,"))).toBe(true);
		expect(solves(typed, right.replace("ankamen,", "ankamen"))).toBe(false);
		expect(solves(typed, right.replace("Kuchen", "kuchen"))).toBe(false);
		expect(solves(typed, "")).toBe(false);
	});
	it("says what is nearly right, but not for a copy of the task", () => {
		const [right] = typed.accept;
		expect(nearly(typed, right.replace("ankamen,", "ankamen"))).toContain("Zeichen");
		expect(nearly(typed, right.replace("Kuchen", "kuchen"))).toContain(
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
	it("d6-medienzeit: only what does not run beside it takes extra time", () => {
		const t = task<ChoiceTask>("d6-medienzeit/clock", "choice");
		const [hour, minute, film, chat, music] = numbers(t.question);
		expect(t.question).toContain(`Nebenbei chattet er ${chat} Minuten`);
		const clock = (more: number) => {
			const end = hour * 60 + minute + more;
			return `um ${Math.floor(end / 60)}:${String(end % 60).padStart(2, "0")} Uhr`;
		};
		expect(t.answer).toBe(clock(film + music));
		expect(t.wrong).toEqual([clock(film + chat + music), clock(film)]);
		const own = studioLesson("d6-medienzeit").own as ChoiceTask;
		const [play, game, song] = numbers(own.question);
		expect(own.answer).toBe(`${play + game} Minuten`);
		expect(own.wrong).toContain(`${play + game + song} Minuten`);
	});
	it("d6-sachtext: calculates with the table of the lesson", () => {
		const t = task<WriteTask>("d6-sachtext/wednesday", "write");
		const tuesday = Number(/Dienstag\D*(\d+)/.exec(lessonOf("d6-sachtext").material)?.[1]);
		expect(tuesday).toBe(12);
		expect(t.accept[0]).toBe(String(2 * tuesday));
		const weeks = task<TapTask>("d6-sachtext/compare", "tap");
		const [, all1, ball1, , all2, ball2] = numbers(weeks.question);
		expect([all1 === all2, ball2 < ball1]).toEqual([true, true]);
		expect(weeks.answers.map((i) => weeks.segments[i])).toEqual([
			"Insgesamt wurde in beiden Wochen gleich viel ausgeliehen.",
			"In Woche 2 wurden weniger Ballspiele ausgeliehen.",
		]);
	});
	it("d6-adjektive: compares the measures", () => {
		const t = task<TapTask>("d6-adjektive/allowed", "tap");
		const [heavyA, litresA, heavyB, litresB] = numbers(t.question);
		expect([heavyB > heavyA, litresA < litresB]).toEqual([true, true]);
		expect(t.answers.map((i) => t.segments[i])).toEqual([
			"B ist schwerer als A.",
			"A fasst weniger als B.",
		]);
		const own = studioLesson("d6-adjektive").own as WriteTask;
		const [m1, cm1, m2, cm2] = numbers(own.question);
		expect(m2 * 100 + cm2).toBeGreaterThan(m1 * 100 + cm1);
		expect(own.accept[0]).toBe("größer als");
		expect(solves(own, "größer wie")).toBe(false);
	});
	it("d6-fehlerkartei: fewer mistakes, but more for each word", () => {
		const t = task<ChoiceTask>("d6-fehlerkartei/unfair", "choice");
		const [wordsA, wrongA, wordsB, wrongB] = numbers(t.question);
		expect(wrongB * 2).toBe(wrongA);
		expect(wrongB / wordsB).toBeGreaterThan(wrongA / wordsA);
		// The strategy: a final sound that a longer form makes audible.
		const cards = task<TapTask>("d6-fehlerkartei/pattern", "tap");
		const hard = cards.segments.flatMap((s, i) => {
			const [wrong, right] = words(s);
			return wrong.toLowerCase() !== right.toLowerCase() ? [i] : [];
		});
		expect(cards.answers).toEqual(hard);
	});
	it.each([
		["d6-ueberarbeiten/verb", ["backen"]],
		["d6-aktiv-passiv/past", ["wurde"]],
		["d6-satzglieder/replace", ["sie", "ihm"]],
	])("%s: changes these words and no other", (key, mended) => {
		const t = task<WriteTask>(key, "write");
		const before = quoted(t.question)[0].replace("ihrem Bruder", "Bruder");
		const after = words(t.accept[0]);
		expect(after).toHaveLength(words(before).length);
		expect(after.filter((word, i) => word !== words(before)[i])).toEqual(mended);
	});
	it("d6-kommas: adds two commas and nothing else", () => {
		const t = task<WriteTask>("d6-kommas/double", "write");
		expect(t.accept[0].replace(/,/g, "")).toBe(quoted(t.question)[0]);
		expect(t.accept[0].match(/,/g)).toHaveLength(2);
		const own = studioLesson("d6-kommas").own as WriteTask;
		expect(own.accept[0].replace(/,/g, "")).toBe(quoted(own.question)[0]);
	});
	it("d6-satzverknuepfung: turns the sentence and keeps every word", () => {
		const bag = (text: string) => words(text.toLowerCase()).sort();
		const t = task<WriteTask>("d6-satzverknuepfung/turn", "write");
		const sentence = quoted(t.question)[0];
		for (const right of t.accept) expect(bag(right)).toEqual(bag(sentence));
		const [clause, main] = t.accept[0].split(", ");
		expect(sentence.toLowerCase()).toContain(clause.toLowerCase());
		// The verb leads the main clause that follows.
		expect(main).toMatch(/^grillen wir\.$/);
		const own = studioLesson("d6-satzverknuepfung").own as WriteTask;
		expect(bag(own.accept[0])).toEqual([...bag(quoted(own.question)[1]), "weil"].sort());
	});
	it("d6-woertliche-rede: puts the speaker into the middle", () => {
		const t = task<WriteTask>("d6-woertliche-rede/insert", "write");
		const [sentence, speaker] = quoted(t.question);
		const [first, ...rest] = sentence.split(" ");
		expect(t.accept).toEqual([`„${first}“, ${speaker}, „${rest.join(" ")}“`]);
	});
	it("d6-das-dass: welches fits for das only", () => {
		const t = task<WriteTask>("d6-das-dass/both", "write");
		const gaps = quoted(t.question)[0].match(/…/g) ?? [];
		expect(t.accept[0].split(" ")).toEqual(["dass", "das"]);
		expect(gaps).toHaveLength(2);
		for (const wrong of ["das dass", "das das", "dass dass"])
			expect(solves(t, wrong)).toBe(false);
	});
	it("d6-worttrennung: loses no letter and leaves no letter alone", () => {
		for (const [t, word] of [
			[task<WriteTask>("d6-worttrennung/long", "write"), "Abendessen"],
			[studioLesson("d6-worttrennung").own as WriteTask, "Küche"],
		] as const) {
			expect(t.question).toContain(word);
			expect(t.accept[0].replace(/-/g, "")).toBe(word);
			for (const part of t.accept[0].split("-")) expect(part.length).toBeGreaterThan(1);
		}
		const funny = task<ChoiceTask>("d6-worttrennung/funny", "choice");
		for (const option of [funny.answer, ...funny.wrong])
			expect(option.replace("-", "")).toBe("Blumentopferde");
	});
	it("d6-schaerfung: keeps all three equal letters", () => {
		const t = task<WriteTask>("d6-schaerfung/seam", "write");
		const [, one, two] = /: (\p{L}+) \+ (\p{L}+)\./u.exec(t.question) ?? [];
		expect(t.accept[0]).toBe(`der ${one}${two.toLowerCase()}`);
		expect(t.accept[0]).toContain("fff");
	});
	it("d6-nominalisierung: gives capitals to nouns only", () => {
		const t = task<WriteTask>("d6-nominalisierung/nouns", "write");
		const shouted = words(quoted(t.question)[0]);
		const written = words(t.accept[0]);
		expect(written.map((w) => w.toUpperCase())).toEqual(shouted);
		expect(written.slice(1).filter((w) => /^\p{Lu}/u.test(w))).toEqual([
			"Gute",
			"Spaß",
			"Feiern",
		]);
	});
	it("d6-zeitenfolge: the future needs an infinitive at the end", () => {
		const t = task<TapTask>("d6-zeitenfolge/future", "tap");
		const future = t.segments.flatMap((s, i) =>
			/^\P{L}*\p{L}.* (wird|werden) .*\p{Ll}+en\.$/u.test(s) ? [i] : [],
		);
		expect(t.answers).toEqual(future);
	});
	it("d6-woerterbuch: builds the plural with the ending of the entry", () => {
		const t = task<ChoiceTask>("d6-woerterbuch/entry", "choice");
		const [, noun, ending] = /„(\p{L}+), das; -s, -(\p{L}*)“/u.exec(t.question) ?? [];
		expect(t.answer).toBe(`die ${noun}${ending}`);
	});
	it("quotes the lesson where a task leans on its text", () => {
		expect(lessonOf("d6-weiterschreiben").material).toContain("roter Faden");
		expect(lessonOf("d6-rolle").material).toContain("Tasche");
		expect(STUDIO).toHaveLength(LESSONS.length);
		// The genitive object and the subjunctive are not part of Grade 6.
		const said = JSON.stringify(ALL.map(({ task }) => task));
		expect(said).not.toMatch(/Genitivobjekt|Konjunktiv|Futur II/);
	});
});

// Solved a second time from the words of the task, without looking at the
// marked answers: a word of every segment that has to be tapped.
const TAPPED: Record<string, string[]> = {
	"d6-vortrag/cut": ["Schriftart", "Sommer"],
	"d6-vorlesen/signals": ["Lippen", "auch noch"],
	"d6-gespraech/open": ["Was brauchst", "Wie geht"],
	"d6-rolle/motive": ["heimlich", "freundlich"],
	"d6-detektivgeschichte/askcare": ["Wer war", "Fenster"],
	"d6-detektivgeschichte/timeline": ["zu.", "offen."],
	"d6-lesespuren/proof": ["Schaufel", "Streusalz"],
	"d6-lesetagebuch/change": ["Milch", "repariert"],
	"d6-sachtext/compare": ["gleich viel", "weniger Ballspiele"],
	"d6-medienwahl/title": ["Biologin", "Bienen"],
	"d6-medienzeit/result": ["ohne Handy", "mit Handy"],
	"d6-chat/facts": ["gemein", "geworfen"],
	"d6-sage/signals": ["alter Zeit", "Noch heute"],
	"d6-belege/room": ["Schild", "winkte"],
	"d6-schreibplan/later": ["verkauften", "gewonnen"],
	"d6-weiterschreiben/inside": ["Angst", "aus der Hand"],
	"d6-tierbeschreibung/precise": ["Streifen", "Hinterbein"],
	"d6-dokument/space": ["Absätze", "Einzug"],
	"d6-formular/needless": ["Beruf", "Verein"],
	"d6-argumentieren/example": ["hatte Ben"],
	"d6-bericht/quote": ["Laut", "7:40"],
	"d6-sprachwahl/tone": ["ey!", "Tschüssikowski"],
	"d6-adjektive/allowed": ["schwerer", "weniger"],
	"d6-satzglieder/local": ["Musikraum"],
	"d6-verlaengern/nohelp": ["Bär", "Käse"],
	"d6-woerterbuch/synonym": ["rennt", "flitzt"],
	"d6-fehlerkartei/pattern": ["Walt", "Kruk", "schreipt"],
	"d6-zeitenfolge/future": ["schwimmen", "besuchen"],
	"d6-getrennt-zusammen/check": ["teilnehmen", "stattfinden"],
};
describe("every tapping task, solved again by its words", () => {
	const taps = LESSONS.flatMap((lesson) =>
		taskRow(lesson).flatMap((t) =>
			t.kind === "tap" ? [{ key: `${lesson.id}/${t.id}`, tap: t }] : [],
		),
	);
	it("covers all of them", () => {
		expect(taps.map((t) => t.key).sort()).toEqual(Object.keys(TAPPED).sort());
	});
	it.each(taps)("$key", ({ key, tap }) => {
		const found = tap.segments.flatMap((segment, i) =>
			TAPPED[key].some((w) => segment.toLowerCase().includes(w.toLowerCase()))
				? [i]
				: [],
		);
		expect(found).toEqual([...tap.answers].sort((a, b) => a - b));
	});
});
