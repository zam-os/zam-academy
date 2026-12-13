import { EINFLUSS } from "./einfluss";
import { GESELLSCHAFT } from "./gesellschaft";
import { INTERNATIONAL } from "./international";
import { REDEN } from "./reden";
import { DEUTSCHLAND } from "./deutschland";
import { DIKTATUREN } from "./diktaturen";
import { EPOCHE } from "./epoche";
import { IDEOLOGIEN } from "./ideologien";
import { METHODEN } from "./methoden";

export { CURRICULUM_URL, SOURCES, STAGES } from "./sources";
/** Lesson order is the learning path; ids are a public contract once published. */
export const LESSONS = [
  ...METHODEN, ...REDEN, ...EPOCHE, ...IDEOLOGIEN, ...DEUTSCHLAND, ...DIKTATUREN,
  ...GESELLSCHAFT, ...EINFLUSS, ...INTERNATIONAL,
];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
