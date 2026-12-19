import { coldWar } from "./cold-war";
import { dictatorship } from "./dictatorship";
import { postwar } from "./postwar";
import { rights } from "./rights";
import { weimar } from "./weimar";

export { CURRICULUM_URL, SOURCES, STAGES } from "./sources";
export const LESSONS = [...weimar, ...dictatorship, ...rights, ...postwar, ...coldWar];
export const CORE_LESSONS = LESSONS;
export const findLesson = (id: string) => LESSONS.find((entry) => entry.id === id);
