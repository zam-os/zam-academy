import type { Lesson, Stage } from "../model/types";
import { stageMeta } from "./builders";
import { makeLessons, makeStage } from "./make";
import { STAGE_1_DRAFTS } from "./stage-1-wurzeln";
import { STAGE_2A_DRAFTS } from "./stage-2a-gleichungen";
import { STAGE_2B_DRAFTS } from "./stage-2b-anwendungen";
import { STAGE_3_DRAFTS } from "./stage-3-ereignisse";
import { STAGE_4_DRAFTS } from "./stage-4-aehnlichkeit";
import { STAGE_5_DRAFTS } from "./stage-5-potenzen";
import { STAGE_6_DRAFTS } from "./stage-6-pythagoras";
import { STAGE_7_DRAFTS } from "./stage-7-trigonometrie";

export const STAGES: Stage[] = [
  makeStage(1, stageMeta[1], makeLessons(STAGE_1_DRAFTS)),
  makeStage(2, stageMeta[2], makeLessons([...STAGE_2A_DRAFTS, ...STAGE_2B_DRAFTS])),
  makeStage(3, stageMeta[3], makeLessons(STAGE_3_DRAFTS)),
  makeStage(4, stageMeta[4], makeLessons(STAGE_4_DRAFTS)),
  makeStage(5, stageMeta[5], makeLessons(STAGE_5_DRAFTS)),
  makeStage(6, stageMeta[6], makeLessons(STAGE_6_DRAFTS)),
  makeStage(7, stageMeta[7], makeLessons(STAGE_7_DRAFTS)),
];

export const ALL_LESSONS: Lesson[] = STAGES.flatMap((stage) => stage.lessons);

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

export function nextLesson(lessonId: string): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((entry) => entry.id === lessonId);
  return index >= 0 && index + 1 < ALL_LESSONS.length
    ? ALL_LESSONS[index + 1]
    : undefined;
}

export function previousLesson(lessonId: string): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((entry) => entry.id === lessonId);
  return index > 0 ? ALL_LESSONS[index - 1] : undefined;
}
