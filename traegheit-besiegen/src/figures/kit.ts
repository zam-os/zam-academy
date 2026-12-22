import { esc } from "../workshop";

export interface FigurePart {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly detail: string;
}

export interface FigureDef {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly ariaLabel: string;
  /** Three to five stations; the picture and the tabs below it show the same ones. */
  readonly parts: readonly FigurePart[];
  readonly renderSvg: (selectedIndex: number) => string;
}

export type Tone = "a" | "b" | "c" | "ok" | "warn";

export const FILL: Record<Tone, string> = {
  a: "var(--viz-a)",
  b: "var(--viz-b)",
  c: "var(--viz-c)",
  ok: "var(--success)",
  warn: "var(--warn)",
};

export function hotspot(figId: string, index: number, sel: number, label: string): string {
  const active = index === sel;
  return `class="svg-hotspot${active ? " is-selected" : ""}" role="button" tabindex="0" aria-pressed="${active}" aria-label="${esc(label)}" data-figure="${figId}" data-part="${index}"`;
}

export function badge(cx: number, cy: number, num: number, tone: Tone): string {
  return `<circle cx="${cx}" cy="${cy}" r="12" fill="${FILL[tone]}"/><text x="${cx}" y="${cy + 4.5}" text-anchor="middle" class="svg-badge-num">${num}</text>`;
}

/** Text lines below each other, `y` is the baseline of the first line. */
export function lines(x: number, y: number, texts: readonly string[], css = "svg-sub", anchor = "start", gap = 17): string {
  return texts
    .map((t, i) => `<text x="${x}" y="${y + i * gap}" text-anchor="${anchor}" class="${css}">${esc(t)}</text>`)
    .join("");
}

export function svg(def: { readonly aria: string; readonly height: number }, body: string): string {
  return `<svg class="figure-svg" viewBox="0 0 720 ${def.height}" role="group" aria-label="${esc(def.aria)}">
    <rect x="0" y="0" width="720" height="${def.height}" rx="14" class="svg-canvas"/>${body}</svg>`;
}

/** Arrow with a drawn head, so no marker id can collide between two pictures on one page. */
export function arrow(x1: number, y1: number, x2: number, y2: number, color = "var(--muted)", width = 2.4, dash = ""): string {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 5 + width * 1.6;
  const at = (turn: number): string =>
    `${(x2 - size * Math.cos(angle + turn)).toFixed(1)} ${(y2 - size * Math.sin(angle + turn)).toFixed(1)}`;
  const bx = (x2 - size * 0.7 * Math.cos(angle)).toFixed(1);
  const by = (y2 - size * 0.7 * Math.sin(angle)).toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ""}/><path d="M${x2} ${y2}L${at(0.5)}L${at(-0.5)}Z" fill="${color}"/>`;
}

/** Simple person glyph: head and rounded shoulders, `h` is the total height, (x, y) the feet centre. */
export function person(x: number, y: number, h: number, fill: string): string {
  const r = h * 0.2;
  const w = h * 0.3;
  const shoulder = y - h + r * 2 + 2;
  return `<circle cx="${x}" cy="${y - h + r}" r="${r}" fill="${fill}"/><path d="M${x - w} ${y}V${shoulder + w}a${w} ${w} 0 0 1 ${2 * w} 0V${y}Z" fill="${fill}"/>`;
}

export type GlyphName =
  | "work"
  | "sofa"
  | "moon"
  | "sun"
  | "phone"
  | "book"
  | "cup"
  | "glass"
  | "star"
  | "choice"
  | "tree"
  | "people"
  | "heart";

/** Small line drawings, 36 × 36 around the centre (x, y). */
export function glyph(name: GlyphName, x: number, y: number, color: string): string {
  const shapes: Record<GlyphName, string> = {
    work: '<rect x="-15" y="-7" width="30" height="20" rx="3"/><path d="M-6 -7V-13H6V-7M-15 2H15"/>',
    sofa: '<path d="M-12 -1V-9a4 4 0 0 1 4 -4H8a4 4 0 0 1 4 4V-1M-16 1a4 4 0 0 1 7 0V5H9V1a4 4 0 0 1 7 0V12H-16ZM-12 12V16M12 12V16"/>',
    moon: '<path d="M10 8A13 13 0 1 1 -3 -13A10.5 10.5 0 0 0 10 8Z"/>',
    sun: '<circle r="7"/><path d="M0 -12V-16M0 12V16M-12 0H-16M12 0H16M-8.5 -8.5L-11.5 -11.5M8.5 8.5L11.5 11.5M-8.5 8.5L-11.5 11.5M8.5 -8.5L11.5 -11.5"/>',
    phone: '<rect x="-8" y="-15" width="16" height="30" rx="3"/><path d="M-3 11H3"/>',
    book: '<path d="M0 -9C-4 -13 -10 -13 -16 -12V10C-10 9 -4 9 0 13C4 9 10 9 16 10V-12C10 -13 4 -13 0 -9ZM0 -9V13"/>',
    cup: '<path d="M-12 -5H9V5a8 8 0 0 1 -8 8H-4a8 8 0 0 1 -8 -8ZM9 -2h3a4 4 0 0 1 0 8H9M-6 -15q-3 3 0 6M2 -15q-3 3 0 6"/>',
    glass: '<path d="M-8 -14H8L6.5 -4A6.6 6.6 0 0 1 -6.5 -4ZM0 2V13M-6 14H6M-7 -8H7"/>',
    star: '<path d="M0 -14L4.2 -5 14 -4 6.6 2.6 8.8 12.4 0 7.4 -8.8 12.4 -6.6 2.6 -14 -4 -4.2 -5Z"/>',
    choice: '<path d="M0 14V2M0 2L-11 -8M0 2L11 -8M-11 -1V-8H-4M4 -8H11V-1"/>',
    tree: '<path d="M0 15V3M0 -15L-11 3H11ZM0 9H0"/>',
    people: '<circle cx="-7" cy="-7" r="5"/><circle cx="8" cy="-5" r="4"/><path d="M-16 13V9a9 9 0 0 1 18 0V13M5 4a7.5 7.5 0 0 1 11 6V13"/>',
    heart: '<path d="M0 12L-11 1A6.8 6.8 0 0 1 0 -8A6.8 6.8 0 0 1 11 1Z"/>',
  };
  return `<g transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${shapes[name]}</g>`;
}
