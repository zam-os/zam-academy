import { describe, expect, it } from "vitest";
import lessons from "../src/curriculum/lessons-en.json";
import { LESSONS } from "../src/curriculum";
import { SOURCES } from "../src/curriculum/sources";
import { checkAnswer } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng, type Rng } from "../src/exercises/rng";
import type {
  CalculationKind,
  Level,
  ModelKind,
  Lesson,
} from "../src/model/types";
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
  arbeit,
  energiebilanz,
  energieformen,
  leistung,
  looping,
  wirkungsgrad,
  xf,
} from "../src/models/en";
import { frameFigure } from "../src/ui/figure-kit";
import { renderModelOutput } from "../src/ui/models";
import { bodies, figures, illustrations } from "../src/ui/en";
import { renderIllustration } from "../src/ui/figures";
import { checkWorkshop, initialOrder } from "../src/workshop";

const MY_LESSONS = lessons as unknown as Lesson[];

/** A generator with fixed draws, so the expected answer can be calculated by hand. */
const fixedRng = (...values: number[]): Rng => {
  const queue = [...values];
  return { int: () => queue.shift()! };
};

/** Modelle und Rechenarten dieser Etappe. */
const KINDS: ModelKind[] = [
  "energieformen",
  "arbeit",
  "xf",
  "energiebilanz",
  "looping",
  "leistung",
  "wirkungsgrad",
];
const CALCS: CalculationKind[] = [
  "energieformen",
  "arbeit",
  "xf",
  "energiebilanz",
  "looping",
  "leistung",
  "wirkungsgrad",
];
const G_EARTH = 9.81;

/** Alle Textfelder einer Lektion, in denen kein Dezimalpunkt stehen darf. */
const lessonText = (lesson: Lesson): string =>
  [
    lesson.intro,
    ...lesson.paragraphs,
    lesson.takeaway,
    ...(lesson.formulas ?? []),
    lesson.quiz.question,
    lesson.quiz.answer,
    ...lesson.quiz.wrong,
    lesson.quiz.explanation,
    lesson.workshop.title,
    lesson.workshop.instruction,
    lesson.workshop.material ?? "",
    lesson.workshop.conclusion,
    ...lesson.workshop.categories,
    ...lesson.workshop.entries.flatMap((entry) => [entry.text, entry.feedback]),
    ...Object.values(lesson.tasks).flatMap((task) => [
      task.prompt,
      task.model,
      ...task.hints,
      ...task.criteria,
    ]),
  ].join(" | ");

describe("physical invariants and limiting cases of the models", () => {
  it("splits the mechanical energy into kinetic, potential and elastic share", () => {
    const e = energieformen(2, 4, 3, 60, 0.2);
    expect(e.eKin).toBeCloseTo(16);
    expect(e.ePot).toBeCloseTo(2 * G_EARTH * 3);
    expect(e.eSpann).toBeCloseTo(0.5 * 60 * 0.04);
    expect(e.eGesamt).toBeCloseTo(e.eKin + e.ePot + e.eSpann);
    // The kinetic energy grows with the square of the speed.
    expect(energieformen(2, 8, 3, 60, 0.2).eKin).toBeCloseTo(4 * e.eKin);
    // At rest there is no kinetic energy, on the ground no potential energy.
    expect(energieformen(2, 0, 3, 60, 0.2).eKin).toBe(0);
    expect(energieformen(2, 4, 0, 60, 0.2).ePot).toBe(0);
    expect(energieformen(2, 4, 3, 60, 0).eSpann).toBe(0);
  });
  it("takes the work as the scalar product of force and path", () => {
    expect(arbeit(500, 20, 0).w).toBeCloseTo(10000);
    expect(arbeit(500, 20, 60).w).toBeCloseTo(5000);
    expect(arbeit(500, 20, 90).w).toBeCloseTo(0);
    // A force against the motion removes energy.
    expect(arbeit(800, 10, 180).w).toBeCloseTo(-8000);
    expect(arbeit(1000, 10, 0).w).toBeCloseTo(2 * arbeit(500, 10, 0).w);
    expect(arbeit(500, 20, 0).komponente).toBeCloseTo(500);
    expect(arbeit(500, 20, 60).komponente).toBeCloseTo(250);
  });
  it("reads the work as a triangle under the spring curve and as a trapez under the drive force", () => {
    const spring = xf(200, 0.4, 1200, 1.5, 1.5);
    expect(spring.wFeder).toBeCloseTo(16);
    expect(spring.fFederEnd).toBeCloseTo(80);
    const car = xf(60, 0.2, 1200, 1.5, 1.5);
    expect(car.wAntrieb).toBeCloseTo(
      1200 * 1.5 * car.s + 1.5 * 1.5 * car.s ** 2,
    );
    expect(car.eKin).toBeCloseTo(car.fAntrieb0 * car.s);
    expect(car.eKin + car.wReib).toBeCloseTo(car.wAntrieb);
    // Without air resistance the drive force is constant and the area a rectangle.
    const dry = xf(60, 0.2, 1200, 1.5, 0);
    expect(dry.fAntriebEnd).toBeCloseTo(dry.fAntrieb0);
    expect(dry.wAntrieb).toBeCloseTo(dry.fAntrieb0 * dry.s);
    expect(dry.wReib).toBeCloseTo(0);
  });
  it("balances the energy and lets the friction decide whether the body stops", () => {
    const smooth = energiebilanz(10, 0, 5, 0, 20);
    expect(smooth.eStart).toBeCloseTo(10 * G_EARTH * 5);
    expect(smooth.eEnde).toBeCloseTo(smooth.eStart);
    expect(smooth.vEnde).toBeCloseTo(Math.sqrt(2 * G_EARTH * 5));
    const rough = energiebilanz(10, 0, 5, 0.2, 20);
    expect(rough.eEnde).toBeCloseTo(rough.eStart - rough.wReib);
    expect(rough.vEnde).toBeLessThan(smooth.vEnde);
    const stopped = energiebilanz(10, 0, 2, 0.4, 20);
    expect(stopped.bleibtStehen).toBe(true);
    expect(stopped.vEnde).toBe(0);
    expect(stopped.eVerlust).toBeCloseTo(stopped.eStart);
    // A body that starts with speed keeps more energy than one at rest.
    expect(energiebilanz(10, 5, 0, 0, 0).eStart).toBeGreaterThan(
      energiebilanz(10, 0, 0, 0, 0).eStart,
    );
  });
  it("combines the energy and the impulse law for the loop and the collision", () => {
    const slow = looping(1200, 12, 1200, 0, 6);
    expect(slow.erreichtOben).toBe(false);
    expect(slow.haeltKontakt).toBe(false);
    const fast = looping(1200, 22, 1200, 0, 6);
    expect(fast.erreichtOben).toBe(true);
    expect(fast.haeltKontakt).toBe(true);
    expect(fast.vTop).toBeCloseTo(Math.sqrt(22 ** 2 - 4 * G_EARTH * 6));
    expect(fast.fNorm).toBeCloseTo(1200 * (fast.vTop ** 2 / 6 - G_EARTH));
    // With the smallest possible speed the car just keeps contact at the top.
    const limit = looping(1200, fast.vMin, 1200, 0, 6);
    expect(limit.vTop ** 2).toBeCloseTo(G_EARTH * 6, 6);
    expect(looping(1200, fast.vMin * 1.01, 1200, 0, 6).haeltKontakt).toBe(true);
    expect(looping(1200, fast.vMin * 0.99, 1200, 0, 6).haeltKontakt).toBe(
      false,
    );
    // Momentum is conserved, the kinetic energy is not.
    const hit = looping(1200, 20, 800, 0, 6);
    expect(hit.vNach).toBeCloseTo((1200 * 20) / 2000);
    expect(hit.eVor).toBeCloseTo(0.5 * 1200 * 400);
    expect(hit.eNach).toBeCloseTo(0.5 * 2000 * 144);
    expect(hit.verlust).toBeCloseTo(96000);
    expect(hit.verlust).toBeGreaterThan(0);
  });
  it("converts the work into power and into kilowatt hours", () => {
    const one = leistung(120, 60, 2);
    expect(one.p).toBeCloseTo(2000);
    expect(one.pKW).toBeCloseTo(2);
    expect(one.eKwh).toBeCloseTo(120 / 3600);
    expect(one.pGesamt).toBeCloseTo(2 * one.p);
    expect(one.eGesamtKwh).toBeCloseTo(2 * one.eKwh);
    // Twice the work in the same time is twice the power.
    expect(leistung(240, 60, 1).p).toBeCloseTo(2 * one.p);
    // The same work in twice the time is half the power.
    expect(leistung(120, 120, 1).p).toBeCloseTo(one.p / 2);
  });
  it("multiplies the stages of the efficiency chain", () => {
    const chain = wirkungsgrad(2000, 80, 90);
    expect(chain.etaGesamt).toBeCloseTo(0.72);
    expect(chain.eNutz).toBeCloseTo(1440);
    expect(chain.eVerlust1 + chain.eVerlust2).toBeCloseTo(chain.eVerlust);
    expect(chain.eNutz + chain.eVerlust).toBeCloseTo(2000);
    // A better stage gives more usable energy, a worse one less.
    expect(wirkungsgrad(2000, 80, 95).eNutz).toBeGreaterThan(chain.eNutz);
    expect(wirkungsgrad(2000, 10, 90).eNutz).toBeLessThan(chain.eNutz);
    expect(wirkungsgrad(2000, 10, 90).eVerlust).toBeGreaterThan(chain.eVerlust);
  });
});

describe("model controls and comparisons", () => {
  it("gives every model kind parameters and at least two different comparisons", () => {
    for (const kind of KINDS) {
      const params = PARAMS[kind];
      expect(params.length).toBeGreaterThanOrEqual(2);
      expect(params.length).toBeLessThanOrEqual(5);
      for (const param of params) {
        expect(param.max).toBeGreaterThan(param.min);
        expect(param.step).toBeGreaterThan(0);
        expect(param.label.length).toBeGreaterThan(2);
      }
      const scenarios = MODEL_SCENARIOS[kind];
      expect(scenarios.length).toBeGreaterThanOrEqual(2);
      const states = scenarios.map((s) =>
        JSON.stringify(
          Object.entries(s.values).sort(([a], [b]) => a.localeCompare(b)),
        ),
      );
      expect(new Set(states).size).toBe(scenarios.length);
      expect(new Set(scenarios.map((s) => s.id)).size).toBe(scenarios.length);
    }
  });
  for (const kind of KINDS)
    it(`${kind}: no comparison reached at the start, every one reachable and renderable`, () => {
      const lesson = LESSONS.find((l) => l.model === kind)!;
      expect(lesson).toBeDefined();
      expect(modelReady(kind, [])).toBe(false);
      let seen: string[] = [];
      for (const scenario of MODEL_SCENARIOS[kind]) {
        expect(modelReady(kind, seen)).toBe(false);
        const state = applyScenario(kind, initialModelState(), scenario.id);
        expect(state.selected).toBe(scenario.id);
        seen = recordExploration(kind, seen, scenario.id);
        expect(Object.keys(scenario.values).sort()).toEqual(
          PARAMS[kind].map((p) => p.key).sort(),
        );
        for (const param of PARAMS[kind]) {
          const value = scenario.values[param.key];
          expect(value).toBeGreaterThanOrEqual(param.min);
          expect(value).toBeLessThanOrEqual(param.max);
          const steps = (value - param.min) / param.step;
          expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-6);
          expect(
            setModelValue(kind, initialModelState(), param.key, value).values[
              param.key
            ],
          ).toBe(value);
        }
        const html = renderModelOutput(kind, modelValues(kind, state));
        expect(html).not.toMatch(/NaN|Infinity|undefined/);
        expect(html).toContain('role="img"');
        expect(html).toContain("aria-label");
      }
      expect(modelReady(kind, seen)).toBe(true);
    });
  it("renders finite readouts on a sampled slider grid of every model", () => {
    for (const kind of KINDS) {
      const params = PARAMS[kind],
        points = params.length >= 4 ? 3 : params.length === 3 ? 4 : 6;
      const grid = params.map((param) => {
        const count = Math.round((param.max - param.min) / param.step);
        return [
          ...new Set(
            Array.from({ length: points }, (_, i) =>
              Number(
                (
                  param.min +
                  Math.round((count * i) / (points - 1)) * param.step
                ).toFixed(6),
              ),
            ),
          ),
        ];
      });
      const walk = (index: number, values: Record<string, number>): void => {
        if (index === params.length) {
          const figure = figures[kind]!(values),
            html = frameFigure(figure, false) + bodies[kind]!(values);
          expect(html, `${kind} ${JSON.stringify(values)}`).not.toMatch(
            /NaN|Infinity|undefined|>–</,
          );
          expect(html).toContain('role="img"');
          expect(html).toContain("aria-label");
          expect(figure.label.length).toBeGreaterThanOrEqual(60);
          return;
        }
        for (const value of grid[index])
          walk(index + 1, { ...values, [params[index].key]: value });
      };
      walk(0, {});
    }
  });
  it("names only the colours that the current drawing really uses", () => {
    for (const kind of KINDS) {
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const figure = figures[kind]!(scenario.values);
        for (const [tone] of figure.legend)
          expect(figure.body).toMatch(new RegExp(`q-${tone}(?![a-z])`));
      }
    }
  });
  it("draws the fixed picture of the lesson without a model", () => {
    expect(Object.keys(illustrations)).toEqual(["en-effizienz"]);
    const figure = illustrations["en-effizienz"]();
    expect(figure.label.length).toBeGreaterThanOrEqual(60);
    const html = frameFigure(figure, false);
    expect(html).not.toMatch(/NaN|Infinity|undefined/);
    expect(html).toContain('role="img"');
    expect(html).toContain("aria-label");
    expect(renderIllustration("en-effizienz")).toContain('role="img"');
  });
});

describe("numeric tasks and answer checking", () => {
  for (const kind of CALCS)
    for (const level of [1, 2] as Level[])
      it(`${kind} level ${level}: 80 seeds with a checkable rounded answer`, () => {
        const prompts = new Set<string>();
        for (let seed = 1; seed <= 80; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          prompts.add(task.prompt);
          expect(Number.isFinite(task.answer)).toBe(true);
          expect(task.answer).not.toBe(0);
          expect(task.prompt.length).toBeGreaterThan(60);
          expect(task.formulaHint?.length).toBeGreaterThan(3);
          expect(task.solutionHtml.length).toBeGreaterThan(15);
          expect(task.unit.length).toBeGreaterThan(0);
          expect(task.digits).toBeGreaterThanOrEqual(0);
          expect(task.digits).toBeLessThanOrEqual(3);
          // A standalone hyphen would be an ASCII minus sign instead of the real one.
          expect(task.prompt).not.toMatch(/(^|[\s=(])-(?=[\s0-9])/);
          expect(task.solutionHtml).not.toMatch(/NaN|undefined/);
          expect(task.solutionHtml).not.toMatch(/[0-9]\*[0-9]/);
          const rounded = task.answer.toFixed(task.digits);
          expect(checkAnswer(task, rounded.replace(".", ",")).status).toBe(
            "correct",
          );
          expect(checkAnswer(task, rounded).status).toBe("correct");
          expect(
            checkAnswer(
              task,
              String(task.answer + Math.max(1, Math.abs(task.answer)) * 10),
            ).status,
          ).toBe("wrong");
          expect(checkAnswer(task, "").status).toBe("invalid");
        }
        expect(prompts.size).toBeGreaterThanOrEqual(4);
      });
  for (const kind of CALCS)
    it(`${kind}: the level changes the task`, () => {
      for (let seed = 1; seed <= 80; seed++) {
        const one = makeExercise(kind, createRng(seed), 1),
          two = makeExercise(kind, createRng(seed), 2);
        expect(one.prompt).not.toBe(two.prompt);
        expect(one.formulaHint).not.toBe(two.formulaHint);
        expect(one.solutionHtml).not.toBe(two.solutionHtml);
      }
    });
  it("keeps the values plausible", () => {
    for (let seed = 1; seed <= 80; seed++) {
      const eta = makeExercise("wirkungsgrad", createRng(seed), 2);
      expect(eta.answer).toBeGreaterThan(0);
      expect(eta.answer).toBeLessThan(100000);
      const work = makeExercise("arbeit", createRng(seed), 2);
      expect(work.answer).toBeGreaterThan(0);
      const speed = makeExercise("looping", createRng(seed), 2);
      expect(speed.answer).toBeGreaterThan(0);
      expect(speed.answer).toBeLessThan(40);
      const power = makeExercise("leistung", createRng(seed), 1);
      expect(power.answer).toBeGreaterThan(0);
      expect(power.answer).toBeLessThan(50000);
      const fall = makeExercise("energiebilanz", createRng(seed), 2);
      expect(fall.answer).toBeGreaterThan(0);
      expect(fall.answer).toBeLessThan(20);
    }
  });
  it("calculates a known reference task of every kind", () => {
    // Hand-calculated answers for fixed generator draws.
    const reference: Array<[CalculationKind, Level, number, number[]]> = [
      ["energieformen", 1, 0.5 * 2.5 * 4 ** 2, [5, 8, 6]],
      ["energieformen", 2, Math.sqrt(2 * G_EARTH * 3), [5, 8, 6]],
      ["arbeit", 1, 200 * 10, [4, 10]],
      ["arbeit", 2, 150 * 7 * Math.cos(Math.PI / 4), [3, 7, 1]],
      ["xf", 1, 0.5 * 100 * 0.4 ** 2, [10, 4]],
      [
        "xf",
        2,
        ((1200 * 1.5 + (1200 * 1.5 + 0.8 * 2 * 1.5 * 150)) / 2) * 150,
        [12, 3, 8, 15],
      ],
      ["energiebilanz", 1, 7 * G_EARTH * 4.5, [7, 9]],
      [
        "energiebilanz",
        2,
        Math.sqrt(2 * G_EARTH * (6 - 0.3 * 8)),
        [10, 12, 6, 8],
      ],
      ["looping", 1, Math.sqrt(5 * G_EARTH * 6), [12]],
      ["looping", 2, (1500 * 20 + 1000 * 0) / 2500, [15, 20, 10, 0]],
      ["leistung", 1, (200 * 1000) / 300, [20, 30]],
      ["leistung", 2, 2.5 * 4, [25, 4]],
      ["wirkungsgrad", 1, 60, [10, 6]],
      ["wirkungsgrad", 2, 1200 * 0.5 * 0.8, [12, 5, 8]],
    ];
    for (const [kind, level, expected, draws] of reference) {
      const task = makeExercise(kind, fixedRng(...draws), level);
      expect(task.answer, `${kind} Level ${level}`).toBeCloseTo(expected, 6);
    }
  });
});

describe("lessons of the Etappe", () => {
  it("has the eight lessons with the agreed ids, stages and models", () => {
    expect(MY_LESSONS.map((l) => l.id)).toEqual([
      "en-energieformen",
      "en-arbeit",
      "en-flaeche",
      "en-erhaltung",
      "en-kombi",
      "en-leistung",
      "en-wirkungsgrad",
      "en-effizienz",
    ]);
    const expected = new Map<
      string,
      { stages: string[]; model?: string; calculation?: string }
    >([
      [
        "en-energieformen",
        {
          stages: ["T", "ABU"],
          model: "energieformen",
          calculation: "energieformen",
        },
      ],
      [
        "en-arbeit",
        { stages: ["T", "ABU"], model: "arbeit", calculation: "arbeit" },
      ],
      ["en-flaeche", { stages: ["T", "ABU"], model: "xf", calculation: "xf" }],
      [
        "en-erhaltung",
        {
          stages: ["T", "ABU"],
          model: "energiebilanz",
          calculation: "energiebilanz",
        },
      ],
      ["en-kombi", { stages: ["T"], model: "looping", calculation: "looping" }],
      [
        "en-leistung",
        { stages: ["ABU"], model: "leistung", calculation: "leistung" },
      ],
      [
        "en-wirkungsgrad",
        { stages: ["ABU"], model: "wirkungsgrad", calculation: "wirkungsgrad" },
      ],
      ["en-effizienz", { stages: ["ABU"], model: "en-effizienz" }],
    ]);
    for (const lesson of MY_LESSONS) {
      const want = expected.get(lesson.id)!;
      expect(Object.keys(lesson.stages).sort()).toEqual(
        [...want.stages].sort(),
      );
      for (const stage of Object.values(lesson.stages))
        expect(stage).toBe("en");
      expect(lesson.model).toBe(want.model);
      expect(lesson.calculation).toBe(want.calculation);
      expect(lesson.period).toContain("Ph12 LB");
      expect(LESSONS.find((l) => l.id === lesson.id)).toBeDefined();
    }
  });
  it("writes every lesson with example, rule, formulas, quiz, workshop and tasks", () => {
    for (const lesson of MY_LESSONS) {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      for (const paragraph of lesson.paragraphs)
        expect(paragraph.length).toBeGreaterThan(20);
      expect(
        lesson.paragraphs.filter((p) => p.startsWith("Beispiel: ")).length,
      ).toBe(1);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(lesson.formulas?.length).toBeGreaterThan(0);
      expect(lesson.quiz.question.length).toBeGreaterThan(20);
      expect(lesson.quiz.answer.length).toBeGreaterThan(10);
      expect(lesson.quiz.wrong.length).toBe(2);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
      for (const level of ["1", "2"] as const) {
        const task = lesson.tasks[level];
        expect(task.prompt.length).toBeGreaterThan(60);
        expect(task.hints.length).toBe(2);
        expect(task.criteria.length).toBe(3);
        expect(task.model.length).toBeGreaterThan(40);
      }
    }
  });
  it("gives a solvable workshop that is not solved at the start", () => {
    for (const lesson of MY_LESSONS) {
      const work = lesson.workshop;
      expect(work.entries.length).toBeGreaterThanOrEqual(4);
      expect(work.entries.length).toBeLessThanOrEqual(6);
      expect(work.categories.length).toBeGreaterThanOrEqual(2);
      expect(work.categories.length).toBeLessThanOrEqual(4);
      if (work.kind === "classify") {
        for (const entry of work.entries) {
          expect(entry.target).toBeGreaterThanOrEqual(0);
          expect(entry.target).toBeLessThan(work.categories.length);
          expect(entry.feedback.length).toBeGreaterThan(10);
        }
        // The correct assignment solves it.
        expect(
          checkWorkshop(
            work,
            work.entries.map((entry) => entry.target),
          ).every(Boolean),
        ).toBe(true);
        // At the start nothing is assigned.
        expect(
          checkWorkshop(
            work,
            work.entries.map(() => -1),
          ).every(Boolean),
        ).toBe(false);
      } else {
        expect(work.entries.map((entry) => entry.target).sort()).toEqual(
          work.entries.map((_, index) => index),
        );
        for (const entry of work.entries)
          expect(entry.feedback.length).toBeGreaterThan(10);
        expect(
          checkWorkshop(
            work,
            work.entries.map((entry) => entry.target),
          ).every(Boolean),
        ).toBe(true);
        const order = initialOrder(work, lesson.id);
        expect(checkWorkshop(work, order).every(Boolean)).toBe(false);
      }
      // The shuffled order must not solve the workshop by chance either.
      expect(
        checkWorkshop(work, initialOrder(work, lesson.id)).every(Boolean),
      ).toBe(false);
    }
  });
  it("cites only known sources and the Lehrplan of every Ausbildungsrichtung", () => {
    const known = new Set(SOURCES.map((source) => source.id));
    for (const lesson of MY_LESSONS) {
      for (const id of lesson.sourceIds) expect(known.has(id)).toBe(true);
      if (lesson.stages.T) expect(lesson.sourceIds).toContain("lp-t-en");
      if (lesson.stages.ABU) expect(lesson.sourceIds).toContain("lp-abu-en");
      expect(lesson.sourceIds.length).toBeLessThanOrEqual(5);
      expect(lesson.sourceIds.length).toBe(Object.keys(lesson.stages).length);
    }
  });
  it("keeps the German writing rules in the lesson texts", () => {
    for (const lesson of MY_LESSONS) {
      const text = lessonText(lesson);
      expect(text, lesson.id).not.toMatch(/\d\.\d/);
      expect(text, lesson.id).not.toMatch(/<[a-z/]/i);
      expect(text, lesson.id).not.toMatch(/[0-9]\*[0-9]/);
      // A standalone hyphen would be an ASCII minus sign instead of the real one.
      expect(text, lesson.id).not.toMatch(/(^|[\s=(])-(?=[\s0-9])/);
    }
  });
});
