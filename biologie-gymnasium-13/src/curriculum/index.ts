import type { Lesson, Source, Stage, Track } from "../model/types";
import s1 from "./lessons-s1.json";
import s2a from "./lessons-s2a.json";
import s2b from "./lessons-s2b.json";
import s3 from "./lessons-s3.json";
import s4 from "./lessons-s4.json";
import outline from "./outline.json";

/** One file per Lernbereich (LB 2 in two halves), in learning-path order. */
export const LESSONS: Lesson[] = [...s1, ...s2a, ...s2b, ...s3, ...s4] as Lesson[];
export const STAGES: Stage[] = outline.stages;
export const SOURCES: Source[] = outline.sources;
export const CURRICULUM_URLS: Record<Track, string> = {
  gA: SOURCES.find((source) => source.id === "lehrplan-ga")!.url,
  eA: SOURCES.find((source) => source.id === "lehrplan-ea")!.url,
};
export const TRACK_LABELS: Record<Track, string> = { gA: "gA", eA: "eA" };
export const TRACK_LONG_LABELS: Record<Track, string> = {
  gA: "grundlegendes Anforderungsniveau (gA)",
  eA: "erhöhtes Anforderungsniveau (eA)",
};
/** The lessons that make up the learning path of one Anforderungsniveau. */
export const lessonsFor = (track: Track): Lesson[] =>
  LESSONS.filter((lesson) => lesson.tracks.includes(track));
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
