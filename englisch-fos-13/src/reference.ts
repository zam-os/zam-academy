import { esc } from "./practice";

export const GRAMMAR_REFERENCE = [
	{
		lesson: "efos13-grammar-participles",
		term: "Partizipialkonstruktionen",
		rule: "Participle clauses verdichten Zeit, Grund, Bedingung oder Begleitumstand. Das gedachte Subjekt des Partizips muss mit dem Subjekt des Hauptsatzes übereinstimmen, sonst entsteht ein dangling participle.",
		example: "Faced with an ageing workforce, the municipality expanded local care services.",
	},
	{
		lesson: "efos13-grammar-inversion-cleft",
		term: "Inversion und Cleft Sentences",
		rule: "Nach negativen oder einschränkenden Adverbialen am Satzanfang (Not only, Seldom, Rarely) rückt das Hilfsverb vor das Subjekt. Cleft sentences (It is … that / What … is) lenken den Fokus gezielt auf einen Kerngedanken.",
		example: "Not only did turnout rise, but younger voters also shaped the debate.",
	},
	{
		lesson: "efos13-grammar-hedging-modality",
		term: "Modalität und Hedging",
		rule: "Wissenschaftliche und gesellschaftliche Aussagen unterscheiden Vermutung, Wahrscheinlichkeit und Beleg durch Modalverben (may, might, could) und einschränkende Wendungen (tends to, suggests, arguably).",
		example: "The survey suggests that housing costs may widen regional inequality.",
	},
	{
		lesson: "efos13-grammar-cohesion-nominal",
		term: "Nominalisierung und Kohäsion",
		rule: "Abstrakte Nomen und Verweiswörter (this shift, such measures) verknüpfen komplexe Gedankengänge über Satzgrenzen hinweg. Setze Nominalisierung gezielt für Übergänge ein, ohne den Text schwerfällig zu machen.",
		example: "Cities invest in public transit. This shift reduces both emissions and isolation.",
	},
	{
		lesson: "efos13-vocab-elaborate",
		term: "Elaborierter Wortschatz und Register",
		rule: "Wähle präzise Kollokationen und ein zur Situation passendes Register. Ein elaboriertes Wort überzeugt nur dann, wenn seine Bedeutung, Wertung und Satzverbindung exakt stimmen.",
		example: "The report scrutinises algorithmic bias rather than merely mentioning it.",
	},
	{
		lesson: "efos13-vocab-political-literary",
		term: "Politischer und literarischer Fachwortschatz",
		rule: "Politische Analysen verlangen klare Begriffe für Institutionen, Konflikte und Rechte; literarische Analysen trennen Handlung, Erzählperspektive, Bildsprache und Wirkung auf Lesende.",
		example: "The unreliable narrator undermines his own defence through subtle contradictions.",
	},
	{
		lesson: "efos13-speaking-paraphrase",
		term: "Paraphrase und Vermeidungsstrategien",
		rule: "Fehlt bei einem abstrakten Thema ein einzelner Fachbegriff, umschreibe Funktion, Ursache oder Beispiel flüssig mit passenden Synonymen, statt den Redefluss abzubrechen.",
		example: "What I mean is the obligation to explain how an automated decision was reached.",
	},
	{
		lesson: "efos13-intonation-rhetoric",
		term: "Intonation beim Referieren und Debattieren",
		rule: "Gezielte Pausen vor Schlüsselbegriffen, kontrastive Betonung und sichere Satzmelodie strukturieren komplexe mündliche Argumente und helfen dem Publikum beim Mitdenken.",
		example: "Security matters — yet without TRANSPARENCY / trust erodes.",
	},
	{
		lesson: "efos13-intonation-irony-tone",
		term: "Ironie und emotionale Sprache",
		rule: "Ironie, Untertreibung und Erstaunen entstehen aus dem Kontrast zwischen Wortlaut, Tonfall und Kontext. Prüfe immer Sprecherhaltung und Zielpublikum, bevor du eine Stelle wörtlich deutest.",
		example: "How reassuring that the policy protects everyone except those who need it.",
	},
	{
		lesson: "efos13-mediation-de-en",
		term: "Sprachmittlung Deutsch–Englisch",
		rule: "Wähle aus dem längeren deutschen Ausgangstext die Informationen aus, die Adressat und Zweck verlangen, erkläre kulturspezifische Begriffe funktional und formuliere einen kohäsiven englischen Zieltext.",
		example: "Explain German institutions by their function instead of translating compounds literally.",
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel grammar-overview"><h2>Sprache und Analyse auf einen Blick</h2><dl>${GRAMMAR_REFERENCE.map(
		({ lesson, term, rule, example }) =>
			`<div><dt><button type="button" class="text-button" data-lesson="${esc(lesson)}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
	).join("")}</dl></section>`;
}
