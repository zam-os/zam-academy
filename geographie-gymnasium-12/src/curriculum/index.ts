import type { Lesson, Source, Stage, Track } from "../model/types";
import lb1 from "./lessons-lb1.json";
import lb2 from "./lessons-lb2.json";
import lb3 from "./lessons-lb3.json";
import lb4 from "./lessons-lb4.json";
import lb5 from "./lessons-lb5.json";
import lb6 from "./lessons-lb6.json";
import lb7 from "./lessons-lb7.json";
import sources from "./sources.json";

export const LESSONS = [...lb1, ...lb2, ...lb3, ...lb4, ...lb5, ...lb6, ...lb7] as Lesson[];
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
  { lb: 2, shortTitle: "Klima und Klimawandel" },
  { lb: 3, shortTitle: "Mensch und Umwelt in den Tropen" },
  { lb: 4, shortTitle: "Subpolare und polare Räume" },
  { lb: 5, shortTitle: "Ressourcen in Europa" },
  { lb: 6, shortTitle: "Hochgebirgsräume" },
  { lb: 7, shortTitle: "Naturgefahren und Risikomanagement" },
];
export const CURRICULUM_URLS: Record<Track, string> = {
  gA: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/geographie/grundlegend",
  eA: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/geographie/erhoeht",
};
export const SOURCES: Source[] = sources;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
