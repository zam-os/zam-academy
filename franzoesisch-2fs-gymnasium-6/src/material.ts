// The original full explanation and material of a lesson, always available
// under "Alles noch einmal lesen".
import { esc } from "./practice";
import type { Lesson, Task } from "./types";

/** Most tasks are answered in French; some explicitly ask for German. */
export const answerLanguage = (task: Task): "de" | "fr" => task.language ?? "fr";

export const renderMaterial = (lesson: Lesson): string =>
	`<p class="small">${esc(lesson.materialLabel)}</p><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p>`;

export const renderFullText = (lesson: Lesson): string =>
	`${lesson.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}${renderMaterial(lesson)}`;
