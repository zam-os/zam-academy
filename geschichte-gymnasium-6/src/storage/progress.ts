import { CORE_LESSONS, findLesson, LESSONS } from "../curriculum";
import type { TextNumber } from "../model/types";
import { canReview } from "../practice";
import {
	goalKey,
	goalsReached,
	solvedKey,
	studioDone,
	type TaskGroup,
} from "../studio/stars";

export const STORAGE_KEY = "geschichte_gy6_academy_progress_v1";
export interface Progress {
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	quizDone: string[];
	workshopDone: string[];
	writingDone: string[];
	drafts: Record<string, string>;
	/**
	 * Lessons finished under the rule of version 0.0: quick check, workshop
	 * and an own text on level 1 compared with the model. They stay finished.
	 */
	earlier: string[];
	/** Reached workshop goals, "lesson:1" to "lesson:3". */
	goals: string[];
	/** Solved practice tasks, "lesson:group:task"; see TaskGroup. */
	solved: string[];
}
export const writingKey = (id: string, text: TextNumber): string =>
	`${id}:${text}`;
const lessonIds = new Set(LESSONS.map((lesson) => lesson.id));
const writingKeys = new Set(
	LESSONS.flatMap((lesson) => [
		writingKey(lesson.id, 1),
		writingKey(lesson.id, 2),
	]),
);
export function freshProgress(): Progress {
	return {
		resetAt: 0,
		activeLessonId: CORE_LESSONS[0].id,
		quizDone: [],
		workshopDone: [],
		writingDone: [],
		drafts: {},
		earlier: [],
		goals: [],
		solved: [],
	};
}
const unique = (
	value: unknown,
	keep: (entry: string) => boolean,
): string[] =>
	Array.isArray(value)
		? [
				...new Set(
					value.filter(
						(entry): entry is string => typeof entry === "string" && keep(entry),
					),
				),
			]
		: [];
const strings = (value: unknown, allowed: Set<string>): string[] =>
	unique(value, (entry) => allowed.has(entry));
/** Keys written by the step-by-step lessons; the tasks behind them may grow. */
const lessonKeys = (value: unknown, shape: RegExp): string[] =>
	unique(
		value,
		(entry) => shape.test(entry) && lessonIds.has(entry.split(":")[0]),
	);

export function parseProgress(raw: string | null): Progress {
	const base = freshProgress();
	try {
		const value: unknown = JSON.parse(raw ?? "null");
		if (!value || typeof value !== "object" || Array.isArray(value))
			return base;
		const data = value as Record<string, unknown>;
		const drafts: Record<string, string> = {};
		if (
			data.drafts &&
			typeof data.drafts === "object" &&
			!Array.isArray(data.drafts)
		)
			for (const [key, text] of Object.entries(data.drafts))
				if (writingKeys.has(key) && typeof text === "string")
					drafts[key] = text.slice(0, 8000);
		const quizDone = strings(data.quizDone, lessonIds);
		const workshopDone = strings(data.workshopDone, lessonIds);
		const writingDone = strings(data.writingDone, writingKeys).filter((key) =>
			canReview(drafts[key] ?? ""),
		);
		const solved = lessonKeys(
			data.solved,
			/^[a-z0-9-]+:(?:1|bonus):[a-z0-9-]+$/,
		);
		// The first version did not know this list; read it from its marks once.
		const earlier = Array.isArray(data.earlier)
			? strings(data.earlier, lessonIds)
			: quizDone.filter(
					(id) =>
						workshopDone.includes(id) &&
						writingDone.includes(writingKey(id, 1)),
				);
		return {
			resetAt:
				typeof data.resetAt === "number" &&
				Number.isSafeInteger(data.resetAt) &&
				data.resetAt >= 0
					? data.resetAt
					: 0,
			activeLessonId:
				typeof data.activeLessonId === "string" &&
				lessonIds.has(data.activeLessonId)
					? data.activeLessonId
					: base.activeLessonId,
			quizDone,
			workshopDone,
			writingDone,
			drafts,
			earlier,
			goals: lessonKeys(data.goals, /^[a-z0-9-]+:[123]$/),
			solved,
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
// Track explicit draft edits per in-memory tab object so concurrent locked
// saves never overwrite newer local keystrokes or unrelated remote drafts.
let editRevision = 0;
const pendingDraftEdits = new WeakMap<Progress, Map<string, number>>();
function draftEditsFor(progress: Progress): Map<string, number> {
	let edits = pendingDraftEdits.get(progress);
	if (!edits) {
		edits = new Map();
		pendingDraftEdits.set(progress, edits);
	}
	return edits;
}

/**
 * Finished checks grow across tabs. Only a text edited since this tab's last
 * saved baseline may replace a newer stored draft; an assessment belongs to
 * that exact text.
 */
export function mergeProgress(
	stored: Progress,
	own: Progress,
	baseline: Progress,
	editedKeys?: ReadonlySet<string>,
): Progress {
	if (stored.resetAt > own.resetAt)
		return { ...stored, activeLessonId: own.activeLessonId };
	if (own.resetAt > stored.resetAt) return own;
	const join = (a: string[], b: string[]) => [...new Set([...a, ...b])];
	const drafts: Progress["drafts"] = {};
	for (const key of new Set([
		...Object.keys(stored.drafts),
		...Object.keys(own.drafts),
	])) {
		const edited = editedKeys
			? editedKeys.has(key)
			: (own.drafts[key] ?? "") !== (baseline.drafts[key] ?? "");
		drafts[key] = edited
			? (own.drafts[key] ?? "")
			: (stored.drafts[key] ?? own.drafts[key] ?? "");
	}
	return {
		...own,
		quizDone: join(stored.quizDone, own.quizDone),
		workshopDone: join(stored.workshopDone, own.workshopDone),
		drafts,
		writingDone: join(
			stored.writingDone.filter((key) => drafts[key] === stored.drafts[key]),
			own.writingDone.filter((key) => drafts[key] === own.drafts[key]),
		).filter((key) => canReview(drafts[key] ?? "")),
		earlier: join(stored.earlier, own.earlier),
		goals: join(stored.goals, own.goals),
		solved: join(stored.solved, own.solved),
	};
}

function writeProgress(
	progress: Progress,
	own: Progress,
	baseline: Progress,
	submitted: Map<string, number>,
	onSaved?: (saved: Progress) => void,
): boolean {
	try {
		const current = draftEditsFor(progress);
		const editedKeys = new Set<string>(submitted.keys());
		for (const key of new Set([
			...Object.keys(own.drafts),
			...Object.keys(baseline.drafts),
		])) {
			if ((own.drafts[key] ?? "") !== (baseline.drafts[key] ?? ""))
				editedKeys.add(key);
		}
		const latest = parseProgress(localStorage.getItem(STORAGE_KEY));
		const merged = mergeProgress(latest, own, baseline, editedKeys);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
		for (const [key, rev] of submitted) {
			if (current.get(key) === rev) current.delete(key);
		}
		// Adopt remote work while keeping any newer edits made while waiting for the lock.
		const stillEdited = new Set<string>(current.keys());
		for (const key of new Set([
			...Object.keys(progress.drafts),
			...Object.keys(own.drafts),
		])) {
			if ((progress.drafts[key] ?? "") !== (own.drafts[key] ?? ""))
				stillEdited.add(key);
		}
		Object.assign(progress, mergeProgress(merged, progress, own, stillEdited));
		onSaved?.(merged);
		return true;
	} catch {
		return false;
	}
}

/**
 * Coordinate the full read/merge/write across tabs with Web Locks when available.
 * Falls back to direct merge/write when Web Locks is unsupported or unavailable
 * on opaque origins (for example offline file:// bundles).
 */
export function saveProgress(
	progress: Progress,
	baseline: Progress,
	onSaved?: (saved: Progress) => void,
): Promise<boolean> {
	const own = structuredClone(progress);
	const base = structuredClone(baseline);
	const submitted = new Map(draftEditsFor(progress));
	const commit = () => writeProgress(progress, own, base, submitted, onSaved);
	const locks =
		typeof navigator === "undefined" ? undefined : navigator.locks;
	if (!locks?.request) return Promise.resolve(commit());
	return Promise.resolve()
		.then(() => locks.request(STORAGE_KEY, commit))
		.catch((error: unknown) => {
			if (
				error instanceof DOMException &&
				(error.name === "SecurityError" || error.name === "NotSupportedError")
			)
				return commit();
			return false;
		});
}

export function resetProgress(previous: Progress): Progress {
	return {
		...freshProgress(),
		resetAt: Math.max(Date.now(), previous.resetAt + 1),
	};
}

/** Any edit invalidates the comparison and self-assessment of that exact draft. */
export function updateDraft(
	progress: Progress,
	id: string,
	number: TextNumber,
	text: string,
): void {
	const key = writingKey(id, number);
	const trimmed = text.slice(0, 8000);
	if (progress.drafts[key] !== trimmed) {
		draftEditsFor(progress).set(key, ++editRevision);
		progress.drafts[key] = trimmed;
		progress.writingDone = progress.writingDone.filter(
			(entry) => entry !== key,
		);
	}
}
const add = (list: string[], key: string): void => {
	if (!list.includes(key)) list.push(key);
};
/** All three goals are also saved the way the first version read them. */
export function recordGoal(progress: Progress, id: string, goal: number): void {
	add(progress.goals, goalKey(id, goal));
	if (goalsReached(progress, id) === 3) add(progress.workshopDone, id);
}
export function recordTask(
	progress: Progress,
	id: string,
	group: TaskGroup,
	task: string,
): void {
	if (task === "quiz") add(progress.quizDone, id);
	else add(progress.solved, solvedKey(id, group, task));
}
/** Counts only for the exact text that was compared with the model. */
export function confirmWriting(
	progress: Progress,
	id: string,
	number: TextNumber,
	compared: string,
): boolean {
	const key = writingKey(id, number);
	if (!canReview(compared) || progress.drafts[key] !== compared.slice(0, 8000))
		return false;
	add(progress.writingDone, key);
	return true;
}

/** Whether a text of the child's own was compared with its model. */
export const isWritten = (
	progress: Progress,
	id: string,
	number: TextNumber,
): boolean => progress.writingDone.includes(writingKey(id, number));

/**
 * Three workshop goals and the required tasks; the bonus is never needed.
 * Everything an earlier version called complete is complete by this rule too.
 */
export function isComplete(progress: Progress, id: string): boolean {
	const lesson = findLesson(id);
	return lesson !== undefined && studioDone(progress, lesson);
}
/** Has the child begun anywhere? Decides between "Los geht’s" and "Weiter". */
export const hasBegun = (progress: Progress): boolean =>
	[
		progress.goals,
		progress.solved,
		progress.quizDone,
		progress.workshopDone,
		Object.values(progress.drafts).filter((text) => text.trim()),
	].some((list) => list.length > 0);
export function completion(progress: Progress): {
	completed: number;
	total: number;
	percent: number;
} {
	const completed = CORE_LESSONS.filter((lesson) =>
		isComplete(progress, lesson.id),
	).length;
	return {
		completed,
		total: CORE_LESSONS.length,
		percent: Math.round((100 * completed) / CORE_LESSONS.length),
	};
}
