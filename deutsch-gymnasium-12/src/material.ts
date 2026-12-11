import { esc } from "./practice";
import type { Lesson } from "./types";

// The package ships no recordings. Listening material is a text that another
// person reads aloud; it stays folded so the first listening happens without it.
export const LISTENING_LESSONS = new Set([
	"d12-zuhoeren-diskurs",
	"d12-hoertext-vertiefen",
]);

// Each listening lesson gets directions that match its own task: the discourse
// lesson is heard once, the literary poem in several focused passes, and the
// pragmatic commentary once for claim, intention and the contested point.
const LISTENING_DIRECTIONS: Record<string, string> = {
	"d12-zuhoeren-diskurs":
		"Hörauftrag: Bitte eine andere Person, dir den Text einmal in normalem Tempo vorzulesen. Höre zuerst ohne mitzulesen und notiere danach Aussage, Intention und Argumentation sowie den strittigen Punkt. Lies den Text erst zur Kontrolle.",
	"d12-hoertext-vertiefen":
		"Hörauftrag: Höre Text A (Gedicht) dreimal mit wechselndem Fokus – zuerst Thema und Grundstimmung, dann Bilder und Klang, dann den Aufbau. Höre Text B (Kommentar) einmal in normalem Tempo und notiere Kernaussage, Intention und den strittigen Punkt. Lies die Texte erst zur Kontrolle.",
};

export function renderMaterial(lesson: Lesson): string {
	const text = `<p class="material">${esc(lesson.material)}</p>`;
	if (LISTENING_LESSONS.has(lesson.id))
		return `<p>${esc(LISTENING_DIRECTIONS[lesson.id] ?? LISTENING_DIRECTIONS["d12-zuhoeren-diskurs"])}</p><details><summary>Text zum Vorlesen anzeigen</summary>${text}</details>`;
	return text;
}
