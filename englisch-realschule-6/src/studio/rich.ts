// Mixed German and English texts. English words get their own language mark,
// so a screen reader pronounces them properly and the eye finds them quickly.
import { esc } from "../practice";

/** German text with English words between asterisks. */
export const rich = (text: string): string =>
	/^\*[^*]+\*$/.test(text)
		? `<span lang="en">${esc(text.slice(1, -1))}</span>`
		: esc(text).replace(/\*([^*]+)\*/g, '<b class="en" lang="en">$1</b>');
/** The same text without marks, as it can be read on the page. */
export const plain = (text: string): string => text.replace(/\*/g, "");

/** A card, chip, option or segment: English unless it starts with a tilde. */
export const isGerman = (text: string): boolean => text.startsWith("~");
export const bare = (text: string): string => text.replace(/^~/, "");
export const langOf = (text: string): string =>
	isGerman(text) ? "" : ' lang="en"';
/** The part a card is about may stand between double asterisks. */
export const word = (text: string): string =>
	esc(bare(text)).replace(/\*\*([^*]+)\*\*/g, "<u>$1</u>");

/**
 * An English lesson title in which "-s" and "s-genitive" never break across
 * two lines. The one German word in the titles gets its own language mark.
 */
export const title = (text: string): string =>
	esc(text)
		.replace(
			/(^|[\s(/])(’s-genitive|-\w+|’s)/g,
			'$1<span class="whole">$2</span>',
		)
		.replace("Sprachmittlung:", '<span lang="de">Sprachmittlung:</span>');

/** One tappable place in a text; a tiny word gets a wider button. */
export const segmentClass = (text: string, marked = false): string =>
	`segment${bare(text).trim().length < 3 ? " tiny" : ""}${marked ? " marked" : ""}`;

/** A speaker button. It is shown only when a local English voice exists. */
export const hear = (text: string): string =>
	`<button type="button" class="hear" data-hear="${esc(plain(bare(text)))}" aria-label="Anhören"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4.5V4.5L7 9Z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
