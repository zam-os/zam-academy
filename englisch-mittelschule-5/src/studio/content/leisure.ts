// Fourth stop, Caernarfon in Wales: hobbies, plans for the weekend, the
// festivals of the year, an invitation, a snack bar and a poem.
import {
	birdPoem,
	hobbies,
	invitation,
	snackBoard,
	weekend,
	yearRound,
} from "../scenes/wales";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, talk, tap, type } from "./make";

const hobby: StudioLesson = {
	id: "e5m-hobbies-gerund",
	topic: "Hobbys mit like und -ing",
	picture: hobbies,
	explore: {
		kind: "choose",
		options: [
			{ text: "play", say: "*I like playing.* Einfach *-ing* anhängen." },
			{ text: "swim", say: "*I like swimming.* Hier wird das m verdoppelt." },
			{ text: "ride", say: "*I like riding.* Das stumme e fällt weg." },
			{ text: "wait", say: "*I dislike waiting.* So sagst du, was du nicht magst." },
		],
	},
	finalLook: "3",
	hook: "Was machst du gern? Wähle ein Verb und schau auf den roten Teil.",
	found: "Nach *like* und *dislike* bekommt das Verb ein *-ing*. Manchmal ändert sich etwas davor.",
	pieces: [
		{
			kind: "text",
			title: "like und -ing",
			look: "1",
			text: "Du sagst, was du gern machst: *like*, *love* oder *dislike* und dann das Verb mit *-ing*.",
			chips: [
				[c("subject", "I"), c("helper", "like"), c("verb", "read**ing**.")],
				[c("subject", "She"), c("helper", "dislikes"), c("verb", "wait**ing**.")],
			],
		},
		{
			kind: "text",
			title: "Ein e geht",
			text: "Endet das Verb auf ein stummes e, fällt es weg.",
			chips: [[c("verb", "ride"), c("verb", "rid**ing**")], [c("verb", "write"), c("verb", "writ**ing**")]],
		},
		{
			kind: "text",
			title: "Ein Buchstabe kommt dazu",
			look: "2",
			text: "Bei kurzen Verben wie *swim* und *run* verdoppelst du den letzten Buchstaben.",
			chips: [[c("verb", "swim"), c("verb", "swi**mm**ing")], [c("verb", "run"), c("verb", "ru**nn**ing")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Wege zu -ing",
			"Was passiert mit dem Verb?",
			[
				["plain", "nur *-ing*", "subject"],
				["drop", "ohne e", "place"],
				["double", "Buchstabe doppelt", "verb"],
			],
			[
				["read", "plain", "*Reading*: Am Verb ändert sich nichts."],
				["draw", "plain", "*Drawing*: Am Verb ändert sich nichts."],
				["ride", "drop", "*Riding*: Das e am Ende ist stumm."],
				["dance", "drop", "*Dancing*: Das e am Ende ist stumm."],
				["swim", "double", "*Swimming*: Der Vokal ist kurz."],
				["run", "double", "*Running*: Der Vokal ist kurz."],
			],
			"Alle sechs Verben richtig sortiert!",
		),
		talk(
			"Neue im Club",
			"Owen möchte wissen, was du magst. Wähle richtige Sätze.",
			"owen",
			"mia",
			[
				["Hi! What do you like doing after school?", [
					["I like riding my bike.", "*Like* und die *-ing*-Form.", true],
					["I like ride my bike.", "Nach *like* braucht das Verb ein *-ing*."],
				]],
				["Cool! And your brother?", [
					["He likes playing football.", "Bei *he* bekommt auch *like* ein s.", true],
					["He like playing football.", "Bei *he* fehlt ein s an *like*."],
				]],
				["What do you dislike?", [
					["I dislike waiting in the rain.", "Das kann man verstehen!", true],
					["I dislike football boots blue.", "Der Satz ergibt keinen Sinn. Sag, was du nicht gern machst."],
				]],
			],
			"Me too! Let’s play basketball inside.",
			"Dein erster Tag im Club läuft super.",
		),
		mark(
			"text",
			"Rechtschreib-Detektiv",
			"Drei Formen sind falsch geschrieben. Tipp sie an.",
			[
				["playing", "Richtig, nichts ändert sich."],
				["swiming", "Es fehlt ein zweites m.", true],
				["writing", "Richtig, ohne e."],
				["rideing", "Das e muss weg.", true],
				["drawing", "Richtig, nichts ändert sich."],
				["runing", "Es fehlt ein zweites n.", true],
				["singing", "Richtig, nichts ändert sich."],
			],
			"*Swimming, riding, running*: So stimmt es.",
		),
	],
	tips: [
		"Prüfe zwei Wörter: *swim* braucht ein doppeltes m, *ride* verliert das e.",
		"Hänge an *read* einfach *-ing* an.",
		"Der Vokal in *swim* ist kurz. Was passiert mit dem m?",
	],
	slips: [
		"Hier fehlt ein m, und das e ist noch da.",
		"Bei Lena heißt es *likes*, und *ride* braucht ein *-ing*.",
	],
	transfer: [
		type(
			"t1",
			"Setze *write* richtig ein: *Ben likes ___ stories.*",
			["writing"],
			"Das stumme e fällt weg: *writing*.",
		),
		choice(
			"t2",
			"Dein Freund räumt nicht gern auf. Was sagst du?",
			"He dislikes tidying his room.",
			[
				["He dislike tidying his room.", "Bei *he* fehlt ein s."],
				["He dislikes tidy his room.", "Nach *dislikes* braucht das Verb ein *-ing*."],
			],
			"*He dislikes* und dann die *-ing*-Form.",
		),
		tap(
			"t3",
			"Welche zwei Verben verdoppeln den letzten Buchstaben?",
			["sit", "play", "read", "stop", "dance"],
			[0, 3],
			"*Sitting* und *stopping* haben einen kurzen Vokal.",
		),
		choice(
			"t4",
			"Welcher Satz ist auch ohne *-ing* richtig?",
			"I like football.",
			[
				["I like swim.", "*Swim* ist ein Verb und braucht *-ing*."],
				["I like play.", "*Play* ist ein Verb und braucht *-ing*."],
			],
			"*Football* ist ein Nomen. Es braucht kein *-ing*.",
		),
	],
	again: "Die Hobbys von Sam und Mia noch einmal lesen",
	jobs: [
		"Schreib drei Sätze: Was magst du, was liebst du, was magst du nicht?",
		"Was mögt ihr beide, du und ein Freund? Schreib vier Sätze.",
	],
	starts: ["I like …ing …", "I love …ing …", "I dislike …ing …", "Both of us …"],
	card: "I love riding my bike by the sea. No waiting today!",
};

const wishes: StudioLesson = {
	id: "e5m-wishes-reasons",
	topic: "Wünsche und Gründe",
	picture: weekend,
	explore: {
		kind: "words",
		slots: [
			"I’d like to",
			["go swimming", "watch a film"],
			"because it is",
			["rainy.", "sunny."],
		],
		goal: "a1 b0",
		say: "*I’d like to watch a film because it is rainy.* Wunsch und Grund passen zusammen.",
		also: {
			"a0 b1": "Das passt gut zusammen. Aber heute regnet es!",
			"a0 b0": "Schwimmbad bei Regen? Such einen Plan für drinnen.",
			"a1 b1": "Film bei Sonne? Schau noch einmal aus dem Fenster.",
		},
	},
	finalLook: "a0 b1",
	hook: "Heute regnet es. Was möchte Mia machen und warum? Stell den Satz ein!",
	found: "*I’d like to* nennt den Wunsch, *because* den Grund.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Arten zu wünschen",
			text: "*I want to* heißt „ich will“. *I’d like to* klingt höflicher: „ich möchte gern“. Danach steht die Grundform.",
			chips: [
				[c("subject", "I"), c("helper", "want to"), c("verb", "play"), c("object", "football.")],
				[c("subject", "I"), c("helper", "’d like to"), c("verb", "visit"), c("place", "Cardiff.")],
			],
		},
		{
			kind: "text",
			title: "and, but, because",
			text: "*And* fügt etwas hinzu, *but* zeigt einen Gegensatz, *because* nennt einen Grund.",
			chips: [[c("owner", "and", "und"), c("owner", "but", "aber"), c("owner", "because", "weil")]],
		},
		{
			kind: "text",
			title: "Das Verb bleibt vorn",
			look: "a1 b0",
			text: "Nach „weil“ rutscht das deutsche Verb ans Ende. Nach *because* bleibt es gleich hinter der Person.",
			chips: [[c("owner", "because"), c("subject", "I"), c("verb", "am"), c("object", "tired.")]],
		},
	],
	rounds: [
		mixer(
			"Welches Bindewort?",
			"Verbinde die Ideen.",
			null,
			[
				["I want to swim,", [
					["but", "Ein Gegensatz: Du willst, aber es geht nicht.", true],
					["because", "Kaltes Wasser ist kein Grund zum Schwimmen."],
				], "the water is very cold."],
				["I’d like some tea", [
					["because", "Der Durst ist der Grund.", true],
					["but", "Durst und Tee passen zusammen. Das ist kein Gegensatz."],
				], "I am thirsty."],
				["We want to sing", [
					["and", "Hier kommt noch etwas dazu.", true],
					["because", "Tanzen ist kein Grund, sondern noch eine Idee."],
				], "dance at the party."],
			],
			"Drei Verbindungen, drei runde Sätze.",
		),
		place(
			"train",
			"Der weil-Zug",
			"Setze den Satz richtig zusammen. Denk an das Verb!",
			[
				["s", "Wer?", "subject"],
				["w", "Wunsch", "helper"],
				["v", "Verb", "verb"],
				["b", "Bindewort", "owner"],
				["s2", "Wer?", "subject"],
				["v2", "Verb und Rest", "verb"],
			],
			[
				["Tim", "s", "Mit der Person beginnt der Satz."],
				["wants to", "w", "Nach der Person kommt der Wunsch."],
				["sleep", "v", "Nach *to* steht die Grundform."],
				["because", "b", "Das Bindewort verbindet die zwei Teile."],
				["he", "s2", "Nach *because* kommt wieder die Person."],
				["is tired.", "v2", "Das Verb steht gleich hinter der Person."],
			],
			"Anders als im Deutschen, und genau richtig!",
		),
		mark(
			"text",
			"Zu deutsch gedacht",
			"Zwei Sätze sind falsch. Tipp sie an.",
			[
				["I’d like to visit Wales.", "Richtig: *I’d like to* und Grundform."],
				["I stay here because I ill am.", "Das Verb steht falsch am Ende.", true],
				["I want to read a book.", "Richtig: *want to* und Grundform."],
				["She wants play tennis.", "Nach *wants* fehlt *to*.", true],
				["I like tea, but I don’t like milk.", "Richtig: ein Gegensatz mit *but*."],
			],
			"Beide Fehler gefunden. So klingt es englisch.",
		),
	],
	tips: [
		"Nach *because*: erst die Person, dann gleich das Verb.",
		"Gesucht ist die höfliche Form: *I would …*, kurz *I’d …*",
		"Musik ja, Gitarre nein: Das ist ein Gegensatz.",
	],
	slips: [
		"Das Verb steht wie im Deutschen am Ende. Es gehört hinter *I*.",
		"Nach *want* fehlt *to*, und *because am I* klingt wie eine Frage.",
	],
	transfer: [
		choice(
			"t1",
			"Du bestellst höflich ein Eis. Was sagst du?",
			"I’d like an ice cream, please.",
			[
				["I want an ice cream!", "Das ist verständlich, klingt aber fordernd."],
				["I like an ice cream.", "*I like* heißt nur, dass du Eis magst."],
			],
			"*I’d like …, please* ist der höfliche Weg.",
		),
		type(
			"t2",
			"Ergänze das Bindewort: *We stay at home ___ it is cold.*",
			["because"],
			"Die Kälte ist der Grund: *because*.",
		),
		tap(
			"t3",
			"Ein Teil ist falsch. Tipp ihn an.",
			["Leo wants to", "goes to the cinema", "because he likes films."],
			[1],
			"Nach *to* steht die Grundform: *wants to go*.",
		),
	],
	again: "Die Pläne fürs Wochenende noch einmal lesen",
	jobs: [
		"Schreib drei Wünsche für dein Wochenende. Begründe einen mit *because*.",
		"Schlag einen Klassenausflug vor: Idee, andere Idee mit *but*, Grund.",
	],
	starts: ["On Saturday I’d like to …", "I want to …, because …", "But some classmates …"],
	card: "I’d like to stay here because the sea is so blue!",
};

const festivals: StudioLesson = {
	id: "e5m-festivals-traditions",
	topic: "Feste im britischen Jahr",
	picture: yearRound,
	explore: {
		kind: "slide",
		from: "Februar",
		to: "Dezember",
		label: "Zeit im Jahr",
		stops: [
			"Februar oder März, *Pancake Day*: Ein Wettlauf mit Pfanne und Pfannkuchen!",
			"Mai und August, *bank holiday*: Der Montag ist frei, viele fahren ans Meer.",
			"5. November, *Bonfire Night*: Feuer und Feuerwerk am Abend.",
			"25. Dezember, *Christmas Day*: Am Morgen gibt es Geschenke.",
		],
		goal: 3,
	},
	finalLook: "2",
	hook: "Reise durch das britische Jahr. An welchem Fest möchtest du mitmachen?",
	found: "Manche Feste kennst du. *Pancake Day* und *Bonfire Night* sind typisch britisch.",
	pieces: [
		{
			kind: "text",
			title: "Pancake Day",
			text: "Es gibt Pfannkuchen mit Zitrone und Zucker. In manchen Orten laufen die Leute mit der Pfanne um die Wette.",
			look: "0",
		},
		{
			kind: "text",
			title: "Bonfire Night",
			text: "Am 5. November brennen große Feuer. *Fireworks* leuchten am Himmel, und alle ziehen sich warm an.",
			look: "2",
		},
		{
			kind: "text",
			title: "Christmas Day",
			text: "In Großbritannien packen viele Kinder ihre Geschenke am Morgen des 25. Dezember aus. Mittags oder nachmittags gibt es ein Festessen.",
			look: "3",
		},
		{
			kind: "text",
			title: "Bank holidays",
			look: "1",
			text: "So heißen gesetzliche Feiertage. Viele liegen an einem Montag. Dann ist das Wochenende drei Tage lang.",
			chips: [[c("time", "Saturday"), c("time", "Sunday"), c("owner", "Monday")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Was gehört wozu?",
			"Sortiere die Karten zu den Festen.",
			[
				["pan", "*Pancake Day*", "place"],
				["fire", "*Bonfire Night*", "verb"],
				["xmas", "*Christmas Day*", "object"],
			],
			[
				["frying pan", "pan", "Mit der *frying pan* läuft man um die Wette."],
				["lemon and sugar", "pan", "Das kommt auf den Pfannkuchen."],
				["fireworks", "fire", "*Fireworks* leuchten im November am Himmel."],
				["a big fire", "fire", "*Bonfire* heißt großes Feuer im Freien."],
				["presents in the morning", "xmas", "Die Geschenke gibt es am 25. Dezember."],
				["roast dinner", "xmas", "Das ist das Festessen mit Braten."],
			],
			"Drei Feste, sechs Karten, alles richtig.",
		),
		place(
			"rows",
			"Wann ist das?",
			"Lege das Fest neben die Zeit im Jahr.",
			[
				["feb", "Februar oder März", "time"],
				["may", "Montag im Mai", "time"],
				["nov", "5. November", "time"],
				["dec", "25. Dezember", "time"],
			],
			[
				["Pancake Day", "feb", "Es ist das erste Fest auf der Reise durchs Jahr."],
				["bank holiday", "may", "Der freie Montag macht das Wochenende lang."],
				["Bonfire Night", "nov", "Im Herbst wird es früh dunkel. Gut für Feuerwerk."],
				["Christmas Day", "dec", "Das kennst du auch aus Deutschland."],
			],
			"Dein britischer Kalender ist voll.",
		),
		mark(
			"chat",
			"Wer kennt sich aus?",
			"Zwei Aussagen stimmen nicht. Tipp sie an.",
			[
				["On Bonfire Night we watch fireworks.", "Stimmt, am Abend gibt es Feuerwerk."],
				["Pancake Day is in summer.", "*Pancake Day* ist im Februar oder März.", true],
				["Many families go to the seaside on a bank holiday.", "Stimmt, das lange Wochenende ist gut für Ausflüge."],
				["British children open presents on Christmas morning.", "Stimmt, am 25. Dezember."],
				["A bank holiday is a party in a bank.", "Es ist einfach ein gesetzlicher Feiertag.", true],
			],
			"Dir macht bei britischen Festen niemand etwas vor.",
		),
	],
	tips: [
		"Der Name des Festes verrät es schon.",
		"Das Wort bedeutet auch „Geldinstitut“.",
		"Es ist der Monat vor dem Dezember.",
	],
	slips: [
		"*Christmas crackers* sind Knallbonbons an Weihnachten.",
		"Nudeln gab es in der Schulmensa in Leeds.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Austauschfamilie schreibt: *Come in early November and bring a warm jacket!* Welches Fest ist gemeint?",
			"Bonfire Night",
			[
				["Pancake Day", "*Pancake Day* ist im Februar oder März."],
				["Christmas Day", "Weihnachten ist Ende Dezember."],
			],
			"Anfang November wird draußen gefeiert.",
		),
		tap(
			"t2",
			"Was ist an Weihnachten in vielen britischen Familien anders als in Deutschland?",
			["They have presents.", "They open presents on 25 December.", "They meet grandparents."],
			[1],
			"In Deutschland gibt es Geschenke oft schon am 24. Dezember.",
		),
		type(
			"t3",
			"Ergänze: *We make ___ with lemon and sugar.*",
			["pancakes", "a pancake"],
			"Am *Pancake Day* gibt es *pancakes*.",
		),
	],
	again: "Den Festkalender noch einmal lesen",
	jobs: [
		"Beschreibe dein Lieblingsfest: Wann ist es, was esst ihr, was macht ihr?",
		"Vergleiche ein Fest in Großbritannien und Deutschland in vier Sätzen.",
	],
	starts: ["My favourite festival is …", "We eat …", "In Great Britain …", "In Germany …"],
	card: "Fireworks tonight! Happy Bonfire Night from Wales!",
};

const inviting: StudioLesson = {
	id: "e5m-invitations-letters",
	topic: "Eine Einladung schreiben",
	ownText: true,
	picture: invitation,
	explore: {
		kind: "beats",
		calls: ["Anrede", "Wann?", "Wo?", "Gruß"],
		captions: [
			"Oliver lädt zur Party ein. Seine Karte ist noch leer.",
			"*Dear Ben,* So beginnt der Brief.",
			"*Saturday, 3 p.m.* Tag und Uhrzeit gehören zusammen.",
			"*18 Park Road.* Jetzt weiß Ben, wohin er kommt.",
			"*Best wishes, Oliver.* Fertig ist die Einladung!",
		],
	},
	finalLook: "4",
	hook: "Oliver hat Geburtstag. Hilf ihm: Was muss in die Einladung?",
	found: "Anrede, Wann, Wo und Gruß: Fehlt ein Teil, steht der Gast vor der falschen Tür.",
	pieces: [
		{
			kind: "text",
			title: "Anfang und Ende",
			look: "1",
			text: "Eine Einladung beginnt mit *Dear* und dem Namen. Am Ende steht ein Gruß und dein Name.",
			chips: [[c("subject", "Dear Ben,")], [c("object", "Best wishes,"), c("object", "Love,"), c("object", "See you soon!")]],
		},
		{
			kind: "text",
			title: "Was, wann, wo?",
			look: "3",
			text: "In der Mitte stehen die wichtigen Angaben. Sag auch, was der Gast mitbringen soll.",
			chips: [
				[c("subject", "It’s my birthday!", "Was?")],
				[c("time", "on Saturday at 3 p.m.", "Wann?"), c("place", "at 18 Park Road", "Wo?")],
				[c("owner", "Please bring your football shoes.", "Mitbringen")],
			],
		},
		{
			kind: "text",
			title: "Die Einkaufsliste",
			text: "Eine Liste ist nur für dich. Da genügen Stichworte ohne Sätze.",
			chips: [[c("object", "12 paper cups"), c("object", "apples"), c("object", "candles")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Bau die Einladung",
			"Bringe die Teile in die richtige Reihenfolge.",
			[
				["s1", "Anrede", "subject"],
				["s2", "Was?", "verb"],
				["s3", "Wann und wo?", "time"],
				["s4", "Mitbringen", "owner"],
				["s5", "Gruß", "object"],
			],
			[
				["Dear Zara,", "s1", "Mit *Dear* sprichst du Zara an."],
				["Please come to my film night!", "s2", "Hier steht, was du planst."],
				["It is on Friday at 6 p.m. at 4 Green Street.", "s3", "Tag, Uhrzeit und Adresse stehen hier."],
				["Please bring a pillow.", "s4", "Das soll Zara mitbringen."],
				["Love, Mia", "s5", "Gruß und Name stehen am Ende."],
			],
			"Diese Einladung kann in die Post.",
		),
		place(
			"boxes",
			"Liste oder Einladung?",
			"Wohin gehört die Zeile?",
			[
				["list", "Einkaufsliste", "object"],
				["card", "Einladung", "subject"],
			],
			[
				["2 bottles of lemonade", "list", "Eine Menge zum Einkaufen, kein Satz."],
				["birthday candles", "list", "Nur ein Stichwort."],
				["apples, biscuits", "list", "Nur Stichworte."],
				["Dear Sam,", "card", "Eine Liste hat keine Anrede."],
				["Please write back by Thursday.", "card", "Das ist eine Bitte an den Gast."],
				["See you on Saturday!", "card", "So verabschiedest du dich vom Gast."],
			],
			"Zwei Textsorten sauber getrennt.",
		),
		mark(
			"text",
			"Was fehlt Ben?",
			"Ben will zu Oliver. Tipp auf die drei Angaben, die er zum Hinkommen braucht.",
			[
				["It’s my eleventh birthday!", "Schön, hilft aber nicht beim Hinkommen."],
				["Saturday", "Der Tag ist wichtig.", true],
				["at 3 p.m.", "Die Uhrzeit ist wichtig.", true],
				["at 18 Park Road", "Die Adresse ist wichtig.", true],
				["We want to have cake.", "Lecker, hilft aber nicht beim Hinkommen."],
				["Best wishes", "Das ist nur der Gruß."],
			],
			"Tag, Uhrzeit, Ort: Ben kommt pünktlich an.",
		),
	],
	tips: [
		"Such den Satz mit *Please bring …*",
		"Schau auf die Uhrzeit in der Einladung.",
		"Der Gruß besteht aus zwei Wörtern, das erste heißt „beste“.",
	],
	slips: [
		"Die Becher stehen auf Olivers eigener Einkaufsliste.",
		"Um den Kuchen kümmert sich Oliver.",
	],
	transfer: [
		choice(
			"t1",
			"In einer Einladung steht: *Come to my party on Sunday at 2 p.m. Love, Ella.* Was fehlt?",
			"~der Ort",
			[
				["~die Uhrzeit", "Da steht *2 p.m.*"],
				["~der Tag", "Da steht *Sunday*."],
			],
			"Ohne Adresse findet niemand hin.",
		),
		tap(
			"t2",
			"Welche zwei Zeilen passen an das Ende einer Einladung?",
			["Dear Leo,", "See you soon!", "12 paper cups", "Best wishes, Ruby"],
			[1, 3],
			"Am Ende stehen Gruß und Name.",
		),
		type(
			"t3",
			"Ergänze die Anrede: *___ Mia, please come to my party!*",
			["Dear", "Hi", "Hello"],
			"In einem Brief steht meist *Dear*.",
		),
		choice(
			"t4",
			"*Write back by Thursday!* Was sollst du tun?",
			"~bis Donnerstag antworten",
			[
				["~am Donnerstag zur Party kommen", "*Write back* heißt zurückschreiben."],
				["~einen Donnerstag lang schreiben", "*By* heißt bis."],
			],
			"*By Thursday* bedeutet: spätestens am Donnerstag.",
		),
	],
	again: "Olivers Einladung noch einmal lesen",
	jobs: [
		"Schreib eine Liste mit fünf Dingen und eine kurze Zusage an Oliver.",
		"Schreib eine eigene Einladung mit mindestens 50 Wörtern.",
	],
	starts: ["Dear …,", "Please come to …", "It is on … at …", "Please bring …", "Best wishes,"],
	card: "Dear friend, please come to my party on Saturday!",
};

const mediation: StudioLesson = {
	id: "e5m-mediation-messages",
	topic: "Auf Deutsch weitersagen",
	ownText: true,
	picture: snackBoard,
	explore: {
		kind: "choose",
		options: [
			{ text: "Fish and chips", say: "„Fisch mit Pommes kostet sechs Pfund, Opa.“", at: [552, 119, 27, 222] },
			{ text: "Apple pie", say: "„Ein Stück Apfelkuchen kostet drei Pfund.“", at: [552, 177, 27, 222] },
			{ text: "Hot tea", say: "„Ein heißer Tee kostet zwei Pfund.“", at: [552, 235, 27, 222] },
			{ text: "Family meal deal", say: "„Zweimal Fisch mit Pommes und zwei Tee kosten zusammen nur 14 Pfund!“", at: [552, 293, 27, 222] },
		],
	},
	finalLook: "4",
	hook: "Opa kann kein Englisch und hat Hunger. Tipp auf die Tafel und hilf ihm!",
	found: "Du hast nicht jedes Wort übersetzt, sondern gesagt, was Opa wissen will.",
	pieces: [
		{
			kind: "text",
			title: "Wer fragt was?",
			text: "Überlege zuerst: Wer braucht meine Hilfe, und was genau will die Person wissen?",
			chips: [[c("subject", "~Opa"), c("owner", "~Preise")], [c("subject", "~Mama"), c("time", "~Tag und Uhrzeit")]],
		},
		{
			kind: "text",
			title: "Sinn statt Wörter",
			text: "*Come for tea* heißt nicht nur „komm für Tee“. Sag es so, wie man es auf Deutsch sagt: „Sie lädt uns zum Tee ein.“",
			chips: [[c("object", "Come for tea!")], [c("owner", "~Sie lädt uns zum Tee ein.")]],
		},
		{
			kind: "text",
			title: "Alles Wichtige dabei?",
			text: "Prüfe am Ende Preise, Tag, Uhrzeit, Ort und was man mitbringen soll.",
			chips: [[c("time", "~Sonntag, 16 Uhr"), c("owner", "~warme Jacken")]],
		},
	],
	rounds: [
		mark(
			"text",
			"Was muss Mama wissen?",
			"Das ist Aunt Kates Nachricht. Tipp die vier wichtigen Stellen an.",
			[
				["Hi!", "Eine Begrüßung musst du nicht weitersagen."],
				["Please come for tea", "Das ist die Einladung.", true],
				["at 4 p.m.", "Die Uhrzeit ist wichtig.", true],
				["on Sunday.", "Der Tag ist wichtig.", true],
				["Bring warm jackets", "Das sollt ihr mitbringen.", true],
				["because …", "Das ist nur ein Bindewort."],
			],
			"Mit diesen vier Punkten weiß Mama Bescheid.",
		),
		mixer(
			"Sag es Mama",
			"Welcher deutsche Satz trifft den Sinn?",
			null,
			[
				["Please come for tea.", [
					["~Tante Kate lädt uns zum Tee ein.", "So sagt man es auf Deutsch.", true],
					["~Bitte komm für Tee.", "Das ist Wort für Wort übersetzt und klingt schief."],
				]],
				["At 4 p.m. on Sunday.", [
					["~Am Sonntag um 16 Uhr.", "*p.m.* heißt nachmittags.", true],
					["~Am Samstag um 4 Uhr früh.", "*Sunday* ist Sonntag, *p.m.* ist nachmittags."],
				]],
				["Bring warm jackets.", [
					["~Wir sollen warme Jacken mitnehmen.", "Das ist die Bitte an euch.", true],
					["~Sie bringt uns warme Jacken.", "Die Jacken sollt ihr selbst mitbringen."],
				]],
			],
			"Mama ist im Bild und sucht schon die Jacken.",
		),
		place(
			"rows",
			"Antworten für Opa",
			"Lege die richtige Antwort neben Opas Frage.",
			[
				["a", "Was kostet ein Tee?", "owner"],
				["b", "Und der Kuchen?", "object"],
				["c", "Was ist im Angebot?", "place"],
				["d", "Was kostet das Angebot?", "time"],
			],
			[
				["~zwei Pfund", "a", "Such *Hot tea* auf der Tafel."],
				["~drei Pfund", "b", "Such *Apple pie* auf der Tafel."],
				["~zweimal Fisch mit Pommes, zwei Tee", "c", "Such *Family meal deal*."],
				["~14 Pfund", "d", "Das ist die größte Zahl auf der Tafel."],
			],
			"Opa bestellt das Familienangebot und sagt danke.",
		),
	],
	tips: [
		"Such in der Notiz den Satz mit *Bring*.",
		"Schau auf der Tafel in die Zeile *Hot tea*.",
		"*Sunday* ist der letzte Tag der Woche.",
	],
	slips: [
		"Der Apfelkuchen steht auf der Tafel am Imbiss, nicht in der Notiz.",
		"14 Pfund kostet das Angebot am Imbiss.",
	],
	transfer: [
		choice(
			"t1",
			"Am Museum steht: *Closed on Mondays.* Deine Oma möchte am Montag hin. Was sagst du?",
			"~Montags ist das Museum zu, Oma.",
			[
				["~Das Museum heißt Montag, Oma.", "*Closed* heißt geschlossen."],
				["~Montags kostet es nichts, Oma.", "Vom Preis steht nichts auf dem Schild."],
			],
			"Sag Oma genau das, was für ihren Plan wichtig ist.",
		),
		tap(
			"t2",
			"Dein Vater fragt nur: „Wann fährt der Bus?“ Welcher Teil hilft ihm?",
			["Bus 12 to the castle", "leaves at 9:40", "tickets £4", "no dogs, please"],
			[1],
			"*Leaves* heißt fährt ab. Mehr will er nicht wissen.",
		),
		type(
			"t3",
			"Opa nimmt zweimal *Apple pie* für je £3. Wie viele Pfund zahlt er? Schreib die Zahl.",
			["6", "sechs", "6 Pfund"],
			"2 · 3 = 6.",
		),
	],
	again: "Die Preistafel und die Notiz noch einmal lesen",
	jobs: [
		"Sag Opa auf Deutsch die drei wichtigsten Preise.",
		"Erkläre Mama in drei bis vier Sätzen Aunt Kates Nachricht.",
	],
	starts: ["~Opa, einmal …", "~Es gibt auch …", "~Mama, Tante Kate …", "~Wir sollen …"],
	card: "Two fish and chips and two teas, please!",
};

const poems: StudioLesson = {
	id: "e5m-riddles-rhymes-stories",
	topic: "Reime und Rätsel",
	picture: birdPoem,
	explore: {
		kind: "beats",
		calls: ["Zeile 1", "Zeile 2", "Zeile 3", "Zeile 4"],
		captions: [
			"Es ist früh am Morgen. Das Kind schläft noch.",
			"Ein kleiner Vogel mit gelbem Schnabel, *bill*.",
			"Er hüpft auf das Fensterbrett, *sill*. Hörst du den Reim?",
			"Er schaut mit einem Auge herüber und sagt, *said* …",
			"… *sleepy-head!* Das heißt Schlafmütze. *Said* und *head* reimen sich.",
		],
	},
	finalLook: "4",
	hook: "Wer weckt hier wen? Hol das Gedicht Zeile für Zeile ins Bild.",
	found: "*Bill* und *sill*, *said* und *head*: Immer zwei Zeilen reimen sich.",
	pieces: [
		{
			kind: "text",
			title: "Reime hört man",
			text: "*Said* und *head* sehen verschieden aus und klingen gleich. Lies Reime deshalb immer laut.",
			chips: [[c("subject", "bill"), c("subject", "sill")], [c("owner", "said"), c("owner", "head")], [c("place", "tree"), c("place", "see")]],
		},
		{
			kind: "text",
			title: "So baust du ein Rätsel",
			look: "1",
			text: "Sag, wie das Tier aussieht, was es hat und wo es lebt. Am Ende steht immer dieselbe Frage.",
			chips: [
				[c("subject", "I am"), c("object", "grey.")],
				[c("subject", "I have got"), c("object", "big ears.")],
				[c("owner", "What am I?")],
			],
		},
		{
			kind: "text",
			title: "Wörter tauschen",
			look: "2",
			text: "Tausche in einem Gedicht Tier, Farbe und Ort aus. Das Muster bleibt, und du hast ein neues Gedicht.",
			chips: [
				[c("subject", "A birdie"), c("verb", "hopped"), c("place", "upon the window sill.")],
				[c("subject", "A kitten"), c("verb", "sat"), c("place", "upon the little hill.")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Reimpaare",
			"Welche Wörter reimen sich?",
			[
				["a", "tree", "place"],
				["b", "*bird*", "subject"],
				["c", "bread", "owner"],
				["d", "bill", "object"],
				["e", "*cat*", "time"],
			],
			[
				["see", "a", "Beide haben am Ende das lange /iː/."],
				["word", "b", "Sprich beide laut: Sie klingen am Ende gleich."],
				["head", "c", "*Bread* und *head* haben das kurze /e/."],
				["hill", "d", "Nur der erste Laut ist anders."],
				["hat", "e", "Nur der erste Laut ist anders."],
			],
			"Fünf Paare, die gut klingen!",
		),
		mixer(
			"Wer bin ich?",
			"Lies das Rätsel und wähle das Tier.",
			null,
			[
				["I am white and I give wool. What am I?", [
					["a sheep", "Schafe geben Wolle.", true],
					["a horse", "Pferde geben keine Wolle."],
				]],
				["I am small and grey. I love cheese. What am I?", [
					["a mouse", "Klein, grau und verrückt nach Käse, jedenfalls in Geschichten.", true],
					["an elephant", "Grau stimmt, aber klein ist er nicht."],
				]],
				["I have got four legs and I say miaow. What am I?", [
					["a cat", "*Miaow* heißt miau.", true],
					["a dog", "Hunde sagen auf Englisch *woof*."],
				]],
			],
			"Drei Rätsel gelöst. Jetzt fehlt nur noch deins!",
		),
		place(
			"line",
			"Dein Gedicht",
			"Setze die Wörter so ein, dass sich je zwei Zeilen reimen.",
			[
				["a", "A little cat with fur so", "object"],
				["b", "Sat upon the garden", "place"],
				["c", "It looked at me and softly", "verb"],
				["d", "“Good morning, little", "owner"],
			],
			[
				["fair", "a", "Gesucht ist ein Wort, das sich auf *chair* reimt."],
				["chair", "b", "Worauf sitzt eine Katze im Garten?"],
				["said:", "c", "Die Katze spricht. Das Wort reimt sich auf *head*."],
				["sleepy-head!”", "d", "Die Schlafmütze kommt zum Schluss."],
			],
			"Dein erstes englisches Gedicht. Lies es laut!",
			{ fresh: ["b", "c", "d"] },
		),
	],
	tips: [
		"Welches Tier ist grau und hat große Ohren?",
		"Das Wort steht am Ende der zweiten Zeile.",
		"Die „Schlafmütze“ besteht aus *sleepy* und einem Körperteil.",
	],
	slips: [
		"Der gelbe Vogel gehört nicht in das Rätsel. Lies noch einmal die Farbe.",
		"Eine Maus lebt auch bei uns, und sie ist klein.",
	],
	transfer: [
		choice(
			"t1",
			"Welches Wort passt? *I have got a little hen. She lays an egg for my friend …*",
			"Ben",
			[
				["Tom", "*Tom* klingt am Ende anders als *hen*."],
				["Sue", "*Sue* klingt am Ende anders als *hen*."],
			],
			"*Hen* und *Ben* reimen sich.",
		),
		tap(
			"t2",
			"Welche zwei Wörter reimen sich?",
			["green", "blue", "seen", "said", "say"],
			[0, 2],
			"*Green* und *seen* enden gleich.",
		),
		type(
			"t3",
			"Ergänze die letzte Zeile des Rätsels: *I am green and I can jump. What ___ I?*",
			["am"],
			"Die Frage heißt immer *What am I?*",
		),
	],
	again: "Das Gedicht und das Rätsel noch einmal lesen",
	jobs: [
		"Schreib ein Tier-Rätsel mit drei Sätzen und der Frage am Ende.",
		"Tausche im Gedicht Tier, Farbe und Ort aus und schreib es neu.",
	],
	starts: ["I am …", "I have got …", "I live …", "What am I?"],
	card: "Good morning, sleepy-head! The sun is on the window sill.",
};

export const LEISURE = [hobby, wishes, festivals, inviting, mediation, poems];
