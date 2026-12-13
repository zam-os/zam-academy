import type { Lesson, StageId, Track } from "../model/types";
import kb from "./lessons-kb.json";
import sw from "./lessons-sw.json";
import fe from "./lessons-fe.json";
import induction from "./lessons-in.json";
import bw from "./lessons-bw.json";
import dy from "./lessons-dy.json";
import en from "./lessons-en.json";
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
export const LESSONS = [
  ...bw,
  ...dy,
  ...en,
  ...kb,
  ...sw,
  ...fe,
  ...induction,
] as Lesson[];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
// Keep stable objects for both path navigation and direct card links.
const abuLessons = LESSONS.map((lesson): Lesson => {
  if (!lesson.abu) return lesson;
  return { ...lesson, ...lesson.abu, calculation: lesson.abu.calculation };
});
const scopedLessons = (track: Track) =>
  track === "ABU" ? abuLessons : LESSONS;
export const findLesson = (id: string, track: Track = "T") =>
  scopedLessons(track).find((lesson) => lesson.id === id);
export const stageById = (id: StageId) =>
  STAGES.find((stage) => stage.id === id)!;
/** The stage of a lesson in one Ausbildungsrichtung, or nothing when it has none there. */
export const stageOf = (lesson: Lesson, track: Track): StageId | undefined =>
  lesson.stages[track];
/** The first stage a lesson belongs to, for a lesson opened from a card of the other track. */
export const anyStageOf = (lesson: Lesson): StageId =>
  Object.values(lesson.stages)[0]!;
/** The lessons of one Ausbildungsrichtung in the order of its Lernbereiche. */
export const lessonsFor = (track: Track, extra = false) => {
  const order = new Map(
    TRACK_STAGES[track].map((entry, i) => [entry.stage, i]),
  );
  return scopedLessons(track)
    .filter(
      (lesson) =>
        lesson.stages[track] !== undefined && (!lesson.optional || extra),
    )
    .sort(
      (a, b) => order.get(a.stages[track]!)! - order.get(b.stages[track]!)!,
    );
};
