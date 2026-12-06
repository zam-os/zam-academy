import { renderLanguageModel, renderModelGoals } from "./language-model";
import { esc } from "./practice";
import type { Lesson } from "./types";

/** Crisp inline SVG icon per official Lernbereich (no icon fonts, no requests). */
export function renderStageIcon(stageId: string): string {
	const common =
		'class="stage-svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
	if (stageId === "sprechen")
		return `<svg ${common}><path d="M4 6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H6a2 2 0 0 1-2-2z"/><path d="M19 8a4 4 0 0 1 0 6"/></svg>`;
	if (stageId === "lesen")
		return `<svg ${common}><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v16H4.5A2.5 2.5 0 0 0 2 21.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v16h7.5A2.5 2.5 0 0 1 22 21.5z"/></svg>`;
	if (stageId === "schreiben")
		return `<svg ${common}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`;
	return `<svg ${common}><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 10.9 15.7 7.1M8.3 13.1l7.4 3.8"/></svg>`;
}

export function renderVisual(lesson: Lesson): string {
	return `<section class="panel visual-workshop" aria-labelledby="visual-title"><h2 id="visual-title">${esc(lesson.visual.title)}</h2><p class="small">Wähle eine der drei Varianten und vergleiche, was sich verändert.</p><div class="diagram" data-model-container>${renderLanguageModel(lesson)}</div><div class="visual-steps">${lesson.visual.steps.map((step, i) => `<button type="button" class="visual-step" data-visual-step="${i}" aria-pressed="false" aria-controls="visual-detail"><span class="step-label">${esc(step.label)}</span><strong>${esc(step.text)}</strong></button>`).join("")}</div><p id="visual-detail" role="status">Wähle eine Variante aus.</p>${renderModelGoals(lesson)}</section>`;
}

export function bindVisual(root: HTMLElement, lesson: Lesson): void {
	const explored = new Set<number>();
	const buttons =
		root.querySelectorAll<HTMLButtonElement>("[data-visual-step]");
	for (const [index, button] of Array.from(buttons).entries()) {
		button.addEventListener("click", () => {
			const step = lesson.visual.steps[index];
			if (!step) return;
			explored.add(index);
			const goalPanel = root.querySelector<HTMLElement>("[data-model-goals]");
			if (goalPanel) goalPanel.outerHTML = renderModelGoals(lesson, explored);
			const diagram = root.querySelector<HTMLElement>("[data-model-container]");
			if (diagram) diagram.innerHTML = renderLanguageModel(lesson, index);
			buttons.forEach((b) =>
				b.setAttribute("aria-pressed", String(b === button)),
			);
			const detail = root.querySelector<HTMLElement>("#visual-detail");
			if (detail) detail.textContent = `${step.label}: ${step.detail}`;
		});
	}
}
