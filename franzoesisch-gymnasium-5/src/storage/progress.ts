import { CORE_LESSONS, LESSONS } from "../curriculum";
import { canReview } from "../practice";
import { studioLesson } from "../studio/content";
import {
	bonusKey,
	goalKey,
	goalsReached,
	LEGACY_LEVEL2_IDS,
	LEGACY_LEVEL2_KEY,
	solvedKey,
	studioDone,
} from "../studio/stars";
import type { TextSlot } from "../types";

export const STORAGE_KEY = "franzoesisch_gym5_academy_progress_v1";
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
	/** Solved practice tasks: "lesson:1:task", "lesson:bonus:task" or "lesson:2:legacy". */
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
const listeningIds = new Set(
	LESSONS.filter((lesson) => lesson.listening).map((lesson) => lesson.id),
);
const keptBonusIds = new Map(
	LESSONS.map((lesson) => {
		const legacy = new Set(LEGACY_LEVEL2_IDS[lesson.id] ?? []);
		return [
			lesson.id,
			new Set(
				studioLesson(lesson.id)
					.bonus.map((task) => task.id)
					.filter((id) => legacy.has(id)),
			),
		];
	}),
);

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
/** Keys written by the step-by-step lessons; the tasks behind them may grow. */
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

/**
 * Protects v0.1 level 2 saves on read and merge:
 * - If every v0.1 level 2 task of a lesson was solved, emit `${id}:2:legacy` so
 *   a finished lesson stays finished with all three stars.
 * - Any v0.1 level 2 task whose ID was kept as a bonus task moves to
 *   `${id}:bonus:${taskId}` so the child keeps that solved dot.
 * - Raw `${id}:2:${taskId}` entries are then stripped so a half-done former
 *   level 2 can never combine with new bonus answers or another tab's partial
 *   keys to complete the lesson.
 */
function migrateLegacyLevel2(solved: string[]): string[] {
	const rawByLesson = new Map<string, Set<string>>();
	const out = new Set<string>();
	for (const entry of solved) {
		const parts = entry.split(":");
		if (parts.length !== 3) continue;
		const [id, scope, taskId] = parts;
		if (!lessonIds.has(id)) continue;
		if (scope === "2" && taskId !== LEGACY_LEVEL2_KEY) {
			let set = rawByLesson.get(id);
			if (!set) {
				set = new Set();
				rawByLesson.set(id, set);
			}
			set.add(taskId);
			if (keptBonusIds.get(id)?.has(taskId)) out.add(bonusKey(id, taskId));
		} else out.add(entry);
	}
	for (const [id, raw] of rawByLesson) {
		const oldIds = LEGACY_LEVEL2_IDS[id];
		if (oldIds && oldIds.every((tid) => raw.has(tid)))
			out.add(solvedKey(id, 2, LEGACY_LEVEL2_KEY));
	}
	return [...out];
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
			solved: migrateLegacyLevel2(
				lessonKeys(data.solved, /^[a-z0-9-]+:(?:[12]|bonus):[a-z0-9-]+$/),
			),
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
		return {
			...stored,
			activeLessonId: own.activeLessonId,
			solved: migrateLegacyLevel2(stored.solved),
		};
	if (own.resetAt > stored.resetAt)
		return { ...own, solved: migrateLegacyLevel2(own.solved) };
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
		// Migrate each side independently so raw `:2:<tid>` from two tabs never combine.
		solved: join(
			migrateLegacyLevel2(stored.solved),
			migrateLegacyLevel2(own.solved),
		),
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
	task: string,
	bonus = false,
): void {
	if (task === "quiz") {
		add(progress.quizDone, id);
		return;
	}
	if (bonus) {
		add(progress.solved, bonusKey(id, task));
		return;
	}
	add(progress.solved, solvedKey(id, 1, task));
	const short = LESSONS.find((lesson) => lesson.id === id)?.practice ?? [];
	if (
		short.every((_, i) =>
			progress.solved.includes(solvedKey(id, 1, `short-${i}`)),
		)
	)
		add(progress.practiceDone, id);
}
/** Counts only for the exact text that was compared with the model. */
export function confirmWriting(
	progress: Progress,
	id: string,
	slot: TextSlot,
	compared: string,
): boolean {
	const key = writingKey(id, slot);
	if (!canReview(compared) || progress.drafts[key] !== compared.slice(0, 8000))
		return false;
	add(progress.writingDone, key);
	return true;
}
export const written = (
	progress: Progress,
	id: string,
	slot: TextSlot,
): boolean =>
	progress.writingDone.includes(writingKey(id, slot)) &&
	canReview(progress.drafts[writingKey(id, slot)] ?? "");

/**
 * Three workshop goals and the required tasks (or a finished former level 2);
 * a writing lesson also needs an own, compared text (first or voluntary second).
 * Bonus tasks never gate completion.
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
