import { PARTICIPATION } from "./participation";
import { MODERNITY } from "./modernity";
import { EMANCIPATION } from "./emancipation";
import { DICTATORSHIP } from "./dictatorship";
import { DIVISION } from "./division";
import { UNITY } from "./unity";
import { MEMORY } from "./memory";
import type { Track } from "../model/types";

export { CURRICULUM_URLS, SOURCES, STAGES } from "./sources";
export const LESSONS = [...PARTICIPATION, ...MODERNITY, ...EMANCIPATION, ...DICTATORSHIP, ...DIVISION, ...UNITY, ...MEMORY];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.advanced);
export const lessonsForTrack = (track: Track) => track === "eA" ? LESSONS : CORE_LESSONS;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
