import type { Lesson, Source, Stage } from "../model/types";
import lb1 from "./lessons-lb1.json";
import lb2 from "./lessons-lb2.json";
import lb3 from "./lessons-lb3.json";
import lb4 from "./lessons-lb4.json";
import outline from "./outline.json";

export const LESSONS: Lesson[] = [...lb1, ...lb2, ...lb3, ...lb4] as Lesson[];
export const CORE_LESSONS = LESSONS;
export const STAGES: Stage[] = outline.stages as Stage[];
export const SOURCES: Source[] = outline.sources;
export const TERMS = outline.terms;
export const CURRICULUM_URL = SOURCES[0].url;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
