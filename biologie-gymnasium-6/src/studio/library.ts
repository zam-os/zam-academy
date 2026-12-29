import "./library.css";
import type { Lesson } from "../model/types";
import { freshLab, mountLab, renderLab, type LabState } from "../labs";
import { renderFigure } from "../figures";
import { rich } from "./rich";
import { fmtDe } from "../labs/core";

const labs = new Map<string, LabState>();
export function clearLabs() {
	labs.clear();
}

export function library(l: Lesson, read: boolean) {
	const lab = l.lab
		? `<details class="story model"><summary>Im Labor weiterforschen</summary><div class="model-body"></div></details>`
		: "";
	return (
		lab +
		(read
			? `<details class="story full"><summary>Alles noch einmal lesen</summary><p class="small">${rich(l.period)}</p>${l.review ? `<p>${rich(l.review)}</p>` : ""}<p><b>${rich(l.intro)}</b></p>${l.paragraphs.map((p) => `<p>${rich(p)}</p>`).join("")}</details>
 <details class="story plates"><summary>Zeichnungen im Feldbuch</summary><p>Große Bilder kannst du seitlich verschieben. Mit der Tastatur nutzt du die Pfeiltasten im Bild.</p>${l.figures.map(renderFigure).join("")}</details>`
			: "")
	);
}
export function bindLibrary(root: HTMLElement, lesson: Lesson) {
	const details = root.querySelector<HTMLDetailsElement>("details.model");
	const kind = lesson.lab;
	if (!kind || !details) return;
	details.addEventListener("toggle", () => {
		const host = details.querySelector<HTMLElement>(".model-body");
		if (!host || host.childElementCount || !details.open) return;
		const state = labs.get(kind) ?? freshLab(kind);
		labs.set(kind, state);
		host.innerHTML = renderLab(kind, state);
		mountLab(host, kind, state);
	});
}
export function table(l: Lesson) {
	const data = l.workshop.dataTable;
	if (!data) return "";
	return `<table class="field-data"><caption>${rich(data.title)} · ${rich(data.note)}</caption><tbody>${data.rows.map((r) => `<tr><th scope="row">${rich(r.label)}</th><td>${fmtDe(r.value)}</td></tr>`).join("")}</tbody></table>`;
}
