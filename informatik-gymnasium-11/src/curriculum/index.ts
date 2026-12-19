import { servesPath, TRACKS } from "../model/types";
import type { Lesson, ModuleCode, Path, Stage } from "../model/types";
import { lesson, type LessonInput } from "./helpers";
import { algorithms, graphs } from "./stage-1";
import { encoding } from "./stage-2";
import { networks } from "./stage-3";
import { intelligence } from "./stage-4";
import { projects } from "./stage-5";

export const BOTH = [...TRACKS.NTG, ...TRACKS.late];
export type Topic = Omit<LessonInput, "tracks" | "stageTitle"> & { ntgOnly?: boolean };

function stage(
  id: string, stageNumber: number, module: ModuleCode, title: string,
  subtitle: string, icon: string, lehrplanLabel: string, topics: Topic[],
  paths = BOTH,
): Stage {
  return {
    id, stageNumber, module, title, subtitle, icon, lehrplanLabel,
    badgeTitle: title,
    lessons: topics.map((topic, index) => lesson(id, module, index + 1, {
      ...topic, tracks: topic.ntgOnly ? [...TRACKS.NTG] : paths, stageTitle: title,
    })),
  };
}

export const STAGES: Stage[] = [
  stage("graphen", 1, "1", "Graphen", "Wege modellieren und vergleichen", "◇", "NTG · 10 Std.", graphs, [...TRACKS.NTG]),
  stage("algorithmik", 2, "1", "Algorithmik", "Programme schreiben und prüfen", "⌘", "Spät beginnend · 22 Std.", algorithms, [...TRACKS.late]),
  stage("codierung", 3, "2", "Codierung und Verschlüsselung", "Information darstellen und schützen", "◐", "Beide Lernpfade · 11 Std.", encoding),
  stage("netzwerke", 4, "3", "Kommunikation in Netzwerken, Internet", "Eine Nachricht auf ihrem Weg begleiten", "◎", "NTG · 10 Std. / spät beginnend · 9 Std.", networks),
  stage("ki", 5, "4", "Künstliche Intelligenz", "Modelle und ihre Fehlentscheidungen verstehen", "✦", "NTG · 16 Std. / spät beginnend · 12 Std.", intelligence),
  stage("vertiefung", 6, "5", "Vertiefung", "Einen barrierearmen Campusplan entwerfen", "⚑", "NTG · 7 Std.", projects, [...TRACKS.NTG]),
];

export const ALL_LESSONS = STAGES.flatMap((entry) => entry.lessons);

export function findLessonById(id: string): { stage: Stage; lesson: Lesson } | undefined {
  for (const stage of STAGES) {
    const lesson = stage.lessons.find((entry) => entry.id === id);
    if (lesson) return { stage, lesson };
  }
  return undefined;
}

export function stagesFor(path: Path): Stage[] {
  return STAGES.flatMap((entry) => {
    const lessons = entry.lessons.filter((lesson) => servesPath(lesson, path));
    return lessons.length ? [{ ...entry, lessons }] : [];
  });
}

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
  const current = findLessonById(id)?.lesson;
  return current && servesPath(current, path) ? current : stagesFor(path)[0].lessons[0];
}
