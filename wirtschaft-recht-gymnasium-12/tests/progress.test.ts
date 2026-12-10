// @vitest-environment jsdom
import { beforeEach, expect, it } from "vitest";
import { findLesson } from "../src/curriculum";
import { createAttempt, revealAttempt, submitAttempt } from "../src/exercises/attempt";
import { fmt } from "../src/format";
import { LABS } from "../src/labs";
import {
  completion,
  freshProgress,
  goalKey,
  isComplete,
  keyOf,
  loadProgress,
  parseProgress,
  saveProgress,
  STORAGE_KEY,
} from "../src/storage/progress";

beforeEach(() => localStorage.clear());

it("stores the selected track and both writing drafts locally and validates them on reload", () => {
  const progress = freshProgress();
  progress.track = "eA";
  progress.active = "kapitalwert";
  progress.drafts[keyOf("kapitalwert", 1)] =
    "Die früheren Rückflüsse haben einen höheren heutigen Wert.";
  progress.drafts[keyOf("kapitalwert", 2)] =
    "Eine höhere Renditeanforderung senkt den heutigen Wert späterer Rückflüsse.";
  expect(saveProgress(progress)).toBe(true);
  expect(loadProgress()).toEqual({ persistent: true, progress });
  expect(localStorage.getItem(STORAGE_KEY)).toContain("kapitalwert");
  expect(parseProgress("{")).toEqual(freshProgress());
  expect(parseProgress('{"track":"other","quiz":["unknown"],"assessed":["kapitalwert:1"]}')).toEqual(
    freshProgress(),
  );
});

it("keeps a completed advanced lesson outside the foundational total", () => {
  const p = freshProgress();
  const id = "leverage";
  p.quiz = p.workshop = p.casework = [id];
  p.goals = LABS.leverage.goals.map((goal) => goalKey(id, goal.id));
  for (const level of [1, 2] as const) {
    const key = keyOf(id, level);
    p.assessed.push(key);
    p.drafts[key] = "Der Fremdkapitalhebel verändert die Eigenkapitalrendite.";
  }
  expect(isComplete(p, id)).toBe(true);
  expect(completion(p, "gA")).toMatchObject({ done: 0, total: 19 });
  expect(completion(p, "eA")).toMatchObject({ done: 1, total: 32 });
});

it("does not award solved credit for a reveal or a duplicate submission", () => {
  const p = freshProgress();
  const lesson = findLesson("break-even")!;
  const shown = createAttempt(p, lesson, 2);
  revealAttempt(p, shown);
  expect(p.solved[shown.key]).toBeUndefined();
  expect(p.serial[shown.key]).toBe(1);
  const next = createAttempt(p, lesson, 2);
  const values = next.task.fields.map((field) => fmt(field.answer));
  expect(submitAttempt(p, next, values)).toBe(true);
  expect(submitAttempt(p, next, values)).toBe(false);
  expect(p.solved[next.key]).toBe(1);
  expect(p.solved[keyOf(lesson.id, 1)]).toBeUndefined();
});
