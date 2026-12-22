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

describe("two-tab privacy reset isolation, failed reset & draft-bound self-assessments", () => {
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
        const text = `Eigener Lerntext für ${lesson.id} auf Level ${level} mit genug Zeichen.`;
        state1.drafts[key] = text;
        state1.assessedDrafts[key] = text;
        state1.draftVersions[key] = 1;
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

  it("returns false from reset() when removeItem throws so UI never falsely confirms deletion", () => {
    const inner = memoryStorage();
    const throwing: StorageLike = {
      getItem: (k) => inner.getItem(k),
      setItem: (k, v) => inner.setItem(k, v),
      removeItem: () => {
        throw new Error("Quota / security error on removeItem");
      },
    };
    const store = createProgressStore(() => throwing);
    const p = store.load().progress;
    const key = writingKey(LESSONS[0].id, 1);
    p.drafts[key] = "Vertraulicher Lerntext auf einem geteilten Gerät.";
    store.save(p);
    expect(store.reset()).toBe(false);
    expect(inner.getItem(STORAGE_KEY)).not.toBeNull();
  });

  it("never lets a stale tab re-attach an old self-assessment onto a replaced draft in another tab", () => {
    const shared = memoryStorage();
    const tabA = createProgressStore(() => shared);
    const tabB = createProgressStore(() => shared);

    const id = LESSONS[0].id;
    const key = writingKey(id, 1);

    // 1. Tab A completes Lesson 1 with Draft X
    const stateA = tabA.load().progress;
    stateA.quizDone.push(id);
    stateA.workshopDone.push(id);
    stateA.drafts[key] = "Erste abgeschlossene Begründung aus Tab A mit ausreichend Text.";
    stateA.assessedDrafts[key] = stateA.drafts[key];
    stateA.draftVersions[key] = 1;
    stateA.writingDone.push(key);
    expect(tabA.save(stateA, key)).toEqual({ persistent: true, staleReset: false });
    expect(completion(stateA).completed).toBe(1);

    // 2. Tab B loads (sees 1/8) and replaces Draft X with a new unassessed Draft Y (≥ 20 chars)
    const stateB = tabB.load().progress;
    expect(completion(stateB).completed).toBe(1);
    stateB.drafts[key] = "Komplett neue, noch nicht selbst eingeschätzte Antwort aus Tab B.";
    stateB.draftVersions[key] = (stateB.draftVersions[key] ?? 0) + 1;
    stateB.writingDone = stateB.writingDone.filter((k) => k !== key);
    delete stateB.assessedDrafts[key];
    expect(tabB.save(stateB, key)).toEqual({ persistent: true, staleReset: false });
    expect(completion(stateB).completed).toBe(0);

    // 3. Tab A (without reloading yet) switches level and saves its older snapshot
    stateA.level = 2;
    expect(tabA.save(stateA)).toEqual({ persistent: true, staleReset: false });

    // 4. Both tabs reload: Draft Y MUST remain and completion MUST stay 0/8!
    const reloaded = createProgressStore(() => shared).load().progress;
    expect(reloaded.drafts[key]).toBe(
      "Komplett neue, noch nicht selbst eingeschätzte Antwort aus Tab B.",
    );
    expect(reloaded.writingDone).toEqual([]);
    expect(completion(reloaded).completed).toBe(0);
  });

  it("merges shared progress from another tab without overriding active lesson, level or focused draft", () => {
    const sleepId = "kinderschlaf-sids-routinen";
    const playId = "bewegung-natur-null-euro";
    const playDraft = "Abgeschlossener Text aus Tab B zur Bewegungs-Lektion.";
    const local = {
      ...freshProgress(),
      activeLessonId: sleepId,
      level: 1 as const,
      quizDone: [sleepId],
      drafts: { [writingKey(sleepId, 1)]: "Mein laufender Entwurf im aktiven Tab A mit genug Text." },
      draftVersions: { [writingKey(sleepId, 1)]: 2 },
    };
    const incoming = {
      ...freshProgress(),
      activeLessonId: playId,
      level: 2 as const,
      quizDone: [playId],
      workshopDone: [playId],
      drafts: {
        [writingKey(sleepId, 1)]: "Älterer Stand aus Tab B, der nicht überschreiben darf.",
        [writingKey(playId, 1)]: playDraft,
      },
      assessedDrafts: {
        [writingKey(playId, 1)]: playDraft,
      },
      draftVersions: {
        [writingKey(sleepId, 1)]: 1,
        [writingKey(playId, 1)]: 1,
      },
      writingDone: [writingKey(playId, 1)],
    };

    const merged = mergeExternalProgress(local, incoming, writingKey(sleepId, 1));
    expect(merged.activeLessonId).toBe(sleepId);
    expect(merged.level).toBe(1);
    expect(merged.quizDone).toEqual([sleepId, playId]);
    expect(merged.workshopDone).toEqual([playId]);
    expect(merged.drafts[writingKey(sleepId, 1)]).toBe(
      "Mein laufender Entwurf im aktiven Tab A mit genug Text.",
    );
    expect(merged.drafts[writingKey(playId, 1)]).toBe(playDraft);
    expect(merged.writingDone).toEqual([writingKey(playId, 1)]);
  });
});
