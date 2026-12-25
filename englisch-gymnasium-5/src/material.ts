// The material of a lesson, opened again beneath the later steps.
import { esc } from "./practice";
import type { Lesson, Task } from "./types";

/** The tasks are set in German; almost all of them are answered in English. */
export const answerLanguage = (task: Task): "de" | "en" => task.language ?? "en";

export const renderMaterial = (lesson: Lesson): string =>
	`<p class="small">${esc(lesson.materialLabel)}</p><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p>`;
