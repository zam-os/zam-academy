import type { Lesson, LabKind } from "../model/types";
import type { Goal, LabDef } from "./engine";
import {
  ARBEITSMARKT,
  BIP,
  BREAK_EVEN,
  EIGENTUM,
  INVESTITION,
  KAPITALWERT,
  KENNZAHLEN,
  KONJUNKTUR,
  LEVERAGE,
  RENTE,
} from "./models";

export const LABS: Record<LabKind, LabDef> = {
  "break-even": BREAK_EVEN,
  kennzahlen: KENNZAHLEN,
  investition: INVESTITION,
  kapitalwert: KAPITALWERT,
  bip: BIP,
  arbeitsmarkt: ARBEITSMARKT,
  rente: RENTE,
  konjunktur: KONJUNKTUR,
  leverage: LEVERAGE,
  eigentum: EIGENTUM,
};

export function goalsOf(lesson: Pick<Lesson, "lab">): Goal[] {
  return lesson.lab ? LABS[lesson.lab].goals : [];
}
