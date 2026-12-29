// Shared colours, lettering and vector helpers for the Informatik Code-Werkstatt.
// Drawings are 800 units wide; lettering has at least 36 units so every word
// stays at least 14.4 px tall even on a 320 px phone screen.
import { at } from "./picture";

export const INK = "#1b2838";
export const PAPER = "#fffef9";
export const SLATE = "#314459";
export const PANEL = "#edf4f8";
export const TEAL = "#0f766e";
export const TEAL_SOFT = "#d9f2ee";
export const INDIGO = "#4338ca";
export const INDIGO_SOFT = "#e3e5fb";
export const BLUE = "#215fa6";
export const RED = "#c2352c";
export const RED_SOFT = "#fde5e3";
export const GREEN = "#207a40";
export const GREEN_SOFT = "#ddf5e4";
export const AMBER = "#f5a623";
export const AMBER_SOFT = "#fef2d4";
export const ORANGE = "#c95b14";

export const r1 = (value: number): number => Math.round(value * 10) / 10;
type Anchor = "start" | "middle" | "end";

export const flat = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Bold lettering with its vertical centre at y. Size is at least 36 units. */
export const text = (
  x: number,
  y: number,
  value: string,
  size = 38,
  colour = INK,
  anchor: Anchor = "middle",
): string =>
  `<text x="${r1(x)}" y="${r1(y + size * 0.35)}" font-size="${size}" font-weight="700" text-anchor="${anchor}" fill="${colour}">${flat(value)}</text>`;

/** Roughly how wide a bold word is, with padding on both sides. */
export const widthOf = (value: string, size = 38): number =>
  ([...value].reduce(
    (sum, letter) =>
      sum +
      (/[mMwWHN…]/.test(letter)
        ? 36
        : /[ijltfI.,:;!?’'"\-() ]/.test(letter)
          ? 14
          : /[A-ZÄÖÜ]/.test(letter)
            ? 29
            : 23),
    36,
  ) *
    size) /
  40;

/** A pill sign sized to its text and kept inside the 800-wide frame. */
export const plate = (
  x: number,
  y: number,
  value: string,
  fill = PAPER,
  colour = INK,
  size = 36,
  w = widthOf(value, size),
): string => {
  const h = size * 1.42;
  const clampedW = Math.min(w, 776);
  const inside = Math.min(Math.max(x, clampedW / 2 + 12), 788 - clampedW / 2);
  return `<g><rect x="${r1(inside - clampedW / 2)}" y="${r1(y - h / 2)}" width="${r1(clampedW)}" height="${r1(h)}" rx="12" fill="${fill}" stroke="${INK}" stroke-opacity=".28" stroke-width="3"/>${text(inside, y, value, size, colour)}</g>`;
};

export const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  rx = 0,
  more = "",
): string =>
  `<rect x="${r1(Math.min(x, x + w))}" y="${r1(Math.min(y, y + h))}" width="${r1(Math.abs(w))}" height="${r1(Math.abs(h))}" ${rx ? `rx="${rx}"` : ""} fill="${fill}" ${more}/>`;

export const dot = (
  x: number,
  y: number,
  r: number,
  fill: string,
  more = "",
): string =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" ${more}/>`;

export const stroke = (
  d: string,
  colour = INK,
  width = 5,
  more = "",
): string =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;

export const line = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  colour = INK,
  width = 5,
  more = "",
): string =>
  stroke(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, colour, width, more);

export const shape = (
  points: [number, number][],
  fill: string,
  more = "",
): string =>
  `<polygon points="${points.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ")}" fill="${fill}" ${more}/>`;

/** A straight arrow whose tip lies exactly on (x2, y2). */
export function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  colour = INK,
  width = 7,
): string {
  const length = Math.hypot(x2 - x1, y2 - y1);
  if (length < 2) return "";
  const [ux, uy] = [(x2 - x1) / length, (y2 - y1) / length];
  const tip = Math.min(24, length * 0.55);
  const [bx, by] = [x2 - ux * tip, y2 - uy * tip];
  const half = tip * 0.6;
  return `${line(x1, y1, bx, by, colour, width)}${shape(
    [
      [x2, y2],
      [bx - uy * half, by + ux * half],
      [bx + uy * half, by - ux * half],
    ],
    colour,
  )}`;
}

/** The frame of an interactive studio lab model. */
export const drawing = (
  label: string,
  inside: string,
  height = 440,
): string =>
  `<svg class="scene picture lab" viewBox="0 0 800 ${height}" role="group" aria-label="${flat(label)}">${inside}</svg>`;

/** A draggable handle with a large invisible hit area for touch and mouse. */
export const grip = (
  id: string,
  x: number,
  y: number,
  label: string,
  colour = AMBER,
): string =>
  `<g class="grip" data-handle="${id}" tabindex="0" role="button" aria-label="${flat(label)}, ziehen oder Pfeiltasten"><circle cx="${r1(x)}" cy="${r1(y)}" r="46" fill="transparent"/><circle class="grip-ring" cx="${r1(x)}" cy="${r1(y)}" r="29" fill="${colour}" fill-opacity=".32"/><circle cx="${r1(x)}" cy="${r1(y)}" r="19" fill="${colour}" stroke="#fff" stroke-width="5"/><circle cx="${r1(x)}" cy="${r1(y)}" r="21.5" fill="none" stroke="${INK}" stroke-width="2.5"/></g>`;

/** An open draggable ring that frames a sprite (like Karo) without hiding it. */
export const gripRing = (
  id: string,
  x: number,
  y: number,
  label: string,
  colour = AMBER,
): string =>
  `<g class="grip" data-handle="${id}" tabindex="0" role="button" aria-label="${flat(label)}, ziehen oder Pfeiltasten"><circle cx="${r1(x)}" cy="${r1(y)}" r="46" fill="transparent"/><circle class="grip-ring" cx="${r1(x)}" cy="${r1(y)}" r="34" fill="none" stroke="${colour}" stroke-width="7" stroke-dasharray="10 6"/><circle cx="${r1(x) + 25}" cy="${r1(y) - 25}" r="9" fill="${colour}" stroke="#fff" stroke-width="3"/></g>`;

export const part = (key: string, art: string): string =>
  `<g data-k="${key}">${art}</g>`;

export const times = (n: number, draw: (index: number) => string): string =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");

export const clampTo = (value: number, low: number, high: number): number =>
  Math.min(high, Math.max(low, value));

export const tick = (x: number, y: number, s = 1): string =>
  at(
    x,
    y,
    `<circle r="24" fill="${GREEN}"/>${stroke("M-11 1L-3 10 12-9", "#fff", 6.5)}`,
    s,
  );

export const cross = (x: number, y: number, s = 1): string =>
  at(
    x,
    y,
    `<circle r="24" fill="${RED}"/>${stroke("M-9-9L9 9M9-9L-9 9", "#fff", 6.5)}`,
    s,
  );

/** Soft circuit-board workshop backdrop shared across Informatik scenes. */
export const backdrop = (
  tone: "teal" | "indigo",
  height = 440,
): string => {
  const bg = tone === "teal" ? "#e5f5f2" : "#eaeafa";
  const trace = tone === "teal" ? "#bce3dc" : "#c9ccf4";
  return `${box(0, 0, 800, height, bg)}<g fill="none" stroke="${trace}" stroke-width="4" stroke-linecap="round"><path d="M24 38H150L184 72H320"/><path d="M776 42H640L606 76H500"/><path d="M24 ${height - 34}H190L220 ${height - 64}H360"/><path d="M776 ${height - 38}H610L578 ${height - 70}H450"/></g><g fill="${trace}">${dot(150, 38, 6, trace)}${dot(320, 72, 6, trace)}${dot(500, 76, 6, trace)}${dot(360, height - 64, 6, trace)}${dot(450, height - 70, 6, trace)}</g>`;
};

/** Karo the mini-robot, centred at (0, 0), pointing in heading 0..3 (N, O, S, W). */
export function karoBot(heading: 0 | 1 | 2 | 3, scale = 1): string {
  const rot = heading * 90;
  return `<g transform="scale(${scale}) rotate(${rot})">
    <rect x="-26" y="-22" width="52" height="46" rx="13" fill="#215fa6" stroke="${INK}" stroke-width="4"/>
    <rect x="-18" y="-14" width="36" height="20" rx="7" fill="#d9f4ff"/>
    <circle cx="-8" cy="-4" r="4" fill="${INK}"/>
    <circle cx="8" cy="-4" r="4" fill="${INK}"/>
    <path d="M0-36L-11-22H11Z" fill="${AMBER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="-31" y="-10" width="6" height="22" rx="3" fill="${SLATE}"/>
    <rect x="25" y="-10" width="6" height="22" rx="3" fill="${SLATE}"/>
  </g>`;
}
