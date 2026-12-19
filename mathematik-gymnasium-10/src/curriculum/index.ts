import type { Lesson, Stage } from "../model/types";
import { makeStage } from "./make";
import { GROWTH } from "./stage-1-wachstum";
import { CHANCE } from "./stage-2-zufall";
import { TRIG } from "./stage-3-sinus";
import { POLYNOMIALS } from "./stage-4-polynome";
import { SOLIDS } from "./stage-5-raum";

export const STAGES = [GROWTH, CHANCE, TRIG, POLYNOMIALS, SOLIDS].map(
  (drafts, index) => makeStage(index, drafts),
);
export const ALL_LESSONS = STAGES.flatMap((stage) => stage.lessons);

export function findLessonById(
  id: string,
): { stage: Stage; lesson: Lesson } | undefined {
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
  const index = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  return index < 0 ? undefined : ALL_LESSONS[index + 1];
}

export function previousLesson(id: string): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  return ALL_LESSONS[index - 1];
}
