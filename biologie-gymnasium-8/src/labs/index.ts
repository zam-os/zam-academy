/**
 * Registry and DOM wiring of the interactive models. Each lesson names at
 * most one lab (`lesson.lab`); main.ts keeps one state per lesson so a learner
 * can leave a lesson and come back to the same setting.
 */
import { esc } from "../workshop";
import { applyControl, type LabControl, type LabDef, type LabState } from "./core";
import { charts, key, sound, trial } from "./methods";
import {
  exchange,
  glucose,
  hormone,
  methods,
  optics,
  phases,
  signal,
  tension,
  vision,
} from "./human";
import { conditioning, decoy, floodplain, loop, materials, succession } from "./environment";

export type { LabState } from "./core";

export const LABS = {
  versuch: trial,
  schluessel: key,
  diagramm: charts,
  reiz: signal,
  auge: optics,
  sehen: vision,
  ohr: sound,
  rezeptor: hormone,
  zucker: glucose,
  stress: tension,
  zyklus: phases,
  plazenta: exchange,
  vergleich: methods,
  attrappe: decoy,
  lernen: conditioning,
  sucht: loop,
  sukzession: succession,
  aue: floodplain,
  stoffe: materials,
} satisfies Record<string, LabDef>;

export type LabKind = keyof typeof LABS;

export const freshLab = (kind: LabKind): LabState => LABS[kind].init();

function renderControl(control: LabControl, state: LabState): string {
  if (control.type === "range") {
    const value = Number(state[control.key]);
    return `<label class="lab-range"><span data-lab-label="${control.key}">${esc(control.label)}: <strong>${esc(control.format(value))}</strong></span><input type="range" data-lab-range="${control.key}" min="${control.min}" max="${control.max}" step="${control.step}" value="${value}" aria-valuetext="${esc(control.format(value))}"></label>`;
  }
  return `<div class="lab-choice" role="group" aria-label="${esc(control.label)}"><span class="small">${esc(control.label)}</span><div class="chip-row">${control.options
    .map(
      (option) =>
        `<button type="button" class="chip" data-lab-set="${control.key}" data-lab-value="${esc(option.value)}" aria-pressed="${state[control.key] === option.value}">${esc(option.label)}</button>`,
    )
    .join("")}</div></div>`;
}

/**
 * Goals stay reached once reached: an arm can't be bent and stretched at the
 * same time, but a learner who did both has explored both. The reached
 * indices live in the lab state under "__reached".
 */
export function trackedGoals(def: LabDef, state: LabState) {
  const reached = new Set(
    String(state.__reached ?? "")
      .split(",")
      .filter(Boolean),
  );
  const goals = def.goals(state).map((goal, i) => {
    if (goal.met) reached.add(String(i));
    return { ...goal, met: goal.met || reached.has(String(i)) };
  });
  state.__reached = [...reached].sort().join(",");
  return goals;
}

function renderGoals(def: LabDef, state: LabState): string {
  return trackedGoals(def, state)
    .map(
      (goal) =>
        `<li class="${goal.met ? "met" : ""}">${goal.met ? "✓" : "○"} ${esc(goal.text)}</li>`,
    )
    .join("");
}

function counter(def: LabDef, state: LabState): string {
  const goals = trackedGoals(def, state);
  return `${goals.filter((goal) => goal.met).length} / ${goals.length} Erkundungsziele`;
}

export function renderLab(kind: LabKind, state: LabState): string {
  const def = LABS[kind];
  return `<section class="lab" data-lab="${kind}" aria-label="Interaktives Modell: ${esc(def.title)}">
    <div class="panel-heading"><span class="eyebrow">Interaktives Modell</span><span class="done-mark" data-lab-count>${counter(def, state)}</span></div>
    <h2>${esc(def.title)}</h2><p class="lab-prompt">${esc(def.prompt)}</p>
    <div class="lab-stage" data-lab-stage>${def.draw(state)}</div>
    <p class="lab-readout" data-lab-readout role="status">${esc(def.readout(state))}</p>
    <div class="lab-controls" data-lab-controls>${def
      .controls(state)
      .map((control) => renderControl(control, state))
      .join("")}</div>
    <ul class="lab-goals" data-lab-goals>${renderGoals(def, state)}</ul>
  </section>`;
}

export function mountLab(host: HTMLElement, kind: LabKind, state: LabState): void {
  const def = LABS[kind];
  const controls = def.controls(state);
  const choices = host.querySelectorAll<HTMLButtonElement>("[data-lab-set]");
  const ranges = host.querySelectorAll<HTMLInputElement>("[data-lab-range]");
  const refresh = () => {
    host.querySelector("[data-lab-stage]")!.innerHTML = def.draw(state);
    host.querySelector("[data-lab-readout]")!.textContent = def.readout(state);
    host.querySelector("[data-lab-goals]")!.innerHTML = renderGoals(def, state);
    host.querySelector("[data-lab-count]")!.textContent = counter(def, state);
    for (const button of choices) {
      button.setAttribute(
        "aria-pressed",
        String(state[button.dataset.labSet!] === button.dataset.labValue),
      );
    }
    for (const control of controls) {
      if (control.type !== "range") continue;
      const formatted = control.format(Number(state[control.key]));
      host.querySelector(`[data-lab-label="${control.key}"] strong`)!.textContent = formatted;
      host
        .querySelector(`[data-lab-range="${control.key}"]`)!
        .setAttribute("aria-valuetext", formatted);
    }
  };
  for (const input of ranges) {
    input.addEventListener("input", () => {
      applyControl(state, input.dataset.labRange!, Number(input.value));
      refresh();
    });
  }
  for (const button of choices) {
    button.addEventListener("click", () => {
      applyControl(state, button.dataset.labSet!, button.dataset.labValue!);
      refresh();
    });
  }
}
