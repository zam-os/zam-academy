import { describe, expect, it, vi } from "vitest";
import { ALL_LESSONS, findLessonById, STAGES } from "../src/curriculum";
import {
	clampParam,
	computeReadouts,
	defaultLabValues,
	enumerateLabGrid,
} from "../src/lab/engine";
import { labView } from "../src/lab/visuals";
import type { ExerciseTask, LabValues, Lesson } from "../src/model/types";
import {
	completion,
	freshProgress,
	isComplete,
	loadProgress,
	type Progress,
	parseProgress,
	recordGoal,
	recordTask,
	STORAGE_KEY,
	saveProgress,
} from "../src/storage/progress";
import { building, buildingName } from "../src/studio/buildings";
import { STUDIO, studioLesson } from "../src/studio/content";
import { planPage } from "../src/studio/folder";
import { plain, rich } from "../src/studio/rich";
import { siteHtml, siteOf } from "../src/studio/site";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import {
	bonusPages,
	placeKey,
	practicePages,
	requiredPages,
	starsOf,
	tasksSolved,
} from "../src/studio/stars";
import { makeTask } from "../src/studio/tasks";
import type { Explore } from "../src/studio/types";
import { AREAS, STOPS, type WayState, wayHtml } from "../src/studio/way";
import { GOAL_WITNESSES } from "./witnesses";

const lessonOf = (id: string): Lesson => {
	const lesson = ALL_LESSONS.find((l) => l.id === id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const words = (text: string): number => text.split(/\s+/).length;
const pages = STUDIO.map((studio) => ({
	id: studio.id,
	studio,
	lesson: lessonOf(studio.id),
}));
/** Settings spread over the whole model, at most 400 of them. */
const sampled = ({ lab }: Lesson): LabValues[] => {
	const grid = enumerateLabGrid(lab, 5);
	const step = Math.max(1, Math.floor(grid.length / 400));
	return grid.filter((_, i) => i % step === 0);
};
/** Every look the first step can produce, and the looks beside the texts. */
const looksOf = (way: Explore): string[] => {
	if (way.kind === "beats")
		return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
	if (way.kind === "choose")
		return ["0", ...way.options.map((_, i) => `${i + 1}`)];
	if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
	if (way.kind === "finds")
		return way.spots.map((_, i) =>
			["0", ...way.spots.slice(0, i + 1).map((s) => s.id)].join(" "),
		);
	return [];
};
const artOf = (picture: Picture, look: string): string =>
	typeof picture.art === "string" ? picture.art : picture.art(look);
function expectWellFormed(art: string): void {
	expect(art).not.toMatch(/NaN|undefined|Infinity|\bnull\b|\[object/);
	const open: string[] = [];
	for (const [, close, tag, self] of art.matchAll(
		/<(\/?)([a-z][\w-]*)[^>]*?(\/?)>/gi,
	)) {
		if (close) expect(open.pop()).toBe(tag);
		else if (!self) open.push(tag);
	}
	expect(open).toEqual([]);
}

describe("the step-by-step form", () => {
	it("exists exactly once for every lesson of the package", () => {
		expect(STUDIO.map((s) => s.id)).toEqual(ALL_LESSONS.map((l) => l.id));
	});
	it.each(pages)("$id: a first step the child can finish", ({
		studio,
		lesson,
	}) => {
		const { explore } = studio;
		if (explore.kind === "beats")
			expect(explore.captions).toHaveLength(explore.calls.length + 1);
		if (explore.kind === "choose")
			expect(explore.options.length).toBeGreaterThanOrEqual(2);
		if (explore.kind === "slide") {
			expect(explore.goal).toBeGreaterThan(0);
			expect(explore.goal).toBeLessThan(explore.stops.length);
		}
		if (explore.kind === "lab") {
			const start = { ...defaultLabValues(lesson.lab), ...explore.start };
			expect(explore.goal(start)).toBe(false);
			// Reachable with the controls that are shown.
			expect(
				enumerateLabGrid(lesson.lab, 400).some((values) => {
					const own = { ...start };
					for (const key of explore.only) own[key] = values[key];
					return explore.goal(own);
				}),
			).toBe(true);
		}
		const spots =
			explore.kind === "finds"
				? explore.spots
				: explore.kind === "choose"
					? explore.options.flatMap(({ at }) =>
							at ? [{ x: at[0], y: at[1], r: at[2], w: at[3] }] : [],
						)
					: [];
		for (const { x, y, r = 52, w = r } of spots) {
			expect(x - w).toBeGreaterThanOrEqual(-12);
			expect(x + w).toBeLessThanOrEqual(812);
			expect(y - r).toBeGreaterThanOrEqual(-12);
			expect(y + r).toBeLessThanOrEqual(412);
		}
	});
	it.each(pages)("$id: the line below the model follows every setting", ({
		studio,
		lesson,
	}) => {
		const said = new Set<string>();
		for (const values of sampled(lesson)) {
			const text = studio.read(values, computeReadouts(lesson.lab, values));
			expect(text).not.toMatch(/NaN|undefined|Infinity/);
			expect(text).not.toMatch(/(^|[\s(=])-\d/);
			expect(words(text), text).toBeLessThanOrEqual(18);
			said.add(text);
		}
		expect(said.size).toBeGreaterThan(1);
	});
	it.each(pages)("$id: own plan and model values lie on the model's scales", ({
		studio,
		lesson,
	}) => {
		const settings = [
			studio.plan,
			...studio.pieces.flatMap((piece) => (piece.lab ? [piece.lab] : [])),
			...(studio.explore.kind === "lab" ? [studio.explore.start] : []),
		];
		for (const setting of settings)
			for (const [key, value] of Object.entries(setting)) {
				const param = lesson.lab.params.find((p) => p.key === key);
				expect(param, key).toBeDefined();
				if (param) expect(clampParam(param, value), key).toBe(value);
			}
	});
	it("says for each order what is missing and what is shown", () => {
		for (const { studio, lesson } of pages) {
			expect(studio.orders).toHaveLength(lesson.lab.goals.length);
			for (const { hint, done } of studio.orders) {
				expect(words(hint), hint).toBeLessThanOrEqual(20);
				expect(words(done), done).toBeLessThanOrEqual(20);
				expect(hint).not.toBe(done);
			}
			expect(studio.slips).toHaveLength(lesson.quiz.options.length - 1);
		}
	});
});

describe("practice tasks", () => {
	/** The kinds of tasks behind these pages, by the generators they call. */
	const kindsOf = (
		lesson: Lesson,
		pages: number[],
		attempt = 1,
	): [string, number][] =>
		pages.map((page) => {
			const calls: [string, number][] = [];
			const exercises = lesson.exercises.map((g) => ({
				...g,
				make: (...[rng, level]: Parameters<typeof g.make>): ExerciseTask => {
					calls.push([g.id, level]);
					return g.make(rng, level);
				},
			}));
			makeTask({ ...lesson, exercises }, page, attempt);
			expect(calls).toHaveLength(1);
			return calls[0];
		});
	it("has three tasks with a tip and two harder bonus tasks of different kinds", () => {
		for (const lesson of ALL_LESSONS) {
			expect(practicePages(lesson)).toEqual([0, 1, 2, 3, 4, 5]);
			const tasks = kindsOf(lesson, requiredPages(lesson).slice(1));
			const bonus = kindsOf(lesson, bonusPages(lesson));
			expect(tasks.map(([, level]) => level)).toEqual([1, 1, 1]);
			expect(bonus.map(([, level]) => level)).toEqual([2, 2]);
			// All kinds of a lesson come up in the tasks, and two in the bonus.
			expect(new Set(tasks.map(([id]) => id)).size, lesson.id).toBe(
				lesson.exercises.length,
			);
			expect(new Set(bonus.map(([id]) => id)).size, lesson.id).toBe(2);
		}
	});
	it("lets every kind of task come up as a task and as a bonus", () => {
		for (const lesson of ALL_LESSONS) {
			const met = (pages: number[]) =>
				new Set(
					[1, 2, 3, 4].flatMap((attempt) =>
						kindsOf(lesson, pages, attempt).map(([id]) => id),
					),
				);
			const all = new Set(lesson.exercises.map((g) => g.id));
			expect(met(requiredPages(lesson).slice(1)), lesson.id).toEqual(all);
			expect(met(bonusPages(lesson)), lesson.id).toEqual(all);
		}
	});
	it("gives a tip to every task and none to the bonus, which has a hint instead", () => {
		for (const lesson of ALL_LESSONS)
			for (const page of practicePages(lesson).slice(1))
				for (let attempt = 1; attempt <= 12; attempt++) {
					const task = makeTask(lesson, page, attempt);
					const where = `${lesson.id}:${page}`;
					expect(Boolean(task.formulaHint), where).toBe(page <= 3);
					expect(task.feedbackHint?.length, where).toBeGreaterThan(
						page <= 3 ? 4 : 20,
					);
				}
	});
	it("has no bonus task that is only guessing between two buttons, once or twice", () => {
		const guesses = ALL_LESSONS.flatMap((lesson) =>
			bonusPages(lesson)
				.filter((page) =>
					Array.from({ length: 40 }, (_, i) =>
						makeTask(lesson, page, i + 1),
					).some(({ fields }) =>
						fields.every(
							(field) => field.kind === "choice" && field.options.length < 3,
						),
					),
				)
				.map((page) => `${lesson.id}:${page}`),
		);
		expect(guesses).toEqual([]);
	});
	it("asks the bonus in other words than the tasks", () => {
		const frame = (task: ExerciseTask) =>
			task.prompt.replace(/<[^>]*>/g, " ").replace(/[\d.,−]+/g, "#");
		const same = ALL_LESSONS.flatMap((lesson) => {
			const frames = (pages: number[]) =>
				new Set(
					pages.flatMap((page) =>
						Array.from({ length: 30 }, (_, i) =>
							frame(makeTask(lesson, page, i + 1)),
						),
					),
				);
			const tasks = frames(requiredPages(lesson).slice(1));
			return [...frames(bonusPages(lesson))]
				.filter((text) => tasks.has(text))
				.map((text) => `${lesson.id}: ${text}`);
		});
		expect(same).toEqual([]);
	});
	it("makes the same task from the same numbers and new ones after that", () => {
		for (const lesson of ALL_LESSONS)
			for (const page of practicePages(lesson).slice(1)) {
				const drawn = Array.from({ length: 12 }, (_, attempt) => {
					const { prompt, given, fields } = makeTask(lesson, page, attempt + 1);
					return JSON.stringify([prompt, given, fields]);
				});
				const { prompt, given, fields } = makeTask(lesson, page, 1);
				expect(JSON.stringify([prompt, given, fields])).toBe(drawn[0]);
				expect(new Set(drawn).size, `${lesson.id}:${page}`).toBeGreaterThan(1);
			}
	});
	it("writes large numbers in groups of three and one thing in the singular", () => {
		for (const lesson of ALL_LESSONS)
			for (const page of practicePages(lesson).slice(1))
				for (let attempt = 1; attempt <= 40; attempt++) {
					const task = makeTask(lesson, page, attempt);
					const text = [task.prompt, ...task.given, ...task.steps]
						.join(" ")
						.replace(/<[^>]*>/g, " ");
					// Dual numbers are written without points.
					const digits = /^nz-[56]/.test(lesson.id)
						? text.replace(/\b[01]+\b/g, "")
						: text;
					expect(digits, lesson.id).not.toMatch(/\d{5}/);
					// Options are shown as plain text, so markup would be readable.
					for (const field of task.fields)
						if (field.kind === "choice")
							expect(field.options.join(" ")).not.toMatch(/<\/?[a-z]|&\w+;/i);
					expect(text, lesson.id).not.toMatch(
						/(^|[^\d.,])1 (Striche|Einheiten|Packungen|Kinder|Teile|Schritte|Kästchen passen)\b/,
					);
				}
	});
});

describe("text on the page", () => {
	it("keeps a number and its unit on one line", () => {
		expect(rich("genau *15 cm²* und 3 · 4")).toBe(
			'genau <b class="term">15\u00a0cm²</b> und 3\u00a0·\u00a04',
		);
		expect(plain("genau *15 cm²*")).toBe("genau 15\u00a0cm²");
		expect(rich("9 gleiche Kästen")).toBe("9 gleiche Kästen");
	});
	const strings = (value: unknown, key = ""): string[] =>
		key === "picture"
			? []
			: typeof value === "string"
				? [value]
				: value && typeof value === "object"
					? Object.entries(value).flatMap(([k, v]) => strings(v, k))
					: [];
	it("writes numbers and signs the German way", () => {
		for (const text of strings(STUDIO)) {
			// A point only groups thousands.
			for (const [number] of text.matchAll(/\d+(?:\.\d+)+/g))
				expect(number).toMatch(/^\d{1,3}(\.\d{3})+$/);
			expect(text).not.toMatch(/(^|[\s(=])-\d/);
			expect(text).not.toMatch(/undefined|NaN/);
		}
	});
	it("marks terms in pairs", () => {
		for (const text of strings(STUDIO))
			expect((text.match(/\*/g) ?? []).length % 2).toBe(0);
	});
	it("stays short: 20 words before the first action, 32 in an explanation", () => {
		for (const s of STUDIO) {
			expect(words(s.hook), s.hook).toBeLessThanOrEqual(20);
			expect(words(s.found), s.found).toBeLessThanOrEqual(32);
			expect([3, 4]).toContain(s.pieces.length);
			for (const piece of s.pieces)
				expect(words(piece.text), piece.text).toBeLessThanOrEqual(32);
			expect(words(s.note), s.note).toBeLessThanOrEqual(12);
			expect(words(s.topic), s.topic).toBeLessThanOrEqual(9);
		}
	});

	it("leaves the borders out where it names acute, obtuse and reflex angles", () => {
		const chips = studioLesson("ge-7-winkel").pieces.flatMap((piece) =>
			(piece.chips ?? []).flat(),
		);
		const label = (name: string) =>
			chips.find((chip) => chip.text === name && /\d/.test(chip.label ?? ""))
				?.label;
		expect(label("spitz")).toBe("über 0°, unter 90°");
		expect(label("stumpf")).toBe("über 90°, unter 180°");
		expect(label("überstumpf")).toBe("über 180°, unter 360°");
	});
});

describe("pictures", () => {
	const looks = (studio: (typeof STUDIO)[number]): string[] => [
		...new Set([
			...looksOf(studio.explore),
			studio.finalLook,
			...studio.pieces.flatMap((p) => (p.lab ? [] : [p.look ?? studio.finalLook])),
		]),
	];
	it("draws an own one for every lesson with a picture", () => {
		const drawn = STUDIO.filter((s) => s.explore.kind !== "lab");
		expect(new Set(drawn.map((s) => s.picture.label)).size).toBe(drawn.length);
		expect(new Set(drawn.map((s) => s.picture.art)).size).toBe(drawn.length);
	});
	it.each(pages)("$id: every look is a drawing of its own", ({ studio }) => {
		const own = looks(studio);
		const drawings = own.map((look) => pictureHtml(studio.picture, look));
		expect(new Set(drawings).size).toBe(own.length);
		expect(studio.picture.label).not.toMatch(/[<>"]/);
		for (const look of own) expectWellFormed(artOf(studio.picture, look));
		if (typeof studio.picture.art !== "string") return;
		// No part waits for a look that never comes; "since" counts up to nine.
		const known = new Set(own.flatMap((look) => look.split(" ")));
		for (const [, when] of studio.picture.art.matchAll(/data-when="([^"]*)"/g))
			expect(
				when
					.split(/[ +]/)
					.some((part) => part.startsWith("!") || known.has(part)),
				when,
			).toBe(true);
	});
	it("letters pictures and models large enough for a small phone", () => {
		// 35 units are 14 pixels in a picture 320 pixels wide.
		const small = (art: string) =>
			[...art.matchAll(/font-size="([\d.]+)"/g)].filter(
				([, size]) => Number(size) < 35,
			).length;
		for (const { id, studio, lesson } of pages) {
			for (const look of looks(studio))
				expect(small(artOf(studio.picture, look)), id).toBe(0);
			const { render } = labView(lesson.lab.kind);
			for (const values of sampled(lesson))
				expect(
					small(render(values, computeReadouts(lesson.lab, values))),
					id,
				).toBe(0);
		}
	});
	it.each(pages)("$id: a well-formed model at every setting", ({ lesson }) => {
		const { render } = labView(lesson.lab.kind);
		for (const values of sampled(lesson))
			expectWellFormed(render(values, computeReadouts(lesson.lab, values)));
	});
});

function solve(
	progress: Progress,
	lesson: Lesson,
	parts: { goals?: number; pages?: number[] },
): void {
	for (const goal of lesson.lab.goals.slice(0, parts.goals ?? 0))
		recordGoal(progress, lesson.id, goal.id);
	for (const page of parts.pages ?? []) recordTask(progress, lesson, page);
}
describe("stars and stored progress", () => {
	const story = lessonOf("nz-4-runden");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		solve(progress, story, { goals: 2 });
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		solve(progress, story, { goals: 3 });
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solve(progress, story, { pages: requiredPages(story) });
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solve(progress, story, { pages: bonusPages(story) });
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});
	it("keeps everything stored before the redesign", () => {
		const ids = ALL_LESSONS.map((l) => l.id);
		// Exactly what version 0.0 wrote for a child who had finished everything.
		const old = {
			activeLessonId: ids[3],
			difficultyLevel: 2,
			quizDone: ids,
			labGoals: Object.fromEntries(
				ALL_LESSONS.map((l) => [l.id, l.lab.goals.map((g) => g.id)]),
			),
			solved: Object.fromEntries(ids.map((id) => [id, { 1: 3, 2: 5 }])),
			attempts: Object.fromEntries(ids.map((id) => [id, 9])),
			celebratedStageIds: STAGES.map((s) => s.id),
			celebratedLessonIds: ids,
		};
		const progress = parseProgress(JSON.stringify(old));
		const { celebratedLessonIds, celebratedStageIds, difficultyLevel, ...kept } =
			old;
		expect(difficultyLevel).toBe(2);
		expect(celebratedLessonIds).toHaveLength(52);
		expect(celebratedStageIds).toHaveLength(6);
		expect(progress).toEqual({
			...freshProgress(),
			...kept,
			places: ids.flatMap((id) =>
				([1, 2] as const).flatMap((level) =>
					[1, 2, 3].map((place) => placeKey(id, level, place)),
				),
			),
		});
		expect(completion(progress).completed).toBe(52);
		for (const lesson of ALL_LESSONS)
			expect(starsOf(progress, lesson), lesson.id).toEqual([true, true, true]);
		// A child in the middle of a lesson keeps each solved task as well.
		const half = parseProgress(
			JSON.stringify({ ...old, solved: { [story.id]: { 1: 2, 2: 0 } } }),
		);
		expect(half.places).toEqual([`${story.id}:1:1`, `${story.id}:1:2`]);
		expect(starsOf(half, story)).toEqual([true, false, false]);
	});
	it("keeps a lesson finished that was solved on level 2 only", () => {
		const progress = freshProgress();
		solve(progress, story, { goals: 3 });
		const places = [1, 2, 3].map((place) => placeKey(story.id, 2, place));
		progress.places = places;
		const again = parseProgress(
			JSON.stringify({ ...progress, difficultyLevel: 2 }),
		);
		expect(again).not.toHaveProperty("difficultyLevel");
		expect(isComplete(again, story.id)).toBe(true);
		expect(starsOf(again, story)).toEqual([true, true, true]);
		expect(siteOf(again, story)).toEqual({ built: 1, lamps: [2, 2] });
		// With the workshop still open, the house shows the solved tasks too.
		const open = { ...again, labGoals: {} };
		expect(starsOf(open, story)).toEqual([false, true, true]);
		expect(siteOf(open, story).built).toBeCloseTo(4 / 7);
		// The two bonus tasks alone do not replace tasks 1 to 3.
		again.places = places.slice(0, 2);
		expect(tasksSolved(again, story)).toBe(false);
		expect(isComplete(again, story.id)).toBe(false);
	});
	it("does not let a bonus answer finish a half-done level 2", () => {
		const level2 = (places: number[]) =>
			places.map((place) => placeKey(story.id, 2, place));
		// What the child had solved on level 2, and what it counts as now.
		for (const [before, after] of [
			[[1], [1]],
			[[2], [2]],
			[[3], [1]],
			[[1, 2], [1, 2]],
			[[1, 3], [1, 2]],
			[[2, 3], [1, 2]],
		]) {
			const old = freshProgress();
			solve(old, story, { goals: 3 });
			old.places = level2(before);
			const progress = parseProgress(
				JSON.stringify({ ...old, difficultyLevel: 2 }),
			);
			expect([...progress.places].sort(), String(before)).toEqual(
				level2(after),
			);
			solve(progress, story, { pages: bonusPages(story) });
			const later = parseProgress(JSON.stringify(progress));
			for (const state of [progress, later]) {
				expect(starsOf(state, story)).toEqual([true, false, true]);
				expect(isComplete(state, story.id)).toBe(false);
			}
			solve(later, story, { pages: requiredPages(story) });
			expect(isComplete(later, story.id)).toBe(true);
		}
	});
	it("drops unknown goals, places and settings from a damaged state", () => {
		const { id } = story;
		const goal = story.lab.goals[0].id;
		const progress = parseProgress(
			JSON.stringify({
				labGoals: { [id]: [goal, goal, "nope", 7], fremd: ["x"] },
				places: [`${id}:2:1`, `${id}:3:1`, `${id}:1:4`, "nope:1:1"],
				solved: { [id]: { 1: -4, 2: "viele" } },
				plans: { [id]: { n: 1e99, fremd: 3 }, fremd: {} },
			}),
		);
		expect(progress.labGoals).toEqual({ [id]: [goal] });
		expect(progress.places).toEqual([`${id}:2:1`]);
		expect(progress.solved).toEqual({ [id]: { 1: 0, 2: 0 } });
		expect(Object.keys(progress.plans)).toEqual([id]);
		expect(progress.plans[id]).not.toHaveProperty("fremd");
		for (const param of story.lab.params)
			expect(clampParam(param, progress.plans[id][param.key])).toBe(
				progress.plans[id][param.key],
			);
	});
	it("merges goals and tasks from two open tabs", () => {
		const stored = new Map<string, string>();
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => void stored.set(key, value),
		});
		const [one, two] = [loadProgress(), loadProgress()];
		const start = freshProgress();
		const [first, second] = story.lab.goals;
		recordGoal(one, story.id, first.id);
		saveProgress(one, start);
		recordGoal(two, story.id, second.id);
		recordTask(two, story, bonusPages(story)[0]);
		saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.labGoals[story.id]].sort()).toEqual(
			[first.id, second.id].sort(),
		);
		expect(merged.places).toEqual([`${story.id}:2:1`]);
		vi.unstubAllGlobals();
	});
});

describe("the building site beside the tasks", () => {
	const lesson = lessonOf("ge-1-grundbegriffe");
	it("grows with every solved order and task and is finished with the lesson", () => {
		const progress = freshProgress();
		const shares = [siteOf(progress, lesson).built];
		for (const goal of lesson.lab.goals) {
			recordGoal(progress, lesson.id, goal.id);
			shares.push(siteOf(progress, lesson).built);
		}
		for (const page of requiredPages(lesson)) {
			expect(isComplete(progress, lesson.id)).toBe(false);
			recordTask(progress, lesson, page);
			shares.push(siteOf(progress, lesson).built);
		}
		expect(shares[0]).toBe(0);
		expect(shares.at(-1)).toBe(1);
		for (let i = 1; i < shares.length; i++)
			expect(shares[i]).toBeGreaterThan(shares[i - 1]);
		recordTask(progress, lesson, bonusPages(lesson)[0]);
		expect(siteOf(progress, lesson)).toEqual({ built: 1, lamps: [1, 2] });
	});
	it("draws every building at every stage", () => {
		for (const own of ALL_LESSONS)
			for (const [built, before] of [
				[0, 0],
				[0.4, 0.2],
				[1, 0.8],
				[1, 1],
			]) {
				const html = siteHtml(own, { built, lamps: [1, 2] }, before);
				expectWellFormed(html.replace(/<\/?figcaption>/g, ""));
				expect(html).toContain(buildingName(own.id));
				expect(html.includes("fertig!")).toBe(built === 1);
			}
	});
});

describe("the town", () => {
	const page = (done: string[], more: Partial<WayState> = {}) =>
		wayHtml({
			stages: STAGES,
			lessons: ALL_LESSONS,
			done: (id) => done.includes(id),
			begun: done.length > 0,
			stars: () => "",
			plan: () => undefined,
			next: ALL_LESSONS[0],
			open: "1",
			notice: "",
			...more,
		});
	const count = (html: string, part: string) => html.split(part).length - 1;
	it("has one lot for every lesson, inside its district and apart from the others", () => {
		expect(STOPS).toHaveLength(ALL_LESSONS.length);
		let top = 0;
		const rowOf = new Map<number, number>();
		for (const { stageNumber: n } of STAGES) {
			rowOf.set(n, top);
			top += AREAS[n].rows.length;
		}
		ALL_LESSONS.forEach((lesson, i) => {
			const [x, y] = STOPS[i];
			const n = findLessonById(lesson.id)?.stage.stageNumber ?? 0;
			const { rows } = AREAS[n];
			const first = rowOf.get(n) ?? -1;
			expect(y).toBeGreaterThan(first * 92);
			expect(y).toBeLessThan((first + rows.length) * 92);
			expect(x - 34).toBeGreaterThanOrEqual(0);
			expect(x + 34).toBeLessThanOrEqual(420);
			for (const [ox, oy] of STOPS.slice(0, i))
				expect(Math.hypot(x - ox, y - oy)).toBeGreaterThan(68);
		});
		for (const { stageNumber: n, lessons } of STAGES)
			expect(AREAS[n].rows.reduce((a, b) => a + b)).toBe(lessons.length);
	});
	it("lists every lesson once and opens one district", () => {
		const html = page([]);
		for (const lesson of ALL_LESSONS)
			expect(
				count(html, `class="lesson-link " data-lesson="${lesson.id}"`),
			).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, '" hidden>')).toBe(STAGES.length - 1);
	});
	it("introduces the two guides once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Ida");
		expect(first).toContain("ich bin Deniz");
		expect(first).toContain("Los geht’s");
		const later = page([ALL_LESSONS[0].id], { next: ALL_LESSONS[1] });
		expect(later).not.toContain("Ich bin Ida");
		expect(later).toContain("Weiter");
		expect(later).toContain(studioLesson(ALL_LESSONS[1].id).topic);
	});
	it("puts a building and a plan down for every finished lesson", () => {
		expect(count(page([]), 'class="plan-page"')).toBe(0);
		const html = page(
			ALL_LESSONS.map((l) => l.id),
			{ next: undefined },
		);
		expect(count(html, 'class="plan-page"')).toBe(ALL_LESSONS.length);
		expect(count(html, 'class="lot"')).toBe(0);
		expect(html).not.toMatch(/NaN|undefined/);
	});
	it("shows the new building on arrival and says when a district is complete", () => {
		const own = STAGES[0].lessons;
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Neu gebaut: ${buildingName(own[0].id)}!`);
		const last = own[own.length - 1];
		expect(
			page(
				own.map((l) => l.id),
				{ arrival: last },
			),
		).toContain("Zahlen: alles gebaut!");
	});
	it("gives every lesson its own building and a page with the child's setting", () => {
		const ids = ALL_LESSONS.map((l) => l.id);
		expect(new Set(ids.map(buildingName)).size).toBe(ids.length);
		expect(new Set(ids.map(building)).size).toBe(ids.length);
		for (const { id, studio, lesson } of pages) {
			const own = planPage(lesson, studio);
			expect(own).toContain(buildingName(id));
			expect(own).toMatch(/<svg[^>]*role="img"/);
			expect(own).not.toMatch(/NaN|undefined|data-handle/);
			const witness = Object.values(GOAL_WITNESSES[id])[0];
			expect(planPage(lesson, studio, witness), id).not.toBe(own);
		}
	});
});
