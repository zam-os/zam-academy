import { fmt } from "../exercises/format";
import { esc, rich } from "../workshop";

/**
 * The colour code of the package. One colour per kind of physical quantity,
 * the same in every figure and named in the legend below it:
 * v Geschwindigkeit · f Kraft · a Beschleunigung · s Weg, Länge, Auslenkung ·
 * t Zeit, Winkel · e Energie, Leistung, Licht. The others mark a second
 * series (x, one), a verdict (ok, bad), a reference (mute), the accent of
 * the Etappe (acc) and the text colour (ink). styles.css holds the values
 * for the light and the dark theme as `--q-<tone>`.
 */
export type Tone =
  | "v"
  | "f"
  | "a"
  | "s"
  | "t"
  | "e"
  | "x"
  | "one"
  | "ok"
  | "bad"
  | "mute"
  | "acc"
  | "ink";

export interface Figure {
  /** Text alternative: what the drawing shows with the current values. */
  label: string;
  height: number;
  body: string;
  /**
   * Every colour the scene can show. The frame lists only the entries whose
   * tone the current drawing uses, so the legend never names a line that a
   * setting leaves out.
   */
  legend: Array<[Tone, string]>;
  /** Scenes that can move say what the motion shows; the learner starts it. */
  motion?: string;
}
export type Values = Record<string, number>;
export type Point = [number, number];

/** Every figure shares one canvas width; the height follows the scene. */
export const W = 480;
export const TAU = 2 * Math.PI;
export const clamp = (value: number, lo: number, hi: number): number =>
  Math.min(hi, Math.max(lo, value));
/** One decimal keeps the markup short; -0 prints as 0. */
export const n = (value: number): string => String(Math.round(value * 10) / 10);
export const ratio = (value: number): string =>
  String(Math.round(value * 1000) / 1000);
export const seconds = (value: number): string => `${ratio(value)}s`;
export const polar = (cx: number, cy: number, r: number, degrees: number): Point => [
  cx + r * Math.cos((degrees * Math.PI) / 180),
  cy - r * Math.sin((degrees * Math.PI) / 180),
];

export const line = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tone: Tone,
  extra = "",
): string =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" class="ln q-${tone}${extra ? ` ${extra}` : ""}"/>`;
export const dot = (
  x: number,
  y: number,
  r: number,
  tone: Tone,
  extra = "",
): string =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" class="fl q-${tone}${extra ? ` ${extra}` : ""}"/>`;
export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  tone: Tone,
  extra = "",
): string =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, width))}" height="${n(Math.max(0, height))}" class="fl q-${tone}${extra ? ` ${extra}` : ""}"/>`;
export const text = (
  x: number,
  y: number,
  content: string,
  tone: Tone = "ink",
  anchor: "start" | "middle" | "end" = "middle",
  extra = "",
): string =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" class="q-${tone}${extra ? ` ${extra}` : ""}">${esc(content)}</text>`;
export const pathData = (points: Point[]): string =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join("");
export const stroke = (points: Point[], tone: Tone, extra = ""): string =>
  `<path d="${pathData(points)}" class="ln q-${tone}${extra ? ` ${extra}` : ""}"/>`;
export const area = (points: Point[], tone: Tone, extra = "soft"): string =>
  `<path d="${pathData(points)}Z" class="fl q-${tone} ${extra}"/>`;

/**
 * An arrow with a head drawn as a polygon, so it takes the tone in every
 * browser. With "over" it lies on a filled body and gets a rim in the colour
 * of the figure below it.
 */
export function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tone: Tone,
  extra = "",
): string {
  const dx = x2 - x1,
    dy = y2 - y1,
    length = Math.hypot(dx, dy);
  if (!(length >= 1)) return "";
  const ux = dx / length,
    uy = dy / length,
    head = Math.min(12, length * 0.7),
    half = head * 0.45,
    bx = x2 - ux * head,
    by = y2 - uy * head;
  const shaft = `x1="${n(x1)}" y1="${n(y1)}" x2="${n(bx)}" y2="${n(by)}"`,
    tip = `points="${n(x2)},${n(y2)} ${n(bx - uy * half)},${n(by + ux * half)} ${n(bx + uy * half)},${n(by - ux * half)}"`,
    rim = extra.split(" ").includes("over")
      ? `<g class="rim"><line ${shaft}/><polygon ${tip}/></g>`
      : "";
  return `${rim}<g class="q-${tone}${extra ? ` ${extra}` : ""}"><line ${shaft} class="ln thick"/><polygon ${tip} class="fl"/></g>`;
}
/** A horizontal measure with end ticks, for lengths, periods and differences. */
export const span = (x1: number, x2: number, y: number, tone: Tone): string =>
  `<path d="M${n(x1)} ${n(y - 5)}V${n(y + 5)}M${n(x1)} ${n(y)}H${n(x2)}M${n(x2)} ${n(y - 5)}V${n(y + 5)}" class="ln q-${tone}"/>`;

export function ticks(lo: number, hi: number, target = 4): number[] {
  const width = hi - lo;
  if (!(width > 0)) return [lo];
  const raw = width / target,
    magnitude = 10 ** Math.floor(Math.log10(raw)),
    normal = raw / magnitude,
    step =
      (normal < 1.5 ? 1 : normal < 3.5 ? 2 : normal < 7.5 ? 5 : 10) * magnitude;
  const out: number[] = [];
  for (
    let i = Math.ceil(lo / step - 1e-9);
    i * step <= hi + step * 1e-9 && out.length < 12;
    i++
  )
    out.push(Number((i * step).toPrecision(12)));
  return out;
}

export interface FrameSpec {
  left?: number;
  right?: number;
  top: number;
  bottom: number;
  x0?: number;
  x1: number;
  y0: number;
  y1: number;
  xLabel: string;
  yLabel: string;
  xTicks?: number[];
  yTicks?: number[];
  digits?: number;
}
export interface Frame {
  x: (value: number) => number;
  y: (value: number) => number;
  /** Grid, axes and their labels. */
  axes: string;
  /** Wraps the data, which is clipped to the plot area. */
  plot: (data: string) => string;
}
/**
 * A coordinate system with a light grid and tick labels. Values far outside
 * the range are held at one range width beyond it and clipped, so a
 * simulation that runs away leaves the plot instead of breaking it.
 */
export function frame(spec: FrameSpec): Frame {
  const left = spec.left ?? 50,
    right = spec.right ?? 456,
    { top, bottom } = spec,
    x0 = spec.x0 ?? 0,
    width = spec.x1 - x0 || 1,
    height = spec.y1 - spec.y0 || 1,
    digits = spec.digits ?? 2;
  const x = (value: number) =>
    left +
    ((clamp(value, x0 - width, spec.x1 + width) - x0) / width) * (right - left);
  const y = (value: number) =>
    bottom -
    ((clamp(value, spec.y0 - height, spec.y1 + height) - spec.y0) / height) *
      (bottom - top);
  const xs = spec.xTicks ?? ticks(x0, spec.x1),
    ys = spec.yTicks ?? ticks(spec.y0, spec.y1);
  const axes =
    ys
      .map(
        (t) =>
          `<line x1="${left}" y1="${n(y(t))}" x2="${right}" y2="${n(y(t))}" class="grid"/><text x="${left - 6}" y="${n(y(t) + 4)}" text-anchor="end" class="tick">${fmt(t, digits)}</text>`,
      )
      .join("") +
    xs
      .map(
        (t) =>
          `<line x1="${n(x(t))}" y1="${top}" x2="${n(x(t))}" y2="${bottom}" class="grid"/><text x="${n(x(t))}" y="${bottom + 15}" text-anchor="middle" class="tick">${fmt(t, digits)}</text>`,
      )
      .join("") +
    (spec.y0 < 0 && spec.y1 > 0
      ? `<line x1="${left}" y1="${n(y(0))}" x2="${right}" y2="${n(y(0))}" class="axis zero"/>`
      : "") +
    `<path d="M${left} ${top}V${bottom}H${right}" class="axis"/><text x="${left}" y="${top - 10}" class="axis-title">${esc(spec.yLabel)}</text><text x="${right}" y="${bottom + 32}" text-anchor="end" class="axis-title">${esc(spec.xLabel)}</text>`;
  const pad = 7,
    box = `${left - pad} ${top - pad} ${right - left + 2 * pad} ${bottom - top + 2 * pad}`;
  return {
    x,
    y,
    axes,
    plot: (data) =>
      `<svg x="${left - pad}" y="${top - pad}" width="${right - left + 2 * pad}" height="${bottom - top + 2 * pad}" viewBox="${box}">${data}</svg>`,
  };
}
export const sample = (
  from: number,
  to: number,
  count: number,
  f: (value: number) => number,
): Point[] =>
  Array.from({ length: count + 1 }, (_, i) => {
    const value = from + ((to - from) * i) / count;
    return [value, f(value)];
  });
export const onFrame = (fr: Frame, points: Point[]): Point[] =>
  points.map(([px, py]) => [fr.x(px), fr.y(py)]);

export function frameFigure(figure: Figure, playing: boolean): string {
  const moving = playing && figure.motion !== undefined,
    legend = figure.legend.filter(([tone]) =>
      new RegExp(`q-${tone}(?![a-z])`).test(figure.body),
    );
  return `<figure class="model-figure${moving ? " playing" : ""}"><svg class="physics-figure" viewBox="0 0 ${W} ${figure.height}" role="img" aria-label="${esc(figure.label)}">${figure.body}</svg>${figure.motion ? `<div class="motion-bar"><button type="button" class="button secondary motion-toggle" data-motion aria-pressed="${moving}">${moving ? "■ Bewegung anhalten" : "▶ Bewegung zeigen"}</button><span class="small">${esc(figure.motion)}</span></div>` : ""}<ul class="figure-legend">${legend.map(([tone, label]) => `<li class="q-${tone}"><span class="swatch" aria-hidden="true"></span><span>${rich(label)}</span></li>`).join("")}</ul></figure>`;
}
