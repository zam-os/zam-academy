import { esc } from "./practice";
import type { DiagramNode, Lesson } from "./types";

function renderVerse(latin: string): string {
	return latin.split("‖").map((half) =>
		`<span class="meter-half">${half.split("|").map((foot) =>
			`<span class="verse-foot">${esc(foot.trim())}</span>`,
		).join("")}</span>`,
	).join('<span class="verse-break" aria-label="Einschnitt">‖</span>');
}

function renderNode(node: DiagramNode, meter: boolean): string {
	return `<button type="button" class="diagram-node" data-diagram-node="${esc(node.id)}" aria-pressed="false" aria-controls="diagram-detail">
		<span class="node-badge">${esc(node.badge)}</span>
		<strong>${esc(node.label)}</strong>
		${node.latin ? `<span class="node-latin" lang="la">${meter ? renderVerse(node.latin) : esc(node.latin)}</span>` : ""}
	</button>`;
}

export function renderDiagram(lesson: Lesson): string {
	const { kind, title, caption, parts } = lesson.diagram;
	return `<figure class="diagram-card" aria-labelledby="diagram-title">
		<h3 id="diagram-title">${esc(title)}</h3>
		<figcaption class="diagram-caption">${esc(caption)}</figcaption>
		<div class="diagram-layout" data-kind="${kind}">
			${kind === "map" ? '<div class="map-land" aria-hidden="true"></div><span class="map-north" aria-hidden="true">↑ N</span><span class="map-ocean">Atlantik</span><span class="map-province">Römische Provinz</span>' : ""}
			${kind === "river" ? '<div class="river-channel" aria-hidden="true"></div><span class="river-direction">Fließrichtung ↘</span>' : ""}
			${parts.map((node) => renderNode(node, kind === "meter" && node.id !== "part-3")).join("")}
		</div>
		<div class="diagram-detail" id="diagram-detail" role="status">Wähle einen Baustein.</div>
	</figure>`;
}

export function bindDiagram(lesson: Lesson, container: HTMLElement): void {
	const buttons = container.querySelectorAll<HTMLButtonElement>("[data-diagram-node]");
	const detail = container.querySelector<HTMLElement>("#diagram-detail");
	if (!detail) return;
	for (const button of buttons) {
		button.addEventListener("click", () => {
			const node = lesson.diagram.parts.find(({ id }) => id === button.dataset.diagramNode);
			if (!node) return;
			for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
			detail.textContent = node.detail;
		});
	}
}
