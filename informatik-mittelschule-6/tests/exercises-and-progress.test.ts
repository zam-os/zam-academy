import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ALL_LESSONS, findLessonById } from "../src/curriculum/index";
import { checkTask, normalizeText, parseNumber, wrongAnswerHint } from "../src/exercises/checker";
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
              task.feedbackHint ?? "",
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
              expect(task.formulaHint, `${label}: Level 1 is guided`).toBeTruthy();
            else
              expect(task.formulaHint, `${label}: Bonus shows no upfront tip`).toBeUndefined();
            expect(task.feedbackHint, `${label}: feedbackHint present`).toBeTruthy();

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
            expect(checkTask(task, answers.map(() => "")).status).toBe("invalid");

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

              for (const slip of field.kind === "number" ? (field.slips ?? []) : []) {
                const typed = [...answers];
                typed[index] = String(slip.value).replace(".", ",");
                const result = checkTask(task, typed);
                expect(result.status, `${label}: slip ${slip.value}`).toBe("wrong");
                expect(wrongAnswerHint(task, result)).toBe(slip.hint);
              }
              for (const slip of field.kind === "text" ? (field.slips ?? []) : []) {
                const typed = [...answers];
                typed[index] = slip.value;
                const result = checkTask(task, typed);
                expect(result.status, `${label}: slip ${slip.value}`).toBe("wrong");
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

  it("uses ASCII hyphen in canonical search queries and accepts Unicode minus as fallback", () => {
    const such = findLessonById("ms6-suchstrategien")?.lesson;
    expect(such).toBeDefined();
    const builder = such!.exercises.find((g) => g.id === "ms6-suche-anfrage-bauen");
    expect(builder).toBeDefined();
    for (const level of [1, 2] as const) {
      for (let seed = 0; seed < 12; seed++) {
        const task = builder!.make(
          createRng(seedFrom(`suche:${level}:${seed}`)),
          level,
        );
        const field = task.fields[0];
        expect(field.kind).toBe("text");
        if (field.kind === "text") {
          expect(field.answers[0]).not.toContain("−");
          expect(checkTask(task, [field.answers[0]]).status).toBe("correct");
          expect(
            checkTask(task, [field.answers[0].replace(/-/g, "−")]).status,
          ).toBe("correct");
        }
      }
    }
  });

  it("rejects misplaced spaces in search queries while accepting tokens in any order", () => {
    const such = findLessonById("ms6-suchstrategien")?.lesson;
    const builder = such!.exercises.find((g) => g.id === "ms6-suche-anfrage-bauen")!;
    // Find the "altstadt regensburg" L1 task and "solarenergie schule" L2 task.
    const l1 = Array.from({ length: 30 }, (_, s) =>
      builder.make(createRng(seedFrom(`q-l1:${s}`)), 1),
    ).find((t) => t.fields[0].kind === "text" && t.fields[0].answers[0].includes("altstadt regensburg"));
    const l2 = Array.from({ length: 30 }, (_, s) =>
      builder.make(createRng(seedFrom(`q-l2:${s}`)), 2),
    ).find((t) => t.fields[0].kind === "text" && t.fields[0].answers[0].includes("solarenergie schule"));
    expect(l1).toBeDefined();
    expect(l2).toBeDefined();

    // 1. Space after minus must be rejected and return the targeted spacing hint.
    const resMinusSpace = checkTask(l1!, ['"altstadt regensburg" - hotel']);
    expect(resMinusSpace.status).toBe("wrong");
    expect(wrongAnswerHint(l1!, resMinusSpace)).toBe(
      "Zwischen - und dem Wort darf kein Leerzeichen stehen.",
    );

    // 2. Missing space inside quoted phrase must be rejected.
    expect(checkTask(l1!, ['"altstadtregensburg" -hotel']).status).toBe("wrong");

    // 3. Space after site: must be rejected with spacing hint.
    const resSiteSpace = checkTask(l2!, [
      '"solarenergie schule" site: bildung.de filetype:pdf',
    ]);
    expect(resSiteSpace.status).toBe("wrong");
    expect(wrongAnswerHint(l2!, resSiteSpace)).toBe(
      "Nach site: bzw. filetype: darf kein Leerzeichen stehen.",
    );

    // 4. Any valid order of search operators must be accepted.
    expect(
      checkTask(l2!, ['filetype:pdf site:bildung.de "solarenergie schule"']).status,
    ).toBe("correct");
    expect(
      checkTask(l1!, ['-hotel "altstadt regensburg"']).status,
    ).toBe("correct");
  });

  it("reads German numbers and normalises typed codes", () => {
    expect(parseNumber("2,5")).toBe(2.5);
    expect(parseNumber("1.234,5")).toBe(1234.5);
    expect(parseNumber("−3")).toBe(-3);
    expect(parseNumber("12 %", "%")).toBe(12);
    expect(normalizeText(" =summe( b2 : b5 ) ")).toBe("=SUMME(B2:B5)");
    expect(normalizeText("0110 1001")).toBe("01101001");
    expect(normalizeText("=B2·C2")).toBe("=B2*C2");
    expect(normalizeText("a", true)).toBe("a");
  });
});

describe("Learner progress persistence (single row + bonus)", () => {
  const memory = new Map<string, string>();
  beforeEach(() => {
    memory.clear();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("pins STORAGE_KEY and completes a lesson with workshop + required tasks without needing bonus", async () => {
    expect(STORAGE_KEY).toBe("informatik_ms6_academy_progress_v1");
    const progress = loadProgress();
    const base = freshProgress();
    expect(progress.activeLessonId).toBe(DEFAULT_LESSON_ID);
    const first = ALL_LESSONS[0];
    for (const goal of first.lab.goals.slice(0, 2))
      recordGoal(progress, first.id, goal.id);
    for (const page of requiredPages(first)) recordTask(progress, first, page);
    expect(isComplete(progress, first.id)).toBe(false);
    recordGoal(progress, first.id, first.lab.goals[2].id);
    expect(isComplete(progress, first.id)).toBe(true);
    expect(starsOf(progress, first)).toEqual([true, true, false]);
    for (const page of bonusPages(first)) recordTask(progress, first, page);
    expect(starsOf(progress, first)).toEqual([true, true, true]);

    for (const lesson of ALL_LESSONS) {
      for (const goal of lesson.lab.goals) recordGoal(progress, lesson.id, goal.id);
      for (const page of requiredPages(lesson)) recordTask(progress, lesson, page);
    }
    expect(await saveProgress(progress, base)).toBe(true);
    expect(loadProgress()).toEqual(progress);
    expect(completion(progress)).toEqual({
      completed: ALL_LESSONS.length,
      total: ALL_LESSONS.length,
      percent: 100,
    });

    memory.set(STORAGE_KEY, "{corrupt");
    expect(loadProgress().activeLessonId).toBe(DEFAULT_LESSON_ID);
  });

  it("merges concurrent progress across open tabs and clears on reset", async () => {
    const tabA = loadProgress();
    const baseA = structuredClone(tabA);
    const tabB = loadProgress();
    const baseB = structuredClone(tabB);
    const [a, b] = ALL_LESSONS;
    recordGoal(tabA, a.id, a.lab.goals[0].id);
    for (const page of requiredPages(a)) recordTask(tabA, a, page);
    expect(await saveProgress(tabA, baseA)).toBe(true);

    tabB.activeLessonId = b.id;
    recordGoal(tabB, a.id, a.lab.goals[1].id);
    recordTask(tabB, b, 0);
    expect(await saveProgress(tabB, baseB)).toBe(true);

    const reload = loadProgress();
    expect(reload.activeLessonId).toBe(b.id);
    expect(reload.quizDone).toEqual([a.id, b.id]);
    expect(reload.labGoals[a.id]).toEqual([a.lab.goals[0].id, a.lab.goals[1].id]);
    expect(mergeProgress(tabA, tabB, baseB).quizDone).toEqual([a.id, b.id]);

    const cleared = resetProgress(reload);
    expect(await saveProgress(cleared, reload)).toBe(true);
    expect(loadProgress().quizDone).toEqual([]);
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
    fields: [{ kind: "number", label: "x =", answer, unit: "", digits, ...tolerances }],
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
