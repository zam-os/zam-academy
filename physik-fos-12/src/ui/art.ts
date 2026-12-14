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

/** Subject symbols for the six curriculum areas. */
export const stageIcon = (stage: StageId): string =>
  ({
    kb: ICONS.orbit,
    sw: icon('<path d="M2 12C6 0 10 0 12 12s6 12 10 0"/>'),
    fe: ICONS.forces,
    in: ICONS.bolt,
    wa: icon('<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0Z"/><path d="M12 9v8"/>'),
    fl: icon('<path d="M2 9h6l6-3h8M2 15h6l6 3h8M4 12h15m-4-3 4 3-4 3"/>'),
  })[stage];

export const HERO_ART = `<svg class="hero-art" viewBox="0 0 420 150" aria-hidden="true">
<path d="M12 44h396M12 104h396" stroke="#8595bc" stroke-dasharray="4 6"/>
<path d="M12 74 C47 74 47 21 82 21S117 127 152 127 187 21 222 21 257 127 292 127 327 21 362 21 394 64 408 74" fill="none" stroke="#8ab7ff" stroke-width="4"/>
<path d="M12 74 Q117 30 222 74T408 74" fill="none" stroke="#72e0c3" stroke-width="2.5" stroke-dasharray="6 6"/>
<path d="M82 21v53m140-53v53m140-53v53" stroke="#f6c461" stroke-width="2"/>
<g fill="#f6c461"><circle cx="82" cy="21" r="5"/><circle cx="222" cy="21" r="5"/><circle cx="362" cy="21" r="5"/></g>
</svg>`;
