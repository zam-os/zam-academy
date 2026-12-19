import type { Lesson } from "../model/types";
import { LESSONS_BWL_1_2 } from "./lessons-bwl-1-2";
import { LESSONS_BWL_3_GRUNDLAGEN } from "./lessons-bwl-3a";
import { LESSONS_BWL_3_BEWERTUNG } from "./lessons-bwl-3b";
import { LESSONS_BWL_4 } from "./lessons-bwl-4";
import { LESSONS_BWL_5 } from "./lessons-bwl-5";
import { LESSONS_BWL_6_7 } from "./lessons-bwl-6-7";
import { LESSONS_VWL_1_3 } from "./lessons-vwl-1-3";
import { LESSONS_VWL_4_7 } from "./lessons-vwl-4-7";
export { CURRICULUM_URLS, EDITORIAL_DATE, SOURCES, STAGES, type Stage } from "./sources";

export const LESSONS: Lesson[] = [
  ...LESSONS_BWL_1_2,
  ...LESSONS_BWL_3_GRUNDLAGEN,
  ...LESSONS_BWL_3_BEWERTUNG,
  ...LESSONS_BWL_4,
  ...LESSONS_BWL_5,
  ...LESSONS_BWL_6_7,
  ...LESSONS_VWL_1_3,
  ...LESSONS_VWL_4_7,
];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
