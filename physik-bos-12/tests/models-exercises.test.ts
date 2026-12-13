import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkAnswer, parseNumberCandidates } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import type { CalculationKind, Level, ModelKind } from "../src/model/types";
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
import {
  hasMotion,
  ILLUSTRATED_LESSONS,
  renderFigure,
  renderIllustration,
} from "../src/ui/figures";
import { renderModel, renderModelOutput } from "../src/ui/models";

const KINDS = Object.keys(PARAMS) as ModelKind[];
const CALCULATIONS = [
  ...new Set(
    LESSONS.filter((lesson) => lesson.calculation).map(
      (lesson) => lesson.calculation!,
    ),
  ),
] as CalculationKind[];
/** Both ends of a slider and its middle: the settings a drawing has to survive. */
function gridOf(kind: ModelKind, points = 3): number[][] {
  return PARAMS[kind].map((param) => {
    const steps = Math.round((param.max - param.min) / param.step);
    return [
      ...new Set(
        Array.from({ length: points }, (_, index) =>
          Math.round((steps * index) / (points - 1)),
        ),
      ),
    ].map((step) => Number((param.min + step * param.step).toFixed(6)));
  });
}
function settingsOf(kind: ModelKind): Array<Record<string, number>> {
  const params = PARAMS[kind],
    grid = gridOf(kind);
  return grid.reduce<Array<Record<string, number>>>(
    (all, values, index) =>
      all.flatMap((setting) =>
        values.map((value) => ({ ...setting, [params[index]!.key]: value })),
      ),
    [{}],
  );
}

describe("Modelllabor", () => {
  it("gives every model sliders and at least two distinct comparisons on their grid", () => {
    for (const kind of KINDS) {
      const params = PARAMS[kind],
        scenarios = MODEL_SCENARIOS[kind];
      expect(params.length, kind).toBeGreaterThanOrEqual(1);
      expect(params.length, kind).toBeLessThanOrEqual(5);
      expect(scenarios.length, kind).toBeGreaterThanOrEqual(2);
      expect(new Set(scenarios.map((scenario) => scenario.id)).size, kind).toBe(
        scenarios.length,
      );
      const states = scenarios.map((scenario) =>
        JSON.stringify(
          Object.entries(scenario.values).sort(([a], [b]) =>
            a.localeCompare(b),
          ),
        ),
      );
      expect(new Set(states).size, kind).toBe(scenarios.length);
      for (const param of params) {
        expect(param.max, `${kind} ${param.key}`).toBeGreaterThan(param.min);
        expect(param.step, `${kind} ${param.key}`).toBeGreaterThan(0);
        expect(param.label.length, `${kind} ${param.key}`).toBeGreaterThan(2);
        expect(
          Math.abs(
            (param.max - param.min) / param.step -
              Math.round((param.max - param.min) / param.step),
          ),
          `${kind} ${param.key}`,
        ).toBeLessThan(1e-6);
        if (param.options)
          expect(param.options.length, `${kind} ${param.key}`).toBe(
            Math.round((param.max - param.min) / param.step) + 1,
          );
      }
      for (const scenario of scenarios) {
        expect(scenario.label.length, `${kind} ${scenario.id}`).toBeGreaterThan(
          3,
        );
        expect(Object.keys(scenario.values).sort(), kind).toEqual(
          params.map((param) => param.key).sort(),
        );
        for (const param of params) {
          const value = scenario.values[param.key]!;
          expect(
            value,
            `${kind} ${scenario.id} ${param.key}`,
          ).toBeGreaterThanOrEqual(param.min);
          expect(
            value,
            `${kind} ${scenario.id} ${param.key}`,
          ).toBeLessThanOrEqual(param.max);
          const steps = (value - param.min) / param.step;
          expect(
            Math.abs(steps - Math.round(steps)),
            `${kind} ${scenario.id} ${param.key}`,
          ).toBeLessThan(1e-6);
        }
      }
    }
  });

  for (const kind of KINDS)
    it(`${kind}: records every comparison and is ready only after all of them`, () => {
      const lesson = LESSONS.find((entry) => entry.model === kind);
      expect(lesson, kind).toBeDefined();
      let seen: string[] = [];
      expect(modelReady(kind, seen)).toBe(false);
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const state = applyScenario(kind, initialModelState(), scenario.id);
        expect(state.selected).toBe(scenario.id);
        expect(modelValues(kind, state)).toEqual(scenario.values);
        // Ready only after the last comparison, so every step before it is open.
        expect(modelReady(kind, seen)).toBe(false);
        seen = recordExploration(kind, seen, scenario.id);
        const html = renderModel(lesson!, seen, state);
        expect(html, kind).not.toMatch(/NaN|Infinity|undefined/);
        expect(html).toContain('class="panel exploration"');
        expect(html).toContain(`data-scenario="${scenario.id}"`);
      }
      expect(modelReady(kind, seen)).toBe(true);
      // An unknown comparison is neither recorded nor applied.
      expect(recordExploration(kind, seen, "unknown")).toEqual(seen);
      expect(applyScenario(kind, initialModelState(), "unknown").selected).toBe(
        "",
      );
    });

  it("renders finite figures and readouts on a sampled grid of every model", () => {
    for (const kind of KINDS) {
      const lesson = LESSONS.find((entry) => entry.model === kind)!;
      for (const values of settingsOf(kind)) {
        const figure = renderFigure(kind, values),
          output = renderModelOutput(kind, values),
          lab = renderModel(lesson, [], { selected: "", values });
        for (const html of [figure, output, lab])
          expect(html, `${kind} ${JSON.stringify(values)}`).not.toMatch(
            /NaN|Infinity|undefined|>–</,
          );
      }
    }
  });

  it("keeps every slider on its grid and inside its range", () => {
    for (const kind of KINDS)
      for (const param of PARAMS[kind]) {
        const middle = Number(
          (
            param.min +
            Math.round((param.max - param.min) / param.step / 2) * param.step
          ).toFixed(6),
        );
        expect(
          setModelValue(kind, initialModelState(), param.key, middle).values[
            param.key
          ],
          `${kind} ${param.key}`,
        ).toBe(middle);
        expect(
          setModelValue(
            kind,
            initialModelState(),
            param.key,
            param.max + param.step,
          ).values[param.key],
          `${kind} ${param.key}`,
        ).toBeUndefined();
        expect(
          setModelValue(
            kind,
            initialModelState(),
            param.key,
            param.min - param.step,
          ).values[param.key],
          `${kind} ${param.key}`,
        ).toBeUndefined();
        expect(
          setModelValue(
            kind,
            initialModelState(),
            param.key,
            param.min + param.step / 2,
          ).values[param.key],
          `${kind} ${param.key}`,
        ).toBeUndefined();
        expect(
          setModelValue(kind, initialModelState(), param.key, Number.NaN)
            .values[param.key],
          `${kind} ${param.key}`,
        ).toBeUndefined();
        expect(
          setModelValue(kind, initialModelState(), "unknown", middle).values,
          kind,
        ).toEqual({});
      }
  });

  it("adds explanatory drawings to inertia and efficiency", () => {
    expect([...ILLUSTRATED_LESSONS].sort()).toEqual([
      "dy-traegheit",
      "en-effizienz",
    ]);
    for (const id of ILLUSTRATED_LESSONS) {
      const lesson = LESSONS.find((entry) => entry.id === id);
      expect(lesson, id).toBeDefined();
      expect(lesson!.model, id).toBeDefined();
      const html = renderIllustration(id);
      expect(html, id).toContain('role="img"');
      expect(html, id).not.toMatch(/NaN|Infinity|undefined/);
      expect(/aria-label="([^"]*)"/.exec(html)![1]!.length, id).toBeGreaterThan(
        60,
      );
    }
    expect(renderIllustration("unknown-lesson")).toBe("");
  });

  it("starts motion only on request and only where something moves", () => {
    for (const kind of KINDS) {
      const values = MODEL_SCENARIOS[kind]![0]!.values,
        still = renderFigure(kind, values),
        playing = renderFigure(kind, values, true);
      expect(still, kind).not.toContain("model-figure playing");
      if (hasMotion(kind, values)) {
        expect(still, kind).toContain('data-motion aria-pressed="false"');
        expect(playing, kind).toContain("model-figure playing");
        expect(playing, kind).toContain('data-motion aria-pressed="true"');
      } else {
        expect(still, kind).not.toContain("data-motion");
        expect(playing, kind).toBe(still);
      }
    }
  });
});

describe("Rechenaufgaben", () => {
  for (const kind of CALCULATIONS)
    for (const level of [1, 2] as Level[])
      it(`${kind} level ${level}: plausible tasks over 80 seeds`, () => {
        const prompts = new Set<string>();
        for (let seed = 1; seed <= 80; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          prompts.add(task.prompt);
          expect(Number.isFinite(task.answer), kind).toBe(true);

          expect(task.prompt.length, kind).toBeGreaterThan(25);
          if (level === 1)
            expect(task.formulaHint?.length, kind).toBeGreaterThan(3);
          expect(task.solutionHtml.length, kind).toBeGreaterThan(15);
          expect(task.unit.length, kind).toBeGreaterThan(0);
          expect(task.digits, kind).toBeGreaterThanOrEqual(0);
          expect(task.digits, kind).toBeLessThanOrEqual(3);
          const rounded = task.answer.toFixed(task.digits);
          expect(
            checkAnswer(task, rounded.replace(".", ",")).status,
            `${kind} ${rounded}`,
          ).toBe("correct");
          expect(checkAnswer(task, rounded).status, kind).toBe("correct");
          expect(
            checkAnswer(
              task,
              String(task.answer + Math.max(1, Math.abs(task.answer)) * 10),
            ).status,
            kind,
          ).toBe("wrong");
          expect(checkAnswer(task, "").status, kind).toBe("invalid");
          // German learner text: no decimal points, real minus, "·" for products.
          const text = `${task.prompt} ${task.solutionHtml} ${task.formulaHint ?? ""}`;
          for (const match of text.matchAll(/\d[\d.,]*/g)) {
            const number = match[0].replace(/[.,]$/, "");
            if (number.includes("."))
              expect(number, text).toMatch(/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/);
          }
          expect(text, kind).not.toMatch(/\d\s*\*\s*\d/);
          expect(text, kind).not.toMatch(/[= (]-\d/);
          expect(text, kind).not.toMatch(/NaN|undefined|Infinity/);
        }
        expect(prompts.size, kind).toBeGreaterThanOrEqual(4);
      });

  it("changes the task with the level", () => {
    for (const kind of CALCULATIONS)
      for (let seed = 1; seed <= 80; seed++) {
        const one = makeExercise(kind, createRng(seed), 1),
          two = makeExercise(kind, createRng(seed), 2);
        expect(one.prompt, kind).not.toBe(two.prompt);
        expect(one.formulaHint, kind).not.toBe(two.formulaHint);
      }
  });

  it("reads the numbers a learner types", () => {
    expect(parseNumberCandidates("1.234,5 V")).toEqual([1234.5]);
    expect(parseNumberCandidates("−3")).toEqual([-3]);
    expect(parseNumberCandidates("-3,2")).toEqual([-3.2]);
    expect(parseNumberCandidates("1 500")).toEqual([1500]);
    expect(parseNumberCandidates("1.500")).toEqual([1.5, 1500]);
    expect(parseNumberCandidates("")).toEqual([]);
    expect(parseNumberCandidates("keine Zahl")).toEqual([]);
  });
});
