import { findLesson, LESSONS } from "../curriculum";
import { canReview } from "../practice";
import {
	goalKey,
	goalsReached,
	solvedKey,
	studioDone,
	type TaskGroup,
} from "../studio/stars";
import type { TextSlot } from "../types";

export const STORAGE_KEY = "franzoesisch_2fs_gym6_academy_progress_v1";
/**
 * Until 2026-11 these lessons were the second-language path of
 * `franzoesisch-gymnasium-6`, on the same origin. Its saved state is read once,
 * while this package has none of its own; parseProgress keeps only the ids of
 * this package, so first-language entries stay where they were.
 */
export const LEGACY_STORAGE_KEY = "franzoesisch_gym6_academy_progress_v1";

export interface ListeningEvidence {
	synthetic: boolean;
	partner: boolean;
}
export interface Progress {
	/** A confirmed reset must also replace the state held by older tabs. */
	resetAt: number;
	activeLessonId: string;
	quizDone: string[];
	practiceDone: string[];
	workshopDone: string[];
	writingDone: string[];
	drafts: Record<string, string>;
	listening: Record<string, ListeningEvidence>;
	/**
	 * Lessons finished under the rule of version 0.0 (workshop, quick check,
	 * short answers and compared Text 1). They stay finished in version 0.1.
	 */
	earlier: string[];
	/** Reached workshop goals, "lesson:1" to "lesson:3". */
	goals: string[];
	/** Solved practice tasks, "lesson:1:task" or "lesson:bonus:task". */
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

export function freshProgress(): Progress {
	return {
		resetAt: 0,
		activeLessonId: LESSONS[0].id,
		quizDone: [],
		practiceDone: [],
		workshopDone: [],
		writingDone: [],
		drafts: {},
		listening: {},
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
		const listening: Progress["listening"] = {};
		if (
			data.listening &&
			typeof data.listening === "object" &&
			!Array.isArray(data.listening)
		)
			for (const [id, mode] of Object.entries(data.listening)) {
				if (!listeningIds.has(id)) continue;
				const evidence =
					mode && typeof mode === "object"
						? (mode as Record<string, unknown>)
						: {};
				const synthetic = mode === "synthetic" || evidence.synthetic === true;
				const partner = mode === "partner" || evidence.partner === true;
				if (synthetic || partner) listening[id] = { synthetic, partner };
			}
		const quizDone = strings(data.quizDone, lessonIds);
		const practiceDone = strings(data.practiceDone, lessonIds);
		const workshopDone = strings(data.workshopDone, lessonIds);
		const writingDone = strings(data.writingDone, writingKeys).filter((key) =>
			canReview(drafts[key] ?? ""),
		);
		const solved = lessonKeys(
			data.solved,
			/^[a-z0-9-]+:(?:1|bonus):[a-z0-9-]+$/,
		);
		// Version 0.0 had no `earlier` list; infer finished v0.0 lessons once.
		const earlier = Array.isArray(data.earlier)
			? strings(data.earlier, lessonIds)
			: quizDone.filter(
					(id) =>
						practiceDone.includes(id) &&
						workshopDone.includes(id) &&
						writingDone.includes(writingKey(id, 1)) &&
						(!listeningIds.has(id) || Boolean(listening[id])),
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
			practiceDone,
			workshopDone,
			writingDone,
			drafts,
			listening,
			earlier,
			goals: lessonKeys(data.goals, /^[a-z0-9-]+:[123]$/),
			solved,
		};
	} catch {
		return base;
	}
}

/**
 * Load and save start from the same stored state. While this package has none,
 * that is the former package's state: a save that merged against an empty
 * state would treat unchanged inherited evidence, such as a partner
 * confirmation, as withdrawn.
 */
function storedState(): string | null {
	return (
		localStorage.getItem(STORAGE_KEY) ??
		localStorage.getItem(LEGACY_STORAGE_KEY)
	);
}
export function loadProgress(): Progress {
	try {
		return parseProgress(storedState());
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
			mergeProgress(parseProgress(storedState()), progress, baseline),
		);
		localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
		return true;
	} catch {
		return false;
	}
}

/**
 * A reset must delete this package's texts everywhere they are kept, so it
 * also removes these lessons' entries from the state the old two-path package
 * stored. First-language entries in that state stay untouched.
 */
export function withoutTheseLessons(raw: string | null): string | null {
	try {
		const value: unknown = JSON.parse(raw ?? "null");
		if (!value || typeof value !== "object" || Array.isArray(value))
			return raw;
		const data = { ...(value as Record<string, unknown>) };
		const ours = (key: string) => lessonIds.has(key.split(":")[0]);
		for (const field of [
			"quizDone",
			"practiceDone",
			"workshopDone",
			"writingDone",
			"earlier",
			"goals",
			"solved",
		])
			if (Array.isArray(data[field]))
				data[field] = (data[field] as unknown[]).filter(
					(entry) => typeof entry !== "string" || !ours(entry),
				);
		for (const field of ["drafts", "listening"]) {
			const map = data[field];
			if (map && typeof map === "object" && !Array.isArray(map))
				data[field] = Object.fromEntries(
					Object.entries(map).filter(([key]) => !ours(key)),
				);
		}
		if (typeof data.activeLessonId === "string" && ours(data.activeLessonId))
			delete data.activeLessonId;
		return JSON.stringify(data);
	} catch {
		return raw;
	}
}

export function forgetLegacyEntries(): void {
	try {
		const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
		const cleaned = withoutTheseLessons(raw);
		if (raw !== null && cleaned !== null && cleaned !== raw)
			localStorage.setItem(LEGACY_STORAGE_KEY, cleaned);
	} catch {
		/* Nothing stored there, or storage unavailable. */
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

/** All three goals are also saved the way version 0.0 read them. */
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
	if (task === "quiz") {
		add(progress.quizDone, id);
		return;
	}
	add(progress.solved, solvedKey(id, group, task));
	if (group === "1") {
		const short = findLesson(id)?.practice ?? [];
		if (
			short.every((_, i) =>
				progress.solved.includes(solvedKey(id, "1", `short-${i}`)),
			)
		)
			add(progress.practiceDone, id);
	}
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
 * Three workshop goals and the required tasks; listening lessons additionally
 * require listening evidence. Bonus tasks never gate completion.
 */
export function isComplete(progress: Progress, id: string): boolean {
	const lesson = findLesson(id);
	if (!lesson) return false;
	const heard = progress.listening[id];
	if (lesson.listening && !heard?.synthetic && !heard?.partner) return false;
	return studioDone(progress, lesson);
}

/** Has the child begun anywhere? Decides between "Los geht’s" and "Weiter". */
export const hasBegun = (progress: Progress): boolean =>
	[
		progress.goals,
		progress.solved,
		progress.quizDone,
		progress.practiceDone,
		progress.workshopDone,
		progress.earlier,
		Object.values(progress.drafts).filter((text) => text.trim()),
		Object.keys(progress.listening),
	].some((list) => list.length > 0);

export function completion(
	progress: Progress,
): { completed: number; total: number; percent: number } {
	const completed = LESSONS.filter((lesson) =>
		isComplete(progress, lesson.id),
	).length;
	return {
		completed,
		total: LESSONS.length,
		percent: Math.round((100 * completed) / LESSONS.length),
	};
}
