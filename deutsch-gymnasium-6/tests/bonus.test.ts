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
	const typed = task<WriteTask>("d6-zeichensetzung/goat", "write");
	it("forgives spaces, quotation marks and a missing full stop, nothing else", () => {
		const [right] = typed.accept;
		expect(solves(typed, right)).toBe(true);
		expect(solves(typed, `  ${right.replace(/ /g, "  ").slice(0, -1)} `)).toBe(true);
		expect(solves(typed, `„${right}“`)).toBe(true);
		expect(solves(typed, right.replace(/, /g, " ,"))).toBe(true);
		expect(solves(typed, right.replace("ankam,", "ankam"))).toBe(false);
		expect(solves(typed, right.replace("Ziege", "ziege"))).toBe(false);
		expect(solves(typed, "")).toBe(false);
	});
	it("says what is nearly right, but not for a copy of the task", () => {
		const [right] = typed.accept;
		expect(nearly(typed, right.replace("ankam,", "ankam"))).toContain("Zeichen");
		expect(nearly(typed, right.replace("Ziege", "ziege"))).toContain(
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
	const own = <K extends ChoiceTask | WriteTask | TapTask | OrderTask>(id: string) =>
		studioLesson(id).own as K;
	it("d6-diskontinuierlich: calculates with the table of the lesson", () => {
		const said: Record<string, number> = {
			zwei: 2, vier: 4, sechs: 6, acht: 8, zwanzig: 20,
		};
		const votes = [
			...lessonOf("d6-diskontinuierlich").material.matchAll(
				/(Abenteuer|Tiere|Fantasie|Sachbuch) (\p{Ll}+)/gu,
			),
		].map(([, genre, count]) => [genre, said[count]] as const);
		expect(votes.map(([, count]) => count)).toEqual([8, 6, 4, 2]);
		expect(votes.reduce((sum, [, count]) => sum + count, 0)).toBe(20);
		const share = task<ChoiceTask>("d6-diskontinuierlich/share", "choice");
		const [, a, allA, , b, allB] = numbers(share.question);
		expect([a / allA, b / allB]).toEqual([1 / 2, 1 / 3]);
		expect((a + b) / (allA + allB)).toBeLessThan(1 / 2);
	});
	it("d6-diskontinuierlich: works with the times of a timetable", () => {
		const t = task<OrderTask>("d6-diskontinuierlich/duration", "order");
		const rides = t.parts.map((part) => {
			const [h1, m1, h2, m2] = numbers(part);
			return h2 * 60 + m2 - h1 * 60 - m1;
		});
		expect(rides).toEqual([15, 25, 35, 45]);
		const bus = own<ChoiceTask>("d6-diskontinuierlich");
		const by = 14 * 60 + 30;
		const intime = [
			...bus.question.matchAll(/([ABC]) \d+:\d+–(\d+):(\d+)/g),
		].flatMap(([, name, h, m]) => (Number(h) * 60 + Number(m) <= by ? [name] : []));
		expect(intime).toEqual(["A"]);
		expect(bus.answer).toContain("Fahrt A");
	});
	it("d6-medientagebuch: reads more on both days that began with reading", () => {
		const t = task<ChoiceTask>("d6-medientagebuch/pages", "choice");
		const days = t.question.split("\n").filter((line) => /Seiten/.test(line));
		const pages = (start: string) =>
			days.filter((d) => d.includes(start)).map((d) => numbers(d)[0]);
		expect(pages("erst lesen")).toHaveLength(2);
		expect(Math.min(...pages("erst lesen"))).toBeGreaterThan(
			Math.max(...pages("erst Clips")),
		);
	});
	it("d6-zeichensetzung: adds the commas and nothing else", () => {
		for (const [t, commas] of [
			[task<WriteTask>("d6-zeichensetzung/goat", "write"), 4],
			[own<WriteTask>("d6-zeichensetzung"), 1],
		] as const) {
			expect(t.accept[0].replace(/,/g, "")).toBe(quoted(t.question)[0]);
			expect(t.accept[0].match(/,/g)).toHaveLength(commas);
		}
	});
	it("d6-das-dass: adds three commas and one s", () => {
		const t = task<WriteTask>("d6-das-dass/song", "write");
		expect(t.accept[0].match(/,/g)).toHaveLength(3);
		expect(t.accept[0].replace(/,/g, "").replace("dass", "das")).toBe(
			quoted(t.question)[0],
		);
		// All four choices sound alike, and only one has the right order.
		const three = task<ChoiceTask>("d6-das-dass/triple", "choice");
		for (const option of [three.answer, ...three.wrong])
			expect(option.replace(/dass/g, "das")).toBe("Ich weiß, das das das falsche Seil ist.");
		expect(three.answer.match(/dass?/g)).toEqual(["dass", "das", "das"]);
	});
	// Only the words named here may change, all others stay as they are.
	it.each([
		["d6-dehnung/train", ["Sohn", "fährt", "Bahn", "Meer"]],
		["d6-schaerfung/scout", ["rennt", "Mütze", "Hütte"]],
		["d6-aehnliche-woerter/since", ["Seit", "fiel"]],
		["d6-schreibstrategien/bone", ["Hund", "träumt", "Berg"]],
		["d6-nominalisierung/swim", ["Nach", "Schwimmen", "Warmes"]],
	])("%s: changes these words and no other", (key, mended) => {
		const t = task<WriteTask>(key, "write");
		const before = words(quoted(t.question)[0]);
		const after = words(t.accept[0]);
		expect(after).toHaveLength(before.length);
		expect(after.filter((word, i) => word !== before[i])).toEqual(mended);
	});
	it("d6-ueberarbeiten: replaces the weak verb only", () => {
		const t = own<WriteTask>("d6-ueberarbeiten");
		const before = words(quoted(t.question)[0]);
		for (const right of t.accept) {
			const after = words(right);
			// "räumt … ein" and "stellt … zurück" bring their second part along.
			if (after.length > before.length) expect(["ein", "zurück"]).toContain(after.pop());
			expect(after).toHaveLength(before.length);
			expect(before.filter((word, i) => word !== after[i])).toEqual(["tut"]);
		}
		for (const verb of ["stellt", "legt", "schiebt", "steckt", "räumt", "bringt", "packt", "setzt"])
			expect(solves(t, `Nuri ${verb} das Buch ins Regal.`), verb).toBe(true);
		for (const verb of ["tut", "macht", "stellte"])
			expect(solves(t, `Nuri ${verb} das Buch ins Regal.`), verb).toBe(false);
	});
	it("d6-satzverknuepfung: puts the verb to the end and in front of the comma", () => {
		const t = task<WriteTask>("d6-satzverknuepfung/cold", "write");
		const [clause, main] = t.accept[0].split(", ");
		expect(clause).toMatch(/^Obwohl .* ist$/);
		expect(main).toMatch(/^springt Mila /);
	});
	it("d6-zeitformen: gives the future perfect its three parts", () => {
		const t = task<WriteTask>("d6-zeitformen/letter", "write");
		for (const right of t.accept) {
			expect(right).toMatch(/\bwird\b.*\bgeschrieben haben\.$/);
			expect(words(right).map((w) => w.toLowerCase()).sort()).toEqual(
				words("bis Montag wird Sami den Brief geschrieben haben")
					.map((w) => w.toLowerCase())
					.sort(),
			);
		}
	});
	it("d6-aktiv-passiv: turns the object into the subject and keeps the tense", () => {
		const t = task<WriteTask>("d6-aktiv-passiv/storm", "write");
		for (const right of t.accept) {
			expect(right).toMatch(/das Segel/i);
			expect(right).toContain("wurde");
			expect(right).toMatch(/zerrissen\.$/);
			expect(right).toMatch(/(vom|von dem|durch den) Sturm/i);
		}
	});
	it("d6-objekte: finds an object by its question, not by its preposition", () => {
		const t = task<ChoiceTask>("d6-objekte/ship", "choice");
		expect(t.question).toContain("auf dem Schiff auf das Schiff");
		// The verb asks with "auf" and the accusative; the dative names the place.
		expect(t.answer).toContain("Ortsangabe");
	});
	it("d6-oberbegriffe: every word of the row is a kind of the next one", () => {
		const t = task<ChoiceTask>("d6-oberbegriffe/tulip", "choice");
		const kinds: Record<string, string> = {
			Tulpe: "Blume", Blume: "Pflanze", Pflanze: "Lebewesen",
		};
		const rises = (row: string) => {
			const list = row.split(", ");
			return list.slice(1).every((word, i) => kinds[list[i]] === word);
		};
		expect(rises(t.answer)).toBe(true);
		for (const wrong of t.wrong) expect(rises(wrong), wrong).toBe(false);
	});
	it("quotes the lesson where a task leans on its text", () => {
		expect(STUDIO).toHaveLength(LESSONS.length);
		// The subjunctive is not part of Grade 6.
		expect(JSON.stringify(ALL.map(({ task }) => task))).not.toMatch(/Konjunktiv/);
	});
});

// Every typed answer, written down a second time from the words of the task.
const TYPED: Record<string, string> = {
	"d6-vorlesen/contrast": "Wer",
	"d6-erzaehlung/shout": "brüllte",
	"d6-ereignisbericht/crates": "Nachdem Leila die Kisten ausgepackt hatte, kam der Regen.",
	"d6-vorgang/passive": "Der Falz wird mit dem Finger nachgezogen.",
	"d6-ueberarbeiten/shelf": "Nuri stellt das Buch ins Regal.",
	"d6-sprachebenen/plan": "Könnten Sie mir bitte den Plan geben?",
	"d6-wortarten/plural": "Die alten Boote schaukeln dort.",
	"d6-zeitformen/letter": "Sami wird den Brief bis Montag geschrieben haben.",
	"d6-aktiv-passiv/storm": "Das Segel wurde vom Sturm zerrissen.",
	"d6-satzverknuepfung/cold": "Obwohl das Wasser eiskalt ist, springt Mila hinein.",
	"d6-adverbialsaetze/horn": "Weil es neblig ist, hupt die Fähre.",
	"d6-subjekt-objektsatz/ferry": "Opa bemerkt, dass die Fähre abfährt.",
	"d6-relativsaetze/captain": "Der Kapitän, dem Mila winkt, lacht.",
	"d6-dehnung/train": "Der Sohn fährt mit der Bahn zum Meer.",
	"d6-schaerfung/scout": "Bei Regen rennt der Junge mit der Mütze in die Hütte.",
	"d6-aehnliche-woerter/since": "Seit gestern fiel mir nichts mehr ein.",
	"d6-das-dass/song": "Das Lied, das du summst, zeigt, dass du froh bist.",
	"d6-nominalisierung/wait": "Warten",
	"d6-nominalisierung/swim": "Nach dem Schwimmen gibt es etwas Warmes zu trinken.",
	"d6-fremdwoerter/heart": "Stethoskop",
	"d6-zeichensetzung/soap": "Bring bitte Seife, Schwämme und Lappen mit.",
	"d6-zeichensetzung/goat":
		"Der Dampfer, der gestern ankam, bringt Briefe, Pakete und eine Ziege, aber niemand erwartet sie.",
	"d6-schreibstrategien/bone": "Der Hund träumt von einem Berg Knochen.",
};
it("takes every typed answer as it is written down here", () => {
	const typed = [
		...ALL,
		...STUDIO.map((s) => ({ key: `${s.id}/${s.own.id}`, task: s.own })),
	].filter(({ task }) => task.kind === "write");
	expect(typed.map(({ key }) => key).sort()).toEqual(Object.keys(TYPED).sort());
	for (const { key, task } of typed)
		expect(solves(task, TYPED[key]), key).toBe(true);
});

// Solved a second time from the words of the task, without looking at the
// marked answers: a word of every segment that has to be tapped.
const TAPPED: Record<string, string[]> = {
	"d6-hoerbericht/summary": ["alt und riss", "dickere"],
	"d6-feedback/effect": ["weiß deshalb nicht"],
	"d6-frei-sprechen/gaps": ["wo die Kiste", "bis wann"],
	"d6-kurzvortrag/cut": ["Holzfasern", "Buchladen"],
	"d6-gespraech/pickup": ["Du möchtest dich"],
	"d6-diskutieren/reason": ["denn"],
	"d6-diskutieren/weak": ["Jahren", "Armbanduhr"],
	"d6-szenisch/toofar": ["verloren", "früher"],
	"d6-textsorten/mixed": ["MIRA", "BEN ("],
	"d6-ariadne/wonder": ["Himmel", "Schlangen"],
	"d6-figuren/toomuch": ["trauriges", "nie wieder"],
	"d6-perspektive/slip": ["überlegte", "heimlich"],
	"d6-gedicht/busride": ["zwinkert", "gähnt"],
	"d6-recherche/reference": ["Titel", "wer es", "Fundstelle"],
	"d6-medientagebuch/testable": ["im Flur", "schneller ein"],
	"d6-film/effectfilm": ["spüren", "kommt einem"],
	"d6-schreibplan/beach": ["Öffnungszeiten", "Material"],
	"d6-schreibziele/lantern": ["blinzelte", "verschlafen"],
	"d6-schreibziele/slip": ["Gierig", "seufzte"],
	"d6-erzaehlung/grandma": ["Lavendel", "Geburtstagskarten"],
	"d6-vorgang/bean": ["etwas davon", "bis es passt"],
	"d6-anliegen/fair": ["Hey", "Sag mal"],
	"d6-sprachebenen/museum": ["Könnten Sie", "Mühe"],
	"d6-redensarten/slow": ["Eile", "Gut Ding"],
	"d6-wortarten/stiff": ["denn", "hinter"],
	"d6-aktiv-passiv/kettle": ["wurde", "wird"],
	"d6-objekte/photo": ["Tante", "Foto"],
	"d6-adverbiale/tinka": ["Aus der", "Morgen", "lautlos"],
	"d6-praedikativ/fast": ["Bach", "Boot"],
	"d6-praedikativ/cook": ["wird"],
	"d6-subjekt-objektsatz/crane": ["ärgert", "bleibt"],
	"d6-relativsaetze/gull": ["dem ich", "Schnabel"],
	"d6-oberbegriffe/tools": ["=Hammer", "Zange"],
	"d6-oberbegriffe/strings": ["Trompete"],
	"d6-dehnung/missing": ["Stul", "Lon"],
	"d6-schaerfung/gap": ["Pla", "Spi"],
	"d6-aehnliche-woerter/against": ["sacher", "stand"],
	"d6-das-dass/rain": ["regnet", "gehst"],
	"d6-nominalisierung/good": ["daran", "alles"],
	"d6-schreibstrategien/pea": ["Er_se", "a_ und"],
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
			// "=" asks for the whole segment, "Hammer" but not "Hammerstiel".
			TAPPED[key].some((w) =>
				w.startsWith("=")
					? segment === w.slice(1)
					: segment.toLowerCase().includes(w.toLowerCase()),
			)
				? [i]
				: [],
		);
		expect(found).toEqual([...tap.answers].sort((a, b) => a - b));
	});
});
