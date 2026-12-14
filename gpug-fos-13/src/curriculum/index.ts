import { EPOCHEN_ANTIKE_MA } from "./epochen-antike-ma";
import { EPOCHEN_LAENGSSCHNITT } from "./epochen-laengsschnitt";
import { EPOCHEN_NEUZEIT } from "./epochen-neuzeit";
import { METHODEN } from "./methoden";
import { NAHER_OSTEN } from "./naher-osten";
import { WELTREGIONEN } from "./weltregionen";

export { CURRICULUM_URL, SOURCES, STAGES } from "./sources";

/** Lesson order is the learning path; ids are a public contract once published. */
export const LESSONS = [
  ...METHODEN,
  ...EPOCHEN_ANTIKE_MA,
  ...EPOCHEN_NEUZEIT,
  ...EPOCHEN_LAENGSSCHNITT,
  ...NAHER_OSTEN,
  ...WELTREGIONEN,
];

export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string) => LESSONS.find((lesson) => lesson.id === id);
