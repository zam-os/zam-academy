import { DIVIDED } from "./divided";
import { REVOLUTION } from "./revolution";
import { EUROPE } from "./europe";
import { WORLD } from "./world";

export { CURRICULUM_URL, SOURCES, STAGES } from "./sources";
export const LESSONS = [...DIVIDED, ...REVOLUTION, ...EUROPE, ...WORLD];
export const CORE_LESSONS = LESSONS;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
