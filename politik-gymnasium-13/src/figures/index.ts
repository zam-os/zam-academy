/** Use one diagram per lesson, with the same accessible controls throughout. */
import { LESSONS } from "../curriculum";
import { esc } from "../workshop";
import {
  expGroup,
  arrow,
  svg,
  label,
  panel,
  explorerCards,
  explorerChain,
  explorerLayers,
  P,
  type ExplorerFigureOutput,
  type ExplorerPart,
} from "./draw";
export { gesamtUebersicht, heroPanorama } from "./scenes-overview";

export interface Figure {
  caption: string;
  compact: (activeIndex: number) => string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

const sequences = new Set([
  "theorie",
  "vorlesung",
  "wirkung",
  "ki",
  "chancen",
  "rente",
  "schutzrecht",
  "istgh",
  "projekt",
]);
const layers = new Set(["modelle", "governance", "medien", "prinzipien", "mobilitaet"]);
export const FIGURES: Record<string, Figure> = {};
for (const lesson of LESSONS) {
  const name = lesson.id.slice(5);
  const items = lesson.diagram.map((part, i) => ({
    ...part,
    colour: [P.teal, P.plum, P.amber, P.blue][i],
  }));
  FIGURES[lesson.id] = {
    caption: sequences.has(name)
      ? "Folge den Pfeilen und erkunde die einzelnen Schritte."
      : "Wähle einen Begriff und prüfe das zugehörige Beispiel.",
    compact(active) {
      return svg(
        320,
        items.length * 82,
        lesson.title,
        items
          .map((part, i) => {
            const y = 8 + i * 82;
            const link =
              sequences.has(name) && i < items.length - 1
                ? arrow(160, y + 61, 160, y + 81)
                : "";
            return (
              link +
              expGroup(
                i,
                active,
                part.head,
                panel(8, y, 304, 60, "panel-bg exp-frame") +
                  `<circle cx="26" cy="${y + 30}" r="6" fill="${part.colour}"/>` +
                  label(42, y + 24, part.head, "lbl strong", "start") +
                  label(42, y + 44, part.body, "lbl", "start"),
              )
            );
          })
          .join(""),
      );
    },
    render(index = 0) {
      const active = Math.max(0, Math.min(index, items.length - 1));
      if (sequences.has(name)) return explorerChain(lesson.title, items, active);
      if (layers.has(name)) return explorerLayers(lesson.title, items, active);
      return explorerCards(lesson.title, items, active, items.length === 4 ? 2 : 3);
    },
  };
}

function partPanel(parts: ExplorerPart[], activeIndex: number): string {
  const safeIndex = Math.max(0, Math.min(parts.length - 1, activeIndex));
  const active = parts[safeIndex];
  return `<div class="exp-panel" data-exp-panel><div class="exp-tabs" role="group" aria-label="Bildelemente erkunden">${parts
    .map(
      (part, i) =>
        `<button type="button" class="exp-btn" data-part="${i}" aria-pressed="${i === safeIndex}">${esc(part.label)}</button>`,
    )
    .join("")}</div><p class="exp-detail" role="status">${esc(active.detail)}</p></div>`;
}

export function renderFigure(id: string, activeIndex = 0): string {
  const figure = FIGURES[id];
  if (!figure) return "";
  const rendered = figure.render(activeIndex);
  return `<figure class="lesson-figure" data-fig="${esc(id)}"><div class="wide-diagram">${rendered.svg}</div><div class="compact-diagram">${figure.compact(activeIndex)}</div>${partPanel(rendered.parts, activeIndex)}<figcaption>${esc(figure.caption)}</figcaption></figure>`;
}

export function bindFigures(
  container: HTMLElement,
  selections: Map<string, number>,
): void {
  container.querySelectorAll<HTMLElement>("[data-fig]").forEach((figEl) => {
    const id = figEl.dataset.fig!;
    const select = (index: number) => {
      selections.set(id, index);
      const next = renderFigure(id, index);
      const wrap = document.createElement("div");
      wrap.innerHTML = next;
      const replacement = wrap.firstElementChild as HTMLElement;
      figEl.replaceWith(replacement);
      bindFigures(replacement.parentElement ?? container, selections);
      replacement
        .querySelector<HTMLElement>(`.exp-btn[data-part="${index}"]`)
        ?.focus({ preventScroll: true });
    };
    figEl.querySelectorAll<HTMLElement>("[data-part]").forEach((el) => {
      el.addEventListener("click", () => {
        select(Number(el.dataset.part));
      });
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select(Number(el.dataset.part));
        }
      });
    });
  });
}
