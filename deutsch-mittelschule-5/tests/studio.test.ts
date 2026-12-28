import { describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import {
	freshProgress,
	isComplete,
	loadProgress,
	parseProgress,
	type Progress,
	recordGoal,
	recordQuizAnswer,
	recordSolved,
	STORAGE_KEY,
	saveProgress,
	submitCaseAnswers,
	writingKey,
} from "../src/storage/progress";
import { DISCOVERY_TRAIN, STUDIO, studioLesson } from "../src/studio/content";
import {
	chooseOption,
	depart,
	markSegment,
	moveWagon,
	optionsOf,
	placeCard,
	type RoundState,
	roundDone,
	sentenceOf,
	signalFor,
	solves,
	startRound,
} from "../src/studio/engine";
import { newsroomHtml, ROOMS } from "../src/studio/newsroom";
import { pictureHtml } from "../src/studio/scenes/picture";
import { beatAt, RAIN_BEATS, RAIN_CUES } from "../src/studio/scenes/rain";
import { FORMER_LEVEL_2 } from "../src/studio/former-level";
import {
	bonusTasks,
	requiredTasks,
	rowMarks,
	solvedKey,
	starsOf,
	tasksOpen,
} from "../src/studio/stars";
import type { Explore, Round } from "../src/studio/types";
import type { Lesson } from "../src/types";
import former from "./fixtures/former-answers.json";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const rounds = STUDIO.flatMap((s) =>
	s.rounds.map((round, i) => ({ name: `${s.id} ${i + 1}`, round })),
);

/** Plays a round with right moves only, as a witness that its goal exists. */
function play(round: Round): RoundState[] {
	const states: RoundState[] = [startRound(round)];
	const last = () => states[states.length - 1];
	if (round.kind === "place")
		for (const card of round.cards.filter((c) => c.zone)) {
			const state = last();
			if (state.kind !== "place") throw new Error("state");
			states.push(placeCard(round, state, card.id, card.zone).state);
		}
	if (round.kind === "mark")
		round.segments.forEach((segment, i) => {
			const state = last();
			if (state.kind !== "mark") throw new Error("state");
			if (segment.target && !roundDone(round, state))
				states.push(markSegment(round, state, i).state);
		});
	if (round.kind === "mixer")
		round.lines.forEach((line, i) => {
			const state = last();
			if (state.kind !== "mixer") throw new Error("state");
			const strong = line.options.findIndex((o) => o.strong);
			states.push(chooseOption(round, state, i, strong).state);
		});
	if (round.kind === "shunt")
		for (const order of [
			["time", "verb", "subject", "dative", "place", "accusative"],
			["subject", "verb", "dative", "time", "place", "accusative"],
			["place", "verb", "subject", "dative", "time", "accusative"],
		]) {
			const state = last();
			if (state.kind !== "shunt") throw new Error("state");
			states.push(depart(round, { ...state, order }).state);
		}
	return states;
}

describe("workshop rounds", () => {
	it("gives every lesson of the package exactly one step-by-step form", () => {
		expect(STUDIO.map((s) => s.id).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
	});
	it.each(rounds)("$name: open at the start, reachable at the end", ({
		round,
	}) => {
		const states = play(round);
		expect(roundDone(round, states[0])).toBe(false);
		// Not a single step earlier than the last one.
		for (const state of states.slice(0, -1))
			expect(roundDone(round, state)).toBe(false);
		expect(roundDone(round, states[states.length - 1])).toBe(true);
	});
	it.each(rounds)("$name: a wrong move explains itself and changes nothing", ({
		round,
	}) => {
		const start = startRound(round);
		if (round.kind === "place" && start.kind === "place")
			for (const card of round.cards)
				for (const zone of round.zones) {
					const result = placeCard(round, start, card.id, zone.id);
					// Two cards with the same words are interchangeable.
					const fits = round.cards.some(
						(c) => c.text === card.text && c.zone === zone.id,
					);
					expect(result.ok).toBe(fits);
					if (result.ok) continue;
					expect(result.state).toEqual(start);
					expect(result.say.length).toBeGreaterThan(10);
				}
		if (round.kind === "mark" && start.kind === "mark")
			round.segments.forEach((segment, i) => {
				const result = markSegment(round, start, i);
				expect(result.ok).toBe(segment.target);
				expect(result.say.length).toBeGreaterThan(10);
			});
		if (round.kind === "mixer" && start.kind === "mixer")
			round.lines.forEach((line, i) => {
				expect(line.options.filter((o) => o.strong)).toHaveLength(1);
				line.options.forEach((option, k) => {
					const result = chooseOption(round, start, i, k);
					expect(result.ok).toBe(option.strong);
					expect(result.say.length).toBeGreaterThan(10);
				});
			});
	});
	it("fills every place and never needs more finds than there are", () => {
		for (const { round } of rounds) {
			if (round.kind === "place")
				// Only the finite verb keeps its wagon in the Ersatzprobe.
				expect(
					round.zones
						.filter((z) => !round.cards.some((c) => c.zone === z.id))
						.map((z) => z.id),
				).toEqual(round.replaces ? ["verb"] : []);
			if (round.kind === "mark")
				expect(
					round.segments.filter((s) => s.target).length,
				).toBeGreaterThanOrEqual(round.need);
		}
	});
	it("quotes the story itself in the marking round", () => {
		const round = STUDIO.find((s) => s.id === "d5-figuren")?.rounds[0];
		if (round?.kind !== "mark") throw new Error("round");
		expect(round.segments.map((s) => s.text).join(" ")).toBe(
			lessonOf("d5-figuren").material,
		);
	});
	it("calls a sentence copied only if the story really contains it", () => {
		const round = STUDIO.find((s) => s.id === "d5-fabelhoeren")?.rounds[2];
		if (round?.kind !== "mixer") throw new Error("round");
		const story = lessonOf("d5-fabelhoeren").material;
		for (const option of round.lines.flatMap((l) => l.options)) {
			const copied = /Wort für Wort|abgeschrieben/.test(option.hint);
			expect(story.includes(option.text.replace(/\.“?$/, ""))).toBe(copied);
		}
	});
});

describe("the sentence train", () => {
	const all = (ids: string[]): string[][] =>
		ids.length < 2
			? [ids]
			: ids.flatMap((id) =>
					all(ids.filter((other) => other !== id)).map((rest) => [id, ...rest]),
				);
	const orders = all(DISCOVERY_TRAIN.map((w) => w.id));

	it("leaves only with the finite verb in second place", () => {
		expect(orders).toHaveLength(120);
		for (const order of orders)
			if (signalFor(DISCOVERY_TRAIN, order) === "go")
				expect(order.indexOf("verb")).toBe(1);
	});
	it("lets each of the four Satzglieder lead at least once", () => {
		const leaders = orders
			.filter((o) => signalFor(DISCOVERY_TRAIN, o) === "go")
			.map((o) => o[0]);
		expect(new Set(leaders)).toEqual(
			new Set(["time", "subject", "dative", "accusative"]),
		);
	});
	it("tells a question and an unusual order from a wrong one", () => {
		const signal = (text: string) =>
			signalFor(DISCOVERY_TRAIN, text.split(" "));
		expect(signal("verb subject time dative accusative")).toBe("question");
		expect(signal("time verb dative subject accusative")).toBe("odd");
		expect(signal("time subject verb dative accusative")).toBe("stuck");
	});
	it("spells the first wagon with a capital letter", () => {
		expect(
			sentenceOf(DISCOVERY_TRAIN, [
				"dative",
				"verb",
				"subject",
				"time",
				"accusative",
			]),
		).toBe("Dem Hund gibt Nele am Morgen einen Napf.");
	});
	it("counts one departure per leading Satzglied", () => {
		const round = STUDIO.find((s) => s.id === "d5-satzglieder")?.rounds[0];
		if (round?.kind !== "shunt") throw new Error("round");
		const start = startRound(round);
		if (start.kind !== "shunt") throw new Error("state");
		const once = depart(round, start);
		const twice = depart(round, once.state);
		expect([once.fresh, twice.fresh]).toEqual([true, false]);
		expect(twice.state.led).toEqual(["time"]);
	});
	it("moves a wagon without losing one", () => {
		const order = ["a", "b", "c", "d"];
		expect(moveWagon(order, "d", 0)).toEqual(["d", "a", "b", "c"]);
		expect(moveWagon(order, "a", -1)).toEqual(order);
		expect(moveWagon(order, "a", 9)).toEqual(["b", "c", "d", "a"]);
	});
});

describe("practice tasks", () => {
	const tasks = STUDIO.flatMap((s) =>
		(["required", "bonus"] as const).map((part) => ({
			id: s.id,
			part,
			list: (part === "bonus" ? bonusTasks : requiredTasks)(lessonOf(s.id)),
		})),
	);
	it.each(tasks)("$id, $part: accepts only the right answer", ({
		id,
		list,
	}) => {
		for (const task of list) {
			if (task.kind === "choice") {
				expect(solves(task, task.answer)).toBe(true);
				for (const wrong of task.wrong) expect(solves(task, wrong)).toBe(false);
				const options = optionsOf(id + task.id, task.answer, task.wrong);
				expect(new Set(options).size).toBe(task.wrong.length + 1);
			} else if (task.kind === "tap") {
				expect(solves(task, task.answers)).toBe(true);
				task.segments.forEach((_, i) => {
					expect(solves(task, [i])).toBe(
						task.answers.length === 1 && task.answers[0] === i,
					);
				});
				expect(solves(task, task.segments.map((_, i) => i))).toBe(false);
			}
		}
	});
	it("does not always put the right answer first", () => {
		const first = tasks.flatMap(({ id, list }) =>
			list.flatMap((t) =>
				t.kind === "choice"
					? [optionsOf(id + t.id, t.answer, t.wrong)[0] === t.answer]
					: [],
			),
		);
		expect(first).toContain(true);
		expect(first).toContain(false);
	});
});

describe("pictures", () => {
	const drawn = STUDIO.filter((s) => s.scene === "picture");
	/** Every look the first step can produce. */
	const looksOf = (way: Explore): string[] => {
		if (way.kind === "beats")
			return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
		if (way.kind === "choose") return ["0", ...way.options.map((_, i) => `${i + 1}`)];
		if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
		if (way.kind === "finds")
			return way.spots.map((_, i) =>
				["0", ...way.spots.slice(0, i + 1).map((s) => s.id)].join(" "),
			);
		return way.slots
			.filter((slot) => Array.isArray(slot))
			.reduce<string[]>(
				(looks, slot, i) =>
					looks.flatMap((look) =>
						(slot as string[]).map((_, k) => `${look} ${"abcd"[i]}${k}`.trim()),
					),
				[""],
			);
	};
	const partsOf = (art: string): string[] =>
		[...art.matchAll(/data-(?:when|at)="([^"]*)"/g)].flatMap((m) =>
			m[1]
				.split(" ")
				.flatMap((entry) => entry.split(":")[0].split("+"))
				.map((part) => part.replace("!", "")),
		);
	it("draws one for every lesson but the four with a scene of their own", () => {
		expect(STUDIO.length - drawn.length).toBe(4);
		expect(new Set(drawn.map((s) => s.picture?.art)).size).toBe(drawn.length);
		expect(new Set(drawn.map((s) => s.picture?.label)).size).toBe(drawn.length);
	});
	it.each(drawn)("$id: every part belongs to a look that can appear", ({
		picture,
		explore,
		finalLook,
		pieces,
		rounds,
	}) => {
		if (!picture || !explore) throw new Error("Missing picture");
		const looks = looksOf(explore);
		const known = new Set(looks.flatMap((look) => look.split(" ")));
		for (const part of partsOf(picture.art))
			if (!/^\d$/.test(part)) expect(known).toContain(part);
		const used = [
			finalLook,
			...pieces.map((p) => (p.kind === "text" ? p.look : undefined)),
			...rounds.flatMap((r) => (r.kind === "mixer" ? (r.looks ?? []) : [])),
		].filter((look): look is string => look !== undefined);
		expect(finalLook).toBeTruthy();
		// A look the child cannot reach alone is an extra one with its own drawing.
		const seen = looks.map((look) => pictureHtml(picture, look));
		for (const look of used)
			if (!look.split(" ").every((part) => known.has(part)))
				expect(seen).not.toContain(pictureHtml(picture, look));
		// The picture answers: the first touch already changes what is shown.
		expect(new Set(seen).size).toBe(looks.length);
	});
	it.each(drawn)("$id: a well-formed drawing without broken numbers", ({
		picture,
	}) => {
		const art = picture?.art ?? "";
		expect(art).not.toMatch(/NaN|undefined|null|\[object/);
		expect(picture?.label).not.toMatch(/[<>"]/);
		const open: string[] = [];
		for (const [, close, tag, self] of art.matchAll(
			/<(\/?)([a-z][\w-]*)[^>]*?(\/?)>/gi,
		)) {
			if (close) expect(open.pop()).toBe(tag);
			else if (!self) open.push(tag);
		}
		expect(open).toEqual([]);
	});
	it.each(drawn)("$id: the first step can be finished", ({ explore }) => {
		if (explore?.kind === "beats")
			expect(explore.captions).toHaveLength(explore.calls.length);
		if (explore?.kind === "choose")
			expect(explore.options.length).toBeGreaterThanOrEqual(2);
		if (explore?.kind === "slide") {
			expect(explore.goal).toBeGreaterThan(0);
			expect(explore.goal).toBeLessThan(explore.stops.length);
		}
		if (explore?.kind === "finds")
			for (const spot of explore.spots) {
				const r = spot.r ?? 52;
				expect(spot.x - r).toBeGreaterThanOrEqual(-12);
				expect(spot.x + r).toBeLessThanOrEqual(812);
				expect(spot.y - r).toBeGreaterThanOrEqual(-12);
				expect(spot.y + r).toBeLessThanOrEqual(412);
			}
		if (explore?.kind === "words") {
			const looks = looksOf(explore);
			expect(looks).toContain(explore.goal);
			expect(looks[0]).not.toBe(explore.goal);
		}
	});
});

describe("text rules", () => {
	// The drawing itself holds coordinates; its words are checked by the picture.
	const strings = (value: unknown, key = ""): string[] =>
		key === "art"
			? []
			: typeof value === "string"
				? [value]
				: value && typeof value === "object"
					? Object.entries(value).flatMap(([k, v]) => strings(v, k))
					: [];
	it("writes German in every picture as well", () => {
		for (const s of STUDIO)
			for (const [, words] of (s.picture?.art ?? "").matchAll(
				/<text[^>]*>([^<]*)</g,
			))
				expect(words).not.toMatch(/\d\.\d/);
	});
	it("uses German number conventions and no page-breaking characters", () => {
		for (const text of strings(STUDIO)) {
			expect(text).not.toMatch(/\d\.\d/);
			expect(text).not.toMatch(/[<>]|undefined|NaN/);
		}
	});
	it("keeps the words before the first action short", () => {
		for (const s of STUDIO)
			expect(s.hook.split(/\s+/).length).toBeLessThanOrEqual(20);
	});
	it("draws arrows only between rows that follow from each other", () => {
		// Read board by board: a new arrow needs the same decision.
		const leading = STUDIO.flatMap((s) =>
			s.pieces.filter((p) => p.kind === "text" && p.leads),
		);
		expect(leading).toHaveLength(19);
		for (const piece of leading)
			expect(
				piece.kind === "text" && (piece.chips?.length ?? 0),
				piece.title,
			).toBeGreaterThan(1);
	});
	it("keeps every explanation to a few sentences", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length).toBeLessThanOrEqual(32);
	});
});

describe("listening picture", () => {
	it("has one beat per part of the recording, in order", () => {
		expect(RAIN_CUES).toHaveLength(RAIN_BEATS.length);
		expect([...RAIN_CUES].sort((a, b) => a - b)).toEqual([...RAIN_CUES]);
		// fabel.wav: 441,236 frames at 22,050 per second.
		expect(RAIN_CUES[RAIN_CUES.length - 1]).toBeLessThan(441236 / 22050);
		expect([0, 4, 7, 11, 12, 14, 19].map(beatAt)).toEqual([
			0, 1, 2, 3, 4, 5, 6,
		]);
	});
});

function solve(
	progress: Progress,
	lesson: Lesson,
	part: "required" | "bonus",
): void {
	if (part === "bonus") {
		for (const task of bonusTasks(lesson))
			recordSolved(progress, lesson.id, "bonus", task.id);
		return;
	}
	recordQuizAnswer(progress, lesson.id, true);
	submitCaseAnswers(
		progress,
		lesson.id,
		lesson.cases.map((c) => c.answer),
	);
	recordSolved(progress, lesson.id, "1", studioLesson(lesson.id).own.id);
}
const reachGoals = (progress: Progress, id: string): void => {
	for (const goal of [1, 2, 3]) recordGoal(progress, id, goal);
};
describe("stars and stored progress", () => {
	const story = lessonOf("d5-figuren");
	const writing = lessonOf("d5-erzaehlen");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, story.id, goal);
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		recordGoal(progress, story.id, 3);
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solve(progress, story, "required");
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solve(progress, story, "bonus");
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	it("never finishes a lesson through the bonus", () => {
		for (const lesson of LESSONS) {
			const progress = freshProgress();
			reachGoals(progress, lesson.id);
			solve(progress, lesson, "bonus");
			expect(starsOf(progress, lesson)).toEqual([true, false, true]);
			expect(tasksOpen(progress, lesson)).toBe(4);
			expect(isComplete(progress, lesson.id)).toBe(false);
		}
	});
	it("asks for a text where writing is the competence", () => {
		for (const text of [1, 2] as const) {
			const progress = freshProgress();
			reachGoals(progress, writing.id);
			solve(progress, writing, "required");
			expect(isComplete(progress, writing.id)).toBe(false);
			const key = writingKey(writing.id, text);
			progress.drafts[key] = "Nach dem Unterricht holte Sami die Jacke.";
			progress.writingDone.push(key);
			expect(isComplete(progress, writing.id)).toBe(true);
		}
	});
	it("keeps every mark and text stored before the redesign", () => {
		const text = "Mein eigener Text aus dem alten Lernpaket.";
		const old = {
			level: 2,
			quizDone: LESSONS.map((l) => l.id),
			cases: Object.fromEntries(
				LESSONS.map((l) => [l.id, l.cases.map((c) => c.answer)]),
			),
			drafts: Object.fromEntries(LESSONS.map((l) => [`${l.id}:2`, text])),
			writingDone: LESSONS.map((l) => `${l.id}:2`),
		};
		const progress = parseProgress(JSON.stringify(old));
		const { level: _, ...kept } = old;
		expect(progress).toEqual({ ...kept, goals: [], solved: [] });
		for (const lesson of LESSONS)
			expect(isComplete(progress, lesson.id)).toBe(true);
		// The quick check and the cases already count towards the second star.
		recordSolved(progress, story.id, "1", studioLesson(story.id).own.id);
		expect(starsOf(progress, story)).toEqual([false, true, false]);
	});
	it("keeps a case solved whose question has changed since", () => {
		const changed = LESSONS.filter((l) => l.cases.some((c) => c.former));
		expect(changed).toHaveLength(4);
		for (const lesson of changed) {
			const stored = (answers: string[]) =>
				parseProgress(JSON.stringify({ cases: { [lesson.id]: answers } }))
					.cases[lesson.id];
			const old = former[lesson.id as keyof typeof former];
			expect(stored(old)).toEqual(lesson.cases.map((c) => c.answer));
			lesson.cases.forEach((c, i) => {
				if (!c.former) return;
				// The former answer is no choice any more, and three are offered.
				expect(c.former).toBe(old[i]);
				expect(c.options).not.toContain(c.former);
				expect(c.options).toHaveLength(3);
			});
			expect(stored(["Nein", "Nein"])).toEqual(["", ""]);
		}
	});
	it("keeps every lesson finished that version 0.2 had finished", () => {
		// The right answers of version 0.2, copied from its lessons.json.
		expect(Object.keys(former)).toEqual(LESSONS.map((l) => l.id));
		for (const [id, cases] of Object.entries(former)) {
			const lesson = lessonOf(id);
			const text = writingKey(id, 1);
			const written = parseProgress(
				JSON.stringify({
					quizDone: [id],
					cases: { [id]: cases },
					drafts: { [text]: "Mein eigener Text aus der alten Fassung." },
					writingDone: [text],
				}),
			);
			expect(isComplete(written, id), id).toBe(true);
			const solved = parseProgress(
				JSON.stringify({
					quizDone: [id],
					cases: { [id]: cases },
					goals: [1, 2, 3].map((goal) => `${id}:${goal}`),
					solved: [`${id}:1:${studioLesson(id).own.id}`],
				}),
			);
			expect(tasksOpen(solved, lesson), id).toBe(0);
			expect(starsOf(solved, lesson).slice(0, 2), id).toEqual([true, true]);
		}
	});
	/** Progress as version 0.1 stored it, with these tasks of level 2. */
	const formerProgress = (lesson: Lesson, tasks: string[]): Progress => {
		const progress = parseProgress(
			JSON.stringify({
				level: 2,
				goals: [1, 2, 3].map((goal) => `${lesson.id}:${goal}`),
				solved: tasks.map((task) => `${lesson.id}:2:${task}`),
			}),
		);
		expect(progress.solved).toHaveLength(tasks.length);
		return progress;
	};
	const formerTasks = (lesson: Lesson) => FORMER_LEVEL_2[lesson.id].split(" ");
	it("keeps every lesson that was finished on the former level 2", () => {
		for (const lesson of LESSONS) {
			const progress = formerProgress(lesson, formerTasks(lesson));
			expect(starsOf(progress, lesson)).toEqual([true, true, true]);
			expect(rowMarks(progress, lesson)).toEqual(Array(6).fill(true));
			if (lesson.stage === "schreiben") {
				expect(isComplete(progress, lesson.id)).toBe(false);
				const key = writingKey(lesson.id, 2);
				progress.drafts[key] = "Mein Text aus dem alten Level zwei.";
				progress.writingDone.push(key);
			}
			expect(isComplete(progress, lesson.id)).toBe(true);
		}
	});
	it("counts one task of the former level 2 as one bonus task", () => {
		for (const lesson of LESSONS)
			for (const task of formerTasks(lesson)) {
				const progress = formerProgress(lesson, [task]);
				const marks = rowMarks(progress, lesson);
				expect(marks.slice(0, 4)).toEqual([false, false, false, false]);
				const at = bonusTasks(lesson).findIndex((t) => t.id === task);
				expect(marks.slice(4)).toEqual([at !== 1, at === 1]);
			}
	});
	it("does not let a bonus answer complete a half-done level 2", () => {
		for (const lesson of LESSONS)
			for (const open of formerTasks(lesson)) {
				const progress = formerProgress(
					lesson,
					formerTasks(lesson).filter((task) => task !== open),
				);
				solve(progress, lesson, "bonus");
				expect(starsOf(progress, lesson)).toEqual([true, false, true]);
				expect(isComplete(progress, lesson.id)).toBe(false);
				expect(progress.solved).not.toContain(solvedKey(lesson.id, "2", open));
			}
	});
	it("drops unknown goals and tasks from a damaged state", () => {
		const progress = parseProgress(
			JSON.stringify({
				goals: ["d5-figuren:1", "d5-figuren:1", "d5-figuren:4", "x:1", 7],
				solved: [
					"d5-figuren:2:evidence",
					"d5-figuren:bonus:against",
					"d5-figuren:3:evidence",
					"nope:1:a",
				],
			}),
		);
		expect(progress.goals).toEqual(["d5-figuren:1"]);
		expect(progress.solved).toEqual([
			"d5-figuren:2:evidence",
			"d5-figuren:bonus:against",
		]);
	});
	it("merges goals and tasks from two open tabs", async () => {
		const stored = new Map<string, string>();
		vi.stubGlobal("navigator", {});
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => void stored.set(key, value),
		});
		const one = loadProgress();
		const two = loadProgress();
		recordGoal(one, story.id, 1);
		await saveProgress(one);
		recordGoal(two, story.id, 2);
		recordSolved(two, story.id, "bonus", "against");
		await saveProgress(two);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([
			`${story.id}:1`,
			`${story.id}:2`,
		]);
		expect(merged.solved).toEqual([`${story.id}:bonus:against`]);
		vi.unstubAllGlobals();
	});
});

describe("newsroom", () => {
	const page = (done: string[]) =>
		newsroomHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			stars: () => "",
			next: LESSONS[0],
			open: STAGES[0].id,
			notice: "",
		});
	const count = (html: string, part: string) => html.split(part).length - 1;
	it("lists every lesson once and opens one room", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(count(html, `data-lesson="${lesson.id}"`)).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
		expect(Object.keys(ROOMS).sort()).toEqual(STAGES.map((s) => s.id).sort());
	});
	it("shows one thing in the room for every finished lesson", () => {
		const html = page(LESSONS.map((l) => l.id));
		const empty = page([]);
		expect(count(empty, 'class="gain"')).toBe(0);
		expect(count(html, 'class="gain"')).toBe(LESSONS.length);
		expect(count(html, '<i class="on"></i>')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
	});
});
