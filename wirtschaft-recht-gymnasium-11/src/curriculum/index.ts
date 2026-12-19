import type { Lesson, Stage, Track } from "../model/types";
import { TRACKS } from "../model/types";
import { ORDER } from "./lb1-order";
import { LAW } from "./lb2-law";
import { TRADE } from "./lb3-trade";
import { FUTURE } from "./future";
import { CAPITAL } from "./wwg-4-capital";
import { INSTITUTIONS } from "./wwg-5-institutions";
import { PROFILE } from "./wwg-7-profile";
import { STAGES, TRACK_SHORT, UNIT_TITLES } from "./sources";

export {
  CURRICULUM_URLS,
  EDITORIAL_DATE,
  SOURCES,
  STAGES,
  TRACK_LABELS,
  TRACK_SHORT,
  UNIT_TITLES,
} from "./sources";

const label = (lesson: Lesson) =>
  TRACKS.filter((track) => lesson.places[track])
    .map((track) => {
      const unit = lesson.places[track] ?? "";
      return `WR11 LB ${unit} (${TRACK_SHORT[track]}): ${UNIT_TITLES[track][unit]}`;
    })
    .join(" · ");

const finish = (lessons: Lesson[]): Lesson[] =>
  lessons.map((lesson) => ({
    ...lesson,
    tracks: TRACKS.filter((track) => lesson.places[track]),
    lehrplan: label(lesson),
  }));

/**
 * The WWG path in the order of its Fachlehrplan. The other plan teaches WWG LB 1, 2, 3 and 6 with the
 * same competences and contents, so its path is the shared part of the WWG path, in the same order.
 */
const WWG_PATH = finish([...ORDER, ...LAW, ...TRADE, ...CAPITAL, ...INSTITUTIONS, ...FUTURE, ...PROFILE]);
const ANDERE_PATH = WWG_PATH.filter((lesson) => lesson.tracks?.includes("andere"));

export const PATHS: Record<Track, Lesson[]> = { WWG: WWG_PATH, andere: ANDERE_PATH };

/** Every lesson once, in the order of the WWG path. ZAM atoms follow this order. */
export const LESSONS: Lesson[] = WWG_PATH;

export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);

/** The Lernbereich number of a lesson in one plan, for example 7 for unit "7.3". */
export const lbIn = (lesson: Lesson, track: Track): number =>
  Number((lesson.places[track] ?? "0").split(".")[0]);

export function stageOf(lesson: Lesson, track: Track): Stage {
  const own = lesson.places[track] ? track : (lesson.tracks?.[0] ?? track);
  return STAGES.find((stage) => stage.track === own && stage.lb === lbIn(lesson, own)) ?? STAGES[0];
}

export const stagesOf = (track: Track) => STAGES.filter((stage) => stage.track === track);
