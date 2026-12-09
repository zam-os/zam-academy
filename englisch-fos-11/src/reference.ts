import { esc } from "./practice";

export const GRAMMAR_REFERENCE = [
	{
		lesson: "efos11-grammar-aspect",
		term: "Zeiten und Aspekt",
		rule: "Simple nennt Fakt oder Abschluss, progressive den Verlauf, perfect die Verbindung zu einem späteren Bezugspunkt. Die Form folgt der Aussageabsicht, nicht der Wortliste.",
		example: "They are testing a route; by next week they will have published the result.",
	},
	{
		lesson: "efos11-grammar-conditionals",
		term: "Bedingungen und Folgen",
		rule: "If-Sätze unterscheiden Fakt, Möglichkeit und Hypothese; unless und provided that begrenzen eine Bedingung. In der Argumentation zeigt die Form, wie sicher eine Aussage gemeint ist.",
		example: "The plan may help, provided that residents keep access.",
	},
	{
		lesson: "efos11-grammar-passive",
		term: "Vorgänge im Passiv",
		rule: "Das Passiv richtet den Blick auf den Vorgang; das by-Agens nennt die handelnde Stelle nur, wenn sie wichtig ist. Sachtexte und Präsentationen brauchen diese Form häufig.",
		example: "The material is collected, sorted and reused in the workshop.",
	},
	{
		lesson: "efos11-grammar-linking",
		term: "Konnektoren und Fokus",
		rule: "Konnektoren ordnen Grund, Folge, Gegensatz und Einschränkung; die Stellung am Satzanfang macht die Verbindung sichtbar. Ein Element am Satzanfang hebt es hervor, das Satzende trägt die neue Information.",
		example: "The offer is cheap. However, it does not include the journey.",
	},
	{
		lesson: "efos11-vocabulary-precision",
		term: "Wortwahl und Register",
		rule: "Bedeutung, Kollokation und Register entscheiden: ein passendes Wort ist nicht automatisch ein formelles Wort. Prüfe die Verbindung im Satz statt das Wort allein.",
		example: "The company offers a placement, not a permanent position.",
	},
	{
		lesson: "efos11-vocabulary-topics",
		term: "Themenwortschatz",
		rule: "Wortfamilie, Kollokation, Gegensatz und Beispielsatz bilden ein Netz. Funktionswörter wie suggests, in contrast oder arguably markieren, wie stark eine Aussage ist.",
		example: "The evidence suggests a gap rather than proving every cause.",
	},
	{
		lesson: "efos11-speaking-repair",
		term: "Paraphrasieren und Reparieren",
		rule: "Fehlt ein Wort, umschreibe es, frage nach oder bitte um Klärung. Eine Umschreibung ist besser als ein Schweigen oder ein falsches Wort.",
		example: "I mean the place where the trainees work, not the school building.",
	},
	{
		lesson: "efos11-intonation-presenting",
		term: "Intonation beim Referieren",
		rule: "Betone Inhaltswörter, gliedere Sinneinheiten durch Pausen und schließe Aussagen mit fallender Tonbewegung ab. Satzzeichen sind eine Sprechhilfe.",
		example: "What the project NEEDS / is fair ACCESS.",
	},
	{
		lesson: "efos11-intonation-irony",
		term: "Ironie und emotionale Sprache",
		rule: "Übertreibung, Registerbruch und Tonfall markieren Ironie. Eine Aussage wird erst im Zusammenhang mit Situation und Sprecherhaltung verständlich.",
		example: "What a wonderful plan, said the trainee after the third delay.",
	},
	{
		lesson: "efos11-mediation-text",
		term: "Sprachmittlung ins Deutsche",
		rule: "Adressat, Zweck und Auswahl bestimmen die Darstellung. Übertrage den Sinn in eigenen Worten und umschreibe Kulturspezifisches funktional statt wörtlich zu übersetzen.",
		example: "Für die Kollegin: Nutzen und Konflikt auswählen, Fachbegriffe erklären.",
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel grammar-overview"><h2>Sprache und Analyse auf einen Blick</h2><dl>${GRAMMAR_REFERENCE.map(
		({ lesson, term, rule, example }) =>
			`<div><dt><button type="button" class="text-button" data-lesson="${esc(lesson)}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
	).join("")}</dl></section>`;
}
