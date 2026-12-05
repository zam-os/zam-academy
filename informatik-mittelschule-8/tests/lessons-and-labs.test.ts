import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  continuationLesson,
  findLessonById,
  nextLesson,
  previousLesson,
  STAGES,
} from "../src/curriculum";
import { quizOrder } from "../src/exercises/quiz-order";
import { FIGURES } from "../src/figures";
import { heroBannerSvg, stageIconSvg } from "../src/figures/icons";
import {
  applyAction,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
  withChanges,
} from "../src/lab/engine";
import type { LabValues } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { LESSON_IDS } from "./lesson-ids";

const MODULES = ["1", "2", "3"] as const;

describe("LehrplanPLUS Informatik R8 and M8", () => {
  it("has thirteen stable lessons and one differently coloured stage per Lernbereich", () => {
    expect(STAGES.map((stage) => stage.module)).toEqual([...MODULES]);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(3);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual([...LESSON_IDS]);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(13);
    expect(heroBannerSvg()).toContain("<svg");
    for (const stage of STAGES) {
      expect(stage.stageNumber).toBe(MODULES.indexOf(stage.module) + 1);
      expect(stageIconSvg(stage.icon)).toContain("<svg");
      for (const lesson of stage.lessons) {
        expect(lesson.module).toBe(stage.module);
        expect(lesson.stageId).toBe(stage.id);
        expect(lesson.tracks).toEqual(["R", "M"]);
      }
    }
  });

  it("has explanations, interactive 3-part SVG figures, quick checks, key terms and two practice strands per lesson", () => {
    const usedFigures = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      expect(lesson.lehrplan).toMatch(/^R8 und M8 · LB [1-3] · /);
      expect(lesson.explanationHtml).toContain('<div class="example">');
      expect(lesson.explanationHtml).toContain('<div class="merke">');
      expect(lesson.explanationHtml).not.toMatch(/<iframe|youtube|vimeo/i);
      expect(lesson.formulas.length).toBeGreaterThanOrEqual(3);
      expect(new Set(lesson.exercises.map((generator) => generator.id)).size).toBe(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      for (const text of [lesson.quiz.question, ...lesson.quiz.options, lesson.quiz.explanation]) {
        expect(text, lesson.id).not.toMatch(/<\/?[a-z][^>]*>|&(?:lt|gt|amp);/i);
      }
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
      expect([...quizOrder(lesson)].sort((a, b) => a - b)).toEqual([0, 1, 2]);
      // Strip inline <code> blocks and dotted IPv4 literals before checking German decimal comma & minus conventions.
      const cleanProse = (raw: string) =>
        raw
          .replace(/<code>[\s\S]*?<\/code>/g, " ")
          .replace(/<[^>]+>/g, " ")
          .replace(/\b\d{1,3}(?:\.\d{1,3}){2,3}\b/g, " ");
      const proseTexts = [
        lesson.explanationHtml,
        lesson.quiz.question,
        ...lesson.quiz.options,
        lesson.quiz.explanation,
        ...lesson.formulas.flatMap((f) => [f.name, f.html, f.quantities]),
        lesson.lab.title,
        lesson.lab.intro,
        ...lesson.lab.goals.map((g) => g.text),
      ];
      for (const text of proseTexts) {
        expect(cleanProse(text), lesson.id).not.toMatch(/\d\.\d|(^|[\s(:=>])-\d/);
      }

      const fig = FIGURES[lesson.figureId];
      expect(fig, `${lesson.id}: figureId ${lesson.figureId}`).toBeDefined();
      usedFigures.add(lesson.figureId);
      const markup = fig.draw();
      expect(markup).toContain("<svg");
      expect(markup).not.toMatch(/NaN|undefined|Infinity/);
      expect([...markup.matchAll(/data-part="/g)]).toHaveLength(3);
      expect(cleanProse(fig.defaultPartInfo), lesson.figureId).not.toMatch(/\d\.\d|(^|[\s(:=>])-\d/);
    }
    expect(usedFigures.size).toBe(Object.keys(FIGURES).length);
  });

  it("maps all seven competencies and six content bullets in each track to the right stage", () => {
    expect(coverage.optional_lessons).toEqual([]);
    for (const track of ["R", "M"]) {
      const rows = coverage.rows.filter((row) => row.track === track);
      const contents = coverage.contents.filter((row) => row.track === track);
      expect(rows).toHaveLength(7);
      expect(contents).toHaveLength(6);
      expect(rows.filter((row) => row.status === "implemented")).toHaveLength(2);
      expect(rows.filter((row) => row.status === "supported")).toHaveLength(5);
      for (const row of rows) expect(["implemented", "supported"]).toContain(row.status);
      for (const [index, lb] of MODULES.entries()) {
        expect(rows.filter((row) => row.lb === lb)).toHaveLength([3, 2, 2][index]);
        expect(contents.filter((row) => row.lb === lb)).toHaveLength(2);
      }
      for (const row of [...rows, ...contents]) {
        expect(row.lessons.length).toBeGreaterThan(0);
        const lessons = row.lessons.map((id) => findLessonById(id)?.lesson);
        expect(lessons.map((lesson) => lesson?.module)).toContain(row.lb);
        for (const lesson of lessons) expect(lesson?.curriculumModules, lesson?.id).toContain(row.lb);
      }
      expect(new Set(rows.flatMap((row) => row.lessons))).toEqual(new Set(LESSON_IDS));
    }
  });

  it("resolves each Academy link to a lesson and handles navigation at both ends", () => {
    expect(previousLesson(LESSON_IDS[0])).toBeUndefined();
    expect(nextLesson(LESSON_IDS[0])?.id).toBe(LESSON_IDS[1]);
    expect(nextLesson(LESSON_IDS.at(-1)!)).toBeUndefined();
    expect(continuationLesson("unknown-id").id).toBe(LESSON_IDS[0]);
    for (const id of LESSON_IDS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash + "&level=2")).toEqual({
        lessonId: id,
        level: 2,
      });
    }
    expect(parseTrainingDeepLink("#lesson=<script>&level=9")).toEqual({});
  });
});

type Move = [Partial<LabValues>, ...string[]];

const witnesses: Record<(typeof LESSON_IDS)[number], Move[]> = {
  "ms8-informationssysteme": [
    [{}, "step"],
    [{ portal: 1 }, "step", "step"],
    [{}, "step", "step", "step"],
  ],
  "ms8-berufsportal": [
    [{ distance: 2 }],
    [{ workshop: 1, checked: 1 }],
    [{ distance: 1, workshop: 1, checked: 1 }],
  ],
  "ms8-datenschutz": [[{ page: 1 }], [{ location: 1 }], [{ location: 1, ads: 1 }]],
  "ms8-big-data": [[{ days: 1 }], [{ days: 2 }], [{ profile: 1 }]],
  "ms8-tabellenblatt": [[{ col: 1, row: 1 }], [{ col: 2, row: 2 }], [{ col: 3, row: 3 }]],
  "ms8-formeln": [[{ operator: 2 }], [{ left: 9, right: 3, operator: 3 }], [{ operator: 2, group: 2 }]],
  "ms8-relative-bezuege": [
    [{}, "copy"],
    [{ target: 1 }, "copy"],
    [{ bread: 4 }, "copy"],
  ],
  "ms8-absolute-bezuege": [
    [{}, "copy"],
    [{ fix: 1 }, "copy"],
    [{ target: 1, fix: 1, price: 4 }, "copy"],
  ],
  "ms8-objekte-und-methoden": [
    [{}, "step"],
    [{ first: 0 }, "step"],
    [{ first: 0 }, "step", "step", "step"],
  ],
  "ms8-variablen-und-datentypen": [
    [{ type: 0 }, "run"],
    [{ example: 1 }, "run"],
    [{ example: 2, type: 2 }, "run"],
  ],
  "ms8-eingabe-verarbeitung-ausgabe": [
    [{ a: 8 }, "run"],
    [{ a: 6 }, "run"],
    [{ a: 6, operator: 1 }, "run"],
  ],
  "ms8-schleifen-schachteln": [
    [{}, "run"],
    [{ even: 1 }, "run"],
    [{ rows: 3, cols: 4, even: 1 }, "run"],
  ],
  "ms8-programme-testen": [
    [{}, "run"],
    [{ boundary: 1 }, "run"],
    [{ boundary: 1, validation: 1 }, "run"],
  ],
};

function operate(id: (typeof LESSON_IDS)[number], [changes, ...actions]: Move) {
  const lab = findLessonById(id)!.lesson.lab;
  const setup = withChanges(lab, defaultLabValues(lab), changes);
  const values = actions.reduce((state, button) => applyAction(lab, state, button), setup);
  const readouts = computeReadouts(lab, values);
  const drawing = lab.view.render(values, readouts);
  return { values, readouts, drawing, reached: reachedGoals(lab, values, readouts) };
}

describe("Live inline-SVG workshops", () => {
  for (const id of LESSON_IDS) {
    it(`${id} starts with no goal reached and reaches all three goals via learner controls`, () => {
      const lab = findLessonById(id)!.lesson.lab;
      expect(reachedGoals(lab, defaultLabValues(lab))).toEqual([]);
      expect(lab.goals).toHaveLength(3);
      expect(witnesses[id]).toHaveLength(3);
      witnesses[id].forEach((move, index) => {
        expect(operate(id, move).reached.map((entry) => entry.id)).toContain(lab.goals[index].id);
      });
    });

    it(`${id} renders finite readouts and valid SVG across sampled settings and actions`, () => {
      const lab = findLessonById(id)!.lesson.lab;
      for (const setup of enumerateLabGrid(lab, 3)) {
        const states = [
          setup,
          ...(lab.actions ?? []).map((action) => applyAction(lab, setup, action.id)),
        ];
        for (const state of states) {
          const readouts = computeReadouts(lab, state);
          for (const value of Object.values(readouts)) {
            if (typeof value === "number") expect(Number.isFinite(value)).toBe(true);
            else expect(value).not.toMatch(/NaN|undefined|Infinity/);
          }
          const svgMarkup = lab.view.render(state, readouts);
          expect(svgMarkup).toContain("<svg");
          expect(svgMarkup).not.toMatch(/NaN|undefined|Infinity/);
        }
      }
    });
  }

  it("computes portal, spreadsheet and program outputs from the learner controls", () => {
    expect(operate("ms8-berufsportal", [{ distance: 1, checked: 1, workshop: 1 }]).readouts.offers).toBe(
      "Fahrradwerkstatt",
    );
    expect(operate("ms8-datenschutz", [{ ads: 1 }]).readouts.data).toBe("Kurskennung, Nutzungsprofil");
    expect(operate("ms8-big-data", [{ days: 2 }]).readouts.total).toBe(37);

    expect(operate("ms8-tabellenblatt", [{ col: 3, row: 1 }]).drawing).toContain("=B2*C2");
    expect(operate("ms8-formeln", [{ operator: 2, group: 1 }]).readouts.result).toBe("10");
    expect(operate("ms8-formeln", [{ operator: 2, group: 2 }]).readouts.result).toBe("12");
    expect(operate("ms8-formeln", [{ left: 2, right: 3, operator: 1 }]).readouts.result).toBe("−1");
    expect(operate("ms8-relative-bezuege", [{ bread: 4 }, "copy"]).readouts).toEqual({
      formula: "=B3*C3",
      result: 12,
    });
    expect(operate("ms8-absolute-bezuege", [{ target: 1, fix: 1, price: 4 }, "copy"]).readouts).toEqual({
      formula: "=B4*$C$2",
      result: "24 €",
    });

    expect(
      operate("ms8-objekte-und-methoden", [{ first: 0 }, "step", "step", "step"]).readouts,
    ).toMatchObject({ position: 2, colour: "Blau" });
    expect(
      operate("ms8-variablen-und-datentypen", [{ example: 1, type: 0 }, "run"]).readouts.status,
    ).toBe("Datentyp passt nicht");
    expect(operate("ms8-eingabe-verarbeitung-ausgabe", [{ a: 6 }, "run"]).readouts.branch).toBe(
      "falsch",
    );
    expect(
      operate("ms8-eingabe-verarbeitung-ausgabe", [{ a: 6, operator: 1 }, "run"]).readouts.branch,
    ).toBe("wahr");
    expect(operate("ms8-schleifen-schachteln", [{ rows: 3, cols: 5, even: 1 }, "run"]).readouts).toEqual(
      { visits: 15, lit: 6 },
    );
    expect(operate("ms8-programme-testen", [{}, "run"]).readouts.passed).toBe(2);
    expect(operate("ms8-programme-testen", [{ boundary: 1 }, "run"]).readouts.passed).toBe(3);
    expect(
      operate("ms8-programme-testen", [{ boundary: 1, validation: 1 }, "run"]).readouts.passed,
    ).toBe(4);
  });
});
