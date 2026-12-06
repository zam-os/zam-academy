import type { Lesson, Source, Stage, Track } from "../model/types";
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

export const TRACK_LABELS: Record<Track, string> = {
  basis: "HG, SG, NTG, MuG, WWG (2-std.)",
  swg: "SWG (3-std.)",
};

export const CURRICULUM_URLS: Record<Track, string> = {
  basis:
    "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/pug/zweistuendig",
  swg: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/pug/dreistuendig",
};

export const lessonsForTrack = (track: Track): Lesson[] =>
  LESSONS.filter((lesson) => lesson.tracks.includes(track));

/** Core lessons common to every Ausbildungsrichtung (2-std. + SWG). */
export const CORE_LESSONS = lessonsForTrack("basis");
export const STAGES: Stage[] = outline.stages as Stage[];
export const SOURCES: Source[] = outline.sources;
export const CURRICULUM_URL = CURRICULUM_URLS.basis;
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);
