/**
 * Shared SVG primitives for Biologie 12 diagrams and interactive ExplorerFigures.
 * Colours bind to CSS variables in styles.css so Light and Dark themes adapt
 * without hard-coded contrasts.
 */
import { esc } from "../workshop";

export const f1 = (n: number): string => (Math.round(n * 10) / 10).toString();

export const P = {
  ink: "var(--f-ink)",
  halo: "var(--f-halo)",
  line: "var(--f-line)",
  sky: "var(--f-sky)",
  sea: "var(--f-sea)",
  land: "var(--f-land)",
  earth: "var(--f-earth)",
  sand: "var(--f-sand)",
  stone: "var(--f-stone)",
  wood: "var(--f-wood)",
  green: "var(--f-green)",
  amber: "var(--f-amber)",
  blue: "var(--f-blue)",
  purple: "var(--f-purple)",
  red: "var(--f-red)",
  teal: "var(--f-teal)",
  panel: "var(--f-panel)",
} as const;

export interface ExplorerPart {
  label: string;
  detail: string;
  /** Name of the drawing in glyphs.ts shown on the part's tile. */
  glyph?: string;
  /** Short caption under the drawing (two to four words). */
  caption?: string;
}

export interface ExplorerFigureOutput {
  svg: string;
  parts: ExplorerPart[];
}

export function svg(
  width: number,
  height: number,
  title: string,
  body: string,
): string {
  return `<svg class="figure-svg" viewBox="0 0 ${width} ${height}" style="max-width:${Math.round(width * 1.35)}px" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

export function panel(
  x: number,
  y: number,
  w: number,
  h: number,
  cls = "panel-bg",
): string {
  return `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="14"/>`;
}

export function label(
  x: number,
  y: number,
  text: string,
  cls = "lbl",
  anchor: "start" | "middle" | "end" = "middle",
): string {
  return `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}">${esc(text)}</text>`;
}

export function labels(
  x: number,
  y: number,
  text: string,
  cls = "lbl",
  anchor: "start" | "middle" | "end" = "middle",
  lineHeight = 16,
): string {
  return `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}">${text
    .split("\n")
    .map(
      (line, i) =>
        `<tspan x="${f1(x)}" dy="${i === 0 ? 0 : lineHeight}">${esc(line)}</tspan>`,
    )
    .join("")}</text>`;
}

export function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cls = "arrow",
): string {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 8.5;
  const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)];
  const p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
  return `<g class="${cls}"><line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"/><path class="arrowhead" d="M${f1(x2)} ${f1(y2)}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z"/></g>`;
}

export function badgePill(
  x: number,
  y: number,
  w: number,
  text: string,
  fill = "var(--accent)",
): string {
  return `<rect x="${f1(x - w / 2)}" y="${f1(y - 14)}" width="${f1(w)}" height="22" rx="11" fill="${fill}"/><text class="lbl tiny on-dark strong" x="${f1(x)}" y="${f1(y + 1)}" text-anchor="middle">${esc(text)}</text>`;
}

/** Wraps a clickable and keyboard-focusable group inside an ExplorerFigure SVG. */
export function expGroup(
  index: number,
  activeIndex: number,
  partLabel: string,
  body: string,
): string {
  const pressed = index === activeIndex;
  return `<g class="exp-part" data-part="${index}" tabindex="0" role="button" aria-label="${esc(partLabel)}" aria-pressed="${pressed}">${body}</g>`;
}

export function cardBox(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string = P.line,
  active = false,
): string {
  return `<rect class="exp-frame" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="12" fill="var(--surface)" stroke="${active ? "var(--accent)" : stroke}" stroke-width="${active ? "3" : "1.6"}"/>`;
}
