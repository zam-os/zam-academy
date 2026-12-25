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
	"Erdbeobachtungs|satelliten",
	"Alpen|vorland",
	"Mittel|gebirge",
	"Regierungs|bezirk",
	"Natur|schutz",
	"Natur|gefahren",
	"National|park",
	"Groß|landschaften",
	"Neben|himmelsrichtungen",
	"Haupt|himmelsrichtungen",
	"himmels|richtungen",
	"Himmels|richtungen",
	"Verdichtungs|räume",
	"Verdichtungs|raum",
	"Sub|urbanisierung",
	"Bedeutungs|überschuss",
	"Land|wirtschaft",
	"Bruch|schollen",
	"Schicht|stufen",
	"Dienst|leistung",
	"Einfluss|faktoren",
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
