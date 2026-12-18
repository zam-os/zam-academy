import { stagesFor } from "../curriculum";
import { esc } from "../exercises/format";
import type { Path } from "../model/types";

const YEAR = 56;
const key = (path: Path) => `informatik_bos13_modules_${path}`;

export function yearPlan(path: Path, choices: readonly string[]) {
  const stages = stagesFor(path).filter((stage) => !stage.optional || choices.includes(stage.id));
  const hours = stages.reduce((total, stage) => total + stage.hours, 0);
  return { stages, hours, remaining: YEAR - hours };
}

export function readModules(path: Path): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(key(path)) ?? "[]");
    return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function saveModules(path: Path, choices: string[]): void {
  try {
    localStorage.setItem(key(path), JSON.stringify(choices));
  } catch {
    // The in-memory plan remains usable when storage is disabled.
  }
}

export function modulePicker(path: Path, choices: string[]): string {
  return `<section class="year-plan" aria-labelledby="year-title">
    <h3 id="year-title">Mein Schuljahr</h3>
    <div id="year-summary" aria-live="polite">${planSummary(path, choices)}</div>
    <details>
      <summary>Module meiner Schule auswählen</summary>
      <p>Übernimm die Auswahl aus deinem Kurs. Lass Wahlmodule aus, die du schon in der 12. Klasse belegt hast. Darunter findest du weiterhin alle Lektionen.</p>
      <div class="module-options">
        ${stagesFor(path).map((stage) => `
          <label data-lb="${stage.module}">
            <input type="checkbox" value="${stage.id}"
              ${!stage.optional ? "checked disabled" : choices.includes(stage.id) ? "checked" : ""}>
            <span>${stage.module} · ${esc(stage.title)}${stage.optional ? "" : " (Pflicht)"}</span>
            <strong>${stage.hours} Std.</strong>
          </label>`).join("")}
      </div>
    </details>
  </section>`;
}

export function planSummary(path: Path, choices: string[]): string {
  const { stages, hours, remaining } = yearPlan(path, choices);
  const status = remaining === 0 ? "vollständig" :
    remaining > 0 ? `noch ${remaining} Std. offen` : `${-remaining} Std. zu viel`;
  return `<p><strong>${hours} von ${YEAR} Unterrichtsstunden</strong> · ${status}</p>
    <div class="year-bar" aria-hidden="true">
      ${stages.map((s) => `<span data-lb="${s.module}" style="flex:${s.hours}">${s.module}</span>`).join("")}
      ${remaining > 0 ? `<i style="flex:${remaining}"></i>` : ""}
    </div>
    <div class="module-links">
      ${stages.map((s) => `<button type="button" class="btn btn-ghost btn-sm" data-lb="${s.module}" data-go="${s.id}">${s.module} · ${esc(s.title)} · ${s.hours} Std.</button>`).join("")}
    </div>`;
}
