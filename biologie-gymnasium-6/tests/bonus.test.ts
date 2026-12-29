import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { laidOut, optionsOf, solves } from "../src/studio/engine";
import {
	bonusTasks,
	isBonus,
	requiredTasks,
	taskRow,
} from "../src/studio/stars";
import type { PracticeTask } from "../src/studio/types";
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

const SMALL_WORDS = new Set(
	"warum welche welchem welcher welches wurde wurden nach noch eine einen einem einer eines dass damit durfte durften konnte konnten gehört gehörte gehörten wieder über unter durch heute damals jahr jahre waren wird sich ihre ihren seine seinen zwei drei nicht aber auch viele wessen etwas ungefähr".split(
		" ",
	),
);
/** The numbers and the beginnings of the longer words of a task and its answer. */
const topicWords = (t: PracticeTask): Set<string> => {
	const right = t.kind === "choice" ? [t.answer] : t.parts;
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
	// A task that asks the quick check once more teaches nothing new.
	it.each(LESSONS.map((l) => l.id))(
		"%s: no required task repeats the quick check",
		(id) => {
			const [quick, ...others] = requiredTasks(lessonOf(id)).map(topicWords);
			for (const other of others) {
				const same = [...quick].filter((word) => other.has(word));
				expect(
					same.length / Math.min(quick.size, other.size),
					same.join(" "),
				).toBeLessThan(0.6);
			}
		},
	);
	// The page mixes the answers, so "die dritte Antwort" would name another one.
	it.each(LESSONS.map((l) => l.id))("%s names answers by their words", (id) => {
		const place =
			/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]? (Antwort|Satz|Möglichkeit|Plan|Karte)\b/iu;
		for (const { explain, tip } of taskRow(lessonOf(id)))
			expect(`${explain} ${tip}`).not.toMatch(place);
	});
	it("does not give the answer away by its length or its place", () => {
		for (const part of [
			ALL,
			REQUIRED,
			LESSONS.map((l) => ({ key: l.id + "/quiz", task: requiredTasks(l)[0] })),
		]) {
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
							optionsOf(key.replace("/", ""), task.answer, task.wrong)[
								place
							] === task.answer,
					).length,
				).toBeGreaterThan(choices.length / 7);
		}
	});
});

it.each(LESSONS)(
	"accepts exactly one solution for each task in $id",
	(lesson) => {
		for (const task of taskRow(lesson)) {
			expect(task.tip.trim()).toBeTruthy();
			if (task.kind === "order") {
				expect(new Set(task.parts).size).toBe(task.parts.length);
				expect(task.parts.length).toBeGreaterThanOrEqual(3);
				expect(solves(task, laidOut(task))).toBe(false);
				expect(
					solves(
						task,
						task.parts.map((_, i) => i),
					),
				).toBe(true);
				expect(solves(task, [0, 1])).toBe(false);
			} else if (task.kind === "choice") {
				const options = optionsOf(lesson.id + task.id, task.answer, task.wrong);
				expect(new Set(options).size).toBe(3);
				expect(options.filter((a) => solves(task, a))).toEqual([task.answer]);
			} else throw Error("Unexpected exercise");
		}
	},
);

const normalized = (text: string) =>
	text
		.normalize("NFC")
		.toLowerCase()
		.replace(/[\s\u00ad]+/g, " ")
		.trim();
it.each(LESSONS)(
	"gives a reason after success and separate clues before success in $id",
	(lesson) => {
		for (const [page, t] of taskRow(lesson).entries()) {
			const explanation = normalized(t.explain);
			expect(explanation, t.question).not.toBe(normalized(t.tip));
			expect(explanation, t.question).not.toMatch(/\?$/);
			expect(explanation.length).toBeGreaterThan(10);
			if (t.kind !== "choice") continue;
			const options = [t.answer, ...t.wrong].map(normalized);
			expect(new Set(options).size, t.question).toBe(3);
			// Catch an option expanded with a qualifier, e.g. Schuppen / Schuppen am Rücken.
			const [first, second] = t.wrong.map(
				(s): string[] => normalized(s).match(/[\p{L}\d]+/gu) ?? [],
			);
			expect(
				first.some((w) => !second.includes(w)),
				t.question,
			).toBe(true);
			expect(
				second.some((w) => !first.includes(w)),
				t.question,
			).toBe(true);
			if (isBonus(lesson, page)) continue;
			const clues = (t.hints ?? []).map(normalized);
			expect(clues, t.question).toHaveLength(t.wrong.length);
			expect(new Set(clues).size, t.question).toBe(t.wrong.length);
			for (const clue of clues) {
				expect(clue.length, t.question).toBeGreaterThan(10);
				expect(clue, t.question).not.toBe(normalized(t.tip));
				expect(clue, t.question).not.toContain(explanation);
				expect(clue, t.question).not.toContain(normalized(t.answer));
			}
		}
	},
);

// Independent reading of the two transfer questions, in field-book order.
// Match the decisive words, not the displayed position or the stored solution.
const evidence = [
	["warm keimten", "einschränken"],
	["Luftaustausch", "nicht zu sehen"],
	["Nullpunkt", "Wassermangel"],
	["acht Anflüge", 10 / 10 > 12 / 20 ? "ersten" : "zweiten"],
	[
		(40 * 10) / (4 * 10) === 10 ? "verzehnfacht" : "verdoppelt",
		"sichtbare Ausschnitt",
	],
	["übereinander", "mehr Details"],
	["Drehbewegung", `${30 / 10} mm`],
	[
		15 - 8 > 8 - 2 ? "zweiten zum dritten" : "ersten zum zweiten",
		"mehr Bläschen",
	],
	["keine", "mit Belegen"],
	["Samenanlagen", "Vorräte werden verbraucht"],
	["reife Flugfrüchte fehlen", "Embryo geht verloren"],
	["Drehen bremst", "Reststaub"],
	["Ausläufer", "teilen eine Anfälligkeit"],
	["Vorräte reichen", "gleiche Feuchtigkeit"],
	["hinter dem Verlust", "weniger Wasserverlust und weniger Gasaustausch"],
	["aus der Luft", "allein genügt nicht"],
	["Bildung übersteigt", "Wärme geht"],
	["Holzvorrat sinkt", "Kohlenstoff wird frei"],
	["Schwerkraft", "beide Bewegungen"],
	["Rechts wächst stärker, Spitze nach links", "gleich stark"],
	["A hat mehr", "gegen die Strömung"],
	["regelmäßiger Flügelschlag", "Querstreben"],
	["Hundepfote", "Grabbeine"],
	["ähnliche Anforderungen", "gleiche Geschwindigkeit"],
	["grasendes Rind", "längerer Darm"],
	["verschiedene Nahrungsquellen", "mehrere Nutzungen"],
	["verdrängt", "mehr Nahrungsenergie"],
	["Aufwärmen kostet viel Energie", "fehlt oft die Beute"],
	["mehr Austauschfläche", "Luft für die Lunge"],
	["vor Wasserverlust", "Embryo braucht Sauerstoff"],
	["Übergangsphase", "verschiedene Nahrung"],
	["Nestflüchter", "schon laufen"],
	[2 / 10 > 3 / 100 ? "bei A" : "bei B", "halbe Portion"],
	["arttypischer Ruf", "Empfänger beeinflusst"],
	["doppelt so groß", "Grubenorgan"],
	["viele Richtungen", "Echoortung"],
	["hat Federn", "Blindschleiche"],
	["besser tarnt", "nicht vererbt"],
	["freie Atmung", "draußen schaden"],
	["Rückzugsorte", "Gesundheit"],
	[12 / 6 === 2 ? "doppelt" : "halb", "mindestens bis zum Grund"],
	["Seerose", "Blätter beobachten"],
	["fressen mehr Algen", "entsteht weniger Nahrung"],
	["wieder absterben", "geschützten Schilfzone"],
];
it.each(LESSONS)("checks both bonus keys against the case in $id", (lesson) => {
	for (const [i, t] of bonusTasks(lesson).entries()) {
		if (t.kind !== "choice") throw Error("Expected three options");
		const clue = evidence[LESSONS.indexOf(lesson)][i].toLowerCase();
		const found = [...t.wrong, t.answer].filter((o) =>
			o.toLowerCase().includes(clue),
		);
		expect(found, t.question).toEqual([t.answer]);
	}
});
