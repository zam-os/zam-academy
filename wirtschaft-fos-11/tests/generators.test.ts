import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkExercise, numberMatches, parseNumbers, placesOf } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { fmt } from "../src/wirtschaft";
import { freshProgress, parseProgress } from "../src/storage/progress";
import { createAttempt, revealAttempt, skipAttempt, submitAttempt } from "../src/exercises/attempt";

const KINDS = [...new Set(LESSONS.flatMap((l) => (l.practice ? [l.practice] : [])))];

describe("answer checking", () => {
  it("accepts German and English notation and rejects a one-cent error", () => {
    for (const value of ["1.234,50 €", "1,234.50", "1234.50", "1 234,50"])
      expect(numberMatches(value, 1234.5)).toBe(true);
    expect(numberMatches("1.500", 1500)).toBe(true);
    expect(numberMatches("−12,50", -12.5)).toBe(true);
    expect(numberMatches("1234,51", 1234.5)).toBe(false);
    expect(numberMatches("-2", -2, 3)).toBe(true);
    for (const invalid of ["", "1,2,3", "NaN", "Infinity", "<script>", "12abc"])
      expect(parseNumbers(invalid)).toEqual([]);
  });
});

describe("generated tasks", () => {
  it("covers 23 exercise families", () => {
    expect(KINDS).toHaveLength(23);
  });
  it("creates solvable, cent-exact tasks across 80 seeds per level and family", () => {
    for (const kind of KINDS)
      for (const level of [1, 2] as const)
        for (let seed = 1; seed <= 80; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          expect(task.prompt.length, `${kind}/${level}/${seed}`).toBeGreaterThan(20);
          expect(task.hint.length).toBeGreaterThan(10);
          expect(task.fields.length).toBeGreaterThan(0);
          const values = task.fields.map((f) => fmt(f.answer, placesOf(f)).replace(/\s/g, ""));
          expect(checkExercise(task, values), `${kind}/${level}/${seed}`).toBe(true);
          // A one-unit error in the first field must be rejected.
          const wrong = [String(task.fields[0].answer + 1), ...values.slice(1)];
          expect(checkExercise(task, wrong)).toBe(false);
          expect(task.solution).toContain(task.hint);
          for (const f of task.fields) expect(Number.isFinite(f.answer)).toBe(true);
        }
  });
  it("shows every supplier's input data in the bezug level-2 prompt", () => {
    for (let seed = 1; seed <= 80; seed++) {
      const task = makeExercise("bezug", createRng(seed), 2);
      expect(task.prompt, `bezug/2/${seed}`).toMatch(
        /Lieferant B: \d+ Prozent Rabatt, \d+ Prozent Skonto, \d+,\d{2} Euro Bezugskosten/,
      );
    }
  });
  it("changes the task between the two levels", () => {
    for (const kind of KINDS) {
      const a = makeExercise(kind, createRng(7), 1);
      const b = makeExercise(kind, createRng(7), 2);
      const differs =
        a.prompt !== b.prompt ||
        a.fields.map((f) => f.label).join() !== b.fields.map((f) => f.label).join();
      expect(differs, `${kind} levels must differ`).toBe(true);
    }
  });
  it("never counts a shown answer or a repeated submit twice", () => {
    const p = freshProgress();
    const lesson = LESSONS.find((l) => l.practice === "bezug");
    if (!lesson) throw new Error("Anker der Rechenlektion fehlt");
    const a = createAttempt(p, lesson, 1);
    revealAttempt(p, a);
    expect(submitAttempt(p, a, a.task.fields.map((f) => String(f.answer)))).toBe(false);
    expect(p.solved[a.key] ?? 0).toBe(0);
    const recovered = parseProgress(JSON.stringify(p));
    expect(recovered.serial[a.key]).toBe(1);
    const next = createAttempt(recovered, lesson, 1);
    expect(next.task).not.toEqual(a.task);
    expect(submitAttempt(recovered, next, next.task.fields.map((f) => fmt(f.answer, placesOf(f)).replace(/\s/g, "")))).toBe(true);
    expect(submitAttempt(recovered, next, next.task.fields.map((f) => String(f.answer)))).toBe(false);
    expect(recovered.solved[next.key]).toBe(1);
    skipAttempt(recovered, next);
    expect(recovered.serial[next.key]).toBe(2);
  });
});
