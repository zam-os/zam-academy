import { CORE_LESSONS, findLesson, LESSONS } from "../curriculum";
import type { TextNumber } from "../model/types";
import { canReview } from "../practice";
import {
	type BioProject,
	freshProject,
	PROJECT_FIELDS,
	type ProjectField,
	projectReady,
	sanitizeProject,
} from "../project";
import { goalKey, solvedKey, studioDone, type TaskGroup } from "../studio/stars";
import { formerGoals } from "./former";

export const STORAGE_KEY = "biologie_rs6_academy_progress_v1";
export interface Progress {
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	quizDone: string[];
	writingDone: string[];
	drafts: Record<string, string>;
	/** The field sheet that three lessons share. */
	project: BioProject;
	/**
	 * Lessons finished under the rule of version 0.0: quick check, sorting
	 * task, an own text on level 1 compared with the model and, where a lesson
	 * had them, the model and the field sheet. They stay finished.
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
		writingDone: [],
		drafts: {},
		project: freshProject(),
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
		const project = sanitizeProject(data.project);
		const writingDone = strings(data.writingDone, writingKeys).filter((key) =>
			canReview(drafts[key] ?? ""),
		);
		const solved = lessonKeys(
			data.solved,
			/^[a-z0-9-]+:(?:1|bonus):[a-z0-9-]+$/,
		);
		// The first version did not know these lists; read its marks once.
		const first = !Array.isArray(data.earlier);
		const former = formerGoals(
			first ? lessonIds : [],
			strings(data.workshopDone, lessonIds),
			data.explored,
		);
		const sheetDone = (id: string): boolean => {
			const step = findLesson(id)?.projectStep;
			return !step || projectReady(project, step);
		};
		const earlier = first
			? quizDone.filter(
					(id) =>
						former.whole(id) &&
						sheetDone(id) &&
						writingDone.includes(writingKey(id, 1)),
				)
			: strings(data.earlier, lessonIds);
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
			writingDone,
			drafts,
			project,
			earlier,
			goals: [
				...new Set([
					...former.goals,
					...lessonKeys(data.goals, /^[a-z0-9-]+:[123]$/),
				]),
			],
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
	const project = { ...stored.project };
	for (const field of Object.keys(PROJECT_FIELDS) as ProjectField[])
		if (own.project[field] !== baseline.project[field])
			project[field] = own.project[field];
	return {
		...own,
		project,
		quizDone: join(stored.quizDone, own.quizDone),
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
		progress.drafts[key] = trimmed;
		progress.writingDone = progress.writingDone.filter(
			(entry) => entry !== key,
		);
	}
}
const add = (list: string[], key: string): void => {
	if (!list.includes(key)) list.push(key);
};
export function recordGoal(progress: Progress, id: string, goal: number): void {
	add(progress.goals, goalKey(id, goal));
}
export function updateProject(
	progress: Progress,
	field: ProjectField,
	text: string,
): void {
	progress.project[field] = text.slice(0, 4000);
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
		Object.values(progress.drafts).filter((text) => text.trim()),
		Object.values(progress.project).filter((text) => text.trim()),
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
