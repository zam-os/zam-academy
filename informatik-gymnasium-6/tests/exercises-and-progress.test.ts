import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ALL_LESSONS } from "../src/curriculum/index";
import {
  checkTask,
  normalizePath,
  normalizeText,
  parseNumber,
  wrongAnswerHint,
} from "../src/exercises/checker";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";
import {
  completion,
  DEFAULT_LESSON_ID,
  freshProgress,
  isComplete,
  loadProgress,
  mergeProgress,
  recordGoal,
  recordTask,
  resetProgress,
  STORAGE_KEY,
  saveProgress,
} from "../src/storage/progress";
import { bonusPages, requiredPages, starsOf } from "../src/studio/stars";

const SEEDS = 40;

describe("All exercise generators across varied seeds and both levels", () => {
  for (const lesson of ALL_LESSONS) {
    it(lesson.id, () => {
      for (const generator of lesson.exercises) {
        const prompts = { 1: new Set<string>(), 2: new Set<string>() };
        for (const level of [1, 2] as const) {
          for (let seed = 0; seed < SEEDS; seed++) {
            const label = `${lesson.id} ${generator.id} seed=${seed} level=${level}`;
            const task = generator.make(
              createRng(seedFrom(`${seed}:${level}:${lesson.id}`)),
              level,
            );
            prompts[level].add(task.prompt);
            for (const text of [
              task.prompt,
              ...task.given,
              ...task.steps,
              task.formulaHint ?? "",
            ]) {
              expect(text, `${label}: real minus sign`).not.toMatch(
                /(^|[\s(:=>])-\d/,
              );
              expect(text, label).not.toMatch(
                /\bNaN\b|undefined|Infinity|\[object/,
              );
            }
            expect(task.fields.length).toBeGreaterThan(0);
            expect(task.steps.length).toBeGreaterThanOrEqual(3);
            if (level === 1)
              expect(
                task.formulaHint,
                `${label}: Level 1 is guided`,
              ).toBeTruthy();
            else
              expect(
                task.formulaHint,
                `${label}: Level 2 bonus has no upfront tip`,
              ).toBeUndefined();
            const answers = task.fields.map((field) =>
              field.kind === "choice"
                ? String(field.correctIndex)
                : field.kind === "text"
                  ? field.answers[0]
                  : field.answer.toFixed(field.digits).replace(".", ","),
            );
            expect(checkTask(task, answers).status, label).toBe("correct");
            const pointed = task.fields.map((field, index) =>
              field.kind === "number"
                ? field.answer.toFixed(field.digits)
                : answers[index],
            );
            expect(checkTask(task, pointed).status, `${label}: decimal point`).toBe(
              "correct",
            );
            const withUnits = task.fields.map((field, index) =>
              field.kind === "number" && field.unit
                ? `${answers[index]} ${field.unit}`
                : answers[index],
            );
            expect(checkTask(task, withUnits).status, `${label}: with unit`).toBe(
              "correct",
            );
            expect(checkTask(task, answers.map(() => "")).status).toBe(
              "invalid",
            );
            for (const [index, field] of task.fields.entries()) {
              if (field.kind === "choice") {
                expect(field.options.length, label).toBeGreaterThanOrEqual(3);
                expect(new Set(field.options).size, label).toBe(
                  field.options.length,
                );
                expect(field.correctIndex).toBeGreaterThanOrEqual(0);
              } else if (field.kind === "text") {
                expect(field.answers.length).toBeGreaterThan(0);
                for (const accepted of field.answers) {
                  const typed = [...answers];
                  typed[index] = accepted.toLowerCase();
                  if (!field.caseSensitive)
                    expect(
                      checkTask(task, typed).status,
                      `${label}: ${accepted}`,
                    ).toBe("correct");
                }
              } else {
                expect(Number.isFinite(field.answer)).toBe(true);
              }
              const wrong = [...answers];
              wrong[index] =
                field.kind === "choice"
                  ? String((field.correctIndex + 1) % field.options.length)
                  : field.kind === "text"
                    ? `${field.answers[0]}9Q`
                    : String(
                        field.answer + Math.max(10, Math.abs(field.answer) * 2),
                      );
              expect(checkTask(task, wrong).status, label).toBe("wrong");
              expect(wrongAnswerHint(task, checkTask(task, wrong))).toBeTruthy();
              for (const slip of field.kind === "number"
                ? (field.slips ?? [])
                : []) {
                const typed = [...answers];
                typed[index] = String(slip.value).replace(".", ",");
                const result = checkTask(task, typed);
                expect(result.status, `${label}: slip ${slip.value}`).toBe(
                  "wrong",
                );
                expect(wrongAnswerHint(task, result)).toBe(slip.hint);
              }
              for (const slip of field.kind === "text"
                ? (field.slips ?? [])
                : []) {
                const typed = [...answers];
                typed[index] = slip.value;
                const result = checkTask(task, typed);
                expect(result.status, `${label}: slip ${slip.value}`).toBe(
                  "wrong",
                );
                expect(wrongAnswerHint(task, result)).toBe(slip.hint);
              }
            }
          }
        }
        const overlap = [...prompts[2]].filter((p) => prompts[1].has(p));
        expect(
          overlap,
          `${lesson.id} ${generator.id}: Level 1 and Level 2 differ`,
        ).toHaveLength(0);
      }
    });
  }

  it("reads German numbers, normalises typed codes, and rejects stray spaces in file paths", () => {
    expect(parseNumber("2,5")).toBe(2.5);
    expect(parseNumber("1.234,5")).toBe(1234.5);
    expect(parseNumber("−3")).toBe(-3);
    expect(parseNumber("12 %", "%")).toBe(12);
    expect(normalizeText(" banner.breite = 140 ")).toBe("BANNER.BREITE=140");
    expect(normalizeText("a", true)).toBe("a");
    expect(normalizePath(" H:\\Klasse6\\Info\\Logo.svg ")).toBe(
      "H:/KLASSE6/INFO/LOGO.SVG",
    );
    expect(normalizePath("H: \\ Klasse6 \\ Logo.svg")).toContain(" ");

    const pathLesson = ALL_LESSONS.find(
      (l) => l.id === "inf6-pfade-dateizugriff",
    )!;
    const gen = pathLesson.exercises.find((g) => g.id === "inf6-pfad-bauen")!;
    const task = gen.make(createRng(seedFrom("path-check")), 1);
    const field = task.fields[0];
    expect(field.kind).toBe("text");
    if (field.kind === "text") {
      const right = field.answers[0];
      expect(checkTask(task, [right]).status).toBe("correct");
      expect(checkTask(task, [right.replaceAll("\\", "/")]).status).toBe(
        "correct",
      );
      const spaced = right.replace("\\", " \\ ");
      const res = checkTask(task, [spaced]);
      expect(res.status).toBe("wrong");
      expect(wrongAnswerHint(task, res)).toContain("Leerzeichen");
      expect(checkTask(task, [`.\\${right}`]).status).toBe("wrong");
    }

    const relTask = gen.make(createRng(seedFrom("path-rel-check")), 2);
    const relField = relTask.fields[0];
    expect(relField.kind).toBe("text");
    if (relField.kind === "text") {
      const rightRel = relField.answers[0];
      expect(checkTask(relTask, [rightRel]).status).toBe("correct");
      expect(checkTask(relTask, [`.\\${rightRel}`]).status).toBe("correct");
      expect(
        checkTask(relTask, [`./${rightRel.replaceAll("\\", "/")}`]).status,
      ).toBe("correct");
      const spacedRel = checkTask(relTask, [`.\\ ${rightRel}`]);
      expect(spacedRel.status).toBe("wrong");
      expect(wrongAnswerHint(relTask, spacedRel)).toContain("Leerzeichen");
    }

    const punktLesson = ALL_LESSONS.find(
      (l) => l.id === "inf6-objekte-attribute-punktnotation",
    )!;
    const pGen = punktLesson.exercises.find(
      (g) => g.id === "punktnotation-schreiben",
    )!;
    for (let s = 0; s < 30; s++) {
      const t = pGen.make(createRng(seedFrom(`umlaut:${s}`)), 1);
      const f = t.fields[0];
      if (f.kind === "text" && f.answers[0].includes("schriftgröße")) {
        expect(
          checkTask(t, [f.answers[0].replace("schriftgröße", "schriftgroesse")])
            .status,
        ).toBe("correct");
      }
    }
  });
});

describe("Learner progress persistence", () => {
  const memory = new Map<string, string>();
  beforeEach(() => {
    memory.clear();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("needs workshop goals, quick check and three required tasks; bonus is voluntary", async () => {
    const progress = loadProgress();
    expect(STORAGE_KEY).toBe("informatik_gym6_academy_progress_v1");
    expect(progress.activeLessonId).toBe(DEFAULT_LESSON_ID);
    const first = ALL_LESSONS[0];
    recordTask(progress, first, 0);
    for (const g of first.lab.goals.slice(0, 2))
      recordGoal(progress, first.id, g.id);
    for (const p of requiredPages(first).slice(1))
      recordTask(progress, first, p);
    expect(isComplete(progress, first.id)).toBe(false);
    recordGoal(progress, first.id, first.lab.goals[2].id);
    expect(isComplete(progress, first.id)).toBe(true);
    expect(starsOf(progress, first)).toEqual([true, true, false]);
    for (const p of bonusPages(first)) recordTask(progress, first, p);
    expect(starsOf(progress, first)).toEqual([true, true, true]);

    for (const lesson of ALL_LESSONS) {
      for (const g of lesson.lab.goals) recordGoal(progress, lesson.id, g.id);
      for (const p of requiredPages(lesson)) recordTask(progress, lesson, p);
    }
    await saveProgress(progress, freshProgress());
    expect(loadProgress()).toEqual(progress);
    expect(completion(progress)).toMatchObject({
      total: ALL_LESSONS.length,
      completed: ALL_LESSONS.length,
      percent: 100,
    });

    memory.set(STORAGE_KEY, "{corrupt");
    expect(loadProgress().activeLessonId).toBe(DEFAULT_LESSON_ID);
  });

  it("merges concurrent progress across open browser tabs without losing completions", async () => {
    const tabA = loadProgress();
    const tabB = loadProgress();
    const start = freshProgress();
    const [a, b] = ALL_LESSONS;
    recordGoal(tabA, a.id, a.lab.goals[0].id);
    recordTask(tabA, a, 0);
    await saveProgress(tabA, start);

    tabB.activeLessonId = b.id;
    recordGoal(tabB, a.id, a.lab.goals[1].id);
    recordTask(tabB, b, 0);
    await saveProgress(tabB, start);

    const reload = loadProgress();
    expect(reload.activeLessonId).toBe(b.id);
    expect(reload.quizDone).toEqual([a.id, b.id]);
    expect(reload.labGoals[a.id]).toEqual([
      a.lab.goals[0].id,
      a.lab.goals[1].id,
    ]);
    expect(mergeProgress(tabA, tabB, start).quizDone).toEqual([a.id, b.id]);

    const cleared = resetProgress(reload);
    expect(cleared.quizDone).toEqual([]);
    await saveProgress(cleared, reload);
    expect(loadProgress().places).toEqual([]);
  });
});

describe("Exact answers of any size", () => {
  const numberTask = (
    answer: number,
    digits: number,
    tolerances: { tolerance?: number; absTolerance?: number } = {},
  ): ExerciseTask => ({
    prompt: "",
    given: [],
    steps: [],
    fields: [
      {
        kind: "number",
        label: "x =",
        answer,
        unit: "",
        digits,
        ...tolerances,
      },
    ],
  });
  const statusOf = (task: ExerciseTask, typed: string) =>
    checkTask(task, [typed]).status;

  it("rejects a neighbouring whole number at any size", () => {
    for (const answer of [999999999, 2999999999, 4000000001, 990000000000]) {
      const task = numberTask(answer, 0);
      expect(statusOf(task, String(answer))).toBe("correct");
      for (const off of [answer - 1, answer + 1, answer - 2, answer + 3])
        expect(statusOf(task, String(off)), String(off)).toBe("wrong");
    }
  });

  it("rejects a neighbouring last digit but accepts floating-point noise", () => {
    expect(statusOf(numberTask(9000000, 6), "9000000,000001")).toBe("wrong");
    expect(statusOf(numberTask(16, 8), "16,00000001")).toBe("wrong");
    const noisy = (0.1 + 0.2) * 1e7;
    expect(noisy).not.toBe(3000000);
    expect(statusOf(numberTask(noisy, 0), "3000000")).toBe("correct");
    expect(statusOf(numberTask(noisy, 0), "3000001")).toBe("wrong");
  });

  it("accepts one third rounded to nine decimal places", () => {
    const task = numberTask(1 / 3, 9);
    expect(statusOf(task, "0,333333333")).toBe("correct");
    expect(statusOf(task, "0.333333333")).toBe("correct");
    expect(statusOf(task, "1/3")).toBe("correct");
    expect(statusOf(task, "0,34")).toBe("wrong");
  });

  it("leaves deliberately tolerant and rounded answers as they are", () => {
    const relative = numberTask(2000000000, 0, { tolerance: 0.01 });
    expect(statusOf(relative, "2020000000")).toBe("correct");
    expect(statusOf(relative, "2030000000")).toBe("wrong");
    const absolute = numberTask(2000000000, 0, { absTolerance: 5 });
    expect(statusOf(absolute, "2000000005")).toBe("correct");
    expect(statusOf(absolute, "2000000006")).toBe("wrong");
    const rounded = numberTask(Math.sqrt(52), 1);
    expect(statusOf(rounded, "7,2")).toBe("correct");
    expect(statusOf(rounded, "7,3")).toBe("wrong");
    const largeRounded = numberTask(1234567.5678, 2);
    expect(statusOf(largeRounded, "1234567,57")).toBe("correct");
    expect(statusOf(largeRounded, "1240000")).toBe("correct");
    expect(statusOf(largeRounded, "1300000")).toBe("wrong");
  });
});
