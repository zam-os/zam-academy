import type { Check, Workshop } from "./model/types";
import { checkWorkshop, esc } from "./workshop";

/** Show the explanation once the learner has selected an answer. */
export function renderQuizFeedback(quiz: Check, selected?: number): string {
  if (selected === undefined) return "";
  const correct = selected === 0;
  const heading = correct ? "Richtig." : "Die Antwort stimmt noch nicht.";
  return `<p class="feedback ${correct ? "success" : "hint"}" role="status"><strong>${heading}</strong> ${esc(quiz.explanation)}</p>`;
}

/** Explain only entries that are correctly placed; the conclusion needs a full solution. */
export function renderWorkshopFeedback(
  workshop: Workshop,
  answer: number[],
  displayOrder?: number[],
): string {
  const results = checkWorkshop(workshop, answer);
  const count = results.filter(Boolean).length;
  const solved = count === results.length;
  const timeline = workshop.kind === "timeline";
  const order = timeline ? answer : (displayOrder ?? results.map((_, i) => i));
  const rows = results.map((_, position) => {
    const entry = order[position];
    const correct = results[timeline ? position : entry];
    return correct
      ? `<li>✓ ${esc(workshop.entries[entry].feedback)}</li>`
      : `<li>→ Zuordnung ${position + 1} stimmt noch nicht.</li>`;
  }).join("");
  const heading = solved
    ? "Die Zuordnung stimmt."
    : `${count} von ${results.length} stimmen. Prüfe die übrigen noch einmal.`;
  return `<div class="feedback ${solved ? "success" : "hint"}" role="status"><strong>${heading}</strong><ul>${rows}</ul>${solved ? `<p>${esc(workshop.conclusion)}</p>` : ""}</div>`;
}
