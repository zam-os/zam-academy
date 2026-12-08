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
    expect(
      cell.atoms.reduce((count, atom) => count + atom.practice_items.length, 0),
    ).toBe(144);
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
    expect(signatures.size).toBe(48);
  });

  it("has non-template cards with valid curriculum and distractor contracts", () => {
    const questions = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = findLessonById(atom.slug.slice("mfos12-".length))!.lesson;
      const curricula = atom.curricula.filter(
        (entry) => entry.provider === "lehrplanplus-bayern",
      );
      expect(curricula.every((entry) => /^lb[1-6]$/.test(entry.topic_code))).toBe(true);
      expect(curricula.map((entry) => entry.track).sort()).toEqual([...lesson.tracks].sort());
      const atomQuestions = atom.practice_items.map((item) =>
        item.question ??
        item.question_segments
          ?.map((segment) => "text" in segment ? segment.text : "")
          .join("") ??
        "",
      );
      expect(new Set(atomQuestions).size, atom.slug).toBe(3);
      for (const [index, item] of atom.practice_items.entries()) {
        const question = atomQuestions[index];
        expect(questions.has(question), `${item.slug}: unique question`).toBe(false);
        questions.add(question);
        expect(item.choice_distractors, item.slug).toHaveLength(2);
        expect(new Set(item.choice_distractors.map((entry) => entry.text)).size).toBe(2);
        expect(item.sample_solution.length, item.slug).toBeGreaterThan(25);
        expect("concept" in item !== "concept_segments" in item, item.slug).toBe(true);
        if ("concept_segments" in item) {
          expect(item.concept_segments?.length).toBeGreaterThan(0);
        }
      }
    }
    expect(questions.size).toBe(144);
    const formulaCards = cell.atoms.reduce(
      (count, atom) =>
        count +
        atom.practice_items.filter((item) => "concept_segments" in item).length,
      0,
    );
    expect(formulaCards).toBe(48);
  });

  it("uses public app and cell identities", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe(
      "https://academy.zam-os.org/mathematik-fos-12/",
    );
    expect(ZAM_CELL_ID).toBe("zam-academy:mathematik-fos-12");
    expect(ZAM_CELL_TITLE).toBe("Mathematik 12 Fachoberschule (ZAM Academy)");
  });
});
