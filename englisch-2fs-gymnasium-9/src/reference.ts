import { esc } from "./practice";

const grammar = [
	{
		title: "Sätze verknüpfen, verkürzen und betonen",
		rows: [
			[
				"Non-defining relative clauses",
				"Zusatzinformation zu einer klaren Person oder Sache steht zwischen Kommas und kann wegfallen, ohne den Hauptsatz zu zerstören.",
				"Sydney, which lies on the east coast, has a famous harbour.",
				"relative-nondefining",
			],
			[
				"Commenting relative clauses",
				"Which kommentiert den ganzen vorherigen Satz und nennt Folge oder Bewertung, nicht nur ein einzelnes Wort.",
				"The ferry was cancelled, which meant we stayed another night.",
				"relative-commenting",
			],
			[
				"Participle clauses with -ing",
				"Die ing-Form verkürzt Zeit- oder Grund-Sätze nur bei gleichem Subjekt in Haupt- und Nebensatz.",
				"Walking along the Thames, we saw Tower Bridge open.",
				"participle-linking",
			],
			[
				"Past and perfect participles",
				"Das Vergangenheitspartizip verkürzt Passivsätze, having plus Vergangenheitspartizip zeigt eine abgeschlossene Vorhandlung.",
				"Built beside the harbour, the hall shines. · Having checked the map, we crossed.",
				"participle-shortening",
			],
			[
				"-ing forms vs. infinitive (survey)",
				"Gerundium steht als Subjekt und nach Präpositionen, der to-Infinitiv oft für Zweck oder Ausstehendes; stop und remember wechseln die Bedeutung.",
				"He stopped smoking. · He stopped to smoke.",
				"ing-infinitive-overview",
			],
			[
				"Emphasis with do",
				"Do im Präsens und did in der Vergangenheit betonen eine Korrektur; danach folgt immer die Grundform.",
				"I do like museums. · I did enjoy London.",
				"do-emphasis",
			],
		],
	},
	{
		title: "Zeit, Gewohnheit und indirekte Rede",
		rows: [
			[
				"Would and used to",
				"Used to beschreibt frühere Zustände und Gewohnheiten, would erzählt wiederholte Handlungen in Erinnerungen.",
				"He used to live by the harbour. · Every morning he would cycle to the bakery.",
				"would-usedto",
			],
			[
				"Tense and aspect survey",
				"Einfaches Präsens zeigt Fakten, Verlaufsform Vorgänge im Fluss und Perfekt Ergebnisse bis jetzt.",
				"She writes reports. · She is writing now. · She has written three reports.",
				"tense-aspect-survey",
			],
			[
				"Future choices survey",
				"Will für spontane Versprechen, going to für Pläne und Präsens für feste Fahrpläne und Stundenpläne.",
				"I will help you! · We are going to visit Wellington. · The ferry leaves at seven.",
				"future-choices",
			],
			[
				"Indirect speech: statements",
				"Nach said rücken Zeiten, Pronomen und Zeit- oder Ortsangaben gemeinsam einen Schritt zurück.",
				"He said he would send it the next day.",
				"indirect-speech-tenses",
			],
			[
				"Indirect speech: questions and requests",
				"Ob-Fragen mit whether oder if in Aussageordnung, Bitten mit ask oder tell plus to-Infinitiv wiedergeben.",
				"She asked whether I had finished. · He asked us not to send the photo.",
				"indirect-questions-commands",
			],
		],
	},
	{
		title: "Nomen, Artikel und Verknüpfung",
		rows: [
			[
				"Articles and substantivised adjectives",
				"The plus Adjektiv meint eine ganze Menschengruppe im Plural, a oder an stellt eine einzelne neue Person vor.",
				"The unemployed need fair chances. · A student has found a room.",
				"articles-nouns",
			],
			[
				"Linking and commenting words",
				"Moreover fügt hinzu, on the one hand ordnet Gegensätze und frankly markiert einen ehrlichen Kommentar.",
				"Moreover, it helps you save. · Frankly, it should never replace sleep.",
				"linking-commenting",
			],
		],
	},
] as const;

export function renderGrammarReference(): string {
	return `<section class="panel" aria-labelledby="grammar-overview"><h2 id="grammar-overview">Grammatik auf einen Blick</h2><div class="grammar-overview">${grammar
		.map(
			({ title, rows }) =>
				`<section><h3>${esc(title)}</h3><dl>${rows
					.map(
						([term, rule, example, lesson]) =>
							`<div><dt><button type="button" class="text-button" data-lesson="e9s-${lesson}">${esc(term)}</button></dt><dd>${esc(rule)}<br><em lang="en">${esc(example)}</em></dd></div>`,
					)
					.join("")}</dl></section>`,
		)
		.join("")}</div></section>`;
}
