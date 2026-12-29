// The time strip: where the years of a lesson lie between 3000 v. Chr. and
// 1000 n. Chr. The start page, each lesson and the reference view use it.

/** "753 v. Chr.", "117 n. Chr."; there is no year 0. */
export function yearLabel(year: number): string {
  return year < 0 ? `${-year} v. Chr.` : `${year} n. Chr.`;
}

/**
 * Position on the time strip in percent. The scale runs from 3000 v. Chr. to
 * 1000 n. Chr. between 12 % and 88 %; earlier years fall into the
 * "Vorgeschichte" zone on the left, later ones into the zone on the right.
 */
export const STRIP = { from: -3000, to: 1000, left: 12, right: 88 } as const;
export function stripPosition(year: number): number {
  if (year < STRIP.from) return STRIP.left / 2;
  if (year > STRIP.to) return (STRIP.right + 100) / 2;
  return STRIP.left + ((year - STRIP.from) / (STRIP.to - STRIP.from)) * (STRIP.right - STRIP.left);
}

/** The highlighted part of the strip for a span, at least one percent wide. */
export function stripRange(span: [number, number]): { left: number; width: number } {
  const start =
    span[0] < STRIP.from ? 0 : span[0] > STRIP.to ? STRIP.right : stripPosition(span[0]);
  const end =
    span[1] > STRIP.to ? 100 : span[1] < STRIP.from ? STRIP.left : stripPosition(span[1]);
  const left = Math.min(start, end);
  return { left, width: Math.max(1, Math.abs(end - start)) };
}

/** "um 800 n. Chr.", "Vorgeschichte bis heute", for people who do not see the strip. */
export function spanLabel([from, to]: [number, number]): string {
  if (to < STRIP.from) return "Vorgeschichte, vor 3000 v. Chr.";
  if (from === to) return `um ${yearLabel(from)}`;
  const start = from < STRIP.from ? "Vorgeschichte" : yearLabel(from);
  return `${start} bis ${to > STRIP.to ? "heute" : yearLabel(to)}`;
}

/** The epochs the strip is coloured in. */
const EPOCHS: [name: string, from: number, to: number][] = [
  ["Frühe Hochkulturen", -3000, -800],
  ["Antike", -800, 500],
  ["Mittelalter", 500, 1000],
];
/** Thin strip from prehistory to today with the years of a lesson marked. */
export function stripHtml(span: [number, number]): string {
  const { left, width } = stripRange(span);
  const bands = EPOCHS.map(([name, from, to]) => {
    const start = stripPosition(from);
    return `<span style="left:${start}%;width:${stripPosition(to) - start}%">${name}</span>`;
  }).join("");
  return `<div class="time-strip" role="img" aria-label="Zeitstreifen: ${spanLabel(span)}"><span class="before">Steinzeit</span>${bands}<span class="after">heute</span><i style="left:${left}%;width:${width}%"></i></div>`;
}
