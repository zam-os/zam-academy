import type { Lesson, Stage } from "../model/types";
import { STAGE_KI } from "./stage-1-ki";
import { STAGE_TABELLEN } from "./stage-2-tabellen";
import { STAGE_MASCHINENBAU } from "./stage-3-maschinenbau";
import { STAGE_ELEKTROTECHNIK } from "./stage-4-elektrotechnik";
import { STAGE_BAUTECHNIK } from "./stage-5-bautechnik";
import { STAGE_IUK } from "./stage-6-iuk";
import { STAGE_PROJEKT } from "./stage-7-projekt";

/** One stage per Lernbereich of KIT 11, LB 1–7. */
export const STAGES: Stage[] = [
  STAGE_KI,
  STAGE_TABELLEN,
  STAGE_MASCHINENBAU,
  STAGE_ELEKTROTECHNIK,
  STAGE_BAUTECHNIK,
  STAGE_IUK,
  STAGE_PROJEKT,
];

export const ALL_LESSONS: Lesson[] = STAGES.flatMap((stage) => stage.lessons);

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
