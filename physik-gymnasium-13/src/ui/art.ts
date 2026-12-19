/**
 * Line icons and the illustration of the start page, drawn inline: no icon
 * font, no image file, no request. Icons are decoration and stay hidden
 * from assistive technology; the text beside them carries the meaning.
 */
const icon = (shapes: string): string =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes}</svg>`;

export const ICONS = {
  /** Lernbereich 1: a double slit with interfering wave fronts behind it. */
  quantum: icon(
    `<path d="M4 3v6M4 11v2M4 15v6"/><path d="M8 8a6 6 0 0 1 0 8M11 6a9 9 0 0 1 0 12M14.5 4.5a11.5 11.5 0 0 1 0 15"/><circle cx="19.5" cy="12" r="1.6" class="solid"/>`,
  ),
  /** Lernbereich 2: energy levels of the atomic shell with a transition. */
  atom: icon(
    `<path d="M3 20h18M3 13h18M3 8.5h18M3 5.5h18"/><path d="M9 5.5v12.5M7 16l2 2 2-2"/><path d="M15 13l1.5-2.5 1.5 2.5 1.5-2.5" opacity="0.8"/>`,
  ),
  /** Lernbereich 3: a magnifier looking into a structure of quarks. */
  structure: icon(
    `<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/><circle cx="8" cy="8.5" r="1.3" class="solid"/><circle cx="12" cy="8.5" r="1.3" class="solid"/><circle cx="10" cy="12" r="1.3" class="solid"/>`,
  ),
  /** Lernbereich 4: a nucleus of protons and neutrons emitting radiation. */
  nucleus: icon(
    `<circle cx="9" cy="10" r="2.4"/><circle cx="13" cy="10" r="2.4" class="solid"/><circle cx="11" cy="13.8" r="2.4"/><circle cx="11" cy="6.2" r="2.4" class="solid"/><path d="M16 15l5 5M18.5 15.5l2-.5M15.5 18.5l-.5 2"/>`,
  ),
  /** Lernbereich 5: laboratory oscilloscope / measurement trace. */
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
  [ICONS.quantum, ICONS.atom, ICONS.structure, ICONS.nucleus, ICONS.labscope][
    lb - 1
  ] ?? ICONS.quantum;

/**
 * Start page illustration: a double-slit pattern built from single dots, the
 * energy levels of an atom with an emitted photon, and a nucleus emitting an
 * alpha particle. Purely decorative.
 */
export const HERO_ART = `<svg class="hero-art" viewBox="0 0 420 190" aria-hidden="true">
<defs><linearGradient id="hero-spectrum" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="0.25" stop-color="#3b82f6"/><stop offset="0.5" stop-color="#22c55e"/><stop offset="0.75" stop-color="#f59e0b"/><stop offset="1" stop-color="#ef4444"/></linearGradient></defs>
<g fill="#c6adff">
  <rect x="20" y="22" width="4" height="34" rx="1"/><rect x="20" y="62" width="4" height="16" rx="1"/><rect x="20" y="84" width="4" height="34" rx="1"/>
  <circle cx="96" cy="30" r="2"/><circle cx="100" cy="46" r="2.4"/><circle cx="94" cy="50" r="2"/><circle cx="98" cy="70" r="2.6"/><circle cx="102" cy="66" r="2"/><circle cx="95" cy="74" r="2.2"/><circle cx="100" cy="92" r="2.4"/><circle cx="96" cy="96" r="2"/><circle cx="99" cy="112" r="2"/>
</g>
<path d="M30 70c14-14 28-14 42 0M30 70c14 14 28 14 42 0" fill="none" stroke="#8ab4ff" stroke-width="2" stroke-dasharray="4 3"/>
<g stroke="#55d6a6" stroke-width="2.4">
  <path d="M150 120h90M150 78h90M150 56h90M150 44h90"/>
</g>
<path d="M200 46v66M193 104l7 8 7-8" fill="none" stroke="#f5cf6b" stroke-width="2.6"/>
<path d="M210 80c8-10 16-10 24 0s16 10 24 0 16-10 20 0" fill="none" stroke="#ff93c4" stroke-width="2.4"/>
<g>
  <circle cx="340" cy="70" r="11" fill="#ff9a94"/><circle cx="356" cy="68" r="11" fill="#8ab4ff"/><circle cx="348" cy="84" r="11" fill="#ff9a94"/><circle cx="332" cy="86" r="11" fill="#8ab4ff"/><circle cx="350" cy="54" r="11" fill="#8ab4ff"/>
  <circle cx="398" cy="30" r="6" fill="#ffb074"/><circle cx="408" cy="38" r="6" fill="#ffb074"/>
  <path d="M368 52l22-14" stroke="#ffb074" stroke-width="2.4" stroke-dasharray="4 3"/>
</g>
<path d="M14 156c18-26 36-26 54 0s36 26 54 0 36-26 54 0 36 26 54 0 36-26 54 0 36 26 54 0 36-26 68 0" fill="none" stroke="url(#hero-spectrum)" stroke-width="4.5" stroke-linecap="round"/>
</svg>`;
