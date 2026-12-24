import { esc } from "../workshop";
import type { FigureDef } from "./kit";
import { LB1_FIGURES } from "./lb1";
import { LB2_FIGURES } from "./lb2";
import { LB3_FIGURES } from "./lb3";
import { LB4_FIGURES } from "./lb4";
import { LB5_FIGURES } from "./lb5";
import { LB6_FIGURES } from "./lb6";

export { arrow, type FigureDef, type FigurePart, glyph, type GlyphName, person } from "./kit";

export const FIGURES: Readonly<Record<string, FigureDef>> = {
  ...LB1_FIGURES,
  ...LB2_FIGURES,
  ...LB3_FIGURES,
  ...LB4_FIGURES,
  ...LB5_FIGURES,
  ...LB6_FIGURES,
};

export function renderFigure(figureId: string, selectedIndex: number): string {
  const fig = FIGURES[figureId];
  if (!fig) return "";
  const idx = Math.max(0, Math.min(fig.parts.length - 1, selectedIndex));
  const part = fig.parts[idx]!;
  return `<section class="panel figure-panel" aria-labelledby="fig-${fig.id}">
    <div class="panel-heading"><span class="eyebrow">SCHAUBILD · ENTDECKEN</span></div>
    <h2 id="fig-${fig.id}">${esc(fig.title)}</h2>
    <p class="small">${esc(fig.caption)}</p>
    <div class="figure-frame">${fig.renderSvg(idx)}</div>
    <div class="figure-tabs" role="group" aria-label="${esc(fig.ariaLabel)}">${fig.parts
      .map(
        (p, i) =>
          `<button type="button" class="figure-tab${i === idx ? " active" : ""}" data-figure="${fig.id}" data-part="${i}" aria-pressed="${i === idx}">${esc(p.label)}</button>`,
      )
      .join("")}</div>
    <div class="figure-detail" role="status" aria-live="polite">
      <strong>${esc(part.label)}${/[?!]$/.test(part.label) ? "" : ":"} ${esc(part.subtitle)}</strong>
      <p>${esc(part.detail)}</p>
    </div>
  </section>`;
}
