import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
import { optionsOf, shuffleIndices, solves } from "../src/studio/engine";
import {
	bonusTasks,
	isBonus,
	practiceTasks,
	requiredTasks,
} from "../src/studio/stars";
import type {
	ChoiceTask,
	PracticeTask,
	TapTask,
	TypeTask,
} from "../src/studio/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const ALL_BONUS = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task) => ({ key: `${lesson.id}/${task.id}`, task })),
);
const ALL_REQUIRED = LESSONS.flatMap((lesson) =>
	requiredTasks(lesson)
		.slice(1)
		.map((task) => ({ key: `${lesson.id}/${task.id}`, task })),
);
const bonusOf = <T extends PracticeTask>(
	key: string,
	kind: T["kind"],
): T & { diagram?: PracticeTask["diagram"] } => {
	const found = ALL_BONUS.find((entry) => entry.key === key)?.task;
	if (found?.kind !== kind) throw new Error(`Missing ${kind} bonus ${key}`);
	return found as T & { diagram?: PracticeTask["diagram"] };
};
const numbers = (text: string): number[] =>
	(text.match(/\d+(?:,\d+)?/g) ?? []).map((n) => Number(n.replace(",", ".")));

const SMALL_WORDS = new Set(
	"warum welche welchem welcher welches wurde wurden nach noch eine einen einem einer eines dass damit durfte durften konnte konnten gehört gehörte gehörten wieder über unter durch heute damals waren wird sich ihre ihren seine seinen zwei drei nicht aber auch viele wessen etwas ungefähr europa karte länder".split(
		" ",
	),
);
const topicWords = (t: PracticeTask): Set<string> => {
	const right =
		t.kind === "choice"
			? [t.answer]
			: t.kind === "type"
				? [t.answers[0]]
				: t.answers.map((i) => t.segments[i]);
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

describe("one row of 6 tasks (quick check + 3 required + 2 bonus)", () => {
	it.each(LESSONS.map((l) => l.id))(
		"%s: 4 required with tip, 2 bonus without tip, distinct questions",
		(id) => {
			const lesson = lessonOf(id);
			const row = practiceTasks(lesson);
			expect(row).toHaveLength(6);
			expect(requiredTasks(lesson)[0].id).toBe("quiz");
			expect(row.map((task) => isBonus(lesson, task))).toEqual([
				false,
				false,
				false,
				false,
				true,
				true,
			]);
			expect(new Set(row.map((t) => t.id)).size).toBe(6);
			expect(new Set(row.map((t) => t.question)).size).toBe(6);
			for (const req of requiredTasks(lesson))
				expect(req.tip?.length ?? 0, `${id}/${req.id}`).toBeGreaterThan(12);
			for (const bon of bonusTasks(lesson))
				expect(
					bon.tip,
					`${id}/${bon.id} bonus must not show upfront tip`,
				).toBeUndefined();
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
				).toBeLessThan(0.65);
			}
		},
	);

	it.each(LESSONS.map((l) => l.id))(
		"%s: explanations and hints name answers in words, never by position",
		(id) => {
			const place =
				/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]? (Antwort|Satz|Möglichkeit|Option|Kärtchen)\b/iu;
			for (const t of practiceTasks(lessonOf(id))) {
				const texts = [
					t.explain,
					t.tip ?? "",
					...(t.kind === "choice" ? (t.hints ?? []) : []),
					...(t.kind !== "choice" ? [t.retry ?? ""] : []),
				];
				for (const text of texts) expect(text, `${id}/${t.id}`).not.toMatch(place);
			}
		},
	);

	it.each([...ALL_REQUIRED, ...ALL_BONUS])(
		"$key: well-formed task without answer leak",
		({ key, task }) => {
			expect(task.explain.length, key).toBeGreaterThan(20);
			if (task.kind === "choice") {
				expect(task.wrong.length, key).toBeGreaterThanOrEqual(2);
				expect(new Set([task.answer, ...task.wrong]).size, key).toBe(
					task.wrong.length + 1,
				);
				expect(task.hints, key).toHaveLength(task.wrong.length);
				for (const h of [task.tip ?? "", ...(task.hints ?? [])])
					if (h) expect(h, key).not.toContain(task.answer);
				expect(solves(task, task.answer)).toBe(true);
				for (const w of task.wrong) expect(solves(task, w)).toBe(false);
			}
			if (task.kind === "tap") {
				expect(task.answers.length, key).toBeGreaterThanOrEqual(2);
				expect(task.segments.length, key).toBeGreaterThanOrEqual(4);
				expect(new Set(task.segments).size, key).toBe(task.segments.length);
				expect(solves(task, task.answers)).toBe(true);
				expect(solves(task, task.segments.map((_, i) => i))).toBe(false);
			}
			if (task.kind === "type") {
				for (const right of task.answers) {
					expect(solves(task, right), key).toBe(true);
					expect(solves(task, `  ${right.toLowerCase()}. `), key).toBe(true);
				}
				expect(solves(task, "falsche-eingabe-999"), key).toBe(false);
			}
		},
	);

	it("balances SHORT, MID and LONG answer lengths across practice and bonus choices", () => {
		for (const [name, list] of [
			["practice", ALL_REQUIRED],
			["bonus", ALL_BONUS],
		] as const) {
			const choices = list.flatMap(({ key, task }) =>
				task.kind === "choice" ? [{ key, task: task as ChoiceTask }] : [],
			);
			let shortCount = 0;
			let midCount = 0;
			let longCount = 0;
			for (const { task } of choices) {
				const aLen = task.answer.length;
				const wLens = task.wrong.map((w) => w.length);
				if (wLens.every((l) => l > aLen)) shortCount++;
				else if (wLens.every((l) => l < aLen)) longCount++;
				else midCount++;
			}
			const n = choices.length;
			expect(
				shortCount / n,
				`${name} SHORT ${shortCount}/${n}`,
			).toBeGreaterThanOrEqual(0.24);
			expect(
				shortCount / n,
				`${name} SHORT ${shortCount}/${n}`,
			).toBeLessThanOrEqual(0.44);
			expect(
				midCount / n,
				`${name} MID ${midCount}/${n}`,
			).toBeGreaterThanOrEqual(0.24);
			expect(
				midCount / n,
				`${name} MID ${midCount}/${n}`,
			).toBeLessThanOrEqual(0.44);
			expect(
				longCount / n,
				`${name} LONG ${longCount}/${n}`,
			).toBeGreaterThanOrEqual(0.24);
			expect(
				longCount / n,
				`${name} LONG ${longCount}/${n}`,
			).toBeLessThanOrEqual(0.44);
			for (const pos of [0, 1, 2])
				expect(
					choices.filter(
						({ key, task }) =>
							optionsOf(key.replace("/", ""), task.answer, task.wrong)[pos] ===
							task.answer,
					).length,
					`${name} pos ${pos}`,
				).toBeGreaterThan(n / 6);
		}
	});
});

describe("independent recalculation of bonus calculations from wording", () => {
	it("klimadiagramm/b1: (26 - 9) - (18 - 5) = 17 - 13 = 4 °C", () => {
		const t = bonusOf<TypeTask>("klimadiagramm/b1", "type");
		expect(t.diagram).toBeDefined();
		expect(26 - 9 - (18 - 5)).toBe(Number(t.answers[0]));
	});
	it("klimadiagramm/b2: (21 - (-5)) - (22 - 4) = 26 - 18 = 8 °C", () => {
		const t = bonusOf<TypeTask>("klimadiagramm/b2", "type");
		const [cMin, cMax, iMinAbs, iMax] = numbers(t.question);
		expect(iMax + iMinAbs - (cMax - cMin)).toBe(Number(t.answers[0]));
	});
	it("verkehr-zaehlen/b1: (18 + 12 + 2) * (60 / 15) = 128 Fahrzeuge/h", () => {
		const t = bonusOf<TypeTask>("verkehr-zaehlen/b1", "type");
		expect(t.diagram).toBeDefined();
		expect((18 + 12 + 2) * (60 / 15)).toBe(Number(t.answers[0]));
	});
	it("energie-vor-ort/b1: (60 W - 10 W) * 5 h = 0,25 kWh", () => {
		const t = bonusOf<TypeTask>("energie-vor-ort/b1", "type");
		expect(t.diagram).toBeDefined();
		const [w1, w2, h] = numbers(t.question);
		expect(((w1 - w2) / 1000) * h).toBeCloseTo(
			Number(t.answers[0].replace(" kWh", "").replace(",", ".")),
		);
	});
	it("every tap bonus task has at least 2 correct segments and a retry hint", () => {
		for (const { key, task } of ALL_BONUS)
			if (task.kind === "tap") {
				expect((task as TapTask).retry?.length ?? 0, key).toBeGreaterThan(15);
				expect((task as TapTask).answers.length, key).toBeGreaterThanOrEqual(2);
			}
	});

	it("shuffles tap segments so display slot 0 is not always right", () => {
		const taps = [...ALL_REQUIRED, ...ALL_BONUS].filter(
			(x): x is { key: string; task: TapTask } => x.task.kind === "tap",
		);
		expect(taps.length).toBeGreaterThanOrEqual(20);
		const slotHits = [0, 0, 0, 0];
		for (const { key, task } of taps) {
			const [lessonId, taskId] = key.split("/");
			const order = shuffleIndices(
				`${lessonId}:${taskId}:tap`,
				task.segments.length,
			);
			expect([...order].sort((a, b) => a - b)).toEqual(
				task.segments.map((_, i) => i),
			);
			order.forEach((origIdx, displaySlot) => {
				if (task.answers.includes(origIdx)) slotHits[displaySlot]++;
			});
		}
		for (const pos of [0, 1, 2, 3])
			expect(slotHits[pos], `tap display slot ${pos}`).toBeGreaterThanOrEqual(
				Math.floor(taps.length * 0.25),
			);
		expect(
			slotHits[0],
			`slot 0 hits ${slotHits[0]}/${taps.length}`,
		).toBeLessThanOrEqual(Math.ceil(taps.length * 0.7));
	});

	it("accepts typed answers without a space before units, natural German variants, and decimal point or comma", () => {
		const cases: [string, string[], string][] = [
			[
				"europa-natur/p1",
				["Ural", "der Ural", "Uralgebirge", "das Uralgebirge", "Ural-Gebirge"],
				"Alpen",
			],
			[
				"europa-alltag/p1",
				[
					"Schengen",
					"Schengen-Abkommen",
					"das Schengen-Abkommen",
					"Schengen Abkommen",
					"Schengenabkommen",
					"das Schengener Abkommen",
				],
				"Euro",
			],
			[
				"wetter-messen/p2",
				[
					"8l",
					"8 l",
					"8",
					"8 Liter",
					"8 Litern",
					"8 l/m²",
					"8 l/m2",
					"8 Liter pro m²",
					"8 l pro m²",
					"8 Liter pro Quadratmeter",
				],
				"16 l",
			],
			["klimadiagramm/p2", ["30", "30 Jahre", "30 Jahren"], "7 Jahre"],
			["klimadiagramm/b1", ["4°C", "4 °C", "4°c", "4"], "13 °C"],
			["klimadiagramm/b2", ["8°C", "8 °C", "8 Grad", "8"], "18 °C"],
			[
				"klimaraeume/p1",
				["Nordatlantikstrom", "der Nordatlantikstrom", "Nordatlantik-Strom"],
				"Labradorstrom",
			],
			[
				"verkehr-zaehlen/b1",
				["128", "128 Fahrzeuge", "128 Fahrzeuge/h", "128 Fahrzeuge pro Stunde"],
				"32",
			],
			[
				"energie-vor-ort/p2",
				["0,3kWh", "0,3 kWh", "0.3kWh", "0,30 kWh", "0,3"],
				"0,6 kWh",
			],
			[
				"energie-vor-ort/b1",
				["0,25kWh", "0,25 kWh", "0.25kWh", "0.25 kWh", "0,25"],
				"0,30 kWh",
			],
		];
		const byKey = new Map(
			[...ALL_REQUIRED, ...ALL_BONUS].map((x) => [x.key, x.task]),
		);
		for (const [key, good, bad] of cases) {
			const task = byKey.get(key);
			expect(task?.kind, key).toBe("type");
			if (!task) continue;
			for (const val of good)
				expect(solves(task, val), `${key}: ${val}`).toBe(true);
			expect(solves(task, bad), `${key} bad: ${bad}`).toBe(false);
		}
	});

	it("keeps tips without a task diagram free of invisible-picture or step references", () => {
		const forbidden =
			/im bild|aus dem bild|entdeckerbild|verstehen-stück|schritt\s*\d|ansicht\s*\d|chips|oben im bild|schaubild|unserem\s+\w*bild/i;
		for (const { key, task } of ALL_REQUIRED) {
			if (!task.diagram && task.tip)
				expect(task.tip, key).not.toMatch(forbidden);
		}
	});
});
