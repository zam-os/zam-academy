import type { Diagram } from "./model/types";
import { esc } from "./workshop";

export function renderVisual(diagram: Diagram, id: string): string {
  const titleId = `visual-title-${id}`;
  return `<figure class="historical-diagram diagram-${diagram.kind}" aria-labelledby="${titleId}">
    <figcaption id="${titleId}">${esc(diagram.title)}</figcaption>
    <ul role="list">${diagram.steps.map(([label, detail]) =>
      `<li><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    ).join("")}</ul>
  </figure>`;
}
