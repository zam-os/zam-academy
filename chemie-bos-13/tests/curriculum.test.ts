import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  STAGES,
  continuationLesson,
  findLessonById,
  lessonsForTrack,
  nextLesson,
  previousLesson,
  stageNumberForTrack,
} from "../src/curriculum";
import type { Track } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

describe("The two LehrplanPLUS paths (T & ABU)", () => {
  it.each([
    ["T", 27, 30, [1, 2, 3, 4]],
    ["ABU", 36, 39, [1, 2, 3, 4]],
  ] as const)("maps %s lessons and competences", (track, count, rows, areas) => {
    const path = lessonsForTrack(track);
    expect(path).toHaveLength(count);
    expect([...new Set(path.map((l) => l.bindings[track]))]).toEqual(areas);

    const trackRows = coverage.rows.filter((row) => row.track === track);
    expect(trackRows).toHaveLength(rows);
    expect(new Set(trackRows.map((r) => r.competence)).size).toBe(rows);

    for (const [index, lesson] of path.entries()) {
      expect(nextLesson(lesson.id, track)?.id).toBe(path[index + 1]?.id);
      expect(previousLesson(lesson.id, track)?.id).toBe(path[index - 1]?.id);
      expect(trackRows.some((row) => row.lessons.includes(lesson.id))).toBe(true);
    }

    for (const row of trackRows) {
      expect(row.evidence.length).toBeGreaterThan(15);
      expect(row.lessons.length).toBeGreaterThan(0);
      if (row.lb !== 1) {
        expect(
          row.lessons.some((id) => findLessonById(id)?.lesson.bindings[track] === row.lb),
        ).toBe(true);
      }
      for (const id of row.lessons) {
        expect(findLessonById(id)?.lesson.tracks).toContain(track);
      }
      expect(["implemented", "supported"]).toContain(row.status);
    }
  });

  it("keeps all 36 lessons, stage numbers, deep links and typography distinct", () => {
    expect(ALL_LESSONS).toHaveLength(36);
    expect(STAGES).toHaveLength(4);
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(36);
    expect(STAGES.map((stage) => stage.stageNumber)).toEqual([1, 2, 3, 4]);
    expect(continuationLesson("emulsion", "T").id).toBe(lessonsForTrack("T")[0].id);
    expect(continuationLesson("pla", "ABU").id).toBe("pla");
    expect(stageNumberForTrack("aromaten", "T")).toBe(4);
    expect(stageNumberForTrack("aromaten", "ABU")).toBe(4);

    for (const lesson of ALL_LESSONS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash).lessonId).toBe(lesson.id);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.explanationHtml).toContain('class="merke"');
      expect(lesson.diagram.parts).toHaveLength(3);
      expect(lesson.formulas.length).toBeGreaterThanOrEqual(2);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(new Set(lesson.exercises.map((g) => g.id)).size).toBeGreaterThanOrEqual(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(lesson.explanationHtml, `${lesson.id} decimal dot`).not.toMatch(/\d\.\d/);
      expect(lesson.explanationHtml, `${lesson.id} ascii minus`).not.toMatch(/(^|[\s(:=>])-\d/);
      expect(lesson.explanationHtml).not.toMatch(/\bJahrgangsstufe 10\b|\bChemie 10\b|\bNTG\b/);
      expect(lesson.tracks).toEqual(Object.keys(lesson.bindings) as Track[]);
    }
  });
});

import { loadLearnerProgress, isLessonComplete } from "../src/storage/progress";

it("requires all three goals, the quick check and three correct tasks on each level", () => {
  const lesson = ALL_LESSONS[0];
  const p = loadLearnerProgress();
  p.quizDone = [lesson.id];
  p.labGoals[lesson.id] = lesson.lab.goals.map((g) => g.id);
  p.solved[lesson.id] = { 1: 3, 2: 2 };
  expect(isLessonComplete(p, lesson)).toBe(false);
  p.solved[lesson.id][2]++;
  expect(isLessonComplete(p, lesson)).toBe(true);
  p.labGoals[lesson.id].pop();
  expect(isLessonComplete(p, lesson)).toBe(false);
});

it("labels the selected path and the combined overview", () => {
  for (const stage of STAGES) {
    expect(stage.lehrplanLabel("T")).toBe(`C13 LB ${stage.lb} · T`);
    expect(stage.lehrplanLabel("ABU")).toBe(`C13 LB ${stage.lb} · ABU`);
    expect(stage.lehrplanLabel("alle")).toBe(`C13 LB ${stage.lb} · T und ABU`);
  }
});
