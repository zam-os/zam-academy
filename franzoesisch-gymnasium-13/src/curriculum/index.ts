import type { Lesson, Track } from "../model/types";
import { S1 } from "./s1-kommunikation";
import { S2 } from "./s2-grammatik";
import { S3 } from "./s3-wortschatz-aussprache";
import { S4 } from "./s4-interkulturell";
import { S5 } from "./s5-texte-medien";
import { S6 } from "./s6-methodik";
import { S7 } from "./s7-themen";
import { UNIT_ORDER, UNITS } from "./lehrplan";

export { ALL_EXPECTATIONS, UNITS, UNIT_ORDER } from "./lehrplan";
export { EDITORIAL_DATE, SOURCES, STAGES, TRACK_LABELS, TRACK_SHORT_LABELS } from "./sources";

/**
 * The place of a lesson in the Fachlehrpläne: gA and eA follow the joint plan
 * "F12/13", the late-starting track its own plan "F13".
 */
function placed(lesson: Lesson): Lesson {
  const unit = UNITS[lesson.unit];
  const plan = unit?.plan ?? lesson.unit;
  const joint = lesson.tracks.some((track) => track === "gA" || track === "eA");
  const late = lesson.tracks.includes("spaet");
  const where = [
    ...(joint ? [`F12/13 LB ${plan}`] : []),
    ...(late ? [`F13 LB ${plan} (spät)`] : []),
  ].join(" · ");
  return { ...lesson, lehrplan: `${where}: ${unit?.title ?? lesson.unit}` };
}

export const LESSONS: Lesson[] = [
  ...S1,
  ...S2,
  ...S3,
  ...S4,
  ...S5,
  ...S6,
  ...S7,
]
  .map(placed)
  .sort((a, b) =>
    a.lb - b.lb || UNIT_ORDER.indexOf(a.unit as (typeof UNIT_ORDER)[number]) -
      UNIT_ORDER.indexOf(b.unit as (typeof UNIT_ORDER)[number])
  );

export const CORE_LESSONS: Lesson[] = LESSONS.filter((lesson) => !lesson.optional);
export const lessonsForTrack = (track: Track): Lesson[] =>
  CORE_LESSONS.filter((lesson) => lesson.tracks.includes(track));

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
