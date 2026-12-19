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
  withChanges,
} from "../src/lab/engine";
import { readMark } from "../src/lab/array-lab";
import { tryBooking } from "../src/lab/booking-lab";
import { insertMember, membersLab, removeMember } from "../src/lab/member-lab";
import { queryLibrary } from "../src/lab/query-lab";
import type { LabDefinition, LabValues } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { LESSON_IDS } from "./lesson-ids";

const COVERAGE_CONTENTS = 13;

function must<T>(value: T | undefined | null, label = "expected value"): T {
  if (value === undefined || value === null) throw new Error(label);
  return value;
}

/** Every grid point, or an even sample of at most `limit` of them for very large labs. */
function sampledGrid(
  lab: LabDefinition,
  samples: number,
  limit = 1500,
): LabValues[] {
  const grid = enumerateLabGrid(lab, samples);
  if (grid.length <= limit) return grid;
  const stride = Math.ceil(grid.length / limit);
  return grid.filter((_, index) => index % stride === 0);
}

const MODULES = ["1", "2", "3"] as const;

describe("LehrplanPLUS Gymnasium Informatik 10 (NTG), Lernbereiche 1–3", () => {
  it("pins all 16 stable lesson ids across three stages, one per Lernbereich, each with its own accent", () => {
    expect(STAGES.map((stage) => stage.module)).toEqual([...MODULES]);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(
      STAGES.length,
    );
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual([...LESSON_IDS]);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(
      ALL_LESSONS.length,
    );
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
      expect(lesson.lehrplan, lesson.id).toMatch(/^Inf10 LB [1-3]: /);
      expect(lesson.tracks, lesson.id).toEqual(["NTG"]);
      expect(lesson.explanationHtml.length, lesson.id).toBeGreaterThan(600);
      expect(lesson.explanationHtml, lesson.id).toContain(
        '<div class="example">',
      );
      expect(lesson.explanationHtml, lesson.id).toContain(
        '<div class="merke">',
      );
      expect(lesson.explanationHtml, lesson.id).not.toMatch(
        /https?:\/\/|youtube|vimeo|<iframe/i,
      );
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
        expect(
          text.replace(/<pre>[\s\S]*?<\/pre>/g, ""),
          `${lesson.id}: real minus sign`,
        ).not.toMatch(/(^|[\s(:=>])-\d/);
      }
      const strippedHtml = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
      expect(strippedHtml, `${lesson.id}: decimal comma`).not.toMatch(/\d\.\d/);
    }
  });

  it("maps every verbatim Kompetenzerwartung and content bullet of Inf10 LB 1–3 to lessons, and covers every lesson", () => {
    expect(coverage.rows).toHaveLength(15);
    expect(coverage.contents).toHaveLength(COVERAGE_CONTENTS);
    expect(coverage.optional_lessons).toEqual([]);
    const seen = new Set<string>();
    for (const row of coverage.rows) {
      expect(MODULES).toContain(row.lb);
      expect(row.competence.length).toBeGreaterThan(30);
      expect(row.evidence.length).toBeGreaterThan(30);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(
        seen.has(row.competence),
        `duplicate competence: ${row.competence}`,
      ).toBe(false);
      seen.add(row.competence);
      expect(row.lessons.length).toBeGreaterThan(0);
      expect(
        row.lessons.some((id) => findLessonById(id)?.lesson.module === row.lb),
      ).toBe(true);
      for (const id of row.lessons) {
        const lesson = must(findLessonById(id)?.lesson, id);
        expect(
          Number(lesson.module),
          `${id} serves or builds on LB ${row.lb}`,
        ).toBeGreaterThanOrEqual(Number(row.lb));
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
      ).toBeGreaterThanOrEqual(2);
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
      expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash).lessonId).toBe(
        id,
      );
    }
    expect(parseTrainingDeepLink("#lesson=inf10-sql-join&level=2")).toEqual({
      lessonId: "inf10-sql-join",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=<script>&level=9")).toEqual({});
  });
});

describe("All 16 workshops", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id} (${lesson.lab.kind}) starts open, reaches every goal and renders clean SVG`, () => {
      const lab = lesson.lab;
      const start = defaultLabValues(lab);
      expect(
        reachedGoals(lab, start),
        `${lesson.id}: no goal at the start`,
      ).toHaveLength(0);
      const grid = lab.witnesses ? [] : sampledGrid(lab, 21, 200000);
      for (const goal of lab.goals) {
        const witness =
          lab.witnesses?.[goal.id] ??
          grid.find((values) =>
            goal.check(values, computeReadouts(lab, values)),
          );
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
});

describe("Grade 10 examples", () => {
  it("uses the official 17, 27 and 12 hour stages", () => {
    expect(STAGES.map((stage) => stage.lehrplanLabel)).toEqual([
      "Inf10 LB 1 · ca. 17 Std.",
      "Inf10 LB 2 · ca. 27 Std.",
      "Inf10 LB 3 · ca. 12 Std.",
    ]);
    expect(coverage.rows.map((row) => row.track)).toEqual(
      Array(15).fill("NTG"),
    );
  });
});

describe("Interactive models", () => {
  it("matches the library JOIN and Boolean filter examples", () => {
    expect(queryLibrary("member", 0).map((row) => row.id)).toEqual([
      11, 13, 12, 14,
    ]);
    expect(queryLibrary("loan", 0)).toEqual([]);
    expect(queryLibrary("all", 0)).toHaveLength(12);
    expect(queryLibrary("member", 1).map((row) => row.id)).toEqual([11, 12]);
    expect(queryLibrary("member", 2).map((row) => row.id)).toEqual([11]);
    expect(queryLibrary("member", 3).map((row) => row.id)).toEqual([
      11, 12, 14,
    ]);
    expect(queryLibrary("member", 4).map((row) => row.id)).toEqual([13, 14]);
  });

  it("walks through array bounds and clears the result after moving the slider", () => {
    const lab = must(findLessonById("inf10-array")).lesson.lab;
    expect([readMark(0), readMark(3), readMark(4)]).toEqual([
      18,
      15,
      undefined,
    ]);
    const start = defaultLabValues(lab);
    const first = applyAction(lab, start, "read");
    expect(reachedGoals(lab, first).map((goal) => goal.id)).toEqual(["first"]);
    const changed = withChanges(lab, first, { index: 4 });
    expect(reachedGoals(lab, changed)).toEqual([]);
    expect(
      reachedGoals(lab, applyAction(lab, changed, "read")).map(
        (goal) => goal.id,
      ),
    ).toEqual(["outside"]);
  });

  it("executes all member goals by actions and preserves state on failure", () => {
    expect(insertMember([1, 0, 2], 2)).toEqual([1, 0, 2]);
    expect(insertMember([1, 2, 3], 4)).toEqual([1, 2, 3]);
    expect(removeMember([1, 0, 2], 9)).toEqual([1, 0, 2]);
    const initial = defaultLabValues(membersLab);
    const duplicate = applyAction(membersLab, initial, "add");
    const added = applyAction(
      membersLab,
      withChanges(membersLab, duplicate, { member: 3 }),
      "add",
    );
    const removed = applyAction(
      membersLab,
      withChanges(membersLab, added, { member: 2 }),
      "remove",
    );
    expect(
      [duplicate, added, removed].map((state) =>
        reachedGoals(membersLab, state).map((goal) => goal.id),
      ),
    ).toEqual([["duplicate"], ["add"], ["delete"]]);
    expect([removed.first, removed.second, removed.third]).toEqual([1, 3, 0]);
  });

  it("distinguishes bookings with the same or another room and time", () => {
    expect(tryBooking(1, "10:00")).toBe("slot");
    expect(tryBooking(2, "10:00")).toBe("ok");
    expect(tryBooking(1, "11:00")).toBe("ok");
    expect(tryBooking(9, "10:00")).toBe("room");
  });

  it("keeps independent answers in the diagram when switching cases", () => {
    const lab = must(findLessonById("inf10-klassendiagramm")).lesson.lab;
    const selected = withChanges(lab, defaultLabValues(lab), { case1: 2 });
    const moved = withChanges(lab, selected, { focus: 1, case2: 3 });
    expect(reachedGoals(lab, moved).map((goal) => goal.id)).toEqual([
      "case1",
      "case2",
    ]);
    const back = withChanges(lab, moved, { focus: 0 });
    expect(computeReadouts(lab, back).feedback).toContain("Ada ist ein Objekt");
  });
});
