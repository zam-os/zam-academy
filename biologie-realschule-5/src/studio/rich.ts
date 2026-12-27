// Short learner texts. A term between asterisks is a biological term or a word
// that carries the thought; it is set in bold, so the eye finds it quickly.
import { esc } from "../practice";

export const rich = (text: string): string =>
	esc(text).replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');
/** The same text without marks, as it can be read on the page. */
export const plain = (text: string): string => text.replace(/\*/g, "");
/** A number stays on one line with its unit or its noun: "3 cm", "20 Samen", "5. Tag". */
export const held = (text: string): string =>
	text
		.replace(/(\d) (?=(?:mm|cm|kg|g|€|°C)(?!\p{L}))/gu, "$1\u00a0")
		.replace(/(\d\.?) (?=\p{Lu})/gu, "$1\u00a0");
