import type { Lesson, Source, Stage, TrackFilter } from "../model/types";
import s1 from "./lessons-s1.json";
import s2 from "./lessons-s2.json";
import s3 from "./lessons-s3.json";
import s4 from "./lessons-s4.json";
import s5 from "./lessons-s5.json";
import s6 from "./lessons-s6.json";
import s7 from "./lessons-s7.json";
import outline from "./outline.json";

/** One file per thematic stage, in learning-path order. */
export const LESSONS: Lesson[] = [
  ...s1,
  ...s2,
  ...s3,
  ...s4,
  ...s5,
  ...s6,
  ...s7,
] as Lesson[];
export const CORE_LESSONS = LESSONS;
export const STAGES: Stage[] = outline.stages as Stage[];
export const SOURCES: Source[] = outline.sources as Source[];
export function curriculumUrl(track: TrackFilter): string {
  const id = track === "alle" ? "fachprofil" : `lehrplan-${track.toLowerCase()}`;
  return SOURCES.find((source) => source.id === id)!.url;
}
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);

export function lessonsForTrack(track: TrackFilter): Lesson[] {
  return track === "alle"
    ? LESSONS
    : LESSONS.filter((lesson) => lesson.tracks.includes(track))
        .sort((a, b) => a.bindings[track]! - b.bindings[track]!);
}

/** Keep the path, reference and next/previous navigation in the same order. */
export function stagesForLessons(lessons: Lesson[]): Stage[] {
  return [...new Set(lessons.map((lesson) => lesson.lb))]
    .map((lb) => STAGES.find((stage) => stage.lb === lb)!);
}
