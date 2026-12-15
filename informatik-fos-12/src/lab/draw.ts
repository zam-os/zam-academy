import { fmt } from "../exercises/format";
import { arrow, circle, esc, line, r1, rect, text } from "./svg";

/*
 * Drawing blocks the Informatik 12 workshops share: database tables, UML
 * class boxes, Struktogramme, network nodes, process chains and bar charts.
 * Every colour comes from a CSS class, so light and dark theme both work.
 */

const INK = "lab-text-small";

/** Splits a text into lines of at most `max` characters, at spaces. */
export function wrapLines(content: string, max = 52): string[] {
  const out: string[] = [];
  let current = "";
  for (const word of content.split(" ")) {
    if (current && `${current} ${word}`.length > max) {
      out.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) out.push(current);
  return out;
}

/** Several lines of small text starting at (x, y). */
export function lines(x: number, y: number, content: string[], cls = INK, gap = 16): string {
  return content.map((row, i) => text(x, y + i * gap, row, cls)).join("");
}

export interface TableStyle {
  /** Column widths in SVG units; default: equal parts of `width`. */
  widths?: number[];
  width?: number;
  /** Row indices (0 = first data row) drawn as hits, e.g. a query result. */
  hit?: number[];
  /** Cells drawn as conflicts, e.g. an inconsistent address: [row, column]. */
  bad?: Array<[number, number]>;
  /** Cells drawn as changed or new: [row, column]. */
  mark?: Array<[number, number]>;
  /** Column indices that are keys; their header is underlined. */
  keys?: number[];
  /** Column indices that are foreign keys; their header gets an arrow sign. */
  foreign?: number[];
  rowHeight?: number;
}

/** A database table with a title bar, a header row and data rows. */
export function table(
  x: number,
  y: number,
  title: string,
  headers: string[],
  rows: string[][],
  style: TableStyle = {},
): string {
  const width = style.width ?? 240;
  const widths = style.widths ?? headers.map(() => width / headers.length);
  const h = style.rowHeight ?? 19;
  const total = widths.reduce((a, b) => a + b, 0);
  let out = rect(x, y, total, h + 2, "lab-fill-c", 'rx="4"');
  out += text(x + 6, y + 14, title, `${INK} lab-text-strong`);
  let cx = x;
  headers.forEach((header, c) => {
    out += rect(cx, y + h + 2, widths[c], h, "lab-shape");
    const label = style.foreign?.includes(c) ? `↗${header}` : header;
    out += text(cx + 4, y + h + 16, label, `${INK} lab-text-strong`);
    if (style.keys?.includes(c)) {
      out += line(cx + 4, y + h + 18, cx + 4 + Math.min(widths[c] - 8, header.length * 6.4), y + h + 18, "lab-ink");
    }
    cx += widths[c];
  });
  rows.forEach((row, r) => {
    let rx = x;
    const ry = y + (r + 2) * h + 2;
    row.forEach((cell, c) => {
      const isBad = style.bad?.some(([br, bc]) => br === r && bc === c);
      const isMark = style.mark?.some(([mr, mc]) => mr === r && mc === c);
      const cls = isBad ? "lab-fill-b" : isMark ? "lab-fill-ok" : style.hit?.includes(r) ? "lab-fill-a" : "lab-plot-bg";
      out += rect(rx, ry, widths[c], h, `${cls} lab-cell`);
      out += text(rx + 4, ry + 14, clip(cell, widths[c]), INK);
      rx += widths[c];
    });
  });
  return out;
}

/** The height a table with `rows` data rows takes. */
export function tableHeight(rows: number, rowHeight = 19): number {
  return (rows + 2) * rowHeight + 2;
}

/** Shortens a cell text to what fits into `width` units. */
function clip(content: string, width: number): string {
  const max = Math.max(2, Math.floor((width - 6) / 6.2));
  return content.length > max ? `${content.slice(0, max - 1)}…` : content;
}

/** A UML class box: name, attributes, methods. */
export function classBox(
  x: number,
  y: number,
  w: number,
  name: string,
  attributes: string[],
  methods: string[],
  tone = "lab-fill-a",
): string {
  const h1 = 22;
  const h2 = Math.max(1, attributes.length) * 15 + 8;
  const h3 = Math.max(1, methods.length) * 15 + 8;
  let out = rect(x, y, w, h1 + h2 + h3, tone, 'rx="4"');
  out += text(x + w / 2, y + 15, name, `${INK} lab-text-strong`, "middle");
  out += line(x, y + h1, x + w, y + h1, "lab-ink");
  out += lines(x + 6, y + h1 + 15, attributes, `${INK} lab-code`, 15);
  out += line(x, y + h1 + h2, x + w, y + h1 + h2, "lab-ink");
  out += lines(x + 6, y + h1 + h2 + 15, methods, `${INK} lab-code`, 15);
  return out;
}

/** The height a class box takes. */
export function classBoxHeight(attributes: number, methods: number): number {
  return 22 + Math.max(1, attributes) * 15 + 8 + Math.max(1, methods) * 15 + 8;
}

/** A Struktogramm block: a statement, a branch, or a loop with its body. */
export type Block =
  | { kind: "do"; text: string; on?: boolean }
  | { kind: "if"; test: string; yes: Block[]; no: Block[]; on?: "yes" | "no"; share?: number }
  | { kind: "loop"; head: string; body: Block[]; on?: boolean; foot?: boolean };

const ROW = 22;

/** The height a list of Struktogramm blocks takes. */
export function blocksHeight(blocks: Block[]): number {
  return blocks.reduce((sum, block) => {
    if (block.kind === "do") return sum + ROW;
    if (block.kind === "loop") return sum + ROW + blocksHeight(block.body);
    return sum + ROW * 1.6 + Math.max(blocksHeight(block.yes), blocksHeight(block.no), ROW);
  }, 0);
}

/** Draws a Struktogramm after DIN 66261 into the box (x, y, w). */
export function struktogramm(x: number, y: number, w: number, blocks: Block[]): string {
  let out = "";
  let cy = y;
  for (const block of blocks) {
    if (block.kind === "do") {
      out += rect(x, cy, w, ROW, block.on ? "lab-fill-ok" : "lab-plot-bg");
      out += text(x + 6, cy + 15, block.text, `${INK} lab-code`);
      cy += ROW;
    } else if (block.kind === "loop") {
      const inner = blocksHeight(block.body);
      out += rect(x, cy, w, ROW + inner, block.on ? "lab-fill-c" : "lab-shape");
      const headY = block.foot ? cy + inner : cy;
      out += text(x + 6, headY + 15, block.head, `${INK} lab-code`);
      out += struktogramm(x + 18, block.foot ? cy : cy + ROW, w - 18, block.body);
      cy += ROW + inner;
    } else {
      const head = ROW * 1.6;
      const inner = Math.max(blocksHeight(block.yes), blocksHeight(block.no), ROW);
      const yw = w * (block.share ?? 0.5);
      out += rect(x, cy, w, head, "lab-shape");
      out += line(x, cy, x + yw, cy + head, "lab-ink");
      out += line(x + w, cy, x + yw, cy + head, "lab-ink");
      out += text(x + yw, cy + 14, block.test, `${INK} lab-code`, "middle");
      out += text(x + 6, cy + head - 5, "ja", block.on === "yes" ? `${INK} lab-text-ok` : INK);
      out += text(x + w - 6, cy + head - 5, "nein", block.on === "no" ? `${INK} lab-text-ok` : INK, "end");
      const yes = block.yes.length ? block.yes : [{ kind: "do" as const, text: "∅" }];
      const no = block.no.length ? block.no : [{ kind: "do" as const, text: "∅" }];
      out += rect(x, cy + head, yw, inner, "lab-plot-bg");
      out += rect(x + yw, cy + head, w - yw, inner, "lab-plot-bg");
      out += struktogramm(x, cy + head, yw, yes);
      out += struktogramm(x + yw, cy + head, w - yw, no);
      cy += head + inner;
    }
  }
  return out;
}

/** A rounded box with a centred label, e.g. a device or a process step. */
export function node(
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  tone = "lab-fill-a",
  sub = "",
): string {
  let out = rect(x, y, w, h, tone, 'rx="8"');
  out += text(x + w / 2, y + h / 2 + (sub ? -2 : 4), label, `${INK} lab-text-strong`, "middle");
  if (sub) out += text(x + w / 2, y + h / 2 + 13, sub, INK, "middle");
  return out;
}

/** A horizontal chain of steps with arrows; `active` marks one step. */
export function chain(
  x: number,
  y: number,
  steps: string[],
  active = -1,
  width = 480,
  done = -1,
): string {
  const gap = 14;
  const w = (width - gap * (steps.length - 1)) / steps.length;
  return steps
    .map((step, i) => {
      const bx = x + i * (w + gap);
      const tone = i === active ? "lab-fill-ok" : i <= done ? "lab-fill-c" : "lab-fill-a";
      const rows = wrapLines(step, Math.max(6, Math.floor(w / 6.6)));
      const box = rect(bx, y, w, 46, tone, 'rx="8"') +
        rows.slice(0, 2).map((row, k) => text(bx + w / 2, y + 20 + k * 14 - (rows.length > 1 ? 4 : -3), row, INK, "middle")).join("");
      return box + (i < steps.length - 1 ? arrow(bx + w + 1, y + 23, bx + w + gap - 1, y + 23, "lab-axis", 1.6) : "");
    })
    .join("");
}

/** Vertical bars with labels, e.g. a histogram or a column chart. */
export function bars(
  x: number,
  y: number,
  w: number,
  h: number,
  values: number[],
  labels: string[],
  tones: string[] = [],
  max = Math.max(1, ...values),
): string {
  const n = values.length;
  const gap = n > 8 ? 3 : 8;
  const bw = (w - gap * (n - 1)) / n;
  let out = line(x, y + h, x + w, y + h, "lab-axis");
  values.forEach((value, i) => {
    const bh = (Math.max(0, value) / max) * (h - 16);
    const bx = x + i * (bw + gap);
    out += rect(bx, y + h - bh, bw, bh, tones[i] ?? "lab-bar-a");
    out += text(bx + bw / 2, y + h - bh - 4, fmt(value, 2), INK, "middle");
    out += text(bx + bw / 2, y + h + 14, labels[i] ?? "", INK, "middle");
  });
  return out;
}

/** A polyline plot of one or more series in the box (x, y, w, h). */
export function plot(
  x: number,
  y: number,
  w: number,
  h: number,
  series: Array<{ points: Array<[number, number]>; cls: string }>,
  xMax: number,
  yMax: number,
  labels: { x: string; y: string },
): string {
  let out = rect(x, y, w, h, "lab-plot-bg");
  for (let k = 1; k < 4; k++) out += line(x, y + (h * k) / 4, x + w, y + (h * k) / 4, "lab-grid");
  out += line(x, y + h, x + w, y + h, "lab-axis") + line(x, y, x, y + h, "lab-axis");
  out += text(x + w, y + h + 14, labels.x, INK, "end");
  out += text(x + 4, y - 4, labels.y, INK);
  for (const { points, cls } of series) {
    const coords = points
      .filter(([px, py]) => Number.isFinite(px) && Number.isFinite(py))
      .map(([px, py]) => `${r1(x + (px / xMax) * w)},${r1(y + h - (Math.min(py, yMax * 1.05) / yMax) * h)}`);
    if (coords.length > 1) out += `<polyline points="${coords.join(" ")}" class="${cls}" />`;
  }
  return out;
}

/** A small device icon with a label: computer, switch, router, server, cloud. */
export function device(x: number, y: number, kind: "pc" | "switch" | "router" | "server" | "cloud" | "ap" | "firewall", label: string, tone = "lab-fill-a", labelDy = 30): string {
  let out = "";
  if (kind === "pc") out += rect(x - 16, y - 12, 32, 22, tone, 'rx="3"') + rect(x - 8, y + 11, 16, 4, "lab-shape-2");
  if (kind === "server") out += rect(x - 13, y - 17, 26, 34, tone, 'rx="3"') + line(x - 9, y - 6, x + 9, y - 6, "lab-ink") + line(x - 9, y + 4, x + 9, y + 4, "lab-ink");
  if (kind === "switch") out += rect(x - 24, y - 9, 48, 18, tone, 'rx="4"') + [0, 1, 2, 3].map((i) => rect(x - 18 + i * 10, y - 3, 6, 6, "lab-shape-2")).join("");
  if (kind === "router") out += circle(x, y, 15, tone) + arrow(x - 9, y, x + 9, y, "lab-axis", 1.4) + arrow(x, y + 9, x, y - 9, "lab-axis", 1.4);
  if (kind === "ap") out += circle(x, y, 13, tone) + `<path d="M ${x - 8} ${y - 18} Q ${x} ${y - 26} ${x + 8} ${y - 18}" class="lab-thin" fill="none" />`;
  if (kind === "firewall") out += rect(x - 18, y - 14, 36, 28, "lab-fill-b", 'rx="3"') + line(x - 18, y, x + 18, y, "lab-ink") + line(x - 6, y - 14, x - 6, y, "lab-ink") + line(x + 6, y, x + 6, y + 14, "lab-ink");
  if (kind === "cloud") out += `<ellipse cx="${x}" cy="${y}" rx="30" ry="16" class="${tone}" />`;
  // A small plate behind the label keeps it readable where cables cross it.
  const plate = label.length * 6.2 + 8;
  out += rect(x - plate / 2, y + labelDy - 11, plate, 15, "lab-plot-bg", 'rx="3"');
  out += text(x, y + labelDy, label, INK, "middle");
  return out;
}

/** A labelled arrow between two points with its label at the middle. */
export function link(x1: number, y1: number, x2: number, y2: number, label = "", cls = "lab-axis"): string {
  const out = arrow(x1, y1, x2, y2, cls, 1.6);
  return label ? out + text((x1 + x2) / 2, (y1 + y2) / 2 - 5, label, INK, "middle") : out;
}

/** A plain connection line, e.g. a cable or an association. */
export function cable(x1: number, y1: number, x2: number, y2: number, cls = "lab-ink"): string {
  return line(x1, y1, x2, y2, cls);
}

/** A badge with a short status text, green for fine and orange for a problem. */
export function badge(x: number, y: number, label: string, ok: boolean): string {
  const w = Math.max(60, label.length * 6.6 + 16);
  return rect(x, y, w, 22, ok ? "lab-fill-ok" : "lab-fill-b", 'rx="11"') + text(x + w / 2, y + 15, label, INK, "middle");
}

/** Escapes a text for an aria-label. */
export const label = esc;
