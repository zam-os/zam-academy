import type { Lesson, Stage } from "../model/types";

/** A Lernbereich or, where LehrplanPLUS splits one, its section (2.1, 7.2). */
export type SectionId =
  | "1"
  | "2.1"
  | "2.2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7.1"
  | "7.2";

const STAGE_BY_SECTION: Record<SectionId, { stageId: string; label: string }> =
  {
    "1": {
      stageId: "stage-1-wurzeln",
      label: "M9 LB 1: Quadratwurzeln",
    },
    "2.1": {
      stageId: "stage-2-quadratisch",
      label: "M9 LB 2.1: Quadratische Funktionen und quadratische Gleichungen",
    },
    "2.2": {
      stageId: "stage-2-quadratisch",
      label: "M9 LB 2.2: Quadratische Funktionen in Anwendungen",
    },
    "3": {
      stageId: "stage-3-ereignisse",
      label: "M9 LB 3: Wahrscheinlichkeit verknüpfter Ereignisse",
    },
    "4": {
      stageId: "stage-4-aehnlichkeit",
      label: "M9 LB 4: Ähnlichkeit und Strahlensatz",
    },
    "5": {
      stageId: "stage-5-potenzen",
      label:
        "M9 LB 5: Potenzfunktionen mit natürlichen Exponenten und Erweiterung des Potenzbegriffs",
    },
    "6": {
      stageId: "stage-6-pythagoras",
      label: "M9 LB 6: Satz des Pythagoras",
    },
    "7.1": {
      stageId: "stage-7-trigonometrie",
      label: "M9 LB 7.1: Trigonometrie am rechtwinkligen Dreieck",
    },
    "7.2": {
      stageId: "stage-7-trigonometrie",
      label: "M9 LB 7.2: Sinus- und Kosinussatz",
    },
  };

export type LessonDraft = Omit<
  Lesson,
  "stageId" | "stepNumber" | "lehrplan" | "requiredCorrect"
> & {
  section: SectionId;
};

/** Numbers the lessons of one stage in order; a stage may span two sections. */
export function makeLessons(drafts: LessonDraft[]): Lesson[] {
  return drafts.map((draft, index) => {
    const { section, ...rest } = draft;
    const meta = STAGE_BY_SECTION[section];
    return {
      ...rest,
      stageId: meta.stageId,
      stepNumber: index + 1,
      lehrplan: meta.label,
      requiredCorrect: 3,
    };
  });
}

export function makeStage(
  stageNumber: number,
  meta: {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    iconSvg?: string;
    accent: string;
    badgeTitle: string;
    lehrplanLabel: string;
  },
  lessons: Lesson[],
): Stage {
  return {
    ...meta,
    stageNumber,
    lessons,
  };
}
