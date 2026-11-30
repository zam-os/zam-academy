import { esc } from "./practice";
import type { Lesson } from "./types";

// The package ships no recordings. Listening material is a text that another
// person reads aloud; it stays folded so the first listening happens without it.
export const LISTENING_LESSONS = new Set([
	"d9-hoertext-zusammenfassen",
	"d9-zuhoeren-rueckmeldung",
]);

export function renderMaterial(lesson: Lesson): string {
	const text = `<p class="material">${esc(lesson.material)}</p>`;
	if (LISTENING_LESSONS.has(lesson.id))
		return `<p>Hörauftrag: Bitte eine andere Person, dir den Text einmal in normalem Tempo vorzulesen. Höre zuerst ohne mitzulesen und notiere danach Thema, Kernaussagen und den strittigen Punkt. Lies den Text erst zur Kontrolle.</p><details><summary>Text zum Vorlesen anzeigen</summary>${text}</details>`;
	return text;
}
