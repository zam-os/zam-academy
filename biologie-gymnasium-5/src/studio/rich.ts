// Short learner texts. A term between asterisks carries the thought; it is
// set in bold, so the eye finds it quickly.
import { esc } from "../practice";

/** A number and its unit stay on one line, and so do 320 000 and 1 : 25 000. */
const units = (text: string): string =>
	text.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/\b1 : (?=\d)/g, "1\u00a0:\u00a0").replace(/(\d) (%|°C|kg|g|ml|l|km|cm|m²|m|min|Uhr|Stunden|Jahre|Jahren)(?![\wäöüß])/g, "$1\u00a0$2");
export const rich = (text: string): string =>
	esc(units(text)).replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');

/** Where long words may break on a phone: at the joint, not inside a part. */
const JOINTS = [
	"Fortpflanzungs|organe",
	"Kohlen|hydrate",
	"Kohlenstoff|dioxid",
	"Bestimmungs|schlüssel",
	"Blüten|diagramm",
	"Chloro|plasten",
	"Gegen|spieler",
	"Lebens|gemeinschaft",
	"Umwelt|faktoren",
	"Schleim|haut",
	"Mineral|stoffe",
	"Informations|verarbeitung",
	"Geschlechts|organe",
	"Unter|suchung",
	"Organ|system",
	"Weltgesundheits|organisation",
].map((joint) => joint.split("|"));
/** A title or label for a narrow place, with soft hyphens at the joints. */
export const narrow = (text: string): string =>
	JOINTS.reduce(
		(html, [head, tail]) => html.replace(head + tail, `${head}&shy;${tail}`),
		rich(text),
	);
/** The same text without marks, as it can be read on the page. */
export const plain = (text: string): string => units(text).replace(/\*/g, "");
/** Praise with the reason; some reasons already open with "Richtig:". */
export const praise = (explain: string): string =>
	explain.startsWith("Richtig: ") ? explain : `Richtig! ${explain}`;

/** One tappable place in a text; a tiny word gets a wider button. */
export const segmentClass = (text: string, marked = false): string =>
	`segment${plain(text).trim().length < 3 ? " tiny" : ""}${marked ? " marked" : ""}`;
/** A number stays on one line with its unit or its noun: "3 cm", "3 Kammern", "5. Versuch". */
export const held = (text: string): string =>
	text
		.replace(/(\d) (?=(?:mm|cm²|cm|m|km\/h|kg|g|mg|mL|kJ|dB|s|€|°C|%)(?!\p{L}))/gu, "$1\u00a0")
		.replace(/(\d\.?) (?=\p{Lu})/gu, "$1\u00a0");
