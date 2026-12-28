// The material of a lesson, opened again beneath the later steps.
import { esc } from "./practice";
import type { Lesson } from "./types";

export const renderMaterial = (lesson: Lesson): string =>
	`<p class="small">${esc(lesson.materialLabel)}</p><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p>`;
