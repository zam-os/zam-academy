import type { Lesson } from "../model/types";
import { LB1_LESSONS } from "./lb1-entwicklung";
import { LB2_LESSONS } from "./lb2-coregulation";
import { LB3_LESSONS } from "./lb3-spielen-freizeit";
import { LB4_LESSONS } from "./lb4-sicherheit-medien";
import { LB5_LESSONS } from "./lb5-gemeinschaft";
import { LB6_LESSONS } from "./lb6-eltern-energie-hilfen";

export { EDITORIAL_DATE, HELPLINES, SOURCES, STAGES, TERMS } from "./sources";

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
