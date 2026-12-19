import { fmt } from "./wirtschaft";
import { esc } from "./workshop";

export interface LabGoal {
  id: string;
  label: string;
}

export interface LabEvaluation {
  svg: string;
  html: string;
  reachedGoals: string[];
}

export type LabValues = Record<string, number | string>;

export const labInput = (id: string, title: string, value: number, min: number, max: number) =>
  `<label>${title}<input id="lab-${id}" type="number" value="${value}" min="${min}" max="${max}" step="any"></label>`;

export const labSelect = (
  id: string,
  title: string,
  options: Array<[string, string]>,
  current: string,
) =>
  `<label>${title}<select id="lab-${id}">${options
    .map(([v, t]) => `<option value="${v}" ${v === current ? "selected" : ""}>${esc(t)}</option>`)
    .join("")}</select></label>`;

export const labTable = (titles: string[], rows: (number | string)[][]) =>
  `<div class="table-scroll"><table><thead><tr>${titles
    .map((x) => `<th scope="col">${esc(x)}</th>`)
    .join("")}</tr></thead><tbody>${rows
    .map(
      (row) =>
        `<tr>${row
          .map((x) => `<td>${typeof x === "number" ? fmt(x) : esc(x)}</td>`)
          .join("")}</tr>`,
    )
    .join("")}</tbody></table></div>`;

/** Simple proportional horizontal bar chart SVG for labs. */
export function barSvg(
  aria: string,
  bars: Array<{ label: string; value: number; display: string; accent?: boolean; negative?: boolean }>,
): string {
  const maxVal = Math.max(...bars.map((b) => Math.abs(b.value)), 1);
  const h = 24 + bars.length * 40;
  return `<svg class="lab-svg" viewBox="0 0 640 ${h}" role="img" aria-label="${esc(aria)}">
    <rect x="0" y="0" width="640" height="${h}" rx="9" fill="var(--surface)" stroke="var(--line)"/>
    ${bars
      .map((b, i) => {
        const y = 16 + i * 40;
        const w = Math.max(4, Math.round((Math.abs(b.value) / maxVal) * 290));
        const fill = b.negative ? "var(--danger)" : b.accent ? "var(--stage-accent)" : "var(--accent)";
        return `<text x="16" y="${y + 16}" font-size="11.5" font-weight="650" fill="var(--green)">${esc(b.label)}</text>
          <rect x="215" y="${y + 4}" width="290" height="18" rx="4" fill="var(--bar-track)"/>
          <rect x="215" y="${y + 4}" width="${w}" height="18" rx="4" fill="${fill}" fill-opacity="${b.accent ? "0.85" : "0.58"}"/>
          <text x="624" y="${y + 17}" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink)">${esc(b.display)}</text>`;
      })
      .join("")}
  </svg>`;
}

/** Two-line coordinate intersection SVG for Break-even, Make-or-Buy, Investitionsvergleich, Marktmodell. */
export function twoLineSvg(params: {
  aria: string;
  xMax: number;
  yMax: number;
  xLabel: string;
  yLabel: string;
  line1: { label: string; y0: number; yEnd: number; color: string };
  line2?: { label: string; y0: number; yEnd: number; color: string };
  markerX?: number;
  markerY?: number;
  markerLabel?: string;
  currentX?: number;
  currentLabel?: string;
  horizontalY?: number;
  horizontalLabel?: string;
}): string {
  const {
    aria,
    xMax,
    yMax,
    xLabel,
    yLabel,
    line1,
    line2,
    markerX,
    markerY,
    markerLabel,
    currentX,
    currentLabel,
    horizontalY,
    horizontalLabel,
  } = params;
  const x0 = 64;
  const x1 = 590;
  const y0 = 186;
  const y1 = 26;
  const px = (x: number) => x0 + (Math.max(0, Math.min(xMax, x)) / Math.max(xMax, 1e-6)) * (x1 - x0);
  const py = (y: number) => y0 - (Math.max(0, Math.min(yMax, y)) / Math.max(yMax, 1e-6)) * (y0 - y1);

  return `<svg class="lab-svg" viewBox="0 0 640 226" role="img" aria-label="${esc(aria)}">
    <rect x="0" y="0" width="640" height="226" rx="9" fill="var(--surface)" stroke="var(--line)"/>
    <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="var(--muted)" stroke-width="1.4"/>
    <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="var(--muted)" stroke-width="1.4"/>
    <text x="${x1}" y="206" text-anchor="end" font-size="10.5" fill="var(--muted)">${esc(xLabel)}</text>
    <text x="${x0 + 4}" y="19" font-size="10.5" fill="var(--muted)">${esc(yLabel)}</text>
    <line x1="${px(0)}" y1="${py(line1.y0)}" x2="${px(xMax)}" y2="${py(line1.yEnd)}" stroke="${line1.color}" stroke-width="2.5"/>
    <text x="${x1 - 4}" y="${Math.max(36, py(line1.yEnd) - 8)}" text-anchor="end" font-size="10.5" font-weight="700" fill="${line1.color}" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(line1.label)}</text>
    ${
      line2
        ? `<line x1="${px(0)}" y1="${py(line2.y0)}" x2="${px(xMax)}" y2="${py(line2.yEnd)}" stroke="${line2.color}" stroke-width="2.5"/>
           <text x="${x1 - 4}" y="${Math.min(180, py(line2.yEnd) + 16)}" text-anchor="end" font-size="10.5" font-weight="700" fill="${line2.color}" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(line2.label)}</text>`
        : ""
    }
    ${
      horizontalY !== undefined && horizontalY >= 0 && horizontalY <= yMax
        ? `<line x1="${x0}" y1="${py(horizontalY)}" x2="${x1}" y2="${py(horizontalY)}" stroke="var(--danger)" stroke-dasharray="5 3" stroke-width="2"/>
           <text x="${x0 + 8}" y="${Math.max(36, py(horizontalY) - 6)}" font-size="10.5" font-weight="700" fill="var(--danger)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(horizontalLabel ?? "")}</text>`
        : ""
    }
    ${
      currentX !== undefined && currentX >= 0 && currentX <= xMax
        ? `<line x1="${px(currentX)}" y1="${y1}" x2="${px(currentX)}" y2="${y0}" stroke="var(--focus)" stroke-dasharray="4 3" stroke-width="1.6"/>
           <text x="${Math.min(x1 - 90, Math.max(x0 + 4, px(currentX) + 6))}" y="${y1 + 14}" font-size="10" font-weight="700" fill="var(--focus)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(currentLabel ?? "")}</text>`
        : ""
    }
    ${
      markerX !== undefined && markerY !== undefined && markerX >= 0 && markerX <= xMax && markerY >= 0 && markerY <= yMax
        ? `<line x1="${px(markerX)}" y1="${py(markerY)}" x2="${px(markerX)}" y2="${y0}" stroke="var(--stage-accent)" stroke-dasharray="3 3" stroke-width="1.3"/>
           <circle cx="${px(markerX)}" cy="${py(markerY)}" r="5" fill="var(--stage-accent)" stroke="var(--surface)" stroke-width="1.5"/>
           <text x="${Math.min(x1 - 165, Math.max(x0 + 8, px(markerX) + 8))}" y="${Math.max(40, py(markerY) - 14)}" font-size="10.5" font-weight="700" fill="var(--green)" paint-order="stroke" stroke="var(--surface)" stroke-width="4">${esc(markerLabel ?? "")}</text>`
        : ""
    }
  </svg>`;
}
