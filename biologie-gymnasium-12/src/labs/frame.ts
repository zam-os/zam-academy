import { esc } from "../workshop";
import { P } from "../figures/draw";
import { fmtDe, type LabState } from "./core";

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
  return `<svg class="figure-svg lab-visual" viewBox="0 0 920 300" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="904" height="284" rx="18" class="panel-bg"/>
    <text x="28" y="34" class="lbl strong">${esc(title)}</text>
    <text x="28" y="56" class="lbl tiny muted">${esc(detail)}</text>
    <g class="lab-scene" data-lab-scene="${kind}" transform="translate(18 72)">${scene}</g>
    <line x1="462" y1="70" x2="462" y2="280" class="guide"/>
    ${bars
      .slice(0, 4)
      .map(([label, value, color], index) => {
        // Three bars keep the wide spacing; a fourth (dihybrid phenotypes) tightens it.
        const y = bars.length > 3 ? 80 + index * 48 : 92 + index * 58;
        const clamped = Math.max(0, Math.min(100, value));
        return `<text x="490" y="${y + 15}" class="lbl tiny">${esc(label)}</text>
          <rect x="490" y="${y + 23}" width="310" height="20" rx="10" fill="var(--soft)"/>
          <rect class="lab-value-bar" x="490" y="${y + 23}" width="${Math.max(6, clamped * 3.1)}" height="20" rx="10" fill="${color}"/>
          <text x="816" y="${y + 38}" class="lbl tiny strong">${fmtDe(value)} ${unit}</text>`;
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
): string =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(text)}</text>`;

export const num = (state: LabState, key: string, fallback: number): number =>
  typeof state[key] === "number" ? Number(state[key]) : Number(state[key] ?? fallback);

export const r1 = (value: number): number => Math.round(value * 10) / 10;

/** Deterministic pseudo-random numbers (mulberry32) so labs and tests agree. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const COLORS = {
  a: P.blue,
  t: P.amber,
  g: P.green,
  c: P.red,
  u: P.purple,
} as const;
