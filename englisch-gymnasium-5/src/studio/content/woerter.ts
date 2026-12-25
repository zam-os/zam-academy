// Third stop, Loch Ness: the little words around a noun. Articles, pronouns,
// genitives, this and those, some and any, much and many.
import { CAMP, camp, DESK, desk, helpers, LOST, lostBox, nearFar, nessieArticle } from "../scenes/lochness";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, talk, tap, tune, type } from "./make";

const articles: StudioLesson = {
	id: "e5-articles",
	topic: "a, an und the",
	picture: nessieArticle,
	explore: {
		kind: "words",
		slots: [["a", "an"], ["apple", "book", "hour", "uniform"]],
		goal: "a1 b2",
		say: "Grün! Bei *hour* bleibt das h stumm. Du hörst zuerst einen Vokal, also *an hour*.",
		also: {
			"a1 b0": "Grün! *Apple* beginnt mit einem Vokallaut: *an apple*.",
			"a0 b1": "Grün! *Book* beginnt mit einem Konsonantenlaut: *a book*.",
			"a0 b3": "Grün! *Uniform* klingt am Anfang wie *you*: *a uniform*.",
			"a0 b0": "Rot! Sprich *a apple*: Die zwei Vokale stolpern übereinander.",
			"a1 b1": "Rot! Vor dem Laut b reicht ein kurzes *a*.",
			"a0 b2": "Rot! Sprich *hour* laut. Hörst du ein h?",
			"a1 b3": "Rot! *Uniform* beginnt wie *you*, nicht mit einem Vokallaut.",
		},
	},
	finalLook: "a1 b2",
	hook: "Nessie hält *a* oder *an* hoch. Bei *hour* passt nur eins. Was macht die Ampel grün?",
	found: "Es zählt der erste Laut, nicht der erste Buchstabe: *an hour*, aber *a uniform*.",
	pieces: [
		{
			kind: "text",
			title: "Sprich, bevor du schreibst",
			look: "a0 b3",
			text: "Vor einem Konsonantenlaut steht *a*, vor einem Vokallaut *an*. Dein Ohr entscheidet.",
			chips: [[c("plain", "a"), c("object", "book")], [c("plain", "a"), c("object", "uniform", "klingt wie you")], [c("helper", "an"), c("object", "apple")], [c("helper", "an"), c("object", "hour", "h ist stumm")]],
		},
		{
			kind: "text",
			title: "Mehrere? Dann ohne a",
			look: "a1 b0",
			text: "In der Mehrzahl fallen *a* und *an* einfach weg.",
			chips: [[c("helper", "an"), c("object", "apple")], [c("object", "apples")], [c("time", "two"), c("object", "apples")]],
		},
		{
			kind: "text",
			title: "Bekannt oder einmalig: the",
			look: "a1 b0",
			text: "Beim ersten Mal sagst du *an apple*. Danach wissen alle, welcher gemeint ist: *the apple*. Auch *the sun* gibt es nur einmal.",
			chips: [[c("subject", "I’ve got"), c("helper", "an"), c("object", "apple.")], [c("owner", "The"), c("object", "apple is red.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"a oder an?",
			"Sprich jedes Wort leise und sortiere es.",
			[
				["a", "*a*", "subject"],
				["an", "*an*", "helper"],
			],
			[
				["rabbit", "a", "Der erste Laut ist ein r."],
				["uniform", "a", "Es klingt am Anfang wie *you*."],
				["house", "a", "Bei *house* hörst du das h."],
				["egg", "an", "Der erste Laut ist ein Vokal."],
				["hour", "an", "Das h bleibt stumm."],
				["old book", "an", "Es zählt das Wort direkt dahinter: *old*."],
			],
			"Dein Ohr hat sechsmal richtig entschieden.",
		),
		place(
			"line",
			"Mias Brotdose",
			"Setz die Artikel ein.",
			[
				["g1", "I’ve got", "helper"],
				["g2", "apple and", "subject"],
				["g3", "sandwich.", "owner"],
			],
			[
				["an", "g1", "Vor dem Vokallaut von *apple*."],
				["a", "g2", "*Sandwich* beginnt mit dem Laut s."],
				["The", "g3", "Vom Brot war schon die Rede. Jetzt ist es bekannt."],
			],
			"Alle drei Artikel an einem Platz.",
			{ tail: "sandwich is for lunch." },
		),
		mark(
			"text",
			"Was stolpert?",
			"In drei Sätzen stimmt der Artikel nicht. Tipp sie an.",
			[
				["There is an egg on the table.", "Richtig: *Egg* beginnt mit einem Vokallaut."],
				["We’ve got a hour before school.", "Das h in *hour* ist stumm: *an hour*.", true],
				["Tom has got an uniform.", "*Uniform* klingt wie *you*: *a uniform*.", true],
				["The sun is yellow.", "Richtig: Es gibt nur eine Sonne am Himmel."],
				["There are a books on the table.", "In der Mehrzahl fällt *a* weg.", true],
				["Mia has got a white rabbit.", "Richtig: *White* beginnt mit einem Konsonantenlaut."],
			],
			"Drei Stolperstellen gefunden.",
		),
	],
	tips: [
		"Sprich *hour*. Hörst du am Anfang ein h?",
		"Apfel beginnt mit einem Vokallaut.",
		"Sag das Wort laut. Es klingt am Anfang wie *you*.",
	],
	slips: [
		"Du siehst ein h, hörst es aber nicht.",
		"In der Mehrzahl gibt es kein *a* und kein *an*.",
	],
	transfer: [
		choice(
			"t1",
			"Welcher Satz geht richtig weiter? *I’ve got a dog.*",
			"The dog is brown.",
			[
				["A dog is brown.", "Dein Hund ist jetzt schon bekannt."],
				["An dog is brown.", "*Dog* beginnt mit einem Konsonantenlaut."],
			],
			"Beim zweiten Mal ist der Hund bekannt: *the dog*.",
		),
		type(
			"t2",
			"Ergänze: *It’s ___ old house.*",
			["an"],
			"Direkt dahinter steht *old*, und das beginnt mit einem Vokallaut.",
		),
		tap(
			"t3",
			"Ein Wort muss weg. Tipp es an.",
			["I can see", "a", "boats", "on the lake."],
			[1],
			"*Boats* ist Mehrzahl. Davor steht kein *a*.",
		),
		choice(
			"t4",
			"Warum heißt es *a uniform*?",
			"~Weil es wie „you“ beginnt.",
			[
				["~Weil u ein Konsonant ist.", "Der Buchstabe u ist ein Vokal. Es geht um den Laut."],
				["~Weil das Wort lang ist.", "Die Länge spielt keine Rolle."],
			],
			"Der erste Laut ist /j/, ein Konsonantenlaut.",
		),
	],
	again: "Die Sätze mit Artikel noch einmal lesen",
	jobs: [
		"Setze *a* oder *an* vor *apple, book, hour, uniform*. Schreib einen Satz mit *the*.",
		"Erkläre auf Deutsch *a uniform* und *an hour*. Schreib beide in einen Satz.",
	],
	starts: ["an apple, …", "The book is …", "~Bei hour hört man …"],
	card: "We are waiting for an hour. Where is Nessie?",
};

const pronouns: StudioLesson = {
	id: "e5-pronouns",
	topic: "I oder me, she oder her?",
	picture: helpers,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Anna hilft Tom", say: "*She helps him.* Wer hilft, steht vor dem Verb. Wem geholfen wird, steht dahinter." },
			{ text: "~Tom hilft Anna", say: "*He helps her.* Beide haben die Plätze getauscht und damit auch ihre Wörter!" },
			{ text: "~Beide helfen Mia und Sam", say: "*They help us*, sagt Mia. Hinter dem Verb wird aus *we* ein *us*." },
		],
	},
	finalLook: "1",
	hook: "Der Korb ist schwer. Wähle, wer wem hilft. Welche Wörter ändern sich dabei?",
	found: "Jede Person hat zwei Wörter: eins für vor dem Verb und eins für dahinter.",
	pieces: [
		{
			kind: "text",
			title: "Vor dem Verb, nach dem Verb",
			look: "1",
			text: "*She* tut etwas, darum steht sie vorn. *Him* steht hinten: Mit ihm passiert etwas.",
			chips: [[c("subject", "She"), c("verb", "helps"), c("object", "him.")], [c("subject", "He"), c("verb", "helps"), c("object", "her.")]],
		},
		{
			kind: "text",
			title: "Alle Paare",
			text: "*You* und *it* bleiben gleich. Alle anderen wechseln.",
			chips: [
				[c("subject", "I"), c("object", "me"), c("subject", "he"), c("object", "him")],
				[c("subject", "she"), c("object", "her"), c("subject", "we"), c("object", "us")],
				[c("subject", "they"), c("object", "them")],
				[c("plain", "you, it", "bleiben gleich")],
			],
		},
		{
			kind: "text",
			title: "Auch nach for und to",
			look: "3",
			text: "Nach kleinen Wörtern wie *for*, *to* oder *with* steht auch das zweite Wort.",
			chips: [[c("plain", "This present is"), c("time", "for"), c("object", "him.")], [c("plain", "Please listen"), c("time", "to"), c("object", "us.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Bilde die Paare",
			"Welches Wort steht hinter dem Verb?",
			[
				["i", "*I*", "subject"],
				["he", "*he*", "subject"],
				["she", "*she*", "subject"],
				["we", "*we*", "subject"],
				["they", "*they*", "subject"],
			],
			[
				["me", "i", "*Sam knows me.* Das sagst du über dich selbst."],
				["him", "he", "*Him* gehört zu einem Jungen oder Mann."],
				["her", "she", "*Her* gehört zu einem Mädchen oder einer Frau."],
				["us", "we", "*Us* heißt „uns“."],
				["them", "they", "*Them* steht für mehrere andere."],
			],
			"Fünf Paare, alle richtig.",
		),
		mixer(
			"Wer mag wen?",
			"Wähle das passende Wort.",
			null,
			[
				["Mia loves Snow. Snow loves", [
					["her, too.", "Mia ist ein Mädchen und steht hinter dem Verb.", true],
					["she, too.", "Hinter dem Verb steht nicht *she*."],
				]],
				["", [
					["We", "Vor dem Verb steht *we*.", true],
					["Us", "*Us* steht nur hinter dem Verb oder nach *for*."],
				], "see the ducks."],
				["This biscuit is for", [
					["me.", "Nach *for* steht *me*.", true],
					["I.", "*I* steht nur vor dem Verb."],
				]],
				["", [
					["They", "Vor dem Verb steht *they*.", true],
					["Them", "*Them* steht hinter dem Verb."],
				], "help us every day."],
			],
			"Vier Sätze, jedes Wort am richtigen Ort.",
		),
		place(
			"line",
			"Das Geschenk",
			"Ersetze die Namen. Welches Wort passt in welche Lücke?",
			[
				["g1", "It’s Tom’s birthday. This present is for", "object"],
				["g2", ". Lucy is his sister.", "subject"],
				["g3", "loves cakes. We want to help", "object"],
				["g4", ". She smiles at Mia and me. She likes", "owner"],
			],
			[
				["him", "g1", "Nach *for*: Für wen ist das Geschenk? Für Tom."],
				["She", "g2", "Lucy steht vor dem Verb *loves*. Das Wort ist großgeschrieben."],
				["her", "g3", "Nach *help*: Wem wollen wir helfen? Lucy."],
				["us", "g4", "Mia und ich zusammen, nach dem Verb."],
			],
			"Happy birthday, Tom!",
			{ tail: "." },
		),
	],
	tips: [
		"Das Wort steht hinter dem Verb. Es fängt mit m an.",
		"Mias Kaninchen kennt nicht „ich“, sondern „mich“.",
		"Nach *for* steht das zweite Wort aus dem Paar *he*.",
	],
	slips: [
		"*I* steht nur vor dem Verb.",
		"*My* braucht ein Nomen dahinter: *my dog*.",
	],
	transfer: [
		choice(
			"t1",
			"Anna und Tom kommen ins Kino mit. Du hast Karten *for ___*.",
			"them",
			[
				["they", "*They* steht vor dem Verb. Hier steht *for* davor."],
				["their", "*Their* braucht ein Nomen: *their tickets*."],
			],
			"Nach *for* steht *them*.",
		),
		tap(
			"t2",
			"Ein Wort ist falsch. Tipp es an.",
			["Her", "is my friend.", "I like", "her."],
			[0],
			"Vor dem Verb steht *She*: *She is my friend.*",
		),
		type(
			"t3",
			"Ergänze: Mrs Taylor hilft Sam und mir. *Mrs Taylor helps ___.*",
			["us"],
			"Sam und ich sind *we*, hinter dem Verb *us*.",
		),
		choice(
			"t4",
			"Welche Übersetzung stimmt? Er kennt sie. (eine Freundin)",
			"He knows her.",
			[
				["He knows she.", "Hinter dem Verb steht *her*."],
				["Him knows her.", "Vor dem Verb steht *he*."],
			],
			"*He* tut etwas, *her* steht hinter dem Verb.",
		),
	],
	again: "Die Sätze mit Pronomen noch einmal lesen",
	jobs: [
		"Schreib vier Sätze mit den Paaren *I/me, she/her* und *we/us*.",
		"Übersetze: Sie kennt ihn. Er hilft uns. Welches Wort ist jeweils das Subjekt?",
	],
	starts: ["I know …", "She likes …", "They help …"],
	card: "Tom carries the basket for us. We love him!",
};

const genitive: StudioLesson = {
	id: "e5-genitive",
	topic: "Wem gehört das? ’s und of",
	picture: lostBox,
	explore: {
		kind: "finds",
		spots: [
			{ id: "bag", x: LOST.bag[0], y: LOST.bag[1], r: 54, w: 86, label: "~rote Tasche", ask: "Die Tasche:", answer: "*Sam’s bag.* An die Person kommt ein Apostroph und ein s." },
			{ id: "books", x: LOST.books[0], y: LOST.books[1], r: 54, w: 86, label: "~zwei Bücher", ask: "Die Bücher:", answer: "*The girls’ books.* Zwei Mädchen: Nach dem s der Mehrzahl kommt nur noch ein Apostroph." },
			{ id: "ball", x: LOST.ball[0], y: LOST.ball[1], r: 44, label: "~Ball mit Bissspuren", ask: "Der Ball:", answer: "*The dog’s ball.* Auch Tiere bekommen *’s*." },
			{ id: "sign", x: LOST.sign[0], y: LOST.sign[1], r: 46, w: 110, label: "~Straßenschild", ask: "Das Schild (wer verliert so was?):", answer: "*The name of the street* ist *King Street*. Bei Dingen und Orten nimmst du oft *of*." },
		],
	},
	finalLook: "bag books ball sign",
	hook: "Im Fundbüro liegt allerlei herum. Tipp die Sachen an: Wem gehört was?",
	found: "Menschen und Tiere bekommen *’s*. Bei Dingen und Orten hilft *of*.",
	pieces: [
		{
			kind: "text",
			title: "Einer oder mehrere?",
			look: "bag books",
			text: "Der Apostroph verrät die Zahl. Steht er vor dem s, ist es eine Person. Steht er danach, sind es mehrere.",
			chips: [[c("owner", "the girl’s"), c("object", "books", "ein Mädchen")], [c("owner", "the girls’"), c("object", "books", "mehrere")]],
		},
		{
			kind: "text",
			title: "Mehrzahl ohne s",
			look: "ball",
			text: "*Children* endet nicht auf s. Darum bekommt es das volle *’s*.",
			chips: [[c("owner", "the children’s"), c("object", "room")]],
		},
		{
			kind: "text",
			title: "Dinge und Orte mit of",
			look: "sign",
			text: "Erst kommt die Sache, dann *of*, dann das, wozu sie gehört.",
			chips: [[c("object", "the name"), c("helper", "of"), c("place", "the street")], [c("object", "the capital"), c("helper", "of"), c("place", "the UK")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wohin kommt der Apostroph?",
			"Lege jede Karte in die passende Gruppe.",
			[
				["one", "ein Besitzer", "owner"],
				["many", "mehrere Besitzer", "subject"],
				["of", "mit *of*", "place"],
			],
			[
				["Tom’s bike", "one", "Tom ist eine Person."],
				["my sister’s cat", "one", "Der Apostroph steht vor dem s: eine Schwester."],
				["my sisters’ cat", "many", "Der Apostroph steht nach dem s: mehrere Schwestern."],
				["the children’s room", "many", "*Children* heißt Kinder, also mehrere."],
				["the capital of Canada", "of", "Kanada ist ein Ort."],
				["the door of the room", "of", "Ein Zimmer ist ein Ding."],
			],
			"Du liest den Apostroph wie ein Profi.",
		),
		mixer(
			"Beschrifte die Fundsachen",
			"Wähle die richtige Form.",
			null,
			[
				["This is", [
					["Anna’s", "Eine Person: Apostroph und s.", true],
					["Annas", "Im Englischen brauchst du den Apostroph."],
				], "dog."],
				["These are my", [
					["parents’", "Die Mehrzahl endet schon auf s. Es fehlt nur der Apostroph.", true],
					["parents’s", "Nach dem s der Mehrzahl kommt kein zweites s."],
				], "keys."],
				["London is the capital", [
					["of the UK.", "Orte stehen mit *of*.", true],
					["from the UK.", "*From* heißt hier „aus“. Gesucht ist *of*."],
				]],
			],
			"Alles beschriftet und bereit zum Abholen.",
		),
		mark(
			"notes",
			"Zettel im Fundbüro",
			"Auf drei Zetteln fehlt etwas oder steht zu viel. Tipp sie an.",
			[
				["Mia’s jacket", "Richtig: eine Person mit *’s*."],
				["Peters cap", "Der Apostroph fehlt: *Peter’s cap*.", true],
				["the childrens’ ball", "*Children* ist schon Mehrzahl: *the children’s ball*.", true],
				["the dog’s bed", "Richtig: ein Hund mit *’s*."],
				["the boys’ shoes", "Richtig: mehrere Jungen, Apostroph nach dem s."],
				["the name from the school", "Bei Dingen steht *of*: *the name of the school*.", true],
			],
			"Jetzt finden alle ihre Sachen wieder.",
		),
	],
	tips: [
		"Anna ist eine Person. Es fehlen zwei Zeichen.",
		"An den Namen kommen Apostroph und s.",
		"Zwei Buchstaben. Du kennst sie vom Straßenschild.",
	],
	slips: [
		"Auf Deutsch geht es ohne Apostroph, auf Englisch nicht.",
		"*Of* nimmst du bei Dingen und Orten. Anna ist ein Mensch.",
	],
	transfer: [
		choice(
			"t1",
			"Auf einer Tür steht *the teachers’ room*. Für wen ist das Zimmer?",
			"~für mehrere Lehrkräfte",
			[
				["~für eine einzige Lehrkraft", "Dann stünde der Apostroph vor dem s."],
				["~für alle Kinder", "Das wäre *the children’s room*."],
			],
			"Der Apostroph steht nach dem s, also mehrere.",
		),
		type(
			"t2",
			"Schreib kürzer: der Ball vom Hund = *the ___ ball*",
			["dog’s", "dog's"],
			"Ein Tier bekommt *’s*: *the dog’s ball*.",
		),
		tap(
			"t3",
			"Wo steckt der Fehler?",
			["The womens’", "names", "are Sarah", "and Grace."],
			[0],
			"*Women* endet nicht auf s: *the women’s names*.",
		),
		choice(
			"t4",
			"Welche Übersetzung passt? Der Name des Flusses ist Themse.",
			"The name of the river is Thames.",
			[
				["The rivers name is Thames.", "So fehlt der Apostroph. Bei Dingen passt *of* gut."],
				["The name from the river is Thames.", "Gesucht ist *of*, nicht *from*."],
			],
			"Ein Fluss ist ein Ding: *the name of the river*.",
		),
	],
	again: "Die Fundsachen noch einmal lesen",
	jobs: [
		"Schreib *Anna’s dog, the children’s room, the girls’ books* und *the capital of the UK* in Sätzen.",
		"Erkläre auf Deutsch *the girls’ books* und *the children’s room*.",
	],
	starts: ["Anna’s dog is …", "The girls’ books are …", "~girls endet auf …"],
	card: "I have got Sam’s bag and the dog’s ball. Oops!",
};

const BOATS: Control[] = [
	{ id: "w", label: "Wo?", stops: ["~nah", "~weit weg"] },
	{ id: "m", label: "Wie viele?", stops: ["~eins", "~mehrere"] },
];
const boats = (w: number, m: number) => (v: number[]) => v[0] === w && v[1] === m;
const demonstratives: StudioLesson = {
	id: "e5-demonstratives",
	topic: "this, that, these, those",
	picture: nearFar,
	explore: {
		kind: "tune",
		controls: BOATS,
		start: [0, 0],
		read: ([w, m]) =>
			[
				["Ein Boot, ganz nah: *this boat*", "Mehrere Boote, ganz nah: *these boats*"],
				["Ein Boot, weit weg: *that boat*", "Mehrere Boote, weit weg: *those boats*"],
			][w][m],
		goal: boats(1, 1),
	},
	finalLook: "w1 m1",
	hook: "Mia zeigt auf Boote. Stell mehrere Boote weit weg ein. Wer taucht da noch auf?",
	found: "*Those boats* … und Nessie! Vier Wörter reichen: nah oder weit, eins oder mehrere.",
	pieces: [
		{
			kind: "text",
			title: "Nah bei dir",
			look: "w0 m1",
			text: "*This* zeigt auf ein nahes Ding, *these* auf mehrere nahe Dinge.",
			chips: [[c("subject", "this"), c("object", "boat")], [c("subject", "these"), c("object", "boats")]],
		},
		{
			kind: "text",
			title: "Weiter weg",
			look: "w1 m0",
			text: "*That* zeigt auf ein fernes Ding, *those* auf mehrere ferne Dinge.",
			chips: [[c("verb", "that"), c("object", "boat")], [c("verb", "those"), c("object", "boats")]],
		},
		{
			kind: "text",
			title: "Mit Nomen oder allein",
			look: "w0 m0",
			text: "Vor einem Nomen ist das Wort ein Begleiter. Steht es allein, ist es ein Pronomen und ersetzt das Nomen.",
			chips: [[c("subject", "This"), c("object", "boat"), c("verb", "is blue.", "Begleiter")], [c("subject", "This"), c("verb", "is"), c("object", "my boat.", "Pronomen")]],
		},
	],
	rounds: [
		tune(
			"Stell das Bild ein",
			"Lies den Satz und stell ein, was Mia meint.",
			BOATS,
			[0, 0],
			([w, m]) => `Eingestellt: ${m ? "mehrere Boote" : "ein Boot"}, ${w ? "weit weg" : "nah"}`,
			[
				["Those are very small.", boats(1, 1), "*Those*: weit weg und mehrere."],
				["This is my favourite.", boats(0, 0), "*This*: nah und nur eins."],
				["That is near the castle.", boats(1, 0), "*That*: weit weg und nur eins."],
				["These are blue and yellow.", boats(0, 1), "*These*: nah und mehrere."],
			],
			"Viermal richtig verstanden, ganz ohne Nomen.",
		),
		mixer(
			"Am Steg",
			"Wähle das passende Wort. In Klammern steht, wo die Dinge sind.",
			null,
			[
				["~nah:", [
					["These", "Mehrere Äpfel, ganz nah.", true],
					["This", "*Apples* sind mehrere."],
				], "apples are sweet."],
				["~weit weg:", [
					["That", "Ein Junge, weit weg.", true],
					["Those", "*Boy* ist nur einer."],
				], "boy is my brother."],
				["~weit weg:", [
					["Those", "Mehrere Schafe, weit weg. *Sheep* hat kein s.", true],
					["That", "*Are* zeigt dir: Es sind mehrere."],
				], "sheep are white."],
			],
			"Nah, fern, eins, viele: alles getroffen.",
		),
		place(
			"boxes",
			"Begleiter oder Pronomen?",
			"Steht hinter dem Wort ein Nomen oder steht es allein?",
			[
				["with", "Begleiter vor einem Nomen", "subject"],
				["alone", "Pronomen, steht allein", "helper"],
			],
			[
				["This pen is red.", "with", "*Pen* steht direkt dahinter."],
				["Those bags are old.", "with", "*Bags* steht direkt dahinter."],
				["I like these shoes.", "with", "*Shoes* steht direkt dahinter."],
				["This is my pen.", "alone", "Dahinter steht *is*, kein Nomen."],
				["Those are my friends.", "alone", "Dahinter steht *are*, kein Nomen."],
				["What is that?", "alone", "Dahinter kommt gar nichts mehr."],
			],
			"Sechs Sätze sauber getrennt.",
		),
	],
	tips: [
		"Zwei Fragen helfen: Nah oder weit? Eine oder mehrere?",
		"Nah und nur eins. So wie das blaue Boot direkt am Steg.",
		"Weit weg und mehrere. Dort schwimmt auch Nessie.",
	],
	slips: [
		"*This* gilt für ein Ding, aber *bags* sind mehrere.",
		"*That* ist zwar weit weg, passt aber nur zu einem Ding.",
	],
	transfer: [
		choice(
			"t1",
			"Du hältst zwei Bücher in der Hand. Was sagst du?",
			"These books are great.",
			[
				["Those books are great.", "In deiner Hand sind sie ganz nah."],
				["This books are great.", "Zwei Bücher sind mehrere."],
			],
			"Nah und mehrere: *these*.",
		),
		type(
			"t2",
			"Ganz oben am Himmel fliegt ein Vogel. Ergänze: *Look at ___ bird!*",
			["that"],
			"Weit weg und nur einer: *that*.",
		),
		tap(
			"t3",
			"Welches Wort passt nicht?",
			["Those", "is", "my shoes."],
			[1],
			"*Those* sind mehrere: *Those are my shoes.*",
		),
		choice(
			"t4",
			"In welchem Satz steht *that* allein, ohne Nomen dahinter?",
			"That is our boat.",
			[
				["That boat is ours.", "Hier steht *boat* direkt dahinter."],
				["I like that boat.", "Hier steht *boat* direkt dahinter."],
			],
			"*That is …* ist ein Pronomen.",
		),
	],
	again: "Die vier Zeigewörter noch einmal lesen",
	jobs: [
		"Schreib vier Sätze: *this book, that book, these apples, those apples*. Einer beginnt mit *This is*.",
		"Erkläre auf Deutsch den Unterschied: *This book is new. This is my book.*",
	],
	starts: ["This book …", "Those apples …", "This is …"],
	card: "Look at those boats! And what is that? Nessie!",
};

const someAny: StudioLesson = {
	id: "e5-some-any",
	topic: "some, any, nobody, nothing",
	picture: camp,
	explore: {
		kind: "finds",
		spots: [
			{ id: "apples", x: CAMP.apples[0], y: CAMP.apples[1], r: 48, w: 58, label: "~Obstschale", ask: "In der Schale:", answer: "*There are some apples.* Ein bejahter Satz: *some*." },
			{ id: "milk", x: CAMP.milk[0], y: CAMP.milk[1], r: 48, label: "~Milchflasche", ask: "In der Flasche:", answer: "*There isn’t any milk.* Eine Verneinung: *any*." },
			{ id: "tent", x: CAMP.tent[0], y: CAMP.tent[1], r: 60, label: "~Zelt", ask: "Im Zelt:", answer: "*There is nobody in the tent.* *Nobody* heißt „niemand“." },
			{ id: "bag", x: CAMP.bag[0], y: CAMP.bag[1], r: 52, w: 74, label: "~lila Tasche", ask: "In der Tasche raschelt es:", answer: "*There is something in the bag.* Snow! Das Kaninchen ist mitgereist." },
			{ id: "box", x: CAMP.box[0], y: CAMP.box[1], r: 50, w: 74, label: "~offener Karton", ask: "Im Karton:", answer: "*There is nothing in the box.* *Nothing* heißt „nichts“." },
		],
	},
	finalLook: "apples milk tent bag box",
	hook: "Mia sucht ihr Kaninchen. Tipp alles an, was offen steht. Wo ist etwas, wo ist nichts?",
	found: "*Some* und *something*: Da ist etwas. *Nobody* und *nothing*: Da ist nichts, ganz ohne *not*.",
	pieces: [
		{
			kind: "text",
			title: "some oder any?",
			look: "apples milk",
			text: "*Some* steht in bejahten Sätzen. *Any* steht in Verneinungen und in den meisten Fragen.",
			chips: [[c("plain", "I’ve got"), c("subject", "some"), c("object", "apples.")], [c("plain", "I haven’t got"), c("verb", "any"), c("object", "milk.")], [c("plain", "Have you got"), c("verb", "any"), c("object", "milk?")]],
		},
		{
			kind: "text",
			title: "Ein Angebot ist anders",
			look: "apples",
			text: "Wenn du etwas anbietest, nimmst du auch in der Frage *some*.",
			chips: [[c("plain", "Would you like"), c("subject", "some"), c("object", "juice?")]],
		},
		{
			kind: "text",
			title: "Zusammengesetzt",
			look: "bag",
			text: "Mit *-body* oder *-one* meinst du Menschen, mit *-thing* Dinge.",
			chips: [
				[c("subject", "somebody, someone"), c("subject", "something")],
				[c("verb", "anybody, anyone"), c("verb", "anything")],
				[c("helper", "nobody, no one"), c("helper", "nothing")],
			],
		},
		{
			kind: "text",
			title: "Nur einmal verneinen",
			look: "tent box",
			text: "In *nobody* und *nothing* steckt das Nein schon drin. Darum steht das Verb ohne *not*.",
			chips: [[c("plain", "There is"), c("helper", "nobody"), c("place", "in the tent.")], [c("plain", "There isn’t"), c("verb", "anybody"), c("place", "in the tent.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"some oder any?",
			"Welches Wort fehlt in der Lücke?",
			[
				["some", "*some*", "subject"],
				["any", "*any*", "verb"],
			],
			[
				["There are … sandwiches.", "some", "Ein bejahter Satz."],
				["I’ve got … books for you.", "some", "Ein bejahter Satz."],
				["Would you like … tea?", "some", "Das ist ein Angebot."],
				["We haven’t got … eggs.", "any", "*Haven’t* verneint den Satz."],
				["Are there … boats?", "any", "Eine normale Frage."],
				["There isn’t … bread.", "any", "*Isn’t* verneint den Satz."],
			],
			"Auch das Angebot hat dich nicht getäuscht.",
		),
		mixer(
			"Geräusche in der Nacht",
			"Wähle das passende Wort.",
			null,
			[
				["Listen! There is", [
					["somebody", "Ein bejahter Satz über einen Menschen.", true],
					["anybody", "*Any-* passt zu Fragen und Verneinungen."],
				], "at the door."],
				["I can’t see", [
					["anyone", "Das Nein steckt schon in *can’t*.", true],
					["no one", "*No one* verneint noch einmal. Ein Nein reicht."],
				], "in the garden."],
				["There is", [
					["nobody", "Das Verb ist nicht verneint, das Nein steckt in *nobody*.", true],
					["anybody", "Dann müsste das Verb verneint sein: *isn’t anybody*."],
				], "in the kitchen."],
				["But I can hear", [
					["something!", "Ein bejahter Satz über ein Ding oder Geräusch.", true],
					["anything!", "In einem bejahten Satz steht hier *something*."],
				]],
			],
			"Es war Snow, das Kaninchen. Gute Nacht!",
		),
		mark(
			"text",
			"Doppelt verneint?",
			"In drei Sätzen stimmt etwas nicht. Tipp sie an.",
			[
				["There is nobody in the kitchen.", "Richtig: Das Nein steckt in *nobody*."],
				["There isn’t nobody at home.", "Zweimal verneint. Richtig: *There is nobody* oder *There isn’t anybody*.", true],
				["I haven’t got some milk.", "Nach einer Verneinung steht *any*.", true],
				["Would you like some cake?", "Richtig: Ein Angebot steht mit *some*."],
				["There isn’t nothing in my bag.", "Zweimal verneint. Richtig: *There is nothing* oder *There isn’t anything*.", true],
				["Is there anything in the box?", "Richtig: Eine Frage steht mit *any-*."],
			],
			"Du verneinst genau einmal. Perfekt.",
		),
	],
	tips: [
		"*Haven’t* verneint den Satz schon. Welches Wort passt zur Verneinung?",
		"Du bietest etwas an. Das ist die Ausnahme bei Fragen.",
		"Das Nein muss im Wort stecken, denn das Verb ist nicht verneint.",
	],
	slips: [
		"*Some* passt zu bejahten Sätzen und Angeboten.",
		"*Somebody* ist ein Mensch. Hier geht es um Milch.",
	],
	transfer: [
		choice(
			"t1",
			"Dein Gast hat Durst. Du bietest Wasser an. Was sagst du?",
			"Would you like some water?",
			[
				["Would you like any water?", "Bei einem Angebot nimmst du *some*."],
				["Would you like nothing?", "Damit bietest du „nichts“ an."],
			],
			"Ein Angebot steht mit *some*.",
		),
		type(
			"t2",
			"Sag es anders: *There isn’t anything in the box.* = *There is ___ in the box.*",
			["nothing"],
			"*Not anything* und *nothing* bedeuten dasselbe.",
		),
		tap(
			"t3",
			"Ein Teil macht den Satz falsch. Tipp ihn an.",
			["I", "don’t", "know nobody", "in this photo."],
			[1],
			"In *nobody* steckt das Nein schon: *I know nobody in this photo.* Auch *I don’t know anybody* ginge.",
		),
		choice(
			"t4",
			"Welche zwei Wörter bedeuten dasselbe?",
			"someone + somebody",
			[
				["something + somebody", "*Something* ist ein Ding, *somebody* ein Mensch."],
				["anyone + nobody", "*Nobody* heißt „niemand“, *anyone* „irgendjemand“."],
			],
			"*-one* und *-body* meinen beide einen Menschen.",
		),
	],
	again: "Die Sätze vom Zeltplatz noch einmal lesen",
	jobs: [
		"Schreib je einen Satz: bejaht mit *some*, verneint mit *any* und einen mit *nobody*.",
		"Bilde ein Angebot mit *some* und eine Frage mit *any*. Warum steht *nobody* ohne *isn’t*?",
	],
	starts: ["I’ve got some …", "There isn’t any …", "Would you like …?"],
	card: "There is something in my bag. It is white and it has got long ears!",
};

const quantifiers: StudioLesson = {
	id: "e5-quantifiers",
	topic: "much, many, a lot of",
	picture: desk,
	explore: {
		kind: "finds",
		spots: [
			{ id: "books", x: DESK.books[0], y: DESK.books[1], r: 52, w: 78, label: "~Bücherstapel", ask: "Bücher kannst du zählen:", answer: "Eins, zwei, drei … also *many books*." },
			{ id: "pencils", x: DESK.pencils[0], y: DESK.pencils[1], r: 44, label: "~Stifte", ask: "Stifte kannst du zählen:", answer: "*Many pencils.* Die Mehrzahl hat ein s." },
			{ id: "homework", x: DESK.homework[0], y: DESK.homework[1], r: 48, w: 80, label: "~Hausaufgaben", ask: "Der Papierstapel:", answer: "*Much homework!* *Homework* hat im Englischen keine Mehrzahl." },
			{ id: "time", x: DESK.time[0], y: DESK.time[1], r: 56, label: "~Uhr", ask: "Die Zeit:", answer: "*Much time.* Zeit ist eine Menge, keine einzelnen Stücke." },
			{ id: "information", x: DESK.information[0], y: DESK.information[1], r: 66, w: 104, label: "~Bildschirm", ask: "Auf dem Bildschirm:", answer: "*Much information*, ohne s. Auf Deutsch sagst du „viele Informationen“, auf Englisch nicht!" },
		],
	},
	finalLook: "books pencils homework time information",
	hook: "Was kannst du zählen, was nicht? Tipp die Dinge an und achte auf die Farben.",
	found: "Zählbar: *many*. Nicht zählbar: *much*. Zu *homework* und *information* kommt nie ein s.",
	pieces: [
		{
			kind: "text",
			title: "Der Zähltest",
			look: "books homework",
			text: "Kannst du „eins, zwei, drei“ davor sagen? Dann passt *many*, und das Nomen steht in der Mehrzahl.",
			chips: [[c("subject", "many"), c("object", "books, apples")], [c("helper", "much"), c("object", "time, homework")]],
		},
		{
			kind: "text",
			title: "Fragen und verneinen",
			look: "pencils time",
			text: "In Fragen und Verneinungen stehen *many* und *much* am liebsten.",
			chips: [[c("subject", "How many"), c("object", "pencils?")], [c("helper", "How much"), c("object", "homework?")], [c("plain", "There isn’t"), c("helper", "much"), c("object", "time.")]],
		},
		{
			kind: "text",
			title: "a lot of passt immer",
			look: "information",
			text: "In bejahten Sätzen klingt *a lot of* oder *lots of* am natürlichsten. Es passt zu beiden Gruppen.",
			chips: [[c("plain", "I’ve got"), c("owner", "a lot of"), c("object", "books.")], [c("plain", "I’ve got"), c("owner", "lots of"), c("object", "information.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"How many oder How much?",
			"Mach den Zähltest und sortiere.",
			[
				["many", "*How many …?*", "subject"],
				["much", "*How much …?*", "helper"],
			],
			[
				["friends", "many", "Freunde kannst du zählen."],
				["sandwiches", "many", "Eins, zwei, drei Brote."],
				["children", "many", "Mehrzahl von *child*, also zählbar."],
				["milk", "much", "Milch ist eine Menge."],
				["homework", "much", "*Homework* hat keine Mehrzahl."],
				["time", "much", "Zeit ist hier eine Menge."],
			],
			"Der Zähltest klappt.",
		),
		talk(
			"Packen für die Fahrt",
			"Sam plant den Ausflug. Antworte für Mia.",
			"sam",
			"mia",
			[
				["How many sandwiches have we got?", [
					["We’ve got a lot of sandwiches.", "*A lot of* passt gut in bejahte Sätze.", true],
					["We’ve got much sandwiches.", "Brote kannst du zählen. *Much* passt nicht."],
				]],
				["And juice?", [
					["We haven’t got much juice.", "Saft ist eine Menge, also *much*.", true],
					["We haven’t got many juice.", "*Many* braucht eine Mehrzahl."],
				]],
				["Is there any information about the bus?", [
					["Yes, there is a lot of information.", "Ohne s und mit *is*.", true],
					["Yes, there are a lot of informations.", "*Information* hat keine Mehrzahl."],
				]],
			],
			"Great. Then let’s go!",
			"Gepackt! Alle Mengen stimmen.",
		),
		mark(
			"notes",
			"Sams Merkzettel",
			"Drei Zeilen sind falsch. Tipp sie an.",
			[
				["How many books?", "Richtig: Bücher kannst du zählen."],
				["much apples", "Äpfel kannst du zählen: *many apples*.", true],
				["a lot of homework", "Richtig: *A lot of* passt immer."],
				["two homeworks", "*Homework* hat keine Mehrzahl.", true],
				["not much time", "Richtig: Zeit ist eine Menge."],
				["many informations", "Kein s und kein *many*: *a lot of information*.", true],
			],
			"Der Zettel ist korrigiert.",
		),
	],
	tips: [
		"*Homework* hat keine Mehrzahl. Mach den Zähltest.",
		"Ein Apfel, zwei Äpfel: Das klappt.",
		"Gesucht ist ein Wort ohne Mehrzahl-s, vom Schreibtisch oder vom Bildschirm.",
	],
	slips: [
		"*Homeworks* gibt es nicht.",
		"*Many* braucht eine Mehrzahl, *homework* hat keine.",
	],
	transfer: [
		choice(
			"t1",
			"Du fragst im Museum nach mehr Infos. Was ist richtig?",
			"Have you got any information?",
			[
				["Have you got any informations?", "*Information* bekommt kein s."],
				["Have you got many information?", "*Many* braucht eine Mehrzahl."],
			],
			"*Information* bleibt immer ohne s.",
		),
		type(
			"t2",
			"Ergänze: *How ___ children are in your class?*",
			["many"],
			"*Children* ist eine Mehrzahl, also *many*.",
		),
		tap(
			"t3",
			"Ein Wort passt nicht. Tipp es an.",
			["We haven’t got", "many", "time", "today."],
			[1],
			"*Time* ist hier nicht zählbar: *much time*.",
		),
		choice(
			"t4",
			"Welche Lösung passt zu beiden? *___ friends, ___ milk*",
			"a lot of",
			[
				["many", "*Many milk* geht nicht."],
				["much", "*Much friends* geht nicht."],
			],
			"*A lot of* passt zu zählbaren und nicht zählbaren Nomen.",
		),
	],
	again: "Die Sätze über Mengen noch einmal lesen",
	jobs: [
		"Schreib je einen Satz mit *many books*, *much homework* und *a lot of information*.",
		"Erkläre auf Deutsch, was an *How many informations* falsch ist. Schreib die Frage richtig.",
	],
	starts: ["There are many …", "I haven’t got much …", "I’ve got a lot of …"],
	card: "We’ve got a lot of time and many sandwiches. Come soon!",
};

export const WOERTER: StudioLesson[] = [articles, pronouns, genitive, demonstratives, someAny, quantifiers];
