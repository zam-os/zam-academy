import { findLesson, LESSONS } from "../curriculum";
import { canReview, checkCases } from "../practice";
import { studioLesson } from "../studio/content";
import { FORMER_LEVEL_1 } from "../studio/former-level";
import {
	goalKey,
	solvedKey,
	studioDone,
	type TaskGroup,
} from "../studio/stars";
import type { TextNumber } from "../types";

export const STORAGE_KEY = "biologie_rs5_progress_v1";
export const writingKey = (id: string, text: TextNumber): string =>
	`${id}:${text}`;
export interface Progress {
	quizDone: string[];
	cases: Record<string, string[]>;
	drafts: Record<string, string>;
	writingDone: string[];
	/** Workshop goals reached, as "lesson:goal" (goal 1 to 3). */
	goals: string[];
	/** Tasks solved, as "lesson:group:task"; see TaskGroup. */
	solved: string[];
}
export const freshProgress = (): Progress => ({
	quizDone: [],
	cases: {},
	drafts: {},
	writingDone: [],
	goals: [],
	solved: [],
});
export function parseProgress(raw: string | null): Progress {
	const base = freshProgress();
	try {
		const data = JSON.parse(raw ?? "null");
		if (!data || typeof data !== "object" || Array.isArray(data)) return base;
		const ids = new Set(LESSONS.map((l) => l.id));
		const keys = new Set(
			LESSONS.flatMap((l) => [writingKey(l.id, 1), writingKey(l.id, 2)]),
		);
		const list = (value: unknown, allowed: Set<string>): string[] =>
			Array.isArray(value)
				? [
						...new Set(
							value.filter(
								(v): v is string => typeof v === "string" && allowed.has(v),
							),
						),
					]
				: [];
		const record = (value: unknown): Record<string, unknown> =>
			value && typeof value === "object" && !Array.isArray(value)
				? (value as Record<string, unknown>)
				: {};
		for (const [key, text] of Object.entries(record(data.drafts)))
			if (keys.has(key) && typeof text === "string")
				base.drafts[key] = text.slice(0, 8000);
		for (const [id, answers] of Object.entries(record(data.cases))) {
			const lesson = findLesson(id);
			if (lesson && Array.isArray(answers))
				base.cases[id] = lesson.cases.map((c, i) =>
					c.options.includes(answers[i]) ? answers[i] : "",
				);
		}
		base.quizDone = list(data.quizDone, ids);
		base.writingDone = list(data.writingDone, keys).filter((k) =>
			canReview(base.drafts[k] ?? ""),
		);
		// Both fields arrived with the step-by-step lessons. Progress stored
		// before that simply has none of them and keeps everything else.
		const known = (value: unknown, shape: RegExp): string[] =>
			Array.isArray(value)
				? [
						...new Set(
							value.filter(
								(v): v is string =>
									typeof v === "string" &&
									shape.test(v) &&
									ids.has(v.split(":")[0]),
							),
						),
					]
				: [];
		base.goals = known(data.goals, /^[a-z0-9-]+:[123]$/);
		base.solved = known(data.solved, /^[a-z0-9-]+:(?:1|2|bonus):[a-z0-9-]+$/);
		// Only progress from the time of the two levels names a level. There the
		// quick check and both cases were the whole level 1; it stays finished.
		if ("level" in data)
			for (const lesson of LESSONS) {
				const key = solvedKey(lesson.id, "1", FORMER_LEVEL_1);
				if (
					base.quizDone.includes(lesson.id) &&
					checkCases(lesson.cases, base.cases[lesson.id] ?? []).every(Boolean) &&
					!base.solved.includes(key)
				)
					base.solved.push(key);
			}
		return base;
	} catch {
		return base;
	}
}
// Each loaded object represents one tab. Only explicit actions are merged;
// action revisions keep queued saves from consuming edits made after them.
const initialized = new WeakSet<Progress>();
interface PendingChanges {
	quiz: Map<string, number>;
	cases: Map<string, number>;
	drafts: Map<string, number>;
	writing: Map<string, number>;
	goals: Map<string, number>;
	solved: Map<string, number>;
}
const kinds = [
	"quiz",
	"cases",
	"drafts",
	"writing",
	"goals",
	"solved",
] as const;
let revision = 0;
const pending = new WeakMap<Progress, PendingChanges>();
const emptyChanges = (): PendingChanges => ({
	quiz: new Map(),
	cases: new Map(),
	drafts: new Map(),
	writing: new Map(),
	goals: new Map(),
	solved: new Map(),
});
function changesFor(progress: Progress): PendingChanges {
	let changes = pending.get(progress);
	if (!changes) {
		changes = emptyChanges();
		pending.set(progress, changes);
	}
	return changes;
}
function mark(
	progress: Progress,
	kind: keyof PendingChanges,
	key: string,
): void {
	changesFor(progress)[kind].set(key, ++revision);
}
const copyProgress = (value: Progress): Progress =>
	parseProgress(JSON.stringify(value));
function mergeProgress(
	local: Progress,
	latest: Progress,
	changes: PendingChanges,
): Progress {
	const merged = copyProgress(latest);
	for (const id of changes.quiz.keys()) {
		merged.quizDone = merged.quizDone.filter((value) => value !== id);
		if (local.quizDone.includes(id)) merged.quizDone.push(id);
	}
	for (const id of changes.cases.keys()) {
		if (local.cases[id]) merged.cases[id] = [...local.cases[id]];
		else delete merged.cases[id];
	}
	// Reached goals and solved tasks are only ever added, never taken away.
	for (const kind of ["goals", "solved"] as const)
		for (const key of changes[kind].keys())
			if (local[kind].includes(key) && !merged[kind].includes(key))
				merged[kind].push(key);
	const keys = new Set([...changes.drafts.keys(), ...changes.writing.keys()]);
	for (const key of keys) {
		const draftChanged = changes.drafts.has(key);
		const text = draftChanged ? local.drafts[key] : latest.drafts[key];
		if (text !== undefined) merged.drafts[key] = text;
		else delete merged.drafts[key];
		// A confirmation belongs to the exact text that was compared. Never
		// attach a stale tab's confirmation to another tab's changed draft.
		const confirmed =
			draftChanged || latest.drafts[key] === local.drafts[key]
				? local.writingDone.includes(key)
				: latest.writingDone.includes(key);
		merged.writingDone = merged.writingDone.filter((value) => value !== key);
		if (confirmed && canReview(text ?? "")) merged.writingDone.push(key);
	}
	return copyProgress(merged);
}
export function loadProgress(): Progress {
	let progress: Progress;
	try {
		progress = parseProgress(localStorage.getItem(STORAGE_KEY));
	} catch {
		progress = freshProgress();
	}
	initialized.add(progress);
	return progress;
}
function writeProgress(
	progress: Progress,
	snapshot: Progress,
	submitted: PendingChanges,
): boolean {
	try {
		const current = changesFor(progress);
		const effective = emptyChanges();
		for (const kind of kinds)
			for (const [key, rev] of submitted[kind])
				if (current[kind].get(key) === rev) effective[kind].set(key, rev);
		// A fresh object is the explicit reset path. Reset it only once, even
		// if more than one save was queued before the first write succeeded.
		const merged = initialized.has(progress)
			? mergeProgress(
					snapshot,
					parseProgress(localStorage.getItem(STORAGE_KEY)),
					effective,
				)
			: copyProgress(snapshot);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
		for (const kind of kinds)
			for (const [key, rev] of effective[kind])
				if (current[kind].get(key) === rev) current[kind].delete(key);
		// Adopt remote work while retaining newer local actions that were not
		// part of this immutable save request (or superseded its actions).
		Object.assign(progress, mergeProgress(progress, merged, current));
		initialized.add(progress);
		return true;
	} catch {
		return false;
	}
}
/** Coordinate the entire read/merge/write across tabs when Web Locks exists. */
export async function saveProgress(progress: Progress): Promise<boolean> {
	const snapshot = copyProgress(progress);
	const submitted = emptyChanges();
	const current = changesFor(progress);
	for (const kind of kinds) submitted[kind] = new Map(current[kind]);
	const write = () => writeProgress(progress, snapshot, submitted);
	try {
		const locks =
			typeof navigator === "undefined" ? undefined : navigator.locks;
		if (!locks) return write();
		return await locks.request(STORAGE_KEY, write);
	} catch (error) {
		// Some offline/opaque origins expose the API but cannot obtain a lock.
		// Keep the working merge fallback; other lock failures remain visible.
		if (
			error instanceof DOMException &&
			(error.name === "SecurityError" || error.name === "NotSupportedError")
		)
			return write();
		return false;
	}
}
/** Record submissions even when their values equal this tab's old snapshot. */
export function recordQuizAnswer(
	progress: Progress,
	id: string,
	correct: boolean,
): void {
	mark(progress, "quiz", id);
	progress.quizDone = progress.quizDone.filter((value) => value !== id);
	if (correct) progress.quizDone.push(id);
}
export function submitCaseAnswers(
	progress: Progress,
	id: string,
	values: string[],
): void {
	mark(progress, "cases", id);
	progress.cases[id] = [...values];
}
export function recordGoal(progress: Progress, id: string, goal: number): void {
	const key = goalKey(id, goal);
	mark(progress, "goals", key);
	if (!progress.goals.includes(key)) progress.goals.push(key);
}
export function recordSolved(
	progress: Progress,
	id: string,
	group: Exclude<TaskGroup, "2">,
	task: string,
): void {
	const key = solvedKey(id, group, task);
	mark(progress, "solved", key);
	if (!progress.solved.includes(key)) progress.solved.push(key);
}
export function confirmWriting(
	progress: Progress,
	id: string,
	number: TextNumber,
	comparedText: string,
): boolean {
	const key = writingKey(id, number);
	if (progress.drafts[key] !== comparedText || !canReview(comparedText))
		return false;
	mark(progress, "writing", key);
	if (!progress.writingDone.includes(key)) progress.writingDone.push(key);
	return true;
}
export function updateDraft(
	progress: Progress,
	id: string,
	number: TextNumber,
	text: string,
): void {
	const key = writingKey(id, number);
	const bounded = text.slice(0, 8000);
	if (bounded === progress.drafts[key]) return;
	mark(progress, "drafts", key);
	mark(progress, "writing", key);
	progress.drafts[key] = bounded;
	progress.writingDone = progress.writingDone.filter((k) => k !== key);
}
/** Whether a text of the child's own was compared with its model. */
export const isWritten = (
	progress: Progress,
	id: string,
	number: TextNumber,
): boolean => {
	const key = writingKey(id, number);
	return (
		progress.writingDone.includes(key) && canReview(progress.drafts[key] ?? "")
	);
};
/**
 * The rule of the first version (quick check, both cases and one compared
 * text) stays valid, so no earned mark is lost.
 */
export function isComplete(progress: Progress, id: string): boolean {
	const lesson = findLesson(id);
	if (!lesson) return false;
	// Either text will do: the second one finished a lesson on level 2.
	const written = isWritten(progress, id, 1) || isWritten(progress, id, 2);
	const original =
		progress.quizDone.includes(id) &&
		checkCases(lesson.cases, progress.cases[id] ?? []).every(Boolean) &&
		written;
	// A step-by-step lesson counts through its workshop and the required
	// tasks; a text of one's own is required only where writing is the goal.
	return (
		original ||
		(studioDone(progress, lesson) && (!studioLesson(id).ownText || written))
	);
}
export function completion(progress: Progress): {
	completed: number;
	total: number;
} {
	return {
		completed: LESSONS.filter((l) => isComplete(progress, l.id)).length,
		total: LESSONS.length,
	};
}
