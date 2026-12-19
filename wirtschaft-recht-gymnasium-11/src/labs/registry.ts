import type { Lesson, LabKind } from "../model/types";
import type { Goal, LabDef } from "./engine";
import { LEMONS, PORTFOLIO, SPIEL } from "./games";
import { DREIECK, MARKT } from "./markets";
import { ACHSE, BIP, EXTERNALITAET, GUETER, KREISLAUF, STEUER, WACHSTUM } from "./order";
import { RICARDO, WECHSELKURS, ZOLL } from "./trade";

export const LABS: Record<LabKind, LabDef> = {
  markt: MARKT,
  externalitaet: EXTERNALITAET,
  gueter: GUETER,
  steuer: STEUER,
  kreislauf: KREISLAUF,
  wachstum: WACHSTUM,
  bip: BIP,
  achse: ACHSE,
  ricardo: RICARDO,
  zoll: ZOLL,
  wechselkurs: WECHSELKURS,
  dreieck: DREIECK,
  lemons: LEMONS,
  spiel: SPIEL,
  portfolio: PORTFOLIO,
};

/** The assignments a lesson asks for: all of its lab's, or the ones it names. */
export function goalsOf(lesson: Pick<Lesson, "lab" | "labGoals">): Goal[] {
  if (!lesson.lab) return [];
  const goals = LABS[lesson.lab].goals;
  return lesson.labGoals ? goals.filter((g) => lesson.labGoals?.includes(g.id)) : goals;
}
