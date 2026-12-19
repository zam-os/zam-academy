import { fmt } from "../exercises/format";
import type { Lesson, ModelKind } from "../model/types";
import {
  applyScenario,
  initialModelState,
  MODEL_SCENARIOS,
  type ModelState,
  modelReady,
  modelValues,
  PARAMS,
} from "../models";
import { esc } from "../workshop";
import * as bw from "./bw";
import * as dy from "./dy";
import * as en from "./en";
import * as ex from "./ex";
import { renderFigure } from "./figures";
import * as kb from "./kb";

export { applyScenario, initialModelState, type ModelState };

/** Readouts and the note of every model; one Etappe file contributes its own. */
const BODIES = {
  ...bw.bodies,
  ...dy.bodies,
  ...en.bodies,
  ...kb.bodies,
  ...ex.bodies,
} as Record<ModelKind, (v: Record<string, number>) => string>;

/** Figure and readouts: the part of the lab that follows the sliders while they move. */
export function renderModelOutput(
  kind: ModelKind,
  v: Record<string, number>,
  playing = false,
): string {
  return `<div class="model-output">${renderFigure(kind, v, playing)}${BODIES[kind](v)}</div>`;
}
/** The value of a slider the way its label shows it. */
export const controlValue = (kind: ModelKind, key: string, value: number) => {
  const param = PARAMS[kind].find((p) => p.key === key);
  return `${fmt(value)}${param?.unit ? ` ${param.unit}` : ""}`;
};
export function renderModel(
  lesson: Lesson,
  seen: string[],
  state: ModelState,
  playing = false,
): string {
  const kind = lesson.model!,
    v = modelValues(kind, state);
  return `<section class="panel exploration"><div class="panel-heading"><span class="eyebrow">MODELLLABOR</span><span class="done-mark">${modelReady(kind, seen) ? "✓ Vergleiche geöffnet" : `${seen.length} / ${MODEL_SCENARIOS[kind].length} Vergleiche geöffnet`}</span></div><h2>Verändern, vergleichen, erklären</h2><p>Öffne die Vergleichssituationen. Verändere danach eine Größe und begründe die Wirkung. Geöffnete Vergleiche sind noch kein Verständnisnachweis.</p><div class="scenario-buttons">${MODEL_SCENARIOS[kind].map((s) => `<button type="button" class="button secondary${seen.includes(s.id) ? " seen" : ""}" data-scenario="${s.id}" aria-pressed="${state.selected === s.id}">${seen.includes(s.id) ? "✓ " : ""}${esc(s.label)}</button>`).join("")}</div><div class="model-controls">${PARAMS[kind]
    .map((p) =>
      p.options
        ? `<fieldset class="control"><legend>${esc(p.label)}</legend><div class="segmented">${p.options.map((option, i) => `<button type="button" data-model-choice="${p.key}" data-value="${p.min + i * p.step}" aria-pressed="${v[p.key] === p.min + i * p.step}">${esc(option)}</button>`).join("")}</div></fieldset>`
        : `<label class="control"><span class="control-head"><span>${esc(p.label)}</span><output data-value-for="${p.key}">${esc(controlValue(kind, p.key, v[p.key]))}</output></span><input type="range" data-model-range="${p.key}" min="${p.min}" max="${p.max}" step="${p.step}" value="${v[p.key]}"></label>`,
    )
    .join("")}</div>${renderModelOutput(kind, v, playing)}</section>`;
}
