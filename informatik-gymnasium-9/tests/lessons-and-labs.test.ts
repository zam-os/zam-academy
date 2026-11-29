import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  continuationLesson,
  findLessonById,
  nextLesson,
  previousLesson,
  STAGES,
} from "../src/curriculum/index";
import { quizOrder } from "../src/exercises/quiz-order";
import {
  applyAction,
  clampParam,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
} from "../src/lab/engine";
import type { LabDefinition, LabValues } from "../src/model/types";
import { shiftReferences } from "../src/curriculum/stage-1-funktionen";
import { copiedFormula, copiedValue, modelPrice, specPrice } from "../src/lab/sheet-labs";
import { isUnique, queryRows, TARGETS } from "../src/lab/db-labs";
import { discounted, dispatch, divisorCount, savingsRun } from "../src/lab/oop-labs";
import { NEEDED } from "../src/lab/privacy-labs";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { LESSON_IDS } from "./lesson-ids";

const COVERAGE_CONTENTS = 17;

function must<T>(value: T | undefined | null, label = "expected value"): T {
  if (value === undefined || value === null) throw new Error(label);
  return value;
}

/** Every grid point, or an even sample of at most `limit` of them for very large labs. */
function sampledGrid(lab: LabDefinition, samples: number, limit = 1500): LabValues[] {
  const grid = enumerateLabGrid(lab, samples);
  if (grid.length <= limit) return grid;
  const stride = Math.ceil(grid.length / limit);
  return grid.filter((_, index) => index % stride === 0);
}

const MODULES = ["1", "2", "3", "4"] as const;

describe("LehrplanPLUS Gymnasium Informatik 9 (NTG), Lernbereiche 1–4", () => {
  it("pins all 19 stable lesson ids across four stages, one per Lernbereich, each with its own accent", () => {
    expect(STAGES.map((stage) => stage.module)).toEqual([...MODULES]);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(STAGES.length);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual([...LESSON_IDS]);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(ALL_LESSONS.length);
    for (const stage of STAGES) {
      expect(stage.stageNumber).toBe(MODULES.indexOf(stage.module) + 1);
      for (const lesson of stage.lessons) {
        expect(lesson.module).toBe(stage.module);
        expect(lesson.stageId).toBe(stage.id);
      }
    }
  });

  it("ships complete explanations, quick checks, key terms, workshops and two generators on every lesson", () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.lehrplan, lesson.id).toMatch(/^Inf9 LB [1-4]: /);
      expect(lesson.tracks, lesson.id).toEqual(["NTG"]);
      expect(lesson.explanationHtml.length, lesson.id).toBeGreaterThan(600);
      expect(lesson.explanationHtml, lesson.id).toContain('<div class="example">');
      expect(lesson.explanationHtml, lesson.id).toContain('<div class="merke">');
      expect(lesson.explanationHtml, lesson.id).not.toMatch(/https?:\/\/|youtube|vimeo|<iframe/i);
      expect(lesson.formulas.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(new Set(lesson.exercises.map((g) => g.id)).size, lesson.id).toBe(lesson.exercises.length);
      expect(lesson.lab.goals.length, lesson.id).toBe(3);
      expect(lesson.quiz.options, lesson.id).toHaveLength(3);
      expect(new Set(lesson.quiz.options).size, lesson.id).toBe(3);
      expect(lesson.quiz.explanation.length, lesson.id).toBeGreaterThan(40);
      expect(lesson.requiredCorrect).toBe(3);
      const order = quizOrder(lesson);
      expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2]);
      for (const text of [lesson.explanationHtml, lesson.whyItMatters, lesson.quiz.question, ...lesson.quiz.options]) {
        expect(text, `${lesson.id}: real minus sign`).not.toMatch(/(^|[\s(:=>])-\d/);
      }
      const strippedHtml = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
      expect(strippedHtml, `${lesson.id}: decimal comma`).not.toMatch(/\d\.\d/);
    }
  });

  it("maps every verbatim Kompetenzerwartung and content bullet of Inf9 LB 1–4 to lessons, and covers every lesson", () => {
    expect(coverage.rows).toHaveLength(19);
    expect(coverage.contents).toHaveLength(COVERAGE_CONTENTS);
    expect(coverage.optional_lessons).toEqual([]);
    const seen = new Set<string>();
    for (const row of coverage.rows) {
      expect(MODULES).toContain(row.lb);
      expect(row.competence.length).toBeGreaterThan(30);
      expect(row.evidence.length).toBeGreaterThan(30);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(seen.has(row.competence), `duplicate competence: ${row.competence}`).toBe(false);
      seen.add(row.competence);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = must(findLessonById(id)?.lesson, id);
        expect(lesson.module, `${id} serves ${row.lb}`).toBe(row.lb);
      }
    }
    for (const row of coverage.contents) {
      expect(MODULES).toContain(row.lb);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        must(findLessonById(id)?.lesson, id);
      }
    }
    for (const module of MODULES) {
      expect(coverage.rows.filter((row) => row.lb === module).length, module).toBeGreaterThanOrEqual(2);
    }
    for (const lesson of ALL_LESSONS) {
      expect(
        coverage.rows.some((row) => row.lessons.includes(lesson.id)),
        `${lesson.id} covers at least one competence`,
      ).toBe(true);
    }
  });

  it("navigates cleanly and resolves canonical deep links", () => {
    expect(previousLesson(LESSON_IDS[0])).toBeUndefined();
    expect(nextLesson(LESSON_IDS[0])?.id).toBe(LESSON_IDS[1]);
    expect(previousLesson(LESSON_IDS[1])?.id).toBe(LESSON_IDS[0]);
    expect(nextLesson(LESSON_IDS[LESSON_IDS.length - 1])).toBeUndefined();
    expect(continuationLesson("unknown-id").id).toBe(LESSON_IDS[0]);
    for (const id of LESSON_IDS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash).lessonId).toBe(id);
    }
    expect(parseTrainingDeepLink("#lesson=inf9-sql-abfrage&level=2")).toEqual({
      lessonId: "inf9-sql-abfrage",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=<script>&level=9")).toEqual({});
  });
});

describe("All 19 workshops", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id} (${lesson.lab.kind}) starts open, reaches every goal and renders clean SVG`, () => {
      const lab = lesson.lab;
      const start = defaultLabValues(lab);
      expect(reachedGoals(lab, start), `${lesson.id}: no goal at the start`).toHaveLength(0);
      const grid = lab.witnesses ? [] : sampledGrid(lab, 21, 200000);
      for (const goal of lab.goals) {
        const witness =
          lab.witnesses?.[goal.id] ?? grid.find((values) => goal.check(values, computeReadouts(lab, values)));
        expect(witness, `${lesson.id}: ${goal.text}`).toBeDefined();
        const reached = { ...start, ...must(witness) };
        for (const param of lab.params) {
          expect(clampParam(param, reached[param.key]), `${lesson.id}: witness ${param.key} in range`).toBe(
            reached[param.key],
          );
        }
        expect(goal.check(reached, computeReadouts(lab, reached)), `${lesson.id}: ${goal.id}`).toBe(true);
      }
      for (const values of sampledGrid(lab, 3)) {
        const readouts = computeReadouts(lab, values);
        for (const val of Object.values(readouts)) {
          if (typeof val === "number") expect(Number.isFinite(val)).toBe(true);
          else {
            expect(val).not.toMatch(/\bNaN\b|undefined|Infinity/);
            expect(val, `${lesson.id}: readout minus`).not.toMatch(/(^|[\s(:=])-\d/);
          }
        }
        const svg = lab.view.render(values, readouts);
        expect(svg).toContain('role="img"');
        expect(svg.trim().endsWith("</svg>")).toBe(true);
        expect(svg).not.toMatch(/\bNaN\b|undefined|Infinity/);
        for (const [, text] of svg.matchAll(/>([^<]+)</g)) {
          expect(text, `${lesson.id}: SVG minus`).not.toMatch(/(^|[\s(:=])-\d/);
        }
      }
      for (const action of lab.actions ?? []) {
        const after = applyAction(lab, start, action.id);
        expect(Object.keys(after).sort()).toEqual(Object.keys(start).sort());
      }
    });
  }

  it("lets drag handles move their parameters to finite values", () => {
    const withHandles = ALL_LESSONS.filter((lesson) => Object.keys(lesson.lab.view.handles ?? {}).length > 0);
    expect(withHandles.length).toBeGreaterThanOrEqual(4);
    for (const lesson of withHandles) {
      for (const spec of Object.values(must(lesson.lab.view.handles))) {
        const raw = spec.drag({ x: 250, y: 150 }, defaultLabValues(lesson.lab));
        for (const [key, value] of Object.entries(raw)) {
          const param = must(lesson.lab.params.find((p) => p.key === key), key);
          expect(Number.isFinite(clampParam(param, value ?? 0))).toBe(true);
        }
      }
    }
  });
});

describe("Subject details checked in review", () => {
  it("labels the four stages with the hours of the Fachlehrplan (14 + 10 + 26 + 6 = 56)", () => {
    expect(STAGES.map((stage) => stage.lehrplanLabel)).toEqual([
      "Inf9 LB 1 · ca. 14 Std.",
      "Inf9 LB 2 · ca. 10 Std.",
      "Inf9 LB 3 · ca. 26 Std.",
      "Inf9 LB 4 · ca. 6 Std.",
    ]);
  });

  it("copies cell references like a spreadsheet: relative parts move, $ parts stay", () => {
    expect(shiftReferences("=B2*$E$1", 0, 3)).toBe("=B5*$E$1");
    expect(shiftReferences("=SUMME(B3:C3)*$H$1", 2, 1)).toBe("=SUMME(D4:E4)*$H$1");
    expect(copiedFormula(1, 3)).toBe("=B3*E2");
    expect(copiedValue(1, 3, 28)).toBe(0);
    expect(copiedValue(2, 5, 28)).toBe(15 * 28);
  });

  it("keeps the worked examples of the explanations true", () => {
    // Klassenfahrt: (300 + 10 · 20) / 20 = 25
    const chain = must(findLessonById("inf9-verkettung")).lesson;
    expect(computeReadouts(chain.lab, { wiring: 1, bus: 300, eintritt: 10, anzahl: 20 }).proPerson).toBe("25 €");
    // Schwimmbad: the faulty <=18 charges 4 € at 18, the fixed formula 8 €
    expect(modelPrice(18, false)).toBe(4);
    expect(modelPrice(18, true)).toBe(8);
    expect(specPrice(18)).toBe(8);
    // Ort = 'Au' gives Huber Lena, Schmid Paul, Wagner Ben; Sparte = 'Tennis' gives three members
    expect(queryRows(2).map((m) => `${m.Name} ${m.Vorname}`)).toEqual(["Huber Lena", "Schmid Paul", "Wagner Ben"]);
    expect(queryRows(4)).toHaveLength(3);
    // Geburtsjahr >= 2010 AND NOT Sparte = 'Fußball': Lena Huber and Max Huber
    expect(TARGETS.jungOhneFussball).toEqual([1, 5]);
    expect(isUnique("Name")).toBe(false);
    expect(isUnique("MitgliedNr")).toBe(true);
    // Sparplan: 10 € start, 25 € per month, goal 200 € → 8 passes, 210 €
    expect(savingsRun(10, 25, 200)).toEqual({ months: 8, end: 210 });
    // zaehle(6) = 4; start 2 and i < n → 2; prime 13 → 0
    expect(divisorCount(6, 1, false)).toBe(4);
    expect(divisorCount(6, 2, true)).toBe(2);
    expect(divisorCount(13, 2, true)).toBe(0);
    // The modified loop counts the divisors other than 1 and n: 12 → 2, 3, 4, 6
    expect(divisorCount(12, 2, true)).toBe(4);
    // preisMitRabatt(25) at preis 80 returns 60 with int arithmetic
    expect(discounted(80, 25)).toBe(60);
    expect(discounted(50, 15)).toBe(43);
  });

  it("dispatches overridden methods to the subclass and inherited ones to Tier", () => {
    expect(dispatch({ typ: 2, methode: 1, hundEigen: 2, katzeEigen: 1 })).toEqual({ output: '"Wuff"', ranIn: "Hund" });
    expect(dispatch({ typ: 3, methode: 1, hundEigen: 2, katzeEigen: 1 })).toEqual({ output: '"..."', ranIn: "Tier" });
    expect(dispatch({ typ: 2, methode: 2, hundEigen: 2, katzeEigen: 2 }).ranIn).toBe("Tier");
  });

  it("asks each role in the club database for exactly what its task needs", () => {
    const rights = must(findLessonById("inf9-datenschutz-alltag")).lesson.lab;
    const exact = computeReadouts(rights, { ...NEEDED });
    expect([exact.zuviel, exact.zuwenig]).toEqual(["0 Rechte", "0 Rechte"]);
    expect(reachedGoals(rights, { ...NEEDED })).toHaveLength(3);
  });
});
