import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { SOURCES } from "../src/curriculum/sources";
import { checkAnswer } from "../src/exercises/checker";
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
  ausgleichsGerade,
  begegnung,
  beschleunigtGeschwindigkeit,
  beschleunigtPosition,
  beschleunigtTabelle,
  diagrammFlaeche,
  diagrammSteigung,
  diagrammWert,
  fallDaten,
  fallMitLuft,
  fallOhneLuft,
  fallZeit,
  gleichfoermigPosition,
  gleichfoermigTabelle,
  LUFT_VEND,
  messReihe,
  proportionalitaetskonstante,
  sprintS,
  sprintTime,
  sprintV,
  sprintVmittel,
  STROBO_BILDER,
  stroboSequence,
  wurfEndvektor,
  wurfFallzeit,
  wurfReichweite,
} from "../src/models/bw";
import { bodies, figures } from "../src/ui/bw";
import { renderModel } from "../src/ui/models";
import { checkWorkshop, initialOrder } from "../src/workshop";
import bwLessons from "../src/curriculum/lessons-bw.json";
import type { Lesson } from "../src/model/types";

const G_EARTH = 9.81;

/** The ten lessons of the Etappe Bewegung and their model kinds. */
const BW_LESSONS = bwLessons as unknown as Lesson[];
const BW_MODELS: ModelKind[] = [
  "strobo",
  "gleichfoermig",
  "beschleunigt",
  "diagramm",
  "sprint",
  "begegnung",
  "fall",
  "wurf",
  "proportional",
];
const BW_CALCULATIONS: CalculationKind[] = [
  "strobo",
  "gleichfoermig",
  "beschleunigt",
  "diagramm",
  "sprint",
  "begegnung",
  "fall",
  "wurf",
  "proportional",
];
const lessonOf = (kind: ModelKind) =>
  BW_LESSONS.find((lesson) => lesson.model === kind)!;

describe("physical invariants of the models", () => {
  it("reads the strobe picture: constant gaps, and a smaller mean on a curved path", () => {
    const gerade = stroboSequence(0.05, 10, false);
    expect(gerade.punkte).toHaveLength(STROBO_BILDER);
    expect(gerade.tGesamt).toBeCloseTo(0.25, 10);
    for (const schritt of gerade.schritte) expect(schritt).toBeCloseTo(0.5, 10);
    expect(gerade.strecke).toBeCloseTo(2.5, 10);
    expect(gerade.bogen).toBeCloseTo(2.5, 10);
    expect(gerade.vMittel).toBeCloseTo(10, 10);
    expect(gerade.vMomentan[0]).toBeCloseTo(10, 10);
    const krumm = stroboSequence(0.05, 10, true);
    // The chord is slightly shorter than the arc, so the estimate is a little below v.
    for (const v of krumm.vMomentan) {
      expect(v).toBeLessThan(10);
      expect(v).toBeGreaterThan(9.99);
    }
    expect(krumm.vMittel).toBeLessThan(10);
    expect(krumm.vMittel).toBeGreaterThan(9.9);
    expect(krumm.bogen).toBeCloseTo(2.5, 10);
    // The chord is a little shorter than the arc.
    expect(krumm.schritte[0]).toBeLessThan(0.5);
    expect(krumm.schritte[0]).toBeGreaterThan(0.49);
  });
  it("keeps the uniform and the uniformly accelerated motion consistent", () => {
    expect(gleichfoermigPosition(10, 5, 4)).toBe(30);
    expect(gleichfoermigPosition(10, -5, 4)).toBe(-10);
    expect(beschleunigtPosition(0, 0, 2, 3)).toBe(9);
    expect(beschleunigtPosition(0, 4, -2, 3)).toBe(3);
    expect(beschleunigtGeschwindigkeit(4, -2, 3)).toBe(-2);
    // The table is the integral of the velocity table.
    const rows = beschleunigtTabelle(0, 0, 2, 10);
    for (let i = 1; i < rows.length; i++) {
      const mittel = (rows[i].v + rows[i - 1].v) / 2;
      expect(rows[i].x - rows[i - 1].x).toBeCloseTo(mittel, 8);
    }
    expect(gleichfoermigTabelle(0, 3, 4)).toHaveLength(5);
  });
  it("reads slope and area of the three diagrams", () => {
    expect(diagrammWert(0, 10, 2, 3)).toBeCloseTo(39, 10);
    expect(diagrammWert(1, 10, 2, 3)).toBeCloseTo(16, 10);
    expect(diagrammWert(2, 10, 2, 3)).toBeCloseTo(2, 10);
    expect(diagrammSteigung(1, 10, 2, 0)).toBeCloseTo(2, 10);
    expect(diagrammSteigung(0, 10, 2, 0)).toBeCloseTo(10, 10);
    // The area under the t-v diagram is the distance.
    expect(diagrammFlaeche(1, 10, 2, 4)).toBeCloseTo(56, 10);
    // The area under the t-a diagram is the change of velocity.
    expect(diagrammFlaeche(2, 0, 2, 4)).toBeCloseTo(8, 10);
  });
  it("describes the sprint in three phases", () => {
    expect(sprintTime(10, 2)).toBeCloseTo(11, 10);
    expect(sprintVmittel(10, 2)).toBeCloseTo(100 / 11, 10);
    expect(sprintV(0, 10, 2, 3)).toBeCloseTo(0, 10);
    expect(sprintV(2, 10, 2, 3)).toBeCloseTo(10, 10);
    expect(sprintV(8, 10, 2, 3)).toBeCloseTo(10, 10);
    expect(sprintV(13, 10, 2, 3)).toBeCloseTo(10 - (10 / 3) * 2, 10);
    expect(sprintV(20, 10, 2, 3)).toBeCloseTo(0, 10);
    expect(sprintS(11, 10, 2, 3)).toBeCloseTo(100, 6);
    expect(sprintS(14, 10, 2, 3)).toBeCloseTo(115, 6);
    // Faster runners need less time.
    expect(sprintTime(12, 4)).toBeLessThan(sprintTime(8, 1));
  });
  it("adds the speeds for a meeting and subtracts them for an overtaking", () => {
    const treffen = begegnung(0, 15, 5, 200);
    expect(treffen.b.v).toBeCloseTo(-20, 10);
    expect(treffen.relativ).toBeCloseTo(35, 10);
    expect(treffen.zeit).toBeCloseTo(200 / 35, 10);
    expect(treffen.ort).toBeCloseTo(
      treffen.a.x0 + treffen.a.v * treffen.zeit,
      8,
    );
    const ueberholen = begegnung(1, 20, 10, 150);
    expect(ueberholen.b.v).toBeCloseTo(30, 10);
    expect(ueberholen.relativ).toBeCloseTo(10, 10);
    expect(ueberholen.zeit).toBeCloseTo(15, 10);
    // Both vehicles stand on the same place at that moment.
    expect(ueberholen.a.x0 + ueberholen.a.v * ueberholen.zeit).toBeCloseTo(
      ueberholen.b.x0 + ueberholen.b.v * ueberholen.zeit,
      8,
    );
  });
  it("falls with and without air resistance", () => {
    expect(fallOhneLuft(0, 2).v).toBeCloseTo(2 * G_EARTH, 10);
    expect(fallOhneLuft(0, 2).s).toBeCloseTo(0.5 * G_EARTH * 4, 10);
    expect(fallMitLuft(0, 2).v).toBeLessThan(fallOhneLuft(0, 2).v);
    expect(fallMitLuft(0, 2).v).toBeGreaterThan(0);
    expect(LUFT_VEND).toBeCloseTo(G_EARTH / 0.25, 10);
    expect(fallZeit(20, 0, false)).toBeCloseTo(Math.sqrt(40 / G_EARTH), 6);
    expect(fallZeit(20, 0, true)).toBeGreaterThan(fallZeit(20, 0, false));
    expect(fallDaten(20, true, 0).vImpact).toBeLessThan(
      fallDaten(20, false, 0).vImpact,
    );
    expect(fallDaten(20, false, 0).tFall).toBeCloseTo(
      fallZeit(20, 0, false),
      9,
    );
    // An initial speed shortens the fall.
    expect(fallZeit(20, 5, false)).toBeLessThan(fallZeit(20, 0, false));
    expect(fallZeit(0, 0, false)).toBe(0);
  });
  it("superposes the two movements of the horizontal throw", () => {
    expect(wurfFallzeit(4.905)).toBeCloseTo(1, 6);
    expect(wurfReichweite(12, 4.905)).toBeCloseTo(12, 6);
    const ende = wurfEndvektor(12, 4.905);
    expect(ende.vx).toBeCloseTo(12, 10);
    expect(ende.vy).toBeCloseTo(G_EARTH, 6);
    expect(ende.v).toBeCloseTo(Math.sqrt(144 + G_EARTH ** 2), 6);
    expect(ende.winkel).toBeCloseTo(
      (Math.atan2(G_EARTH, 12) * 180) / Math.PI,
      6,
    );
    // A higher throw flies longer.
    expect(wurfReichweite(12, 10)).toBeGreaterThan(wurfReichweite(12, 2));
  });
  it("turns a measurement series into a proportionality", () => {
    const genau = messReihe(2, 0, 10);
    expect(genau).toHaveLength(6);
    expect(genau[0].v).toBeCloseTo(0, 10);
    expect(genau[3].t).toBeCloseTo(6, 10);
    expect(genau[3].v).toBeCloseTo(12, 10);
    expect(genau[3].s).toBeCloseTo(0.5 * 2 * 36, 10);
    expect(messReihe(2, 8, 10)).toEqual(messReihe(2, 8, 10));
    const gerade = ausgleichsGerade(genau.map((r) => ({ x: r.t, y: r.v })));
    expect(gerade.steigung).toBeCloseTo(2, 8);
    expect(gerade.abschnitt).toBeCloseTo(0, 8);
    const faktor = proportionalitaetskonstante(
      genau.map((r) => ({ x: r.t2, y: r.s })),
    );
    expect(faktor).toBeCloseTo(1, 10);
    // The scattered series stays close to the ideal one.
    const streu = messReihe(2, 8, 10);
    streu.forEach((row, i) => {
      expect(Math.abs(row.v - genau[i].v)).toBeLessThanOrEqual(
        Math.abs(2 * genau[i].v) * 0.08 + 1e-9,
      );
    });
  });
  it("keeps every model function finite on the edges of the slider range", () => {
    for (const dt of [0.02, 0.1]) {
      for (const v of [1, 20]) {
        for (const gekruemmt of [false, true]) {
          const d = stroboSequence(dt, v, gekruemmt);
          expect(Number.isFinite(d.vMittel)).toBe(true);
          expect(Number.isFinite(d.strecke)).toBe(true);
          for (const schritt of d.schritte)
            expect(Number.isFinite(schritt)).toBe(true);
        }
      }
    }
    for (const a of [-8, 0, 8]) {
      expect(Number.isFinite(beschleunigtPosition(0, 0, a, 20))).toBe(true);
      expect(Number.isFinite(beschleunigtGeschwindigkeit(0, a, 20))).toBe(true);
      expect(Number.isFinite(diagrammFlaeche(1, 0, a, 20))).toBe(true);
    }
    for (const vA of [5, 30]) {
      for (const dv of [1, 20]) {
        for (const abstand of [50, 300]) {
          for (const situation of [0, 1]) {
            const d = begegnung(situation, vA, dv, abstand);
            expect(Number.isFinite(d.zeit)).toBe(true);
            expect(d.zeit).toBeGreaterThan(0);
            expect(Number.isFinite(d.ort)).toBe(true);
          }
        }
      }
    }
    for (const hoehe of [1, 20]) {
      for (const luft of [false, true]) {
        for (const v0 of [0, 10]) {
          const d = fallDaten(hoehe, luft, v0);
          expect(Number.isFinite(d.tFall)).toBe(true);
          expect(Number.isFinite(d.vImpact)).toBe(true);
          expect(d.tFall).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe("model controls and comparison situations", () => {
  for (const kind of BW_MODELS) {
    it(`${kind}: parameters, at least two comparisons, reachable and renderable`, () => {
      const params = PARAMS[kind];
      const scenarios = MODEL_SCENARIOS[kind];
      expect(params.length).toBeGreaterThanOrEqual(2);
      expect(params.length).toBeLessThanOrEqual(5);
      expect(scenarios.length).toBeGreaterThanOrEqual(2);
      const lesson = lessonOf(kind);
      expect(lesson).toBeDefined();
      expect(modelReady(kind, [])).toBe(false);
      const states = scenarios.map((s) => JSON.stringify(s.values));
      expect(new Set(states).size).toBe(scenarios.length);
      expect(new Set(scenarios.map((s) => s.id)).size).toBe(scenarios.length);
      let seen: string[] = [];
      for (const scenario of scenarios) {
        expect(modelReady(kind, seen)).toBe(false);
        const state = applyScenario(kind, initialModelState(), scenario.id);
        expect(state.selected).toBe(scenario.id);
        seen = recordExploration(kind, seen, scenario.id);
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
        const html = renderModel(lesson, seen, state);
        expect(html).not.toMatch(/NaN|Infinity|undefined/);
        expect(html).toContain('class="panel exploration"');
      }
      expect(modelReady(kind, seen)).toBe(true);
    });
  }
  it("renders every slider grid without NaN and with an accessible drawing", () => {
    for (const kind of BW_MODELS) {
      const lesson = lessonOf(kind);
      const params = PARAMS[kind];
      const points = params.length >= 4 ? 3 : params.length === 3 ? 4 : 6;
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
          const html = renderModel(lesson, [], { selected: "", values });
          expect(html, `${kind} ${JSON.stringify(values)}`).not.toMatch(
            /NaN|Infinity|undefined|>–</,
          );
          expect(html).toContain('role="img"');
          expect(html).toContain("aria-label=");
          return;
        }
        for (const value of grid[index])
          walk(index + 1, { ...values, [params[index].key]: value });
      };
      walk(0, {});
    }
  });
  it("names in the legend only the colours the drawing uses", () => {
    for (const kind of BW_MODELS) {
      const figure = figures[kind]!(modelValues(kind, initialModelState()));
      const body = bodies[kind]!(modelValues(kind, initialModelState()));
      expect(figure.label.length).toBeGreaterThanOrEqual(60);
      expect(body.length).toBeGreaterThan(20);
      expect(figure.body).not.toMatch(/NaN|Infinity|undefined/);
      expect(figure.legend.length).toBeGreaterThan(0);
      for (const [tone] of figure.legend)
        expect(figure.body).toMatch(new RegExp(`q-${tone}(?![a-z])`));
    }
  });
});

describe("numeric tasks of the Etappe Bewegung", () => {
  it("gives every calculation kind of this Etappe exactly one lesson", () => {
    const used = BW_LESSONS.map((lesson) => lesson.calculation);
    expect(used.sort()).toEqual([...BW_CALCULATIONS, "bw-schraeg"].sort());
    const models = BW_LESSONS.map((lesson) => lesson.model);
    expect(models.sort()).toEqual([...BW_MODELS, "bw-schraeg"].sort());
  });
  for (const kind of BW_CALCULATIONS)
    for (const level of [1, 2] as Level[])
      it(`${kind} level ${level}: 80 seeds, German rounding, no foreign number`, () => {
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
          // German learner text: decimal comma, real minus, "·" for products.
          expect(task.prompt).not.toMatch(/\d\.\d/);
          expect(task.solutionHtml).not.toMatch(/\d\.\d/);
          expect(task.prompt).not.toMatch(/\d \* \d/);
          expect(task.prompt + task.solutionHtml).not.toMatch(/NaN|undefined/);
          const rounded = task.answer.toFixed(task.digits).replace(".", ",");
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
  it("changes the task with the level", () => {
    for (const kind of BW_CALCULATIONS)
      for (let seed = 1; seed <= 80; seed++) {
        const one = makeExercise(kind, createRng(seed), 1);
        const two = makeExercise(kind, createRng(seed), 2);
        expect(one.prompt).not.toBe(two.prompt);
        expect(one.formulaHint).not.toBe(two.formulaHint);
      }
  });
});

describe("lessons of the Etappe Bewegung", () => {
  it("holds ten lessons with model and calculation", () => {
    expect(BW_LESSONS).toHaveLength(10);
    expect(BW_LESSONS.map((lesson) => lesson.id)).toEqual([
      "bw-stroboskop",
      "bw-gleichfoermig",
      "bw-beschleunigt",
      "bw-diagramme",
      "bw-nicht-konstant",
      "bw-verkehr",
      "bw-freier-fall",
      "bw-wurf",
      "bw-schraeg",
      "bw-versuch",
    ]);
    for (const lesson of BW_LESSONS) {
      expect(lesson.model).toBeDefined();
      expect(lesson.calculation).toBeDefined();
      expect(lesson.optional).toBeUndefined();
      // The lessons are part of the app's lesson list.
      expect(LESSONS.find((entry) => entry.id === lesson.id)).toBeDefined();
    }
    expect(
      BW_LESSONS.find((l) => l.id === "bw-nicht-konstant")!.stages,
    ).toEqual({
      T: "bw",
    });
    expect(BW_LESSONS.find((l) => l.id === "bw-wurf")!.stages).toEqual({
      T: "bw",
    });
    expect(BW_LESSONS.find((l) => l.id === "bw-versuch")!.stages).toEqual({
      T: "bw",
      ABU: "bw",
    });
  });
  for (const lesson of BW_LESSONS)
    it(`${lesson.id}: explanation, example, formulas, quiz and a solvable workshop`, () => {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(
        lesson.paragraphs.filter((p) => p.startsWith("Beispiel: ")).length,
      ).toBe(1);
      for (const paragraph of lesson.paragraphs) {
        expect(paragraph.length).toBeGreaterThan(20);
        expect(paragraph).not.toMatch(/<[a-z/]/i);
      }
      expect(lesson.intro.length).toBeGreaterThan(20);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(lesson.formulas?.length).toBeGreaterThanOrEqual(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(lesson.quiz.question.trim().endsWith("?")).toBe(true);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
      const track = Object.keys(lesson.stages)[0];
      expect(lesson.sourceIds).toContain(
        track === "T" ? "lp-t-bw" : "lp-abu-bw",
      );
      for (const source of lesson.sourceIds)
        expect(SOURCES.some((entry) => entry.id === source)).toBe(true);
      for (const level of [1, 2] as const) {
        const task = lesson.tasks[level];
        expect(task.prompt.length).toBeGreaterThan(60);
        expect(task.model.length).toBeGreaterThan(60);
        expect(task.hints).toHaveLength(2);
        expect(task.criteria).toHaveLength(3);
        expect(task.model).not.toMatch(/<[a-z/]/i);
      }
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      const work = lesson.workshop;
      const solution =
        work.kind === "timeline"
          ? work.entries.map((_, i) => i)
          : work.entries.map((entry) => entry.target);
      expect(work.entries.length).toBeGreaterThanOrEqual(4);
      expect(work.entries.length).toBeLessThanOrEqual(6);
      expect(checkWorkshop(work, solution).every(Boolean)).toBe(true);
      expect(checkWorkshop(work, []).some(Boolean)).toBe(false);
      if (work.kind === "timeline") {
        expect(work.entries.map((entry) => entry.target)).toEqual(solution);
        expect(initialOrder(work, lesson.id)).not.toEqual(solution);
      } else {
        expect(work.categories.length).toBeGreaterThanOrEqual(2);
        expect(work.categories.length).toBeLessThanOrEqual(4);
        expect(new Set(work.entries.map((entry) => entry.target)).size).toBe(
          work.categories.length,
        );
        for (const entry of work.entries)
          expect(entry.target).toBeLessThan(work.categories.length);
      }
      for (const entry of work.entries)
        expect(entry.feedback.length).toBeGreaterThan(20);
      // German learner text: decimal comma, real minus, "·" for products.
      const text = JSON.stringify({ ...lesson, period: "" });
      expect(text).not.toMatch(/\d\.\d/);
      expect(text).not.toMatch(/\d \* \d/);
      expect(text).not.toMatch(/ - \d/);
    });
  it("does not claim a real experiment in the ABU lesson on experiments", () => {
    const versuch = BW_LESSONS.find((lesson) => lesson.id === "bw-versuch")!;
    const text = versuch.paragraphs.join(" ");
    expect(text).toContain("Unterricht");
    expect(text).not.toMatch(/du hast gemessen|wir haben gemessen/);
  });
});
