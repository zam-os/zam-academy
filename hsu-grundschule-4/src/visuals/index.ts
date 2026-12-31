import { escapeHtml } from "../model/format";
import type { Visual } from "./art";
import { community } from "./community";
import { health } from "./health";
import { nature } from "./nature";
import { places } from "./places";
import { technology } from "./technology";

export const visuals = { ...community, ...health, ...nature, ...places, ...technology };
export type VisualKey = keyof typeof visuals;

export function stationPreview(key: VisualKey): string {
	const { choices, diagram } = visuals[key];
	const thumbnails = choices.map(([, , thumbnail]) => thumbnail).join("");
	return `<span class="station-preview" aria-hidden="true">${thumbnails || diagram?.(0)}</span>`;
}

export function renderVisual(key: VisualKey): string {
	const { choices, diagram } = visuals[key];
	return `<div class="explorer" data-visual="${key}">
		${diagram ? `<div class="explorer-scene">${diagram(0)}</div>` : ""}
		<div class="explorer-options" role="group" aria-label="Zum Erkunden auswählen" style="--columns:${choices.length > 5 ? 4 : choices.length}">
			${choices
				.map(
					([label, , picture], i) => `<button type="button" aria-pressed="${i === 0}"
				data-action="explore" data-index="${i}">
				${picture ?? ""}${escapeHtml(label)}
			</button>`,
				)
				.join("")}
		</div>
		<p class="observation" role="status">${escapeHtml(choices[0][1])}</p>
	</div>`;
}

// Keep focus, scroll position and any open reading separate from graded lab state.
export function explore(button: HTMLElement): void {
	const panel = button.closest<HTMLElement>("[data-visual]");
	if (!panel) return;
	const visual: Visual = visuals[panel.dataset.visual as VisualKey];
	const index = Number(button.dataset.index);
	if (!visual?.choices[index]) return;
	for (const option of panel.querySelectorAll("button")) {
		option.setAttribute("aria-pressed", String(option === button));
	}
	const scene = panel.querySelector(".explorer-scene");
	if (scene && visual.diagram) scene.innerHTML = visual.diagram(index);
	const observation = panel.querySelector(".observation");
	if (observation) observation.textContent = visual.choices[index][1];
}
