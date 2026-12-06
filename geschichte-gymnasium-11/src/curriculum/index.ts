import { MEMORY } from "./memory";
import { MIGRATION } from "./migration";

export { CURRICULUM_URL, SOURCES, STAGES } from "./sources";
export const LESSONS = [...MEMORY, ...MIGRATION];
export const CORE_LESSONS = LESSONS;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
