// The research worksheet of Lernbereich 7. Its three lessons share it: each
// one shows its own part in the last step. The app checks only the form of an
// entry; it opens no address and never judges what the child writes.
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import {
	type GeoProject,
	localDateString,
	missingProjectFields,
	PROJECT_FIELDS,
	type ProjectField,
} from "../project";

interface Field {
	label: string;
	step: string;
	min: number;
	date?: boolean;
	url?: boolean;
}
const fieldsOf = (lesson: Lesson): [ProjectField, Field][] =>
	(Object.entries(PROJECT_FIELDS) as [ProjectField, Field][]).filter(
		([, field]) => field.step === lesson.projectStep,
	);
export function notebookStatus(lesson: Lesson, project: GeoProject): string {
	if (!lesson.projectStep) return "";
	const missing = missingProjectFields(project, lesson.projectStep);
	const own = fieldsOf(lesson).filter(([key]) => missing.includes(key));
	if (own.length)
		return `Noch offen oder ungültig: ${own.map(([, field]) => field.label).join("; ")}.`;
	return missing.length
		? "Dieser Teil ist ausgefüllt. In den Lektionen davor fehlt noch etwas."
		: "✓ Alle Felder sind ausgefüllt. Ob der Inhalt stimmt, prüfst du selbst oder mit deiner Klasse.";
}
const control = (key: ProjectField, field: Field, value: string): string => {
	const name = `id="project-${key}" data-project="${key}"`;
	if (field.date)
		return `<input ${name} type="date" min="1900-01-01" max="${localDateString()}" value="${esc(value)}">`;
	if (field.url)
		return `<input ${name} type="url" maxlength="4000" placeholder="https://…" value="${esc(value)}">`;
	return `<textarea ${name} rows="${field.min > 30 ? 4 : 2}" maxlength="4000">${esc(value)}</textarea>`;
};
/** Closed at first: it belongs to the real research with the class. */
export function notebookHtml(lesson: Lesson, project: GeoProject): string {
	if (!lesson.projectStep) return "";
	return `<details class="notebook"><summary>Dein Recherchebogen für ein echtes Ereignis</summary><p>Alle drei Forscherplatz-Lektionen füllen denselben Bogen. Schreib nur öffentliche Orte auf, keine Namen oder Adressen von Personen.</p>${fieldsOf(
		lesson,
	)
		.map(
			([key, field]) =>
				`<label for="project-${key}">${esc(field.label)}${control(key, field, project[key])}</label>`,
		)
		.join("")}<p id="project-status" role="status">${esc(notebookStatus(lesson, project))}</p><p class="small">Die App prüft nur, ob etwas im Feld steht, ob das Datum möglich ist und ob du zwei verschiedene Webadressen nennst. Sie öffnet keine Adresse.</p></details>`;
}
export function bindNotebook(
	root: ParentNode,
	lesson: Lesson,
	project: GeoProject,
	persist: () => void,
): void {
	for (const field of root.querySelectorAll<HTMLInputElement>("[data-project]"))
		field.addEventListener("input", () => {
			project[field.dataset.project as ProjectField] = field.value.slice(0, 4000);
			persist();
			const status = root.querySelector("#project-status");
			if (status) status.textContent = notebookStatus(lesson, project);
		});
}
