/**
 * One interactive diagram per lesson, built from the lesson's `diagram` data
 * with the same accessible controls throughout. `diagramKind` picks the
 * drawing: cards, a chain of steps, stacked layers, a cycle or a spectrum.
 */
import { LESSONS } from "../curriculum";
import type { DiagramKind } from "../model/types";
import { esc } from "../workshop";
import {
  arrow,
  explorerCards,
  explorerChain,
  explorerCycle,
  explorerLayers,
  explorerSpectrum,
  expGroup,
  label,
  labels,
  P,
  panel,
  svg,
  type ExplorerFigureOutput,
  type ExplorerPart,
} from "./draw";
export { gesamtUebersicht, heroPanorama } from "./scenes-overview";

export interface Figure {
  caption: string;
  compact: (activeIndex: number) => string;
  render: (activeIndex?: number) => ExplorerFigureOutput;
}

/** Five clearly different hues, also inside one diagram. */
const PART_COLOURS = [P.teal, P.plum, P.amber, P.blue, P.green, P.rust];

const CAPTIONS: Record<DiagramKind, string> = {
  cards: "Wähle einen Baustein und lies die Erklärung darunter.",
  chain: "Folge den Pfeilen und erkunde die einzelnen Schritte.",
  layers: "Erkunde die Ebenen von der Grundlage bis zur Spitze.",
  cycle: "Gehe den Kreislauf Station für Station durch.",
  spectrum: "Klicke die Bereiche der Skala von links nach rechts an.",
};

export const FIGURES: Record<string, Figure> = {};
for (const lesson of LESSONS) {
  const kind = lesson.diagramKind;
  const items = lesson.diagram.map((part, i) => ({
    ...part,
    colour: PART_COLOURS[i % PART_COLOURS.length],
  }));
  const linked = kind === "chain" || kind === "cycle";
  FIGURES[lesson.id] = {
    caption: CAPTIONS[kind],
    compact(active) {
      const lineCount = (body: string) => body.split("\n").length;
      let y = 8;
      const parts = items.map((part, i) => {
        const h = 36 + 16 * lineCount(part.body);
        const top = y;
        y += h + 22;
        const link =
          linked && i < items.length - 1
            ? arrow(160, top + h + 1, 160, top + h + 21)
            : "";
        return (
          link +
          expGroup(
            i,
            active,
            part.head,
            panel(8, top, 304, h, "panel-bg exp-frame") +
              `<circle cx="26" cy="${top + 22}" r="7" fill="${part.colour}"/>` +
              label(42, top + 27, part.head, "lbl strong", "start") +
              labels(42, top + 48, part.body, "lbl tiny", "start", 16),
          )
        );
      });
      return svg(320, y - 14, lesson.title, parts.join(""));
    },
    render(index = 0) {
      const active = Math.max(0, Math.min(index, items.length - 1));
      if (kind === "chain") return explorerChain(lesson.title, items, active);
      if (kind === "layers")
        return explorerLayers(
          lesson.title,
          items.map((item) => ({ ...item, body: item.body.replace(/\n/g, " · ") })),
          active,
          lesson.diagramCentre ?? "",
        );
      if (kind === "cycle")
        return explorerCycle(lesson.title, items, active, lesson.diagramCentre ?? "");
      if (kind === "spectrum")
        return explorerSpectrum(
          lesson.title,
          items,
          active,
          lesson.diagramAxis ?? ["", ""],
        );
      return explorerCards(
        lesson.title,
        items,
        active,
        items.length === 4 ? 2 : 3,
      );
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
