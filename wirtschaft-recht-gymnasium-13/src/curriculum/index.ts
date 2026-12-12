import { TRACKS, type Lesson, type Track } from "../model/types";
import { ZIVILRECHT } from "./zivilrecht";
import { STRAFRECHT } from "./strafrecht";
import { GELD } from "./geld";
import { AUSSENHANDEL } from "./aussenhandel";
import { STAGES, TRACK_SHORT, UNIT_TITLES } from "./sources";

export {
  CURRICULUM_URLS,
  EDITORIAL_DATE,
  SOURCES,
  STAGES,
  TRACK_LABELS,
  TRACK_SHORT,
  UNIT_TITLES,
} from "./sources";

export const LESSONS = [...ZIVILRECHT, ...STRAFRECHT, ...GELD, ...AUSSENHANDEL].map((lesson): Lesson => {
  const tracks = TRACKS.filter((track) => lesson.places[track]);
  const lehrplan = tracks
    .map((track) => {
      const unit = lesson.places[track]!;
      return `WR13 LB ${unit} (${TRACK_SHORT[track]}): ${UNIT_TITLES[track][unit]}`;
    })
    .join(" · ");
  return { ...lesson, tracks, lehrplan };
});

export const PATHS: Record<Track, Lesson[]> = {
  gA: LESSONS.filter((lesson) => lesson.places.gA),
  eA: LESSONS.filter((lesson) => lesson.places.eA),
};
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
export const lbIn = (lesson: Lesson, track: Track) => Number(lesson.places[track]?.split(".")[0] ?? 0);
/** The stage of a lesson in a plan; a lesson outside the plan shows the stage of the plan that teaches it. */
export const stageOf = (lesson: Lesson, track: Track) => {
  const own = lesson.places[track] ? track : (lesson.tracks?.[0] ?? track);
  const unit = lesson.places[own] ?? "";
  return STAGES.find((stage) => stage.track === own && stage.units.includes(unit)) ?? STAGES[0];
};
export const stagesOf = (track: Track) => STAGES.filter((stage) => stage.track === track);
