import { CORE_LESSONS, findLesson, LESSONS } from "../curriculum";
import type { Level } from "../model/types";
import { canReviewDraft } from "../workshop";

export const STORAGE_KEY = "gesunde_ernaehrung_progress_v1";
export const RESET_EPOCH_KEY = "gesunde_ernaehrung_reset_epoch_v1";
export const THEME_KEY = "gesunde_ernaehrung_theme";

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface Progress {
  activeLessonId: string;
  level: Level;
  quizDone: string[];
  workshopDone: string[];
  writingDone: string[];
  drafts: Record<string, string>;
}

export interface SaveResult {
  readonly persistent: boolean;
  readonly staleReset: boolean;
}

export const writingKey = (id: string, level: Level): string => `${id}:${level}`;

const lessonIds = new Set(LESSONS.map((lesson) => lesson.id));
const writingKeys = new Set(
  LESSONS.flatMap((lesson) => [writingKey(lesson.id, 1), writingKey(lesson.id, 2)]),
);

const cleanStrings = (value: unknown, allowed: Set<string>): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (entry): entry is string => typeof entry === "string" && allowed.has(entry),
          ),
        ),
      ]
    : [];

export function freshProgress(): Progress {
  return {
    activeLessonId: CORE_LESSONS[0].id,
    level: 1,
    quizDone: [],
    workshopDone: [],
    writingDone: [],
    drafts: {},
  };
}

export function parseProgress(raw: string | null): Progress {
  const base = freshProgress();
  try {
    const parsed = JSON.parse(raw ?? "null") as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return base;
    const value = parsed as Record<string, unknown>;
    const drafts: Record<string, string> = {};
    if (value.drafts && typeof value.drafts === "object" && !Array.isArray(value.drafts)) {
      for (const [key, draft] of Object.entries(value.drafts)) {
        if (writingKeys.has(key) && typeof draft === "string") {
          drafts[key] = draft.slice(0, 8000);
        }
      }
    }
    const writingDone = cleanStrings(value.writingDone, writingKeys).filter((key) =>
      canReviewDraft(drafts[key] ?? ""),
    );
    return {
      activeLessonId:
        typeof value.activeLessonId === "string" && lessonIds.has(value.activeLessonId)
          ? value.activeLessonId
          : base.activeLessonId,
      level: value.level === 2 ? 2 : 1,
      quizDone: cleanStrings(value.quizDone, lessonIds),
      workshopDone: cleanStrings(value.workshopDone, lessonIds),
      writingDone,
      drafts,
    };
  } catch {
    return base;
  }
}

function readEpoch(storage: StorageLike): number {
  const raw = storage.getItem(RESET_EPOCH_KEY);
  const num = Number.parseInt(raw ?? "0", 10);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

/**
 * Per-tab progress store guarded by a shared reset epoch in localStorage.
 * If another tab resets progress, stale tabs refuse to write their old
 * in-memory snapshot back to storage so deleted drafts can never reappear.
 */
export function createProgressStore(getStorage: () => StorageLike | null) {
  let knownEpoch = 0;

  return {
    load(): { progress: Progress; persistent: boolean } {
      try {
        const storage = getStorage();
        if (!storage) return { progress: freshProgress(), persistent: false };
        knownEpoch = readEpoch(storage);
        const raw = storage.getItem(STORAGE_KEY);
        return { progress: parseProgress(raw), persistent: true };
      } catch {
        return { progress: freshProgress(), persistent: false };
      }
    },

    save(progress: Progress): SaveResult {
      try {
        const storage = getStorage();
        if (!storage) return { persistent: false, staleReset: false };
        const currentEpoch = readEpoch(storage);
        if (currentEpoch !== knownEpoch) {
          knownEpoch = currentEpoch;
          return { persistent: true, staleReset: true };
        }
        storage.setItem(STORAGE_KEY, JSON.stringify(progress));
        return { persistent: true, staleReset: false };
      } catch {
        return { persistent: false, staleReset: false };
      }
    },

    reset(): boolean {
      try {
        const storage = getStorage();
        if (!storage) return false;
        const nextEpoch = readEpoch(storage) + 1;
        storage.removeItem(STORAGE_KEY);
        storage.setItem(RESET_EPOCH_KEY, String(nextEpoch));
        knownEpoch = nextEpoch;
        return true;
      } catch {
        return false;
      }
    },

    hasExternalReset(): boolean {
      try {
        const storage = getStorage();
        if (!storage) return false;
        return readEpoch(storage) !== knownEpoch;
      } catch {
        return false;
      }
    },
  };
}

const browserStore = createProgressStore(() =>
  typeof window !== "undefined" ? window.localStorage : null,
);

export function loadProgress(): { progress: Progress; persistent: boolean } {
  return browserStore.load();
}

export function saveProgress(progress: Progress): SaveResult {
  return browserStore.save(progress);
}

export function resetStoredProgress(): boolean {
  return browserStore.reset();
}

export function hasExternalReset(): boolean {
  return browserStore.hasExternalReset();
}

/**
 * Merges shared progress written by another tab without overriding the
 * current tab's active lesson, level, or a draft currently being edited.
 */
export function mergeExternalProgress(
  local: Progress,
  incoming: Progress,
  focusedDraftKey: string | null = null,
): Progress {
  const drafts: Record<string, string> = { ...local.drafts };
  for (const [key, value] of Object.entries(incoming.drafts)) {
    if (key !== focusedDraftKey) {
      drafts[key] = value;
    }
  }
  const mergedWriting = [...new Set([...local.writingDone, ...incoming.writingDone])].filter((key) =>
    canReviewDraft(drafts[key] ?? ""),
  );
  return {
    activeLessonId: local.activeLessonId,
    level: local.level,
    quizDone: [...new Set([...local.quizDone, ...incoming.quizDone])],
    workshopDone: [...new Set([...local.workshopDone, ...incoming.workshopDone])],
    writingDone: mergedWriting,
    drafts,
  };
}

export function isComplete(progress: Progress, lessonId: string): boolean {
  const lesson = findLesson(lessonId);
  if (!lesson) return false;
  const key = writingKey(lessonId, 1);
  return (
    progress.quizDone.includes(lessonId) &&
    progress.workshopDone.includes(lessonId) &&
    progress.writingDone.includes(key) &&
    canReviewDraft(progress.drafts[key] ?? "")
  );
}

export function completion(progress: Progress): {
  completed: number;
  total: number;
  percent: number;
} {
  const completed = CORE_LESSONS.filter((lesson) => isComplete(progress, lesson.id)).length;
  const total = CORE_LESSONS.length;
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}
