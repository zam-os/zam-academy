import type { SqlJsStatic } from "sql.js";
import type { Lesson, Stage } from "../model/types";
import { createDatabaseStage } from "./stage-datenbanken";

export let STAGES: Stage[] = [];
export let ALL_LESSONS: Lesson[] = [];

/** SQLite must be ready before a lesson can render a database workbench. */
export function initializeCurriculum(sqlite: SqlJsStatic): void {
  if (STAGES.length) return;
  STAGES = [createDatabaseStage(sqlite)];
  ALL_LESSONS = STAGES[0].lessons;
}

export function findLessonById(id: string): { stage: Stage; lesson: Lesson } | undefined {
  for (const stage of STAGES) {
    const lesson = stage.lessons.find((entry) => entry.id === id);
    if (lesson) return { stage, lesson };
  }
  return undefined;
}

export function findStageById(id: string): Stage | undefined {
  return STAGES.find((stage) => stage.id === id);
}

export function nextLesson(id: string): Lesson | undefined {
  const position = ALL_LESSONS.findIndex((entry) => entry.id === id);
  return position < 0 ? undefined : ALL_LESSONS[position + 1];
}

export function previousLesson(id: string): Lesson | undefined {
  const position = ALL_LESSONS.findIndex((entry) => entry.id === id);
  return position <= 0 ? undefined : ALL_LESSONS[position - 1];
}

/** A saved or deep-linked lesson that no longer exists must not hijack Continue. */
export function continuationLesson(id: string): Lesson {
  return findLessonById(id)?.lesson ?? ALL_LESSONS[0];
}
