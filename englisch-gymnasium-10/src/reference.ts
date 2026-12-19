import { esc } from "./practice";

export const GRAMMAR_REFERENCE = [
	{
		lesson: "e10-tense-review",
		term: "Zeitfolge (Wiederholung)",
		rule: "Simple past für abgeschlossene Vergangenheit, present perfect für Bezug zur Gegenwart, past perfect für das Vorherige. Signalwörter wie yesterday, since, already und by the time helfen bei der Wahl.",
		example: "She had left before the storm started. Since then the town has changed a lot.",
	},
	{
		lesson: "e10-future-review",
		term: "Zukunft ausdrücken (Wiederholung)",
		rule: "Will für Vermutung und spontanen Entschluss, going to für Plan und sichtbare Anzeichen, present progressive für Verabredung, simple present für Fahrplan.",
		example: "The train leaves at 7:15. I think it will rain. We are going to visit Edinburgh.",
	},
	{
		lesson: "e10-passive-review",
		term: "Passiv (Wiederholung)",
		rule: "Form von be + 3. Verbform. Das Passiv rückt die Handlung oder das Ergebnis in den Vordergrund; der Handelnde kann mit by genannt oder weggelassen werden.",
		example: "The Declaration was signed in 1776. The bridge is being repaired.",
	},
	{
		lesson: "e10-conditionals-review",
		term: "Konditionalsätze (Wiederholung)",
		rule: "Typ I: if + present, will. Typ II: if + past, would. Typ III: if + past perfect, would have + 3. Form. Mischformen verbinden eine vergangene Bedingung mit einer Folge in der Gegenwart.",
		example: "If I had saved more, I could travel now. If it rains, we will stay inside.",
	},
	{
		lesson: "e10-reported-review",
		term: "Indirekte Rede (Wiederholung)",
		rule: "Nach einem Einleitungswort in der Vergangenheit rückt die Zeitform meist eine Stufe zurück; Pronomen sowie Orts- und Zeitangaben ändern sich. Fragen mit if/whether oder Fragewort und Aussagesatz-Wortstellung.",
		example: "She said that she had seen the film. He asked whether I liked the song.",
	},
	{
		lesson: "e10-adj-adv-review",
		term: "Adjektiv und Adverb (Wiederholung)",
		rule: "Adjektive beschreiben Nomen, Adverbien Verben, Adjektive oder andere Adverbien. Viele Adverbien enden auf -ly, aber friendly und lovely sind Adjektive; good wird zu well.",
		example: "She sang beautifully. It was a beautiful song. He plays well.",
	},
	{
		lesson: "e10-phrasal-verbs",
		term: "Phrasal Verbs und Idiome",
		rule: "Ein Verb + Partikel ergibt oft eine neue Bedeutung (give up = aufgeben). Trennbare Phrasal Verbs nehmen ein Pronomen zwischen Verb und Partikel. Idiome sind feste Wendungen mit bildlicher Bedeutung.",
		example: "She gave up smoking. He looked the word up. It is raining cats and dogs.",
	},
	{
		lesson: "e10-false-friends",
		term: "False Friends",
		rule: "Ähnlich klingende Wörter bedeuten oft etwas anderes: actual ≠ aktuell (sondern tatsächlich), become ≠ bekommen (sondern werden), chef ≠ Chef (sondern Küchenchef).",
		example: "The actual cost was higher. She became a teacher. The chef cooked dinner.",
	},
	{
		lesson: "e10-argument-words",
		term: "Verknüpfungen und Register",
		rule: "Moreover und furthermore fügen hinzu, however und nevertheless stellen kontrastierend gegenüber, therefore und as a result zeigen Folgen. Formelle Texte meiden Kurzformen und Umgangssprache.",
		example: "The plan is cheap; however, it is risky. Therefore we should test it first.",
	},
	{
		lesson: "e10-varieties-register",
		term: "Varietäten und Register",
		rule: "Regionale und soziale Varietäten unterscheiden sich in Wortschatz und Aussprache (schottisch wee = small). Das Register passt sich Situation und Adressat an: formell, neutral oder informell.",
		example: "It is a wee bit cold. I am writing to enquire about the course. Hey, what is up?",
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel grammar-overview"><h2>Sprache auf einen Blick</h2><dl>${GRAMMAR_REFERENCE.map(
		({ lesson, term, rule, example }) =>
			`<div><dt><button type="button" class="text-button" data-lesson="${esc(lesson)}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
	).join("")}</dl></section>`;
}