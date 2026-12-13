import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
  createAttempt,
  revealSolution,
  submitAnswer,
} from "../src/exercises/attempt";
import { checkAnswer } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import {
  applyScenario,
  initialModelState,
  MODEL_SCENARIOS,
  modelReady,
  modelValues,
  PARAMS,
  recordExploration,
  setModelValue,
} from "../src/models";
import { LABS, atwood, flight } from "../src/models/labs";
import {
  completion,
  freshProgress,
  isComplete,
  parseProgress,
  writingKey,
} from "../src/storage/progress";
import { renderModelOutput } from "../src/ui/models";

describe("Interactive models", () => {
  it.each(LESSONS.filter((l) => l.model && LABS[l.model]))(
    "$id renders each control setting and both comparison goals are reachable",
    (lesson) => {
      const kind = lesson.model!;
      const [param] = PARAMS[kind];
      const start = initialModelState();
      let seen: string[] = [];
      for (const scenario of MODEL_SCENARIOS[kind]) {
        expect(modelReady(kind, seen)).toBe(false);
        expect(
          modelValues(kind, applyScenario(kind, start, scenario.id)),
        ).toEqual(scenario.values);
        seen = recordExploration(kind, seen, scenario.id);
      }
      expect(modelReady(kind, seen)).toBe(true);
      expect(setModelValue(kind, start, "x", param.max + param.step)).toEqual(
        start,
      );
      expect(
        setModelValue(kind, start, "x", param.min + param.step / 2),
      ).toEqual(start);
      const count = Math.round((param.max - param.min) / param.step);
      for (let step = 0; step <= count; step++) {
        const value = Number((param.min + param.step * step).toFixed(8));
        const state = setModelValue(kind, start, "x", value);
        expect(state.values.x).toBe(value);
        const output = renderModelOutput(kind, modelValues(kind, state));
        expect(output).toContain('role="img"');
        expect(output).not.toMatch(/NaN|Infinity|undefined/);
      }
    },
  );

  it("has physical witnesses at known values", () => {
    expect(atwood(0.3, 0.3).acceleration).toBe(0);
    expect(atwood(0.3, 0.3).tension).toBeCloseTo(2.943);
    expect(atwood(0.3, 0.5).acceleration).toBeCloseTo(2.4525);
    expect(atwood(0.5, 0.3).tension).toBeCloseTo(atwood(0.3, 0.5).tension);
    const shot = flight(12, 30);
    expect(shot.duration).toBeCloseTo(1.2232);
    expect(shot.range).toBeCloseTo(12.71);
    expect(shot.range).toBeCloseTo(flight(12, 60).range);
    expect(flight(12, 45).range).toBeGreaterThan(shot.range);
    expect(LABS["in-fluss"].readouts(0.5)[0][1]).toBeCloseTo(-0.2);
    expect(LABS["in-fluss"].readouts(1.5)[0][1]).toBe(0);
    expect(LABS["sw-interferenz"].readouts(0.2)[0][1]).toBeCloseTo(0);
    expect(LABS["sw-interferenz"].readouts(0.4)[0][1]).toBeCloseTo(4);
  });
});
describe("Exercises", () => {
  it.each(
    LESSONS.filter((lesson) => lesson.calculation && LABS[lesson.calculation]),
  )("$id generates and checks both levels over 80 seeds", ({ calculation }) => {
    const prompts = [new Set<string>(), new Set<string>()];
    for (let seed = 1; seed <= 80; seed++) {
      const guided = makeExercise(calculation!, createRng(seed), 1);
      const transfer = makeExercise(calculation!, createRng(seed), 2);
      expect(guided.prompt).not.toEqual(transfer.prompt);
      expect(guided.formulaHint?.length).toBeGreaterThan(4);
      expect(transfer.formulaHint).toBeUndefined();
      for (const [i, task] of [guided, transfer].entries()) {
        prompts[i].add(task.prompt);
        expect(Number.isFinite(task.answer)).toBe(true);
        const rounded = task.answer.toFixed(3);
        expect(checkAnswer(task, rounded).status).toBe("correct");
        expect(checkAnswer(task, rounded.replace(".", ",")).status).toBe(
          "correct",
        );
        expect(
          checkAnswer(
            task,
            `${task.answer + 10 * Math.max(1, Math.abs(task.answer))}`,
          ).status,
        ).toBe("wrong");
        expect(`${task.prompt} ${task.solutionHtml}`).not.toMatch(
          /NaN|Infinity|undefined|[= (]-\d/,
        );
      }
    }
    expect(prompts[0].size).toBeGreaterThanOrEqual(6);
    expect(prompts[1].size).toBeGreaterThanOrEqual(6);
  });

  it("persists two independent exercise counts and skips assisted results", () => {
    const lesson = LESSONS[0];
    const id = lesson.id;
    const progress = freshProgress();
    progress.quizDone.push(id);
    progress.workshopDone.push(id);
    progress.writingDone.push(writingKey(id, 1), writingKey(id, 2));
    progress.drafts[writingKey(id, 1)] = "Hier steht meine überprüfte Lösung.";
    progress.drafts[writingKey(id, 2)] =
      "Auch für Level 2 gibt es eine Lösung.";
    progress.explored[id] = MODEL_SCENARIOS[lesson.model!].map((s) => s.id);
    const assisted = createAttempt(progress, lesson, 2);
    revealSolution(progress, assisted);
    expect(
      submitAnswer(progress, assisted, assisted.task.answer.toFixed(3)),
    ).toBeNull();
    for (let n = 0; n < 3; n++) {
      const attempt = createAttempt(progress, lesson, 1);
      expect(
        submitAnswer(progress, attempt, attempt.task.answer.toFixed(3))?.status,
      ).toBe("correct");
    }
    const restored = parseProgress(JSON.stringify(progress));
    expect(isComplete(restored, id, 1)).toBe(true);
    expect(isComplete(restored, id, 2)).toBe(false);
    expect(completion(restored).completed).toBe(1);
    restored.level = 2;
    expect(completion(restored).completed).toBe(0);
    expect(restored.exerciseSerial[writingKey(id, 2)]).toBe(1);
    expect(restored.calculationDone[writingKey(id, 2)]).toBeUndefined();
  });
});
