import { expect, it } from "vitest";
import { findLesson, PATHS } from "../src/curriculum";
import { createAttempt, revealAttempt, skipAttempt, submitAttempt } from "../src/exercises/attempt";
import { goalsOf } from "../src/labs/registry";
import {
  completion,
  freshProgress,
  goalKey,
  isComplete,
  keyOf,
  parseProgress,
  STORAGE_KEY,
} from "../src/storage/progress";

const price = findLesson("steuern-umverteilung")!;

it("completes model goals, reasoned work and independent calculations on both levels", () => {
  const p = freshProgress();
  const id = price.id;
  p.quiz = p.workshop = p.casework = [id];
  p.goals = goalsOf(price).map((g) => goalKey(id, g.id));
  for (const level of [1, 2] as const) {
    const key = keyOf(id, level);
    p.assessed.push(key);
    p.drafts[key] = "Der Grenzsteuersatz gilt nur für den nächsten Euro.";
    expect(isComplete(p, id)).toBe(false);
    for (let i = 0; i < 3; i++) {
      const attempt = createAttempt(p, price, level);
      const answers = attempt.task.fields.map((field) => field.answer.toFixed(2));
      expect(submitAttempt(p, attempt, answers)).toBe(true);
      expect(submitAttempt(p, attempt, answers)).toBe(false);
    }
    expect(p.solved[key]).toBe(3);
  }
  expect(isComplete(p, id)).toBe(true);
  expect(isComplete(parseProgress(JSON.stringify(p)), id)).toBe(true);
});

it("consumes revealed and skipped tasks without counting them as solved", () => {
  const p = freshProgress();
  const attempt = createAttempt(p, price, 1);
  revealAttempt(p, attempt);
  skipAttempt(p, attempt);
  expect(p.serial[attempt.key]).toBe(1);
  expect(p.solved[attempt.key]).toBeUndefined();
  expect(createAttempt(p, price, 1).task).not.toEqual(attempt.task);
  expect(STORAGE_KEY).toBe("wr_gy11_academy_progress_v1");
});

it("keeps the chosen Fachlehrplan and counts progress along that path only", () => {
  const p = freshProgress();
  expect(p.track).toBe("WWG");
  p.track = "andere";
  expect(parseProgress(JSON.stringify(p)).track).toBe("andere");
  expect(parseProgress(JSON.stringify({ ...p, track: "NTG" })).track).toBe("WWG");
  expect(completion(p).total).toBe(PATHS.andere.length);
  expect(completion(p, "WWG").total).toBe(PATHS.WWG.length);
  // A shared lesson counts on both paths; a WWG-only lesson only on the WWG path.
  const shared = findLesson("preisfunktionen")!;
  p.quiz = p.workshop = p.casework = [shared.id];
  p.goals = goalsOf(shared).map((g) => goalKey(shared.id, g.id));
  for (const level of [1, 2] as const) {
    const key = keyOf(shared.id, level);
    p.assessed.push(key);
    p.drafts[key] = "Beim Gleichgewichtspreis wird der Markt geräumt.";
    p.solved[key] = 3;
  }
  expect(isComplete(p, shared.id)).toBe(true);
  expect(completion(p, "WWG").done).toBe(1);
  expect(completion(p, "andere").done).toBe(1);
  const only = findLesson("gefangenendilemma")!;
  expect(only.tracks).toEqual(["WWG"]);
  expect(PATHS.andere.some((lesson) => lesson.id === only.id)).toBe(false);
});
