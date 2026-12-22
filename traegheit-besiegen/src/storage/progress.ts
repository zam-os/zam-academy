import { CORE_LESSONS, findLesson, LESSONS } from "../curriculum";
import type { Level } from "../model/types";
import { canReviewDraft } from "../workshop";

export const STORAGE_KEY = "traegheit_besiegen_progress_v1";
export const RESET_EPOCH_KEY = "traegheit_besiegen_reset_epoch_v1";
export const THEME_KEY = "traegheit_besiegen_theme";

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
  /** Exact draft text that was self-assessed for each key in writingDone. */
  assessedDrafts: Record<string, string>;
  /** Missing in snapshots of earlier app versions. Per-draft monotonic revision so a stale tab never overwrites a newer draft or re-attaches an old self-assessment. */
  draftVersions: Record<string, number>;
}

export interface SaveResult {
  readonly persistent: boolean;
  readonly staleReset: boolean;
  /** What now lies in storage, merged with other tabs. The tab goes on from this state. */
  readonly progress: Progress;
}

export const writingKey = (id: string, level: Level): string => `${id}:${level}`;

const lessonIds = new Set(LESSONS.map((lesson) => lesson.id));
/**
 * Entries are checked by their form, not against the lessons of this version. A tab left open from this version would
 * otherwise delete what a later version with more lessons has saved. Unknown entries are kept and never shown.
 */
const isLessonId = (key: string): boolean => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(key);
const isWritingKey = (key: string): boolean => /^[a-z0-9]+(-[a-z0-9]+)*:[12]$/.test(key);

const cleanStrings = (value: unknown, allowed: (entry: string) => boolean): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (entry): entry is string => typeof entry === "string" && allowed(entry),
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
    assessedDrafts: {},
    draftVersions: {},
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
        if (isWritingKey(key) && typeof draft === "string") {
          drafts[key] = draft.slice(0, 8000);
        }
      }
    }

    const draftVersions: Record<string, number> = {};
    if (
      value.draftVersions &&
      typeof value.draftVersions === "object" &&
      !Array.isArray(value.draftVersions)
    ) {
      for (const [key, ver] of Object.entries(value.draftVersions)) {
        if (isWritingKey(key) && typeof ver === "number" && Number.isInteger(ver) && ver >= 0) {
          draftVersions[key] = ver;
        }
      }
    }

    const hasAssessedMap =
      Boolean(value.assessedDrafts) &&
      typeof value.assessedDrafts === "object" &&
      !Array.isArray(value.assessedDrafts);
    const rawAssessed = hasAssessedMap ? (value.assessedDrafts as Record<string, unknown>) : {};

    const assessedDrafts: Record<string, string> = {};
    const writingDone = cleanStrings(value.writingDone, isWritingKey).filter((key) => {
      const currentDraft = drafts[key] ?? "";
      if (!canReviewDraft(currentDraft)) return false;
      if (hasAssessedMap) {
        const assessed = rawAssessed[key];
        if (typeof assessed !== "string" || assessed !== currentDraft) return false;
        assessedDrafts[key] = assessed;
        return true;
      }
      // Backwards compatibility for pre-existing localStorage snapshots without assessedDrafts
      assessedDrafts[key] = currentDraft;
      return true;
    });

    return {
      activeLessonId:
        typeof value.activeLessonId === "string" && lessonIds.has(value.activeLessonId)
          ? value.activeLessonId
          : base.activeLessonId,
      level: value.level === 2 ? 2 : 1,
      quizDone: cleanStrings(value.quizDone, isLessonId),
      workshopDone: cleanStrings(value.workshopDone, isLessonId),
      writingDone,
      drafts,
      assessedDrafts,
      draftVersions,
    };
  } catch {
    return base;
  }
}

/** Records what the learner has just typed: a new revision, not yet self-assessed. */
export function editDraft(progress: Progress, key: string, text: string): void {
  progress.drafts[key] = text;
  progress.draftVersions[key] = (progress.draftVersions[key] ?? 0) + 1;
  progress.writingDone = progress.writingDone.filter((item) => item !== key);
  delete progress.assessedDrafts[key];
}

function readEpoch(storage: StorageLike): number {
  const raw = storage.getItem(RESET_EPOCH_KEY);
  const num = Number.parseInt(raw ?? "0", 10);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

/**
 * Merges shared progress written by another tab without overriding the
 * current tab's active lesson or level, and binding every self-assessment
 * strictly to the exact draft text assessed. The newer revision of a draft wins.
 *
 * `editedDraftKey` names a draft the learner has just typed in this tab. Only
 * such an edit may outrank a newer revision from another tab. A textarea that
 * merely has the focus is no edit: every keystroke is saved at once, so its
 * text is never newer than its revision.
 */
export function mergeExternalProgress(
  local: Progress,
  incoming: Progress,
  editedDraftKey: string | null = null,
): Progress {
  const drafts: Record<string, string> = {};
  const assessedDrafts: Record<string, string> = {};
  const draftVersions: Record<string, number> = {};
  const writingDone: string[] = [];

  const allKeys = new Set([
    ...Object.keys(local.drafts),
    ...Object.keys(incoming.drafts),
    ...Object.keys(local.draftVersions),
    ...Object.keys(incoming.draftVersions),
  ]);

  for (const key of allKeys) {
    if (!isWritingKey(key)) continue;
    const localVer = local.draftVersions[key] ?? (key in local.drafts ? 1 : 0);
    // Earlier app versions save no revisions. Such a tab follows our saves, so a text of
    // its own that differs from ours was typed there afterwards and counts as newer.
    const unversioned = incoming.drafts[key] === local.drafts[key] ? localVer : localVer + 1;
    const incVer = incoming.draftVersions[key] ?? (key in incoming.drafts ? unversioned : 0);

    let chosenSource: "local" | "incoming";
    if (key === editedDraftKey) {
      chosenSource = "local";
    } else if (incVer > localVer) {
      chosenSource = "incoming";
    } else if (localVer > incVer) {
      chosenSource = "local";
    } else {
      // Equal revision: prefer incoming draft; if identical text, keep assessment if either assessed that exact text
      chosenSource = key in incoming.drafts ? "incoming" : "local";
    }

    const chosenDraft =
      chosenSource === "local" ? local.drafts[key] : incoming.drafts[key];
    const chosenVer =
      chosenSource === "local" ? Math.max(localVer, key === editedDraftKey ? incVer + 1 : localVer) : incVer;

    if (typeof chosenDraft === "string") {
      drafts[key] = chosenDraft;
      draftVersions[key] = chosenVer;

      const localAssessedSame =
        local.writingDone.includes(key) &&
        local.assessedDrafts[key] === chosenDraft &&
        canReviewDraft(chosenDraft);
      const incAssessedSame =
        incoming.writingDone.includes(key) &&
        incoming.assessedDrafts[key] === chosenDraft &&
        canReviewDraft(chosenDraft);

      // A newer draft version must NEVER inherit a stale assessment from an older version;
      // only accept an assessment that matches the exact chosen draft text.
      const isAssessed =
        chosenSource === "local" && localVer > incVer
          ? localAssessedSame
          : chosenSource === "incoming" && incVer > localVer
            ? incAssessedSame
            : localAssessedSame || incAssessedSame;

      if (isAssessed) {
        writingDone.push(key);
        assessedDrafts[key] = chosenDraft;
      }
    }
  }

  return {
    activeLessonId: local.activeLessonId,
    level: local.level,
    quizDone: [...new Set([...local.quizDone, ...incoming.quizDone])],
    workshopDone: [...new Set([...local.workshopDone, ...incoming.workshopDone])],
    writingDone,
    drafts,
    assessedDrafts,
    draftVersions,
  };
}

/**
 * Whether a state from another tab lacks entries this tab holds. That happens when the other
 * tab still runs an earlier app version: it saves only the lessons it knows.
 */
export function lacksEntries(incoming: Progress, local: Progress): boolean {
  const missing = (mine: readonly string[], theirs: readonly string[]): boolean => mine.some((entry) => !theirs.includes(entry));
  return (
    missing(local.quizDone, incoming.quizDone) ||
    missing(local.workshopDone, incoming.workshopDone) ||
    missing(Object.keys(local.drafts), Object.keys(incoming.drafts))
  );
}

/**
 * Per-tab progress store guarded by a shared reset epoch in localStorage.
 * If another tab resets progress, stale tabs refuse to write their old
 * in-memory snapshot back to storage so deleted drafts can never reappear.
 * On normal saves, newer draft revisions already written by another tab are
 * preserved rather than clobbered by a stale tab switching levels.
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

    save(progress: Progress, editedDraftKey: string | null = null): SaveResult {
      try {
        const storage = getStorage();
        if (!storage) return { persistent: false, staleReset: false, progress };
        const currentEpoch = readEpoch(storage);
        if (currentEpoch !== knownEpoch) {
          knownEpoch = currentEpoch;
          return { persistent: true, staleReset: true, progress };
        }
        const existingRaw = storage.getItem(STORAGE_KEY);
        const toWrite = existingRaw
          ? mergeExternalProgress(progress, parseProgress(existingRaw), editedDraftKey)
          : progress;
        storage.setItem(STORAGE_KEY, JSON.stringify(toWrite));
        return { persistent: true, staleReset: false, progress: toWrite };
      } catch {
        return { persistent: false, staleReset: false, progress };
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

export function saveProgress(progress: Progress, editedDraftKey: string | null = null): SaveResult {
  return browserStore.save(progress, editedDraftKey);
}

export function resetStoredProgress(): boolean {
  return browserStore.reset();
}

export function hasExternalReset(): boolean {
  return browserStore.hasExternalReset();
}

export function isComplete(progress: Progress, lessonId: string): boolean {
  const lesson = findLesson(lessonId);
  if (!lesson) return false;
  const key = writingKey(lessonId, 1);
  const draft = progress.drafts[key] ?? "";
  return (
    progress.quizDone.includes(lessonId) &&
    progress.workshopDone.includes(lessonId) &&
    progress.writingDone.includes(key) &&
    progress.assessedDrafts[key] === draft &&
    canReviewDraft(draft)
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
