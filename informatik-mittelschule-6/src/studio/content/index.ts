import type { StudioLesson } from "../types";
import { STUDIO_STAGE_1 } from "./stage-1";
import { STUDIO_STAGE_2 } from "./stage-2";

export const STUDIO: StudioLesson[] = [...STUDIO_STAGE_1, ...STUDIO_STAGE_2];

const BY_ID = new Map(STUDIO.map((lesson) => [lesson.id, lesson]));

export function studioLesson(id: string): StudioLesson {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`Missing studio content for ${id}`);
  return found;
}
