import type { Lesson } from "../model/types";
import { RECHT } from "./lb1-recht";
import { MODELL } from "./lb2-1-geschaeftsmodell";
import { ABSCHLUSS } from "./lb2-2-jahresabschluss";

export { CURRICULUM_URL, EDITORIAL_DATE, SOURCES, STAGES } from "./sources";

const unitTitles: Record<string, string> = {
  "1": "Recht als Handlungsrahmen",
  "2.1": "Entwicklung eines Geschäftsmodells",
  "2.2": "Der Jahresabschluss als Abbild des unternehmerischen Erfolgs",
};

export const LESSONS: Lesson[] = [...RECHT, ...MODELL, ...ABSCHLUSS].map((lesson) => ({
  ...lesson,
  tracks: ["WWG"],
  lehrplan: `WR9 LB ${lesson.unit} (WWG) · ${unitTitles[lesson.unit]}`,
}));
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
