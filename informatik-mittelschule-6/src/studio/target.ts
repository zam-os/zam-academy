import { esc } from "../practice";
import type { Target } from "./types";

/** A place in a picture that can be tapped or reached by key. */
export const targetHtml = (
  target: Target,
  found: boolean,
  attribute: string,
): string => {
  const r = target.r ?? 52;
  const shape = (more: string) =>
    target.w
      ? `<rect x="${-target.w}" y="${-r}" width="${2 * target.w}" height="${2 * r}" rx="12" ${more}/>`
      : `<circle r="${r}" ${more}/>`;
  return `<g class="find ${found ? "found" : "waiting"}" role="button" tabindex="0" ${attribute}="${target.id}" aria-label="${esc(target.label.replace(/\*/g, ""))}" transform="translate(${target.x} ${target.y})">${shape('fill="transparent"')}${shape('class="find-ring" fill="none"')}</g>`;
};

export function bindTarget(target: SVGElement, act: () => void): void {
  target.addEventListener("click", act);
  target.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    act();
  });
}
