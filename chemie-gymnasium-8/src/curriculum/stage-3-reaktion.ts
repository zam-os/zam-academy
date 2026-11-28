import type { Stage } from "../model/types";
import { REAKTION_LESSONS_A } from "./stage-3a-reaktion";
import { REAKTION_LESSONS_B } from "./stage-3b-reaktion";
import { REAKTION_LESSONS_C } from "./stage-3c-reaktion";

/** C8 LB 3 has 36 hours, so its lessons live in three files; it stays one stage with one accent. */
export const STAGE_REAKTION: Stage = {
  id: "reaktion",
  stageNumber: 3,
  title: "Chemische Reaktion",
  subtitle: "Vom Teilchenmodell zum Daltonschen Atommodell: Energie, Atommassen, Formeln und Stoffumsatz",
  icon: "🔥",
  accent: "#ea580c",
  badgeTitle: "Reaktionsprofi",
  lehrplanLabel: "C8 LB 3 (NTG)",
  lessons: [...REAKTION_LESSONS_A, ...REAKTION_LESSONS_B, ...REAKTION_LESSONS_C],
};
