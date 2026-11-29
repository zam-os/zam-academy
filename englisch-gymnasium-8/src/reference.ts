import { esc } from "./practice";

export const GRAMMAR_REFERENCE = [
	{
		lesson: "e8-articles",
		term: "Artikel und Institutionen",
		rule: "Für den allgemeinen Plural brauchst du meist keinen Artikel. The bezeichnet hier etwas Bestimmtes.",
		example: "Libraries are useful. The library on this map opens early.",
	},
	{
		lesson: "e8-agreement",
		term: "Adjektive für Gruppen und Kongruenz",
		rule: "The young bezeichnet mehrere Menschen. Bei anderen Subjekten entscheidet das Kernwort über Singular oder Plural. In einer englischen Grammatik heißt das subject–verb agreement.",
		example: "The young are welcome. A list of names is ready.",
	},
	{
		lesson: "e8-adverb-position",
		term: "Stellung von Adverbien",
		rule: "Usually steht meist vor dem Vollverb und nach einer Form von be.",
		example: "We usually walk. We are usually early.",
	},
	{
		lesson: "e8-gerund-subject",
		term: "Gerundium als Subjekt und in festen Mustern",
		rule: "Die -ing-Gruppe kann eine Tätigkeit benennen. Sie steht auch nach Ausdrücken wie capable of und look forward to.",
		example: "Reading helps. I look forward to meeting you.",
	},
	{
		lesson: "e8-infinitive-patterns",
		term: "Infinitiv mit to",
		rule: "In order to nennt einen Zweck. The first to nennt, wer etwas zuerst tut.",
		example: "She left early in order to find a seat. She was the first to arrive.",
	},
	{
		lesson: "e8-gerund-infinitive-meaning",
		term: "Bedeutungswechsel nach stop und remember",
		rule: "Stop doing beendet eine Tätigkeit. Stop to do unterbricht etwas für einen Zweck. Remember doing blickt zurück; remember to do erinnert an eine Aufgabe.",
		example: "We stopped to film the boats. We stopped filming when it rained.",
	},
	{
		lesson: "e8-two-object-verbs",
		term: "Verben mit zwei Objekten",
		rule: "Bei give, send und show kann der Empfänger oder die Sache im Passiv das Subjekt werden.",
		example: "We were shown a map. A map was shown to us.",
	},
	{
		lesson: "e8-passive-across-tenses",
		term: "Passiv in verschiedenen Zeiten",
		rule: "Die Form von be zeigt Zeit und Anzahl. Das Vollverb steht in der dritten Form.",
		example: "The tickets were checked. They will be checked again tomorrow.",
	},
	{
		lesson: "e8-linking",
		term: "Gedanken verknüpfen",
		rule: "Moreover fügt einen weiteren Punkt in dieselbe Richtung hinzu. On the other hand leitet eine andere Sicht ein.",
		example: "On the one hand, it’s cheap. On the other hand, it takes longer.",
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel grammar-overview"><h2>Grammatik auf einen Blick</h2><dl>${GRAMMAR_REFERENCE.map(
		({ lesson, term, rule, example }) =>
			`<div><dt><button type="button" class="text-button" data-lesson="${esc(lesson)}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
	).join("")}</dl></section>`;
}
