import { CORE_LESSONS, LESSONS } from "../curriculum";
import { canReview } from "../practice";
import { studioLesson } from "../studio/content";
import {
	bonusTasks,
	goalKey,
	goalsReached,
	isBonus,
	LEGACY_LEVEL2_IDS,
	LEGACY_LEVEL2_KEY,
	practiceTasks,
	solvedKey,
	studioDone,
} from "../studio/stars";
import type { Lesson, Level } from "../types";

export const STORAGE_KEY = "englisch_gym5_academy_progress_v1";
export interface ListeningEvidence {
	synthetic: boolean;
	partner: boolean;
}
export interface Progress {
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	includeFoundations: boolean;
	quizDone: string[];
	practiceDone: string[];
	workshopDone: string[];
	writingDone: string[];
	drafts: Record<string, string>;
	listening: Record<string, ListeningEvidence>;
	/** Reached workshop goals, "lesson:1" to "lesson:3". */
	goals: string[];
	/**
	 * Solved practice tasks: "lesson:1:short-0" and "lesson:1:short-1" are the
	 * required tasks with a tip, "lesson:2:<id>" the bonus tasks. A marker
	 * "lesson:2:legacy" stands for a finished level 2 of an older version.
	 */
	solved: string[];
}
export const writingKey = (id: string, slot: Level): string => `${id}:${slot}`;
const lessonIds = new Set(LESSONS.map((lesson) => lesson.id));
const writingKeys = new Set(
	LESSONS.flatMap((lesson) => [
		writingKey(lesson.id, 1),
		writingKey(lesson.id, 2),
	]),
);
const listeningIds = new Set(
	LESSONS.filter((lesson) => lesson.listening).map((lesson) => lesson.id),
);
const allowedSolvedKeys = new Set(
	LESSONS.flatMap((lesson) => [
		...lesson.practice.map((_, i) => solvedKey(lesson.id, 1, `short-${i}`)),
		...bonusTasks(lesson).map((task) => solvedKey(lesson.id, 2, task.id)),
		...LEGACY_LEVEL2_IDS.map((tid) => solvedKey(lesson.id, 2, tid)),
		solvedKey(lesson.id, 2, LEGACY_LEVEL2_KEY),
	]),
);
/**
 * The former level 2 had four tasks (t1 to t4). All four still count as the
 * finished tasks of a lesson via "lesson:2:legacy". Retired ids from a partial
 * old level 2 are dropped so a later bonus answer can never complete it, while
 * kept bonus ids keep counting.
 */
function migrateLegacyLevel2(solved: string[]): string[] {
	const kept = new Set(solved);
	for (const lesson of LESSONS) {
		const { id } = lesson;
		const bonusIds = new Set(bonusTasks(lesson).map((task) => task.id));
		if (LEGACY_LEVEL2_IDS.every((tid) => kept.has(solvedKey(id, 2, tid))))
			kept.add(solvedKey(id, 2, LEGACY_LEVEL2_KEY));
		for (const tid of LEGACY_LEVEL2_IDS)
			if (!bonusIds.has(tid)) kept.delete(solvedKey(id, 2, tid));
	}
	return [...kept];
}

export function freshProgress(): Progress {
	return {
		resetAt: 0,
		activeLessonId: CORE_LESSONS[0].id,
		includeFoundations: false,
		quizDone: [],
		practiceDone: [],
		workshopDone: [],
		writingDone: [],
		drafts: {},
		listening: {},
		goals: [],
		solved: [],
	};
}
/** Keys written by the step-by-step lessons. */
const lessonKeys = (value: unknown, shape: RegExp): string[] =>
	Array.isArray(value)
		? [
				...new Set(
					value.filter(
						(entry): entry is string =>
							typeof entry === "string" &&
							shape.test(entry) &&
							lessonIds.has(entry.split(":")[0]),
					),
				),
			]
		: [];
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
		const listening: Progress["listening"] = {};
		if (
			data.listening &&
			typeof data.listening === "object" &&
			!Array.isArray(data.listening)
		)
			for (const [id, mode] of Object.entries(data.listening)) {
				if (!listeningIds.has(id)) continue;
				// Read the original single-mode format without losing a completed exercise.
				const evidence =
					mode && typeof mode === "object"
						? (mode as Record<string, unknown>)
						: {};
				const synthetic = mode === "synthetic" || evidence.synthetic === true;
				const partner = mode === "partner" || evidence.partner === true;
				if (synthetic || partner) listening[id] = { synthetic, partner };
			}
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
			includeFoundations: data.includeFoundations === true,
			quizDone: strings(data.quizDone, lessonIds),
			practiceDone: strings(data.practiceDone, lessonIds),
			workshopDone: strings(data.workshopDone, lessonIds),
			writingDone: strings(data.writingDone, writingKeys).filter((key) =>
				canReview(drafts[key] ?? ""),
			),
			drafts,
			listening,
			goals: lessonKeys(data.goals, /^[a-z0-9-]+:[123]$/),
			solved: migrateLegacyLevel2(strings(data.solved, allowedSolvedKeys)),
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
 * that exact text. Partner confirmation and completed speech are independent.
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
	const listening: Progress["listening"] = {};
	for (const id of listeningIds) {
		const synthetic =
			stored.listening[id]?.synthetic === true ||
			own.listening[id]?.synthetic === true;
		const ownPartner = own.listening[id]?.partner === true;
		const changed = ownPartner !== (baseline.listening[id]?.partner === true);
		const partner = changed
			? ownPartner
			: stored.listening[id]?.partner === true;
		if (synthetic || partner) listening[id] = { synthetic, partner };
	}
	return {
		...own,
		quizDone: join(stored.quizDone, own.quizDone),
		practiceDone: join(stored.practiceDone, own.practiceDone),
		workshopDone: join(stored.workshopDone, own.workshopDone),
		drafts,
		writingDone: join(
			stored.writingDone.filter((key) => drafts[key] === stored.drafts[key]),
			own.writingDone.filter((key) => drafts[key] === own.drafts[key]),
		).filter((key) => canReview(drafts[key] ?? "")),
		listening,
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

export function setPartnerListening(
	progress: Progress,
	id: string,
	partner: boolean,
): void {
	const synthetic = progress.listening[id]?.synthetic === true;
	if (synthetic || partner) progress.listening[id] = { synthetic, partner };
	else delete progress.listening[id];
}

export function markSyntheticListening(progress: Progress, id: string): void {
	progress.listening[id] = {
		synthetic: true,
		partner: progress.listening[id]?.partner === true,
	};
}
/** Any edit invalidates the comparison and self-assessment of that exact draft. */
export function updateDraft(
	progress: Progress,
	id: string,
	slot: Level,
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
const add = (list: string[], key: string): void => {
	if (!list.includes(key)) list.push(key);
};
/** All three goals are also saved the way the first version read them. */
export function recordGoal(progress: Progress, id: string, goal: number): void {
	add(progress.goals, goalKey(id, goal));
	if (goalsReached(progress, id) === 3) add(progress.workshopDone, id);
}
/** Page 0 is the quick check, 1 and 2 are the tasks with a tip, 3 and 4 the bonus. */
export function recordTask(
	progress: Progress,
	lesson: Lesson,
	page: number,
): void {
	const task = practiceTasks(lesson)[page];
	if (!task) return;
	const { id } = lesson;
	if (task.id === "quiz") {
		add(progress.quizDone, id);
		return;
	}
	const level: Level = isBonus(lesson, page) ? 2 : 1;
	add(progress.solved, solvedKey(id, level, task.id));
	if (
		level === 1 &&
		lesson.practice.every((_, i) =>
			progress.solved.includes(solvedKey(id, 1, `short-${i}`)),
		)
	)
		add(progress.practiceDone, id);
}
/** Counts only for the exact text that was compared with the model. */
export function confirmWriting(
	progress: Progress,
	id: string,
	slot: Level,
	compared: string,
): boolean {
	const key = writingKey(id, slot);
	if (!canReview(compared) || progress.drafts[key] !== compared.slice(0, 8000))
		return false;
	add(progress.writingDone, key);
	return true;
}
export const written = (progress: Progress, id: string, slot: Level): boolean =>
	progress.writingDone.includes(writingKey(id, slot)) &&
	canReview(progress.drafts[writingKey(id, slot)] ?? "");

/**
 * Three workshop goals and the tasks with a tip (or a completed former
 * level 2); the bonus is extra. A listening lesson also needs listening, a
 * writing lesson also needs an own, compared text. Everything earlier versions
 * called complete stays complete.
 */
export function isComplete(progress: Progress, id: string): boolean {
	const lesson = LESSONS.find((entry) => entry.id === id);
	if (!lesson) return false;
	const heard = progress.listening[id];
	if (lesson.listening && !heard?.synthetic && !heard?.partner) return false;
	return (
		studioDone(progress, lesson) &&
		(!studioLesson(id).ownText ||
			written(progress, id, 1) ||
			written(progress, id, 2))
	);
}
/** Has the child begun anywhere? Decides between "Los geht’s" and "Weiter". */
export const hasBegun = (progress: Progress): boolean =>
	[
		progress.goals,
		progress.solved,
		progress.quizDone,
		progress.practiceDone,
		progress.workshopDone,
		Object.values(progress.drafts).filter((text) => text.trim()),
		Object.keys(progress.listening),
	].some((list) => list.length > 0);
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
