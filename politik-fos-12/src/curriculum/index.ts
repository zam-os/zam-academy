import type { Lesson, Source, Stage } from "../model/types";
import lb1 from "./lessons-lb1.json";
import lb2 from "./lessons-lb2.json";
import lb3 from "./lessons-lb3.json";
import lb4 from "./lessons-lb4.json";
import lb5 from "./lessons-lb5.json";
import outline from "./outline.json";

/** One file per Lernbereich (LB 1–5); the order is the learning path. */
export const LESSONS: Lesson[] = [
  ...lb1,
  ...lb2,
  ...lb3,
  ...lb4,
  ...lb5,
] as Lesson[];

/** One Fachlehrplan applies to every Ausbildungsrichtung of the FOS. */
export const CURRICULUM_URL =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/pug";

/** Compulsory lessons; only they count towards core progress. */
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.choice);
/** Lessons of a Wahlthema or Wahlmodul: the class chooses among them. */
export const CHOICE_LESSONS = LESSONS.filter((lesson) => lesson.choice);
export const STAGES: Stage[] = outline.stages as Stage[];
export const SOURCES: Source[] = outline.sources;
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);
