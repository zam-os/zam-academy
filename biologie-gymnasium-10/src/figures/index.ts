import { esc } from "../workshop";
import { cardBox, expGroup, label, labels, P, svg } from "./draw";
import topics from "./topics.json";
import type { ExplorerFigureOutput, ExplorerPart } from "./draw";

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

const PALETTE = [P.amber, P.blue, P.green, P.red] as const;
const positions = [
  [26, 26],
  [276, 26],
  [26, 176],
  [276, 176],
] as const;

function lines(text: string, width = 34): string {
  const words = text.split(/\s+/);
  const output: string[] = [];
  let current = "";
  for (const word of words) {
    if (`${current} ${word}`.trim().length > width && current) {
      output.push(current);
      current = word;
    } else {
      current = `${current} ${word}`.trim();
    }
  }
  if (current) output.push(current);
  return output.slice(0, 3).join("\n");
}

function renderTopic(topic: Topic, activeIndex = 0): ExplorerFigureOutput {
  return {
    parts: topic.parts,
    svg: svg(
      526,
      326,
      topic.title,
      `${topic.parts
        .map((part, index) => {
          const [x, y] = positions[index];
          const active = index === activeIndex;
          return expGroup(
            index,
            activeIndex,
            part.label,
            `${cardBox(x, y, 224, 124, PALETTE[index], active)}
             <rect x="${x + 16}" y="${y + 20}" width="32" height="32" rx="16" fill="${PALETTE[index]}"/>
             ${label(x + 32, y + 42, String(index + 1), "lbl tiny on-dark strong")}
             ${label(x + 112, y + 48, part.label, "lbl small strong")}
             ${labels(x + 112, y + 72, lines(part.detail, 32), "lbl tiny muted", "middle", 15)}`,
          );
        })
        .join("")}`,
    ),
  };
}

export const FIGURES: Record<string, FigureDef> = Object.fromEntries(
  (topics as Topic[]).map((topic) => [
    topic.id,
    {
      title: topic.title,
      caption: "Klicke die vier Denkbausteine an und prüfe ihre biologische Verknüpfung.",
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

export function renderFigure(id: string, activeIndex = 0): string {
  const figure = FIGURES[id];
  if (!figure) return "";
  const rendered = figure.render(activeIndex);
  return `<figure class="lesson-figure" data-fig="${esc(id)}">${rendered.svg}${partPanel(rendered.parts, activeIndex)}<figcaption><strong>${esc(figure.title)}</strong>${esc(figure.caption)}</figcaption></figure>`;
}

export function bindFigures(container: HTMLElement, selections: Map<string, number>): void {
  container.querySelectorAll<HTMLElement>("[data-fig]").forEach((figEl) => {
    const id = figEl.dataset.fig!;
    const select = (index: number) => {
      selections.set(id, index);
      const wrapper = document.createElement("div");
      wrapper.innerHTML = renderFigure(id, index);
      const replacement = wrapper.firstElementChild as HTMLElement;
      figEl.replaceWith(replacement);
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
