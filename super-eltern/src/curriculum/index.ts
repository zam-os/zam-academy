import type { Lesson } from "../model/types";
import { LB1_LESSONS } from "./lb1-entwicklung";
import { LB3_LESSONS } from "./lb3-spielen-freizeit";

export { EDITORIAL_DATE, HELPLINES, SOURCES, STAGES, TERMS } from "./sources";

export const LESSONS: readonly Lesson[] = [...LB1_LESSONS, ...LB3_LESSONS];

export const CORE_LESSONS: readonly Lesson[] = LESSONS;

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
