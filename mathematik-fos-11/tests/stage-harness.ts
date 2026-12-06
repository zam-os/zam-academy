import { describe, expect, it } from "vitest";
import type { LabView } from "../src/lab/svg";
import type { LabValues, Stage, Track } from "../src/model/types";
import { ESCAPED_ENTITY, checkLab, checkTasks, checkWriting } from "./contract";

/** One lesson of a stage, as the package contract fixes it. */
export interface ContractLesson {
  id: string;
  /** The lab kind of the lesson; every key of the stage's views is used once. */
  kind: string;
  tracks: Track[];
}

export interface StageContract {
  stage: Stage;
  views: Record<string, LabView>;
  witnesses: Record<string, Record<string, LabValues>>;
  lessons: ContractLesson[];
  /** The Lernbereich of the stage in each Ausbildungsrichtung, e.g. { T: 1, NT: 1 }. */
  lb: Partial<Record<Track, number>>;
}

const TRACK_TEXT: Record<Track, string> = { T: "(T)", NT: "(NT)" };

/**
 * The checks of one stage on its own files, so a stage can be written and
 * tested while the others are still empty: lesson ids, lab kinds, tracks and
 * Lernbereich as the contract fixes them, then the reference suite per
 * lesson (lab grid, witnesses, handles, 80 tasks per level, writing rules).
 */
export function checkStage({ stage, views, witnesses, lessons, lb }: StageContract): void {
  describe(`Etappe ${stage.stageNumber}: ${stage.title}`, () => {
    it("folgt dem Lektionsvertrag des Pakets", () => {
      expect(stage.lessons.map((lesson) => lesson.id)).toEqual(lessons.map((lesson) => lesson.id));
      // main.ts escapes these four texts of a stage as well.
      for (const text of [stage.title, stage.subtitle, stage.lehrplanLabel, stage.badgeTitle]) {
        expect(text, `${stage.id}: HTML entity in an escaped field`).not.toMatch(ESCAPED_ENTITY);
      }
      expect(Object.keys(views).sort()).toEqual(lessons.map((lesson) => lesson.kind).sort());
      stage.lessons.forEach((lesson, index) => {
        const contract = lessons[index];
        expect(lesson.stageId, lesson.id).toBe(stage.id);
        expect(lesson.stepNumber, lesson.id).toBe(index + 1);
        expect(lesson.lab.kind, lesson.id).toBe(contract.kind);
        expect([...lesson.tracks].sort(), lesson.id).toEqual([...contract.tracks].sort());
        for (const track of lesson.tracks) {
          expect(
            lesson.lehrplan,
            `${lesson.id} nennt M11 LB ${lb[track]} ${TRACK_TEXT[track]}`,
          ).toContain(`M11 LB ${lb[track]} ${TRACK_TEXT[track]}`);
        }
        expect(lesson.title, `${lesson.id}: ohne Nummer im Titel`).not.toMatch(/^\d/);
        expect(lesson.subtitle.length, lesson.id).toBeGreaterThan(5);
        expect(lesson.whyItMatters.length, lesson.id).toBeGreaterThan(40);
        expect(lesson.explanationHtml, `${lesson.id}: Beispiel`).toContain('<div class="example">');
        expect(lesson.explanationHtml, `${lesson.id}: Merke`).toContain('<div class="merke">');
        expect(lesson.formulas.length, lesson.id).toBeGreaterThan(0);
        expect(lesson.quiz.options.length, lesson.id).toBeGreaterThanOrEqual(3);
        expect(new Set(lesson.quiz.options).size, lesson.id).toBe(lesson.quiz.options.length);
        expect(lesson.quiz.correctIndex, lesson.id).toBeLessThan(lesson.quiz.options.length);
        expect(lesson.quiz.explanation.length, lesson.id).toBeGreaterThan(20);
        expect(lesson.lab.title.length, lesson.id).toBeGreaterThan(5);
        expect(lesson.lab.intro.length, lesson.id).toBeGreaterThan(30);
        expect(lesson.lab.goals.length, lesson.id).toBe(3);
        expect(lesson.exercises.length, lesson.id).toBeGreaterThanOrEqual(2);
        expect(new Set(lesson.exercises.map((exercise) => exercise.id)).size, lesson.id).toBe(
          lesson.exercises.length,
        );
        expect(lesson.requiredCorrect, lesson.id).toBe(3);
        expect(lesson.celebrationMessage.length, lesson.id).toBeGreaterThan(10);
        expect(lesson.teacherVideo, `${lesson.id}: ein neues Paket liefert keine Videos`).toBeUndefined();
      });
    });

    for (const lesson of stage.lessons) {
      it(`${lesson.id}: Labor`, () => checkLab(lesson, views[lesson.lab.kind], witnesses));
      it(`${lesson.id}: Aufgaben`, () => checkTasks(lesson));
      it(`${lesson.id}: Schreibweise`, () => checkWriting(lesson));
    }
  });
}
