import type { Lesson } from "../model/types";
import { LB1_LESSONS } from "./lb1-energie";
import { LB2_LESSONS } from "./lb2-mikronaehrstoffe";
import { LB3_LESSONS } from "./lb3-einkauf";
import { LB4_LESSONS } from "./lb4-kueche";
import { LB5_LESSONS } from "./lb5-kindheit";
import { LB6_LESSONS } from "./lb6-familientisch";

export { EDITORIAL_DATE, SOURCES, STAGES, TERMS } from "./sources";

export const LESSONS: readonly Lesson[] = [
  ...LB1_LESSONS,
  ...LB2_LESSONS,
  ...LB3_LESSONS,
  ...LB4_LESSONS,
  ...LB5_LESSONS,
  ...LB6_LESSONS,
];

export const CORE_LESSONS: readonly Lesson[] = LESSONS;

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
