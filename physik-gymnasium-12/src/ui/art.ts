/**
 * Line icons and the illustration of the start page, drawn inline: no icon
 * font, no image file, no request. Icons are decoration and stay hidden
 * from assistive technology; the text beside them carries the meaning.
 */
const icon = (shapes: string): string =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes}</svg>`;

export const ICONS = {
  /** Lernbereich 1: two capacitor plates with electric field arrows between them. */
  field: icon(
    `<path d="M5 4v16M19 4v16M8 7h8M13.5 5l2.5 2-2.5 2M8 12h8M13.5 10l2.5 2-2.5 2M8 17h8M13.5 15l2.5 2-2.5 2"/>`,
  ),
  /** Lernbereich 2: coil turns linked to a damped oscillation. */
  induction: icon(
    `<path d="M3 15c0-4 3-4 3 0s3 4 3 0 3-4 3 0M13 12c1.6-6 3.2-6 4.8 0s3.2 6 4.2 0M5 6h5M7.5 3.5V8.5"/>`,
  ),
  /** Lernbereich 3: electromagnetic dipole wave / interference arcs. */
  emwave: icon(
    `<path d="M2 12c2.2-6.5 4.4-6.5 6.6 0s4.4 6.5 6.6 0 4.4-6.5 6.6 0"/><path d="M12 4v16" opacity="0.65"/><circle cx="12" cy="12" r="1.8" class="solid"/>`,
  ),
  /** Lernbereich 4: laboratory oscilloscope / measurement trace. */
  labscope: icon(
    `<rect x="3" y="4.5" width="18" height="14" rx="2"/><path d="M5.5 12h2.5l2-4.5 3.5 9 2.5-4.5H19"/><path d="M8 21h8"/>`,
  ),
  book: icon(
    `<path d="M3 5.5c3-1.2 6-1.2 9 .5 3-1.7 6-1.7 9-.5v13c-3-1.2-6-1.2-9 .5-3-1.7-6-1.7-9-.5zM12 6v13"/>`,
  ),
  quiz: icon(
    `<circle cx="12" cy="12" r="9.2"/><path d="M9.3 9.4a2.8 2.8 0 1 1 4 2.5c-.9.5-1.3 1.1-1.3 2.1"/><circle cx="12" cy="17" r="0.9" class="solid"/>`,
  ),
  lab: icon(
    `<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>`,
  ),
  workshop: icon(
    `<rect x="3" y="4" width="7.5" height="7.5" rx="1.6"/><rect x="13.5" y="4" width="7.5" height="7.5" rx="1.6"/><rect x="3" y="14" width="7.5" height="6.5" rx="1.6"/><path d="M14 17.3h6.5M17.2 14.2l3.3 3.1-3.3 3.1"/>`,
  ),
  calculator: icon(
    `<rect x="4.5" y="2.5" width="15" height="19" rx="2.5"/><path d="M8 7h8"/><circle cx="8.5" cy="12" r="0.9" class="solid"/><circle cx="12" cy="12" r="0.9" class="solid"/><circle cx="15.5" cy="12" r="0.9" class="solid"/><circle cx="8.5" cy="16.5" r="0.9" class="solid"/><circle cx="12" cy="16.5" r="0.9" class="solid"/><circle cx="15.5" cy="16.5" r="0.9" class="solid"/>`,
  ),
  pencil: icon(`<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19zM14.5 6l3.5 3.5M4 20h16"/>`),
  bulb: icon(
    `<path d="M8.5 15.5c-1.7-1.1-2.8-3-2.8-5.2a6.3 6.3 0 0 1 12.6 0c0 2.2-1.1 4.1-2.8 5.2v2h-7zM9.5 21h5"/>`,
  ),
  flask: icon(
    `<path d="M9 3h6M10 3v6.2L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.2V3M7.3 15h9.4"/>`,
  ),
  cards: icon(
    `<rect x="3" y="7" width="13" height="13" rx="2.2"/><path d="M8 7V5.6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3M6.5 14l2.2 2.2 4-4.4"/>`,
  ),
  play: icon(`<path d="M7 4.5v15l12-7.5z" class="solid"/>`),
} as const;

/** The icon of a Lernbereich, used on its card, its lessons and its formulas. */
export const stageIcon = (lb: number): string =>
  [ICONS.field, ICONS.induction, ICONS.emwave, ICONS.labscope][lb - 1] ??
  ICONS.field;

/**
 * Start page illustration: capacitor field lines, a coil generating a
 * magnetic flux, and a propagating electromagnetic wave. Purely decorative.
 */
export const HERO_ART = `<svg class="hero-art" viewBox="0 0 420 190" aria-hidden="true">
<defs><linearGradient id="hero-spectrum" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="0.25" stop-color="#3b82f6"/><stop offset="0.5" stop-color="#22c55e"/><stop offset="0.75" stop-color="#f59e0b"/><stop offset="1" stop-color="#ef4444"/></linearGradient></defs>
<g stroke="#8ab4ff" stroke-width="2" fill="none" opacity="0.85">
  <rect x="24" y="34" width="6" height="72" rx="2" fill="#8ab4ff"/>
  <rect x="108" y="34" width="6" height="72" rx="2" fill="#ff9a94" stroke="#ff9a94"/>
  <path d="M34 48h66M92 43l8 5-8 5"/>
  <path d="M34 70h66M92 65l8 5-8 5"/>
  <path d="M34 92h66M92 87l8 5-8 5"/>
</g>
<g stroke="#55d6a6" stroke-width="2.4" fill="none">
  <path d="M150 42c16-14 34-14 48 0s14 36 0 50-32 14-48 0"/>
  <circle cx="174" cy="67" r="24" stroke="#ffb074" stroke-dasharray="4 4"/>
  <circle cx="174" cy="67" r="8" fill="#ffb074" stroke="none"/>
</g>
<g fill="none" stroke-linecap="round">
  <line x1="224" y1="74" x2="404" y2="74" stroke="#a7b3cc" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M228 74c15-42 30-42 45 0s30 42 45 0 30-42 45 0 30 42 40 0" stroke="#8ab4ff" stroke-width="3"/>
  <path d="M228 74c15 26 30 26 45 0s30-26 45 0 30 26 45 0 30-26 40 0" stroke="#ffb074" stroke-width="2.4" stroke-dasharray="5 3"/>
</g>
<path d="M14 156c18-26 36-26 54 0s36 26 54 0 36-26 54 0 36 26 54 0 36-26 54 0 36 26 54 0 36-26 68 0" fill="none" stroke="url(#hero-spectrum)" stroke-width="4.5" stroke-linecap="round"/>
</svg>`;
