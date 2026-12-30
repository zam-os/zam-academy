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
 * Case, spaces, optional space before units, decimal point/comma, real minus,
 * apostrophe variants and trailing punctuation do not matter when checking
 * short typed answers.
 */
export const normalise = (value: string): string =>
	value
		.normalize("NFKC")
		.replace(/[’‘]/g, "'")
		.replace(/[−–]/g, "-")
		.replace(/(\d)\.(\d)/g, "$1,$2")
		.replace(/×/g, "x")
		.replace(/°\s*c(?=$|[\s.,;!?])/gi, "°c")
		.replace(/(\d)\s*-?\s*fach(?=$|[\s.,;!?])/gi, "$1 fach")
		.replace(
			/(\d)\s*(kwh|km\/h|m\/s|m²|°c|%|kw|kg|ml|cm|mm|min|km|g|l|m|h|s|w|x|grad|liter|meter|kilometer|stunden|minuten|monate|jahre|autos|räder|busse|fahrzeuge|watt)(?=$|[\s.,;!?])/gi,
			"$1 $2",
		)
		.trim()
		.toLocaleLowerCase("de")
		.replace(/\s+/g, " ")
		.replace(/[.!?]+$/, "");

export const canReview = (text: string): boolean => text.trim().length >= 20;
export const canAccept = (text: string, checks: boolean[]): boolean =>
	canReview(text) && checks.length === 3 && checks.every(Boolean);
