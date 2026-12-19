import type { Lesson, Stage, Track } from "../model/types";
import { TRACKS } from "../model/types";
import { HOUSEHOLD } from "./andere-1-household";
import { LAW } from "./andere-2-law";
import { BUSINESS } from "./andere-3-business";
import { MARKETS, SAVING } from "./shared-markets";
import { COMPANIES } from "./wwg-1-companies";
import { PUBLIC_LAW } from "./wwg-2-public-law";
import { DIGITAL_MARKETS } from "./wwg-3-digital-markets";
import { BEHAVIOUR } from "./wwg-4-behaviour";
import { PROFILE } from "./wwg-5-profile";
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
      return `WR10 LB ${unit} (${TRACK_SHORT[track]}): ${UNIT_TITLES[track][unit]}`;
    })
    .join(" · ");

const finish = (lessons: Lesson[]): Lesson[] =>
  lessons.map((lesson) => ({
    ...lesson,
    tracks: TRACKS.filter((track) => lesson.places[track]),
    lehrplan: label(lesson),
  }));

/** Each learning path in the order of its Fachlehrplan. Shared lessons appear in both. */
const WWG_PATH = finish([...COMPANIES, ...PUBLIC_LAW, ...MARKETS, ...DIGITAL_MARKETS, ...BEHAVIOUR, ...PROFILE]);
const ANDERE_ONLY = finish([...HOUSEHOLD, ...SAVING]);
const shared = WWG_PATH.filter((lesson) => lesson.tracks?.includes("andere"));
const ANDERE_PATH = [...ANDERE_ONLY, ...shared, ...finish([...LAW, ...BUSINESS])];

export const PATHS: Record<Track, Lesson[]> = { WWG: WWG_PATH, andere: ANDERE_PATH };

/** Every lesson once: the WWG path, then the lessons only the other plan has. ZAM atoms follow this order. */
export const LESSONS: Lesson[] = [
  ...WWG_PATH,
  ...ANDERE_PATH.filter((lesson) => !lesson.tracks?.includes("WWG")),
];

export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);

/** The Lernbereich number of a lesson in one plan, for example 5 for unit "5.3". */
export const lbIn = (lesson: Lesson, track: Track): number =>
  Number((lesson.places[track] ?? "0").split(".")[0]);

export function stageOf(lesson: Lesson, track: Track): Stage {
  const own = lesson.places[track] ? track : (lesson.tracks?.[0] ?? track);
  return STAGES.find((stage) => stage.track === own && stage.lb === lbIn(lesson, own)) ?? STAGES[0];
}

export const stagesOf = (track: Track) => STAGES.filter((stage) => stage.track === track);
