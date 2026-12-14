import { lbForPath, servesPath, type Lesson, type Path, type Stage } from "../model/types";
import { STAGES_DB } from "./stages-db";
import { STAGES_MOD_ERP_PROJ } from "./stages-mod-erp-proj";
import { STAGES_SE } from "./stages-se";
import { STAGES_SYS } from "./stages-sys";

/**
 * All 16 learning areas of Informatik 12 Berufsoberschule (Bayern).
 * Canonical order follows W/IW/S/ABU/GH (LB 1–16); `stagesFor(path)`
 * automatically reorders stages by each track's official LB number so that
 * compulsory Lernbereiche always appear first (LB 1–2 DB for W, LB 1 SE for T).
 */
const RAW_STAGES: Stage[] = [
  ...STAGES_DB, // stageNumber 1, 2, 3 (W: LB 1, 2, 3 | T: LB 2, 3, 4)
  STAGES_SYS[0], // stageNumber 5 Gesellschaft (W: LB 4 | T: LB 5)
  STAGES_SYS[1], // stageNumber 6 Technik (W: LB 5 | T: LB 6)
  STAGES_SYS[2], // stageNumber 7 Netzwerke (W: LB 6 | T: LB 7)
  STAGES_SYS[3], // stageNumber 8 Visualisierung (W: LB 7 | T: LB 8)
  STAGES_SE[0], // stageNumber 4 Softwareentwicklung (W: LB 8 | T: LB 1 Pflicht!)
  STAGES_SE[1], // stageNumber 9 Prozedural (W: LB 9 | T: LB 9)
  STAGES_SE[2], // stageNumber 10 OOP (W: LB 10 | T: LB 10)
  STAGES_SYS[4], // stageNumber 11 Ergonomie (W: LB 11 | T: LB 11)
  ...STAGES_MOD_ERP_PROJ, // stageNumber 12, 13 (W only), 14, 15, 16
];

export const STAGES: Stage[] = RAW_STAGES;

export const ALL_LESSONS: Lesson[] = STAGES.flatMap((entry) => entry.lessons);

export function findLessonById(id: string): { stage: Stage; lesson: Lesson } | undefined {
  for (const stage of STAGES) {
    const lesson = stage.lessons.find((entry) => entry.id === id);
    if (lesson) return { stage, lesson };
  }
  return undefined;
}

/**
 * Returns the stages available on `path` ordered by that track's official
 * LehrplanPLUS LB number, with a dynamically adapted `lehrplanLabel`.
 */
export function stagesFor(path: Path): Stage[] {
  return STAGES.flatMap((entry) => {
    const lessons = entry.lessons.filter((lesson) => servesPath(lesson, path));
    if (!lessons.length) return [];
    const lb = lbForPath(entry, path);
    const kind = entry.compulsoryPaths.includes(path) ? "Pflicht" : "optional";
    return [
      {
        ...entry,
        module: lb,
        lehrplanLabel: `Inf12 LB ${lb} (${kind}) · ca. ${entry.hours} Std.`,
        lessons,
      },
    ];
  }).sort((a, b) => Number(lbForPath(a, path)) - Number(lbForPath(b, path)));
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
