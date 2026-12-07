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
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { LESSON_IDS } from "./lesson-ids";

const COVERAGE_ROWS = 26;
const COVERAGE_CONTENTS = 26;
const MODULES = ["1", "2", "3", "4", "5", "6", "7"] as const;
const OPTIONAL_MODULES = ["3", "4", "5", "6"] as const;
/** The largest parameter grid a goal search may enumerate. */
const GRID_LIMIT = 250_000;

function must<T>(value: T | undefined | null, label = "expected value"): T {
  if (value === undefined || value === null) throw new Error(label);
  return value;
}

/** Every grid point, or an even sample of at most $limit of them. */
function sampledGrid(lab: LabDefinition, samples: number, limit = GRID_LIMIT): LabValues[] {
  const grid = enumerateLabGrid(lab, samples);
  if (grid.length <= limit) return grid;
  const stride = Math.ceil(grid.length / limit);
  return grid.filter((_, index) => index % stride === 0);
}

/**
 * The grid a goal search may walk: labs with witnesses skip the search, and a
 * lab whose grid is too large must say where its goals are reached.
 */
function goalGrid(lab: LabDefinition): LabValues[] {
  if (lab.witnesses) return [];
  const size = lab.params.reduce(
    (total, param) =>
      total *
      (param.type === "choice" ? param.options.length : param.type === "state" ? 1 : 21),
    1,
  );
  expect(
    size,
    `${lab.kind}: parameter grid too large for a search, add witnesses`,
  ).toBeLessThanOrEqual(GRID_LIMIT);
  return sampledGrid(lab, 21);
}

describe("LehrplanPLUS Fachoberschule KIT 11, Lernbereiche 1–7", () => {
  it("pins all 28 stable lesson ids across seven stages, one per Lernbereich, each with its own accent", () => {
    expect(STAGES.map((stage) => stage.module)).toEqual([...MODULES]);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(STAGES.length);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual([...LESSON_IDS]);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(ALL_LESSONS.length);
    for (const stage of STAGES) {
      expect(stage.stageNumber).toBe(MODULES.indexOf(stage.module) + 1);
      expect(stage.lessons).toHaveLength(4);
      for (const lesson of stage.lessons) {
        expect(lesson.module).toBe(stage.module);
        expect(lesson.stageId).toBe(stage.id);
      }
    }
  });

  it("ships complete explanations, quick checks, key terms, workshops and two generators on every lesson", () => {
    for (const lesson of ALL_LESSONS) {
      expect(lesson.lehrplan, lesson.id).toMatch(/^KIT11 LB [1-7]: /);
      expect(lesson.explanationHtml.length, lesson.id).toBeGreaterThan(600);
      expect(lesson.explanationHtml, lesson.id).toContain('<div class="example">');
      expect(lesson.explanationHtml, lesson.id).toContain('<div class="merke">');
      expect(lesson.explanationHtml, lesson.id).not.toMatch(/https?:\/\/|youtube|vimeo|<iframe/i);
      expect(lesson.formulas.length, lesson.id).toBeGreaterThanOrEqual(3);
      expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(2);
      expect(new Set(lesson.exercises.map((g) => g.id)).size, lesson.id).toBe(
        lesson.exercises.length,
      );
      expect(lesson.lab.goals.length, lesson.id).toBe(3);
      expect(lesson.quiz.options, lesson.id).toHaveLength(3);
      expect(new Set(lesson.quiz.options).size, lesson.id).toBe(3);
      expect(lesson.quiz.explanation.length, lesson.id).toBeGreaterThan(40);
      expect(lesson.requiredCorrect).toBe(3);
      const order = quizOrder(lesson);
      expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2]);
      for (const text of [
        lesson.explanationHtml,
        lesson.whyItMatters,
        lesson.quiz.question,
        ...lesson.quiz.options,
      ]) {
        expect(text, `${lesson.id}: real minus sign`).not.toMatch(
          /(^|[\s(:=>])-\d/,
        );
      }
      const strippedHtml = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
      expect(strippedHtml, `${lesson.id}: decimal comma`).not.toMatch(/\d\.\d/);
    }
  });

  it("separates the labels of example and key rule from their text", () => {
    for (const lesson of ALL_LESSONS) {
      for (const match of lesson.explanationHtml.matchAll(/<\/strong>(.)/g)) {
        const next = match[1] ?? "";
        expect([" ", "<"].includes(next), `${lesson.id}: a label runs into its text`).toBe(
          true,
        );
      }
    }
  });

  it("maps every verbatim Kompetenzerwartung and content bullet of KIT11 LB 1–7 to lessons, and covers every lesson", () => {
    expect(coverage.rows).toHaveLength(COVERAGE_ROWS);
    expect(coverage.contents).toHaveLength(COVERAGE_CONTENTS);
    expect(coverage.optional_lessons).toEqual(
      ALL_LESSONS.filter((lesson) =>
        (OPTIONAL_MODULES as readonly string[]).includes(lesson.module),
      ).map((lesson) => lesson.id),
    );
    const seen = new Set<string>();
    for (const row of coverage.rows) {
      expect(MODULES).toContain(row.lb);
      expect(row.competence.length).toBeGreaterThan(30);
      expect(row.evidence.length).toBeGreaterThan(30);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(seen.has(row.competence), `duplicate competence: ${row.competence}`).toBe(
        false,
      );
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
      expect(
        coverage.rows.filter((row) => row.lb === module).length,
        module,
      ).toBeGreaterThanOrEqual(3);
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
    expect(parseTrainingDeepLink("#lesson=kit11-ki-begriff&level=2")).toEqual({
      lessonId: "kit11-ki-begriff",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=<script>&level=9")).toEqual({});
  });
});

describe("All 28 workshops", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id} (${lesson.lab.kind}) starts open, reaches every goal and renders clean SVG`, () => {
      const lab = lesson.lab;
      const start = defaultLabValues(lab);
      expect(reachedGoals(lab, start), `${lesson.id}: no goal at the start`).toHaveLength(0);
      const grid = goalGrid(lab);
      for (const goal of lab.goals) {
        const witness =
          lab.witnesses?.[goal.id] ??
          grid.find((values) => goal.check(values, computeReadouts(lab, values)));
        expect(witness, `${lesson.id}: ${goal.text}`).toBeDefined();
        const reached = { ...start, ...must(witness) };
        for (const param of lab.params) {
          expect(
            clampParam(param, reached[param.key]),
            `${lesson.id}: witness ${param.key} in range`,
          ).toBe(reached[param.key]);
        }
        expect(
          goal.check(reached, computeReadouts(lab, reached)),
          `${lesson.id}: ${goal.id}`,
        ).toBe(true);
      }
      for (const values of sampledGrid(lab, 3)) {
        const readouts = computeReadouts(lab, values);
        for (const val of Object.values(readouts)) {
          if (typeof val === "number") expect(Number.isFinite(val)).toBe(true);
          else {
            expect(val).not.toMatch(/\bNaN\b|undefined|Infinity/);
            expect(val, `${lesson.id}: readout minus`).not.toMatch(
              /(^|[\s(:=])-\d/,
            );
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
    const withHandles = ALL_LESSONS.filter(
      (lesson) => Object.keys(lesson.lab.view.handles ?? {}).length > 0,
    );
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
  it("labels the seven stages with the hours of the Fachlehrplan (12 + 8 + 12 + 12 + 12 + 12 + 12 = 80)", () => {
    expect(STAGES.map((stage) => stage.lehrplanLabel)).toEqual([
      "KIT11 LB 1 · ca. 12 Std.",
      "KIT11 LB 2 · ca. 8 Std.",
      "KIT11 LB 3 (optional) · ca. 12 Std.",
      "KIT11 LB 4 (optional) · ca. 12 Std.",
      "KIT11 LB 5 (optional) · ca. 12 Std.",
      "KIT11 LB 6 (optional) · ca. 12 Std.",
      "KIT11 LB 7 · ca. 12 Std.",
    ]);
  });

  it("marks exactly the four optional Lernbereiche of the Fachlehrplan", () => {
    for (const stage of STAGES) {
      const optional = (OPTIONAL_MODULES as readonly string[]).includes(stage.module);
      expect(stage.lehrplanLabel.includes("(optional)"), stage.id).toBe(optional);
    }
  });

  it("keeps the worked example of the prompt workshop true", () => {
    const prompt = must(findLessonById("kit11-sprachmodelle")).lesson.lab;
    expect(computeReadouts(prompt, { rolle: 3, aufgabe: 3, kontext: 3, format: 3 }).punkte).toBe(8);
    expect(
      computeReadouts(prompt, { rolle: 1, aufgabe: 1, kontext: 1, format: 1 }).bewertung,
    ).toBe("unbrauchbar: ohne Aufgabe weiß das Modell nicht, was es tun soll");
  });
});
