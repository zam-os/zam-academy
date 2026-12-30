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
 * Case, spaces, decimal point/comma, real minus, apostrophe variants and
 * trailing punctuation do not matter when checking short typed answers.
 */
export const normalise = (value: string): string =>
	value
		.normalize("NFKC")
		.replace(/[’‘]/g, "'")
		.replace(/[−–]/g, "-")
		.replace(/(\d)\.(\d)/g, "$1,$2")
		.replace(/(\d)\s+(%|°c|kg|g|ml|l|cm|m|m²|km\/h|m\/s|min|s|n|j|nm)\b/gi, "$1 $2")
		.trim()
		.toLocaleLowerCase("de")
		.replace(/\s+/g, " ")
		.replace(/[.!?]+$/, "");

export const canReview = (text: string): boolean => text.trim().length >= 20;
export const canAccept = (text: string, checks: boolean[]): boolean =>
	canReview(text) && checks.length === 3 && checks.every(Boolean);
