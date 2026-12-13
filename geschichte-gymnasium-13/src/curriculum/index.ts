import { CONFLICT } from "./conflict";
import { POWERS } from "./powers";
import { REGION } from "./region";
import { SYSTEMS } from "./systems";
import { EUROPE } from "./europe";
import type { Track } from "../model/types";

export { CURRICULUM_URLS, SOURCES, STAGES } from "./sources";
export const LESSONS = [...CONFLICT, ...POWERS, ...REGION, ...SYSTEMS, ...EUROPE];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.advanced);
export const lessonsForTrack = (track: Track) => track === "eA" ? LESSONS : CORE_LESSONS;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
