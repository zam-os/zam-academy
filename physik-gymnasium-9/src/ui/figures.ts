import { fmt } from "../exercises/format";
import { esc } from "../workshop";

export type Point = readonly [number, number];
type Colour = "ink" | "muted" | "blue" | "gold" | "pink" | "green";
export const label = (
  text: string,
  x: number,
  y: number,
  colour: Colour = "ink",
) => `<text class="ph9-${colour}" x="${x}" y="${y}">${esc(text)}</text>`;
export const line = (
  a: Point,
  b: Point,
  colour: Colour = "ink",
  dashed = false,
) =>
  `<path class="ph9-${colour}" d="M${a.join(" ")}L${b.join(" ")}"${dashed ? ' stroke-dasharray="6 5"' : ""}/>`;
export const dot = (x: number, y: number, colour: Colour = "blue", r = 4) =>
  `<circle class="ph9-${colour}" cx="${x}" cy="${y}" r="${r}"/>`;
export const path = (points: Point[], colour: Colour = "ink") =>
  `<polyline class="ph9-${colour}" points="${points.map((p) => p.join(",")).join(" ")}"/>`;

export function arrow(
  a: Point,
  b: Point,
  colour: Colour = "blue",
  dashed = false,
): string {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (length < 1) return dot(...b, colour);
  const dx = (b[0] - a[0]) / length;
  const dy = (b[1] - a[1]) / length;
  const head = Math.min(9, length * 0.6);
  return (
    line(a, b, colour, dashed) +
    path(
      [
        [
          b[0] - head * dx - head * 0.5 * dy,
          b[1] - head * dy + head * 0.5 * dx,
        ],
        b,
        [
          b[0] - head * dx + head * 0.5 * dy,
          b[1] - head * dy - head * 0.5 * dx,
        ],
      ],
      colour,
    )
  );
}

/** A labelled figure. A second figure in the same lab passes its own id prefix. */
export function diagram(
  title: string,
  description: string,
  drawing: string,
  id = "lab-svg",
): string {
  return `<figure class="lab-figure ph9-figure"><svg viewBox="0 0 460 230" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">${esc(title)}</title><desc id="${id}-desc">${esc(description)}</desc>${drawing}</svg><figcaption>${esc(description)}</figcaption></figure>`;
}

/** A filled rectangle in one of the figure colours. */
export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  colour: Colour = "blue",
) =>
  `<rect class="ph9-fill ph9-${colour}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(0, width).toFixed(1)}" height="${Math.max(0, height).toFixed(1)}" rx="3"/>`;

export interface Bar {
  label: string;
  value: number;
  text: string;
  colour: Colour;
}
/**
 * A bar chart with a zero line; negative values hang below it. `max` is
 * the largest magnitude the scale shows, so equal values keep equal heights
 * while a slider moves.
 */
export function bars(
  title: string,
  description: string,
  items: Bar[],
  max: number,
  id = "bars-svg",
): string {
  const negative = items.some((item) => item.value < -1e-9);
  const top = 34,
    bottom = 186;
  const zero = negative ? (top + bottom) / 2 : bottom;
  const scale = (negative ? (bottom - top) / 2 : bottom - top) / max;
  const slot = 380 / items.length;
  const width = Math.min(64, slot - 18);
  const drawing = items
    .map((item, i) => {
      const x = 52 + slot * i + (slot - width) / 2;
      const h = Math.min(Math.abs(item.value) * scale, negative ? (bottom - top) / 2 : bottom - top);
      const y = item.value >= 0 ? zero - h : zero;
      const textY = item.value >= 0 ? y - 6 : y + h + 15;
      return (
        rect(x, y, width, h, item.colour) +
        label(item.text, x - 4, textY, item.colour) +
        label(item.label, x - 4, 214)
      );
    })
    .join("");
  return diagram(
    title,
    description,
    line([40, zero], [440, zero], "ink") + drawing,
    id,
  );
}

export function graph(
  title: string,
  description: string,
  xLabel: string,
  yLabel: string,
  maxX: number,
  maxY: number,
  points: Point[],
  highlight: Point,
  reference?: Point[],
): string {
  const px = (x: number) => 56 + (345 * x) / maxX;
  const py = (y: number) => 181 - (137 * y) / maxY;
  const plot = (values: Point[], colour: Colour) =>
    path(
      values.map(([x, y]) => [px(x), py(y)]),
      colour,
    );
  const grid = [0, 1, 2, 3, 4]
    .map((n) => {
      const x = (maxX * n) / 4;
      const y = (maxY * n) / 4;
      return (
        line([px(x), 44], [px(x), 181], "muted", true) +
        line([56, py(y)], [401, py(y)], "muted", true) +
        label(fmt(x, 2), px(x) - 6, 204) +
        (n ? label(fmt(y, 2), 10, py(y) + 4) : "")
      );
    })
    .join("");
  return diagram(
    title,
    description,
    grid +
      arrow([56, 181], [420, 181], "ink") +
      arrow([56, 181], [56, 35], "ink") +
      label(xLabel, 300, 224) +
      label(yLabel, 57, 25) +
      (reference ? plot(reference, "muted") : "") +
      plot(points, "blue") +
      points.map(([x, y]) => dot(px(x), py(y), "blue", 2.2)).join("") +
      dot(px(highlight[0]), py(highlight[1]), "pink", 6),
  );
}
