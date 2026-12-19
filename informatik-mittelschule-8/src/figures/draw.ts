import { esc } from "../exercises/format";

export const f1 = (n: number): string => (Math.round(n * 10) / 10).toString();

export function svg(
  width: number,
  height: number,
  title: string,
  body: string,
  interactive = false,
): string {
  return `<svg class="figure-svg" viewBox="0 0 ${width} ${height}" role="${interactive ? "group" : "img"}" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

export function panel(x: number, y: number, w: number, h: number, cls = "fig-panel"): string {
  return `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="12"/>`;
}

export function label(
  x: number,
  y: number,
  text: string,
  cls = "fig-lbl",
  anchor: "start" | "middle" | "end" = "middle",
): string {
  return `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}">${esc(text)}</text>`;
}

export function labels(
  x: number,
  y: number,
  text: string,
  cls = "fig-lbl",
  anchor: "start" | "middle" | "end" = "middle",
  lineHeight = 16,
): string {
  return `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}">${text
    .split("\n")
    .map((line, i) => `<tspan x="${f1(x)}" dy="${i === 0 ? 0 : lineHeight}">${esc(line)}</tspan>`)
    .join("")}</text>`;
}

export function arrow(x1: number, y1: number, x2: number, y2: number, cls = "fig-arrow"): string {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 8;
  const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)];
  const p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
  return `<g class="${cls}"><line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"/><path d="M${f1(x2)} ${f1(y2)}L${f1(p1[0])} ${f1(p1[1])}L${f1(p2[0])} ${f1(p2[1])}Z"/></g>`;
}

export function badge(x: number, y: number, num: string): string {
  return `<g class="fig-badge"><circle cx="${f1(x)}" cy="${f1(y)}" r="11"/><text x="${f1(x)}" y="${f1(y + 4)}" text-anchor="middle">${esc(num)}</text></g>`;
}

/**
 * Interactive focusable subgroup inside a lesson explorer diagram.
 * Clicking or pressing Enter/Space highlights the part and shows `info` in the
 * figure's live explanation bar.
 */
export function part(id: string, title: string, info: string, inner: string, selected = false): string {
  return `<g class="fig-part${selected ? " is-selected" : ""}" tabindex="0" role="button" aria-pressed="${selected ? "true" : "false"}" aria-label="${esc(title)}" data-part="${esc(id)}" data-title="${esc(title)}" data-info="${esc(info)}">${inner}</g>`;
}
