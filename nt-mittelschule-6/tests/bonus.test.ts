import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
import { optionsOf, shuffleIndices, solves } from "../src/studio/engine";
import {
	bonusTasks,
	isBonus,
	requiredTasks,
	taskRow,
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
	"warum welche welchem welcher welches wurde wurden nach noch eine einen einem einer eines dass damit durfte durften konnte konnten gehört gehörte gehörten wieder über unter durch heute damals waren wird sich ihre ihren seine seinen zwei drei nicht aber auch viele wessen etwas ungefähr wasser stoffe körper".split(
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
			const row = taskRow(lesson);
			expect(row).toHaveLength(6);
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
			for (const req of requiredTasks(lesson))
				expect(req.tip?.length ?? 0, `${id}/${req.id}`).toBeGreaterThan(12);
			for (const bon of bonusTasks(lesson))
				expect(bon.tip, `${id}/${bon.id} bonus must not show upfront tip`).toBeUndefined();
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
			for (const t of taskRow(lessonOf(id))) {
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
			expect(shortCount / n, `${name} SHORT ${shortCount}/${n}`).toBeGreaterThanOrEqual(0.24);
			expect(shortCount / n, `${name} SHORT ${shortCount}/${n}`).toBeLessThanOrEqual(0.44);
			expect(midCount / n, `${name} MID ${midCount}/${n}`).toBeGreaterThanOrEqual(0.24);
			expect(midCount / n, `${name} MID ${midCount}/${n}`).toBeLessThanOrEqual(0.44);
			expect(longCount / n, `${name} LONG ${longCount}/${n}`).toBeGreaterThanOrEqual(0.24);
			expect(longCount / n, `${name} LONG ${longCount}/${n}`).toBeLessThanOrEqual(0.44);
			// Answers are shuffled across all 3 positions.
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
	it("c6-forschen/b1: 120 s minus 40 s = 80 s", () => {
		const t = bonusOf<TypeTask>("c6-forschen/b1", "type");
		expect(t.diagram).toBeDefined();
		expect(120 - 40).toBe(Number(t.answers[0]));
	});
	it("c6-molekuele/b1: 3 H2O = 3 * (2 + 1) = 9 atoms", () => {
		const t = bonusOf<TypeTask>("c6-molekuele/b1", "type");
		const [molecules] = numbers(t.question);
		expect(molecules * (2 + 1)).toBe(Number(t.answers[0]));
	});
	it("c6-wasserzerlegung/b1: 2/3 of 45 ml total gas = 30 ml H2", () => {
		const t = bonusOf<TypeTask>("c6-wasserzerlegung/b1", "type");
		const [total] = numbers(t.question);
		expect((total * 2) / 3).toBe(Number(t.answers[0]));
	});
	it("nt6-mikroskop-zelle/b1: 100 / 10 = 10x objective", () => {
		const t = bonusOf<TypeTask>("nt6-mikroskop-zelle/b1", "type");
		const [total, ocular] = numbers(t.question);
		expect(total / ocular).toBe(Number(t.answers[0]));
	});
	it("c6-bodenleben/b1: 7 pairs * 2 = 14 legs", () => {
		const t = bonusOf<TypeTask>("c6-bodenleben/b1", "type");
		const [pairs] = numbers(t.question);
		expect(pairs * 2).toBe(Number(t.answers[0]));
	});
	it("nt6-kraftmesser/b1: 7 cm / 2 cm/N = 3,5 N", () => {
		const t = bonusOf<TypeTask>("nt6-kraftmesser/b1", "type");
		expect(t.diagram).toBeDefined();
		const [cmPerN, , stretch] = numbers(t.question);
		expect(stretch / cmPerN).toBe(Number(t.answers[0].replace(",", ".")));
	});
	it("nt6-arbeit-energie/b1: 15 N * 4 m = 60 J", () => {
		const t = bonusOf<TypeTask>("nt6-arbeit-energie/b1", "type");
		const [force, dist] = numbers(t.question);
		expect(force * dist).toBe(Number(t.answers[0]));
	});
	it("nt6-hebel/b1: 12 N * 15 cm / 45 cm = 4 N", () => {
		const t = bonusOf<TypeTask>("nt6-hebel/b1", "type");
		const [load, loadArm, forceArm] = numbers(t.question);
		expect((load * loadArm) / forceArm).toBe(Number(t.answers[0]));
	});
	it("nt6-kraftwandler/b1: 80 N * 1 m / 4 m = 20 N", () => {
		const t = bonusOf<TypeTask>("nt6-kraftwandler/b1", "type");
		const [load, ramp, height] = numbers(t.question);
		expect((load * height) / ramp).toBe(Number(t.answers[0]));
	});
	it("nt6-geschwindigkeit/b1: 5 m/s * 20 s = 100 m", () => {
		const t = bonusOf<TypeTask>("nt6-geschwindigkeit/b1", "type");
		const [v, time] = numbers(t.question);
		expect(v * time).toBe(Number(t.answers[0]));
	});
	it("nt6-weg-zeit/b2: (30 - 12) m / (10 - 7) s = 6 m/s", () => {
		const t = bonusOf<TypeTask>("nt6-weg-zeit/b2", "type");
		expect(t.diagram).toBeDefined();
		const [t1, s1, t2, s2] = numbers(t.question);
		expect((s2 - s1) / (t2 - t1)).toBe(Number(t.answers[0]));
	});
	it("nt6-anhalteweg/b1: 40 km/h -> 4*3 + 4*4 = 28 m", () => {
		const t = bonusOf<TypeTask>("nt6-anhalteweg/b1", "type");
		expect(t.diagram).toBeDefined();
		const [v] = numbers(t.question);
		const tenth = v / 10;
		expect(tenth * 3 + tenth * tenth).toBe(Number(t.answers[0]));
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
		expect(taps.length).toBeGreaterThanOrEqual(25);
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
		expect(slotHits[0], `slot 0 hits ${slotHits[0]}/${taps.length}`).toBeLessThanOrEqual(
			Math.ceil(taps.length * 0.7),
		);
	});

	it("accepts typed answers without a space before the unit and accepts x/× for magnification", () => {
		const cases: [string, string[], string][] = [
			["c6-forschen/b1", ["80s", "80 s", "80"], "79s"],
			["c6-wasser-eigenschaften/p1", ["0°C", "0 °C", "0°c"], "1°C"],
			["c6-wasseranomalie/p1", ["4°C", "4 °C", "4°c"], "0°C"],
			["c6-molekuele/p2", ["4H", "4 H", "4"], "3H"],
			["c6-wasserzerlegung/p2", ["24ml", "24 ml", "24"], "12ml"],
			["c6-wasserzerlegung/b1", ["30ml", "30 ml", "30"], "15ml"],
			[
				"nt6-mikroskop-zelle/p3",
				["400x", "400×", "400 x", "400 ×", "400fach", "400-fach"],
				"50x",
			],
			[
				"nt6-mikroskop-zelle/b1",
				["10x", "10×", "10 x", "10 ×", "10fach", "10-fach"],
				"40x",
			],
			["nt6-kraftmesser/b1", ["3,5N", "3.5N", "3,5 N", "3.5 N"], "7N"],
			["nt6-arbeit-energie/b1", ["60J", "60 J", "60Nm", "60 Nm"], "15J"],
			["nt6-hebel/b1", ["4N", "4 N", "4"], "36N"],
			["nt6-kraftwandler/b1", ["20N", "20 N", "20"], "320N"],
			["nt6-geschwindigkeit/p2", ["18km/h", "18 km/h", "18"], "5km/h"],
			["nt6-geschwindigkeit/b1", ["100m", "100 m", "100"], "4m"],
			["nt6-weg-zeit/p3", ["24m", "24 m", "24"], "11m"],
			["nt6-weg-zeit/b2", ["6m/s", "6 m/s", "6"], "3m/s"],
			["nt6-anhalteweg/b1", ["28m", "28 m", "28"], "16m"],
		];
		const byKey = new Map(
			[...ALL_REQUIRED, ...ALL_BONUS].map((x) => [x.key, x.task]),
		);
		for (const [key, good, bad] of cases) {
			const task = byKey.get(key);
			expect(task?.kind, key).toBe("type");
			if (!task) continue;
			for (const val of good) expect(solves(task, val), `${key}: ${val}`).toBe(true);
			expect(solves(task, bad), `${key} bad: ${bad}`).toBe(false);
		}
	});

	it("keeps tips without a task diagram free of invisible-picture or step references", () => {
		const forbidden =
			/im bild|aus dem bild|entdeckerbild|verstehen-stück|schritt\s*\d|ansicht\s*\d|chips|hubmodell|balken-modell|bodenlupe|waldbild|kondom-bild|körper-bild|schema|bildsymbol|blickfeld|unserem\s+\w*bild/i;
		for (const { key, task } of ALL_REQUIRED) {
			if (!task.diagram && task.tip)
				expect(task.tip, key).not.toMatch(forbidden);
		}
	});
});
