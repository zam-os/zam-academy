import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  confirmWriting,
  freshProgress,
  loadProgress,
  mergeProgress,
  resetProgress,
  saveProgress,
  updateDraft,
} from "../src/storage/progress";

beforeEach(() => {
  const values = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  });
});
afterEach(() => vi.unstubAllGlobals());

function openTab() {
  const progress = loadProgress();
  let baseline = structuredClone(progress);
  return {
    progress,
    async save() {
      expect(
        await saveProgress(progress, baseline, (saved) => {
          baseline = structuredClone(saved);
        }),
      ).toBe(true);
    },
  };
}

const id = "ms6-suchstrategien";
const otherId = "ms6-schachtelung";
const goal = "g1";
const firstText =
  'Mit "biber in bayern" und -shop filtere ich unpassende Webseiten heraus.';
const changedText =
  "Ich ergänze zusätzlich site:bayern.de und den Zeitraumfilter ab 2022.";

describe("two open tabs & Web Locks", () => {
  it("preserves another tab's draft, assessment and completed checks on navigation", async () => {
    const first = openTab();
    const stale = openTab();
    updateDraft(first.progress, id, firstText);
    first.progress.writingDone.push(id);
    first.progress.quizDone.push(id);
    first.progress.labGoals[id] = [goal];
    await first.save();
    stale.progress.activeLessonId = otherId;
    await stale.save();
    expect(loadProgress().drafts[id]).toBe(firstText);
    expect(loadProgress().writingDone).toEqual([id]);
    expect(loadProgress().labGoals[id]).toEqual([goal]);
    expect(stale.progress.activeLessonId).toBe(otherId);
  });

  it("joins work on different drafts without treating stale drafts as edits", async () => {
    const first = openTab();
    const second = openTab();
    updateDraft(first.progress, id, firstText);
    await first.save();
    updateDraft(second.progress, otherId, changedText);
    await second.save();
    first.progress.quizDone.push(id);
    await first.save();
    expect(loadProgress().drafts).toEqual({
      [id]: firstText,
      [otherId]: changedText,
    });
  });

  it("does not restore an assessment belonging to the old text", async () => {
    const seed = openTab();
    updateDraft(seed.progress, id, firstText);
    seed.progress.writingDone.push(id);
    await seed.save();
    const editor = openTab();
    const stale = openTab();
    updateDraft(editor.progress, id, changedText);
    await editor.save();
    stale.progress.quizDone.push(otherId);
    await stale.save();
    expect(loadProgress().drafts[id]).toBe(changedText);
    expect(loadProgress().writingDone).not.toContain(id);
  });

  it("saves an actual new edit, including clearing a draft, while keeping unrelated work", async () => {
    const first = openTab();
    const second = openTab();
    updateDraft(first.progress, id, firstText);
    first.progress.quizDone.push(otherId);
    await first.save();
    updateDraft(second.progress, id, changedText);
    await second.save();
    updateDraft(first.progress, id, "");
    await first.save();
    expect(loadProgress().drafts[id]).toBe("");
    expect(loadProgress().quizDone).toContain(otherId);
  });

  it("adopts a storage event without changing this tab's lesson", () => {
    const baseline = freshProgress();
    const own = structuredClone(baseline);
    const stored = freshProgress();
    own.activeLessonId = otherId;
    updateDraft(stored, id, firstText);
    stored.writingDone.push(id);
    const merged = mergeProgress(stored, own, baseline);
    expect(merged.drafts[id]).toBe(firstText);
    expect(merged.writingDone).toContain(id);
    expect(merged.activeLessonId).toBe(otherId);
  });

  it("keeps an unsaved local edit while receiving unrelated storage changes", () => {
    const baseline = freshProgress();
    const own = structuredClone(baseline);
    const stored = freshProgress();
    updateDraft(own, id, firstText);
    stored.quizDone.push(otherId);
    const merged = mergeProgress(stored, own, baseline);
    expect(merged.drafts[id]).toBe(firstText);
    expect(merged.quizDone).toContain(otherId);
  });

  it("propagates a confirmed reset and prevents a stale tab from resurrecting progress", async () => {
    const first = openTab();
    updateDraft(first.progress, id, firstText);
    first.progress.quizDone.push(id);
    await first.save();
    const stale = openTab();
    Object.assign(first.progress, resetProgress(first.progress));
    await first.save();
    await stale.save();
    expect(loadProgress().drafts).toEqual({});
    expect(loadProgress().quizDone).toEqual([]);
    expect(loadProgress().resetAt).toBeGreaterThan(0);
  });

  it("uses Web Locks when available and falls back on opaque-origin SecurityError", async () => {
    const requested: string[] = [];
    vi.stubGlobal("navigator", {
      locks: {
        request: async (name: string, fn: () => unknown) => {
          requested.push(name);
          return fn();
        },
      },
    });
    const tab = openTab();
    updateDraft(tab.progress, id, firstText);
    await tab.save();
    expect(requested).toEqual(["informatik_ms6_academy_progress_v1"]);
    expect(loadProgress().drafts[id]).toBe(firstText);

    vi.stubGlobal("navigator", {
      locks: {
        request: async () => {
          throw new DOMException("Opaque origin", "SecurityError");
        },
      },
    });
    updateDraft(tab.progress, otherId, changedText);
    await tab.save();
    expect(loadProgress().drafts[otherId]).toBe(changedText);
  });

  it("keeps unsaved edits for a retry when storage is full", async () => {
    const tab = openTab();
    updateDraft(tab.progress, id, firstText);
    const working = localStorage;
    vi.stubGlobal("localStorage", {
      getItem: working.getItem,
      setItem() {
        throw Error("full");
      },
    });
    expect(await saveProgress(tab.progress, freshProgress())).toBe(false);
    vi.stubGlobal("localStorage", working);
    await tab.save();
    expect(loadProgress().drafts[id]).toBe(firstText);
  });

  it("does not attach a comparison to a text that has changed since", () => {
    const tab = openTab();
    updateDraft(tab.progress, id, firstText);
    expect(confirmWriting(tab.progress, id, changedText)).toBe(false);
    expect(confirmWriting(tab.progress, id, firstText)).toBe(true);
    updateDraft(tab.progress, id, changedText);
    expect(tab.progress.writingDone).toEqual([]);
  });
});
