import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
  createAttempt,
  revealSolution,
  skipAttempt,
  submitAnswer,
} from "../src/exercises/attempt";
import { checkAnswer, wrongAnswerHint } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import type { ModelKind } from "../src/model/types";
import {
  applyScenario,
  braking,
  collectorCurrent,
  collision,
  diodeCurrent,
  fallTime,
  G,
  induction,
  initialModelState,
  LABS,
  modelReady,
  modelValues,
  motion,
  recordExploration,
  remaining,
  setModelValue,
  throwing,
  transformer,
  type Values,
} from "../src/models";
import { freshProgress } from "../src/storage/progress";
import { renderModelOutput } from "../src/ui/models";

describe("model labs", () => {
  for (const kind of Object.keys(LABS) as ModelKind[]) {
    it(`renders finite ${kind} outputs over its controls and reaches each comparison`, () => {
      const lab = LABS[kind];
      const initial = initialModelState();
      let seen: string[] = [];
      expect(modelReady(kind, seen)).toBe(false);
      const baseline = renderModelOutput(kind, modelValues(kind, initial));
      const comparisons = new Set<string>();
      for (const preset of lab.scenarios) {
        const state = applyScenario(kind, initial, preset.id);
        const snapshot = renderModelOutput(kind, modelValues(kind, state));
        expect(snapshot).not.toMatch(/NaN|undefined|Infinity/);
        comparisons.add(snapshot);
        seen = recordExploration(kind, seen, preset.id);
      }
      expect(comparisons.size).toBe(lab.scenarios.length);
      expect([...comparisons].some((html) => html !== baseline)).toBe(true);
      expect(modelReady(kind, seen)).toBe(true);
      const grid = lab.controls.reduce<Values[]>(
        (settings, control) => {
          const { min, max, step, key, options } = control;
          const values = options
            ? options.map((_, i) => i)
            : Array.from(
                { length: 5 },
                (_, i) => min + step * Math.round((i * (max - min)) / step / 4),
              );
          return settings.flatMap((entry) =>
            values.map((value) => ({ ...entry, [key]: value })),
          );
        },
        [{}],
      );
      for (const row of grid) {
        let state = initial;
        for (const [key, value] of Object.entries(row))
          state = setModelValue(kind, state, key, value);
        expect(renderModelOutput(kind, modelValues(kind, state))).not.toMatch(
          /NaN|undefined|Infinity/,
        );
      }
    });
  }

  it("preserves momentum and accounts for energy over both collision limits", () => {
    for (const m1 of [1, 2, 5]) {
      for (const m2 of [1, 3, 4]) {
        const elastic = collision(m1, m2, 3, -2, true);
        const coupled = collision(m1, m2, 3, -2, false);
        expect(elastic.after).toBeCloseTo(elastic.p);
        expect(elastic.eAfter).toBeCloseTo(elastic.e);
        expect(coupled.after).toBeCloseTo(coupled.p);
        expect(coupled.eAfter).toBeLessThan(coupled.e);
        expect(coupled.u1).toBe(coupled.u2);
      }
    }
    expect(collision(2, 1, 3, 0, false)).toMatchObject({
      p: 6,
      after: 6,
      u1: 2,
      e: 9,
      eAfter: 6,
    });
  });

  it("matches the kinematics, energy and electronics examples", () => {
    expect(throwing(2, fallTime(1)).y).toBeCloseTo(1);
    expect(throwing(4, fallTime(1)).x).toBeCloseTo(
      2 * throwing(2, fallTime(1)).x,
    );
    expect(motion(0, G, 1).x).toBeCloseTo(4 * motion(0, G, 0.5).x);
    expect(braking(20, 1, 5)).toEqual({
      reactionDistance: 20,
      brakingDistance: 40,
    });
    expect(transformer(12, 600, 200, 0.9)).toEqual({ u2: 4, i1: 0.3 });
    expect(induction(200, 1, 0)).toBe(-induction(200, 1, 1));
    expect(induction(200, 0, 1)).toBe(-0);
    expect(diodeCurrent(0.7)).toBeCloseTo(14.91, 1);
    expect(Math.abs(diodeCurrent(-0.4))).toBeLessThan(0.02);
    expect(collectorCurrent(0.2, 8)).toBe(8);
    expect(remaining(160, 4, 12)).toBe(20);
  });
});

describe("independent calculations", () => {
  for (const lesson of LESSONS.filter((entry) => entry.calculation)) {
    it(`checks 80 generated tasks per level for ${lesson.id}`, () => {
      for (let seed = 1; seed <= 80; seed++) {
        const first = makeExercise(lesson.calculation!, createRng(seed), 1);
        const second = makeExercise(lesson.calculation!, createRng(seed), 2);
        expect(first.prompt).not.toBe(second.prompt);
        for (const task of [first, second]) {
          expect(Number.isFinite(task.answer)).toBe(true);
          expect(task.answer).toBeGreaterThan(0);
          expect(task.prompt + task.solutionHtml).not.toMatch(/\d\.\d| -\d/);
          expect(checkAnswer(task, fmt(task.answer, task.digits)).status).toBe(
            "correct",
          );
          expect(
            checkAnswer(task, task.answer.toFixed(task.digits)).status,
          ).toBe("correct");
          expect(checkAnswer(task, "kein Zahlenwert").status).toBe("invalid");
          const wrong = checkAnswer(task, String(task.answer * 10));
          expect(wrong.status).toBe("wrong");
          expect(wrongAnswerHint(wrong, task)).not.toHaveLength(0);
        }
      }
    });
  }

  it("advances each attempt once and excludes prematurely revealed solutions", () => {
    const lesson = LESSONS.find(({ id }) => id === "transformator")!;
    const progress = freshProgress();
    const revealed = createAttempt(progress, lesson, 2);
    revealSolution(progress, revealed);
    expect(progress.exerciseSerial[revealed.key]).toBe(1);
    expect(
      submitAnswer(progress, revealed, fmt(revealed.task.answer, 3)),
    ).toBeNull();
    expect(progress.calculationDone[revealed.key]).toBeUndefined();
    const next = createAttempt(progress, lesson, 2);
    expect(submitAnswer(progress, next, fmt(next.task.answer, 3))?.status).toBe(
      "correct",
    );
    skipAttempt(progress, next);
    expect(progress.exerciseSerial[next.key]).toBe(2);
    expect(progress.calculationDone[next.key]).toBe(1);
    expect(progress.calculationDone["transformator:1"]).toBeUndefined();
  });
});
