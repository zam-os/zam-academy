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
 * apostrophe variants, common German unit phrasing (e.g. "l/m²", "Liter pro m²",
 * "Liter pro Quadratmeter", "Litern") and trailing punctuation do not matter
 * when checking short typed answers.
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
			/\b(?:litern?|l)\s*(?:\/|pro)\s*(?:m2|quadratmeter(?:n)?)\b/gi,
			"l/m2",
		)
		.replace(/\b(?:fahrzeuge)\s*(?:\/|pro)\s*(?:h|stunde)\b/gi, "fahrzeuge/h")
		.replace(/\blitern\b/gi, "liter")
		.replace(
			/(\d)\s*(kwh|km\/h|m\/s|l\/m2|m2|°c|%|kw|kg|ml|cm|mm|min|km|g|l|m|h|s|w|x|grad|liter|meter|kilometer|stunden|minuten|monate|jahre|autos|räder|busse|fahrzeuge\/h|fahrzeuge|watt)(?=$|[\s.,;!?])/gi,
			"$1 $2",
		)
		.trim()
		.toLocaleLowerCase("de")
		.replace(/\s+/g, " ")
		.replace(/[.!?]+$/, "");

export const canReview = (text: string): boolean => text.trim().length >= 20;
export const canAccept = (text: string, checks: boolean[]): boolean =>
	canReview(text) && checks.length === 3 && checks.every(Boolean);
