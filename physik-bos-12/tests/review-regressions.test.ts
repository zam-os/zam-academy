import { describe, expect, it } from "vitest";
import { findLesson, LESSONS, lessonsFor } from "../src/curriculum";
import {
  createAttempt,
  revealSolution,
  skipAttempt,
  submitAnswer,
} from "../src/exercises/attempt";
import { checkAnswer, wrongAnswerHint } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import type { ExerciseTask } from "../src/model/types";
import { pathLesson, visitLesson } from "../src/navigation";
import {
  EXPERIMENT_SLOTS,
  freshProgress,
  parseProgress,
  writingKey,
} from "../src/storage/progress";
import { moveEntry } from "../src/workshop";

const lesson = LESSONS.find((entry) => entry.calculation)!;

describe("Rechenversuche über einen Neustart hinweg", () => {
  it("consumes a revealed task before serialization and restores a new attempt without credit", () => {
    const progress = freshProgress(),
      attempt = createAttempt(progress, lesson, 1);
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
  it("does not advance twice when moving on from a revealed or correctly solved task", () => {
    const progress = freshProgress(),
      assisted = createAttempt(progress, lesson, 1);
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
    const progress = freshProgress(),
      attempt = createAttempt(progress, lesson, 1);
    expect(submitAnswer(progress, attempt, "")?.status).toBe("invalid");
    expect(submitAnswer(progress, attempt, "9999")?.status).toBe("wrong");
    expect(progress.exerciseSerial[attempt.key]).toBeUndefined();
    skipAttempt(progress, attempt);
    expect(
      submitAnswer(progress, attempt, String(attempt.task.answer)),
    ).toBeNull();
    expect(progress.calculationDone[attempt.key]).toBeUndefined();
  });
  it("does not credit a reveal in level 2 to level 1", () => {
    const progress = freshProgress(),
      attempt = createAttempt(progress, lesson, 2);
    revealSolution(progress, attempt);
    expect(progress.exerciseSerial[writingKey(lesson.id, 1)]).toBeUndefined();
    expect(progress.calculationDone[writingKey(lesson.id, 1)]).toBeUndefined();
  });
  it("stops counting at the three tasks a lesson requires", () => {
    const progress = freshProgress();
    for (let index = 0; index < 5; index++) {
      const attempt = createAttempt(progress, lesson, 1);
      submitAnswer(progress, attempt, String(attempt.task.answer));
    }
    expect(progress.calculationDone[writingKey(lesson.id, 1)]).toBe(3);
  });
});

describe("Ausbildungsrichtung und Wiederherstellung", () => {
  it("opens a card of the other Ausbildungsrichtung without changing the chosen path", () => {
    const progress = freshProgress();
    expect(progress.track).toBe("T");
    // kb-schutz is a lesson of ABU only.
    expect(findLesson("kb-schutz")?.stages.T).toBeUndefined();
    expect(visitLesson(progress, "kb-schutz")?.id).toBe("kb-schutz");
    expect(progress.activeLessonId).toBe("kb-schutz");
    expect(progress.track).toBe("T");
    expect(pathLesson(progress).stages.T).toBeDefined();
    expect(pathLesson(progress).id).not.toBe("kb-schutz");
    const restored = parseProgress(JSON.stringify(progress));
    expect(restored.track).toBe("T");
    expect(restored.activeLessonId).toBe(lessonsFor("T")[0]!.id);
    restored.track = "ABU";
    expect(pathLesson(restored).stages.ABU).toBeDefined();
    expect(visitLesson(progress, "unknown")).toBeUndefined();
    expect(progress.activeLessonId).toBe("kb-schutz");
  });
  it("keeps each experiment bound to its own slot", () => {
    const defaults = freshProgress().experiments;
    expect(parseProgress("{}").experiments).toEqual(defaults);
    expect(parseProgress('{"experiments":[{}]}').experiments).toEqual(defaults);
    const restored = parseProgress(
      JSON.stringify({
        experiments: [
          { id: "kb", status: "done" },
          { id: "bad" },
          { id: "bw" },
        ],
      }),
    );
    expect(restored.experiments.map((entry) => entry.id)).toEqual(
      EXPERIMENT_SLOTS.map((slot) => slot.id),
    );
    expect(
      restored.experiments.find((entry) => entry.id === "kb")?.status,
    ).toBe("done");
    expect(
      restored.experiments.find((entry) => entry.id === "bw")?.status,
    ).toBe("planned");
  });
  it("keeps the order of a Werkstatt entry inside its list", () => {
    expect(moveEntry([0, 1, 2], 0, -1)).toEqual([0, 1, 2]);
    expect(moveEntry([0, 1, 2], 2, 1)).toEqual([0, 1, 2]);
    expect(moveEntry([0, 1, 2], 0, 1)).toEqual([1, 0, 2]);
    expect(moveEntry([0, 1, 2], 2, -1)).toEqual([0, 2, 1]);
  });
});

describe("Deutsche Zahlen und gezielte Hinweise", () => {
  const task = (answer: number): ExerciseTask => ({
    prompt: "Eine Aufgabe mit Zahlen.",
    answer,
    unit: "m",
    digits: 2,
    solutionHtml: "Ein Rechenweg.",
  });
  it("formats numbers the way a German physics lesson writes them", () => {
    expect(fmt(-0.0001)).toBe("0");
    expect(fmt(1234.5)).toBe("1.234,5");
    expect(fmt(9.81)).toBe("9,81");
    expect(fmt(-3)).toBe("−3");
    expect(fmt(2.5, 0)).toBe("3");
  });
  it("names the typical slips: unit factor, time factor, sign and swapped division", () => {
    expect(wrongAnswerHint(checkAnswer(task(2), "2000"), task(2))).toContain(
      "Faktor 1000",
    );
    expect(wrongAnswerHint(checkAnswer(task(2), "200"), task(2))).toContain(
      "Faktor 100",
    );
    expect(wrongAnswerHint(checkAnswer(task(60), "3600"), task(60))).toContain(
      "Zeitfaktor",
    );
    expect(
      wrongAnswerHint(checkAnswer(task(-0.24), "0,24"), task(-0.24)),
    ).toContain("Vorzeichen");
    expect(wrongAnswerHint(checkAnswer(task(4), "0,25"), task(4))).toContain(
      "falschen Wert geteilt",
    );
    expect(wrongAnswerHint(checkAnswer(task(2), "2"), task(2))).toBe("");
    expect(wrongAnswerHint(checkAnswer(task(2), ""), task(2))).toBe("");
  });
});
