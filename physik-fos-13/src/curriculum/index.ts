import type { Lesson, StageId, Track } from "../model/types";
import ef from "./lessons-ef.json";
import ew from "./lessons-ew.json";
import qa from "./lessons-qa.json";
import kp from "./lessons-kp.json";
import { STAGES, TRACK_STAGES } from "./sources";

export {
  CURRICULUM_URLS,
  curriculumUrl,
  lbOf,
  SOURCES,
  STAGES,
  TRACKS,
  TRACK_STAGES,
  trackLabel,
} from "./sources";

/** One file per Etappe, in the order of the stages. */
export const LESSONS = [...ef, ...ew, ...qa, ...kp] as Lesson[];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);
export const stageById = (id: StageId) =>
  STAGES.find((stage) => stage.id === id)!;
/** The stage of a lesson in one Ausbildungsrichtung, or nothing when it has none there. */
export const stageOf = (lesson: Lesson, track: Track): StageId | undefined =>
  lesson.stages[track];
/** The first stage a lesson belongs to, for a lesson opened from a card. */
export const anyStageOf = (lesson: Lesson): StageId =>
  Object.values(lesson.stages)[0]!;
/** The lessons of one Ausbildungsrichtung in the order of its Lernbereiche. */
export const lessonsFor = (track: Track, extra = false) => {
  const order = new Map(
    TRACK_STAGES[track].map((entry, i) => [entry.stage, i]),
  );
  return LESSONS.filter(
    (lesson) =>
      lesson.stages[track] !== undefined && (!lesson.optional || extra),
  ).sort((a, b) => order.get(a.stages[track]!)! - order.get(b.stages[track]!)!);
};
