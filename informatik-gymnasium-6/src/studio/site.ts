// The growing module dock next to the practice step: each solved required
// task lights up another circuit phase until the module powers on.
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import type { Progress } from "../storage/progress";
import { moduleArt, moduleName } from "./modules";
import { pageSolved, requiredPages } from "./stars";

export function siteOf(progress: Progress, lesson: Lesson): number {
  const req = requiredPages(lesson);
  return req.filter((p) => pageSolved(progress, lesson, p)).length;
}

export function siteHtml(lesson: Lesson, stage: number): string {
  const total = 1 + lesson.requiredCorrect;
  const ratio = Math.min(1, stage / total);
  const done = stage >= total;
  const glow = done ? "#22c55e" : "#f59e0b";
  return `<figure class="site-dock" aria-label="${esc(moduleName(lesson.id))}: ${stage} von ${total} Baustufen">
    <svg viewBox="0 0 140 120" aria-hidden="true">
      <rect x="6" y="8" width="128" height="104" rx="14" fill="var(--paper)" stroke="${done ? "#15803d" : "var(--line)"}" stroke-width="2.5"/>
      <line x1="16" y1="98" x2="124" y2="98" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>
      <line x1="16" y1="98" x2="${Math.round(16 + 108 * ratio)}" y2="98" stroke="${glow}" stroke-width="5" stroke-linecap="round"/>
      <g transform="translate(20 6)" opacity="${(0.28 + 0.72 * ratio).toFixed(2)}">${moduleArt(lesson.id)}</g>
      ${done ? '<circle cx="116" cy="24" r="11" fill="#15803d"/><polyline points="110,24 114,28 122,19" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : ""}
    </svg>
    <figcaption>${esc(moduleName(lesson.id))}</figcaption>
  </figure>`;
}
