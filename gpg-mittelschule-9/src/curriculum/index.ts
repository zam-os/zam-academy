import type { Lesson, Source, Stage, TrackFilter } from "../model/types";
import lb1 from "./lessons-lb1.json";
import lb2 from "./lessons-lb2.json";
import lb3 from "./lessons-lb3.json";
import lb4 from "./lessons-lb4.json";
import outline from "./outline.json";

/** One file per Lernbereich; the order of the files is the learning path. */
export const LESSONS: Lesson[] = [
  ...lb1,
  ...lb2,
  ...lb3,
  ...lb4,
] as unknown as Lesson[];
/** Every lesson belongs to the GPG 9 path (28 R & M + 2 M-only). */
export const CORE_LESSONS = LESSONS;
export const STAGES: Stage[] = outline.stages;
export const SOURCES: Source[] = outline.sources;
export const CURRICULUM_URL = SOURCES[0].url;
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);
export const GEOGRAPHY_AREA = 1;

export const lessonsForTrack = (track: TrackFilter, area?: number): Lesson[] =>
  LESSONS.filter(
    (lesson) =>
      (track === "all" || lesson.tracks.includes(track)) &&
      (area === undefined || lesson.lb === area),
  );
