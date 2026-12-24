// Last stop, St Ives: passing on a message, three kinds of texts, six sounds,
// words in groups and an old rhyme about a star.
import { mouths, SIGN, threeTexts, twinkle, wordWeb, zooSign } from "../scenes/stives";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spell, tap, type } from "./make";

const mediation: StudioLesson = {
	id: "e5-mediation",
	topic: "Weitersagen auf Englisch und Deutsch",
	ownText: true,
	picture: zooSign,
	explore: {
		kind: "choose",
		options: [
			{ text: "~10 Uhr", say: "*From 10 am.* Vormittags sagst du *am*.", at: [SIGN.open[0], SIGN.open[1], 36, 78] },
			{ text: "~16 Uhr", say: "*To 4 pm.* 16 minus 12 ist 4, und nachmittags heißt *pm*.", at: [SIGN.close[0], SIGN.close[1], 36, 84] },
			{ text: "~4 Euro", say: "*Tickets cost 4 euros.* „Eintritt“ sagst du einfach mit *tickets*.", at: [SIGN.price[0], SIGN.price[1], 36, 180] },
		],
	},
	finalLook: "3",
	hook: "Sam will in den Zoo, kann aber kein Deutsch. Tipp auf das Schild und hilf Mia!",
	found: "Aus wenigen Stichwörtern wird: *The zoo is open from 10 am to 4 pm. Tickets cost 4 euros.*",
	pieces: [
		{
			kind: "text",
			title: "Was braucht die Person?",
			look: "3",
			text: "Sam will nicht jedes Wort wissen. Er braucht Zeiten und Preis. Das sagst du in ganzen, einfachen Sätzen.",
		},
		{
			kind: "text",
			title: "24 Stunden oder 12?",
			look: "2",
			text: "Auf Englisch zählt man meist nur bis zwölf. *Am* gilt vor dem Mittag, *pm* danach.",
			chips: [[c("time", "10 am", "10 Uhr"), c("time", "4 pm", "16 Uhr"), c("time", "7 pm", "19 Uhr")]],
		},
		{
			kind: "text",
			title: "Andersherum",
			look: "1",
			text: "Vom Englischen ins Deutsche geht es genauso: Tag, Uhrzeit und Bitte müssen stimmen, der Satzbau nicht.",
			chips: [[c("object", "Please bring juice.")], [c("owner", "~Bring bitte Saft mit.")]],
		},
	],
	rounds: [
		mark(
			"text",
			"Die Sprachnachricht",
			"Mama will wissen, was Anna sagt. Tipp die drei wichtigen Stellen an.",
			[
				["Hi, it’s Anna!", "Das weiß Mama schon."],
				["The party is", "Darum geht es, aber es fehlen noch die Einzelheiten."],
				["on Saturday", "Der Tag ist wichtig.", true],
				["at 3 pm.", "Die Uhrzeit ist wichtig.", true],
				["Please bring juice.", "Das sollt ihr mitbringen.", true],
				["Bye!", "Einen Gruß musst du nicht weitersagen."],
			],
			"Drei Angaben, und Mama weiß Bescheid.",
		),
		mixer(
			"Sag es auf Englisch",
			"Welcher Satz sagt dasselbe wie der deutsche Zettel?",
			null,
			[
				["~Geöffnet 9–18 Uhr:", [
					["The shop is open from 9 am to 6 pm.", "Beide Zeiten stimmen.", true],
					["The shop is open from 9 pm to 6 am.", "Dann wäre nur nachts offen."],
				]],
				["~1 Eis 2 Euro:", [
					["One ice cream is 2 euros.", "Anzahl und Preis stimmen.", true],
					["Two ice creams are 1 euro.", "Hier sind die Zahlen vertauscht."],
				]],
				["~Bad montags zu:", [
					["The pool is closed on Monday.", "*Closed* heißt geschlossen.", true],
					["The pool is open on Monday.", "*Open* heißt offen."],
				]],
			],
			"Zahlen und Tage stimmen. Darauf kommt es an.",
		),
		mixer(
			"Sag es auf Deutsch",
			"Welcher Satz klingt natürlich und stimmt?",
			null,
			[
				["The party is on Saturday at 3 pm.", [
					["~Die Feier ist am Samstag um 15 Uhr.", "Tag und Uhrzeit stimmen.", true],
					["~Die Feier ist am Sonntag um 3 Uhr.", "*Saturday* ist Samstag, *pm* ist nachmittags."],
				]],
				["Please bring juice.", [
					["~Bring bitte Saft mit.", "So sagt man es auf Deutsch.", true],
					["~Sie bringt uns Saft.", "Den Saft sollst du mitbringen."],
				]],
				["You mustn’t bring your dog.", [
					["~Den Hund darfst du nicht mitbringen.", "*Mustn’t* heißt „darf nicht“.", true],
					["~Den Hund musst du nicht mitbringen.", "Das wäre *needn’t*. Snow bleibt auch zu Hause."],
				]],
			],
			"Alles kommt richtig an.",
		),
	],
	tips: [
		"Der Preis muss genau stimmen: Zahl und Währung.",
		"16 minus 12, und dahinter die zwei Buchstaben für den Nachmittag.",
		"Die Währung heißt fast wie im Deutschen, nur klein geschrieben.",
	],
	slips: [
		"*Free* heißt kostenlos. Auf dem Schild steht aber ein Preis.",
		"Auf dem Schild stehen Euro, keine Dollar.",
	],
	transfer: [
		choice(
			"t1",
			"Am Schwimmbad steht: Heute ab 19 Uhr geschlossen. Was sagst du Sam?",
			"The pool closes at 7 pm today.",
			[
				["The pool opens at 7 pm today.", "*Opens* heißt „öffnet“."],
				["The pool closes at 9 pm today.", "19 minus 12 ist 7."],
			],
			"19 Uhr ist *7 pm*.",
		),
		type(
			"t2",
			"Auf dem Plan steht: Abfahrt 14 Uhr. Ergänze: *The bus leaves at ___.*",
			["2 pm", "2pm", "2 p.m.", "2 p.m", "two pm", "two o’clock", "2 o’clock"],
			"14 minus 12 ist 2, also *2 pm*.",
		),
		tap(
			"t3",
			"Oma fragt: „Wann und wo?“ Welche zwei Teile sagst du ihr?",
			["Hello!", "Let’s meet", "at the station", "at 11 am.", "See you!"],
			[2, 3],
			"Am Bahnhof, um 11 Uhr vormittags.",
		),
		choice(
			"t4",
			"*Bring your swimming things, but you needn’t bring food.* Was sagst du deinem Bruder?",
			"~Nimm Badesachen mit. Essen brauchst du nicht.",
			[
				["~Nimm Badesachen und Essen mit.", "*Needn’t* heißt „musst nicht“."],
				["~Du darfst nichts mitbringen.", "Badesachen sollst du ja mitnehmen."],
			],
			"*Needn’t* heißt: nicht nötig.",
		),
	],
	again: "Den Zettel und die Nachricht noch einmal lesen",
	jobs: [
		"Schreib für Sam auf Englisch: Zoo geöffnet von 10 bis 16 Uhr, Eintritt 4 Euro.",
		"*The party is on Saturday at 3. Please bring juice.* Sag es deiner Familie auf Deutsch.",
	],
	starts: ["The zoo is open from …", "Tickets cost …", "Die Feier ist …"],
	card: "I helped a boy at the zoo today. Now he knows the time!",
};

const writing: StudioLesson = {
	id: "e5-writing",
	topic: "Postkarte, E-Mail, Bildtext",
	ownText: true,
	picture: threeTexts,
	explore: {
		kind: "choose",
		options: [
			{ text: "postcard", say: "Postkarte: *Dear* …, Ort, ein Erlebnis, *See you soon*." },
			{ text: "email", say: "E-Mail an Freunde: *Hi* …, ein paar Sätze, *Bye*." },
			{ text: "picture", say: "Bildtext: *In the picture there is* … Hier gibt es keinen Gruß." },
		],
	},
	finalLook: "1",
	hook: "Mia schreibt drei Texte. Tipp sie an: Wie fangen sie an, wie hören sie auf?",
	found: "Der Anfang verrät die Textsorte: *Dear Sam*, *Hi Sam* oder *In the picture*.",
	pieces: [
		{
			kind: "text",
			title: "Anfang und Ende",
			look: "2",
			text: "Eine Freundin sprichst du mit Vornamen an. *Dear Sir or Madam* passt nur zu Fremden.",
			chips: [[c("subject", "Dear Sam,", "Karte"), c("subject", "Hi Sam,", "E-Mail")], [c("owner", "See you soon,"), c("owner", "Bye,")]],
		},
		{
			kind: "text",
			title: "Was gehört in die Mitte?",
			look: "1",
			text: "Zwei oder drei kurze Sätze reichen: Wo bist du? Was siehst oder machst du?",
			chips: [[c("place", "I am in St Ives."), c("object", "The sea is cold!")]],
		},
		{
			kind: "text",
			title: "Ein Bild beschreiben",
			look: "3",
			text: "Beginne mit *In the picture*. Ein Ding: *there is*. Mehrere: *there are*.",
			chips: [[c("place", "In the picture"), c("verb", "there is"), c("object", "a boat.")]],
		},
		{
			kind: "text",
			title: "Der letzte Blick",
			look: "2",
			text: "Prüfe am Ende drei Dinge: *I* immer groß, *he/she/it* mit s, und bei *yesterday* die Vergangenheit.",
			chips: [[c("time", "Yesterday"), c("subject", "I"), c("verb", "went"), c("place", "to the zoo.")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Bau die Postkarte",
			"Bring die Teile in die richtige Reihenfolge.",
			[
				["a", "Anrede", "subject"],
				["b", "Ort", "place"],
				["c", "Erlebnis", "object"],
				["d", "Gruß", "owner"],
				["e", "Name", "owner"],
			],
			[
				["Dear Grandma,", "a", "So begrüßt du Oma auf einer Karte."],
				["We are in St Ives.", "b", "Hier steht, wo ihr seid."],
				["Yesterday we saw a big fish.", "c", "Das habt ihr erlebt."],
				["See you soon,", "d", "Das heißt „bis bald“."],
				["Anna", "e", "Ganz unten steht, wer schreibt."],
			],
			"Eine perfekte Karte. Omas freuen sich über so etwas!",
		),
		mark(
			"text",
			"Finde drei Fehler",
			"Tom war zu schnell. Tipp die drei fehlerhaften Stellen an.",
			[
				["Hi Lucy,", "Die Anrede passt."],
				["yesterday i went", "*I* schreibst du immer groß.", true],
				["to the zoo.", "Hier ist alles richtig."],
				["My dad like", "*My dad* ist *he*: Es fehlt ein s.", true],
				["the lions.", "Mehrere Löwen: richtig."],
				["Today we go swimming yesterday.", "*Today* und *yesterday* passen nicht zusammen.", true],
				["Bye, Tom", "Der Gruß passt."],
			],
			"Mit deinem Blick werden Texte besser.",
		),
		mixer(
			"Der richtige Ton",
			"Wähle, was zur Textsorte passt.",
			null,
			[
				["A postcard to Sam:", [
					["Dear Sam,", "So beginnt eine Karte.", true],
					["Dear Sir or Madam,", "Das passt zu fremden Erwachsenen."],
				]],
				["An email to Lucy:", [
					["Hi Lucy,", "Kurz und freundlich.", true],
					["In the picture Lucy,", "So beginnt eine Bildbeschreibung."],
				]],
				["A text about a photo:", [
					["In the picture there are two boats.", "Mehrere Boote: *there are*.", true],
					["See you soon, two boats.", "Boote bekommen keinen Gruß."],
				]],
				["The end of an email:", [
					["Bye, Mia", "Gruß und Name.", true],
					["Hello, Mia", "*Hello* steht am Anfang."],
				]],
			],
			"Jeder Text hat seinen Ton.",
		),
	],
	tips: [
		"Mia kennt Sam gut. Eine Karte beginnt mit *Dear*.",
		"„Liebe“ oder „Lieber“ heißt auf Englisch immer gleich.",
		"Das englische Wort für Bild. Es endet auf *-ture*.",
	],
	slips: [
		"So schreibst du an fremde Erwachsene.",
		"So beginnt eine Bildbeschreibung.",
	],
	transfer: [
		choice(
			"t1",
			"Du schreibst eine E-Mail an deine Freundin Amy. Welcher Anfang passt?",
			"Hi Amy, how are you?",
			[
				["Dear Sir or Madam,", "Das ist viel zu förmlich."],
				["See you soon, Amy,", "Das steht am Ende."],
			],
			"*Hi* und der Vorname: freundlich und kurz.",
		),
		type(
			"t2",
			"Ergänze die E-Mail: *Yesterday we ___ to the beach.* (go)",
			["went"],
			"*Go* wird in der Vergangenheit zu *went*.",
		),
		tap(
			"t3",
			"Welcher Teil passt nicht in eine Bildbeschreibung?",
			["In the picture", "there is a house.", "It is old.", "See you soon!"],
			[3],
			"Ein Bildtext braucht keinen Gruß.",
		),
		choice(
			"t4",
			"Welcher Satz ist fehlerfrei?",
			"My sister plays the piano.",
			[
				["My sister play the piano.", "*My sister* ist *she*: Es fehlt ein s."],
				["My Sister plays the piano.", "*Sister* schreibst du hier klein."],
			],
			"*She* braucht das s, und Nomen sind klein.",
		),
	],
	again: "Die drei Texte noch einmal lesen",
	jobs: [
		"Schreib eine Postkarte aus London mit Anrede, zwei Sätzen und Gruß.",
		"Schreib eine E-Mail über deinen Montag. Beschreibe danach ein Bild in zwei Sätzen.",
	],
	starts: ["Dear …", "I am in …", "Hi …", "In the picture there is …"],
	card: "Dear reader, the sea is cold. See you soon, Mia",
};

const sounds: StudioLesson = {
	id: "e5-sounds",
	topic: "Sechs Laute und ihre Zeichen",
	picture: mouths,
	explore: {
		kind: "choose",
		options: [
			{ text: "ship", say: "/ɪ/ ist kurz und locker, wie in „Schiff“." },
			{ text: "sheep", say: "/iː/ ist lang. Lächle breit: „schiieep“." },
			{ text: "cat", say: "/æ/: Mund weit auf, zwischen a und ä." },
			{ text: "cut", say: "/ʌ/ ist kurz, fast wie das a in „Kamm“." },
			{ text: "think", say: "/θ/: Zunge zwischen die Zähne und nur pusten." },
			{ text: "this", say: "/ð/: Zunge genauso, aber jetzt summen." },
		],
	},
	finalLook: "2",
	hook: "Mach den Mund nach! Wähle ein Wort und sprich es laut. Bei welchem Laut kitzelt die Zunge?",
	found: "*Ship* und *sheep* unterscheiden sich nur in einem Laut. Trotzdem segelt nur eines davon.",
	pieces: [
		{ kind: "listen", title: "Drei Wortpaare", text: "Hör zu und sprich leise mit. Bei welchem Paar ist der Unterschied am schwersten zu hören?" },
		{
			kind: "text",
			title: "Zeichen zeigen den Klang",
			look: "2",
			text: "Im Wörterbuch steht hinter dem Wort die Lautschrift. Der Doppelpunkt bedeutet: lang.",
			chips: [[c("subject", "ship /ɪ/", "kurz"), c("verb", "sheep /iː/", "lang")]],
		},
		{
			kind: "text",
			title: "Ein Laut, andere Bedeutung",
			look: "3",
			text: "Zwei Wörter, die sich nur in einem Laut unterscheiden, heißen Minimalpaar.",
			chips: [[c("object", "cat /æ/", "Katze"), c("owner", "cut /ʌ/", "schneiden")]],
		},
		{
			kind: "text",
			title: "Britisch oder amerikanisch?",
			look: "6",
			text: "Beides ist richtig. Bleib bei einer Aussprache. Ob man dich gut versteht, sagt dir am besten ein Mensch.",
		},
	],
	rounds: [
		place(
			"boxes",
			"Kurz oder lang?",
			"Sprich jedes Wort laut und lege es ab.",
			[
				["short", "/ɪ/ wie in *ship*", "subject"],
				["long", "/iː/ wie in *sheep*", "verb"],
			],
			[
				["big", "short", "*Big* klingt kurz."],
				["fish", "short", "*Fish* klingt kurz wie „Fisch“."],
				["six", "short", "*Six* klingt kurz."],
				["green", "long", "Das *ee* klingt lang."],
				["tea", "long", "Auch *ea* klingt hier lang."],
				["me", "long", "Zieh die Lippen breit: „mie“."],
			],
			"Deine Ohren funktionieren bestens.",
		),
		mark(
			"letters",
			"Wo steckt das lange /iː/?",
			"Tipp die Buchstaben an, die wie /iː/ klingen.",
			spell([
				["thr[ee]", "*ee* klingt wie /iː/.", "Das ist ein Konsonant. Such die Vokale."],
				["r[ea]d", "*ea* klingt in *I read* wie /iː/.", "Das ist ein Konsonant. Such die Vokale."],
				["sh[e]", "Auch ein einzelnes *e* kann so klingen.", "Das ist ein Konsonant. Such den Vokal."],
			]),
			"Drei Schreibweisen für einen Laut: *ee, ea, e*.",
		),
		place(
			"boxes",
			"Pusten oder summen?",
			"Leg zwei Finger an den Hals. Vibriert er beim *th*?",
			[
				["air", "/θ/ pusten, wie *think*", "place"],
				["buzz", "/ð/ summen, wie *this*", "owner"],
			],
			[
				["three", "air", "Nur Luft, kein Summen."],
				["Thursday", "air", "Nur Luft, kein Summen."],
				["thank you", "air", "Nur Luft, kein Summen."],
				["the", "buzz", "Der Hals vibriert."],
				["they", "buzz", "Der Hals vibriert."],
				["mother", "buzz", "In der Mitte summt es."],
			],
			"Das englische *th* gehört jetzt dir.",
		),
	],
	tips: [
		"Welches Wort hat das lange „ie“? Es ist ein Tier.",
		"Es macht „mäh“ und reimt sich auf *sleep*.",
		"Es schwimmt auf dem Meer und klingt kurz.",
	],
	slips: [
		"*Shape* heißt Form und klingt wie „schäip“.",
		"*Shop* hat ein kurzes o.",
	],
	transfer: [
		choice(
			"t1",
			"Im Wörterbuch steht *beach* /biːtʃ/. Wie klingt der Vokal?",
			"~lang, wie in „sheep“",
			[
				["~kurz, wie in „ship“", "Der Doppelpunkt bedeutet: lang."],
				["~wie in „cat“", "Das Zeichen dafür ist /æ/."],
			],
			"/iː/ ist lang.",
		),
		tap(
			"t2",
			"Welche zwei Wörter haben denselben Vokal wie *cut*?",
			["cat", "bus", "ship", "duck", "sheep"],
			[1, 3],
			"*Bus* und *duck* haben beide /ʌ/.",
		),
		type(
			"t3",
			"Tausche in *bad* den Vokal /æ/ gegen das kurze /e/. Du kannst darin schlafen. Welches Wort ist es?",
			["bed", "a bed"],
			"*Bad* und *bed* sind ein Minimalpaar.",
		),
		choice(
			"t4",
			"Welche zwei Wörter sind ein Minimalpaar?",
			"hat – hut",
			[
				["cat – dog", "Hier sind alle Laute verschieden."],
				["ship – sheeps", "*Sheeps* gibt es nicht: *one sheep, two sheep*."],
			],
			"Nur der Vokal ist anders: /æ/ und /ʌ/.",
		),
	],
	again: "Den Hörtext lesen",
	jobs: [
		"Schreib die drei Wortpaare auf und setze bei einem Paar die Lautzeichen dazu.",
		"Was ist ein Minimalpaar? Erkläre es mit *ship* und *sheep*.",
	],
	starts: ["ship /ɪ/ – sheep /iː/", "cat – …", "Ein Minimalpaar ist …"],
	card: "I can see a ship. There is a sheep on the ship!",
};

const learning: StudioLesson = {
	id: "e5-learning",
	topic: "Wörter in Gruppen lernen",
	picture: wordWeb,
	explore: {
		kind: "beats",
		calls: ["Wortfeld", "Wortfamilie", "Fertige Wendungen"],
		captions: [
			"Lauter einzelne Zettel. So merkt sich das kein Mensch!",
			"Ein Wortfeld sammelt Wörter zu einem Thema: *food*.",
			"Eine Wortfamilie hat denselben Kern: *play, player, playground*.",
			"Eine fertige Wendung heißt *chunk*. Du lernst sie am Stück: *See you!*",
		],
	},
	finalLook: "3",
	hook: "Mias Wörter liegen wild herum. Hilf ihr, Ordnung zu machen!",
	found: "Feld, Familie, Wendung: Geordnete Wörter findest du im Kopf schneller wieder.",
	pieces: [
		{
			kind: "text",
			title: "Drei Arten von Gruppen",
			look: "3",
			text: "Such dir für neue Wörter eine Gruppe.",
			chips: [[c("place", "breakfast, lunch, dinner", "Wortfeld")], [c("subject", "teach, teacher", "Wortfamilie")], [c("verb", "How much is …?", "chunk")]],
		},
		{
			kind: "text",
			title: "Wörter knacken",
			look: "2",
			text: "*Taxi, hotel, music*: Viele Wörter kennst du schon. Bei anderen hilft der Satz drumherum oder der Wortkern.",
			chips: [[c("subject", "football"), c("subject", "football player")]],
		},
		{
			kind: "text",
			title: "Deine Fehlerliste",
			look: "1",
			text: "Schreib typische Fehler richtig auf. Nur die richtige Form kommt ins Heft.",
			chips: [[c("verb", "he plays"), c("helper", "Yes, I have.")], [c("owner", "its name"), c("object", "information")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Feld oder Familie?",
			"Zu welcher Gruppe gehört das Wort?",
			[
				["field", "Wortfeld *school*", "place"],
				["family", "Wortfamilie *sing*", "subject"],
			],
			[
				["break", "field", "Pause: Sie gehört zum Thema Schule."],
				["homework", "field", "Hausaufgaben gehören zum Thema Schule."],
				["ruler", "field", "Ein Lineal liegt im Mäppchen."],
				["singer", "family", "Darin steckt *sing*."],
				["singing", "family", "Darin steckt *sing*."],
				["song", "family", "Es klingt verwandt und gehört auch dazu: das Lied."],
			],
			"Zwei Gruppen, null Chaos.",
		),
		mixer(
			"Fertige Wendungen",
			"Welche Wendung passt?",
			null,
			[
				["In a shop:", [
					["I’d like an apple, please.", "Höflich bestellt.", true],
					["I like an apple, please.", "*I like* heißt nur „Ich mag“."],
				]],
				["You go home:", [
					["See you!", "Das heißt „bis bald“.", true],
					["How much is it?", "Damit fragst du nach dem Preis."],
				]],
				["Can you swim?", [
					["Yes, I can.", "Kurzantwort mit demselben Helfer.", true],
					["Yes, I swim can.", "In der Kurzantwort bleibt nur *can*."],
				]],
				["You want the price:", [
					["How much is it?", "Genau so fragst du nach dem Preis.", true],
					["How many is it?", "*How many* fragt nach der Anzahl."],
				]],
			],
			"Solche Stücke sparen dir viel Denkarbeit.",
		),
		mark(
			"notes",
			"Vier Fehler aus diesem Jahr",
			"Tipp die vier Zettel mit einem Fehler an.",
			[
				["he play football", "*He* braucht ein s: *he plays*.", true],
				["its name is Snow", "Richtig: *its* ohne Apostroph."],
				["many informations", "*Information* hat keine Mehrzahl.", true],
				["Yes, I have got.", "In der Kurzantwort fällt *got* weg.", true],
				["She is at school.", "Hier stimmt alles: *she is*."],
				["I like it’s colour", "Hier geht es um Besitz: *its*.", true],
			],
			"Diese vier machst du nie wieder.",
		),
	],
	tips: [
		"Welche Zeile könntest du sofort im Laden sagen?",
		"*He* braucht am Verb einen Buchstaben mehr.",
		"In der Kurzantwort bleibt nur der erste Helfer.",
	],
	slips: [
		"Hier stimmt die Reihenfolge nicht.",
		"*Information* hat keine Mehrzahl, und *many* müsste davor stehen.",
	],
	transfer: [
		choice(
			"t1",
			"*The baker is selling bread.* Du kennst *bake* (backen). Was ist ein *baker*?",
			"~ein Bäcker",
			[
				["~ein Brot", "Das Brot wird verkauft: *bread*."],
				["~ein Ofen", "Ein Ofen verkauft nichts."],
			],
			"*Bake* und *-er*: jemand, der backt.",
		),
		tap(
			"t2",
			"Welche zwei Wörter gehören nicht zum Wortfeld *clothes*?",
			["jacket", "kitchen", "shoes", "cap", "teacher"],
			[1, 4],
			"*Kitchen* ist ein Raum, *teacher* eine Person.",
		),
		type(
			"t3",
			"Aus *play* wird *player*. Und aus *sing* wird …?",
			["singer", "a singer"],
			"Mit *-er* wird aus dem Verb eine Person.",
		),
		choice(
			"t4",
			"Welche Zeile hilft dir auf einer Lernkarte am meisten?",
			"homework – I do my homework after lunch.",
			[
				["homework", "Hier fehlen Bedeutung und Beispiel."],
				["my homeworks", "*Homework* hat keine Mehrzahl."],
			],
			"Ein Beispielsatz zeigt dir auch das passende Verb.",
		),
	],
	again: "Die Wortgruppen noch einmal lesen",
	jobs: [
		"Leg ein Wortfeld *food* mit vier Wörtern an. Berichtige *he play* und *informations*.",
		"Wähle fünf Wörter, die dich interessieren. Schreib zu jedem einen Satz.",
	],
	starts: ["food: …", "he …", "My five words: …"],
	card: "I know a football player. He plays in the playground!",
};

const rhyme: StudioLesson = {
	id: "e5-rhyme",
	topic: "Twinkle, twinkle, little star",
	picture: twinkle,
	explore: {
		kind: "beats",
		calls: ["Zeile 1", "Zeile 2", "Zeile 3", "Zeile 4"],
		captions: [
			"Abends am Hafen: Mia und Sam schauen in den Himmel.",
			"*Twinkle* heißt funkeln. Der kleine Stern funkelt.",
			"*I wonder* heißt „ich frage mich“. *Star* und *are* reimen sich.",
			"*Up above the world so high*: hoch über der Welt.",
			"*Like a diamond*: wie ein Diamant. *High* reimt sich auf *sky*.",
		],
	},
	finalLook: "1",
	hook: "Diese Melodie kennst du bestimmt! Hol den Stern Zeile für Zeile an den Himmel.",
	found: "Vier Zeilen, zwei Reime: *star* und *are*, *high* und *sky*.",
	pieces: [
		{
			kind: "text",
			title: "Ein alter Reim",
			look: "2",
			text: "Jane Taylor schrieb das Gedicht über den Stern 1806. Du darfst es abschreiben, sprechen und singen.",
			chips: [[c("subject", "Twinkle, twinkle, little star,")], [c("subject", "How I wonder what you are.")], [c("place", "Up above the world so high,")], [c("place", "Like a diamond in the sky.")]],
		},
		{
			kind: "text",
			title: "Gleicher Klang, andere Buchstaben",
			look: "4",
			text: "Beim Reim zählt, was du hörst. *High* und *sky* sehen verschieden aus und klingen am Ende gleich.",
			chips: [[c("subject", "star"), c("subject", "are")], [c("place", "high"), c("place", "sky")]],
		},
		{
			kind: "text",
			title: "Laut sprechen",
			look: "1",
			text: "Lies erst leise, dann laut. Klatsch bei den starken Silben mit: *TWIN-kle, TWIN-kle, LIT-tle STAR*.",
		},
	],
	rounds: [
		place(
			"line",
			"Der Reim hat Lücken",
			"Setze die Wörter so ein, dass es sich reimt.",
			[
				["a", "Twinkle, twinkle, little", "subject"],
				["b", "How I wonder what you", "subject"],
				["c", "Up above the world so", "place"],
				["d", "Like a diamond in the", "place"],
			],
			[
				["star,", "a", "Was funkelt nachts am Himmel?"],
				["are.", "b", "Zu *you* gehört dieses kleine Verb."],
				["high,", "c", "Das Wort heißt „hoch“."],
				["sky.", "d", "Das Wort heißt „Himmel“."],
			],
			"Der Reim ist wieder ganz. Sprich ihn laut!",
			{ fresh: ["b", "c", "d"] },
		),
		place(
			"boxes",
			"Reimt sich das?",
			"Lege jedes Wort zu dem Wort, auf das es sich reimt.",
			[
				["star", "*star*", "subject"],
				["sky", "*sky*", "place"],
			],
			[
				["car", "star", "Sprich beide Wörter laut nacheinander."],
				["far", "star", "Sprich beide Wörter laut nacheinander."],
				["are", "star", "So steht es in Zeile zwei."],
				["high", "sky", "So steht es in Zeile drei."],
				["my", "sky", "Gleicher Klang am Ende."],
				["goodbye", "sky", "Drei Buchstaben am Ende, aber derselbe Klang."],
			],
			"Damit könntest du selbst dichten.",
		),
		mixer(
			"Dein eigener Reim",
			"Wähle das Wort, das sich reimt.",
			null,
			[
				["My little rabbit’s name is Snow. She likes to run, she’s never", [
					["slow.", "*Snow* und *slow* reimen sich.", true],
					["tired.", "Das reimt sich nicht auf *Snow*."],
				]],
				["I see a cat, I see a dog, I see a very small green", [
					["frog.", "*Dog* und *frog* reimen sich.", true],
					["fish.", "Das reimt sich nicht auf *dog*."],
				]],
				["The day is over, night is here. Good night, sleep well, my", [
					["dear!", "*Here* und *dear* reimen sich.", true],
					["friend!", "Das reimt sich nicht auf *here*."],
				]],
			],
			"Drei Reime. Shakespeare wäre stolz auf dich.",
		),
	],
	tips: [
		"Sprich beide Zeilen laut. Welches Wort steht am Ende der zweiten?",
		"Es steht nachts am Himmel und funkelt.",
		"Das letzte Wort heißt „Himmel“.",
	],
	slips: [
		"*Sky* reimt sich auf *high*.",
		"*High* reimt sich auf *sky*.",
	],
	transfer: [
		choice(
			"t1",
			"Welches Wort passt? *I can see a big, big tree. A bird is singing just for …*",
			"me",
			[
				["you", "*You* klingt am Ende anders als *tree*."],
				["him", "*Him* klingt am Ende anders als *tree*."],
			],
			"*Tree* und *me* reimen sich.",
		),
		tap(
			"t2",
			"Welche zwei Wörter reimen sich?",
			["night", "moon", "light", "cloud", "star"],
			[0, 2],
			"*Night* und *light* enden gleich.",
		),
		type(
			"t3",
			"*There* reimt sich auf *bear*. Und welches Möbelstück mit c reimt sich auch darauf?",
			["chair", "a chair", "the chair"],
			"*There, bear, chair*: drei Schreibweisen, ein Klang.",
		),
		choice(
			"t4",
			"Was bedeutet *How I wonder what you are*?",
			"~Ich frage mich so sehr, was du bist.",
			[
				["~Wie wunderbar du bist.", "*I wonder* heißt „ich frage mich“."],
				["~Wo du wohl bist.", "*What* heißt „was“."],
			],
			"Der Dichterin kam der Stern geheimnisvoll vor.",
		),
	],
	again: "Den Reim noch einmal lesen",
	jobs: [
		"Schreib die vier Zeilen ab und markiere die zwei Reimpaare.",
		"Schreib zwei eigene Sätze über den Himmel. Nutze *there is* oder *I can see*.",
	],
	starts: ["I can see …", "There is …", "The sky is …"],
	card: "Twinkle, twinkle! Snow thinks the star is a carrot.",
};

export const KOENNEN: StudioLesson[] = [mediation, writing, sounds, learning, rhyme];
