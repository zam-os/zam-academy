import { CORE_LESSONS, LESSONS } from "../curriculum";
import { canReview } from "../practice";
import {
	goalKey,
	goalsReached,
	solvedKey,
	studioDone,
	type TaskGroup,
} from "../studio/stars";
import type { TextSlot } from "../types";

export const STORAGE_KEY = "latein_gym6_l2_academy_progress_v1";

export interface Progress {
	schema: 1;
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	includeFoundations: boolean;
	quizDone: string[];
	practiceDone: string[];
	workshopDone: string[];
	writingDone: string[];
	aloudDone: string[];
	drafts: Record<string, string>;
	/**
	 * Lessons already finished under the v0.0 rule (workshop + quiz + practice
	 * + Text 1 model comparison, plus aloud confirmation where marked) stay finished.
	 */
	earlier: string[];
	/** Individual workshop goals reached in the 5-step studio ("<lesson>:<1..3>"). */
	goals: string[];
	/** Individual practice and bonus tasks solved ("<lesson>:<1|bonus>:<task>"). */
	solved: string[];
}

export const writingKey = (id: string, slot: TextSlot): string =>
	`${id}:${slot}`;

const lessonIds = new Set(LESSONS.map((lesson) => lesson.id));
const writingKeys = new Set(
	LESSONS.flatMap((lesson) => [
		writingKey(lesson.id, 1),
		writingKey(lesson.id, 2),
	]),
);
const aloudIds = new Set(
	LESSONS.filter((lesson) => lesson.aloud).map((lesson) => lesson.id),
);
const goalKeys = new Set(
	LESSONS.flatMap((lesson) => [1, 2, 3].map((g) => goalKey(lesson.id, g))),
);
const isSolvedEntry = (entry: string): boolean => {
	const parts = entry.split(":");
	if (parts.length !== 3) return false;
	const [id, group, task] = parts;
	return (
		lessonIds.has(id) &&
		(group === "1" || group === "bonus") &&
		/^[a-z0-9-]{1,32}$/i.test(task)
	);
};

export function freshProgress(): Progress {
	return {
		schema: 1,
		resetAt: 0,
		activeLessonId: CORE_LESSONS[0].id,
		includeFoundations: false,
		quizDone: [],
		practiceDone: [],
		workshopDone: [],
		writingDone: [],
		aloudDone: [],
		drafts: {},
		earlier: [],
		goals: [],
		solved: [],
	};
}

const strings = (value: unknown, allowed: Set<string>): string[] =>
	Array.isArray(value)
		? [
				...new Set(
					value.filter(
						(entry): entry is string =>
							typeof entry === "string" && allowed.has(entry),
					),
				),
			]
		: [];

/** Exact v0.0 completion rule: workshop + quiz + practice + Text 1 (+ aloud where marked). */
const legacyFinished = (
	id: string,
	workshopDone: string[],
	quizDone: string[],
	practiceDone: string[],
	writingDone: string[],
	drafts: Record<string, string>,
	aloudDone: string[],
): boolean =>
	workshopDone.includes(id) &&
	quizDone.includes(id) &&
	practiceDone.includes(id) &&
	writingDone.includes(writingKey(id, 1)) &&
	canReview(drafts[writingKey(id, 1)] ?? "") &&
	(!aloudIds.has(id) || aloudDone.includes(id));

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
		const practiceDone = strings(data.practiceDone, lessonIds);
		const workshopDone = strings(data.workshopDone, lessonIds);
		const aloudDone = strings(data.aloudDone, aloudIds);
		const writingDone = strings(data.writingDone, writingKeys).filter((key) =>
			canReview(drafts[key] ?? ""),
		);
		const explicitEarlier = strings(data.earlier, lessonIds);
		const inferredEarlier =
			data.earlier === undefined
				? LESSONS.map((l) => l.id).filter((id) =>
						legacyFinished(
							id,
							workshopDone,
							quizDone,
							practiceDone,
							writingDone,
							drafts,
							aloudDone,
						),
					)
				: [];
		const earlier = [...new Set([...explicitEarlier, ...inferredEarlier])];
		const goals = strings(data.goals, goalKeys);
		const solved = Array.isArray(data.solved)
			? [
					...new Set(
						data.solved.filter(
							(entry): entry is string =>
								typeof entry === "string" && isSolvedEntry(entry),
						),
					),
				]
			: [];
		return {
			schema: 1,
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
			includeFoundations: data.includeFoundations === true,
			quizDone,
			practiceDone,
			workshopDone,
			writingDone,
			aloudDone,
			drafts,
			earlier,
			goals,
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

/**
 * Finished checks grow across tabs. Only a text edited since this tab's last
 * saved baseline may replace a newer stored draft; an assessment belongs to
 * that exact text.
 */
export function mergeProgress(
	stored: Progress,
	own: Progress,
	baseline?: Progress,
): Progress {
	if (stored.resetAt > own.resetAt)
		return { ...stored, activeLessonId: own.activeLessonId };
	if (own.resetAt > stored.resetAt) return own;
	const join = (a: string[], b: string[]) => [...new Set([...a, ...b])];
	const base = baseline ?? freshProgress();
	const drafts: Progress["drafts"] = {};
	for (const key of new Set([
		...Object.keys(stored.drafts),
		...Object.keys(own.drafts),
	])) {
		const edited = (own.drafts[key] ?? "") !== (base.drafts[key] ?? "");
		drafts[key] = edited
			? (own.drafts[key] ?? "")
			: (stored.drafts[key] ?? own.drafts[key] ?? "");
	}
	const aloudDone = [...aloudIds].filter(
		(id) =>
			(own.aloudDone.includes(id) !== base.aloudDone.includes(id)
				? own.aloudDone.includes(id)
				: stored.aloudDone.includes(id)) ||
			(own.aloudDone.includes(id) && stored.aloudDone.includes(id)),
	);
	return {
		...own,
		schema: 1,
		quizDone: join(stored.quizDone, own.quizDone),
		practiceDone: join(stored.practiceDone, own.practiceDone),
		workshopDone: join(stored.workshopDone, own.workshopDone),
		earlier: join(stored.earlier, own.earlier),
		goals: join(stored.goals, own.goals),
		solved: join(stored.solved, own.solved),
		aloudDone,
		drafts,
		writingDone: join(
			stored.writingDone.filter((key) => drafts[key] === stored.drafts[key]),
			own.writingDone.filter((key) => drafts[key] === own.drafts[key]),
		).filter((key) => canReview(drafts[key] ?? "")),
	};
}

/** Read immediately before writing: navigation in a stale tab must not erase work. */
export function saveProgress(
	progress: Progress,
	baseline?: Progress,
): boolean {
	try {
		const merged = mergeProgress(loadProgress(), progress, baseline);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
		Object.assign(progress, merged);
		return true;
	} catch {
		return false;
	}
}

export function resetProgress(
	current: Progress,
	now = Date.now(),
): Progress {
	return {
		...freshProgress(),
		resetAt: Math.max(now, current.resetAt + 1),
	};
}

export function setAloud(
	progress: Progress,
	id: string,
	done: boolean,
): void {
	if (!aloudIds.has(id)) return;
	progress.aloudDone = progress.aloudDone.filter((entry) => entry !== id);
	if (done) progress.aloudDone.push(id);
}

export function updateDraft(
	progress: Progress,
	id: string,
	slot: TextSlot,
	text: string,
): void {
	const key = writingKey(id, slot);
	const trimmed = text.slice(0, 8000);
	if (progress.drafts[key] !== trimmed) {
		progress.drafts[key] = trimmed;
		progress.writingDone = progress.writingDone.filter(
			(entry) => entry !== key,
		);
	}
}

export function confirmWriting(
	progress: Progress,
	id: string,
	slot: TextSlot,
	text: string,
): boolean {
	const key = writingKey(id, slot);
	const trimmed = text.slice(0, 8000);
	if (!canReview(trimmed)) return false;
	progress.drafts[key] = trimmed;
	if (!progress.writingDone.includes(key)) progress.writingDone.push(key);
	return true;
}

export const written = (
	progress: Progress,
	id: string,
	slot: TextSlot,
): boolean =>
	progress.writingDone.includes(writingKey(id, slot)) &&
	canReview(progress.drafts[writingKey(id, slot)] ?? "");

export function recordGoal(progress: Progress, id: string, goal: number): void {
	const key = goalKey(id, goal);
	if (!progress.goals.includes(key)) progress.goals.push(key);
	if (goalsReached(progress, id) === 3 && !progress.workshopDone.includes(id))
		progress.workshopDone.push(id);
}

export function recordTask(
	progress: Progress,
	id: string,
	group: TaskGroup,
	task: string,
): void {
	if (task === "quiz") {
		if (!progress.quizDone.includes(id)) progress.quizDone.push(id);
		return;
	}
	const key = solvedKey(id, group, task);
	if (!progress.solved.includes(key)) progress.solved.push(key);
	if (
		group === "1" &&
		["short-0", "short-1"].every((t) =>
			progress.solved.includes(solvedKey(id, "1", t)),
		) &&
		!progress.practiceDone.includes(id)
	)
		progress.practiceDone.push(id);
}

export function isComplete(progress: Progress, id: string): boolean {
	const lesson = LESSONS.find((entry) => entry.id === id);
	if (!lesson) return false;
	if (progress.earlier.includes(id)) return true;
	return (
		studioDone(progress, lesson) &&
		(!lesson.aloud || progress.aloudDone.includes(id))
	);
}

export const hasBegun = (progress: Progress): boolean =>
	progress.earlier.length > 0 ||
	progress.goals.length > 0 ||
	progress.solved.length > 0 ||
	progress.quizDone.length > 0 ||
	progress.practiceDone.length > 0 ||
	progress.workshopDone.length > 0 ||
	progress.writingDone.length > 0 ||
	progress.aloudDone.length > 0 ||
	Object.values(progress.drafts).some((text) => text.trim().length > 0);

export function completion(
	progress: Progress,
	includeFoundations = false,
): { completed: number; total: number; percent: number } {
	const visible = includeFoundations ? LESSONS : CORE_LESSONS;
	const completed = visible.filter((lesson) =>
		isComplete(progress, lesson.id),
	).length;
	return {
		completed,
		total: visible.length,
		percent: Math.round((100 * completed) / visible.length),
	};
}
