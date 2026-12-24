// The material of a lesson, opened again beneath the later steps.
import { esc } from "./practice";
import type { Lesson, Task } from "./types";

/** The tasks are set in German; almost all of them are answered in French. */
export const answerLanguage = (task: Task): "de" | "fr" => task.language ?? "fr";

export const renderMaterial = (lesson: Lesson): string =>
	`<p class="small">${esc(lesson.materialLabel)}</p><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p>`;
