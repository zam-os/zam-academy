/**
 * Numbers of the published ZAM cell. The app shows them in the dialog about
 * ZAM; tests/cell.test.ts compares them with cell.json, so a change of the
 * cell that is not reflected here fails the build.
 */
export const CELL_STATS = {
  lessons: 37,
  cards: 111,
  cardsT: 81,
  cardsABU: 75,
} as const;
