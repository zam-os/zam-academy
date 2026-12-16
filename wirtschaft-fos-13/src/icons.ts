import type { StageId } from "./model/types";

/**
 * Konsistente Inline-SVG-Symbole für Orientierung, Lernbereiche und Lernschritte.
 * Keine externen Requests, keine Icon-Fonts; Farben passen sich Hell- und Dunkelmodus
 * über currentColor und --stage-accent an.
 */

export function sidebarBannerSvg(): string {
  return `<svg class="theme-banner" viewBox="0 0 240 68" role="img" aria-label="Wirtschaft 13 FOS: BWL und VWL im Überblick">
    <defs>
      <linearGradient id="wf13-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--stage-accent)" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.06"/>
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="238" height="66" rx="10" fill="url(#wf13-grad)" stroke="var(--line)" stroke-width="1"/>
    <g stroke="var(--stage-accent)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 50 L16 20 M16 50 L82 50"/>
      <rect x="24" y="37" width="11" height="13" rx="2" fill="var(--stage-accent)" fill-opacity="0.25"/>
      <rect x="41" y="29" width="11" height="21" rx="2" fill="var(--stage-accent)" fill-opacity="0.48"/>
      <rect x="58" y="21" width="11" height="29" rx="2" fill="var(--stage-accent)" fill-opacity="0.78"/>
      <path d="M22 39 L46 29 L74 18" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="74" cy="18" r="2.8" fill="var(--accent)"/>
    </g>
    <g transform="translate(94, 15)">
      <text x="0" y="11" font-size="10" font-weight="700" letter-spacing="1.2" fill="var(--stage-accent)">FOS 13 · ZWEIG W</text>
      <text x="0" y="28" font-size="13" font-weight="750" fill="var(--green)">BWL &amp; VWL</text>
      <text x="0" y="43" font-size="10" fill="var(--muted)">Lernpfad zum Abitur</text>
    </g>
  </svg>`;
}

/** One symbol per Lernbereich. */
const STAGE_PATHS: Record<StageId, string> = {
  ja: `<path d="M12 4v15M5 8h14M6 8l-2.5 5h5L6 8zm12 0l-2.5 5h5L18 8zM8 19h8"/>`,
  mk: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>`,
  pr: `<path d="M3 20V10l6 4v-4l6 4V5h5v15H3z"/><path d="M7 17h2M12 17h2M17 17h1"/>`,
  co: `<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-6"/><circle cx="12" cy="17" r="1.4" fill="currentColor"/>`,
  pe: `<circle cx="9" cy="8" r="2.6"/><path d="M4.5 18c0-2.6 2-4.5 4.5-4.5s4.5 1.9 4.5 4.5"/><circle cx="16.5" cy="9.5" r="2"/><path d="M14.5 18c0-1.9 1.3-3.2 3-3.2 1.2 0 2 .6 2.5 1.5"/>`,
  wp: `<path d="M3 9l9-5 9 5H3zm2 10h14M6 9v8M10 9v8M14 9v8M18 9v8"/>`,
  am: `<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>`,
  sp: `<path d="M3 16c4-7 6-7 9-3s5 3 9-6"/><path d="M3 20h18"/><path d="M17 7h4v4"/>`,
  wb: `<path d="M12 3l8 3v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>`,
  um: `<path d="M5 19c0-9 5-14 15-14 0 10-5 15-13 14"/><path d="M5 21c2-5 5-8 9-10"/>`,
  ep: `<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.5 2.5 13.5 0 16M12 4c-2.5 2.5-2.5 13.5 0 16"/>`,
};
export function stageIconSvg(stage: StageId): string {
  return `<svg class="stage-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${STAGE_PATHS[stage]}</svg>`;
}

export function stepIconSvg(kind: "diagram" | "lab" | "quiz" | "workshop" | "practice" | "writing"): string {
  let paths = "";
  switch (kind) {
    case "diagram":
      paths = `<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 13l3-3 3 2 4-4"/>`;
      break;
    case "lab":
      paths = `<path d="M5 17h14M7 7h10M9 12h6"/><circle cx="9" cy="7" r="1.5" fill="currentColor"/><circle cx="15" cy="12" r="1.5" fill="currentColor"/><circle cx="11" cy="17" r="1.5" fill="currentColor"/>`;
      break;
    case "quiz":
      paths = `<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3.5"/><circle cx="12" cy="17.5" r="0.8" fill="currentColor"/>`;
      break;
    case "workshop":
      paths = `<rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/>`;
      break;
    case "practice":
      paths = `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h4M8 16h2M12 16h4"/>`;
      break;
    case "writing":
      paths = `<path d="M4 19h16M6 15l9-9 3 3-9 9H6v-3z"/>`;
      break;
  }
  return `<svg class="step-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}
