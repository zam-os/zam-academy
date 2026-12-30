// Year-long European country dossier (LB 1: europa-laenderprojekt) and
// cumulative current-event research worksheet (LB 7: aktuelles-quellen,
// aktuelles-urteil). Textareas always receive their values via .value in
// bindNotebook() so leading newlines are never stripped by the HTML parser.
import type { Lesson, ProjectStep } from "../model/types";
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
	step: ProjectStep;
	min: number;
	date?: boolean;
	url?: boolean;
}

const visibleSteps = (step: ProjectStep): ProjectStep[] =>
	step === "evidence" ? ["question", "evidence"] : [step];

const fieldsOf = (lesson: Lesson): [ProjectField, Field][] => {
	if (!lesson.projectStep) return [];
	const steps = visibleSteps(lesson.projectStep);
	return (Object.entries(PROJECT_FIELDS) as [ProjectField, Field][]).filter(
		([, field]) => steps.includes(field.step),
	);
};

export function notebookStatus(lesson: Lesson, project: GeoProject): string {
	if (!lesson.projectStep) return "";
	const missing = missingProjectFields(project, lesson.projectStep);
	const own = fieldsOf(lesson).filter(([key]) => missing.includes(key));
	if (own.length)
		return `Noch offen oder ungültig: ${own.map(([, field]) => field.label).join("; ")}.`;
	return missing.length
		? "Dieser Abschnitt ist ausgefüllt. In der vorigen Lektion fehlt noch etwas."
		: "✓ Alle Pflichtfelder sind ausgefüllt. Ob der Inhalt stimmt, prüfst du selbst oder mit deiner Klasse.";
}

const control = (key: ProjectField, field: Field, value: string): string => {
	const name = `id="project-${key}" data-project="${key}"`;
	if (field.date)
		return `<input ${name} type="date" min="1900-01-01" max="${localDateString()}" value="${esc(value)}">`;
	if (field.url)
		return `<input ${name} type="url" maxlength="4000" placeholder="https://…" value="${esc(value)}">`;
	return `<textarea ${name} rows="${field.min > 30 ? 4 : 2}" maxlength="4000"></textarea>`;
};

/** Closed at first: keeps the screen focused while preserving the full dossier & worksheet. */
export function notebookHtml(
	lesson: Lesson,
	project: GeoProject,
	privacyNote: string,
): string {
	if (!lesson.projectStep) return "";
	const isCountry = lesson.projectStep === "country";
	const heading = isCountry
		? "Dein Länderporträt für das ganze Schuljahr"
		: lesson.projectStep === "evidence"
			? "Dein Recherchebogen für ein aktuelles Ereignis"
			: "Dein Recherchebogen: Urteil und Präsentation";
	const lead = isCountry
		? "Ergänze dein gewähltes europäisches Land nach jedem Lernbereich. Alle Einträge bleiben nur in diesem Browser."
		: "Beide Nachrichten-Lektionen füllen denselben Bogen. Schreib nur öffentliche Orte auf, keine Namen oder Adressen von Personen.";
	return `<details class="notebook"><summary>${heading}</summary><p>${lead}</p>${privacyNote}${fieldsOf(
		lesson,
	)
		.map(
			([key, field]) =>
				`<label for="project-${key}">${esc(field.label)}${control(key, field, project[key])}</label>`,
		)
		.join("")}<p id="project-status" role="status">${esc(notebookStatus(lesson, project))}</p><p class="small">Die App prüft nur Form, Datum und zwei verschiedene Webadressen. Sie öffnet keine Adresse und bewertet keine Inhalte.</p></details>`;
}

export function bindNotebook(
	root: ParentNode,
	lesson: Lesson,
	project: GeoProject,
	persist: () => void,
): void {
	for (const field of root.querySelectorAll<
		HTMLInputElement | HTMLTextAreaElement
	>("[data-project]")) {
		const key = field.dataset.project as ProjectField;
		if (field.tagName === "TEXTAREA") field.value = project[key] ?? "";
		field.addEventListener("input", () => {
			project[key] = field.value.slice(0, 4000);
			persist();
			const status = root.querySelector("#project-status");
			if (status) status.textContent = notebookStatus(lesson, project);
		});
	}
}
