import { esc } from "../workshop";
import { fmtDe } from "./core";

export type LabBar = [label: string, value: number, color: string];

/**
 * The shared frame of every lab: a state-driven scene on the left
 * (drawn inside translate(18 72), about 430 × 205 units) and up to four
 * value bars on the right. Tests look for .lab-scene, data-lab-scene and
 * .lab-value-bar.
 */
export function labSvg(
  kind: string,
  title: string,
  detail: string,
  scene: string,
  bars: LabBar[],
  unit = "%",
): string {
  const max = unit === "%" ? 100 : Math.max(1, ...bars.map(([, value]) => value));
  const summary = bars.map(([label, value]) => `${label}: ${fmtDe(value, 1)} ${unit}`).join(", ");
  return `<svg class="figure-svg lab-visual" viewBox="0 60 460 230" role="img" aria-label="${esc(title + ". " + detail)}" xmlns="http://www.w3.org/2000/svg">
    <g class="lab-scene" data-lab-scene="${kind}" transform="translate(18 72)">${scene}</g>
  </svg><svg class="figure-svg lab-visual" viewBox="462 60 460 230" role="img" aria-label="${esc(summary)}" xmlns="http://www.w3.org/2000/svg">
    ${bars
      .slice(0, 4)
      .map(([label, value, color], index) => {
        // Three bars keep the wide spacing; a fourth tightens it.
        const y = bars.length > 3 ? 80 + index * 48 : 92 + index * 58;
        const clamped = Math.max(0, Math.min(100, (100 * value) / max));
        return `<text x="490" y="${y + 15}" class="lbl tiny">${esc(label)}</text>
          <rect x="490" y="${y + 23}" width="310" height="20" rx="10" fill="var(--soft)"/>
          <rect class="lab-value-bar" x="490" y="${y + 23}" width="${clamped * 3.1}" height="20" rx="10" fill="${color}"/>
          <text x="808" y="${y + 38}" class="lbl tiny strong">${fmtDe(value, unit === "ms" && !Number.isInteger(value) ? 1 : 0)} ${unit}</text>`;
      })
      .join("")}
  </svg>`;
}

/** Plain SVG text with the figure label classes. */
export const tx = (
  x: number,
  y: number,
  text: string,
  cls = "lbl tiny",
  anchor: "start" | "middle" | "end" = "middle",
): string => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(text)}</text>`;
