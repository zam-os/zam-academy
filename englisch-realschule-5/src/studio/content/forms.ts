// Fifth stop, York, first half: the language workshop in the train. Forms of
// be and have got, nouns, whose and whom, the simple present and what is
// happening right now.
import {
	farm,
	haveGot,
	helpers,
	LOST,
	lostBox,
	sJumps,
	toBe,
	YARD,
	yard,
} from "../scenes/york";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, type } from "./make";

const be: StudioLesson = {
	id: "e5-to-be",
	topic: "am, is, are: sagen und fragen",
	picture: toBe,
	explore: {
		kind: "beats",
		calls: ["Mach eine Frage daraus", "Owen antwortet"],
		captions: [
			"*He* und *is* tauschen die Plätze. Schon ist es eine Frage!",
			"Kurze Antwort: *Yes, he is.*",
		],
	},
	finalLook: "2",
	hook: "In York werden Sätze zu Zügen. Mach aus der Aussage eine Frage!",
	found: "Zwei Waggons tauschen, mehr braucht es nicht.",
	pieces: [
		{
			kind: "text",
			title: "Wer nimmt was?",
			text: "Zu *I* gehört *am*, zu *he*, *she* und *it* gehört *is*. Alle anderen nehmen *are*.",
			chips: [
				[c("subject", "I"), c("helper", "am"), c("subject", "you / we / they"), c("helper", "are")],
				[c("subject", "he / she / it"), c("helper", "is")],
			],
		},
		{
			kind: "text",
			title: "Nein sagen",
			text: "Hänge *not* an. Meist nimmst du die kurze Form.",
			chips: [
				[c("subject", "He"), c("helper", "isn’t"), c("place", "at home.")],
				[c("subject", "They"), c("helper", "aren’t"), c("place", "in Room 4.")],
			],
		},
		{
			kind: "text",
			title: "Fragen",
			text: "*Am*, *is* oder *are* fährt nach vorn. Die Person folgt.",
			look: "1",
			chips: [[c("helper", "Are"), c("subject", "you"), c("object", "ready?")]],
		},
		{
			kind: "text",
			title: "Kurz antworten",
			text: "Bei *yes* steht nie eine Kurzform. *Yes, I’m* gibt es nicht!",
			chips: [
				[c("object", "Yes,"), c("subject", "I"), c("helper", "am.")],
				[c("object", "No,"), c("subject", "I"), c("helper", "’m not.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"am, is oder are?",
			"Welcher Waggon passt an die Person?",
			[
				["am", "*am*", "subject"],
				["is", "*is*", "verb"],
				["are", "*are*", "owner"],
			],
			[
				["I", "am", "*I* hat eine eigene Form."],
				["Peter", "is", "Peter ist *he*."],
				["the weather", "is", "Das Wetter ist *it*."],
				["Leo and Mia", "are", "Zwei Personen sind *they*."],
				["my friends", "are", "Mehrere Freunde sind *they*."],
				["you", "are", "*You* und *we* nehmen dieselbe Form."],
			],
			"Jede Person sitzt im richtigen Waggon.",
		),
		place(
			"train",
			"Bau den Fragezug",
			"Baue die Frage: Sind die Mädchen im Garten?",
			[
				["w1", "Hilfswort", "helper"],
				["w2", "Wer?", "subject"],
				["w3", "Wo?", "place"],
			],
			[
				["Are", "w1", "Bei einer Frage steht dieses Wort ganz vorn."],
				["the girls", "w2", "Nach dem Hilfswort kommt die Person."],
				["in the garden?", "w3", "Der Ort steht hinten, dann das Fragezeichen."],
				["Is", "", "*Is* passt zu einem Mädchen. Hier sind es mehrere."],
			],
			"Abfahrt! Die Frage rollt.",
		),
		talk(
			"Neu im Zwillingsclub",
			"Antworte kurz und richtig.",
			"maya",
			"mia",
			[
				["Hi! Are you Mia?", [
					["Yes, I am.", "Bei *yes* steht die lange Form.", true],
					["Yes, I’m.", "So endet kein englischer Satz."],
				]],
				["Is Leo your brother?", [
					["Yes, he is.", "*Is* in der Frage, *is* in der Antwort.", true],
					["Yes, he are.", "Zu *he* gehört eine andere Form."],
				]],
				["Are you from Berlin?", [
					["No, we aren’t. We’re from Munich.", "Zwei Personen, also *we aren’t*.", true],
					["No, we isn’t.", "Zu *we* gehört *are*."],
				]],
			],
			"Great! Welcome to the twin club.",
			"Drei Fragen, drei saubere Kurzantworten.",
		),
	],
	tips: [
		"Aus *is not* wird ein Wort mit Apostroph.",
		"Aus *are not* wird ein Wort mit Apostroph.",
		"Peter ist *he*. Welches Wort gehört dazu?",
		"Bei *yes* steht die lange Form.",
	],
	transfer: [
		choice(
			"t1",
			"Welche Frage stimmt?",
			"Is your sister at school?",
			[
				["Your sister is at school?", "Im Englischen tauschen zwei Wörter den Platz."],
				["Are your sister at school?", "Deine Schwester ist *she*."],
			],
			"*Is* steht vorn, dann folgt die Person.",
		),
		type(
			"t2",
			"Ergänze die kurze Verneinung: *It’s sunny. It ___ cold.*",
			["isn't"],
			"*It is not* wird zu *It isn’t*.",
		),
		tap(
			"t3",
			"Ein Wort ist falsch. Tipp es an.",
			["My parents", "is", "in the kitchen."],
			[1],
			"Zwei Eltern sind *they*: *My parents are …*",
		),
		type(
			"t4",
			"Antworte kurz: *Are they late?* – *Yes, they ___.*",
			["are"],
			"*Are* in der Frage, *are* in der Antwort.",
		),
	],
	again: "Die Übersicht zu *to be* noch einmal lesen",
	jobs: [
		"Schreib über dich und einen Freund: eine Aussage, eine Verneinung, eine Frage mit Antwort.",
		"Verbessere drei Fehlersätze aus deiner Lerngruppe und erkläre sie.",
	],
	starts: ["I am …", "My friend isn’t …", "Are you …?", "Yes, I …"],
	card: "Are you in York? Yes, we are! The trains are huge.",
};

const got: StudioLesson = {
	id: "e5-have-got",
	topic: "have got, has got",
	picture: haveGot,
	explore: {
		kind: "words",
		slots: ["~Wer hat die Tasche?", ["I", "She"], ["have got", "has got"], "a red bag."],
		goal: "a1 b1",
		say: "*She has got*: Bei *he*, *she* und *it* steht *has*.",
	},
	finalLook: "a1 b1",
	hook: "Die Tasche gehört Ruby. Stell den Satz auf *She* und bring das Signal auf Grün.",
	found: "*I have got*, aber *she has got*. Das Signal merkt es sofort.",
	pieces: [
		{
			kind: "text",
			title: "Wer hat was?",
			text: "Bei *he*, *she* und *it* heißt es *has got*, sonst *have got*.",
			chips: [
				[c("subject", "I"), c("helper", "’ve got"), c("object", "a ruler.")],
				[c("subject", "She"), c("helper", "’s got"), c("object", "green eyes.")],
			],
		},
		{
			kind: "text",
			title: "Nicht haben",
			text: "Verneine das erste Wort. *Got* bleibt stehen.",
			chips: [
				[c("subject", "I"), c("helper", "haven’t"), c("verb", "got"), c("object", "a pet.")],
				[c("subject", "Tom"), c("helper", "hasn’t"), c("verb", "got"), c("object", "a dog.")],
			],
		},
		{
			kind: "text",
			title: "Fragen",
			text: "Nur *have* oder *has* fährt nach vorn. *Got* bleibt hinter der Person.",
			chips: [[c("helper", "Have"), c("subject", "you"), c("verb", "got"), c("object", "a ruler?")]],
		},
		{
			kind: "text",
			title: "Kurze Antwort",
			text: "In der Kurzantwort fällt *got* weg. Immer!",
			chips: [
				[c("object", "Yes,"), c("subject", "I"), c("helper", "have.")],
				[c("object", "No,"), c("subject", "he"), c("helper", "hasn’t.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"have oder has?",
			"Ordne zu.",
			[
				["have", "*have got*", "subject"],
				["has", "*has got*", "verb"],
			],
			[
				["we", "have", "Nur drei kleine Wörter nehmen *has*. *We* ist nicht dabei."],
				["my parents", "have", "Eltern sind zwei, also *they*."],
				["Ruby", "has", "Ruby ist *she*."],
				["the cat", "has", "Die Katze ist *it* oder *she*."],
				["Leo and I", "have", "Leo und ich sind *we*."],
				["your brother", "has", "Dein Bruder ist *he*."],
			],
			"*He, she, it* nehmen *has*. Sitzt!",
		),
		mark(
			"text",
			"Ein Wort zu viel",
			"In zwei Antworten steckt ein *got* zu viel. Tipp die beiden an.",
			[
				["Have you got a pen?", "In der Frage gehört *got* dazu."],
				["Yes, I have got.", "In der Kurzantwort steht nie *got*.", true],
				["Has Tom got a pet?", "In der Frage gehört *got* dazu."],
				["No, he hasn’t.", "Kurz und richtig, ganz ohne *got*."],
				["Have they got bikes?", "In der Frage gehört *got* dazu."],
				["Yes, they have got.", "Hier endet der Satz schon nach *have*.", true],
			],
			"Beide Fehler gefunden.",
		),
		mixer(
			"Was ist in der Tasche?",
			"Wähle die richtige Form.",
			null,
			[
				["Ben", [
					["has got", "Ben ist *he*.", true],
					["have got", "Ben ist eine Person, also *he*."],
				], "two exercise books."],
				["He", [
					["hasn’t got", "Verneint wird das erste Wort.", true],
					["has not got a", "Danach folgt schon *his*. Ein *a* passt nicht."],
				], "his ruler today."],
				["", [
					["Have you got", "*Have* steht vorn, *got* hinter *you*.", true],
					["Have got you", "*Got* bleibt hinter der Person."],
				], "a spare pen?"],
			],
			"Ben bekommt einen Stift, und du bekommst den Stern.",
		),
	],
	tips: [
		"Es ist die Form mit s am Ende.",
		"Tom ist *he*. Verneine *has*.",
		"*You* passt zu derselben Form wie *I*.",
		"Lass *got* weg und verneine *has*.",
	],
	transfer: [
		choice(
			"t1",
			"*Has your aunt got a car?* Welche Antwort passt?",
			"No, she hasn’t.",
			[
				["No, she hasn’t got.", "Ein Wort muss weg."],
				["No, she isn’t.", "Die Frage beginnt mit *has*."],
			],
			"*Has* in der Frage, *hasn’t* in der Antwort.",
		),
		type(
			"t2",
			"Ergänze: *My grandparents ___ got a big garden.*",
			["have", "'ve"],
			"Großeltern sind zwei Personen: *have got*.",
		),
		tap(
			"t3",
			"Ein Teil ist falsch. Tipp es an.",
			["The dog", "have got", "a long tail."],
			[1],
			"Der Hund ist *it*: *has got*.",
		),
		choice(
			"t4",
			"Was bedeutet *She’s got a cold*?",
			"~Sie ist erkältet.",
			[
				["~Sie ist kalt.", "*Got* zeigt: Sie *hat* etwas."],
				["~Ihr ist kalt.", "Das hieße *She’s cold*."],
			],
			"*A cold* ist eine Erkältung.",
		),
	],
	again: "Die Sätze zur Schultasche noch einmal lesen",
	jobs: [
		"Was ist in deiner Tasche? Zwei Dinge hast du, eins nicht.",
		"Führe ein kurzes Interview über Tiere und Geschwister.",
	],
	starts: ["I have got …", "I haven’t got …", "My friend has got …", "Have you got …?"],
	card: "Have you got a train ticket? Yes, I have. No, wait …",
};

const nouns: StudioLesson = {
	id: "e5-articles-nouns",
	topic: "a oder an? Eins und viele",
	picture: farm,
	explore: {
		kind: "choose",
		options: [
			{ text: "mouse", say: "Aus *mouse* wird *mice*. Das muss man sich merken." },
			{ text: "child", say: "Aus *child* wird *children*." },
			{ text: "sheep", say: "*Sheep* bleibt *sheep*, egal wie viele es sind!" },
			{ text: "foot", say: "Aus *foot* wird *feet*." },
		],
	},
	finalLook: "3",
	hook: "Zwei Hunde sind *two dogs*. Aber was passiert mit Maus, Kind, Schaf und Fuß?",
	found: "Vier Wörter ohne *-s*. Wer die kennt, macht einen typischen Fehler weniger.",
	pieces: [
		{
			kind: "text",
			title: "a oder an?",
			text: "Hör auf den ersten Laut, nicht auf den Buchstaben. Vor einem Vokallaut steht *an*.",
			chips: [
				[c("subject", "a"), c("object", "book"), c("verb", "an"), c("object", "apple")],
				[c("subject", "a"), c("object", "uniform", "klingt wie j"), c("verb", "an"), c("object", "hour", "h ist stumm")],
			],
		},
		{
			kind: "text",
			title: "Viele: meist -s",
			text: "Nach Zischlauten kommt *-es*. Dann kann man es besser sprechen.",
			chips: [
				[c("object", "dogs"), c("object", "books")],
				[c("verb", "buses"), c("verb", "boxes"), c("verb", "sandwiches")],
			],
		},
		{
			kind: "text",
			title: "Aus y wird ies",
			text: "Steht vor dem *y* ein Konsonant, wird daraus *-ies*. Nach einem Vokal bleibt es.",
			chips: [
				[c("object", "pony"), c("time", "→"), c("verb", "ponies")],
				[c("object", "boy"), c("time", "→"), c("verb", "boys")],
			],
		},
		{
			kind: "text",
			title: "Die Eigensinnigen",
			text: "Diese Wörter lernst du als Paar.",
			chips: [
				[c("object", "man – men"), c("object", "woman – women")],
				[c("object", "tooth – teeth"), c("object", "person – people")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"a oder an?",
			"Sprich jedes Wort leise. Was hörst du am Anfang?",
			[
				["a", "*a*", "subject"],
				["an", "*an*", "verb"],
			],
			[
				["umbrella", "an", "Du hörst am Anfang einen kurzen Vokal."],
				["uniform", "a", "Es klingt am Anfang wie *you*, also wie ein j."],
				["hour", "an", "Das h ist stumm. Es klingt wie *our*."],
				["house", "a", "Hier hörst du das h."],
				["orange", "an", "Du hörst am Anfang ein o."],
				["euro coin", "a", "*Euro* klingt am Anfang wie ein j."],
			],
			"Deine Ohren haben entschieden, nicht die Buchstaben.",
		),
		place(
			"boxes",
			"Was kommt ans Ende?",
			"Setz die Wörter in Gedanken in die Mehrzahl.",
			[
				["s", "*-s*", "subject"],
				["es", "*-es*", "verb"],
				["ies", "*-y → -ies*", "owner"],
				["odd", "eigene Form", "time"],
			],
			[
				["boy", "s", "Vor dem y steht ein Vokal."],
				["box", "es", "Das Wort endet mit einem Zischlaut."],
				["bus", "es", "Das Wort endet mit einem Zischlaut."],
				["family", "ies", "Vor dem y steht ein l, also ein Konsonant."],
				["woman", "odd", "Zwei davon heißen *women*."],
				["mouse", "odd", "Zwei davon heißen *mice*."],
			],
			"Sechs Wörter, vier Wege, kein Fehler.",
		),
		mixer(
			"Auf dem Bauernhof",
			"Welche Form stimmt?",
			null,
			[
				["Ten", [
					["children", "Das ist schon die Mehrzahl.", true],
					["childs", "*Child* hat eine eigene Mehrzahl."],
				], "are at the farm."],
				["They see six", [
					["sheep", "Ein Schaf, sechs Schafe: dasselbe Wort.", true],
					["sheeps", "Dieses Wort ändert sich nicht."],
				], "and an old shed."],
				["They stay for", [
					["an hour", "Das h ist stumm.", true],
					["a hour", "Sprich es laut: Hörst du ein h?"],
				], "and then they are tired."],
			],
			"Ein schöner Ausflug, richtig erzählt.",
		),
	],
	tips: [
		"Es kommt auf den Laut an, nicht auf den Buchstaben.",
		"Das Wort endet auf *-ren*.",
		"Nach x kommt *-es*.",
		"Welcher Laut beginnt das Wort *school*?",
	],
	transfer: [
		choice(
			"t1",
			"Was ist richtig?",
			"an old house",
			[
				["a old house", "Der Laut direkt danach zählt: *old*."],
				["an house", "In *house* hörst du das h."],
			],
			"*An* richtet sich nach dem Wort, das direkt folgt.",
		),
		type("t2", "Schreib die Mehrzahl: *one city, two ___*", ["cities"], "Konsonant + y wird zu *-ies*."),
		type("t3", "Schreib die Mehrzahl: *one tooth, two ___*", ["teeth"], "Wie *foot – feet* geht *tooth – teeth*."),
		tap(
			"t4",
			"Zwei Wörter sind falsch. Tipp sie an.",
			["Three", "womans", "carry", "two", "boxs", "of apples."],
			[1, 4],
			"Richtig sind *women* und *boxes*.",
		),
	],
	again: "Die Tabelle zu *a/an* und Mehrzahl noch einmal lesen",
	jobs: [
		"Erzähl von einem Ausflug auf einen Bauernhof. Nutze *an hour*, *children* und *sheep*.",
		"Erkläre drei Regeln für die Mehrzahl, je mit zwei Beispielen.",
	],
	starts: ["Our class visited …", "We saw an …", "Two women …", "There were three …"],
	card: "One sheep, two sheep, three sheep … zzz …",
};

const whose: StudioLesson = {
	id: "e5-genitive-possessives",
	topic: "Wem gehört das? Leo’s bag",
	picture: lostBox,
	explore: {
		kind: "finds",
		spots: [
			{ id: "bag", x: LOST.bag[0], y: LOST.bag[1], r: 52, label: "~blaue Sporttasche", ask: "Whose bag is this?", answer: "*It’s Leo’s bag.* Ein Besitzer: *’s*." },
			{ id: "shoes", x: LOST.shoes[0], y: LOST.shoes[1], r: 56, label: "~zwei Paar Turnschuhe", ask: "Whose shoes are these?", answer: "*They’re the girls’ shoes.* Zwei Besitzerinnen: Der Strich steht hinter dem s." },
			{ id: "book", x: LOST.book[0], y: LOST.book[1], r: 50, label: "~grünes Buch", ask: "Whose book is this?", answer: "*It’s Holly’s book.* Ein Name: *’s*." },
			{ id: "ball", x: LOST.ball[0], y: LOST.ball[1], r: 46, label: "~zerbissener Ball", ask: "Whose ball is this?", answer: "*It’s the dog’s ball.* Auch Tiere bekommen *’s*." },
		],
	},
	finalLook: "0 bag shoes book ball",
	hook: "Vier Fundsachen liegen auf dem Tisch. Finde heraus, wem sie gehören.",
	found: "Ein kleiner Strich zeigt, wem etwas gehört und ob es einer ist oder mehrere.",
	pieces: [
		{
			kind: "text",
			title: "Einer oder mehrere?",
			text: "Ein Besitzer bekommt *’s*. Endet die Mehrzahl schon auf s, kommt nur der Strich dahinter.",
			chips: [
				[c("owner", "my brother’s"), c("object", "bike", "ein Bruder")],
				[c("owner", "my brothers’"), c("object", "bikes", "zwei Brüder")],
			],
		},
		{
			kind: "text",
			title: "Mehrzahl ohne s",
			text: "*Children* endet nicht auf s. Deshalb bekommt das Wort *’s*.",
			chips: [[c("owner", "the children’s"), c("object", "room")], [c("owner", "the women’s"), c("object", "team")]],
		},
		{
			kind: "text",
			title: "Dinge: of",
			text: "Bei Dingen und Orten nimmst du *of*.",
			chips: [[c("object", "the door"), c("helper", "of"), c("owner", "the classroom")]],
		},
		{
			kind: "text",
			title: "its oder it’s?",
			text: "*Its* zeigt, wem etwas gehört. *It’s* ist kurz für *it is*.",
			chips: [
				[c("subject", "The cat"), c("verb", "drinks"), c("owner", "its"), c("object", "milk.")],
				[c("helper", "It’s"), c("object", "very cute.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Ein Kind oder mehrere?",
			"Schau genau, wo der Strich steht.",
			[
				["one", "eine Person", "subject"],
				["many", "mehrere", "owner"],
			],
			[
				["the boy’s bag", "one", "Der Strich steht vor dem s."],
				["the boys’ bag", "many", "Der Strich steht hinter dem s."],
				["my sister’s room", "one", "Der Strich steht vor dem s."],
				["my sisters’ room", "many", "Der Strich steht hinter dem s."],
				["my parents’ car", "many", "Eltern sind zwei. Der Strich steht hinter dem s."],
				["the teacher’s desk", "one", "Der Strich steht vor dem s."],
			],
			"Ein winziger Strich, und du siehst ihn!",
		),
		place(
			"rows",
			"Mein, dein, unser",
			"Welches Wort gehört zu wem?",
			[
				["he", "*he*", "subject"],
				["she", "*she*", "subject"],
				["it", "*it*", "subject"],
				["we", "*we*", "subject"],
				["they", "*they*", "subject"],
			],
			[
				["his name", "he", "Es geht um einen Jungen oder Mann."],
				["her dog", "she", "Es geht um ein Mädchen oder eine Frau."],
				["its first page", "it", "Es geht um ein Ding oder Tier."],
				["our class", "we", "*Our* heißt unser."],
				["their surname", "they", "Mehrere Personen haben etwas gemeinsam."],
			],
			"Alle Besitzer gefunden.",
		),
		mixer(
			"Zettel an der Fundkiste",
			"Such die richtige Form.",
			null,
			[
				["This is", [
					["Leo’s bag.", "Ein Name mit *’s*.", true],
					["the bag from Leo.", "Bei Personen nimmst du *’s*."],
				]],
				["Look at", [
					["the cover of the book.", "Bei Dingen steht *of*.", true],
					["the book his cover.", "Ein Buch ist kein *he*. Nimm *of*."],
				]],
				["The dog wants", [
					["its ball.", "*Its* ohne Strich: Der Ball gehört ihm.", true],
					["it’s ball.", "*It’s* heißt *it is*. Setz es ein und lies."],
				]],
			],
			"Die Zettel hängen, und jeder findet sein Ding.",
		),
	],
	tips: [
		"Es sind zwei Eltern. Das Wort endet schon auf s.",
		"Bei Dingen steht ein kurzes Wort mit o.",
		"Es sind mehrere Mädchen, also *they*.",
		"Ohne Strich! *It’s* wäre *it is*.",
	],
	transfer: [
		choice(
			"t1",
			"Zwei Hunde haben eine Hütte. Was ist richtig?",
			"the dogs’ house",
			[
				["the dog’s house", "So ist es nur ein Hund."],
				["the dogs house", "Es fehlt der Strich."],
			],
			"Mehrere Hunde: Der Strich steht hinter dem s.",
		),
		type(
			"t2",
			"Ergänze *its* oder *it’s*: *Look at the bird. ___ singing!*",
			["It's", "It is"],
			"Setz *it is* ein: *It is singing.* Das passt.",
		),
		tap(
			"t3",
			"Tipp an, wem etwas gehört.",
			["That is", "the children’s", "favourite", "game."],
			[1],
			"*The children’s* zeigt, wem das Spiel gehört.",
		),
		type(
			"t4",
			"Ergänze: *We love ___ school.* (unsere)",
			["our"],
			"Zu *we* gehört *our*.",
		),
	],
	again: "Das Gespräch an der Fundkiste noch einmal lesen",
	jobs: [
		"Wem gehört was bei dir zu Hause? Nutze *’s*, *of* und *our*.",
		"Schreib einen Dialog an der Fundkiste mit *Whose …?*, *its* und *it’s*.",
	],
	starts: ["This is my sister’s …", "Her …", "The door of …", "Our dog loves its …"],
	card: "Whose sandwich was this? It was the dog’s sandwich. Now it is.",
};

const pronouns: StudioLesson = {
	id: "e5-pronouns-subject-object",
	topic: "he oder him? she oder her?",
	picture: helpers,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Maya hilft Callum", say: "*She* handelt, *him* bekommt Hilfe." },
			{ text: "~Callum hilft Maya", say: "Jetzt handelt *he*, und *her* bekommt Hilfe." },
			{ text: "~Beide helfen uns", say: "*They* handeln, *us* bekommt Hilfe." },
		],
	},
	finalLook: "1",
	hook: "Der Korb ist schwer! Wer hilft wem? Schau, wie sich die Wörter ändern.",
	found: "Vor dem Verb steht *she*, dahinter *her*. Der Platz entscheidet.",
	pieces: [
		{
			kind: "text",
			title: "Vor dem Verb",
			text: "Hier steht, wer etwas tut.",
			look: "2",
			chips: [[c("subject", "I"), c("subject", "he"), c("subject", "she")], [c("subject", "we"), c("subject", "they")]],
		},
		{
			kind: "text",
			title: "Hinter dem Verb",
			text: "Hier steht, wen oder wem es trifft. Das Wort sieht anders aus.",
			chips: [
				[c("object", "me", "I"), c("object", "him", "he"), c("object", "her", "she")],
				[c("object", "us", "we"), c("object", "them", "they")],
			],
		},
		{
			kind: "text",
			title: "Nach for, with, at",
			text: "Auch nach diesen kleinen Wörtern steht die zweite Form.",
			chips: [[c("verb", "Come"), c("helper", "with"), c("object", "us!")], [c("verb", "Look"), c("helper", "at"), c("object", "them!")]],
		},
		{
			kind: "text",
			title: "Fragewörter",
			text: "*Who* fragt nach Personen, *whose* nach dem Besitzer. *Which* nimmst du bei einer kleinen Auswahl.",
			chips: [[c("time", "Which"), c("object", "juice – apple or orange?")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Vor oder hinter das Verb?",
			"Sortiere die kleinen Wörter.",
			[
				["sub", "vor dem Verb", "subject"],
				["obj", "hinter dem Verb", "object"],
			],
			[
				["he", "sub", "*He helps*: Er tut etwas."],
				["him", "obj", "*Ask him*: Du fragst ihn."],
				["they", "sub", "*They play*: Sie tun etwas."],
				["them", "obj", "*Look at them*: Du schaust sie an."],
				["we", "sub", "*We sing*: Wir tun etwas."],
				["us", "obj", "*Help us*: Hilf uns."],
			],
			"Sechs Wörter am richtigen Platz.",
		),
		place(
			"line",
			"Der Picknick-Chat",
			"Setz die passenden Wörter ein.",
			[
				["g1", "Where is Callum? I want to ask", "object"],
				["g2", "about the basket. –", "subject"],
				["g3", "is in the kitchen. Mum is making sandwiches for", "object"],
				["g4", "all. – And the apples? I can’t find", "object"],
			],
			[
				["him", "g1", "Nach dem Verb *ask*: Wen willst du fragen?"],
				["He", "g2", "Vor *is* steht, wer in der Küche ist."],
				["us", "g3", "Nach *for*: Für wen sind die Brote?"],
				["them", "g4", "Es sind mehrere Äpfel, und das Wort steht hinter dem Verb."],
			],
			"Das Picknick kann beginnen.",
			{ tail: "!" },
		),
		place(
			"rows",
			"Welches Fragewort?",
			"Welche Frage passt zur Antwort?",
			[
				["r1", "*It’s Mia’s jacket.*", "owner"],
				["r2", "*Mr Evans is.*", "subject"],
				["r3", "*The number 12 bus.*", "object"],
				["r4", "*Because it’s cold.*", "time"],
				["r5", "*In the fridge.*", "place"],
			],
			[
				["Whose jacket is this?", "r1", "Gefragt ist, wem sie gehört."],
				["Who is your teacher?", "r2", "Die Antwort ist eine Person."],
				["Which bus do we take?", "r3", "Es gibt eine kleine Auswahl an Bussen."],
				["Why are you wearing a hat?", "r4", "*Because* nennt einen Grund."],
				["Where is the juice?", "r5", "Die Antwort ist ein Ort."],
			],
			"Fünf Fragen, fünf passende Antworten.",
		),
	],
	tips: [
		"Es sind mehrere Äpfel, und das Wort steht hinter dem Verb.",
		"Aus *he* wird hinter dem Verb …",
		"Nach *for* steht die zweite Form von *we*.",
		"Zwei Säfte zur Auswahl: Das Fragewort beginnt mit *Wh-* und endet mit *-ch*.",
	],
	transfer: [
		type(
			"t1",
			"Ersetze die Namen: *Can you see Ben and Zara?* → *Can you see ___?*",
			["them"],
			"Zwei Personen hinter dem Verb: *them*.",
		),
		choice(
			"t2",
			"Welcher Satz stimmt?",
			"She plays with me.",
			[
				["Her plays with me.", "Vor dem Verb steht die andere Form."],
				["She plays with I.", "Nach *with* steht die andere Form."],
			],
			"Vor dem Verb *she*, nach *with* *me*.",
		),
		tap(
			"t3",
			"Ein Wort ist falsch. Tipp es an.",
			["Grandma", "often", "tells", "we", "funny stories."],
			[3],
			"Hinter dem Verb steht *us*.",
		),
		choice(
			"t4",
			"Die Antwort lautet *It’s Leo’s pen.* Wie war die Frage?",
			"Whose pen is this?",
			[
				["Who is this pen?", "*Who* fragt nach einer Person."],
				["Which pen is this?", "Gefragt war, wem er gehört."],
			],
			"*Whose* fragt nach dem Besitzer.",
		),
	],
	again: "Den Picknick-Chat noch einmal lesen",
	jobs: [
		"Erzähl von deiner Familie. Nutze *he*, *she*, *they* und *him*, *her*, *them*.",
		"Schreib ein Quiz mit *Who*, *Whose*, *Which* und *Why*, dazu die Antworten.",
	],
	starts: ["My brother …", "I often play with …", "She helps …", "We visit them …"],
	card: "I helped her, she helped me, and the basket helped us all!",
};

const present: StudioLesson = {
	id: "e5-simple-present",
	topic: "Jeden Tag: Das s springt",
	picture: sJumps,
	explore: {
		kind: "beats",
		calls: ["*Leo* statt *I*", "Verneine den Satz", "Mach eine Frage"],
		captions: [
			"Bei *Leo* springt ein s an das Verb: *rides*.",
			"*Doesn’t* nimmt das s mit. *Ride* steht wieder ohne s.",
			"Auch *Does* trägt das s. Es gibt nur ein einziges!",
		],
	},
	finalLook: "2",
	hook: "Es gibt nur ein goldenes s im ganzen Zug. Wohin springt es?",
	found: "Entweder am Verb oder an *does*, nie an beiden.",
	pieces: [
		{
			kind: "text",
			title: "He, she, it: das s muss mit",
			text: "Was regelmäßig passiert, steht im *simple present*. Bei *he*, *she*, *it* kommt ein s ans Verb.",
			chips: [[c("subject", "I"), c("verb", "play."), c("subject", "She"), c("verb", "plays.")]],
		},
		{
			kind: "text",
			title: "So schreibst du es",
			text: "Nach Zischlauten und nach o steht *-es*. Aus Konsonant + y wird *-ies*. *Have* wird *has*.",
			chips: [
				[c("verb", "washes"), c("verb", "goes")],
				[c("verb", "tidies"), c("verb", "has")],
			],
		},
		{
			kind: "text",
			title: "Nicht",
			text: "Nimm *don’t* oder bei *he*, *she*, *it* *doesn’t*. Danach steht das Verb ohne s.",
			look: "2",
			chips: [[c("subject", "Leo"), c("helper", "doesn’t"), c("verb", "ride"), c("object", "a bike.")]],
		},
		{
			kind: "text",
			title: "Fragen und Antworten",
			text: "*Do* oder *does* fährt nach vorn und kommt in der Antwort wieder.",
			chips: [
				[c("helper", "Does"), c("subject", "Mia"), c("verb", "watch"), c("object", "TV?")],
				[c("object", "No,"), c("subject", "she"), c("helper", "doesn’t.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Endung?",
			"Setz jedes Verb hinter *she*. Was kommt ans Ende?",
			[
				["s", "*-s*", "subject"],
				["es", "*-es*", "verb"],
				["ies", "*-y → -ies*", "owner"],
			],
			[
				["get", "s", "Ein ganz normales Verb."],
				["play", "s", "Vor dem y steht ein Vokal. Das y bleibt."],
				["wash", "es", "Das Verb endet mit einem Zischlaut."],
				["go", "es", "Nach dem o steht *-es*."],
				["tidy", "ies", "Vor dem y steht ein d, also ein Konsonant."],
				["carry", "ies", "Vor dem y steht ein r, also ein Konsonant."],
			],
			"Sechs Endungen, alle richtig geschrieben.",
		),
		mark(
			"text",
			"Ein s zu viel",
			"In zwei Sätzen steckt ein s zu viel. Tipp das Verb an.",
			[
				["Leo", "Das ist die Person."],
				["gets up", "Bei *Leo* gehört das s ans Verb."],
				["at six. He doesn’t", "*Doesn’t* trägt das s schon."],
				["takes", "Nach *doesn’t* steht das Verb ohne s.", true],
				["the bus. Mia", "Hier beginnt ein neuer Satz."],
				["tidies", "Bei *Mia* stimmt die Endung."],
				["her desk. Does she", "*Does* trägt das s schon."],
				["does", "Hier ist es zu viel: *Does she do …?*", true],
				["her homework, too?", "Dieser Teil stimmt."],
			],
			"Beide überzähligen s gefunden.",
		),
		mixer(
			"Ein Tag bei Familie Miller",
			"Bring das s an die richtige Stelle.",
			["0", "1", "2", "3"],
			[
				["Leo", [
					["rides", "Bei *Leo* trägt das Verb ein s.", true],
					["ride", "Leo ist *he*. Da fehlt etwas."],
				], "his bike to school."],
				["He", [
					["doesn’t take", "*Doesn’t* hat das s, *take* nicht.", true],
					["doesn’t takes", "Zwei s sind eins zu viel."],
				], "the bus."],
				["", [
					["Does Mia walk", "*Does* hat das s, *walk* nicht.", true],
					["Do Mia walks", "Mia ist *she*. Tausche das s an die richtige Stelle."],
				], "to school?"],
			],
			"Das goldene s sitzt jedes Mal richtig.",
		),
	],
	tips: [
		"Nach *doesn’t* steht das Verb ohne s.",
		"Vor dem y steht ein Konsonant.",
		"Leo ist *he*. Das Hilfswort trägt das s.",
		"Bei *is* steht das Häufigkeitswort dahinter.",
	],
	transfer: [
		type("t1", "Ergänze die richtige Form: *My dad ___ (watch) football.*", ["watches"], "Nach ch steht *-es*."),
		choice(
			"t2",
			"Welcher Satz stimmt?",
			"Callum doesn’t like cheese.",
			[
				["Callum doesn’t likes cheese.", "Nach *doesn’t* steht kein s mehr."],
				["Callum don’t like cheese.", "Callum ist *he*."],
			],
			"*Doesn’t* und dann die Grundform.",
		),
		type("t3", "Antworte kurz: *Does the shop open at nine?* – *Yes, it ___.*", ["does"], "*Does* in der Frage, *does* in der Antwort."),
		choice(
			"t4",
			"*Tomorrow the train leaves at 9.15.* Was bedeutet das?",
			"~Es steht so im Fahrplan für morgen.",
			[
				["~Der Zug ist gestern gefahren.", "*Tomorrow* heißt morgen."],
				["~Der Zug fährt jeden Tag.", "Es geht nur um morgen."],
			],
			"Mit *tomorrow* zeigt das *simple present* einen festen Fahrplan.",
		),
	],
	again: "Den Tag der Familie Miller noch einmal lesen",
	jobs: [
		"Beschreibe deinen Tag und den Tag eines Familienmitglieds.",
		"Schreib ein Interview übers Wochenende und erkläre den Satz vom Sportzug.",
	],
	starts: ["I usually get up …", "My brother goes …", "He doesn’t like …", "In the evening we …"],
	card: "Leo rides, Mia walks, and the cat never gets up.",
};

const progressive: StudioLesson = {
	id: "e5-present-progressive",
	topic: "Jetzt gerade: is playing",
	picture: yard,
	explore: {
		kind: "finds",
		spots: [
			{ id: "callum", x: YARD.callum[0], y: YARD.callum[1] + 40, r: 48, label: "~Kind mit Schläger", ask: "Callum …", answer: "*is playing* table tennis." },
			{ id: "owen", x: YARD.owen[0], y: YARD.owen[1] + 40, r: 48, label: "~laufendes Kind", ask: "Owen …", answer: "*is running* across the yard." },
			{ id: "zara", x: YARD.zara[0], y: YARD.zara[1] + 30, r: 50, label: "~Kind auf der Bank", ask: "Zara …", answer: "*is sitting* on the bench." },
			{ id: "evans", x: 630, y: 230, r: 52, label: "~Lehrkraft an der Tafel", ask: "Mr Evans …", answer: "*is writing* on the board." },
		],
	},
	finalLook: "0 callum owen zara evans",
	hook: "Live vom Schulhof! Was tun die vier genau in diesem Moment?",
	found: "Immer zwei Teile: *is* und ein Verb mit *-ing*.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Teile, immer",
			text: "Nimm *am*, *is* oder *are* und ein Verb mit *-ing*. Fehlt ein Teil, ist der Satz kaputt.",
			chips: [[c("subject", "Owen"), c("helper", "is"), c("verb", "running.")], [c("subject", "We"), c("helper", "are"), c("verb", "singing.")]],
		},
		{
			kind: "text",
			title: "Das e fällt weg",
			text: "Ein stummes e am Ende verschwindet vor *-ing*.",
			chips: [[c("verb", "write"), c("time", "→"), c("verb", "writing")], [c("verb", "make"), c("time", "→"), c("verb", "making")]],
		},
		{
			kind: "text",
			title: "Doppelt nach kurzem Vokal",
			text: "Nach einem kurzen, betonten Vokal verdoppelst du den letzten Buchstaben.",
			chips: [[c("verb", "run"), c("time", "→"), c("verb", "running")], [c("verb", "sit"), c("time", "→"), c("verb", "sitting")]],
		},
		{
			kind: "text",
			title: "Nein und Frage",
			text: "Es geht wie bei *to be*: verneinen oder nach vorn stellen.",
			chips: [
				[c("subject", "Zara"), c("helper", "isn’t"), c("verb", "playing.")],
				[c("helper", "Are"), c("subject", "you"), c("verb", "listening?")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wie schreibst du es mit -ing?",
			"Sortiere nach der Regel.",
			[
				["plain", "nur *-ing*", "subject"],
				["drop", "e weg", "verb"],
				["double", "verdoppeln", "owner"],
			],
			[
				["play", "plain", "Hier ändert sich nichts."],
				["read", "plain", "Der Vokal ist lang. Nichts wird verdoppelt."],
				["ride", "drop", "Das e am Ende ist stumm."],
				["have", "drop", "Das e am Ende ist stumm."],
				["swim", "double", "Das i ist kurz: *swimming*."],
				["stop", "double", "Das o ist kurz: *stopping*."],
			],
			"Alle Schreibregeln angewendet.",
		),
		spot(
			"Live-Reporter",
			"Hör oder lies: Wer ist gemeint?",
			"0",
			[
				["callum", YARD.callum[0], YARD.callum[1] + 40, "~Kind mit Schläger", 48],
				["owen", YARD.owen[0], YARD.owen[1] + 40, "~laufendes Kind", 48],
				["zara", YARD.zara[0], YARD.zara[1] + 30, "~Kind auf der Bank", 50],
				["evans", 630, 230, "~Lehrkraft an der Tafel", 52],
			],
			[
				["This person is eating an apple.", "zara", "*Eating* kommt von *eat*, essen."],
				["He is holding a red bat.", "callum", "Ein *bat* ist hier der Schläger."],
				["This person isn’t wearing a uniform.", "evans", "*Isn’t wearing*: Wer trägt keine Uniform?"],
				["He is running very fast.", "owen", "*Running* kommt von *run*, laufen."],
			],
			"Reporter-Prüfung bestanden!",
		),
		mixer(
			"Am Telefon",
			"Erzähl, was gerade passiert.",
			null,
			[
				["Hi! I", [
					["am sitting", "Zwei Teile, und das t ist doppelt.", true],
					["sitting", "Ein Teil fehlt: *am*."],
				], "in the garden."],
				["Mum", [
					["is making", "Das e ist weg, *is* ist da.", true],
					["is makeing", "Das stumme e fällt weg."],
				], "a cake."],
				["", [
					["Are you coming", "*Are* steht vorn.", true],
					["You are coming", "Bei der Frage tauschen zwei Wörter."],
				], "to us?"],
			],
			"Der Anruf klappt. Der Kuchen wartet!",
		),
	],
	tips: [
		"Bei *write* fällt etwas weg, bei *swim* kommt etwas dazu.",
		"Zwei Teile: *is* und *sit* mit doppeltem t.",
		"Zwei Teile: *is* und *write* ohne das stumme e.",
		"Bei *you* steht dieselbe Form wie bei *they*.",
	],
	transfer: [
		type("t1", "Ergänze: *Look! The dog ___ (swim) in the lake.*", ["is swimming", "'s swimming"], "Zwei Teile und doppeltes m: *is swimming*."),
		tap(
			"t2",
			"Welcher Satz ist kaputt? Tipp ihn an.",
			["We are dancing.", "She reading a book.", "They aren’t sleeping."],
			[1],
			"Es fehlt *is*: *She is reading a book.*",
		),
		choice(
			"t3",
			"*Is it raining?* Welche Antwort passt?",
			"No, it isn’t.",
			[
				["No, it doesn’t.", "Die Frage beginnt mit *is*."],
				["No, it raining.", "Da fehlt ein Teil."],
			],
			"*Is* in der Frage, *isn’t* in der Antwort.",
		),
		choice(
			"t4",
			"*We are meeting Tom at three o’clock tomorrow.* Was bedeutet das?",
			"~Wir sind morgen mit Tom verabredet.",
			[
				["~Wir treffen Tom jetzt gerade.", "Achte auf das Zeitwort am Ende."],
				["~Wir haben Tom gestern getroffen.", "*Tomorrow* heißt morgen."],
			],
			"Mit *tomorrow* zeigt die Form eine feste Verabredung.",
		),
	],
	again: "Den Live-Bericht vom Schulhof noch einmal lesen",
	jobs: [
		"Schau aus dem Fenster: Was passiert gerade? Schreib vier Sätze.",
		"Schreib ein Telefongespräch: *What are you doing right now?*",
	],
	starts: ["Right now I am …", "A neighbour is …", "Two children are …", "It isn’t …"],
	card: "Guess what! I’m writing this card on a moving train.",
};

export const FORMS: StudioLesson[] = [be, got, nouns, whose, pronouns, present, progressive];
