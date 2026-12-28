import type { Lesson } from "./types";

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

export const normalise = (value: string): string =>
	value
		.normalize("NFKC")
		.replace(/[’‘]/g, "'")
		.trim()
		.toLocaleLowerCase("en")
		.replace(/\s+/g, " ")
		.replace(/[.!?]+$/, "")
		.replace(/\bcolour/g, "color")
		.replace(/\bcentre\b/g, "center")
		.replace(/\bpractise\b/g, "practice")
		.replace(/\btravelling\b/g, "traveling")
		.replace(/\borganise/g, "organize")
		.replace(/\bdo not\b/g, "don't")
		.replace(/\bwill not\b/g, "won't")
		.replace(/\b(did|were|was|have|has|is|are) not\b/g, "$1n't");

export function checkPractice(
	practice: Lesson["practice"],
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
