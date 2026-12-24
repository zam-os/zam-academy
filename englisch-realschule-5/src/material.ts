// The material of a lesson, opened again beneath the later steps.
import { esc } from "./practice";
import type { Lesson } from "./types";

/** Four mediation tasks are set and answered in German. */
export const taskLanguage = (prompt: string): "de" | "en" =>
	prompt.includes("auf Deutsch") ? "de" : "en";

export function renderMaterial(lesson: Lesson): string {
	return `<p class="small">${esc(lesson.materialLabel)}</p><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p>${
		lesson.graphic
			? '<p class="small">Erfundene Übungsdaten, keine Messwerte und keine repräsentative Studie.</p>'
			: ""
	}`;
}
