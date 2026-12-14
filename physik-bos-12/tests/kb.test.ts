import { describe, expect, it } from "vitest";
import { SOURCES } from "../src/curriculum/sources";
import kbLessons from "../src/curriculum/lessons-kb.json";
import { checkAnswer } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import type {
  CalculationKind,
  Lesson,
  Level,
  ModelKind,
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
  centriSeries,
  centripetal,
  circular,
  curve,
  drehzahlWerte,
} from "../src/models/kb";
import { frameFigure } from "../src/ui/figure-kit";
import { bodies, figures } from "../src/ui/kb";
import { checkWorkshop, initialOrder } from "../src/workshop";

/**
 * Ein Punkt, der als Dezimaltrennzeichen dient: fmt() schreibt Tausender mit
 * Punkt, ein Dezimalpunkt hat aber höchstens zwei Ziffern danach.
 */
const DECIMAL_POINT = /\d\.\d{1,2}(?!\d)/;

const lessons = (kbLessons as Lesson[]).filter((lesson) => lesson.stages.ABU);
const KINDS: ModelKind[] = [
  "circular",
  "centripetal",
  "centriexp",
  "curve",
  "drehzahl",
];
const CALCULATIONS: CalculationKind[] = [
  "circular",
  "centripetal",
  "centriexp",
  "curve",
  "drehzahl",
];

describe("physikalische Invarianten und Grenzfälle", () => {
  it("verknüpft Umlaufdauer, Winkelgeschwindigkeit und Bahngeschwindigkeit", () => {
    const c = circular(2, 4);
    expect(c.f).toBeCloseTo(0.25);
    expect(c.omega).toBeCloseTo(Math.PI / 2);
    expect(c.v).toBeCloseTo(c.omega * 2);
    expect(c.umfang).toBeCloseTo(4 * Math.PI);
    expect(circular(4, 4).v).toBeCloseTo(2 * c.v);
    expect(circular(2, 2).omega).toBeCloseTo(2 * c.omega);
    expect(circular(2, 2).v).toBeCloseTo(2 * c.v);
    expect(circular(2, 4).f).toBeCloseTo(1 / 4);
  });
  it("skaliert die Zentripetalkraft mit v², mit 1 / r und mit m", () => {
    const base = centripetal(0.5, 4, 2);
    expect(base.a).toBeCloseTo(8);
    expect(base.f).toBeCloseTo(4);
    expect(base.omega).toBeCloseTo(2);
    expect(centripetal(0.5, 8, 2).f).toBeCloseTo(4 * base.f);
    expect(centripetal(0.5, 4, 4).f).toBeCloseTo(base.f / 2);
    expect(centripetal(1, 4, 2).f).toBeCloseTo(2 * base.f);
    expect(base.f).toBeCloseTo(0.5 * base.omega ** 2 * 2);
  });
  it("erzeugt Messreihen mit den drei Proportionalitäten", () => {
    for (const vary of [0, 1, 2]) {
      const exact = centriSeries(vary, 0);
      expect(exact).toHaveLength(5);
      for (const row of exact) {
        expect(Number.isFinite(row.f)).toBe(true);
        expect(row.quotient).toBeCloseTo(exact[0].quotient, 10);
      }
      const noisy = centriSeries(vary, 5);
      expect(noisy).toEqual(centriSeries(vary, 5));
      noisy.forEach((row, i) => {
        expect(Math.abs(row.f / exact[i].f - 1)).toBeLessThan(0.051);
      });
      expect(noisy.some((row, i) => row.f !== exact[i].f)).toBe(true);
    }
    // m = 0,2 kg, r = 0,4 m und ω = 5 1/s ergeben 2 N.
    expect(centriSeries(2, 0)[3].f).toBeCloseTo(2);
    expect(centriSeries(2, 0)[3].a).toBeCloseTo(10);
    expect(centriSeries(0, 0)[0].quotient).toBeCloseTo(10);
    expect(centriSeries(1, 0)[0].quotient).toBeCloseTo(5);
    expect(centriSeries(2, 0)[0].quotient).toBeCloseTo(0.08);
  });
  it("lässt die Haftkraft über die Rutschgrenze entscheiden", () => {
    const dry = curve(1200, 70, 80, 0.8),
      ice = curve(1200, 70, 80, 0.1);
    expect(dry.safe).toBe(true);
    expect(ice.safe).toBe(false);
    expect(dry.need).toBeCloseTo((1200 * (70 / 3.6) ** 2) / 80);
    expect(dry.max).toBeCloseTo(0.8 * 1200 * 9.81);
    expect(dry.vMaxKmh).toBeCloseTo(Math.sqrt(0.8 * 9.81 * 80) * 3.6);
    expect(curve(2400, 70, 80, 0.8).vMaxKmh).toBeCloseTo(dry.vMaxKmh);
    const limit = curve(1200, dry.vMaxKmh, 80, 0.8);
    expect(limit.need).toBeCloseTo(limit.max, 6);
    expect(curve(1200, 140, 80, 0.8).need).toBeCloseTo(4 * dry.need);
  });
  it("belastet rotierende Teile mit dem Quadrat der Drehzahl", () => {
    const d = drehzahlWerte(600, 0.15, 1);
    expect(d.omega).toBeCloseTo((2 * Math.PI * 600) / 60);
    expect(d.v).toBeCloseTo(d.omega * 0.15);
    expect(d.a).toBeCloseTo(d.omega ** 2 * 0.15);
    expect(d.f).toBeCloseTo(d.a);
    expect(d.gFactor).toBeCloseTo(d.a / 9.81);
    expect(drehzahlWerte(1200, 0.15, 1).f).toBeCloseTo(4 * d.f);
    expect(drehzahlWerte(600, 0.3, 2).f).toBeCloseTo(4 * d.f);
  });
});

describe("Modellparameter und Vergleichssituationen", () => {
  for (const kind of KINDS)
    it(`${kind}: Parameter, Vergleichssituationen und modelReady`, () => {
      const params = PARAMS[kind];
      expect(params.length).toBeGreaterThanOrEqual(2);
      expect(params.length).toBeLessThanOrEqual(5);
      for (const param of params) {
        expect(param.max).toBeGreaterThan(param.min);
        expect(param.step).toBeGreaterThan(0);
        if (param.options) {
          // Ein Auswahlregler trägt keinen Einheit, sondern die Namen.
          expect(param.options.length).toBeGreaterThanOrEqual(2);
          expect(param.step).toBe(1);
          expect(param.unit).toBe("");
        } else {
          expect(typeof param.unit).toBe("string");
        }
        // Höchstens eine Größe je Modell ist dimensionslos.
        expect(params.filter((p) => p.unit === "").length).toBeLessThanOrEqual(
          1,
        );
        const steps = (param.max - param.min) / param.step;
        expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-6);
      }
      const scenarios = MODEL_SCENARIOS[kind];
      expect(scenarios.length).toBeGreaterThanOrEqual(2);
      expect(modelReady(kind, [])).toBe(false);
      const states = scenarios.map((s) =>
        JSON.stringify(
          Object.entries(s.values).sort(([a], [b]) => a.localeCompare(b)),
        ),
      );
      expect(new Set(states).size).toBe(scenarios.length);
      let seen: string[] = [];
      for (const scenario of scenarios) {
        expect(Object.keys(scenario.values).sort()).toEqual(
          params.map((p) => p.key).sort(),
        );
        for (const param of params) {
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
        const state = applyScenario(kind, initialModelState(), scenario.id);
        expect(state.selected).toBe(scenario.id);
        expect(modelValues(kind, state)).toEqual(scenario.values);
        seen = recordExploration(kind, seen, scenario.id);
        expect(modelReady(kind, seen)).toBe(seen.length === scenarios.length);
      }
      expect(modelReady(kind, seen)).toBe(true);
    });
  it("lässt nur gültige Schalterwerte zu", () => {
    const state = applyScenario("circular", initialModelState(), "schneller");
    expect(modelValues("circular", state).T).toBe(4);
    expect(setModelValue("circular", state, "unknown", 2)).toBe(state);
    expect(setModelValue("circular", state, "T", NaN)).toBe(state);
    expect(setModelValue("circular", state, "T", 13)).toBe(state);
    expect(setModelValue("circular", state, "T", 0.7)).toBe(state);
    const moved = setModelValue("circular", state, "T", 3.5);
    expect(moved.selected).toBe("");
    expect(modelValues("circular", moved).T).toBe(3.5);
  });
});

describe("Zeichnungen und Anzeigen der Modelle", () => {
  for (const kind of KINDS) {
    it(`${kind}: rendert jede Vergleichssituation ohne NaN`, () => {
      const draw = figures[kind]!;
      const readout = bodies[kind]!;
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const figure = draw(scenario.values);
        expect(figure.label.length).toBeGreaterThanOrEqual(60);
        expect(figure.height).toBeGreaterThan(0);
        expect(figure.body).not.toMatch(/NaN|Infinity|undefined/);
        for (const [tone] of figure.legend)
          expect(figure.body, `${kind} ${tone}`).toMatch(
            new RegExp(`q-${tone}(?![a-z])`),
          );
        const html = frameFigure(figure, false);
        expect(html).toContain('role="img"');
        expect(html).toContain("aria-label=");
        expect(html).not.toMatch(/NaN|Infinity|undefined/);
        expect(readout(scenario.values)).not.toMatch(/NaN|Infinity|undefined/);
      }
    });
    it(`${kind}: rendert auf einem Raster aller Sliderwerte`, () => {
      const params = PARAMS[kind];
      const grid = params.map((param) => {
        const count = Math.round((param.max - param.min) / param.step);
        const picks = [
          0,
          1,
          Math.floor(count / 2),
          Math.max(0, count - 1),
          count,
        ];
        return [
          ...new Set(
            picks.map((i) => Number((param.min + i * param.step).toFixed(6))),
          ),
        ];
      });
      const walk = (index: number, values: Record<string, number>): void => {
        if (index === params.length) {
          const figure = figures[kind]!(values);
          const where = `${kind} ${JSON.stringify(values)}`;
          expect(figure.body, where).not.toMatch(/NaN|Infinity|undefined/);
          expect(frameFigure(figure, false), where).not.toMatch(
            /NaN|Infinity|undefined/,
          );
          expect(bodies[kind]!(values), where).not.toMatch(
            /NaN|Infinity|undefined/,
          );
          return;
        }
        for (const value of grid[index])
          walk(index + 1, { ...values, [params[index].key]: value });
      };
      walk(0, {});
    });
  }
});

describe("Rechenaufgaben der Etappe", () => {
  for (const kind of CALCULATIONS)
    for (const level of [1, 2] as Level[])
      it(`${kind} Level ${level}: 80 Seeds mit prüfbaren Antworten`, () => {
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
          expect(task.prompt).not.toMatch(DECIMAL_POINT);
          expect(task.prompt).not.toMatch(/\*/);
          expect(task.solutionHtml).not.toMatch(DECIMAL_POINT);
          expect(task.solutionHtml).not.toMatch(/\*/);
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
  it("ändert die Aufgabe mit dem Level", () => {
    for (const kind of CALCULATIONS)
      for (let seed = 1; seed <= 80; seed++) {
        const one = makeExercise(kind, createRng(seed), 1),
          two = makeExercise(kind, createRng(seed), 2);
        expect(one.prompt).not.toBe(two.prompt);
        expect(one.formulaHint).not.toBe(two.formulaHint);
      }
  });
  it("bleibt mit den Werten in einem physikalisch sinnvollen Bereich", () => {
    for (let seed = 1; seed <= 80; seed++) {
      const curveTask = makeExercise("curve", createRng(seed), 2);
      expect(curveTask.answer).toBeGreaterThan(0);
      expect(curveTask.answer).toBeLessThan(200);
      const turn = makeExercise("drehzahl", createRng(seed), 1);
      expect(turn.answer).toBeGreaterThan(0);
      expect(turn.answer).toBeLessThan(1e6);
      const speed = makeExercise("centripetal", createRng(seed), 2);
      expect(speed.answer).toBeGreaterThan(0);
      expect(speed.answer).toBeLessThan(50);
    }
  });
});

describe("Lektionen der Etappe", () => {
  it("hat die fünf Lektionen mit ihren Modellen und Rechenaufgaben", () => {
    expect(lessons.map((lesson) => lesson.id)).toEqual([
      "kb-groessen",
      "kb-zentripetal",
      "kb-messreihe",
      "kb-kurve",
      "kb-schutz",
    ]);
    for (const lesson of lessons) {
      expect(lesson.stages.ABU).toBe("kb");
      expect(lesson.period).toContain("Ph12 LB 3 (ABU) · Kreisbewegung");
      expect(lesson.model).toBeDefined();
      expect(lesson.calculation).toBe(lesson.model);
      expect(figures[lesson.model!]).toBeDefined();
      expect(bodies[lesson.model!]).toBeDefined();
    }
    const used = lessons.map((lesson) => lesson.model);
    expect(new Set(used).size).toBe(used.length);
    expect([...used].sort()).toEqual([...KINDS].sort());
  });
  it("hält die Form des Lernpakets ein", () => {
    const known = new Set(SOURCES.map((source) => source.id));
    for (const lesson of lessons) {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(
        lesson.paragraphs.filter((paragraph) =>
          paragraph.startsWith("Beispiel: "),
        ),
      ).toHaveLength(1);
      for (const paragraph of lesson.paragraphs)
        expect(paragraph.length).toBeGreaterThan(20);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(lesson.formulas?.length).toBeGreaterThan(0);
      expect(lesson.sourceIds).toContain("lp-abu-kb");
      for (const id of lesson.sourceIds) expect(known.has(id)).toBe(true);
      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(lesson.quiz.answer.length).toBeGreaterThan(5);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
      const work = lesson.workshop;
      expect(["classify", "timeline"]).toContain(work.kind);
      expect(work.entries.length).toBeGreaterThanOrEqual(4);
      expect(work.entries.length).toBeLessThanOrEqual(6);
      if (work.kind === "classify") {
        expect(work.categories.length).toBeGreaterThanOrEqual(2);
        expect(work.categories.length).toBeLessThanOrEqual(4);
      }
      for (const entry of work.entries) {
        expect(entry.text.length).toBeGreaterThan(5);
        expect(entry.feedback.length).toBeGreaterThan(15);
        if (work.kind === "classify") {
          expect(entry.target).toBeGreaterThanOrEqual(0);
          expect(entry.target).toBeLessThan(work.categories.length);
        } else {
          expect(
            work.entries.filter((e) => e.target === entry.target),
          ).toHaveLength(1);
        }
      }
      for (const level of ["1", "2"] as const) {
        const task = lesson.tasks[level];
        expect(task.hints).toHaveLength(2);
        expect(task.criteria).toHaveLength(3);
        expect(task.prompt.length).toBeGreaterThan(30);
        expect(task.model.length).toBeGreaterThan(30);
      }
    }
  });
  it("schreibt die Lektionstexte in der vereinbarten Form", () => {
    for (const lesson of lessons) {
      const blob = [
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
        lesson.workshop.conclusion,
        ...lesson.workshop.categories,
        ...lesson.workshop.entries.map((entry) => entry.text),
        ...lesson.workshop.entries.map((entry) => entry.feedback),
        lesson.tasks["1"].prompt,
        lesson.tasks["1"].model,
        ...lesson.tasks["1"].hints,
        ...lesson.tasks["1"].criteria,
        lesson.tasks["2"].prompt,
        lesson.tasks["2"].model,
        ...lesson.tasks["2"].hints,
        ...lesson.tasks["2"].criteria,
      ].join(" ");
      expect(blob, lesson.id).not.toMatch(/\d\.\d/);
      expect(blob, lesson.id).not.toMatch(/<[a-zA-Z/]/);
      expect(blob, lesson.id).not.toMatch(/\*/);
      expect(blob, lesson.id).not.toMatch(/-\d/);
      expect(blob, lesson.id).not.toMatch(/[<>]/);
    }
  });
  it("lässt die Werkstatt lösen, aber nicht offen", () => {
    for (const lesson of lessons) {
      const work = lesson.workshop;
      const solution =
        work.kind === "timeline"
          ? work.entries.map((_, position) =>
              work.entries.findIndex((entry) => entry.target === position),
            )
          : work.entries.map((entry) => entry.target);
      expect(checkWorkshop(work, solution).every(Boolean)).toBe(true);
      const start =
        work.kind === "timeline"
          ? initialOrder(work, lesson.id)
          : work.entries.map(() => -1);
      expect(checkWorkshop(work, start).every(Boolean)).toBe(false);
    }
  });
});
