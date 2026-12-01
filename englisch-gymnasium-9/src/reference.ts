import { esc } from "./practice";

export const GRAMMAR_REFERENCE = [
	{
		lesson: "e9-non-defining",
		term: "Nicht notwendige Relativsätze",
		rule: "Kommas trennen die Zusatzinformation ab. Einleiten kannst du sie mit who, which, whose, where oder when. That ist hier ausgeschlossen.",
		example: "Uluru, which lies in the Northern Territory, is sacred to the Anangu.",
	},
	{
		lesson: "e9-comment-clauses",
		term: "Satzkommentierende Relativsätze",
		rule: "Komma + which bezieht sich auf den ganzen Satz davor. Das deutsche was wird hier zu which.",
		example: "Our team won the final, which surprised everyone.",
	},
	{
		lesson: "e9-would-used-to",
		term: "used to und would",
		rule: "Used to beschreibt frühere Gewohnheiten und Zustände. Would passt zu wiederholten Handlungen in Erzählungen. Be used to mit einem Nomen, Pronomen oder einer -ing-Form bedeutet an etwas gewöhnt sein.",
		example: "We used to live near Adelaide. Every Sunday we would make lemonade.",
	},
	{
		lesson: "e9-tense-overview",
		term: "Zeitstufe und Aspekt",
		rule: "Simple zeigt eine Handlung als Ganzes, progressive im Verlauf, perfect verbindet sie mit einem späteren Zeitpunkt.",
		example: "When she arrived, the team had already collected the samples.",
	},
	{
		lesson: "e9-future-forms",
		term: "Zukunft ausdrücken",
		rule: "Will für Vermutung und spontanen Entschluss, going to für Plan, present progressive für Verabredung, simple present für Fahrplan.",
		example: "My flight leaves at 7:15. Mum is driving me to the airport at five.",
	},
	{
		lesson: "e9-participle-clauses",
		term: "Partizipialsätze",
		rule: "Bei gleichem Subjekt: -ing für aktiv und gleichzeitig, 3. Form für passiv, having + 3. Form für vorher.",
		example: "Having watched the surfers, my brother wanted to try it too.",
	},
	{
		lesson: "e9-participle-relative",
		term: "Verkürzte Relativsätze",
		rule: "Ein Partizip direkt nach dem Nomen ersetzt den Relativsatz: -ing bei aktiver Bedeutung, die 3. Form bei passiver Bedeutung.",
		example: "Children living on cattle stations learn online. Lessons given by teachers reach them.",
	},
	{
		lesson: "e9-ing-forms",
		term: "-ing-Form oder Infinitiv",
		rule: "Gerundium nach enjoy, avoid, finish und nach Präpositionen, to-Infinitiv nach want, decide, hope. Bei stop, forget, remember und try ändert sich die Bedeutung.",
		example: "He stopped smoking. He stopped to buy an ice cream.",
	},
	{
		lesson: "e9-emphasis",
		term: "Emphase und Hervorhebung",
		rule: "Do, does oder did + Grundform verstärkt eine Aussage. It was … who … und What … is … heben einen Satzteil hervor.",
		example: "I do help! It was your sister who did the dishes.",
	},
	{
		lesson: "e9-reported-statements",
		term: "Indirekte Rede: Aussagen",
		rule: "Nach einem einleitenden Verb in der Vergangenheit rückt die Zeitform meist eine Stufe zurück. Pronomen sowie Orts- und Zeitangaben ändern sich je nach Blickwinkel. Gilt die Aussage noch, ist auch die ursprüngliche Zeitform möglich.",
		example: "Peter said that he had bought a new car the day before.",
	},
	{
		lesson: "e9-reported-questions",
		term: "Indirekte Rede: Fragen und Aufforderungen",
		rule: "Fragewort oder if/whether + Wortstellung des Aussagesatzes; Aufforderungen mit tell/ask + Person + (not) to.",
		example: "She asked me where I lived. He told me not to touch the scanner.",
	},
	{
		lesson: "e9-conversational-phrases",
		term: "Kurzantworten",
		rule: "So + Hilfsverb + I stimmt einer bejahten Aussage zu, Neither + Hilfsverb + I einer verneinten.",
		example: "‘I’m tired.’ – ‘So am I.’ ‘I can’t swim.’ – ‘Neither can I.’",
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel grammar-overview"><h2>Grammatik auf einen Blick</h2><dl>${GRAMMAR_REFERENCE.map(
		({ lesson, term, rule, example }) =>
			`<div><dt><button type="button" class="text-button" data-lesson="${esc(lesson)}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
	).join("")}</dl></section>`;
}
