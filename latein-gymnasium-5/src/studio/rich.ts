// Mixed German and Latin texts. Latin words get their own language mark,
// so a screen reader pronounces them properly and the eye finds them quickly.
import { esc } from "../practice";

/** An ending such as "-ne" must not lose its hyphen at the end of a line. */
const whole = (html: string): string =>
	html.replace(
		/(^|[\s(/|>])(-\p{L}+(?:-\p{L}+)*-?)/gu,
		'$1<span class="whole">$2</span>',
	);
/** German text with Latin words between asterisks. */
export const rich = (text: string): string =>
	whole(
		/^\*[^*]+\*$/.test(text)
			? `<span lang="la">${esc(text.slice(1, -1))}</span>`
			: esc(text).replace(/\*([^*]+)\*/g, '<b class="la" lang="la">$1</b>'),
	);
/** Praise with the reason; some reasons already open with "Richtig:". */
export const praise = (explain: string): string =>
	explain.startsWith("Richtig: ") ? explain : `Richtig! ${explain}`;
/** The same text without marks, as it can be read on the page. */
export const plain = (text: string): string => text.replace(/\*/g, "");

/** A card, chip, option or segment: Latin unless it starts with a tilde. */
export const isGerman = (text: string): boolean => text.startsWith("~");
export const bare = (text: string): string => text.replace(/^~/, "");
export const langOf = (text: string): string =>
	isGerman(text) ? "" : ' lang="la"';
/** The part a card is about stands between double asterisks, a Latin word in a German card between single ones. */
export const word = (text: string): string =>
	esc(bare(text))
		.replace(/\*\*([^*]+)\*\*/g, "<u>$1</u>")
		.replace(/\*([^*]+)\*/g, '<span lang="la">$1</span>');

/** One tappable place in a text; a tiny word gets a wider button. */
export const segmentClass = (text: string, marked = false): string =>
	`segment${bare(text).trim().length < 3 ? " tiny" : ""}${marked ? " marked" : ""}`;

/** A speaker button. It is shown only when a local voice exists. */
export const hear = (text: string): string =>
	`<button type="button" class="hear" data-hear="${esc(plain(bare(text)))}" aria-label="Anhören"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4.5V4.5L7 9Z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
