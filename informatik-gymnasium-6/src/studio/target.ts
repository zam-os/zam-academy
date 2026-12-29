// The clickable hotspot frame on an opening picture for `finds` explorations.
import { esc } from "../practice";

export const targetHtml = (
  id: string,
  x: number,
  y: number,
  r = 44,
  w = r,
  label = "",
): string =>
  `<g class="target" data-find="${id}" tabindex="0" role="button" aria-label="${esc(label)}" aria-pressed="false"><rect x="${x - w}" y="${y - r}" width="${w * 2}" height="${r * 2}" rx="18" fill="transparent" stroke="none"/><rect class="target-ring" x="${x - w + 4}" y="${y - r + 4}" width="${w * 2 - 8}" height="${r * 2 - 8}" rx="16" fill="none"/><circle class="target-dot" cx="${x}" cy="${y}" r="13"/></g>`;

export function bindTarget(
  element: Element,
  trigger: () => void,
): void {
  element.addEventListener("click", trigger);
  element.addEventListener("keydown", (event) => {
    const key = (event as KeyboardEvent).key;
    if (key === "Enter" || key === " ") {
      event.preventDefault();
      trigger();
    }
  });
}
