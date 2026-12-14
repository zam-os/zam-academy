import type { Lesson, Practice } from "./types";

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

/** Normalise Latin & German short answers while keeping umlauts intact. */
export const normalise = (value: string): string =>
	value
		.normalize("NFKD")
		.replace(/[\u0304\u0306]/g, "")
		.normalize("NFC")
		.replace(/[’‘]/g, "'")
		.trim()
		.toLocaleLowerCase("de")
		.replace(/ß/g, "ss")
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

/** Keep each answer order stable when a learner reopens the exercise. */
export function orderOptions(options: readonly string[], key: string): string[] {
	let seed = 2166136261;
	for (const character of key)
		seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
	const offset = seed % options.length;
	return [...options.slice(offset), ...options.slice(0, offset)];
}

export function quizOptions(lesson: Lesson): string[] {
	return orderOptions([lesson.quiz.answer, ...lesson.quiz.wrong], lesson.id);
}

/** Keep a wrong attempt useful without exposing the prepared solution. */
export function quizFeedback(lesson: Lesson, selected: string): string {
	return selected === lesson.quiz.answer
		? `Richtig. ${lesson.quiz.explanation}`
		: lesson.quiz.hint;
}

/** A solved field may show its explanation; unfinished fields retain the task. */
export function practiceFeedback(item: Practice, correct: boolean): string {
	return correct ? item.feedback : item.hint;
}

export const canReview = (text: string): boolean => text.trim().length >= 20;
export const canAccept = (text: string, checks: boolean[]): boolean =>
	canReview(text) && checks.length === 3 && checks.every(Boolean);
