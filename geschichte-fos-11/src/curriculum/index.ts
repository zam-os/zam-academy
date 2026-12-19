import { DEUTSCHLAND } from "./deutschland";
import { DIKTATUREN } from "./diktaturen";
import { EPOCHE } from "./epoche";
import { IDEOLOGIEN } from "./ideologien";
import { METHODEN } from "./methoden";

export { CURRICULUM_URL, SOURCES, STAGES } from "./sources";
/** Lesson order is the learning path; ids are a public contract once published. */
export const LESSONS = [...METHODEN, ...EPOCHE, ...IDEOLOGIEN, ...DEUTSCHLAND, ...DIKTATUREN];
export const CORE_LESSONS = LESSONS;
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
