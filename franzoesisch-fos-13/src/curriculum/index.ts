import type { Course, Lesson } from "../model/types";
import { LESSON_OVERRIDES, UNITS } from "./lehrplan";
import { S1A } from "./s1a-verstehen-sprechen";
import { S1B } from "./s1b-schreiben-mitteln";
import { S2_FOS13_A } from "./s2-fos13-grammatik-a";
import { S2_FOS13_B } from "./s2-fos13-grammatik-b";
import { S2C } from "./s2c-kern-grammatik";
import { S3 } from "./s3-wortschatz";
import { S4 } from "./s4-interkulturell";
import { S45_FOS13_NEU } from "./s45-fos13-neu";
import { S5 } from "./s5-texte-medien";
import { S6 } from "./s6-methoden";
import { S7_FOS13_NEU } from "./s7-fos13-themen-neu";
import { S7_BASIS } from "./s7-themen-basis";

export { ALL_EXPECTATIONS, LESSON_OVERRIDES, UNITS, UNIT_ORDER } from "./lehrplan";
export { EDITORIAL_DATE, SOURCES, STAGES } from "./sources";

const SOURCE_BY_TRACK: Record<Course, string> = {
  G: "lpG",
  A: "lpA",
  AHR: "lpAHR",
  F: "lpF",
};

const sourceLessons = [
  ...S1A,
  ...S1B,
  ...S2_FOS13_A,
  ...S2_FOS13_B,
  ...S2C,
  ...S3,
  ...S4,
  ...S45_FOS13_NEU,
  ...S5,
  ...S6,
  ...S7_FOS13_NEU,
  ...S7_BASIS,
];

const LESSON_ORDER = Object.keys(LESSON_OVERRIDES);

export const LESSONS: Lesson[] = sourceLessons
  .map((lesson) => {
    const override = LESSON_OVERRIDES[lesson.id];
    if (!override) throw new Error(`Lehrplanzuordnung fehlt: ${lesson.id}`);
    const unit = UNITS[override.unit];
    return {
      ...lesson,
      ...override,
      sourceIds: override.tracks.map((track) => SOURCE_BY_TRACK[track]),
      lehrplan: `FOS13 LB ${unit.plan}: ${unit.title} (${override.tracks.join("/")})`,
    };
  })
  .sort((a, b) => LESSON_ORDER.indexOf(a.id) - LESSON_ORDER.indexOf(b.id));

export const CORE_LESSONS = LESSONS;

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
