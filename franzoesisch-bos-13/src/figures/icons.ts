/**
 * Consistent inline SVG icons for all 7 BOS-13 French stages and lesson steps.
 * Uses currentColor so Light/Dark mode and per-stage accent colors apply cleanly.
 */

const STAGE_PATHS: Record<number, string> = {
  // 1 Kommunikative Fertigkeiten: Sprechblasen
  1: '<path d="M21 12a8 8 0 0 1-8 8H6l-3 2v-5a8 8 0 1 1 18-5z"/><path d="M8.5 11.5h7M8.5 14.5h4.5"/>',
  // 2 Grammatik: Struktur / Bausteine
  2: '<rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="4" width="7" height="6" rx="1.5"/><rect x="8.5" y="14" width="7" height="6" rx="1.5"/><path d="M6.5 10v2h11v-2M12 12v2"/>',
  // 3 Wortschatz: Lexikon / Karteikarten
  3: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v16H6.5A2.5 2.5 0 0 0 4 21zM20 6.5A2.5 2.5 0 0 0 17.5 4H12v16h5.5A2.5 2.5 0 0 1 20 21z"/>',
  // 4 Interkulturelle Kompetenzen: Globus / Frankophonie
  4: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.5 9h17M3.5 15h17"/>',
  // 5 Text- und Medienkompetenzen: Dokument & Medium
  5: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  // 6 Methodische Kompetenzen: Kompass / Lernstrategie
  6: '<circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6"/>',
  // 7 Themengebiete: Welt & Gesellschaft (Säulen / Horizont)
  7: '<path d="M3 19h18M5 19V9l7-4 7 4v10M9 19v-5h6v5"/>',
};

const STEP_PATHS: Record<"quiz" | "workshop" | "casework" | "practice" | "writing", string> = {
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
  workshop: '<rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="8.5" y="13" width="7" height="7" rx="1.5"/>',
  casework: '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h6"/>',
  practice: '<path d="M4 12h16M14 6l6 6-6 6"/>',
  writing: '<path d="M4 20h4l10-10a2 2 0 0 0-4-4L4 16v4zM13 7l4 4"/>',
};

export function stageIconSvg(lb: number, size = 22): string {
  const d = STAGE_PATHS[lb] ?? STAGE_PATHS[1];
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

export function stepIconSvg(
  step: "quiz" | "workshop" | "casework" | "practice" | "writing",
  size = 16,
): string {
  return `<svg class="ui-icon step-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${STEP_PATHS[step]}</svg>`;
}

export function heroBannerSvg(): string {
  const xs = [44, 126, 208, 290, 372, 454, 536];
  const labels = ["Komm.", "Gramm.", "Wortsch.", "Kultur", "Medien", "Meth.", "Themen"];
  const lines = xs
    .slice(0, -1)
    .map((x, i) => `<line class="banner-link" x1="${x + 18}" y1="26" x2="${xs[i + 1] - 18}" y2="26"/>`)
    .join("");
  const nodes = xs
    .map(
      (x, i) => `<g class="banner-node" data-lb="${i + 1}">
        <circle class="banner-dot" cx="${x}" cy="26" r="16"/>
        <g transform="translate(${x - 9},17) scale(0.75)" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${STAGE_PATHS[i + 1]}</g>
        <text class="banner-label" x="${x}" y="58" text-anchor="middle">${labels[i]}</text>
      </g>`,
    )
    .join("");
  return `<svg class="hero-banner-svg" viewBox="0 0 580 68" role="img" aria-label="Sieben Lernstufen für Französisch 13 BOS: Kommunikation, Grammatik, Wortschatz, Interkulturelle Kompetenzen, Text und Medien, Methoden und Themengebiete" xmlns="http://www.w3.org/2000/svg">
    <rect class="banner-bg" x="1" y="1" width="578" height="66" rx="14"/>
    ${lines}
    ${nodes}
  </svg>`;
}
