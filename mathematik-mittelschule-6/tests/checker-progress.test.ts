import { afterEach, describe, expect, it, vi } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { checkTask, parseNumberCandidates } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";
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
  it("accepts comma, point, fractions and real minus while rejecting malformed numbers", () => {
    expect(parseNumberCandidates("−15/2")).toEqual([-7.5]);
    expect(parseNumberCandidates("−7,5")).toEqual([-7.5]);
    expect(parseNumberCandidates("−7.5")).toEqual([-7.5]);
    for (const bad of ["", "-", "1/0", "1/2/3", "Wort"])
      expect(parseNumberCandidates(bad)).toEqual([]);
    const task = (answer: number, digits: number): ExerciseTask => ({
      prompt: "",
      given: [],
      steps: [],
      fields: [{ kind: "number", label: "Wert", answer, digits, unit: "" }],
    });
    expect(checkTask(task(1000000001, 0), ["1.000.000.001"]).status).toBe("correct");
    expect(checkTask(task(1000000001, 0), ["1.000.000.000"]).status).toBe("wrong");
    expect(checkTask(task(1.236, 2), ["1,24"]).status).toBe("correct");
    expect(checkTask(task(1.236, 2), ["1,23"]).status).toBe("wrong");
    expect(fmt(1.005, 2)).toBe("1,01");
    expect(fmt(-1.005, 2)).toBe("−1,01");
    expect(checkTask(task(4.175, 2), ["4,18"]).status).toBe("correct");
    expect(checkTask(task(4.175, 2), ["4,17"]).status).toBe("wrong");
  });

  it("preserves old work under this package’s key without letting a new bonus finish an old level", () => {
    expect(STORAGE_KEY).toBe("mathe_ms6_academy_progress_v1");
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

  it("formats generated German numbers consistently on both levels", () => {
    expect(fmt(-1.5)).toBe("−1,5");
    const plain = (s: string) => s.replace(/<[^>]*>/g, " ");
    for (const lesson of ALL_LESSONS)
      for (const level of [1, 2] as const)
        for (let counter = 1; counter <= 80; counter++) {
          const task = lesson.exercises[(counter - 1) % lesson.exercises.length].make(
            createRng(seedFrom(`${lesson.id}:${level}:${counter}`)),
            level,
          );
          const prose = plain(
            [task.prompt, ...task.given, ...task.steps, task.feedbackHint ?? ""].join(
              " ",
            ),
          );
          expect(prose, lesson.id).not.toMatch(/(^|[\s(=:])-\d/);
          for (const match of prose.matchAll(/\d+(?:\.\d+)+/g)) {
            const groups = match[0].split(".");
            expect(
              groups[0].length <= 3 && groups.slice(1).every((g) => g.length === 3),
              `${lesson.id}: decimal point in ${match[0]}`,
            ).toBe(true);
          }
        }
  });
});
