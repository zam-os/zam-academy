import { afterEach, describe, expect, it, vi } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import {
  isComplete,
  loadProgress,
  saveProgress,
  parseProgress,
  recordTask,
  STORAGE_KEY,
} from "../src/storage/progress";

afterEach(() => vi.unstubAllGlobals());

describe("Learner answers and progress", () => {
  it("preserves old work under this package’s key without letting a new bonus finish an old level", () => {
    expect(STORAGE_KEY).toBe("mathe_rs6_academy_progress_v1");
    const lesson = ALL_LESSONS[0],
      id = lesson.id;
    const old = (guided: number, hard: number) =>
      JSON.stringify({
        activeLessonId: id,
        difficultyLevel: 2,
        quizDone: [id],
        labGoals: { [id]: lesson.lab.goals.map((g) => g.id) },
        solved: { [id]: { 1: guided, 2: hard } },
        attempts: { [id]: 9 },
      });
    const data = new Map([[STORAGE_KEY, old(3, 3)]]);
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
    });
    const finished = loadProgress();
    expect(isComplete(finished, id)).toBe(true);
    expect(finished.places).toHaveLength(6);
    finished.drafts[id] = "\nEin Viertel vom Ganzen.";
    saveProgress(finished, loadProgress());
    expect(loadProgress()).toEqual(finished);
    const partial = parseProgress(old(2, 1));
    expect(partial.places).toHaveLength(3);
    for (const page of [4, 5, 4, 5]) recordTask(partial, lesson, page);
    const again = parseProgress(JSON.stringify(partial));
    expect(isComplete(again, id)).toBe(false);
    recordTask(again, lesson, 3);
    expect(isComplete(again, id)).toBe(true);
    expect(isComplete(parseProgress(old(3, 0)), id)).toBe(true);
    expect(isComplete(parseProgress(old(0, 3)), id)).toBe(true);
    again.quizDone = [];
    expect(isComplete(again, id)).toBe(false);
    finished.labGoals[id].pop();
    expect(isComplete(finished, id)).toBe(false);
  });
});
