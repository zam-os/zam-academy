import { describe, expect, it } from "vitest";
import { ALL_LESSONS, STAGES } from "../src/curriculum";
import { quizOrder } from "../src/exercises/quiz-order";
import {
  isLessonComplete,
  isStageComplete,
  isTransferDone,
  loadLearnerProgress,
  overallStats,
  stageStats,
} from "../src/storage/progress";

describe("Lektionsabschluss", () => {
  it("requires the quick check, all lab goals and three correct tasks on each level", () => {
    const progress = loadLearnerProgress();
    const [lesson] = ALL_LESSONS;
    const { id, requiredCorrect } = lesson;
    progress.solved[id] = { 1: requiredCorrect, 2: requiredCorrect };
    expect(isLessonComplete(progress, lesson)).toBe(false);

    progress.quizDone.push(id);
    progress.labGoals[id] = lesson.lab.goals.slice(1).map((goal) => goal.id);
    expect(isLessonComplete(progress, lesson)).toBe(false);
    progress.labGoals[id].push(lesson.lab.goals[0].id);

    for (const level of [1, 2] as const) {
      progress.solved[id][level]--;
      expect(isLessonComplete(progress, lesson)).toBe(false);
      expect(isTransferDone(progress, lesson)).toBe(false);
      progress.solved[id][level]++;
    }
    expect(isLessonComplete(progress, lesson)).toBe(true);
    expect(isTransferDone(progress, lesson)).toBe(true);
  });

  it("counts completed lessons and stages across the shared path", () => {
    const progress = loadLearnerProgress();
    const stage = STAGES[0];
    const complete = (lesson: (typeof ALL_LESSONS)[number]) => {
      progress.quizDone.push(lesson.id);
      progress.labGoals[lesson.id] = lesson.lab.goals.map((goal) => goal.id);
      progress.solved[lesson.id] = {
        1: lesson.requiredCorrect,
        2: lesson.requiredCorrect,
      };
    };
    expect(overallStats(progress, STAGES)).toMatchObject({
      completed: 0,
      total: 22,
      completedStages: 0,
      totalStages: 5,
      percent: 0,
    });
    complete(stage.lessons[0]);
    expect(stageStats(progress, stage)).toEqual({
      completed: 1,
      total: 4,
      percent: 25,
    });
    expect(isStageComplete(progress, stage)).toBe(false);
    stage.lessons.slice(1).forEach(complete);
    expect(isStageComplete(progress, stage)).toBe(true);
    expect(overallStats(progress, STAGES)).toMatchObject({
      completed: 4,
      total: 22,
      completedStages: 1,
      totalStages: 5,
      percent: 18,
    });
  });
});

describe("Schnellcheck", () => {
  it("shuffles reproducibly and shows the right answer in every position", () => {
    const rightPositions = Array(3).fill(0);
    for (const lesson of ALL_LESSONS) {
      const shown = quizOrder(lesson);
      expect([...shown].sort((a, b) => a - b)).toEqual([0, 1, 2]);
      expect(quizOrder(lesson)).toEqual(shown);
      rightPositions[shown.indexOf(lesson.quiz.correctIndex)]++;
    }
    expect(rightPositions.every((count) => count >= 3)).toBe(true);
  });
});
