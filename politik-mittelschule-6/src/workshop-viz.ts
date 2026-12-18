import type { Workshop } from "./model/types";
import { checkWorkshop, esc } from "./workshop";

const CAT_COLORS = ["var(--viz-a)", "var(--viz-b)", "var(--viz-c)"];

function tokenFill(index: number): string {
  return CAT_COLORS[index] ?? "var(--accent)";
}

function barChart(
  workshop: Workshop,
  answer: number[],
  totalWidth: number,
  x0: number,
  y0: number,
): string {
  const total = workshop.entries.length || 1;
  const counts = workshop.categories.map(
    (_, cat) => answer.filter((value) => value === cat).length,
  );
  const unassigned = answer.filter(
    (value) => value < 0 || value >= workshop.categories.length,
  ).length;
  let cursor = x0;
  const segments: string[] = [];
  for (let i = 0; i < counts.length; i++) {
    const w = (counts[i] / total) * totalWidth;
    if (w > 0) {
      segments.push(
        `<rect x="${cursor.toFixed(1)}" y="${y0}" width="${w.toFixed(1)}" height="18" rx="4" fill="${tokenFill(i)}" stroke="var(--surface)" stroke-width="1.5"/>`,
      );
      if (w >= 26) {
        segments.push(
          `<text x="${(cursor + w / 2).toFixed(1)}" y="${y0 + 13}" text-anchor="middle" class="wv-bar-text">${counts[i]}</text>`,
        );
      }
      cursor += w;
    }
  }
  if (unassigned > 0) {
    const w = (unassigned / total) * totalWidth;
    segments.push(
      `<rect x="${cursor.toFixed(1)}" y="${y0}" width="${w.toFixed(1)}" height="18" rx="4" class="wv-bar-open" stroke="var(--surface)" stroke-width="1.5"/>`,
    );
    if (w >= 28) {
      segments.push(
        `<text x="${(cursor + w / 2).toFixed(1)}" y="${y0 + 13}" text-anchor="middle" class="wv-bar-open-text">${unassigned}</text>`,
      );
    }
  }
  const assignedCount = total - unassigned;
  return `
    <text x="${x0}" y="${y0 - 8}" class="wv-caption">Zugeordnet: ${assignedCount} von ${total}</text>
    <text x="${x0 + totalWidth}" y="${y0 - 8}" text-anchor="end" class="wv-caption">Offen: ${unassigned}</text>
    <rect x="${x0}" y="${y0}" width="${totalWidth}" height="18" rx="4" class="wv-bar-track"/>
    ${segments.join("")}
  `;
}

function tokenDots(
  entryIndices: number[],
  cx: number,
  cy: number,
  catIndex: number,
  checked: boolean,
  results: boolean[],
  maxPerRow = 6,
): string {
  const spacingX = 24;
  const spacingY = 23;
  return entryIndices
    .map((entryIdx, pos) => {
      const row = Math.floor(pos / maxPerRow);
      const col = pos % maxPerRow;
      const itemsInRow = Math.min(
        maxPerRow,
        entryIndices.length - row * maxPerRow,
      );
      const x = cx + (col - (itemsInRow - 1) / 2) * spacingX;
      const y = cy + row * spacingY;
      const ok = results[entryIdx];
      const ring = checked
        ? ok
          ? ' stroke="var(--success)" stroke-width="2.6"'
          : ' stroke="var(--gold)" stroke-width="2.6" stroke-dasharray="3 2"'
        : ' stroke="var(--surface)" stroke-width="1.5"';
      const label = checked ? (ok ? "✓" : "!") : String(entryIdx + 1);
      return `<g aria-label="Hinweis ${entryIdx + 1}${checked ? (ok ? " richtig" : " noch prüfen") : ""}">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.5" fill="${tokenFill(catIndex)}"${ring}/>
        <text x="${x.toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="middle" class="wv-token-text">${label}</text>
      </g>`;
    })
    .join("");
}

function renderScaleViz(
  workshop: Workshop,
  answer: number[],
  checked: boolean,
  results: boolean[],
): string {
  const left = answer
    .map((v, i) => (v === 0 ? i : -1))
    .filter((i) => i >= 0);
  const right = answer
    .map((v, i) => (v === 1 ? i : -1))
    .filter((i) => i >= 0);
  const diff = Math.max(-3, Math.min(3, right.length - left.length));
  const angle = diff * 3.2; // max ±9.6 degrees so pans always clear top bar & bottom edge
  return `<svg class="workshop-svg" viewBox="0 0 640 218" role="img" aria-label="Live-Waage zwischen geistlicher Aufgabe und weltlichem Herrschaftsrecht">
    ${barChart(workshop, answer, 592, 24, 24)}
    <!-- Balance scale fulcrum -->
    <g transform="translate(320, 118)">
      <path d="M-28 74 L0 10 L28 74 Z" class="svg-stone-bg"/>
      <rect x="-48" y="72" width="96" height="8" rx="4" class="svg-wood"/>
      <g transform="rotate(${angle.toFixed(1)})">
        <line x1="-172" y1="0" x2="172" y2="0" class="svg-stroke-ink" stroke-width="4" stroke-linecap="round"/>
        <circle cx="0" cy="0" r="6" class="svg-accent-fill"/>
        <!-- Left pan (Geistlich) -->
        <g transform="translate(-172, 0) rotate(${(-angle).toFixed(1)})">
          <line x1="0" y1="0" x2="-40" y2="28" class="svg-stroke-muted" stroke-width="1.6"/>
          <line x1="0" y1="0" x2="40" y2="28" class="svg-stroke-muted" stroke-width="1.6"/>
          <rect x="-108" y="28" width="216" height="32" rx="8" class="wv-pan-bg" stroke="${tokenFill(0)}" stroke-width="2"/>
          <text x="0" y="48" text-anchor="middle" class="wv-cat-label">${esc(workshop.categories[0])} (${left.length})</text>
          ${tokenDots(left, 0, -14, 0, checked, results, 6)}
        </g>
        <!-- Right pan (Weltlich) -->
        <g transform="translate(172, 0) rotate(${(-angle).toFixed(1)})">
          <line x1="0" y1="0" x2="-40" y2="28" class="svg-stroke-muted" stroke-width="1.6"/>
          <line x1="0" y1="0" x2="40" y2="28" class="svg-stroke-muted" stroke-width="1.6"/>
          <rect x="-108" y="28" width="216" height="32" rx="8" class="wv-pan-bg" stroke="${tokenFill(1)}" stroke-width="2"/>
          <text x="0" y="48" text-anchor="middle" class="wv-cat-label">${esc(workshop.categories[1])} (${right.length})</text>
          ${tokenDots(right, 0, -14, 1, checked, results, 6)}
        </g>
      </g>
    </g>
  </svg>`;
}

function renderPyramidViz(
  workshop: Workshop,
  answer: number[],
  checked: boolean,
  results: boolean[],
): string {
  const byCat = workshop.categories.map((_, cat) =>
    answer.map((v, i) => (v === cat ? i : -1)).filter((i) => i >= 0),
  );
  return `<svg class="workshop-svg" viewBox="0 0 640 238" role="img" aria-label="Live-Zuordnung im Drei-Stände-Modell">
    ${barChart(workshop, answer, 592, 24, 24)}
    <!-- Tier 0: Klerus (blue = --viz-a) -->
    <polygon points="218,58 422,58 456,110 184,110" class="svg-tier-a" stroke="${tokenFill(0)}" stroke-width="2"/>
    <text x="320" y="78" text-anchor="middle" class="wv-cat-label">${esc(workshop.categories[0])} (${byCat[0].length})</text>
    ${tokenDots(byCat[0], 320, 96, 0, checked, results, 6)}
    <!-- Tier 1: Adel (orange = --viz-b) -->
    <polygon points="180,116 460,116 498,168 142,168" class="svg-tier-b" stroke="${tokenFill(1)}" stroke-width="2"/>
    <text x="320" y="136" text-anchor="middle" class="wv-cat-label">${esc(workshop.categories[1])} (${byCat[1].length})</text>
    ${tokenDots(byCat[1], 320, 154, 1, checked, results, 6)}
    <!-- Tier 2: Arbeitende Menschen (purple = --viz-c) -->
    <polygon points="138,174 502,174 554,226 86,226" class="svg-tier-c" stroke="${tokenFill(2)}" stroke-width="2"/>
    <text x="320" y="194" text-anchor="middle" class="wv-cat-label">${esc(workshop.categories[2])} (${byCat[2].length})</text>
    ${tokenDots(byCat[2], 320, 212, 2, checked, results, 6)}
  </svg>`;
}

function renderColumnsViz(
  workshop: Workshop,
  answer: number[],
  checked: boolean,
  results: boolean[],
): string {
  const n = workshop.categories.length;
  const gap = 14;
  const padX = 24;
  const colW = (640 - padX * 2 - gap * (n - 1)) / n;
  const cols = workshop.categories
    .map((cat, idx) => {
      const x = padX + idx * (colW + gap);
      const entries = answer
        .map((v, i) => (v === idx ? i : -1))
        .filter((i) => i >= 0);
      return `<g>
        <rect x="${x.toFixed(1)}" y="58" width="${colW.toFixed(1)}" height="106" rx="10" class="wv-col-bg"/>
        <rect x="${x.toFixed(1)}" y="58" width="${colW.toFixed(1)}" height="6" rx="3" fill="${tokenFill(idx)}"/>
        <text x="${(x + colW / 2).toFixed(1)}" y="83" text-anchor="middle" class="wv-cat-label">${esc(cat)}</text>
        <text x="${(x + colW / 2).toFixed(1)}" y="100" text-anchor="middle" class="wv-count">${entries.length} ${entries.length === 1 ? "Hinweis" : "Hinweise"}</text>
        ${tokenDots(entries, x + colW / 2, 124, idx, checked, results, 4)}
      </g>`;
    })
    .join("");
  return `<svg class="workshop-svg" viewBox="0 0 640 178" role="img" aria-label="Live-Übersicht deiner Zuordnung nach Kategorien">
    ${barChart(workshop, answer, 592, 24, 24)}
    ${cols}
  </svg>`;
}

export function renderWorkshopViz(
  lessonId: string,
  workshop: Workshop,
  answer: number[],
  checked: boolean,
): string {
  const results = checked ? checkWorkshop(workshop, answer) : [];
  const total = workshop.entries.length;
  const assigned = answer.filter(
    (value) => value >= 0 && value < workshop.categories.length,
  ).length;
  const svg =
    lessonId === "macht" && workshop.categories.length === 2
      ? renderScaleViz(workshop, answer, checked, results)
      : lessonId === "staende" && workshop.categories.length === 3
        ? renderPyramidViz(workshop, answer, checked, results)
        : renderColumnsViz(workshop, answer, checked, results);
  const statusText = checked
    ? `${results.filter(Boolean).length} von ${total} richtig zugeordnet`
    : `${assigned} von ${total} zugeordnet`;
  return `<div class="workshop-viz" data-workshop-viz="${esc(lessonId)}">
    <div class="workshop-viz-head">
      <strong>Deine Zuordnung im Überblick</strong>
      <span class="small">${esc(statusText)}</span>
    </div>
    ${svg}
  </div>`;
}
