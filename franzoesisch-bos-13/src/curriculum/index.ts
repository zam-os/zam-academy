import type { Lesson, Track } from "../model/types";
import { LESSON_META, UNITS } from "./lehrplan";
import { S1_KOMMUNIKATION } from "./s1-kommunikation";
import { S2A_FORMEN_ZEITEN } from "./s2a-formen-zeiten";
import { S2B_MODI_STIL } from "./s2b-modi-stil";
import { S3_WORTSCHATZ } from "./s3-wortschatz";
import { S4_INTERKULTURELL } from "./s4-interkulturell";
import { S5_MEDIEN } from "./s5-medien";
import { S6_METHODEN } from "./s6-methoden";
import { S7_THEMEN } from "./s7-themen";

export { ALL_EXPECTATIONS, LESSON_META, UNITS, UNIT_ORDER } from "./lehrplan";
export { EDITORIAL_DATE, SOURCES, STAGES } from "./sources";

const TRACK_SOURCE: Record<Track, string> = {
  G: "lpG",
  A: "lpA",
  AHR: "lpAHR",
  F: "lpF",
};

const drafts = [
  ...S1_KOMMUNIKATION,
  ...S2A_FORMEN_ZEITEN,
  ...S2B_MODI_STIL,
  ...S3_WORTSCHATZ,
  ...S4_INTERKULTURELL,
  ...S5_MEDIEN,
  ...S6_METHODEN,
  ...S7_THEMEN,
];

export const LESSONS: Lesson[] = drafts
  .map((draft) => {
    const meta = LESSON_META[draft.id];
    if (!meta) throw new Error(`Lehrplanzuordnung fehlt: ${draft.id}`);
    const unit = UNITS[meta.unit];
    return {
      ...draft,
      tracks: meta.tracks,
      lb: meta.lb,
      unit: meta.unit,
      covers: meta.covers,
      sourceIds: meta.tracks.map((tr) => TRACK_SOURCE[tr]),
      lehrplan: `BOS13 LB ${unit.plan}: ${unit.title} (${meta.tracks.join("/")})`,
    };
  })
  .sort((a, b) => a.lb - b.lb);

export const CORE_LESSONS = LESSONS;

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
