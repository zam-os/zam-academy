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

describe("The two LehrplanPLUS paths (gA & eA)", () => {
  it.each([
    ["gA", 28, 74, [1, 2, 3, 4, 5]],
    ["eA", 39, 88, [1, 2, 3, 4, 5]],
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

  it("keeps all 39 lessons, stage accents, deep links and typography distinct", () => {
    expect(ALL_LESSONS).toHaveLength(39);
    expect(STAGES).toHaveLength(5);
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(39);
    expect(new Set(STAGES.map((s) => s.accent)).size).toBe(STAGES.length);
    expect(continuationLesson("chromophor", "gA").id).toBe(lessonsForTrack("gA")[0].id);
    expect(continuationLesson("stufen", "eA").id).toBe("stufen");
    expect(stageNumberForTrack("energie", "gA")).toBe(5);
    expect(stageNumberForTrack("energie", "eA")).toBe(5);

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
