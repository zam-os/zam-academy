import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_DIFFERENTIAL } from "./stage-1-differential";
import { STAGE_INTEGRAL } from "./stage-2-integral";
import { STAGE_EXPONENTIAL } from "./stage-3-exponential";
import { STAGE_COMPOSITE_EXPONENTIAL } from "./stage-4-composite-exponential";
import { STAGE_SPACE } from "./stage-5-space";
import { STAGE_BERNOULLI } from "./stage-6-bernoulli";
import { STAGE_RANDOM_VARIABLES } from "./stage-7-random-variables";
import { STAGE_HYPOTHESIS } from "./stage-8-hypothesis";

/**
 * The stages follow the Lernbereiche of LehrplanPLUS Mathematik 12
 * (Fachoberschule). Both Ausbildungsrichtungen share the Analysis of LB 1 to
 * LB 3; Technik adds exponential function analysis and space geometry, the
 * other Ausbildungsrichtungen Bernoulli chains, random variables and tests.
 * Lessons name their Ausbildungsrichtungen.
 */
export const STAGES: Stage[] = [
  STAGE_DIFFERENTIAL,
  STAGE_INTEGRAL,
  STAGE_EXPONENTIAL,
  STAGE_COMPOSITE_EXPONENTIAL,
  STAGE_SPACE,
  STAGE_BERNOULLI,
  STAGE_RANDOM_VARIABLES,
  STAGE_HYPOTHESIS,
];

export const ALL_LESSONS: Lesson[] = STAGES.flatMap((stage) => stage.lessons);

export function findLessonById(
  id: string,
): { stage: Stage; lesson: Lesson } | undefined {
  for (const stage of STAGES) {
    const lesson = stage.lessons.find((l) => l.id === id);
    if (lesson) return { stage, lesson };
  }
  return undefined;
}

export function findStageById(id: string): Stage | undefined {
  return STAGES.find((stage) => stage.id === id);
}

/** Lessons a learner of the given Ausbildungsrichtung needs; "alle" keeps every lesson. */
export function lessonsForTrack(track: Track | "alle"): Lesson[] {
  if (track === "alle") return ALL_LESSONS;
  return ALL_LESSONS.filter((lesson) => lesson.tracks.includes(track));
}

/**
 * The lesson after `id` in the given Ausbildungsrichtung; "alle" walks every
 * lesson. A lesson of the other Ausbildungsrichtung (a card link may open
 * one) continues with the next lesson that belongs to the chosen one.
 */
export function nextLesson(id: string, track: Track | "alle" = "alle"): Lesson | undefined {
  const at = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  if (at < 0) return undefined;
  return lessonsForTrack(track).find((lesson) => ALL_LESSONS.indexOf(lesson) > at);
}

/** The lesson before `id` in the given Ausbildungsrichtung; "alle" walks every lesson. */
export function previousLesson(id: string, track: Track | "alle" = "alle"): Lesson | undefined {
  const at = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  if (at < 0) return undefined;
  const before = lessonsForTrack(track).filter((lesson) => ALL_LESSONS.indexOf(lesson) < at);
  return before[before.length - 1];
}
