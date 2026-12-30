// "Dein Stadtatlas": every finished lesson adds a page. It shows the child's
// own setting of the model as a drawing, and the building that grew from it.
import { computeReadouts, defaultLabValues } from "../lab/engine";
import { labView } from "../lab/visuals";
import type { LabValues, Lesson } from "../model/types";
import { esc } from "../practice";
import { buildingIcon, buildingName, planNumber } from "./buildings";
import type { StudioLesson } from "./types";

/** The model as a picture to look at: nothing to drag in it. */
export const still = (drawing: string): string =>
	drawing
		.replace(/<g class="lab-handle[^"]*"[\s\S]*?<\/g>/g, "")
		.replace('role="group"', 'role="img"');

/** `values` is what the child has built; without it the lesson's own plan. */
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
	return `<figure class="plan-page" data-stage="${lesson.stageId.replace("stage-", "")}"><p class="page-number">Plan ${planNumber(lesson.id)}</p><button type="button" class="page-art" data-plan="${esc(lesson.id)}" aria-haspopup="dialog" aria-label="${esc(buildingName(lesson.id))} vergrößern">${drawing}<span class="zoom-label">Plan vergrößern</span></button><figcaption>${buildingIcon(lesson.id)}<span><b>${esc(buildingName(lesson.id))}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
}
