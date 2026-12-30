// Short learner texts. A term between asterisks carries the thought; it is
// set in bold, so the eye finds it quickly.
import { esc } from "../practice";

const NBSP = "\u00a0";
/** A number and its unit stay on one line, and so do the parts of 3 · 4. */
export const units = (text: string): string =>
	text
		.replace(
			/(\d|[¼½¾]) (%|°C|kg|g|mg|t|ml|hl|l|km|ha|a|cm³|mm³|dm³|m³|cm²|cm|mm²|mm|dm²|dm|m²|m|min|h|s|d|ct|€|Uhr|LE|Grad)(?![\wäöüß])/g,
			`$1${NBSP}$2`,
		)
		.replace(/ ([·:]) (?=[\d(a-z])/g, `${NBSP}$1${NBSP}`);
const bold = (text: string): string =>
	text.replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');
/** Some fonts draw ∥ as one short stroke; this one shows both lines. */
const parallel = (html: string): string =>
	html.replaceAll("∥", '<span class="par">∥</span>');
export const rich = (text: string): string => parallel(bold(esc(units(text))));
/** The words of a generated task, which bring their own markup. */
export const taskHtml = (html: string): string => parallel(units(html));

/** Where long words may break on a phone: at the joint, not inside a part. */
const JOINTS = [
	"Prozent|punkte",
	"Koordinaten|system",
	"Hundert|tausender",
	"Flächen|einheiten",
	"Säulen|diagramm",
	"Balken|diagramm",
	"Umkehr|aufgabe",
	"Größen|vergleich",
	"Rechen|vorteile",
	"multipli|zieren",
	"subtra|hieren",
	"Lage|beziehungen",
	"Zahlen|gerade",
	"Schreib|weisen",
	"Komma|schreibweise",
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
