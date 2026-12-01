/**
 * Line icons and the illustration of the start page, drawn inline: no icon
 * font, no image file, no request. Icons are decoration and stay hidden
 * from assistive technology; the text beside them carries the meaning.
 */
const icon = (shapes: string): string =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes}</svg>`;

export const ICONS = {
  /** Lernbereich 1: a lightning bolt over a spring, energy changing form. */
  energy: icon(
    `<path d="M13 2 6 13h5l-2 9 8-12h-5z"/><path d="M3 20h4M17 20h4"/>`,
  ),
  /** Lernbereich 2: an atom with two orbits. */
  atom: icon(
    `<circle cx="12" cy="12" r="1.8" class="solid"/><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/>`,
  ),
  /** Lernbereich 3: a thermometer. */
  thermo: icon(
    `<path d="M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/><path d="M16 6h3M16 9h3"/>`,
  ),
  /** Lernbereich 4: the Earth with a warming arrow. */
  globe: icon(
    `<circle cx="11" cy="13" r="8"/><path d="M3 13h16M11 5c3 3 3 13 0 16M11 5c-3 3-3 13 0 16"/><path d="M18 3v5m-2-3 2-2 2 2"/>`,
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
  pencil: icon(
    `<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19zM14.5 6l3.5 3.5M4 20h16"/>`,
  ),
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
  [ICONS.energy, ICONS.atom, ICONS.thermo, ICONS.globe][lb - 1] ??
  ICONS.energy;

/** Each scene previews one Lernbereich: energy, atoms and heat. */
export const HERO_ART = `<svg class="hero-art" viewBox="0 0 420 190" aria-hidden="true">
<g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<rect x="14" y="24" width="120" height="137" rx="15" stroke="#799fff" opacity=".45"/>
<rect x="150" y="24" width="120" height="137" rx="15" stroke="#ffd891" opacity=".45"/>
<rect x="286" y="24" width="120" height="137" rx="15" stroke="#5fe1bd" opacity=".45"/>
<path d="M30 60q44 110 88 0" stroke="#91b8ff"/>
<circle cx="52" cy="104" r="7" stroke="#ff9eab"/>
<path d="M60 112l10 6" stroke="#ffd891"/>
<path d="M170 140h80M170 108h80M170 84h80M170 70h80" stroke="#91b8ff"/>
<path d="M210 70v66m-5-7 5 7 5-7" stroke="#ff9eab"/>
<path d="M222 104q6-6 12 0t12 0" stroke="#ffd891"/>
<path d="M340 44a8 8 0 0 1 16 0v62a16 16 0 1 1-16 0z" stroke="#5fe1bd"/>
<path d="M348 70v50" stroke="#ff9eab"/>
<path d="M306 60q8-8 16 0M306 82q8-8 16 0" stroke="#ffd891"/>
</g></svg>`;
