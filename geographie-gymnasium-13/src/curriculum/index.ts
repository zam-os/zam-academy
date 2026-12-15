import type { Lesson, Source, Stage, Track } from "../model/types";
import lb1 from "./lessons-lb1.json";
import lb2 from "./lessons-lb2.json";
import lb3 from "./lessons-lb3.json";
import lb4 from "./lessons-lb4.json";
import lb5 from "./lessons-lb5.json";
import sources from "./sources.json";

export const LESSONS = [...lb1, ...lb2, ...lb3, ...lb4, ...lb5] as Lesson[];
export const TRACK_LABELS: Record<Track, string> = {
  gA: "Grundlegendes Anforderungsniveau",
  eA: "Erhöhtes Anforderungsniveau",
};
const PATHS = {
  gA: LESSONS.filter((lesson) => lesson.tracks.includes("gA")),
  eA: LESSONS,
};
export const lessonsFor = (track: Track) => PATHS[track];

export const STAGES: Stage[] = [
  { lb: 1, shortTitle: "Geographische Arbeitstechniken" },
  { lb: 2, shortTitle: "Weltwirtschaft und Tourismus" },
  { lb: 3, shortTitle: "Ressourcen und nachhaltige Entwicklung" },
  { lb: 4, shortTitle: "Bevölkerung und Migration" },
  { lb: 5, shortTitle: "Stadtentwicklung und urbane Räume" },
];
export const CURRICULUM_URLS: Record<Track, string> = {
  gA: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geographie/grundlegend",
  eA: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/geographie/erhoeht",
};
export const SOURCES: Source[] = sources;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
