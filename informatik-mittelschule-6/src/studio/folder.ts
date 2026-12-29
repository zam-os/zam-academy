// "Dein Werkstatt-Ordner": every finished lesson adds a Werkstattkarte with
// the learner's own lab setting rendered cleanly (no interactive grips).
import { computeReadouts, defaultLabValues } from "../lab/engine";
import type { LabValues, Lesson } from "../model/types";
import { esc } from "../practice";
import { moduleIcon, moduleName, planNumber } from "./modules";
import { labView } from "./scenes/labs";
import type { StudioLesson } from "./types";

/** The model as a static picture: no grips and no interactive button roles. */
export const still = (drawing: string): string =>
  drawing
    .replace(/<g class="grip"[\s\S]*?<\/g>/g, "")
    .replaceAll('role="button" tabindex="0"', "")
    .replace('role="group"', 'role="img"');

export function planPage(
  lesson: Lesson,
  studio: StudioLesson,
  values?: LabValues,
): string {
  const { lab } = lesson;
  const setting = { ...defaultLabValues(lab), ...studio.plan, ...values };
  const drawing = still(
    labView(lab.kind).render(setting, computeReadouts(lab, setting)),
  );
  return `<figure class="plan-page" data-stage="${lesson.module}"><p class="page-number">Karte ${planNumber(lesson.id)}</p><div class="page-art">${drawing}</div><figcaption>${moduleIcon(lesson.id)}<span><b>${esc(moduleName(lesson.id))}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
}
