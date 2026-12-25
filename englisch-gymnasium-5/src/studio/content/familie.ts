// Second stop, Edinburgh: the family and its little words, to be, have got,
// a flat with there is and there are, pets and their plurals.
import { FLAT, farm, flat, haveGot, openHouse, ROOMS, toBe } from "../scenes/edinburgh";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, type } from "./make";

const family: StudioLesson = {
	id: "e5-family",
	topic: "Familie und mein, dein, sein",
	picture: openHouse,
	explore: {
		kind: "finds",
		spots: [
			{ id: "anna", x: ROOMS.anna[0], y: ROOMS.anna[1], r: 50, label: "~Zimmer oben links", ask: "Oben links:", answer: "Anna winkt: „*This is my room.*“ *I* und *my* gehören zusammen." },
			{ id: "lucy", x: ROOMS.lucy[0], y: ROOMS.lucy[1], r: 50, label: "~Zimmer oben in der Mitte", ask: "Oben in der Mitte:", answer: "Annas *sister* Lucy. *Her bed is purple.* Zu *she* gehört *her*." },
			{ id: "tom", x: ROOMS.tom[0], y: ROOMS.tom[1], r: 50, label: "~Zimmer oben rechts", ask: "Oben rechts:", answer: "Annas *brother* Tom. *His bed is orange.* Zu *he* gehört *his*." },
			{ id: "mother", x: ROOMS.mother[0], y: ROOMS.mother[1], r: 56, label: "~Wohnzimmer", ask: "Im Wohnzimmer:", answer: "Die *mother*. Alle drei Kinder sagen: *our mother*." },
			{ id: "father", x: ROOMS.father[0], y: ROOMS.father[1], r: 56, label: "~Küche", ask: "In der Küche:", answer: "Der *father*. Mutter und Vater zusammen sind die *parents*. *Their house is small.*" },
			{ id: "grace", x: 98, y: 330, r: 58, label: "~Haustür nebenan", ask: "Nebenan:", answer: "Die *grandmother* mit dem Hund. *Its name is Max.* Zu *it* gehört *its*." },
		],
	},
	finalLook: "anna lucy tom mother father grace",
	hook: "Annas Haus ist noch dunkel. Tipp auf die Zimmer und mach Licht. Wer gehört zur Familie?",
	found: "Du kennst jetzt die ganze Familie. Und du hast gesehen: *his*, *her* oder *its* hängt vom Besitzer ab.",
	pieces: [
		{
			kind: "text",
			title: "Die Familie",
			look: "anna lucy tom mother father grace",
			text: "Familienwörter merkst du dir am besten zu zweit.",
			chips: [
				[c("subject", "mother"), c("object", "father"), c("owner", "= parents")],
				[c("subject", "sister"), c("object", "brother")],
				[c("subject", "aunt"), c("object", "uncle"), c("owner", "+ cousin")],
				[c("subject", "grandmother"), c("object", "grandfather")],
			],
		},
		{
			kind: "text",
			title: "Wem gehört es?",
			text: "Das Wort richtet sich nach dem Besitzer, nicht nach dem Ding. Auch bei mehreren Dingen bleibt es gleich.",
			chips: [
				[c("subject", "I"), c("owner", "my"), c("subject", "you"), c("owner", "your"), c("subject", "we"), c("owner", "our")],
				[c("subject", "he"), c("owner", "his"), c("subject", "she"), c("owner", "her")],
				[c("subject", "it"), c("owner", "its"), c("subject", "they"), c("owner", "their")],
			],
		},
		{
			kind: "text",
			title: "its oder it’s?",
			look: "grace",
			text: "*Its* ohne Apostroph zeigt den Besitzer. *It’s* ist die Kurzform von *it is*.",
			chips: [[c("owner", "Its"), c("object", "name is Max.")], [c("subject", "It’s"), c("object", "a small dog.", "= It is")]],
		},
	],
	rounds: [
		spot(
			"Wer ist wo?",
			"Lies den Satz und tipp auf die richtige Stelle im Haus.",
			"anna lucy tom mother father grace",
			[
				["anna", ROOMS.anna[0], ROOMS.anna[1], "~Zimmer oben links", 50],
				["lucy", ROOMS.lucy[0], ROOMS.lucy[1], "~Zimmer oben in der Mitte", 50],
				["tom", ROOMS.tom[0], ROOMS.tom[1], "~Zimmer oben rechts", 50],
				["mother", ROOMS.mother[0], ROOMS.mother[1], "~Wohnzimmer", 56],
				["father", ROOMS.father[0], ROOMS.father[1], "~Küche", 56],
				["grace", 82, 318, "~Haustür nebenan", 52],
				["dog", 178, 362, "~Hund", 38],
			],
			[
				["Tom is in his room.", "tom", "*Tom* ist der Junge mit dem orangefarbenen Bett."],
				["Lucy is a sister. Her bed is purple.", "lucy", "*Purple* heißt lila."],
				["Their father is in the kitchen.", "father", "*Father* ist der Vater. Die Küche hat einen Herd."],
				["Its name is Max.", "dog", "*Its* passt zu einem Tier."],
				["The grandmother lives next door.", "grace", "*Next door* heißt nebenan."],
			],
			"Du kennst dich in Annas Familie aus.",
		),
		place(
			"rows",
			"mein, dein, sein",
			"Welches Wort passt zum Besitzer?",
			[
				["i", "ich: *… sister*", "subject"],
				["tom", "Tom: *… bike*", "subject"],
				["lucy", "Lucy: *… room*", "subject"],
				["dog", "der Hund: *… bed*", "subject"],
				["we", "wir: *… parents*", "subject"],
				["they", "Mia und Sam: *… balloon*", "subject"],
			],
			[
				["my", "i", "Zu *I* gehört *my*."],
				["his", "tom", "Tom ist *he*, also *his*."],
				["her", "lucy", "Lucy ist *she*, also *her*."],
				["its", "dog", "Der Hund ist hier *it*, also *its*."],
				["our", "we", "Zu *we* gehört *our*."],
				["their", "they", "Zwei Personen sind *they*, also *their*."],
			],
			"Sechs Besitzer, sechs passende Wörter.",
		),
		mark(
			"notes",
			"Annas Zettel",
			"In drei Sätzen steckt ein Fehler. Tipp sie an.",
			[
				["This is my family.", "Richtig: *I* und *my* gehören zusammen."],
				["She rabbit is white.", "*She* ist die Person. Vor *rabbit* steht *her*.", true],
				["Its name is Snow.", "Richtig: *its* ohne Apostroph zeigt den Besitzer."],
				["The dog likes it’s bed.", "*It’s* heißt *it is*. Hier gehört *its* hin.", true],
				["Our parents live in York.", "Richtig: Zu *we* gehört *our*."],
				["Sam and his sister are in they house.", "Vor *house* steht *their*.", true],
				["It’s a small house.", "Richtig: *It is a small house.*"],
			],
			"Drei Fehler gefunden. Der Zettel ist sauber.",
		),
	],
	tips: [
		"Lucy ist *she*. Wie heißt das Wort vor *room*?",
		"Denk an Lucys Zimmer.",
		"Das Wort hat keinen Apostroph.",
	],
	slips: [
		"*She* ist die Person selbst. Vor einem Nomen klingt es anders.",
		"*Its* gehört zu *it*, zum Beispiel zu einem Tier.",
	],
	transfer: [
		choice(
			"t1",
			"Ein Foto zeigt Tom mit seiner Schwester. Welcher Satz passt?",
			"This is Tom and his sister.",
			[
				["This is Tom and her sister.", "Der Besitzer ist Tom, also *he* und *his*."],
				["This is Tom and he sister.", "*He* ist die Person. Vor *sister* steht *his*."],
			],
			"Es zählt der Besitzer: Tom ist *he*, also *his*.",
		),
		type(
			"t2",
			"Der Bruder deiner Mutter ist dein *___*.",
			["uncle"],
			"*Uncle* heißt Onkel.",
		),
		tap(
			"t3",
			"Ein Wort ist falsch geschrieben. Tipp es an.",
			["It’s", "a cat.", "It’s", "name is Luna."],
			[2],
			"Vor *name* steht *its*, ohne Apostroph. *It’s a cat* stimmt.",
		),
		choice(
			"t4",
			"Anna und Tom zeigen auf ihr Haus. Was sagen sie?",
			"This is our house.",
			[
				["This is their house.", "Das sagt jemand, der über Anna und Tom spricht."],
				["This is my house.", "Das sagt nur eine Person allein."],
			],
			"Zwei sprechen über sich: *we* und *our*.",
		),
	],
	again: "Die Sätze über die Familie noch einmal lesen",
	jobs: [
		"Stell eine erfundene Familie in fünf Sätzen vor. Nutze *my, his, her* und *our*.",
		"Erkläre auf Deutsch *its* und *it’s*. Schreib zu jedem Wort einen Satz.",
	],
	starts: ["This is my …", "His … is …", "Her … is …", "Our parents …"],
	card: "Our house in Edinburgh is small, but our dog is big!",
};

const being: StudioLesson = {
	id: "e5-to-be",
	topic: "to be: Aussage, Frage, Antwort",
	picture: toBe,
	explore: {
		kind: "beats",
		calls: ["Zur Frage umkuppeln", "Mit ja antworten", "Mit nein antworten"],
		captions: [
			"Eine Aussage: Vorn steht *You*, dahinter *are*.",
			"Die Wagen tauschen! Vorn steht *Are*, schon ist es eine Frage.",
			"*Yes, I am.* Nach dem Ja bleibt *am* ganz ausgeschrieben.",
			"*No, I’m not.* Beim Nein darf es kurz sein.",
		],
	},
	finalLook: "1",
	hook: "Mia fragt Sam, ob er fertig ist. Welcher Wagen fährt bei der Frage nach vorn?",
	found: "Bei der Frage steht *am*, *is* oder *are* vor der Person.",
	pieces: [
		{
			kind: "text",
			title: "am, is, are",
			look: "0",
			text: "*To be* heißt sein. Zu jeder Person gehört eine feste Form.",
			chips: [
				[c("subject", "I"), c("helper", "am")],
				[c("subject", "he, she, it"), c("helper", "is")],
				[c("subject", "you, we, they"), c("helper", "are")],
			],
		},
		{
			kind: "text",
			title: "Kurz gesprochen",
			text: "Im Gespräch ziehst du die Wörter zusammen. Der Apostroph steht dort, wo ein Buchstabe fehlt.",
			chips: [
				[c("subject", "I’m"), c("subject", "she’s"), c("subject", "they’re")],
				[c("helper", "I’m not"), c("helper", "she isn’t"), c("helper", "they aren’t")],
			],
		},
		{
			kind: "text",
			title: "Kurz antworten",
			look: "2",
			text: "Nach *Yes* bleibt das Verb ganz: *Yes, I am.* Nach *No* nimmst du die kurze Verneinung.",
			chips: [[c("owner", "Yes, she is."), c("helper", "No, she isn’t.")], [c("owner", "Yes, they are."), c("helper", "No, they aren’t.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"am, is oder are?",
			"Lege jede Person zur passenden Form.",
			[
				["am", "*am*", "helper"],
				["is", "*is*", "owner"],
				["are", "*are*", "subject"],
			],
			[
				["I", "am", "*Am* gehört nur zu einer Person."],
				["my sister", "is", "Deine Schwester ist *she*."],
				["the rabbit", "is", "Das Kaninchen ist *it*."],
				["you", "are", "Zu *you* gehört immer *are*."],
				["Mia and I", "are", "Mia und ich sind *we*."],
				["my parents", "are", "Die Eltern sind *they*."],
			],
			"Sechsmal richtig zugeordnet.",
		),
		place(
			"train",
			"Der Frage-Zug",
			"Baue die Frage: Sind sie in der Schule?",
			[
				["a", "Form von *be*", "helper"],
				["b", "Wer?", "subject"],
				["c", "Wo?", "place"],
			],
			[
				["Are", "a", "Bei der Frage fährt die Form von *be* vorn."],
				["they", "b", "Die Person kommt an zweiter Stelle."],
				["at school?", "c", "Der Ort steht am Ende."],
			],
			"Der Frage-Zug fährt ab!",
		),
		talk(
			"Vor dem Start",
			"Mia prüft den Ballon. Antworte für Sam mit einer Kurzantwort.",
			"mia",
			"sam",
			[
				["Are you ready, Sam?", [
					["Yes, I am.", "Nach *Yes* steht die lange Form.", true],
					["Yes, I’m.", "So hört der Satz nie auf. Nach *Yes* bleibt *am* ganz."],
				]],
				["Is your bag in the balloon?", [
					["No, it isn’t.", "Die Tasche ist *it*, also *isn’t*.", true],
					["No, he isn’t.", "Eine Tasche ist *it*, nicht *he*."],
				]],
				["Are Anna and Tom at home?", [
					["Yes, they are.", "Anna und Tom sind *they*.", true],
					["Yes, they’re.", "Nach *Yes* bleibt *are* ganz ausgeschrieben."],
				]],
			],
			"Then get your bag. Let’s fly!",
			"Drei Kurzantworten, der Ballon kann starten.",
		),
	],
	tips: [
		"Nach *Yes* wird nichts zusammengezogen.",
		"Die Schwester ist *she*.",
		"Zu *they* gehört *are*. Jetzt kommt noch die Verneinung dazu.",
	],
	slips: [
		"*I’m* steht nie allein am Ende.",
		"Zu *I* gehört *am*, nicht *are*.",
	],
	transfer: [
		choice(
			"t1",
			"Jemand fragt: *Is Peter your friend?* Du sagst ja. Wie?",
			"Yes, he is.",
			[
				["Yes, he’s.", "Nach *Yes* bleibt *is* ganz ausgeschrieben."],
				["Yes, Peter are.", "Peter ist *he*, dazu gehört *is*."],
			],
			"*Yes, he is*: Person und Verb, beides ausgeschrieben.",
		),
		tap(
			"t2",
			"Ein Teil passt nicht zur Person. Tipp ihn an.",
			["My friends", "is", "in the garden."],
			[1],
			"*My friends* sind *they*, also *are*.",
		),
		type(
			"t3",
			"Mach eine Frage daraus: *She is your sister.* → *___ she your sister?*",
			["Is"],
			"Bei der Frage steht *Is* vor *she*.",
		),
		choice(
			"t4",
			"Welcher Satz sagt: Wir sind nicht müde?",
			"We aren’t tired.",
			[
				["We isn’t tired.", "Zu *we* gehört *are*."],
				["We not are tired.", "*Not* steht hinter *are*, nicht davor."],
			],
			"*We are not* wird zu *we aren’t*.",
		),
	],
	again: "Die Sätze mit *to be* noch einmal lesen",
	jobs: [
		"Schreib die Langformen zu *I*, *she*, *they* und eine Frage mit zwei Antworten.",
		"Übersetze: Sie sind nicht im Garten. Ist Peter dein Freund? Ja, ist er.",
	],
	starts: ["I am …", "They aren’t …", "Is Peter …?", "Yes, he …"],
	card: "Are you ready? Yes, I am! Next stop: Scotland.",
};

const having: StudioLesson = {
	id: "e5-have-got",
	topic: "have got und has got",
	picture: haveGot,
	explore: {
		kind: "words",
		slots: [["I", "She"], ["have got", "has got"], "a rabbit."],
		goal: "a1 b1",
		say: "Grün! Zu *she* gehört *has got*: *She has got a rabbit.*",
		also: {
			"a0 b0": "Grün! Sam spricht über sich: *I have got a rabbit.*",
			"a0 b1": "Rot! *Has got* passt nur zu *he*, *she* und *it*.",
			"a1 b0": "Rot! Bei *she* wird aus *have* ein anderes Wort.",
		},
	},
	finalLook: "a1 b1",
	hook: "Sam zeigt auf Mia. Stell den Zug so ein, dass das Signal für *She* grün wird.",
	found: "*I have got*, aber *she has got*. Nur bei *he*, *she* und *it* heißt es *has*.",
	pieces: [
		{
			kind: "text",
			title: "Was jemand hat",
			look: "a0 b0",
			text: "Mit *have got* sagst du, was jemand besitzt.",
			chips: [
				[c("subject", "I, you, we, they"), c("helper", "have got")],
				[c("subject", "he, she, it"), c("helper", "has got")],
				[c("subject", "I’ve got"), c("subject", "she’s got", "kurz")],
			],
		},
		{
			kind: "text",
			title: "Nein sagen",
			text: "*Not* hängt sich an *have* oder *has*.",
			chips: [[c("subject", "We"), c("helper", "haven’t got"), c("object", "a dog.")], [c("subject", "Tom"), c("helper", "hasn’t got"), c("object", "a bike.")]],
		},
		{
			kind: "text",
			title: "Fragen und kurz antworten",
			look: "a1 b1",
			text: "Bei der Frage steht *have* oder *has* vorn. In der Kurzantwort fällt *got* weg.",
			chips: [[c("helper", "Has"), c("subject", "she"), c("helper", "got"), c("object", "a rabbit?")], [c("owner", "Yes, she has."), c("owner", "No, she hasn’t.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"have got oder has got?",
			"Lege jede Person zur passenden Form.",
			[
				["have", "*have got*", "subject"],
				["has", "*has got*", "owner"],
			],
			[
				["you", "have", "Zu *you* gehört immer *have*."],
				["Mia and Sam", "have", "Zwei Personen sind *they*."],
				["my friends", "have", "Mehrere Freunde sind *they*."],
				["his sister", "has", "Die Schwester ist *she*."],
				["Tom", "has", "Tom ist *he*."],
				["the house", "has", "Das Haus ist *it*."],
			],
			"Wer hat was? Du weißt es.",
		),
		place(
			"train",
			"Hat Tom ein Fahrrad?",
			"Setze den Frage-Zug zusammen.",
			[
				["a", "Hilfswort", "helper"],
				["b", "Wer?", "subject"],
				["c", "Rest vom Verb", "helper"],
				["d", "Was?", "object"],
			],
			[
				["Has", "a", "Die Frage beginnt mit *Has*."],
				["Tom", "b", "Nach dem Hilfswort kommt die Person."],
				["got", "c", "*Got* bleibt hinter der Person."],
				["a bike?", "d", "Das Ding steht am Ende."],
			],
			"Der Zug steht richtig: *Has Tom got a bike?*",
		),
		talk(
			"Neugierige Lucy",
			"Lucy fragt Tom aus. Antworte für Tom.",
			"lucy",
			"tom",
			[
				["Have you got a computer?", [
					["Yes, I have.", "In der Kurzantwort fehlt *got*.", true],
					["Yes, I have got.", "*Got* fällt in der Kurzantwort weg."],
				]],
				["Has Sam got a dog?", [
					["No, he hasn’t.", "Sam ist *he*, also *hasn’t*.", true],
					["No, he haven’t.", "Zu *he* gehört *has*, also *hasn’t*."],
				]],
				["Have Mia and Sam got a balloon?", [
					["Yes, they have.", "Zwei Personen sind *they*, also *have*.", true],
					["Yes, they’ve.", "Nach *Yes* bleibt *have* ganz ausgeschrieben."],
				]],
			],
			"A balloon! I want to see it!",
			"Kurz, richtig und ohne *got* geantwortet.",
		),
	],
	tips: [
		"Welches Wort aus der Frage kommt in der Antwort nicht mehr vor?",
		"*She* gehört zu *he, she, it*.",
		"Nimm das erste Wort der Frage noch einmal.",
	],
	slips: [
		"*Got* gehört nicht in die Kurzantwort.",
		"Es fehlt *have*. *Got* allein reicht nicht.",
	],
	transfer: [
		choice(
			"t1",
			"Seine Schwester hat keinen Hund. Wie heißt das?",
			"His sister hasn’t got a dog.",
			[
				["His sister haven’t got a dog.", "Die Schwester ist *she*, also *hasn’t*."],
				["His sister has not a dog.", "Es fehlt *got*: *has not got*."],
			],
			"*His sister* ist *she*: *hasn’t got*.",
		),
		type(
			"t2",
			"Ergänze die Kurzantwort: *Has Anna got a brother? – Yes, she ___.*",
			["has"],
			"Die Antwort wiederholt *has*.",
		),
		tap(
			"t3",
			"Welches Wort muss weg? Tipp es an.",
			["Have you got a pet?", "Yes,", "I", "have", "got."],
			[4],
			"In der Kurzantwort steht kein *got*: *Yes, I have.*",
		),
		choice(
			"t4",
			"Du möchtest wissen, ob deine Freunde ein Spiel haben. Was fragst du?",
			"Have they got a game?",
			[
				["Has they got a game?", "Zu *they* gehört *have*."],
				["They have got a game?", "Bei der Frage steht *have* vorn."],
			],
			"Bei der Frage steht *have* vor *they*.",
		),
	],
	again: "Die Sätze mit *have got* noch einmal lesen",
	jobs: [
		"Schreib je einen Satz mit *I’ve got* und *she hasn’t got* und eine Frage mit Antwort.",
		"Übersetze: Seine Schwester hat keinen Hund. Hat Tom ein Haustier? Nein, hat er nicht.",
	],
	starts: ["I’ve got …", "She hasn’t …", "Have you got …?", "Has Tom …?"],
	card: "Mia has got a white rabbit. Its name is Snow.",
};

const FULL = "0 kitchen living bedroom bathroom";
const homeLesson: StudioLesson = {
	id: "e5-home",
	topic: "Zimmer und Möbel: there is, there are",
	picture: flat,
	explore: {
		kind: "finds",
		spots: [
			{ id: "kitchen", x: FLAT.kitchen[0], y: FLAT.kitchen[1], r: 58, w: 176, label: "~Küche", ask: "In der *kitchen*:", answer: "*There are four chairs in the kitchen.* Mehrere Dinge: *are*." },
			{ id: "living", x: FLAT.living[0], y: FLAT.living[1], r: 58, w: 176, label: "~Wohnzimmer", ask: "Im *living room*:", answer: "*There is a sofa in the living room.* Ein Ding: *is*." },
			{ id: "bedroom", x: FLAT.bedroom[0], y: FLAT.bedroom[1], r: 58, w: 176, label: "~Schlafzimmer", ask: "Im *bedroom*:", answer: "*There is a bed and a cupboard in the bedroom.*" },
			{ id: "bathroom", x: FLAT.bathroom[0], y: FLAT.bathroom[1], r: 58, w: 176, label: "~Bad", ask: "Im *bathroom*:", answer: "*There isn’t a television in the bathroom.* Dafür gibt es eine Ente!" },
		],
	},
	finalLook: FULL,
	hook: "Annas Tante zieht um. Tipp die Räume an, dann kommen die Möbel. *There is* oder *there are*?",
	found: "Ein Ding: *there is*. Mehrere Dinge: *there are*. So beschreibst du jede Wohnung.",
	pieces: [
		{
			kind: "text",
			title: "Vier Räume",
			look: FULL,
			text: "Küche, Wohnzimmer, Schlafzimmer und Bad: Such im Bild zu jedem Raum ein Möbelstück.",
			chips: [[c("object", "table"), c("object", "chair"), c("object", "sofa"), c("object", "bed"), c("object", "cupboard")]],
		},
		{
			kind: "text",
			title: "Es gibt …",
			look: "0 kitchen",
			text: "Auf Deutsch sagst du immer „es gibt“ oder „da steht“. Englisch zählt mit: eins oder mehrere?",
			chips: [[c("helper", "There is"), c("object", "a table.")], [c("helper", "There are"), c("object", "four chairs.")]],
		},
		{
			kind: "text",
			title: "Fragen und verneinen",
			look: "0 bathroom",
			text: "Bei der Frage tauschen die ersten zwei Wörter den Platz. *Any* steht in Fragen und Verneinungen bei mehreren Dingen.",
			chips: [[c("helper", "Is there"), c("object", "a desk?")], [c("helper", "Are there"), c("object", "any pictures?")], [c("helper", "There aren’t"), c("object", "any cupboards.")]],
		},
		{
			kind: "text",
			title: "Ein Bild beschreiben",
			look: "0 living",
			text: "Mit *In the picture* beginnst du eine Beschreibung.",
			chips: [[c("place", "In the picture"), c("helper", "there is"), c("object", "a sofa.")]],
		},
	],
	rounds: [
		spot(
			"Zeig mir die Möbel",
			"Lies den Satz und tipp auf das Ding im Bild.",
			FULL,
			[
				["table", 204, 150, "~Tisch", 42, 66],
				["chairs", 334, 142, "~Stühle", 48, 52],
				["sofa", 596, 142, "~Sofa", 50, 108],
				["bed", 140, 336, "~Bett", 46, 96],
				["cupboard", 320, 322, "~Schrank", 58, 46],
				["duck", 676, 324, "~Badewanne mit Ente", 44, 84],
			],
			[
				["There is a sofa in the living room.", "sofa", "Der *living room* ist oben rechts."],
				["There is a cupboard in the bedroom.", "cupboard", "*Cupboard* ist der Schrank mit zwei Türen."],
				["There are four chairs in the kitchen.", "chairs", "*Chairs* sind die Stühle in der Küche."],
				["There is a bed in the bedroom, too.", "bed", "Im *bedroom* schläft man."],
				["There is a duck in the bathroom!", "duck", "*Duck* heißt Ente. Schau ins Bad."],
			],
			"Fünf Sätze, fünf Treffer.",
		),
		place(
			"boxes",
			"is oder are?",
			"Lege jede Karte zum passenden Anfang.",
			[
				["is", "*There is …*", "subject"],
				["are", "*There are …*", "verb"],
			],
			[
				["a desk.", "is", "*A* zeigt dir: Es ist nur ein Ding."],
				["one lamp.", "is", "*One* ist ein einzelnes Ding."],
				["a small kitchen.", "is", "*A* zeigt dir: Es ist nur ein Ding."],
				["two bedrooms.", "are", "*Two* sind mehrere."],
				["some pictures.", "are", "Das s am Ende zeigt die Mehrzahl."],
				["three cupboards.", "are", "*Three* sind mehrere."],
			],
			"Eins oder mehrere: Du siehst es sofort.",
		),
		mixer(
			"Die neue Wohnung",
			"Wähle die richtige Form.",
			null,
			[
				["", [
					["Is there", "Ein Schreibtisch, eine Frage: *Is there*.", true],
					["Are there", "*A desk* ist nur ein Ding."],
				], "a desk in your room?"],
				["", [
					["Are there", "Mehrere Bilder, eine Frage: *Are there*.", true],
					["There are", "Das ist eine Aussage. Bei der Frage steht *Are* vorn."],
				], "any pictures?"],
				["There", [
					["isn’t", "Ein Fernseher, verneint: *isn’t*.", true],
					["aren’t", "*A television* ist nur ein Ding."],
				], "a television."],
			],
			"Frage, Frage, Verneinung: alles richtig.",
		),
	],
	tips: [
		"Es ist genau ein Sofa in genau einem Raum.",
		"Ein Bett ist ein Ding.",
		"Zwei Stühle sind mehrere Dinge.",
	],
	slips: [
		"*Are* braucht mehrere Dinge. Hier steht *a sofa*.",
		"Nach *is* folgt nur ein Ding, also *a sofa*.",
	],
	transfer: [
		choice(
			"t1",
			"Auf dem Foto stehen ein Tisch und davor drei Stühle. Welcher Satz passt?",
			"In the picture there are three chairs.",
			[
				["In the picture there is three chairs.", "Drei Stühle sind mehrere: *there are*."],
				["In the picture there have three chairs.", "„Es gibt“ heißt nicht *have*, sondern *there is* oder *there are*."],
			],
			"Mehrere Stühle: *there are*.",
		),
		type(
			"t2",
			"Ergänze: *___ there a sofa in the living room?*",
			["Is"],
			"Ein Sofa, eine Frage: *Is there …?*",
		),
		tap(
			"t3",
			"In welchem Teil steckt der Fehler?",
			["Our flat is small.", "There is", "two bedrooms", "and one bathroom."],
			[1],
			"*Two bedrooms* sind mehrere: *There are*.",
		),
		choice(
			"t4",
			"In welchem Raum passt dieser Satz? *There is a table and there are four chairs. We have breakfast here.*",
			"~in der Küche",
			[
				["~im Bad", "Im *bathroom* wäschst du dich."],
				["~im Schlafzimmer", "Im *bedroom* steht das Bett."],
			],
			"Frühstück am Tisch: Das passt zur *kitchen*.",
		),
	],
	again: "Die Beschreibung der Wohnung noch einmal lesen",
	jobs: [
		"Beschreibe ein Zimmer mit *there is*, *there are* und einem Möbelstück.",
		"Beschreibe ein Foto mit einem Tisch und drei Stühlen. Erkläre *is* und *are*.",
	],
	starts: ["There is a …", "There are two …", "In the picture …"],
	card: "There is a duck in our bathroom. Quack!",
};

const pets: StudioLesson = {
	id: "e5-pets",
	topic: "Haustiere und Mehrzahl",
	picture: farm,
	explore: {
		kind: "choose",
		options: [
			{ text: "one box", say: "*Three boxes*: Nach einem Zischlaut wie x kommt *-es*." },
			{ text: "one baby", say: "*Three babies*: Aus y nach einem Konsonanten wird *-ies*." },
			{ text: "one mouse", say: "*Four mice!* Dieses Wort verändert sich innen." },
			{ text: "one child", say: "*Two children*: auch eine Ausnahme zum Merken." },
			{ text: "one sheep", say: "*Three sheep*: Hier ändert sich gar nichts!" },
			{ text: "one fish", say: "*Three fish*: Auch Fische bleiben, wie sie sind." },
		],
	},
	finalLook: "3",
	hook: "*One dog, two dogs.* Das ist leicht. Aber wie heißen mehrere Mäuse? Probier es aus!",
	found: "Die meisten Wörter bekommen ein s. *Mice*, *children*, *sheep* und *fish* sind Ausnahmen.",
	pieces: [
		{
			kind: "text",
			title: "s, es oder ies?",
			look: "1",
			text: "Nach Zischlauten kommt *-es*. Steht vor dem y ein Konsonant, wird daraus *-ies*. Nach einem Vokal bleibt das y.",
			chips: [
				[c("subject", "dog**s**"), c("subject", "rabbit**s**")],
				[c("place", "box**es**"), c("place", "watch**es**")],
				[c("verb", "bab**ies**"), c("subject", "boy**s**")],
			],
		},
		{
			kind: "text",
			title: "Die Ausnahmen",
			look: "4",
			text: "Diese Wörter lernst du immer im Paar.",
			chips: [
				[c("object", "mouse"), c("object", "**mice**")],
				[c("object", "child"), c("object", "**children**")],
				[c("object", "man"), c("object", "**men**")],
				[c("object", "woman"), c("object", "**women**")],
			],
		},
		{
			kind: "text",
			title: "Ohne Änderung",
			look: "6",
			text: "*Sheep* und *fish* sehen in der Mehrzahl genauso aus. Nur die Zahl davor verrät es.",
			chips: [[c("time", "one"), c("object", "fish")], [c("time", "three"), c("object", "fish")]],
		},
		{
			kind: "text",
			title: "Sich kümmern",
			look: "2",
			text: "*Look after* heißt „sich kümmern um“. *Look* allein heißt „schauen“. Erst beide Wörter zusammen haben die neue Bedeutung.",
			chips: [[c("subject", "I"), c("verb", "look after"), c("object", "the rabbit.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Endung?",
			"Lege jedes Wort zu seiner Endung in der Mehrzahl.",
			[
				["s", "*-s*", "subject"],
				["es", "*-es*", "place"],
				["ies", "*-ies*", "verb"],
				["x", "Ausnahme", "object"],
			],
			[
				["hamster", "s", "Ein ganz normales Wort: *hamsters*."],
				["boy", "s", "Vor dem y steht ein Vokal: *boys*."],
				["box", "es", "Das x ist ein Zischlaut: *boxes*."],
				["watch", "es", "Das *ch* ist ein Zischlaut: *watches*."],
				["baby", "ies", "Vor dem y steht ein Konsonant: *babies*."],
				["mouse", "x", "*Mice* ist eine Ausnahme."],
				["sheep", "x", "*Sheep* bleibt unverändert."],
			],
			"Alle Endungen sitzen.",
		),
		place(
			"rows",
			"Eins und zwei",
			"Lege die Mehrzahl neben das Wort.",
			[
				["mouse", "*one mouse*", "object"],
				["child", "*one child*", "object"],
				["man", "*one man*", "object"],
				["woman", "*one woman*", "object"],
				["fish", "*one fish*", "object"],
			],
			[
				["two mice", "mouse", "Klein, grau, mit langem Schwanz."],
				["two children", "child", "*Child* heißt Kind."],
				["two men", "man", "Aus a wird e."],
				["two women", "woman", "Hinten wie bei *man*: Aus a wird e."],
				["two fish", "fish", "Dieses Wort ändert sich nicht."],
			],
			"Fünf Ausnahmen gemerkt.",
		),
		place(
			"line",
			"Bei Mia zu Hause",
			"Setz die Wörter in den Text ein.",
			[
				["g1", "I have got two", "object"],
				["g2", "and three small", "object"],
				["g3", ". We have also got four", "object"],
				["g4", ". Every day I", "verb"],
			],
			[
				["rabbits", "g1", "Große Ohren, normale Mehrzahl. Das Wort steht direkt nach *two*."],
				["mice", "g2", "Sie sind *small*, also klein."],
				["fish", "g3", "Vier davon schwimmen im Glas. Das Wort bleibt unverändert."],
				["look after", "g4", "Hier fehlt das Verb: Mia kümmert sich."],
			],
			"Mia und ihre Tiere sagen danke.",
			{ tail: "my pets." },
		),
	],
	tips: [
		"Dieses Wort verändert sich innen und bekommt kein s.",
		"Du hast sie im Bild gesehen: vier kleine graue Tiere.",
		"Das Verb heißt allein „schauen“.",
	],
	slips: [
		"Ein s anzuhängen klappt hier nicht. Das Wort ist eine Ausnahme.",
		"So heißt nur eine einzige.",
	],
	transfer: [
		choice(
			"t1",
			"Auf dem Schild steht: *Please look after your dog.* Was sollst du tun?",
			"~auf deinen Hund aufpassen",
			[
				["~deinem Hund hinterherschauen", "*Look after* hat eine eigene Bedeutung."],
				["~deinen Hund suchen", "Suchen heißt *look for*."],
			],
			"*Look after* heißt „sich kümmern um“ oder „aufpassen auf“.",
		),
		type(
			"t2",
			"Schreib die Mehrzahl: *one baby, two ___*",
			["babies"],
			"Vor dem y steht ein Konsonant: *babies*.",
		),
		tap(
			"t3",
			"Eine Mehrzahl ist falsch. Tipp sie an.",
			["three boys", "two mouses", "five sheep", "four boxes"],
			[1],
			"Richtig ist *two mice*.",
		),
		choice(
			"t4",
			"Welcher Satz passt zu einem Teich mit zehn Fischen?",
			"There are ten fish.",
			[
				["There is ten fish.", "Zehn sind mehrere: *there are*."],
				["There are ten fishs.", "*Fish* bleibt in der Mehrzahl gleich."],
			],
			"*Ten* zeigt die Mehrzahl, *fish* bleibt *fish*.",
		),
	],
	again: "Die Sätze über Tiere noch einmal lesen",
	jobs: [
		"Schreib einen kurzen Tiertext mit den Mehrzahlen von *dog, box, baby, mouse, child, fish*.",
		"Erkläre auf Deutsch *boys* und *babies*. Schreib einen Satz mit *look after*.",
	],
	starts: ["There are two …", "I look after …", "~boy endet auf …"],
	card: "One mouse, two mice, three sheep. Hello from the farm!",
};

export const FAMILIE: StudioLesson[] = [family, being, having, homeLesson, pets];
