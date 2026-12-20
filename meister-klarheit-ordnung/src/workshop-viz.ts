import type { Lesson } from "./model/types";
import { esc } from "./workshop";

/**
 * Renders a live-updated inline SVG bar/step graphic for every lesson workshop
 * so learners immediately see which cases are assigned, checked, and solved.
 */
export function renderWorkshopViz(
  lesson: Lesson,
  choices: readonly number[],
  checkedResults: readonly boolean[] | null,
): string {
  const total = lesson.workshop.entries.length;
  const filled =
    lesson.workshop.kind === "timeline"
      ? total
      : choices.filter((value) => value >= 0).length;
  const correct = checkedResults ? checkedResults.filter(Boolean).length : 0;

  const slotW = Math.floor(580 / Math.max(1, total));
  const startX = 55;
  const slots = lesson.workshop.entries
    .map((_, i) => {
      const x = startX + i * slotW;
      const w = slotW - 10;
      const isFilled = lesson.workshop.kind === "timeline" || (choices[i] ?? -1) >= 0;
      const isCorrect = checkedResults ? checkedResults[i] : null;
      const cls =
        isCorrect === true
          ? "svg-ok-fill"
          : isCorrect === false
            ? "svg-warn-fill"
            : isFilled
              ? "svg-viz-active"
              : "svg-track";
      const mark =
        isCorrect === true ? "✓" : isCorrect === false ? "✕" : isFilled ? "●" : "○";
      return `<g>
        <rect x="${x}" y="38" width="${w}" height="34" rx="8" class="${cls}" opacity="${isCorrect === null ? (isFilled ? "0.35" : "1") : "0.28"}"/>
        <text x="${x + w / 2}" y="59" text-anchor="middle" class="svg-small-strong">${lesson.workshop.kind === "timeline" ? `Schritt ${i + 1}` : `Fall ${i + 1}`} ${mark}</text>
      </g>`;
    })
    .join("");

  const summaryText = checkedResults
    ? `${correct} von ${total} richtig`
    : lesson.workshop.kind === "timeline"
      ? `${total} Schritte sortieren und prüfen`
      : `${filled} von ${total} zugeordnet`;

  return `<div class="workshop-viz">
    <svg class="workshop-svg" viewBox="0 0 690 92" role="img" aria-label="Werkstattstatus: ${esc(summaryText)}">
      <rect x="0" y="0" width="690" height="92" rx="10" class="svg-canvas"/>
      <text x="55" y="24" class="svg-tiny">Live-Status der Werkstatt: ${esc(summaryText)}</text>
      ${slots}
    </svg>
  </div>`;
}
