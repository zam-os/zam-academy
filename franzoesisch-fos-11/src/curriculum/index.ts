import type { Lesson } from "../model/types";
import { LESSON_OVERRIDES, UNITS } from "./lehrplan";
import { S1A } from "./s1a-verstehen-sprechen";
import { S1B } from "./s1b-schreiben-mitteln";
import { S2A } from "./s2a-beschreiben";
import { S2B } from "./s2b-conditionnel-verben";
import { S2C } from "./s2c-wiederholung";
import { S2D } from "./s2d-aufbaukurs";
import { S2E } from "./s2e-indirekte-rede";
import { S2F } from "./s2f-daten-mengen";
import { S2G } from "./s2g-grammatik-vertiefung";
import { S3A } from "./s3a-wortschatz";
import { S3B } from "./s3b-wendungen";
import { S4 } from "./s4-frankreich-europa";
import { S5 } from "./s5-texte-medien";
import { S6 } from "./s6-lernen";
import { S7 } from "./s7-themen";
import { S7B } from "./s7b-lebenswelt";
import { FACTORY_DEPTH } from "./factory-depth";

export { ALL_EXPECTATIONS, LESSON_OVERRIDES, UNITS, UNIT_ORDER } from "./lehrplan";
export { EDITORIAL_DATE, SOURCES, STAGES } from "./sources";

const sourceLessons = [
  ...S1A,
  ...S1B,
  ...S2A,
  ...S2B,
  ...S2C,
  ...S2D,
  ...S2E,
  ...S2F,
  ...S2G,
  ...S3A,
  ...S3B,
  ...S4,
  ...S5,
  ...S6,
  ...S7,
  ...S7B,
];

export const LESSONS: Lesson[] = sourceLessons
  .map((lesson) => {
    const override = LESSON_OVERRIDES[lesson.id];
    if (!override) throw new Error(`Lehrplanzuordnung fehlt: ${lesson.id}`);
    const unit = UNITS[override.unit];
    return {
      ...lesson,
      ...override,
      ...(FACTORY_DEPTH[lesson.id] ?? {}),
      sourceIds: override.tracks.includes("A") ? ["lp", "lpA"] : ["lp"],
      lehrplan: `FOS11 LB ${unit.plan}: ${unit.title} (${override.tracks.join("/")})`,
    };
  })
  .sort((a, b) => a.lb - b.lb);

export const CORE_LESSONS = LESSONS;

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
