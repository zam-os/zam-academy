import type { StageId } from "../model/types";

/**
 * Line icons and the illustration of the start page, drawn inline: no icon
 * font, no image file, no request. Icons are decoration and stay hidden
 * from assistive technology; the text beside them carries the meaning.
 */
const icon = (shapes: string): string =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes}</svg>`;

export const ICONS = {
  /** Bewegung beschreiben: a body with the arrow of its velocity. */
  motion: icon(
    `<path d="M3 17h9M12 17l-3-2.5M12 17l-3 2.5"/><circle cx="18" cy="17" r="2.8" class="solid"/><path d="M4 9h6M4 5h10"/>`,
  ),
  /** Dynamik: a body with two forces acting on it. */
  forces: icon(
    `<rect x="9" y="9" width="6" height="6" rx="1.2"/><path d="M15 12h6M21 12l-2.6-2.6M21 12l-2.6 2.6M9 12H3M3 12l2.6-2.6M3 12l2.6 2.6"/>`,
  ),
  /** Energie und Arbeit: a bolt. */
  bolt: icon(`<path d="M13 2L5 13h5l-1 9 8-11h-5z"/>`),
  /** Kreisbewegung: a body on its orbit. */
  orbit: icon(
    `<circle cx="12" cy="12" r="2.6" class="solid"/><ellipse cx="12" cy="12" rx="10" ry="4.6" transform="rotate(-28 12 12)"/><circle cx="19.6" cy="6.4" r="1.7" class="solid"/>`,
  ),
  /** Experimentelles Arbeiten: a flask. */
  flask: icon(
    `<path d="M9 3h6M10 3v6.2L4.6 18.4A1.8 1.8 0 0 0 6.2 21h11.6a1.8 1.8 0 0 0 1.6-2.6L14 9.2V3M7.3 15h9.4"/>`,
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
  cards: icon(
    `<rect x="3" y="7" width="13" height="13" rx="2.2"/><path d="M8 7V5.6a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3M6.5 14l2.2 2.2 4-4.4"/>`,
  ),
  play: icon(`<path d="M7 4.5v15l12-7.5z" class="solid"/>`),
} as const;

/** The icon of a stage, used on its card, its lessons and its formulas. */
export const stageIcon = (stage: StageId): string =>
  ({
    bw: ICONS.motion,
    dy: ICONS.forces,
    en: ICONS.bolt,
    kb: ICONS.orbit,
    ex: ICONS.flask,
  })[stage];

/**
 * Start page illustration: a stroboscopic sequence of a moving body, a body on
 * an inclined plane with its forces and a circular path. Purely decorative, so
 * hidden from assistive technology.
 */
export const HERO_ART = `<svg class="hero-art" viewBox="0 0 420 190" aria-hidden="true">
<defs><linearGradient id="hero-track" x1="0" x2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#22c55e"/></linearGradient></defs>
<g fill="none" stroke="#cfd6f3" stroke-width="1.6" stroke-linecap="round">
<path d="M14 52H406" stroke-dasharray="2 7"/>
<path d="M14 52h8M14 52v8M406 52h-8M406 52v8"/>
</g>
<g fill="#8fb6ff"><circle cx="52" cy="52" r="5"/><circle cx="118" cy="52" r="5"/><circle cx="196" cy="52" r="5"/><circle cx="286" cy="52" r="5"/><circle cx="388" cy="52" r="5"/></g>
<path d="M196 52h44" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/><path d="M240 52l-9-5v10z" fill="#22c55e"/>
<path d="M26 168L196 108" stroke="#cfd6f3" stroke-width="2.2"/>
<rect x="96" y="118" width="34" height="24" rx="3" transform="rotate(-19.5 113 130)" fill="#c6adff" stroke="#101733" stroke-width="2"/>
<path d="M113 130l-46 16" stroke="#ff9a94" stroke-width="3" stroke-linecap="round"/><path d="M62 148l13-1.5-6.5-9.5z" fill="#ff9a94"/>
<path d="M113 130l16 44" stroke="#f5b301" stroke-width="3" stroke-linecap="round"/><path d="M131 178l-4.5-12.5 11 3z" fill="#f5b301"/>
<path d="M113 130l-8-46" stroke="#55d6a6" stroke-width="3" stroke-linecap="round"/><path d="M103 80l-3 13 11-3z" fill="#55d6a6"/>
<circle cx="322" cy="128" r="44" fill="none" stroke="url(#hero-track)" stroke-width="2.2" stroke-dasharray="4 6"/>
<path d="M322 128h44" stroke="#cfd6f3" stroke-width="1.6"/>
<circle cx="322" cy="128" r="4" fill="#cfd6f3"/>
<circle cx="366" cy="128" r="8" fill="#5b8cff" stroke="#101733" stroke-width="2.2"/>
<path d="M366 128v-34" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/><path d="M366 90l-5 10h10z" fill="#22c55e"/>
<path d="M366 128h-30" stroke="#ff9a94" stroke-width="3" stroke-linecap="round"/><path d="M332 128l10-5v10z" fill="#ff9a94"/>
</svg>`;
