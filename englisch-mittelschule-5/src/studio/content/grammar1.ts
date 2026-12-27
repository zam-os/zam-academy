// Fifth stop, Belfast: a and an at the harbour, one and many, little words
// for people and things, and the first sentence trains.
import {
	CREW,
	craneArticle,
	farm,
	haveGot,
	LOST,
	lostBox,
	PICNIC,
	picnic,
	toBe,
	whoIsIt,
} from "../scenes/belfast";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap } from "./make";

const articles: StudioLesson = {
	id: "e5m-articles-plurals",
	topic: "a, an, the und die Mehrzahl",
	picture: craneArticle,
	explore: {
		kind: "words",
		slots: [["a", "an"], ["apple", "book", "umbrella", "uniform"]],
		goal: "a0 b3",
		say: "*A uniform!* Der erste Buchstabe ist ein u, aber du sprichst /j/ wie in „ja“.",
		also: {
			"a1 b0": "*An apple*: Das Wort beginnt mit einem Vokallaut. Grün!",
			"a0 b1": "*A book*: Das Wort beginnt mit einem Konsonanten. Grün!",
			"a1 b2": "*An umbrella*: Hier klingt das u wie ein kurzes a. Grün!",
			"a0 b0": "Rot! *A apple* stolpert beim Sprechen. Hör auf den ersten Laut.",
			"a1 b1": "Rot! Vor *book* brauchst du kein n.",
			"a0 b2": "Rot! Sprich *umbrella* laut: Es beginnt mit einem Vokallaut.",
			"a1 b3": "Rot! Sprich *uniform* laut: Es beginnt mit /j/.",
		},
	},
	finalLook: "a1 b0",
	hook: "Der Kran hebt nur, wenn das Schild stimmt. Bring *uniform* auf Grün!",
	found: "Es zählt der erste Laut, nicht der erste Buchstabe.",
	pieces: [
		{
			kind: "text",
			title: "Hör auf den Anfang",
			text: "*An* steht vor einem Vokallaut, *a* vor allen anderen. Bei *hour* ist das h stumm, darum *an hour*.",
			chips: [[c("verb", "an"), c("object", "apple")], [c("verb", "an"), c("object", "hour")], [c("subject", "a"), c("object", "uniform")]],
		},
		{
			kind: "text",
			title: "the bleibt gleich",
			look: "a0 b1",
			text: "*The* heißt der, die und das. Es ändert sich nie, auch nicht in der Mehrzahl.",
			chips: [[c("owner", "the"), c("object", "book")], [c("owner", "the"), c("object", "books")]],
		},
		{
			kind: "text",
			title: "Die Mehrzahl mit s",
			look: "a1 b2",
			text: "Meist hängst du ein s an. Nach Zischlauten wie x, s, sh und ch sind es zwei Buchstaben: *-es*.",
			chips: [[c("subject", "two book**s**"), c("subject", "three cat**s**")], [c("place", "two box**es**"), c("place", "two bus**es**")]],
		},
		{
			kind: "text",
			title: "Wörter auf y",
			look: "a0 b3",
			text: "Steht vor dem y ein Konsonant, wird daraus *-ies*. Steht davor ein Vokal, bleibt das y.",
			chips: [[c("verb", "story"), c("verb", "stor**ies**")], [c("object", "boy"), c("object", "boy**s**")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"a oder an?",
			"Sprich jedes Wort laut und lege es ab.",
			[
				["a", "*a*", "subject"],
				["an", "*an*", "verb"],
			],
			[
				["orange", "an", "Du hörst zuerst ein o."],
				["egg", "an", "Du hörst zuerst ein e."],
				["hour", "an", "Das h hörst du nicht. Es klingt wie *our*."],
				["pencil", "a", "Du hörst zuerst ein p."],
				["house", "a", "Hier hörst du das h."],
				["university", "a", "Du hörst zuerst /j/ wie bei *uniform*."],
			],
			"Dein Ohr entscheidet richtig!",
		),
		place(
			"boxes",
			"Welche Endung?",
			"Wie bildest du die Mehrzahl?",
			[
				["s", "*-s*", "subject"],
				["es", "*-es*", "place"],
				["ies", "*-ies*", "verb"],
			],
			[
				["pencil", "s", "*Pencils*: kein Zischlaut am Ende."],
				["boy", "s", "*Boys*: Vor dem y steht ein Vokal."],
				["box", "es", "*Boxes*: Das x ist ein Zischlaut."],
				["sandwich", "es", "*Sandwiches*: Das ch ist ein Zischlaut."],
				["city", "ies", "*Cities*: Vor dem y steht ein t."],
				["story", "ies", "*Stories*: Vor dem y steht ein r."],
			],
			"Sechs Wörter, drei Regeln, kein Problem.",
		),
		mark(
			"text",
			"Was ist in der Tasche?",
			"In Leos Liste stecken drei Fehler. Tipp sie an.",
			[
				["an apple", "Richtig, *apple* beginnt mit einem Vokallaut."],
				["a orange", "*Orange* beginnt mit einem Vokallaut.", true],
				["two sandwiches", "Richtig, nach ch kommt *-es*."],
				["three storys", "Aus y wird hier *-ies*.", true],
				["a uniform", "Richtig, am Anfang klingt /j/."],
				["two boxs", "Nach x kommt *-es*.", true],
				["four toys", "Richtig, vor dem y steht ein Vokal."],
			],
			"*An orange, stories, boxes*: Jetzt stimmt die Liste.",
		),
	],
	tips: [
		"Sprich beide Wörter laut. Eins beginnt mit /j/.",
		"Das x ist ein Zischlaut.",
		"Vor dem y steht ein r. Was wird aus dem y?",
	],
	slips: [
		"Die beiden Artikel sind genau vertauscht.",
		"*University* beginnt mit dem Laut /j/.",
	],
	bonus: [
		choice(
			"t1",
			"Was ist richtig?",
			"an old uniform",
			[
				["a old uniform", "Jetzt steht *old* direkt nach dem Artikel. Womit beginnt es?"],
				["an uniform", "*Uniform* beginnt mit /j/."],
			],
			"Es zählt der Anfangslaut direkt nach dem Artikel: *old* beginnt mit Vokallaut (*an old uniform*), *uniform* mit /j/ (*a uniform*).",
		),
		tap(
			"b1",
			"In fünf kurzen Sätzen stecken zwei Fehler bei *a/an* oder der Mehrzahl. Tipp beide Sätze an.",
			[
				"There are two watchs on the table.",
				"I have got an umbrella.",
				"Three babys sleep in the room.",
				"My sister has got a uniform.",
				"We wait for an hour.",
			],
			[0, 2],
			"Nach dem Zischlaut *ch* folgt *-es* (*two watches*), und Konsonant + *y* wird zu *-ies* (*three babies*).",
		),
	],
	again: "Die Beispiele aus der Schultasche noch einmal lesen",
	jobs: [
		"Was ist in deiner Tasche? Drei Sätze mit *a, an, the* und einer Mehrzahl.",
		"Erkläre die vier Pluralregeln, jede mit einem eigenen Satz.",
	],
	starts: ["I have got a …", "I have got an …", "The books are …", "One box, two …"],
	card: "An apple, a book and a uniform. The crane is happy!",
};

const irregular: StudioLesson = {
	id: "e5m-irregular-plurals",
	topic: "Mehrzahl ohne s",
	picture: farm,
	explore: {
		kind: "choose",
		options: [
			{ text: "man", say: "*One man, two men.* Aus a wird e." },
			{ text: "woman", say: "*One woman, two women.* Sprich vorne „wimm“." },
			{ text: "child", say: "*One child, three children.* Da kommt etwas dazu." },
			{ text: "mouse", say: "*One mouse, four mice.* Das Wort ändert sich ganz." },
			{ text: "sheep", say: "*One sheep, three sheep.* Hier ändert sich gar nichts!" },
		],
	},
	finalLook: "5",
	hook: "Aus eins mach viele! Bei welchem Wort ändert sich gar nichts?",
	found: "Fünf Wörter, kein einziges s in der Mehrzahl. Diese Wörter lernst du auswendig.",
	pieces: [
		{
			kind: "text",
			title: "Ein Buchstabe wechselt",
			look: "2",
			text: "Bei *man* und *woman* wird aus dem a ein e.",
			chips: [[c("subject", "m**a**n"), c("verb", "m**e**n")], [c("subject", "wom**a**n"), c("verb", "wom**e**n")]],
		},
		{
			kind: "text",
			title: "Neu oder ganz gleich",
			look: "3",
			text: "*Children* und *mice* musst du dir merken. *Sheep* bleibt, wie es ist.",
			chips: [[c("subject", "child"), c("verb", "children")], [c("subject", "mouse"), c("verb", "mice")], [c("subject", "sheep"), c("verb", "sheep")]],
		},
		{
			kind: "text",
			title: "food und fruit",
			text: "*Food* und *fruit* sind Sammelwörter. Sie stehen ohne s und mit *is*.",
			chips: [[c("subject", "Fruit"), c("helper", "is"), c("object", "healthy.")], [c("subject", "The food"), c("helper", "is"), c("object", "good.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Eins und viele",
			"Lege die Mehrzahl neben die Einzahl.",
			[
				["man", "*one man*", "subject"],
				["woman", "*one woman*", "subject"],
				["child", "*one child*", "subject"],
				["mouse", "*one mouse*", "subject"],
				["sheep", "*one sheep*", "subject"],
			],
			[
				["two men", "man", "Nur ein Vokal ändert sich."],
				["two women", "woman", "Nur ein Vokal ändert sich."],
				["two children", "child", "Am Ende kommt *-ren* dazu."],
				["two mice", "mouse", "Das Wort klingt jetzt wie *nice*."],
				["two sheep", "sheep", "Dieses Wort ändert sich nicht."],
			],
			"Fünf Paare, die du ab jetzt auswendig kannst.",
		),
		spot(
			"Picknick im Park",
			"Lies den Satz und tipp auf die richtige Stelle im Bild.",
			"0",
			[
				["men", ...PICNIC.men, "~linke Seite der Bank", 60],
				["women", ...PICNIC.women, "~rechte Seite der Bank", 70],
				["food", ...PICNIC.food, "~Decke auf der Wiese", 62],
				["children", ...PICNIC.children, "~Gruppe auf der Wiese", 90],
				["sheep", ...PICNIC.sheep, "~Tiere hinter dem Zaun", 62],
			],
			[
				["Five children play with a red ball.", "children", "*Children* sind Kinder. Such den roten Ball."],
				["Three women sit on the bench.", "women", "Zähle auf der Bank: *three women*."],
				["The sheep are behind the fence.", "sheep", "*Fence* ist der Zaun."],
				["The food is on the blanket.", "food", "*Blanket* ist die Decke."],
				["Two men sit on the bench.", "men", "Auf der Bank sitzen zwei Männer."],
			],
			"Du hast das ganze Picknick verstanden.",
			picnic,
		),
		mark(
			"text",
			"Zu viele s",
			"Drei Wörter gibt es so nicht. Tipp sie an.",
			[
				["Two womans", "Die Mehrzahl heißt *women*.", true],
				["eat bread.", "Das ist richtig."],
				["Four childs", "Die Mehrzahl heißt *children*.", true],
				["play with a dog.", "Das ist richtig."],
				["Ten sheeps", "*Sheep* bleibt ohne s.", true],
				["are in the field.", "Das ist richtig."],
				["The fruit is fresh.", "Richtig: *Fruit* steht mit *is*."],
			],
			"*Women, children, sheep*: Alle s sind weg.",
		),
	],
	tips: [
		"Such den Satz ohne *womans* und mit dem richtigen Verb.",
		"Aus eins mach sechs: Am Ende steht *-ren*.",
		"*Fruit* ist ein Sammelwort. Es steht wie ein einzelnes Ding.",
	],
	slips: [
		"*Womans* und *childs* gibt es nicht.",
		"Frauen und Kinder sind viele: *eat* ohne s.",
	],
	bonus: [
		choice(
			"t2",
			"Auf dem Schild im Schwimmbad steht *WOMEN*. Für wen ist die Tür?",
			"~für Frauen, mehrere",
			[
				["~für genau eine Frau", "Eine Frau heißt *woman*, mit a."],
				["~für Männer", "Männer heißt *men*."],
			],
			"*Women* (mit *e*) ist die unregelmäßige Mehrzahl von *woman*: für Frauen, mehrere.",
		),
		choice(
			"t4",
			"Welcher Satz ist richtig?",
			"The food is great!",
			[
				["The food are great!", "*Food* steht mit *is*."],
				["The foods is great!", "*Food* steht hier ohne s."],
			],
			"*Food* ist ein Sammelbegriff ohne Plural-s und steht im Singular mit *is*: *The food is great!*",
		),
	],
	again: "Die Szene im Park noch einmal lesen",
	jobs: [
		"Beschreibe ein Schulfest: drei Sätze mit *men, women, children* und *food*.",
		"Schreib fünf Sätze mit eins und vielen, zum Beispiel *mouse* und *mice*.",
	],
	starts: ["Two men …", "Three women …", "Many children …", "The food is …"],
	card: "One sheep, two sheep, three sheep … Good night!",
};

const pronouns: StudioLesson = {
	id: "e5m-subject-pronouns",
	topic: "he, she, it, we, they",
	picture: whoIsIt,
	explore: {
		kind: "choose",
		options: [
			{ text: "Emma", say: "Emma ist ein Mädchen: *She is eleven.*", at: [CREW.emma[0], CREW.emma[1], 56] },
			{ text: "Ben", say: "Ben ist ein Junge: *He is in Class 5A.*", at: [CREW.ben[0], CREW.ben[1], 56] },
			{ text: "the bike", say: "Ein Ding ist immer *it*: *It is blue.*", at: [CREW.bike[0], CREW.bike[1], 60] },
			{ text: "Emma and Ben", say: "Zwei oder mehr sind *they*: *They walk to school.*" },
			{ text: "Ben and I", say: "Leo spricht von sich und Ben: *We love sport.*", at: [CREW.leo[0], CREW.leo[1], 56] },
		],
	},
	finalLook: "4",
	hook: "Ich will nicht immer alle Namen sagen. Welches kurze Wort passt zu wem?",
	found: "Fünf kurze Wörter ersetzen jeden Namen. So klingt dein Text gleich besser.",
	pieces: [
		{
			kind: "text",
			title: "Erst der Name, dann das kurze Wort",
			look: "1",
			text: "Im ersten Satz nennst du den Namen. Danach genügt *he*, *she*, *it*, *we* oder *they*.",
			chips: [
				[c("subject", "Emma"), c("verb", "is"), c("object", "eleven.")],
				[c("subject", "She"), c("verb", "lives"), c("place", "in Bath.")],
			],
		},
		{
			kind: "text",
			title: "Dinge sind it",
			look: "3",
			text: "Auf Deutsch ist der Tisch „er“ und die Lampe „sie“. Auf Englisch ist jedes einzelne Ding *it*.",
			chips: [[c("subject", "the table"), c("owner", "it")], [c("subject", "the lamp"), c("owner", "it")]],
		},
		{
			kind: "text",
			title: "Mehrere sind they",
			text: "Bei mehreren Personen, Tieren oder Dingen sagst du *they*. Bist du selbst dabei, heißt es *we*.",
			chips: [[c("subject", "two books"), c("owner", "they")], [c("subject", "Ben and I"), c("owner", "we")]],
		},
		{
			kind: "text",
			title: "I ist immer groß",
			look: "5",
			text: "Das Wort *I* schreibst du überall groß, auch mitten im Satz.",
			chips: [[c("subject", "Ben and I"), c("verb", "play"), c("object", "table tennis.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches kurze Wort?",
			"Lege jede Karte zum passenden Pronomen.",
			[
				["he", "*he*", "subject"],
				["she", "*she*", "verb"],
				["it", "*it*", "owner"],
				["they", "*they*", "object"],
			],
			[
				["my father", "he", "Dein Vater ist eine männliche Person."],
				["Aunt Kate", "she", "*Aunt* ist die Tante."],
				["the red bus", "it", "Ein einzelnes Ding ist *it*."],
				["my English book", "it", "Ein einzelnes Ding ist *it*."],
				["two cats", "they", "Mehrere Tiere sind *they*."],
				["Tim and Lucy", "they", "Zwei Personen sind *they*."],
			],
			"Jeder Name hat sein kurzes Wort.",
		),
		mixer(
			"Schluss mit Wiederholungen",
			"Wähle das passende Wort für den zweiten Satz.",
			null,
			[
				["Zara has got a new ball.", [
					["It is red.", "Der Ball ist ein Ding.", true],
					["He is red.", "„Der“ Ball ist auf Englisch trotzdem *it*."],
				]],
				["Leo and I are friends.", [
					["We play tennis.", "Du bist selbst dabei: *we*.", true],
					["They play tennis.", "*They* sind andere. Hier bist du dabei."],
				]],
				["The buses are late.", [
					["They are always late.", "Mehrere Dinge sind *they*.", true],
					["It is always late.", "Es sind mehrere Busse."],
				]],
			],
			"Kurz, klar und ohne Wiederholung.",
		),
		mark(
			"text",
			"Er, sie oder es?",
			"Drei Pronomen sind falsch. Tipp sie an.",
			[
				["My sister is ten.", "Hier steht noch kein Pronomen."],
				["He", "Eine Schwester ist *she*.", true],
				["likes music. Her guitar is old.", "Das ist richtig."],
				["She", "Eine Gitarre ist ein Ding, also *it*.", true],
				["is brown. My parents are nice.", "Das ist richtig."],
				["We", "Die Eltern sind andere Personen, also *they*.", true],
				["like music too.", "Das ist richtig."],
			],
			"*She, it, they*: Jetzt passt jedes Wort.",
		),
	],
	tips: [
		"Zwei Busse sind mehr als einer.",
		"Ein Fahrrad ist ein einzelnes Ding.",
		"Du bist selbst dabei: mein Bruder und ich.",
	],
	slips: [
		"*It* passt nur zu einem einzigen Ding.",
		"*We* sagst du nur, wenn du selbst dabei bist.",
	],
	bonus: [
		choice(
			"t1",
			"*Where are my shoes? – …*",
			"They are under the bed.",
			[
				["It is under the bed.", "Schuhe sind zwei, also Mehrzahl."],
				["She is under the bed.", "*She* ist eine weibliche Person."],
			],
			"*Shoes* steht im Plural (mehrere Dinge), deshalb ersetzt du es durch *they*: *They are under the bed.*",
		),
		tap(
			"t3",
			"Was kannst du durch *it* ersetzen? Tipp zwei an.",
			["my brother", "the lamp", "two pens", "my school", "Ben and Emma"],
			[1, 3],
			"*The lamp* und *my school* sind einzelne Dinge im Singular und werden durch *it* ersetzt (*my brother* = *he*; *two pens* und *Ben and Emma* = *they*).",
		),
	],
	again: "Den Text über die Freunde noch einmal lesen",
	jobs: [
		"Schreib den Text über Mia neu, mit *he, she, it, we* und *they*.",
		"Stell zwei Personen und ein Ding vor. Benutze vier Pronomen.",
	],
	starts: ["Mia is ten. She …", "The dog …. It …", "They are …", "We are …"],
	card: "Emma and Ben are here. They are in Class 5A!",
};

const owners: StudioLesson = {
	id: "e5m-possessives-genitive",
	topic: "Wem gehört das?",
	picture: lostBox,
	explore: {
		kind: "finds",
		spots: [
			{ id: "bag", x: LOST.bag[0], y: LOST.bag[1], r: 52, label: "~blaue Sporttasche", ask: "Die Tasche:", answer: "*It is Leo’s bag.* Der Name bekommt *’s*." },
			{ id: "shoes", x: LOST.shoes[0], y: LOST.shoes[1], r: 56, label: "~zwei Paar Turnschuhe", ask: "Die Schuhe:", answer: "*They are the girls’ shoes.* Zwei Mädchen: Der Strich steht nach dem s." },
			{ id: "book", x: LOST.book[0], y: LOST.book[1], r: 50, label: "~grünes Buch", ask: "Das Buch:", answer: "*It is Holly’s book.* Auch hier: Name und *’s*." },
			{ id: "ball", x: LOST.ball[0], y: LOST.ball[1], r: 46, label: "~zerbissener Ball", ask: "Der Ball:", answer: "*It is the dog’s ball.* Auch Tiere bekommen *’s*." },
		],
	},
	finalLook: "0 bag shoes book ball",
	hook: "Vier Fundsachen, vier Besitzer. Tipp auf ein Ding: Wem gehört es?",
	found: "Der Strich heißt Apostroph. Er zeigt, wem etwas gehört.",
	pieces: [
		{
			kind: "text",
			title: "Einer oder mehrere?",
			text: "Ein Besitzer bekommt *’s*. Endet die Mehrzahl schon auf s, kommt nur der Apostroph dahinter.",
			chips: [
				[c("owner", "my sister’s"), c("object", "room", "eine Schwester")],
				[c("owner", "my sisters’"), c("object", "room", "zwei Schwestern")],
			],
		},
		{
			kind: "text",
			title: "Mehrzahl ohne s",
			text: "*Children, men* und *women* enden nicht auf s. Darum bekommen sie *’s*.",
			chips: [[c("owner", "the children’s"), c("object", "books")]],
		},
		{
			kind: "text",
			title: "his oder her?",
			look: "0 bag book",
			text: "Schau auf den Besitzer, nicht auf das Ding. Gehört es Tom, heißt es *his*. Gehört es Emma, heißt es *her*.",
			chips: [[c("subject", "Tom"), c("owner", "his"), c("object", "jacket")], [c("subject", "Emma"), c("owner", "her"), c("object", "jacket")]],
		},
		{
			kind: "text",
			title: "Alle Begleiter",
			look: "0 ball",
			text: "*Its* gehört zu Tieren und Dingen und hat keinen Apostroph.",
			chips: [
				[c("owner", "my", "mein"), c("owner", "your", "dein, euer")],
				[c("owner", "his", "sein"), c("owner", "her", "ihr"), c("owner", "its", "sein, ihr")],
				[c("owner", "our", "unser"), c("owner", "their", "ihr, mehrere")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Der passende Begleiter",
			"Wessen Ding ist es?",
			[
				["leo", "Leo: *… bag*", "subject"],
				["holly", "Holly: *… book*", "subject"],
				["dog", "der Hund: *… ball*", "object"],
				["girls", "die Mädchen: *… shoes*", "place"],
				["we", "wir: *… classroom*", "time"],
			],
			[
				["his", "leo", "Leo ist *he*."],
				["her", "holly", "Holly ist *she*."],
				["its", "dog", "Der Hund ist hier *it*."],
				["their", "girls", "Die Mädchen sind *they*."],
				["our", "we", "Zu *we* gehört *our*."],
			],
			"Alles ist zurück bei seinem Besitzer.",
		),
		place(
			"boxes",
			"Wo steht der Apostroph?",
			"Ein Besitzer oder mehrere?",
			[
				["one", "*’s*", "owner"],
				["many", "nur *’*", "place"],
			],
			[
				["Tim", "one", "Ein Name: *Tim’s*."],
				["my mother", "one", "Eine Person: *my mother’s*."],
				["the children", "one", "*Children* endet nicht auf s, also *children’s*."],
				["my parents", "many", "*Parents* endet schon auf s: *parents’*."],
				["the boys", "many", "*Boys* endet schon auf s: *boys’*."],
				["my friends", "many", "*Friends* endet schon auf s: *friends’*."],
			],
			"Der Apostroph sitzt immer richtig.",
		),
		mark(
			"text",
			"Fehler im Fundbüro",
			"Auf drei Zetteln steht etwas Falsches. Tipp sie an.",
			[
				["Emma’s jacket", "Richtig: Name und *’s*."],
				["Tims cap", "Der Name braucht einen Apostroph: *Tim’s*.", true],
				["my parents’ car", "Richtig: Mehrzahl auf s und Apostroph."],
				["Clara and his bag", "Clara ist *she*, also *her bag*.", true],
				["the children’s books", "Richtig: *children* bekommt *’s*."],
				["The dog is in it’s basket.", "*Its* für den Besitz hat keinen Apostroph.", true],
			],
			"Drei Zettel verbessert. Im Fundbüro herrscht Ordnung.",
		),
	],
	tips: [
		"Clara ist *she*. Und ihr Name braucht einen Apostroph.",
		"Leo ist *he*.",
		"*Children* endet nicht auf s.",
	],
	slips: [
		"*His* passt zu einem Jungen oder Mann.",
		"Dem Namen fehlt der Apostroph, und *it’s* heißt *it is*.",
	],
	bonus: [
		choice(
			"t1",
			"*My brothers’ room* – wie viele Brüder sind es?",
			"~mindestens zwei",
			[
				["~genau einer", "Bei einem Bruder heißt es *my brother’s room*."],
				["~keiner", "Es geht um das Zimmer der Brüder."],
			],
			"Der Apostroph hinter dem s (*brothers’*) zeigt die Mehrzahl: mindestens zwei Brüder.",
		),
		tap(
			"b1",
			"In fünf Sätzen über Besitz stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"This is my mum’s blue car.",
				"Our parents’ garden is big.",
				"Look at the dog! Its very fast.",
				"The childrens’ books are on the desk.",
				"That is Tom and his new bike.",
			],
			[2, 3],
			"*Its very fast.* meint *It is* und braucht den Apostroph (*It’s very fast.*), und *children* endet nicht auf s, also *the children’s books*.",
		),
	],
	again: "Wem gehört was? Die Beispiele noch einmal lesen",
	jobs: [
		"Schreib drei Sätze: Was gehört wem in deiner Familie oder Klasse?",
		"Vier Dinge, vier Besitzer: Schreib vier klare Sätze.",
	],
	starts: ["This is my mother’s …", "His … is …", "Her … is …", "That is our …"],
	card: "Leo’s bag is back! And the dog’s ball too.",
};

const be: StudioLesson = {
	id: "e5m-to-be",
	topic: "am, is, are",
	picture: toBe,
	explore: {
		kind: "beats",
		calls: ["Mach eine Frage daraus", "Callum antwortet"],
		captions: [
			"Der Satz-Zug sagt: *He is from Wales.*",
			"*He* und *is* tauschen die Plätze. Schon ist es eine Frage!",
			"Die kurze Antwort: *Yes, he is.*",
		],
	},
	finalLook: "2",
	hook: "In Belfast fahren Sätze als Züge. Welche Wagen tauschen bei der Frage die Plätze?",
	found: "Nur zwei Wagen tauschen, und aus der Aussage wird eine Frage.",
	pieces: [
		{
			kind: "text",
			title: "Wer nimmt was?",
			look: "0",
			text: "Zu *I* gehört *am*. Zu *he, she* und *it* gehört *is*. Alle anderen nehmen *are*.",
			chips: [
				[c("subject", "I"), c("helper", "am")],
				[c("subject", "he / she / it"), c("helper", "is")],
				[c("subject", "you / we / they"), c("helper", "are")],
			],
		},
		{
			kind: "text",
			title: "Nein sagen",
			look: "0",
			text: "Hinter die Form kommt *not*. Beim Sprechen nimmst du die Kurzform.",
			chips: [[c("subject", "I"), c("helper", "’m not"), c("object", "tired.")], [c("subject", "She"), c("helper", "isn’t"), c("object", "here.")], [c("subject", "They"), c("helper", "aren’t"), c("object", "late.")]],
		},
		{
			kind: "text",
			title: "Kurz und freundlich antworten",
			text: "Nur *Yes* klingt unhöflich. Nach *Yes* bleibt die Form lang, nach *No* darf sie kurz sein.",
			chips: [[c("object", "Yes,"), c("subject", "I"), c("helper", "am.")], [c("object", "No,"), c("subject", "I"), c("helper", "’m not.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"am, is oder are?",
			"Welche Form passt?",
			[
				["am", "*am*", "subject"],
				["is", "*is*", "verb"],
				["are", "*are*", "object"],
			],
			[
				["I", "am", "Nur *I* nimmt *am*."],
				["my dog", "is", "Der Hund ist *it*."],
				["Mrs Patel", "is", "Mrs Patel ist *she*."],
				["you", "are", "Zu *you* gehört *are*."],
				["Tim and Leo", "are", "Tim und Leo sind *they*."],
				["my friends", "are", "Freunde sind *they*."],
			],
			"Jede Person hat ihre Form.",
		),
		place(
			"train",
			"Der Frage-Zug",
			"Baue die Frage: Ist deine Schwester zu Hause?",
			[
				["a", "Form von *be*", "helper"],
				["b", "Wer?", "subject"],
				["c", "Wo?", "place"],
			],
			[
				["Is", "a", "Bei der Frage fährt die Form von *be* vorn."],
				["your sister", "b", "Die Person kommt an zweiter Stelle."],
				["at home?", "c", "Der Ort steht am Ende."],
			],
			"Der Frage-Zug fährt ab!",
		),
		talk(
			"Neu in der 5B",
			"Du bist Nora. Antworte Liam mit einer Kurzantwort.",
			"liam",
			"nora",
			[
				["Are you new in Class 5B?", [
					["Yes, I am!", "Nach *Yes* steht die lange Form.", true],
					["Yes, I’m!", "Am Ende steht nie die Kurzform *I’m*."],
				]],
				["Are your brothers in Class 5 too?", [
					["No, they aren’t.", "Brüder sind *they*, also *aren’t*.", true],
					["No, he isn’t.", "Liam fragt nach mehreren Brüdern."],
				]],
				["Is your classroom upstairs?", [
					["Yes, it is.", "Das Klassenzimmer ist *it*.", true],
					["Yes, she is.", "Ein Raum ist *it*, nicht *she*."],
				]],
			],
			"Great! Let’s go there together.",
			"Dein erster Schultag beginnt mit einem neuen Freund.",
		),
	],
	tips: [
		"Du wirst gefragt, also antwortest du mit *I*, und zwar lang.",
		"Deine Schwester ist *she*.",
		"Tim und Leo sind zwei, also *they*.",
	],
	slips: [
		"Nach *Yes* darfst du nicht abkürzen.",
		"Auf eine Frage mit *you* antwortest du mit *I*.",
	],
	bonus: [
		choice(
			"t1",
			"Mach eine Frage aus *They are from Leeds.*",
			"Are they from Leeds?",
			[
				["They are from Leeds.", "Das ist noch die Aussage."],
				["Is they from Leeds?", "Zu *they* gehört *are*."],
			],
			"In der Frage tauschen *are* und *they* den Platz: *Are they from Leeds?*",
		),
		tap(
			"b1",
			"In fünf Sätzen mit *to be* stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"My brother and I am in the garden.",
				"I am eleven years old.",
				"Is your sister at home? – No, she isn’t.",
				"Our two cats are under the tree.",
				"Are you and Mia ready? – Yes, we’re.",
			],
			[0, 4],
			"*My brother and I* sind *we* (*are*), und in einer bejahten Kurzantwort wird nicht verkürzt (*Yes, we are.*).",
		),
	],
	again: "Das Interview auf dem Schulhof noch einmal lesen",
	jobs: [
		"Schreib drei Fragen mit *am, is* oder *are*, dazu Kurzantworten.",
		"Zwei Kinder lernen sich kennen. Schreib ihr Gespräch.",
	],
	starts: ["Are you …?", "Yes, I am.", "Is your …?", "No, … isn’t."],
	card: "Is he from Wales? Yes, he is! All aboard!",
};

const have: StudioLesson = {
	id: "e5m-have-got",
	topic: "have got, has got",
	picture: haveGot,
	explore: {
		kind: "words",
		slots: [["I", "She"], ["have got", "has got"], "a red bag."],
		goal: "a1 b1",
		say: "*She has got a red bag.* Bei *he, she, it* steht *has*. Grün!",
		also: {
			"a0 b0": "*I have got*: Das passt zu Ben selbst. Und jetzt zu Ruby!",
			"a0 b1": "Rot! Zu *I* gehört *have*.",
			"a1 b0": "Rot! Zu *she* gehört eine andere Form.",
		},
	},
	finalLook: "a0 b0",
	hook: "Ben spricht über Rubys Tasche. Beginne mit *She* und bring das Signal auf Grün.",
	found: "*I have got*, aber *she has got*.",
	pieces: [
		{
			kind: "text",
			title: "Haben auf Englisch",
			text: "Bei *he, she, it* heißt es *has got*, bei allen anderen *have got*. Beim Sprechen kürzt man oft ab.",
			chips: [[c("subject", "I"), c("helper", "’ve got"), c("object", "a bike.")], [c("subject", "He"), c("helper", "’s got"), c("object", "a dog.")]],
		},
		{
			kind: "text",
			title: "Nicht haben",
			look: "a1 b1",
			text: "*Not* hängt sich an *have* oder *has*. *Got* bleibt stehen.",
			chips: [[c("subject", "I"), c("helper", "haven’t"), c("verb", "got"), c("object", "a pet.")], [c("subject", "She"), c("helper", "hasn’t"), c("verb", "got"), c("object", "a torch.")]],
		},
		{
			kind: "text",
			title: "Fragen und antworten",
			look: "a1 b1",
			text: "In der Frage fährt *have* oder *has* nach vorn. In der Kurzantwort fällt *got* weg.",
			chips: [[c("helper", "Has"), c("subject", "Ben"), c("verb", "got"), c("object", "a sister?")], [c("object", "Yes,"), c("subject", "he"), c("helper", "has.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"have oder has?",
			"Sortiere die Personen.",
			[
				["have", "*have got*", "subject"],
				["has", "*has got*", "verb"],
			],
			[
				["you", "have", "*You* gehört nicht zu *he, she, it*."],
				["Leo and I", "have", "Leo und ich sind *we*."],
				["my parents", "have", "Eltern sind *they*."],
				["Maya", "has", "Maya ist *she*."],
				["the house", "has", "Das Haus ist *it*."],
				["your uncle", "has", "Der Onkel ist *he*."],
			],
			"*He, she, it* nehmen *has*. Sitzt!",
		),
		place(
			"train",
			"Hast du ein Haustier?",
			"Setze den Frage-Zug zusammen.",
			[
				["a", "Hilfswort", "helper"],
				["b", "Wer?", "subject"],
				["c", "*got*", "verb"],
				["d", "Was?", "object"],
			],
			[
				["Have", "a", "Das Hilfswort zieht den Frage-Zug."],
				["you", "b", "Nach dem Hilfswort kommt die Person."],
				["got", "c", "*Got* bleibt hinter der Person."],
				["a pet?", "d", "Das Ding steht am Ende."],
			],
			"*Have you got a pet?* Gute Fahrt!",
		),
		mark(
			"chat",
			"Im Baumhaus",
			"Drei Sätze sind falsch. Tipp sie an.",
			[
				["Have we got a torch?", "Richtig: *have* vorn, *got* hinter der Person."],
				["Yes, we have got.", "In der Kurzantwort fällt *got* weg.", true],
				["Hannah have got a red backpack.", "Hannah ist *she*, also *has got*.", true],
				["She hasn’t got a torch.", "Richtig verneint."],
				["Got you a comic?", "*Have* fehlt: *Have you got a comic?*", true],
				["No, I haven’t.", "Richtig, kurz und ohne *got*."],
			],
			"Drei Fehler repariert. Das Baumhaus gehört euch!",
		),
	],
	tips: [
		"In der Kurzantwort fällt ein Wort weg.",
		"Maya ist *she*.",
		"*They* nimmt *have*. Verneine es und lass *got* weg.",
	],
	slips: [
		"Hier steht ein *got* zu viel.",
		"Die Frage beginnt mit *Has*, nicht mit *Does*.",
	],
	bonus: [
		choice(
			"t1",
			"*Has your school got a canteen?* Welche Antwort passt?",
			"No, it hasn’t.",
			[
				["No, it hasn’t got.", "*Got* fällt in der Kurzantwort weg."],
				["No, it isn’t.", "Die Frage beginnt mit *has*, nicht mit *is*."],
			],
			"*Your school* ist *it*, die Frage beginnt mit *Has* und in der Kurzantwort fällt *got* weg: *No, it hasn’t.*",
		),
		tap(
			"b1",
			"In fünf Sätzen mit *have got* stecken zwei Fehler. Tipp beide Sätze an.",
			[
				"My grandparents have got a big garden.",
				"The little rabbit have got long ears.",
				"Have you got a pet? – Yes, I have got.",
				"Has Ben got a sister? – Yes, he has.",
				"We haven’t got school on Sunday.",
			],
			[1, 2],
			"*The little rabbit* ist *it* (*has got*), und in der Kurzantwort fällt *got* weg (*Yes, I have.*).",
		),
	],
	again: "Die Sätze aus dem Baumhaus noch einmal lesen",
	jobs: [
		"Schreib: Was hast du, was hast du nicht, was hat ein Freund?",
		"Schreib ein Tier-Rätsel mit *has got* und *hasn’t got*.",
	],
	starts: ["I have got …", "I haven’t got …", "My friend has got …", "It hasn’t got …"],
	card: "Have you got a ticket? Yes, I have. No, wait …",
};

export const GRAMMAR1 = [articles, irregular, pronouns, owners, be, have];
