import type { Practice } from "./types";

export const esc = (value: string): string =>
	value.replace(
		/[&<>"']/g,
		(character) =>
			({
				"&": "&amp;",
				"<": "&lt;",
				">": "&gt;",
				'"': "&quot;",
				"'": "&#39;",
			})[character] ?? character,
	);

/**
 * Normalise learner answers so Latin macrons/breves (e.g. amīcus / amicus)
 * are accepted while German umlauts (ä, ö, ü) remain distinct.
 */
export const normalise = (value: string): string =>
	value
		.normalize("NFD")
		.replace(/[\u0304\u0306]/g, "")
		.normalize("NFC")
		.replace(/[’‘]/g, "'")
		.trim()
		.toLocaleLowerCase("de")
		.replace(/\s+/g, " ")
		.replace(/[.!?]+$/, "");

export function checkPractice(
	practice: Practice[],
	answers: string[],
): boolean[] {
	if (answers.length !== practice.length) return practice.map(() => false);
	return practice.map(
		(item, index) =>
			typeof answers[index] === "string" &&
			item.answers.some(
				(answer) => normalise(answer) === normalise(answers[index]),
			),
	);
}

export const canReview = (text: string): boolean => text.trim().length >= 20;
export const canAccept = (text: string, checks: boolean[]): boolean =>
	canReview(text) && checks.length === 3 && checks.every(Boolean);
