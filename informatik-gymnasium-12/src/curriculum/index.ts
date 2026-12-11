import { PATHS } from "../model/types";
import type { Lesson, ModuleCode, Path, Stage } from "../model/types";
import { lesson } from "./helpers";
import type { Topic } from "./topic";
import { klassen, referenzen, vererbung, rekursion, verzweigung } from "./structures";
import { listen, kompositum, stapelWarteschlange, suchbaum, traversierung, huffman } from "./structures2";
import { matrix, tiefensuche, dijkstra } from "./graphs";
import { vonNeumann, zweierkomplement, gatter, register } from "./hardware";
import { betriebssystem, scheduling, monitor, deadlock, puffer } from "./systems";
import { schutzziele, datenschutz, mvc, qualitaet, projekt } from "./projects";

function stage(
  module: ModuleCode, color: number, title: string, subtitle: string,
  icon: string, hours: number, topics: Topic[],
): Stage {
  const id = `lb${module}`;
  return {
    id, stageNumber: color, module, title, subtitle, icon, badgeTitle: title,
    lehrplanLabel: `Inf12 LB ${module} · ca. ${hours} Std.`,
    lessons: topics.map((topic, index) => lesson(id, module, index + 1, {
      ...topic, lehrplan: `Inf12 LB ${module}: ${title}`,
    })),
  };
}

const COURSES: Record<Path, Stage[]> = {
  gA: [
    stage("1", 1, "Rekursion", "Aufrufe und Abbruchbedingungen", "↶", 8, [rekursion, verzweigung, tiefensuche]),
    stage("2", 2, "Listen", "Verkettete Daten und Zugriffsfolgen", "⇢", 21, [listen, kompositum, stapelWarteschlange]),
    stage("3", 3, "Binärbäume", "Suchen, einfügen, traversieren", "◇", 14, [suchbaum, traversierung]),
    stage("4", 4, "Nebenläufige Prozesse", "Gemeinsame Ressourcen koordinieren", "↔", 9, [monitor, deadlock, puffer]),
    stage("5", 5, "Informationssicherheit", "Systeme und Daten schützen", "◐", 6, [schutzziele]),
    stage("6", 6, "Praktische Softwareentwicklung, Projekt", "Entwerfen, testen und zusammenarbeiten", "⚑", 26, [mvc, qualitaet, projekt]),
  ],
  eA: [
    stage("1", 1, "Rekursion", "Aufrufe und Abbruchbedingungen", "↶", 8, [rekursion, verzweigung, tiefensuche]),
    stage("2", 2, "Listen", "Verkettete Daten und Zugriffsfolgen", "⇢", 21, [listen, kompositum, stapelWarteschlange]),
    stage("3", 3, "Bäume", "Suchen, einfügen, traversieren und codieren", "◇", 16, [suchbaum, traversierung, huffman]),
    stage("4", 9, "Funktionsweise eines Rechners", "Bits, Gatter und Befehle", "▣", 26, [vonNeumann, zweierkomplement, gatter, register]),
    stage("5", 4, "Betriebssysteme, Prozesse und Nebenläufigkeit", "CPU-Zeit, Rechte und Synchronisation", "↔", 23, [betriebssystem, scheduling, monitor, deadlock, puffer]),
    stage("6", 5, "Informationssicherheit", "Systeme und Daten schützen", "◐", 6, [schutzziele]),
    stage("7", 6, "Praktische Softwareentwicklung, Projekt", "Entwerfen, testen und zusammenarbeiten", "⚑", 40, [mvc, qualitaet, projekt]),
  ],
  spaet: [
    stage("1", 7, "Objektorientierte Modellierung und Programmierung", "Klassen, Beziehungen und Vererbung", "◈", 37, [klassen, referenzen, vererbung]),
    stage("2", 1, "Rekursion", "Aufrufe und Abbruchbedingungen", "↶", 5, [rekursion, verzweigung]),
    stage("3", 2, "Listen", "Verkettete Daten und Zugriffsfolgen", "⇢", 11, [listen]),
    stage("4", 8, "Graphen", "Erreichbarkeit und kürzeste Wege", "⌘", 10, [matrix, tiefensuche, dijkstra]),
    stage("5", 5, "Informationssicherheit", "Systeme und Daten schützen", "◐", 6, [schutzziele, datenschutz]),
    stage("6", 6, "Praktische Softwareentwicklung, Projekt", "Entwerfen, testen und zusammenarbeiten", "⚑", 15, [mvc, qualitaet, projekt]),
  ],
};

export function stagesFor(path: Path): Stage[] {
  return COURSES[path];
}

export function findLessonById(id: string, path?: Path): { stage: Stage; lesson: Lesson } | undefined {
  for (const course of path ? [path] : PATHS) {
    for (const stage of COURSES[course]) {
      const match = stage.lessons.find((entry) => entry.id === id);
      if (match) return { stage, lesson: match };
    }
  }
  return undefined;
}

export function lessonServesPath(lesson: Lesson, path: Path): boolean {
  return findLessonById(lesson.id, path) !== undefined;
}

export const ALL_LESSONS = [...new Map(PATHS.flatMap((path) => COURSES[path])
  .flatMap((stage) => stage.lessons).map((entry) => [entry.id, entry])).values()];

function adjacentLesson(id: string, path: Path, offset: number): Lesson | undefined {
  const lessons = stagesFor(path).flatMap((entry) => entry.lessons);
  const position = lessons.findIndex((entry) => entry.id === id);
  return position < 0 ? undefined : lessons[position + offset];
}

export function nextLesson(id: string, path: Path): Lesson | undefined {
  return adjacentLesson(id, path, 1);
}

export function previousLesson(id: string, path: Path): Lesson | undefined {
  return adjacentLesson(id, path, -1);
}

export function continuationLesson(id: string, path: Path): Lesson {
  return findLessonById(id, path)?.lesson ?? COURSES[path][0].lessons[0];
}
