import { esc } from "./practice";

export const GRAMMAR_REFERENCE = [
	{
		lesson: "e12-vocabulary-register",
		term: "Register und Konnotation",
		rule: "Register und Konnotation bestimmen die Wortwahl: formell oder informell, wertend oder neutral. Im Zweifel die neutrale Form wählen und den Ton des Textes prüfen.",
		example: "The council rejected the proposal, while residents called it a waste of money.",
	},
	{
		lesson: "e12-vocabulary-register",
		term: "Textverknüpfung",
		rule: "Konnektoren ordnen die Aussage: however kontrastiert, therefore folgert, for instance belegt, in contrast trennt Befunde.",
		example: "The scheme is cheap; however, it excludes rural households.",
	},
	{
		lesson: "e12-grammar-review",
		term: "Zeitenfolge",
		rule: "Der Bezugspunkt entscheidet: past simple für abgeschlossene Ereignisse, past perfect für das, was davor lag, present perfect für die Verbindung zur Gegenwart.",
		example: "By the time the report appeared, the team had already changed its method.",
	},
	{
		lesson: "e12-grammar-review",
		term: "Aspekt statt bloßer Zeit",
		rule: "Simple zeigt Fakt oder Abschluss, progressive den Verlauf, perfect die Verbindung zu einem späteren Bezugspunkt.",
		example: "They are testing a route; by next week they will have published the result.",
	},
	{
		lesson: "e12-grammar-review",
		term: "Inversion und Hervorhebung",
		rule: "Nach only, hardly oder never am Satzanfang steht das Verb vor dem Subjekt; rezeptiv genügt das Erkennen dieser Form.",
		example: "Hardly had the debate begun when the first objection was raised.",
	},
	{
		lesson: "e12-language-ea-subjunctive",
		term: "Subjunctive",
		rule: "Nach demand, insist oder suggest steht die Grundform; in Bedingungssätzen der Vergangenheit zeigt were den irrealen Fall.",
		example: "The committee insisted that the data be published in full.",
	},
	{
		lesson: "e12-intonation-varieties",
		term: "Intonation und Prosodie",
		rule: "Betone Inhaltswörter, gliedere Sinneinheiten durch Pausen und schließe Aussagen mit fallender Tonbewegung ab.",
		example: "What the project NEEDS / is fair ACCESS.",
	},
	{
		lesson: "e12-orthography-emotion",
		term: "Zeichensetzung und Wirkung",
		rule: "Kommas trennen Zusätze, Gedankenstriche setzen einen Akzent, Ausrufezeichen markieren Emotionalität. Die Interpunktion steuert die Lesart.",
		example: "The plan, which nobody had read, was approved in three minutes.",
	},
	{
		lesson: "e12-methods-language-system",
		term: "Kollokationen und Funktionsverben",
		rule: "Kollokationen sind feste Wortverbindungen; delexicalised verbs wie make, get oder take tragen die Bedeutung ihres Partners.",
		example: "The study takes into account regional differences.",
	},
	{
		lesson: "e12-methods-repair",
		term: "Kompensationsstrategien",
		rule: "Wenn ein Wort fehlt: umschreiben, ein Beispiel geben, nachfragen oder auf ein verwandtes Wort ausweichen – und die Aussage danach prüfen.",
		example: "Could you define that term? Let me put it another way.",
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel grammar-overview"><h2>Sprache und Analyse auf einen Blick</h2><dl>${GRAMMAR_REFERENCE.map(
		({ lesson, term, rule, example }) =>
			`<div><dt><button type="button" class="text-button" data-lesson="${esc(lesson)}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
	).join("")}</dl></section>`;
}
