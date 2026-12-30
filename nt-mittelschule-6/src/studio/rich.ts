// Short learner texts. A term between asterisks carries the thought; it is
// set in bold, so the eye finds it quickly.
import { esc } from "../practice";

/** A number and its unit stay on one line. */
const units = (text: string): string =>
	text.replace(
		/(\d) (%|°C|kg|g|ml|l|cm|m|m²|km\/h|m\/s|min|s|N|J|Nm|Uhr)(?![\wäöüß/])/g,
		"$1\u00a0$2",
	);
export const rich = (text: string): string =>
	esc(units(text)).replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');

/** Where long German words may break on a phone: at the joint, not inside a part. */
const JOINTS = [
	"Aggregat|zustand",
	"Aggregat|zustände",
	"Anhalte|weg",
	"Beschleunigungs|arbeit",
	"Bestimmungs|hilfe",
	"Bewegungs|energie",
	"Empfängnis|verhütung",
	"Energie|umwandlung",
	"Foto|synthese",
	"Gefahrstoff|piktogramm",
	"Geschlechts|organe",
	"Geschwindig|keit",
	"Gewässer|güte",
	"Gewässer|schutz",
	"Kiemen|atmung",
	"Kohlenstoff|dioxid",
	"Konden|sieren",
	"Körper|hygiene",
	"Körper|schonung",
	"Kraft|wandler",
	"Leit|fähigkeit",
	"Löslich|keit",
	"Mikro|skopieren",
	"Modell|kennzeichnung",
	"Nahrungs|kette",
	"Nahrungs|netz",
	"Natur|wissenschaftliches",
	"Oberflächen|spannung",
	"Pflanzen|fresser",
	"Reaktions|weg",
	"Schluss|folgerung",
	"Schwanger|schaft",
	"Stoff|eigenschaft",
	"Stoff|kreislauf",
	"Stoff|steckbrief",
	"Stoff|umwandlung",
	"Trinkwasser|qualität",
	"Verbrennungs|eigenschaft",
	"Versuchs|protokoll",
	"Wasser|anomalie",
	"Wasser|kraftwerk",
	"Wasser|zerlegung",
	"Weg-Zeit-|Diagramm",
	"Zeiger|organismen",
	"Zustands|wechsel",
]
	.filter((j) => j.includes("|"))
	.map((joint) => joint.split("|"));

/** A title or label for a narrow place, with soft hyphens at the joints. */
export const narrow = (text: string): string =>
	JOINTS.reduce(
		(html, [head, tail]) => html.replaceAll(head + tail, `${head}&shy;${tail}`),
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
