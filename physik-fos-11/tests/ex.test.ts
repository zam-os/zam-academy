import { describe, expect, it } from "vitest";
import { SOURCES } from "../src/curriculum/sources";
import exLessons from "../src/curriculum/lessons-ex.json";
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
  ablesung,
  ausgleichsgerade,
  BALLMASSE,
  maxFehler,
  messReihe,
  messSerie,
  regression,
  roundTo,
  videoWerte,
} from "../src/models/ex";
import { frameFigure } from "../src/ui/figure-kit";
import { bodies, figures, illustrations } from "../src/ui/ex";
import { checkWorkshop, initialOrder } from "../src/workshop";

/** Ein Punkt, der als Dezimaltrennzeichen dient: fmt() schreibt Tausender mit
 * Punkt, ein Dezimalpunkt hat aber höchstens zwei Ziffern danach. */
const DECIMAL_POINT = /\d\.\d{1,2}(?!\d)/;

const lessons = exLessons as Lesson[];
const KINDS: ModelKind[] = [
  "ausgleich",
  "messgeraet",
  "unsicherheit",
  "regression",
  "videoanalyse",
];
const CALCULATIONS: CalculationKind[] = [
  "ausgleich",
  "messgeraet",
  "unsicherheit",
  "regression",
  "videoanalyse",
];

describe("physikalische Invarianten und Grenzfälle", () => {
  it("wertet eine gleichförmige Bewegung als Gerade durch den Ursprung aus", () => {
    const punkte = messReihe(0, 6, 0, 2, 0);
    expect(punkte).toHaveLength(7);
    for (const p of punkte) {
      expect(p.s).toBeCloseTo(2 * p.t, 10);
      expect(p.v).toBeCloseTo(2, 10);
    }
    const gerade = ausgleichsgerade(punkte);
    expect(gerade.slope).toBeCloseTo(2, 10);
    expect(gerade.intercept).toBeCloseTo(0, 10);
    expect(gerade.durchUrsprung).toBe(true);
    expect(gerade.streuung).toBeLessThan(1e-9);
  });
  it("legt die halbe Beschleunigung als Steigung über t² offen", () => {
    const punkte = messReihe(2, 6, 0, 0, 2);
    const gerade = ausgleichsgerade(punkte);
    for (const p of punkte) {
      expect(p.x).toBeCloseTo(p.t * p.t, 10);
      expect(p.y).toBeCloseTo(0.5 * 2 * p.t * p.t, 10);
    }
    expect(gerade.slope).toBeCloseTo(1, 10);
    expect(gerade.durchUrsprung).toBe(true);
    // Die Auftragung s über t ergibt dagegen eine Parabel, keine Gerade.
    const krumm = ausgleichsgerade(messReihe(0, 6, 0, 0, 2));
    expect(krumm.streuung).toBeGreaterThan(0.1);
    expect(krumm.durchUrsprung).toBe(false);
  });
  it("liest über t die Beschleunigung als Steigung und die Anfangsgeschwindigkeit als Abschnitt", () => {
    const gerade = ausgleichsgerade(messReihe(1, 6, 0, 1, 2));
    expect(gerade.slope).toBeCloseTo(2, 10);
    expect(gerade.intercept).toBeCloseTo(1, 10);
    expect(gerade.durchUrsprung).toBe(false);
  });
  it("streut die Messwerte reproduzierbar und nur mit Rauschen", () => {
    const ruhig = messReihe(0, 6, 0, 2, 0);
    const laut = messReihe(0, 6, 8, 2, 0);
    expect(laut).toEqual(messReihe(0, 6, 8, 2, 0));
    expect(laut).not.toEqual(ruhig);
    expect(laut.some((p, i) => p.y !== ruhig[i]!.y)).toBe(true);
    for (const p of laut)
      if (p.ideal !== 0)
        expect(Math.abs(p.y / p.ideal - 1)).toBeLessThanOrEqual(0.081);
  });
  it("rundet Ablesewert, Unsicherheit und Messbereich des Messgeräts", () => {
    const g = ablesung(6.4, 10, 0.2, 0.01);
    expect(g.analog).toBeCloseTo(6.4, 10);
    expect(g.analogUnsicherheit).toBeCloseTo(0.1, 10);
    expect(g.digital).toBeCloseTo(6.4, 10);
    expect(g.digitalUnsicherheit).toBeCloseTo(0.005, 10);
    expect(g.relativAnalog).toBeCloseTo(0.1 / 6.4, 10);
    expect(g.ueberBereich).toBe(false);
    const ueber = ablesung(9.7, 5, 0.5, 0.01);
    expect(ueber.ueberBereich).toBe(true);
    expect(ueber.zeiger).toBeCloseTo(5, 10);
    // Ein Messwert von null liefert keine relative Unsicherheit, aber keine NaN.
    const nullwert = ablesung(0, 5, 1, 0.01);
    expect(nullwert.relativAnalog).toBe(0);
    expect(Number.isFinite(nullwert.relativAnalog)).toBe(true);
    expect(roundTo(1.7, 1)).toBe(2);
    expect(roundTo(2.34, 0.05)).toBeCloseTo(2.35, 10);
    expect(roundTo(6.4, 0.2)).toBeCloseTo(6.4, 10);
  });
  it("schätzt die maximale Abweichung von Produkt und Quotient", () => {
    const p = maxFehler(0, 4, 0.1, 3, 0.3);
    expect(p.x).toBeCloseTo(12, 10);
    expect(p.dx).toBeCloseTo(1.5, 10);
    expect(p.relativ).toBeCloseTo(0.125, 10);
    expect(p.min).toBeCloseTo(10.5, 10);
    expect(p.max).toBeCloseTo(13.5, 10);
    const q = maxFehler(1, 12, 0.3, 4, 0.2);
    expect(q.x).toBeCloseTo(3, 10);
    expect(q.dx).toBeCloseTo(3 * (0.3 / 12 + 0.2 / 4), 10);
    expect(q.relativ).toBeCloseTo(0.075, 10);
  });
  it("misst mit der Messrate so viele Punkte, wie die Dauer vorgibt", () => {
    const punkte = messSerie(2, 20, 4, 0);
    expect(punkte).toHaveLength(81);
    for (const p of punkte) expect(p.s).toBeCloseTo(0.5 * 2 * p.t * p.t, 10);
  });
  it("findet in einer Parabel die halbe Beschleunigung wieder", () => {
    const punkte = messSerie(2, 20, 4, 0);
    const fit = regression(punkte, 2);
    expect(fit.coeff[2]).toBeCloseTo(1, 8);
    expect(fit.r2).toBeCloseTo(1, 8);
    expect(fit.abweichung).toBeLessThan(1e-9);
    // Eine Gerade passt deutlich schlechter.
    const gerade = regression(punkte, 1);
    expect(gerade.r2).toBeLessThan(fit.r2);
  });
  it("gewinnt aus dem Film Ort, Geschwindigkeit und die Kraft des Gewichts", () => {
    const w = videoWerte(15, 45, 50, 0.01, 50);
    expect(w.bilder.length).toBeGreaterThan(10);
    expect(w.t).toBeGreaterThan(0);
    expect(w.vx).toBeCloseTo(15 * Math.cos(Math.PI / 4), 1);
    expect(w.a).toBeGreaterThan(9);
    expect(w.a).toBeLessThan(10.2);
    expect(w.f).toBeCloseTo(BALLMASSE * w.a, 6);
    // Der gemessene Ort weicht höchstens um einen halben Bildpunkt ab.
    for (const b of w.bilder) {
      expect(Math.abs(b.xm - b.x)).toBeLessThanOrEqual(0.005 + 1e-9);
      expect(Math.abs(b.ym - b.y)).toBeLessThanOrEqual(0.005 + 1e-9);
    }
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
        expect(param.label.length).toBeGreaterThan(2);
        const steps = (param.max - param.min) / param.step;
        expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-6);
        if (param.options)
          expect(param.options.length).toBe(Math.round(steps) + 1);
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
          const value = scenario.values[param.key]!;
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
        expect(html).not.toMatch(/NaN|Infinity|undefined|>–</);
        expect(readout(scenario.values)).not.toMatch(/NaN|Infinity|undefined|>–</);
      }
    });
    it(`${kind}: rendert auf einem Raster aller Sliderwerte`, () => {
      const params = PARAMS[kind];
      const grid = params.map((param) => {
        const count = Math.round((param.max - param.min) / param.step);
        const picks = [0, 1, Math.floor(count / 2), Math.max(0, count - 1), count];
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
            /NaN|Infinity|undefined|>–</,
          );
          expect(bodies[kind]!(values), where).not.toMatch(
            /NaN|Infinity|undefined|>–</,
          );
          return;
        }
        for (const value of grid[index]!)
          walk(index + 1, { ...values, [params[index]!.key]: value });
      };
      walk(0, {});
    });
  }
  it("zeichnet beide festen Illustrationen mit Textalternative und Legende", () => {
    expect(Object.keys(illustrations).sort()).toEqual([
      "ex-hypothesen",
      "ex-protokoll",
    ]);
    for (const [id, draw] of Object.entries(illustrations)) {
      const figure = draw();
      expect(figure.label.length, id).toBeGreaterThan(60);
      expect(figure.body, id).not.toMatch(/NaN|Infinity|undefined/);
      for (const [tone] of figure.legend)
        expect(figure.body, `${id} ${tone}`).toMatch(
          new RegExp(`q-${tone}(?![a-z])`),
        );
      const html = frameFigure(figure, false);
      expect(html, id).toContain('role="img"');
      expect(html, id).not.toMatch(/NaN|Infinity|undefined|>–</);
    }
  });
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
        expect(one.prompt, kind).not.toBe(two.prompt);
        expect(one.formulaHint, kind).not.toBe(two.formulaHint);
      }
  });
  it("bleibt mit den Werten in einem physikalisch sinnvollen Bereich", () => {
    for (let seed = 1; seed <= 80; seed++) {
      const steigung = makeExercise("ausgleich", createRng(seed), 1);
      expect(steigung.answer).toBeGreaterThan(0);
      expect(steigung.answer).toBeLessThan(20);
      const unsicherheit = makeExercise("unsicherheit", createRng(seed), 1);
      expect(unsicherheit.answer).toBeGreaterThan(0);
      expect(unsicherheit.answer).toBeLessThan(50);
      const video = makeExercise("videoanalyse", createRng(seed), 2);
      expect(video.answer).toBeGreaterThan(0);
      expect(video.answer).toBeLessThan(30);
      const geraet = makeExercise("messgeraet", createRng(seed), 2);
      expect(geraet.answer).toBeGreaterThan(0);
      expect(geraet.answer).toBeLessThan(20);
    }
  });
});

describe("Lektionen der Etappe", () => {
  it("hat die sieben Lektionen mit ihren Modellen und Rechenaufgaben", () => {
    expect(lessons.map((lesson) => lesson.id)).toEqual([
      "ex-messreihen",
      "ex-versuche",
      "ex-aufbau",
      "ex-digital",
      "ex-protokoll",
      "ex-hypothesen",
      "ex-video",
    ]);
    for (const lesson of lessons) {
      expect(lesson.stages).toEqual({ T: "ex" });
      expect(lesson.period).toBe("Ph11 LB 4 (T): Experimentelles Arbeiten");
      if (lesson.model) {
        expect(figures[lesson.model]).toBeDefined();
        expect(bodies[lesson.model]).toBeDefined();
        expect(lesson.calculation).toBe(lesson.model);
      } else {
        expect(lesson.calculation).toBeUndefined();
        expect(illustrations[lesson.id]).toBeDefined();
      }
    }
    const used = lessons
      .map((lesson) => lesson.model)
      .filter((kind): kind is ModelKind => kind !== undefined);
    expect(new Set(used).size).toBe(used.length);
    expect(used.sort()).toEqual([...KINDS].sort());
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
        expect(paragraph.length).toBeGreaterThan(120);
      expect(lesson.takeaway.length).toBeGreaterThan(40);
      expect(lesson.formulas?.length).toBeGreaterThanOrEqual(2);
      expect(lesson.sourceIds).toContain("lp-t");
      expect(lesson.sourceIds.length).toBeLessThanOrEqual(4);
      for (const id of lesson.sourceIds) expect(known.has(id)).toBe(true);
      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(lesson.quiz.question.trim().endsWith("?")).toBe(true);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
      const work = lesson.workshop;
      expect(["classify", "timeline"]).toContain(work.kind);
      expect(work.entries.length).toBeGreaterThanOrEqual(4);
      expect(work.entries.length).toBeLessThanOrEqual(6);
      expect(work.instruction.length).toBeGreaterThan(20);
      expect(work.conclusion.length).toBeGreaterThan(20);
      for (const entry of work.entries)
        expect(entry.feedback.length).toBeGreaterThan(20);
      if (work.kind === "classify") {
        expect(work.categories.length).toBeGreaterThanOrEqual(2);
        expect(work.categories.length).toBeLessThanOrEqual(4);
        expect(new Set(work.entries.map((entry) => entry.target)).size).toBe(
          work.categories.length,
        );
      } else {
        expect(work.entries.map((entry) => entry.target)).toEqual(
          work.entries.map((_, index) => index),
        );
      }
      for (const level of ["1", "2"] as const) {
        const task = lesson.tasks[level];
        expect(task.hints).toHaveLength(2);
        expect(task.criteria).toHaveLength(3);
        expect(task.prompt.length).toBeGreaterThan(60);
        expect(task.model.length).toBeGreaterThan(120);
      }
      expect(lesson.tasks["1"].prompt).not.toBe(lesson.tasks["2"].prompt);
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
      expect(blob, lesson.id).not.toMatch(/ - \d/);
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
