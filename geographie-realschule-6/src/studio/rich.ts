// Short learner texts. A term between asterisks carries the thought; it is
// set in bold, so the eye finds it quickly.
import { esc } from "../practice";

/** A number and its unit stay on one line. */
const units = (text: string): string =>
	text.replace(
		/(\d) (%|°C|kWh|kW|W|kg|g|ml|l|km|cm|mm|m²|m|h|min|Uhr|Stunden|Minuten|Jahre|Jahren|Monate|Monaten)(?![\wäöüß])/g,
		"$1\u00a0$2",
	);
export const rich = (text: string): string =>
	esc(units(text)).replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');

/** Where long German compound words may break on a narrow phone: at the joint. */
const JOINTS = [
	"Nordatlantik|strom",
	"Temperatur|schwankung",
	"Temperatur|unterschied",
	"Niederschlags|verteilung",
	"Niederschlags|menge",
	"Niederschlags|balken",
	"Niederschlags|summe",
	"Vegetations|periode",
	"Klima|diagramm",
	"Klima|faktoren",
	"Wetter|vorhersage",
	"Wetter|beobachtung",
	"Wetter|elemente",
	"Hochwasser|schutz",
	"Rückhalte|flächen",
	"Boden|versiegelung",
	"Boden|erosion",
	"Land|wirtschaft",
	"Nahrungs|mittel",
	"Sonder|kultur",
	"Gewächs|haus",
	"Hochsee|fischerei",
	"Über|fischung",
	"Verkehrs|aufkommen",
	"Verkehrs|mittel",
	"Verkehrs|wege",
	"Durchgangs|verkehr",
	"Brenner-|Basistunnel",
	"Zufahrts|strecken",
	"Industrie|standorte",
	"Standort|faktoren",
	"Produktions|kette",
	"Automobil|industrie",
	"Luftfahrt|industrie",
	"Energie|quellen",
	"Energie|verbrauch",
	"Energie|versorgung",
	"Energie|träger",
	"Photovoltaik|anlage",
	"Fernwärme|netz",
	"Wärme|pumpe",
	"Sommer|tourismus",
	"Winter|tourismus",
	"Städte|tourismus",
	"Tourismus|räume",
	"Tourismus|formen",
	"Pauschal|reise",
	"Individual|reise",
	"Barriere|freiheit",
	"Quellen|vergleich",
	"Massen|medien",
	"Länder|porträt",
	"Europa|porträt",
	"Städte|partnerschaften",
	"Alpen|vorland",
	"Mittel|meer",
	"Skandinavien",
	"Geschäfts|bezeichnungen",
	"Jahres|temperatur",
	"temperatur|spanne",
	"Frühlings|monaten",
].map((joint) => joint.split("|"));

/** A title or label for a narrow place, with soft hyphens at compound joints. */
export const narrow = (text: string): string =>
	JOINTS.reduce(
		(html, parts) =>
			parts.length === 2
				? html.replaceAll(parts[0] + parts[1], `${parts[0]}&shy;${parts[1]}`)
				: html,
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
