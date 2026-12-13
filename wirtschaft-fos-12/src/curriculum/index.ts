import { LESSONS_BWL_1_2 } from "./lessons-bwl12a";
import { LESSONS_BWL_3_4 } from "./lessons-bwl12b";
import { LESSONS_VWL } from "./lessons-vwl12";
import type { Lesson } from "../model/types";
export { SOURCES, STAGES, CURRICULUM_URLS, EDITORIAL_DATE } from "./sources";
export const LESSONS: Lesson[] = [...LESSONS_BWL_1_2, ...LESSONS_BWL_3_4, ...LESSONS_VWL];
export const CORE_LESSONS = LESSONS.filter((l) => !l.optional);
export const findLesson = (id: string) => LESSONS.find((l) => l.id === id);
