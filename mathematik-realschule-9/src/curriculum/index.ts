import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_DREIECKE } from "./stage-1-dreiecke";
import { STAGE_KREIS_RAUM } from "./stage-2-kreis-raum";
import { STAGE_GLEICHUNGSSYSTEME } from "./stage-3-gleichungssysteme";
import { STAGE_QUADRATISCH } from "./stage-4-quadratisch";
import { STAGE_DATEN_ZUFALL } from "./stage-5-daten-zufall";

/**
 * The five stages follow the Lernbereiche of LehrplanPLUS Mathematik 9
 * (Realschule) in their order: LB 3 to LB 8 for Zweig I, LB 3, 4, 6 and 7
 * for Zweig II/III.
 */
export const STAGES: Stage[] = [
  STAGE_DREIECKE,
  STAGE_KREIS_RAUM,
  STAGE_GLEICHUNGSSYSTEME,
  STAGE_QUADRATISCH,
  STAGE_DATEN_ZUFALL,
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

/** Curriculum lessons count towards progress and the main sequence. */
export function lessonsForTrack(track: Track | "alle"): Lesson[] {
  return STAGES.flatMap((stage) => relevantLessons(stage, track));
}

export function relevantLessons(stage: Stage, track: Track | "alle" = "alle"): Lesson[] {
  return stage.lessons.filter((lesson) => !lesson.enrichment && (track === "alle" || lesson.tracks.includes(track)));
}

function adjacentLesson(id: string, offset: -1 | 1): Lesson | undefined {
  const lesson = findLessonById(id)?.lesson;
  if (!lesson) return undefined;
  const sequence = ALL_LESSONS.filter((entry) => entry.enrichment === lesson.enrichment);
  return sequence[sequence.indexOf(lesson) + offset];
}

export function nextLesson(id: string): Lesson | undefined {
  return adjacentLesson(id, 1);
}

export function previousLesson(id: string): Lesson | undefined {
  return adjacentLesson(id, -1);
}
