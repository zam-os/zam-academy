import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import { findLesson, groupsFor, isTrack, lessonsFor, LESSONS, SOURCES } from "../src/curriculum";
import type { Track } from "../src/model/types";
import { checkWorkshop } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import ids from "./lesson-ids.json";

describe("Course content and ZAM contract", () => {
  it("pins lesson anchors and aligns them with the cell", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(ids);
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(ids);
    const allIds = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map((item) => item.id)]);
    expect(allIds).toHaveLength(164);
    expect(new Set(allIds).size).toBe(allIds.length);
    for (const id of allIds) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
  });

  it.each([["ABU", 36], ["GH", 22], ["S", 16]] as const)(
    "offers every curriculum area in %s order with %i distinct lessons",
    (track, count) => {
      const lessons = lessonsFor(track);
      const groups = groupsFor(track);
      expect(groups.map((group) => group.label)).toEqual(
        coverage.areas.filter((area) => area.track === track && !(track === "ABU" && area.section === "8"))
          .map((area) => `B12 LB ${area.section} · ${track}`),
      );
      expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(count);
      expect(lessons.every((lesson) => track in lesson.tracks)).toBe(true);
    },
  );

  it("keeps enzyme kinetics in ABU and Gesundheit and omits the copied Grade 11 note", () => {
    expect(findLesson("bb12-enzyme")?.tracks).toEqual({ ABU: "8.2", GH: "4" });
    for (const lesson of LESSONS) expect(lesson.review ?? "").not.toContain("Biologie 11");
  });

  it("maps every lesson and valid curriculum track to a curriculum row", () => {
    expect(coverage.rows).toHaveLength(129);
    for (const row of coverage.rows) {
      expect(isTrack(row.track)).toBe(true);
      expect(row.lessons.some((id) => findLesson(id)?.tracks[row.track as Track] === row.section)).toBe(true);
      for (const id of row.lessons) {
        expect(findLesson(id)?.tracks).toHaveProperty(row.track);
      }
    }
    for (const lesson of LESSONS) {
      for (const [track, area] of Object.entries(lesson.tracks)) {
        expect(coverage.areas.some((entry) => entry.track === track && entry.section === area)).toBe(true);
        expect(coverage.rows.some((row) => row.track === track && row.lessons.includes(lesson.id))).toBe(true);
      }
    }
  });

  it.each(LESSONS)("provides explanation, two tasks and solvable practice: $id", (lesson) => {
    const { tracks, ...learnerContent } = lesson;
    const learnerText = JSON.stringify(learnerContent, (_, value: unknown) =>
      typeof value === "number" ? null : value,
    );
    expect(learnerText).not.toMatch(/\d\.\d/);
    expect(JSON.stringify(lesson.tasks)).not.toMatch(/(?<![\p{L}\d])-\s*\d/u);
    expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(lesson.example.length).toBeGreaterThan(30);
    expect(lesson.takeaway.length).toBeGreaterThan(20);
    expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
    expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
    expect(lesson.tasks[1].model).not.toBe(lesson.tasks[2].model);
    for (const task of Object.values(lesson.tasks)) {
      expect(task.criteria).toHaveLength(3);
      expect(task.model.length).toBeGreaterThan(50);
    }
    expect(lesson.workshop.entries.length).toBeGreaterThanOrEqual(3);
    expect(checkWorkshop(lesson.workshop, lesson.workshop.entries.map((entry) => entry.target)).every(Boolean)).toBe(true);
    expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
    expect(parseTrainingDeepLink(`#lesson=${lesson.id}&level=2`)).toEqual({ lessonId: lesson.id, level: 2 });
  });

  it("keeps all three cards at their lesson and binds the official areas", () => {
    for (const atom of cell.atoms) {
      const lesson = findLesson(atom.slug)!;
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.practice_items).toHaveLength(3);
      expect(atom.curricula.filter((binding) => binding.provider === "lehrplanplus-bayern")
        .map((binding) => [binding.school_type, binding.grade, binding.track, binding.topic_code]))
        .toEqual(Object.entries(lesson.tracks).map(([track, area]) => ["bos", 12, track, `lb${area}`]));
      expect(atom.prerequisites.every((entry) => cell.atoms.some((other) => other.id === entry.atom_id))).toBe(true);
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.options[0]).toBe(item.concept);
        } else {
          expect(item.sample_solution).toBe(lesson.tasks[2].model);
        }
      }
    }
  });
});
