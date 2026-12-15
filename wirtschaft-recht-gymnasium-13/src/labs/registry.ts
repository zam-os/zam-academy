import type { Lesson, LabKind } from "../model/types";
import type { Goal, LabDef } from "./engine";
import {
  BEWEISLAST,
  DEVISENMARKT,
  GELDSTRAFE,
  GEWAEHRLEISTUNG,
  LAGEBILD,
  LEISTUNGSSTOERUNG,
  REALZINS,
  STRAFTAT,
  TRANSMISSION,
  VERZUG,
  WARENKORB,
  WIDERRUF,
  ZAHLUNGSBILANZ,
  ZOLL,
  ZOLLSPIEL,
} from "./models";

export const LABS: Record<LabKind, LabDef> = {
  leistungsstoerung: LEISTUNGSSTOERUNG,
  verzug: VERZUG,
  gewaehrleistung: GEWAEHRLEISTUNG,
  beweislast: BEWEISLAST,
  widerruf: WIDERRUF,
  straftat: STRAFTAT,
  geldstrafe: GELDSTRAFE,
  warenkorb: WARENKORB,
  realzins: REALZINS,
  transmission: TRANSMISSION,
  lagebild: LAGEBILD,
  zahlungsbilanz: ZAHLUNGSBILANZ,
  devisenmarkt: DEVISENMARKT,
  zoll: ZOLL,
  zollspiel: ZOLLSPIEL,
};

export function goalsOf(lesson: Pick<Lesson, "lab">): Goal[] {
  return lesson.lab ? LABS[lesson.lab].goals : [];
}
