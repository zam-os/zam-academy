import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
  completion,
  createProgressStore,
  editDraft,
  freshProgress,
  lacksEntries,
  mergeExternalProgress,
  parseProgress,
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

    // Tab 1 completes all 16 lessons at both levels (32 drafts + 16 completions)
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
    expect(tab1.save(state1)).toMatchObject({ persistent: true, staleReset: false });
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
    expect(staleWrite).toMatchObject({ persistent: true, staleReset: true });

    // Storage must still contain ZERO drafts and ZERO completions after reload
    expect(shared.getItem(STORAGE_KEY)).toBeNull();
    const afterReload = createProgressStore(() => shared).load().progress;
    expect(completion(afterReload).completed).toBe(0);
    expect(Object.keys(afterReload.drafts)).toHaveLength(0);

    // After Tab 2 reloads fresh state, normal saving works cleanly again
    const freshTab2 = tab2.load().progress;
    freshTab2.quizDone.push(LESSONS[0].id);
    expect(tab2.save(freshTab2)).toMatchObject({ persistent: true, staleReset: false });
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
    expect(tabA.save(stateA, key)).toMatchObject({ persistent: true, staleReset: false });
    expect(completion(stateA).completed).toBe(1);

    // 2. Tab B loads (sees 1/8) and replaces Draft X with a new unassessed Draft Y (≥ 20 chars)
    const stateB = tabB.load().progress;
    expect(completion(stateB).completed).toBe(1);
    stateB.drafts[key] = "Komplett neue, noch nicht selbst eingeschätzte Antwort aus Tab B.";
    stateB.draftVersions[key] = (stateB.draftVersions[key] ?? 0) + 1;
    stateB.writingDone = stateB.writingDone.filter((k) => k !== key);
    delete stateB.assessedDrafts[key];
    expect(tabB.save(stateB, key)).toMatchObject({ persistent: true, staleReset: false });
    expect(completion(stateB).completed).toBe(0);

    // 3. Tab A (without reloading yet) switches level and saves its older snapshot
    stateA.level = 2;
    expect(tabA.save(stateA)).toMatchObject({ persistent: true, staleReset: false });

    // 4. Both tabs reload: Draft Y MUST remain and completion MUST stay 0/8!
    const reloaded = createProgressStore(() => shared).load().progress;
    expect(reloaded.drafts[key]).toBe(
      "Komplett neue, noch nicht selbst eingeschätzte Antwort aus Tab B.",
    );
    expect(reloaded.writingDone).toEqual([]);
    expect(completion(reloaded).completed).toBe(0);
  });

  it("merges shared progress from another tab without overriding active lesson, level or a newer draft", () => {
    const helpId = "ploetzlich-verwirrt-notfall";
    const startId = "veraenderungen-beobachten";
    const startDraft = "Abgeschlossener Text aus Tab B zur Beobachtungs-Lektion.";
    const local = {
      ...freshProgress(),
      activeLessonId: helpId,
      level: 1 as const,
      quizDone: [helpId],
      drafts: { [writingKey(helpId, 1)]: "Mein laufender Entwurf im aktiven Tab A mit genug Text." },
      draftVersions: { [writingKey(helpId, 1)]: 2 },
    };
    const incoming = {
      ...freshProgress(),
      activeLessonId: startId,
      level: 2 as const,
      quizDone: [startId],
      workshopDone: [startId],
      drafts: {
        [writingKey(helpId, 1)]: "Älterer Stand aus Tab B, der nicht überschreiben darf.",
        [writingKey(startId, 1)]: startDraft,
      },
      assessedDrafts: {
        [writingKey(startId, 1)]: startDraft,
      },
      draftVersions: {
        [writingKey(helpId, 1)]: 1,
        [writingKey(startId, 1)]: 1,
      },
      writingDone: [writingKey(startId, 1)],
    };

    const merged = mergeExternalProgress(local, incoming, writingKey(helpId, 1));
    expect(merged.activeLessonId).toBe(helpId);
    expect(merged.level).toBe(1);
    expect(merged.quizDone).toEqual([helpId, startId]);
    expect(merged.workshopDone).toEqual([startId]);
    expect(merged.drafts[writingKey(helpId, 1)]).toBe(
      "Mein laufender Entwurf im aktiven Tab A mit genug Text.",
    );
    expect(merged.drafts[writingKey(startId, 1)]).toBe(startDraft);
    expect(merged.writingDone).toEqual([writingKey(startId, 1)]);
  });

  /** One tab as main.ts runs it: every keystroke is saved, storage events are merged, the tab goes on from the result. */
  function openTab(shared: StorageLike) {
    const store = createProgressStore(() => shared);
    let state = store.load().progress;
    return {
      get state() {
        return state;
      },
      type(key: string, text: string) {
        editDraft(state, key, text);
        state = store.save(state, key).progress;
      },
      assess(key: string) {
        state.writingDone.push(key);
        state.assessedDrafts[key] = state.drafts[key]!;
        state = store.save(state).progress;
      },
      switchLevel(level: 1 | 2) {
        state.level = level;
        state = store.save(state).progress;
      },
      storageEvent() {
        state = mergeExternalProgress(state, createProgressStore(() => shared).load().progress);
      },
    };
  }
  const draftKey = writingKey("veraenderungen-beobachten", 1);
  const textA = "Text A aus dem ersten Tab, lang genug für den Vergleich.";
  const textB = "Text B aus dem zweiten Tab, später geschrieben als Text A.";

  it.each([true, false])("keeps the newer draft of another tab when this tab only switches the level (storage event: %s)", (event) => {
    const shared = memoryStorage();
    const tab1 = openTab(shared);
    tab1.type(draftKey, textA);
    const tab2 = openTab(shared);
    tab2.type(draftKey, textB);
    if (event) {
      tab1.storageEvent();
      expect(tab1.state.drafts[draftKey]).toBe(textB);
    }
    tab1.switchLevel(2);
    expect(tab1.state.level).toBe(2);
    expect(tab1.state.drafts[draftKey]).toBe(textB);
    expect(createProgressStore(() => shared).load().progress.drafts[draftKey]).toBe(textB);
  });

  it("lets the last actual edit win and all tabs agree on it", () => {
    const shared = memoryStorage();
    const tab1 = openTab(shared);
    tab1.type(draftKey, textA);
    const tab2 = openTab(shared);
    tab2.type(draftKey, textB);
    tab2.type(draftKey, `${textB} Und noch ein Satz.`);
    // Tab 1 has not heard of tab 2 yet, but the learner really types here now.
    tab1.type(draftKey, `${textA} Ergänzt.`);
    tab2.storageEvent();
    expect(tab2.state.drafts[draftKey]).toBe(`${textA} Ergänzt.`);
    tab2.switchLevel(2);
    tab1.storageEvent();
    expect(tab1.state.drafts).toEqual(tab2.state.drafts);
    expect(tab1.state.draftVersions).toEqual(tab2.state.draftVersions);
    // An assessment made after such an edit is kept.
    tab1.assess(draftKey);
    expect(tab1.state.writingDone).toEqual([draftKey]);
    expect(createProgressStore(() => shared).load().progress.writingDone).toEqual([draftKey]);
  });

  it("does not attach an assessment to a newer draft from another tab", () => {
    const shared = memoryStorage();
    const tab1 = openTab(shared);
    tab1.type(draftKey, textA);
    const tab2 = openTab(shared);
    tab2.type(draftKey, textB);
    tab1.assess(draftKey);
    expect(tab1.state.writingDone).toEqual([]);
    const stored = createProgressStore(() => shared).load().progress;
    expect(stored.drafts[draftKey]).toBe(textB);
    expect(stored.writingDone).toEqual([]);
  });

  it("notices what a tab with an earlier app version has dropped, and writes it back only then", () => {
    const [early, late] = [LESSONS[0]!.id, LESSONS.at(-1)!.id];
    const mine = freshProgress();
    mine.quizDone = [early, late];
    editDraft(mine, writingKey(late, 1), "Ein Text aus einem neuen Lernbereich.");
    // The earlier version knows only the first lesson and saves its own view of the state.
    const old = freshProgress();
    old.quizDone = [early];
    editDraft(old, writingKey(early, 1), "Im alten Tab getippt.");
    expect(lacksEntries(old, mine)).toBe(true);
    // A dropped text alone is reason enough.
    const onlyText = freshProgress();
    editDraft(onlyText, writingKey(late, 1), "Nur ein Text.");
    expect(lacksEntries(freshProgress(), onlyText)).toBe(true);
    expect(lacksEntries(onlyText, freshProgress())).toBe(false);

    const storage = memoryStorage();
    const store = createProgressStore(() => storage);
    store.load();
    storage.setItem(STORAGE_KEY, JSON.stringify(old));
    const merged = mergeExternalProgress(mine, store.load().progress);
    const saved = store.save(merged).progress;
    expect(saved.quizDone.sort()).toEqual([early, late].sort());
    expect(saved.drafts[writingKey(late, 1)]).toBe("Ein Text aus einem neuen Lernbereich.");
    expect(saved.drafts[writingKey(early, 1)]).toBe("Im alten Tab getippt.");
    // Afterwards no tab finds anything missing, so two tabs never keep writing to each other.
    expect(lacksEntries(saved, saved)).toBe(false);
    expect(lacksEntries(saved, old)).toBe(false);
    const more = structuredClone(saved);
    more.workshopDone = [late];
    expect(lacksEntries(saved, more)).toBe(true);
    expect(lacksEntries(more, saved)).toBe(false);
  });

  it("keeps what a later app version with more lessons has saved, even after the other tab is closed", () => {
    const shared = memoryStorage();
    const mine = openTab(shared);
    mine.type(draftKey, textA);
    const later = createProgressStore(() => shared).load().progress;
    later.quizDone.push("neue-lektion");
    later.workshopDone.push("neue-lektion");
    editDraft(later, "neue-lektion:2", textB);
    later.writingDone.push("neue-lektion:2");
    later.assessedDrafts["neue-lektion:2"] = textB;
    shared.setItem(STORAGE_KEY, JSON.stringify(later));
    // No storage event and no other tab: this tab only switches the level, then types.
    mine.switchLevel(2);
    mine.type(draftKey, `${textA} Ergänzt.`);
    const stored = createProgressStore(() => shared).load().progress;
    expect([stored.quizDone, stored.workshopDone, stored.writingDone]).toEqual([["neue-lektion"], ["neue-lektion"], ["neue-lektion:2"]]);
    expect(stored.drafts).toEqual({ [draftKey]: `${textA} Ergänzt.`, "neue-lektion:2": textB });
    // An unknown lesson counts for nothing here, and anything that is no key at all is dropped.
    expect(completion(stored).completed).toBe(0);
    const odd = parseProgress(JSON.stringify({ quizDone: ["Ä", "a b", "../x", 7], drafts: { "neue-lektion": "x", "neue-lektion:3": "x", __proto__x: "x" }, activeLessonId: "neue-lektion" }));
    expect([odd.quizDone, odd.drafts, odd.activeLessonId]).toEqual([[], {}, freshProgress().activeLessonId]);
  });

  it("records an edit as a new revision without the old self-assessment", () => {
    const p = freshProgress();
    editDraft(p, draftKey, textA);
    expect(p.draftVersions[draftKey]).toBe(1);
    p.writingDone.push(draftKey);
    p.assessedDrafts[draftKey] = textA;
    editDraft(p, draftKey, textB);
    expect(p.drafts[draftKey]).toBe(textB);
    expect(p.draftVersions[draftKey]).toBe(2);
    expect(p.writingDone).toEqual([]);
    expect(p.assessedDrafts).toEqual({});
  });

  it.each([true, false])("takes over what a tab with an earlier app version typed (storage event: %s)", (event) => {
    const shared = memoryStorage();
    const tab1 = openTab(shared);
    // Every keystroke is a revision, so this tab is far ahead of a text without one.
    for (let i = 1; i <= textA.length; i++) tab1.type(draftKey, textA.slice(0, i));
    tab1.assess(draftKey);
    const saveAsEarlierVersion = (text: string, writingDone: string[]) => {
      const { draftVersions: _versions, assessedDrafts: _assessed, ...earlier } = createProgressStore(() => shared).load().progress;
      shared.setItem(STORAGE_KEY, JSON.stringify({ ...earlier, writingDone, drafts: { ...earlier.drafts, [draftKey]: text } }));
    };
    // The same text saved over there changes nothing.
    saveAsEarlierVersion(textA, [draftKey]);
    tab1.storageEvent();
    expect(tab1.state.drafts[draftKey]).toBe(textA);
    expect(tab1.state.writingDone).toEqual([draftKey]);
    // A longer text over there is newer and not yet assessed.
    saveAsEarlierVersion(`${textA} Ergänzt.`, []);
    if (event) tab1.storageEvent();
    tab1.switchLevel(2);
    const stored = () => createProgressStore(() => shared).load().progress;
    expect(stored().drafts[draftKey]).toBe(`${textA} Ergänzt.`);
    expect(tab1.state.drafts[draftKey]).toBe(`${textA} Ergänzt.`);
    expect(stored().writingDone).toEqual([]);
    // Typing here afterwards wins again.
    tab1.type(draftKey, textB);
    expect(stored().drafts[draftKey]).toBe(textB);
  });
});
