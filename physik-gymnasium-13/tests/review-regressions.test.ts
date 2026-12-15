import { describe, expect, it } from "vitest";
import { curriculumUrl, findLesson, trackLabel } from "../src/curriculum";
import {
  createAttempt,
  revealSolution,
  skipAttempt,
  submitAnswer,
} from "../src/exercises/attempt";
import { checkAnswer, wrongAnswerHint } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { makeExercise } from "../src/exercises/generators";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { CalculationKind } from "../src/model/types";
import { pathLesson, visitLesson } from "../src/navigation";
import {
  freshProgress,
  parseProgress,
  writingKey,
} from "../src/storage/progress";

describe("exercise attempts across reloads", () => {
  const lesson = findLesson("at-potentialtopf")!;

  it("consumes a revealed task before serialization and restores a fresh attempt without credit", () => {
    const progress = freshProgress();
    const attempt = createAttempt(progress, lesson, 1);
    revealSolution(progress, attempt);
    expect(progress.exerciseSerial[attempt.key]).toBe(1);
    expect(progress.calculationDone[attempt.key] ?? 0).toBe(0);
    expect(
      submitAnswer(progress, attempt, String(attempt.task.answer)),
    ).toBeNull();
    const restored = parseProgress(JSON.stringify(progress));
    const next = createAttempt(restored, lesson, 1);
    expect(next.task.prompt).not.toBe(attempt.task.prompt);
    expect(next.solution).toBe(false);
    expect(restored.calculationDone[attempt.key] ?? 0).toBe(0);
  });

  it("does not advance serial twice when skipping a revealed or solved task", () => {
    const progress = freshProgress();
    const assisted = createAttempt(progress, lesson, 1);
    revealSolution(progress, assisted);
    revealSolution(progress, assisted);
    skipAttempt(progress, assisted);
    expect(progress.exerciseSerial[assisted.key]).toBe(1);

    const independent = createAttempt(progress, lesson, 1);
    expect(
      submitAnswer(progress, independent, String(independent.task.answer))
        ?.status,
    ).toBe("correct");
    expect(
      submitAnswer(progress, independent, String(independent.task.answer)),
    ).toBeNull();
    skipAttempt(progress, independent);
    expect(progress.exerciseSerial[independent.key]).toBe(2);
    expect(progress.calculationDone[independent.key]).toBe(1);
  });

  it("keeps incorrect and empty submissions retryable and skipped attempts uncredited", () => {
    const progress = freshProgress();
    const attempt = createAttempt(progress, lesson, 1);
    expect(submitAnswer(progress, attempt, "")?.status).toBe("invalid");
    expect(submitAnswer(progress, attempt, "999999")?.status).toBe("wrong");
    expect(progress.exerciseSerial[attempt.key]).toBeUndefined();
    skipAttempt(progress, attempt);
    expect(
      submitAnswer(progress, attempt, String(attempt.task.answer)),
    ).toBeNull();
    expect(progress.calculationDone[attempt.key]).toBeUndefined();
  });

  it("does not credit Level 2 solutions toward Level 1 requirement", () => {
    const progress = freshProgress();
    const attempt = createAttempt(progress, lesson, 2);
    revealSolution(progress, attempt);
    expect(progress.exerciseSerial[writingKey(lesson.id, 1)]).toBeUndefined();
    expect(progress.calculationDone[writingKey(lesson.id, 1)]).toBeUndefined();
  });

  it("caps calculationDone at 3 completed tasks per lesson and level", () => {
    const progress = freshProgress();
    for (let i = 0; i < 5; i++) {
      const attempt = createAttempt(progress, lesson, 1);
      submitAnswer(progress, attempt, String(attempt.task.answer));
    }
    expect(progress.calculationDone[writingKey(lesson.id, 1)]).toBe(3);
  });
});

describe("Anforderungsniveau gA/eA and recovery", () => {
  it("opens an eA-only card without switching the selected gA learning path", () => {
    const progress = freshProgress();
    expect(visitLesson(progress, "qo-photoeffekt")?.id).toBe("qo-photoeffekt");
    expect(progress.activeLessonId).toBe("qo-photoeffekt");
    expect(progress.track).toBe("gA");
    expect(pathLesson(progress).tracks).toContain("gA");
    expect(pathLesson(progress).id).not.toBe("qo-photoeffekt");

    const restored = parseProgress(JSON.stringify(progress));
    expect(restored.track).toBe("gA");
    expect(restored.activeLessonId).toBe("qo-elektronenbeugung");

    const ea = freshProgress();
    ea.track = "eA";
    expect(visitLesson(ea, "qo-roentgen-h")?.tracks).toEqual(["gA"]);
    expect(pathLesson(ea).tracks).toContain("eA");
    expect(curriculumUrl("gA")).toContain("/grundlegend");
    expect(curriculumUrl("eA")).toContain("/erhoeht");
    expect(trackLabel("gA")).toContain("gA");
    expect(trackLabel("eA")).toContain("eA");
  });
});

describe("diagnostics and checker behaviour", () => {
  it("recognizes typical sign and factor-1000 unit errors", () => {
    const task = makeExercise("well", createRng(seedFrom("diag:1")), 1);
    const negRes = checkAnswer(task, fmt(-task.answer, task.digits));
    expect(wrongAnswerHint(negRes, task)).toMatch(/Vorzeichen/);

    const kRes = checkAnswer(
      task,
      fmt(task.answer * 1000, task.digits).replaceAll(".", ""),
    );
    expect(wrongAnswerHint(kRes, task)).toMatch(/Faktor 1000|Einheit/);

    const approx = makeExercise(
      "qvalue" as CalculationKind,
      createRng(seedFrom("diag:2")),
      1,
    );
    expect(checkAnswer(approx, fmt(approx.answer, approx.digits)).status).toBe(
      "correct",
    );
    expect(checkAnswer(approx, "keine zahl").status).toBe("invalid");
  });
});
