import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
  completion,
  createProgressStore,
  freshProgress,
  mergeExternalProgress,
  STORAGE_KEY,
  type StorageLike,
  writingKey,
} from "../src/storage/progress";

function memoryStorage(): StorageLike & { dump(): Record<string, string> } {
  const data = new Map<string, string>();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
    dump: () => Object.fromEntries(data.entries()),
  };
}

describe("two-tab privacy reset isolation & tab-local navigation", () => {
  it("prevents a second open tab from restoring deleted drafts and completions after reset", () => {
    const shared = memoryStorage();
    const tab1 = createProgressStore(() => shared);
    const tab2 = createProgressStore(() => shared);

    // Tab 1 completes all 8 lessons at both levels (16 drafts + 8 completions)
    const state1 = tab1.load().progress;
    for (const lesson of LESSONS) {
      state1.quizDone.push(lesson.id);
      state1.workshopDone.push(lesson.id);
      for (const level of [1, 2] as const) {
        const key = writingKey(lesson.id, level);
        state1.drafts[key] = `Eigener Lerntext für ${lesson.id} auf Level ${level} mit genug Zeichen.`;
        state1.writingDone.push(key);
      }
    }
    expect(tab1.save(state1)).toEqual({ persistent: true, staleReset: false });
    expect(completion(state1).completed).toBe(LESSONS.length);
    expect(Object.keys(state1.drafts)).toHaveLength(LESSONS.length * 2);

    // Tab 2 opens and holds the full snapshot in memory
    const state2 = tab2.load().progress;
    expect(completion(state2).completed).toBe(LESSONS.length);
    expect(Object.keys(state2.drafts)).toHaveLength(LESSONS.length * 2);

    // Tab 1 clicks "Alles löschen"
    expect(tab1.reset()).toBe(true);
    expect(shared.getItem(STORAGE_KEY)).toBeNull();
    expect(tab2.hasExternalReset()).toBe(true);

    // Tab 2 switches level and attempts to save its stale in-memory snapshot
    state2.level = 2;
    const staleWrite = tab2.save(state2);
    expect(staleWrite).toEqual({ persistent: true, staleReset: true });

    // Storage must still contain ZERO drafts and ZERO completions after reload
    expect(shared.getItem(STORAGE_KEY)).toBeNull();
    const afterReload = createProgressStore(() => shared).load().progress;
    expect(completion(afterReload).completed).toBe(0);
    expect(Object.keys(afterReload.drafts)).toHaveLength(0);

    // After Tab 2 reloads fresh state, normal saving works cleanly again
    const freshTab2 = tab2.load().progress;
    freshTab2.quizDone.push(LESSONS[0].id);
    expect(tab2.save(freshTab2)).toEqual({ persistent: true, staleReset: false });
    expect(createProgressStore(() => shared).load().progress.quizDone).toEqual([LESSONS[0].id]);
  });

  it("merges shared progress from another tab without overriding active lesson, level or focused draft", () => {
    const drinksId = "trinken-koffein-alkohol";
    const labelId = "naehrwerttabelle-nutriscore";
    const local = {
      ...freshProgress(),
      activeLessonId: drinksId,
      level: 1 as const,
      quizDone: [drinksId],
      drafts: { [writingKey(drinksId, 1)]: "Mein laufender Entwurf im aktiven Tab A mit genug Text." },
    };
    const incoming = {
      ...freshProgress(),
      activeLessonId: labelId,
      level: 2 as const,
      quizDone: [labelId],
      workshopDone: [labelId],
      drafts: {
        [writingKey(drinksId, 1)]: "Älterer Stand aus Tab B, der nicht überschreiben darf.",
        [writingKey(labelId, 1)]: "Abgeschlossener Text aus Tab B zur Etiketten-Lektion.",
      },
      writingDone: [writingKey(labelId, 1)],
    };

    const merged = mergeExternalProgress(local, incoming, writingKey(drinksId, 1));
    expect(merged.activeLessonId).toBe(drinksId);
    expect(merged.level).toBe(1);
    expect(merged.quizDone).toEqual([drinksId, labelId]);
    expect(merged.workshopDone).toEqual([labelId]);
    expect(merged.drafts[writingKey(drinksId, 1)]).toBe(
      "Mein laufender Entwurf im aktiven Tab A mit genug Text.",
    );
    expect(merged.drafts[writingKey(labelId, 1)]).toBe(
      "Abgeschlossener Text aus Tab B zur Etiketten-Lektion.",
    );
    expect(merged.writingDone).toEqual([writingKey(labelId, 1)]);
  });
});
