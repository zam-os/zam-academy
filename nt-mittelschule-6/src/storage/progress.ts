import { CORE_LESSONS, findLesson, LESSONS } from "../curriculum";
import type { Lesson, WritingSlot } from "../model/types";
import { canReview } from "../practice";
import {
	goalKey,
	goalsReached,
	isBonus,
	solvedKey,
	studioDone,
	taskRow,
} from "../studio/stars";

export const STORAGE_KEY = "nt_ms6_academy_progress_v1";
export const LEGACY_STORAGE_KEY = "chemie_ms6_academy_progress_v1";

export interface Progress {
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	quizDone: string[];
	workshopDone: string[];
	writingDone: string[];
	drafts: Record<string, string>;
	/**
	 * Lessons finished under version 0.0 (quick check, workshop and both
	 * self-assessed drafts). They stay finished after the upgrade.
	 */
	earlier: string[];
	/** Reached workshop goals, "lesson:1" to "lesson:3". */
	goals: string[];
	/** Solved guided (:1:) and voluntary bonus (:bonus:) tasks by task id. */
	solved: string[];
}

export const writingKey = (id: string, slot: WritingSlot): string =>
	`${id}:${slot}`;
const lessonIds = new Set(LESSONS.map((lesson) => lesson.id));
const writingKeys = new Set(
	LESSONS.flatMap((lesson) => [
		writingKey(lesson.id, 1),
		writingKey(lesson.id, 2),
	]),
);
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
const lessonKeys = (value: unknown, shape: RegExp): string[] =>
	unique(
		value,
		(entry) => shape.test(entry) && lessonIds.has(entry.split(":")[0]),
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

export function parseProgress(raw: string | null): Progress {
	const base = freshProgress();
	try {
		const parsed = JSON.parse(raw ?? "null") as unknown;
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
			return base;
		const data = parsed as Record<string, unknown>;
		const drafts: Record<string, string> = {};
		if (
			data.drafts &&
			typeof data.drafts === "object" &&
			!Array.isArray(data.drafts)
		) {
			for (const [key, draft] of Object.entries(data.drafts)) {
				if (writingKeys.has(key) && typeof draft === "string")
					drafts[key] = draft.slice(0, 8000);
			}
		}
		const quizDone = strings(data.quizDone, lessonIds);
		const workshopDone = strings(data.workshopDone, lessonIds);
		const writingDone = strings(data.writingDone, writingKeys).filter((key) =>
			canReview(drafts[key] ?? ""),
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
			// Version 0.0 had no `earlier` list: derive it once from v0.0's two-level completion rule.
			earlier: Array.isArray(data.earlier)
				? strings(data.earlier, lessonIds)
				: quizDone.filter(
						(id) =>
							workshopDone.includes(id) &&
							writingDone.includes(writingKey(id, 1)) &&
							writingDone.includes(writingKey(id, 2)),
					),
			goals: lessonKeys(data.goals, /^[a-z0-9-]+:[123]$/),
			solved: lessonKeys(data.solved, /^[a-z0-9-]+:(?:1|bonus):[a-z0-9-]+$/),
		};
	} catch {
		return base;
	}
}

/**
 * Loads progress from `STORAGE_KEY`, copying an earlier local Chemistry draft
 * once when `STORAGE_KEY` is still absent. Existing NT 6 progress wins, and a
 * reset writes an empty NT 6 state so the legacy key is never revived.
 */
export function loadProgress(): Progress {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		const legacy =
			raw === null ? localStorage.getItem(LEGACY_STORAGE_KEY) : null;
		const progress = parseProgress(raw ?? legacy);
		if (raw === null && legacy !== null) {
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
			} catch {
				/* Session-only progress is still usable. */
			}
		}
		return progress;
	} catch {
		return freshProgress();
	}
}

/**
 * Cross-tab merge: finished checks grow across tabs; only a draft edited since
 * this tab's last saved baseline may replace a newer stored draft, and a
 * self-assessment stays tied to the exact compared text.
 */
export function mergeProgress(
	stored: Progress,
	own: Progress,
	baseline: Progress,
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
		const edited = (own.drafts[key] ?? "") !== (baseline.drafts[key] ?? "");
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

function writeMerged(progress: Progress, baseline: Progress): boolean {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		const stored = parseProgress(
			raw ?? localStorage.getItem(LEGACY_STORAGE_KEY),
		);
		const merged = mergeProgress(stored, progress, baseline);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
		if (merged.resetAt > 0) {
			try {
				localStorage.removeItem(LEGACY_STORAGE_KEY);
			} catch {
				/* Ignore when legacy key cannot be removed. */
			}
		}
		Object.assign(progress, merged);
		return true;
	} catch {
		return false;
	}
}

/** Coordinates read/merge/write across tabs via Web Locks when available. */
export async function saveProgress(
	progress: Progress,
	baseline: Progress,
): Promise<boolean> {
	const write = () => writeMerged(progress, baseline);
	try {
		const locks =
			typeof navigator === "undefined" ? undefined : navigator.locks;
		if (!locks) return write();
		return await locks.request(STORAGE_KEY, write);
	} catch (error) {
		if (
			error instanceof DOMException &&
			(error.name === "SecurityError" || error.name === "NotSupportedError")
		)
			return write();
		return false;
	}
}

export function resetProgress(previous: Progress): Progress {
	return {
		...freshProgress(),
		resetAt: Math.max(Date.now(), previous.resetAt + 1),
	};
}

const add = (list: string[], key: string): void => {
	if (!list.includes(key)) list.push(key);
};

export function recordGoal(progress: Progress, id: string, goal: number): void {
	add(progress.goals, goalKey(id, goal));
	if (goalsReached(progress, id) === 3) add(progress.workshopDone, id);
}

export function recordTask(
	progress: Progress,
	lesson: Lesson,
	page: number,
): void {
	const { id } = taskRow(lesson)[page];
	if (id === "quiz") add(progress.quizDone, lesson.id);
	else
		add(
			progress.solved,
			solvedKey(lesson.id, isBonus(lesson, page) ? "bonus" : "1", id),
		);
}

/** Any edit invalidates the comparison and self-assessment of that exact draft. */
export function updateDraft(
	progress: Progress,
	id: string,
	slot: WritingSlot,
	text: string,
): void {
	const key = writingKey(id, slot);
	const bounded = text.slice(0, 8000);
	if (progress.drafts[key] !== bounded) {
		progress.drafts[key] = bounded;
		progress.writingDone = progress.writingDone.filter(
			(entry) => entry !== key,
		);
	}
}

/** Counts only for the exact text that was compared with the model. */
export function confirmWriting(
	progress: Progress,
	id: string,
	slot: WritingSlot,
	comparedText: string,
): boolean {
	const key = writingKey(id, slot);
	if (
		!canReview(comparedText) ||
		progress.drafts[key] !== comparedText.slice(0, 8000)
	)
		return false;
	add(progress.writingDone, key);
	return true;
}

/** An experiment goes on the table after all three workshop goals and required tasks. */
export function isComplete(progress: Progress, id: string): boolean {
	const lesson = findLesson(id);
	return lesson !== undefined && studioDone(progress, lesson);
}

/** Has the learner begun anywhere? Decides between "Los geht’s" and "Weiter". */
export const hasBegun = (progress: Progress): boolean =>
	[
		progress.goals,
		progress.solved,
		progress.quizDone,
		progress.workshopDone,
		progress.earlier,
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
