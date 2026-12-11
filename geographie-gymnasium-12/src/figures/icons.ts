/**
 * Consistent inline SVG icons for the 7 Lernbereiche and lesson steps.
 * Uses currentColor so light/dark themes and --stage-hue / --accent apply cleanly.
 */

const STAGE_PATHS: Record<number, string> = {
  // 1 Arbeitstechniken: Kompass / Fadenkreuz
  1: '<circle cx="12" cy="12" r="8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M14.5 9.5l-1.2 3.8-3.8 1.2 1.2-3.8z"/>',
  // 2 Klima: Globus
  2: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.2" ry="9"/><path d="M3.5 9h17M3.5 15h17"/>',
  // 3 Tropen: Schichten des Tropenwaldes
  3: '<path d="M12 21V10m0 4c-9 0-10-7-10-8 7 0 10 3 10 8zm0 3c8 0 10-6 10-9-6 0-10 3-10 9z"/>',
  // 4 Polarregionen: Eiskristall
  4: '<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m-6 16 3-3 3 3"/>',
  // 5 Europa: Fluss und Damm
  5: '<path d="M3 18l5-10 4 6 3-3 6 7"/><path d="M3 20c3-1.5 6 1.5 9 0s6 1.5 9 0"/>',
  // 6 Hochgebirge
  6: '<path d="M4 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2"/><path d="M4 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2"/><circle cx="12" cy="7.5" r="3"/>',
  7: '<path d="M2 13h5l2-4 3 7 3-12 2 9h5M3 20h18"/>',
};

const STEP_PATHS: Record<"understand" | "lab" | "quiz" | "workshop" | "writing", string> = {
  understand: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v15H6.5A2.5 2.5 0 0 0 4 21zM20 6.5A2.5 2.5 0 0 0 17.5 4H12v15h5.5A2.5 2.5 0 0 1 20 21z"/>',
  lab: '<path d="M9 3h6M10 3v5l-4.5 8.5A2 2 0 0 0 7.2 19h9.6a2 2 0 0 0 1.7-2.5L14 8V3M8 14h8"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
  workshop: '<rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="8.5" y="13" width="7" height="7" rx="1.5"/>',
  writing: '<path d="M4 20h4l10-10a2 2 0 0 0-4-4L4 16v4zM13 7l4 4"/>',
};

export function stageIconSvg(lb: number, size = 22): string {
  const d = STAGE_PATHS[lb] ?? STAGE_PATHS[1];
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

export function stepIconSvg(
  step: "understand" | "lab" | "quiz" | "workshop" | "writing",
  size = 16,
): string {
  return `<svg class="ui-icon step-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${STEP_PATHS[step]}</svg>`;
}
