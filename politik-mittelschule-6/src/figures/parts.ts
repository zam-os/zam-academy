import { esc } from "../workshop";

export function hotspotAttrs(
  figureId: string,
  index: number,
  selectedIndex: number,
  label: string,
  toneClass: string,
): string {
  const active = index === selectedIndex;
  return `class="svg-part ${toneClass}${active ? " is-active" : ""}" data-figure-part="${esc(figureId)}:${index}" role="button" tabindex="0" aria-pressed="${active ? "true" : "false"}" aria-label="${esc(label)}"`;
}

export function renderBadge(x: number, y: number, num: number, fillVar: string): string {
  return `<g aria-hidden="true"><circle cx="${x}" cy="${y}" r="13" class="svg-badge-bg" fill="${fillVar}"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" class="svg-badge-text">${num}</text></g>`;
}
