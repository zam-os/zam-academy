import { modelIllustration } from "../figures/models";
import type { LessonModel, ModelState } from "../model/types";
import { esc } from "../workshop";

export interface Exploration {
  selected: number;
  visited: Set<number>;
}

export function startExploration(): Exploration {
  return { selected: 0, visited: new Set() };
}

export function selectCase(model: LessonModel, exploration: Exploration, index: number) {
  if (!model.states[index]) return;
  exploration.selected = index;
  if (index > 0) exploration.visited.add(index);
}

function plot(model: LessonModel, state: ModelState): string {
  if (state.bars) {
    // All comparable cases use the same zero baseline and scale.
    const max = Math.max(1, ...model.states.flatMap((entry) => entry.bars?.map((bar) => bar.value) ?? []));
    return `<ul class="model-bars" aria-label="Balkendiagramm">${state.bars.map(({ label, value }) =>
      `<li><span>${esc(label)}</span><span class="model-bar-track" aria-hidden="true"><span style="--bar-width:${(value / max) * 100}%"></span></span><strong>${value.toLocaleString("de-DE")}</strong></li>`,
    ).join("")}</ul>`;
  }
  if (state.cross && state.nodes) {
    const { rows, columns } = state.cross;
    // Cells are supplied in row order, matching the labelled gametes.
    return `<table class="model-cross"><caption>Kreuzungsquadrat</caption><thead><tr><td></td>${columns.map((label) => `<th scope="col">${esc(label)}</th>`).join("")}</tr></thead><tbody>${rows.map((label, index) =>
      `<tr><th scope="row">${esc(label)}</th><td>${esc(state.nodes[index * 2])}</td><td>${esc(state.nodes[index * 2 + 1])}</td></tr>`,
    ).join("")}</tbody></table>`;
  }
  return `<ol class="model-nodes" aria-label="Schematische Darstellung">${state.nodes.map(
    (node) => `<li>${esc(node)}</li>`,
  ).join("")}</ol>`;
}

function diagram(model: LessonModel, index: number): string {
  return `${modelIllustration(model.illustration, index)}${plot(model, model.states[index])}`;
}

function goals(model: LessonModel, exploration: Exploration): string {
  return model.states.slice(1).map(({ label }, index) => {
    const met = exploration.visited.has(index + 1);
    return `<li class="${met ? "met" : ""}">${met ? "✓" : "○"} ${esc(label)} erkunden</li>`;
  }).join("");
}

export function renderLab(model: LessonModel, exploration: Exploration): string {
  const state = model.states[exploration.selected];
  return `<section class="lab" data-lab aria-labelledby="model-title">
    <div class="panel-heading"><span class="eyebrow">Interaktives Modell</span><span class="done-mark" data-lab-count>${exploration.visited.size} / 3 erkundet</span></div>
    <h2 id="model-title">${esc(model.title)}</h2><p class="lab-prompt">${esc(model.prompt)}</p>
    <div class="chip-row model-controls" role="group" aria-label="Modellansicht">${model.states.map((entry, index) =>
      `<button class="chip" type="button" data-lab-case="${index}" aria-pressed="${index === exploration.selected}">${esc(entry.label)}</button>`,
    ).join("")}</div>
    <div class="lab-stage" data-lab-stage>${diagram(model, exploration.selected)}</div>
    <p class="lab-readout" data-lab-readout role="status">${esc(state.readout)}</p>
    <ul class="lab-goals" aria-label="Erkundungsziele" data-lab-goals>${goals(model, exploration)}</ul>
  </section>`;
}

export function mountLab(host: HTMLElement, model: LessonModel, exploration: Exploration) {
  const buttons = host.querySelectorAll<HTMLButtonElement>("[data-lab-case]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      selectCase(model, exploration, Number(button.dataset.labCase));
      const state = model.states[exploration.selected];
      for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
      host.querySelector("[data-lab-stage]")!.innerHTML = diagram(model, exploration.selected);
      host.querySelector("[data-lab-readout]")!.textContent = state.readout;
      host.querySelector("[data-lab-goals]")!.innerHTML = goals(model, exploration);
      host.querySelector("[data-lab-count]")!.textContent = `${exploration.visited.size} / 3 erkundet`;
    });
  }
}
