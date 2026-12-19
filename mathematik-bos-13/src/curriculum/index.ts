import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_T1 } from "./stage-t1-umkehrfunktionen";
import { STAGE_T2 } from "./stage-t2-integralbegriff";
import { STAGE_T3 } from "./stage-t3-integrationsverfahren";
import { STAGE_T4 } from "./stage-t4-anwendung";
import { STAGE_T5 } from "./stage-t5-dgl";
import { STAGE_T6 } from "./stage-t6-zufallsexperiment";
import { STAGE_T7 } from "./stage-t7-haeufigkeit";
import { STAGE_T8 } from "./stage-t8-kombinatorik";
import { STAGE_T9 } from "./stage-t9-bernoulli";
import { STAGE_T10 } from "./stage-t10-zufallsgroesse";
import { STAGE_T11 } from "./stage-t11-hypothesen";
import { STAGE_N1 } from "./stage-n1-gebrochenrational";
import { STAGE_N2 } from "./stage-n2-kurvendiskussion";
import { STAGE_N3 } from "./stage-n3-ln";
import { STAGE_N4 } from "./stage-n4-verknuepfte";
import { STAGE_N5 } from "./stage-n5-vektoren-lgs";
import { STAGE_N6 } from "./stage-n6-produkte";
import { STAGE_N7 } from "./stage-n7-geraden-ebenen";

/**
 * The stages follow the Lernbereiche of LehrplanPLUS Mathematik 13
 * (Berufsoberschule, gültig seit 2019/20). Technik and the non-technical
 * Ausbildungsrichtungen have separate Fachlehrpläne with no shared lesson;
 * every lesson names its Ausbildungsrichtung.
 */
export const STAGES: Stage[] = [
  STAGE_T1,
  STAGE_T2,
  STAGE_T3,
  STAGE_T4,
  STAGE_T5,
  STAGE_T6,
  STAGE_T7,
  STAGE_T8,
  STAGE_T9,
  STAGE_T10,
  STAGE_T11,
  STAGE_N1,
  STAGE_N2,
  STAGE_N3,
  STAGE_N4,
  STAGE_N5,
  STAGE_N6,
  STAGE_N7,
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
