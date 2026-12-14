import { PATHS } from "../model/types";
import type { Lesson, ModuleCode, Path, Stage } from "../model/types";
import { lesson } from "./helpers";
import type { Topic } from "./topic";
import { laufzeit, suchraum, halten, inkrement, sortieren, rucksack, clique, np } from "./algorithms";
import { vonNeumann, register } from "./hardware";
import { sensor, server, schutz } from "./iot";
import { sprache, grammatik, dea, klammern, nea, turing } from "./languages";
import { wissen, lernen, netz, training, cluster, urteil } from "./learning";

function stage(
  module: ModuleCode, color: number, title: string, subtitle: string,
  icon: string, hours: number, topics: Topic[],
): Stage {
  const id = `lb${module}`;
  return {
    id, stageNumber: color, module, title, subtitle, icon, badgeTitle: title,
    lehrplanLabel: `Inf13 LB ${module} · ca. ${hours} Std.`,
    lessons: topics.map((topic, index) => lesson(id, module, index + 1, {
      ...topic, lehrplan: `Inf13 LB ${module}: ${title}`,
    })),
  };
}

const COURSES: Record<Path, Stage[]> = {
  gA: [
    stage("1", 1, "Formale Sprachen und Automaten", "Regeln formulieren und Wörter prüfen", "◇", 16, [sprache, grammatik, dea, klammern]),
    stage("2", 2, "Funktionsweise eines Rechners", "Befehle und Daten im Rechner verfolgen", "▣", 16, [vonNeumann, register]),
    stage("3", 3, "Grenzen der Berechenbarkeit", "Aufwand messen und Grenzen erkennen", "∞", 13, [laufzeit, suchraum, halten]),
    stage("4", 4, "Künstliche Intelligenz", "Modelle trainieren und kritisch prüfen", "◎", 18, [lernen, netz, training, cluster, urteil]),
  ],
  eA: [
    stage("1", 5, "Internet der Dinge", "Eine vernetzte Messstation planen", "⌁", 15, [sensor, server, schutz]),
    stage("2", 4, "Künstliche Intelligenz", "Wissen ableiten und aus Daten lernen", "◎", 34, [wissen, lernen, netz, training, cluster, urteil]),
    stage("3", 1, "Formale Sprachen und Automaten", "Vom Syntaxdiagramm zur Turingmaschine", "◇", 24, [sprache, grammatik, dea, nea, klammern, turing]),
    stage("4", 6, "Algorithmen, Komplexität und Berechenbarkeit", "Verfahren entwerfen und Aufwand begründen", "∞", 32, [inkrement, laufzeit, suchraum, sortieren, rucksack, clique, np, halten]),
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
