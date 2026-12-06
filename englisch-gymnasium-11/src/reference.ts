import { esc } from "./practice";

export const GRAMMAR_REFERENCE = [
	{
		lesson: "e11-gerund-participle",
		term: "Gerund und Partizip",
		rule: "-ing ist oft gleichzeitig oder aktiv; past participle passiv oder abgeschlossen; having + past participle liegt zeitlich vorher. Das Sinnsubjekt muss eindeutig sein.",
		example: "Having checked the source, Maya wrote the summary.",
	},
	{
		lesson: "e11-own-subject",
		term: "Partizip mit eigenem Sinnsubjekt",
		rule: "Wechselt die handelnde Person, steht das Sinnsubjekt vor der Partizipform. Ein vollständiger Nebensatz ist bei Unklarheit sicherer.",
		example: "The report having arrived, we began the review.",
	},
	{
		lesson: "e11-aspect",
		term: "Aspekt statt bloß Zeit",
		rule: "Simple zeigt Fakt oder Abschluss, progressive Verlauf oder Vorläufigkeit, perfect eine Verbindung zu einem späteren Bezugspunkt.",
		example: "They are testing a route; by next week they will have published the result.",
	},
	{
		lesson: "e11-relative-clauses",
		term: "Relativsätze und Kommas",
		rule: "Defining relativises identify; non-defining clauses add a comment and use commas. A shortened clause must keep a clear noun reference.",
		example: "The bridge, which opened in 2012, connects two districts.",
	},
	{
		lesson: "e11-emphasis-intonation",
		term: "Hervorhebung mit Cleft sentences",
		rule: "It was X that … und What … was Y setzen einen Fokus. Emphatic pronouns betonen Person oder Verantwortung.",
		example: "It was the meeting that changed the plan.",
	},
	{
		lesson: "e11-emphasis-intonation",
		term: "Intonation und Prosodie",
		rule: "Betone Inhaltswörter, gliedere Sinneinheiten durch Pausen und schließe Aussagen mit fallender Tonbewegung ab.",
		example: "What the project NEEDS / is fair ACCESS.",
	},
	{
		lesson: "e11-comment-register",
		term: "Argumentieren und Register",
		rule: "These, Kriterium, Beleg, Einwand und begrenztes Fazit bilden die Logik. However kontrastiert, therefore folgert, provided that begrenzt.",
		example: "The plan may help, provided that residents keep access.",
	},
	{
		lesson: "e11-mediation",
		term: "Sprachmittlung",
		rule: "Adressat, Zweck und Auswahl bestimmen die Darstellung. Den Sinn in eigenen Worten übertragen und Kulturspezifisches funktional umschreiben.",
		example: "For a friend, select benefit and conflict; for a council, select land and funding.",
	},
	{
		lesson: "e11-world-englishes",
		term: "World Englishes und Globish",
		rule: "Regionale Varietäten tragen Geschichte und Identität; Globish bezeichnet eine funktionale Kontaktform. Repair-Strategien erhöhen Verständlichkeit.",
		example: "Could you define that term? Let me put it another way.",
	},
	{
		lesson: "e11-topic-vocabulary",
		term: "Analysewortschatz",
		rule: "The source suggests markiert eine Deutung; in contrast trennt Befunde; arguably oder may begrenzen eine Behauptung.",
		example: "The evidence suggests inequality rather than proving every cause.",
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel grammar-overview"><h2>Sprache und Analyse auf einen Blick</h2><dl>${GRAMMAR_REFERENCE.map(
		({ lesson, term, rule, example }) =>
			`<div><dt><button type="button" class="text-button" data-lesson="${esc(lesson)}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
	).join("")}</dl></section>`;
}
