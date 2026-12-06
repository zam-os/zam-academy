import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_FUNKTIONEN } from "./stage-1-funktionen";
import { STAGE_GANZRATIONAL } from "./stage-2-ganzrational";
import { STAGE_DIFFERENZIAL } from "./stage-3-differenzial";
import { STAGE_VEKTOREN } from "./stage-4-vektoren";
import { STAGE_VEKTORPRODUKTE } from "./stage-5-vektorprodukte";
import { STAGE_WAHRSCHEINLICHKEIT } from "./stage-6-wahrscheinlichkeit";
import { STAGE_BEDINGT } from "./stage-7-bedingt";
import { STAGE_KOMBINATORIK } from "./stage-8-kombinatorik";

/**
 * The stages follow the Lernbereiche of LehrplanPLUS Mathematik 11
 * (Fachoberschule). Both Ausbildungsrichtungen share the Analysis of LB 1 to
 * LB 3; Technik adds Vektoren (LB 4 and LB 5), the other Ausbildungsrichtungen
 * Stochastik (LB 4 to LB 6). Lessons name their Ausbildungsrichtungen.
 */
export const STAGES: Stage[] = [
  STAGE_FUNKTIONEN,
  STAGE_GANZRATIONAL,
  STAGE_DIFFERENZIAL,
  STAGE_VEKTOREN,
  STAGE_VEKTORPRODUKTE,
  STAGE_WAHRSCHEINLICHKEIT,
  STAGE_BEDINGT,
  STAGE_KOMBINATORIK,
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

export function nextLesson(id: string): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  return index >= 0 ? ALL_LESSONS[index + 1] : undefined;
}

export function previousLesson(id: string): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  return index > 0 ? ALL_LESSONS[index - 1] : undefined;
}
