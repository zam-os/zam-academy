import type { LabKind } from "./model/types";
import { BWL_LABS } from "./labs-bwl";
import type { Lab, LabEvaluation, LabValues } from "./labs-model";
import { VWL_LABS } from "./labs-vwl";
import { num } from "./wirtschaft";
import { esc } from "./workshop";
import { stepIconSvg } from "./icons";
export type { LabEvaluation, LabValues };

export const LABS: Record<LabKind, Lab> = { ...BWL_LABS, ...VWL_LABS };
export const labDefaults = (kind: LabKind): LabValues =>
  Object.fromEntries(LABS[kind].controls.map((c) => [c.id, c.start]));

export function evaluateLab(kind: LabKind, values: LabValues): LabEvaluation {
  return LABS[kind].evaluate((id) => values[id]);
}
const readout = (value: number, unit: string) => `${num(value)}${unit ? ` ${unit}` : ""}`;

export function labHtml(kind: LabKind, saved: string[] = []): string {
  const lab = LABS[kind];
  return `<section class="panel lab" id="lab-panel">
    <div class="eyebrow">${stepIconSvg("lab")} Labor · Was ändert sich, wenn …?</div>
    <h2>${esc(lab.title)}</h2>
    <p>${esc(lab.description)}</p>
    <div class="lab-goals" id="lab-goals" aria-label="Ziele im Labor">${lab.goals
      .map((g) => `<span class="goal-chip${saved.includes(g.id) ? " is-done" : ""}" data-goal-id="${esc(g.id)}">${saved.includes(g.id) ? "✓" : "○"} ${esc(g.label)}</span>`)
      .join("")}</div>
    <form id="lab-form"><div class="sliders">${lab.controls
      .map(
        (c) =>
          `<label class="slider"><span>${esc(c.label)} <output id="lab-out-${c.id}">${readout(c.start, c.unit)}</output></span><input id="lab-${c.id}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.start}"></label>`,
      )
      .join("")}</div></form>
    <div id="lab-result"></div>
    <p id="lab-message" class="lab-message" aria-live="polite"></p>
    <button type="button" id="lab-reset" class="quiet">Startwerte wiederherstellen</button>
  </section>`;
}

export function bindLab(kind: LabKind, saved: string[], onGoals: (next: string[]) => void) {
  const lab = LABS[kind];
  const form = document.querySelector<HTMLFormElement>("#lab-form");
  const out = document.querySelector<HTMLElement>("#lab-result");
  const message = document.querySelector<HTMLElement>("#lab-message");
  if (!form || !out || !message) return;
  const reached = new Set(saved);
  const input = (id: string) => document.querySelector<HTMLInputElement>(`#lab-${id}`);
  const render = () => {
    const values: LabValues = {};
    for (const c of lab.controls) {
      values[c.id] = Number(input(c.id)?.value ?? c.start);
      const o = document.querySelector(`#lab-out-${c.id}`);
      if (o) o.textContent = readout(values[c.id], c.unit);
    }
    const r = evaluateLab(kind, values);
    out.innerHTML = `<div class="lab-visual">${r.svg}</div><dl class="readouts">${r.rows
      .map(([name, value]) => `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`)
      .join("")}</dl>`;
    message.textContent = r.note;
    const fresh = r.reached.filter((g) => !reached.has(g));
    for (const g of fresh) reached.add(g);
    if (fresh.length) onGoals([...reached]);
    document.querySelectorAll<HTMLElement>("#lab-goals [data-goal-id]").forEach((chip) => {
      const goal = lab.goals.find((g) => g.id === chip.dataset.goalId);
      const done = reached.has(chip.dataset.goalId ?? "");
      chip.classList.toggle("is-done", done);
      if (goal) chip.textContent = `${done ? "✓" : "○"} ${goal.label}`;
    });
  };
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("input", render);
  document.querySelector("#lab-reset")?.addEventListener("click", () => {
    for (const c of lab.controls) {
      const el = input(c.id);
      if (el) el.value = String(c.start);
    }
    render();
  });
  render();
}
