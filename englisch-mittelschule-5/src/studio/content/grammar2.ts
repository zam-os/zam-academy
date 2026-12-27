// Last stop, Edinburgh: what verbs do in statements, questions, orders and
// stories about the past.
import {
	askTheWay,
	commands,
	habitTrain,
	museum,
	pastJumps,
	sJumps,
} from "../scenes/edinburgh";
import type { StudioLesson } from "../types";
import { c, choice, mark, place, shunt, talk, tap, type } from "./make";

const habits: StudioLesson = {
	id: "e5m-simple-present-statements",
	topic: "Gewohnheiten: Das s muss mit",
	picture: habitTrain,
	explore: {
		kind: "beats",
		calls: ["Jetzt geht Tim", "Er macht es immer", "Und wie ist er?"],
		captions: [
			"Leo sagt: *I walk the dog.*",
			"*Tim walks the dog.* Das goldene s springt an das Verb!",
			"*Always* heißt immer. Es steht vor dem Verb *walks*.",
			"Bei *is* ist es anders: *always* steht dahinter.",
		],
	},
	finalLook: "2",
	hook: "Das goldene s wartet auf seinen Einsatz. Bei wem springt es ans Verb?",
	found: "*I walk*, aber *Tim walks*. Bei *he, she, it* muss das s mit.",
	pieces: [
		{
			kind: "text",
			title: "Wann du es brauchst",
			text: "Das *simple present* erzählt, was du oft, immer oder jeden Tag machst.",
			chips: [[c("time", "every day"), c("time", "on Mondays"), c("time", "always")]],
		},
		{
			kind: "text",
			title: "he, she, it: Das s muss mit",
			look: "1",
			text: "Nach Zischlauten und nach o hängst du *-es* an. Aus *have* wird *has*.",
			chips: [
				[c("subject", "Ben"), c("verb", "play**s**.")],
				[c("subject", "She"), c("verb", "watch**es**"), c("object", "TV.")],
				[c("subject", "He"), c("verb", "go**es**"), c("place", "to school.")],
				[c("subject", "Lea"), c("verb", "**has**"), c("object", "lunch.")],
			],
		},
		{
			kind: "text",
			title: "Von nie bis immer",
			look: "3",
			text: "Diese Wörter stehen vor dem Verb. Nur bei *am, is, are* stehen sie dahinter.",
			chips: [
				[c("time", "never", "nie"), c("time", "sometimes", "manchmal")],
				[c("time", "often", "oft"), c("time", "always", "immer")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Mit s oder ohne?",
			"Lege jede Person zur passenden Form.",
			[
				["walk", "*walk*", "subject"],
				["walks", "*walks*", "verb"],
			],
			[
				["we", "walk", "Das s gibt es nur bei *he, she, it*."],
				["you", "walk", "Das s gibt es nur bei *he, she, it*."],
				["my friends", "walk", "Freunde sind *they*: kein s."],
				["my sister", "walks", "Deine Schwester ist *she*."],
				["Tim", "walks", "Tim ist *he*."],
				["the dog", "walks", "Der Hund ist *it*."],
			],
			"Das goldene s landet immer richtig.",
		),
		place(
			"train",
			"Der Immer-Zug",
			"Baue den Satz: Sophie macht immer ihre Hausaufgaben.",
			[
				["s", "Wer?", "subject"],
				["f", "Wie oft?", "time"],
				["v", "Verb", "verb"],
				["o", "Was?", "object"],
			],
			[
				["Sophie", "s", "Die Person führt den Zug an."],
				["always", "f", "*Always* steht vor dem Verb."],
				["does", "v", "Das Verb kommt nach *always*."],
				["her homework.", "o", "Das steht am Ende."],
			],
			"*Sophie always does her homework.* Perfekt!",
		),
		mark(
			"text",
			"Tims Woche",
			"In drei Teilen fehlt eine Endung oder sie ist falsch. Tipp sie an.",
			[
				["Tim gets up at seven.", "Richtig: *gets* mit s."],
				["He go to school by bike.", "Bei *he* heißt es *goes*.", true],
				["He sometimes plays football.", "Richtig: *plays* mit s."],
				["His dog sleep under the sofa.", "Der Hund ist *it*: *sleeps*.", true],
				["He watchs TV.", "Nach ch kommt *-es*: *watches*.", true],
				["His parents watch TV too.", "Richtig: Eltern sind *they*, kein s."],
			],
			"Tims Woche ist wieder in Ordnung.",
		),
	],
	tips: [
		"Emily ist *she*. Nach ch folgt *-es*. Und *always* steht vor dem Verb.",
		"Nach dem o von *go* folgen zwei Buchstaben.",
		"Aus *have* wird bei *she* ein kurzes Wort mit drei Buchstaben.",
	],
	slips: [
		"Nach ch reicht ein s nicht, und *always* steht falsch.",
		"Bei Emily fehlt die Endung am Verb.",
	],
	bonus: [
		choice(
			"t1",
			"Wo steht *never* richtig?",
			"Ben is never late.",
			[
				["Ben never is late.", "Bei *is* steht das Wort dahinter."],
				["Never Ben is late.", "Am Satzanfang steht die Person."],
			],
			"Bei *am, is, are* steht das Häufigkeitswort dahinter: *Ben is never late.*",
		),
		tap(
			"b1",
			"In fünf Sätzen im *simple present* stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"My dad always drinks tea in the morning.",
				"Tom tries every new game.",
				"My mum often read a book in the evening.",
				"My friends play football in the park.",
				"Our bus never is late on Mondays.",
			],
			[2, 4],
			"*My mum* ist *she* und braucht das s (*often reads*), und bei *is* steht *never* dahinter (*Our bus is never late*).",
		),
	],
	again: "Tims Woche noch einmal lesen",
	jobs: [
		"Drei Sätze über deine Woche mit *often, sometimes* und *always*.",
		"Beschreibe den Alltag einer anderen Person mit vier Verben.",
	],
	starts: ["I always …", "I often …", "My sister gets up …", "She never …"],
	card: "Tim always walks the dog. Rain or sun!",
};

const doDoes: StudioLesson = {
	id: "e5m-simple-present-do-does",
	topic: "Fragen und verneinen: do, does",
	picture: sJumps,
	explore: {
		kind: "beats",
		calls: ["Verneine den Satz", "Mach eine Frage", "Antworte kurz"],
		captions: [
			"*Leo rides a bike.* Das goldene s sitzt am Verb.",
			"*Leo doesn’t ride.* Das s ist zu *doesn’t* gesprungen.",
			"*Does Leo ride a bike?* Jetzt trägt *Does* das s.",
			"*Yes, he does.* Das s bleibt beim Helfer.",
		],
	},
	finalLook: "1",
	hook: "In jedem Satz gibt es nur ein goldenes s. Wohin springt es?",
	found: "*Does* und *doesn’t* tragen das s. Das Verb dahinter braucht keins mehr.",
	pieces: [
		{
			kind: "text",
			title: "Nein sagen",
			text: "Vor das Verb kommt *don’t*. Bei *he, she, it* heißt es *doesn’t*.",
			chips: [
				[c("subject", "I"), c("helper", "don’t"), c("verb", "like"), c("object", "tea.")],
				[c("subject", "She"), c("helper", "doesn’t"), c("verb", "like"), c("object", "tea.")],
			],
		},
		{
			kind: "text",
			title: "Fragen",
			look: "2",
			text: "*Do* oder *Does* zieht die Frage. Danach kommen Person und Grundform.",
			chips: [
				[c("helper", "Do"), c("subject", "you"), c("verb", "play"), c("object", "football?")],
				[c("helper", "Does"), c("subject", "Ben"), c("verb", "play"), c("object", "football?")],
			],
		},
		{
			kind: "text",
			title: "Kurz antworten",
			look: "3",
			text: "In der Antwort steht derselbe Helfer wie in der Frage.",
			chips: [[c("object", "Yes,"), c("subject", "I"), c("helper", "do.")], [c("object", "No,"), c("subject", "he"), c("helper", "doesn’t.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"don’t oder doesn’t?",
			"Welcher Helfer passt zur Person?",
			[
				["dont", "*don’t*", "subject"],
				["doesnt", "*doesn’t*", "verb"],
			],
			[
				["I", "dont", "*I* gehört nicht zu *he, she, it*."],
				["we", "dont", "*We* gehört nicht zu *he, she, it*."],
				["my parents", "dont", "Eltern sind *they*."],
				["Anna", "doesnt", "Anna ist *she*."],
				["the cat", "doesnt", "Die Katze ist *it*."],
				["your brother", "doesnt", "Dein Bruder ist *he*."],
			],
			"Alle Helfer sind verteilt.",
		),
		place(
			"train",
			"Does fährt vorn",
			"Baue die Frage: Spielt sie Tennis?",
			[
				["a", "Helfer", "helper"],
				["b", "Wer?", "subject"],
				["c", "Verb", "verb"],
				["d", "Was?", "object"],
			],
			[
				["Does", "a", "Der Helfer zieht den Frage-Zug."],
				["she", "b", "Nach dem Helfer kommt die Person."],
				["play", "c", "Das Verb steht in der Grundform."],
				["tennis?", "d", "Das Spiel steht am Ende."],
			],
			"*Does she play tennis?* Freie Fahrt!",
		),
		mark(
			"text",
			"Ein s zu viel",
			"In drei Sätzen stimmt etwas nicht. Tipp sie an.",
			[
				["Does she like winter?", "Richtig: Das s steckt in *Does*."],
				["Does Leo walks to school?", "*Does* hat schon das s: *walk*.", true],
				["He doesn’t like carrots.", "Richtig: *doesn’t* und Grundform."],
				["She doesn’t plays the piano.", "*Doesn’t* hat schon das s: *play*.", true],
				["Do you live here?", "Richtig: *Do* passt zu *you*."],
				["My dog don’t like rain.", "Der Hund ist *it*: *doesn’t*.", true],
			],
			"Nur ein goldenes s pro Satz. Gut aufgepasst!",
		),
	],
	tips: [
		"Leo ist *he*. Das s steckt nur im Helfer.",
		"Eine Katze ist *it*.",
		"Freunde sind mehrere, also *they*.",
	],
	slips: [
		"*Does* und *walks*: Hier gibt es zweimal ein s.",
		"Zu Leo gehören *Does* und *doesn’t*.",
	],
	bonus: [
		choice(
			"t1",
			"*Do your friends like music?* Welche Antwort passt?",
			"Yes, they do.",
			[
				["Yes, they like.", "In der Kurzantwort steht der Helfer."],
				["Yes, they does.", "Zu *they* gehört *do*."],
			],
			"Die Kurzantwort wiederholt den Helfer *do* aus der Frage (zu *they* gehört *do*): *Yes, they do.*",
		),
		tap(
			"b1",
			"In fünf Sätzen mit *do* und *does* stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"Do your sister go to school by bus?",
				"Mia doesn’t plays the guitar.",
				"My brother doesn’t like rain.",
				"Does Tom watch films on Fridays? – Yes, he does.",
				"We don’t live near the station.",
			],
			[0, 1],
			"*Your sister* ist *she* (*Does your sister go …?*), und nach *doesn’t* steht die Grundform ohne s (*doesn’t play*).",
		),
	],
	again: "Die Umfrage in der 5. Klasse noch einmal lesen",
	jobs: [
		"Verneine drei Sätze und mach Fragen daraus: Mia, du, Tom.",
		"Schreib ein Interview mit drei Fragen über Essen, Schule oder Hobbys.",
	],
	starts: ["Do you …?", "Does Mia …?", "Yes, she does.", "No, I don’t."],
	card: "Does Leo ride a bike? Yes, he does. Very fast!",
};

const wh: StudioLesson = {
	id: "e5m-wh-questions",
	topic: "Fragewörter",
	picture: askTheWay,
	explore: {
		kind: "beats",
		calls: ["Fragewort", "Helfer", "Person", "Verb"],
		captions: [
			"Wo wohnt Callum? Der Frage-Zug ist noch leer.",
			"*Where* steht ganz vorn. Es fragt nach dem Ort.",
			"*Does* ist der Helfer.",
			"Dann kommt die Person: *Callum*.",
			"Zuletzt das Verb: *live*. Callum ruft: *In Edinburgh!*",
		],
	},
	finalLook: "4",
	hook: "Ich möchte wissen, wo Callum wohnt. Häng vier Wagen an die Lok!",
	found: "Fragewort, Helfer, Person, Verb: In dieser Reihenfolge fährt der Frage-Zug.",
	pieces: [
		{
			kind: "text",
			title: "Sechs Fragewörter",
			look: "1",
			text: "Achtung, Falle: *Who* heißt wer, *where* heißt wo.",
			chips: [
				[c("subject", "who", "wer"), c("object", "what", "was"), c("place", "where", "wo")],
				[c("time", "when", "wann"), c("owner", "why", "warum"), c("verb", "how", "wie")],
			],
		},
		{
			kind: "text",
			title: "Mit Helfer",
			text: "Vor der Person steht *do* oder *does*. Das Verb bleibt in der Grundform.",
			chips: [[c("place", "Where"), c("helper", "do"), c("subject", "you"), c("verb", "live?")]],
		},
		{
			kind: "text",
			title: "Mit am, is, are",
			look: "2",
			text: "Bei *am, is, are* brauchst du keinen anderen Helfer.",
			chips: [[c("time", "When"), c("helper", "is"), c("subject", "the club?")]],
		},
		{
			kind: "text",
			title: "Warum? Darum!",
			text: "Auf *Why* antwortest du mit *because*.",
			chips: [[c("owner", "Why"), c("helper", "do"), c("subject", "you"), c("verb", "run?")], [c("owner", "Because"), c("subject", "I"), c("verb", "am"), c("object", "late!")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Frage und Antwort",
			"Lege das passende Fragewort neben die Antwort.",
			[
				["who", "*Mr Hall.*", "subject"],
				["where", "*In Wales.*", "place"],
				["when", "*On Wednesdays.*", "time"],
				["what", "*The guitar.*", "object"],
				["why", "*Because it is fun.*", "owner"],
			],
			[
				["Who?", "who", "Mr Hall ist eine Person."],
				["Where?", "where", "Wales ist ein Ort."],
				["When?", "when", "Mittwoch ist eine Zeit."],
				["What?", "what", "Eine Gitarre ist ein Ding."],
				["Why?", "why", "*Because* nennt einen Grund."],
			],
			"Fünf Antworten, fünf Fragewörter.",
		),
		place(
			"train",
			"Der lange Frage-Zug",
			"Baue die Frage: Wann beginnt die Schule?",
			[
				["q", "Fragewort", "time"],
				["h", "Helfer", "helper"],
				["s", "Wer oder was?", "subject"],
				["v", "Verb", "verb"],
			],
			[
				["When", "q", "Das Fragewort steht ganz vorn."],
				["does", "h", "Nach dem Fragewort kommt der Helfer."],
				["school", "s", "Danach kommt, worum es geht."],
				["start?", "v", "Das Verb steht am Ende, ohne s."],
			],
			"*When does school start?* Abfahrt!",
		),
		talk(
			"Interview mit Callum",
			"Lies Callums Antwort. Welche Frage hast du gestellt?",
			"callum",
			"leo",
			[
				["… I live in Edinburgh.", [
					["Where do you live?", "Die Antwort nennt einen Ort.", true],
					["Who do you live?", "*Who* fragt nach einer Person."],
				]],
				["… At nine o’clock.", [
					["When does your school start?", "Die Antwort nennt eine Zeit.", true],
					["Where is your school?", "Die Antwort nennt keinen Ort."],
				]],
				["… Because my friends are there!", [
					["Why do you like the club?", "*Because* beantwortet *Why*.", true],
					["What is the club?", "Die Antwort nennt einen Grund, kein Ding."],
				]],
			],
			"Good questions, Leo!",
			"Drei Fragen passend zur Antwort. Wie ein echter Reporter!",
		),
	],
	tips: [
		"„Wo“ heißt nicht *who*. Und nach dem Fragewort kommt der Helfer.",
		"Die Antwort nennt eine Person: Maya.",
		"Die Antwort beginnt mit *Because*.",
	],
	slips: [
		"*Who* klingt wie „wo“, heißt aber wer.",
		"Hier fehlt der Helfer *do*.",
	],
	bonus: [
		type(
			"t2",
			"Ergänze das Fragewort: *___ is your birthday? – In June.*",
			["When"],
			"Die Antwort *In June* nennt eine Zeit, deshalb fragst du mit *When*.",
		),
		tap(
			"b1",
			"In fünf W-Fragen stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"When does the school bus leave?",
				"How old is your little brother?",
				"Why do you like English?",
				"Where does your uncle works?",
				"What play your friends on Saturdays?",
			],
			[3, 4],
			"Nach *does* steht die Grundform (*Where does your uncle work?*), und bei einem Vollverb fehlt der Helfer *do* (*What do your friends play …?*).",
		),
	],
	again: "Die Fragekarten noch einmal lesen",
	jobs: [
		"Stell einem Austauschkind vier Fragen mit *who, where, when* und *why*.",
		"Erfinde ein Quiz mit vier Fragen und Antworten.",
	],
	starts: ["Where do you …?", "When does …?", "Who is …?", "Why do you …?"],
	card: "Where does Callum live? In Edinburgh, near the castle!",
};

const orders: StudioLesson = {
	id: "e5m-imperatives",
	topic: "Auffordern und verbieten",
	picture: commands,
	explore: {
		kind: "choose",
		options: [
			{ text: "Open the box!", say: "Das Verb steht vorn, und schon passiert etwas." },
			{ text: "Don’t press it!", say: "*Don’t* verbietet etwas. Der Roboter hält still." },
			{ text: "Be quiet, please!", say: "Mit *please* klingt es freundlich." },
			{ text: "Throw the ball!", say: "Wieder das Verb vorn, und der Ball fliegt." },
		],
	},
	finalLook: "4",
	hook: "Dieser Roboter hört nur auf Englisch. Gib ihm einen Befehl nach dem anderen!",
	found: "Ein Befehl beginnt mit dem Verb, ein Verbot mit *Don’t*.",
	pieces: [
		{
			kind: "text",
			title: "Tu das!",
			look: "1",
			text: "Nimm einfach die Grundform. Das gilt für eine Person und für viele.",
			chips: [[c("verb", "Close"), c("object", "the door!")], [c("verb", "Turn"), c("place", "left!")]],
		},
		{
			kind: "text",
			title: "Lass das!",
			look: "2",
			text: "Ein Verbot beginnt mit *Don’t*. Danach steht die Grundform.",
			chips: [[c("helper", "Don’t"), c("verb", "run!")], [c("helper", "Don’t"), c("verb", "forget"), c("object", "your books!")]],
		},
		{
			kind: "text",
			title: "Bitte!",
			look: "3",
			text: "*Please* macht aus dem Befehl eine Bitte. Es steht am Anfang oder am Ende.",
			chips: [[c("owner", "Please"), c("verb", "sit"), c("place", "down.")], [c("verb", "Wait"), c("place", "here,"), c("owner", "please.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Erlaubt oder verboten?",
			"Das sind Regeln im Park. Sortiere sie.",
			[
				["do", "Tu das!", "place"],
				["dont", "Lass das!", "verb"],
			],
			[
				["Walk on the path.", "do", "*Path* ist der Weg. Dort darfst du gehen."],
				["Pick up your litter.", "do", "*Litter* ist Müll. Den hebst du auf."],
				["Keep your dog on a lead.", "do", "*Lead* ist die Leine."],
				["Don’t step on the flowers.", "dont", "*Don’t* zeigt ein Verbot."],
				["Don’t feed the ducks.", "dont", "*Don’t* zeigt ein Verbot."],
			],
			"Du kennst alle Regeln im Park.",
		),
		place(
			"steps",
			"Der Weg zum Computerraum",
			"Ein neues Kind sucht den Raum. Ordne die Anweisungen.",
			[
				["s1", "zuerst", "time"],
				["s2", "dann", "time"],
				["s3", "danach", "time"],
				["s4", "am Ziel", "place"],
			],
			[
				["Go through the big gate.", "s1", "*Gate* ist das Tor. Dort fängt der Weg an."],
				["Turn right at the library.", "s2", "Erst durch das Tor, dann rechts."],
				["Go up the stairs.", "s3", "*Stairs* ist die Treppe."],
				["Open the blue door. Here we are!", "s4", "*Here we are* heißt: Da sind wir."],
			],
			"Angekommen! Das neue Kind sagt danke.",
		),
		mark(
			"text",
			"Befehle reparieren",
			"Drei Befehle sind falsch gebaut. Tipp sie an.",
			[
				["Listen to me, please!", "Richtig: Grundform und *please*."],
				["Closes the window!", "Ein Befehl steht ohne s: *Close*.", true],
				["Don’t talk now!", "Richtig: *Don’t* und Grundform."],
				["Run not in the corridor!", "Ein Verbot beginnt mit *Don’t*: *Don’t run*.", true],
				["Write your name here.", "Richtig: Grundform vorn."],
				["Doesn’t shout!", "Bei Befehlen heißt es immer *Don’t*.", true],
			],
			"Jetzt versteht der Roboter jedes Wort.",
		),
	],
	tips: [
		"Ein Verbot beginnt mit *Don’t*. Wo ist *please*?",
		"Nimm die Grundform ohne s.",
		"Der Rasen ist nass. Du sollst nicht darauf gehen.",
	],
	slips: [
		"*Not* allein reicht nicht. Es braucht *Don’t* am Anfang.",
		"In einem Befehl steht kein *You doesn’t*.",
	],
	bonus: [
		choice(
			"t1",
			"Dein kleiner Bruder will eine heiße Pfanne anfassen. Was rufst du?",
			"Don’t touch it!",
			[
				["Touch it, please!", "Dann verbrennt er sich!"],
				["You don’t touches it!", "Ein Verbot beginnt mit *Don’t*, das Verb steht ohne s."],
			],
			"Eine Warnung (verneinter Imperativ) beginnt mit *Don’t* und der Grundform: *Don’t touch it!*",
		),
		tap(
			"b1",
			"In fünf Hinweisen im Klassenzimmer stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"Open your English books, please.",
				"Not talk during the test!",
				"Listen carefully to the story.",
				"Please don’t forgets your exercise book!",
				"Close the window, please.",
			],
			[1, 3],
			"Ein Verbot beginnt mit *Don’t* (*Don’t talk*), und danach steht immer die Grundform ohne s (*don’t forget*).",
		),
	],
	again: "Die Regeln im Park noch einmal lesen",
	jobs: [
		"Schreib drei Klassenregeln: zwei mit *please*, eine mit *Don’t*.",
		"Erkläre den Weg vom Schultor zum Sportplatz in vier Sätzen.",
	],
	starts: ["Please listen …", "Don’t …", "Go …", "Turn left at …"],
	card: "Throw the ball! And don’t forget the robot.",
};

const past: StudioLesson = {
	id: "e5m-simple-past-was-were-ed",
	topic: "Gestern: was, were, -ed",
	picture: museum,
	explore: {
		kind: "choose",
		options: [
			{ text: "~das Wetter", say: "Es ist vorbei: Aus *is* wird *was*." },
			{ text: "~der Bus", say: "Aus *stop* wird *stopped*, mit doppeltem p." },
			{ text: "~die Dinosaurier", say: "Mehrere Dinosaurier: Hier heißt es *were*." },
			{ text: "~der Rucksack", say: "Aus *carry* wird *carried*. Das y verschwindet." },
		],
	},
	finalLook: "3",
	hook: "Letzten Donnerstag war Mayas Klasse im Museum. Schau dir die Fotos an. Was verraten die Verben?",
	found: "*Was, were* und die Endung *-ed* erzählen, was vorbei ist.",
	pieces: [
		{
			kind: "text",
			title: "was oder were?",
			text: "Zu *I, he, she, it* gehört *was*. Zu *you, we, they* gehört *were*.",
			chips: [[c("subject", "It"), c("helper", "was"), c("object", "sunny.")], [c("subject", "We"), c("helper", "were"), c("place", "at a castle.")]],
		},
		{
			kind: "text",
			title: "Die Endung -ed",
			look: "2",
			text: "Sie ist für alle Personen gleich. Ein s bei *he* oder *she* gibt es hier nicht.",
			chips: [[c("subject", "I / she / they"), c("verb", "walk**ed**"), c("time", "yesterday.")]],
		},
		{
			kind: "text",
			title: "Kleine Änderungen",
			look: "4",
			text: "Endet das Verb auf e, kommt nur ein d dazu. Konsonant und y wird *-ied*. Kurze Verben verdoppeln.",
			chips: [[c("verb", "like"), c("verb", "like**d**")], [c("verb", "tidy"), c("verb", "tid**ied**")], [c("verb", "stop"), c("verb", "sto**pped**")]],
		},
		{
			kind: "text",
			title: "Nicht vergessen: nicht",
			look: "1",
			text: "Verneint heißt es *wasn’t* und *weren’t*.",
			chips: [[c("subject", "It"), c("helper", "wasn’t"), c("object", "cold.")], [c("subject", "They"), c("helper", "weren’t"), c("object", "tired.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"was oder were?",
			"Welche Form passt zur Person?",
			[
				["was", "*was*", "subject"],
				["were", "*were*", "object"],
			],
			[
				["I", "was", "Zu *I* gehört *was*."],
				["the weather", "was", "Das Wetter ist *it*."],
				["my cousin", "was", "Eine Person: *he* oder *she*."],
				["we", "were", "Zu *we* gehört *were*."],
				["you", "were", "Zu *you* gehört *were*."],
				["my parents", "were", "Eltern sind *they*."],
			],
			"Alle Personen sind gut im Gestern angekommen.",
		),
		place(
			"boxes",
			"Welche Endung?",
			"Wie bildest du die Vergangenheit?",
			[
				["ed", "*-ed*", "subject"],
				["d", "nur *-d*", "place"],
				["ied", "*-ied*", "verb"],
				["pp", "doppelt und *-ed*", "owner"],
			],
			[
				["visit", "ed", "*Visited*: Am Verb ändert sich nichts."],
				["play", "ed", "*Played*: Vor dem y steht ein Vokal."],
				["like", "d", "*Liked*: Das e ist schon da."],
				["arrive", "d", "*Arrived*: Das e ist schon da."],
				["tidy", "ied", "*Tidied*: Vor dem y steht ein Konsonant."],
				["carry", "ied", "*Carried*: Vor dem y steht ein Konsonant."],
				["stop", "pp", "*Stopped*: Der Vokal ist kurz."],
			],
			"Sieben Verben, alle richtig verwandelt.",
		),
		mark(
			"text",
			"Mayas Tagebuch",
			"Drei Teile stehen nicht richtig in der Vergangenheit. Tipp sie an.",
			[
				["Last Thursday we were at the museum.", "Richtig: *we were*."],
				["The dinosaurs was huge.", "Mehrere Dinosaurier: *were*.", true],
				["We walked for two hours.", "Richtig: *walked*."],
				["A guide talk to us.", "Es war gestern: *talked*.", true],
				["The bus stoped twice.", "Mit doppeltem p: *stopped*.", true],
				["It wasn’t boring.", "Richtig verneint."],
			],
			"Mayas Tagebuch ist fehlerfrei.",
		),
	],
	tips: [
		"Zu *we* gehört *were*. Und wie viele p hat *stopped*?",
		"Eine Cousine oder ein Cousin ist eine einzelne Person.",
		"Hänge einfach *-ed* an.",
	],
	slips: [
		"Zu *we* passt *was* nicht, und *stopped* hat zwei p.",
		"*Stops* ist Gegenwart. Es geht aber um gestern.",
	],
	bonus: [
		type(
			"t2",
			"Setze *tidy* richtig ein: *Yesterday I ___ my room.*",
			["tidied"],
			"Konsonant + *y* wird im *simple past* zu *-ied*: *tidied*.",
		),
		tap(
			"t3",
			"Welche zwei Angaben passen zum *simple past*?",
			["yesterday", "every day", "last week", "on Mondays"],
			[0, 2],
			"*Yesterday* (gestern) und *last week* (letzte Woche) nennen vergangene Zeitpunkte und passen zum *simple past*.",
		),
	],
	again: "Den Rückblick auf den Ausflug noch einmal lesen",
	jobs: [
		"Erzähle von gestern: drei Sätze mit *was* oder *were* und *-ed*.",
		"Schreib einen Tagebucheintrag über einen Ausflug im letzten Jahr.",
	],
	starts: ["Yesterday I was …", "We played …", "It wasn’t …", "Last week we visited …"],
	card: "Yesterday we visited a museum. The dinosaurs were huge!",
};

const did: StudioLesson = {
	id: "e5m-simple-past-did-svo",
	topic: "went, saw, did und Satzbau",
	picture: pastJumps,
	explore: {
		kind: "beats",
		calls: ["Verneine den Satz", "Mach eine Frage"],
		captions: [
			"*They took a taxi.* Die goldene Sanduhr zeigt: Es ist vorbei.",
			"*They didn’t take a taxi.* Die Sanduhr sitzt auf *didn’t*, und aus *took* wird *take*.",
			"*Did they take a taxi?* Jetzt trägt *Did* die Sanduhr.",
		],
	},
	finalLook: "1",
	hook: "Die goldene Sanduhr zeigt die Vergangenheit. Es gibt nur eine. Wohin springt sie?",
	found: "*Did* trägt die Vergangenheit. Das Verb dahinter steht in der Grundform.",
	pieces: [
		{
			kind: "text",
			title: "Eigene Formen",
			look: "0",
			text: "Viele wichtige Verben haben kein *-ed*. Lerne sie als Paar.",
			chips: [
				[c("verb", "go – went"), c("verb", "see – saw")],
				[c("verb", "have – had"), c("verb", "come – came")],
				[c("verb", "take – took"), c("verb", "eat – ate")],
			],
		},
		{
			kind: "text",
			title: "didn’t und Did",
			text: "Danach steht die Grundform. *Didn’t went* gibt es nicht!",
			chips: [
				[c("subject", "We"), c("helper", "didn’t"), c("verb", "go"), c("place", "home.")],
				[c("helper", "Did"), c("subject", "you"), c("verb", "see"), c("object", "the film?")],
			],
		},
		{
			kind: "text",
			title: "Subjekt, Verb, Objekt",
			look: "2",
			text: "Diese drei bleiben zusammen. *Yesterday* steht ganz vorn oder ganz hinten.",
			chips: [[c("subject", "Ben"), c("verb", "saw"), c("object", "a film"), c("time", "yesterday.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Heute und gestern",
			"Lege zu jedem Verb die Vergangenheit.",
			[
				["go", "*go*", "verb"],
				["see", "*see*", "verb"],
				["have", "*have*", "verb"],
				["take", "*take*", "verb"],
				["eat", "*eat*", "verb"],
				["come", "*come*", "verb"],
			],
			[
				["went", "go", "*Went* sieht ganz anders aus als die Grundform."],
				["saw", "see", "*Saw* beginnt wie die Grundform mit s."],
				["had", "have", "*Had* ist fast wie *has*."],
				["took", "take", "Nur die Vokale ändern sich."],
				["ate", "eat", "Dieselben drei Buchstaben, anders gemischt."],
				["came", "come", "Nur ein Vokal ändert sich."],
			],
			"Sechs Paare, die du ständig brauchst.",
		),
		shunt(
			"Rangieren in Edinburgh",
			"Schick zwei richtige Züge los: einmal führt die Person, einmal die Zeit.",
			[
				["v", "verb", "bought", "Bought"],
				["t", "time", "yesterday", "Yesterday"],
				["o", "object", "a postcard", "A postcard"],
				["s", "subject", "Lena"],
				["p", "place", "in the shop", "In the shop"],
			],
			["t", "v", "s", "p", "o"],
			2,
			"Zwei Züge, zwei richtige Sätze!",
		),
		mark(
			"text",
			"Doppelt vergangen",
			"In drei Sätzen steckt ein Fehler. Tipp sie an.",
			[
				["We went to the sea.", "Richtig: *went* in der Aussage."],
				["We didn’t saw a boat.", "Nach *didn’t* steht *see*.", true],
				["Did you eat sandwiches?", "Richtig: *Did* und Grundform."],
				["Did it rained?", "Nach *Did* steht *rain*.", true],
				["Dad took funny photos.", "Richtig: Person, Verb, Objekt."],
				["Ben ate yesterday an apple.", "*Yesterday* trennt Verb und Objekt.", true],
			],
			"Eine Sanduhr pro Satz genügt. Prima!",
		),
	],
	tips: [
		"Verb und Objekt bleiben zusammen, und *yesterday* steht am Ende.",
		"Das Wort beginnt mit w.",
		"In der Antwort steht der Helfer aus der Frage, verneint.",
	],
	slips: [
		"*Yesterday* steht hier zwischen Verb und Objekt.",
		"Nach *didn’t* steht die Grundform.",
	],
	bonus: [
		choice(
			"t2",
			"*Did Tim come by bus?* Welche Antwort passt?",
			"No, he didn’t.",
			[
				["No, he doesn’t.", "*Did* fragt nach der Vergangenheit."],
				["No, he didn’t came.", "Nach *didn’t* steht nie *came*. In der Kurzantwort fällt das Verb weg."],
			],
			"Die Frage beginnt mit *Did* (Vergangenheit), also spiegelt die Kurzantwort den Helfer: *No, he didn’t.*",
		),
		tap(
			"b1",
			"In fünf Sätzen im *simple past* stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"Ben didn’t saw the big dog yesterday.",
				"Last Sunday we had a picnic in the park.",
				"We ate yesterday pizza at home.",
				"Did you go to Munich last Saturday?",
				"Mia came home at five o’clock.",
			],
			[0, 2],
			"Nach *didn’t* steht die Grundform (*didn’t see*), und Subjekt, Verb und Objekt bleiben zusammen (*We ate pizza at home yesterday.* oder *Yesterday we ate pizza at home.*).",
		),
	],
	again: "Den Urlaubsrückblick noch einmal lesen",
	jobs: [
		"Schreib über gestern: eine Aussage, eine Verneinung, eine Frage.",
		"Berichte von deinem letzten Sonntag in fünf bis sechs Sätzen.",
	],
	starts: ["Yesterday I went …", "We saw …", "I didn’t …", "Did you …?"],
	card: "We went to the sea and saw five boats!",
};

export const GRAMMAR2 = [habits, doDoes, wh, orders, past, did];
