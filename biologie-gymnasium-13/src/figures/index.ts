import { esc } from "../workshop";
import topics from "./topics.json";
import type { ExplorerFigureOutput, ExplorerPart } from "./draw";
import { renderScene } from "./scenes";

export { gesamtUebersicht, heroPanorama, stageIcon } from "./overview";

interface Topic {
  id: string;
  title: string;
  parts: ExplorerPart[];
}

export interface FigureDef {
  title: string;
  caption: string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

function renderTopic(topic: Topic, activeIndex = 0): ExplorerFigureOutput {
  return {
    parts: topic.parts,
    svg: renderScene(topic.id, topic.title, topic.parts, activeIndex),
  };
}

export const FIGURES: Record<string, FigureDef> = Object.fromEntries(
  (topics as Topic[]).map((topic) => [
    topic.id,
    {
      title: topic.title,
      caption: "Erkunde die vier Stationen des Schaubilds; die Auswahl erklärt jeden Schritt.",
      render: (activeIndex = 0) => renderTopic(topic, activeIndex),
    },
  ]),
);

function partPanel(parts: ExplorerPart[], activeIndex: number): string {
  const safeIndex = Math.max(0, Math.min(parts.length - 1, activeIndex));
  const active = parts[safeIndex];
  return `<div class="exp-panel" data-exp-panel><div class="exp-tabs" role="tablist" aria-label="Bildelemente erkunden">${parts
    .map(
      (part, i) =>
        `<button type="button" class="exp-btn" data-part="${i}" role="tab" aria-selected="${i === safeIndex}" aria-pressed="${i === safeIndex}">${esc(part.label)}</button>`,
    )
    .join("")}</div><p class="exp-detail" role="status">${esc(active.detail)}</p></div>`;
}

export function renderFigure(id: string, activeIndex = 0, animate = true): string {
  const figure = FIGURES[id];
  if (!figure) return "";
  const rendered = figure.render(activeIndex);
  return `<figure class="lesson-figure${animate ? "" : " is-revising"}" data-fig="${esc(id)}"><div class="diagram-scroll" tabindex="0" role="region" aria-label="Schaubild">${rendered.svg}</div>${partPanel(rendered.parts, activeIndex)}<figcaption><strong>${esc(figure.title)}</strong>${esc(figure.caption)}</figcaption></figure>`;
}

export function bindFigures(container: HTMLElement, selections: Map<string, number>): void {
  container.querySelectorAll<HTMLElement>("[data-fig]").forEach((figEl) => {
    const id = figEl.dataset.fig!;
    const select = (index: number) => {
      selections.set(id, index);
      const wrapper = document.createElement("div");
      wrapper.innerHTML = renderFigure(id, index, false);
      const replacement = wrapper.firstElementChild as HTMLElement;
      figEl.replaceWith(replacement);
      const strip = replacement.querySelector<HTMLElement>(".diagram-scroll")!;
      const tile = replacement.querySelector(".scene-tile.is-active")!;
      strip.scrollLeft = tile.getBoundingClientRect().left - strip.getBoundingClientRect().left -
        (strip.clientWidth - tile.getBoundingClientRect().width) / 2;
      bindFigures(replacement.parentElement ?? container, selections);
      replacement
        .querySelector<HTMLElement>(`.exp-btn[data-part="${index}"]`)
        ?.focus({ preventScroll: true });
    };
    figEl.querySelectorAll<HTMLElement>("[data-part]").forEach((element) => {
      element.addEventListener("click", () => select(Number(element.dataset.part)));
      element.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select(Number((element as HTMLElement).dataset.part));
        }
      });
    });
  });
}
