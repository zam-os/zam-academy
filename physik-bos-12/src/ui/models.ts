import * as bw from "./bw";
import * as dy from "./dy";
import * as en from "./en";
import * as kb from "./kb";
import { fmt } from "../exercises/format";
import type { Lesson, ModelKind } from "../model/types";
import {
  applyScenario,
  initialModelState,
  scenariosFor,
  type ModelState,
  modelReady,
  modelValues,
  PARAMS,
} from "../models";
import { esc } from "../workshop";
import { LABS } from "../models/labs";
import { renderReadouts } from "./lab";
import { renderFigure } from "./figures";

export { applyScenario, initialModelState, type ModelState };

/** Readouts and the note of every model; one Etappe file contributes its own. */

const bodies = {
  ...bw.bodies,
  ...dy.bodies,
  ...en.bodies,
  ...kb.bodies,
} as Record<ModelKind, (v: Record<string, number>) => string>;

/** Figure and readouts: the part of the lab that follows the sliders while they move. */
export function renderModelOutput(
  kind: ModelKind,
  v: Record<string, number>,
  playing = false,
  mode?: Lesson["modelMode"],
): string {
  if (mode === "qualitative") {
    const observation =
      v.alpha === 0
        ? "Die senkrechten Pfeile sind gleich lang. Die Zugkraft beschleunigt die Kiste nach rechts."
        : "Das Seil zieht auch nach oben. Der Pfeil der Normalkraft ist deshalb kürzer als der Gewichtspfeil. Die Kiste beschleunigt nach rechts.";
    return `<div class="model-output">${renderFigure(kind, v, playing)}<p>${observation}</p></div>`;
  }
  return `<div class="model-output">${renderFigure(kind, v, playing)}${bodies[kind]?.(v) ?? renderReadouts(kind, v)}</div>`;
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
  const scenarios = scenariosFor(kind, lesson.modelMode);
  const opened = scenarios.filter((s) => seen.includes(s.id)).length;
  const question =
    lesson.modelMode === "qualitative"
      ? "Vergleiche die Kraftpfeile bei waagrechtem und schrägem Zug auf reibungsfreiem Boden. Welcher Pfeil wird kürzer, wenn du den Zugwinkel vergrößerst?"
      : LABS[kind]?.question;
  return `<section class="panel exploration"><div class="panel-heading"><span class="eyebrow">MODELLLABOR</span><span class="done-mark">${modelReady(kind, seen, lesson.modelMode) ? "✓ Vergleiche geöffnet" : `${opened} / ${scenarios.length} Vergleiche geöffnet`}</span></div><h2>Verändern, vergleichen, erklären</h2><p>${esc(question ?? "Öffne die Vergleiche. Verändere dann eine Größe und erkläre, was sich in der Zeichnung und an den Messwerten ändert.")}</p><div class="scenario-buttons">${scenarios.map((s) => `<button type="button" class="button secondary${seen.includes(s.id) ? " seen" : ""}" data-scenario="${s.id}" aria-pressed="${state.selected === s.id}">${seen.includes(s.id) ? "✓ " : ""}${esc(s.label)}</button>`).join("")}</div><div class="model-controls">${PARAMS[
    kind
  ]
    .filter((p) => lesson.modelMode !== "linear" || p.key !== "bahn")
    .map((p) =>
      p.options
        ? `<fieldset class="control"><legend>${esc(p.label)}</legend><div class="segmented">${p.options.map((option, i) => `<button type="button" data-model-choice="${p.key}" data-value="${p.min + i * p.step}" aria-pressed="${v[p.key] === p.min + i * p.step}">${esc(option)}</button>`).join("")}</div></fieldset>`
        : `<label class="control"><span class="control-head"><span>${esc(p.label)}</span><output data-value-for="${p.key}">${esc(controlValue(kind, p.key, v[p.key]))}</output></span><input type="range" data-model-range="${p.key}" min="${p.min}" max="${p.max}" step="${p.step}" value="${v[p.key]}"></label>`,
    )
    .join(
      "",
    )}</div>${renderModelOutput(kind, v, playing, lesson.modelMode)}</section>`;
}
