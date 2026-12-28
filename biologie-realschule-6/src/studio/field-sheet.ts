// The field sheet: three lessons about the habitat outside fill one sheet
// together. It is voluntary, and the app checks only whether a field is
// filled and the date is possible; it never rates the words.
import type { ProjectStep } from "../model/types";
import { esc } from "../practice";
import {
	type BioProject,
	localDateString,
	missingProjectFields,
	PROJECT_FIELDS,
	type ProjectField,
} from "../project";

interface Field {
	label: string;
	step: ProjectStep;
	min: number;
	date?: boolean;
}
const FIELDS = Object.entries(PROJECT_FIELDS) as [ProjectField, Field][];
const PART: Record<ProjectStep, string> = {
	question: "Teil 1: Ort, Frage und Datum",
	evidence: "Teil 2: Bedingungen und Beobachtungen",
	judgment: "Teil 3: Urteil und Vortrag",
};

export function sheetStatus(project: BioProject, step: ProjectStep): string {
	const missing = missingProjectFields(project, step).map(
		(key) => PROJECT_FIELDS[key] as Field,
	);
	const own = missing.filter((field) => field.step === step).length;
	const before = missing.length - own;
	if (own)
		return `Noch ${own === 1 ? "ein Feld" : `${own} Felder`} in diesem Teil: leer, sehr kurz oder ohne gültiges Datum.`;
	return before
		? "✓ Dieser Teil ist ausgefüllt. In den Teilen davor ist noch etwas offen."
		: "✓ Bis hierher ist alles ausgefüllt. Prüfe deine Beobachtungen selbst oder im Unterricht.";
}
export function sheetHtml(project: BioProject, step: ProjectStep): string {
	const fields = FIELDS.filter(([, field]) => field.step === step)
		.map(
			([key, field]) =>
				`<label class="project-field" for="project-${key}"><span>${esc(field.label)}</span>${
					field.date
						? `<input id="project-${key}" data-project="${key}" type="date" min="1900-01-01" max="${localDateString()}" value="${esc(project[key])}">`
						: `<textarea id="project-${key}" data-project="${key}" rows="3" maxlength="4000">${esc(project[key])}</textarea>`
				}</label>`,
		)
		.join("");
	return `<h2>Dein Feldbogen</h2><p class="lead">${PART[step]}. Drei Lektionen füllen denselben Bogen. Nimm einen *öffentlichen* Ort, keine Privatadresse. Daten aus dem Unterricht zählen auch.</p>${fields}<p class="missing" id="project-status" role="status">${sheetStatus(project, step)}</p>`.replace(
		/\*([^*]+)\*/,
		'<b class="term">$1</b>',
	);
}
