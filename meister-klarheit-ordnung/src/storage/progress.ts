import { CORE_LESSONS, findLesson, LESSONS } from "../curriculum";
import type { Level } from "../model/types";
import { canReviewDraft } from "../workshop";

export const STORAGE_KEY = "meister_klarheit_ordnung_progress_v1";
export const THEME_KEY = "meister_klarheit_ordnung_theme";

export interface Progress {
  activeLessonId: string;
  level: Level;
  quizDone: string[];
  workshopDone: string[];
  writingDone: string[];
  drafts: Record<string, string>;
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

export function loadProgress(): { progress: Progress; persistent: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return { progress: parseProgress(raw), persistent: true };
  } catch {
    return { progress: freshProgress(), persistent: false };
  }
}

export function saveProgress(progress: Progress): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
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
