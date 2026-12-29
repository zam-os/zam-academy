// Short learner texts. A term between asterisks carries the thought; it is
// set in bold, so the eye finds it quickly.
import { esc } from "../practice";

/** A number and its unit stay on one line, and so do 320 000, 1 : 25 000 and 35 Min. */
const units = (text: string): string =>
	text
		.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
		.replace(/\b1 : (?=\d)/g, "1\u00a0:\u00a0")
		.replace(/(\d) ([vn]\.) (?=Chr\.)/g, "$1\u00a0$2\u00a0")
		.replace(
			/(\d) (%|°C|kg|g|ml|l|km|cm|m²|m|Min\.|min|Uhr|Stunden|Jahre|Jahren|Jh\.)(?![\wäöüß])/g,
			"$1\u00a0$2",
		);
export const rich = (text: string): string =>
	esc(units(text)).replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');

/** Where long German words may break on a phone: at the joint, not inside a part. */
const JOINTS = [
	"Ausbildungs|vergütung",
	"Ausbildungs|betrieb",
	"Ausbildungs|stätte",
	"Ausbildungs|vertrag",
	"Bürger|meisterin",
	"Bürger|meister",
	"Bürger|begehren",
	"Bürger|entscheid",
	"Bürger|recht",
	"Beteiligungs|weg",
	"Berufs|freiheit",
	"Berufs|schule",
	"Bäcker|zunft",
	"Dorf|gericht",
	"Ferien|wohnungen",
	"Fluss|auen",
	"Glaubens|freiheit",
	"Gemeinde|ordnung",
	"Gemeinde|rat",
	"Gemeinde|blatt",
	"Grund|herrschaft",
	"Grund|gesetz",
	"Handwerks|werkstatt",
	"Handwerks|berufe",
	"Jugend|forum",
	"Kaufmanns|familie",
	"Kirchen|spaltung",
	"Koloniali|sierung",
	"Kloster|besitz",
	"Kloster|schule",
	"Landes|herren",
	"Land|wirtschaft",
	"Markt|platz",
	"Metall|lettern",
	"Natur|gefahren",
	"Natur|katastrophe",
	"Papier|herstellung",
	"Religions|freiheit",
	"Religions|frieden",
	"Schnee|kanonen",
	"Schuhmacher|lehrling",
	"Schul|pflicht",
	"Schutz|maßnahmen",
	"Schutz|wände",
	"Selbst|verwaltung",
	"Sitzungs|bericht",
	"Staats|grenzen",
	"Stadt|graben",
	"Stadt|mauer",
	"Stadt|spuren",
	"Stände|gesellschaft",
	"Tages|ordnung",
	"Übersetzungs|zentren",
	"Wohnort|wahl",
	"Zugangs|kontrolle",
	"Zunft|handwerk",
	"Zunft|regeln",
	"Zwangs|arbeit",
	"Fahrrad|stellplatz",
	"Fahrrad|ständer",
	"Mittel|amerika",
	"Süd|amerika",
	"Amazonas|tiefland",
	"Erdbeben|sicher",
].map((joint) => joint.split("|"));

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
/** A number stays on one line with its unit or its noun: "35 Min.", "3 Flüsse", "1. Schritt". */
export const held = (text: string): string =>
	text
		.replace(
			/(\d) (?=(?:mm|cm²|cm|m|km\/h|km|kg|g|mg|mL|kJ|dB|s|€|°C|%|Min\.)(?!\p{L}))/gu,
			"$1\u00a0",
		)
		.replace(/(\d\.?) (?=\p{Lu})/gu, "$1\u00a0");
