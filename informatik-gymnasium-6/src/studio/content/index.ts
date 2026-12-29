// Lookup table of all 12 five-step studio lessons (NT6 2.1–2.3).
import type { StudioLesson } from "../types";
import { STUDIO_STAGE_1 } from "./stage-1";
import { STUDIO_STAGE_2 } from "./stage-2";
import { STUDIO_STAGE_3 } from "./stage-3";

export const STUDIO: ReadonlyArray<StudioLesson> = [
  ...STUDIO_STAGE_1,
  ...STUDIO_STAGE_2,
  ...STUDIO_STAGE_3,
];

const byId = new Map(STUDIO.map((entry) => [entry.id, entry]));

export function studioOf(lessonId: string): StudioLesson | undefined {
  return byId.get(lessonId);
}

export function studioLesson(lessonId: string): StudioLesson {
  const found = byId.get(lessonId);
  if (!found) throw new Error(`Missing studio lesson: ${lessonId}`);
  return found;
}
