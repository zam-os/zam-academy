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
import { createRng, seedFrom } from "../src/exercises/rng";
import type { Track } from "../src/model/types";
import {
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
  ZAM_CELL_TITLE,
  lessonLink,
} from "../src/zam/zam-link";

const EXPECTED_COUNTS = [7, 12, 7, 5, 7, 4, 3, 8, 3, 6, 2, 2, 6, 6];
const LERNBEREICH = Object.fromEntries(
  STAGES.flatMap((stage) => stage.lessons.map((lesson) => [
    lesson.id,
    stage.stageNumber <= 8 ? stage.stageNumber : stage.stageNumber - 3,
  ])),
);

describe("BOS 12 curriculum contract", () => {
  it("contains fourteen stages and 78 stable lesson ids", () => {
    expect(STAGES.map((stage) => stage.stageNumber)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
    expect(STAGES.map((stage) => stage.lessons.length)).toEqual(EXPECTED_COUNTS);
    expect(ALL_LESSONS).toHaveLength(78);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.id)).size).toBe(78);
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

  it("serves Technik with 53 and NT with 60 lessons", () => {
    expect(lessonsForTrack("T")).toHaveLength(53);
    expect(lessonsForTrack("NT")).toHaveLength(60);
    for (const lesson of ALL_LESSONS) {
      for (const track of lesson.tracks) {
        const lb = LERNBEREICH[lesson.id];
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
    expect(rows.filter((row) => row.track === "NT")).toHaveLength(49);
    for (const row of rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = findLessonById(id)?.lesson;
        expect(lesson, `${id} from coverage`).toBeDefined();
        expect(lesson!.tracks).toContain(row.track);
        expect(LERNBEREICH[id]).toBe(row.lb);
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

  it("keeps 78 atoms and 234 cards linked to exactly one lesson", () => {
    const ids = cell.atoms.flatMap(atom => [atom.id, ...atom.practice_items.map(item => item.id)]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every(id => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(78);
    expect(
      cell.atoms.reduce((count, atom) => count + atom.practice_items.length, 0),
    ).toBe(234);
    const linked = new Set(
      cell.atoms.map((atom) => atom.slug.replace(/^mbos12-/, "")),
    );
    expect(linked).toEqual(new Set(ALL_LESSONS.map((lesson) => lesson.id)));
    for (const atom of cell.atoms) {
      const lessonId = atom.slug.slice("mbos12-".length);
      const lesson = findLessonById(lessonId)!.lesson;
      for (const { atom_id } of atom.prerequisites) {
        const parent = cell.atoms.find(candidate => candidate.id === atom_id);
        expect(parent, atom.slug).toBeDefined();
        const parentLesson = findLessonById(parent!.slug.slice("mbos12-".length))!.lesson;
        expect(lesson.tracks.every(track => parentLesson.tracks.includes(track)), atom.slug).toBe(true);
      }
      expect(atom.curricula.filter((entry) => entry.provider === "lehrplanplus-bayern")).toHaveLength(
        lesson.tracks.length,
      );
      expect(atom.practice_items.every((item) => item.source_link === atom.source_link)).toBe(true);
      expect(atom.source_link).toBe(lessonLink(lessonId));
    }
  });

  it("uses different, lesson-specific task types for level 1 and level 2", () => {
    for (const lesson of ALL_LESSONS) {
      const l1 = lesson.exercises[0].make(
        createRng(seedFrom(`${lesson.id}:L1`)),
        1,
      );
      const l2 = lesson.exercises[0].make(
        createRng(seedFrom(`${lesson.id}:L2`)),
        2,
      );
      expect(
        `${l1.prompt}\n${l1.given.join("\n")}`,
        `${lesson.id}: level 2 changes the task`,
      ).not.toBe(`${l2.prompt}\n${l2.given.join("\n")}`);
      expect(l1.formulaHint, `${lesson.id}: guided level 1`).toBeTruthy();
      expect(l2.formulaHint, `${lesson.id}: transfer level 2`).toBeUndefined();
    }
  });

  it("gives every lesson a distinct signature of lab goals", () => {
    const signatures = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      const signature = lesson.lab.goals
        .map((goal) => `${goal.id}:${goal.text}`)
        .sort()
        .join("|");
      expect(signatures.has(signature), `${lesson.id}: distinct lab goals`).toBe(false);
      signatures.add(signature);
      expect(signature).toContain(lesson.lab.goals[0].id);
    }
    expect(signatures.size).toBe(78);
  });

  it("keeps card solutions readable and binary choices tied to their own lesson", () => {
    const normalize = (text: string) => text.trim().replace(/\.$/, "");
    const correctByLesson = new Map<string, Set<string>>();
    for (const atom of cell.atoms) {
      for (const item of atom.practice_items) {
        if (!item.fast_check) continue;
        const correct = normalize(item.fast_check.options[0]);
        const lessons = correctByLesson.get(correct) ?? new Set<string>();
        lessons.add(atom.slug);
        correctByLesson.set(correct, lessons);
      }
    }
    const questions = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = findLessonById(atom.slug.slice("mbos12-".length))!.lesson;
      const curricula = atom.curricula.filter(
        (entry) => entry.provider === "lehrplanplus-bayern",
      );
      expect(curricula.every((entry) => /^lb(?:[1-9]|10|11)$/.test(entry.topic_code))).toBe(true);
      expect(curricula.every(entry => entry.school_type === "bos" && entry.grade === 12)).toBe(true);
      expect(curricula.map((entry) => entry.track).sort()).toEqual([...lesson.tracks].sort());
      const atomQuestions = atom.practice_items.map((item) => item.question);
      expect(new Set(atomQuestions).size, atom.slug).toBe(3);
      for (const item of atom.practice_items) {
        expect(questions.has(item.question), `${item.slug}: unique question`).toBe(false);
        questions.add(item.question);
        if (item.tier === "tier1_fast") {
          const check = item.fast_check!;
          expect(check.options, item.slug).toHaveLength(2);
          expect(check.correct_index, item.slug).toBe(0);
          expect(normalize(check.options[0]), item.slug).not.toBe(normalize(check.options[1]));
          const otherLessons = correctByLesson.get(normalize(check.options[1]));
          expect([...otherLessons ?? []].filter(slug => slug !== atom.slug), item.slug).toEqual([]);
          expect(item.sample_solution.length, item.slug).toBeLessThanOrEqual(160);
        }
        expect(item.sample_solution.length, item.slug).toBeGreaterThan(25);
        expect(item.sample_solution, item.slug).toMatch(/[.!?]$/);
        expect(item.sample_solution, item.slug).not.toContain("Beispiel: Durchgerechnetes Beispiel:");
        expect(item.question, item.slug).not.toMatch(/(?<![\d,])1x(?=\b|[²³⁴])/u);
        expect("concept" in item !== "concept_segments" in item, item.slug).toBe(true);
        if ("concept_segments" in item) {
          expect(item.concept_segments?.length).toBeGreaterThan(0);
        }
      }
    }
    expect(questions.size).toBe(234);
    const formulaCards = cell.atoms.reduce(
      (count, atom) =>
        count +
        atom.practice_items.filter((item) => "concept_segments" in item).length,
      0,
    );
    expect(formulaCards).toBeGreaterThan(40);
  });

  it("uses public app and cell identities", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe(
      "https://academy.zam-os.org/mathematik-bos-12/",
    );
    expect(ZAM_CELL_ID).toBe("zam-academy:mathematik-bos-12");
    expect(ZAM_CELL_TITLE).toBe("Mathematik 12 Berufsoberschule (ZAM Academy)");
  });
});
