import { ALL_LESSONS, findLessonById } from "../curriculum";
import { clampParam, defaultLabValues } from "../lab/engine";
import type { DifficultyLevel, LabValues, Lesson } from "../model/types";
import { canReview } from "../practice";
import { goalsReached, placeKey, placeOf, studioDone } from "../studio/stars";

export const STORAGE_KEY = "mathe_ms5_academy_progress_v1";
export const DEFAULT_LESSON_ID = "nz-1-zahlenmenge";

export interface Progress {
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	/** Lessons whose quick check was answered correctly. */
	quizDone: string[];
	/** Lab goal ids reached, per lesson. */
	labGoals: Record<string, string[]>;
	/** Correctly solved exercises per lesson: 1 the tasks, 2 the bonus. */
	solved: Record<string, { 1: number; 2: number }>;
	/** Attempt counters that seed the next generated task, per lesson. */
	attempts: Record<string, number>;
	/**
	 * Solved places in the practice step: "lesson:1:1" to "lesson:1:3" are tasks
	 * 1 to 3, "lesson:2:1" and "lesson:2:2" the bonus tasks 4 and 5. A third
	 * place "lesson:2:3" stands for a finished level 2 of an older version.
	 */
	places: string[];
	/** The child's own explanations, per lesson. */
	drafts: Record<string, string>;
	/** Lessons whose explanation was compared with the sample. */
	writingDone: string[];
	/** The child's own setting of the model, for its page in the folder. */
	plans: Record<string, LabValues>;
}
/**
 * The former level 2 had three places. All three still count as the finished
 * tasks of a lesson. Fewer move to the two bonus places, so the third place
 * stands only for a level finished back then, and a new bonus answer can never
 * complete it.
 */
function movedToBonus(places: string[]): string[] {
	const kept = new Set(places);
	for (const { id } of ALL_LESSONS) {
		const [first, second, third] = [1, 2, 3].map((n) => placeKey(id, 2, n));
		if (!kept.has(third) || (kept.has(first) && kept.has(second))) continue;
		kept.delete(third);
		kept.add(kept.has(first) ? second : first);
	}
	return [...kept];
}
const LIMIT = 4000;
const lessonIds = new Set(ALL_LESSONS.map((lesson) => lesson.id));
export function freshProgress(): Progress {
	return {
		resetAt: 0,
		activeLessonId: DEFAULT_LESSON_ID,
		quizDone: [],
		labGoals: {},
		solved: {},
		attempts: {},
		places: [],
		drafts: {},
		writingDone: [],
		plans: {},
	};
}
const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === "object" && value !== null && !Array.isArray(value);
const strings = (value: unknown, keep: (entry: string) => boolean): string[] =>
	Array.isArray(value)
		? [
				...new Set(
					value.filter(
						(entry): entry is string =>
							typeof entry === "string" && keep(entry),
					),
				),
			]
		: [];
const count = (value: unknown): number =>
	typeof value === "number" && Number.isSafeInteger(value) && value > 0
		? value
		: 0;
/** What is stored under known lesson ids, each entry read by `read`. */
function perLesson<T>(
	value: unknown,
	read: (entry: unknown, lesson: Lesson) => T | null,
): Record<string, T> {
	const out: Record<string, T> = {};
	if (!isRecord(value)) return out;
	for (const lesson of ALL_LESSONS) {
		const entry = value[lesson.id];
		const kept = entry === undefined ? null : read(entry, lesson);
		if (kept !== null) out[lesson.id] = kept;
	}
	return out;
}
/** A setting of the lesson's model; anything the model cannot show is dropped. */
function readPlan(entry: unknown, { lab }: Lesson): LabValues | null {
	if (!isRecord(entry)) return null;
	const values = defaultLabValues(lab);
	for (const param of lab.params) {
		const raw = entry[param.key];
		if (typeof raw === "number") values[param.key] = clampParam(param, raw);
	}
	return values;
}

export function parseProgress(raw: string | null): Progress {
	const base = freshProgress();
	try {
		const data: unknown = JSON.parse(raw ?? "null");
		if (!isRecord(data)) return base;
		const known = (id: string) => lessonIds.has(id);
		const solved = perLesson(data.solved, (entry) =>
			isRecord(entry) ? { 1: count(entry[1]), 2: count(entry[2]) } : null,
		);
		// The first version counted solved tasks; each count fills the first places.
		const earlier = Object.entries(solved).flatMap(([id, done]) =>
			([1, 2] as const).flatMap((level) =>
				[1, 2, 3]
					.filter((place) => place <= done[level])
					.map((place) => placeKey(id, level, place)),
			),
		);
		const drafts = perLesson(data.drafts, (entry) =>
			typeof entry === "string" ? entry.slice(0, LIMIT) : null,
		);
		return {
			resetAt: count(data.resetAt),
			activeLessonId:
				typeof data.activeLessonId === "string" && known(data.activeLessonId)
					? data.activeLessonId
					: base.activeLessonId,
			quizDone: strings(data.quizDone, known),
			labGoals: perLesson(data.labGoals, (entry, { lab }) =>
				strings(entry, (id) => lab.goals.some((goal) => goal.id === id)),
			),
			solved,
			attempts: perLesson(data.attempts, (entry) => count(entry)),
			places: movedToBonus(
				Array.isArray(data.places)
					? strings(
							data.places,
							(entry) =>
								/^[a-z0-9-]+:[12]:[123]$/.test(entry) &&
								known(entry.split(":")[0]),
						)
					: earlier,
			),
			drafts,
			writingDone: strings(data.writingDone, known).filter((id) =>
				canReview(drafts[id] ?? ""),
			),
			plans: perLesson(data.plans, readPlan),
		};
	} catch {
		return base;
	}
}
export function loadProgress(): Progress {
	try {
		return parseProgress(localStorage.getItem(STORAGE_KEY));
	} catch {
		return freshProgress();
	}
}
const same = (a: unknown, b: unknown): boolean =>
	JSON.stringify(a) === JSON.stringify(b);
/** An entry this tab has edited since its last save wins, else the stored one. */
function edited<T>(
	stored: Record<string, T>,
	own: Record<string, T>,
	baseline: Record<string, T>,
): Record<string, T> {
	const out = { ...stored };
	for (const key of Object.keys(own))
		if (!(key in stored) || !same(own[key], baseline[key])) out[key] = own[key];
	return out;
}
const joined = (a: string[] = [], b: string[] = []): string[] => [
	...new Set([...a, ...b]),
];
const keysOf = (a: object, b: object): string[] =>
	joined(Object.keys(a), Object.keys(b));
/**
 * Finished work grows across tabs. Only a text or plan edited since this tab's
 * last saved baseline may replace a newer stored one; an assessment belongs to
 * that exact text.
 */
export function mergeProgress(
	stored: Progress,
	own: Progress,
	baseline: Progress,
): Progress {
	if (stored.resetAt > own.resetAt)
		return { ...stored, activeLessonId: own.activeLessonId };
	if (own.resetAt > stored.resetAt) return own;
	const drafts = edited(stored.drafts, own.drafts, baseline.drafts);
	const most = (id: string, level: DifficultyLevel) =>
		Math.max(stored.solved[id]?.[level] ?? 0, own.solved[id]?.[level] ?? 0);
	return {
		...own,
		quizDone: joined(stored.quizDone, own.quizDone),
		labGoals: Object.fromEntries(
			keysOf(stored.labGoals, own.labGoals).map((id) => [
				id,
				joined(stored.labGoals[id], own.labGoals[id]),
			]),
		),
		solved: Object.fromEntries(
			keysOf(stored.solved, own.solved).map((id) => [
				id,
				{ 1: most(id, 1), 2: most(id, 2) },
			]),
		),
		attempts: Object.fromEntries(
			keysOf(stored.attempts, own.attempts).map((id) => [
				id,
				Math.max(stored.attempts[id] ?? 0, own.attempts[id] ?? 0),
			]),
		),
		places: joined(stored.places, own.places),
		drafts,
		writingDone: joined(
			stored.writingDone.filter((id) => drafts[id] === stored.drafts[id]),
			own.writingDone.filter((id) => drafts[id] === own.drafts[id]),
		).filter((id) => canReview(drafts[id] ?? "")),
		plans: edited(stored.plans, own.plans, baseline.plans),
	};
}
/** Read immediately before writing: navigation in a stale tab must not erase work. */
export function saveProgress(progress: Progress, baseline: Progress): boolean {
	try {
		Object.assign(
			progress,
			mergeProgress(
				parseProgress(localStorage.getItem(STORAGE_KEY)),
				progress,
				baseline,
			),
		);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
		return true;
	} catch {
		return false;
	}
}
export const resetProgress = (previous: Progress): Progress => ({
	...freshProgress(),
	resetAt: Math.max(Date.now(), previous.resetAt + 1),
});

const add = (list: string[], key: string): void => {
	if (!list.includes(key)) list.push(key);
};
export function recordGoal(progress: Progress, id: string, goal: string): void {
	progress.labGoals[id] ??= [];
	add(progress.labGoals[id], goal);
}
/** Page 0 is the quick check, 1 to 3 are the tasks, 4 and 5 the bonus. */
export function recordTask(
	progress: Progress,
	lesson: Lesson,
	page: number,
): void {
	const { id } = lesson;
	if (page === 0) {
		add(progress.quizDone, id);
		return;
	}
	const { level, place } = placeOf(lesson, page);
	progress.solved[id] ??= { 1: 0, 2: 0 };
	progress.solved[id][level] += 1;
	add(progress.places, placeKey(id, level, place));
}
/** Every generated task takes the next number, so no task comes twice in a row. */
export function nextAttempt(progress: Progress, id: string): number {
	progress.attempts[id] = (progress.attempts[id] ?? 0) + 1;
	return progress.attempts[id];
}
/** Any edit invalidates the comparison of that exact text. */
export function updateDraft(
	progress: Progress,
	id: string,
	text: string,
): void {
	const kept = text.slice(0, LIMIT);
	if (progress.drafts[id] === kept) return;
	progress.drafts[id] = kept;
	progress.writingDone = progress.writingDone.filter((entry) => entry !== id);
}
/** Counts only for the exact text that was compared with the sample. */
export function confirmWriting(
	progress: Progress,
	id: string,
	compared: string,
): boolean {
	if (!canReview(compared) || progress.drafts[id] !== compared.slice(0, LIMIT))
		return false;
	add(progress.writingDone, id);
	return true;
}

/**
 * Three workshop orders, the quick check and tasks 1 to 3; the bonus is extra.
 * Everything an earlier version called complete is complete by this rule too.
 */
export function isComplete(progress: Progress, id: string): boolean {
	const found = findLessonById(id);
	return found !== undefined && studioDone(progress, found.lesson);
}
/** Has the child begun anywhere? Decides between "Los geht’s" and "Weiter". */
export const hasBegun = (progress: Progress): boolean =>
	progress.quizDone.length > 0 ||
	progress.places.length > 0 ||
	ALL_LESSONS.some((lesson) => goalsReached(progress, lesson) > 0) ||
	Object.values(progress.drafts).some((text) => text.trim() !== "");
export function completion(progress: Progress): {
	completed: number;
	total: number;
	percent: number;
} {
	const completed = ALL_LESSONS.filter((lesson) =>
		isComplete(progress, lesson.id),
	).length;
	return {
		completed,
		total: ALL_LESSONS.length,
		percent: Math.round((100 * completed) / ALL_LESSONS.length),
	};
}
