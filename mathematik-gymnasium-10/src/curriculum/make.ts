import type { Lesson, Stage } from "../model/types";

export const AREAS = [
  [
    "wachstum",
    "Exponentielles Wachstum und Logarithmus",
    "Von festen Faktoren zur Schwellenzeit",
    "↗",
    "#1857b7",
  ],
  [
    "zufall",
    "Zusammengesetzte Zufallsexperimente und stochastische Simulationen",
    "Vom Baumdiagramm zum Zufallsexperiment",
    "⚄",
    "#6e37a8",
  ],
  [
    "sinus",
    "Sinus- und Kosinusfunktion",
    "Vom Einheitskreis zur periodischen Bewegung",
    "∿",
    "#06705f",
  ],
  [
    "polynome",
    "Ganzrationale Funktionen",
    "Was der Term über den Graphen verrät",
    "ƒ",
    "#a24612",
  ],
  [
    "raum",
    "Fortführung der Raumgeometrie",
    "Netze, Schnitte und Volumina",
    "◬",
    "#a02e61",
  ],
] as const;

export type LessonDraft = Omit<
  Lesson,
  "stageId" | "stepNumber" | "lehrplan" | "requiredCorrect"
>;

export function makeStage(index: number, drafts: LessonDraft[]): Stage {
  const [key, title, subtitle, icon, accent] = AREAS[index];
  const stageNumber = index + 1;
  const id = `stage-${stageNumber}-${key}`;
  const lehrplan = `M10 LB ${stageNumber} · ${title}`;
  return {
    id,
    stageNumber,
    title,
    subtitle,
    icon,
    accent,
    lehrplanLabel: lehrplan,
    badgeTitle: title,
    lessons: drafts.map((draft, position) => ({
      ...draft,
      stageId: id,
      stepNumber: position + 1,
      lehrplan,
      requiredCorrect: 3,
    })),
  };
}
