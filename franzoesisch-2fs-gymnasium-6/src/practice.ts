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
 * Case, extra spaces, straight vs typographic apostrophes, optional spaces
 * before ! ? ; :, and trailing punctuation do not matter. French accents
 * remain significant (a ≠ à, ou ≠ où), matching Grade 5.
 */
export const normalise = (value: string): string =>
	value
		.normalize("NFKC")
		.replace(/[’‘]/g, "'")
		.replace(/\s*([!?;:])/g, "$1")
		.trim()
		.toLocaleLowerCase("fr")
		.replace(/\s+/g, " ")
		.replace(/[.!?]+$/, "")
		.trim();

export const canReview = (text: string): boolean => text.trim().length >= 20;
export const canAccept = (text: string, checks: boolean[]): boolean =>
	canReview(text) && checks.length === 3 && checks.every(Boolean);
