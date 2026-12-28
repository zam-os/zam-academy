import type { Short } from "./studio/types";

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
		.replace(/(\d),(\d)/g, "$1.$2")
		.replace(/^£\s+/, "£")
		.replace(/(\d)\s*([ap])\.?m\.?$/, "$1 $2m")
		.replace(/[.!?]+$/, "")
		.replace(/[‑‐]/g, "-")
		.replace(/\bcannot\b|\bcan not\b/g, "can't")
		.replace(/\bdoes not\b/g, "doesn't")
		.replace(/\bneed not\b/g, "needn't")
		.replace(/\bmust not\b/g, "mustn't")
		.replace(/\bfavourite/g, "favorite")
		.replace(/\bcolour/g, "color")
		.replace(/\bcentre\b/g, "center")
		.replace(/\bpractise\b/g, "practice")
		.replace(/\btravelling\b/g, "traveling")
		.replace(/\borganise/g, "organize")
		.replace(/\bdo not\b/g, "don't")
		.replace(/\bwill not\b/g, "won't")
		.replace(/\b(did|were|was|have|has|is|are) not\b/g, "$1n't");

export function accepts(task: Short, input: string): boolean {
	const text = normalise(input);
	if (task.shortFormOnly && !/['’‘]/.test(input.normalize("NFKC")))
		return false;
	return task.answers.some((a) => {
		const target = normalise(a.replace(/^~/, ""));
		// Interpret a dot as a clock separator only when a time is expected.
		return (
			target === text ||
			(/^\d{1,2}:\d\d$/.test(target) &&
				text.replace(/^(\d{1,2})\.(\d\d)(?: uhr)?$/, "$1:$2") === target)
		);
	});
}
export function checkPractice(practice: Short[], answers: string[]): boolean[] {
	if (answers.length !== practice.length) return practice.map(() => false);
	return practice.map(
		(item, index) =>
			typeof answers[index] === "string" && accepts(item, answers[index]),
	);
}

export const canReview = (text: string): boolean => text.trim().length >= 20;
export const canAccept = (text: string, checks: boolean[]): boolean =>
	canReview(text) && checks.length === 3 && checks.every(Boolean);
