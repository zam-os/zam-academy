import type { Lesson, LabKind } from "../model/types";
import { NUDGE, ULTIMATUM } from "./behaviour";
import { ACHSE, LANDSCHAFT, PROFIL, RAHMEN } from "./companies";
import type { Goal, LabDef } from "./engine";
import { KAUFKRAFT, KREDIT, NUTZWERT, PREISSCHILD } from "./household";
import { JGG, TATBESTAND, VERANTWORTUNG } from "./law";
import { DREIECK, ELASTIZITAET, MARKT } from "./markets";
import { BILANZ, KAPITAL, KAUFSCHUTZ, MINDERJAEHRIG, PREIS, VERTRAG } from "./models";

export const LABS: Record<LabKind, LabDef> = {
  profil: PROFIL,
  landschaft: LANDSCHAFT,
  rahmen: RAHMEN,
  tatbestand: TATBESTAND,
  jgg: JGG,
  markt: MARKT,
  ultimatum: ULTIMATUM,
  preisschild: PREISSCHILD,
  nudge: NUDGE,
  achse: ACHSE,
  elastizitaet: ELASTIZITAET,
  nutzwert: NUTZWERT,
  kaufkraft: KAUFKRAFT,
  kredit: KREDIT,
  dreieck: DREIECK,
  vertrag: VERTRAG,
  minderjaehrig: MINDERJAEHRIG,
  kaufschutz: KAUFSCHUTZ,
  verantwortung: VERANTWORTUNG,
  preis: PREIS,
  kapital: KAPITAL,
  bilanz: BILANZ,
};

/** The assignments a lesson asks for: all of its lab's, or the ones it names. */
export function goalsOf(lesson: Pick<Lesson, "lab" | "labGoals">): Goal[] {
  if (!lesson.lab) return [];
  const goals = LABS[lesson.lab].goals;
  return lesson.labGoals ? goals.filter((g) => lesson.labGoals?.includes(g.id)) : goals;
}
