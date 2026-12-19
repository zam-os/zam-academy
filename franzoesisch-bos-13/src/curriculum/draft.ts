import type { Lesson } from "../model/types";

export type LessonDraft = Omit<
  Lesson,
  "tracks" | "lb" | "unit" | "covers" | "sourceIds" | "lehrplan"
>;
