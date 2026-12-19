import type { Lesson, Source, Stage } from "../model/types";
import lb1 from "./lessons-lb1.json";
import outline from "./outline.json";

export const LESSONS = lb1 as unknown as Lesson[];
export const STAGES: Stage[] = outline.stages;
export const SOURCES: Source[] = outline.sources;
export const CURRICULUM_URL = SOURCES[0].url;
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);
