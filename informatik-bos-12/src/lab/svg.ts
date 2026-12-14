/**
 * Small SVG builders shared by all BOS 12 Informatik lab drawings.
 * Colours come from CSS classes (styles.css, "lab-*"), so every drawing
 * automatically follows the light and dark theme and the stage accent hue.
 */

export const W = 520;
export const H = 340;

export function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function r1(value: number): string {
  return (Math.round(value * 10) / 10).toString();
}

export function open(label: string, height = H): string {
  return `<svg class="lab-svg" viewBox="0 0 ${W} ${height}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet">`;
}

export function text(
  x: number,
  y: number,
  content: string,
  cls = "lab-text",
  anchor: "start" | "middle" | "end" = "start",
): string {
  return `<text x="${r1(x)}" y="${r1(y)}" class="${cls}" text-anchor="${anchor}">${esc(content)}</text>`;
}

export function line(x1: number, y1: number, x2: number, y2: number, cls: string, extra = ""): string {
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" class="${cls}" ${extra}/>`;
}

export function circle(cx: number, cy: number, r: number, cls: string, extra = ""): string {
  return `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(Math.max(0, r))}" class="${cls}" ${extra}/>`;
}

export function rect(x: number, y: number, w: number, h: number, cls: string, extra = ""): string {
  const x0 = Math.min(x, x + w);
  const y0 = Math.min(y, y + h);
  return `<rect x="${r1(x0)}" y="${r1(y0)}" width="${r1(Math.abs(w))}" height="${r1(Math.abs(h))}" class="${cls}" ${extra}/>`;
}

export function polyline(points: Array<[number, number]>, cls: string, extra = ""): string {
  const pts = points.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ");
  return `<polyline points="${pts}" fill="none" class="${cls}" ${extra}/>`;
}

export function polygon(points: Array<[number, number]>, cls: string, extra = ""): string {
  const pts = points.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ");
  return `<polygon points="${pts}" class="${cls}" ${extra}/>`;
}

export function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cls: string,
  width = 2.2,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return "";
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(9, len / 2);
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const px = -uy * head * 0.48;
  const py = ux * head * 0.48;
  return (
    `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(bx)}" y2="${r1(by)}" class="${cls}" stroke-width="${width}" stroke-linecap="round" />` +
    `<polygon points="${r1(x2)},${r1(y2)} ${r1(bx + px)},${r1(by + py)} ${r1(bx - px)},${r1(by - py)}" class="${cls} lab-arrowhead" />`
  );
}

/** Word-wraps a string into lines that stay inside a fixed-width SVG box. */
export function wrapText(content: string, maxChars = 48): string[] {
  const words = content.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  let current = "";
  for (const word of words) {
    if (current && current.length + 1 + word.length > maxChars) {
      out.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) out.push(current);
  return out.length ? out : [""];
}

/** Draws a titled card box with wrapped body lines. */
export function cardBox(
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  lines: string[],
  cls = "lab-fill-a",
  titleCls = "lab-text-small lab-text-strong",
): string {
  let out = rect(x, y, w, h, cls, 'rx="8"');
  out += text(x + 10, y + 18, title, titleCls);
  lines.forEach((ln, idx) => {
    out += text(x + 10, y + 36 + idx * 16, ln, "lab-text-small");
  });
  return out;
}

/** Draws a compact UML class box with header, attributes, and methods. */
export function umlClassBox(
  x: number,
  y: number,
  w: number,
  name: string,
  attrs: string[],
  methods: string[],
  cls = "lab-fill-a",
): string {
  const headH = 26;
  const attrH = Math.max(24, attrs.length * 16 + 10);
  const methH = Math.max(24, methods.length * 16 + 10);
  const totalH = headH + attrH + methH;
  let out = rect(x, y, w, totalH, cls, 'rx="6"');
  out += line(x, y + headH, x + w, y + headH, "lab-axis");
  out += line(x, y + headH + attrH, x + w, y + headH + attrH, "lab-axis");
  out += text(x + w / 2, y + 17, name, "lab-text-small lab-text-strong", "middle");
  attrs.forEach((a, i) => {
    out += text(x + 8, y + headH + 15 + i * 16, a, "lab-text-small lab-code");
  });
  methods.forEach((m, i) => {
    out += text(x + 8, y + headH + attrH + 15 + i * 16, m, "lab-text-small lab-code");
  });
  return out;
}

/** Draws a proportional horizontal bar with label and value. */
export function hBar(
  x: number,
  y: number,
  maxW: number,
  h: number,
  ratio: number,
  label: string,
  valueLabel: string,
  fillCls = "lab-fill-ok",
): string {
  const clamped = Math.max(0, Math.min(1, ratio));
  let out = text(x, y - 5, label, "lab-text-small");
  out += text(x + maxW, y - 5, valueLabel, "lab-text-small lab-text-strong", "end");
  out += rect(x, y, maxW, h, "lab-ghost-cell", 'rx="5"');
  if (clamped > 0.005) {
    out += rect(x, y, Math.max(6, maxW * clamped), h, fillCls, 'rx="5"');
  }
  return out;
}
