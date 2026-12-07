import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  findLessonById,
  lessonsForTrack,
  nextLesson,
  previousLesson,
  STAGES,
} from "../src/curriculum";
import { quizOrder } from "../src/exercises/quiz-order";
import type { Track } from "../src/model/types";
import {
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
  ZAM_CELL_TITLE,
  lessonLink,
} from "../src/zam/zam-link";

const EXPECTED_COUNTS = [8, 7, 8, 6, 7, 2, 5, 5];
const LERNBEREICH: Record<string, Partial<Record<Track, number>>> = {
  d: { T: 1, NT: 1 },
  i: { T: 2, NT: 2 },
  e: { T: 3, NT: 3 },
  k: { T: 4 },
  r: { T: 5 },
  s: { NT: 4 },
  z: { NT: 5 },
  h: { NT: 6 },
};

describe("FOS 12 curriculum contract", () => {
  it("contains eight stages and 48 stable lesson ids", () => {
    expect(STAGES.map((stage) => stage.stageNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(STAGES.map((stage) => stage.lessons.length)).toEqual(EXPECTED_COUNTS);
    expect(ALL_LESSONS).toHaveLength(48);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.id)).size).toBe(48);
    for (const stage of STAGES) {
      stage.lessons.forEach((lesson, index) => {
        expect(lesson.stageId).toBe(stage.id);
        expect(lesson.stepNumber).toBe(index + 1);
        expect(lesson.requiredCorrect).toBe(3);
        expect(lesson.lab.goals).toHaveLength(3);
        expect(lesson.exercises.length).toBeGreaterThanOrEqual(2);
        expect(lesson.explanationHtml).toContain('<div class="example">');
        expect(lesson.explanationHtml).toContain('<div class="merke">');
        expect(lesson.teacherVideo).toBeUndefined();
      });
    }
  });

  it("serves Technik with 35 and NT with 34 lessons", () => {
    expect(lessonsForTrack("T")).toHaveLength(35);
    expect(lessonsForTrack("NT")).toHaveLength(34);
    for (const lesson of ALL_LESSONS) {
      for (const track of lesson.tracks) {
        const lb = LERNBEREICH[lesson.id[0]]?.[track];
        expect(lb, `${lesson.id} in ${track}`).toBeDefined();
        expect(lesson.lehrplan).toContain(`M12 LB ${lb} (${track})`);
      }
    }
  });

  it("keeps next and previous arrows inside the selected Ausbildungsrichtung", () => {
    const order = ALL_LESSONS.map((lesson) => lesson.id);
    for (const track of ["alle", "T", "NT"] as const) {
      const ids = lessonsForTrack(track).map((lesson) => lesson.id);
      for (const lesson of ALL_LESSONS) {
        const at = order.indexOf(lesson.id);
        expect(nextLesson(lesson.id, track)?.id).toBe(
          ids.find((id) => order.indexOf(id) > at),
        );
        expect(previousLesson(lesson.id, track)?.id).toBe(
          [...ids].reverse().find((id) => order.indexOf(id) < at),
        );
      }
    }
  });

  it("maps every lesson and competence without claiming cross-track content", () => {
    const rows = coverage.rows as Array<{
      track: Track;
      lb: number;
      lessons: string[];
      status: string;
      competence: string;
    }>;
    expect(rows.filter((row) => row.track === "T")).toHaveLength(38);
    expect(rows.filter((row) => row.track === "NT")).toHaveLength(38);
    for (const row of rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = findLessonById(id)?.lesson;
        expect(lesson, `${id} from coverage`).toBeDefined();
        expect(lesson!.tracks).toContain(row.track);
        expect(LERNBEREICH[id[0]][row.track]).toBe(row.lb);
      }
    }
    for (const lesson of ALL_LESSONS) {
      for (const track of lesson.tracks) {
        expect(
          rows.some((row) => row.track === track && row.lessons.includes(lesson.id)),
          `${lesson.id} covers ${track}`,
        ).toBe(true);
      }
    }
  });

  it("varies the quick-check answer position", () => {
    const positions = new Set<number>();
    for (const lesson of ALL_LESSONS) {
      const order = quizOrder(lesson);
      expect([...order].sort()).toEqual([0, 1, 2, 3]);
      positions.add(order.indexOf(lesson.quiz.correctIndex));
    }
    expect(positions).toEqual(new Set([0, 1, 2, 3]));
  });

  it("keeps 48 atoms and 144 cards linked to exactly one lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(48);
    const items = cell.atoms.flatMap((atom) => atom.practice_items);
    expect(items).toHaveLength(144);
    const linked = new Set(
      cell.atoms.map((atom) => atom.slug.replace(/^mfos12-/, "")),
    );
    expect(linked).toEqual(new Set(ALL_LESSONS.map((lesson) => lesson.id)));
    for (const atom of cell.atoms) {
      const lessonId = atom.slug.slice("mfos12-".length);
      const lesson = findLessonById(lessonId)!.lesson;
      expect(atom.curricula.filter((entry) => entry.provider === "lehrplanplus-bayern")).toHaveLength(
        lesson.tracks.length,
      );
      expect(atom.practice_items.every((item) => item.source_link === atom.source_link)).toBe(true);
      expect(atom.source_link).toBe(lessonLink(lessonId));
    }
  });

  it("uses public app and cell identities", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe(
      "https://academy.zam-os.org/mathematik-fos-12/",
    );
    expect(ZAM_CELL_ID).toBe("zam-academy:mathematik-fos-12");
    expect(ZAM_CELL_TITLE).toBe("Mathematik 12 Fachoberschule (ZAM Academy)");
  });
});
