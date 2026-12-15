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
import { LABS } from "../src/models/labs";
import {
  freshProgress,
  isComplete,
  parseProgress,
  writingKey,
} from "../src/storage/progress";
import { renderModelOutput } from "../src/ui/models";

describe("Interactive models", () => {
  it.each(LESSONS)(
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
      expect(MODEL_SCENARIOS[kind][0].values).not.toEqual(
        MODEL_SCENARIOS[kind][1].values,
      );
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
    expect(LABS["ef-beschleunigen"].readouts(200)[0][1]).toBeCloseTo(8.39, 2);
    expect(LABS["ef-filter"].readouts(200)[0][1]).toBeCloseTo(2.0, 3);
    expect(LABS["ef-lorentz"].readouts(5)[0][1]).toBeCloseTo(2.27, 2);
    expect(LABS["ef-lorentz"].readouts(5)[2][1]).toBeCloseTo(1.602, 2);
    expect(LABS["ef-beschleuniger"].readouts(4)[0][1]).toBeCloseTo(0.133, 2);
    expect(LABS["ef-ladung"].readouts(5)[0][1]).toBeCloseTo(8.011, 2);
    expect(LABS["ew-gekoppelt"].readouts(100)[0][1]).toBeCloseTo(1, 5);
    expect(LABS["ew-gekoppelt"].readouts(100)[1][1]).toBeCloseTo(90, 5);
    expect(LABS["qa-mehrdimensional"].readouts(1)[2][1]).toBe("dreifach entartet");
    expect(LABS["qa-mehrdimensional"].readouts(2)[2][1]).toContain("nur (1,1,2)");
    expect(LABS["kp-strahlenschutz"].readouts(10)[1][1]).toBeCloseTo(200, 5);
    expect(LABS["kp-streuung"].readouts(100)[1][1]).toBeCloseTo(12.33, 1);
    expect(LABS["kp-streuung"].readouts(100)[0][1]).toBeCloseTo(100.51, 1);
    expect(LABS["ew-anwendung"].readouts(4.4)[0][1]).toBeCloseTo(0.4027, 3);
    expect(LABS["ew-energie"].readouts(90)[0][1]).toBeCloseTo(0, 5);
    expect(LABS["ew-energie"].readouts(90)[1][1]).toBeCloseTo(10, 5);
    expect(LABS["ef-bucherer"].readouts(0.6)[0][1]).toBeCloseTo(1.25, 3);
    expect(LABS["ew-dipol-interferenz"].readouts(2)[0][1]).toBeCloseTo(0, 5);
    expect(LABS["ew-lichtwelle"].readouts(0)[0][1]).toBeCloseTo(1, 5);
    expect(LABS["qa-compton"].readouts(90)[0][1]).toBeCloseTo(2.426, 2);
    expect(LABS["qa-wasserstoff"].readouts(3)[0][1]).toBeCloseTo(656, 0);
    expect(LABS["qa-potenzialtopf"].readouts(1)[0][1]).toBeCloseTo(0.376, 3);
    expect(LABS["qa-roentgen"].readouts(50)[0][1]).toBeCloseTo(24.8, 1);
    expect(LABS["kp-abschirmung"].readouts(4)[0][1]).toBeCloseTo(0.5, 5);
    expect(LABS["kp-zerfallsgesetz"].readouts(8)[0][1]).toBeCloseTo(0.5, 5);
    expect(LABS["kp-kernreaktionen"].readouts(0.04)[0][1]).toBeCloseTo(37.26, 1);
  });
});
describe("Exercises", () => {
  it.each(LESSONS.filter((lesson) => lesson.calculation))(
    "$id generates and checks both levels over 80 seeds",
    ({ calculation }) => {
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
    },
  );

  it("uses the requested transfer unit in every Level 2 task", () => {
    const expected: Record<string, string> = {
      "ef-beschleunigen": "km/s",
      "ef-lorentz": "10⁶ m/s",
      "ef-filter": "kV/m",
      "ef-massenspektrometer": "u",
      "ef-bucherer": "MeV/c",
      "ef-beschleuniger": "GeV/c",
      "ew-schwingkreis": "mH",
      "ew-energie": "A",
      "ew-abstrahlung": "MHz",
      "ew-dipol-interferenz": "cm",
      "ew-gitter": "nm",
      "ew-spektren": "nm",
      "qa-doppelspalt": "pm",
      "qa-elektronenbeugung": "pm",
      "qa-fotoeffekt": "nm",
      "qa-compton": "pm",
      "qa-atomanregung": "eV",
      "qa-wasserstoff": "eV",
      "qa-potenzialtopf": "%",
      "qa-mehrelektronen": "eV",
      "qa-roentgen": "°",
      "kp-kernaufbau": "MeV",
      "kp-kernreaktionen": "10⁻³ u",
      "kp-zerfallsspektren": "pm",
      "kp-zerfallsgesetz": "Tage",
      "kp-abschirmung": "mm",
      "ef-ladung": "10¹¹ C/kg",
      "ew-anwendung": "cm",
      "kp-streuung": "fm",
      "kp-strahlenschutz": "mGy",
    };
    for (const lesson of LESSONS.filter((entry) => entry.calculation)) {
      const kind = lesson.calculation!;
      expect(expected[kind], kind).toBeDefined();
      const task = makeExercise(kind, createRng(7), 2);
      expect(task.unit, kind).toBe(expected[kind]);
      expect(task.solutionHtml.endsWith(` ${task.unit}.`), kind).toBe(true);
    }
  });

  it("defaults to the old curriculum plan and restores a stored plan", () => {
    const base = freshProgress();
    expect(base.plan).toBe("alt");
    expect(parseProgress(JSON.stringify({ ...base, plan: "neu" })).plan).toBe(
      "neu",
    );
    expect(parseProgress(JSON.stringify({ ...base, plan: "alt" })).plan).toBe(
      "alt",
    );
    expect(parseProgress(JSON.stringify({ ...base, plan: "unbekannt" })).plan).toBe(
      "alt",
    );
    expect(parseProgress(null).plan).toBe("alt");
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
    progress.explored[id] = MODEL_SCENARIOS[id].map((s) => s.id);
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
    expect(restored.exerciseSerial[writingKey(id, 2)]).toBe(1);
    expect(restored.calculationDone[writingKey(id, 2)]).toBeUndefined();
  });
});
