// Fourth stop, Belfast: the order of the words, questions with who and whose,
// clauses with because, when and that, and words that only look German.
import { joined, twins, whoSees, wordOrder } from "../scenes/belfast";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, shunt, talk, tap, type } from "./make";

const order: StudioLesson = {
	id: "e5-word-order",
	topic: "Satzbau: Wer tut was, wo und wann?",
	picture: wordOrder,
	explore: {
		kind: "beats",
		calls: ["Wagen tauschen", "Zeit ans Ende"],
		captions: [
			"So sagst du es auf Deutsch: „Heute esse ich Pizza.“ Auf Englisch bleibt das Signal rot.",
			"*Today I eat pizza at home.* Grün! Die Person fährt immer vor dem Verb.",
			"*I eat pizza at home today.* Auch grün: Am Satzende kommt der Ort vor der Zeit.",
		],
	},
	finalLook: "2",
	hook: "Sams Satz-Zug steht vor Rot. Tausche die Wagen, bis er losfahren darf.",
	found: "Wer, tut, was, wo, wann: Diese Reihenfolge klappt im Englischen immer.",
	pieces: [
		{
			kind: "text",
			title: "Subjekt, Verb, Objekt",
			look: "1",
			text: "Kurz heißt das S-V-O. Vor dem Verb steht immer, wer etwas tut. Das gilt auch, wenn der Satz mit *Today* beginnt.",
			chips: [[c("subject", "Anna", "Subjekt"), c("verb", "reads", "Verb"), c("object", "a book.", "Objekt")]],
		},
		{
			kind: "text",
			title: "Ort vor Zeit",
			look: "2",
			text: "Auf Deutsch sagst du oft erst wann, dann wo. Englisch macht es umgekehrt.",
			chips: [[c("subject", "She"), c("verb", "plays"), c("object", "football"), c("place", "in the park"), c("time", "on Mondays.")]],
		},
		{
			kind: "text",
			title: "Nein sagen",
			text: "Bei *am, is, are* steht *not* direkt dahinter. Andere Verben brauchen *don’t* oder *doesn’t* davor.",
			chips: [
				[c("subject", "She"), c("helper", "isn’t"), c("place", "at home.")],
				[c("subject", "I"), c("helper", "don’t"), c("verb", "play"), c("object", "football.")],
				[c("subject", "She"), c("helper", "doesn’t"), c("verb", "read"), c("object", "comics.")],
			],
		},
	],
	rounds: [
		shunt(
			"Rangieren in Belfast",
			"Schick zwei richtige Züge los: einmal führt die Person, einmal die Zeit.",
			[
				["v", "verb", "plays", "Plays"],
				["t", "time", "on Sundays", "On Sundays"],
				["o", "object", "tennis", "Tennis"],
				["s", "subject", "Peter"],
				["p", "place", "in the park", "In the park"],
			],
			["t", "v", "s", "p", "o"],
			2,
			"Zwei Züge, zwei richtige Sätze!",
		),
		mixer(
			"Bau die Verneinung",
			"Wähle, was in den Satz passt.",
			null,
			[
				["I", [
					["don’t play", "Zu *I* gehört *don’t*, dann die Grundform.", true],
					["play not", "Das ist deutsche Reihenfolge."],
				], "football on Sundays."],
				["She", [
					["doesn’t read", "Zu *she* gehört *doesn’t*, dann die Grundform.", true],
					["doesn’t reads", "Das s steckt schon in *doesn’t*."],
				], "comics."],
				["Tom", [
					["isn’t", "Bei *is* hängst du *not* direkt an.", true],
					["doesn’t is", "*Is* braucht kein *does*."],
				], "at home today."],
			],
			"Dreimal richtig Nein gesagt.",
		),
		mark(
			"text",
			"Rotes Signal",
			"Drei Sätze stehen falsch auf dem Gleis. Tipp sie an.",
			[
				["Mia feeds her rabbit in the garden.", "Richtig: Wer, tut, was, wo."],
				["On Monday goes Sam to school.", "Vor dem Verb steht die Person: *On Monday Sam goes to school.*", true],
				["We play tennis in the park on Fridays.", "Richtig: Der Ort kommt vor der Zeit."],
				["Anna a book reads.", "Das Verb kommt vor dem Objekt: *Anna reads a book.*", true],
				["They eat every day at school lunch.", "Erst was, dann wo, dann wann: *lunch at school every day*.", true],
				["Today I drink tea.", "Richtig: Nach *Today* kommt zuerst die Person."],
			],
			"Alle Züge stehen auf dem richtigen Gleis.",
		),
	],
	tips: [
		"Wer kommt zuerst? Denk an *Anna reads a book*.",
		"Vor einem Wochentag steht ein bestimmtes kleines Wort. Es beginnt mit o.",
		"*She* braucht das Hilfsverb mit *-es*, verneint.",
	],
	slips: [
		"Dann stünde das Objekt ganz vorn: *A book reads Anna*. Das Buch liest nicht.",
		"Mit dem Verb beginnt kein Aussagesatz.",
	],
	transfer: [
		choice(
			"t1",
			"Wie sagst du: Am Samstag besuchen wir Oma?",
			"On Saturday we visit Grandma.",
			[
				["On Saturday visit we Grandma.", "Vor dem Verb muss die Person stehen."],
				["We on Saturday visit Grandma.", "Die Zeit steht ganz vorn oder ganz hinten, nicht vor dem Verb."],
			],
			"Zeit, dann Person, dann Verb.",
		),
		tap(
			"t2",
			"Zwei Teile haben die Plätze vertauscht. Tipp beide an.",
			["Sam", "meets his friends", "on Mondays", "at the pool."],
			[2, 3],
			"Der Ort kommt vor der Zeit: *at the pool on Mondays*.",
		),
		type(
			"t3",
			"Verneine den Satz: *My brother likes milk.* → *My brother ___ like milk.*",
			["doesn’t", "doesn't", "does not"],
			"*My brother* ist *he*, also *doesn’t*.",
		),
		choice(
			"t4",
			"Welcher Satz ist richtig verneint?",
			"The dog isn’t in the house.",
			[
				["The dog doesn’t is in the house.", "*Is* braucht kein *does*."],
				["The dog not is in the house.", "*Not* steht nach *is*."],
			],
			"Bei *is* hängst du *not* direkt an.",
		),
	],
	again: "Die Beispielsätze noch einmal lesen",
	jobs: [
		"Bilde drei Sätze: einen nach S-V-O, einen mit Ort und Zeit, einen mit *doesn’t*.",
		"Berichtige: *On Mondays in the park she football plays.* Erkläre beide Regeln auf Deutsch.",
	],
	starts: ["Anna …", "She plays … in … on …", "She doesn’t …"],
	card: "I eat pizza in Belfast today. No red lights!",
};

const questions: StudioLesson = {
	id: "e5-questions",
	topic: "Fragen mit do, who und whose",
	picture: whoSees,
	explore: {
		kind: "beats",
		calls: ["Wer sieht Tom?", "Wen sieht Anna?"],
		captions: [
			"*Anna sees Tom.* Das s der dritten Person klebt an *sees*.",
			"*Who sees Tom?* Wir suchen Anna. *Who* nimmt einfach ihren Platz ein.",
			"*Who does Anna see?* Jetzt suchen wir Tom. Das s springt auf *does*!",
		],
	},
	finalLook: "2",
	hook: "Jemand versteckt sich! Frag erst nach Anna, dann nach Tom. Wohin springt das goldene s?",
	found: "„Wer?“ kommt ohne *do* aus. „Wen?“ braucht *do* oder *does*.",
	pieces: [
		{
			kind: "text",
			title: "Ja oder nein?",
			text: "Vorn steht *Do* oder *Does*, dahinter bleibt das Verb in der Grundform. Die Antwort nimmt das Hilfswort noch einmal.",
			chips: [[c("helper", "Do"), c("subject", "you"), c("verb", "like"), c("object", "pizza?"), c("plain", "Yes, I do.")], [c("helper", "Does"), c("subject", "she"), c("verb", "play"), c("object", "tennis?"), c("plain", "No, she doesn’t.")]],
		},
		{
			kind: "text",
			title: "Wer oder wen?",
			look: "1",
			text: "Fragst du „wer oder was?“, dann ist das Fragewort selbst das Subjekt. Danach kommt sofort das Verb.",
			chips: [[c("subject", "Who"), c("verb", "lives"), c("place", "here?", "wer?")], [c("object", "Who"), c("helper", "do"), c("subject", "you"), c("verb", "know?", "wen?")]],
		},
		{
			kind: "text",
			title: "Dasselbe mit what",
			look: "2",
			text: "Was macht den Lärm? Was liest sie? Auch bei *what* entscheidet die Rolle im Satz.",
			chips: [[c("subject", "What"), c("verb", "makes"), c("object", "this noise?")], [c("object", "What"), c("helper", "does"), c("subject", "she"), c("verb", "read?")]],
		},
		{
			kind: "text",
			title: "Wem gehört das?",
			text: "*Whose* fragt nach dem Besitzer. *Who’s* klingt genauso, heißt aber *who is*.",
			chips: [[c("owner", "Whose"), c("object", "bag is this?"), c("plain", "It’s Anna’s bag.")], [c("subject", "Who’s"), c("object", "that?", "= Who is")]],
		},
	],
	rounds: [
		place(
			"train",
			"Der lange Frage-Zug",
			"Baue die Frage: Was liest Mia?",
			[
				["a", "Fragewort", "object"],
				["b", "Hilfswort", "helper"],
				["c", "Wer?", "subject"],
				["d", "Verb", "verb"],
			],
			[
				["What", "a", "Das Fragewort fährt vorn."],
				["does", "b", "Mia ist *she*, also *does*."],
				["Mia", "c", "Nach dem Hilfswort kommt die Person."],
				["read?", "d", "Das Verb bleibt in der Grundform."],
			],
			"*What does Mia read?* Ein Buch über Kaninchen!",
		),
		place(
			"boxes",
			"Mit oder ohne do?",
			"Lies die deutsche Frage. Wie wird sie auf Englisch gebaut?",
			[
				["no", "ohne *do*", "subject"],
				["do", "mit *do* oder *does*", "helper"],
			],
			[
				["~Wer wohnt hier?", "no", "Du fragst nach dem Subjekt: *Who lives here?*"],
				["~Wer spielt Klavier?", "no", "Du fragst nach dem Subjekt: *Who plays the piano?*"],
				["~Was macht diesen Lärm?", "no", "*What* ist das Subjekt: *What makes this noise?*"],
				["~Wen kennst du?", "do", "Du bist das Subjekt: *Who do you know?*"],
				["~Was isst Tom?", "do", "Tom ist das Subjekt: *What does Tom eat?*"],
				["~Magst du Tee?", "do", "Eine Ja-Nein-Frage: *Do you like tea?*"],
			],
			"Du erkennst das Subjekt schon in der Frage.",
		),
		talk(
			"Die fremde Jacke",
			"Mrs Taylor hat etwas gefunden. Du bist Peter: Wähle deinen Satz.",
			"taylor",
			"peter",
			[
				["Look, a jacket!", [
					["Whose jacket is this?", "*Whose* fragt nach dem Besitzer.", true],
					["Who’s jacket is this?", "*Who’s* heißt *who is*. Das passt nicht."],
				]],
				["I think it’s Sam’s. He has got a blue jacket.", [
					["Does he play football here?", "Zu *he* gehört *does*, dann die Grundform.", true],
					["Does he plays football here?", "Das s steckt schon in *does*."],
				]],
				["Yes, he does. On Fridays.", [
					["Who has got his phone number?", "*Who* ist das Subjekt, also ohne *does*.", true],
					["Who does have got his phone number?", "*Who* ist hier das Subjekt. Dann fällt *does* weg."],
				]],
			],
			"I have! Let’s call him.",
			"Drei Fragen, und Sam bekommt seine Jacke zurück.",
		),
	],
	tips: [
		"„Wer wohnt hier?“ *Who* steht an der Stelle der Person.",
		"*She* braucht das Hilfswort mit *-es*.",
		"Es klingt wie *who’s*, wird aber anders geschrieben.",
	],
	slips: [
		"*Do* kann nicht vor *who* stehen.",
		"Wenn *who* das Subjekt ist, fällt *does* weg.",
	],
	transfer: [
		choice(
			"t1",
			"Jemand im Haus singt jeden Morgen. Was fragst du?",
			"Who sings every morning?",
			[
				["Who does sing every morning?", "Du suchst das Subjekt. Dann steht kein *does*."],
				["Whose sings every morning?", "*Whose* fragt nach einem Besitzer."],
			],
			"„Wer singt?“ fragt nach dem Subjekt.",
		),
		type(
			"t2",
			"Ergänze: *Who ___ Tom know?* (Wen kennt Tom?)",
			["does"],
			"Tom ist das Subjekt, *who* das Objekt. Darum *does*.",
		),
		tap(
			"t3",
			"Welcher Teil ist falsch?",
			["Does", "your sister", "likes", "cats?"],
			[2],
			"Nach *does* steht die Grundform: *like*.",
		),
		choice(
			"t4",
			"Welche Frage passt zur Antwort? *It’s Tom’s bike.*",
			"Whose bike is this?",
			[
				["Who is this bike?", "Ein Fahrrad ist kein „wer“."],
				["Who’s bike is this?", "*Who’s* heißt *who is*."],
			],
			"Nach dem Besitzer fragst du mit *whose*.",
		),
	],
	again: "Die Fragen noch einmal lesen",
	jobs: [
		"Schreib *Does she play tennis?* mit Kurzantwort, eine Frage mit *Who* und eine mit *Whose*.",
		"Erkläre auf Deutsch den Unterschied: *Who plays the piano? Who do you know?*",
	],
	starts: ["Does she …?", "Who lives …?", "Whose … is this?"],
	card: "Who likes Belfast? We do! Who do we miss? You!",
};

const clauses: StudioLesson = {
	id: "e5-clauses",
	topic: "Sätze verbinden: because, when, that",
	picture: joined,
	explore: {
		kind: "choose",
		options: [
			{ text: "because", say: "*I stay at home because it is raining.* *Because* nennt den Grund." },
			{ text: "when", say: "*When I get home, I read a book.* *When* nennt die Zeit. Steht es vorn, folgt ein Komma." },
			{ text: "that", say: "*I know that Snow is hungry.* *That* heißt „dass“. Danach kommt, was Mia weiß." },
		],
	},
	finalLook: "1",
	hook: "*I stay at home* … und warum? Häng mit jedem Wort ein zweites Bild an.",
	found: "Ein kleines Wort macht aus zwei Sätzen einen: Grund, Zeit oder „dass“.",
	pieces: [
		{
			kind: "text",
			title: "Warum? because",
			look: "1",
			text: "Auf Deutsch wandert das Verb nach „weil“ ans Ende. Auf Englisch bleibt die Reihenfolge gleich.",
			chips: [[c("helper", "because"), c("subject", "it"), c("verb", "is raining")], [c("plain", "~weil es regnet")]],
		},
		{
			kind: "text",
			title: "Wann? when",
			look: "2",
			text: "*When* passt vorn und in der Mitte. Nur wenn es vorn steht, brauchst du ein Komma.",
			chips: [[c("helper", "When"), c("time", "I get home,"), c("subject", "I read.")], [c("subject", "I read"), c("helper", "when"), c("time", "I am tired.")]],
		},
		{
			kind: "text",
			title: "dass: that",
			look: "3",
			text: "Nach *know, think* und *say* folgt oft *that*. Davor steht kein Komma!",
			chips: [[c("subject", "I know"), c("helper", "that"), c("object", "London is the capital.")], [c("subject", "Mia says"), c("helper", "that"), c("object", "she has got a rabbit.")]],
		},
		{
			kind: "text",
			title: "Nicht allein lassen",
			text: "Ein Teil mit *because* braucht einen Hauptsatz. Allein bleibt er in der Luft hängen.",
			chips: [[c("helper", "~Weil es regnet. Und?")], [c("subject", "I am at home"), c("helper", "because it is raining.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Hälften gehören zusammen?",
			"Lege die zweite Hälfte an.",
			[
				["a", "*I am happy …*", "subject"],
				["b", "*When school ends, …*", "time"],
				["c", "*I know …*", "subject"],
				["d", "*Mia drinks water …*", "subject"],
			],
			[
				["because my friends are here.", "a", "Warum freust du dich? Hier steht der Grund."],
				["I walk home.", "b", "Was passiert nach der Schule? Das Komma steht schon da."],
				["that London is the capital.", "c", "Was weißt du? Es beginnt mit „dass“."],
				["when she is thirsty.", "d", "Wann trinkt Mia? *Thirsty* heißt durstig."],
			],
			"Vier Sätze gekuppelt.",
		),
		mixer(
			"Das richtige Bindewort",
			"Lies den ganzen Satz und wähle.",
			null,
			[
				["Sam runs", [
					["because", "Der Grund: Er ist spät dran.", true],
					["that", "*That* heißt „dass“. Hier geht es um den Grund."],
				], "he is late."],
				["", [
					["When", "Die Zeit: jedes Mal, wenn es regnet.", true],
					["That", "*That* heißt „dass“ und passt hier nicht nach vorn."],
				], "it rains, we play inside."],
				["I think", [
					["that", "Nach *I think* kommt „dass“.", true],
					["because", "Nach *I think* folgt, was du denkst, kein Grund."],
				], "she is at home."],
			],
			"Grund, Zeit, „dass“: alles erkannt.",
		),
		mark(
			"text",
			"Hier hakt es",
			"Drei Sätze sind falsch gebaut. Tipp sie an.",
			[
				["We stay inside because it cold is.", "Das Verb bleibt vorn: *because it is cold*.", true],
				["When I get up, I drink tea.", "Richtig, mit Komma nach dem ersten Teil."],
				["I know that you like dogs.", "Richtig: *that* ohne Komma."],
				["Because I am tired.", "Hier fehlt der Hauptsatz, zum Beispiel *I go to bed*.", true],
				["Tom is happy because he has got a dog.", "Richtig: Erst der Hauptsatz, dann der Grund."],
				["When home I get, I do my homework.", "Wer, tut, wo: *When I get home*.", true],
			],
			"Alle Kupplungen halten.",
		),
	],
	tips: [
		"Gesucht ist das englische Wort für „weil“.",
		"Der Regen ist der Grund.",
		"Auf Deutsch steht hier „dass“.",
	],
	slips: [
		"*When* antwortet auf „wann?“.",
		"*That* heißt „dass“.",
	],
	transfer: [
		choice(
			"t1",
			"Verbinde: *Anna is tired. She goes to bed.*",
			"Anna goes to bed because she is tired.",
			[
				["Anna is tired because she goes to bed.", "Jetzt sind Grund und Folge vertauscht."],
				["Anna goes to bed because she tired is.", "Das Verb steht direkt nach *she*."],
			],
			"Der Grund steht nach *because*: Sie ist müde.",
		),
		tap(
			"t2",
			"Hinter welchem Teil fehlt ein Komma?",
			["When I get home", "I", "do my homework."],
			[0],
			"Steht der *when*-Teil vorn, folgt ein Komma.",
		),
		type(
			"t3",
			"Ergänze: *Sam says ___ he likes pizza.*",
			["that"],
			"Nach *says* kommt „dass“: *that*.",
		),
		choice(
			"t4",
			"Was heißt: Ich lese, wenn ich müde bin?",
			"I read when I am tired.",
			[
				["I read when I tired am.", "Nach *when* bleibt die Reihenfolge: Person, dann Verb."],
				["I read that I am tired.", "*That* heißt „dass“."],
			],
			"*When* in der Mitte, ohne Komma.",
		),
	],
	again: "Die verbundenen Sätze noch einmal lesen",
	jobs: [
		"Schreib je einen Satz mit *because*, *when* und *that*.",
		"Verbinde: Mia ist zu Hause. Es regnet. Schreib danach einen Satz mit *Mia says that …*",
	],
	starts: ["I … because …", "When I …, I …", "I know that …"],
	card: "I am happy because Snow is here. She says that she wants a carrot.",
};

const awareness: StudioLesson = {
	id: "e5-awareness",
	topic: "Falsche Freunde und ähnliche Wörter",
	picture: twins,
	explore: {
		kind: "choose",
		options: [
			{ text: "become", say: "O nein! *Become* heißt „werden“. Sam wollte sagen: *I’d like a pizza, please.*" },
			{ text: "mean", say: "*What does this word mean?* *Mean* heißt „bedeuten“. Für „ich meine“ sagst du *I think*." },
			{ text: "happy / lucky", say: "*Happy* ist ein Gefühl. *Lucky* bist du, wenn du Glück hast." },
			{ text: "drive / ride / go", say: "Dreimal „fahren“: ein Auto *drive*, ein Rad *ride*, irgendwohin *go*." },
		],
	},
	finalLook: "1",
	hook: "Sam möchte eine Pizza bekommen und sagt *become*. Tipp an, was dann passiert!",
	found: "Was ähnlich aussieht, kann etwas ganz anderes heißen. Solche Wörter heißen falsche Freunde.",
	pieces: [
		{
			kind: "text",
			title: "Zwei falsche Freunde",
			look: "2",
			text: "Lerne sie gleich mit dem passenden Gegenstück.",
			chips: [[c("verb", "become", "werden"), c("subject", "get", "bekommen")], [c("verb", "mean", "bedeuten"), c("subject", "think", "meinen")]],
		},
		{
			kind: "text",
			title: "Ein deutsches Wort, zwei englische",
			look: "3",
			text: "Auf Deutsch steckt „Glück“ in beidem. Englisch trennt Gefühl und Zufall.",
			chips: [[c("object", "I am happy.", "Ich freue mich.")], [c("owner", "I am lucky.", "Ich habe Glück.")]],
		},
		{
			kind: "text",
			title: "Dreimal fahren",
			look: "4",
			text: "Am Steuer sitzt du bei *drive*. Auf dem Sattel sitzt du bei *ride*. Mit *go* nennst du das Ziel.",
			chips: [[c("verb", "drive"), c("object", "a car")], [c("verb", "ride"), c("object", "a bike")], [c("verb", "go"), c("place", "to school")]],
		},
		{
			kind: "text",
			title: "Kurz oder lang",
			text: "Beim Sprechen passt die Kurzform, im sorgfältigen Text auch die Langform. *Its* ohne Apostroph ist keine Kurzform.",
			chips: [[c("subject", "I’m"), c("subject", "I am")], [c("subject", "it’s"), c("subject", "it is")], [c("helper", "don’t"), c("helper", "do not")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Echte Bedeutung",
			"Lege das deutsche Wort zum englischen.",
			[
				["become", "*become*", "verb"],
				["get", "*get a present*", "verb"],
				["mean", "*mean*", "verb"],
				["think", "*think*", "verb"],
				["lucky", "*be lucky*", "owner"],
			],
			[
				["~werden", "become", "Sam wurde fast zur Pizza."],
				["~ein Geschenk bekommen", "get", "*Present* heißt Geschenk."],
				["~bedeuten", "mean", "Danach fragst du bei einem neuen Wort."],
				["~meinen, denken", "think", "So beginnst du eine Meinung: *I …*"],
				["~Glück haben", "lucky", "Das Kleeblatt gehört dazu."],
			],
			"Kein falscher Freund führt dich mehr hinein.",
		),
		mixer(
			"Unterwegs in Belfast",
			"Wähle das passende Wort.",
			null,
			[
				["I", [
					["ride", "Auf dem Fahrrad sitzt du im Sattel.", true],
					["drive", "*Drive* passt zum Auto."],
				], "my bike to the park."],
				["My mum", [
					["drives", "Sie sitzt am Steuer.", true],
					["rides", "*Ride* passt zu Fahrrad oder Pferd."],
				], "a red car."],
				["Look, a coin! I am", [
					["lucky.", "Ein Fund ist Glück durch Zufall.", true],
					["become.", "*Become* heißt „werden“."],
				]],
				["What does this word", [
					["mean?", "Du fragst nach der Bedeutung.", true],
					["think?", "Ein Wort kann nicht denken."],
				]],
			],
			"Alle vier Wörter sitzen im Sattel.",
		),
		mark(
			"chat",
			"Wer meint etwas anderes?",
			"In drei Sätzen steckt ein falsches Wort. Tipp sie an.",
			[
				["Can I become a glass of water, please?", "Dann wärst du ein Glas Wasser! Richtig: *Can I have …?*", true],
				["I want to become a teacher.", "Richtig: Lehrerin oder Lehrer werden."],
				["I mean that pizza is great.", "Für deine Meinung sagst du *I think that …*", true],
				["We go to school at eight.", "Richtig: *Go* nennt das Ziel."],
				["The rabbit likes it’s carrot.", "*It’s* heißt *it is*. Gesucht ist *its*.", true],
				["I am happy because you are here.", "Richtig: *Happy* ist ein Gefühl."],
			],
			"Drei falsche Freunde enttarnt.",
		),
	],
	tips: [
		"Denk an Sam im Restaurant. Was ist mit ihm passiert?",
		"Sam und die Pizza verraten es dir.",
		"Auf dem Fahrrad sitzt du im Sattel.",
	],
	slips: [
		"So klingt es, aber genau das ist die Falle.",
		"„Bedeuten“ heißt *to mean*.",
	],
	transfer: [
		choice(
			"t1",
			"Deine Freundin gewinnt bei einer Verlosung. Was sagst du?",
			"You are lucky!",
			[
				["You are a lucky!", "*Lucky* ist ein Adjektiv. Davor steht kein *a*."],
				["You have lucky!", "Auf Englisch „hat“ man es nicht, man „ist“ es."],
			],
			"„Du hast Glück“ heißt *You are lucky*.",
		),
		type(
			"t2",
			"Ergänze: *My sister wants to ___ a doctor.* (werden)",
			["become", "be"],
			"„Werden“ heißt *become*. Auch *be* ist hier möglich.",
		),
		tap(
			"t3",
			"Welches Wort passt nicht?",
			["I", "drive", "my bike", "to school."],
			[1],
			"Ein Fahrrad fährst du mit *ride*.",
		),
		choice(
			"t4",
			"Du schreibst einen sorgfältigen Text. Welche Langform gehört zu *I don’t*?",
			"I do not",
			[
				["I not do", "*Not* steht nach *do*."],
				["I am not", "Das ist die Langform von *I’m not*."],
			],
			"*Don’t* ist kurz für *do not*.",
		),
	],
	again: "Die Wortpaare noch einmal lesen",
	jobs: [
		"Schreib je einen Satz mit *become, mean, ride* und *go*. Schreib dazu *I’m* und *I am*.",
		"Erkläre auf Deutsch *happy* und *lucky*, dann *its* und *it’s*. Gib Beispiele.",
	],
	starts: ["I want to become …", "This word means …", "I ride …"],
	card: "I’d like a pizza. I don’t want to become one!",
};

export const SAETZE: StudioLesson[] = [order, questions, clauses, awareness];
