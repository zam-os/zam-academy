import type { Lesson, Plan } from "../model/types";
import { LESSONS_CO, LESSONS_PE } from "./lessons-co";
import { LESSONS_JA } from "./lessons-ja";
import { LESSONS_MK } from "./lessons-mk";
import { LESSONS_PR } from "./lessons-pr";
import { LESSONS_VWL_1_3 } from "./lessons-vwl-1-3";
import { LESSONS_VWL_4_6 } from "./lessons-vwl-4-6";
import { stagesFor } from "./sources";
export * from "./sources";

export const LESSONS: Lesson[] = [
  ...LESSONS_JA,
  ...LESSONS_MK,
  ...LESSONS_PR,
  ...LESSONS_CO,
  ...LESSONS_PE,
  ...LESSONS_VWL_1_3,
  ...LESSONS_VWL_4_6,
];
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
/** The lessons of a plan in learning order: BWL or BwR first, then VWL. */
export const lessonsFor = (plan: Plan): Lesson[] =>
  (["bwl", "vwl"] as const).flatMap((subject) =>
    stagesFor(plan, subject).flatMap((stage) =>
      LESSONS.filter((l) => l.stage === stage.id && l.plans.includes(plan)),
    ),
  );
