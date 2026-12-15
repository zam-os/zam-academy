import { CORE_LESSONS, LESSONS } from "../curriculum";
import type { CurriculumLb, Level } from "../model/types";

export const STORAGE_KEY = "gpug_bos13_academy_progress_v1";
export const RESET_KEY = "gpug_bos13_academy_reset_v1";

export interface Progress {
  activeLessonId: string;
  level: Level;
  quizDone: string[];
  workshopDone: string[];
  writingDone: string[];
  drafts: Record<string, string>;
}

export interface CompletionStats {
  completed: number;
  total: number;
  requiredCompleted: number;
  requiredTotal: number;
  lb2ModuleDone: boolean;
  lb32RegionDone: boolean;
  optionalCompleted: number;
  percent: number;
}

export const writingKey = (id: string, level: Level): string => `${id}:${level}`;
const lessonIds = new Set(LESSONS.map((lesson) => lesson.id));
const writingKeys = new Set(
  LESSONS.flatMap((lesson) => [writingKey(lesson.id, 1), writingKey(lesson.id, 2)]),
);
const LB2_FULL_MODULES: CurriculumLb[] = ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6"];

const strings = (value: unknown, allowed: Set<string>): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter((entry): entry is string => typeof entry === "string" && allowed.has(entry)),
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
        if (writingKeys.has(key) && typeof draft === "string") drafts[key] = draft.slice(0, 8000);
      }
    }
    const writingDone = strings(value.writingDone, writingKeys).filter(
      (key) => (drafts[key]?.trim().length ?? 0) >= 20,
    );
    return {
      activeLessonId:
        typeof value.activeLessonId === "string" && lessonIds.has(value.activeLessonId)
          ? value.activeLessonId
          : base.activeLessonId,
      level: value.level === 2 ? 2 : 1,
      quizDone: strings(value.quizDone, lessonIds),
      workshopDone: strings(value.workshopDone, lessonIds),
      writingDone,
      drafts,
    };
  } catch {
    return base;
  }
}

export function readResetToken(): string {
  try {
    return localStorage.getItem(RESET_KEY) ?? "";
  } catch {
    return "";
  }
}

export function loadProgress(): Progress {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY));
  } catch {
    return freshProgress();
  }
}

/** False means persistence failed; callers keep working in memory and tell the learner. */
export function saveProgress(progress: Progress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

/** Clears progress and stamps a new reset token so other open tabs discard stale drafts. */
export function resetStoredProgress(): { progress: Progress; resetToken: string; saved: boolean } {
  const next = freshProgress();
  const resetToken = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  try {
    localStorage.setItem(RESET_KEY, resetToken);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return { progress: next, resetToken, saved: true };
  } catch {
    return { progress: next, resetToken, saved: false };
  }
}

export function isComplete(progress: Progress, id: string): boolean {
  return (
    progress.quizDone.includes(id) &&
    progress.workshopDone.includes(id) &&
    progress.writingDone.includes(writingKey(id, 1))
  );
}

/**
 * Counts the 12 fixed lessons plus the two compulsory curriculum choices
 * (one chosen LB 2 module — either all lessons of 2.1–2.6 or at least one
 * longitudinal track in 2.7 — and at least one LB 3.2 world region).
 */
export function completion(progress: Progress): CompletionStats {
  const completed = CORE_LESSONS.filter((lesson) => isComplete(progress, lesson.id)).length;
  const optionalCompleted = LESSONS.filter(
    (lesson) => lesson.optional && isComplete(progress, lesson.id),
  ).length;
  const fullEpochModuleDone = LB2_FULL_MODULES.some((lb) => {
    const group = LESSONS.filter((lesson) => lesson.lb === lb);
    return group.length > 0 && group.every((lesson) => isComplete(progress, lesson.id));
  });
  const longitudinalDone = LESSONS.some(
    (lesson) => lesson.lb === "2.7" && isComplete(progress, lesson.id),
  );
  const lb2ModuleDone = fullEpochModuleDone || longitudinalDone;
  const lb32RegionDone = LESSONS.some(
    (lesson) => lesson.stage === "3.2" && lesson.optional && isComplete(progress, lesson.id),
  );
  const total = CORE_LESSONS.length;
  const requiredTotal = total + 2;
  const requiredCompleted = completed + (lb2ModuleDone ? 1 : 0) + (lb32RegionDone ? 1 : 0);
  return {
    completed,
    total,
    requiredCompleted,
    requiredTotal,
    lb2ModuleDone,
    lb32RegionDone,
    optionalCompleted,
    percent: Math.round((100 * requiredCompleted) / requiredTotal),
  };
}
