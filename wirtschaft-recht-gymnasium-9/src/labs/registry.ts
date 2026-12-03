import type { Lesson, LabKind } from "../model/types";
import type { Goal, LabDef } from "./engine";
import {
  BILANZ,
  DIAGRAMM,
  GUV,
  KAPITAL,
  KAUFSCHUTZ,
  KENNZAHLEN,
  MINDERJAEHRIG,
  PREIS,
  VERTRAG,
} from "./models";

export const LABS: Record<LabKind, LabDef> = {
  vertrag: VERTRAG,
  minderjaehrig: MINDERJAEHRIG,
  kaufschutz: KAUFSCHUTZ,
  preis: PREIS,
  kapital: KAPITAL,
  bilanz: BILANZ,
  guv: GUV,
  kennzahlen: KENNZAHLEN,
  diagramm: DIAGRAMM,
};

/** The assignments a lesson asks for: all of its lab's, or the ones it names. */
export function goalsOf(lesson: Pick<Lesson, "lab" | "labGoals">): Goal[] {
  if (!lesson.lab) return [];
  const goals = LABS[lesson.lab].goals;
  return lesson.labGoals ? goals.filter((g) => lesson.labGoals?.includes(g.id)) : goals;
}
