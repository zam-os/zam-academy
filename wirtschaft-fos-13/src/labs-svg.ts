import { fmt, num } from "./wirtschaft";
import { esc } from "./workshop";

const frame = (aria: string, h: number, inner: string) =>
  `<svg class="lab-svg" viewBox="0 0 640 ${h}" role="img" aria-label="${esc(aria)}"><rect width="640" height="${h}" rx="9" fill="var(--surface)" stroke="var(--line)"/>${inner}</svg>`;
const halo = 'paint-order="stroke" stroke="var(--surface)" stroke-width="4"';

export interface Bar {
  label: string;
  value: number;
  display: string;
  tone?: "accent" | "danger" | "plain";
}
/** Horizontal bars; negative values grow to the left of a shared zero line. */
export function barSvg(aria: string, bars: Bar[]): string {
  const max = Math.max(...bars.map((b) => b.value), 0);
  const min = Math.min(...bars.map((b) => b.value), 0);
  const span = Math.max(max - min, 1e-9);
  const x0 = 216;
  const w = 288;
  const zero = x0 + (-min / span) * w;
  return frame(
    aria,
    20 + bars.length * 38,
    bars
      .map((b, i) => {
        const y = 12 + i * 38;
        const len = (Math.abs(b.value) / span) * w;
        const x = b.value < 0 ? zero - len : zero;
        const fill = b.tone === "danger" ? "var(--danger)" : b.tone === "accent" ? "var(--stage-accent)" : "var(--accent)";
        return `<text x="16" y="${y + 18}" font-size="11.5" font-weight="650" fill="var(--green)">${esc(b.label)}</text><rect x="${x0}" y="${y + 5}" width="${w}" height="19" rx="4" fill="var(--bar-track)"/><rect x="${x.toFixed(1)}" y="${y + 5}" width="${Math.max(2, len).toFixed(1)}" height="19" rx="4" fill="${fill}" fill-opacity="${b.tone ? 0.88 : 0.6}"/><text x="626" y="${y + 19}" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">${esc(b.display)}</text>`;
      })
      .join("") +
      (min < 0
        ? `<line x1="${zero.toFixed(1)}" y1="10" x2="${zero.toFixed(1)}" y2="${10 + bars.length * 38}" stroke="var(--ink)" stroke-width="1.2"/>`
        : ""),
  );
}

/** Two stacked columns (Aktiva und Passiva, vorher und nachher …) on one scale. */
export function columnSvg(
  aria: string,
  columns: Array<{ title: string; parts: Array<{ label: string; value: number; strong?: boolean }> }>,
): string {
  const total = Math.max(...columns.map((c) => c.parts.reduce((s, p) => s + Math.max(0, p.value), 0)), 1e-9);
  const h = 190;
  const width = Math.min(230, 590 / columns.length - 20);
  return frame(
    aria,
    240,
    columns
      .map((c, i) => {
        const x = 24 + i * (592 / columns.length) + (592 / columns.length - width) / 2 - 8;
        let y = 224;
        const body = c.parts
          .map((p, j) => {
            const ph = (Math.max(0, p.value) / total) * h;
            y -= ph;
            const label =
              ph > 15
                ? `<text x="${x + width / 2}" y="${(y + ph / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="650" fill="var(--ink)">${esc(p.label)} ${fmt(p.value, 0)}</text>`
                : "";
            return `<rect x="${x}" y="${y.toFixed(1)}" width="${width}" height="${ph.toFixed(1)}" fill="${p.strong ? "var(--stage-accent)" : "var(--accent)"}" fill-opacity="${p.strong ? 0.42 : 0.14 + (j % 3) * 0.1}" stroke="var(--surface)" stroke-width="1.5"/>${label}`;
          })
          .join("");
        return `<text x="${x + width / 2}" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">${esc(c.title)}</text>${body}`;
      })
      .join(""),
  );
}

export interface Curve {
  label: string;
  points: Array<[number, number]>;
  tone?: "accent" | "danger" | "muted" | "plain";
  dashed?: boolean;
}
/** Line chart with an optional marker and a vertical line at the chosen setting. */
export function plotSvg(o: {
  aria: string;
  xLabel: string;
  yLabel: string;
  curves: Curve[];
  x?: { at: number; label: string };
  dot?: { x: number; y: number; label: string };
  yMin?: number;
}): string {
  const all = o.curves.flatMap((c) => c.points);
  const xMin = Math.min(...all.map((p) => p[0]));
  const xMax = Math.max(...all.map((p) => p[0]));
  const lo = Math.min(o.yMin ?? 0, ...all.map((p) => p[1]));
  const hi = Math.max(...all.map((p) => p[1]), lo + 1e-6);
  const top = hi + (hi - lo) * 0.1;
  const px = (x: number) => 62 + ((Math.min(xMax, Math.max(xMin, x)) - xMin) / Math.max(xMax - xMin, 1e-9)) * 440;
  const py = (y: number) => 200 - ((Math.min(top, Math.max(lo, y)) - lo) / (top - lo)) * 172;
  const tone = (t?: string) =>
    t === "danger" ? "var(--danger)" : t === "muted" ? "var(--muted)" : t === "plain" ? "var(--accent)" : "var(--stage-accent)";
  const ticks = [0, 0.5, 1].map((f) => lo + (hi - lo) * f);
  const digits = hi - lo < 5 ? 2 : hi - lo < 50 ? 1 : 0;
  // Keep the labels at the right edge apart from each other.
  const labels = o.curves
    .map((c) => ({ c, y: py(c.points[c.points.length - 1][1]) + 4 }))
    .sort((a, b) => a.y - b.y);
  labels.forEach((l, i) => {
    if (i > 0 && l.y - labels[i - 1].y < 14) l.y = labels[i - 1].y + 14;
  });
  return frame(
    o.aria,
    238,
    `${ticks
      .map(
        (t) =>
          `<line x1="62" y1="${py(t).toFixed(1)}" x2="502" y2="${py(t).toFixed(1)}" stroke="var(--line)"/><text x="56" y="${(py(t) + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="var(--muted)">${fmt(t, digits)}</text>`,
      )
      .join("")}
    <line x1="62" y1="200" x2="506" y2="200" stroke="var(--muted)" stroke-width="1.4"/><line x1="62" y1="200" x2="62" y2="22" stroke="var(--muted)" stroke-width="1.4"/>
    <text x="62" y="222" font-size="10" fill="var(--muted)">${num(xMin)}</text><text x="502" y="222" text-anchor="end" font-size="10" fill="var(--muted)">${num(xMax)}</text><text x="282" y="222" text-anchor="middle" font-size="10.5" fill="var(--muted)">${esc(o.xLabel)}</text><text x="66" y="16" font-size="10.5" fill="var(--muted)">${esc(o.yLabel)}</text>
    ${lo < 0 && hi > 0 ? `<line x1="62" y1="${py(0).toFixed(1)}" x2="502" y2="${py(0).toFixed(1)}" stroke="var(--ink)" stroke-width="1.1"/>` : ""}
    ${o.curves
      .map(
        (c) =>
          `<polyline points="${c.points.map((p) => `${px(p[0]).toFixed(1)},${py(p[1]).toFixed(1)}`).join(" ")}" fill="none" stroke="${tone(c.tone)}" stroke-width="2.6" ${c.dashed ? 'stroke-dasharray="6 4"' : ""}/>`,
      )
      .join("")}
    ${labels.map((l) => `<text x="510" y="${l.y.toFixed(1)}" font-size="10.5" font-weight="700" fill="${tone(l.c.tone)}">${esc(l.c.label)}</text>`).join("")}
    ${o.x ? `<line x1="${px(o.x.at).toFixed(1)}" y1="24" x2="${px(o.x.at).toFixed(1)}" y2="200" stroke="var(--focus)" stroke-dasharray="4 3" stroke-width="1.6"/><text x="${Math.min(430, px(o.x.at) + 5).toFixed(1)}" y="34" font-size="10.5" font-weight="700" fill="var(--focus)" ${halo}>${esc(o.x.label)}</text>` : ""}
    ${o.dot ? `<circle cx="${px(o.dot.x).toFixed(1)}" cy="${py(o.dot.y).toFixed(1)}" r="5.5" fill="var(--stage-accent)" stroke="var(--surface)" stroke-width="2"/><text x="${Math.min(400, px(o.dot.x) + 9).toFixed(1)}" y="${Math.max(46, py(o.dot.y) - 9).toFixed(1)}" font-size="10.5" font-weight="700" fill="var(--ink)" ${halo}>${esc(o.dot.label)}</text>` : ""}`,
  );
}

/** 3 × 3 strategy grid with one marker, both axes 0–100. */
export function gridSvg(aria: string, x: number, y: number, label: string): string {
  const cell = 62;
  const x0 = 120;
  const y0 = 20;
  const names = ["Abschöpfen", "Selektiv", "Wachsen"];
  const cells = [0, 1, 2].flatMap((r) =>
    [0, 1, 2].map((c) => {
      const s = r + c;
      const kind = s >= 3 ? 2 : s === 2 ? 1 : 0;
      const cx = x0 + c * cell * 1.9;
      const cy = y0 + (2 - r) * cell;
      return `<rect x="${cx}" y="${cy}" width="${cell * 1.9}" height="${cell}" fill="${kind === 0 ? "var(--danger)" : kind === 1 ? "var(--focus)" : "var(--stage-accent)"}" fill-opacity="${kind === 2 ? 0.28 : 0.18}" stroke="var(--surface)" stroke-width="2"/><text x="${cx + 8}" y="${cy + 16}" font-size="10" fill="var(--ink)">${names[kind]}</text>`;
    }),
  );
  const mx = x0 + (x / 100) * cell * 5.7;
  const my = y0 + cell * 3 - (y / 100) * cell * 3;
  return frame(
    aria,
    244,
    `${cells.join("")}<text x="14" y="112" font-size="11" font-weight="700" fill="var(--green)"><tspan x="14">Markt-</tspan><tspan x="14" dy="14">attraktivität ↑</tspan></text><text x="${x0}" y="226" font-size="11" font-weight="700" fill="var(--green)">Wettbewerbsvorteil →</text><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="9" fill="var(--ink)" stroke="var(--surface)" stroke-width="2.5"/><text x="${(mx > 400 ? mx - 14 : mx + 14).toFixed(1)}" y="${(my + 4).toFixed(1)}" text-anchor="${mx > 400 ? "end" : "start"}" font-size="11.5" font-weight="750" fill="var(--ink)" ${halo}>${esc(label)}</text>`,
  );
}
