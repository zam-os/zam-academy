import { svgIcon } from "./figures/icons";
import type { Lesson, SafetyNote } from "./model/types";
import { claimsHtml, evidenceLegendHtml, refsHtml } from "./refs";
import { esc } from "./workshop";

const NOTE_COUNT = ["Ein Hinweis", "Zwei Hinweise", "Drei Hinweise", "Vier Hinweise", "Fünf Hinweise", "Sechs Hinweise"] as const;

/** A lesson with more notes than words here shows the plain number, never "undefined". */
export const safetyHeading = (n: number): string => `${NOTE_COUNT[n - 1] ?? `${n} Hinweise`}, bevor du loslegst`;

export function safetyHtml(notes: readonly SafetyNote[]): string {
  return notes
    .map(
      (note) => `<div class="safety-callout">
        <strong>${svgIcon("alert", 15)} ${esc(note.title)}</strong>
        <p>${esc(note.body)}</p>
        <p class="claim-refs">Quellen: ${refsHtml(note.refs)}</p>
      </div>`,
    )
    .join("");
}

/** What a learner reads first: the safety notes above the text when the lesson asks for it, then the text with its claims. */
export function lessonTextHtml(lesson: Lesson): string {
  const safety = lesson.safetyNotes ?? [];
  return `${
    lesson.safetyFirst
      ? `<section class="panel" aria-labelledby="safety-heading">
      <div class="panel-heading"><span class="eyebrow eyebrow-icon">${svgIcon("shield", 14)} ZUERST LESEN</span></div>
      <h2 id="safety-heading">${safetyHeading(safety.length)}</h2>
      ${safetyHtml(safety)}
    </section>`
      : ""
  }

    <section class="panel">
      <div class="panel-heading"><span class="eyebrow">VERSTEHEN</span></div>
      ${lesson.paragraphs.map((paragraph) => `<div class="explained"><p>${esc(paragraph.text)}</p>${claimsHtml(paragraph.claims)}</div>`).join("")}
      ${evidenceLegendHtml()}
      <div class="takeaway">
        <strong>Zum Mitnehmen</strong>
        <p>${esc(lesson.takeaway)}</p>
      </div>
      ${lesson.safetyFirst ? "" : safetyHtml(safety)}
    </section>`;
}
