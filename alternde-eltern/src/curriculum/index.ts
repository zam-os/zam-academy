import type { Lesson, SourceRef, StudyRef } from "../model/types";
import { LB1_LESSONS } from "./lb1-erkennen";
import { LB2_LESSONS } from "./lb2-reden";
import { LB3_LESSONS } from "./lb3-vorsorge";
import { LB4_LESSONS } from "./lb4-pflegesystem";
import { LB5_LESSONS } from "./lb5-zuhause";
import { LB6_LESSONS } from "./lb6-grenzen";
import { SOURCES, STUDIES_WITHOUT_PAGE } from "./sources";

export { ALL_SAFETY } from "./safety";
export { EDITORIAL_DATE, HELPLINES, SOURCES, STAGES, STUDIES_WITHOUT_PAGE, TERMS } from "./sources";

export const LESSONS: readonly Lesson[] = [
  ...LB1_LESSONS,
  ...LB2_LESSONS,
  ...LB3_LESSONS,
  ...LB4_LESSONS,
  ...LB5_LESSONS,
  ...LB6_LESSONS,
];

export const CORE_LESSONS: readonly Lesson[] = LESSONS;

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export type Ref = SourceRef | StudyRef;

const REFS = new Map<string, Ref>([...SOURCES, ...STUDIES_WITHOUT_PAGE].map((ref) => [ref.id, ref]));

export function findRef(id: string): Ref | undefined {
  return REFS.get(id);
}

/** Every source a lesson cites, in the order of its safety notes and claims, without repeats. */
export function refIdsOf(lesson: Lesson): readonly string[] {
  return [
    ...new Set([
      ...(lesson.safetyNotes ?? []).flatMap((note) => note.refs),
      ...lesson.paragraphs.flatMap((p) => p.claims.flatMap((claim) => claim.refs)),
    ]),
  ];
}
