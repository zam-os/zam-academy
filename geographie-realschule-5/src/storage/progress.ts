import { CORE_LESSONS, findLesson, LESSONS } from "../curriculum";
import type { Level } from "../model/types";
import { canReview } from "../practice";
import {
	freshProject,
	type GeoProject,
	PROJECT_FIELDS,
	type ProjectField,
	projectReady,
	sanitizeProject,
} from "../project";
import {
	goalKey,
	goalsReached,
	solvedKey,
	studioDone,
} from "../studio/stars";

export const STORAGE_KEY = "geographie_rs5_academy_progress_v1";
export interface Progress {
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	level: Level;
	quizDone: string[];
	workshopDone: string[];
	writingDone: string[];
	drafts: Record<string, string>;
	/** The research worksheet shared by the three lessons of Lernbereich 7. */
	project: GeoProject;
	/**
	 * Lessons finished in the first version: quick check, workshop, an own text
	 * compared with the model on level 1, every scenario of the old model and
	 * the filled worksheet where a lesson had one. They stay finished.
	 */
	earlier: string[];
	/** Reached workshop goals, "lesson:1" to "lesson:3". */
	goals: string[];
	/** Solved practice tasks, "lesson:level:task". */
	solved: string[];
}
export const writingKey = (id: string, level: Level): string =>
	`${id}:${level}`;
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
		level: 1,
		quizDone: [],
		workshopDone: [],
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

/** What had to be tried in the models of the first version. */
const SCENARIOS: Record<string, string[]> = {
	"geo-erdbewegungen": ["june", "december"],
	"geo-weltkarte": ["munich", "quito", "sydney"],
	"geo-gradnetz": ["munich", "quito", "sydney"],
	"geo-massstab": ["detail", "overview"],
	"geo-orientierung": ["gentle", "steep"],
	"geo-deutschland": ["berlin", "munich", "ansbach"],
	"geo-bayern": ["berlin", "munich", "ansbach"],
	"geo-grosslandschaften": ["gentle", "steep"],
	"geo-themenkarten": ["settlement", "agriculture"],
};
/** The rule of the first version, read once from what it had stored. */
function finishedEarlier(
	id: string,
	data: Record<string, unknown>,
	project: GeoProject,
): boolean {
	const explored = (data.explored as Record<string, unknown> | undefined)?.[id];
	const step = findLesson(id)?.projectStep;
	return (
		(SCENARIOS[id] ?? []).every(
			(scenario) => Array.isArray(explored) && explored.includes(scenario),
		) &&
		(!step || projectReady(project, step))
	);
}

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
		const project = sanitizeProject(data.project);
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
			level: data.level === 2 ? 2 : 1,
			quizDone,
			workshopDone,
			writingDone,
			drafts,
			project,
			// The first version did not know this list; read it from its marks once.
			earlier: Array.isArray(data.earlier)
				? strings(data.earlier, lessonIds)
				: quizDone.filter(
						(id) =>
							workshopDone.includes(id) &&
							writingDone.includes(writingKey(id, 1)) &&
							finishedEarlier(id, data, project),
					),
			goals: lessonKeys(data.goals, /^[a-z0-9-]+:[123]$/),
			solved: lessonKeys(data.solved, /^[a-z0-9-]+:[12]:[a-z0-9-]+$/),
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
 * that exact text. The worksheet is joined field by field in the same way.
 */
export function mergeProgress(
	stored: Progress,
	own: Progress,
	baseline: Progress,
): Progress {
	if (stored.resetAt > own.resetAt)
		return { ...stored, activeLessonId: own.activeLessonId, level: own.level };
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
	const project = { ...own.project };
	for (const key of Object.keys(PROJECT_FIELDS) as ProjectField[])
		if (own.project[key] === baseline.project[key])
			project[key] = stored.project[key];
	return {
		...own,
		project,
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
	level: Level,
	text: string,
): void {
	const key = writingKey(id, level);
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
/** All three goals are also saved the way the first version read them. */
export function recordGoal(progress: Progress, id: string, goal: number): void {
	add(progress.goals, goalKey(id, goal));
	if (goalsReached(progress, id) === 3) add(progress.workshopDone, id);
}
export function recordTask(
	progress: Progress,
	id: string,
	level: Level,
	task: string,
): void {
	if (task === "quiz") add(progress.quizDone, id);
	else add(progress.solved, solvedKey(id, level, task));
}
/** Counts only for the exact text that was compared with the model. */
export function confirmWriting(
	progress: Progress,
	id: string,
	level: Level,
	compared: string,
): boolean {
	const key = writingKey(id, level);
	if (!canReview(compared) || progress.drafts[key] !== compared.slice(0, 8000))
		return false;
	add(progress.writingDone, key);
	return true;
}

/**
 * Three workshop goals and the tasks of one of the two levels. The level that
 * is open now plays no part, so a finished lesson stays finished. Everything
 * the first version called complete is complete by this rule as well.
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
