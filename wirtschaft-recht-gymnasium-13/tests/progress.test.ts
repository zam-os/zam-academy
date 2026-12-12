// @vitest-environment jsdom
import { beforeEach, expect, it } from "vitest";
import { findLesson } from "../src/curriculum";
import { createAttempt, revealAttempt, skipAttempt, submitAttempt } from "../src/exercises/attempt";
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
  progress.active = "unmoeglichkeit";
  progress.drafts[keyOf("unmoeglichkeit", 1)] =
    "Bei Unmöglichkeit entfallen Leistung und Gegenleistung.";
  progress.drafts[keyOf("unmoeglichkeit", 2)] =
    "Schadensersatz statt der Leistung verlangt Vertretenmüssen.";
  expect(saveProgress(progress)).toBe(true);
  expect(loadProgress()).toEqual({ persistent: true, progress });
  expect(localStorage.getItem(STORAGE_KEY)).toContain("unmoeglichkeit");
  expect(parseProgress("{")).toEqual(freshProgress());
  expect(parseProgress('{"track":"other","quiz":["unknown"],"assessed":["kapitalwert:1"]}')).toEqual(
    freshProgress(),
  );
});

it("keeps a completed advanced lesson outside the foundational total", () => {
  const p = freshProgress();
  const id = "spieltheorie";
  p.quiz = p.workshop = p.casework = [id];
  p.goals = LABS.zollspiel.goals.map((goal) => goalKey(id, goal.id));
  for (const level of [1, 2] as const) {
    const key = keyOf(id, level);
    p.assessed.push(key);
    p.drafts[key] = "Im Gefangenendilemma ist Zoll für beide dominant.";
  }
  expect(isComplete(p, id)).toBe(true);
  expect(completion(p, "gA")).toMatchObject({ done: 0, total: 22 });
  expect(completion(p, "eA")).toMatchObject({ done: 1, total: 34 });
});

it("does not award solved credit for a reveal or a duplicate submission", () => {
  const p = freshProgress();
  const lesson = findLesson("gewaehrleistung")!;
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

it("requires three solved calculation tasks on each level", () => {
  const p = freshProgress();
  const id = "gewaehrleistung";
  p.quiz = p.workshop = p.casework = [id];
  p.goals = LABS.gewaehrleistung.goals.map((goal) => goalKey(id, goal.id));
  for (const level of [1, 2] as const) {
    const key = keyOf(id, level);
    p.assessed.push(key);
    p.drafts[key] = "Nach gescheiterter Nacherfüllung sind Rücktritt und Minderung möglich.";
    p.solved[key] = 3;
  }
  expect(isComplete(p, id)).toBe(true);
  for (const level of [1, 2] as const) {
    const key = keyOf(id, level);
    p.solved[key] = 2;
    expect(isComplete(p, id)).toBe(false);
    p.solved[key] = 3;
  }
});

it("caps imported draft, solved and serial values and discards unknown keys", () => {
  const key = keyOf("gewaehrleistung", 1);
  const p = parseProgress(
    JSON.stringify({
      drafts: { [key]: "x".repeat(9000), unknown: "not a lesson" },
      solved: { [key]: 5, unknown: 2 },
      serial: { [key]: 9_000_000, unknown: 2 },
    }),
  );
  expect(p.drafts).toEqual({ [key]: "x".repeat(8000) });
  expect(p.solved).toEqual({ [key]: 3 });
  expect(p.serial).toEqual({ [key]: 1_000_000 });
});

it("uses the consumed attempt serial after reload and advances a skip once", () => {
  const p = freshProgress();
  const lesson = findLesson("gewaehrleistung")!;
  const first = createAttempt(p, lesson, 2);
  revealAttempt(p, first);
  saveProgress(p);
  const recovered = loadProgress().progress;
  expect(recovered.serial[first.key]).toBe(1);
  const next = createAttempt(recovered, lesson, 2);
  expect(next.task.prompt).not.toBe(first.task.prompt);
  skipAttempt(recovered, next);
  skipAttempt(recovered, next);
  expect(recovered.serial[next.key]).toBe(2);
  expect(recovered.solved[next.key]).toBeUndefined();
  expect(createAttempt(recovered, lesson, 2).task.prompt).not.toBe(next.task.prompt);
});
